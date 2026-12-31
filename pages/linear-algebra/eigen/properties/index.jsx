
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj8 aggregation, obj11 summary capstone)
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
//   "eigenvalue properties",
//   "eigenvector properties",
//   "trace eigenvalues sum",
//   "determinant eigenvalues product",
//   "algebraic multiplicity",
//   "geometric multiplicity",
//   "eigenvalues of inverse",
//   "eigenvalues of powers",
//   "eigenvalue shifting",
//   "eigenvalues of transpose",
//   "similar matrices eigenvalues",
//   "symmetric matrix eigenvalues",
//   "eigenvector independence",
//   "spectral properties"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — comparison: algebraic vs geometric multiplicity
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Attribute</th>
//       <th style="${tableHeaders.comparison}">Algebraic multiplicity m<sub>a</sub>(λ)</th>
//       <th style="${tableHeaders.comparison}">Geometric multiplicity m<sub>g</sub>(λ)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of times λ appears as a root of the characteristic polynomial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dimension of the eigenspace E<sub>λ</sub> = Null(A − λI)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ≤ m<sub>a</sub>(λ) ≤ n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ≤ m<sub>g</sub>(λ) ≤ m<sub>a</sub>(λ)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computed from</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factoring p(λ) = det(A − λI)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row reducing A − λI; counting free variables</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Diagonalizability test</td>
//       <td style="padding: 12px 15px; color: #34495e;">total Σ m<sub>a</sub>(λ) is always n</td>
//       <td style="padding: 12px 15px; color: #34495e;">A is diagonalizable ⟺ m<sub>g</sub>(λ) = m<sub>a</sub>(λ) for every λ</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation: special matrix types and their eigenvalue constraints
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix type</th>
//       <th style="${tableHeaders.aggregation}">Defining property</th>
//       <th style="${tableHeaders.aggregation}">Eigenvalue constraint</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal / triangular</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros above or below (or both) the main diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries (visible by inspection)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real symmetric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = A<sup>T</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all eigenvalues are real; eigenvectors for distinct λ are <a href="/linear-algebra/orthogonality" style="${linkStyle}">orthogonal</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real skew-symmetric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = −A<sup>T</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are zero or purely imaginary, in conjugate pairs ± bi</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>T</sup>A = I</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|λ| = 1; real eigenvalues are ±1; complex eigenvalues in conjugate pairs on the unit circle</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>2</sup> = A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ ∈ {0, 1}</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nilpotent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>k</sup> = 0 for some positive integer k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all eigenvalues equal zero</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Involutory</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>2</sup> = I</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ ∈ {+1, −1}</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Positive definite (symmetric)</td>
//       <td style="padding: 12px 15px; color: #34495e;">x<sup>T</sup>A x &gt; 0 for every nonzero x, with A symmetric</td>
//       <td style="padding: 12px 15px; color: #34495e;">all eigenvalues strictly positive</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: quantities and operations vs eigenvalues
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Quantity / Operation on A</th>
//       <th style="${tableHeaders.summary}">Eigenvalue relationship</th>
//       <th style="${tableHeaders.summary}">Eigenvector behavior</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trace tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(A) = λ₁ + λ₂ + ⋯ + λₙ (with algebraic multiplicity)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Determinant det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = λ₁ · λ₂ ⋯ λₙ; A invertible ⟺ no λᵢ = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse A<sup>−1</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become 1 / λᵢ (requires A invertible)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose A<sup>T</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same eigenvalues λᵢ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generally different — these are the left eigenvectors of A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power A<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become λᵢ<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial q(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become q(λᵢ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shift A + cI</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become λᵢ + c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiple cA</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become c · λᵢ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Similar P<sup>−1</sup>AP</td>
//       <td style="padding: 12px 15px; color: #34495e;">same eigenvalues λᵢ (with same algebraic and geometric multiplicities)</td>
//       <td style="padding: 12px 15px; color: #34495e;">transformed by P<sup>−1</sup></td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Trace and Eigenvalues`,
// //     content: `The [trace](!/linear-algebra/matrix/trace) of $A$ equals the sum of its eigenvalues, counted with algebraic multiplicity:

// // $$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$

// // This follows from the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The coefficient of $\\lambda^{n-1}$ in $p(\\lambda) = \\det(A - \\lambda I)$ is $(-1)^{n-1}\\text{tr}(A)$, and by Vieta's formulas, the sum of the roots of a degree-$n$ polynomial equals (up to sign) the coefficient of the $(n-1)$-th power term.

// // The trace provides a quick consistency check. A $3 \\times 3$ matrix with diagonal entries $7, -2, 4$ has trace $9$. If the eigenvalues are computed as $5, 3, 1$, the sum is $9$ — consistent. If the sum does not match the trace, a computation error has occurred.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Determinant and Eigenvalues`,
// //     content: `The [determinant](!/linear-algebra/determinants) of $A$ equals the product of its eigenvalues:

// // $$\\det(A) = \\lambda_1 \\cdot \\lambda_2 \\cdots \\lambda_n$$

// // This follows from evaluating the characteristic polynomial at $\\lambda = 0$: $p(0) = \\det(A - 0 \\cdot I) = \\det(A)$, and since the roots of $p$ are $\\lambda_1, \\dots, \\lambda_n$, the constant term is (up to sign) their product.

// // The most immediate consequence is that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero. A single vanishing eigenvalue makes the product zero, collapsing the determinant and rendering $A$ singular. Conversely, all eigenvalues nonzero means $\\det(A) \\neq 0$ and $A$ is invertible.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Algebraic and Geometric Multiplicity`,
// //     content: `Every eigenvalue $\\lambda$ has two multiplicity measures. The algebraic multiplicity $m_a(\\lambda)$ is the number of times $\\lambda$ appears as a root of the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The geometric multiplicity $m_g(\\lambda)$ is the [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$.

// // These two numbers always satisfy

// // $$1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$$

// // The geometric multiplicity is at least $1$ because the eigenspace must contain at least one nonzero eigenvector. It cannot exceed the algebraic multiplicity — a fact whose proof requires the Jordan normal form or the theory of invariant subspaces.

// // When $m_g = m_a$ for every eigenvalue, the matrix is [diagonalizable](!/linear-algebra/eigen/diagonalization) — there are enough independent eigenvectors to form a [basis](!/linear-algebra/vector-spaces). When $m_g < m_a$ for any eigenvalue, the matrix is defective and cannot be diagonalized.

// // For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, the eigenvalue $\\lambda = 2$ has $m_a = 2$ but $m_g = 1$ (the eigenspace is one-dimensional, spanned by $(1, 0)$). This matrix is not diagonalizable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Eigenvalues of the Inverse`,
// //     content: `If $\\lambda$ is an eigenvalue of an invertible matrix $A$ with eigenvector $\\mathbf{v}$, then $1/\\lambda$ is an eigenvalue of $A^{-1}$ with the same eigenvector.

// // The proof is one line: $A\\mathbf{v} = \\lambda\\mathbf{v}$ implies $\\mathbf{v} = \\lambda A^{-1}\\mathbf{v}$, so $A^{-1}\\mathbf{v} = (1/\\lambda)\\mathbf{v}$.

// // The eigenvalues of $A^{-1}$ are the reciprocals of the eigenvalues of $A$, and the eigenvectors are unchanged. This requires $\\lambda \\neq 0$, which is guaranteed by the invertibility of $A$.

// // If $A$ has eigenvalues $2, -3, 5$, then $A^{-1}$ has eigenvalues $1/2, -1/3, 1/5$. The [trace](!/linear-algebra/matrix/trace) of $A^{-1}$ is $1/2 - 1/3 + 1/5 = 11/30$, and $\\det(A^{-1}) = 1/(2 \\cdot (-3) \\cdot 5) = -1/30$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Eigenvalues of Powers and Polynomials`,
// //     content: `If $A\\mathbf{v} = \\lambda\\mathbf{v}$, then $A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$ for every positive integer $k$. The proof is induction: $A^{k+1}\\mathbf{v} = A(A^k\\mathbf{v}) = A(\\lambda^k\\mathbf{v}) = \\lambda^k A\\mathbf{v} = \\lambda^{k+1}\\mathbf{v}$.

// // The eigenvectors are preserved; only the eigenvalues change by raising to the $k$-th power.

// // More generally, if $q(\\lambda) = c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m$ is any polynomial, then $q(A)$ has eigenvalues $q(\\lambda_i)$ with the same eigenvectors:

// // $$q(A)\\mathbf{v} = (c_0 I + c_1 A + \\cdots + c_m A^m)\\mathbf{v} = (c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$

// // If $A$ has eigenvalue $3$, then $2A^2 - A + 4I$ has eigenvalue $2(9) - 3 + 4 = 19$ for the same eigenvector.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Eigenvalue Shifting`,
// //     content: `Adding a scalar multiple of the identity to $A$ shifts every eigenvalue by that scalar while leaving the eigenvectors unchanged.

// // If $A\\mathbf{v} = \\lambda\\mathbf{v}$, then $(A + cI)\\mathbf{v} = A\\mathbf{v} + c\\mathbf{v} = (\\lambda + c)\\mathbf{v}$.

// // The eigenvalues of $A + cI$ are $\\lambda_1 + c, \\lambda_2 + c, \\dots, \\lambda_n + c$. Scaling works similarly: $cA$ has eigenvalues $c\\lambda_1, c\\lambda_2, \\dots, c\\lambda_n$ with the same eigenvectors.

// // These operations are useful in practice. Adding $cI$ can shift all eigenvalues to be positive (making a matrix positive definite for numerical purposes), or shift a known eigenvalue to zero (making $A - \\lambda_0 I$ singular, which is exactly how the eigenvalue equation is set up).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Eigenvalues of the Transpose`,
// //     content: `A matrix $A$ and its [transpose](!/linear-algebra/matrix/operations) $A^T$ have the same eigenvalues. The characteristic polynomials are identical:

// // $$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$$

// // The second equality uses [transpose invariance](!/linear-algebra/determinants/properties) of the determinant.

// // The eigenvectors are generally different. If $\\mathbf{v}$ is a right eigenvector of $A$ ($A\\mathbf{v} = \\lambda\\mathbf{v}$), the corresponding left eigenvector $\\mathbf{w}$ satisfies $\\mathbf{w}^T A = \\lambda \\mathbf{w}^T$, which is the same as $A^T\\mathbf{w} = \\lambda\\mathbf{w}$. So the left eigenvectors of $A$ are the (right) eigenvectors of $A^T$. The eigenvalues match, but the directions are different.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Eigenvalues of Special Matrix Types`,
// //     content: `The structure of a matrix constrains which eigenvalues are possible.

// // [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices have their eigenvalues on the diagonal — immediately visible.

// // Real [symmetric](!/linear-algebra/matrix/types) matrices have all real eigenvalues, and eigenvectors for distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). This is the spectral theorem's prerequisite.

// // Real [skew-symmetric](!/linear-algebra/matrix/types) matrices have eigenvalues that are zero or purely imaginary — they come in conjugate pairs $\\pm bi$.

// // [Orthogonal](!/linear-algebra/matrix/types) matrices have eigenvalues on the unit circle: $|\\lambda| = 1$. For real orthogonal matrices, real eigenvalues are restricted to $\\pm 1$, and complex eigenvalues come in conjugate pairs of modulus $1$.

// // [Idempotent](!/linear-algebra/matrix/types) matrices ($A^2 = A$) have eigenvalues satisfying $\\lambda^2 = \\lambda$, so $\\lambda = 0$ or $\\lambda = 1$.

// // [Nilpotent](!/linear-algebra/matrix/types) matrices ($A^k = 0$) have all eigenvalues equal to zero.

// // [Involutory](!/linear-algebra/matrix/types) matrices ($A^2 = I$) have eigenvalues satisfying $\\lambda^2 = 1$, so $\\lambda = \\pm 1$.

// // Positive definite [symmetric](!/linear-algebra/matrix/types) matrices have all eigenvalues strictly positive.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Independence of Eigenvectors`,
// //     content: `Eigenvectors corresponding to distinct eigenvalues are always [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// // The proof proceeds by induction. For a single eigenvector, independence is trivial (one nonzero vector is independent). Suppose $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{k-1}\\}$ are independent eigenvectors with distinct eigenvalues. If $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$, multiply both sides by $A$ to get $c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$. Subtract $\\lambda_k$ times the original equation: $c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$. By the induction hypothesis, all coefficients $c_i(\\lambda_i - \\lambda_k) = 0$. Since the eigenvalues are distinct, $\\lambda_i - \\lambda_k \\neq 0$, forcing $c_i = 0$ for all $i < k$. Then the original equation gives $c_k\\mathbf{v}_k = \\mathbf{0}$, so $c_k = 0$.

// // The immediate consequence: a matrix with $n$ distinct eigenvalues has $n$ independent eigenvectors and is automatically [diagonalizable](!/linear-algebra/eigen/diagonalization). Distinctness of eigenvalues is a sufficient condition for diagonalizability, though not a necessary one.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Similar Matrices and Spectral Invariants`,
// //     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices share every spectral property: eigenvalues, algebraic multiplicities, geometric multiplicities, and the characteristic polynomial are all identical.

// // If $B = P^{-1}AP$ and $\\mathbf{v}$ is an eigenvector of $A$ with eigenvalue $\\lambda$, then $P^{-1}\\mathbf{v}$ is an eigenvector of $B$ with the same eigenvalue: $B(P^{-1}\\mathbf{v}) = P^{-1}AP(P^{-1}\\mathbf{v}) = P^{-1}A\\mathbf{v} = P^{-1}\\lambda\\mathbf{v} = \\lambda(P^{-1}\\mathbf{v})$.

