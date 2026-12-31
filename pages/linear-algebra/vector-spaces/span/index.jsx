


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj2 aggregation, obj8 aggregation, obj9 summary capstone)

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
//   "span linear algebra",
//   "span of vectors",
//   "linear combination span",
//   "spanning set",
//   "vector in span test",
//   "span and column space",
//   "span geometric interpretation",
//   "does set span Rn",
//   "spanning set basis",
//   "redundant vectors span",
//   "span subspace",
//   "span abstract vector space",
//   "row reduction span",
//   "minimal spanning set"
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

// // obj2 — aggregation: # vectors and configuration → span dimension and geometric shape
// const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Set in ℝⁿ</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Span dimension</th>
//       <th style="${tableHeaders.aggregation}">Geometric shape</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 nonzero vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">line through the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis for the line</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 parallel vectors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">line through the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one is a scalar multiple of the other &mdash; the pair is redundant</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 non-parallel vectors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">plane through the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis for the plane</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 coplanar vectors in ℝ³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">plane through the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the third vector lies in the span of two &mdash; redundant</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3 non-coplanar vectors in ℝ³</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #34495e;">all of ℝ³</td>
//       <td style="padding: 12px 15px; color: #34495e;">basis for ℝ³</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation: span in abstract vector spaces, two contrasting cases
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Vector space</th>
//       <th style="${tableHeaders.aggregation}">Spanning set</th>
//       <th style="${tableHeaders.aggregation}">Result</th>
//       <th style="${tableHeaders.aggregation}">Reason</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫₂ (polynomials of degree ≤ 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, x, x²}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spans all of 𝒫₂; dimension 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three independent vectors &mdash; no relations among them; standard basis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">C(ℝ) (continuous real-valued functions)</td>
//       <td style="padding: 12px 15px; color: #34495e;">{1, sin²x, cos²x}</td>
//       <td style="padding: 12px 15px; color: #34495e;">spans a 2-dimensional subspace</td>
//       <td style="padding: 12px 15px; color: #34495e;">the identity sin²x + cos²x = 1 forces 1 to be a combination of the others</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: diagnostic span questions side by side
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Question</th>
//       <th style="${tableHeaders.summary}">Setup</th>
//       <th style="${tableHeaders.summary}">Reduce and check</th>
//       <th style="${tableHeaders.summary}">A &quot;yes&quot; means</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Is <b>b</b> in Span{<b>v</b>₁, …, <b>v</b>ₖ}?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">augmented <a href="/linear-algebra/matrix" style="${linkStyle}">matrix</a> [A | <b>b</b>] with the <b>v</b>ᵢ as columns of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no contradiction row [0 ⋯ 0 | d ≠ 0] appears</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>b</b> is a linear combination of the <b>v</b>ᵢ; the solution gives the coefficients</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Does {<b>v</b>₁, …, <b>v</b>ₖ} span ℝⁿ?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × k matrix A with the <b>v</b>ᵢ as columns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every row of the echelon form contains a pivot</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every vector in ℝⁿ is in the span (no unreachable directions)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Which <b>v</b>ᵢ are redundant?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × k matrix A with the <b>v</b>ᵢ as columns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify non-pivot columns of the echelon form</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the non-pivot <b>v</b>ᵢ lie in the span of the pivot ones; removing them leaves a basis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Is {<b>v</b>₁, …, <b>v</b>ₙ} a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a> of ℝⁿ?</td>
//       <td style="padding: 12px 15px; color: #34495e;">square n × n matrix A with the <b>v</b>ᵢ as columns (k = n)</td>
//       <td style="padding: 12px 15px; color: #34495e;">every row and every column has a pivot (equivalently, <a href="/linear-algebra/determinants" style="${linkStyle}">det</a> A ≠ 0)</td>
//       <td style="padding: 12px 15px; color: #34495e;">the set spans ℝⁿ with no redundancy &mdash; minimal spanning set</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ in a vector space $V$, their span is the set of all linear combinations:

// // $$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k : c_1, \\dots, c_k \\in \\mathbb{R}\\}$$

// // Every choice of scalars $c_1, \\dots, c_k$ produces one vector in the span. As the scalars range over all real numbers, the span sweeps out an entire [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$.

// // The span is always a subspace — the smallest subspace of $V$ that contains all of $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$. Adding two linear combinations of these vectors produces another linear combination, and scaling a linear combination by a scalar produces another, so both closure conditions hold automatically.

// // By convention, the span of the empty set is $\\{\\mathbf{0}\\}$. With no vectors to combine, the only reachable point is the zero vector (the combination with no terms).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Geometric Interpretation`,
// //     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, the span of a set of vectors is a flat subspace whose shape depends on how many [independent](!/linear-algebra/vector-spaces/linear-independence) vectors the set contains.

// // The span of a single nonzero vector $\\mathbf{v}$ is the line $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ — a one-dimensional subspace passing through the origin in the direction of $\\mathbf{v}$.

// // The span of two non-parallel vectors is a plane through the origin — a two-dimensional subspace. If the two vectors happen to be parallel, one is a scalar multiple of the other, and the span collapses to a line.

// // The span of three vectors in $\\mathbb{R}^3$ that do not all lie in a single plane is all of $\\mathbb{R}^3$. If the three vectors are coplanar, the span is a plane. If two of the three are parallel, the span may be only a line.

// // The pattern is consistent: the dimension of the span equals the number of independent vectors in the set, regardless of how many total vectors are present. Redundant vectors — those already in the span of the others — add nothing to the reach.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Spanning Sets`,
// //     content: `A set of vectors spans a vector space $V$ if $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = V$ — every vector in $V$ can be written as a linear combination of the set. When this holds, the set is called a spanning set for $V$.

// // In $\\mathbb{R}^n$, a spanning set must contain at least $n$ vectors. Fewer than $n$ vectors cannot reach every direction — their span is a proper subspace of [dimension](!/linear-algebra/vector-spaces/dimension) less than $n$. A spanning set with exactly $n$ independent vectors is a [basis](!/linear-algebra/vector-spaces/basis). A spanning set with more than $n$ vectors contains redundancies that can be removed.

// // The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with no redundancy. The set $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_1 + \\mathbf{e}_2\\}$ also spans $\\mathbb{R}^2$, but the third vector is redundant — it lies in the span of the first two. Removing it leaves a basis.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Testing Whether a Vector Is in a Span`,
// //     content: `The question "Is $\\mathbf{b}$ in $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$?" asks whether there exist scalars $c_1, \\dots, c_k$ such that $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$. This is a [linear system](!/linear-algebra/linear-systems): arrange the vectors as columns of a [matrix](!/linear-algebra/matrix) $A = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_k]$ and check whether $A\\mathbf{c} = \\mathbf{b}$ is consistent.

// // Row reduce the augmented matrix $[A \\mid \\mathbf{b}]$. If a row of the form $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ appears, the system is inconsistent and $\\mathbf{b}$ is not in the span.

// // ## Example: In the Span

// // Is $\\mathbf{b} = (5, 3, 7)$ in $\\text{Span}\\{(1, 0, 1), (0, 1, 2)\\}$? Form and reduce:

// // $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 7 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 2 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & -4 \\end{pmatrix}$$

// // The last row reads $0 = -4$, a contradiction. So $\\mathbf{b}$ is not in the span.

// // ## Example: Not in the Span Versus In the Span

// // Changing the target to $\\mathbf{b} = (5, 3, 11)$ and repeating:

// // $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 11 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$

// // No contradiction. The solution is $c_1 = 5$, $c_2 = 3$, so $(5, 3, 11) = 5(1, 0, 1) + 3(0, 1, 2)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Testing Whether a Set Spans Rⁿ`,
// //     content: `The question "Does $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ span $\\mathbb{R}^n$?" asks whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every possible right-hand side $\\mathbf{b} \\in \\mathbb{R}^n$, where $A$ is the matrix with the vectors as columns.

// // Row reduce $A$. The columns span $\\mathbb{R}^n$ if and only if every row of the echelon form contains a pivot. If any row is entirely zero, then for some choices of $\\mathbf{b}$ the augmented system will produce a $[0 \\; \\cdots \\; 0 \\mid d]$ contradiction, meaning those $\\mathbf{b}$ are unreachable.

// // For the square case — $n$ vectors in $\\mathbb{R}^n$ — spanning reduces to a [determinant](!/linear-algebra/determinants) test: the columns span $\\mathbb{R}^n$ if and only if $\\det(A) \\neq 0$. This is equivalent to independence when the count matches the dimension, which is why the spanning and independence conditions coincide for sets of exactly $n$ vectors in $\\mathbb{R}^n$.

// // Fewer than $n$ vectors can never span $\\mathbb{R}^n$. An $n \\times k$ matrix with $k < n$ has at most $k$ pivots, so at least $n - k$ rows of the echelon form will be zero. More than $n$ vectors can span $\\mathbb{R}^n$, but only if the set contains at least $n$ independent vectors among them — the extras are redundant.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Span and Column Space`,
// //     content: `The [column space](!/linear-algebra/vector-spaces/subspaces) of a matrix $A$ is exactly the span of its columns:

// // $$\\text{Col}(A) = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // This identity connects the abstract concept of span to the concrete question of system solvability. The system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in the column space of $A$ — that is, if and only if $\\mathbf{b}$ is in the span of the columns.

// // The rank of $A$ equals the dimension of the column space, which equals the number of independent columns. The pivot columns of the echelon form identify which original columns form a [basis](!/linear-algebra/vector-spaces/basis) for the column space. The non-pivot columns are redundant — they lie in the span of the pivot columns.

// // This also explains why row reduction is the universal computational tool for span questions. Every question about span — membership, spanning, independence — translates into a question about the column space of some matrix, and row reduction answers all of them.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Redundancy and Reduction`,
// //     content: `A spanning set may contain more vectors than necessary. A vector $\\mathbf{v}_j$ in a spanning set is redundant if removing it does not shrink the span:

// // $$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}, \\mathbf{v}_{j+1}, \\dots, \\mathbf{v}_k\\}$$

// // This happens exactly when $\\mathbf{v}_j$ is already a linear combination of the other vectors — it contributes no new directions.

