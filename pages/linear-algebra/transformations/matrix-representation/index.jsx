// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 aggregation, obj9 summary capstone)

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
//   "matrix representation linear transformation",
//   "standard matrix transformation",
//   "linear map matrix",
//   "transformation matrix columns",
//   "composition matrix multiplication",
//   "matrix for abstract vector spaces",
//   "differentiation matrix polynomial",
//   "standard matrix basis vectors",
//   "linear transformation to matrix",
//   "matrix encodes transformation",
//   "coordinate representation linear map",
//   "matrix representation basis",
//   "invertible transformation matrix",
//   "linear operator matrix"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — aggregation: matrix shape ↔ transformation type
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Shape of A (m × n)</th>
//       <th style="${tableHeaders.aggregation}">Transformation type</th>
//       <th style="${tableHeaders.aggregation}">Geometric action</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m &gt; n (more rows than columns)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T: ℝⁿ → ℝᵐ, embedding</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">embeds a smaller-dimensional space into a larger one (e.g. 3 × 2 lifts ℝ² into ℝ³)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m = n (square)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T: ℝⁿ → ℝⁿ, linear operator</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">maps a space to itself — only operators carry <a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a>, <a href="/linear-algebra/eigen" style="${linkStyle}">eigenvalues</a>, and <a href="/linear-algebra/matrix/trace" style="${linkStyle}">trace</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">m &lt; n (more columns than rows)</td>
//       <td style="padding: 12px 15px; color: #34495e;">T: ℝⁿ → ℝᵐ, compression</td>
//       <td style="padding: 12px 15px; color: #34495e;">compresses a larger-dimensional space into a smaller one (e.g. 2 × 3 flattens ℝ³ into ℝ²)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation: matrix invariants and what they reveal about T
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix invariant</th>
//       <th style="${tableHeaders.aggregation}">What it reveals about T</th>
//       <th style="${tableHeaders.aggregation}">Requires</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim of the <a href="/linear-algebra/transformations/image-kernel" style="${linkStyle}">image</a> of T (how many output directions T can reach)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nullity(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim of the kernel of T (how many input directions T collapses to zero)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">invertibility (det ≠ 0); volume scaling factor |det(A)|; orientation by sign</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">eigenvalues</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scaling factors along the invariant directions (eigenvectors)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of the eigenvalues</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/svd" style="${linkStyle}">singular values</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">maximum stretching along each orthogonal input direction</td>
//       <td style="padding: 12px 15px; color: #34495e;">any A</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: transformation ↔ matrix dictionary
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Transformation-side concept</th>
//       <th style="${tableHeaders.summary}">Matrix-side counterpart</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear T: ℝⁿ → ℝᵐ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique m × n matrix A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(eⱼ) — image of j-th basis vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">j-th column of A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(domain) = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of columns of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(codomain) = m</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of rows of A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear operator (V = W)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square matrix</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity transformation I</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">identity matrix</a> Iₙ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Composition S ∘ T</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix product BA</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse T⁻¹</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/inverse" style="${linkStyle}">inverse matrix</a> A⁻¹</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T is invertible (bijective)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is invertible (det(A) ≠ 0 for square A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Image of T</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column space of A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Kernel of T</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">null space of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Isomorphism between V and W</td>
//       <td style="padding: 12px 15px; color: #34495e;">invertible square matrix relating the two coordinate systems</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Every Linear Map from Rⁿ to Rᵐ Is Matrix Multiplication`,
// //     content: `If $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is linear, there exists a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ such that

// // $$T(\\mathbf{x}) = A\\mathbf{x} \\quad \\text{for every } \\mathbf{x} \\in \\mathbb{R}^n$$

// // This is not an optional representation — it is forced by linearity. Any vector $\\mathbf{x} = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$ maps to $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$, and this is exactly the matrix-vector product $A\\mathbf{x}$ with $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.

// // The converse is equally immediate: every $m \\times n$ matrix $A$ defines a linear transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$. The correspondence is one-to-one — different matrices define different transformations, and different transformations produce different matrices. Linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices are the same objects viewed from two perspectives.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Constructing the Standard Matrix`,
// //     content: `The recipe is direct: apply $T$ to each standard basis vector $\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n$ and arrange the results as columns:

// // $$A = \\begin{pmatrix} | & | & & | \\\\ T(\\mathbf{e}_1) & T(\\mathbf{e}_2) & \\cdots & T(\\mathbf{e}_n) \\\\ | & | & & | \\end{pmatrix}$$

// // ## Worked Example

// // Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$.

// // $T(\\mathbf{e}_1) = T(1, 0, 0) = (2, 4)$

// // $T(\\mathbf{e}_2) = T(0, 1, 0) = (-1, 0)$

// // $T(\\mathbf{e}_3) = T(0, 0, 1) = (3, 5)$

// // $$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$$

// // Verification: $A\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 2x - y + 3z \\\\ 4x + 5z \\end{pmatrix} = T(x, y, z)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Reading the Matrix`,
// //     content: `Every piece of information about a linear transformation is encoded in its matrix.

// // Column $j$ tells you where $\\mathbf{e}_j$ goes. If the first column of a $2 \\times 2$ matrix is $(3, -1)^T$, then $(1, 0)$ maps to $(3, -1)$. The matrix is a complete lookup table: the image of any vector is computed by multiplication.

// // The size $m \\times n$ records the dimensions of codomain ($m$ rows) and domain ($n$ columns). A $3 \\times 2$ matrix represents a map from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ — it embeds a plane into three-dimensional space. A $2 \\times 3$ matrix represents a map from $\\mathbb{R}^3$ to $\\mathbb{R}^2$ — it compresses three dimensions down to two.

// // A square matrix ($m = n$) represents a transformation from a space to itself — a linear operator. Only operators can have [eigenvalues](!/linear-algebra/eigen), [determinants](!/linear-algebra/determinants), and [traces](!/linear-algebra/matrix/trace).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Matrices for Abstract Vector Spaces`,
// //     content: `For a linear transformation $T: V \\to W$ between abstract [vector spaces](!/linear-algebra/vector-spaces), the matrix depends on a choice of [basis](!/linear-algebra/vector-spaces) for both $V$ and $W$.

// // Fix a basis $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ for $V$ and a basis $\\mathcal{C} = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$ for $W$. Column $j$ of the matrix $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the $\\mathcal{C}$-coordinate vector of $T(\\mathbf{v}_j)$ — the scalars needed to express $T(\\mathbf{v}_j)$ as a linear combination of $\\mathbf{w}_1, \\dots, \\mathbf{w}_m$.

// // Different bases give different matrices for the same transformation. The standard matrix for maps between $\\mathbb{R}^n$ and $\\mathbb{R}^m$ is the special case where both bases are standard. For abstract spaces like polynomial or function spaces, there is no "standard" basis in the same sense — every basis choice produces a different but equally valid matrix representation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Worked Example: Differentiation`,
// //     content: `Let $T: \\mathcal{P}_2 \\to \\mathcal{P}_1$ be defined by $T(p) = p'$ (differentiation). Choose the monomial basis $\\{1, x, x^2\\}$ for $\\mathcal{P}_2$ and $\\{1, x\\}$ for $\\mathcal{P}_1$.

// // $T(1) = 0 = 0 \\cdot 1 + 0 \\cdot x$, so column $1$ is $(0, 0)^T$.

// // $T(x) = 1 = 1 \\cdot 1 + 0 \\cdot x$, so column $2$ is $(1, 0)^T$.

// // $T(x^2) = 2x = 0 \\cdot 1 + 2 \\cdot x$, so column $3$ is $(0, 2)^T$.

// // $$[T] = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$

// // The $2 \\times 3$ shape reflects $\\dim(\\mathcal{P}_1) = 2$ rows and $\\dim(\\mathcal{P}_2) = 3$ columns. The [rank](!/linear-algebra/matrix/rank) is $2$ — differentiation maps $\\mathcal{P}_2$ onto all of $\\mathcal{P}_1$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) is one-dimensional, spanned by the constant polynomial $1$ — the only polynomials whose derivative is zero.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Composition Corresponds to Matrix Multiplication`,
// //     content: `If $T: U \\to V$ has matrix $A$ (relative to appropriate bases) and $S: V \\to W$ has matrix $B$, then the composition $S \\circ T: U \\to W$ has matrix $BA$.

// // The order matches the composition: $S$ acts after $T$, and $B$ multiplies from the left. This is why [matrix multiplication](!/linear-algebra/matrix/operations) is defined as it is — the row-times-column rule encodes function composition.

// // Associativity of matrix multiplication $(BC)A = B(CA)$ mirrors associativity of composition $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. Non-commutativity of multiplication $AB \\neq BA$ mirrors non-commutativity of composition $S \\circ T \\neq T \\circ S$.

// // The identity transformation $I: V \\to V$ has the [identity matrix](!/linear-algebra/matrix/types) $I_n$ in any basis, and $I_n A = AI_n = A$ — the identity matrix is the multiplicative identity precisely because the identity transformation is the compositional identity.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Identity and the Inverse`,
// //     content: `The identity transformation $I: V \\to V$ sends every vector to itself. In any basis, its matrix is $I_n$.

// // If $T$ has matrix $A$ and $T$ is invertible, then $T^{-1}$ has matrix $A^{-1}$. The transformation $T$ is invertible if and only if $A$ is [invertible](!/linear-algebra/matrix/inverse) — the geometric and algebraic conditions coincide exactly. Composing $T$ with $T^{-1}$ gives the identity, and multiplying $A$ by $A^{-1}$ gives $I$. The [determinant](!/linear-algebra/determinants) test ($\\det(A) \\neq 0$) simultaneously answers whether the transformation is bijective and whether the matrix has an inverse.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Matrix Encodes Everything`,
// //     content: `Once a linear transformation is represented by a matrix, every property of the transformation becomes a matrix computation.