// // The eigenvalues stay the same; the eigenvectors transform by $P^{-1}$. This is consistent with the interpretation that eigenvalues are properties of the [transformation](!/linear-algebra/transformations), not of the matrix. Changing the basis changes the matrix and the eigenvector coordinates, but the eigenvalues — the intrinsic scaling factors — are invariant.

// // The [trace](!/linear-algebra/matrix/trace), [determinant](!/linear-algebra/determinants), and [rank](!/linear-algebra/matrix/rank) are all derivable from the eigenvalues, so their invariance under similarity is a corollary of eigenvalue invariance.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Spectral Properties at a Glance`,
// //     content: `The trace, determinant, and the seven transformations of A introduced across this page all interact with the eigenvalue spectrum in predictable ways. The table below collects every relationship into a single reference card, pairing each quantity or operation with what happens to the eigenvalues and how the eigenvectors behave.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 7 callouts (obj3 multiplicity_inequality direct, obj4 eigenvalue_of_inverse inline-promote, obj5 eigenvalue_of_power + eigenvalue_of_polynomial inline-promote, obj6 eigenvalue_shift inline-promote, obj8 special_matrix_eigenvalue_restrictions prose-insert, obj9 independence_of_distinct_eigenvectors prose-insert)

// const sectionsContent = {
//   obj1: {
//     title: `Trace and Eigenvalues`,
//     content: `The [trace](!/linear-algebra/matrix/trace) of $A$ equals the sum of its eigenvalues, counted with algebraic multiplicity:

// $$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$

// This follows from the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The coefficient of $\\lambda^{n-1}$ in $p(\\lambda) = \\det(A - \\lambda I)$ is $(-1)^{n-1}\\text{tr}(A)$, and by Vieta&apos;s formulas, the sum of the roots of a degree-$n$ polynomial equals (up to sign) the coefficient of the $(n-1)$-th power term.

// The trace provides a quick consistency check. A $3 \\times 3$ matrix with diagonal entries $7, -2, 4$ has trace $9$. If the eigenvalues are computed as $5, 3, 1$, the sum is $9$ — consistent. If the sum does not match the trace, a computation error has occurred.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Determinant and Eigenvalues`,
//     content: `The [determinant](!/linear-algebra/determinants) of $A$ equals the product of its eigenvalues:

// $$\\det(A) = \\lambda_1 \\cdot \\lambda_2 \\cdots \\lambda_n$$

// This follows from evaluating the characteristic polynomial at $\\lambda = 0$: $p(0) = \\det(A - 0 \\cdot I) = \\det(A)$, and since the roots of $p$ are $\\lambda_1, \\dots, \\lambda_n$, the constant term is (up to sign) their product.

// The most immediate consequence is that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero. A single vanishing eigenvalue makes the product zero, collapsing the determinant and rendering $A$ singular. Conversely, all eigenvalues nonzero means $\\det(A) \\neq 0$ and $A$ is invertible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Algebraic and Geometric Multiplicity`,
//     content: `Every eigenvalue $\\lambda$ has two multiplicity measures. The algebraic multiplicity $m_a(\\lambda)$ is the number of times $\\lambda$ appears as a root of the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The geometric multiplicity $m_g(\\lambda)$ is the [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$.

// These two numbers always satisfy

// @academic[formula_callout:multiplicity_inequality|Multiplicity Inequality|$$1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$$]@
// @academic[formulas_link:/linear-algebra/formulas#multiplicity_inequality]@

// The geometric multiplicity is at least $1$ because the eigenspace must contain at least one nonzero eigenvector. It cannot exceed the algebraic multiplicity — a fact whose proof requires the Jordan normal form or the theory of invariant subspaces.

// When $m_g = m_a$ for every eigenvalue, the matrix is [diagonalizable](!/linear-algebra/eigen/diagonalization) — there are enough independent eigenvectors to form a [basis](!/linear-algebra/vector-spaces). When $m_g < m_a$ for any eigenvalue, the matrix is defective and cannot be diagonalized.

// For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, the eigenvalue $\\lambda = 2$ has $m_a = 2$ but $m_g = 1$ (the eigenspace is one-dimensional, spanned by $(1, 0)$). This matrix is not diagonalizable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Eigenvalues of the Inverse`,
//     content: `If $\\lambda$ is an eigenvalue of an invertible matrix $A$ with eigenvector $\\mathbf{v}$, then the eigenvector is preserved and the eigenvalue inverts:

// @academic[formula_callout:eigenvalue_of_inverse|Eigenvalue of Inverse|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^{-1}\\mathbf{v} = \\frac{1}{\\lambda}\\mathbf{v}$$]@
// @academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_inverse]@

// The proof is one line: $A\\mathbf{v} = \\lambda\\mathbf{v}$ implies $\\mathbf{v} = \\lambda A^{-1}\\mathbf{v}$, so $A^{-1}\\mathbf{v} = (1/\\lambda)\\mathbf{v}$.

// The eigenvalues of $A^{-1}$ are the reciprocals of the eigenvalues of $A$, and the eigenvectors are unchanged. This requires $\\lambda \\neq 0$, which is guaranteed by the invertibility of $A$.

// If $A$ has eigenvalues $2, -3, 5$, then $A^{-1}$ has eigenvalues $1/2, -1/3, 1/5$. The [trace](!/linear-algebra/matrix/trace) of $A^{-1}$ is $1/2 - 1/3 + 1/5 = 11/30$, and $\\det(A^{-1}) = 1/(2 \\cdot (-3) \\cdot 5) = -1/30$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Eigenvalues of Powers and Polynomials`,
//     content: `Powers of $A$ preserve the eigenvector and raise the eigenvalue:

// @academic[formula_callout:eigenvalue_of_power|Eigenvalue of Power|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$$]@
// @academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_power]@

// The proof is induction: $A^{k+1}\\mathbf{v} = A(A^k\\mathbf{v}) = A(\\lambda^k\\mathbf{v}) = \\lambda^k A\\mathbf{v} = \\lambda^{k+1}\\mathbf{v}$.

// The eigenvectors are preserved; only the eigenvalues change by raising to the $k$-th power.

// More generally, if $q(\\lambda) = c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m$ is any polynomial, then $q(A)$ has eigenvalues $q(\\lambda_i)$ with the same eigenvectors:

// @academic[formula_callout:eigenvalue_of_polynomial|Eigenvalue of Polynomial|$$q(A)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$]@
// @academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_polynomial]@

// This follows by expansion:

// $$q(A)\\mathbf{v} = (c_0 I + c_1 A + \\cdots + c_m A^m)\\mathbf{v} = (c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$

// If $A$ has eigenvalue $3$, then $2A^2 - A + 4I$ has eigenvalue $2(9) - 3 + 4 = 19$ for the same eigenvector.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Eigenvalue Shifting`,
//     content: `Adding a scalar multiple of the identity to $A$ shifts every eigenvalue by that scalar while leaving the eigenvectors unchanged:

// @academic[formula_callout:eigenvalue_shift|Eigenvalue Shift|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow (A + cI)\\mathbf{v} = (\\lambda + c)\\mathbf{v}$$]@
// @academic[formulas_link:/linear-algebra/formulas#eigenvalue_shift]@

// The proof: $(A + cI)\\mathbf{v} = A\\mathbf{v} + c\\mathbf{v} = \\lambda\\mathbf{v} + c\\mathbf{v} = (\\lambda + c)\\mathbf{v}$.

// The eigenvalues of $A + cI$ are $\\lambda_1 + c, \\lambda_2 + c, \\dots, \\lambda_n + c$. Scaling works similarly: $cA$ has eigenvalues $c\\lambda_1, c\\lambda_2, \\dots, c\\lambda_n$ with the same eigenvectors.

// These operations are useful in practice. Adding $cI$ can shift all eigenvalues to be positive (making a matrix positive definite for numerical purposes), or shift a known eigenvalue to zero (making $A - \\lambda_0 I$ singular, which is exactly how the eigenvalue equation is set up).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Eigenvalues of the Transpose`,
//     content: `A matrix $A$ and its [transpose](!/linear-algebra/matrix/operations) $A^T$ have the same eigenvalues. The characteristic polynomials are identical:

// $$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$$

// The second equality uses [transpose invariance](!/linear-algebra/determinants/properties) of the determinant.

// The eigenvectors are generally different. If $\\mathbf{v}$ is a right eigenvector of $A$ ($A\\mathbf{v} = \\lambda\\mathbf{v}$), the corresponding left eigenvector $\\mathbf{w}$ satisfies $\\mathbf{w}^T A = \\lambda \\mathbf{w}^T$, which is the same as $A^T\\mathbf{w} = \\lambda\\mathbf{w}$. So the left eigenvectors of $A$ are the (right) eigenvectors of $A^T$. The eigenvalues match, but the directions are different.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Eigenvalues of Special Matrix Types`,
//     content: `The structure of a matrix constrains which eigenvalues are possible:

// @academic[formula_callout:special_matrix_eigenvalue_restrictions|Special Matrix Eigenvalue Restrictions|$$\\begin{aligned} \\text{symmetric (real)}: \\;& \\lambda \\in \\mathbb{R} \\\\ \\text{skew-symmetric (real)}: \\;& \\lambda = 0 \\text{ or } \\lambda \\in i\\mathbb{R} \\\\ \\text{orthogonal}: \\;& |\\lambda| = 1 \\\\ \\text{idempotent}: \\;& \\lambda \\in \\{0, 1\\} \\\\ \\text{nilpotent}: \\;& \\lambda = 0 \\\\ \\text{involutory}: \\;& \\lambda \\in \\{-1, +1\\} \\\\ \\text{positive definite}: \\;& \\lambda > 0 \\end{aligned}$$]@
// @academic[formulas_link:/linear-algebra/formulas#special_matrix_eigenvalue_restrictions]@

// [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices have their eigenvalues on the diagonal — immediately visible.

// Real [symmetric](!/linear-algebra/matrix/types) matrices have all real eigenvalues, and eigenvectors for distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). This is the spectral theorem&apos;s prerequisite.

// Real [skew-symmetric](!/linear-algebra/matrix/types) matrices have eigenvalues that are zero or purely imaginary — they come in conjugate pairs $\\pm bi$.

// [Orthogonal](!/linear-algebra/matrix/types) matrices have eigenvalues on the unit circle: $|\\lambda| = 1$. For real orthogonal matrices, real eigenvalues are restricted to $\\pm 1$, and complex eigenvalues come in conjugate pairs of modulus $1$.

// [Idempotent](!/linear-algebra/matrix/types) matrices ($A^2 = A$) have eigenvalues satisfying $\\lambda^2 = \\lambda$, so $\\lambda = 0$ or $\\lambda = 1$.

// [Nilpotent](!/linear-algebra/matrix/types) matrices ($A^k = 0$) have all eigenvalues equal to zero.

// [Involutory](!/linear-algebra/matrix/types) matrices ($A^2 = I$) have eigenvalues satisfying $\\lambda^2 = 1$, so $\\lambda = \\pm 1$.

// Positive definite [symmetric](!/linear-algebra/matrix/types) matrices have all eigenvalues strictly positive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Independence of Eigenvectors`,
//     content: `Eigenvectors corresponding to distinct eigenvalues are always [linearly independent](!/linear-algebra/vector-spaces/linear-independence):

// @academic[formula_callout:independence_of_distinct_eigenvectors|Independence of Distinct Eigenvectors|$$\\lambda_1, \\ldots, \\lambda_k \\text{ distinct} \\Rightarrow \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\text{ linearly independent}$$]@
// @academic[formulas_link:/linear-algebra/formulas#independence_of_distinct_eigenvectors]@

// The proof proceeds by induction. For a single eigenvector, independence is trivial (one nonzero vector is independent). Suppose $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{k-1}\\}$ are independent eigenvectors with distinct eigenvalues. If $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$, multiply both sides by $A$ to get $c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$. Subtract $\\lambda_k$ times the original equation: $c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$. By the induction hypothesis, all coefficients $c_i(\\lambda_i - \\lambda_k) = 0$. Since the eigenvalues are distinct, $\\lambda_i - \\lambda_k \\neq 0$, forcing $c_i = 0$ for all $i < k$. Then the original equation gives $c_k\\mathbf{v}_k = \\mathbf{0}$, so $c_k = 0$.

// The immediate consequence: a matrix with $n$ distinct eigenvalues has $n$ independent eigenvectors and is automatically [diagonalizable](!/linear-algebra/eigen/diagonalization). Distinctness of eigenvalues is a sufficient condition for diagonalizability, though not a necessary one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Similar Matrices and Spectral Invariants`,
//     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices share every spectral property: eigenvalues, algebraic multiplicities, geometric multiplicities, and the characteristic polynomial are all identical.

// If $B = P^{-1}AP$ and $\\mathbf{v}$ is an eigenvector of $A$ with eigenvalue $\\lambda$, then $P^{-1}\\mathbf{v}$ is an eigenvector of $B$ with the same eigenvalue: $B(P^{-1}\\mathbf{v}) = P^{-1}AP(P^{-1}\\mathbf{v}) = P^{-1}A\\mathbf{v} = P^{-1}\\lambda\\mathbf{v} = \\lambda(P^{-1}\\mathbf{v})$.

// The eigenvalues stay the same; the eigenvectors transform by $P^{-1}$. This is consistent with the interpretation that eigenvalues are properties of the [transformation](!/linear-algebra/transformations), not of the matrix. Changing the basis changes the matrix and the eigenvector coordinates, but the eigenvalues — the intrinsic scaling factors — are invariant.

