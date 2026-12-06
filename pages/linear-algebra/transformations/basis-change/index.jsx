
// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj9 aggregation, obj10 summary capstone)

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
//   "change of basis",
//   "change of basis matrix",
//   "similar matrices",
//   "similarity transformation",
//   "P inverse AP",
//   "diagonalization basis change",
//   "coordinate transformation",
//   "orthogonal similarity",
//   "Jordan normal form",
//   "eigenvector basis",
//   "similarity invariants",
//   "change of basis example",
//   "basis change linear algebra",
//   "matrix representation basis"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — comparison: what similarity preserves vs what it does not
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Quantity / property of A</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Preserved under A ↦ P⁻¹AP?</th>
//       <th style="${tableHeaders.comparison}">Reason</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(P⁻¹AP) = det(P⁻¹) det(A) det(P) = det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(P⁻¹AP) = tr(APP⁻¹) = tr(A) by cyclic property</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a> (with algebraic multiplicities)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">characteristic polynomial is preserved</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Characteristic polynomial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(P⁻¹AP − λI) = det(P⁻¹(A − λI)P) = det(A − λI)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a> and nullity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplication by invertible matrices cannot change rank</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Individual entries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entries are basis-dependent coordinates; they change with P</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry (A = Aᵀ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved only when P is <a href="/linear-algebra/matrix/types" style="${linkStyle}">orthogonal</a> (P⁻¹ = Pᵀ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sparsity / triangular structure</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; color: #34495e;">generally destroyed unless P is itself sparse / triangular</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — aggregation: strategic basis choices
// const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">New basis</th>
//       <th style="${tableHeaders.aggregation}">Resulting matrix form</th>
//       <th style="${tableHeaders.aggregation}">What it simplifies</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvector basis (when n indep. eigenvectors exist)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D = diag(λ₁, ..., λₙ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers Aᵏ = PDᵏP⁻¹; exponentials e^(At); differential systems x' = Ax decouple into scalar ODEs</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/orthogonal-sets" style="${linkStyle}">Orthonormal</a> eigenbasis (symmetric A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D, with P orthogonal (P⁻¹ = Pᵀ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projections</a>, <a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">least-squares</a>, numerical stability (condition number κ(P) = 1)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Jordan basis (when diagonalization fails)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">block-diagonal Jordan normal form</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">canonical representative for defective matrices; isolates each defective eigenvalue into a small block</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Standard basis (default)</td>
//       <td style="padding: 12px 15px; color: #34495e;">the original matrix A</td>
//       <td style="padding: 12px 15px; color: #34495e;">rarely the best choice — the natural starting point but the right basis can convert a hard problem into an easy one</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: matrix structure → canonical form achievable via similarity
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Structure of A</th>
//       <th style="${tableHeaders.summary}">Canonical form via similarity</th>
//       <th style="${tableHeaders.summary}">Choice of P</th>
//       <th style="${tableHeaders.summary}">Source theorem</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">All n eigenvalues distinct</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D = P⁻¹AP</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns = the n eigenvectors (automatically independent)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct eigenvalues ⇒ independent eigenvectors</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric mult. = algebraic mult. for every eigenvalue</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns = n linearly independent eigenvectors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/eigen/diagonalization" style="${linkStyle}">diagonalization theorem</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real and symmetric (A = Aᵀ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D via orthogonal similarity D = PᵀAP</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns = orthonormal eigenvectors; P orthogonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Spectral Theorem (always succeeds)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defective (geom. mult. &lt; alg. mult. for some eigenvalue)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Jordan normal form J = P⁻¹AP (block-diagonal, with 1's on superdiagonal)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns = eigenvectors + generalized eigenvectors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Jordan decomposition theorem</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General complex square matrix</td>
//       <td style="padding: 12px 15px; color: #34495e;">upper triangular Schur form T = U*AU</td>
//       <td style="padding: 12px 15px; color: #34495e;">unitary U (complex orthogonal)</td>
//       <td style="padding: 12px 15px; color: #34495e;">Schur decomposition (always exists over ℂ)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Problem`,
// //     content: `A linear transformation $T: V \\to V$ is a fixed geometric object — it sends each vector to a definite image regardless of how coordinates are assigned. But the [matrix](!/linear-algebra/transformations/matrix-representation) that represents $T$ depends on the choice of [basis](!/linear-algebra/vector-spaces). Different bases assign different coordinates to the same vectors, and the matrix that converts input coordinates to output coordinates changes accordingly.

// // This raises a natural question: if $T$ has matrix $A$ in one basis and matrix $A'$ in another, how are $A$ and $A'$ related? The answer is the similarity relation $A' = P^{-1}AP$, where $P$ is the change-of-basis matrix. Understanding this relation is the key to choosing bases strategically — picking the basis that makes the matrix as simple as possible.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Change-of-Basis Matrix`,
// //     content: `If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts $\\mathcal{B}$-coordinates to $\\mathcal{C}$-coordinates:

// // $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$

// // Column $j$ of $P$ is the $\\mathcal{C}$-coordinate vector of the $j$-th basis vector of $\\mathcal{B}$. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P^{-1}$.

// // ## Worked Example

// // In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of the $\\mathcal{B}$-basis vectors are just their components: $(1, 1)$ and $(1, -1)$. So

// // $$P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$

// // To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (5, 1)$: solve $P\\mathbf{c} = (5, 1)$. Using $P^{-1} = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, we get $\\mathbf{c} = (3, 2)$. So $\\mathbf{v} = 3(1, 1) + 2(1, -1)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Similarity Relation`,
// //     content: `If $T: V \\to V$ has matrix $A$ in basis $\\mathcal{B}$ and matrix $A'$ in basis $\\mathcal{C}$, then

// // $$A' = P^{-1}AP$$

// // where $P = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the change-of-basis matrix from $\\mathcal{B}$ to $\\mathcal{C}$.

// // The derivation is direct. For any vector $\\mathbf{v}$, the transformation in $\\mathcal{B}$-coordinates reads $[T(\\mathbf{v})]_\\mathcal{B} = A[\\mathbf{v}]_\\mathcal{B}$. Converting to $\\mathcal{C}$-coordinates: $[T(\\mathbf{v})]_\\mathcal{C} = P^{-1}[T(\\mathbf{v})]_\\mathcal{B} = P^{-1}A[\\mathbf{v}]_\\mathcal{B} = P^{-1}AP[\\mathbf{v}]_\\mathcal{C}$. Since this holds for every $\\mathbf{v}$, the matrix of $T$ in basis $\\mathcal{C}$ is $P^{-1}AP$.

// // Two matrices related by $A' = P^{-1}AP$ for some invertible $P$ are called similar. Similarity is an equivalence relation: every matrix is similar to itself ($P = I$), similarity is symmetric ($A' = P^{-1}AP$ implies $A = PA'P^{-1}$), and it is transitive.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Properties Preserved by Similarity`,
// //     content: `Similar matrices represent the same transformation, so they share every property that is intrinsic to the transformation rather than to a particular coordinate system.

// // The [determinant](!/linear-algebra/determinants) is preserved: $\\det(P^{-1}AP) = \\det(P^{-1})\\det(A)\\det(P) = \\det(A)$.

// // The [trace](!/linear-algebra/matrix/trace) is preserved: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$ by the cyclic property.

// // The [eigenvalues](!/linear-algebra/eigen) are preserved: $\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$, so the characteristic polynomial — and therefore all eigenvalues with their multiplicities — is the same.

// // The [rank](!/linear-algebra/matrix/rank) is preserved: multiplying by invertible matrices cannot change the rank.

// // Individual matrix entries, symmetry, and sparsity are generally not preserved. A [symmetric](!/linear-algebra/matrix/types) matrix $A$ can become non-symmetric under $P^{-1}AP$ if $P$ is not [orthogonal](!/linear-algebra/matrix/types).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Diagonalization as a Change of Basis`,
// //     content: `If $T$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ with eigenvalues $\\lambda_1, \\dots, \\lambda_n$, use them as the basis $\\mathcal{B}$. In this eigenvector basis, $T$ acts by scaling each basis vector:

// // $$T(\\mathbf{v}_i) = \\lambda_i \\mathbf{v}_i$$

// // The matrix of $T$ in this basis is diagonal: $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$.

// // The change-of-basis matrix $P$ has the eigenvectors as columns: $P = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_n]$. The similarity relation gives $A = PDP^{-1}$, or equivalently $D = P^{-1}AP$.

// // [Diagonalization](!/linear-algebra/eigen/diagonalization) is the most powerful application of basis change. It reduces matrix powers to diagonal powers: $A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,P^{-1}$. It simplifies differential equations, recurrence relations, and any computation involving repeated application of the same transformation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `When Diagonalization Fails`,
// //     content: `Not every matrix is diagonalizable. A transformation may not have $n$ linearly independent eigenvectors — this happens when the geometric multiplicity of some eigenvalue is strictly less than its algebraic multiplicity.

// // For example, $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with algebraic multiplicity $2$, but the eigenspace is one-dimensional (spanned by $(1, 0)$). There is no basis of eigenvectors, so $A$ cannot be diagonalized.

// // In such cases, the best achievable form under similarity is the Jordan normal form: a block-diagonal matrix where each block is an upper triangular matrix with a single eigenvalue on the diagonal and ones on the superdiagonal. The Jordan form is unique up to ordering of blocks and is the canonical representative of the similarity class. Its full development belongs to advanced linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Orthogonal Similarity`,
// //     content: `When the change-of-basis matrix $P$ is [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), the similarity relation becomes $A' = P^TAP$. This is called orthogonal similarity.

// // Orthogonal similarity preserves more than ordinary similarity. If $A$ is [symmetric](!/linear-algebra/matrix/types), then $P^TAP$ is also symmetric — a property that ordinary similarity does not guarantee.

// // The Spectral Theorem states that every real symmetric matrix is orthogonally similar to a diagonal matrix. The eigenvectors of a symmetric matrix can be chosen [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), and the columns of $P$ form an orthonormal basis. This is a stronger conclusion than ordinary diagonalizability — the diagonalizing basis is not just independent but orthonormal, which simplifies [projections](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and numerical computation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Worked Example: Full Basis Change`,
// //     content: `Let $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. Find a diagonalization $A = PDP^{-1}$.