// // The [rank](!/linear-algebra/matrix/rank) of $A$ equals the dimension of the [image](!/linear-algebra/transformations/image-kernel) of $T$. The nullity equals the dimension of the kernel. The [determinant](!/linear-algebra/determinants) (for square matrices) tells whether $T$ is invertible and how it scales volumes. The [eigenvalues](!/linear-algebra/eigen) reveal the scaling factors along invariant directions. The [trace](!/linear-algebra/matrix/trace) equals the sum of the eigenvalues. The [singular values](!/linear-algebra/decompositions/svd) measure the maximum stretching in each orthogonal direction.

// // This is why matrices dominate computational linear algebra. Abstract transformations are conceptually powerful, but matrices are what computers operate on. The matrix representation converts every question about a linear map into a question about an array of numbers — and arrays of numbers are what algorithms are designed to handle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: The Transformation ↔ Matrix Dictionary`,
// //     content: `The recipe and examples above all serve a single end: each linear transformation between finite-dimensional spaces corresponds to a unique matrix, and every concept on the transformation side has a matching object on the matrix side. The table below collects the dictionary in one place — what to look at on the matrix when you want to know something about the transformation, and vice versa. It is a recap of the whole page and a reference for moving between the two languages.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 aggregation, obj9 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Every Linear Map from Rⁿ to Rᵐ Is Matrix Multiplication`,
//     content: `If $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is linear, there exists a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ such that

// @academic[formula_callout:Linear Map as Matrix Multiplication
// $$T(\\mathbf{x}) = A\\mathbf{x} \\quad \\text{for every } \\mathbf{x} \\in \\mathbb{R}^n$$
// /linear-algebra/formulas#linear_map_as_matrix_multiplication]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This is not an optional representation — it is forced by linearity. Any vector $\\mathbf{x} = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$ maps to $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$, and this is exactly the matrix-vector product $A\\mathbf{x}$ with $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.

// The converse is equally immediate: every $m \\times n$ matrix $A$ defines a linear transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$. The correspondence is one-to-one — different matrices define different transformations, and different transformations produce different matrices. Linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices are the same objects viewed from two perspectives.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Constructing the Standard Matrix`,
//     content: `The recipe is direct: apply $T$ to each standard basis vector $\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n$ and arrange the results as columns:

// @academic[formula_callout:Standard Matrix
// $$A = \\bigl[\\,T(\\mathbf{e}_1) \\;\\; T(\\mathbf{e}_2) \\;\\; \\cdots \\;\\; T(\\mathbf{e}_n)\\,\\bigr]$$
// /linear-algebra/formulas#standard_matrix]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// ## Worked Example

// Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$.

// $T(\\mathbf{e}_1) = T(1, 0, 0) = (2, 4)$

// $T(\\mathbf{e}_2) = T(0, 1, 0) = (-1, 0)$

// $T(\\mathbf{e}_3) = T(0, 0, 1) = (3, 5)$

// $$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$$

// Verification: $A\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 2x - y + 3z \\\\ 4x + 5z \\end{pmatrix} = T(x, y, z)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Reading the Matrix`,
//     content: `Every piece of information about a linear transformation is encoded in its matrix.

// Column $j$ tells you where $\\mathbf{e}_j$ goes. If the first column of a $2 \\times 2$ matrix is $(3, -1)^T$, then $(1, 0)$ maps to $(3, -1)$. The matrix is a complete lookup table: the image of any vector is computed by multiplication.

// The size $m \\times n$ records the dimensions of codomain ($m$ rows) and domain ($n$ columns). A $3 \\times 2$ matrix represents a map from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ — it embeds a plane into three-dimensional space. A $2 \\times 3$ matrix represents a map from $\\mathbb{R}^3$ to $\\mathbb{R}^2$ — it compresses three dimensions down to two.

// A square matrix ($m = n$) represents a transformation from a space to itself — a linear operator. Only operators can have [eigenvalues](!/linear-algebra/eigen), [determinants](!/linear-algebra/determinants), and [traces](!/linear-algebra/matrix/trace).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Matrices for Abstract Vector Spaces`,
//     content: `For a linear transformation $T: V \\to W$ between abstract [vector spaces](!/linear-algebra/vector-spaces), the matrix depends on a choice of [basis](!/linear-algebra/vector-spaces) for both $V$ and $W$.

// Fix a basis $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ for $V$ and a basis $\\mathcal{C} = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$ for $W$. Column $j$ of the matrix $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the $\\mathcal{C}$-coordinate vector of $T(\\mathbf{v}_j)$ — the scalars needed to express $T(\\mathbf{v}_j)$ as a linear combination of $\\mathbf{w}_1, \\dots, \\mathbf{w}_m$. In compact form:

// @academic[formula_callout:Matrix Representation Abstract Bases
// $$[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\bigl[\\,[T(\\mathbf{v}_1)]_{\\mathcal{C}} \\;\\; \\cdots \\;\\; [T(\\mathbf{v}_n)]_{\\mathcal{C}}\\,\\bigr]$$
// /linear-algebra/formulas#matrix_representation_abstract_bases]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Different bases give different matrices for the same transformation. The standard matrix for maps between $\\mathbb{R}^n$ and $\\mathbb{R}^m$ is the special case where both bases are standard. For abstract spaces like polynomial or function spaces, there is no "standard" basis in the same sense — every basis choice produces a different but equally valid matrix representation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Differentiation`,
//     content: `Let $T: \\mathcal{P}_2 \\to \\mathcal{P}_1$ be defined by $T(p) = p'$ (differentiation). Choose the monomial basis $\\{1, x, x^2\\}$ for $\\mathcal{P}_2$ and $\\{1, x\\}$ for $\\mathcal{P}_1$.

// $T(1) = 0 = 0 \\cdot 1 + 0 \\cdot x$, so column $1$ is $(0, 0)^T$.

// $T(x) = 1 = 1 \\cdot 1 + 0 \\cdot x$, so column $2$ is $(1, 0)^T$.

// $T(x^2) = 2x = 0 \\cdot 1 + 2 \\cdot x$, so column $3$ is $(0, 2)^T$.

// $$[T] = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$

// The $2 \\times 3$ shape reflects $\\dim(\\mathcal{P}_1) = 2$ rows and $\\dim(\\mathcal{P}_2) = 3$ columns. The [rank](!/linear-algebra/matrix/rank) is $2$ — differentiation maps $\\mathcal{P}_2$ onto all of $\\mathcal{P}_1$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) is one-dimensional, spanned by the constant polynomial $1$ — the only polynomials whose derivative is zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Composition Corresponds to Matrix Multiplication`,
//     content: `If $T: U \\to V$ has matrix $A$ (relative to appropriate bases) and $S: V \\to W$ has matrix $B$, then the composition $S \\circ T: U \\to W$ has matrix $BA$.

// The order matches the composition: $S$ acts after $T$, and $B$ multiplies from the left. This is why [matrix multiplication](!/linear-algebra/matrix/operations) is defined as it is — the row-times-column rule encodes function composition.

// Associativity of matrix multiplication $(BC)A = B(CA)$ mirrors associativity of composition $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. Non-commutativity of multiplication $AB \\neq BA$ mirrors non-commutativity of composition $S \\circ T \\neq T \\circ S$.

// The identity transformation $I: V \\to V$ has the [identity matrix](!/linear-algebra/matrix/types) $I_n$ in any basis, and $I_n A = AI_n = A$ — the identity matrix is the multiplicative identity precisely because the identity transformation is the compositional identity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Identity and the Inverse`,
//     content: `The identity transformation $I: V \\to V$ sends every vector to itself. In any basis, its matrix is $I_n$.

// If $T$ has matrix $A$ and $T$ is invertible, then $T^{-1}$ has matrix $A^{-1}$. The transformation $T$ is invertible if and only if $A$ is [invertible](!/linear-algebra/matrix/inverse) — the geometric and algebraic conditions coincide exactly. Composing $T$ with $T^{-1}$ gives the identity, and multiplying $A$ by $A^{-1}$ gives $I$. The [determinant](!/linear-algebra/determinants) test ($\\det(A) \\neq 0$) simultaneously answers whether the transformation is bijective and whether the matrix has an inverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Matrix Encodes Everything`,
//     content: `Once a linear transformation is represented by a matrix, every property of the transformation becomes a matrix computation.

// The [rank](!/linear-algebra/matrix/rank) of $A$ equals the dimension of the [image](!/linear-algebra/transformations/image-kernel) of $T$. The nullity equals the dimension of the kernel. The [determinant](!/linear-algebra/determinants) (for square matrices) tells whether $T$ is invertible and how it scales volumes. The [eigenvalues](!/linear-algebra/eigen) reveal the scaling factors along invariant directions. The [trace](!/linear-algebra/matrix/trace) equals the sum of the eigenvalues. The [singular values](!/linear-algebra/decompositions/svd) measure the maximum stretching in each orthogonal direction.

// This is why matrices dominate computational linear algebra. Abstract transformations are conceptually powerful, but matrices are what computers operate on. The matrix representation converts every question about a linear map into a question about an array of numbers — and arrays of numbers are what algorithms are designed to handle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: The Transformation ↔ Matrix Dictionary`,
//     content: `The recipe and examples above all serve a single end: each linear transformation between finite-dimensional spaces corresponds to a unique matrix, and every concept on the transformation side has a matching object on the matrix side. The table below collects the dictionary in one place — what to look at on the matrix when you want to know something about the transformation, and vice versa. It is a recap of the whole page and a reference for moving between the two languages.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