// The [trace](!/linear-algebra/matrix/trace), [determinant](!/linear-algebra/determinants), and [rank](!/linear-algebra/matrix/rank) are all derivable from the eigenvalues, so their invariance under similarity is a corollary of eigenvalue invariance.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Spectral Properties at a Glance`,
//     content: `The trace, determinant, and the seven transformations of A introduced across this page all interact with the eigenvalue spectrum in predictable ways. The table below collects every relationship into a single reference card, pairing each quantity or operation with what happens to the eigenvalues and how the eigenvectors behave.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// const introContent = {
//    id: "intro",
//   title: `How Eigenvalues Behave Under Matrix Operations`,
//   content: `Eigenvalues interact in predictable ways with the trace, determinant, transpose, inverse, powers, and special matrix structures. These relationships provide shortcuts for computing eigenvalues, constraints on what eigenvalues are possible for a given matrix type, and structural connections between the eigenvalue spectrum and the algebraic properties of the matrix.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "How is the trace related to eigenvalues?",
//     answer: "The trace equals the sum of all eigenvalues (with algebraic multiplicity): tr(A) = λ₁ + λ₂ + ... + λₙ. This follows from the characteristic polynomial coefficients and provides a quick consistency check when computing eigenvalues.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How is the determinant related to eigenvalues?",
//     answer: "The determinant equals the product of all eigenvalues: det(A) = λ₁·λ₂·...·λₙ. This means A is invertible iff no eigenvalue is zero. A single zero eigenvalue makes the determinant zero and the matrix singular.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the difference between algebraic and geometric multiplicity?",
//     answer: "Algebraic multiplicity is how many times λ appears as a root of the characteristic polynomial. Geometric multiplicity is the dimension of the eigenspace. Always: 1 ≤ geometric ≤ algebraic. When they differ, the matrix is not diagonalizable.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What are the eigenvalues of the inverse matrix?",
//     answer: "If λ is an eigenvalue of invertible A with eigenvector v, then 1/λ is an eigenvalue of A⁻¹ with the same eigenvector. The eigenvalues of A⁻¹ are the reciprocals of those of A.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What are the eigenvalues of A^k?",
//     answer: "If Av = λv, then Aᵏv = λᵏv. The eigenvalues of Aᵏ are the k-th powers of the eigenvalues of A, with the same eigenvectors. More generally, for polynomial q(A), the eigenvalues are q(λᵢ).",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What happens to eigenvalues when you add cI to a matrix?",
//     answer: "Adding cI shifts every eigenvalue by c: eigenvalues of A + cI are λ₁ + c, λ₂ + c, ..., λₙ + c. The eigenvectors remain unchanged. Similarly, cA has eigenvalues cλ₁, cλ₂, ..., cλₙ.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "Do A and A^T have the same eigenvalues?",
//     answer: "Yes. det(Aᵀ - λI) = det(A - λI) because determinant is transpose-invariant. The characteristic polynomials are identical, so eigenvalues match. However, the eigenvectors are generally different—eigenvectors of Aᵀ are left eigenvectors of A.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What eigenvalues do special matrices have?",
//     answer: "Symmetric: all real. Orthogonal: |λ| = 1. Idempotent (A² = A): λ = 0 or 1. Nilpotent (Aᵏ = 0): all λ = 0. Involutory (A² = I): λ = ±1. Positive definite symmetric: all λ > 0. Triangular/diagonal: eigenvalues on diagonal.",
//     sectionId: "8"
//   },
//   obj9: {
//     question: "Are eigenvectors of distinct eigenvalues independent?",
//     answer: "Yes, always. Eigenvectors corresponding to distinct eigenvalues are linearly independent. A matrix with n distinct eigenvalues automatically has n independent eigenvectors and is diagonalizable.",
//     sectionId: "9"
//   },
//   obj10: {
//     question: "Do similar matrices have the same eigenvalues?",
//     answer: "Yes. If B = P⁻¹AP, then A and B share eigenvalues, algebraic multiplicities, geometric multiplicities, and characteristic polynomial. Eigenvalues are properties of the transformation, not the matrix representation. Eigenvectors transform by P⁻¹.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Properties of Eigenvalues and Eigenvectors",
//     "description": "Learn eigenvalue properties: trace as sum, determinant as product, algebraic vs geometric multiplicity, eigenvalues of inverse/powers/transpose, special matrix types, and similarity invariance.",
//     "url": "https://www.learnmathclass.com/linear-algebra/eigen/properties",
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
//       "name": "Eigenvalue Properties"
//     },
//     "teaches": [
//       "Trace equals sum of eigenvalues",
//       "Determinant equals product of eigenvalues",
//       "Algebraic vs geometric multiplicity",
//       "Eigenvalues of inverse, powers, transpose",
//       "Eigenvalue shifting with cI",
//       "Special matrix eigenvalue constraints",
//       "Eigenvector independence theorem",
//       "Similarity invariance of spectrum"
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
//         "name": "Eigenvalues & Eigenvectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Properties of Eigenvalues and Eigenvectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen/properties"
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
//   props: {
//     sectionsContent,
//     introContent,
//     obj3Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Eigenvalue Properties: Trace, Determinant & More | Learn Math Class",
//       description: "Learn eigenvalue properties: trace as sum, determinant as product, algebraic vs geometric multiplicity, eigenvalues of inverse/powers/transpose, special matrix types, and similarity invariance.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/eigen/properties",
//       name: "Properties of Eigenvalues and Eigenvectors"
//     },
//   }
// }
//    }


// export default function EigenvaluePropertiesPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj8Table,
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
// ]