// // The characteristic polynomial is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$. Eigenvalues: $\\lambda_1 = 2$, $\\lambda_2 = 5$.

// // For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_1 = (1, -2)$.

// // For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_2 = (1, 1)$.

// // $$P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$$

// // Verification: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, and $PDP^{-1} = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} = A$.

// // Application: $A^{10} = PD^{10}P^{-1} = P\\begin{pmatrix} 2^{10} & 0 \\\\ 0 & 5^{10} \\end{pmatrix}P^{-1} = P\\begin{pmatrix} 1024 & 0 \\\\ 0 & 9765625 \\end{pmatrix}P^{-1}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Why Basis Choice Matters`,
// //     content: `The standard basis is the default, but it is rarely the best choice for a given problem.

// // An [eigenvector](!/linear-algebra/eigen) basis diagonalizes the matrix, reducing powers and exponentials to operations on diagonal entries. A system of differential equations $\\mathbf{x}' = A\\mathbf{x}$ decouples into independent scalar equations when $A$ is diagonal.

// // An [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis simplifies [projections](!/linear-algebra/orthogonality/projections) and [least-squares](!/linear-algebra/orthogonality/least-squares) computations. Coordinates relative to an orthonormal basis are computed by dot products rather than by solving systems, and numerical errors are minimized because the change-of-basis matrix has condition number $1$.

// // A Jordan basis achieves the simplest possible form for non-diagonalizable matrices, isolating the defective eigenvalues into small blocks.

// // Choosing the right basis is often the key insight that converts a hard problem into an easy one. The transformation does not change — only its numerical description does — but the right description can make all the difference between a tractable computation and an intractable one.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: Matrix Structure → Canonical Form`,
// //     content: `The strategic-basis discussion above was organized by which kind of basis you choose. Reading the page in the other direction — starting from what you know about the matrix and asking what form it can be reduced to — gives a recognition guide for similarity transformations. The table below collects the standard canonical forms: when a matrix's structure permits a stronger reduction, similarity can deliver it; when no diagonalization exists, similarity still delivers the Jordan form (over ℝ or ℂ) and Schur form (always available over ℂ). It is the lookup card to consult when a specific A is in front of you and the question is how far similarity can simplify it.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj9 aggregation, obj10 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Problem`,
//     content: `A linear transformation $T: V \\to V$ is a fixed geometric object — it sends each vector to a definite image regardless of how coordinates are assigned. But the [matrix](!/linear-algebra/transformations/matrix-representation) that represents $T$ depends on the choice of [basis](!/linear-algebra/vector-spaces). Different bases assign different coordinates to the same vectors, and the matrix that converts input coordinates to output coordinates changes accordingly.

// This raises a natural question: if $T$ has matrix $A$ in one basis and matrix $A'$ in another, how are $A$ and $A'$ related? The answer is the similarity relation $A' = P^{-1}AP$, where $P$ is the change-of-basis matrix. Understanding this relation is the key to choosing bases strategically — picking the basis that makes the matrix as simple as possible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Change-of-Basis Matrix`,
//     content: `If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts $\\mathcal{B}$-coordinates to $\\mathcal{C}$-coordinates:

// $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$

// Column $j$ of $P$ is the $\\mathcal{C}$-coordinate vector of the $j$-th basis vector of $\\mathcal{B}$. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P^{-1}$.

// ## Worked Example

// In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of the $\\mathcal{B}$-basis vectors are just their components: $(1, 1)$ and $(1, -1)$. So

// $$P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$

// To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (5, 1)$: solve $P\\mathbf{c} = (5, 1)$. Using $P^{-1} = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, we get $\\mathbf{c} = (3, 2)$. So $\\mathbf{v} = 3(1, 1) + 2(1, -1)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Similarity Relation`,
//     content: `If $T: V \\to V$ has matrix $A$ in basis $\\mathcal{B}$ and matrix $A'$ in basis $\\mathcal{C}$, then

// @academic[formula_callout:Similarity Relation
// $$A' = P^{-1}AP$$
// /linear-algebra/formulas#similarity_relation]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// where $P = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the change-of-basis matrix from $\\mathcal{B}$ to $\\mathcal{C}$.

// The derivation is direct. For any vector $\\mathbf{v}$, the transformation in $\\mathcal{B}$-coordinates reads $[T(\\mathbf{v})]_\\mathcal{B} = A[\\mathbf{v}]_\\mathcal{B}$. Converting to $\\mathcal{C}$-coordinates: $[T(\\mathbf{v})]_\\mathcal{C} = P^{-1}[T(\\mathbf{v})]_\\mathcal{B} = P^{-1}A[\\mathbf{v}]_\\mathcal{B} = P^{-1}AP[\\mathbf{v}]_\\mathcal{C}$. Since this holds for every $\\mathbf{v}$, the matrix of $T$ in basis $\\mathcal{C}$ is $P^{-1}AP$.

// Two matrices related by $A' = P^{-1}AP$ for some invertible $P$ are called similar. Similarity is an equivalence relation: every matrix is similar to itself ($P = I$), similarity is symmetric ($A' = P^{-1}AP$ implies $A = PA'P^{-1}$), and it is transitive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Properties Preserved by Similarity`,
//     content: `Similar matrices represent the same transformation, so they share every property that is intrinsic to the transformation rather than to a particular coordinate system. Formally:

// @academic[formula_callout:Similarity Invariants
// $$A' = P^{-1}AP \\Rightarrow \\begin{cases} \\det(A') = \\det(A) \\\\ \\text{tr}(A') = \\text{tr}(A) \\\\ \\text{rank}(A') = \\text{rank}(A) \\\\ \\text{eigenvalues}(A') = \\text{eigenvalues}(A) \\end{cases}$$
// /linear-algebra/formulas#similarity_invariants]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The [determinant](!/linear-algebra/determinants) is preserved: $\\det(P^{-1}AP) = \\det(P^{-1})\\det(A)\\det(P) = \\det(A)$.

// The [trace](!/linear-algebra/matrix/trace) is preserved: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$ by the cyclic property.

// The [eigenvalues](!/linear-algebra/eigen) are preserved: $\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$, so the characteristic polynomial — and therefore all eigenvalues with their multiplicities — is the same.

// The [rank](!/linear-algebra/matrix/rank) is preserved: multiplying by invertible matrices cannot change the rank.

// Individual matrix entries, symmetry, and sparsity are generally not preserved. A [symmetric](!/linear-algebra/matrix/types) matrix $A$ can become non-symmetric under $P^{-1}AP$ if $P$ is not [orthogonal](!/linear-algebra/matrix/types).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Diagonalization as a Change of Basis`,
//     content: `If $T$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ with eigenvalues $\\lambda_1, \\dots, \\lambda_n$, use them as the basis $\\mathcal{B}$. In this eigenvector basis, $T$ acts by scaling each basis vector:

// $$T(\\mathbf{v}_i) = \\lambda_i \\mathbf{v}_i$$

// The matrix of $T$ in this basis is diagonal: $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$.

// The change-of-basis matrix $P$ has the eigenvectors as columns. The similarity relation then gives the diagonalization:

// @academic[formula_callout:Diagonalization Formula
// $$A = PDP^{-1}, \\quad D = \\operatorname{diag}(\\lambda_1, \\ldots, \\lambda_n), \\quad P = [\\mathbf{v}_1 \\;\\cdots\\; \\mathbf{v}_n]$$
// /linear-algebra/formulas#diagonalization_formula]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Equivalently, $D = P^{-1}AP$.

// [Diagonalization](!/linear-algebra/eigen/diagonalization) is the most powerful application of basis change. It reduces matrix powers to diagonal powers: $A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,P^{-1}$. It simplifies differential equations, recurrence relations, and any computation involving repeated application of the same transformation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `When Diagonalization Fails`,
//     content: `Not every matrix is diagonalizable. A transformation may not have $n$ linearly independent eigenvectors — this happens when the geometric multiplicity of some eigenvalue is strictly less than its algebraic multiplicity.

// For example, $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with algebraic multiplicity $2$, but the eigenspace is one-dimensional (spanned by $(1, 0)$). There is no basis of eigenvectors, so $A$ cannot be diagonalized.

// In such cases, the best achievable form under similarity is the Jordan normal form: a block-diagonal matrix where each block is an upper triangular matrix with a single eigenvalue on the diagonal and ones on the superdiagonal. The Jordan form is unique up to ordering of blocks and is the canonical representative of the similarity class. Its full development belongs to advanced linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Orthogonal Similarity`,
//     content: `When the change-of-basis matrix $P$ is [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), the similarity relation becomes $A' = P^TAP$. This is called orthogonal similarity.

// Orthogonal similarity preserves more than ordinary similarity. If $A$ is [symmetric](!/linear-algebra/matrix/types), then $P^TAP$ is also symmetric — a property that ordinary similarity does not guarantee.

// The Spectral Theorem states that every real symmetric matrix is orthogonally similar to a diagonal matrix. The eigenvectors of a symmetric matrix can be chosen [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), and the columns of $P$ form an orthonormal basis. This is a stronger conclusion than ordinary diagonalizability — the diagonalizing basis is not just independent but orthonormal, which simplifies [projections](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and numerical computation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Worked Example: Full Basis Change`,
//     content: `Let $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. Find a diagonalization $A = PDP^{-1}$.

// The characteristic polynomial is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$. Eigenvalues: $\\lambda_1 = 2$, $\\lambda_2 = 5$.

// For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_1 = (1, -2)$.

// For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_2 = (1, 1)$.

// $$P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$$

// Verification: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, and $PDP^{-1} = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} = A$.

// Application: $A^{10} = PD^{10}P^{-1} = P\\begin{pmatrix} 2^{10} & 0 \\\\ 0 & 5^{10} \\end{pmatrix}P^{-1} = P\\begin{pmatrix} 1024 & 0 \\\\ 0 & 9765625 \\end{pmatrix}P^{-1}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Why Basis Choice Matters`,
//     content: `The standard basis is the default, but it is rarely the best choice for a given problem.

// An [eigenvector](!/linear-algebra/eigen) basis diagonalizes the matrix, reducing powers and exponentials to operations on diagonal entries. A system of differential equations $\\mathbf{x}' = A\\mathbf{x}$ decouples into independent scalar equations when $A$ is diagonal.

