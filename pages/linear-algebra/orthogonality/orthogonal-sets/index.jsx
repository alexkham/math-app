// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj7 comparison, obj9 summary capstone)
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
//   "orthogonal sets",
//   "orthonormal sets",
//   "orthogonal basis",
//   "orthonormal basis",
//   "orthogonal matrix",
//   "coordinates dot product",
//   "Kronecker delta orthonormal",
//   "orthogonal vectors independent",
//   "Parseval's identity",
//   "Bessel's inequality",
//   "QR decomposition orthonormal columns",
//   "orthogonal matrix properties",
//   "unit vectors basis",
//   "pairwise perpendicular vectors"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — comparison: orthogonal set vs orthonormal set across the distinguishing features
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">Orthogonal set</th>
//       <th style="${tableHeaders.comparison}">Orthonormal set</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pairwise dot products</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 for i ≠ j</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 for i ≠ j</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector lengths</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any nonzero value</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each ‖v<sub>i</sub>‖ = 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Compact condition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 (i ≠ j) plus each v<sub>i</sub> ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = δ<sub>ij</sub> (the Kronecker delta)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coordinate of x along v<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<sub>i</sub> = (v<sub>i</sub> · x) / (v<sub>i</sub> · v<sub>i</sub>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<sub>i</sub> = q<sub>i</sub> · x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear independence</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">automatic (nonzero vectors)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">automatic (unit vectors are nonzero)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Going between the two</td>
//       <td style="padding: 12px 15px; color: #34495e;">divide each v<sub>i</sub> by ‖v<sub>i</sub>‖ → orthonormal</td>
//       <td style="padding: 12px 15px; color: #34495e;">already orthogonal as a special case</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — comparison: square orthogonal matrix vs rectangular matrix with orthonormal columns
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Property</th>
//       <th style="${tableHeaders.comparison}">Square orthogonal matrix Q (n × n)</th>
//       <th style="${tableHeaders.comparison}">Rectangular Q with orthonormal columns (m × n, m &gt; n)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Qᵀ Q</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Q Qᵀ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT the identity; equals the <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> matrix onto Col(Q)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q⁻¹ = Qᵀ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no two-sided inverse (Q is not square)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(Q)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">±1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">undefined (Q is not square)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rows</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also form an orthonormal set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rows are not orthonormal in general</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Preserves dot product?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes for all u, v ∈ ℝⁿ — full isometry of ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes from source to image: (Q u) · (Q v) = u · v for u, v ∈ ℝⁿ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric role</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotation (det +1) or rotation composed with reflection (det −1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">embedding ℝⁿ into ℝᵐ as an n-dimensional subspace</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical source</td>
//       <td style="padding: 12px 15px; color: #34495e;">stored basis change, rotation matrix, Householder/Givens factor</td>
//       <td style="padding: 12px 15px; color: #34495e;">output of <a href="/linear-algebra/orthogonality/gram-schmidt" style="${linkStyle}">Gram–Schmidt</a>; the Q in thin <a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a> A = Q R</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: operations made simple by an orthonormal basis
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Formula in an orthonormal basis {q<sub>1</sub>, …, q<sub>k</sub>}</th>
//       <th style="${tableHeaders.summary}">Why it&apos;s simple</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coordinate of x along q<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<sub>i</sub> = q<sub>i</sub> · x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one dot product replaces solving a system</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reconstruction of x from its coordinates</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = Σ<sub>i</sub> (q<sub>i</sub> · x) q<sub>i</sub> &nbsp;(if {q<sub>i</sub>} spans the space)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of k dot-product-weighted basis vectors</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squared length ‖x‖²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>i</sub> (q<sub>i</sub> · x)² &nbsp;(Parseval, when {q<sub>i</sub>} spans)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">squared length = sum of squared coordinates</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inner product x · y</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>i</sub> (q<sub>i</sub> · x)(q<sub>i</sub> · y)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inner product = ordinary dot product of coordinate vectors</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection onto Span{q<sub>1</sub>, …, q<sub>k</sub>}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>i</sub> (q<sub>i</sub> · x) q<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no (AᵀA)⁻¹ needed; independent dot products</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Squared length of that projection</td>
//       <td style="padding: 12px 15px; color: #34495e;">Σ<sub>i</sub> (q<sub>i</sub> · x)² ≤ ‖x‖² &nbsp;(Bessel; equality iff x ∈ span)</td>
//       <td style="padding: 12px 15px; color: #34495e;">truncated Parseval; deficit measures distance to span</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Orthogonal Sets`,
// //     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is orthogonal if every pair has [dot product](!/linear-algebra/vectors/dot-product) zero:

// // $$\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0 \\quad \\text{for all } i \\neq j$$

// // The vectors in an orthogonal set must all be nonzero — the zero vector is excluded because including it would trivialize the structure (every vector is orthogonal to $\\mathbf{0}$, so $\\mathbf{0}$ carries no directional information).

// // For example, $\\{(1, 0, 0), (0, 2, 0), (0, 0, -3)\\}$ is orthogonal in $\\mathbb{R}^3$: every pair of distinct vectors has dot product zero. The vectors need not have the same length, and their lengths can be anything nonzero.

// // A less obvious example: $\\{(1, 1, 1), (1, -2, 1), (1, 0, -1)\\}$. Checking: $(1)(1) + (1)(-2) + (1)(1) = 0$, $(1)(1) + (1)(0) + (1)(-1) = 0$, $(1)(1) + (-2)(0) + (1)(-1) = 0$. All three pairwise products vanish — the set is orthogonal despite none of the vectors being aligned with the coordinate axes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Orthogonal Sets Are Independent`,
// //     content: `Every orthogonal set of nonzero vectors is [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The proof is short and reveals exactly why orthogonality is so powerful.

// // Suppose $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$. Dot both sides with $\\mathbf{v}_j$:

// // $$c_1(\\mathbf{v}_1 \\cdot \\mathbf{v}_j) + c_2(\\mathbf{v}_2 \\cdot \\mathbf{v}_j) + \\cdots + c_k(\\mathbf{v}_k \\cdot \\mathbf{v}_j) = 0$$

// // Every term with $i \\neq j$ vanishes because $\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0$. Only the $j$-th term survives: $c_j \\|\\mathbf{v}_j\\|^2 = 0$. Since $\\mathbf{v}_j \\neq \\mathbf{0}$, $\\|\\mathbf{v}_j\\|^2 > 0$, so $c_j = 0$. This works for every $j$, so all coefficients are zero.

// // The key mechanism is that orthogonality isolates each coefficient. Dotting with $\\mathbf{v}_j$ kills every other term, leaving $c_j$ alone. This is why orthogonal bases make coordinates computable by individual dot products — the same isolation principle that proves independence also extracts coordinates.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Orthonormal Sets`,
// //     content: `An orthonormal set is an orthogonal set where every vector additionally has unit length: $\\|\\mathbf{v}_i\\| = 1$ for all $i$. The two conditions together can be written compactly using the Kronecker delta:

// // $$\\mathbf{v}_i \\cdot \\mathbf{v}_j = \\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\neq j \\end{cases}$$

// // Any orthogonal set can be made orthonormal by normalizing each vector: $\\hat{\\mathbf{v}}_i = \\mathbf{v}_i / \\|\\mathbf{v}_i\\|$. The directions are preserved, only the lengths change to $1$.

// // The standard [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$ for $\\mathbb{R}^n$ is orthonormal: $\\mathbf{e}_i \\cdot \\mathbf{e}_j = \\delta_{ij}$ because each basis vector has a single $1$ in a different position. It is the simplest orthonormal set, but far from the only one.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Orthogonal and Orthonormal Bases`,
// //     content: `An orthogonal basis is an orthogonal set that [spans](!/linear-algebra/vector-spaces/span) the space. An orthonormal basis is an orthonormal set that spans the space.

// // In $\\mathbb{R}^n$, an orthogonal set of $n$ nonzero vectors is automatically a basis — independence is guaranteed by orthogonality, and $n$ independent vectors in an $n$-dimensional space automatically span. So the only check needed is: do I have $n$ pairwise-orthogonal nonzero vectors? If yes, they form a basis.

// // Orthonormal bases exist for every finite-dimensional [inner product](!/linear-algebra/orthogonality/inner-product) space. The [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) constructs one from any given basis. This means the computational advantages of orthonormal bases are always available — any space that has a basis at all has an orthonormal one.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Coordinates via Dot Products`,
// //     content: `The defining computational advantage of orthogonal bases is that coordinates are extracted by individual dot products.

// // For an orthogonal basis $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$, the coordinate of $\\mathbf{x}$ along $\\mathbf{v}_i$ is

// // $$c_i = \\frac{\\mathbf{x} \\cdot \\mathbf{v}_i}{\\mathbf{v}_i \\cdot \\mathbf{v}_i}$$

// // For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$, the denominator is $1$, and the formula simplifies to

// // $$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$$

// // No [linear system](!/linear-algebra/linear-systems) needs to be solved. No [matrix](!/linear-algebra/matrix) needs to be inverted. Each coordinate is computed independently by a single dot product.

// // ## Worked Example

// // Let $\\{\\mathbf{q}_1, \\mathbf{q}_2, \\mathbf{q}_3\\}$ be an orthonormal basis for $\\mathbb{R}^3$ with $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$, $\\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-1, 1, 1)$.

// // For $\\mathbf{x} = (3, 1, 2)$: $c_1 = \\mathbf{x} \\cdot \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(3 + 1 + 0) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$, $c_2 = \\mathbf{x} \\cdot \\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(3 - 1 + 4) = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$, $c_3 = \\mathbf{x} \\cdot \\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-3 + 1 + 2) = 0$.

// // So $\\mathbf{x} = 2\\sqrt{2}\\,\\mathbf{q}_1 + \\sqrt{6}\\,\\mathbf{q}_2 + 0 \\cdot \\mathbf{q}_3$. The zero third coordinate means $\\mathbf{x}$ has no component in the $\\mathbf{q}_3$ direction — it is orthogonal to $\\mathbf{q}_3$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Orthogonal Matrices`,
// //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $Q$ is [orthogonal](!/linear-algebra/matrix/types) if its columns form an orthonormal set. This is equivalent to $Q^TQ = QQ^T = I$, which is equivalent to $Q^{-1} = Q^T$.

// // The rows of an orthogonal matrix also form an orthonormal set — orthogonality of columns and rows go together.

// // The [determinant](!/linear-algebra/determinants) of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^TQ) = \\det(Q)^2$. When $\\det(Q) = +1$, the matrix represents a [rotation](!/linear-algebra/transformations/geometric). When $\\det(Q) = -1$, it represents a rotation composed with a reflection.

// // The defining geometric property is that orthogonal matrices preserve the dot product: $(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = (Q\\mathbf{u})^T(Q\\mathbf{v}) = \\mathbf{u}^TQ^TQ\\mathbf{v} = \\mathbf{u}^T\\mathbf{v} = \\mathbf{u} \\cdot \\mathbf{v}$. Preserving the dot product automatically preserves lengths ($\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$), angles, and distances. An orthogonal matrix is a rigid motion of $\\mathbb{R}^n$ — it rearranges vectors without distorting any geometric relationship.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Matrices with Orthonormal Columns`,
// //     content: `An $m \\times n$ matrix $Q$ with $m > n$ can have orthonormal columns without being square. Such a matrix satisfies $Q^TQ = I_n$ but $QQ^T \\neq I_m$ (the product $QQ^T$ is $m \\times m$ and has [rank](!/linear-algebra/matrix/rank) $n < m$).

// // The matrix $QQ^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the column space of $Q$. For any $\\mathbf{b} \\in \\mathbb{R}^m$, the vector $QQ^T\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto the $n$-dimensional subspace spanned by the columns of $Q$.