// // Removing all redundant vectors from a spanning set produces a basis: a minimal spanning set with no waste. The process can be carried out systematically via row reduction. Arrange the vectors as columns, reduce, and identify the pivot columns. The original vectors corresponding to pivot positions form a basis for the span. The non-pivot columns are the redundant ones.

// // For example, if four vectors in $\\mathbb{R}^3$ are given and row reduction reveals pivots in columns $1$, $2$, and $4$, then the original first, second, and fourth vectors form a basis for the span. The third vector is a combination of the first two.

// // This reduction process is always possible in finite-dimensional spaces: every spanning set can be trimmed to a basis, and every independent set can be extended to one. The basis sits at the exact boundary between "too few vectors to span" and "too many vectors to be independent."`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Span in Abstract Vector Spaces`,
// //     content: `The definition of span — the set of all linear combinations — applies in any vector space, not just $\\mathbb{R}^n$.

// // In the polynomial space $\\mathcal{P}_2$, the span of $\\{1, x, x^2\\}$ is all of $\\mathcal{P}_2$, since every polynomial $a + bx + cx^2$ of degree at most $2$ is a linear combination of these three. The set is independent and has the right count ($3 = \\dim(\\mathcal{P}_2)$), so it is the standard basis.

// // A subtler example is $\\text{Span}\\{1, \\sin^2 x, \\cos^2 x\\}$ in the space of continuous functions. This set has three elements, but the identity $\\sin^2 x + \\cos^2 x = 1$ provides a dependence relation: $1 \\cdot 1 + (-1)\\sin^2 x + (-1)\\cos^2 x = 0$. The span is therefore two-dimensional, not three-dimensional. Any two of the three functions form a basis for the span — the third is redundant.

// // In abstract spaces, the column-matrix approach is unavailable. Testing whether a specific vector lies in a span, or whether a set spans the whole space, requires working directly from the definition: write the target as a combination and check whether the resulting equation has a solution. The algebraic structure of the particular space — polynomial coefficients, function identities, matrix entries — determines how this check proceeds.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: Diagnostic Questions about Span`,
// //     content: `Every span question — whether a given vector is reachable, whether a set covers $\\mathbb{R}^n$, which vectors are redundant, whether a set is a basis — reduces to building a matrix from the given vectors, row-reducing it, and inspecting the result. What changes between questions is which part of the reduced form to look at: the augmented column for membership, the rows for spanning, the columns for redundancy, both for a basis. The table below collects these questions side by side, showing what to set up, what to look for in the reduced form, and what a positive answer means in each case.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj2 aggregation, obj8 aggregation, obj9 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ in a vector space $V$, their span is the set of all linear combinations:

// @academic[formula_callout:Span (Set Definition)
// $$\\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} = \\left\\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{F}\\right\\}$$
// /linear-algebra/formulas#span_set_definition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Every choice of scalars $c_1, \\dots, c_k$ produces one vector in the span. As the scalars range over all real numbers, the span sweeps out an entire [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$.

// The span is always a subspace — in fact, the smallest subspace of $V$ that contains all of $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// @academic[formula_callout:Span Is Smallest Subspace
// $$\\text{Span}(K) = \\bigcap_{\\substack{W \\text{ subspace} \\\\ K \\subseteq W}} W$$
// /linear-algebra/formulas#span_is_smallest_subspace]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Adding two linear combinations of these vectors produces another linear combination, and scaling a linear combination by a scalar produces another, so both closure conditions hold automatically.

// By convention, the span of the empty set is $\\{\\mathbf{0}\\}$. With no vectors to combine, the only reachable point is the zero vector (the combination with no terms).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Geometric Interpretation`,
//     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, the span of a set of vectors is a flat subspace whose shape depends on how many [independent](!/linear-algebra/vector-spaces/linear-independence) vectors the set contains.

// The span of a single nonzero vector $\\mathbf{v}$ is the line $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ — a one-dimensional subspace passing through the origin in the direction of $\\mathbf{v}$.

// The span of two non-parallel vectors is a plane through the origin — a two-dimensional subspace. If the two vectors happen to be parallel, one is a scalar multiple of the other, and the span collapses to a line.

// The span of three vectors in $\\mathbb{R}^3$ that do not all lie in a single plane is all of $\\mathbb{R}^3$. If the three vectors are coplanar, the span is a plane. If two of the three are parallel, the span may be only a line.

// The pattern is consistent: the dimension of the span equals the number of independent vectors in the set, regardless of how many total vectors are present. Redundant vectors — those already in the span of the others — add nothing to the reach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Spanning Sets`,
//     content: `A set of vectors spans a vector space $V$ if $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = V$ — every vector in $V$ can be written as a linear combination of the set. When this holds, the set is called a spanning set for $V$.

// In $\\mathbb{R}^n$, a spanning set must contain at least $n$ vectors. Fewer than $n$ vectors cannot reach every direction — their span is a proper subspace of [dimension](!/linear-algebra/vector-spaces/dimension) less than $n$. A spanning set with exactly $n$ independent vectors is a [basis](!/linear-algebra/vector-spaces/basis). A spanning set with more than $n$ vectors contains redundancies that can be removed.

// The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with no redundancy. The set $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_1 + \\mathbf{e}_2\\}$ also spans $\\mathbb{R}^2$, but the third vector is redundant — it lies in the span of the first two. Removing it leaves a basis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Testing Whether a Vector Is in a Span`,
//     content: `The question "Is $\\mathbf{b}$ in $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$?" asks whether there exist scalars $c_1, \\dots, c_k$ such that $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$. This is a [linear system](!/linear-algebra/linear-systems): arrange the vectors as columns of a [matrix](!/linear-algebra/matrix) $A = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_k]$ and check whether $A\\mathbf{c} = \\mathbf{b}$ is consistent:

// @academic[formula_callout:Span Membership Criterion
// $$\\mathbf{b} \\in \\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\iff A\\mathbf{c} = \\mathbf{b} \\text{ is consistent}$$
// /linear-algebra/formulas#span_membership_criterion]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Row reduce the augmented matrix $[A \\mid \\mathbf{b}]$. If a row of the form $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ appears, the system is inconsistent and $\\mathbf{b}$ is not in the span.

// ## Example: In the Span

// Is $\\mathbf{b} = (5, 3, 7)$ in $\\text{Span}\\{(1, 0, 1), (0, 1, 2)\\}$? Form and reduce:

// $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 7 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 2 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & -4 \\end{pmatrix}$$

// The last row reads $0 = -4$, a contradiction. So $\\mathbf{b}$ is not in the span.

// ## Example: Not in the Span Versus In the Span

// Changing the target to $\\mathbf{b} = (5, 3, 11)$ and repeating:

// $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 11 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$

// No contradiction. The solution is $c_1 = 5$, $c_2 = 3$, so $(5, 3, 11) = 5(1, 0, 1) + 3(0, 1, 2)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Testing Whether a Set Spans Rⁿ`,
//     content: `The question "Does $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ span $\\mathbb{R}^n$?" asks whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every possible right-hand side $\\mathbf{b} \\in \\mathbb{R}^n$, where $A$ is the matrix with the vectors as columns.

// Row reduce $A$. The columns span $\\mathbb{R}^n$ if and only if every row of the echelon form contains a pivot. If any row is entirely zero, then for some choices of $\\mathbf{b}$ the augmented system will produce a $[0 \\; \\cdots \\; 0 \\mid d]$ contradiction, meaning those $\\mathbf{b}$ are unreachable.

// For the square case — $n$ vectors in $\\mathbb{R}^n$ — spanning reduces to a [determinant](!/linear-algebra/determinants) test: the columns span $\\mathbb{R}^n$ if and only if $\\det(A) \\neq 0$. This is equivalent to independence when the count matches the dimension, which is why the spanning and independence conditions coincide for sets of exactly $n$ vectors in $\\mathbb{R}^n$.

// Fewer than $n$ vectors can never span $\\mathbb{R}^n$. An $n \\times k$ matrix with $k < n$ has at most $k$ pivots, so at least $n - k$ rows of the echelon form will be zero. More than $n$ vectors can span $\\mathbb{R}^n$, but only if the set contains at least $n$ independent vectors among them — the extras are redundant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Span and Column Space`,
//     content: `The [column space](!/linear-algebra/vector-spaces/subspaces) of a matrix $A$ is exactly the span of its columns:

// $$\\text{Col}(A) = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// This identity connects the abstract concept of span to the concrete question of system solvability. The system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in the column space of $A$ — that is, if and only if $\\mathbf{b}$ is in the span of the columns.

// The rank of $A$ equals the dimension of the column space, which equals the number of independent columns. The pivot columns of the echelon form identify which original columns form a [basis](!/linear-algebra/vector-spaces/basis) for the column space. The non-pivot columns are redundant — they lie in the span of the pivot columns.

// This also explains why row reduction is the universal computational tool for span questions. Every question about span — membership, spanning, independence — translates into a question about the column space of some matrix, and row reduction answers all of them.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Redundancy and Reduction`,
//     content: `A spanning set may contain more vectors than necessary. A vector $\\mathbf{v}_j$ in a spanning set is redundant if removing it does not shrink the span:

// $$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}, \\mathbf{v}_{j+1}, \\dots, \\mathbf{v}_k\\}$$

// This happens exactly when $\\mathbf{v}_j$ is already a linear combination of the other vectors — it contributes no new directions.

// Removing all redundant vectors from a spanning set produces a basis: a minimal spanning set with no waste. The process can be carried out systematically via row reduction. Arrange the vectors as columns, reduce, and identify the pivot columns. The original vectors corresponding to pivot positions form a basis for the span. The non-pivot columns are the redundant ones.

// For example, if four vectors in $\\mathbb{R}^3$ are given and row reduction reveals pivots in columns $1$, $2$, and $4$, then the original first, second, and fourth vectors form a basis for the span. The third vector is a combination of the first two.

// This reduction process is always possible in finite-dimensional spaces: every spanning set can be trimmed to a basis, and every independent set can be extended to one. The basis sits at the exact boundary between "too few vectors to span" and "too many vectors to be independent."`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Span in Abstract Vector Spaces`,
//     content: `The definition of span — the set of all linear combinations — applies in any vector space, not just $\\mathbb{R}^n$.