// An [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis simplifies [projections](!/linear-algebra/orthogonality/projections) and [least-squares](!/linear-algebra/orthogonality/least-squares) computations. Coordinates relative to an orthonormal basis are computed by dot products rather than by solving systems, and numerical errors are minimized because the change-of-basis matrix has condition number $1$.

// A Jordan basis achieves the simplest possible form for non-diagonalizable matrices, isolating the defective eigenvalues into small blocks.

// Choosing the right basis is often the key insight that converts a hard problem into an easy one. The transformation does not change — only its numerical description does — but the right description can make all the difference between a tractable computation and an intractable one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Matrix Structure → Canonical Form`,
//     content: `The strategic-basis discussion above was organized by which kind of basis you choose. Reading the page in the other direction — starting from what you know about the matrix and asking what form it can be reduced to — gives a recognition guide for similarity transformations. The table below collects the standard canonical forms: when a matrix's structure permits a stronger reduction, similarity can deliver it; when no diagonalization exists, similarity still delivers the Jordan form (over ℝ or ℂ) and Schur form (always available over ℂ). It is the lookup card to consult when a specific A is in front of you and the question is how far similarity can simplify it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

//  const introContent = {
//   title: `Same Transformation, Different Matrix`,
//   content: `The same linear transformation has different matrix representations in different bases. Changing the basis changes the numbers but not the map itself. The relationship between two matrix representations of the same transformation is similarity — and choosing the right basis is how difficult matrices become simple ones.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is a change-of-basis matrix?",
//     answer: "The change-of-basis matrix P converts coordinates from one basis to another. Column j of P is the coordinate vector of the j-th basis vector of the source basis expressed in the target basis. The inverse P⁻¹ converts in the reverse direction.",
//     sectionId: "2"
//   },
//   obj2: {
//     question: "What does it mean for two matrices to be similar?",
//     answer: "Two matrices A and A' are similar if A' = P⁻¹AP for some invertible matrix P. Similar matrices represent the same linear transformation in different bases. They share the same determinant, trace, eigenvalues, characteristic polynomial, and rank.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "What properties are preserved by similarity?",
//     answer: "Similar matrices share every property intrinsic to the transformation: determinant, trace, eigenvalues with multiplicities, characteristic polynomial, and rank. Individual entries, symmetry, and sparsity are generally not preserved unless the change-of-basis matrix has special structure.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "How is diagonalization a change of basis?",
//     answer: "Diagonalization uses eigenvectors as the new basis. In this basis, the transformation acts by scaling each basis vector by its eigenvalue, so the matrix becomes diagonal: D = P⁻¹AP where P has eigenvectors as columns. This reduces powers to A^k = PD^kP⁻¹.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "What is orthogonal similarity?",
//     answer: "Orthogonal similarity uses an orthogonal change-of-basis matrix P (where P⁻¹ = Pᵀ), giving A' = PᵀAP. It preserves symmetry and is the basis of the spectral theorem: every real symmetric matrix is orthogonally similar to a diagonal matrix of its eigenvalues.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Change of Basis and Similarity",
//     "description": "Change of basis in linear algebra: coordinate conversion, similar matrices, similarity invariants, diagonalization as basis change, orthogonal similarity, and Jordan normal form.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations/basis-change",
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
//       "name": "Change of Basis"
//     },
//     "teaches": [
//       "Change-of-basis matrix and coordinate conversion",
//       "Similarity relation A' = P⁻¹AP",
//       "Properties preserved by similarity",
//       "Diagonalization as eigenvector basis change",
//       "Non-diagonalizable matrices and Jordan form",
//       "Orthogonal similarity and the spectral theorem",
//       "Strategic basis choice for simplifying computations"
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
//         "name": "Change of Basis",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations/basis-change"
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
//     obj4Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Change of Basis & Similarity | Learn Math Class",
//       description: "Change of basis in linear algebra: coordinate conversion, similar matrices, similarity invariants, diagonalization as basis change, orthogonal similarity, and Jordan normal form.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations/basis-change",
//       name: "Change of Basis and Similarity"
//     },
//   }
// }
//    }