// // These rectangular matrices with orthonormal columns are the natural output of the [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) applied to the columns of a matrix. If $A$ is $m \\times n$ with independent columns, Gram-Schmidt produces an $m \\times n$ matrix $Q$ with orthonormal columns and an $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) matrix $R$ such that $A = QR$. This is the thin [QR decomposition](!/linear-algebra/decompositions/qr).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Parseval's Identity and Bessel's Inequality`,
// //     content: `For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$ of $\\mathbb{R}^n$ and any vector $\\mathbf{x}$, the coordinates $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$ satisfy Parseval's identity:

// // $$\\|\\mathbf{x}\\|^2 = c_1^2 + c_2^2 + \\cdots + c_n^2 = \\sum_{i=1}^{n} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2$$

// // The squared length of $\\mathbf{x}$ equals the sum of the squares of its coordinates. This is the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product) applied to the orthonormal decomposition $\\mathbf{x} = c_1\\mathbf{q}_1 + \\cdots + c_n\\mathbf{q}_n$.

// // When the orthonormal set does not span — when $k < n$ — the sum accounts for only part of the length:

// // $$\\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2 \\leq \\|\\mathbf{x}\\|^2$$

// // This is Bessel's inequality. The left side is the squared length of the projection of $\\mathbf{x}$ onto $\\text{Span}\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$. The deficit $\\|\\mathbf{x}\\|^2 - \\sum(\\mathbf{x} \\cdot \\mathbf{q}_i)^2$ is the squared length of the component orthogonal to the span. Equality holds if and only if $\\mathbf{x}$ is already in the span, leaving no perpendicular remainder.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: Operations in an Orthonormal Basis`,
// //     content: `An orthonormal basis converts every routine vector operation into something that uses only dot products — no system solving, no matrix inversion, no (AᵀA)⁻¹ factor. The table below collects each operation alongside its formula in an orthonormal basis and a brief note on why orthonormality makes it simple, including Parseval&apos;s identity for length and Bessel&apos;s inequality for partial projections.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // formulas-injected: v1 | 2026-06-16 | 4 callouts (obj2 orthogonal_set_independence prose-insert, obj3 orthonormal_set direct, obj5 coordinates_via_orthonormal_basis direct, obj8 parseval_identity direct)

// const sectionsContent = {
//   obj1: {
//     title: `Orthogonal Sets`,
//     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is orthogonal if every pair has [dot product](!/linear-algebra/vectors/dot-product) zero:

// $$\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0 \\quad \\text{for all } i \\neq j$$

// The vectors in an orthogonal set must all be nonzero — the zero vector is excluded because including it would trivialize the structure (every vector is orthogonal to $\\mathbf{0}$, so $\\mathbf{0}$ carries no directional information).

// For example, $\\{(1, 0, 0), (0, 2, 0), (0, 0, -3)\\}$ is orthogonal in $\\mathbb{R}^3$: every pair of distinct vectors has dot product zero. The vectors need not have the same length, and their lengths can be anything nonzero.

// A less obvious example: $\\{(1, 1, 1), (1, -2, 1), (1, 0, -1)\\}$. Checking: $(1)(1) + (1)(-2) + (1)(1) = 0$, $(1)(1) + (1)(0) + (1)(-1) = 0$, $(1)(1) + (-2)(0) + (1)(-1) = 0$. All three pairwise products vanish — the set is orthogonal despite none of the vectors being aligned with the coordinate axes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Orthogonal Sets Are Independent`,
//     content: `Every orthogonal set of nonzero vectors is [linearly independent](!/linear-algebra/vector-spaces/linear-independence):

// @academic[formula_callout:orthogonal_set_independence|Orthogonal Set Independence|$$\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} \\text{ orthogonal, all nonzero} \\implies \\text{linearly independent}$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthogonal_set_independence]@

// The proof is short and reveals exactly why orthogonality is so powerful.

// Suppose $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$. Dot both sides with $\\mathbf{v}_j$:

// $$c_1(\\mathbf{v}_1 \\cdot \\mathbf{v}_j) + c_2(\\mathbf{v}_2 \\cdot \\mathbf{v}_j) + \\cdots + c_k(\\mathbf{v}_k \\cdot \\mathbf{v}_j) = 0$$

// Every term with $i \\neq j$ vanishes because $\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0$. Only the $j$-th term survives: $c_j \\|\\mathbf{v}_j\\|^2 = 0$. Since $\\mathbf{v}_j \\neq \\mathbf{0}$, $\\|\\mathbf{v}_j\\|^2 > 0$, so $c_j = 0$. This works for every $j$, so all coefficients are zero.

// The key mechanism is that orthogonality isolates each coefficient. Dotting with $\\mathbf{v}_j$ kills every other term, leaving $c_j$ alone. This is why orthogonal bases make coordinates computable by individual dot products — the same isolation principle that proves independence also extracts coordinates.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Orthonormal Sets`,
//     content: `An orthonormal set is an orthogonal set where every vector additionally has unit length: $\\|\\mathbf{v}_i\\| = 1$ for all $i$. The two conditions together can be written compactly using the Kronecker delta:

// @academic[formula_callout:orthonormal_set|Orthonormal Set|$$\\mathbf{v}_i \\cdot \\mathbf{v}_j = \\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\neq j \\end{cases}$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthonormal_set]@

// Any orthogonal set can be made orthonormal by normalizing each vector: $\\hat{\\mathbf{v}}_i = \\mathbf{v}_i / \\|\\mathbf{v}_i\\|$. The directions are preserved, only the lengths change to $1$.

// The standard [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$ for $\\mathbb{R}^n$ is orthonormal: $\\mathbf{e}_i \\cdot \\mathbf{e}_j = \\delta_{ij}$ because each basis vector has a single $1$ in a different position. It is the simplest orthonormal set, but far from the only one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Orthogonal and Orthonormal Bases`,
//     content: `An orthogonal basis is an orthogonal set that [spans](!/linear-algebra/vector-spaces/span) the space. An orthonormal basis is an orthonormal set that spans the space.

// In $\\mathbb{R}^n$, an orthogonal set of $n$ nonzero vectors is automatically a basis — independence is guaranteed by orthogonality, and $n$ independent vectors in an $n$-dimensional space automatically span. So the only check needed is: do I have $n$ pairwise-orthogonal nonzero vectors? If yes, they form a basis.

// Orthonormal bases exist for every finite-dimensional [inner product](!/linear-algebra/orthogonality/inner-product) space. The [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) constructs one from any given basis. This means the computational advantages of orthonormal bases are always available — any space that has a basis at all has an orthonormal one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Coordinates via Dot Products`,
//     content: `The defining computational advantage of orthogonal bases is that coordinates are extracted by individual dot products.

// For an orthogonal basis $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$, the coordinate of $\\mathbf{x}$ along $\\mathbf{v}_i$ is

// $$c_i = \\frac{\\mathbf{x} \\cdot \\mathbf{v}_i}{\\mathbf{v}_i \\cdot \\mathbf{v}_i}$$

// For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$, the denominator is $1$, and the formula simplifies to

// @academic[formula_callout:coordinates_via_orthonormal_basis|Coordinates via Orthonormal Basis|$$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$$]@
// @academic[formulas_link:/linear-algebra/formulas#coordinates_via_orthonormal_basis]@

// No [linear system](!/linear-algebra/linear-systems) needs to be solved. No [matrix](!/linear-algebra/matrix) needs to be inverted. Each coordinate is computed independently by a single dot product.

// ## Worked Example

// Let $\\{\\mathbf{q}_1, \\mathbf{q}_2, \\mathbf{q}_3\\}$ be an orthonormal basis for $\\mathbb{R}^3$ with $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$, $\\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-1, 1, 1)$.

// For $\\mathbf{x} = (3, 1, 2)$: $c_1 = \\mathbf{x} \\cdot \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(3 + 1 + 0) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$, $c_2 = \\mathbf{x} \\cdot \\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(3 - 1 + 4) = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$, $c_3 = \\mathbf{x} \\cdot \\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-3 + 1 + 2) = 0$.

// So $\\mathbf{x} = 2\\sqrt{2}\\,\\mathbf{q}_1 + \\sqrt{6}\\,\\mathbf{q}_2 + 0 \\cdot \\mathbf{q}_3$. The zero third coordinate means $\\mathbf{x}$ has no component in the $\\mathbf{q}_3$ direction — it is orthogonal to $\\mathbf{q}_3$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Orthogonal Matrices`,
//     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $Q$ is [orthogonal](!/linear-algebra/matrix/types) if its columns form an orthonormal set. This is equivalent to $Q^TQ = QQ^T = I$, which is equivalent to $Q^{-1} = Q^T$.

// The rows of an orthogonal matrix also form an orthonormal set — orthogonality of columns and rows go together.

// The [determinant](!/linear-algebra/determinants) of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^TQ) = \\det(Q)^2$. When $\\det(Q) = +1$, the matrix represents a [rotation](!/linear-algebra/transformations/geometric). When $\\det(Q) = -1$, it represents a rotation composed with a reflection.

// The defining geometric property is that orthogonal matrices preserve the dot product: $(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = (Q\\mathbf{u})^T(Q\\mathbf{v}) = \\mathbf{u}^TQ^TQ\\mathbf{v} = \\mathbf{u}^T\\mathbf{v} = \\mathbf{u} \\cdot \\mathbf{v}$. Preserving the dot product automatically preserves lengths ($\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$), angles, and distances. An orthogonal matrix is a rigid motion of $\\mathbb{R}^n$ — it rearranges vectors without distorting any geometric relationship.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Matrices with Orthonormal Columns`,
//     content: `An $m \\times n$ matrix $Q$ with $m > n$ can have orthonormal columns without being square. Such a matrix satisfies $Q^TQ = I_n$ but $QQ^T \\neq I_m$ (the product $QQ^T$ is $m \\times m$ and has [rank](!/linear-algebra/matrix/rank) $n < m$).

// The matrix $QQ^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the column space of $Q$. For any $\\mathbf{b} \\in \\mathbb{R}^m$, the vector $QQ^T\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto the $n$-dimensional subspace spanned by the columns of $Q$.

// These rectangular matrices with orthonormal columns are the natural output of the [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) applied to the columns of a matrix. If $A$ is $m \\times n$ with independent columns, Gram-Schmidt produces an $m \\times n$ matrix $Q$ with orthonormal columns and an $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) matrix $R$ such that $A = QR$. This is the thin [QR decomposition](!/linear-algebra/decompositions/qr).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Parseval&apos;s Identity and Bessel&apos;s Inequality`,
//     content: `For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$ of $\\mathbb{R}^n$ and any vector $\\mathbf{x}$, the coordinates $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$ satisfy Parseval&apos;s identity:

// @academic[formula_callout:parseval_identity|Parseval Identity|$$\\|\\mathbf{x}\\|^2 = \\sum_{i=1}^{n} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2$$]@
// @academic[formulas_link:/linear-algebra/formulas#parseval_identity]@

// The squared length of $\\mathbf{x}$ equals the sum of the squares of its coordinates. This is the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product) applied to the orthonormal decomposition $\\mathbf{x} = c_1\\mathbf{q}_1 + \\cdots + c_n\\mathbf{q}_n$.

// When the orthonormal set does not span — when $k < n$ — the sum accounts for only part of the length:

// $$\\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2 \\leq \\|\\mathbf{x}\\|^2$$