//   const introContent = {
//   title: `Encoding a Transformation as a Matrix`,
//   content: `Every linear transformation between finite-dimensional spaces can be represented by a matrix, and every matrix defines a linear transformation. The columns of the matrix are the images of the basis vectors — this single recipe converts an abstract function into a concrete array of numbers from which every property of the transformation can be extracted.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "How do you find the matrix of a linear transformation?",
//     answer: "Apply the transformation to each standard basis vector e₁, e₂, …, eₙ and arrange the results as columns. For abstract vector spaces, apply T to each basis vector of V and express the results as coordinate vectors in the basis of W. The resulting matrix satisfies T(x) = Ax for all x.",
//     sectionId: "2"
//   },
//   obj2: {
//     question: "Why does every linear transformation have a matrix?",
//     answer: "Linearity forces T(x) = x₁T(e₁) + ⋯ + xₙT(eₙ) for any vector x. This is exactly the matrix-vector product Ax where column j of A is T(eⱼ). The correspondence is one-to-one: different matrices define different transformations, and vice versa.",
//     sectionId: "1"
//   },
//   obj3: {
//     question: "How does matrix multiplication relate to composition?",
//     answer: "If T has matrix A and S has matrix B, then the composition S ∘ T has matrix BA. The left-to-right order of matrix multiplication matches the outer-to-inner order of composition. This is why matrix multiplication is defined by the row-times-column rule.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "What does the matrix of the differentiation operator look like?",
//     answer: "For differentiation T: P₂ → P₁ with monomial bases, the matrix is [[0, 1, 0], [0, 0, 2]]. Column j records the coefficients of T applied to the j-th basis polynomial. The rank is 2 (differentiation maps onto all of P₁) and the kernel is the constant polynomials.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "Does the matrix of a transformation depend on the basis?",
//     answer: "Yes. Different bases produce different matrices for the same transformation. The standard matrix uses the standard basis for both domain and codomain. For abstract spaces like polynomial spaces, every basis choice gives a different but equally valid matrix representation.",
//     sectionId: "4"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Matrix Representation of Linear Transformations",
//     "description": "Matrix representation of linear transformations: standard matrix from basis vectors, abstract spaces, differentiation example, composition as multiplication, and invertibility.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations/matrix-representation",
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
//       "name": "Matrix Representation of Linear Transformations"
//     },
//     "teaches": [
//       "Every linear map Rⁿ → Rᵐ is matrix multiplication",
//       "Constructing the standard matrix from basis images",
//       "Reading transformation properties from the matrix",
//       "Matrix representation in abstract vector spaces",
//       "Differentiation as a matrix operation",
//       "Composition corresponds to matrix multiplication",
//       "Invertibility of transformations and matrices"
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
//         "name": "Transformations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Matrix Representations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations/matrix-representation"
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
//     obj3Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Matrix Representation of Transformations | Learn Math Class",
//       description: "Matrix representation of linear transformations: standard matrix from basis vectors, abstract spaces, differentiation example, composition as multiplication, and invertibility.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations/matrix-representation",
//       name: "Matrix Representation of Linear Transformations"
//     },
//   }
// }
//    }

// export default function MatrixRepresentationPage({seoData, sectionsContent, introContent, obj3Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//           <div key={'obj8-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
//         ]
//     },
// ]