// export default function BasisChangePage({seoData, sectionsContent, introContent, obj4Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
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
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div key={'obj9-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Change of Basis</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj9 aggregation, obj10 summary capstone)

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
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import changeBasisDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/change-basis/changeBasisDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laTransformNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-transformations'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How the matrix of a linear map changes when you change the basis. The page builds the change-of-basis matrix, explains the similarity relation and what it preserves, presents diagonalization as a change of basis and what to do when it fails, covers orthogonal similarity and works a full example.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34" x2="72" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="34" x2="60.5" y2="34.0" stroke="#185FA5" stroke-width="1.3" stroke-linecap="round"/><polygon points="62.0,34.0 58.2,35.8 58.2,32.2" fill="#185FA5"/><line x1="40" y1="34" x2="40.0" y2="13.5" stroke="#185FA5" stroke-width="1.3" stroke-linecap="round"/><polygon points="40.0,12.0 41.8,15.8 38.2,15.8" fill="#185FA5"/><line x1="40" y1="34" x2="56.751924558493236" y2="22.832050294337844" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round"/><polygon points="58.0,22.0 55.9,25.6 53.8,22.6" fill="#854F0B"/><line x1="40" y1="34" x2="30.670820393249937" y2="15.341640786499873" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round"/><polygon points="30.0,14.0 33.3,16.6 30.1,18.2" fill="#854F0B"/><text x="40" y="74" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">P&#8315;&#185; A P</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Why Basis Choice Matters"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"New basis","features":[{"id":"c1","name":"Resulting matrix form","type":"text"},{"id":"c2","name":"What it simplifies","type":"text"}],"items":[{"id":"r1","name":"Eigenvector basis (when n indep. eigenvectors exist)","values":{"c1":"diagonal D = diag(λ₁, ..., λₙ)","c2":"matrix powers Aᵏ = PDᵏP⁻¹; exponentials e^(At); differential systems x' = Ax decouple into scalar ODEs"}},{"id":"r2","name":"[Orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) eigenbasis (symmetric A)","values":{"c1":"diagonal D, with P orthogonal (P⁻¹ = Pᵀ)","c2":"[projections](!/linear-algebra/orthogonality/projections), [least-squares](!/linear-algebra/orthogonality/least-squares), numerical stability (condition number κ(P) = 1)"}},{"id":"r3","name":"Jordan basis (when diagonalization fails)","values":{"c1":"block-diagonal Jordan normal form","c2":"canonical representative for defective matrices; isolates each defective eigenvalue into a small block"}},{"id":"r4","name":"Standard basis (default)","values":{"c1":"the original matrix A","c2":"rarely the best choice — the natural starting point but the right basis can convert a hard problem into an easy one"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Properties Preserved by Similarity"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Quantity / property of A","features":[{"id":"c1","name":"Preserved under A ↦ P⁻¹AP?","type":"verdict"},{"id":"c2","name":"Reason","type":"text"}],"items":[{"id":"r1","name":"[Determinant](!/linear-algebra/determinants)","values":{"c1":"yes","c2":"det(P⁻¹AP) = det(P⁻¹) det(A) det(P) = det(A)"}},{"id":"r2","name":"[Trace](!/linear-algebra/matrix/trace)","values":{"c1":"yes","c2":"tr(P⁻¹AP) = tr(APP⁻¹) = tr(A) by cyclic property"}},{"id":"r3","name":"[Eigenvalues](!/linear-algebra/eigen) (with algebraic multiplicities)","values":{"c1":"yes","c2":"characteristic polynomial is preserved"}},{"id":"r4","name":"Characteristic polynomial","values":{"c1":"yes","c2":"det(P⁻¹AP − λI) = det(P⁻¹(A − λI)P) = det(A − λI)"}},{"id":"r5","name":"[Rank](!/linear-algebra/matrix/rank) and nullity","values":{"c1":"yes","c2":"multiplication by invertible matrices cannot change rank"}},{"id":"r6","name":"Individual entries","values":{"c1":"no","c2":"entries are basis-dependent coordinates; they change with P"}},{"id":"r7","name":"Symmetry (A = Aᵀ)","values":{"c1":"no","c2":"preserved only when P is [orthogonal](!/linear-algebra/matrix/types) (P⁻¹ = Pᵀ)"}},{"id":"r8","name":"Sparsity / triangular structure","values":{"c1":"no","c2":"generally destroyed unless P is itself sparse / triangular"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite", here: "#2" },
    ] },
    { title: "More linear transformation methods", items: [
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite" },
      { skill: "Find the matrix of a geometric transformation", href: "/linear-algebra/transformations/methods/geometric-transformations", desc: "Rotations, reflections, projections, shears: track where $\\mathbf{e}_1$ and $\\mathbf{e}_2$ go, and multiply right to left to combine.", level: "composite" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite" },
    ] },
    { title: "Eigenvalue methods", items: [
      { skill: "Diagonalize a matrix", href: "/linear-algebra/eigen/methods/diagonalization", desc: "Put eigenvectors in the columns of $P$ and eigenvalues on the diagonal of $D$, then check $AP = PD$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations/basis-change')
const keyWords = [
  "change of basis",
  "change of basis matrix",
  "similar matrices",
  "similarity transformation",
  "P inverse AP",
  "diagonalization basis change",
  "coordinate transformation",
  "orthogonal similarity",
  "Jordan normal form",
  "eigenvector basis",
  "similarity invariants",
  "change of basis example",
  "basis change linear algebra",
  "matrix representation basis"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — comparison: what similarity preserves vs what it does not
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Quantity / property of A</th>
      <th style="${tableHeaders.comparison} text-align: center;">Preserved under A ↦ P⁻¹AP?</th>
      <th style="${tableHeaders.comparison}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(P⁻¹AP) = det(P⁻¹) det(A) det(P) = det(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(P⁻¹AP) = tr(APP⁻¹) = tr(A) by cyclic property</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a> (with algebraic multiplicities)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">characteristic polynomial is preserved</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Characteristic polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(P⁻¹AP − λI) = det(P⁻¹(A − λI)P) = det(A − λI)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a> and nullity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplication by invertible matrices cannot change rank</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Individual entries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entries are basis-dependent coordinates; they change with P</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry (A = Aᵀ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved only when P is <a href="/linear-algebra/matrix/types" style="${linkStyle}">orthogonal</a> (P⁻¹ = Pᵀ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sparsity / triangular structure</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #34495e;">generally destroyed unless P is itself sparse / triangular</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation: strategic basis choices
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">New basis</th>
      <th style="${tableHeaders.aggregation}">Resulting matrix form</th>
      <th style="${tableHeaders.aggregation}">What it simplifies</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvector basis (when n indep. eigenvectors exist)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D = diag(λ₁, ..., λₙ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers Aᵏ = PDᵏP⁻¹; exponentials e^(At); differential systems x' = Ax decouple into scalar ODEs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/orthogonal-sets" style="${linkStyle}">Orthonormal</a> eigenbasis (symmetric A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal D, with P orthogonal (P⁻¹ = Pᵀ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projections</a>, <a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">least-squares</a>, numerical stability (condition number κ(P) = 1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Jordan basis (when diagonalization fails)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">block-diagonal Jordan normal form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">canonical representative for defective matrices; isolates each defective eigenvalue into a small block</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Standard basis (default)</td>
      <td style="padding: 12px 15px; color: #34495e;">the original matrix A</td>
      <td style="padding: 12px 15px; color: #34495e;">rarely the best choice — the natural starting point but the right basis can convert a hard problem into an easy one</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: matrix structure → canonical form achievable via similarity
// obj10 — how simple a matrix can be made, sorted by what it must satisfy
const canonicalForms = {
  kicker: 'Transformations \u00B7 canonical forms',
  title: 'How simple the matrix can be made',
  tallyLabel: 'cases',
  intro: 'Choosing a basis means choosing $P$, and the question is how simple $P^{-1}AP$ can be made. The answer depends entirely on what $A$ satisfies \u2014 and the list is ordered from the strongest structure to no structure at all.',
  footnote: 'Every row is the same operation with a different guarantee: conjugate by $P$ and read the result. Similarity preserves eigenvalues, trace, determinant, rank and characteristic polynomial, so nothing about the transformation is lost in any of these \u2014 only the coordinates change, and the entries below say how much simplicity that buys.',
  groups: [
    {
      heading: 'Diagonal \u2014 the best case',
      identities: [
        {
          name: 'Distinct eigenvalues',
          anchor: '#5',
          formula: '$D = P^{-1}AP$',
          condition: '$n$ distinct $\\lambda_i$',
          note: 'Eigenvectors for distinct eigenvalues are automatically independent, so $P$ is invertible without further checking. Sufficient but not necessary \u2014 the row below covers the repeated case, and $I$ diagonalizes trivially with one eigenvalue.',
        },
        {
          name: 'Multiplicities agree',
          anchor: '#5',
          formula: '$D = P^{-1}AP$',
          condition: '$m_g(\\lambda_i) = m_a(\\lambda_i)$ for every $i$',
          key: true,
          note: 'The [necessary and sufficient condition](!/linear-algebra/eigen/diagonalization). Columns of $P$ are $n$ independent eigenvectors; the question is only whether that many exist, and the multiplicity comparison answers it eigenvalue by eigenvalue.',
        },
        {
          name: 'Real symmetric',
          anchor: '#7',
          formula: '$D = P^{\\mathsf{T}}AP$',
          condition: '$A = A^{\\mathsf{T}}$ \u2014 always succeeds',
          key: true,
          note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral) guarantees not just diagonalizability but an orthonormal eigenbasis, so $P^{-1} = P^{\\mathsf{T}}$ and nothing needs inverting. The only row where the hypothesis is checkable at a glance.',
        },
      ],
    },
    {
      heading: 'As close as the matrix allows',
      identities: [
        {
          name: 'Defective',
          anchor: '#6',
          formula: '$J = P^{-1}AP$',
          condition: '$m_g(\\lambda) < m_a(\\lambda)$ for some $\\lambda$',
          strict: true,
          note: 'Block diagonal with ones on the superdiagonal. The columns of $P$ are eigenvectors plus generalized eigenvectors, and the number of ones counts exactly how many eigenvectors are missing \u2014 the Jordan form measures the failure rather than working around it.',
        },
        {
          name: 'Any complex square matrix',
          anchor: '#3',
          formula: '$T = U^{*}AU$, upper triangular',
          condition: 'no hypotheses; $U$ unitary',
          key: true,
          note: 'Schur decomposition. Triangular rather than diagonal, but it exists for every square matrix over $\\mathbb{C}$ and $U$ is unitary, which makes it numerically stable where the Jordan form is not \u2014 the reason libraries compute Schur and not Jordan.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Problem`,
//     content: `A linear transformation $T: V \\to V$ is a fixed geometric object — it sends each vector to a definite image regardless of how coordinates are assigned. But the [matrix](!/linear-algebra/transformations/matrix-representation) that represents $T$ depends on the choice of [basis](!/linear-algebra/vector-spaces). Different bases assign different coordinates to the same vectors, and the matrix that converts input coordinates to output coordinates changes accordingly.

// This raises a natural question: if $T$ has matrix $A$ in one basis and matrix $A'$ in another, how are $A$ and $A'$ related? The answer is the similarity relation $A' = P^{-1}AP$, where $P$ is the change-of-basis matrix. Understanding this relation is the key to choosing bases strategically — picking the basis that makes the matrix as simple as possible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Change-of-Basis Matrix`,
//     content: `If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts $\\mathcal{B}$-coordinates to $\\mathcal{C}$-coordinates:

// $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$

// Column $j$ of $P$ is the $\\mathcal{C}$-coordinate vector of the $j$-th basis vector of $\\mathcal{B}$. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P^{-1}$.

// ## Worked Example

// In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of the $\\mathcal{B}$-basis vectors are just their components: $(1, 1)$ and $(1, -1)$. So

// $$P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$

// To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (5, 1)$: solve $P\\mathbf{c} = (5, 1)$. Using $P^{-1} = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, we get $\\mathbf{c} = (3, 2)$. So $\\mathbf{v} = 3(1, 1) + 2(1, -1)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Similarity Relation`,
//     content: `If $T: V \\to V$ has matrix $A$ in basis $\\mathcal{B}$ and matrix $A'$ in basis $\\mathcal{C}$, then

// $$A' = P^{-1}AP$$

// where $P = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the change-of-basis matrix from $\\mathcal{B}$ to $\\mathcal{C}$.

// The derivation is direct. For any vector $\\mathbf{v}$, the transformation in $\\mathcal{B}$-coordinates reads $[T(\\mathbf{v})]_\\mathcal{B} = A[\\mathbf{v}]_\\mathcal{B}$. Converting to $\\mathcal{C}$-coordinates: $[T(\\mathbf{v})]_\\mathcal{C} = P^{-1}[T(\\mathbf{v})]_\\mathcal{B} = P^{-1}A[\\mathbf{v}]_\\mathcal{B} = P^{-1}AP[\\mathbf{v}]_\\mathcal{C}$. Since this holds for every $\\mathbf{v}$, the matrix of $T$ in basis $\\mathcal{C}$ is $P^{-1}AP$.

// Two matrices related by $A' = P^{-1}AP$ for some invertible $P$ are called similar. Similarity is an equivalence relation: every matrix is similar to itself ($P = I$), similarity is symmetric ($A' = P^{-1}AP$ implies $A = PA'P^{-1}$), and it is transitive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Properties Preserved by Similarity`,
//     content: `Similar matrices represent the same transformation, so they share every property that is intrinsic to the transformation rather than to a particular coordinate system.

// The [determinant](!/linear-algebra/determinants) is preserved: $\\det(P^{-1}AP) = \\det(P^{-1})\\det(A)\\det(P) = \\det(A)$.

// The [trace](!/linear-algebra/matrix/trace) is preserved: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$ by the cyclic property.

// The [eigenvalues](!/linear-algebra/eigen) are preserved: $\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$, so the characteristic polynomial — and therefore all eigenvalues with their multiplicities — is the same.

// The [rank](!/linear-algebra/matrix/rank) is preserved: multiplying by invertible matrices cannot change the rank.

// Individual matrix entries, symmetry, and sparsity are generally not preserved. A [symmetric](!/linear-algebra/matrix/types) matrix $A$ can become non-symmetric under $P^{-1}AP$ if $P$ is not [orthogonal](!/linear-algebra/matrix/types).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Diagonalization as a Change of Basis`,
//     content: `If $T$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ with eigenvalues $\\lambda_1, \\dots, \\lambda_n$, use them as the basis $\\mathcal{B}$. In this eigenvector basis, $T$ acts by scaling each basis vector:

// $$T(\\mathbf{v}_i) = \\lambda_i \\mathbf{v}_i$$

// The matrix of $T$ in this basis is diagonal: $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$.

// The change-of-basis matrix $P$ has the eigenvectors as columns: $P = [\\mathbf{v}_1 \\; \\cdots \\; \\mathbf{v}_n]$. The similarity relation gives $A = PDP^{-1}$, or equivalently $D = P^{-1}AP$.

// [Diagonalization](!/linear-algebra/eigen/diagonalization) is the most powerful application of basis change. It reduces matrix powers to diagonal powers: $A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,P^{-1}$. It simplifies differential equations, recurrence relations, and any computation involving repeated application of the same transformation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `When Diagonalization Fails`,
//     content: `Not every matrix is diagonalizable. A transformation may not have $n$ linearly independent eigenvectors — this happens when the geometric multiplicity of some eigenvalue is strictly less than its algebraic multiplicity.

// For example, $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with algebraic multiplicity $2$, but the eigenspace is one-dimensional (spanned by $(1, 0)$). There is no basis of eigenvectors, so $A$ cannot be diagonalized.

// In such cases, the best achievable form under similarity is the Jordan normal form: a block-diagonal matrix where each block is an upper triangular matrix with a single eigenvalue on the diagonal and ones on the superdiagonal. The Jordan form is unique up to ordering of blocks and is the canonical representative of the similarity class. Its full development belongs to advanced linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Orthogonal Similarity`,
//     content: `When the change-of-basis matrix $P$ is [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), the similarity relation becomes $A' = P^TAP$. This is called orthogonal similarity.

// Orthogonal similarity preserves more than ordinary similarity. If $A$ is [symmetric](!/linear-algebra/matrix/types), then $P^TAP$ is also symmetric — a property that ordinary similarity does not guarantee.

// The Spectral Theorem states that every real symmetric matrix is orthogonally similar to a diagonal matrix. The eigenvectors of a symmetric matrix can be chosen [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), and the columns of $P$ form an orthonormal basis. This is a stronger conclusion than ordinary diagonalizability — the diagonalizing basis is not just independent but orthonormal, which simplifies [projections](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and numerical computation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Worked Example: Full Basis Change`,
//     content: `Let $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. Find a diagonalization $A = PDP^{-1}$.

// The characteristic polynomial is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$. Eigenvalues: $\\lambda_1 = 2$, $\\lambda_2 = 5$.

// For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_1 = (1, -2)$.

// For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_2 = (1, 1)$.

// $$P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$$

// Verification: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, and $PDP^{-1} = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} = A$.

// Application: $A^{10} = PD^{10}P^{-1} = P\\begin{pmatrix} 2^{10} & 0 \\\\ 0 & 5^{10} \\end{pmatrix}P^{-1} = P\\begin{pmatrix} 1024 & 0 \\\\ 0 & 9765625 \\end{pmatrix}P^{-1}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Why Basis Choice Matters`,
//     content: `The standard basis is the default, but it is rarely the best choice for a given problem.

// An [eigenvector](!/linear-algebra/eigen) basis diagonalizes the matrix, reducing powers and exponentials to operations on diagonal entries. A system of differential equations $\\mathbf{x}' = A\\mathbf{x}$ decouples into independent scalar equations when $A$ is diagonal.

// An [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis simplifies [projections](!/linear-algebra/orthogonality/projections) and [least-squares](!/linear-algebra/orthogonality/least-squares) computations. Coordinates relative to an orthonormal basis are computed by dot products rather than by solving systems, and numerical errors are minimized because the change-of-basis matrix has condition number $1$.

// A Jordan basis achieves the simplest possible form for non-diagonalizable matrices, isolating the defective eigenvalues into small blocks.

// Choosing the right basis is often the key insight that converts a hard problem into an easy one. The transformation does not change — only its numerical description does — but the right description can make all the difference between a tractable computation and an intractable one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Matrix Structure → Canonical Form`,
//     content: `The strategic-basis discussion above was organized by which kind of basis you choose. Reading the page in the other direction — starting from what you know about the matrix and asking what form it can be reduced to — gives a recognition guide for similarity transformations. The table below collects the standard canonical forms: when a matrix's structure permits a stronger reduction, similarity can deliver it; when no diagonalization exists, similarity still delivers the Jordan form (over ℝ or ℂ) and Schur form (always available over ℂ). It is the lookup card to consult when a specific A is in front of you and the question is how far similarity can simplify it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj9 aggregation, obj10 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 2, "The Change-of-Basis Matrix") — template
// F, two descriptions shown to agree. Running instance: three vectors given
// in standard and in B-coordinates, B = {(1, 1), (1, −1)}. Old obj2 text is
// kept in sectionsContent.obj2, unused; its heading, five passages, two
// formula boxes and link, pitfall, the matrix demo frame and its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCoordsTable = ciTableOpen(['standard coordinates', 'B-coordinates', 'rebuilt from B']) +
  ciRow(['(5, 1)', '(3, 2)', '3(1, 1) + 2(1, −1) = (5, 1)']) +
  ciRow(['(2, 0)', '(1, 1)', '1(1, 1) + 1(1, −1) = (2, 0)'], { shade: true }) +
  ciRow(['(0, 2)', '(1, −1)', '1(1, 1) − 1(1, −1) = (0, 2)'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Problem`,
    content: `A linear transformation $T: V \\to V$ is a fixed geometric object — it sends each vector to a definite image regardless of how coordinates are assigned. But the [matrix](!/linear-algebra/transformations/matrix-representation) that represents $T$ depends on the choice of [basis](!/linear-algebra/vector-spaces). [Different bases assign different coordinates](https://calculatematrix.com/matrix-calculators/change-of-basis#about) to the same vectors, and the matrix that converts input coordinates to output coordinates changes accordingly.

This raises a natural question: if $T$ has matrix $A$ in one basis and matrix $A'$ in another, how are $A$ and $A'$ related? The answer is [the similarity relation](https://linearalgebranotes.com/maps/similar-matrices#rule-same-map) $A' = P^{-1}AP$, where $P$ is the change-of-basis matrix. Understanding this relation is the key to choosing bases strategically — picking the basis that makes the matrix as simple as possible.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Change-of-Basis Matrix`,
    content: `If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, [the change-of-basis matrix](https://linearalgebranotes.com/spaces/change-of-basis#rule-change-matrix) $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts $\\mathcal{B}$-coordinates to $\\mathcal{C}$-coordinates:

@academic[formula_callout:Change of Basis Formula
$$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$
/linear-algebra/formulas#change_of_basis_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Column $j$ of $P$ is the $\\mathcal{C}$-coordinate vector of the $j$-th basis vector of $\\mathcal{B}$. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P^{-1}$.

## Worked Example

In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of the $\\mathcal{B}$-basis vectors are just their components: $(1, 1)$ and $(1, -1)$. So

@academic[formula_callout:The Change-of-Basis Matrix
$$P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Converting in the wrong direction
Multiplying $P$ by the standard coordinates of $(3, 1)$ gives $(4, 2)$, but $4(1, 1) + 2(1, -1) = (6, 2)$, not $(3, 1)$. The $\\mathcal{B}$-coordinates come from $P^{-1}$: $P^{-1}(3, 1) = (2, 1)$.
[Read more](!#pitfall-converting-in-the-wrong-direction)]@

To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (5, 1)$: solve $P\\mathbf{c} = (5, 1)$. Using $P^{-1} = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, we get $\\mathbf{c} = (3, 2)$. So $\\mathbf{v} = 3(1, 1) + 2(1, -1)$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Basis Change Notation`,
    lead: `The coordinate machinery is borrowed from elsewhere. What belongs to this page is a prime that is not a derivative, an arrow whose two ends are deliberately the same, and a relation that is never given a symbol.`,
    inherited: `The coordinate brackets $[\\mathbf{v}]_\\mathcal{B}$, the script letters for bases, and the backward-arrow subscript on $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ with its domino cancellation are all set out at [basis](!/linear-algebra/vector-spaces/basis). The same device around a map, $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$, belongs to [matrix representation](!/linear-algebra/transformations/matrix-representation). The letter contract of $A = PDP^{-1}$ is at [diagonalization](!/linear-algebra/eigen/diagonalization), and the transpose standing in for an inverse at [the spectral decomposition](!/linear-algebra/decompositions/spectral).`,
    entries: [
      {
        id: `prime-and-side`,
        tex: `$A' = P^{-1}AP$`,
        read: `A prime equals P inverse A P`,
        means: `The prime says **same transformation, different basis**. It is not a derivative, not a transpose, and not a new matrix built from $A$ by some operation on its entries. $A$ and $A'$ are two descriptions of one object, and the prime is the only thing recording that they describe the same thing.`,
        cases: `Which side $P^{-1}$ takes is decided by the direction $P$ converts, not by preference. With $P$ carrying $\\mathcal{C}$-coordinates into $\\mathcal{B}$-coordinates, $P$ on the right converts the input into $\\mathcal{B}$-coordinates, $A$ acts, and $P^{-1}$ on the left converts the result back, which puts the inverse on the left. Reverse the direction of $P$ and the same relation is written $A = PA'P^{-1}$, with the letters unchanged and the sides swapped.`,
        alsoWritten: `Both forms appear on this page: $A' = P^{-1}AP$ when a basis is being changed, and $A = PDP^{-1}$ when a matrix is being built out of eigen-data. They are one relation read in opposite directions.`,
        confusedWith: `Taking the visible symmetry of $P^{-1}AP$ — the same letter on both sides — for a promise that structure survives. Symmetry of $A$ does not: $P^{-1}AP$ is generally not symmetric unless $P$ is orthogonal, and entries, zeros and sparsity are lost as a matter of course.`,
        sameGlyphElsewhere: `A prime marks differentiation elsewhere on this site, including inside the Wronskian at [determinant applications](!/linear-algebra/determinants/applications). Nothing is being differentiated here.`,
      },
      {
        id: `equal-endpoints`,
        tex: `$T: V \\to V$`,
        read: `T maps V to V`,
        means: `Both ends of the arrow name the same space, and that repetition is what makes this page possible. Because input and output live in one space, a single basis choice governs both, so a single $P$ appears twice in the relation — once undoing the choice and once redoing it.`,
        cases: `A map between different spaces, $T: V \\to W$, needs two independent basis choices and the relation becomes $A' = Q^{-1}AP$ with two unrelated matrices. Similarity is the special case in which the two collapse into one.`,
        alsoWritten: `Such a map is called an operator on $V$ rather than a transformation between spaces, and the word carries exactly the information the repeated $V$ does.`,
        confusedWith: `Reading the two $V$ symbols as decoration. If they differ, $A$ and $A'$ need not even be square, the invariants below stop being invariants, and the notation $P^{-1}AP$ does not typecheck.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `unwritten-similarity-symbol`,
        tex: `$A \\sim B$`,
        read: `A is similar to B`,
        means: `This page names the relation in words and never writes it with a symbol, which is a deliberate omission. The tilde is already spoken for: at [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) $A \\sim B$ means row equivalence, a different relation entirely.`,
        cases: `The two relations disagree on the things this page cares about. Row-equivalent matrices generally have different eigenvalues and different determinants; similar matrices always share both. A tilde read with the wrong meaning turns a true statement into a false one without changing a symbol.`,
        alsoWritten: `Where a symbol is wanted, $A \\simeq B$ or $A \\approx B$ appear for similarity, and some texts write $A \\sim_{s} B$ with a subscript naming the relation. None is standard enough to rely on.`,
        confusedWith: `Reading similarity as a loose word for resemblance. It is an equivalence relation with a precise definition — reflexive with $P = I$, symmetric by inverting $P$, transitive by multiplying the two conversions — and matrices that merely look alike are not similar.`,
        sameGlyphElsewhere: `The tilde also marks approximation, asymptotic equivalence, and distribution membership in probability. Its meaning here would come entirely from context, which is the reason for avoiding it.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/transformations`,
    parentLabel: `Linear transformations`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Similarity Relation`,
    content: `If $T: V \\to V$ has matrix $A$ in basis $\\mathcal{B}$ and matrix $A'$ in basis $\\mathcal{C}$, then

@academic[formula_callout:Similarity Relation
$$A' = P^{-1}AP$$
/linear-algebra/formulas#similarity_relation]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

where $P = P_{\\mathcal{B} \\leftarrow \\mathcal{C}}$ is the change-of-basis matrix from $\\mathcal{C}$ to $\\mathcal{B}$: $[\\mathbf{v}]_\\mathcal{B} = P[\\mathbf{v}]_\\mathcal{C}$, and its columns are the $\\mathcal{C}$ basis vectors written in $\\mathcal{B}$-coordinates.

[The derivation is direct](https://linearalgebranotes.com/spaces/change-of-basis#rule-map-change). For any vector $\\mathbf{v}$, the transformation in $\\mathcal{B}$-coordinates reads $[T(\\mathbf{v})]_\\mathcal{B} = A[\\mathbf{v}]_\\mathcal{B}$. Converting to $\\mathcal{C}$-coordinates with $P^{-1} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$: $[T(\\mathbf{v})]_\\mathcal{C} = P^{-1}[T(\\mathbf{v})]_\\mathcal{B} = P^{-1}A[\\mathbf{v}]_\\mathcal{B} = P^{-1}AP[\\mathbf{v}]_\\mathcal{C}$. Since this holds for every $\\mathbf{v}$, the matrix of $T$ in basis $\\mathcal{C}$ is $P^{-1}AP$.`,
    afterProof: `

Two matrices related by $A' = P^{-1}AP$ for some invertible $P$ are called similar. Similarity is an equivalence relation: every matrix is similar to itself ($P = I$), similarity is symmetric ($A' = P^{-1}AP$ implies $A = PA'P^{-1}$), and it is transitive.

Similarity can join matrices whose entries look nothing alike. Because $P$ may be any invertible matrix, a triangular matrix can be similar to one with no zero entries at all. [Deciding whether two given matrices are similar](https://linearalgebranotes.com/eigen/jordan-normal-form#rule-similar-iff) means finding such a $P$, and the entries alone give little hint of where to look.

@academic[punchline:$P^{-1}AP$ translates new coordinates into old ones, applies $A$, and translates the answer back.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Properties Preserved by Similarity`,
    content: `Similar matrices represent the same transformation, so they share every property that is intrinsic to the transformation rather than to a particular coordinate system. Formally:

@academic[formula_callout:Similarity Invariants
$$A' = P^{-1}AP \\Rightarrow \\begin{cases} \\det(A') = \\det(A) \\\\ \\text{tr}(A') = \\text{tr}(A) \\\\ \\text{rank}(A') = \\text{rank}(A) \\\\ \\text{eigenvalues}(A') = \\text{eigenvalues}(A) \\end{cases}$$
/linear-algebra/formulas#similarity_invariants]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Treating shared invariants as proof of similarity
Calling $I$ and $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ similar because both have trace $2$, determinant $1$, rank $2$ and eigenvalues $1, 1$ reads the rule backwards. $P^{-1}IP = I$ for every $P$, so $I$ is similar only to itself.
[Read more](!#pitfall-treating-shared-invariants-as-proof-of-similarity)]@

The [determinant](!/linear-algebra/determinants) is preserved: $\\det(P^{-1}AP) = \\det(P^{-1})\\det(A)\\det(P) = \\det(A)$.

The [trace](!/linear-algebra/matrix/trace) is preserved: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$ by the cyclic property.

The [eigenvalues](!/linear-algebra/eigen) are preserved: $\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$, so [the characteristic polynomial](https://linearalgebranotes.com/maps/similar-matrices#rule-char-poly) — and therefore all eigenvalues with their multiplicities — is the same.

The [rank](!/linear-algebra/matrix/rank) is preserved: multiplying by invertible matrices cannot change the rank.

Individual matrix entries, symmetry, and sparsity are generally not preserved. A [symmetric](!/linear-algebra/matrix/types) matrix $A$ can become non-symmetric under $P^{-1}AP$ if $P$ is not [orthogonal](!/linear-algebra/matrix/types).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Diagonalization as a Change of Basis`,
    content: `If $T$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ with eigenvalues $\\lambda_1, \\dots, \\lambda_n$, use them as the basis $\\mathcal{B}$. In this eigenvector basis, $T$ acts by scaling each basis vector:

@academic[formula_callout:Diagonalization as a Change of Basis
$$T(\\mathbf{v}_i) = \\lambda_i \\mathbf{v}_i$$]@

The matrix of $T$ in this basis is diagonal: $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$.

The change-of-basis matrix $P$ has the eigenvectors as columns. The similarity relation then gives the diagonalization:

@academic[formula_callout:Diagonalization Formula
$$A = PDP^{-1}, \\quad D = \\operatorname{diag}(\\lambda_1, \\ldots, \\lambda_n), \\quad P = [\\mathbf{v}_1 \\;\\cdots\\; \\mathbf{v}_n]$$
/linear-algebra/formulas#diagonalization_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Equivalently, $D = P^{-1}AP$.

[Diagonalization](!/linear-algebra/eigen/diagonalization) is the most powerful application of basis change. It [reduces matrix powers to diagonal powers](https://calculatematrix.com/matrix-calculators/matrix-power#algorithm): $A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,P^{-1}$. It simplifies differential equations, recurrence relations, and any computation involving repeated application of the same transformation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `When Diagonalization Fails`,
    content: `Not every matrix is diagonalizable.

`,
    contentAfterRule1: `

For example, $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with algebraic multiplicity $2$, but the eigenspace is one-dimensional (spanned by $(1, 0)$). [There is no basis of eigenvectors](https://linearalgebranotes.com/eigen/diagonalization#rule-diagonalizable-iff), so $A$ cannot be diagonalized.

@academic[pitfall,aside:true,width:35%:Blaming the repeated eigenvalue
Ruling out diagonalization because $\\lambda = 2$ is repeated would also rule out $2I$, which has the same repeated eigenvalue and is already diagonal. What fails for $A$ is the eigenspace: dimension $1$, below the multiplicity $2$.
[Read more](!#pitfall-blaming-the-repeated-eigenvalue)]@

In such cases, the best achievable form under similarity is the Jordan normal form: a block-diagonal matrix where each block is an upper triangular matrix with a single eigenvalue on the diagonal and ones on the superdiagonal. The Jordan form is unique up to ordering of blocks and is the canonical representative of the similarity class. Its full development belongs to advanced linear algebra.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Orthogonal Similarity`,
    content: `When the change-of-basis matrix $P$ is [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), the similarity relation becomes $A' = P^TAP$. This is called orthogonal similarity.

Orthogonal similarity preserves more than ordinary similarity. If $A$ is [symmetric](!/linear-algebra/matrix/types), then $P^TAP$ is also symmetric — a property that ordinary similarity does not guarantee.

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Transposing before normalizing
For $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, using $P^T$ as $P^{-1}$ with the eigenvectors $(1, 1)$ and $(1, -1)$, orthogonal but not unit, gives $P^TAP = \\begin{pmatrix} 6 & 0 \\\\ 0 & 2 \\end{pmatrix}$ instead of $D$. Dividing each column by $\\sqrt{2}$ makes $P$ orthogonal, and then $P^TAP = \\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}$.
[Read more](!#pitfall-transposing-before-normalizing)]@

The eigenvectors of a symmetric matrix can be chosen [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), and the columns of $P$ form an orthonormal basis. This is a stronger conclusion than ordinary diagonalizability — the diagonalizing basis is not just independent but orthonormal, which simplifies [projections](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and numerical computation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Worked Example: Full Basis Change`,
    content: `Let $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. [Find a diagonalization](https://calculatematrix.com/matrix-calculators/diagonalization#walkthrough) $A = PDP^{-1}$.

The characteristic polynomial is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$. Eigenvalues: $\\lambda_1 = 2$, $\\lambda_2 = 5$.

For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_1 = (1, -2)$.

For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\mathbf{0}$ gives $\\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$, so $\\mathbf{v}_2 = (1, 1)$.

@academic[formula_callout:Worked Example: Full Basis Change
$$P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Swapping P and its inverse
Recombining as $P^{-1}DP$ instead of $PDP^{-1}$ gives $\\begin{pmatrix} 4 & -1 \\\\ -2 & 3 \\end{pmatrix}$, not $A$. With the eigenvectors as its columns, $P$ stands on the left of $D$: $A = PDP^{-1}$.
[Read more](!#pitfall-swapping-p-and-its-inverse)]@

Verification: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, and $PDP^{-1} = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} = A$.

Application: $A^{10} = PD^{10}P^{-1} = P\\begin{pmatrix} 2^{10} & 0 \\\\ 0 & 5^{10} \\end{pmatrix}P^{-1} = P\\begin{pmatrix} 1024 & 0 \\\\ 0 & 9765625 \\end{pmatrix}P^{-1}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Why Basis Choice Matters`,
    content: `The standard basis is the default, but it is rarely the best choice for a given problem.

An [eigenvector](!/linear-algebra/eigen) basis diagonalizes the matrix, reducing powers and exponentials to operations on diagonal entries. A system of differential equations $\\mathbf{x}' = A\\mathbf{x}$ decouples into independent scalar equations when $A$ is diagonal.

An [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis simplifies [projections](!/linear-algebra/orthogonality/projections) and [least-squares](!/linear-algebra/orthogonality/least-squares) computations. [Coordinates relative to an orthonormal basis are computed by dot products](https://linearalgebranotes.com/orthogonality/orthonormal-basis#rule-coordinates) rather than by solving systems, and numerical errors are minimized because the change-of-basis matrix has condition number $1$.

A Jordan basis achieves the simplest possible form for non-diagonalizable matrices, isolating the defective eigenvalues into small blocks.

Choosing the right basis is often the key insight that converts a hard problem into an easy one. The transformation does not change — only its numerical description does — but the right description can make all the difference between a tractable computation and an intractable one.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: Matrix Structure → Canonical Form`,
    content: `The strategic-basis discussion above was organized by which kind of basis you choose. Reading the page in the other direction — starting from what you know about the matrix and asking what form it can be reduced to — gives a recognition guide for similarity transformations. The table below collects the standard canonical forms: when a matrix's structure permits a stronger reduction, similarity can deliver it; when no diagonalization exists, similarity still delivers the Jordan form (over ℂ, or over ℝ when every eigenvalue is real) and Schur form (always available over ℂ). It is the lookup card to consult when a specific A is in front of you and the question is how far similarity can simplify it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers on this topic. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reverses or skips a step of a change of basis. $P^{-1}$ turns standard coordinates into $\\mathcal{B}$-coordinates; shared invariants do not prove similarity; a repeated eigenvalue blocks diagonalization only when its eigenspace is too small; $P^T = P^{-1}$ only for unit eigenvectors; and the order is $A = PDP^{-1}$. Rebuilding the vector, computing $P^TP$, or checking $AP = PD$ catches each slip.`,
    link: ``,
  },
}

 const introContent = {
  title: `Same Transformation, Different Matrix`,
  content: `The same linear transformation has different matrix representations in different bases. Changing the basis changes the numbers but not the map itself. The relationship between two matrix representations of the same transformation is similarity — and choosing the right basis is how difficult matrices become simple ones.

For step-by-step results on your own numbers, use the [change of basis](https://calculatematrix.com/matrix-calculators/change-of-basis) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept obj1 and obj2. Rewrote the last sentence of obj3:
// for T: V -> W the matrices A and A' are always the same size, so it now
// says what does survive (only the rank). Added similarity to the transpose
// (fact box under "The Similarity Relation"), Schur versus Jordan in software
// (summary card text, no heading asks it). Using P^T before normalizing is
// left to eigen/diagonalization, which asks it with the same matrix.
const faqQuestions = {
  obj1: {
    question: "Does similarity preserve symmetry, zeros or sparsity?",
    answer: "None of them in general. The expression $P^{-1}AP$ looks symmetric because the same letter appears on both sides, but that visual balance promises nothing about the matrix. A symmetric $A$ usually comes out non-symmetric unless $P$ is orthogonal, and entries, zero patterns and sparsity are lost as a matter of course.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is \"similar\" the same as \"row-equivalent\"?",
    answer: "No, and the two disagree on exactly the properties this topic cares about. Row-equivalent matrices generally have different eigenvalues and different determinants, while similar matrices always share both. Since a tilde is sometimes used for either relation, reading it with the wrong meaning turns a true statement false without a symbol changing.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does similarity apply to maps between two different spaces?",
    answer: "No. A map $T : V \\to W$ needs an independent basis choice at each end, giving $A' = Q^{-1}AP$ with two unrelated matrices. Similarity is the special case where domain and codomain coincide so the two collapse into one. With $P$ and $Q$ unrelated, far less survives: only the rank is shared, and any two matrices of the same size and rank represent the same map in suitable bases.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is every matrix similar to its transpose?",
    answer: "Yes, for every square matrix, even though rows and columns trade places. There is always an invertible $P$ with $A^{T} = P^{-1}AP$, because transposing does not change the rank of $A - \\lambda I$ or of any of its powers, and those ranks are what decide similarity. So $A$ and $A^{T}$ share eigenvalues, determinant, trace and Jordan form; what they generally do not share is eigenvectors.",
    sectionId: "3"
  },
  obj5: {
    question: "Why do software libraries compute the Schur form instead of the Jordan form?",
    answer: "Because the Jordan form is unstable. An arbitrarily small change to the entries can change its block structure: $\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ is a single Jordan block, but replacing the lower $2$ with $2 + \\epsilon$ gives two distinct eigenvalues and a diagonal form. The Schur form $T = U^{*}AU$ is only triangular, but it exists for every complex square matrix and uses a unitary $U$, which keeps the computation numerically stable.",
    sectionId: "10"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Change of Basis and Similarity",
    "description": "Change of basis in linear algebra: coordinate conversion, similar matrices, similarity invariants, diagonalization as basis change, orthogonal similarity, and Jordan normal form.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations/basis-change",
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
      "name": "Change of Basis"
    },
    "teaches": [
      "Change-of-basis matrix and coordinate conversion",
      "Similarity relation A' = P⁻¹AP",
      "Properties preserved by similarity",
      "Diagonalization as eigenvector basis change",
      "Non-diagonalizable matrices and Jordan form",
      "Orthogonal similarity and the spectral theorem",
      "Strategic basis choice for simplifying computations"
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
        "name": "Change of Basis",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations/basis-change"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    coordsTable: ciCoordsTable,
  };

  const demoUnits = {
    matrix: demoUnitFrame({
      svg: changeBasisDiagrams.nonorth,
      caption: 'The same point, two sets of coordinates',
      text: 'The grid has been redrawn along the new basis vectors and the point read off against it instead of against the axes. The point has not moved; only the description has. The change-of-basis matrix is simply the dictionary between the two readings. Swap between bases and watch the numbers change on the',
      href: '/linear-algebra/visual-tools/change-basis-2d',
      linkText: 'change of basis explorer',
    }),
    diagonal: demoUnitFrame({
      svg: changeBasisDiagrams.special,
      caption: 'A basis in which the map acts along the axes',
      text: 'In this basis the transformation stretches along each grid direction independently, with no mixing between them &#8212; which is exactly what a diagonal matrix does. Diagonalisation is therefore not a computation performed on a matrix but a search for the basis in which the matrix was always going to look simple. Hunt for it yourself on the',
      href: '/linear-algebra/visual-tools/change-basis-2d',
      linkText: 'change of basis explorer',
    }),
  };

  // BeforeAfter (obj8): the worked example's matrix before and after the change to its eigenvector basis
  const diagonalBeforeAfter = {
    header: {
      kicker: 'Full basis change',
      title: 'Same map, diagonal matrix',
      lede: 'The transformation does not change, only its numerical description does.',
    },
    before: {
      form: 'Standard basis',
      expr: '$A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$',
      meta: 'The map in standard coordinates',
    },
    after: {
      form: 'Eigenvector basis',
      expr: '$D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$',
      meta: 'A = PDP⁻¹, with the eigenvectors in P',
    },
    operation: {
      name: 'Change to the eigenvector basis',
      desc: 'put the eigenvectors in P, the eigenvalues in D',
      detailsLabel: 'P on the left',
      detailsTitle: '',
      details: 'Recombining as $P^{-1}DP$ instead of $PDP^{-1}$ gives $\\begin{pmatrix} 4 & -1 \\\\ -2 & 3 \\end{pmatrix}$, not $A$. With the eigenvectors as its columns, $P$ stands on the left of $D$: $A = PDP^{-1}$.',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'The basis: in eigenvector coordinates the map only stretches, by 2 along (1, −2) and by 5 along (1, 1).' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The transformation itself. To get A¹⁰, raise only the diagonal entries: 2¹⁰ and 5¹⁰.' },
    ],
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'converting-in-the-wrong-direction', name: `Converting in the wrong direction`, errorAt: 1,
        what: `The matrix $P$ is built from the vectors of the new basis $\\mathcal{B}$, so it takes $\\mathcal{B}$-coordinates to standard coordinates. To find the $\\mathcal{B}$-coordinates of a vector given in standard coordinates, $P$ is applied to them anyway.`,
        wrong: [`With $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$, $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ and $\\mathbf{v} = (3, 1)$,`, `$$P\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$$`, `Taken as the $\\mathcal{B}$-coordinates of $\\mathbf{v}$.`],
        right: [`With $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$, $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ and $\\mathbf{v} = (3, 1)$,`, `Solve $P\\mathbf{c} = (3, 1)$, that is $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$. This gives $c_1 = 2$, $c_2 = 1$, the same as
$$P^{-1}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$$
$$= \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$$`],
        why: `$P$ is made of the $\\mathcal{B}$ vectors, so it feels like the matrix that produces $\\mathcal{B}$-coordinates. It does the opposite: it takes $\\mathcal{B}$-coordinates as its input.`,
        check: `Rebuild the vector from the coordinates. $2(1, 1) + 1(1, -1) = (3, 1)$, as it should be, while $4(1, 1) + 2(1, -1) = (6, 2)$ is a different vector.` },
      { id: 'treating-shared-invariants-as-proof-of-similarity', name: `Treating shared invariants as proof of similarity`, errorAt: 0,
        what: `Two matrices turn out to have the same trace, determinant, rank and eigenvalues, and they are declared similar. These invariants are necessary for similarity, not sufficient.`,
        wrong: [`$I$ and $N = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ both have trace $2$, determinant $1$, rank $2$ and characteristic polynomial $(\\lambda - 1)^2$, so they are similar.`],
        right: [`For every invertible $P$,
$$P^{-1}IP = P^{-1}P = I$$`, `So the only matrix similar to $I$ is $I$ itself, and $N$ is not similar to $I$. $N$ is a defective matrix of the kind described in the section on when diagonalization fails.`],
        why: `The list of invariants is read in both directions, as something similar matrices share and as a test that proves similarity.`,
        check: `A differing invariant proves two matrices are not similar; matching invariants prove nothing. Here the eigenspaces differ: $N - I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has rank $1$, so the eigenspace of $N$ for $\\lambda = 1$ is one-dimensional, while for $I$ it is all of $\\mathbb{R}^2$.` },
      { id: 'blaming-the-repeated-eigenvalue', name: `Blaming the repeated eigenvalue`, errorAt: 0,
        what: `A repeated root of the characteristic polynomial is taken as the reason a matrix cannot be diagonalized.`,
        wrong: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ and $2I$ both have characteristic polynomial $(\\lambda - 2)^2$, so neither is diagonalizable.`],
        right: [`Compare the dimension of each eigenspace with the multiplicity. For $A$, $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has rank $1$, so the eigenspace has dimension $2 - 1 = 1 < 2$, and $A$ is not diagonalizable. For $2I$, $2I - 2I$ is the zero matrix, the eigenspace has dimension $2$, and $2I$ is diagonalizable; it is already diagonal, with $P = I$.`],
        why: `Distinct eigenvalues guarantee a diagonalization, and the converse is assumed without checking, as if a repeated eigenvalue prevented it.`,
        check: `For each repeated eigenvalue $\\lambda$, compute $n - \\text{rank}(A - \\lambda I)$ and compare it with the multiplicity of $\\lambda$.` },
      { id: 'transposing-before-normalizing', name: `Transposing before normalizing`, errorAt: 1,
        what: `For a symmetric matrix the eigenvectors are orthogonal, and $P^T$ is used in place of $P^{-1}$. But the eigenvectors were not scaled to length $1$, so $P$ is not an orthogonal matrix.`,
        wrong: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ has eigenvalues $3$ and $1$, with eigenvectors $(1, 1)$ and $(1, -1)$.`, `With $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$,
$$P^TAP$$
$$= \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 3 & 1 \\\\ 3 & -1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 6 & 0 \\\\ 0 & 2 \\end{pmatrix}$$`],
        right: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ has eigenvalues $3$ and $1$, with eigenvectors $(1, 1)$ and $(1, -1)$.`, `Divide each eigenvector by its length $\\sqrt{2}$.`, `$$Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix},$$
$$Q^TAQ = \\frac{1}{2}\\begin{pmatrix} 6 & 0 \\\\ 0 & 2 \\end{pmatrix}$$
$$= \\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix} = D$$`],
        why: `Perpendicular columns sound like enough for an orthogonal matrix, but an orthogonal matrix needs orthonormal columns, each of length $1$.`,
        check: `Compute $P^TP$. Here $P^TP = 2I$, not $I$, so $P^T = 2P^{-1}$, and $P^TAP$ comes out as $2D$.` },
      { id: 'swapping-p-and-its-inverse', name: `Swapping P and its inverse`, errorAt: 1,
        what: `The eigenvalues and eigenvectors are correct, but $P$, $D$ and $P^{-1}$ are multiplied in the wrong order, as $P^{-1}DP$ instead of $PDP^{-1}$.`,
        wrong: [`With $P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$,`, `$D = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$ and $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$ from the worked example,
$$P^{-1}DP$$
$$= \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 4 & -1 \\\\ -2 & 3 \\end{pmatrix}$$`],
        right: [`With $P = \\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$,`, `$PDP^{-1} = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix} = A$, as in the verification step of the worked example.`],
        why: `Both orders put $D$ between $P$ and $P^{-1}$, and the page uses both $A = PDP^{-1}$ and $D = P^{-1}AP$, which have the inverse on opposite sides.`,
        check: `Trace and determinant do not catch this, since the wrong matrix also has trace $7$ and determinant $10$. Check an eigenvector instead: $A(1, -2) = (2, -4) = 2(1, -2)$, while the wrong matrix sends $(1, -2)$ to $(6, -8)$.` },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the similarity relation" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: "The matrix of $T$ in basis $\\mathcal{C}$ is $A' = P^{-1}AP$" },
    steps: [
      { math: '$[T(\\mathbf{v})]_\\mathcal{B} = A[\\mathbf{v}]_\\mathcal{B}$', tag: 'start', why: 'The transformation in $\\mathcal{B}$-coordinates' },
      { math: '$[T(\\mathbf{v})]_\\mathcal{C} = P^{-1}[T(\\mathbf{v})]_\\mathcal{B}$', tag: 'convert', why: 'Convert to $\\mathcal{C}$-coordinates with $P^{-1} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$' },
      { math: '$= P^{-1}A[\\mathbf{v}]_\\mathcal{B}$', tag: 'apply A', why: 'Use the first line' },
      { math: '$= P^{-1}AP[\\mathbf{v}]_\\mathcal{C}$', tag: 'key step', key: true, why: 'Replace $[\\mathbf{v}]_\\mathcal{B}$ by $P[\\mathbf{v}]_\\mathcal{C}$' },
    ],
    conclusion: { text: "$A' = P^{-1}AP$", say: 'Since this holds for every $\\mathbf{v}$, the matrix of $T$ in basis $\\mathcal{C}$ is $P^{-1}AP$.' },
  };

return {
  props:{
    pageTheorems,
    proofStepsData,
    pitfallData,
    diagonalBeforeAfter,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj9Table,
    canonicalForms,
    faqQuestions,
    schemas,
    seoData: {
      title: "Change of Basis & Similarity | Learn Math Class",
      description: "Change of basis in linear algebra: coordinate conversion, similar matrices, similarity invariants, diagonalization as basis change, orthogonal similarity, and Jordan normal form.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations/basis-change",
      name: "Change of Basis and Similarity"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function BasisChangePage({ pageTheorems, proofStepsData, pitfallData,seoData, sectionsContent, introContent, obj4Table, obj9Table, canonicalForms, faqQuestions, schemas, demoUnits, diagonalBeforeAfter, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The same arrow can be described by different coordinates, depending on which basis vectors it is measured against.`,
        content: [
          `Take the basis $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ alongside the standard one.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `One vector, two coordinate lists — and both rebuild the same arrow.`,
        content: [
          ciTable('coordsTable'),
          `Moving from one list to the other takes a single matrix.`,
        ],
      },
      {
        id: 'agree',
        lead: `A matrix whose columns are the vectors of B converts B-coordinates into standard coordinates.`,
        content: [
          `Column $j$ of $P$ is the $\\mathcal{C}$-coordinate vector of the $j$-th basis vector of $\\mathcal{B}$. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P^{-1}$.`,
          `## Worked Example`,
          `In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of the $\\mathcal{B}$-basis vectors are just their components: $(1, 1)$ and $(1, -1)$. So`,
          `@academic[formula_callout:The Change-of-Basis Matrix
$$P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$]@`,
          `To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (5, 1)$: solve $P\\mathbf{c} = (5, 1)$. Using $P^{-1} = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, we get $\\mathbf{c} = (3, 2)$. So $\\mathbf{v} = 3(1, 1) + 2(1, -1)$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [change-of-basis matrix](!/linear-algebra/definitions#change_of_basis_matrix) $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts coordinates relative to a basis $\\mathcal{B}$ into coordinates relative to a basis $\\mathcal{C}$; its columns are the $\\mathcal{C}$-coordinates of the vectors of $\\mathcal{B}$.`,
        formula: [
          `If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ converts $\\mathcal{B}$-coordinates to $\\mathcal{C}$-coordinates:`,
          `@academic[formula_callout:Change of Basis Formula
$$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$
/linear-algebra/formulas#change_of_basis_formula]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So with $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$, $P\\,(3, 2) = (5, 1)$: the $\\mathcal{B}$-coordinates $(3, 2)$ become the standard coordinates $(5, 1)$.`,
      },
      {
        id: 'kind',
        lead: `The conversion runs both ways: P in one direction, its inverse in the other.`,
        content: [
          <div key={'unit-matrix'} dangerouslySetInnerHTML={{ __html: demoUnits.matrix }} />,
          `Its inverse is the dictionary read the other way, which is why change of basis always comes as a conjugating pair.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The direction of the conversion is easy to get backwards.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Converting in the wrong direction
Multiplying $P$ by the standard coordinates of $(3, 1)$ gives $(4, 2)$, but $4(1, 1) + 2(1, -1) = (6, 2)$, not $(3, 1)$. The $\\mathcal{B}$-coordinates come from $P^{-1}$: $P^{-1}(3, 1) = (2, 1)$.
[Read more](!#pitfall-converting-in-the-wrong-direction)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the similarity relation, what similarity preserves, diagonalization as a change of basis and when it fails, orthogonal similarity, a full worked example, why the choice of basis matters, a summary and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
          <Theorem key={'thm-transition-matrix-coordinates'} id="transition-matrix-coordinates" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-transition-matrix-unique'} id="transition-matrix-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-transition-matrix-inverse'} id="transition-matrix-inverse" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to change basis](!/linear-algebra/transformations/methods/change-of-basis) →@`,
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
            current={'/linear-algebra/transformations/basis-change'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-change-of-basis-formula'} id="change-of-basis-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-similar-iff-same-map'} id="similar-iff-same-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-similarity-relation-proof'}
            id="similarity-relation-proof"
            title="Deriving the similarity relation"
            source="/linear-algebra/transformations/basis-change"
            related={false}
            before={"The derivation above, one equality per line."}
            after={"The last line is where $P$ enters: the input arrives in $\\mathcal{C}$-coordinates and has to be converted before $A$ can act on it."}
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
          <Theorem key={'thm-similar-matrices-same-determinant'} id="similar-matrices-same-determinant" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-basis-change-properties-preserved-similarity-matrix'}
            id="basis-change-properties-preserved-similarity-matrix"
            title="Properties Preserved by Similarity"
            source="/linear-algebra/transformations/basis-change"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-diagonal'} dangerouslySetInnerHTML={{ __html: demoUnits.diagonal }} />,
          `When no such basis exists the matrix is defective, and the next section is about what can be done instead.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-diagonalizability-criterion'} id="diagonalizability-criterion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-spectral-theorem'} id="spectral-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="diagonalization-before-after"
            title="The worked example's matrix in its eigenvector basis"
            source="/linear-algebra/transformations/basis-change"
            before={"The matrix from the worked example, before and after the change to its eigenvector basis."}
            after={"D holds the eigenvalues 2 and 5; P converts eigenvector coordinates back to standard ones, and A = PDP⁻¹ recombines them."}
          >
            <BeforeAfter
              data={diagonalBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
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
            key={'feature-matrix-basis-change-why-basis-choice-matrix'}
            id="basis-change-why-basis-choice-matrix"
            title="Why Basis Choice Matters"
            source="/linear-algebra/transformations/basis-change"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `Every row below is the same operation — conjugate $A$ by some $P$ and see what comes out — and they are ordered by how much structure $A$ has to have for the result to be simple. The split is between the cases that reach a diagonal matrix and the cases that reach the closest thing available, which is where most matrices actually land.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="canonical-forms"
            title="How simple the matrix can be made"
            source="/linear-algebra/transformations/basis-change"
          >
            <IdentitySheet data={canonicalForms} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Read downward and the hypotheses weaken while the form degrades in step. Distinct eigenvalues give a diagonal matrix and are easy to check; symmetry gives a diagonal matrix and an orthogonal $P$, so the inverse is a transpose; matching multiplicities is the exact condition and is the one that actually has to be tested. Below that line no diagonal form exists, and the question changes from **how do I diagonalize this** to **what is the best I can do**.`,
          `The last two rows answer that differently and it is worth knowing which is used. The Jordan form is the more informative — the ones on its superdiagonal count precisely how many eigenvectors each eigenvalue is missing — but it is numerically unusable, since an arbitrarily small perturbation can change the block structure entirely. The Schur form gives up on diagonal blocks and settles for triangular, in exchange for a unitary $P$ and stability. Libraries compute Schur; textbooks prove Jordan.`,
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
            id="basis-change-pitfalls"
            title="Common pitfalls with change of basis"
            source="/linear-algebra/transformations/basis-change"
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
        title:`Change of Basis FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Change of Basis</h1>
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