// This is Bessel&apos;s inequality. The left side is the squared length of the projection of $\\mathbf{x}$ onto $\\text{Span}\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$. The deficit $\\|\\mathbf{x}\\|^2 - \\sum(\\mathbf{x} \\cdot \\mathbf{q}_i)^2$ is the squared length of the component orthogonal to the span. Equality holds if and only if $\\mathbf{x}$ is already in the span, leaving no perpendicular remainder.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Operations in an Orthonormal Basis`,
//     content: `An orthonormal basis converts every routine vector operation into something that uses only dot products — no system solving, no matrix inversion, no (AᵀA)⁻¹ factor. The table below collects each operation alongside its formula in an orthonormal basis and a brief note on why orthonormality makes it simple, including Parseval&apos;s identity for length and Bessel&apos;s inequality for partial projections.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//   title: `Bases Where Coordinates Come Free`,
//   content: `An orthogonal set consists of vectors that are pairwise perpendicular. An orthonormal set adds the requirement that each vector has unit length. These sets are automatically linearly independent, and when they form a basis, coordinates are computed by dot products alone — no system solving, no row reduction, no matrix inversion.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is an orthogonal set of vectors?",
//     answer: "An orthogonal set is a collection of nonzero vectors that are pairwise perpendicular — every pair has dot product zero. Orthogonal sets are automatically linearly independent, so no separate independence check is needed.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the difference between orthogonal and orthonormal?",
//     answer: "An orthogonal set requires all pairs to have dot product zero. An orthonormal set additionally requires each vector to have unit length. Any orthogonal set can be made orthonormal by dividing each vector by its length.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "How do you find coordinates with an orthonormal basis?",
//     answer: "For an orthonormal basis, the coordinate of x along basis vector qᵢ is simply the dot product x · qᵢ. No system of equations or matrix inversion is needed — each coordinate is computed independently by a single dot product.",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "What is an orthogonal matrix?",
//     answer: "An orthogonal matrix Q has orthonormal columns, satisfying QᵀQ = I and Q⁻¹ = Qᵀ. It preserves dot products, lengths, angles, and distances. Its determinant is ±1, representing a rotation (det +1) or a rotation with reflection (det −1).",
//     sectionId: "6"
//   },
//   obj5: {
//     question: "What is Parseval's identity?",
//     answer: "Parseval's identity states that for an orthonormal basis, the squared length of any vector equals the sum of the squares of its coordinates: ‖x‖² = Σ(x · qᵢ)². It is the Pythagorean theorem applied to the orthonormal decomposition.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Orthogonal and Orthonormal Sets",
//     "description": "Orthogonal and orthonormal sets and bases in linear algebra. Coordinates via dot products, orthogonal matrices, Parseval's identity, Bessel's inequality, and QR decomposition.",
//     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/orthogonal-sets",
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
//       "name": "Orthogonal and Orthonormal Sets"
//     },
//     "teaches": [
//       "Orthogonal sets and automatic linear independence",
//       "Orthonormal sets and the Kronecker delta condition",
//       "Orthogonal and orthonormal bases",
//       "Computing coordinates via dot products",
//       "Orthogonal matrices and length preservation",
//       "Rectangular matrices with orthonormal columns",
//       "Parseval's identity and Bessel's inequality"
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
//         "name": "Orthogonality",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Orthogonal Sets",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/orthogonal-sets"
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
// //         title: "Orthogonal Sets | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/linear-algebra/orthogonality/orthogonal-sets",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj3Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Orthogonal & Orthonormal Sets and Bases | Learn Math Class",
//       description: "Orthogonal and orthonormal sets and bases in linear algebra. Coordinates via dot products, orthogonal matrices, Parseval's identity, Bessel's inequality, and QR decomposition.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/orthogonality/orthogonal-sets",
//       name: "Orthogonal and Orthonormal Sets"
//     },
//   }
// }
//    }

// // export default function OrthogonalSetsPage({seoData,sectionsContent , introContent}) {