//   return (
//    <>
//  <Head>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Eigenvalue and Eigenvector</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj8 aggregation, obj11 summary capstone)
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
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import eigenVectorsDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/eigen-vectors/eigenVectorsDiagrams'
import powerIterationDiagrams from '@/app/components/linear-algebra copy/matrix/powerIterationDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laEigenNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-eigen'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The properties that tie eigenvalues to the rest of the matrix: the trace is their sum and the determinant their product, algebraic versus geometric multiplicity, the eigenvalues of the inverse, powers, polynomials, shifts and the transpose, and the eigenvalues of special matrices.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="24" rx="3" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="40" y="18" font-family="Georgia,serif" font-size="6.6" fill="#042C53" text-anchor="middle" font-style="italic">&#955;&#8321; + &#8230; + &#955;&#8345; = tr A</text><text x="40" y="28" font-family="Georgia,serif" font-size="6.6" fill="#042C53" text-anchor="middle" font-style="italic">&#955;&#8321; &#183; &#8230; &#183; &#955;&#8345; = det A</text><text x="40" y="48" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">A&#8315;&#185;: 1/&#955;     A&#7503;: &#955;&#7503;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">what eigenvalues tell you</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Eigenvalues of Special Matrix Types"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix type","features":[{"id":"c1","name":"Defining property","type":"text"},{"id":"c2","name":"Eigenvalue constraint","type":"text"}],"items":[{"id":"r1","name":"[Diagonal / triangular](!/linear-algebra/matrix/types)","values":{"c1":"zeros above or below (or both) the main diagonal","c2":"eigenvalues are the diagonal entries (visible by inspection)"}},{"id":"r2","name":"Real symmetric","values":{"c1":"A = A$^{T}$","c2":"all eigenvalues are real; eigenvectors for distinct λ are [orthogonal](!/linear-algebra/orthogonality)"}},{"id":"r3","name":"Real skew-symmetric","values":{"c1":"A = −A$^{T}$","c2":"eigenvalues are zero or purely imaginary, in conjugate pairs ± bi"}},{"id":"r4","name":"Orthogonal","values":{"c1":"A$^{T}$A = I","c2":"|λ| = 1; real eigenvalues are ±1; complex eigenvalues in conjugate pairs on the unit circle"}},{"id":"r5","name":"Idempotent","values":{"c1":"A² = A","c2":"λ ∈ {0, 1}"}},{"id":"r6","name":"Nilpotent","values":{"c1":"Aᵏ = 0 for some positive integer k","c2":"all eigenvalues equal zero"}},{"id":"r7","name":"Involutory","values":{"c1":"A² = I","c2":"λ ∈ {+1, −1}"}},{"id":"r8","name":"Positive definite (symmetric)","values":{"c1":"x$^{T}$A x > 0 for every nonzero x, with A symmetric","c2":"all eigenvalues strictly positive"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Summary: Spectral Properties at a Glance"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"Algebraic multiplicity mₐ(λ)","type":"text"},{"id":"c2","name":"Geometric multiplicity m$_{g}$(λ)","type":"text"}],"items":[{"id":"r1","name":"Definition","values":{"c1":"number of times λ appears as a root of the characteristic polynomial","c2":"dimension of the eigenspace E$_{λ}$ = Null(A − λI)"}},{"id":"r2","name":"Range","values":{"c1":"1 ≤ mₐ(λ) ≤ n","c2":"1 ≤ m$_{g}$(λ) ≤ mₐ(λ)"}},{"id":"r3","name":"Computed from","values":{"c1":"factoring p(λ) = det(A − λI)","c2":"row reducing A − λI; counting free variables"}},{"id":"r4","name":"Diagonalizability test","values":{"c1":"total Σ mₐ(λ) is always n","c2":"A is diagonalizable ⟺ m$_{g}$(λ) = mₐ(λ) for every λ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Eigenvalue methods", items: [
      { skill: "Find a basis for an eigenspace", href: "/linear-algebra/eigen/methods/eigenspace-basis", desc: "Row reduce $A - \\lambda I$, write the null space in parametric form and take one vector per free variable.", level: "composite" },
      { skill: "Check if a matrix is diagonalizable", href: "/linear-algebra/eigen/methods/diagonalizability-check", desc: "Compare algebraic and geometric multiplicity for every eigenvalue; $n$ distinct eigenvalues settle it at once.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/eigen/methods", label: "All eigenvalue methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/eigen/properties')
const keyWords = [
  "eigenvalue properties",
  "eigenvector properties",
  "trace eigenvalues sum",
  "determinant eigenvalues product",
  "algebraic multiplicity",
  "geometric multiplicity",
  "eigenvalues of inverse",
  "eigenvalues of powers",
  "eigenvalue shifting",
  "eigenvalues of transpose",
  "similar matrices eigenvalues",
  "symmetric matrix eigenvalues",
  "eigenvector independence",
  "spectral properties"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — comparison: algebraic vs geometric multiplicity
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">Algebraic multiplicity m<sub>a</sub>(λ)</th>
      <th style="${tableHeaders.comparison}">Geometric multiplicity m<sub>g</sub>(λ)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of times λ appears as a root of the characteristic polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dimension of the eigenspace E<sub>λ</sub> = Null(A − λI)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ≤ m<sub>a</sub>(λ) ≤ n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ≤ m<sub>g</sub>(λ) ≤ m<sub>a</sub>(λ)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computed from</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factoring p(λ) = det(A − λI)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row reducing A − λI; counting free variables</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Diagonalizability test</td>
      <td style="padding: 12px 15px; color: #34495e;">total Σ m<sub>a</sub>(λ) is always n</td>
      <td style="padding: 12px 15px; color: #34495e;">A is diagonalizable ⟺ m<sub>g</sub>(λ) = m<sub>a</sub>(λ) for every λ</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: special matrix types and their eigenvalue constraints
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix type</th>
      <th style="${tableHeaders.aggregation}">Defining property</th>
      <th style="${tableHeaders.aggregation}">Eigenvalue constraint</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal / triangular</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros above or below (or both) the main diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries (visible by inspection)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = A<sup>T</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all eigenvalues are real; eigenvectors for distinct λ are <a href="/linear-algebra/orthogonality" style="${linkStyle}">orthogonal</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real skew-symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = −A<sup>T</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are zero or purely imaginary, in conjugate pairs ± bi</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>T</sup>A = I</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|λ| = 1; real eigenvalues are ±1; complex eigenvalues in conjugate pairs on the unit circle</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>2</sup> = A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ ∈ {0, 1}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nilpotent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>k</sup> = 0 for some positive integer k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all eigenvalues equal zero</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Involutory</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>2</sup> = I</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ ∈ {+1, −1}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Positive definite (symmetric)</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>T</sup>A x &gt; 0 for every nonzero x, with A symmetric</td>
      <td style="padding: 12px 15px; color: #34495e;">all eigenvalues strictly positive</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: quantities and operations vs eigenvalues
// obj11 — what each operation does to the spectrum, and whether eigenvectors survive
const spectralProperties = {
  kicker: 'Eigen \u00B7 summary',
  title: 'Spectral properties at a glance',
  tallyLabel: 'operations',
  intro: 'Nine operations, each linked to the section that derives it. The column worth watching is whether the eigenvectors survive \u2014 most operations move the eigenvalues while leaving the directions fixed, and the two exceptions are the informative ones.',
  footnote: 'The pattern: anything built from $A$ by polynomials, inversion or shifting keeps the eigenvectors and transforms the eigenvalues by the same rule. Transposition and similarity are the exceptions \u2014 they preserve the spectrum but change or relabel the directions, which is exactly why [diagonalization](!/linear-algebra/eigen/diagonalization) is a statement about a basis rather than about numbers. The [matrix diagonalization visualizer](!/linear-algebra/visual-tools/matrix-diagonalization) builds that basis step by step.',
  laws: [
    {
      name: 'Trace',
      anchor: '#1',
      statement: '$\\operatorname{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$',
      verdict: 'conditional',
      holdsWhen: 'eigenvalues counted with algebraic multiplicity, over $\\mathbb{C}$',
      note: 'Spectral information read off the diagonal without solving anything. Over $\\mathbb{R}$ the sum can appear to fail because some eigenvalues live in $\\mathbb{C}$ \u2014 a rotation has trace $2\\cos\\theta$ and no real eigenvalues at all. See [trace properties](!/linear-algebra/matrix/trace).',
    },
    {
      name: 'Determinant',
      anchor: '#2',
      statement: '$\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$',
      verdict: 'conditional',
      holdsWhen: 'with algebraic multiplicity, over $\\mathbb{C}$',
      note: 'The product rather than the sum. It gives the invertibility criterion directly: $A$ is [invertible](!/linear-algebra/matrix/inverse) exactly when no eigenvalue is zero, since a single zero factor kills the whole product.',
    },
    {
      name: 'Inverse',
      anchor: '#4',
      statement: '$A^{-1}$ has eigenvalues $1/\\lambda_i$',
      verdict: 'conditional',
      holdsWhen: '$A$ invertible \u2014 no $\\lambda_i = 0$',
      note: 'Eigenvectors unchanged. From $A\\mathbf{v} = \\lambda\\mathbf{v}$, multiply both sides by $A^{-1}/\\lambda$ and the same $\\mathbf{v}$ comes back with the reciprocal. The condition is not a technicality: a zero eigenvalue is precisely what makes the inverse fail to exist.',
    },
    {
      name: 'Powers',
      anchor: '#5',
      statement: '$A^k$ has eigenvalues $\\lambda_i^k$',
      verdict: 'holds',
      requires: '$k$ a positive integer',
      note: 'Eigenvectors unchanged. Apply $A$ repeatedly to $\\mathbf{v}$ and each pass multiplies by $\\lambda$ again. This is why $|\\lambda| < 1$ means $A^k \\to O$ and $|\\lambda| > 1$ means it blows up \u2014 the whole of iterative stability sits in this line.',
    },
    {
      name: 'Polynomials',
      anchor: '#5',
      statement: '$q(A)$ has eigenvalues $q(\\lambda_i)$',
      verdict: 'holds',
      requires: 'any polynomial $q$',
      note: 'Eigenvectors unchanged. Generalises the two entries above \u2014 powers and shifts are both special cases. It is also what makes the Cayley\u2013Hamilton theorem believable: the characteristic polynomial sends every eigenvalue to zero.',
    },
    {
      name: 'Shift',
      anchor: '#6',
      statement: '$A + cI$ has eigenvalues $\\lambda_i + c$',
      verdict: 'holds',
      requires: 'any scalar $c$',
      note: 'Eigenvectors unchanged. Adding a multiple of the identity slides the whole spectrum along the number line, leaving the directions alone \u2014 which is what makes shifted power iteration and the shifted QR algorithm work.',
    },
    {
      name: 'Scalar multiple',
      anchor: '#6',
      statement: '$cA$ has eigenvalues $c\\lambda_i$',
      verdict: 'holds',
      requires: 'any scalar $c$',
      note: 'Eigenvectors unchanged. Contrast the shift directly above: scaling stretches the spectrum about zero, shifting translates it. Neither disturbs the eigenvectors.',
    },
    {
      name: 'Transpose',
      anchor: '#7',
      statement: '$A^{\\mathsf{T}}$ has the same eigenvalues as $A$',
      verdict: 'conditional',
      verdictLabel: 'Eigenvectors differ',
      holdsWhen: 'always for the eigenvalues',
      failsWhen: 'for the eigenvectors \u2014 generally different',
      commonError: 'assuming the eigenvectors carry over because the eigenvalues do',
      excerpt: 'Same characteristic polynomial, since det(Aᵀ − λI) = det(A − λI).',
      note: 'Same characteristic polynomial, since $\\det(A^{\\mathsf{T}} - \\lambda I) = \\det(A - \\lambda I)$. But the eigenvectors of $A^{\\mathsf{T}}$ are the **left** eigenvectors of $A$, a different set. One of only two entries here where the spectrum survives and the directions do not.',
      witness: {
        label: 'Witness',
        lines: [
          'A = [[1, 1], [0, 2]]   \u2014 eigenvalues 1, 2',
          'eigenvector for \u03BB=1:   A \u2192 (1, 0),   A\u1D40 \u2192 (1, \u22121)',
        ],
      },
    },
    {
      name: 'Similarity',
      anchor: '#10',
      statement: '$P^{-1}AP$ has the same eigenvalues, multiplicities included',
      verdict: 'conditional',
      verdictLabel: 'Eigenvectors map',
      holdsWhen: '$P$ invertible',
      note: 'Both algebraic and geometric multiplicities are preserved, so the entire spectral picture is basis-independent. The eigenvectors are not lost but relabelled: $\\mathbf{v}$ becomes $P^{-1}\\mathbf{v}$. That is the whole content of similarity \u2014 the same transformation, described from a different basis.',
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Trace and Eigenvalues`,
//     content: `The [trace](!/linear-algebra/matrix/trace) of $A$ equals the sum of its eigenvalues, counted with algebraic multiplicity:

// $$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$

// This follows from the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The coefficient of $\\lambda^{n-1}$ in $p(\\lambda) = \\det(A - \\lambda I)$ is $(-1)^{n-1}\\text{tr}(A)$, and by Vieta's formulas, the sum of the roots of a degree-$n$ polynomial equals (up to sign) the coefficient of the $(n-1)$-th power term.

// The trace provides a quick consistency check. A $3 \\times 3$ matrix with diagonal entries $7, -2, 4$ has trace $9$. If the eigenvalues are computed as $5, 3, 1$, the sum is $9$ — consistent. If the sum does not match the trace, a computation error has occurred.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Determinant and Eigenvalues`,
//     content: `The [determinant](!/linear-algebra/determinants) of $A$ equals the product of its eigenvalues:

// $$\\det(A) = \\lambda_1 \\cdot \\lambda_2 \\cdots \\lambda_n$$

// This follows from evaluating the characteristic polynomial at $\\lambda = 0$: $p(0) = \\det(A - 0 \\cdot I) = \\det(A)$, and since the roots of $p$ are $\\lambda_1, \\dots, \\lambda_n$, the constant term is (up to sign) their product.

// The most immediate consequence is that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero. A single vanishing eigenvalue makes the product zero, collapsing the determinant and rendering $A$ singular. Conversely, all eigenvalues nonzero means $\\det(A) \\neq 0$ and $A$ is invertible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Algebraic and Geometric Multiplicity`,
//     content: `Every eigenvalue $\\lambda$ has two multiplicity measures. The algebraic multiplicity $m_a(\\lambda)$ is the number of times $\\lambda$ appears as a root of the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The geometric multiplicity $m_g(\\lambda)$ is the [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$.

// These two numbers always satisfy

// $$1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$$

// The geometric multiplicity is at least $1$ because the eigenspace must contain at least one nonzero eigenvector. It cannot exceed the algebraic multiplicity — a fact whose proof requires the Jordan normal form or the theory of invariant subspaces.

// When $m_g = m_a$ for every eigenvalue, the matrix is [diagonalizable](!/linear-algebra/eigen/diagonalization) — there are enough independent eigenvectors to form a [basis](!/linear-algebra/vector-spaces). When $m_g < m_a$ for any eigenvalue, the matrix is defective and cannot be diagonalized.

// For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, the eigenvalue $\\lambda = 2$ has $m_a = 2$ but $m_g = 1$ (the eigenspace is one-dimensional, spanned by $(1, 0)$). This matrix is not diagonalizable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Eigenvalues of the Inverse`,
//     content: `If $\\lambda$ is an eigenvalue of an invertible matrix $A$ with eigenvector $\\mathbf{v}$, then $1/\\lambda$ is an eigenvalue of $A^{-1}$ with the same eigenvector.

// The proof is one line: $A\\mathbf{v} = \\lambda\\mathbf{v}$ implies $\\mathbf{v} = \\lambda A^{-1}\\mathbf{v}$, so $A^{-1}\\mathbf{v} = (1/\\lambda)\\mathbf{v}$.

// The eigenvalues of $A^{-1}$ are the reciprocals of the eigenvalues of $A$, and the eigenvectors are unchanged. This requires $\\lambda \\neq 0$, which is guaranteed by the invertibility of $A$.

// If $A$ has eigenvalues $2, -3, 5$, then $A^{-1}$ has eigenvalues $1/2, -1/3, 1/5$. The [trace](!/linear-algebra/matrix/trace) of $A^{-1}$ is $1/2 - 1/3 + 1/5 = 11/30$, and $\\det(A^{-1}) = 1/(2 \\cdot (-3) \\cdot 5) = -1/30$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Eigenvalues of Powers and Polynomials`,
//     content: `If $A\\mathbf{v} = \\lambda\\mathbf{v}$, then $A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$ for every positive integer $k$. The proof is induction: $A^{k+1}\\mathbf{v} = A(A^k\\mathbf{v}) = A(\\lambda^k\\mathbf{v}) = \\lambda^k A\\mathbf{v} = \\lambda^{k+1}\\mathbf{v}$.

// The eigenvectors are preserved; only the eigenvalues change by raising to the $k$-th power.

// More generally, if $q(\\lambda) = c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m$ is any polynomial, then $q(A)$ has eigenvalues $q(\\lambda_i)$ with the same eigenvectors:

// $$q(A)\\mathbf{v} = (c_0 I + c_1 A + \\cdots + c_m A^m)\\mathbf{v} = (c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$

// If $A$ has eigenvalue $3$, then $2A^2 - A + 4I$ has eigenvalue $2(9) - 3 + 4 = 19$ for the same eigenvector.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Eigenvalue Shifting`,
//     content: `Adding a scalar multiple of the identity to $A$ shifts every eigenvalue by that scalar while leaving the eigenvectors unchanged.

// If $A\\mathbf{v} = \\lambda\\mathbf{v}$, then $(A + cI)\\mathbf{v} = A\\mathbf{v} + c\\mathbf{v} = (\\lambda + c)\\mathbf{v}$.

// The eigenvalues of $A + cI$ are $\\lambda_1 + c, \\lambda_2 + c, \\dots, \\lambda_n + c$. Scaling works similarly: $cA$ has eigenvalues $c\\lambda_1, c\\lambda_2, \\dots, c\\lambda_n$ with the same eigenvectors.

// These operations are useful in practice. Adding $cI$ can shift all eigenvalues to be positive (making a matrix positive definite for numerical purposes), or shift a known eigenvalue to zero (making $A - \\lambda_0 I$ singular, which is exactly how the eigenvalue equation is set up).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Eigenvalues of the Transpose`,
//     content: `A matrix $A$ and its [transpose](!/linear-algebra/matrix/operations) $A^T$ have the same eigenvalues. The characteristic polynomials are identical:

// $$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$$

// The second equality uses [transpose invariance](!/linear-algebra/determinants/properties) of the determinant.

// The eigenvectors are generally different. If $\\mathbf{v}$ is a right eigenvector of $A$ ($A\\mathbf{v} = \\lambda\\mathbf{v}$), the corresponding left eigenvector $\\mathbf{w}$ satisfies $\\mathbf{w}^T A = \\lambda \\mathbf{w}^T$, which is the same as $A^T\\mathbf{w} = \\lambda\\mathbf{w}$. So the left eigenvectors of $A$ are the (right) eigenvectors of $A^T$. The eigenvalues match, but the directions are different.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Eigenvalues of Special Matrix Types`,
//     content: `The structure of a matrix constrains which eigenvalues are possible.

// [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices have their eigenvalues on the diagonal — immediately visible.

// Real [symmetric](!/linear-algebra/matrix/types) matrices have all real eigenvalues, and eigenvectors for distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). This is the spectral theorem's prerequisite.

// Real [skew-symmetric](!/linear-algebra/matrix/types) matrices have eigenvalues that are zero or purely imaginary — they come in conjugate pairs $\\pm bi$.

// [Orthogonal](!/linear-algebra/matrix/types) matrices have eigenvalues on the unit circle: $|\\lambda| = 1$. For real orthogonal matrices, real eigenvalues are restricted to $\\pm 1$, and complex eigenvalues come in conjugate pairs of modulus $1$.

// [Idempotent](!/linear-algebra/matrix/types) matrices ($A^2 = A$) have eigenvalues satisfying $\\lambda^2 = \\lambda$, so $\\lambda = 0$ or $\\lambda = 1$.

// [Nilpotent](!/linear-algebra/matrix/types) matrices ($A^k = 0$) have all eigenvalues equal to zero.

// [Involutory](!/linear-algebra/matrix/types) matrices ($A^2 = I$) have eigenvalues satisfying $\\lambda^2 = 1$, so $\\lambda = \\pm 1$.

// Positive definite [symmetric](!/linear-algebra/matrix/types) matrices have all eigenvalues strictly positive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Independence of Eigenvectors`,
//     content: `Eigenvectors corresponding to distinct eigenvalues are always [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// The proof proceeds by induction. For a single eigenvector, independence is trivial (one nonzero vector is independent). Suppose $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{k-1}\\}$ are independent eigenvectors with distinct eigenvalues. If $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$, multiply both sides by $A$ to get $c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$. Subtract $\\lambda_k$ times the original equation: $c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$. By the induction hypothesis, all coefficients $c_i(\\lambda_i - \\lambda_k) = 0$. Since the eigenvalues are distinct, $\\lambda_i - \\lambda_k \\neq 0$, forcing $c_i = 0$ for all $i < k$. Then the original equation gives $c_k\\mathbf{v}_k = \\mathbf{0}$, so $c_k = 0$.

// The immediate consequence: a matrix with $n$ distinct eigenvalues has $n$ independent eigenvectors and is automatically [diagonalizable](!/linear-algebra/eigen/diagonalization). Distinctness of eigenvalues is a sufficient condition for diagonalizability, though not a necessary one.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Similar Matrices and Spectral Invariants`,
//     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices share every spectral property: eigenvalues, algebraic multiplicities, geometric multiplicities, and the characteristic polynomial are all identical.

// If $B = P^{-1}AP$ and $\\mathbf{v}$ is an eigenvector of $A$ with eigenvalue $\\lambda$, then $P^{-1}\\mathbf{v}$ is an eigenvector of $B$ with the same eigenvalue: $B(P^{-1}\\mathbf{v}) = P^{-1}AP(P^{-1}\\mathbf{v}) = P^{-1}A\\mathbf{v} = P^{-1}\\lambda\\mathbf{v} = \\lambda(P^{-1}\\mathbf{v})$.

// The eigenvalues stay the same; the eigenvectors transform by $P^{-1}$. This is consistent with the interpretation that eigenvalues are properties of the [transformation](!/linear-algebra/transformations), not of the matrix. Changing the basis changes the matrix and the eigenvector coordinates, but the eigenvalues — the intrinsic scaling factors — are invariant.

// The [trace](!/linear-algebra/matrix/trace), [determinant](!/linear-algebra/determinants), and [rank](!/linear-algebra/matrix/rank) are all derivable from the eigenvalues, so their invariance under similarity is a corollary of eigenvalue invariance.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Spectral Properties at a Glance`,
//     content: `The trace, determinant, and the seven transformations of A introduced across this page all interact with the eigenvalue spectrum in predictable ways. The table below collects every relationship into a single reference card, pairing each quantity or operation with what happens to the eigenvalues and how the eigenvectors behave.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 7 callouts (obj3 multiplicity_inequality direct, obj4 eigenvalue_of_inverse inline-promote, obj5 eigenvalue_of_power + eigenvalue_of_polynomial inline-promote, obj6 eigenvalue_shift inline-promote, obj8 special_matrix_eigenvalue_restrictions prose-insert, obj9 independence_of_distinct_eigenvectors prose-insert)

// Concept introduction (section 3, "Algebraic and Geometric Multiplicity") —
// template D, comparison. Running instance: 2I against the Jordan block with
// eigenvalue 2, same characteristic polynomial, different eigenspaces. Old
// obj3 text is kept in sectionsContent.obj3, unused; its five passages, the
// formula box and link, obj3Table, the defective demo frame and its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTwoMatricesTable = ciTableOpen(['matrix', 'characteristic polynomial', 'eigenvectors for λ = 2', 'their dimension']) +
  ciRow(['(2 0; 0 2)', '(λ − 2)²', 'every nonzero vector of the plane', '2']) +
  ciRow(['(2 1; 0 2)', '(λ − 2)²', 'only multiples of (1, 0)', '1'], { shade: true, last: true, color: '#a4243b', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Trace and Eigenvalues`,
    content: `The [trace](!/linear-algebra/matrix/trace) of $A$ [equals the sum of its eigenvalues](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-trace-sum), counted with algebraic multiplicity:

@academic[formula_callout:Trace and Eigenvalues
$$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$]@

This follows from the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The coefficient of $\\lambda^{n-1}$ in $p(\\lambda) = \\det(A - \\lambda I)$ is $(-1)^{n-1}\\text{tr}(A)$, and by Vieta&apos;s formulas, the sum of the roots of a degree-$n$ polynomial equals (up to sign) the coefficient of the $(n-1)$-th power term.

@academic[pitfall,aside:true,width:35%:Reading eigenvalues off the diagonal
Taking the diagonal entries $1, 3$ of $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ as its eigenvalues passes the trace test, $1 + 3 = 4$, but their product $3$ is not $\\det(A) = -5$. The eigenvalues are $5$ and $-1$.
[Read more](!#pitfall-reading-eigenvalues-off-the-diagonal)]@

The trace provides [a quick consistency check](https://calculatematrix.com/matrix-calculators/eigenvalues#properties). A $3 \\times 3$ matrix with diagonal entries $7, -2, 4$ has trace $9$. If the eigenvalues are computed as $5, 3, 1$, the sum is $9$ — consistent. If the sum does not match the trace, a computation error has occurred.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Determinant and Eigenvalues`,
    content: `The [determinant](!/linear-algebra/determinants) of $A$ [equals the product of its eigenvalues](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-det-product):

@academic[formula_callout:Determinant Product of Eigenvalues
$$\\det(A) = \\lambda_1 \\cdot \\lambda_2 \\cdots \\lambda_n$$
/linear-algebra/formulas#determinant_product_of_eigenvalues]@

@academic[formulas_link:/linear-algebra/formulas#determinant_product_of_eigenvalues]@

This follows from evaluating the characteristic polynomial at $\\lambda = 0$: $p(0) = \\det(A - 0 \\cdot I) = \\det(A)$, and since the roots of $p$ are $\\lambda_1, \\dots, \\lambda_n$, the constant term is (up to sign) their product.

The most immediate consequence is that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero. A single vanishing eigenvalue makes the product zero, collapsing the determinant and rendering $A$ singular. Conversely, all eigenvalues nonzero means $\\det(A) \\neq 0$ and $A$ is invertible.

@academic[pitfall,aside:true,width:35%:Counting a repeated eigenvalue once
Listing the eigenvalues of $A = \\begin{pmatrix} 3 & 5 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & -2 \\end{pmatrix}$ as $3, -2$ gives the product $-6$. The characteristic polynomial is $(3 - \\lambda)^2(-2 - \\lambda)$, so $3$ counts twice and $\\det(A) = 3 \\cdot 3 \\cdot (-2) = -18$.
[Read more](!#pitfall-counting-a-repeated-eigenvalue-once)]@

The list $\\lambda_1, \\dots, \\lambda_n$ in the formula comes from the characteristic polynomial, which has degree $n$ for an $n \\times n$ matrix and splits into $n$ linear factors over the complex numbers. A root of multiplicity $m$ fills $m$ places in the list, exactly as in the trace formula of section $1$, so the trace check and the determinant check are run on the same $n$ numbers.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Algebraic and Geometric Multiplicity`,
    content: `Every eigenvalue $\\lambda$ has two multiplicity measures. The algebraic multiplicity $m_a(\\lambda)$ is the number of times $\\lambda$ appears as a root of the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The geometric multiplicity $m_g(\\lambda)$ is the [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$.

These two numbers always satisfy

@academic[formula_callout:multiplicity_inequality|Multiplicity Inequality|$$1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$$]@
@academic[formulas_link:/linear-algebra/formulas#multiplicity_inequality]@

The geometric multiplicity is at least $1$ because the eigenspace must contain at least one nonzero eigenvector. [It cannot exceed the algebraic multiplicity](https://linearalgebranotes.com/eigen/algebraic-and-geometric-multiplicity#rule-bounds) — a fact whose proof requires the Jordan normal form or the theory of invariant subspaces.

When $m_g = m_a$ for every eigenvalue, the matrix is [diagonalizable](!/linear-algebra/eigen/diagonalization) — there are enough independent eigenvectors to form a [basis](!/linear-algebra/vector-spaces). When $m_g < m_a$ for any eigenvalue, the matrix is defective and cannot be diagonalized.

For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, the eigenvalue $\\lambda = 2$ has $m_a = 2$ but $m_g = 1$ (the eigenspace is one-dimensional, spanned by $(1, 0)$). This matrix is not diagonalizable.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Spectral Property Notation`,
    lead: `Almost every result below is written in one shape, and the part that carries the claim is the part that does not change. Three marks decide how the rest of the page reads.`,
    inherited: `The letter $\\lambda$ itself, the enumeration $\\lambda_1, \\dots, \\lambda_n$, the spectrum $\\sigma(A)$, the characteristic determinant $\\det(A - \\lambda I)$, the eigenspace $E_\\lambda$ and the multiplicity pair $m_a, m_g$ are all set out at [the characteristic equation](!/linear-algebra/eigen/characteristic-equation). Modulus $|\\lambda|$ and conjugate pairs belong to [complex eigenvalues](!/linear-algebra/eigen/complex), and the factorisation $A = PDP^{-1}$ to [diagonalization](!/linear-algebra/eigen/diagonalization).`,
    entries: [
      {
        id: `fixed-vector-template`,
        tex: `$A\\mathbf{v} = \\lambda\\mathbf{v} \\;\\Rightarrow\\; f(A)\\mathbf{v} = f(\\lambda)\\mathbf{v}$`,
        read: `if v is an eigenvector of A with eigenvalue lambda, then v is still an eigenvector after the operation, and only the eigenvalue has moved`,
        means: `The claim sits in the letter that stays put. Both sides carry the same $\\mathbf{v}$, and that repetition is the assertion: the operation left the direction alone and rescaled it differently. Readers watch the $\\lambda$ side, where something visibly happens, and take the fixed $\\mathbf{v}$ for background.`,
        cases: `Five operations on this page fit the shape: the inverse sends $\\lambda$ to $1/\\lambda$, the $k$-th power to $\\lambda^k$, a polynomial to $q(\\lambda)$, a shift to $\\lambda + c$, a scaling to $c\\lambda$. The arrow is also read one vector at a time. It says nothing about a vector that was not already an eigenvector of $A$.`,
        alsoWritten: `Stated in words as $A$ and $f(A)$ **share eigenvectors**, or compressed to the spectrum statement $\\sigma(f(A)) = f(\\sigma(A))$, which drops the eigenvectors from the record entirely.`,
        confusedWith: `Read as a general licence for algebra on matrices. Nothing here covers $A + B$ or $AB$: the eigenvalues of a sum are not the sums of the eigenvalues, and the same holds for products, because two matrices need not share a single eigenvector. Every operation in the list acts on **one** matrix, and that restriction is the reason the pattern holds.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `polynomial-at-a-matrix`,
        tex: `$q(\\lambda) = c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m \\;\\longrightarrow\\; q(A) = c_0 I + c_1 A + \\cdots + c_m A^m$`,
        read: `the polynomial q evaluated at the matrix A`,
        means: `One letter $q$ is fed two different kinds of object: a number on the left, a square matrix on the right. Substitution is mechanical everywhere except at the constant term. A bare $c_0$ is a number and cannot be added to a matrix, so it becomes $c_0 I$ — the notation $q(A)$ performs that swap without announcing it.`,
        cases: `Exponents on $A$ mean repeated matrix multiplication, so $A$ must be square. Any two polynomials in the same $A$ commute with each other and with $A$, which is why the expansion in the proof may be reordered freely.`,
        alsoWritten: `Written $p(A)$ when the polynomial in question is the characteristic one, where the result is the zero matrix.`,
        confusedWith: `Applying $q$ to each entry of $A$ separately. The two agree for a [diagonal matrix](!/linear-algebra/matrix/types) apart from the constant term, which lets the mistake pass unnoticed on exactly the examples used to introduce the idea.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `left-eigenvector`,
        tex: `$\\mathbf{w}^{T} A = \\lambda \\mathbf{w}^{T}$`,
        read: `w transpose A equals lambda times w transpose — w is a left eigenvector of A`,
        means: `The side of the multiplication is the whole distinction. Unqualified, **eigenvector** always means the right one, with $A$ acting from the left on a column. Here the vector stands to the left of $A$, so it has to be a row, and the $T$ is what makes the product legal rather than a statement about $\\mathbf{w}$ itself.`,
        cases: `Transposing the equation gives $A^{T}\\mathbf{w} = \\lambda\\mathbf{w}$, so the left eigenvectors of $A$ are the ordinary eigenvectors of $A^{T}$, sharing $\\lambda$ with the right eigenvectors of $A$.`,
        alsoWritten: `Row-vector notation $\\mathbf{w}^{T}$ is sometimes replaced by $\\mathbf{w}^{*}$ once complex entries are allowed, where the conjugate travels with the transpose.`,
        confusedWith: `Taking equal eigenvalues to mean equal eigenvectors. $A$ and $A^{T}$ agree on every $\\lambda$ and generally disagree on the directions — the transpose is the one operation on this page that breaks the fixed-vector shape above.`,
        sameGlyphElsewhere: `Two transposes sit in the same sentence and do different work: the $T$ on $\\mathbf{w}$ turns a column into a row, while the $T$ on $A$ names the matrix being studied.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/eigen`,
    parentLabel: `Eigenvalues and eigenvectors`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Eigenvalues of the Inverse`,
    content: `If $\\lambda$ is an eigenvalue of an invertible matrix $A$ with eigenvector $\\mathbf{v}$, then [the eigenvector is preserved and the eigenvalue inverts](https://linearalgebranotes.com/eigen/eigenvalue-and-eigenvector#rule-inverse):

@academic[formula_callout:eigenvalue_of_inverse|Eigenvalue of Inverse|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^{-1}\\mathbf{v} = \\frac{1}{\\lambda}\\mathbf{v}$$]@
@academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_inverse]@

The proof is one line: $A\\mathbf{v} = \\lambda\\mathbf{v}$ implies $\\mathbf{v} = \\lambda A^{-1}\\mathbf{v}$, so $A^{-1}\\mathbf{v} = (1/\\lambda)\\mathbf{v}$.`,
    afterProof: `The eigenvalues of $A^{-1}$ are the reciprocals of the eigenvalues of $A$, and the eigenvectors are unchanged. This requires $\\lambda \\neq 0$, which is guaranteed by the invertibility of $A$.

@academic[example:Example
If $A$ has eigenvalues $2, -3, 5$, then $A^{-1}$ has eigenvalues $1/2, -1/3, 1/5$. The [trace](!/linear-algebra/matrix/trace) of $A^{-1}$ is $1/2 - 1/3 + 1/5 = 11/30$, and $\\det(A^{-1}) = 1/(2 \\cdot (-3) \\cdot 5) = -1/30$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Eigenvalues of Powers and Polynomials`,
    content: `Powers of $A$ preserve the eigenvector and raise the eigenvalue:

@academic[formula_callout:eigenvalue_of_power|Eigenvalue of Power|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$$]@
@academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_power]@

The proof is induction: $A^{k+1}\\mathbf{v} = A(A^k\\mathbf{v}) = A(\\lambda^k\\mathbf{v}) = \\lambda^k A\\mathbf{v} = \\lambda^{k+1}\\mathbf{v}$.`,
    afterProof: `The eigenvectors are preserved; only the eigenvalues change by raising to the $k$-th power.

More generally, if $q(\\lambda) = c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m$ is any polynomial, then $q(A)$ has eigenvalues $q(\\lambda_i)$ with the same eigenvectors:

@academic[formula_callout:eigenvalue_of_polynomial|Eigenvalue of Polynomial|$$q(A)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$]@
@academic[formulas_link:/linear-algebra/formulas#eigenvalue_of_polynomial]@

This follows by expansion:

@academic[formula_callout:Eigenvalues of Powers and Polynomials
$$q(A)\\mathbf{v} = (c_0 I + c_1 A + \\cdots + c_m A^m)\\mathbf{v} = (c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m)\\mathbf{v} = q(\\lambda)\\mathbf{v}$$]@

@academic[example:Example
If $A$ has eigenvalue $3$, then $2A^2 - A + 4I$ has eigenvalue $2(9) - 3 + 4 = 19$ for the same eigenvector.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Eigenvalue Shifting`,
    content: `Adding a scalar multiple of the identity to $A$ shifts every eigenvalue by that scalar while leaving the eigenvectors unchanged:

@academic[formula_callout:eigenvalue_shift|Eigenvalue Shift|$$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow (A + cI)\\mathbf{v} = (\\lambda + c)\\mathbf{v}$$]@
@academic[formulas_link:/linear-algebra/formulas#eigenvalue_shift]@

The proof: $(A + cI)\\mathbf{v} = A\\mathbf{v} + c\\mathbf{v} = \\lambda\\mathbf{v} + c\\mathbf{v} = (\\lambda + c)\\mathbf{v}$.`,
    afterProof: `The eigenvalues of $A + cI$ are $\\lambda_1 + c, \\lambda_2 + c, \\dots, \\lambda_n + c$. Scaling works similarly: $cA$ has eigenvalues $c\\lambda_1, c\\lambda_2, \\dots, c\\lambda_n$ with the same eigenvectors.

@academic[pitfall,aside:true,width:35%:Adding the eigenvalues of a sum
Adding eigenvalues the way the shift rule does predicts $0, 0$ for $A + B$ when $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$, each with eigenvalues $0, 0$. But $A + B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ has eigenvalues $1$ and $-1$.
[Read more](!#pitfall-adding-the-eigenvalues-of-a-sum)]@

These operations are useful in practice. Adding $cI$ can shift all eigenvalues to be positive (making a matrix positive definite for numerical purposes), or shift a known eigenvalue to zero (making $A - \\lambda_0 I$ singular, which is exactly how the eigenvalue equation is set up).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Eigenvalues of the Transpose`,
    content: `A matrix $A$ and its [transpose](!/linear-algebra/matrix/operations) $A^T$ have the same eigenvalues. The characteristic polynomials are identical:

@academic[formula_callout:Eigenvalues of the Transpose
$$\\det(A^T - \\lambda I) = \\det((A - \\lambda I)^T) = \\det(A - \\lambda I)$$]@

The second equality uses [transpose invariance](!/linear-algebra/determinants/properties) of the determinant.

The eigenvectors are generally different. If $\\mathbf{v}$ is a right eigenvector of $A$ ($A\\mathbf{v} = \\lambda\\mathbf{v}$), the corresponding left eigenvector $\\mathbf{w}$ satisfies $\\mathbf{w}^T A = \\lambda \\mathbf{w}^T$, which is the same as $A^T\\mathbf{w} = \\lambda\\mathbf{w}$. So the left eigenvectors of $A$ are the (right) eigenvectors of $A^T$. The eigenvalues match, but the directions are different.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Eigenvalues of Special Matrix Types`,
    content: `The structure of a matrix constrains which eigenvalues are possible:

@academic[formula_callout:special_matrix_eigenvalue_restrictions|Special Matrix Eigenvalue Restrictions|$$\\begin{aligned} \\text{symmetric (real)}: \\;& \\lambda \\in \\mathbb{R} \\\\ \\text{skew-symmetric (real)}: \\;& \\lambda = 0 \\text{ or } \\lambda \\in i\\mathbb{R} \\\\ \\text{orthogonal}: \\;& |\\lambda| = 1 \\\\ \\text{idempotent}: \\;& \\lambda \\in \\{0, 1\\} \\\\ \\text{nilpotent}: \\;& \\lambda = 0 \\\\ \\text{involutory}: \\;& \\lambda \\in \\{-1, +1\\} \\\\ \\text{positive definite}: \\;& \\lambda > 0 \\end{aligned}$$]@
@academic[formulas_link:/linear-algebra/formulas#special_matrix_eigenvalue_restrictions]@

[Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices have their eigenvalues on the diagonal — immediately visible.



Away from these two types the diagonal entries are no longer the eigenvalues, but they are often close to them.

@academic[example:Example
For $A = \\begin{pmatrix} 10 & 1 \\\\ 2 & -5 \\end{pmatrix}$ the characteristic polynomial is $\\lambda^2 - 5\\lambda - 52$, with roots $\\frac{5 \\pm \\sqrt{233}}{2}$, about $10.13$ and $-5.13$.]@

The small entries off the diagonal move each eigenvalue only about $0.13$ away from its diagonal entry.

Real [symmetric](!/linear-algebra/matrix/types) matrices have all real eigenvalues, and eigenvectors for distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). This is the spectral theorem&apos;s prerequisite.

Real [skew-symmetric](!/linear-algebra/matrix/types) matrices have eigenvalues that are zero or purely imaginary — they come in conjugate pairs $\\pm bi$.

[Orthogonal](!/linear-algebra/matrix/types) matrices have eigenvalues on the unit circle: $|\\lambda| = 1$. For real orthogonal matrices, real eigenvalues are restricted to $\\pm 1$, and complex eigenvalues come in conjugate pairs of modulus $1$.

[Idempotent](!/linear-algebra/matrix/types) matrices ($A^2 = A$) have eigenvalues satisfying $\\lambda^2 = \\lambda$, so $\\lambda = 0$ or $\\lambda = 1$.

[Nilpotent](!/linear-algebra/matrix/types) matrices ($A^k = 0$) have all eigenvalues equal to zero.

[Involutory](!/linear-algebra/matrix/types) matrices ($A^2 = I$) have eigenvalues satisfying $\\lambda^2 = 1$, so $\\lambda = \\pm 1$.

Positive definite [symmetric](!/linear-algebra/matrix/types) matrices [have all eigenvalues strictly positive](https://linearalgebranotes.com/matrices/positive-definite-matrix#rule-eigenvalue-test).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Independence of Eigenvectors`,
    content: `Eigenvectors corresponding to distinct eigenvalues are always [linearly independent](!/linear-algebra/vector-spaces/linear-independence):

@academic[formula_callout:independence_of_distinct_eigenvectors|Independence of Distinct Eigenvectors|$$\\lambda_1, \\ldots, \\lambda_k \\text{ distinct} \\Rightarrow \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\text{ linearly independent}$$]@
@academic[formulas_link:/linear-algebra/formulas#independence_of_distinct_eigenvectors]@

[The proof proceeds by induction](https://linearalgebranotes.com/eigen/diagonalization#rule-distinct-independent). For a single eigenvector, independence is trivial (one nonzero vector is independent). Suppose $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{k-1}\\}$ are independent eigenvectors with distinct eigenvalues. If $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$, multiply both sides by $A$ to get $c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$. Subtract $\\lambda_k$ times the original equation: $c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$. By the induction hypothesis, all coefficients $c_i(\\lambda_i - \\lambda_k) = 0$. Since the eigenvalues are distinct, $\\lambda_i - \\lambda_k \\neq 0$, forcing $c_i = 0$ for all $i < k$. Then the original equation gives $c_k\\mathbf{v}_k = \\mathbf{0}$, so $c_k = 0$.`,
    afterProof: `The immediate consequence: a matrix with $n$ distinct eigenvalues has $n$ independent eigenvectors and is automatically [diagonalizable](!/linear-algebra/eigen/diagonalization). Distinctness of eigenvalues is a sufficient condition for diagonalizability, though not a necessary one.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Similar Matrices and Spectral Invariants`,
    content: `[Similar](!/linear-algebra/transformations/basis-change) matrices share every spectral property: eigenvalues, algebraic multiplicities, geometric multiplicities, and the characteristic polynomial are all identical.

If $B = P^{-1}AP$ and $\\mathbf{v}$ is an eigenvector of $A$ with eigenvalue $\\lambda$, then $P^{-1}\\mathbf{v}$ is an eigenvector of $B$ with the same eigenvalue: $B(P^{-1}\\mathbf{v}) = P^{-1}AP(P^{-1}\\mathbf{v}) = P^{-1}A\\mathbf{v} = P^{-1}\\lambda\\mathbf{v} = \\lambda(P^{-1}\\mathbf{v})$.`,
    afterProof: `@academic[pitfall,aside:true,width:35%:Reading the theorem backwards
Concluding similarity from equal eigenvalues fails for $\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ and $2I$. Both have characteristic polynomial $(\\lambda - 2)^2$, but $P^{-1}(2I)P = 2I$ for every invertible $P$, so they are not similar; their geometric multiplicities are $1$ and $2$.
[Read more](!#pitfall-reading-the-theorem-backwards)]@

The eigenvalues stay the same; the eigenvectors transform by $P^{-1}$. This is consistent with the interpretation that eigenvalues are properties of the [transformation](!/linear-algebra/transformations), not of the matrix. Changing the basis changes the matrix and the eigenvector coordinates, but the eigenvalues — the intrinsic scaling factors — are invariant.

The [trace](!/linear-algebra/matrix/trace) and [determinant](!/linear-algebra/determinants) are derivable from the eigenvalues, and the [rank](!/linear-algebra/matrix/rank) is $n$ minus the geometric multiplicity of $0$, so their invariance under similarity is a corollary of the theorem above.



Products of two matrices are a natural place to apply the theorem. When $A$ is invertible, $BA = A^{-1}(AB)A$, so $BA$ is similar to $AB$ and the two share every spectral property listed above. When neither factor is invertible, the argument fails, and so can the similarity: for $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, the products are $AB = B$ and $BA = 0$, and the only matrix similar to the zero matrix is the zero matrix itself.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Spectral Properties at a Glance`,
    content: `The trace, determinant, and the seven transformations of A introduced across this page all interact with the eigenvalue spectrum in predictable ways. The table below collects every relationship into a single reference card, pairing each quantity or operation with what happens to the eigenvalues and how the eigenvectors behave.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `The Dominant Eigenvalue and Power Iteration`,
    content: `Among the eigenvalues of $A$, the one of largest absolute value is the [dominant eigenvalue](!/linear-algebra/definitions#dominant_eigenvalue) $\\lambda_1$, with $|\\lambda_1| > |\\lambda_2| \\geq \\cdots \\geq |\\lambda_n|$. It controls the long-run behaviour of the powers $A^k$. Expand a starting vector in the eigenbasis, $\\mathbf{x}_0 = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$; then

@academic[formula_callout:The Dominant Eigenvalue and Power Iteration
$$A^k\\mathbf{x}_0 = \\lambda_1^k\\left(c_1\\mathbf{v}_1 + c_2\\left(\\tfrac{\\lambda_2}{\\lambda_1}\\right)^k\\mathbf{v}_2 + \\cdots + c_n\\left(\\tfrac{\\lambda_n}{\\lambda_1}\\right)^k\\mathbf{v}_n\\right)$$]@

Every ratio $|\\lambda_i / \\lambda_1|$ is below $1$, so all the other components die away and the direction of $A^k\\mathbf{x}_0$ swings toward $\\mathbf{v}_1$.

Power iteration turns this into an algorithm. Start with any vector having $c_1 \\neq 0$, multiply by $A$, rescale to unit length, and repeat: $\\mathbf{x}_{k+1} = A\\mathbf{x}_k / \\|A\\mathbf{x}_k\\|$. The iterates converge to the dominant eigenvector, and the eigenvalue is read off from the [Rayleigh quotient](!/linear-algebra/definitions#rayleigh_quotient)

@academic[formula_callout:The Dominant Eigenvalue and Power Iteration
$$R(\\mathbf{x}) = \\frac{\\mathbf{x}^T A\\,\\mathbf{x}}{\\mathbf{x}^T \\mathbf{x}}$$]@

which equals $\\lambda$ whenever $\\mathbf{x}$ is an eigenvector for $\\lambda$, and for a [symmetric matrix](!/linear-algebra/decompositions/spectral) always lies between the smallest and largest eigenvalues. [Convergence is geometric](https://linearalgebranotes.com/eigen/power-method#rule-convergence) with ratio $|\\lambda_2 / \\lambda_1|$: a wide gap between the top two eigenvalues means fast convergence, a narrow one means slow.

Two things break the method. If $|\\lambda_1| = |\\lambda_2|$, as with a real matrix whose top eigenvalues form a complex conjugate pair, or with eigenvalues $\\lambda$ and $-\\lambda$, the iterates never settle. And if the starting vector has no $\\mathbf{v}_1$ component, the theory sends the iterates to the next eigenvector instead, though rounding error usually reintroduces a small $\\mathbf{v}_1$ component and rescues the method. Applying the same idea to $A^{-1}$ finds the eigenvalue of smallest modulus, and applying it to $(A - \\mu I)^{-1}$ finds the eigenvalue nearest a chosen shift $\\mu$, using the inverse and shift rules from earlier on this page.

The [power iteration tool](!/linear-algebra/visual-tools/power-iteration) runs the iteration step by step and shows the direction locking on to the dominant eigenvector.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj13: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers when the properties on this page are put to use. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip stretches an eigenvalue property too far. The trace equals the sum of the eigenvalues, not the eigenvalues themselves; trace and determinant count a repeated eigenvalue every time it occurs; the eigenvalues of $A + B$ are not the sums of those of $A$ and $B$; and matrices with the same eigenvalues need not be similar. Checking the trace and the determinant together, or comparing geometric multiplicities, catches each slip.`,
    link: ``,
  },
}



const introContent = {
   id: "intro",
  title: `How Eigenvalues Behave Under Matrix Operations`,
  content: `Eigenvalues interact in predictable ways with the trace, determinant, transpose, inverse, powers, and special matrix structures. These relationships provide shortcuts for computing eigenvalues, constraints on what eigenvalues are possible for a given matrix type, and structural connections between the eigenvalue spectrum and the algebraic properties of the matrix.

For step-by-step results on your own numbers, use the [eigenvalue](https://calculatematrix.com/matrix-calculators/eigenvalues) and [Cayley–Hamilton](https://calculatematrix.com/matrix-calculators/cayley-hamilton) calculators on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added diagonal
// entries as eigenvalues (pitfall box under "Trace and Eigenvalues"),
// Gershgorin's discs (fact box under "Eigenvalues of Special Matrix Types"),
// AB versus BA (fact box and closing paragraph under "Similar Matrices and
// Spectral Invariants") and when power iteration fails (one paragraph under
// "The Dominant Eigenvalue and Power Iteration").
const faqQuestions = {
  obj1: {
    question: "Do the eigenvalue rules extend to $A + B$ and $AB$?",
    answer: "No, and this is the boundary worth memorising. Every rule of this kind acts on a single matrix: inverses, powers, polynomials, shifts and scalings all preserve the eigenvector while transforming the eigenvalue. Sums and products of two matrices do not, because $A$ and $B$ need not share any eigenvector at all.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $q(A)$ the same as applying $q$ to each entry of $A$?",
    answer: "No. In $q(A)$ the powers mean repeated matrix multiplication, which mixes entries throughout, whereas applying $q$ entrywise leaves each entry isolated. The two happen to agree on diagonal matrices apart from the constant term, which is unfortunate: the mistake survives exactly the simple examples used to introduce the idea.",
    sectionId: "notation"
  },
  obj3: {
    question: "Do $A$ and $A^{T}$ have the same eigenvectors?",
    answer: "They share every eigenvalue but generally not the eigenvectors. Transposing preserves the characteristic polynomial, so the spectrum is identical, yet the directions differ. The eigenvectors of $A^{T}$ are known as the left eigenvectors of $A$, and the transpose is the one operation here that changes the vector rather than the value.",
    sectionId: "notation"
  },
  obj4: {
    question: "Are the eigenvalues of a matrix its diagonal entries?",
    answer: "Only for diagonal and triangular matrices. The diagonal entries always add up to the same total as the eigenvalues, since both sums equal the trace, which is what makes the slip easy to miss. For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ the entries $1$ and $3$ pass the trace test but multiply to $3$, not $\\det(A) = -5$; the eigenvalues are $5$ and $-1$. Running the determinant check alongside the trace catches it.",
    sectionId: "1"
  },
  obj5: {
    question: "How can you locate eigenvalues without solving the characteristic equation?",
    answer: "With Gershgorin's discs. Every eigenvalue lies within $R_i$ of some diagonal entry $a_{ii}$, where $R_i$ is the sum of $|a_{ij}|$ over the rest of row $i$. For $\\begin{pmatrix} 10 & 1 \\\\ 2 & -5 \\end{pmatrix}$ the discs $|z - 10| \\leq 1$ and $|z + 5| \\leq 2$ do not meet, so each holds one eigenvalue, found without solving anything; the exact values are about $10.13$ and $-5.13$.",
    sectionId: "8"
  },
  obj6: {
    question: "Do $AB$ and $BA$ have the same eigenvalues?",
    answer: "Yes, for any two square matrices, because $AB$ and $BA$ have the same characteristic polynomial. When $A$ is invertible they are even similar, since $BA = A^{-1}(AB)A$. Without invertibility the similarity can fail: for $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, the products $AB = B$ and $BA = O$ share the eigenvalues $0, 0$, yet the only matrix similar to $O$ is $O$ itself.",
    sectionId: "10"
  },
  obj7: {
    question: "When does power iteration fail to converge?",
    answer: "When the top two eigenvalues tie in size, $|\\lambda_1| = |\\lambda_2|$, as with a complex conjugate pair or with $\\lambda$ and $-\\lambda$: the iterates then never settle. A start vector with no component along the dominant eigenvector would in theory head for the next one instead, though rounding error usually reintroduces that component. Even when it works, the error shrinks by the ratio $|\\lambda_2 / \\lambda_1|$ each step, so a narrow gap means slow convergence.",
    sectionId: "12"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Properties of Eigenvalues and Eigenvectors",
    "description": "Learn eigenvalue properties: trace as sum, determinant as product, algebraic vs geometric multiplicity, eigenvalues of inverse/powers/transpose, special matrix types, and similarity invariance.",
    "url": "https://www.learnmathclass.com/linear-algebra/eigen/properties",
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
      "name": "Eigenvalue Properties"
    },
    "teaches": [
      "Trace equals sum of eigenvalues",
      "Determinant equals product of eigenvalues",
      "Algebraic vs geometric multiplicity",
      "Eigenvalues of inverse, powers, transpose",
      "Eigenvalue shifting with cI",
      "Special matrix eigenvalue constraints",
      "Eigenvector independence theorem",
      "Similarity invariance of spectrum"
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
        "name": "Eigenvalues & Eigenvectors",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Properties of Eigenvalues and Eigenvectors",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen/properties"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    twoMatricesTable: ciTwoMatricesTable,
  };

  const demoUnits = {
    defective: demoUnitFrame({
      svg: [eigenVectorsDiagrams.repeated, eigenVectorsDiagrams.defective],
      caption: 'A repeated eigenvalue with two directions, then with one',
      text: 'Both matrices have a repeated eigenvalue. The upper one still supplies two independent directions, so geometric multiplicity matches algebraic. The lower one supplies only one: the second direction has been lost and cannot be recovered. That shortfall is the whole meaning of the word defective. Compare the two side by side on the',
      href: '/linear-algebra/visual-tools/eigen-vectors-2d',
      linkText: 'eigenvector explorer',
    }),
    independence: demoUnitFrame({
      svg: eigenVectorsDiagrams.distinct,
      caption: 'Distinct eigenvalues, independent directions',
      text: 'The two eigenvectors point along genuinely different lines, and that is guaranteed whenever the eigenvalues differ &#8212; no amount of tuning can make eigenvectors from distinct eigenvalues line up. It is this guarantee that makes a matrix with all-distinct eigenvalues automatically diagonalisable. Test it by moving the eigenvalues together on the',
      href: '/linear-algebra/visual-tools/eigen-vectors-2d',
      linkText: 'eigenvector explorer',
    }),
    powerIteration: demoUnitFrame({
      svg: powerIterationDiagrams.done,
      caption: 'Six steps of power iteration',
      text: 'Start from x<sub>0</sub> = (1, 0), multiply by A = [[4, 1], [2, 3]] and rescale, again and again. The components of the dominant eigenvalue 5 grow faster than those of the eigenvalue 2, so each step points the vector closer to the dominant eigenvector: after six steps x<sub>6</sub> sits beside the exact (1, 1). Watch it converge &#8212; and see the cases where it does not &#8212; on the',
      href: '/linear-algebra/visual-tools/power-iteration',
      linkText: 'power iteration visualizer',
    }),
  };

  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj13 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-eigenvalues-off-the-diagonal', name: `Reading eigenvalues off the diagonal`, errorAt: 1,
        what: `The trace is the sum of the diagonal entries and also the sum of the eigenvalues, so the diagonal entries themselves are taken to be the eigenvalues. That is true for diagonal and triangular matrices, and for no others in general.`,
        wrong: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$,`, `The eigenvalues are read as $1$ and $3$.`],
        right: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$,`, `[Solve the characteristic equation](https://calculatematrix.com/matrix-calculators/characteristic-polynomial#walkthrough).`, `$$\\det(A - \\lambda I)$$
$$= (1 - \\lambda)(3 - \\lambda) - 8$$
$$= \\lambda^2 - 4\\lambda - 5$$
$$= (\\lambda - 5)(\\lambda + 1)$$`, `So the eigenvalues are $5$ and $-1$.`],
        why: `The trace formula makes the two lists look interchangeable, and the first examples of eigenvalues are usually diagonal or triangular matrices, where they really are the same.`,
        check: `Run the trace check and the determinant check together. The wrong pair passes the first, $1 + 3 = 4$, and fails the second, $1 \\cdot 3 = 3$ while $\\det(A) = 3 - 8 = -5$. The right pair passes both: $5 + (-1) = 4$ and $5 \\cdot (-1) = -5$.` },
      { id: 'counting-a-repeated-eigenvalue-once', name: `Counting a repeated eigenvalue once`, errorAt: 0,
        what: `The eigenvalues are listed as a set of distinct values, and that shorter list is used in the trace or determinant formula. Both formulas need every eigenvalue as often as it appears as a root of the characteristic polynomial.`,
        wrong: [`$A = \\begin{pmatrix} 3 & 5 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & -2 \\end{pmatrix}$ is triangular, with eigenvalues $3$ and $-2$. Taking each once gives
$$\\det(A) = 3 \\cdot (-2) = -6,$$
$$\\text{tr}(A) = 3 + (-2) = 1$$`],
        right: [`The characteristic polynomial is $(3 - \\lambda)^2(-2 - \\lambda)$, so the list is $3, 3, -2$:
$$\\det(A) = 3 \\cdot 3 \\cdot (-2) = -18,$$
$$\\text{tr}(A) = 3 + 3 + (-2) = 4$$`],
        why: `The eigenvalue $3$ has only a one-dimensional eigenspace here, since $A - 3I$ has rank $2$, so only one eigenvector turns up for it. The formulas count the algebraic multiplicity, not the number of eigenvectors.`,
        check: `An $n \\times n$ matrix has a list of exactly $n$ eigenvalues. The trace check also catches the slip: the diagonal entries add up to $4$, not $1$.` },
      { id: 'adding-the-eigenvalues-of-a-sum', name: `Adding the eigenvalues of a sum`, errorAt: 1,
        what: `The shift rule, $\\lambda \\mapsto \\lambda + c$ for $A + cI$, is carried over to the sum $A + B$ of two arbitrary matrices, and the eigenvalues of $A$ and $B$ are added in pairs.`,
        wrong: [`$A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$ are triangular, each with eigenvalues $0, 0$.`, `Adding gives $0, 0$ as the eigenvalues of $A + B$.`],
        right: [`$A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$ are triangular, each with eigenvalues $0, 0$.`, `$$\\det(A + B - \\lambda I)$$
$$= \\det\\begin{pmatrix} -\\lambda & 1 \\\\ 1 & -\\lambda \\end{pmatrix} = \\lambda^2 - 1$$`, `So the eigenvalues of $A + B$ are $1$ and $-1$, with eigenvectors $(1, 1)^T$ and $(1, -1)^T$. Products fail in the same way: $AB = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ has eigenvalues $1$ and $0$.`],
        why: `The shift rule works because every vector is an eigenvector of $cI$, so $A$ and $cI$ share all eigenvectors of $A$. A general $B$ shares none: the only eigenvector direction of $A$ is $(1, 0)^T$, and that of $B$ is $(0, 1)^T$.`,
        check: `The trace cannot catch this, because $\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$ always holds. The determinant can: $\\det(A + B) = -1$, while the predicted eigenvalues $0, 0$ would give $0$.` },
      { id: 'reading-the-theorem-backwards', name: `Reading the theorem backwards`, errorAt: 0,
        what: `Similar matrices have the same eigenvalues, and this is turned around: two matrices with the same eigenvalues, or even the same characteristic polynomial, are taken to be similar.`,
        wrong: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ and $2I$ both have characteristic polynomial $(\\lambda - 2)^2$, trace $4$ and determinant $4$, so they are declared similar.`],
        right: [`For every invertible $P$,
$$P^{-1}(2I)P = 2P^{-1}P = 2I$$`, `So the only matrix similar to $2I$ is $2I$ itself, and $A \\neq 2I$. The geometric multiplicities show the same thing: $A - 2I$ has rank $1$, so $m_g(2) = 1$ for $A$, while $m_g(2) = 2$ for $2I$. Similar matrices must agree on both.`],
        why: `The theorem lists many quantities that similar matrices share, and it is natural to expect such a long list to pin the matrix down. The characteristic polynomial does not record the geometric multiplicities.`,
        check: `[Compare the geometric multiplicities](https://calculatematrix.com/matrix-calculators/jordan-form#properties) as well as the eigenvalues. For two diagonalizable matrices, the same eigenvalues with the same multiplicities do imply similarity, since both are similar to the same diagonal matrix.` },
    ],
  };

  // ProofSteps 2026-11-08: "Eigenvalues of the inverse" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^{-1}\\mathbf{v} = \\frac{1}{\\lambda}\\mathbf{v}$' },
    steps: [
      { math: '$A\\mathbf{v} = \\lambda\\mathbf{v}$', tag: 'given', why: '$\\lambda$ is an eigenvalue of $A$ with eigenvector $\\mathbf{v}$' },
      { math: '$\\mathbf{v} = \\lambda A^{-1}\\mathbf{v}$', tag: 'key step', key: true, why: 'Apply $A^{-1}$ to both sides' },
      { math: '$A^{-1}\\mathbf{v} = (1/\\lambda)\\mathbf{v}$', tag: 'divide', why: 'Divide by $\\lambda$, which is not $0$ because $A$ is invertible' },
    ],
    conclusion: { text: '$A^{-1}$ has the eigenvalue $1/\\lambda$, with the same eigenvector $\\mathbf{v}$' },
  };

  // ProofSteps 2026-11-08: "Eigenvalues of powers by induction" (induction), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$' },
    induction: {
      base: { at: '$k = 1$', math: '$A\\mathbf{v} = \\lambda\\mathbf{v}$', say: 'The eigenvalue equation itself.' },
      hyp:  { at: '$k$', math: '$A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$' },
      step: { at: '$k + 1$', steps: [
        { why: 'Split off one factor of $A$', math: '$A^{k+1}\\mathbf{v} = A(A^k\\mathbf{v})$' },
        { why: 'Use the assumption', math: '$= A(\\lambda^k\\mathbf{v})$' },
        { why: 'The scalar $\\lambda^k$ moves in front', math: '$= \\lambda^k A\\mathbf{v}$' },
        { why: 'Use $A\\mathbf{v} = \\lambda\\mathbf{v}$', math: '$= \\lambda^{k+1}\\mathbf{v}$' },
      ] },
    },
    conclusion: { text: '$A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$ for every positive integer $k$' },
  };

  // ProofSteps 2026-11-08: "Eigenvalues of a polynomial in a matrix" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$q(A)\\mathbf{v} = q(\\lambda)\\mathbf{v}$' },
    steps: [
      { math: '$q(A)\\mathbf{v} = (c_0 I + c_1 A + \\cdots + c_m A^m)\\mathbf{v}$', tag: 'expand', why: 'Write out the polynomial $q(A)$' },
      { math: '$= (c_0 + c_1\\lambda + \\cdots + c_m\\lambda^m)\\mathbf{v}$', tag: 'key step', key: true, why: 'Each power acts on $\\mathbf{v}$ as $A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$' },
      { math: '$= q(\\lambda)\\mathbf{v}$', tag: 'collect', why: 'The bracket is $q(\\lambda)$' },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the eigenvalue shift" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow (A + cI)\\mathbf{v} = (\\lambda + c)\\mathbf{v}$' },
    steps: [
      { math: '$(A + cI)\\mathbf{v} = A\\mathbf{v} + c\\mathbf{v}$', tag: 'distribute', why: 'Multiply out, with $I\\mathbf{v} = \\mathbf{v}$' },
      { math: '$= \\lambda\\mathbf{v} + c\\mathbf{v}$', tag: 'key step', key: true, why: 'Use $A\\mathbf{v} = \\lambda\\mathbf{v}$' },
      { math: '$= (\\lambda + c)\\mathbf{v}$', tag: 'factor', why: 'Take out the common vector $\\mathbf{v}$' },
    ],
    conclusion: { text: '$\\mathbf{v}$ is an eigenvector of $A + cI$ with eigenvalue $\\lambda + c$' },
  };

  // ProofSteps 2026-11-08: "Independence of eigenvectors by induction" (induction), from the page's own formulas.
  const proofStepsData5 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    labels: { loop: ['base', 'k − 1', 'k', 'all k'] },
    goal: { label: 'Prove', text: '$\\lambda_1, \\ldots, \\lambda_k$ distinct $\\Rightarrow \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\}$ linearly independent' },
    induction: {
      base: { at: '$k = 1$', math: '$\\{\\mathbf{v}_1\\}$ is independent', say: 'One nonzero vector is independent.' },
      hyp:  { at: '$k - 1$', math: '$\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{k-1}\\}$ is independent' },
      step: { at: '$k$', steps: [
        { why: 'Suppose a combination of all $k$ eigenvectors is zero', math: '$c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$' },
        { why: 'Multiply both sides by $A$', math: '$c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$' },
        { why: 'Subtract $\\lambda_k$ times the original equation', math: '$c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$' },
        { why: 'By the induction hypothesis', math: '$c_i(\\lambda_i - \\lambda_k) = 0$' },
        { why: 'The eigenvalues are distinct, so $\\lambda_i - \\lambda_k \\neq 0$', math: '$c_i = 0$ for all $i < k$' },
        { why: 'The original equation then gives $c_k\\mathbf{v}_k = \\mathbf{0}$', math: '$c_k = 0$' },
      ] },
    },
    conclusion: { text: 'All coefficients are zero, so $\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\}$ is linearly independent' },
  };

  // ProofSteps 2026-11-08: "Similar matrices share eigenvalues" (chain), from the page's own formulas.
  const proofStepsData6 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$B = P^{-1}AP$ and $A\\mathbf{v} = \\lambda\\mathbf{v} \\Rightarrow B(P^{-1}\\mathbf{v}) = \\lambda(P^{-1}\\mathbf{v})$' },
    steps: [
      { math: '$B(P^{-1}\\mathbf{v}) = P^{-1}AP(P^{-1}\\mathbf{v})$', tag: 'substitute', why: 'Replace $B$ by $P^{-1}AP$' },
      { math: '$= P^{-1}A\\mathbf{v}$', tag: 'key step', key: true, why: '$P$ and $P^{-1}$ cancel in the middle' },
      { math: '$= P^{-1}\\lambda\\mathbf{v}$', tag: 'eigenvalue', why: 'Use $A\\mathbf{v} = \\lambda\\mathbf{v}$' },
      { math: '$= \\lambda(P^{-1}\\mathbf{v})$', tag: 'scalar', why: 'The scalar $\\lambda$ moves in front' },
    ],
    conclusion: { text: '$P^{-1}\\mathbf{v}$ is an eigenvector of $B$ with the same eigenvalue $\\lambda$' },
  };

   return {
  props: {
    pageTheorems,
    proofStepsData6,
    proofStepsData5,
    proofStepsData4,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj8Table,
    spectralProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Eigenvalue Properties: Trace, Determinant & More | Learn Math Class",
      description: "Learn eigenvalue properties: trace as sum, determinant as product, algebraic vs geometric multiplicity, eigenvalues of inverse/powers/transpose, special matrix types, and similarity invariance.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/eigen/properties",
      name: "Properties of Eigenvalues and Eigenvectors"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps }

export default function EigenvaluePropertiesPage({ pageTheorems, proofStepsData6, proofStepsData5, proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj8Table,
  spectralProperties,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two matrices can have exactly the same eigenvalues, each counted the same number of times.`,
        content: [
          `$\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$ and $\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ both have characteristic polynomial $(\\lambda - 2)^2$: the eigenvalue $2$, twice.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Same eigenvalue, counted twice in both — yet one matrix has a plane of eigenvectors and the other only a line.`,
        content: [
          ciTable('twoMatricesTable'),
          `The first matrix stretches every vector by $2$; the second does so only along $(1, 0)$.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Counting roots and counting independent eigenvectors are two different counts.`,
        content: [
          `These two numbers always satisfy`,
          `@academic[formula_callout:multiplicity_inequality|Multiplicity Inequality|$$1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$$]@
@academic[formulas_link:/linear-algebra/formulas#multiplicity_inequality]@`,
          `The geometric multiplicity is at least $1$ because the eigenspace must contain at least one nonzero eigenvector. It cannot exceed the algebraic multiplicity — a fact whose proof requires the Jordan normal form or the theory of invariant subspaces.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [algebraic multiplicity](!/linear-algebra/definitions#algebraic_multiplicity) of an eigenvalue $\\lambda$ is the number of times it is a root of the characteristic polynomial; its [geometric multiplicity](!/linear-algebra/definitions#geometric_multiplicity) is the dimension of its eigenspace.`,
        formula: [
          `Every eigenvalue $\\lambda$ has two multiplicity measures. The algebraic multiplicity $m_a(\\lambda)$ is the number of times $\\lambda$ appears as a root of the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation). The geometric multiplicity $m_g(\\lambda)$ is the [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$.`,
        ],
        footer: `So $\\lambda = 2$ has $m_a = 2$ for both matrices, while $m_g = 2$ for the first and $m_g = 1$ for the second.`,
      },
      {
        id: 'kind',
        lead: `The gap between the two counts decides whether a matrix can be diagonalized.`,
        content: [
          `When $m_g = m_a$ for every eigenvalue, the matrix is [diagonalizable](!/linear-algebra/eigen/diagonalization) — there are enough independent eigenvectors to form a [basis](!/linear-algebra/vector-spaces). When $m_g < m_a$ for any eigenvalue, the matrix is defective and cannot be diagonalized.`,
          `For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, the eigenvalue $\\lambda = 2$ has $m_a = 2$ but $m_g = 1$ (the eigenspace is one-dimensional, spanned by $(1, 0)$). This matrix is not diagonalizable.`,
          <DiagramFrame
            key={'feature-matrix-properties-summary-spectral-properties-at-matrix'}
            id="properties-summary-spectral-properties-at-matrix"
            title="Summary: Spectral Properties at a Glance"
            source="/linear-algebra/eigen/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          <div key={'unit-defective'} dangerouslySetInnerHTML={{ __html: demoUnits.defective }} />,
          `A defective matrix is precisely one that cannot be diagonalised, which is why this gap is worth naming rather than treating as a curiosity.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Matching eigenvalues do not make two matrices similar.`,
        content: [
          `The two matrices above share their characteristic polynomial, trace and determinant, yet no change of basis turns one into the other: the first is diagonal and the second is defective. Shared features of this kind are compared in [similar matrices and spectral invariants](!/linear-algebra/eigen/properties#10).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the eigenvalues of inverses, powers and polynomials, shifting, the transpose, special matrix types, independence of eigenvectors, similar matrices, a summary, the dominant eigenvalue and common pitfalls.`,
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
          sectionsContent.obj2.content,
          `@academic[punchline:The determinant multiplies all $n$ eigenvalues, so a matrix is singular exactly when zero is one of them.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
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
            sheet={laEigenNotationSheet}
            current={'/linear-algebra/eigen/properties'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'proof-steps-eigenvalue-of-inverse-proof'}
            id="eigenvalue-of-inverse-proof"
            title="Eigenvalues of the inverse"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The one-line proof above, written out one step at a time from the eigenvalue equation."}
            after={"Applying $A^{-1}$ is the whole move; dividing by $\\lambda$ is safe because an invertible matrix never has the eigenvalue $0$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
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
          <DiagramFrame
            key={'proof-steps-eigenvalue-of-power-induction-proof'}
            id="eigenvalue-of-power-induction-proof"
            title="Eigenvalues of powers by induction"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The induction above in its three parts: the eigenvalue equation itself, the assumption for $k$, and the step to $k + 1$."}
            after={"The inductive step uses the eigenvalue equation twice: once through the assumption for $A^k$, and once more for the last factor $A$."}
          >
            <ProofSteps data={proofStepsData2} variant="induction" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <DiagramFrame
            key={'proof-steps-eigenvalue-of-polynomial-proof'}
            id="eigenvalue-of-polynomial-proof"
            title="Eigenvalues of a polynomial in a matrix"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The expansion above as a chain, one equality per line."}
            after={"Once each power $A^k$ acting on $\\mathbf{v}$ is replaced by $\\lambda^k$, the polynomial in $A$ becomes the same polynomial in $\\lambda$."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          `@academic[punchline:Any polynomial applied to a matrix is applied to each of its eigenvalues, while the eigenvectors stay where they are.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'proof-steps-eigenvalue-shift-proof'}
            id="eigenvalue-shift-proof"
            title="Proving the eigenvalue shift"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The proof above as a chain of three equalities."}
            after={"The identity matrix adds $c\\mathbf{v}$ to any vector, so the shift passes straight through to the eigenvalue and leaves $\\mathbf{v}$ alone."}
          >
            <ProofSteps data={proofStepsData4} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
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
            key={'feature-matrix-properties-eigenvalues-special-matrix-types-matrix'}
            id="properties-eigenvalues-special-matrix-types-matrix"
            title="Eigenvalues of Special Matrix Types"
            source="/linear-algebra/eigen/properties"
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
          <Theorem key={'thm-distinct-eigenvalues-independent'} id="distinct-eigenvalues-independent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-at-most-n-eigenvalues'} id="at-most-n-eigenvalues" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-distinct-eigenvectors-independence-proof'}
            id="distinct-eigenvectors-independence-proof"
            title="Independence of eigenvectors by induction"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The induction above in its three parts, with the inductive step broken into its six moves."}
            after={"The decisive move is subtracting $\\lambda_k$ times the original equation: it removes $\\mathbf{v}_k$ and leaves a relation among the first $k - 1$ vectors, where the hypothesis applies."}
          >
            <ProofSteps data={proofStepsData5} variant="induction" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
                  <div key={'unit-independence'} dangerouslySetInnerHTML={{ __html: demoUnits.independence }} />,
          `Distinct eigenvalues are therefore a sufficient condition for diagonalisability, though not a necessary one.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-similar-same-spectrum'} id="similar-same-spectrum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-and-matrix-eigenvalues'} id="map-and-matrix-eigenvalues" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-similar-matrices-eigenvector-proof'}
            id="similar-matrices-eigenvector-proof"
            title="Similar matrices share eigenvalues"
            source="/linear-algebra/eigen/properties"
            related={false}
            before={"The chain above, one equality per line."}
            after={"The cancellation of $P$ against $P^{-1}$ in the second line is the whole proof; the rest is the eigenvalue equation of $A$."}
          >
            <ProofSteps data={proofStepsData6} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj10.afterProof,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <div key={'unit-powerIteration'} dangerouslySetInnerHTML={{ __html: demoUnits.powerIteration }} />,
          `How fast it converges depends on the ratio |λ₂ / λ₁|: here 2/5, so each step shrinks the error by more than half.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-diagram'}
            id="spectral-properties"
            title="Spectral properties at a glance"
            source="/linear-algebra/eigen/properties"
          >
            <PropertyLawCard data={spectralProperties} theme="navy" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'obj13-mistakes'}
            id="eigen-property-pitfalls"
            title="Common pitfalls with the properties of eigenvalues"
            source="/linear-algebra/eigen/properties"
            after={sectionsContent.obj13.after}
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
        title:`Eigenvalue Properties FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Eigenvalue and Eigenvector</h1>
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