// In the polynomial space $\\mathcal{P}_2$, the span of $\\{1, x, x^2\\}$ is all of $\\mathcal{P}_2$, since every polynomial $a + bx + cx^2$ of degree at most $2$ is a linear combination of these three. The set is independent and has the right count ($3 = \\dim(\\mathcal{P}_2)$), so it is the standard basis.

// A subtler example is $\\text{Span}\\{1, \\sin^2 x, \\cos^2 x\\}$ in the space of continuous functions. This set has three elements, but the identity $\\sin^2 x + \\cos^2 x = 1$ provides a dependence relation: $1 \\cdot 1 + (-1)\\sin^2 x + (-1)\\cos^2 x = 0$. The span is therefore two-dimensional, not three-dimensional. Any two of the three functions form a basis for the span — the third is redundant.

// In abstract spaces, the column-matrix approach is unavailable. Testing whether a specific vector lies in a span, or whether a set spans the whole space, requires working directly from the definition: write the target as a combination and check whether the resulting equation has a solution. The algebraic structure of the particular space — polynomial coefficients, function identities, matrix entries — determines how this check proceeds.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Diagnostic Questions about Span`,
//     content: `Every span question — whether a given vector is reachable, whether a set covers $\\mathbb{R}^n$, which vectors are redundant, whether a set is a basis — reduces to building a matrix from the given vectors, row-reducing it, and inspecting the result. What changes between questions is which part of the reduced form to look at: the augmented column for membership, the rows for spanning, the columns for redundancy, both for a basis. The table below collects these questions side by side, showing what to set up, what to look for in the reduced form, and what a positive answer means in each case.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }




//  const introContent = {
//   title: `Everything Reachable by Linear Combinations`,
//   content: `The span of a set of vectors is the collection of all their linear combinations — every vector that can be built by adding scaled copies of the given vectors. It is always a subspace, and it is the smallest subspace containing the original set. Span is the other half of what makes a basis: the half that guarantees complete coverage.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the span of a set of vectors?",
//     answer: "The span is the set of all linear combinations of the given vectors — every vector reachable by adding scaled copies of them. It is always a subspace, and it is the smallest subspace containing all the original vectors. Its dimension equals the number of independent vectors in the set.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you test if a vector is in a span?",
//     answer: "Arrange the spanning vectors as columns of a matrix A, then check if the system Ac = b is consistent by row reducing the augmented matrix [A | b]. If no contradiction row appears (no [0 ⋯ 0 | d] with d ≠ 0), the vector is in the span and the solution gives the coefficients.",
//     sectionId: "4"
//   },
//   obj3: {
//     question: "How do you test if a set spans Rⁿ?",
//     answer: "Arrange the vectors as columns and row reduce. The set spans Rⁿ if and only if every row contains a pivot. For exactly n vectors in Rⁿ, this is equivalent to the determinant being nonzero. Fewer than n vectors can never span Rⁿ.",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "What is the relationship between span and column space?",
//     answer: "The column space of a matrix A is exactly the span of its columns. The system Ax = b has a solution if and only if b is in the column space. The rank of A equals the dimension of the span, and pivot columns identify a basis for it.",
//     sectionId: "6"
//   },
//   obj5: {
//     question: "How do you remove redundant vectors from a spanning set?",
//     answer: "Arrange the vectors as columns and row reduce to identify pivot columns. The original vectors corresponding to pivot positions form a basis for the span — a minimal spanning set with no redundancy. Non-pivot columns are the redundant vectors that lie in the span of the pivot columns.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Span of Vectors",
//     "description": "Span in linear algebra: definition, geometric interpretation, testing membership and spanning, connection to column space, removing redundancy, and span in abstract vector spaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/span",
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
//       "name": "Span"
//     },
//     "teaches": [
//       "Span as the set of all linear combinations",
//       "Geometric interpretation: lines, planes, and higher",
//       "Testing whether a vector lies in a span",
//       "Testing whether a set spans Rⁿ",
//       "Span equals column space of the column matrix",
//       "Removing redundancy to extract a basis",
//       "Span in polynomial and function spaces",
//       "Unified diagnostic framework for span questions"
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
//         "name": "Span",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/span"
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
// //         url: "/linear-algebra/vector-spaces/span",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj2Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Span: Linear Combinations & Spanning Sets | Learn Math Class",
//       description: "Span in linear algebra: definition, geometric interpretation, testing membership and spanning, connection to column space, removing redundancy, and span in abstract vector spaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/span",
//       name: "Span of Vectors"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {

// export default function SpanPage({seoData, sectionsContent, introContent, obj2Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Span</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj2 aggregation, obj8 aggregation, obj9 summary capstone)