// export default function OrthogonalSetsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj7Table,
//   summaryTable,
//   faqQuestions,
//   schemas,
// }) {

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
//           <div
//             key={'obj3-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj3Table }}
//           />,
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
//           <div
//             key={'obj7-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj7Table }}
//           />,
//         ]
//     },
//     {
//         id:'8',
//         title:sectionsContent.obj8.title,
//         link:sectionsContent.obj8.link,
//         content:[
//           sectionsContent.obj8.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Orthogonal Sets</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj7 comparison, obj9 summary capstone)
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
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import gramSchmidtDiagrams from '@/app/components/linear-algebra copy/matrix/gramSchmidtDiagrams'
import orthogonalDiagrams from '@/app/components/linear-algebra copy/matrix/orthogonalDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laOrthoNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-orthogonality'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Orthogonal and orthonormal sets and why they make computations easy. The page shows that orthogonal sets are independent, builds orthogonal and orthonormal bases, finds coordinates with dot products, covers orthogonal matrices and matrices with orthonormal columns, and Parseval's identity and Bessel's inequality.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34" x2="72" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="34" x2="62.5" y2="34.0" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="64.0,34.0 60.2,35.8 60.2,32.2" fill="#185FA5"/><line x1="40" y1="34" x2="40.0" y2="11.5" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="40.0,10.0 41.8,13.8 38.2,13.8" fill="#854F0B"/><line x1="40" y1="34" x2="25.060660171779823" y2="48.93933982822018" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><polygon points="24.0,50.0 25.4,46.0 28.0,48.6" fill="#27500A"/><path d="M44 34 L44 30 L40 30" fill="none" stroke="#B5D4F4" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">perpendicular unit vectors</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Orthonormal Sets"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Orthogonal set","type":"text"},{"id":"c2","name":"Orthonormal set","type":"text"}],"items":[{"id":"r1","name":"Pairwise dot products","values":{"c1":"vᵢ · vⱼ = 0 for i ≠ j","c2":"vᵢ · vⱼ = 0 for i ≠ j"}},{"id":"r2","name":"Vector lengths","values":{"c1":"any nonzero value","c2":"each ‖vᵢ‖ = 1"}},{"id":"r3","name":"Compact condition","values":{"c1":"vᵢ · vⱼ = 0 (i ≠ j) plus each vᵢ ≠ 0","c2":"vᵢ · vⱼ = δᵢⱼ (the Kronecker delta)"}},{"id":"r4","name":"Coordinate of x along vᵢ","values":{"c1":"cᵢ = (vᵢ · x) / (vᵢ · vᵢ)","c2":"cᵢ = qᵢ · x"}},{"id":"r5","name":"Linear independence","values":{"c1":"automatic (nonzero vectors)","c2":"automatic (unit vectors are nonzero)"}},{"id":"r6","name":"Going between the two","values":{"c1":"divide each vᵢ by ‖vᵢ‖ → orthonormal","c2":"already orthogonal as a special case"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Matrices with Orthonormal Columns"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Square orthogonal matrix Q (n × n)","type":"text"},{"id":"c2","name":"Rectangular Q with orthonormal columns (m × n, m > n)","type":"text"}],"items":[{"id":"r1","name":"Qᵀ Q","values":{"c1":"Iₙ","c2":"Iₙ"}},{"id":"r2","name":"Q Qᵀ","values":{"c1":"Iₙ","c2":"NOT the identity; equals the [projection](!/linear-algebra/orthogonality/projections) matrix onto Col(Q)"}},{"id":"r3","name":"Inverse","values":{"c1":"Q⁻¹ = Qᵀ","c2":"no two-sided inverse (Q is not square)"}},{"id":"r4","name":"det(Q)","values":{"c1":"±1","c2":"undefined (Q is not square)"}},{"id":"r5","name":"Rows","values":{"c1":"also form an orthonormal set","c2":"rows are not orthonormal in general"}},{"id":"r6","name":"Preserves dot product?","values":{"c1":"yes for all u, v ∈ ℝⁿ — full isometry of ℝⁿ","c2":"yes from source to image: (Q u) · (Q v) = u · v for u, v ∈ ℝⁿ"}},{"id":"r7","name":"Geometric role","values":{"c1":"rotation (det +1) or rotation composed with reflection (det −1)","c2":"embedding ℝⁿ into ℝᵐ as an n-dimensional subspace"}},{"id":"r8","name":"Typical source","values":{"c1":"stored basis change, rotation matrix, Householder/Givens factor","c2":"output of [Gram–Schmidt](!/linear-algebra/orthogonality/gram-schmidt); the Q in thin [QR decomposition](!/linear-algebra/decompositions/qr) A = Q R"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Check if a set is orthogonal or orthonormal", href: "/linear-algebra/orthogonality/methods/orthogonal-set-check", desc: "Dot every pair: all zero means orthogonal; unit lengths as well means orthonormal.", level: "composite", here: "#5" },
    ] },
    { title: "More orthogonality methods", items: [
      { skill: "Compute an inner product", href: "/linear-algebra/orthogonality/methods/inner-product", desc: "Dot product, weighted and function inner products, and the lengths and angles they give.", level: "composite" },
      { skill: "Apply the Gram-Schmidt process", href: "/linear-algebra/orthogonality/methods/gram-schmidt", desc: "Turn any basis into an orthogonal one: subtract projections one vector at a time, then normalize.", level: "composite" },
      { skill: "Find an orthogonal projection", href: "/linear-algebra/orthogonality/methods/orthogonal-projection", desc: "Project a vector onto a line, a plane or a subspace; split it into a part inside and a part perpendicular.", level: "composite" },
    ] },
    { title: "Vector methods", items: [
      { skill: "Compute the dot product", href: "/linear-algebra/vectors/methods/dot-product", desc: "Multiply matching components and add; or use the two lengths and the angle between them.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/orthogonality/methods", label: "All orthogonality methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/orthogonality/orthogonal-sets')
const keyWords = [
  "orthogonal sets",
  "orthonormal sets",
  "orthogonal basis",
  "orthonormal basis",
  "orthogonal matrix",
  "coordinates dot product",
  "Kronecker delta orthonormal",
  "orthogonal vectors independent",
  "Parseval's identity",
  "Bessel's inequality",
  "QR decomposition orthonormal columns",
  "orthogonal matrix properties",
  "unit vectors basis",
  "pairwise perpendicular vectors"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — comparison: orthogonal set vs orthonormal set across the distinguishing features
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Orthogonal set</th>
      <th style="${tableHeaders.comparison}">Orthonormal set</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pairwise dot products</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 for i ≠ j</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 for i ≠ j</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector lengths</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any nonzero value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each ‖v<sub>i</sub>‖ = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Compact condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = 0 (i ≠ j) plus each v<sub>i</sub> ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>i</sub> · v<sub>j</sub> = δ<sub>ij</sub> (the Kronecker delta)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coordinate of x along v<sub>i</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<sub>i</sub> = (v<sub>i</sub> · x) / (v<sub>i</sub> · v<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<sub>i</sub> = q<sub>i</sub> · x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear independence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">automatic (nonzero vectors)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">automatic (unit vectors are nonzero)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Going between the two</td>
      <td style="padding: 12px 15px; color: #34495e;">divide each v<sub>i</sub> by ‖v<sub>i</sub>‖ → orthonormal</td>
      <td style="padding: 12px 15px; color: #34495e;">already orthogonal as a special case</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison: square orthogonal matrix vs rectangular matrix with orthonormal columns
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Property</th>
      <th style="${tableHeaders.comparison}">Square orthogonal matrix Q (n × n)</th>
      <th style="${tableHeaders.comparison}">Rectangular Q with orthonormal columns (m × n, m &gt; n)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Qᵀ Q</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Q Qᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT the identity; equals the <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> matrix onto Col(Q)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q⁻¹ = Qᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no two-sided inverse (Q is not square)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(Q)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">±1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">undefined (Q is not square)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rows</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also form an orthonormal set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rows are not orthonormal in general</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Preserves dot product?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes for all u, v ∈ ℝⁿ — full isometry of ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes from source to image: (Q u) · (Q v) = u · v for u, v ∈ ℝⁿ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric role</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotation (det +1) or rotation composed with reflection (det −1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">embedding ℝⁿ into ℝᵐ as an n-dimensional subspace</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical source</td>
      <td style="padding: 12px 15px; color: #34495e;">stored basis change, rotation matrix, Householder/Givens factor</td>
      <td style="padding: 12px 15px; color: #34495e;">output of <a href="/linear-algebra/orthogonality/gram-schmidt" style="${linkStyle}">Gram–Schmidt</a>; the Q in thin <a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a> A = Q R</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: operations made simple by an orthonormal basis
// obj9 — what an orthonormal basis does to each standard operation
const orthonormalOperations = {
  kicker: 'Orthogonality \u00B7 orthonormal bases',
  title: 'Operations in an orthonormal basis',
  tallyLabel: 'operations',
  intro: 'Each row is an operation that costs a linear system in a general basis and costs a dot product here. The saving is not incremental \u2014 the system disappears entirely, because orthogonality makes the coordinates independent of each other.',
  footnote: 'One fact produces all of them: $\\mathbf{q}_i \\cdot \\mathbf{q}_j$ is $1$ when $i = j$ and $0$ otherwise, so every cross term in every expansion vanishes. That is why an orthonormal basis is worth the [Gram\u2013Schmidt](!/linear-algebra/orthogonality/gram-schmidt) cost of constructing one \u2014 the expense is paid once and every operation afterwards is cheaper.',
  groups: [
    {
      heading: 'Coordinates',
      identities: [
        {
          name: 'Finding a coordinate',
          anchor: '#5',
          formula: '$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$',
          condition: 'one dot product per coordinate',
          key: true,
          note: 'In a general basis this means solving $B\\mathbf{c} = \\mathbf{x}$ \u2014 all coordinates at once, none available before the rest. Here each is an independent dot product, so any single coordinate can be computed without the others. This is the entry the rest depend on.',
        },
        {
          name: 'Reconstruction',
          anchor: '#5',
          formula: '$\\mathbf{x} = \\sum (\\mathbf{x} \\cdot \\mathbf{q}_i)\\,\\mathbf{q}_i$',
          condition: 'over a full orthonormal basis',
          note: 'The expansion written out. Each term is the component of $\\mathbf{x}$ along one basis direction, so the sum is a decomposition into perpendicular pieces rather than an arbitrary combination that happens to work.',
        },
      ],
    },
    {
      heading: 'Lengths and angles',
      identities: [
        {
          name: 'Squared length',
          anchor: '#8',
          formula: '$\\|\\mathbf{x}\\|^2 = \\sum c_i^2$',
          condition: 'Parseval\u2019s identity',
          key: true,
          note: 'Pythagoras in $n$ dimensions. The length of a vector is recoverable from its coordinates alone \u2014 which fails in a general basis, where the coordinates say nothing about length without the Gram matrix to weight them.',
        },
        {
          name: 'Inner product',
          anchor: '#8',
          formula: '$\\mathbf{x} \\cdot \\mathbf{y} = \\sum c_i d_i$',
          condition: 'coordinates in the same basis',
          note: 'The inner product of the vectors is the ordinary dot product of their coordinate vectors. Geometry is preserved exactly under the change of coordinates, which is what makes an orthonormal basis a rigid motion rather than a distortion.',
        },
      ],
    },
    {
      heading: 'Projection onto a subspace',
      identities: [
        {
          name: 'Projection',
          anchor: '#4',
          formula: '$\\operatorname{proj}_W \\mathbf{x} = \\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)\\,\\mathbf{q}_i$',
          condition: '$\\{\\mathbf{q}_i\\}$ orthonormal basis for $W$',
          key: true,
          note: 'No $(A^{\\mathsf{T}}A)^{-1}$ anywhere \u2014 compare the [general projection formula](!/linear-algebra/orthogonality/projections), which needs a matrix inverse. Orthonormality makes $A^{\\mathsf{T}}A = I$, so the inverse is the identity and the formula collapses to a sum of independent terms.',
        },
        {
          name: 'Bessel\u2019s inequality',
          anchor: '#8',
          formula: '$\\sum_{i=1}^{k} c_i^2 \\leq \\|\\mathbf{x}\\|^2$',
          condition: 'equality iff $\\mathbf{x} \\in W$',
          strict: true,
          note: 'A truncated sum can only lose length. The deficit is exactly the squared distance from $\\mathbf{x}$ to $W$, so the inequality measures how much of the vector the subspace fails to capture \u2014 which is the least-squares error before any least-squares problem is posed.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Orthogonal Sets`,
//     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is orthogonal if every pair has [dot product](!/linear-algebra/vectors/dot-product) zero:

// $$\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0 \\quad \\text{for all } i \\neq j$$

// The vectors in an orthogonal set must all be nonzero — the zero vector is excluded because including it would trivialize the structure (every vector is orthogonal to $\\mathbf{0}$, so $\\mathbf{0}$ carries no directional information).

// For example, $\\{(1, 0, 0), (0, 2, 0), (0, 0, -3)\\}$ is orthogonal in $\\mathbb{R}^3$: every pair of distinct vectors has dot product zero. The vectors need not have the same length, and their lengths can be anything nonzero.

// A less obvious example: $\\{(1, 1, 1), (1, -2, 1), (1, 0, -1)\\}$. Checking: $(1)(1) + (1)(-2) + (1)(1) = 0$, $(1)(1) + (1)(0) + (1)(-1) = 0$, $(1)(1) + (-2)(0) + (1)(-1) = 0$. All three pairwise products vanish — the set is orthogonal despite none of the vectors being aligned with the coordinate axes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Orthogonal Sets Are Independent`,
//     content: `Every orthogonal set of nonzero vectors is [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The proof is short and reveals exactly why orthogonality is so powerful.

// Suppose $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$. Dot both sides with $\\mathbf{v}_j$:

// $$c_1(\\mathbf{v}_1 \\cdot \\mathbf{v}_j) + c_2(\\mathbf{v}_2 \\cdot \\mathbf{v}_j) + \\cdots + c_k(\\mathbf{v}_k \\cdot \\mathbf{v}_j) = 0$$

// Every term with $i \\neq j$ vanishes because $\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0$. Only the $j$-th term survives: $c_j \\|\\mathbf{v}_j\\|^2 = 0$. Since $\\mathbf{v}_j \\neq \\mathbf{0}$, $\\|\\mathbf{v}_j\\|^2 > 0$, so $c_j = 0$. This works for every $j$, so all coefficients are zero.

// The key mechanism is that orthogonality isolates each coefficient. Dotting with $\\mathbf{v}_j$ kills every other term, leaving $c_j$ alone. This is why orthogonal bases make coordinates computable by individual dot products — the same isolation principle that proves independence also extracts coordinates.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Orthonormal Sets`,
//     content: `An orthonormal set is an orthogonal set where every vector additionally has unit length: $\\|\\mathbf{v}_i\\| = 1$ for all $i$. The two conditions together can be written compactly using the Kronecker delta:

// $$\\mathbf{v}_i \\cdot \\mathbf{v}_j = \\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\neq j \\end{cases}$$

// Any orthogonal set can be made orthonormal by normalizing each vector: $\\hat{\\mathbf{v}}_i = \\mathbf{v}_i / \\|\\mathbf{v}_i\\|$. The directions are preserved, only the lengths change to $1$.

// The standard [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$ for $\\mathbb{R}^n$ is orthonormal: $\\mathbf{e}_i \\cdot \\mathbf{e}_j = \\delta_{ij}$ because each basis vector has a single $1$ in a different position. It is the simplest orthonormal set, but far from the only one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Orthogonal and Orthonormal Bases`,
//     content: `An orthogonal basis is an orthogonal set that [spans](!/linear-algebra/vector-spaces/span) the space. An orthonormal basis is an orthonormal set that spans the space.

// In $\\mathbb{R}^n$, an orthogonal set of $n$ nonzero vectors is automatically a basis — independence is guaranteed by orthogonality, and $n$ independent vectors in an $n$-dimensional space automatically span. So the only check needed is: do I have $n$ pairwise-orthogonal nonzero vectors? If yes, they form a basis.

// Orthonormal bases exist for every finite-dimensional [inner product](!/linear-algebra/orthogonality/inner-product) space. The [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) constructs one from any given basis. This means the computational advantages of orthonormal bases are always available — any space that has a basis at all has an orthonormal one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Coordinates via Dot Products`,
//     content: `The defining computational advantage of orthogonal bases is that coordinates are extracted by individual dot products.

// For an orthogonal basis $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$, the coordinate of $\\mathbf{x}$ along $\\mathbf{v}_i$ is

// $$c_i = \\frac{\\mathbf{x} \\cdot \\mathbf{v}_i}{\\mathbf{v}_i \\cdot \\mathbf{v}_i}$$

// For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$, the denominator is $1$, and the formula simplifies to

// $$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$$

// No [linear system](!/linear-algebra/linear-systems) needs to be solved. No [matrix](!/linear-algebra/matrix) needs to be inverted. Each coordinate is computed independently by a single dot product.

// ## Worked Example

// Let $\\{\\mathbf{q}_1, \\mathbf{q}_2, \\mathbf{q}_3\\}$ be an orthonormal basis for $\\mathbb{R}^3$ with $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$, $\\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-1, 1, 1)$.

// For $\\mathbf{x} = (3, 1, 2)$: $c_1 = \\mathbf{x} \\cdot \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(3 + 1 + 0) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$, $c_2 = \\mathbf{x} \\cdot \\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(3 - 1 + 4) = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$, $c_3 = \\mathbf{x} \\cdot \\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-3 + 1 + 2) = 0$.

// So $\\mathbf{x} = 2\\sqrt{2}\\,\\mathbf{q}_1 + \\sqrt{6}\\,\\mathbf{q}_2 + 0 \\cdot \\mathbf{q}_3$. The zero third coordinate means $\\mathbf{x}$ has no component in the $\\mathbf{q}_3$ direction — it is orthogonal to $\\mathbf{q}_3$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Orthogonal Matrices`,
//     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $Q$ is [orthogonal](!/linear-algebra/matrix/types) if its columns form an orthonormal set. This is equivalent to $Q^TQ = QQ^T = I$, which is equivalent to $Q^{-1} = Q^T$.

// The rows of an orthogonal matrix also form an orthonormal set — orthogonality of columns and rows go together.

// The [determinant](!/linear-algebra/determinants) of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^TQ) = \\det(Q)^2$. When $\\det(Q) = +1$, the matrix represents a [rotation](!/linear-algebra/transformations/geometric). When $\\det(Q) = -1$, it represents a rotation composed with a reflection.

// The defining geometric property is that orthogonal matrices preserve the dot product: $(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = (Q\\mathbf{u})^T(Q\\mathbf{v}) = \\mathbf{u}^TQ^TQ\\mathbf{v} = \\mathbf{u}^T\\mathbf{v} = \\mathbf{u} \\cdot \\mathbf{v}$. Preserving the dot product automatically preserves lengths ($\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$), angles, and distances. An orthogonal matrix is a rigid motion of $\\mathbb{R}^n$ — it rearranges vectors without distorting any geometric relationship.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Matrices with Orthonormal Columns`,
//     content: `An $m \\times n$ matrix $Q$ with $m > n$ can have orthonormal columns without being square. Such a matrix satisfies $Q^TQ = I_n$ but $QQ^T \\neq I_m$ (the product $QQ^T$ is $m \\times m$ and has [rank](!/linear-algebra/matrix/rank) $n < m$).

// The matrix $QQ^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the column space of $Q$. For any $\\mathbf{b} \\in \\mathbb{R}^m$, the vector $QQ^T\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto the $n$-dimensional subspace spanned by the columns of $Q$.

// These rectangular matrices with orthonormal columns are the natural output of the [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) applied to the columns of a matrix. If $A$ is $m \\times n$ with independent columns, Gram-Schmidt produces an $m \\times n$ matrix $Q$ with orthonormal columns and an $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) matrix $R$ such that $A = QR$. This is the thin [QR decomposition](!/linear-algebra/decompositions/qr).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Parseval's Identity and Bessel's Inequality`,
//     content: `For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$ of $\\mathbb{R}^n$ and any vector $\\mathbf{x}$, the coordinates $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$ satisfy Parseval's identity:

// $$\\|\\mathbf{x}\\|^2 = c_1^2 + c_2^2 + \\cdots + c_n^2 = \\sum_{i=1}^{n} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2$$

// The squared length of $\\mathbf{x}$ equals the sum of the squares of its coordinates. This is the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product) applied to the orthonormal decomposition $\\mathbf{x} = c_1\\mathbf{q}_1 + \\cdots + c_n\\mathbf{q}_n$.

// When the orthonormal set does not span — when $k < n$ — the sum accounts for only part of the length:

// $$\\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2 \\leq \\|\\mathbf{x}\\|^2$$

// This is Bessel's inequality. The left side is the squared length of the projection of $\\mathbf{x}$ onto $\\text{Span}\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$. The deficit $\\|\\mathbf{x}\\|^2 - \\sum(\\mathbf{x} \\cdot \\mathbf{q}_i)^2$ is the squared length of the component orthogonal to the span. Equality holds if and only if $\\mathbf{x}$ is already in the span, leaving no perpendicular remainder.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Operations in an Orthonormal Basis`,
//     content: `An orthonormal basis converts every routine vector operation into something that uses only dot products — no system solving, no matrix inversion, no (AᵀA)⁻¹ factor. The table below collects each operation alongside its formula in an orthonormal basis and a brief note on why orthonormality makes it simple, including Parseval&apos;s identity for length and Bessel&apos;s inequality for partial projections.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// formulas-injected: v1 | 2026-06-16 | 4 callouts (obj2 orthogonal_set_independence prose-insert, obj3 orthonormal_set direct, obj5 coordinates_via_orthonormal_basis direct, obj8 parseval_identity direct)

// Concept introduction (section 1, "Orthogonal Sets") — template G,
// exclusion. Running instance: {(1, 1, 1), (1, −2, 1), (1, 0, −1)} from the
// section's example box, among five other sets. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box, fact aside, example box,
// three passages and the orthset demo frame with its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandTable = ciTableOpen(['set', 'vectors']) +
  ciRow(['A', '(1, 0, 0), (0, 2, 0), (0, 0, −3)']) +
  ciRow(['B', '(1, 1, 1), (1, −2, 1), (1, 0, −1)'], { shade: true }) +
  ciRow(['C', '(1, 1, 0), (1, −1, 0), (1, 0, 1)']) +
  ciRow(['D', '(1, 2), (2, −1)'], { shade: true }) +
  ciRow(['E', '(1, 1), (2, 2)']) +
  ciRow(['F', '(1, 0), (0, 0)'], { shade: true, last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['set', 'dot products of the pairs', 'orthogonal set?']) +
  ciRow(['A', '0, 0, 0', 'yes'], { color: '#2563EB', cols: [2] }) +
  ciRow(['B', '0, 0, 0', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['C', '0, 1, 1 — two pairs fail', 'no']) +
  ciRow(['D', '2 − 2 = 0', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['E', '2 + 2 = 4 — the vectors are parallel', 'no']) +
  ciRow(['F', '0, but (0, 0) is the zero vector', 'no'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Orthogonal Sets`,
    content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is orthogonal if every pair has [dot product](!/linear-algebra/vectors/dot-product) zero:

@academic[formula_callout:Orthogonal Sets
$$\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0 \\quad \\text{for all } i \\neq j$$]@

The vectors in an orthogonal set must all be nonzero — the zero vector is excluded because including it would trivialize the structure (every vector is orthogonal to $\\mathbf{0}$, so $\\mathbf{0}$ carries no directional information).



For example, $\\{(1, 0, 0), (0, 2, 0), (0, 0, -3)\\}$ is orthogonal in $\\mathbb{R}^3$: every pair of distinct vectors has dot product zero. The vectors need not have the same length, and their lengths can be anything nonzero.

@academic[example:Example
A less obvious example: $\\{(1, 1, 1), (1, -2, 1), (1, 0, -1)\\}$. Checking: $(1)(1) + (1)(-2) + (1)(1) = 0$, $(1)(1) + (1)(0) + (1)(-1) = 0$, $(1)(1) + (-2)(0) + (1)(-1) = 0$. All three pairwise products vanish — the set is orthogonal despite none of the vectors being aligned with the coordinate axes.]@`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Orthogonal Set Notation`,
    lead: `Two conditions — mutual perpendicularity and unit length — that most of this subject states in prose, compressed by one symbol into a single equation. Around it sit a hat that means a specific normalisation and a matrix letter whose name does not match its defining property. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The dot and $\\perp$ come from [dot product](!/linear-algebra/vectors/dot-product#notation) and [inner product notation](!/linear-algebra/orthogonality/inner-product#notation); $\\|\\mathbf{v}\\|$ and the hat from [norm notation](!/linear-algebra/vectors/magnitude#notation); $A^{T}$, $I$ and $A^{-1}$ from [matrix operation](!/linear-algebra/matrix/operations#notation) and [inverse notation](!/linear-algebra/matrix/inverse#notation); subscripted index pairs from [matrix entry notation](!/linear-algebra/matrix/operations#notation).`,
    entries: [
      {
        id: 'kronecker-delta',
        tex: `$\\mathbf{v}_i \\cdot \\mathbf{v}_j = \\delta_{ij}$`,
        read: `the dot product is one when the indices agree and zero otherwise`,
        means: `The Kronecker delta is a **switch written as a symbol**: $\\delta_{ij} = 1$ when $i = j$ and $0$ otherwise. It compresses the whole definition of an orthonormal set into one equation — perpendicularity is the $i \\neq j$ case, unit length the $i = j$ case, as **Orthonormal Sets** below states.`,
        cases: `The same symbol is the identity matrix entrywise, $I = [\\delta_{ij}]$, which is why $Q^{T}Q = I$ and "the columns are orthonormal" are the same statement written two ways — one in matrix marks, one in index marks.`,
        confusedWith: `The $\\Delta$ and $\\delta$ of calculus — an increment or a small quantity. Here $\\delta$ takes two subscripts and returns one of two values; it is a function of a pair of indices, not a magnitude, and nothing about it is small.`,
      },
      {
        id: 'hat-unit-vector',
        tex: `$\\hat{\\mathbf{u}} = \\dfrac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$`,
        read: `u-hat — the unit vector in the direction of v`,
        means: `The hat is a claim about length, not about identity: it says this vector has been divided by its own [norm](!/linear-algebra/vectors/magnitude#notation) and now measures $1$. Normalising is the single step that turns an orthogonal set into an orthonormal one, so the hat marks exactly what the extra word "normal" contributes.`,
        cases: `The standard basis carries hats for the same reason — $\\hat{\\imath}, \\hat{\\jmath}, \\hat{k}$ in physics for what this site writes $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ — and the hat is dropped once every vector in play is known to be a unit vector.`,
        sameGlyphElsewhere: `In statistics the same hat marks an **estimate** rather than a length — $\\hat{\\mu}$ is an estimated mean, with no implication that anything equals one. The [two-hats convention](!/linear-algebra/vectors/magnitude#notation) keeps the jobs apart.`,
      },
      {
        id: 'orthogonal-matrix-letter',
        tex: `$Q^{T}Q = I$, so $Q^{-1} = Q^{T}$`,
        read: `Q is orthogonal: its transpose is its inverse`,
        means: `$Q$ is the reserved letter for a matrix with orthonormal columns, and the defining equation is the payoff — **Orthogonal Matrices** below — since it replaces inversion, normally expensive, with transposition, which is free.`,
        cases: `The equation is a statement about **columns**, and for a square $Q$ it forces the same of rows, so $QQ^{T} = I$ holds too — one of the few places where a matrix identity is symmetric in that way.`,
        confusedWith: `The name itself. An "orthogonal matrix" has **orthonormal** columns, not merely orthogonal ones — unit length is part of the definition, and a matrix whose columns are perpendicular but not normalised satisfies no such identity. The terminology is a historical accident the notation does not repeat.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/orthogonality`,
    parentLabel: `Orthogonality`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Orthogonal Sets Are Independent`,
    content: `Every orthogonal set of nonzero vectors is [linearly independent](!/linear-algebra/vector-spaces/linear-independence):

@academic[formula_callout:orthogonal_set_independence|Orthogonal Set Independence|$$\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} \\text{ orthogonal, all nonzero} \\implies \\text{linearly independent}$$]@
@academic[formulas_link:/linear-algebra/formulas#orthogonal_set_independence]@

[The proof is short](https://linearalgebranotes.com/orthogonality/orthogonal-vectors#rule-independent) and reveals exactly why orthogonality is so powerful.

Suppose $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$. Dot both sides with $\\mathbf{v}_j$:

@academic[formula_callout:Orthogonal Sets Are Independent
$$c_1(\\mathbf{v}_1 \\cdot \\mathbf{v}_j) + c_2(\\mathbf{v}_2 \\cdot \\mathbf{v}_j) + \\cdots + c_k(\\mathbf{v}_k \\cdot \\mathbf{v}_j) = 0$$]@

Every term with $i \\neq j$ vanishes because $\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0$. Only the $j$-th term survives: $c_j \\|\\mathbf{v}_j\\|^2 = 0$. Since $\\mathbf{v}_j \\neq \\mathbf{0}$, $\\|\\mathbf{v}_j\\|^2 > 0$, so $c_j = 0$. This works for every $j$, so all coefficients are zero.`,
    afterProof: `The key mechanism is that orthogonality isolates each coefficient. Dotting with $\\mathbf{v}_j$ kills every other term, leaving $c_j$ alone. This is why orthogonal bases make coordinates computable by individual dot products — the same isolation principle that proves independence also extracts coordinates.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Orthonormal Sets`,
    content: `An orthonormal set is an orthogonal set where every vector additionally has unit length: $\\|\\mathbf{v}_i\\| = 1$ for all $i$. The two conditions together can be written compactly using the Kronecker delta:

@academic[formula_callout:orthonormal_set|Orthonormal Set|$$\\mathbf{v}_i \\cdot \\mathbf{v}_j = \\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\neq j \\end{cases}$$]@
@academic[formulas_link:/linear-algebra/formulas#orthonormal_set]@

Any orthogonal set can be made orthonormal by [normalizing each vector](https://calculatematrix.com/vector-calculators/unit-vector#about): $\\hat{\\mathbf{v}}_i = \\mathbf{v}_i / \\|\\mathbf{v}_i\\|$. The directions are preserved, only the lengths change to $1$.

@academic[pitfall,aside:true,width:35%:Dividing by the squared length
Dividing by $\\mathbf{v} \\cdot \\mathbf{v} = 6$ instead of $\\|\\mathbf{v}\\| = \\sqrt{6}$ turns $(1, -2, 1)$ into $\\tfrac{1}{6}(1, -2, 1)$, whose length is $\\tfrac{1}{\\sqrt{6}} \\approx 0.41$. The unit vector is $\\tfrac{1}{\\sqrt{6}}(1, -2, 1)$.
[Read more](!#pitfall-dividing-by-the-squared-length)]@

For the set $(1, 1, 1)$, $(1, -2, 1)$, $(1, 0, -1)$ from the first section, the three vectors have squared lengths $3$, $6$ and $2$, so each one is rescaled by a different factor. The right angles survive the rescaling: scaling two vectors multiplies their dot product by the two scale factors, and zero stays zero.

The standard [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$ for $\\mathbb{R}^n$ is orthonormal: $\\mathbf{e}_i \\cdot \\mathbf{e}_j = \\delta_{ij}$ because each basis vector has a single $1$ in a different position. It is the simplest orthonormal set, but far from the only one.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Orthogonal and Orthonormal Bases`,
    content: `@academic[fact,id:n-orthogonal-vectors-basis:In $\\mathbb{R}^n$, $n$ orthogonal nonzero vectors are a basis
A basis needs two checks, independence and spanning. For $n$ nonzero orthogonal vectors in $\\mathbb{R}^n$ neither has to be done: orthogonal vectors are independent, and $n$ independent vectors in a space of dimension $n$ span it.
---
builton: Orthogonal set | /linear-algebra/definitions#orthogonal_set
builton: Basis | /linear-algebra/definitions#basis
builton: Orthogonal sets are independent | #orthogonal-set-independent
summary: Orthogonality gives independence, and the count gives spanning.
===
An orthogonal basis is an orthogonal set that [spans](!/linear-algebra/vector-spaces/span) the space. An orthonormal basis is an orthonormal set that spans the space. [So the only check needed is](https://linearalgebranotes.com/orthogonality/orthogonal-vectors#rule-basis-test): do I have $n$ pairwise-orthogonal nonzero vectors? If yes, they form a basis.]@

Orthonormal bases exist for every finite-dimensional [inner product](!/linear-algebra/orthogonality/inner-product) space. The [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) constructs one from any given basis. This means the computational advantages of orthonormal bases are always available — any space that has a basis at all has an orthonormal one.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Coordinates via Dot Products`,
    content: `The defining computational advantage of orthogonal bases is that [coordinates are extracted by individual dot products](https://linearalgebranotes.com/orthogonality/orthonormal-basis#rule-coordinates).

For an orthogonal basis $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$, the coordinate of $\\mathbf{x}$ along $\\mathbf{v}_i$ is

@academic[formula_callout:Coordinates via Dot Products
$$c_i = \\frac{\\mathbf{x} \\cdot \\mathbf{v}_i}{\\mathbf{v}_i \\cdot \\mathbf{v}_i}$$]@

For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$, the denominator is $1$, and the formula simplifies to

@academic[formula_callout:coordinates_via_orthonormal_basis|Coordinates via Orthonormal Basis|$$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$$]@
@academic[formulas_link:/linear-algebra/formulas#coordinates_via_orthonormal_basis]@

No [linear system](!/linear-algebra/linear-systems) needs to be solved. No [matrix](!/linear-algebra/matrix) needs to be inverted. Each coordinate is computed independently by a single dot product.

@academic[example:Worked Example

Let $\\{\\mathbf{q}_1, \\mathbf{q}_2, \\mathbf{q}_3\\}$ be an orthonormal basis for $\\mathbb{R}^3$ with $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$, $\\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-1, 1, 1)$.

For $\\mathbf{x} = (3, 1, 2)$: $c_1 = \\mathbf{x} \\cdot \\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(3 + 1 + 0) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$, $c_2 = \\mathbf{x} \\cdot \\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(3 - 1 + 4) = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$, $c_3 = \\mathbf{x} \\cdot \\mathbf{q}_3 = \\frac{1}{\\sqrt{3}}(-3 + 1 + 2) = 0$.

So $\\mathbf{x} = 2\\sqrt{2}\\,\\mathbf{q}_1 + \\sqrt{6}\\,\\mathbf{q}_2 + 0 \\cdot \\mathbf{q}_3$. The zero third coordinate means $\\mathbf{x}$ has no component in the $\\mathbf{q}_3$ direction — it is orthogonal to $\\mathbf{q}_3$.]@

@academic[pitfall,aside:true,width:35%:Dropping the denominator
Using $c_i = \\mathbf{x} \\cdot \\mathbf{v}_i$ for the set $(1, 1, 1)$, $(1, -2, 1)$, $(1, 0, -1)$ and $\\mathbf{x} = (3, 1, 2)$ gives $(6, 3, 1)$, which rebuilds $(10, 0, 8)$, not $\\mathbf{x}$. Dividing by $3$, $6$ and $2$ gives $(2, \\tfrac{1}{2}, \\tfrac{1}{2})$.
[Read more](!#pitfall-dropping-the-denominator)]@

The worked example uses unit vectors, which is why each coordinate came from a single dot product. Orthogonal bases met in practice are often not normalized, such as the set $(1, 1, 1)$, $(1, -2, 1)$, $(1, 0, -1)$ from the first section, and their coordinates are still read off one at a time, with no system to solve.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Orthogonal Matrices`,
    content: `@academic[fact,id:orthogonal-matrix-rows:The rows of an orthogonal matrix are orthonormal too
The definition speaks of the columns only: $Q^T Q = I$. For square matrices a one-sided inverse is a two-sided inverse, so $QQ^T = I$ as well, and that equation says that the rows are orthonormal.
---
builton: Orthogonal matrix | /linear-algebra/definitions#orthogonal_matrix
builton: A one-sided inverse of a square matrix | /linear-algebra/determinants/properties#one-sided-inverse
summary: $Q^T Q = I$ gives $QQ^T = I$.
===
An $n \\times n$ [matrix](!/linear-algebra/matrix) $Q$ is [orthogonal](!/linear-algebra/matrix/types) if [its columns form an orthonormal set](https://calculatematrix.com/matrix-calculators/matrix-properties#about). This is equivalent to $Q^TQ = QQ^T = I$, which is equivalent to $Q^{-1} = Q^T$.]@

The [determinant](!/linear-algebra/determinants) of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^TQ) = \\det(Q)^2$.`,
    afterProof: `When $\\det(Q) = +1$, the matrix represents a [rotation](!/linear-algebra/transformations/geometric). When $\\det(Q) = -1$, it represents a rotation composed with a reflection.

@academic[pitfall,aside:true,width:35%:Stopping at orthogonal columns
Taking $M^{-1} = M^T$ for $M = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, whose columns are perpendicular but of length $\\sqrt{2}$, fails: $M^TM = 2I$, so $M^{-1} = \\tfrac{1}{2}M^T$, and $\\det M = -2$. Dividing each column by $\\sqrt{2}$ gives an orthogonal matrix.
[Read more](!#pitfall-stopping-at-orthogonal-columns)]@

The defining geometric property is that [orthogonal matrices preserve the dot product](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-dot-products): $(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = (Q\\mathbf{u})^T(Q\\mathbf{v}) = \\mathbf{u}^TQ^TQ\\mathbf{v} = \\mathbf{u}^T\\mathbf{v} = \\mathbf{u} \\cdot \\mathbf{v}$. Preserving the dot product automatically preserves lengths ($\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$), angles, and distances. An orthogonal matrix is a rigid motion of $\\mathbb{R}^n$ — it rearranges vectors without distorting any geometric relationship.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Matrices with Orthonormal Columns`,
    content: `An $m \\times n$ matrix $Q$ with $m > n$ can have orthonormal columns without being square. Such a matrix satisfies $Q^TQ = I_n$ but $QQ^T \\neq I_m$ (the product $QQ^T$ is $m \\times m$ and has [rank](!/linear-algebra/matrix/rank) $n < m$).

The matrix $QQ^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the column space of $Q$. For any $\\mathbf{b} \\in \\mathbb{R}^m$, the vector $QQ^T\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto the $n$-dimensional subspace spanned by the columns of $Q$.

These rectangular matrices with orthonormal columns are the natural output of the [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) applied to the columns of a matrix. If $A$ is $m \\times n$ with independent columns, [Gram-Schmidt produces](https://calculatematrix.com/matrix-calculators/qr-decomposition#about) an $m \\times n$ matrix $Q$ with orthonormal columns and an $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) matrix $R$ such that $A = QR$. This is the thin [QR decomposition](!/linear-algebra/decompositions/qr).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Parseval&apos;s Identity and Bessel&apos;s Inequality`,
    content: `For an orthonormal basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$ of $\\mathbb{R}^n$ and any vector $\\mathbf{x}$, the coordinates $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$ satisfy Parseval&apos;s identity:

@academic[formula_callout:parseval_identity|Parseval Identity|$$\\|\\mathbf{x}\\|^2 = \\sum_{i=1}^{n} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2$$]@
@academic[formulas_link:/linear-algebra/formulas#parseval_identity]@

The squared length of $\\mathbf{x}$ [equals the sum of the squares of its coordinates](https://linearalgebranotes.com/orthogonality/orthonormal-basis#rule-parseval). This is the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product) applied to the orthonormal decomposition $\\mathbf{x} = c_1\\mathbf{q}_1 + \\cdots + c_n\\mathbf{q}_n$.

When the orthonormal set does not span — when $k < n$ — the sum accounts for only part of the length:

@academic[formula_callout:Parseval&apos;s Identity and Bessel&apos;s Inequality
$$\\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2 \\leq \\|\\mathbf{x}\\|^2$$]@

This is Bessel&apos;s inequality. The left side is the squared length of the projection of $\\mathbf{x}$ onto $\\text{Span}\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$. The deficit $\\|\\mathbf{x}\\|^2 - \\sum(\\mathbf{x} \\cdot \\mathbf{q}_i)^2$ is the squared length of the component orthogonal to the span. Equality holds if and only if $\\mathbf{x}$ is already in the span, leaving no perpendicular remainder.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: Operations in an Orthonormal Basis`,
    content: `An orthonormal basis converts every routine vector operation into something that uses only dot products — no system solving, no matrix inversion, no (AᵀA)⁻¹ factor. The table below collects each operation alongside its formula in an orthonormal basis and a brief note on why orthonormality makes it simple, including Parseval&apos;s identity for length and Bessel&apos;s inequality for partial projections.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Isometries: Maps That Preserve Length`,
    content: `An [isometry](!/linear-algebra/definitions#isometry) is a linear map that preserves length: $\\|T\\mathbf{x}\\| = \\|\\mathbf{x}\\|$ for every $\\mathbf{x}$. Because the dot product can be recovered from lengths alone through [the polarization identity](https://linearalgebranotes.com/orthogonality/inner-product#rule-polarization)

@academic[formula_callout:Isometries: Maps That Preserve Length
$$\\mathbf{x} \\cdot \\mathbf{y} = \\tfrac{1}{2}\\left(\\|\\mathbf{x} + \\mathbf{y}\\|^2 - \\|\\mathbf{x}\\|^2 - \\|\\mathbf{y}\\|^2\\right)$$]@

[preserving every length forces](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-length-converse) $T$ to preserve every dot product, and with it every angle and every distance between points. Nothing is stretched, squashed or sheared.

For a matrix $Q$ this is exactly the orthogonality condition of the earlier sections. If $Q^TQ = I$ then $\\|Q\\mathbf{x}\\|^2 = \\mathbf{x}^TQ^TQ\\mathbf{x} = \\|\\mathbf{x}\\|^2$. Conversely, a $Q$ that preserves all dot products satisfies $(Q\\mathbf{e}_i) \\cdot (Q\\mathbf{e}_j) = \\mathbf{e}_i \\cdot \\mathbf{e}_j$, so its columns are orthonormal and $Q^TQ = I$.

The linear isometries of $\\mathbb{R}^n$ are precisely the orthogonal matrices.

They split into two families by the determinant. Those with $\\det Q = 1$ are [rotations](!/linear-algebra/transformations/geometric), which preserve orientation; those with $\\det Q = -1$ reverse it, and in the plane these are exactly the reflections in a line through the origin. In space an isometry is a rotation about an axis, a reflection in a plane, or a rotation combined with a reflection. Translations also preserve distance but move the origin, so they are not linear and fall outside this classification.

The [reflection tool](!/linear-algebra/visual-tools/reflection-2d) shows the orientation-reversing family in the plane, and the [orthogonal matrices tool](!/linear-algebra/visual-tools/orthogonal-matrices) shows the length-preservation check $Q^TQ = I$ directly.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Three mistakes cause many wrong answers with orthogonal sets. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip leaves out a length. Normalizing divides by $\\|\\mathbf{v}\\|$, not by $\\mathbf{v} \\cdot \\mathbf{v}$; coordinates in an orthogonal basis divide by $\\mathbf{v}_i \\cdot \\mathbf{v}_i$; and an orthogonal matrix needs unit columns. Dotting a result with itself, rebuilding $\\mathbf{x}$, or computing $M^TM$ catches each slip.`,
    link: ``,
  },
}

const introContent = {
  title: `Bases Where Coordinates Come Free`,
  content: `An orthogonal set consists of vectors that are pairwise perpendicular. An orthonormal set adds the requirement that each vector has unit length. These sets are automatically linearly independent, and when they form a basis, coordinates are computed by dot products alone — no system solving, no row reduction, no matrix inversion.

For step-by-step results on your own numbers, use the [Gram–Schmidt](https://calculatematrix.com/matrix-calculators/gram-schmidt) and [orthogonal complement](https://calculatematrix.com/vector-calculators/orthogonal-complement) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the zero
// vector (set F under "Orthogonal Sets"), all-sign bases and multiples of 4
// (fact box under "Orthogonal Sets") and coefficients that do not change when
// a vector is added (paragraph under "Summary: Operations in an Orthonormal
// Basis").
const faqQuestions = {
  obj1: {
    question: "Does an \"orthogonal matrix\" just have orthogonal columns?",
    answer: "No, they must be orthonormal, so unit length is part of the definition despite the name. A matrix whose columns are merely perpendicular satisfies no identity of this kind. The terminology is a historical accident that the notation refuses to repeat, which is why the condition is always written $Q^{T}Q = I$ rather than described in words.",
    sectionId: "notation"
  },
  obj2: {
    question: "What is $\\delta_{ij}$?",
    answer: "The Kronecker delta, a function of two indices returning $1$ when they agree and $0$ otherwise. It is the identity matrix written entrywise, $I = [\\delta_{ij}]$. Do not read it as the $\\delta$ of calculus: nothing here is small or an increment, and this symbol takes two subscripts rather than measuring a magnitude.",
    sectionId: "notation"
  },
  obj3: {
    question: "If $Q^{T}Q = I$, does $QQ^{T} = I$ as well?",
    answer: "Yes, for square $Q$, and this is one of the few places where such a swap is safe. The equation is a statement about the columns being orthonormal, and it forces the rows to be orthonormal too. Most matrix identities are not symmetric in that way, so the fact is worth noting rather than assuming.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can an orthogonal set contain the zero vector?",
    answer: "No, the definition requires every vector to be nonzero. The set $\\{(1, 0), (0, 0)\\}$ passes the dot-product test only because $\\mathbf{0}$ is orthogonal to everything, and $\\mathbf{0}$ carries no direction. Allowing it would also break the guarantee that orthogonal sets are independent: $0 \\cdot (1, 0) + 1 \\cdot (0, 0) = \\mathbf{0}$ is a combination with a nonzero coefficient that still gives zero.",
    sectionId: "1"
  },
  obj5: {
    question: "For which $n$ is there an orthogonal basis of $\\mathbb{R}^n$ with every entry $\\pm 1$?",
    answer: "For $n = 1$, $n = 2$, and otherwise only when $n$ is a multiple of $4$. In $\\mathbb{R}^4$, for example, $(1, 1, 1, 1)$, $(1, -1, 1, -1)$, $(1, 1, -1, -1)$ and $(1, -1, -1, 1)$ are pairwise orthogonal. For $n \\geq 3$, any three such vectors sort the $n$ positions into four equal groups by which signs agree, which forces the multiple of $4$. Whether every multiple of $4$ actually works is still unproved.",
    sectionId: "1"
  },
  obj6: {
    question: "Does adding a vector to an orthonormal set change the coefficients already found?",
    answer: "No. Each coefficient $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$ uses only $\\mathbf{x}$ and $\\mathbf{q}_i$, so extending the set from $k$ to $k + 1$ vectors adds one new term and leaves the first $k$ untouched. With a set that is not orthogonal, the coefficients come from a linear system that couples every unknown to every other, so one new vector can change all of them.",
    sectionId: "9"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Orthogonal and Orthonormal Sets",
    "description": "Orthogonal and orthonormal sets and bases in linear algebra. Coordinates via dot products, orthogonal matrices, Parseval's identity, Bessel's inequality, and QR decomposition.",
    "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/orthogonal-sets",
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
      "name": "Orthogonal and Orthonormal Sets"
    },
    "teaches": [
      "Orthogonal sets and automatic linear independence",
      "Orthonormal sets and the Kronecker delta condition",
      "Orthogonal and orthonormal bases",
      "Computing coordinates via dot products",
      "Orthogonal matrices and length preservation",
      "Rectangular matrices with orthonormal columns",
      "Parseval's identity and Bessel's inequality"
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
        "name": "Orthogonality",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Orthogonal Sets",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/orthogonal-sets"
      }
    ]
  },
}

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//           seoData: {
//         title: "Orthogonal Sets | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/linear-algebra/orthogonality/orthogonal-sets",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    orthset: demoUnitFrame({
      svg: gramSchmidtDiagrams.done,
      caption: 'A set with every pair at right angles',
      text: 'Every pair in this set has a dot product of zero. That single condition forces independence &#8212; no vector can be a combination of the others without picking up a non-zero dot product with one of them. Independence therefore comes free with orthogonality rather than needing a separate check. Build such a set from arbitrary vectors on the',
      href: '/linear-algebra/visual-tools/gram-schmidt',
      linkText: 'Gram-Schmidt visualizer',
    }),
    orthmatrix: demoUnitFrame({
      svg: orthogonalDiagrams.lengths,
      caption: 'Columns of length one, pairwise orthogonal',
      text: 'Each column has unit length and every pair is orthogonal, which is exactly the condition that makes the transpose an inverse. Nothing stronger is being asked of the matrix, and nothing weaker would do. Check the transpose-times-itself product on the',
      href: '/linear-algebra/visual-tools/orthogonal-matrices',
      linkText: 'orthogonal matrices visualizer',
    }),
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dividing-by-the-squared-length', name: `Dividing by the squared length`, errorAt: 0,
        what: `Normalizing a vector means dividing it by its length $\\|\\mathbf{v}\\| = \\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$. The square root is left out, and the vector is divided by $\\mathbf{v} \\cdot \\mathbf{v}$ instead.`,
        wrong: [`$$\\mathbf{v} = (1, -2, 1),$$
$$\\mathbf{v} \\cdot \\mathbf{v} = 6,$$
$$\\frac{\\mathbf{v}}{6} = \\left(\\tfrac{1}{6}, -\\tfrac{1}{3}, \\tfrac{1}{6}\\right)$$`, `Its length is $\\sqrt{\\tfrac{1}{36} + \\tfrac{1}{9} + \\tfrac{1}{36}} = \\sqrt{\\tfrac{1}{6}} \\approx 0.41$, so the result is not a unit vector.`],
        right: [`$$\\|\\mathbf{v}\\| = \\sqrt{6},$$
$$\\hat{\\mathbf{v}} = \\frac{1}{\\sqrt{6}}(1, -2, 1),$$
$$\\hat{\\mathbf{v}} \\cdot \\hat{\\mathbf{v}} = \\frac{1 + 4 + 1}{6} = 1$$`],
        why: `The squared length $\\mathbf{v} \\cdot \\mathbf{v}$ is the number already at hand. It is the denominator of the coordinate formula $c_i = \\frac{\\mathbf{x} \\cdot \\mathbf{v}_i}{\\mathbf{v}_i \\cdot \\mathbf{v}_i}$ and of projection formulas, while normalizing needs the length itself.`,
        check: `Take the dot product of the result with itself; it must be $1$. After dividing by $\\mathbf{v} \\cdot \\mathbf{v}$ it is $\\frac{1}{\\mathbf{v} \\cdot \\mathbf{v}}$ instead, here $\\tfrac{1}{6}$.` },
      { id: 'dropping-the-denominator', name: `Dropping the denominator`, errorAt: 1,
        what: `The coordinate formula for an orthonormal basis, $c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$, is applied to an orthogonal basis whose vectors are not unit vectors. The denominator $\\mathbf{v}_i \\cdot \\mathbf{v}_i$ equals $1$ only when $\\|\\mathbf{v}_i\\| = 1$.`,
        wrong: [`With $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, -2, 1)$, $\\mathbf{v}_3 = (1, 0, -1)$ and $\\mathbf{x} = (3, 1, 2)$,`, `$$\\mathbf{x} \\cdot \\mathbf{v}_1 = 6,$$
$$\\mathbf{x} \\cdot \\mathbf{v}_2 = 3,$$
$$\\mathbf{x} \\cdot \\mathbf{v}_3 = 1$$`, `Taking these as the coordinates gives $6\\mathbf{v}_1 + 3\\mathbf{v}_2 + 1\\mathbf{v}_3 = (10, 0, 8)$, not $\\mathbf{x}$.`],
        right: [`With $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, -2, 1)$, $\\mathbf{v}_3 = (1, 0, -1)$ and $\\mathbf{x} = (3, 1, 2)$,`, `Divide each dot product by $\\mathbf{v}_i \\cdot \\mathbf{v}_i$, which is $3$, $6$ and $2$.`, `$$c_1 = \\frac{6}{3} = 2,$$
$$c_2 = \\frac{3}{6} = \\frac{1}{2},$$
$$c_3 = \\frac{1}{2}$$`, `Then $2\\mathbf{v}_1 + \\tfrac{1}{2}\\mathbf{v}_2 + \\tfrac{1}{2}\\mathbf{v}_3 = (2 + \\tfrac{1}{2} + \\tfrac{1}{2}, \\; 2 - 1 + 0, \\; 2 + \\tfrac{1}{2} - \\tfrac{1}{2}) = (3, 1, 2)$.`],
        why: `The orthonormal formula is the one that gets remembered, because it is shorter and worked examples tend to use unit vectors. Orthogonal sets with whole-number entries, such as this one, are rarely normalized.`,
        check: `Rebuild $\\mathbf{x}$ from the coordinates. With the denominator missing, each coordinate is too large by the factor $\\mathbf{v}_i \\cdot \\mathbf{v}_i$.` },
      { id: 'stopping-at-orthogonal-columns', name: `Stopping at orthogonal columns`, errorAt: 0,
        what: `A square matrix whose columns are pairwise perpendicular is treated as an orthogonal matrix, and its transpose is used as its inverse. The definition also requires every column to have length $1$.`,
        wrong: [`$$M = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix},$$
$$M^{-1} = M^T = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$`, `But $M^TM = \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix} = 2I$, not $I$, so $M^T$ is not the inverse.`],
        right: [`The columns have length $\\sqrt{2}$, so $M^{-1} = \\tfrac{1}{2}M^T = \\begin{pmatrix} \\tfrac{1}{2} & \\tfrac{1}{2} \\\\ \\tfrac{1}{2} & -\\tfrac{1}{2} \\end{pmatrix}$. Dividing each column by $\\sqrt{2}$ gives the orthogonal matrix $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, with $Q^TQ = I$ and $Q^{-1} = Q^T$.`],
        why: `The name says orthogonal, and the columns are orthogonal. Unit length is part of the definition but not of the name.`,
        check: `Compute $M^TM$. A diagonal result with entries other than $1$ means the columns are orthogonal but not unit length. The determinant is a quick test too: an orthogonal matrix has $\\det = \\pm 1$, and here $\\det M = -2$.` },
    ],
  };

  // ProofSteps 2026-11-08: "Orthogonal sets are independent" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ orthogonal, all nonzero $\\implies$ linearly independent' },
    steps: [
      { math: '$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$', tag: 'suppose', why: 'Start from a combination equal to zero' },
      { math: '$c_1(\\mathbf{v}_1 \\cdot \\mathbf{v}_j) + c_2(\\mathbf{v}_2 \\cdot \\mathbf{v}_j) + \\cdots + c_k(\\mathbf{v}_k \\cdot \\mathbf{v}_j) = 0$', tag: 'dot', why: 'Dot both sides with $\\mathbf{v}_j$' },
      { math: '$c_j \\|\\mathbf{v}_j\\|^2 = 0$', tag: 'key step', key: true, why: 'Every term with $i \\neq j$ vanishes because $\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0$' },
      { math: '$c_j = 0$', tag: 'divide', why: 'Since $\\mathbf{v}_j \\neq \\mathbf{0}$, $\\|\\mathbf{v}_j\\|^2 > 0$' },
    ],
    conclusion: { text: 'All coefficients are zero, so the set is linearly independent', say: 'This works for every $j$.' },
  };

  // ProofSteps 2026-11-08: "Determinant of an orthogonal matrix" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\det(Q) = \\pm 1$' },
    steps: [
      { math: '$1 = \\det(I)$', tag: 'identity', why: 'The identity matrix has determinant $1$' },
      { math: '$= \\det(Q^TQ)$', tag: 'orthogonal', why: '$Q^TQ = I$' },
      { math: '$= \\det(Q)^2$', tag: 'key step', key: true, why: 'The determinant of a product is the product of the determinants, and $\\det(Q^T) = \\det(Q)$' },
    ],
    conclusion: { text: '$\\det(Q) = \\pm 1$' },
  };

  // ProofSteps 2026-11-08: "Orthogonal matrices preserve the dot product" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = \\mathbf{u} \\cdot \\mathbf{v}$' },
    steps: [
      { math: '$(Q\\mathbf{u}) \\cdot (Q\\mathbf{v}) = (Q\\mathbf{u})^T(Q\\mathbf{v})$', tag: 'rewrite', why: 'A dot product as a row times a column' },
      { math: '$= \\mathbf{u}^TQ^TQ\\mathbf{v}$', tag: 'transpose', why: 'The transpose of a product reverses the order' },
      { math: '$= \\mathbf{u}^T\\mathbf{v}$', tag: 'key step', key: true, why: '$Q^TQ = I$' },
      { math: '$= \\mathbf{u} \\cdot \\mathbf{v}$', tag: 'rewrite', why: 'Back to dot product notation' },
    ],
  };

  // SpecialCases 2026-11-09: "Full and partial orthonormal sets" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$c_i = \\mathbf{x} \\cdot \\mathbf{q}_i$', say: 'coordinates against an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$ in $\\mathbb{R}^n$' },
    cases: [
      { when: '$k = n$', tag: "Parseval's identity", rule: '$\\|\\mathbf{x}\\|^2 = \\sum_{i=1}^{n} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2$',
        why: 'The squared length of $\\mathbf{x}$ equals the sum of the squares of its coordinates.',
        more: 'This is the Pythagorean theorem applied to $\\mathbf{x} = c_1\\mathbf{q}_1 + \\cdots + c_n\\mathbf{q}_n$.' },
      { when: '$k < n$', tag: "Bessel's inequality", tone: 'warn', rule: '$\\sum_{i=1}^{k} (\\mathbf{x} \\cdot \\mathbf{q}_i)^2 \\leq \\|\\mathbf{x}\\|^2$',
        why: 'The set does not span, so the sum accounts for only part of the length.',
        more: 'The deficit is the squared length of the component orthogonal to the span. Equality holds if and only if $\\mathbf{x}$ is already in the span.' },
    ],
  };

return {
  props:{
    pageTheorems,
    specialCasesData,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj7Table,
    orthonormalOperations,
    faqQuestions,
    schemas,
    seoData: {
      title: "Orthogonal & Orthonormal Sets and Bases | Learn Math Class",
      description: "Orthogonal and orthonormal sets and bases in linear algebra. Coordinates via dot products, orthogonal matrices, Parseval's identity, Bessel's inequality, and QR decomposition.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/orthogonality/orthogonal-sets",
      name: "Orthogonal and Orthonormal Sets"
    },
  }
}
   }

// export default function OrthogonalSetsPage({seoData,sectionsContent , introContent}) {

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function OrthogonalSetsPage({ pageTheorems, specialCasesData, proofStepsData3, proofStepsData2, proofStepsData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj7Table,
  orthonormalOperations,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six sets of vectors. In which of them does every vector meet every other at a right angle?`,
        content: [
          `Some are lined up with the axes, some are tilted, one contains a suspicious vector. From the numbers alone it is hard to tell.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Taking the dot product of every pair settles it: A, B and D pass; C, E and F fail.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `C fails on two pairs, E is parallel, and F only passes the dot-product test because of the zero vector.`,
        content: [
          `In C the first two vectors are perpendicular, but the third is not perpendicular to them, and one bad pair is enough to fail. B looks just as tilted as C, yet all three of its pairs give $0$.`,
          `The vectors in an orthogonal set must all be nonzero — the zero vector is excluded because including it would trivialize the structure (every vector is orthogonal to $\\mathbf{0}$, so $\\mathbf{0}$ carries no directional information).`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: every pair perpendicular, and no zero vector allowed.`,
        content: [
          `Think of the edges meeting at the corner of a box: each one is at a right angle to every other. An orthogonal set is a collection of directions arranged like that, possibly with different lengths.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [orthogonal set](!/linear-algebra/definitions#orthogonal_set) is a set of nonzero vectors in which every pair of distinct vectors has dot product zero.`,
        formula: [
          `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is orthogonal if every pair has [dot product](!/linear-algebra/vectors/dot-product) zero:`,
          `@academic[formula_callout:Orthogonal Sets
$$\\mathbf{v}_i \\cdot \\mathbf{v}_j = 0 \\quad \\text{for all } i \\neq j$$]@`,
        ],
        footer: `So sets A, B and D are orthogonal; C, E and F are not.`,
      },
      {
        id: 'kind',
        lead: `Being orthogonal is a property of the whole set — every pair has to pass.`,
        content: [
          `For example, $\\{(1, 0, 0), (0, 2, 0), (0, 0, -3)\\}$ is orthogonal in $\\mathbb{R}^3$: every pair of distinct vectors has dot product zero. The vectors need not have the same length, and their lengths can be anything nonzero.`,
          `@academic[example:Example
A less obvious example: $\\{(1, 1, 1), (1, -2, 1), (1, 0, -1)\\}$. Checking: $(1)(1) + (1)(-2) + (1)(1) = 0$, $(1)(1) + (1)(0) + (1)(-1) = 0$, $(1)(1) + (-2)(0) + (1)(-1) = 0$. All three pairwise products vanish — the set is orthogonal despite none of the vectors being aligned with the coordinate axes.]@`,
          <div key={'unit-orthset'} dangerouslySetInnerHTML={{ __html: demoUnits.orthset }} />,
          `The zero vector has to be excluded by hand, since it is orthogonal to everything and would wreck the independence it otherwise guarantees.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A rejected set can often be repaired: tilting its vectors into right angles keeps the same span.`,
        content: `Set C spans the same space as an orthogonal set, which the [Gram-Schmidt process](!/linear-algebra/orthogonality/gram-schmidt) produces step by step. What orthogonality buys in return is shown in the next section: [orthogonal sets are independent](!/linear-algebra/orthogonality/orthogonal-sets#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, why orthogonal sets are independent, orthonormal sets and bases, coordinates via dot products, orthogonal matrices, and matrices with orthonormal columns.`,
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
            sheet={laOrthoNotationSheet}
            current={'/linear-algebra/orthogonality/orthogonal-sets'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-orthogonal-set-independent'} id="orthogonal-set-independent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-orthogonal-set-independence-proof'}
            id="orthogonal-set-independence-proof"
            title="Orthogonal sets are independent"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
            before={"The short proof above, one line per step."}
            after={"Only two facts are used: the pairwise dot products are zero, and no vector in the set is $\\mathbf{0}$."}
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
          <DiagramFrame
            key={'feature-matrix-orthogonal-sets-orthonormal-sets-matrix'}
            id="orthogonal-sets-orthonormal-sets-matrix"
            title="Orthonormal Sets"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-orthonormal-expansion'} id="orthonormal-expansion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to check if a set is orthogonal or orthonormal](!/linear-algebra/orthogonality/methods/orthogonal-set-check) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'proof-steps-orthogonal-sets-determinant-proof'}
            id="orthogonal-sets-determinant-proof"
            title="Determinant of an orthogonal matrix"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
            before={"The one-line argument above, split at each equals sign."}
            after={"Orthogonality fixes $\\det(Q)^2$ at $1$; the sign that is left is what separates rotations from reflections."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
          <DiagramFrame
            key={'proof-steps-orthogonal-sets-dot-product-proof'}
            id="orthogonal-sets-dot-product-proof"
            title="Orthogonal matrices preserve the dot product"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
            before={"The chain above, one equality per line."}
            after={"The third line is where orthogonality enters: $Q^TQ = I$ removes $Q$ from the product entirely."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
                  <div key={'unit-orthmatrix'} dangerouslySetInnerHTML={{ __html: demoUnits.orthmatrix }} />,
          `Because the inverse is free, orthogonal matrices are the ones numerical work prefers wherever a choice exists.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-orthogonal-sets-matrices-orthonormal-columns-matrix'}
            id="orthogonal-sets-matrices-orthonormal-columns-matrix"
            title="Matrices with Orthonormal Columns"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:A tall matrix with orthonormal columns inverts on one side only: $Q^TQ = I$, while $QQ^T$ merely projects.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'special-cases-parseval-bessel-special-cases'}
            id="parseval-bessel-special-cases"
            title="Full and partial orthonormal sets"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            related={false}
            before={"Two rows, split by whether the orthonormal set spans $\\mathbb{R}^n$. Click a row for the length bookkeeping behind it."}
            after={"Bessel's inequality is Parseval's identity with the perpendicular remainder left out, so the two agree exactly when that remainder is zero."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          `@academic[punchline:In an orthonormal basis, squared length splits exactly among the coordinates, and whatever a partial set misses lies perpendicular to it.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-isometries-are-orthogonal'} id="isometries-are-orthogonal" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[punchline:Length is enough: a linear map that preserves every length preserves all of the geometry, angles and distances included.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          `Every row below is an operation that becomes simpler in an orthonormal basis, and the simplification is always the same one: a linear system turns into a dot product. Reading them together shows that these are not six separate conveniences but six consequences of a single fact about the basis vectors.`,
          <DiagramFrame
            key={'obj9-diagram'}
            id="orthonormal-operations"
            title="Operations in an orthonormal basis"
            source="/linear-algebra/orthogonality/orthogonal-sets"
          >
            <IdentitySheet data={orthonormalOperations} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `What changes is that the coordinates stop depending on each other. In a general basis, finding one coordinate of $\\mathbf{x}$ means solving for all of them at once — the system $B\\mathbf{c} = \\mathbf{x}$ couples every unknown to every other. With an orthonormal basis each coordinate is an independent dot product, so a single one can be computed alone, and adding a new basis vector does not change the coordinates already found.`,
          `The projection row is where this pays off most visibly. The general formula requires $(A^{\\mathsf{T}}A)^{-1}$, a matrix inverse computed before anything can be projected. When the columns are orthonormal, $A^{\\mathsf{T}}A$ is the identity, the inverse disappears, and the projection is a sum of independent terms — which is precisely why [Gram–Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is worth running before a projection-heavy computation rather than after.`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-mistakes'}
            id="orthogonal-set-pitfalls"
            title="Common pitfalls with orthogonal sets"
            source="/linear-algebra/orthogonality/orthogonal-sets"
            after={sectionsContent.obj11.after}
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
        title:`Orthogonal Sets FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Orthogonal Sets</h1>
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