//   return (
//    <>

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Matric Representation of Linear Transformation</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 aggregation, obj9 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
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
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearTransformationDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/linear-transformations/linearTransformationDiagrams'
import matrixCompositionDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/matrix-composition/matrixCompositionDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laTransformNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-transformations'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Every linear map from Rⁿ to Rᵐ is multiplication by a matrix. The page shows how to build the standard matrix from the images of the basis vectors, how to read a matrix as a map, matrices for abstract spaces with differentiation as an example, and why composition becomes matrix multiplication.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="12" y="30" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">T</text><text x="24" y="30" font-family="Georgia,serif" font-size="10" fill="#185FA5" text-anchor="middle">&#8596;</text><rect x="32.0" y="16.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="43.0" y="16.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="32.0" y="27.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="43.0" y="27.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="64" y="30" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">= A</text><text x="40" y="58" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">columns = T(e&#7522;)</text><text x="40" y="72" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">every linear map is a matrix</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Reading the Matrix"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Shape of A (m × n)","features":[{"id":"c1","name":"Transformation type","type":"text"},{"id":"c2","name":"Geometric action","type":"text"}],"items":[{"id":"r1","name":"m > n (more rows than columns)","values":{"c1":"T: ℝⁿ → ℝᵐ, embedding","c2":"embeds a smaller-dimensional space into a larger one (e.g. 3 × 2 lifts ℝ² into ℝ³)"}},{"id":"r2","name":"m = n (square)","values":{"c1":"T: ℝⁿ → ℝⁿ, linear operator","c2":"maps a space to itself — only operators carry [determinant](!/linear-algebra/determinants), [eigenvalues](!/linear-algebra/eigen), and [trace](!/linear-algebra/matrix/trace)"}},{"id":"r3","name":"m < n (more columns than rows)","values":{"c1":"T: ℝⁿ → ℝᵐ, compression","c2":"compresses a larger-dimensional space into a smaller one (e.g. 2 × 3 flattens ℝ³ into ℝ²)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("The Matrix Encodes Everything"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix invariant","features":[{"id":"c1","name":"What it reveals about T","type":"text"},{"id":"c2","name":"Requires","type":"text"}],"items":[{"id":"r1","name":"[rank](!/linear-algebra/matrix/rank)(A)","values":{"c1":"dim of the [image](!/linear-algebra/transformations/image-kernel) of T (how many output directions T can reach)","c2":"any A"}},{"id":"r2","name":"nullity(A)","values":{"c1":"dim of the kernel of T (how many input directions T collapses to zero)","c2":"any A"}},{"id":"r3","name":"det(A)","values":{"c1":"invertibility (det ≠ 0); volume scaling factor |det(A)|; orientation by sign","c2":"square A only"}},{"id":"r4","name":"eigenvalues","values":{"c1":"scaling factors along the invariant directions (eigenvectors)","c2":"square A only"}},{"id":"r5","name":"tr(A)","values":{"c1":"sum of the eigenvalues","c2":"square A only"}},{"id":"r6","name":"[singular values](!/linear-algebra/decompositions/svd)","values":{"c1":"maximum stretching along each orthogonal input direction","c2":"any A"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite", here: "#2" },
    ] },
    { title: "More linear transformation methods", items: [
      { skill: "Check if a transformation is linear", href: "/linear-algebra/transformations/methods/linearity-check", desc: "Test $T(c\\mathbf{u} + \\mathbf{v}) = cT(\\mathbf{u}) + T(\\mathbf{v})$ with general vectors; one failing example disproves it.", level: "composite" },
      { skill: "Find the kernel and image of a linear transformation", href: "/linear-algebra/transformations/methods/kernel-and-image", desc: "Row reduce the matrix once: the kernel comes from the free variables, the image from the pivot columns of $A$.", level: "composite" },
      { skill: "Find the matrix of a geometric transformation", href: "/linear-algebra/transformations/methods/geometric-transformations", desc: "Rotations, reflections, projections, shears: track where $\\mathbf{e}_1$ and $\\mathbf{e}_2$ go, and multiply right to left to combine.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations/matrix-representation')
const keyWords = [
  "matrix representation linear transformation",
  "standard matrix transformation",
  "linear map matrix",
  "transformation matrix columns",
  "composition matrix multiplication",
  "matrix for abstract vector spaces",
  "differentiation matrix polynomial",
  "standard matrix basis vectors",
  "linear transformation to matrix",
  "matrix encodes transformation",
  "coordinate representation linear map",
  "matrix representation basis",
  "invertible transformation matrix",
  "linear operator matrix"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — aggregation: matrix shape ↔ transformation type
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Shape of A (m × n)</th>
      <th style="${tableHeaders.aggregation}">Transformation type</th>
      <th style="${tableHeaders.aggregation}">Geometric action</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m &gt; n (more rows than columns)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T: ℝⁿ → ℝᵐ, embedding</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">embeds a smaller-dimensional space into a larger one (e.g. 3 × 2 lifts ℝ² into ℝ³)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m = n (square)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T: ℝⁿ → ℝⁿ, linear operator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">maps a space to itself — only operators carry <a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a>, <a href="/linear-algebra/eigen" style="${linkStyle}">eigenvalues</a>, and <a href="/linear-algebra/matrix/trace" style="${linkStyle}">trace</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">m &lt; n (more columns than rows)</td>
      <td style="padding: 12px 15px; color: #34495e;">T: ℝⁿ → ℝᵐ, compression</td>
      <td style="padding: 12px 15px; color: #34495e;">compresses a larger-dimensional space into a smaller one (e.g. 2 × 3 flattens ℝ³ into ℝ²)</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: matrix invariants and what they reveal about T
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix invariant</th>
      <th style="${tableHeaders.aggregation}">What it reveals about T</th>
      <th style="${tableHeaders.aggregation}">Requires</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim of the <a href="/linear-algebra/transformations/image-kernel" style="${linkStyle}">image</a> of T (how many output directions T can reach)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nullity(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim of the kernel of T (how many input directions T collapses to zero)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">invertibility (det ≠ 0); volume scaling factor |det(A)|; orientation by sign</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">eigenvalues</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scaling factors along the invariant directions (eigenvectors)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tr(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of the eigenvalues</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/svd" style="${linkStyle}">singular values</a></td>
      <td style="padding: 12px 15px; color: #34495e;">maximum stretching along each orthogonal input direction</td>
      <td style="padding: 12px 15px; color: #34495e;">any A</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: transformation ↔ matrix dictionary
// obj9 — the dictionary, grouped by what kind of thing is being translated
const transformationDictionary = {
  kicker: 'Transformations \u00B7 dictionary',
  title: 'Transformation \u2194 matrix',
  tallyLabel: 'entries',
  intro: 'Once a basis is fixed the two languages are interchangeable, and every statement about a map has a matrix statement beside it. The point of reading them in parallel is to notice that neither side is primary \u2014 the matrix is not an approximation to the transformation, it is the transformation written in coordinates.',
  footnote: 'The dictionary is exact and it is one-to-one, but only once a basis is chosen. Change the basis and the same transformation generally gets a different matrix \u2014 which is what makes [similarity](!/linear-algebra/transformations/basis-change) the right notion of sameness for matrices, and why properties surviving a basis change are the ones worth naming.',
  groups: [
    {
      heading: 'The correspondence itself',
      identities: [
        {
          name: 'The map and its matrix',
          anchor: '#1',
          formula: '$T(\\mathbf{x}) = A\\mathbf{x}$',
          condition: 'unique $m \\times n$ matrix per linear $T$',
          key: true,
          note: 'Every linear map from $\\mathbb{R}^n$ to $\\mathbb{R}^m$ is matrix multiplication and nothing else \u2014 there is no more general kind of linear map hiding elsewhere. The uniqueness matters as much as the existence: two different matrices cannot represent the same map in the same basis.',
        },
        {
          name: 'Columns are images of basis vectors',
          anchor: '#2',
          formula: '$T(\\mathbf{e}_j) = j$-th column of $A$',
          condition: 'how the matrix is built',
          key: true,
          note: 'The whole construction in one line. Feed the map each basis vector in turn and record what comes back \u2014 the results are the columns. This is why knowing a linear map on a basis is knowing it everywhere.',
        },
        {
          name: 'Dimensions',
          anchor: '#2',
          formula: '$n$ columns, $m$ rows',
          condition: 'domain $\\mathbb{R}^n$, codomain $\\mathbb{R}^m$',
          note: 'Columns count inputs, rows count outputs. A linear operator has $V = W$, so its matrix is square \u2014 which is the only case where eigenvalues, determinants and inverses are even defined.',
        },
      ],
    },
    {
      heading: 'Operations translate',
      identities: [
        {
          name: 'Composition',
          anchor: '#6',
          formula: '$S \\circ T \\leftrightarrow BA$',
          condition: 'note the order',
          strict: true,
          note: 'Applying $T$ then $S$ corresponds to the product $BA$, not $AB$ \u2014 the matrix acting first stands on the right, because it meets the vector first. This is the reason [matrix multiplication](!/linear-algebra/matrix/operations) is defined the way it is rather than entry by entry.',
        },
        {
          name: 'Identity and inverse',
          anchor: '#7',
          formula: '$I \\leftrightarrow I_n$, $T^{-1} \\leftrightarrow A^{-1}$',
          condition: '$T$ bijective $\\iff$ $A$ invertible',
          note: 'The identity transformation is the identity matrix in every basis \u2014 a change of basis cannot alter it (nor any scalar multiple $cI$). Invertibility transfers exactly, which is what makes the [invertibility equivalence](!/linear-algebra/matrix/inverse) a statement about transformations too.',
        },
      ],
    },
    {
      heading: 'Subspaces translate',
      identities: [
        {
          name: 'Image and kernel',
          anchor: '#8',
          formula: '$\\operatorname{im}(T) \\leftrightarrow \\operatorname{Col}(A)$, $\\ker(T) \\leftrightarrow \\operatorname{Null}(A)$',
          condition: 'always',
          note: 'The reachable outputs are the column space; the collapsed inputs are the null space. So rank-nullity is a statement about transformations that happens to be provable by [row reduction](!/linear-algebra/linear-systems/echelon-form).',
        },
        {
          name: 'Isomorphism',
          anchor: '#4',
          formula: 'invertible square matrix',
          condition: '$\\dim V = \\dim W$, both finite',
          note: 'Two spaces of the same finite dimension are isomorphic, and the isomorphism is a change of coordinates. This is why $\\mathcal{P}_3$ and $\\mathbb{R}^{2\\times 2}$ are the same object twice \u2014 both four-dimensional, so both are $\\mathbb{R}^4$ in disguise.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Every Linear Map from Rⁿ to Rᵐ Is Matrix Multiplication`,
//     content: `If $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is linear, there exists a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ such that

// $$T(\\mathbf{x}) = A\\mathbf{x} \\quad \\text{for every } \\mathbf{x} \\in \\mathbb{R}^n$$

// This is not an optional representation — it is forced by linearity. Any vector $\\mathbf{x} = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$ maps to $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$, and this is exactly the matrix-vector product $A\\mathbf{x}$ with $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.

// The converse is equally immediate: every $m \\times n$ matrix $A$ defines a linear transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$. The correspondence is one-to-one — different matrices define different transformations, and different transformations produce different matrices. Linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices are the same objects viewed from two perspectives.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Constructing the Standard Matrix`,
//     content: `The recipe is direct: apply $T$ to each standard basis vector $\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n$ and arrange the results as columns:

// $$A = \\begin{pmatrix} | & | & & | \\\\ T(\\mathbf{e}_1) & T(\\mathbf{e}_2) & \\cdots & T(\\mathbf{e}_n) \\\\ | & | & & | \\end{pmatrix}$$

// ## Worked Example

// Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$.

// $T(\\mathbf{e}_1) = T(1, 0, 0) = (2, 4)$

// $T(\\mathbf{e}_2) = T(0, 1, 0) = (-1, 0)$

// $T(\\mathbf{e}_3) = T(0, 0, 1) = (3, 5)$

// $$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$$

// Verification: $A\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 2x - y + 3z \\\\ 4x + 5z \\end{pmatrix} = T(x, y, z)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Reading the Matrix`,
//     content: `Every piece of information about a linear transformation is encoded in its matrix.

// Column $j$ tells you where $\\mathbf{e}_j$ goes. If the first column of a $2 \\times 2$ matrix is $(3, -1)^T$, then $(1, 0)$ maps to $(3, -1)$. The matrix is a complete lookup table: the image of any vector is computed by multiplication.

// The size $m \\times n$ records the dimensions of codomain ($m$ rows) and domain ($n$ columns). A $3 \\times 2$ matrix represents a map from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ — it embeds a plane into three-dimensional space. A $2 \\times 3$ matrix represents a map from $\\mathbb{R}^3$ to $\\mathbb{R}^2$ — it compresses three dimensions down to two.

// A square matrix ($m = n$) represents a transformation from a space to itself — a linear operator. Only operators can have [eigenvalues](!/linear-algebra/eigen), [determinants](!/linear-algebra/determinants), and [traces](!/linear-algebra/matrix/trace).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Matrices for Abstract Vector Spaces`,
//     content: `For a linear transformation $T: V \\to W$ between abstract [vector spaces](!/linear-algebra/vector-spaces), the matrix depends on a choice of [basis](!/linear-algebra/vector-spaces) for both $V$ and $W$.

// Fix a basis $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ for $V$ and a basis $\\mathcal{C} = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$ for $W$. Column $j$ of the matrix $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the $\\mathcal{C}$-coordinate vector of $T(\\mathbf{v}_j)$ — the scalars needed to express $T(\\mathbf{v}_j)$ as a linear combination of $\\mathbf{w}_1, \\dots, \\mathbf{w}_m$.

// Different bases give different matrices for the same transformation. The standard matrix for maps between $\\mathbb{R}^n$ and $\\mathbb{R}^m$ is the special case where both bases are standard. For abstract spaces like polynomial or function spaces, there is no "standard" basis in the same sense — every basis choice produces a different but equally valid matrix representation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Differentiation`,
//     content: `Let $T: \\mathcal{P}_2 \\to \\mathcal{P}_1$ be defined by $T(p) = p'$ (differentiation). Choose the monomial basis $\\{1, x, x^2\\}$ for $\\mathcal{P}_2$ and $\\{1, x\\}$ for $\\mathcal{P}_1$.

// $T(1) = 0 = 0 \\cdot 1 + 0 \\cdot x$, so column $1$ is $(0, 0)^T$.

// $T(x) = 1 = 1 \\cdot 1 + 0 \\cdot x$, so column $2$ is $(1, 0)^T$.

// $T(x^2) = 2x = 0 \\cdot 1 + 2 \\cdot x$, so column $3$ is $(0, 2)^T$.

// $$[T] = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$

// The $2 \\times 3$ shape reflects $\\dim(\\mathcal{P}_1) = 2$ rows and $\\dim(\\mathcal{P}_2) = 3$ columns. The [rank](!/linear-algebra/matrix/rank) is $2$ — differentiation maps $\\mathcal{P}_2$ onto all of $\\mathcal{P}_1$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) is one-dimensional, spanned by the constant polynomial $1$ — the only polynomials whose derivative is zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Composition Corresponds to Matrix Multiplication`,
//     content: `If $T: U \\to V$ has matrix $A$ (relative to appropriate bases) and $S: V \\to W$ has matrix $B$, then the composition $S \\circ T: U \\to W$ has matrix $BA$.

// The order matches the composition: $S$ acts after $T$, and $B$ multiplies from the left. This is why [matrix multiplication](!/linear-algebra/matrix/operations) is defined as it is — the row-times-column rule encodes function composition.

// Associativity of matrix multiplication $(BC)A = B(CA)$ mirrors associativity of composition $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. Non-commutativity of multiplication $AB \\neq BA$ mirrors non-commutativity of composition $S \\circ T \\neq T \\circ S$.

// The identity transformation $I: V \\to V$ has the [identity matrix](!/linear-algebra/matrix/types) $I_n$ in any basis, and $I_n A = AI_n = A$ — the identity matrix is the multiplicative identity precisely because the identity transformation is the compositional identity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Identity and the Inverse`,
//     content: `The identity transformation $I: V \\to V$ sends every vector to itself. In any basis, its matrix is $I_n$.

// If $T$ has matrix $A$ and $T$ is invertible, then $T^{-1}$ has matrix $A^{-1}$. The transformation $T$ is invertible if and only if $A$ is [invertible](!/linear-algebra/matrix/inverse) — the geometric and algebraic conditions coincide exactly. Composing $T$ with $T^{-1}$ gives the identity, and multiplying $A$ by $A^{-1}$ gives $I$. The [determinant](!/linear-algebra/determinants) test ($\\det(A) \\neq 0$) simultaneously answers whether the transformation is bijective and whether the matrix has an inverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Matrix Encodes Everything`,
//     content: `Once a linear transformation is represented by a matrix, every property of the transformation becomes a matrix computation.

// The [rank](!/linear-algebra/matrix/rank) of $A$ equals the dimension of the [image](!/linear-algebra/transformations/image-kernel) of $T$. The nullity equals the dimension of the kernel. The [determinant](!/linear-algebra/determinants) (for square matrices) tells whether $T$ is invertible and how it scales volumes. The [eigenvalues](!/linear-algebra/eigen) reveal the scaling factors along invariant directions. The [trace](!/linear-algebra/matrix/trace) equals the sum of the eigenvalues. The [singular values](!/linear-algebra/decompositions/svd) measure the maximum stretching in each orthogonal direction.

// This is why matrices dominate computational linear algebra. Abstract transformations are conceptually powerful, but matrices are what computers operate on. The matrix representation converts every question about a linear map into a question about an array of numbers — and arrays of numbers are what algorithms are designed to handle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: The Transformation ↔ Matrix Dictionary`,
//     content: `The recipe and examples above all serve a single end: each linear transformation between finite-dimensional spaces corresponds to a unique matrix, and every concept on the transformation side has a matching object on the matrix side. The table below collects the dictionary in one place — what to look at on the matrix when you want to know something about the transformation, and vice versa. It is a recap of the whole page and a reference for moving between the two languages.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 aggregation, obj9 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Every Linear Map from Rⁿ to Rᵐ Is
// Matrix Multiplication") — template F, two descriptions shown to agree.
// Running instance: the quarter-turn T(x, y) = (−y, x) and its matrix with
// columns (0, 1), (−1, 0). Old obj1 text is kept in sectionsContent.obj1,
// unused; its formula box with link and three passages are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBothTable = ciTableOpen(['input (x, y)', 'by the rule (−y, x)', 'by the matrix: x·(0, 1) + y·(−1, 0)']) +
  ciRow(['(1, 0)', '(0, 1)', '(0, 1)']) +
  ciRow(['(0, 1)', '(−1, 0)', '(−1, 0)'], { shade: true }) +
  ciRow(['(2, 3)', '(−3, 2)', '(0, 2) + (−3, 0) = (−3, 2)']) +
  ciRow(['(−1, 4)', '(−4, −1)', '(0, −1) + (−4, 0) = (−4, −1)'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Every Linear Map from Rⁿ to Rᵐ Is Matrix Multiplication`,
    content: `If $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is linear, there exists a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ such that

@academic[formula_callout:Linear Map as Matrix Multiplication
$$T(\\mathbf{x}) = A\\mathbf{x} \\quad \\text{for every } \\mathbf{x} \\in \\mathbb{R}^n$$
/linear-algebra/formulas#linear_map_as_matrix_multiplication]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This is not an optional representation — [it is forced by linearity](https://linearalgebranotes.com/maps/linear-transformation#rule-matrix-form). Any vector $\\mathbf{x} = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$ maps to $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$, and this is exactly the matrix-vector product $A\\mathbf{x}$ with $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.

The converse is equally immediate: every $m \\times n$ matrix $A$ defines a linear transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$. The correspondence is one-to-one — different matrices define different transformations, and different transformations produce different matrices. Linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices are the same objects viewed from two perspectives.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Matrix Representation Notation`,
    lead: `The same square brackets that turn a vector into a column turn a map into a matrix — and once a map is inside them, the subscripts have to say which bases were used, because the array changes when they do. All of these marks are catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The brackets themselves, the script-vs-roman basis letters and the backward-arrow subscript come from [basis notation](!/linear-algebra/vector-spaces/basis#notation), where they wrap a vector; $T: V \\to W$ and the map letters come from [image and kernel notation](!/linear-algebra/transformations/image-kernel#notation); $A\\mathbf{x}$ juxtaposition and the $m \\times n$ shape from [matrix operation notation](!/linear-algebra/matrix/operations#notation).`,
    entries: [
      {
        id: 'map-in-brackets',
        tex: `$[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$`,
        read: `the matrix of T, from the B basis to the C basis`,
        means: `The bracket device of [coordinate notation](!/linear-algebra/vector-spaces/basis#notation) with a **map** inside instead of a vector: the result is the array that does what $T$ does, once both ends have been given coordinates. The subscript is not decoration — **Matrices for Abstract Vector Spaces** below shows the same $T$ producing different arrays under different bases.`,
        cases: `When both spaces carry the standard basis the subscript is dropped and the bare $[T]$ or $A$ is the **standard matrix** of **Constructing the Standard Matrix** below — the only case where a map has one uncontested array. An operator mapping a space to itself uses one basis twice, written $[T]_{\\mathcal{B}}$ rather than $[T]_{\\mathcal{B} \\leftarrow \\mathcal{B}}$.`,
        alsoWritten: `$A_T$, $M(T)$ and $\\mathcal{M}(T)$ all appear for the same object; some texts drop the brackets entirely once a basis is fixed and simply reuse $T$ for both the map and its matrix — convenient, and the source of the confusion below.`,
        confusedWith: `The map itself. $T$ is basis-free; $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is one of infinitely many arrays representing it. Texts that write $T$ for both are relying on a fixed basis the reader is expected to remember, and the distinction reappears the moment a change of basis does.`,
      },
      {
        id: 'domino-relation',
        tex: `$[T(\\mathbf{v})]_{\\mathcal{C}} = [T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\,[\\mathbf{v}]_{\\mathcal{B}}$`,
        read: `coordinates of the image equal the matrix times the coordinates`,
        means: `The equation the subscripts were designed for: adjacent basis letters touch and cancel, $\\mathcal{C} \\leftarrow \\mathcal{B}$ against $\\mathcal{B}$, leaving $\\mathcal{C}$ on both sides. It is the same domino reading [change-of-basis notation](!/linear-algebra/vector-spaces/basis#notation) uses for $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$, which is why both marks point their arrows the same way.`,
        cases: `Chaining is the payoff: $[S \\circ T]_{\\mathcal{D} \\leftarrow \\mathcal{B}} = [S]_{\\mathcal{D} \\leftarrow \\mathcal{C}}[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ — **Composition Corresponds to Matrix Multiplication** below — where the inner labels cancel in sequence and the surviving outer pair names the composite.`,
        confusedWith: `A left-to-right reading. The rightmost factor acts first, so the arrow chain runs backwards relative to the page: $\\mathcal{B}$ enters on the right and $\\mathcal{D}$ leaves on the left, matching function composition rather than reading order.`,
      },
      {
        id: 'columns-are-images',
        tex: `$[T] = \\big[\\;[T(\\mathbf{b}_1)]_{\\mathcal{C}} \\;\\cdots\\; [T(\\mathbf{b}_n)]_{\\mathcal{C}}\\;\\big]$`,
        read: `column j is the image of the j-th basis vector, in coordinates`,
        means: `The construction rule written as a mark: each column is one basis vector's image, expressed in the target basis — **Constructing the Standard Matrix** below builds it this way. The outer brackets here are matrix-assembly, not coordinates; the inner ones are coordinates.`,
        cases: `With the standard basis the inner brackets collapse, since $[\\mathbf{v}]_{\\mathcal{E}} = \\mathbf{v}$, and the rule shortens to "columns are $T(\\mathbf{e}_j)$" — the form most first courses state, and a special case rather than the definition.`,
        confusedWith: `Rows. Reading the images across rows instead of down columns transposes the matrix and breaks $T(\\mathbf{x}) = A\\mathbf{x}$; the column convention is fixed by the fact that the matrix multiplies a column vector on its right.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/transformations`,
    parentLabel: `Linear Transformations`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Constructing the Standard Matrix`,
    content: `[The recipe is direct](https://linearalgebranotes.com/maps/matrix-of-a-linear-map#definition): apply $T$ to each standard basis vector $\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n$ and arrange the results as columns:

@academic[formula_callout:Standard Matrix
$$A = \\bigl[\\,T(\\mathbf{e}_1) \\;\\; T(\\mathbf{e}_2) \\;\\; \\cdots \\;\\; T(\\mathbf{e}_n)\\,\\bigr]$$
/linear-algebra/formulas#standard_matrix]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

## Worked Example

Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$.

$T(\\mathbf{e}_1) = T(1, 0, 0) = (2, 4)$

$T(\\mathbf{e}_2) = T(0, 1, 0) = (-1, 0)$

$T(\\mathbf{e}_3) = T(0, 0, 1) = (3, 5)$

@academic[formula_callout:Constructing the Standard Matrix
$$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$$]@

Verification: $A\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 2x - y + 3z \\\\ 4x + 5z \\end{pmatrix} = T(x, y, z)$.

@academic[pitfall,aside:true,width:35%:Placing the images in rows
Writing $T(\\mathbf{e}_1), T(\\mathbf{e}_2), T(\\mathbf{e}_3)$ as rows gives the $3 \\times 2$ array $\\begin{pmatrix} 2 & 4 \\\\ -1 & 0 \\\\ 3 & 5 \\end{pmatrix}$, which cannot multiply a vector of $\\mathbb{R}^3$. As columns they give $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$.
[Read more](!#pitfall-placing-the-images-in-rows)]@

Each image $T(\\mathbf{e}_j)$ lies in $\\mathbb{R}^2$, so it supplies a column of length $2$, and there is one such column for each of the three input coordinates. The shape $2 \\times 3$ is therefore fixed before a single entry is computed. Reading down a column shows where one basis vector lands; reading across a row gives the coefficients of one output formula, such as $2x - y + 3z$ in the first row.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Reading the Matrix`,
    content: `Every piece of information about a linear transformation is encoded in its matrix.

Column $j$ tells you where $\\mathbf{e}_j$ goes. If the first column of a $2 \\times 2$ matrix is $(3, -1)^T$, then $(1, 0)$ maps to $(3, -1)$. The matrix is a complete lookup table: the image of any vector is [computed by multiplication](https://calculatematrix.com/matrix-calculators/matrix-multiplication#about).

The size $m \\times n$ records the dimensions of codomain ($m$ rows) and domain ($n$ columns). A $3 \\times 2$ matrix represents a map from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ — it embeds a plane into three-dimensional space. A $2 \\times 3$ matrix represents a map from $\\mathbb{R}^3$ to $\\mathbb{R}^2$ — it compresses three dimensions down to two.

@academic[pitfall,aside:true,width:35%:Reading the size backwards
Taking the $2 \\times 3$ matrix of the worked example as a map $\\mathbb{R}^2 \\to \\mathbb{R}^3$ swaps the two spaces: $A\\mathbf{x}$ needs $\\mathbf{x}$ with $3$ entries, one per column, and returns $2$. The map is $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$.
[Read more](!#pitfall-reading-the-size-backwards)]@

A square matrix ($m = n$) represents a transformation from a space to itself — a linear operator. Only operators can have [eigenvalues](!/linear-algebra/eigen), [determinants](!/linear-algebra/determinants), and [traces](!/linear-algebra/matrix/trace).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Matrices for Abstract Vector Spaces`,
    content: `For a linear transformation $T: V \\to W$ between abstract [vector spaces](!/linear-algebra/vector-spaces), the matrix depends on a choice of [basis](!/linear-algebra/vector-spaces) for both $V$ and $W$.

Fix a basis $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ for $V$ and a basis $\\mathcal{C} = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$ for $W$. Column $j$ of the matrix $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the $\\mathcal{C}$-coordinate vector of $T(\\mathbf{v}_j)$ — [the scalars needed to express](https://calculatematrix.com/vector-calculators/linear-combination#about) $T(\\mathbf{v}_j)$ as a linear combination of $\\mathbf{w}_1, \\dots, \\mathbf{w}_m$. In compact form:

@academic[formula_callout:Matrix Representation Abstract Bases
$$[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\bigl[\\,[T(\\mathbf{v}_1)]_{\\mathcal{C}} \\;\\; \\cdots \\;\\; [T(\\mathbf{v}_n)]_{\\mathcal{C}}\\,\\bigr]$$
/linear-algebra/formulas#matrix_representation_abstract_bases]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@



[Different bases generally give different matrices](https://linearalgebranotes.com/spaces/change-of-basis#rule-map-change) for the same transformation. The standard matrix for maps between $\\mathbb{R}^n$ and $\\mathbb{R}^m$ is the special case where both bases are standard. For abstract spaces like polynomial or function spaces, there is no "standard" basis in the same sense — every basis choice produces an equally valid, and generally different, matrix representation.

Spaces of functions work the same way. The functions $a\\cos x + b\\sin x$ form a two-dimensional space, and differentiation maps this space to itself, because the derivative of each such function is again a combination of $\\cos x$ and $\\sin x$. Its matrix is built by the same column recipe, one column for each basis function.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Worked Example: Differentiation`,
    content: `Let $T: \\mathcal{P}_2 \\to \\mathcal{P}_1$ be defined by $T(p) = p'$ (differentiation). Choose the monomial basis $\\{1, x, x^2\\}$ for $\\mathcal{P}_2$ and $\\{1, x\\}$ for $\\mathcal{P}_1$.

$T(1) = 0 = 0 \\cdot 1 + 0 \\cdot x$, so column $1$ is $(0, 0)^T$.

$T(x) = 1 = 1 \\cdot 1 + 0 \\cdot x$, so column $2$ is $(1, 0)^T$.

$T(x^2) = 2x = 0 \\cdot 1 + 2 \\cdot x$, so column $3$ is $(0, 2)^T$.

@academic[formula_callout:Worked Example: Differentiation
$$[T] = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$]@



The $2 \\times 3$ shape reflects $\\dim(\\mathcal{P}_1) = 2$ rows and $\\dim(\\mathcal{P}_2) = 3$ columns. The [rank](!/linear-algebra/matrix/rank) is $2$ — differentiation maps $\\mathcal{P}_2$ onto all of $\\mathcal{P}_1$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) is one-dimensional, spanned by the constant polynomial $1$ — the only polynomials whose derivative is zero.

Differentiation can also be treated as a map from $\\mathcal{P}_3$ to itself, with the basis $\\{1, x, x^2, x^3\\}$ on both sides. Its matrix $D$ is then $4 \\times 4$, with the entries $1, 2, 3$ just above the diagonal and zeros everywhere else. Each application lowers every degree by one, so four applications send every cubic to $0$, and $D^4$ is the zero matrix.

@academic[punchline:With bases fixed, even differentiation becomes a matrix, and calculus on polynomials turns into arithmetic on coordinates.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Composition Corresponds to Matrix Multiplication`,
    content: ``,
    contentAfterRule2: `

[The order matches the composition](https://linearalgebranotes.com/maps/composition-of-linear-maps#rule-matrix): $S$ acts after $T$, and $B$ multiplies from the left. This is why [matrix multiplication](!/linear-algebra/matrix/operations) is defined as it is — the row-times-column rule encodes function composition.

@academic[pitfall,aside:true,width:35%:Multiplying in the order of application
Writing $AB$ for $S \\circ T$ applies $S$ first. With $T$ the quarter-turn $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ and $S$ the projection $B = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$, $AB\\mathbf{e}_1 = (0, 1)$, but $S(T(\\mathbf{e}_1)) = S(0, 1) = (0, 0)$, which is $BA\\mathbf{e}_1$.
[Read more](!#pitfall-multiplying-in-the-order-of-application)]@

Associativity of matrix multiplication $(BC)A = B(CA)$ [mirrors associativity of composition](https://linearalgebranotes.com/maps/composition-of-linear-maps#rule-associative) $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. Non-commutativity of multiplication $AB \\neq BA$ mirrors non-commutativity of composition $S \\circ T \\neq T \\circ S$.

The identity transformation $I: V \\to V$ has the [identity matrix](!/linear-algebra/matrix/types) $I_n$ in any basis, and $I_n A = AI_n = A$ — the identity matrix is the multiplicative identity precisely because the identity transformation is the compositional identity.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Identity and the Inverse`,
    content: `The identity transformation $I: V \\to V$ sends every vector to itself. In any basis, its matrix is $I_n$.

`,
    contentAfterRule1: `

Composing $T$ with $T^{-1}$ gives the identity, and multiplying $A$ by $A^{-1}$ gives $I$. The [determinant](!/linear-algebra/determinants) test ($\\det(A) \\neq 0$) simultaneously answers whether the transformation is bijective and [whether the matrix has an inverse](https://calculatematrix.com/matrix-calculators/matrix-inverse#about).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `The Matrix Encodes Everything`,
    content: `Once a linear transformation is represented by a matrix, every property of the transformation becomes a matrix computation.

The [rank](!/linear-algebra/matrix/rank) of $A$ equals the dimension of the [image](!/linear-algebra/transformations/image-kernel) of $T$. [The nullity equals the dimension of the kernel](https://linearalgebranotes.com/maps/matrix-of-a-linear-map#rule-rank-nullity-match). The [determinant](!/linear-algebra/determinants) (for square matrices) tells whether $T$ is invertible and how it scales volumes. The [eigenvalues](!/linear-algebra/eigen) reveal the scaling factors along invariant directions. The [trace](!/linear-algebra/matrix/trace) equals [the sum of the eigenvalues](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-trace-sum). The [singular values](!/linear-algebra/decompositions/svd) measure the maximum stretching in each orthogonal direction.

This is why matrices dominate computational linear algebra. Abstract transformations are conceptually powerful, but matrices are what computers operate on. The matrix representation converts every question about a linear map into a question about an array of numbers — and arrays of numbers are what algorithms are designed to handle.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: The Transformation ↔ Matrix Dictionary`,
    content: `The recipe and examples above all serve a single end: each linear transformation between finite-dimensional spaces corresponds to a unique matrix, and every concept on the transformation side has a matching object on the matrix side. The table below collects the dictionary in one place — what to look at on the matrix when you want to know something about the transformation, and vice versa. It is a recap of the whole page and a reference for moving between the two languages.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for most wrong matrices of linear maps. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip puts part of the matrix in the wrong place. The images of the basis vectors are its columns, an $m \\times n$ matrix maps $\\mathbb{R}^n$ to $\\mathbb{R}^m$, and the matrix of $S \\circ T$ is $[S][T]$, with the map applied last on the left. Multiplying the matrix by $\\mathbf{e}_1$, or comparing with $S(T(\\mathbf{e}_1))$ worked out one map at a time, catches each slip.`,
    link: ``,
  },
}


  const introContent = {
  title: `Encoding a Transformation as a Matrix`,
  content: `Every linear transformation between finite-dimensional spaces can be represented by a matrix, and every matrix defines a linear transformation. The columns of the matrix are the images of the basis vectors — this single recipe converts an abstract function into a concrete array of numbers from which every property of the transformation can be extracted.

For step-by-step results on your own numbers, use the [linear transformation](https://calculatematrix.com/matrix-calculators/linear-transformation) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added
// differentiation as a quarter-turn (fact box under "Matrices for Abstract
// Vector Spaces"), the Pascal shift matrix (fact box under "Worked Example:
// Differentiation") and the matrices that no basis change alters (summary
// card text for "The Identity and the Inverse", no heading asks it).
const faqQuestions = {
  obj1: {
    question: "Is $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ the same thing as $T$?",
    answer: "No. The map $T$ is basis-free, while the bracketed object is one of infinitely many arrays that represent it, each attached to a particular choice of basis at both ends. Texts that write $T$ for both are leaning on a fixed basis the reader is expected to remember, and the gap reappears the moment the basis changes.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why do the images of the basis vectors go in columns rather than rows?",
    answer: "Because the matrix multiplies a column vector sitting on its right, so the arithmetic only works out if the images are stacked down columns. Reading them across rows instead produces the transpose and breaks $T(\\mathbf{x}) = A\\mathbf{x}$ entirely. The convention is fixed by the multiplication rule, not by preference.",
    sectionId: "notation"
  },
  obj3: {
    question: "When can you drop the basis subscripts and just write $[T]$?",
    answer: "Only when both spaces carry the standard basis, which makes it the standard matrix, the one case where a map has a single uncontested array. An operator mapping a space to itself uses one basis twice and is written $[T]_{\\mathcal{B}}$ rather than repeating the label on both sides of the arrow.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can differentiation be represented by a rotation matrix?",
    answer: "Yes, on the right space. On the functions $a\\cos x + b\\sin x$ with basis $\\{\\cos x, \\sin x\\}$, the derivative sends $\\cos x$ to $-\\sin x$ and $\\sin x$ to $\\cos x$, so its matrix is $\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$, a quarter-turn of the coefficient plane. Two quarter-turns give $-I$, which is $f'' = -f$, and four give $I$: differentiating $\\sin x$ four times returns $\\sin x$.",
    sectionId: "4"
  },
  obj5: {
    question: "What is the matrix of the shift $p(x) \\mapsto p(x + 1)$?",
    answer: "In the basis $\\{1, x, x^2, x^3\\}$ of $\\mathcal{P}_3$, its columns are the rows of Pascal's triangle. The shift sends $x^j$ to $(1 + x)^j$, whose coefficients are binomial numbers, so the last column is $(1, 3, 3, 1)$. Taylor's theorem gives the same matrix as $I + D + \\frac{1}{2}D^2 + \\frac{1}{6}D^3$, with $D$ the derivative matrix; the series stops there because four derivatives send every cubic to $0$, so $D^4 = O$.",
    sectionId: "5"
  },
  obj6: {
    question: "Is there a matrix that stays the same in every basis?",
    answer: "Yes: the identity, and every scalar multiple $cI$, as long as the same basis is used at both ends. The identity map sends each basis vector to itself, so column $j$ is always $\\mathbf{e}_j$ and the matrix is $I_n$. Since $P^{-1}(cI)P = cI$ for every invertible $P$, no change of basis alters $cI$ either. Every other square matrix changes under some change of basis.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Matrix Representation of Linear Transformations",
    "description": "Matrix representation of linear transformations: standard matrix from basis vectors, abstract spaces, differentiation example, composition as multiplication, and invertibility.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations/matrix-representation",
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
      "name": "Matrix Representation of Linear Transformations"
    },
    "teaches": [
      "Every linear map Rⁿ → Rᵐ is matrix multiplication",
      "Constructing the standard matrix from basis images",
      "Reading transformation properties from the matrix",
      "Matrix representation in abstract vector spaces",
      "Differentiation as a matrix operation",
      "Composition corresponds to matrix multiplication",
      "Invertibility of transformations and matrices"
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
        "name": "Transformations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Matrix Representations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations/matrix-representation"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    bothTable: ciBothTable,
  };

  const demoUnits = {
    standard: demoUnitFrame({
      svg: linearTransformationDiagrams.fullRank,
      caption: 'The basis vectors, and where they land',
      text: 'The images of the two basis vectors are the two columns of the matrix &#8212; that is the entire construction. Because a linear map is determined by what it does to a basis, knowing those two arrows is knowing the map, and everything else on the grid follows from them. Move the basis images and watch the matrix update on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
    composition: demoUnitFrame({
      svg: [matrixCompositionDiagrams.commute, matrixCompositionDiagrams.noncommute],
      caption: 'Two maps applied in each order',
      text: 'Above, the order makes no difference. Below, it plainly does: the same two transformations applied the other way round leave the grid somewhere else. Matrix multiplication is non-commutative for this reason and no other &#8212; doing things in a different order genuinely ends up somewhere different. Swap the order yourself on the',
      href: '/linear-algebra/visual-tools/matrix-composition-2d',
      linkText: '2D composition explorer',
    }),
    undoMap: demoUnitFrame({
      svg: matrixCompositionDiagrams.revealInverse,
      caption: 'A shear, then its inverse',
      text: 'The first step shears the plane; the second applies the inverse shear. The two-step trail returns the vector to where it started, and the unit square comes back as the unit square: the product of the two matrices is the identity. That is the matrix meaning of an inverse transformation &#8212; composing with it gives the map that changes nothing. Try other pairs on the',
      href: '/linear-algebra/visual-tools/matrix-composition-2d',
      linkText: 'matrix composition visualizer',
    }),
  };

  // BeforeAfter (obj5): the derivative map on P2 and its matrix in the monomial bases
  const derivativeMatrixBeforeAfter = {
    header: {
      kicker: 'Worked example: differentiation',
      title: 'Differentiation as a matrix',
      lede: 'With bases fixed, even differentiation becomes a matrix, and calculus on polynomials turns into arithmetic on coordinates.',
    },
    before: {
      form: 'The map',
      expr: '$\\footnotesize T(a + bx + cx^2) = b + 2cx$',
      meta: 'Differentiation from P₂ to P₁',
    },
    after: {
      form: 'The matrix',
      expr: '$\\footnotesize [T] = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$',
      meta: 'Columns: T(1), T(x), T(x²) in coordinates',
    },
    operation: {
      name: 'Fix bases, read columns',
      desc: 'bases {1, x, x²} and {1, x}, one column per basis polynomial',
      detailsLabel: 'Why 2 × 3',
      detailsTitle: '',
      details: 'The shape reflects $\\dim(\\mathcal{P}_1) = 2$ rows and $\\dim(\\mathcal{P}_2) = 3$ columns. The rank is $2$, since differentiation maps $\\mathcal{P}_2$ onto all of $\\mathcal{P}_1$, and the null space is spanned by the constant polynomial $1$.',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'A rule on polynomials became a 2 × 3 array: coordinates (a, b, c) go in, (b, 2c) come out.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The map: multiplying coordinates by [T] differentiates.' },
    ],
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'placing-the-images-in-rows', name: `Placing the images in rows`, errorAt: 1,
        what: `The images $T(\\mathbf{e}_1), \\dots, T(\\mathbf{e}_n)$ are computed correctly, but each one is written as a row of the matrix instead of a column. The result is the transpose of the standard matrix.`,
        wrong: [`For $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$, the images are $(2, 4)$, $(-1, 0)$ and $(3, 5)$.`, `Stacked as rows they give
$$\\begin{pmatrix} 2 & 4 \\\\ -1 & 0 \\\\ 3 & 5 \\end{pmatrix}$$`, `A $3 \\times 2$ array. It can only multiply vectors with $2$ entries, so it cannot be applied to $(x, y, z)$ at all.`],
        right: [`For $T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$, the images are $(2, 4)$, $(-1, 0)$ and $(3, 5)$.`, `The images are the columns.`, `$$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix},$$
$$A\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 9 \\end{pmatrix}$$
$$= T(1, 1, 1)$$`],
        why: `The images are found and written as horizontal tuples such as $(2, 4)$, and they are copied into the matrix in the same horizontal form.`,
        check: `Multiply the matrix by $\\mathbf{e}_1$. The result is the first column, and it must equal $T(\\mathbf{e}_1) = (2, 4)$. For a map between spaces of different dimensions, the size check is even quicker: the matrix of $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ must have $3$ columns.` },
      { id: 'reading-the-size-backwards', name: `Reading the size backwards`, errorAt: 0,
        what: `The size $m \\times n$ is read in the order it is written, as if the first number were the domain and the second the codomain. The map then appears to run between the wrong two spaces.`,
        wrong: [`The matrix $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$ is $2 \\times 3$, so it is taken to be a map $\\mathbb{R}^2 \\to \\mathbb{R}^3$, and one tries to compute $A\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$. That product is undefined: each row of $A$ has $3$ entries and the vector has $2$. [See which sizes fit](!/linear-algebra/matrix/operations#which-sizes-fit).`],
        right: [`The number of columns is the number of inputs, and the number of rows is the number of outputs. $A$ has $3$ columns and $2$ rows, so it maps $\\mathbb{R}^3 \\to \\mathbb{R}^2$:
$$A\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 9 \\end{pmatrix}$$`],
        why: `The arrow $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ names the domain first, while the size $m \\times n$ names the rows, that is the codomain, first. The two orders are opposite.`,
        check: `Write a test vector next to the matrix. The vector must have as many entries as the matrix has columns, and the product has as many entries as the matrix has rows.` },
      { id: 'multiplying-in-the-order-of-application', name: `Multiplying in the order of application`, errorAt: 1,
        what: `In $S \\circ T$ the map $T$ acts first, so its matrix is written first, and the matrix of the composition is taken to be $AB$ instead of $BA$.`,
        wrong: [`Let $T$ be the quarter-turn with $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ and $S$ the projection onto the first axis with $B = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.`, `Then
$$AB = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$$`, `Which sends $\\mathbf{e}_1$ to $(0, 1)$.`],
        right: [`Let $T$ be the quarter-turn with $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ and $S$ the projection onto the first axis with $B = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.`, `The matrix that acts first stands on the right.`, `$$BA = \\begin{pmatrix} 0 & -1 \\\\ 0 & 0 \\end{pmatrix}$$`, `Directly, $S(T(\\mathbf{e}_1)) = S(0, 1) = (0, 0)$ and $S(T(\\mathbf{e}_2)) = S(-1, 0) = (-1, 0)$, which are exactly the columns of $BA$.`],
        why: `The maps are described in the order they act, first $T$ and then $S$, and the matrices are written down in that same reading order. But a matrix product acts on a vector from the right, so the factor next to $\\mathbf{x}$ acts first.`,
        check: `Apply the product to $\\mathbf{e}_1$ and compare it with $S(T(\\mathbf{e}_1))$ computed one map at a time. Here $AB\\mathbf{e}_1 = (0, 1)$ does not match $(0, 0)$.` },
    ],
  };

  // Procedure rollout 2026-11-14: Building the standard matrix, column by column (obj2).
  const standardMatrixSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$T(x, y, z) = (2x - y + 3z, \\; 4x + 5z)$',
      rows: [
        { step: 'Apply $T$ to $\\mathbf{e}_1$', example: '$T(1, 0, 0) = (2, 4)$' },
        { step: 'Apply $T$ to $\\mathbf{e}_2$', example: '$T(0, 1, 0) = (-1, 0)$' },
        { step: 'Apply $T$ to $\\mathbf{e}_3$', example: '$T(0, 0, 1) = (3, 5)$' },
        { step: 'Arrange the results as columns', example: '$A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 5 \\end{pmatrix}$' },
        { check: true, step: 'Check that $A$ times $(x, y, z)$ gives back $T$', example: '$(2x - y + 3z, \\; 4x + 5z)$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    standardMatrixSteps,
    pitfallData,
    derivativeMatrixBeforeAfter,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj8Table,
    transformationDictionary,
    faqQuestions,
    schemas,
    seoData: {
      title: "Matrix Representation of Transformations | Learn Math Class",
      description: "Matrix representation of linear transformations: standard matrix from basis vectors, abstract spaces, differentiation example, composition as multiplication, and invertibility.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations/matrix-representation",
      name: "Matrix Representation of Linear Transformations"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function MatrixRepresentationPage({ pageTheorems, standardMatrixSteps, pitfallData,seoData, sectionsContent, introContent, obj3Table, obj8Table, transformationDictionary, faqQuestions, schemas, demoUnits, conceptIntroFigures, derivativeMatrixBeforeAfter}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to describe a linear map: give its rule.`,
        content: [
          `A quarter-turn of the plane, anticlockwise, sends $(x, y)$ to $(-y, x)$. The rule says what happens to every input, written as a formula.`,
        ],
      },
      {
        id: 'second',
        lead: `Another way: record only where the two axis vectors land, and stack those as the columns of a matrix.`,
        content: [
          `The quarter-turn sends $\\mathbf{e}_1 = (1, 0)$ to $(0, 1)$ and $\\mathbf{e}_2 = (0, 1)$ to $(-1, 0)$. Those two outputs, side by side, make the matrix with columns $(0, 1)$ and $(-1, 0)$ — four numbers, no formula.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `On every input tried, the rule and the matrix give the same output.`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: linearity rebuilds every output from the images of the axis vectors.`,
        content: [
          `This is not an optional representation — it is forced by linearity. Any vector $\\mathbf{x} = x_1\\mathbf{e}_1 + \\cdots + x_n\\mathbf{e}_n$ maps to $T(\\mathbf{x}) = x_1T(\\mathbf{e}_1) + \\cdots + x_nT(\\mathbf{e}_n)$, and this is exactly the matrix-vector product $A\\mathbf{x}$ with $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [matrix representation](!/linear-algebra/definitions#matrix_representation) (standard matrix) of a linear map $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is the $m \\times n$ matrix whose columns are $T(\\mathbf{e}_1), \\dots, T(\\mathbf{e}_n)$; then $T(\\mathbf{x}) = A\\mathbf{x}$.`,
        formula: [
          `If $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ is linear, there exists a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ such that`,
          `@academic[formula_callout:Linear Map as Matrix Multiplication
$$T(\\mathbf{x}) = A\\mathbf{x} \\quad \\text{for every } \\mathbf{x} \\in \\mathbb{R}^n$$
/linear-algebra/formulas#linear_map_as_matrix_multiplication]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So the quarter-turn is multiplication by the matrix with rows $(0, -1)$ and $(1, 0)$.`,
      },
      {
        id: 'kind',
        lead: `A linear map of Rⁿ and an m × n matrix are the same object written two ways.`,
        content: [
          `The converse is equally immediate: every $m \\times n$ matrix $A$ defines a linear transformation $\\mathbf{x} \\mapsto A\\mathbf{x}$. The correspondence is one-to-one — different matrices define different transformations, and different transformations produce different matrices. Linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices are the same objects viewed from two perspectives.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to use: the rule to understand the map, the matrix to compute with it — and the matrix depends on the basis.`,
        content: `Composing maps, inverting them or applying them to many vectors is easiest with matrices. The columns above came from the standard axis vectors; with other bases, or in spaces that are not Rⁿ, the same map gets a different matrix, as [matrices for abstract vector spaces](!/linear-algebra/transformations/matrix-representation#4) explains.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, constructing and reading the standard matrix, matrices for abstract spaces, a worked differentiation example, composition and matrix multiplication, and the identity and inverse.`,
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
            sheet={laTransformNotationSheet}
            current={'/linear-algebra/transformations/matrix-representation'}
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
            key={'obj2-procedure'}
            id="standard-matrix-steps"
            title="Building the standard matrix, column by column"
            source="/linear-algebra/transformations/matrix-representation"
            before={"The recipe on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={standardMatrixSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-standard'} dangerouslySetInnerHTML={{ __html: demoUnits.standard }} />,
          `This is why the standard matrix is built by feeding the basis vectors through the map rather than by solving anything.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the matrix of a linear transformation](!/linear-algebra/transformations/methods/transformation-matrix) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-matrix-representation-reading-matrix-matrix'}
            id="matrix-representation-reading-matrix-matrix"
            title="Reading the Matrix"
            source="/linear-algebra/transformations/matrix-representation"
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
          <Theorem key={'thm-equal-maps-equal-matrices'} id="equal-maps-equal-matrices" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-matrix-gives-unique-map'} id="matrix-gives-unique-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-matrix-of-map-bijection'} id="matrix-of-map-bijection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-rank-of-representing-matrix'} id="rank-of-representing-matrix" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-matrix-acts-on-coordinates'} id="matrix-acts-on-coordinates" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-matrix-of-sum-and-multiple'} id="matrix-of-sum-and-multiple" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-hom-isomorphic-to-matrices'} id="hom-isomorphic-to-matrices" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="derivative-matrix-before-after"
            title="Differentiation on P₂ as a matrix"
            source="/linear-algebra/transformations/matrix-representation"
            before={"The section's example: the derivative map, then its matrix in the monomial bases."}
            after={"Multiplying the coordinates (a, b, c) by [T] gives (b, 2c), the coefficients of the derivative b + 2cx."}
          >
            <BeforeAfter
              data={derivativeMatrixBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-matrix-of-composition'} id="matrix-of-composition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
                  <div key={'unit-composition'} dangerouslySetInnerHTML={{ __html: demoUnits.composition }} />,
          `Composition of maps and multiplication of matrices are therefore the same operation described in two vocabularies.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-matrix-of-inverse-map'} id="matrix-of-inverse-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <Theorem key={'thm-invertible-matrix-isomorphism'} id="invertible-matrix-isomorphism" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-undoMap'} dangerouslySetInnerHTML={{ __html: demoUnits.undoMap }} />,
          `Undoing a transformation and inverting its matrix are the same act, written in two languages.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-matrix-representation-matrix-encodes-everything-matrix'}
            id="matrix-representation-matrix-encodes-everything-matrix"
            title="The Matrix Encodes Everything"
            source="/linear-algebra/transformations/matrix-representation"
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
          `Read the entries below in both directions. Each line is a fact about transformations and a fact about matrices at the same time, and which one is the definition depends only on where you started. The grouping separates the correspondence itself from what it does to operations and to subspaces — three kinds of translation rather than one long glossary.`,
          <DiagramFrame
            key={'obj9-diagram'}
            id="transformation-dictionary"
            title="Transformation ↔ matrix"
            source="/linear-algebra/transformations/matrix-representation"
          >
            <IdentitySheet data={transformationDictionary} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The composition row is where the dictionary explains something rather than merely recording it. Applying $T$ and then $S$ corresponds to the product $BA$ — the matrix acting first written on the right, because it is the one the vector meets first. Matrix multiplication is defined as it is precisely so that this correspondence holds; the row-by-column rule is a consequence of wanting composition to translate, not an arbitrary convention.`,
          `The dictionary is exact, and it is also basis-dependent. Fix a basis and the correspondence is one-to-one; change the basis and the same transformation generally acquires a different matrix. That is the whole reason [similarity](!/linear-algebra/transformations/basis-change) exists as a notion — two matrices related by $P^{-1}AP$ are the same map seen from two places, which is why the properties worth naming are the ones that survive the change.`,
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
            id="matrix-representation-pitfalls"
            title="Common pitfalls with the matrix of a transformation"
            source="/linear-algebra/transformations/matrix-representation"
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
        title:`Matrix Representation FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Matrix Representation of Linear Transformation</h1>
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