import TestSelector from '@/app/components/infographics/linear-algebra/TestSelector'
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import spanMembershipDiagrams from '@/app/components/linear-algebra copy/matrix/spanMembershipDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The span of a set of vectors is everything you can build from them with linear combinations. The page covers the definition and geometric meaning, spanning sets, how to test whether a vector is in a span and whether a set spans Rⁿ, the link to the column space, and how to remove redundant vectors.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="8,50 44,60 72,34 36,24" fill="#FAC775" fill-opacity="0.45" stroke="#854F0B" stroke-width="1"/><line x1="40" y1="42" x2="56.535719409724074" y2="38.32539568672799" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="58.0,38.0 54.7,40.6 53.9,37.0" fill="#185FA5"/><line x1="40" y1="42" x2="32.83205029433784" y2="31.248075441506767" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="32.0,30.0 35.6,32.1 32.6,34.2" fill="#185FA5"/><text x="40" y="74" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">span{u, v}</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Span in Abstract Vector Spaces"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Vector space","features":[{"id":"c1","name":"Spanning set","type":"text"},{"id":"c2","name":"Result","type":"text"},{"id":"c3","name":"Reason","type":"text"}],"items":[{"id":"r1","name":"𝒫₂ (polynomials of degree ≤ 2)","values":{"c1":"{1, x, x²}","c2":"spans all of 𝒫₂; dimension 3","c3":"three independent vectors — no relations among them; standard basis"}},{"id":"r2","name":"C(ℝ) (continuous real-valued functions)","values":{"c1":"{1, sin²x, cos²x}","c2":"spans a 2-dimensional subspace","c3":"the identity sin²x + cos²x = 1 forces 1 to be a combination of the others"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Geometric Interpretation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Set in ℝⁿ","features":[{"id":"c1","name":"Span dimension","type":"text"},{"id":"c2","name":"Geometric shape","type":"text"},{"id":"c3","name":"Note","type":"text"}],"items":[{"id":"r1","name":"1 nonzero vector","values":{"c1":"1","c2":"line through the origin","c3":"basis for the line"}},{"id":"r2","name":"2 parallel vectors","values":{"c1":"1","c2":"line through the origin","c3":"one is a scalar multiple of the other — the pair is redundant"}},{"id":"r3","name":"2 non-parallel vectors","values":{"c1":"2","c2":"plane through the origin","c3":"basis for the plane"}},{"id":"r4","name":"3 coplanar vectors in ℝ³","values":{"c1":"2","c2":"plane through the origin","c3":"the third vector lies in the span of two — redundant"}},{"id":"r5","name":"3 non-coplanar vectors in ℝ³","values":{"c1":"3","c2":"all of ℝ³","c3":"basis for ℝ³"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite", here: "#4" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Test vectors for linear independence", href: "/linear-algebra/vector-spaces/methods/linear-independence-test", desc: "Put the vectors in the columns of a matrix and count pivots, or use the determinant.", level: "composite" },
      { skill: "Test whether a set is a subspace", href: "/linear-algebra/vector-spaces/methods/subspace-test", desc: "Check the zero vector, closure under addition and closure under scalar multiplication.", level: "composite" },
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/span')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/linear-algebra/vector-spaces/span')
const keyWords = [
  "span linear algebra",
  "span of vectors",
  "linear combination span",
  "spanning set",
  "vector in span test",
  "span and column space",
  "span geometric interpretation",
  "does set span Rn",
  "spanning set basis",
  "redundant vectors span",
  "span subspace",
  "span abstract vector space",
  "row reduction span",
  "minimal spanning set"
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

// obj2 — aggregation: # vectors and configuration → span dimension and geometric shape
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Set in ℝⁿ</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Span dimension</th>
      <th style="${tableHeaders.aggregation}">Geometric shape</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 nonzero vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">line through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis for the line</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 parallel vectors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">line through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one is a scalar multiple of the other &mdash; the pair is redundant</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 non-parallel vectors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">plane through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis for the plane</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 coplanar vectors in ℝ³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">plane through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the third vector lies in the span of two &mdash; redundant</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3 non-coplanar vectors in ℝ³</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e;">all of ℝ³</td>
      <td style="padding: 12px 15px; color: #34495e;">basis for ℝ³</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: span in abstract vector spaces, two contrasting cases
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Vector space</th>
      <th style="${tableHeaders.aggregation}">Spanning set</th>
      <th style="${tableHeaders.aggregation}">Result</th>
      <th style="${tableHeaders.aggregation}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫₂ (polynomials of degree ≤ 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, x, x²}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spans all of 𝒫₂; dimension 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three independent vectors &mdash; no relations among them; standard basis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">C(ℝ) (continuous real-valued functions)</td>
      <td style="padding: 12px 15px; color: #34495e;">{1, sin²x, cos²x}</td>
      <td style="padding: 12px 15px; color: #34495e;">spans a 2-dimensional subspace</td>
      <td style="padding: 12px 15px; color: #34495e;">the identity sin²x + cos²x = 1 forces 1 to be a combination of the others</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: diagnostic span questions side by side
// obj9 — the four diagnostic questions, grouped by what they interrogate
const spanDiagnostics = {
  kicker: 'Vector spaces \u00B7 diagnostics',
  title: 'Four questions, one reduction',
  tallyLabel: 'questions',
  intro: 'Each question sets up a matrix, reduces it, and reads a different part of the result. The setup barely changes between them \u2014 what changes is where to look.',
  footnote: 'The common step is worth stating plainly: build a matrix from the vectors, reduce, inspect. Membership reads the augmented column, spanning reads the rows, redundancy reads the columns, and a basis needs both. Nothing here requires a technique the [reduction](!/linear-algebra/linear-systems/gaussian-elimination) does not already provide.',
  groups: [
    {
      heading: 'About a single vector',
      identities: [
        {
          name: 'Is b in the span?',
          anchor: '#4',
          formula: '$[\\,\\mathbf{v}_1 \\cdots \\mathbf{v}_k \\mid \\mathbf{b}\\,]$',
          condition: 'consistent \u21D2 yes',
          note: 'Augment the spanning vectors with $\\mathbf{b}$ and reduce. A row of the form $[\\,0 \\cdots 0 \\mid d\\,]$ with $d \\neq 0$ is a contradiction and settles it as no; anything else means $\\mathbf{b}$ is reachable, and the reduced form also hands you the coefficients that reach it.',
        },
      ],
    },
    {
      heading: 'About the whole set',
      identities: [
        {
          name: 'Does the set span $\\mathbb{R}^n$?',
          anchor: '#5',
          formula: '$\\operatorname{rank}(A) = n$',
          condition: 'a pivot in every **row**',
          strict: true,
          note: 'Vectors as columns of an $n \\times k$ matrix. Every row needs a pivot \u2014 a pivotless row is a direction of $\\mathbb{R}^n$ nothing in the set reaches. Note this is a condition on rows, while redundancy below is a condition on columns; confusing the two is the usual error.',
        },
        {
          name: 'Which vectors are redundant?',
          anchor: '#7',
          formula: 'columns of $A$ at the non-pivot positions of $\\operatorname{rref}(A)$ (one valid choice)',
          condition: 'a pivot in every **column** \u21D2 none',
          strict: true,
          note: 'A column without a pivot corresponds to a vector already in the span of the earlier ones, so it can be dropped without changing the span. The reduced form names which \u2014 removing them leaves a [minimal spanning set](!/linear-algebra/vector-spaces/basis).',
        },
        {
          name: 'Is the set a basis?',
          anchor: '#9',
          formula: '$\\det(A) \\neq 0$, $A$ square',
          condition: 'a pivot in every row **and** column',
          key: true,
          note: 'Both conditions at once: spanning with no redundancy. For $n$ vectors in $\\mathbb{R}^n$ the matrix is square, so the determinant test settles it in one step \u2014 which is the [invertibility equivalence](!/linear-algebra/matrix/inverse) restated for spanning sets.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ in a vector space $V$, their span is the set of all linear combinations:

// $$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k : c_1, \\dots, c_k \\in \\mathbb{R}\\}$$

// Every choice of scalars $c_1, \\dots, c_k$ produces one vector in the span. As the scalars range over all real numbers, the span sweeps out an entire [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$.

// The span is always a subspace — the smallest subspace of $V$ that contains all of $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$. Adding two linear combinations of these vectors produces another linear combination, and scaling a linear combination by a scalar produces another, so both closure conditions hold automatically.

// By convention, the span of the empty set is $\\{\\mathbf{0}\\}$. With no vectors to combine, the only reachable point is the zero vector (the combination with no terms).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Geometric Interpretation`,
//     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, the span of a set of vectors is a flat subspace whose shape depends on how many [independent](!/linear-algebra/vector-spaces/linear-independence) vectors the set contains.

// The span of a single nonzero vector $\\mathbf{v}$ is the line $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ — a one-dimensional subspace passing through the origin in the direction of $\\mathbf{v}$.

// The span of two non-parallel vectors is a plane through the origin — a two-dimensional subspace. If the two vectors happen to be parallel, one is a scalar multiple of the other, and the span collapses to a line.

// The span of three vectors in $\\mathbb{R}^3$ that do not all lie in a single plane is all of $\\mathbb{R}^3$. If the three vectors are coplanar, the span is a plane. If two of the three are parallel, the span may be only a line.

// The pattern is consistent: the dimension of the span equals the number of independent vectors in the set, regardless of how many total vectors are present. Redundant vectors — those already in the span of the others — add nothing to the reach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Spanning Sets`,
//     content: `A set of vectors spans a vector space $V$ if $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = V$ — every vector in $V$ can be written as a linear combination of the set. When this holds, the set is called a spanning set for $V$.

// In $\\mathbb{R}^n$, a spanning set must contain at least $n$ vectors. Fewer than $n$ vectors cannot reach every direction — their span is a proper subspace of [dimension](!/linear-algebra/vector-spaces/dimension) less than $n$. A spanning set with exactly $n$ independent vectors is a [basis](!/linear-algebra/vector-spaces/basis). A spanning set with more than $n$ vectors contains redundancies that can be removed.

// The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with no redundancy. The set $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_1 + \\mathbf{e}_2\\}$ also spans $\\mathbb{R}^2$, but the third vector is redundant — it lies in the span of the first two. Removing it leaves a basis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Testing Whether a Vector Is in a Span`,
//     content: `The question "Is $\\mathbf{b}$ in $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$?" asks whether there exist scalars $c_1, \\dots, c_k$ such that $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$. This is a [linear system](!/linear-algebra/linear-systems): arrange the vectors as columns of a [matrix](!/linear-algebra/matrix) $A = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_k]$ and check whether $A\\mathbf{c} = \\mathbf{b}$ is consistent.

// Row reduce the augmented matrix $[A \\mid \\mathbf{b}]$. If a row of the form $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ appears, the system is inconsistent and $\\mathbf{b}$ is not in the span.

// ## Example: In the Span

// Is $\\mathbf{b} = (5, 3, 7)$ in $\\text{Span}\\{(1, 0, 1), (0, 1, 2)\\}$? Form and reduce:

// $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 7 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 2 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & -4 \\end{pmatrix}$$

// The last row reads $0 = -4$, a contradiction. So $\\mathbf{b}$ is not in the span.

// ## Example: Not in the Span Versus In the Span

// Changing the target to $\\mathbf{b} = (5, 3, 11)$ and repeating:

// $$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 11 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$

// No contradiction. The solution is $c_1 = 5$, $c_2 = 3$, so $(5, 3, 11) = 5(1, 0, 1) + 3(0, 1, 2)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Testing Whether a Set Spans Rⁿ`,
//     content: `The question "Does $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ span $\\mathbb{R}^n$?" asks whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every possible right-hand side $\\mathbf{b} \\in \\mathbb{R}^n$, where $A$ is the matrix with the vectors as columns.

// Row reduce $A$. The columns span $\\mathbb{R}^n$ if and only if every row of the echelon form contains a pivot. If any row is entirely zero, then for some choices of $\\mathbf{b}$ the augmented system will produce a $[0 \\; \\cdots \\; 0 \\mid d]$ contradiction, meaning those $\\mathbf{b}$ are unreachable.

// For the square case — $n$ vectors in $\\mathbb{R}^n$ — spanning reduces to a [determinant](!/linear-algebra/determinants) test: the columns span $\\mathbb{R}^n$ if and only if $\\det(A) \\neq 0$. This is equivalent to independence when the count matches the dimension, which is why the spanning and independence conditions coincide for sets of exactly $n$ vectors in $\\mathbb{R}^n$.

// Fewer than $n$ vectors can never span $\\mathbb{R}^n$. An $n \\times k$ matrix with $k < n$ has at most $k$ pivots, so at least $n - k$ rows of the echelon form will be zero. More than $n$ vectors can span $\\mathbb{R}^n$, but only if the set contains at least $n$ independent vectors among them — the extras are redundant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Span and Column Space`,
//     content: `The [column space](!/linear-algebra/vector-spaces/subspaces) of a matrix $A$ is exactly the span of its columns:

// $$\\text{Col}(A) = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// This identity connects the abstract concept of span to the concrete question of system solvability. The system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in the column space of $A$ — that is, if and only if $\\mathbf{b}$ is in the span of the columns.

// The rank of $A$ equals the dimension of the column space, which equals the number of independent columns. The pivot columns of the echelon form identify which original columns form a [basis](!/linear-algebra/vector-spaces/basis) for the column space. The non-pivot columns are redundant — they lie in the span of the pivot columns.

// This also explains why row reduction is the universal computational tool for span questions. Every question about span — membership, spanning, independence — translates into a question about the column space of some matrix, and row reduction answers all of them.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Redundancy and Reduction`,
//     content: `A spanning set may contain more vectors than necessary. A vector $\\mathbf{v}_j$ in a spanning set is redundant if removing it does not shrink the span:

// $$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}, \\mathbf{v}_{j+1}, \\dots, \\mathbf{v}_k\\}$$

// This happens exactly when $\\mathbf{v}_j$ is already a linear combination of the other vectors — it contributes no new directions.

// Removing all redundant vectors from a spanning set produces a basis: a minimal spanning set with no waste. The process can be carried out systematically via row reduction. Arrange the vectors as columns, reduce, and identify the pivot columns. The original vectors corresponding to pivot positions form a basis for the span. The non-pivot columns are the redundant ones.

// For example, if four vectors in $\\mathbb{R}^3$ are given and row reduction reveals pivots in columns $1$, $2$, and $4$, then the original first, second, and fourth vectors form a basis for the span. The third vector is a combination of the first two.

// This reduction process is always possible in finite-dimensional spaces: every spanning set can be trimmed to a basis, and every independent set can be extended to one. The basis sits at the exact boundary between "too few vectors to span" and "too many vectors to be independent."`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Span in Abstract Vector Spaces`,
//     content: `The definition of span — the set of all linear combinations — applies in any vector space, not just $\\mathbb{R}^n$.

// In the polynomial space $\\mathcal{P}_2$, the span of $\\{1, x, x^2\\}$ is all of $\\mathcal{P}_2$, since every polynomial $a + bx + cx^2$ of degree at most $2$ is a linear combination of these three. The set is independent and has the right count ($3 = \\dim(\\mathcal{P}_2)$), so it is the standard basis.

// A subtler example is $\\text{Span}\\{1, \\sin^2 x, \\cos^2 x\\}$ in the space of continuous functions. This set has three elements, but the identity $\\sin^2 x + \\cos^2 x = 1$ provides a dependence relation: $1 \\cdot 1 + (-1)\\sin^2 x + (-1)\\cos^2 x = 0$. The span is therefore two-dimensional, not three-dimensional. Any two of the three functions form a basis for the span — the third is redundant.

// In abstract spaces, the column-matrix approach is unavailable. Testing whether a specific vector lies in a span, or whether a set spans the whole space, requires working directly from the definition: write the target as a combination and check whether the resulting equation has a solution. The algebraic structure of the particular space — polynomial coefficients, function identities, matrix entries — determines how this check proceeds.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Diagnostic Questions about Span`,
//     content: `Every span question — whether a given vector is reachable, whether a set covers $\\mathbb{R}^n$, which vectors are redundant, whether a set is a basis — reduces to building a matrix from the given vectors, row-reducing it, and inspecting the result. What changes between questions is which part of the reduced form to look at: the augmented column for membership, the rows for spanning, the columns for redundancy, both for a basis. The table below collects these questions side by side, showing what to set up, what to look for in the reduced form, and what a positive answer means in each case.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj2 aggregation, obj8 aggregation, obj9 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: u = (1, 2) and v = (3, 1) in the plane, against
// w = (2, 4) on its own. Old obj1 text is kept in sectionsContent.obj1,
// unused; its two formula boxes with links, four passages and the punchline
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciReachTable = ciTableOpen(['target', 'weights a, b', 'check: a·(1, 2) + b·(3, 1)']) +
  ciRow(['(5, 5)', '2, 1', '(2, 4) + (3, 1) = (5, 5)']) +
  ciRow(['(7, 4)', '1, 2', '(1, 2) + (6, 2) = (7, 4)'], { shade: true }) +
  ciRow(['(1, −3)', '−2, 1', '(−2, −4) + (3, 1) = (1, −3)']) +
  ciRow(['(0, 0)', '0, 0', '(0, 0)'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ in a vector space $V$, their span is the set of all linear combinations:

@academic[formula_callout:Span (Set Definition)
$$\\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} = \\left\\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{F}\\right\\}$$
/linear-algebra/formulas#span_set_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Every choice of scalars $c_1, \\dots, c_k$ produces one vector in the span. As the scalars range over all of $\\mathbb{F}$, the span sweeps out an entire [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$.

The span is always a subspace — in fact, the smallest subspace of $V$ that contains all of $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

@academic[formula_callout:Span Is Smallest Subspace
$$\\text{Span}(K) = \\bigcap_{\\substack{W \\text{ subspace} \\\\ K \\subseteq W}} W$$
/linear-algebra/formulas#span_is_smallest_subspace]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Adding two linear combinations of these vectors produces another linear combination, and scaling a linear combination by a scalar produces another, so both closure conditions hold automatically.

By convention, the span of the empty set is $\\{\\mathbf{0}\\}$. With no vectors to combine, the only reachable point is the zero vector (the combination with no terms).

@academic[punchline:The span of a set is the smallest subspace containing it: everything its vectors can build, and nothing more.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Span Notation`,
    lead: `Braces or parentheses after the operator, the angle-bracket rival from algebra, and the hollow letter that stands for whichever field you brought.`,
    inherited: `Bold vectors, subscripts and $\\mathbb{R}^n$ — [vector notation](!/linear-algebra/vectors/basic-operations#notation); the set braces and the such-that bar — [set notation](!/set-theory/basics).`,
    entries: [
      {
        id: 'span-delimiters',
        tex: `$\\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\}$ · $\\text{Span}(K)$`,
        read: `The span of the vectors; the span of the set K`,
        means: `Two delimiter habits for one operator, both in the **Definition** above: braces when the vectors are **listed** — the braces literally build the set being spanned — and parentheses when the set already has a name. Lowercase $\\operatorname{span}$ and capitalized $\\text{Span}$ circulate equally.`,
        cases: `The convention pays off at the edge: $\\text{Span}\\{\\} = \\{\\mathbf{0}\\}$ reads cleanly — the braces show the empty list, and the answer is the zero subspace, not the empty set.`,
        alsoWritten: `$\\operatorname{span}(\\mathbf{v}_1, \\ldots, \\mathbf{v}_k)$ — parentheses around a list, common in applied texts; harmless, since the operator deduplicates anyway.`,
        confusedWith: `The set itself. $\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$ has two elements; $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$ has infinitely many — dropping the operator collapses a plane to two points.`,
      },
      {
        id: 'angle-bracket-span',
        tex: `$\\langle \\mathbf{v}_1, \\ldots, \\mathbf{v}_k \\rangle$`,
        read: `The subspace generated by the vectors`,
        means: `The algebraist's spelling: angle brackets for “generated by”, imported from group and ring theory where $\\langle g \\rangle$ generates a subgroup. Same object as the span — different tribe.`,
        cases: `Linear algebra texts mostly avoid it for exactly one reason: the same brackets carry the [inner product](!/linear-algebra/orthogonality/inner-product) $\\langle \\mathbf{u}, \\mathbf{v} \\rangle$ — and with two vectors inside, $\\langle \\mathbf{u}, \\mathbf{v} \\rangle$ is genuinely ambiguous between a subspace and a scalar.`,
        alsoWritten: `$\\langle K \\rangle$ for a whole set, mirroring $\\text{Span}(K)$.`,
        confusedWith: `Angle-bracket components $\\langle 3, 4 \\rangle$ from American calculus texts — a third job for the same brackets, noted at [vector notation](!/linear-algebra/vectors/basic-operations#notation). Three meanings, one glyph pair: components, span, inner product.`,
      },
      {
        id: 'field-letter',
        tex: `$c_i \\in \\mathbb{F}$`,
        read: `The scalars come from the field F`,
        means: `Hollow $\\mathbb{F}$ is a placeholder: **whatever field the space is built over** — $\\mathbb{R}$ in this section, $\\mathbb{C}$ in complex spaces. Writing $\\mathbb{F}$ instead of $\\mathbb{R}$ signals that nothing in the statement depends on which one.`,
        cases: `The definition above quietly uses it: scalars range over $\\mathbb{F}$, so the same line defines real and complex spans at once. Concrete pages instantiate it; abstract ones leave it hollow.`,
        alsoWritten: `$K$ or $k$ — the algebraists' field letters (from German **Körper**); $\\mathbb{F}_p$ with a subscript names the finite fields.`,
        confusedWith: `A specific number system. $\\mathbb{F}$ joins the blackboard family $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ — but unlike them it names no fixed set; it is a variable wearing the family's typeface.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
  },
  obj2: {
    title: `Geometric Interpretation`,
    content: `@fact[almost-parallel-vectors-span-the-plane]@

In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, the span of a set of vectors is a flat subspace whose shape depends on how many [independent](!/linear-algebra/vector-spaces/linear-independence) vectors the set contains.

The span of a single nonzero vector $\\mathbf{v}$ is the line $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ — a one-dimensional subspace passing through the origin in the direction of $\\mathbf{v}$.

The span of two non-parallel vectors is a plane through the origin — a two-dimensional subspace. If the two vectors happen to be parallel, one is a scalar multiple of the other, and the span collapses to a line.

The span of three vectors in $\\mathbb{R}^3$ that do not all lie in a single plane is all of $\\mathbb{R}^3$. If the three vectors are coplanar, the span is a plane. If two of the three are parallel, the span may be only a line.

The pattern is consistent: [the dimension of the span](https://calculatematrix.com/matrix-calculators/matrix-rank#about) equals the largest number of independent vectors in the set, regardless of how many total vectors are present. Redundant vectors — those already in the span of the others — add nothing to the reach.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Spanning Sets`,
    content: `A set of vectors spans a vector space $V$ if $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = V$ — every vector in $V$ can be written as a linear combination of the set. When this holds, the set is called a spanning set for $V$.

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Treating the count as enough
Calling $(1, 2)$, $(2, 4)$, $(3, 6)$ a spanning set of $\\mathbb{R}^2$ because there are at least two of them ignores that all three are multiples of $(1, 2)$. Their span is the line $y = 2x$, and $(1, 0)$ is never reached.
[Read more](!#pitfall-treating-the-count-as-enough)]@

Fewer than $n$ vectors [cannot reach every direction](https://linearalgebranotes.com/spaces/dimension#rule-size-bounds) — their span is a proper subspace of [dimension](!/linear-algebra/vector-spaces/dimension) less than $n$. A spanning set with exactly $n$ independent vectors is a [basis](!/linear-algebra/vector-spaces/basis). A spanning set with more than $n$ vectors contains redundancies that can be removed.

The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with no redundancy. The set $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_1 + \\mathbf{e}_2\\}$ also spans $\\mathbb{R}^2$, but the third vector is redundant — it lies in the span of the first two. Removing it leaves a basis.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Testing Whether a Vector Is in a Span`,
    content: `The question "Is $\\mathbf{b}$ in $\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$?" asks whether there exist scalars $c_1, \\dots, c_k$ such that $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$. This is a [linear system](!/linear-algebra/linear-systems): arrange the vectors as columns of a [matrix](!/linear-algebra/matrix) $A = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_k]$ and check whether $A\\mathbf{c} = \\mathbf{b}$ is consistent:

@academic[formula_callout:Span Membership Criterion
$$\\mathbf{b} \\in \\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\iff A\\mathbf{c} = \\mathbf{b} \\text{ is consistent}$$
/linear-algebra/formulas#span_membership_criterion]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[Row reduce the augmented matrix](https://calculatematrix.com/vector-calculators/linear-combination#span) $[A \\mid \\mathbf{b}]$. If a row of the form $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ appears, the system is inconsistent and $\\mathbf{b}$ is not in the span.

## Example: Not in the Span

Is $\\mathbf{b} = (5, 3, 7)$ in $\\text{Span}\\{(1, 0, 1), (0, 1, 2)\\}$? Form and reduce:

@academic[formula_callout:Testing Whether a Vector Is in a Span
$$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 7 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 2 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & -4 \\end{pmatrix}$$]@

The last row reads $0 = -4$, a contradiction. So $\\mathbf{b}$ is not in the span.

## Example: In the Span

Changing the target to $\\mathbf{b} = (5, 3, 11)$ and repeating:

@academic[formula_callout:Testing Whether a Vector Is in a Span
$$\\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 1 & 2 & 11 \\end{pmatrix} \\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$]@

No contradiction. The solution is $c_1 = 5$, $c_2 = 3$, so $(5, 3, 11) = 5(1, 0, 1) + 3(0, 1, 2)$.

@academic[pitfall,aside:true,width:35%:Reducing without the target column
Reducing only $A = [(1, 0, 1) \\; (0, 1, 2)]$ finds a pivot in each column, whatever $\\mathbf{b}$ is, and would put $(5, 3, 7)$ in the span. With $\\mathbf{b}$ attached the last row reads $0 = -4$, so it is not.
[Read more](!#pitfall-reducing-without-the-target-column)]@

Both examples use the same two vectors, so the first two columns reduce in exactly the same way in each: pivots in rows $1$ and $2$, and zeros beneath them in row $3$. The two examples part only in the last column. Its third entry ends as $-4$ for $(5, 3, 7)$ and as $0$ for $(5, 3, 11)$, and that one entry is the whole difference between a vector outside the span and a vector inside it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Testing Whether a Set Spans Rⁿ`,
    content: `The question "Does $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ span $\\mathbb{R}^n$?" asks whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every possible right-hand side $\\mathbf{b} \\in \\mathbb{R}^n$, where $A$ is the matrix with the vectors as columns.

Row reduce $A$. The columns span $\\mathbb{R}^n$ if and only if [every row of the echelon form contains a pivot](https://linearalgebranotes.com/spaces/column-space#rule-full-row-rank). If any row is entirely zero, then for some choices of $\\mathbf{b}$ the augmented system will produce a $[0 \\; \\cdots \\; 0 \\mid d]$ contradiction, meaning those $\\mathbf{b}$ are unreachable.

@academic[pitfall,aside:true,width:35%:Looking for pivots in the columns
Saying $(1, 0)$, $(0, 1)$, $(1, 1)$ fail to span $\\mathbb{R}^2$ because column $3$ of $\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}$ has no pivot reads the wrong direction. Both rows have a pivot, so the set spans $\\mathbb{R}^2$.
[Read more](!#pitfall-looking-for-pivots-in-the-columns)]@

For the square case — $n$ vectors in $\\mathbb{R}^n$ — spanning reduces to a [determinant](!/linear-algebra/determinants) test: the columns span $\\mathbb{R}^n$ if and only if $\\det(A) \\neq 0$. This is equivalent to independence when the count matches the dimension, which is why the spanning and independence conditions coincide for sets of exactly $n$ vectors in $\\mathbb{R}^n$.

Fewer than $n$ vectors can never span $\\mathbb{R}^n$. An $n \\times k$ matrix with $k < n$ has at most $k$ pivots, so at least $n - k$ rows of the echelon form will be zero. More than $n$ vectors can span $\\mathbb{R}^n$, but only if the set contains at least $n$ independent vectors among them — the extras are redundant.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Span and Column Space`,
    content: `The [column space](!/linear-algebra/vector-spaces/subspaces) of a matrix $A$ is exactly the span of its columns:

@academic[formula_callout:Span and Column Space
$$\\text{Col}(A) = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$]@



This identity connects the abstract concept of span to the concrete question of system solvability. The system $A\\mathbf{x} = \\mathbf{b}$ [has a solution if and only if](https://linearalgebranotes.com/systems/consistency#rule-column-space) $\\mathbf{b}$ lies in the column space of $A$ — that is, if and only if $\\mathbf{b}$ is in the span of the columns.

The rank of $A$ [equals the dimension of the column space](https://linearalgebranotes.com/spaces/column-space#rule-dimension-is-rank), which equals the number of independent columns. The pivot columns of the echelon form identify which original columns form a [basis](!/linear-algebra/vector-spaces/basis) for the column space. The non-pivot columns are redundant — they lie in the span of the pivot columns.

This also explains why row reduction is the universal computational tool for span questions. Every question about span — membership, spanning, independence — translates into a question about the column space of some matrix, and row reduction answers all of them.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Redundancy and Reduction`,
    content: `A spanning set may contain more vectors than necessary. A vector $\\mathbf{v}_j$ in a spanning set is redundant if removing it does not shrink the span:

@academic[formula_callout:Redundancy and Reduction
$$\\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}, \\mathbf{v}_{j+1}, \\dots, \\mathbf{v}_k\\}$$]@

This happens exactly when $\\mathbf{v}_j$ [is already a linear combination of the other vectors](https://linearalgebranotes.com/vectors/span#rule-redundant) — it contributes no new directions.

Removing redundant vectors from a spanning set one at a time, until none is left, produces a basis: a minimal spanning set with no waste. The process can be carried out systematically via row reduction. [Arrange the vectors as columns, reduce, and identify the pivot columns](https://calculatematrix.com/matrix-calculators/column-space#method). The original vectors corresponding to pivot positions form a basis for the span. The non-pivot columns are redundant: removing all of them leaves the span unchanged.

@academic[pitfall,aside:true,width:35%:Using the echelon columns as the basis
For $(1, 0, 1)$, $(0, 1, 2)$, $(1, 1, 3)$ the pivot columns of the echelon form are $(1, 0, 0)$ and $(0, 1, 0)$, which span the plane $z = 0$ and miss $(1, 0, 1)$. The basis is the original pair $(1, 0, 1)$, $(0, 1, 2)$.
[Read more](!#pitfall-using-the-echelon-columns-as-the-basis)]@

For example, if four vectors in $\\mathbb{R}^3$ are given and row reduction reveals pivots in columns $1$, $2$, and $4$, then the original first, second, and fourth vectors form a basis for the span. The third vector is a combination of the first two.

This reduction process is always possible in finite-dimensional spaces: [every spanning set can be trimmed to a basis](https://linearalgebranotes.com/spaces/basis#rule-shrink-to-basis), and every independent set can be extended to one. The basis sits at the exact boundary between "too few vectors to span" and "too many vectors to be independent."`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Span in Abstract Vector Spaces`,
    content: `The definition of span — the set of all linear combinations — applies in any vector space, not just $\\mathbb{R}^n$.



In the polynomial space $\\mathcal{P}_2$, the span of $\\{1, x, x^2\\}$ is all of $\\mathcal{P}_2$, since every polynomial $a + bx + cx^2$ of degree at most $2$ is a linear combination of these three. The set is independent and has the right count ($3 = \\dim(\\mathcal{P}_2)$), so it is the standard basis.

@academic[example:Example
A subtler example is $\\text{Span}\\{1, \\sin^2 x, \\cos^2 x\\}$ in the space of continuous functions. This set has three elements, but the identity $\\sin^2 x + \\cos^2 x = 1$ provides a dependence relation: $1 \\cdot 1 + (-1)\\sin^2 x + (-1)\\cos^2 x = 0$. The span is therefore two-dimensional, not three-dimensional. Any two of the three functions form a basis for the span — the third is redundant.]@

In abstract spaces, the column-matrix approach is unavailable. Testing whether a specific vector lies in a span, or whether a set spans the whole space, requires working directly from the definition: write the target as a combination and check whether the resulting equation has a solution. The algebraic structure of the particular space — polynomial coefficients, function identities, matrix entries — determines how this check proceeds.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: Diagnostic Questions about Span`,
    content: `Every span question — whether a given vector is reachable, whether a set covers $\\mathbb{R}^n$, which vectors are redundant, whether a set is a basis — reduces to building a matrix from the given vectors, row-reducing it, and inspecting the result. What changes between questions is which part of the reduced form to look at: the augmented column for membership, the rows for spanning, the columns for redundancy, both for a basis. The table below collects these questions side by side, showing what to set up, what to look for in the reduced form, and what a positive answer means in each case.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers to span questions. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reads the reduction the wrong way. Having $n$ vectors does not guarantee spanning $\\mathbb{R}^n$, deciding whether $\\mathbf{b}$ is in a span needs the augmented column, spanning needs a pivot in every row, and a basis of the span keeps the original vectors at the pivot positions. Counting the rows that hold a pivot, or substituting the combination back, catches each slip.`,
    link: ``,
  },
}




 const introContent = {
  title: `Everything Reachable by Linear Combinations`,
  content: `The span of a set of vectors is the collection of all their linear combinations — every vector that can be built by adding scaled copies of the given vectors. It is always a subspace, and it is the smallest subspace containing the original set. Span is the other half of what makes a basis: the half that guarantees complete coverage.

For step-by-step results on your own numbers, use the [linear combination](https://calculatematrix.com/vector-calculators/linear-combination) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the span of
// the empty set (one sentence under "Definition"), pivots in columns vs rows
// (pitfall box under "Testing Whether a Set Spans"), Lights Out (fact box
// under "Span and Column Space") and e^x outside the span of the powers of x
// (fact box under "Span in Abstract Vector Spaces"). Echelon columns as a
// basis left to fundamental-spaces.
const faqQuestions = {
  obj1: {
    question: "Is $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$ the same as $\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$?",
    answer: "Not remotely. The braces alone name a set with exactly two elements; wrapping them in the span operator produces a subspace with infinitely many. Dropping the word collapses an entire plane down to two points, which is why the operator has to be written even though the braces beside it look like the whole story.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does $\\langle \\mathbf{u}, \\mathbf{v} \\rangle$ mean a span or an inner product?",
    answer: "With two vectors inside, genuinely either, which is why linear algebra texts mostly avoid angle brackets for span. The same pair of glyphs carries three jobs across mathematics: components in some calculus texts, span in some algebra texts, and the inner product almost everywhere else. Only surrounding context resolves it.",
    sectionId: "notation"
  },
  obj3: {
    question: "What is $\\mathbb{F}$ in these definitions?",
    answer: "A placeholder for whichever field the scalars come from, usually $\\mathbb{R}$ or $\\mathbb{C}$. It joins the blackboard-bold family in appearance but differs in kind: $\\mathbb{R}$ and $\\mathbb{Z}$ name fixed sets, whereas $\\mathbb{F}$ names none. Writing definitions over $\\mathbb{F}$ states the real and complex cases in a single line.",
    sectionId: "notation"
  },
  obj4: {
    question: "What is the span of the empty set?",
    answer: "The zero subspace $\\{\\mathbf{0}\\}$, not the empty set. With no vectors to combine, the only linear combination is the one with no terms, and that empty combination is $\\mathbf{0}$. The convention also matches the span being the smallest subspace containing the given vectors: every subspace contains the empty set, and the smallest subspace of all is $\\{\\mathbf{0}\\}$.",
    sectionId: "1"
  },
  obj5: {
    question: "Does a column without a pivot mean the vectors do not span?",
    answer: "No. Spanning $\\mathbb{R}^n$ is read from the rows: the set spans exactly when every row of the echelon form holds a pivot. A column without a pivot says something else, that its vector is redundant. For $(1, 0)$, $(0, 1)$, $(1, 1)$ the third column has no pivot, yet both rows do, so the set spans $\\mathbb{R}^2$ and $(1, 1) = (1, 0) + (0, 1)$ is simply spare.",
    sectionId: "5"
  },
  obj6: {
    question: "Can every Lights Out puzzle be solved?",
    answer: "No, on the $5 \\times 5$ board only $1$ starting pattern in $4$ can be cleared. Pressing a light flips it and its edge neighbours, and pressing twice undoes itself, so the arithmetic is mod $2$. A pattern is clearable exactly when it lies in the column space of a $25 \\times 25$ matrix, and that matrix has rank $23$, so its column space holds $2^{23}$ of the $2^{25}$ patterns.",
    sectionId: "6"
  },
  obj7: {
    question: "Is $e^x$ in the span of $1, x, x^2, \\ldots$?",
    answer: "No. A linear combination has finitely many terms, so the span of all the powers of $x$ holds only polynomials. The series $e^x = 1 + x + \\frac{x^2}{2} + \\cdots$ uses nothing but these powers, but it is an infinite sum, not a linear combination, and $e^x$ is not a polynomial. Reaching it needs limits, which the definition of span does not include.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Span of Vectors",
    "description": "Span in linear algebra: definition, geometric interpretation, testing membership and spanning, connection to column space, removing redundancy, and span in abstract vector spaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/span",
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
      "name": "Span"
    },
    "teaches": [
      "Span as the set of all linear combinations",
      "Geometric interpretation: lines, planes, and higher",
      "Testing whether a vector lies in a span",
      "Testing whether a set spans Rⁿ",
      "Span equals column space of the column matrix",
      "Removing redundancy to extract a basis",
      "Span in polynomial and function spaces",
      "Unified diagnostic framework for span questions"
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
        "name": "Span",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/span"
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
//         url: "/linear-algebra/vector-spaces/span",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    reachTable: ciReachTable,
  };

  const demoUnits = {
    geometry: demoUnitFrame({
      svg: [spanIndependenceDiagrams.independent, spanIndependenceDiagrams.dependent],
      caption: 'A span filling the plane, then collapsing to a line',
      text: 'Above, the shaded region reaches every point because the two arrows supply two genuinely different directions. Below, the second arrow lies along the first, and the span has shrunk to the line they share &#8212; two vectors, but only one direction between them. What a span can reach is fixed by directions, never by how many vectors are listed. Drag the arrows and watch the region change on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
    // Section 4 is the algebraic test, not the geometry, so the
    // symbolic membership tool is the right picture here.
    membership: demoUnitFrame({
      svg: spanMembershipDiagrams.membership,
      caption: 'Solving for the weights that reach b',
      text: 'The candidate vector has been placed as the right-hand side and the spanning vectors as the columns, turning "is b in the span" into a system to solve. A consistent system means a set of weights exists and b is reachable; an inconsistent one means no combination lands on it. Try a vector that misses, and watch the contradiction row appear, on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span membership tester',
    }),
    spansPlaneOnly: demoUnitFrame({
      svg: spanMembershipDiagrams.rank,
      caption: 'Two vectors cannot span R&#179;',
      text: 'The columns v&#8321; = (1, 0, 1) and v&#8322; = (0, 1, 1) reduce to two pivots: rank 2. A set spans R<sup>n</sup> exactly when its rank is n, and here n = 3, so these two vectors span only a plane inside R<sup>3</sup> &#8212; any target off that plane is out of reach. Test targets against this plane on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span and membership visualizer',
    }),
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-the-count-as-enough', name: `Treating the count as enough`, errorAt: 0,
        what: `A set with at least $n$ vectors is taken to span $\\mathbb{R}^n$ without any further check. The count is needed for spanning, but it does not guarantee it.`,
        wrong: [`The set $\\{(1, 2), (2, 4), (3, 6)\\}$ has three vectors in $\\mathbb{R}^2$, more than the two required, so it is called a spanning set.`],
        right: [`$(2, 4) = 2(1, 2)$ and $(3, 6) = 3(1, 2)$, so every combination is a multiple of $(1, 2)$:
$$c_1(1, 2) + c_2(2, 4)$$
$$+ c_3(3, 6) = (c_1 + 2c_2 + 3c_3)(1, 2)$$`, `The span is the line $y = 2x$. Testing $\\mathbf{b} = (1, 0)$ shows the gap:
$$\\left(\\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\\\ 2 & 4 & 6 & 0 \\end{array}\\right)$$
$$\\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\\\ 0 & 0 & 0 & -2 \\end{array}\\right)$$`, `The last row reads $0 = -2$, so $(1, 0)$ is not in the span, and the set does not span $\\mathbb{R}^2$.`],
        why: `The rule says a spanning set of $\\mathbb{R}^n$ needs at least $n$ vectors. Read backwards, it turns into "$n$ vectors are enough", which is a different and false statement.`,
        check: `Row-reduce and count the rows that hold a pivot. Here the echelon form of the coefficient matrix has one pivot row out of two, so the set misses a direction.` },
      { id: 'reducing-without-the-target-column', name: `Reducing without the target column`, errorAt: 0,
        what: `To decide whether $\\mathbf{b}$ is in a span, only the matrix $A$ of the given vectors is reduced. When every column of $A$ has a pivot, $\\mathbf{b}$ is declared to be in the span.`,
        wrong: [`For $\\mathbf{b} = (5, 3, 7)$ and the vectors $(1, 0, 1)$, $(0, 1, 2)$,
$$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 2 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 2 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$$`, `Both columns have a pivot, so $(5, 3, 7)$ is called a member of the span.`],
        right: [`Reduce the augmented matrix $[A \\mid \\mathbf{b}]$, as in the first example of the membership section. The same steps end in the row $[0 \\; 0 \\mid -4]$, which reads $0 = -4$. The system is inconsistent and $(5, 3, 7)$ is not in the span. Pivots in every column of $A$ only say that the two vectors are independent, and that is true whichever $\\mathbf{b}$ is tested.`],
        why: `The independence test reduces $A$ alone, and the membership test looks almost the same, so the extra column is dropped.`,
        check: `Substitute the combination back. The first two rows force $c_1 = 5$ and $c_2 = 3$, and $5(1, 0, 1) + 3(0, 1, 2) = (5, 3, 11)$, not $(5, 3, 7)$.` },
      { id: 'looking-for-pivots-in-the-columns', name: `Looking for pivots in the columns`, errorAt: 0,
        what: `To decide whether a set spans $\\mathbb{R}^n$, the columns of the echelon form are searched for pivots. A column without a pivot is taken to mean that the set fails to span.`,
        wrong: [`For $\\{(1, 0), (0, 1), (1, 1)\\}$ the matrix is already in echelon form,
$$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}$$`, `Column $3$ has no pivot, so the set is said not to span $\\mathbb{R}^2$.`],
        right: [`Spanning is read from the rows. Both rows hold a pivot, so $A\\mathbf{c} = \\mathbf{b}$ is consistent for every $\\mathbf{b} = (b_1, b_2)$: with the free variable $c_3 = 0$, the solution is $c_1 = b_1$, $c_2 = b_2$. The set spans $\\mathbb{R}^2$. The pivotless column says something else: $(1, 1)$ is redundant, since $(1, 1) = (1, 0) + (0, 1)$.`],
        why: `The independence test reads the columns, and both tests use the same echelon form, so the habit of checking columns carries over.`,
        check: `Count the rows that hold a pivot and compare with $n$. Or test one target directly: $(2, -3) = 2(1, 0) - 3(0, 1) + 0(1, 1)$.` },
      { id: 'using-the-echelon-columns-as-the-basis', name: `Using the echelon columns as the basis`, errorAt: 1,
        what: `To trim a spanning set to a basis, the vectors are row-reduced and the pivot columns of the echelon form are kept as the basis. Row operations change the columns, so these are not the vectors that were given.`,
        wrong: [`For $(1, 0, 1)$, $(0, 1, 2)$, $(1, 1, 3)$,`, `$$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 1 & 2 & 3 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 2 & 2 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$$`, `The pivots are in columns $1$ and $2$, and the basis is written as $\\{(1, 0, 0), (0, 1, 0)\\}$.`],
        right: [`For $(1, 0, 1)$, $(0, 1, 2)$, $(1, 1, 3)$,`, `The pivot positions point back to the original vectors. The basis is $\\{(1, 0, 1), (0, 1, 2)\\}$, and the third vector is redundant: $(1, 1, 3) = (1, 0, 1) + (0, 1, 2)$. The span is the plane $z = x + 2y$, while $(1, 0, 0)$ and $(0, 1, 0)$ span the different plane $z = 0$.`],
        why: `The echelon form is the matrix at hand once the reduction is finished. Row operations keep the relations among the columns, which is why the pivot positions are right, but they change the columns themselves.`,
        check: `Test a basis vector against the original set. Every vector in the span satisfies $z = x + 2y$, and $(1, 0, 0)$ gives $0 \\neq 1$, so it is not in the span at all.` },
    ],
  };

  // SpecialCases 2026-11-09: "Spanning sets by size" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: 'In $\\mathbb{R}^n$, a spanning set must contain at least $n$ vectors.' },
    cases: [
      { when: 'fewer than $n$', tag: 'cannot span', tone: 'warn', rule: 'a proper subspace',
        why: 'Their span has dimension less than $n$.',
        more: 'Fewer than $n$ vectors cannot reach every direction.' },
      { when: 'exactly $n$', tag: 'if independent', rule: 'a basis',
        why: 'A spanning set with exactly $n$ independent vectors is a basis.' },
      { when: 'more than $n$', tag: 'redundant', rule: 'redundancies that can be removed',
        why: 'Some vectors lie in the span of the others.' },
    ],
  };

  // RowOperationTrace 2026-11-14: The span test, row operation by row operation (obj4).
  const spanTrace = {
    goal: 'Is $\\mathbf{b} = (5, 3, 7)$ in $\\text{Span}\\{(1, 0, 1), (0, 1, 2)\\}$? Row reduce the augmented matrix $[A \\mid \\mathbf{b}]$.',
    reading: 'The last row reads $0 = -4$, a contradiction, so $\\mathbf{b}$ is not in the span.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 0, 5], [0, 1, 3], [1, 2, 7]], pivots: [[0, 0], [1, 1]], augmentedAfterCol: 1,
        why: 'The two vectors as columns, with $\\mathbf{b}$ attached.', note: 'Augmented matrix' },
      { id: 's1', label: 'Column 1', matrix: [[1, 0, 5], [0, 1, 3], [0, 2, 2]], pivots: [[0, 0], [1, 1]],
        changed: [[2, 0], [2, 2]], augmentedAfterCol: 1,
        operation: 'R3 − R1', why: 'Clears the entry below the first pivot.', note: 'Column 1 cleared' },
      { id: 's2', label: 'Column 2', matrix: [[1, 0, 5], [0, 1, 3], [0, 0, -4]], pivots: [[0, 0], [1, 1]],
        changed: [[2, 1], [2, 2]], augmentedAfterCol: 1,
        operation: 'R3 − 2·R2', why: 'Clears the entry below the second pivot. The last row is all zeros left of the bar and $-4$ right of it.', note: 'A row 0 = −4', final: true },
    ],
  };

  // TestSelector 2026-11-14: Which spanning test to use (obj5).
  const spanningTestSelector = {
    question: 'Which test shows that a set of vectors spans $\\mathbb{R}^n$?',
    intro: 'Count the vectors first. If that settles nothing, follow the branch that matches the set.',
    shortcutsLabel: 'Check first',
    shortcuts: [
      { when: 'Fewer than $n$ vectors', then: 'They cannot span $\\mathbb{R}^n$. Stop.' },
    ],
    branches: [
      { condition: 'Exactly $n$ vectors',
        test: {
          name: 'Determinant',
          doThis: 'Put the vectors in the columns of a square matrix $A$ and compute $\\det(A)$.',
          why: 'With exactly $n$ vectors in $\\mathbb{R}^n$, spanning and independence are the same condition.',
          needs: 'A square matrix',
          verdict: 'Spans $\\mathbb{R}^n$ exactly when $\\det(A) \\neq 0$.',
          limit: 'Applies only to the square case.',
        } },
      { condition: 'More than $n$ vectors',
        test: {
          name: 'Row reduction',
          doThis: 'Put the vectors in the columns of a matrix and row reduce it.',
          why: 'A zero row leaves some right-hand sides $\\mathbf{b}$ unreachable.',
          needs: 'The echelon form',
          verdict: 'Spans $\\mathbb{R}^n$ exactly when every row holds a pivot.',
          limit: 'The pivots are counted by rows here. A column without a pivot only marks a redundant vector.',
        } },
    ],
  };

return {
  props:{
    pageFactData,
    pageTheorems,
    spanningTestSelector,
    spanTrace,
    specialCasesData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj8Table,
    spanDiagnostics,
    faqQuestions,
    schemas,
    seoData: {
      title: "Span: Linear Combinations & Spanning Sets | Learn Math Class",
      description: "Span in linear algebra: definition, geometric interpretation, testing membership and spanning, connection to column space, removing redundancy, and span in abstract vector spaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/span",
      name: "Span of Vectors"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function SpanPage({ pageTheorems, pageFactData, spanningTestSelector, spanTrace, specialCasesData, pitfallData,seoData, sectionsContent, introContent, obj2Table, obj8Table, spanDiagnostics, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Given a few vectors, which points can be reached by stretching them and adding the results?`,
        content: [
          `Think of the vectors as the only moves allowed: each one can be taken any number of times, forwards or backwards, including fractions of a move. The question is where those moves can take you.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `With u = (1, 2) and v = (3, 1), every target tried in the plane can be reached.`,
        content: [
          `For each target, some weights $a$ and $b$ make $a\\mathbf{u} + b\\mathbf{v}$ land exactly on it.`,
          ciTable('reachTable'),
          `With the single vector $\\mathbf{w} = (2, 4)$ the story is different: its multiples only cover the line through the origin in its direction, and a point like $(5, 5)$ is out of reach.`,
        ],
      },
      {
        id: 'forcing',
        lead: `What can be reached is forced to be a complete subspace: combining reachable points never leads anywhere new.`,
        content: [
          `Adding two linear combinations of these vectors produces another linear combination, and scaling a linear combination by a scalar produces another, so both closure conditions hold automatically.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [span](!/linear-algebra/definitions#span) of vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ is the set of all their linear combinations — every point reachable by scaling and adding them.`,
        formula: [
          `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ in a vector space $V$, their span is the set of all linear combinations:`,
          `@academic[formula_callout:Span (Set Definition)
$$\\text{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} = \\left\\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{F}\\right\\}$$
/linear-algebra/formulas#span_set_definition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So $\\text{Span}\\{(1, 2), (3, 1)\\}$ is the whole plane, while $\\text{Span}\\{(2, 4)\\}$ is a line.`,
      },
      {
        id: 'kind',
        lead: `A span is a subspace: the smallest one that contains the given vectors.`,
        content: [
          `Every choice of scalars $c_1, \\dots, c_k$ produces one vector in the span. As the scalars range over all of $\\mathbb{F}$, the span sweeps out an entire [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$.`,
          `The span is always a subspace — in fact, the smallest subspace of $V$ that contains all of $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:`,
          `@academic[formula_callout:Span Is Smallest Subspace
$$\\text{Span}(K) = \\bigcap_{\\substack{W \\text{ subspace} \\\\ K \\subseteq W}} W$$
/linear-algebra/formulas#span_is_smallest_subspace]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
          `By convention, the span of the empty set is $\\{\\mathbf{0}\\}$. With no vectors to combine, the only reachable point is the zero vector (the combination with no terms).`,
          `@academic[punchline:The span of a set is the smallest subspace containing it: everything its vectors can build, and nothing more.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes and what was particular: two vectors filled the plane only because they pointed in different directions.`,
        content: `Two vectors on the same line span just that line, and two vectors in three-dimensional space span at most a plane. How big a span is depends on how many genuinely different directions the vectors supply, as the [geometric interpretation](!/linear-algebra/vector-spaces/span#2) section shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers span notation, the geometric picture, spanning sets, testing whether a vector or a set spans, span and column space, and removing redundant vectors.`,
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
            sheet={laSpacesNotationSheet}
            current={'/linear-algebra/vector-spaces/span'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-span-geometric-interpretation-matrix'}
            id="span-geometric-interpretation-matrix"
            title="Geometric Interpretation"
            source="/linear-algebra/vector-spaces/span"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `Line, plane or the whole space — the span is always one of these, and it always contains the origin.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-spanning-at-least-n'} id="spanning-at-least-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <Theorem key={'thm-span-smallest-subspace'} id="span-smallest-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-equal-spans'} id="equal-spans" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'special-cases-spanning-set-size-edge-cases'}
            id="spanning-set-size-edge-cases"
            title="Spanning sets by size"
            source="/linear-algebra/vector-spaces/span"
            related={false}
            before={"One row per count of vectors compared with $n$. Click the first row for why it falls short."}
            after={"The count $n$ is the dividing line: below it a set cannot span, above it a spanning set always has vectors to spare."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-row-trace'}
            id="span-membership-row-trace"
            title="The span test, row operation by row operation"
            source="/linear-algebra/vector-spaces/span"
            before={"The first example, with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={spanTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
                  <div key={'unit-membership'} dangerouslySetInnerHTML={{ __html: demoUnits.membership }} />,
          `Every later question about spanning sets reduces to running this same test on a different right-hand side.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to test whether a vector is in a span](!/linear-algebra/vector-spaces/methods/span-test) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-spanning-kept-by-row-reduction'} id="spanning-kept-by-row-reduction" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-fewer-than-n-not-spanning'} id="fewer-than-n-not-spanning" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj5-test-selector'}
            id="spanning-test-selector"
            title="Which spanning test to use"
            source="/linear-algebra/vector-spaces/span"
            before={"The tests of this section in one place: a check by counting first, then the test that fits the set."}
          >
            <div style={{ overflowX: 'auto' }}>
              <TestSelector data={spanningTestSelector} theme="navy" variant="tree" />
            </div>
          </DiagramFrame>,
          <div key={'unit-spansPlaneOnly'} dangerouslySetInnerHTML={{ __html: demoUnits.spansPlaneOnly }} />,
          `Spanning Rⁿ needs a pivot in every row, and that needs at least n vectors.`,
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
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-span-span-abstract-vector-spaces-matrix'}
            id="span-span-abstract-vector-spaces-matrix"
            title="Span in Abstract Vector Spaces"
            source="/linear-algebra/vector-spaces/span"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:Span means the same in every vector space; outside $\\mathbb{R}^n$, redundancy hides in identities rather than in pivot columns.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          `Each of the four questions below is answered by the same procedure: arrange the vectors as the columns of a matrix, reduce, and read the result. What differs is only which feature of the reduced form carries the answer — a contradiction row, a pivotless row, a pivotless column, or the absence of both. Grouping the questions by what they interrogate makes that overlap visible: one asks about a single vector against the set, three ask about the set itself.`,
          <DiagramFrame
            key={'obj9-diagram'}
            id="span-diagnostics"
            title="Four questions, one reduction"
            source="/linear-algebra/vector-spaces/span"
          >
            <IdentitySheet data={spanDiagnostics} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Two of these deserve to be held apart deliberately. **Spanning** is a condition on rows — a row without a pivot names a direction of $\\mathbb{R}^n$ that nothing in the set reaches. **Redundancy** is a condition on columns — a column without a pivot names a vector the others already reach. Both are read from the same echelon form and they answer opposite questions, which is why they are the pair most often confused.`,
          `A set passing both is a basis, and for $n$ vectors in $\\mathbb{R}^n$ the square determinant test collapses the two checks into one. Where the count is wrong no determinant exists and the conditions must be checked separately — fewer than $n$ vectors cannot span, more than $n$ cannot be [independent](!/linear-algebra/vector-spaces/linear-independence), and the reduction says which failure has occurred.`,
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
            id="span-pitfalls"
            title="Common pitfalls with span"
            source="/linear-algebra/vector-spaces/span"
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
        title:`Span FAQ`,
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Span</h1>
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
   <br/>
   <Sections sections={factSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}