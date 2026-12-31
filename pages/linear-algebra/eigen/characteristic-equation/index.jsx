// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 aggregation, obj5 aggregation, obj10 summary capstone)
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
//   "characteristic equation",
//   "characteristic polynomial",
//   "eigenvalue equation",
//   "det(A - λI) = 0",
//   "find eigenvalues",
//   "characteristic polynomial calculator",
//   "algebraic multiplicity",
//   "Cayley-Hamilton theorem",
//   "eigenvalue polynomial",
//   "2x2 characteristic polynomial",
//   "3x3 characteristic polynomial",
//   "similar matrices eigenvalues",
//   "characteristic equation example",
//   "matrix eigenvalue formula"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — aggregation: 2×2 discriminant trichotomy
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Discriminant Δ = tr(A)² − 4·det(A)</th>
//       <th style="${tableHeaders.aggregation}">Eigenvalue type</th>
//       <th style="${tableHeaders.aggregation}">Independent real eigenvectors</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two distinct real eigenvalues</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 — always <a href="/linear-algebra/eigen/diagonalization" style="${linkStyle}">diagonalizable</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one repeated real eigenvalue</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 or 2 — diagonalizable only when A = λ · I (otherwise defective)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Δ &lt; 0</td>
//       <td style="padding: 12px 15px; color: #34495e;"><a href="/linear-algebra/eigen/complex" style="${linkStyle}">complex</a> conjugate pair a ± bi</td>
//       <td style="padding: 12px 15px; color: #34495e;">0 real (one conjugate pair of complex eigenvectors over ℂ)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj5 — aggregation: eigenvalue computation by matrix structure
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix structure</th>
//       <th style="${tableHeaders.aggregation}">How to find the eigenvalues</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries — read off by inspection</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular (upper or lower)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries (det of a triangular matrix is the product of its diagonal)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Block triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply the characteristic polynomials of each diagonal block; eigenvalues are the union of block eigenvalues</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General 2×2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula on λ² − tr(A)·λ + det(A) = 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General 3×3 or 4×4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expand det(A − λI) and factor (rational-root testing, cubic/quartic formulas, or inspection)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General n ≥ 5 (numerical)</td>
//       <td style="padding: 12px 15px; color: #34495e;">iterative algorithms such as <a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR iteration</a> — the polynomial is never formed explicitly</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: characteristic polynomial structure at a glance
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Aspect of p(λ) = det(A − λI), for n × n A</th>
//       <th style="${tableHeaders.summary}">Statement</th>
//       <th style="${tableHeaders.summary}">Connection</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Degree</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">deg p = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matches the matrix size</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leading term</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1)<sup>n</sup> λ<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign alternates with n; sometimes flipped to make it monic</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient of λ<sup>n−1</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1)<sup>n−1</sup> · tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of eigenvalues equals tr(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant term p(0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of eigenvalues equals det(A); A invertible ⟺ p(0) ≠ 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Roots</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the n eigenvalues with algebraic multiplicity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spectral characterization of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Similarity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">similar matrices share p(λ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p is a basis-independent invariant of the transformation</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cayley-Hamilton</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(A) = O (zero matrix)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>−1</sup> and high powers A<sup>k</sup> become polynomials in A of degree ≤ n − 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2×2 form</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(λ) = λ² − tr(A) · λ + det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discriminant Δ = tr² − 4·det classifies eigenvalue type</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3×3 form</td>
//       <td style="padding: 12px 15px; color: #34495e;">p(λ) = −λ³ + tr(A) · λ² − M₂ · λ + det(A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">M₂ is the sum of 2×2 principal minors</td>
//     </tr>
//   </tbody>
// </table>
// `


// //   const sectionsContent = {
// //   obj1: {
// //     title: `From Eigenvectors to the Determinant Condition`,
// //     content: `The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. This is a [homogeneous system](!/linear-algebra/linear-systems/homogeneous), and eigenvectors are its nontrivial solutions. Nontrivial solutions exist if and only if the coefficient matrix $A - \\lambda I$ is singular:

// // $$\\det(A - \\lambda I) = 0$$

// // This is the characteristic equation. It holds for exactly those values of $\\lambda$ that are eigenvalues of $A$. Every other value of $\\lambda$ makes $A - \\lambda I$ [invertible](!/linear-algebra/matrix/inverse), the system has only the trivial solution, and no eigenvector exists for that $\\lambda$.

// // The characteristic equation transforms the geometric question "which directions does $A$ preserve?" into the algebraic question "for which $\\lambda$ is this [determinant](!/linear-algebra/determinants) zero?"`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Characteristic Polynomial`,
// //     content: `The expression $p(\\lambda) = \\det(A - \\lambda I)$ is a polynomial of degree $n$ in the variable $\\lambda$. It is called the characteristic polynomial of $A$.

// // For an $n \\times n$ matrix, $p(\\lambda)$ has degree $n$ with leading term $(-1)^n \\lambda^n$. The constant term is $p(0) = \\det(A)$ — the determinant of the matrix itself. The coefficient of $\\lambda^{n-1}$ is $(-1)^{n-1}\\text{tr}(A)$, connecting the next-to-leading term to the [trace](!/linear-algebra/matrix/trace).

// // The eigenvalues are precisely the roots of $p(\\lambda) = 0$. Every root is an eigenvalue, and every eigenvalue is a root. The characteristic polynomial packages the entire eigenvalue structure of the matrix into a single algebraic expression.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Computing the Characteristic Polynomial: 2×2`,
// //     content: `For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the characteristic polynomial is

// // $$p(\\lambda) = \\det\\begin{pmatrix} a - \\lambda & b \\\\ c & d - \\lambda \\end{pmatrix} = (a - \\lambda)(d - \\lambda) - bc = \\lambda^2 - (a + d)\\lambda + (ad - bc)$$

// // This is $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A)$. The eigenvalues follow from the quadratic formula:

// // $$\\lambda = \\frac{\\text{tr}(A) \\pm \\sqrt{\\text{tr}(A)^2 - 4\\det(A)}}{2}$$

// // The discriminant $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ classifies the eigenvalue type. When $\\Delta > 0$, there are two distinct real eigenvalues. When $\\Delta = 0$, there is one repeated real eigenvalue. When $\\Delta < 0$, the eigenvalues are a [complex](!/linear-algebra/eigen/complex) conjugate pair.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\text{tr}(A) = 9$, $\\det(A) = 14$, $\\Delta = 81 - 56 = 25$. The eigenvalues are $\\lambda = \\frac{9 \\pm 5}{2}$, giving $\\lambda_1 = 7$ and $\\lambda_2 = 2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing the Characteristic Polynomial: 3×3`,
// //     content: `For a $3 \\times 3$ matrix, expanding $\\det(A - \\lambda I)$ using [cofactor](!/linear-algebra/determinants/cofactors) expansion produces a cubic polynomial:

// // $$p(\\lambda) = -\\lambda^3 + \\text{tr}(A)\\lambda^2 - (\\text{sum of } 2 \\times 2 \\text{ principal minors})\\lambda + \\det(A)$$

// // The computation is lengthier but follows the same cofactor mechanics as any $3 \\times 3$ determinant.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$, this is upper [triangular](!/linear-algebra/matrix/types), so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$:

// // $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// // The eigenvalues are $\\lambda = 1, 2, 3$ — readable directly from the diagonal. For triangular matrices, the characteristic polynomial always factors as the product of the diagonal terms, making the eigenvalues visible by inspection.

// // For non-triangular $3 \\times 3$ matrices, the cubic must be factored by finding rational roots (testing factors of the constant term), by inspection, or by the cubic formula.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Larger Matrices`,
// //     content: `For an $n \\times n$ matrix, the characteristic polynomial has degree $n$, and finding its roots becomes increasingly difficult as $n$ grows. There is no general closed-form formula for roots of polynomials of degree $5$ or higher (Abel-Ruffini theorem), so explicit factoring is limited to small matrices or matrices with special structure.

// // [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices are immediate: the eigenvalues are the diagonal entries. Block triangular matrices factor block by block: the characteristic polynomial is the product of the characteristic polynomials of the diagonal blocks.

// // For general large matrices, eigenvalues are computed numerically by iterative algorithms — most importantly the QR algorithm, which repeatedly applies [QR decompositions](!/linear-algebra/decompositions/qr) to converge on the eigenvalues without ever forming the characteristic polynomial explicitly. Computing the polynomial and then finding its roots is numerically unstable for large $n$ and is never used in practice.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Algebraic Multiplicity`,
// //     content: `If $\\lambda_0$ is a root of the characteristic polynomial $p(\\lambda)$, its algebraic multiplicity is the largest power $k$ such that $(\\lambda - \\lambda_0)^k$ divides $p(\\lambda)$. Equivalently, it is the multiplicity of $\\lambda_0$ as a root.

// // If $p(\\lambda) = (\\lambda - 2)^3(\\lambda + 1)$, then $\\lambda = 2$ has algebraic multiplicity $3$ and $\\lambda = -1$ has algebraic multiplicity $1$. The algebraic multiplicities of all eigenvalues sum to $n$ — the degree of the polynomial — when complex roots are included.

// // The algebraic multiplicity is an upper bound for the geometric multiplicity: $1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$. The geometric multiplicity is the dimension of the eigenspace, and it can be strictly smaller than the algebraic multiplicity. When this gap occurs for any eigenvalue, the matrix is not [diagonalizable](!/linear-algebra/eigen/diagonalization).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Finding Eigenvectors After Finding Eigenvalues`,
// //     content: `Once the eigenvalues are known, the eigenvectors for each $\\lambda_i$ are found by solving the homogeneous system $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$.

// // Row reduce $A - \\lambda_i I$ and express the general solution in parametric form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for the eigenspace $E_{\\lambda_i}$.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // For $\\lambda_1 = 5$: $A - 5I = \\begin{pmatrix} -4 & 2 \\\\ 4 & -2 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = t/2$. Eigenvector: $\\mathbf{v}_1 = (1, 2)^T$.

// // For $\\lambda_2 = -1$: $A + I = \\begin{pmatrix} 2 & 2 \\\\ 4 & 4 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = -t$. Eigenvector: $\\mathbf{v}_2 = (-1, 1)^T$.

// // Verification: $A\\mathbf{v}_1 = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix} = 5\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = -1 \\cdot \\mathbf{v}_2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Cayley-Hamilton Theorem`,
// //     content: `Every square matrix satisfies its own characteristic polynomial. If $p(\\lambda) = \\det(A - \\lambda I)$ is the characteristic polynomial, then

// // $$p(A) = 0$$

// // where $0$ is the zero matrix and $\\lambda$ is replaced by $A$ (with constant terms multiplied by $I$).

// // For example, if $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$, then $A^2 - 5A + 6I = O$. This can be rearranged to express $A^{-1}$ as a polynomial in $A$: $A^{-1} = \\frac{1}{6}(5I - A)$ (provided $\\det(A) = 6 \\neq 0$). More generally, the Cayley-Hamilton theorem guarantees that $A^{-1}$ can always be written as a polynomial in $A$ of degree at most $n - 1$.

// // The theorem also shows that any power $A^k$ with $k \\geq n$ can be reduced to a polynomial in $A$ of degree at most $n - 1$ — the characteristic polynomial provides a recurrence that expresses higher powers in terms of lower ones.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Characteristic Polynomial and Similarity`,
// //     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices have the same characteristic polynomial:

// // $$\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$$

// // The second equality uses the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)$, since $\\det(P^{-1})\\det(P) = 1$.

// // This means the characteristic polynomial is a property of the linear transformation itself, not of any particular matrix representation. Changing the basis changes the matrix but not the polynomial. Since the eigenvalues are the roots of the polynomial, similar matrices have the same eigenvalues with the same algebraic multiplicities.

// // The [trace](!/linear-algebra/matrix/trace) and [determinant](!/linear-algebra/determinants) are just two of the $n$ coefficients of the characteristic polynomial. The polynomial carries more information than either one alone — it determines the complete multiset of eigenvalues, not just their sum and product.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: The Characteristic Polynomial at a Glance`,
// //     content: `The characteristic polynomial p(λ) = det(A − λI) carries every spectral fact about A — its degree, individual coefficients, roots, and behavior under similarity all encode information about the matrix. The table below collects each structural property of the polynomial alongside its statement and the connection it makes to A.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 4 callouts (obj1 characteristic_equation direct, obj2 characteristic_polynomial inline-promote, obj3 characteristic_polynomial_2x2 inline-promote, obj8 cayley_hamilton direct)

// const sectionsContent = {
//   obj1: {
//     title: `From Eigenvectors to the Determinant Condition`,
//     content: `The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. This is a [homogeneous system](!/linear-algebra/linear-systems/homogeneous), and eigenvectors are its nontrivial solutions. Nontrivial solutions exist if and only if the coefficient matrix $A - \\lambda I$ is singular:

// @academic[formula_callout:characteristic_equation|Characteristic Equation|$$\\det(A - \\lambda I) = 0$$]@
// @academic[formulas_link:/linear-algebra/formulas#characteristic_equation]@

// This is the characteristic equation. It holds for exactly those values of $\\lambda$ that are eigenvalues of $A$. Every other value of $\\lambda$ makes $A - \\lambda I$ [invertible](!/linear-algebra/matrix/inverse), the system has only the trivial solution, and no eigenvector exists for that $\\lambda$.

// The characteristic equation transforms the geometric question "which directions does $A$ preserve?" into the algebraic question "for which $\\lambda$ is this [determinant](!/linear-algebra/determinants) zero?"`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Characteristic Polynomial`,
//     content: `The characteristic polynomial of $A$ is the determinant of $A - \\lambda I$ viewed as a function of $\\lambda$:

// @academic[formula_callout:characteristic_polynomial|Characteristic Polynomial|$$p(\\lambda) = \\det(A - \\lambda I)$$]@
// @academic[formulas_link:/linear-algebra/formulas#characteristic_polynomial]@

// It is a polynomial of degree $n$ in the variable $\\lambda$.

// For an $n \\times n$ matrix, $p(\\lambda)$ has degree $n$ with leading term $(-1)^n \\lambda^n$. The constant term is $p(0) = \\det(A)$ — the determinant of the matrix itself. The coefficient of $\\lambda^{n-1}$ is $(-1)^{n-1}\\text{tr}(A)$, connecting the next-to-leading term to the [trace](!/linear-algebra/matrix/trace).

// The eigenvalues are precisely the roots of $p(\\lambda) = 0$. Every root is an eigenvalue, and every eigenvalue is a root. The characteristic polynomial packages the entire eigenvalue structure of the matrix into a single algebraic expression.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Computing the Characteristic Polynomial: 2×2`,
//     content: `For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the characteristic polynomial is

// $$p(\\lambda) = \\det\\begin{pmatrix} a - \\lambda & b \\\\ c & d - \\lambda \\end{pmatrix} = (a - \\lambda)(d - \\lambda) - bc = \\lambda^2 - (a + d)\\lambda + (ad - bc)$$

// Rewritten in terms of trace and determinant:

// @academic[formula_callout:characteristic_polynomial_2x2|Characteristic Polynomial 2x2|$$p(\\lambda) = \\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#characteristic_polynomial_2x2]@

// The eigenvalues follow from the quadratic formula:

// $$\\lambda = \\frac{\\text{tr}(A) \\pm \\sqrt{\\text{tr}(A)^2 - 4\\det(A)}}{2}$$

// The discriminant $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ classifies the eigenvalue type. When $\\Delta > 0$, there are two distinct real eigenvalues. When $\\Delta = 0$, there is one repeated real eigenvalue. When $\\Delta < 0$, the eigenvalues are a [complex](!/linear-algebra/eigen/complex) conjugate pair.

// ## Worked Example

// For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\text{tr}(A) = 9$, $\\det(A) = 14$, $\\Delta = 81 - 56 = 25$. The eigenvalues are $\\lambda = \\frac{9 \\pm 5}{2}$, giving $\\lambda_1 = 7$ and $\\lambda_2 = 2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Characteristic Polynomial: 3×3`,
//     content: `For a $3 \\times 3$ matrix, expanding $\\det(A - \\lambda I)$ using [cofactor](!/linear-algebra/determinants/cofactors) expansion produces a cubic polynomial:

// $$p(\\lambda) = -\\lambda^3 + \\text{tr}(A)\\lambda^2 - (\\text{sum of } 2 \\times 2 \\text{ principal minors})\\lambda + \\det(A)$$

// The computation is lengthier but follows the same cofactor mechanics as any $3 \\times 3$ determinant.

// ## Worked Example

// For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$, this is upper [triangular](!/linear-algebra/matrix/types), so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$:

// $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// The eigenvalues are $\\lambda = 1, 2, 3$ — readable directly from the diagonal. For triangular matrices, the characteristic polynomial always factors as the product of the diagonal terms, making the eigenvalues visible by inspection.

// For non-triangular $3 \\times 3$ matrices, the cubic must be factored by finding rational roots (testing factors of the constant term), by inspection, or by the cubic formula.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Larger Matrices`,
//     content: `For an $n \\times n$ matrix, the characteristic polynomial has degree $n$, and finding its roots becomes increasingly difficult as $n$ grows. There is no general closed-form formula for roots of polynomials of degree $5$ or higher (Abel-Ruffini theorem), so explicit factoring is limited to small matrices or matrices with special structure.

// [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices are immediate: the eigenvalues are the diagonal entries. Block triangular matrices factor block by block: the characteristic polynomial is the product of the characteristic polynomials of the diagonal blocks.

// For general large matrices, eigenvalues are computed numerically by iterative algorithms — most importantly the QR algorithm, which repeatedly applies [QR decompositions](!/linear-algebra/decompositions/qr) to converge on the eigenvalues without ever forming the characteristic polynomial explicitly. Computing the polynomial and then finding its roots is numerically unstable for large $n$ and is never used in practice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Algebraic Multiplicity`,
//     content: `If $\\lambda_0$ is a root of the characteristic polynomial $p(\\lambda)$, its algebraic multiplicity is the largest power $k$ such that $(\\lambda - \\lambda_0)^k$ divides $p(\\lambda)$. Equivalently, it is the multiplicity of $\\lambda_0$ as a root.

// If $p(\\lambda) = (\\lambda - 2)^3(\\lambda + 1)$, then $\\lambda = 2$ has algebraic multiplicity $3$ and $\\lambda = -1$ has algebraic multiplicity $1$. The algebraic multiplicities of all eigenvalues sum to $n$ — the degree of the polynomial — when complex roots are included.

// The algebraic multiplicity is an upper bound for the geometric multiplicity: $1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$. The geometric multiplicity is the dimension of the eigenspace, and it can be strictly smaller than the algebraic multiplicity. When this gap occurs for any eigenvalue, the matrix is not [diagonalizable](!/linear-algebra/eigen/diagonalization).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Finding Eigenvectors After Finding Eigenvalues`,
//     content: `Once the eigenvalues are known, the eigenvectors for each $\\lambda_i$ are found by solving the homogeneous system $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$.

// Row reduce $A - \\lambda_i I$ and express the general solution in parametric form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for the eigenspace $E_{\\lambda_i}$.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// For $\\lambda_1 = 5$: $A - 5I = \\begin{pmatrix} -4 & 2 \\\\ 4 & -2 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = t/2$. Eigenvector: $\\mathbf{v}_1 = (1, 2)^T$.

// For $\\lambda_2 = -1$: $A + I = \\begin{pmatrix} 2 & 2 \\\\ 4 & 4 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = -t$. Eigenvector: $\\mathbf{v}_2 = (-1, 1)^T$.

// Verification: $A\\mathbf{v}_1 = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix} = 5\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = -1 \\cdot \\mathbf{v}_2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Cayley-Hamilton Theorem`,
//     content: `Every square matrix satisfies its own characteristic polynomial. If $p(\\lambda) = \\det(A - \\lambda I)$ is the characteristic polynomial, then

// @academic[formula_callout:cayley_hamilton|Cayley-Hamilton|$$p(A) = O$$]@
// @academic[formulas_link:/linear-algebra/formulas#cayley_hamilton]@

// where $O$ is the zero matrix and $\\lambda$ is replaced by $A$ (with constant terms multiplied by $I$).

// For example, if $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$, then $A^2 - 5A + 6I = O$. This can be rearranged to express $A^{-1}$ as a polynomial in $A$: $A^{-1} = \\frac{1}{6}(5I - A)$ (provided $\\det(A) = 6 \\neq 0$). More generally, the Cayley-Hamilton theorem guarantees that $A^{-1}$ can always be written as a polynomial in $A$ of degree at most $n - 1$.

// The theorem also shows that any power $A^k$ with $k \\geq n$ can be reduced to a polynomial in $A$ of degree at most $n - 1$ — the characteristic polynomial provides a recurrence that expresses higher powers in terms of lower ones.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Characteristic Polynomial and Similarity`,
//     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices have the same characteristic polynomial:

// $$\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$$

// The second equality uses the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)$, since $\\det(P^{-1})\\det(P) = 1$.

// This means the characteristic polynomial is a property of the linear transformation itself, not of any particular matrix representation. Changing the basis changes the matrix but not the polynomial. Since the eigenvalues are the roots of the polynomial, similar matrices have the same eigenvalues with the same algebraic multiplicities.

// The [trace](!/linear-algebra/matrix/trace) and [determinant](!/linear-algebra/determinants) are just two of the $n$ coefficients of the characteristic polynomial. The polynomial carries more information than either one alone — it determines the complete multiset of eigenvalues, not just their sum and product.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: The Characteristic Polynomial at a Glance`,
//     content: `The characteristic polynomial p(λ) = det(A − λI) carries every spectral fact about A — its degree, individual coefficients, roots, and behavior under similarity all encode information about the matrix. The table below collects each structural property of the polynomial alongside its statement and the connection it makes to A.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//    id: "intro",
//   title: `The Polynomial Whose Roots Are the Eigenvalues`,
//   content: `The eigenvalue problem Av = λv converts into a determinant condition: det(A − λI) = 0. This determinant is a polynomial in λ whose roots are the eigenvalues. Computing the characteristic polynomial and factoring it is the standard method for finding eigenvalues of small matrices — and the polynomial's coefficients encode the trace, determinant, and other invariants of the matrix.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the characteristic equation?",
//     answer: "The characteristic equation is det(A - λI) = 0. It arises from the eigenvector equation Av = λv rewritten as (A - λI)v = 0. Nontrivial solutions exist only when A - λI is singular, which happens when its determinant is zero.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the characteristic polynomial?",
//     answer: "The characteristic polynomial is p(λ) = det(A - λI), a degree-n polynomial for an n×n matrix. Its roots are the eigenvalues. The constant term is det(A), and the coefficient of λⁿ⁻¹ involves the trace.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you find the characteristic polynomial of a 2×2 matrix?",
//     answer: "For A = [[a,b],[c,d]]: p(λ) = λ² - tr(A)λ + det(A) = λ² - (a+d)λ + (ad-bc). Use the quadratic formula: λ = (tr(A) ± √(tr(A)² - 4det(A)))/2.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How do you find eigenvalues of a 3×3 matrix?",
//     answer: "Expand det(A - λI) using cofactors to get a cubic polynomial. For triangular matrices, eigenvalues are the diagonal entries. Otherwise, factor the cubic by finding rational roots or using the cubic formula.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How are eigenvalues found for large matrices?",
//     answer: "For n ≥ 5, no closed-form root formula exists (Abel-Ruffini). Large matrices use iterative algorithms like QR iteration, which converge to eigenvalues without forming the characteristic polynomial—direct polynomial root-finding is numerically unstable.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is algebraic multiplicity?",
//     answer: "Algebraic multiplicity is the power k such that (λ - λ₀)ᵏ divides the characteristic polynomial—the multiplicity of λ₀ as a root. It's an upper bound for geometric multiplicity. All algebraic multiplicities sum to n.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "How do you find eigenvectors after finding eigenvalues?",
//     answer: "For each eigenvalue λᵢ, solve the homogeneous system (A - λᵢI)v = 0. Row reduce A - λᵢI and express the solution in parametric form. Free variables give basis vectors for the eigenspace.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What is the Cayley-Hamilton theorem?",
//     answer: "Every matrix satisfies its own characteristic polynomial: p(A) = 0 (zero matrix). This lets you express A⁻¹ as a polynomial in A and reduce high powers Aᵏ to polynomials of degree at most n-1.",
//     sectionId: "8"
//   },
//   obj9: {
//     question: "Do similar matrices have the same characteristic polynomial?",
//     answer: "Yes. det(P⁻¹AP - λI) = det(A - λI) because det(P⁻¹)det(P) = 1. The characteristic polynomial is an invariant of the linear transformation, not the specific matrix representation. Similar matrices share eigenvalues with same multiplicities.",
//     sectionId: "9"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Characteristic Equation",
//     "description": "Learn the characteristic equation det(A - λI) = 0: characteristic polynomial, 2×2 and 3×3 examples, algebraic multiplicity, Cayley-Hamilton theorem, and similarity invariance.",
//     "url": "https://www.learnmathclass.com/linear-algebra/eigen/characteristic-equation",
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
//       "name": "Characteristic Equation"
//     },
//     "teaches": [
//       "Characteristic equation det(A - λI) = 0",
//       "Characteristic polynomial structure",
//       "2×2 and 3×3 eigenvalue computation",
//       "Algebraic multiplicity of eigenvalues",
//       "Finding eigenvectors from eigenvalues",
//       "Cayley-Hamilton theorem",
//       "Similarity invariance of characteristic polynomial"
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
//         "name": "Characteristic Equation",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen/characteristic-equation"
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
//     obj5Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Characteristic Equation: Polynomial & Eigenvalues | Learn Math Class",
//       description: "Learn the characteristic equation det(A - λI) = 0: characteristic polynomial, 2×2 and 3×3 examples, algebraic multiplicity, Cayley-Hamilton theorem, and similarity invariance.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/eigen/characteristic-equation",
//       name: "Characteristic Equation"
//     },
//   }
// }
//    }
// export default function CharacteristicEquationPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj5Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Characteristic Equation</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 aggregation, obj5 aggregation, obj10 summary capstone)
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
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The characteristic equation det(A − λI) = 0 turns the eigenvalue problem into a polynomial. The page derives it, computes the characteristic polynomial for 2×2, 3×3 and larger matrices, explains algebraic multiplicity, finds eigenvectors once the eigenvalues are known, and covers the Cayley-Hamilton theorem and similarity invariance.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">det(A &#8722; &#955;I) = 0</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">&#955;&#178; &#8722; (tr A)&#955; + det A = 0</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#955;&#8321; + &#955;&#8322; = tr A</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#955;&#8321;&#955;&#8322; = det A</text></svg>`,
}

// FeatureMatrix 2026-11-18: replaces the table obj5Table (matrix structure and how to find its eigenvalues); rows, wording and the link taken from the table; the Method tag restates the kind of work each row names.
const fm_eigenvalueByStructure = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  corner: 'Matrix structure',
  features: [
    { id: 'c0', name: 'Method', type: 'tag', tags: {
      read: { label: 'read off', color: '#2563EB', bg: '#dbeafe' },
      blocks: { label: 'block by block', color: '#2563EB', bg: '#dbeafe' },
      formula: { label: 'formula', color: '#06357A', bg: '#e8eefc' },
      factor: { label: 'expand and factor', color: '#06357A', bg: '#e8eefc' },
      numeric: { label: 'numerical', color: '#B45309', bg: '#fef3c7' },
    } },
    { id: 'c1', name: 'How to find the eigenvalues', type: 'text' },
  ],
  items: [
    { id: 'r1', name: 'Diagonal', values: { c0: 'read', c1: 'eigenvalues are the diagonal entries: read off by inspection' } },
    { id: 'r2', name: 'Triangular', sub: 'upper or lower', values: { c0: 'read', c1: 'eigenvalues are the diagonal entries (det of a triangular matrix is the product of its diagonal)' } },
    { id: 'r3', name: 'Block triangular', values: { c0: 'blocks', c1: 'multiply the characteristic polynomials of each diagonal block; eigenvalues are the union of block eigenvalues' } },
    { id: 'r4', name: 'General $2 \\times 2$', values: { c0: 'formula', c1: 'quadratic formula on $\\lambda^2 - \\operatorname{tr}(A)\\,\\lambda + \\det(A) = 0$' } },
    { id: 'r5', name: 'General $3 \\times 3$ or $4 \\times 4$', values: { c0: 'factor', c1: 'expand $\\det(A - \\lambda I)$ and factor (rational-root testing, cubic/quartic formulas, or inspection)' } },
    { id: 'r6', name: 'General $n \\geq 5$', sub: 'numerical', values: { c0: 'numeric', c1: 'iterative algorithms such as [QR iteration](!/linear-algebra/decompositions/qr); the polynomial is never formed explicitly' } },
  ],
}
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import eigenDiagrams from '@/app/components/linear-algebra copy/matrix/eigenDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laEigenNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-eigen'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Computing the Characteristic Polynomial: 2×2"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Discriminant Δ = tr(A)² − 4·det(A)","features":[{"id":"c1","name":"Eigenvalue type","type":"text"},{"id":"c2","name":"Independent real eigenvectors","type":"text"}],"items":[{"id":"r1","name":"Δ > 0","values":{"c1":"two distinct real eigenvalues","c2":"2 — always [diagonalizable](!/linear-algebra/eigen/diagonalization)"}},{"id":"r2","name":"Δ = 0","values":{"c1":"one repeated real eigenvalue","c2":"1 or 2 — diagonalizable only when A = λ · I (otherwise defective)"}},{"id":"r3","name":"Δ < 0","values":{"c1":"[complex](!/linear-algebra/eigen/complex) conjugate pair a ± bi","c2":"0 real (one conjugate pair of complex eigenvectors over ℂ)"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the characteristic polynomial", href: "/linear-algebra/eigen/methods/characteristic-polynomial", desc: "Subtract $\\lambda$ down the diagonal, take $\\det(A - \\lambda I)$ and expand it into a polynomial in $\\lambda$.", level: "composite", here: "#3" },
      { skill: "Find eigenvectors", href: "/linear-algebra/eigen/methods/eigenvectors", desc: "For each eigenvalue, row reduce $A - \\lambda I$ and solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$.", level: "composite", here: "#7" },
    ] },
    { title: "More eigenvalue methods", items: [
      { skill: "Find eigenvalues", href: "/linear-algebra/eigen/methods/eigenvalues", desc: "Solve the characteristic equation $\\det(A - \\lambda I) = 0$ and check the roots against the trace and determinant.", level: "composite" },
      { skill: "Find complex eigenvalues and eigenvectors", href: "/linear-algebra/eigen/methods/complex-eigenvalues", desc: "A negative discriminant gives $\\lambda = a \\pm bi$; one complex eigenvector gives the real rotation-scaling form.", level: "composite" },
      { skill: "Find a basis for an eigenspace", href: "/linear-algebra/eigen/methods/eigenspace-basis", desc: "Row reduce $A - \\lambda I$, write the null space in parametric form and take one vector per free variable.", level: "composite" },
      { skill: "Diagonalize a matrix", href: "/linear-algebra/eigen/methods/diagonalization", desc: "Put eigenvectors in the columns of $P$ and eigenvalues on the diagonal of $D$, then check $AP = PD$.", level: "composite" },
    ] },
    { title: "Determinant methods", items: [
      { skill: "Find a determinant by cofactor expansion", href: "/linear-algebra/determinants/methods/cofactor-expansion", desc: "Expand along the row or column with the most zeros: entry times sign times minor, added up.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
    { title: "Vector methods", items: [
      { skill: "Compute the cross product", href: "/linear-algebra/vectors/methods/cross-product", desc: "Expand a 3×3 determinant with i, j, k in the top row; mind the minus sign on the middle term.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/eigen/methods", label: "All eigenvalue methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/eigen/characteristic-equation')
const keyWords = [
  "characteristic equation",
  "characteristic polynomial",
  "eigenvalue equation",
  "det(A - λI) = 0",
  "find eigenvalues",
  "characteristic polynomial calculator",
  "algebraic multiplicity",
  "Cayley-Hamilton theorem",
  "eigenvalue polynomial",
  "2x2 characteristic polynomial",
  "3x3 characteristic polynomial",
  "similar matrices eigenvalues",
  "characteristic equation example",
  "matrix eigenvalue formula"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — aggregation: 2×2 discriminant trichotomy
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Discriminant Δ = tr(A)² − 4·det(A)</th>
      <th style="${tableHeaders.aggregation}">Eigenvalue type</th>
      <th style="${tableHeaders.aggregation}">Independent real eigenvectors</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two distinct real eigenvalues</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 — always <a href="/linear-algebra/eigen/diagonalization" style="${linkStyle}">diagonalizable</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one repeated real eigenvalue</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 or 2 — diagonalizable only when A = λ · I (otherwise defective)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Δ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/linear-algebra/eigen/complex" style="${linkStyle}">complex</a> conjugate pair a ± bi</td>
      <td style="padding: 12px 15px; color: #34495e;">0 real (one conjugate pair of complex eigenvectors over ℂ)</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation: eigenvalue computation by matrix structure
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix structure</th>
      <th style="${tableHeaders.aggregation}">How to find the eigenvalues</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries — read off by inspection</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular (upper or lower)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues are the diagonal entries (det of a triangular matrix is the product of its diagonal)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Block triangular</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply the characteristic polynomials of each diagonal block; eigenvalues are the union of block eigenvalues</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General 2×2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula on λ² − tr(A)·λ + det(A) = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General 3×3 or 4×4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expand det(A − λI) and factor (rational-root testing, cubic/quartic formulas, or inspection)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General n ≥ 5 (numerical)</td>
      <td style="padding: 12px 15px; color: #34495e;">iterative algorithms such as <a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR iteration</a> — the polynomial is never formed explicitly</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: characteristic polynomial structure at a glance
// obj10 — what the coefficients carry, what the roots carry, and the closed forms
const characteristicPolynomial = {
  kicker: 'Eigen \u00B7 characteristic polynomial',
  title: 'What the polynomial encodes',
  tallyLabel: 'readings',
  intro: 'The roots give the eigenvalues, which is the reason to form it. The coefficients give trace and determinant for free, which is the reason it is worth reading rather than only solving.',
  footnote: 'Every entry is a property of the transformation rather than of the matrix expressing it: similar matrices have the same polynomial, so all of trace, determinant and spectrum survive a change of basis. That invariance is what makes the polynomial a description of the map and not merely of the array.',
  groups: [
    {
      heading: 'What the coefficients carry',
      identities: [
        {
          name: 'Degree and leading term',
          anchor: '#2',
          formula: '$\\deg p = n$, leading term $(-1)^n\\lambda^n$',
          condition: 'the sign alternates with $n$',
          note: 'One root per dimension, counted with multiplicity, over $\\mathbb{C}$. Some texts negate the whole polynomial to make it monic \u2014 harmless, but it flips the sign of every coefficient below, so the convention has to be fixed before the formulas are quoted.',
        },
        {
          name: 'Coefficient of $\\lambda^{n-1}$',
          anchor: '#2',
          formula: '$\\sum \\lambda_i = \\operatorname{tr}(A)$',
          condition: 'with algebraic multiplicity',
          note: 'The [trace](!/linear-algebra/matrix/trace) is available without solving anything \u2014 it is the sum of the diagonal, and the polynomial says that sum is also the sum of the roots. A cheap consistency check on any eigenvalue computation.',
        },
        {
          name: 'Constant term',
          anchor: '#2',
          formula: '$p(0) = \\det(A) = \\prod \\lambda_i$',
          condition: 'always',
          key: true,
          note: 'Setting $\\lambda = 0$ in $\\det(A - \\lambda I)$ leaves $\\det(A)$. So $A$ is [invertible](!/linear-algebra/matrix/inverse) exactly when $p(0) \\neq 0$, which is the same as saying no eigenvalue is zero \u2014 three statements that turn out to be one.',
        },
      ],
    },
    {
      heading: 'What the roots carry',
      identities: [
        {
          name: 'Roots are the eigenvalues',
          anchor: '#1',
          formula: '$p(\\lambda) = 0 \\iff \\lambda$ is an eigenvalue',
          condition: 'over $\\mathbb{C}$, with multiplicity',
          key: true,
          note: 'The determinant condition is what turns &quot;$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ has a nontrivial solution&quot; into an equation that can be solved. Over $\\mathbb{R}$ some roots may not exist \u2014 a rotation has none \u2014 which is why the spectrum is stated over $\\mathbb{C}$.',
        },
        {
          name: 'Algebraic multiplicity',
          anchor: '#6',
          formula: 'multiplicity of $\\lambda$ as a root',
          condition: '$m_g \\leq m_a$, never the reverse',
          strict: true,
          note: 'How many times a root repeats, which is not the same as how many independent eigenvectors it has. When the geometric count falls short the matrix is defective and cannot be [diagonalized](!/linear-algebra/eigen/diagonalization) \u2014 the polynomial cannot detect this on its own. Enter a defective matrix in the [matrix diagonalization visualizer](!/linear-algebra/visual-tools/matrix-diagonalization) to see where the process stops.',
        },
        {
          name: 'Similarity invariance',
          anchor: '#9',
          formula: '$p_{P^{-1}AP}(\\lambda) = p_A(\\lambda)$',
          condition: '$P$ invertible',
          note: 'Similar matrices share the polynomial, hence the eigenvalues, trace and determinant. Two matrices with different characteristic polynomials cannot represent the same transformation in different bases \u2014 which makes $p$ a usable test for similarity in one direction.',
        },
      ],
    },
    {
      heading: 'Closed forms and consequences',
      identities: [
        {
          name: '2\u00D72 form',
          anchor: '#3',
          formula: '$p(\\lambda) = \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A)$',
          condition: 'worth memorising',
          note: 'The discriminant $\\operatorname{tr}^2 - 4\\det$ classifies the pair before any solving: positive gives two distinct reals, zero gives a repeated root, negative gives a [complex conjugate](!/linear-algebra/eigen/complex) pair.',
        },
        {
          name: '3\u00D73 form',
          anchor: '#4',
          formula: '$-\\lambda^3 + \\operatorname{tr}(A)\\lambda^2 - M_2\\lambda + \\det(A)$',
          condition: '$M_2$ = sum of principal $2 \\times 2$ minors',
          note: 'The pattern continues: each coefficient is a sum of principal minors of one size. Beyond $3 \\times 3$ the expansion is not worth doing by hand, and numerical work does not compute the polynomial at all.',
        },
        {
          name: 'Cayley\u2013Hamilton',
          anchor: '#8',
          formula: '$p(A) = O$',
          condition: 'every square matrix satisfies its own polynomial',
          key: true,
          note: 'Substituting the matrix into its own characteristic polynomial gives the zero matrix. The practical consequence is that $A^n$ can be rewritten in terms of lower powers, so any power or the inverse is a polynomial in $A$ of degree below $n$.',
        },
      ],
    },
  ],
}


//   const sectionsContent = {
//   obj1: {
//     title: `From Eigenvectors to the Determinant Condition`,
//     content: `The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. This is a [homogeneous system](!/linear-algebra/linear-systems/homogeneous), and eigenvectors are its nontrivial solutions. Nontrivial solutions exist if and only if the coefficient matrix $A - \\lambda I$ is singular:

// $$\\det(A - \\lambda I) = 0$$

// This is the characteristic equation. It holds for exactly those values of $\\lambda$ that are eigenvalues of $A$. Every other value of $\\lambda$ makes $A - \\lambda I$ [invertible](!/linear-algebra/matrix/inverse), the system has only the trivial solution, and no eigenvector exists for that $\\lambda$.

// The characteristic equation transforms the geometric question "which directions does $A$ preserve?" into the algebraic question "for which $\\lambda$ is this [determinant](!/linear-algebra/determinants) zero?"`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Characteristic Polynomial`,
//     content: `The expression $p(\\lambda) = \\det(A - \\lambda I)$ is a polynomial of degree $n$ in the variable $\\lambda$. It is called the characteristic polynomial of $A$.

// For an $n \\times n$ matrix, $p(\\lambda)$ has degree $n$ with leading term $(-1)^n \\lambda^n$. The constant term is $p(0) = \\det(A)$ — the determinant of the matrix itself. The coefficient of $\\lambda^{n-1}$ is $(-1)^{n-1}\\text{tr}(A)$, connecting the next-to-leading term to the [trace](!/linear-algebra/matrix/trace).

// The eigenvalues are precisely the roots of $p(\\lambda) = 0$. Every root is an eigenvalue, and every eigenvalue is a root. The characteristic polynomial packages the entire eigenvalue structure of the matrix into a single algebraic expression.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Computing the Characteristic Polynomial: 2×2`,
//     content: `For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the characteristic polynomial is

// $$p(\\lambda) = \\det\\begin{pmatrix} a - \\lambda & b \\\\ c & d - \\lambda \\end{pmatrix} = (a - \\lambda)(d - \\lambda) - bc = \\lambda^2 - (a + d)\\lambda + (ad - bc)$$

// This is $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A)$. The eigenvalues follow from the quadratic formula:

// $$\\lambda = \\frac{\\text{tr}(A) \\pm \\sqrt{\\text{tr}(A)^2 - 4\\det(A)}}{2}$$

// The discriminant $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ classifies the eigenvalue type. When $\\Delta > 0$, there are two distinct real eigenvalues. When $\\Delta = 0$, there is one repeated real eigenvalue. When $\\Delta < 0$, the eigenvalues are a [complex](!/linear-algebra/eigen/complex) conjugate pair.

// ## Worked Example

// For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\text{tr}(A) = 9$, $\\det(A) = 14$, $\\Delta = 81 - 56 = 25$. The eigenvalues are $\\lambda = \\frac{9 \\pm 5}{2}$, giving $\\lambda_1 = 7$ and $\\lambda_2 = 2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Characteristic Polynomial: 3×3`,
//     content: `For a $3 \\times 3$ matrix, expanding $\\det(A - \\lambda I)$ using [cofactor](!/linear-algebra/determinants/cofactors) expansion produces a cubic polynomial:

// $$p(\\lambda) = -\\lambda^3 + \\text{tr}(A)\\lambda^2 - (\\text{sum of } 2 \\times 2 \\text{ principal minors})\\lambda + \\det(A)$$

// The computation is lengthier but follows the same cofactor mechanics as any $3 \\times 3$ determinant.

// ## Worked Example

// For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$, this is upper [triangular](!/linear-algebra/matrix/types), so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$:

// $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// The eigenvalues are $\\lambda = 1, 2, 3$ — readable directly from the diagonal. For triangular matrices, the characteristic polynomial always factors as the product of the diagonal terms, making the eigenvalues visible by inspection.

// For non-triangular $3 \\times 3$ matrices, the cubic must be factored by finding rational roots (testing factors of the constant term), by inspection, or by the cubic formula.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Larger Matrices`,
//     content: `For an $n \\times n$ matrix, the characteristic polynomial has degree $n$, and finding its roots becomes increasingly difficult as $n$ grows. There is no general closed-form formula for roots of polynomials of degree $5$ or higher (Abel-Ruffini theorem), so explicit factoring is limited to small matrices or matrices with special structure.

// [Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices are immediate: the eigenvalues are the diagonal entries. Block triangular matrices factor block by block: the characteristic polynomial is the product of the characteristic polynomials of the diagonal blocks.

// For general large matrices, eigenvalues are computed numerically by iterative algorithms — most importantly the QR algorithm, which repeatedly applies [QR decompositions](!/linear-algebra/decompositions/qr) to converge on the eigenvalues without ever forming the characteristic polynomial explicitly. Computing the polynomial and then finding its roots is numerically unstable for large $n$ and is never used in practice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Algebraic Multiplicity`,
//     content: `If $\\lambda_0$ is a root of the characteristic polynomial $p(\\lambda)$, its algebraic multiplicity is the largest power $k$ such that $(\\lambda - \\lambda_0)^k$ divides $p(\\lambda)$. Equivalently, it is the multiplicity of $\\lambda_0$ as a root.

// If $p(\\lambda) = (\\lambda - 2)^3(\\lambda + 1)$, then $\\lambda = 2$ has algebraic multiplicity $3$ and $\\lambda = -1$ has algebraic multiplicity $1$. The algebraic multiplicities of all eigenvalues sum to $n$ — the degree of the polynomial — when complex roots are included.

// The algebraic multiplicity is an upper bound for the geometric multiplicity: $1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$. The geometric multiplicity is the dimension of the eigenspace, and it can be strictly smaller than the algebraic multiplicity. When this gap occurs for any eigenvalue, the matrix is not [diagonalizable](!/linear-algebra/eigen/diagonalization).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Finding Eigenvectors After Finding Eigenvalues`,
//     content: `Once the eigenvalues are known, the eigenvectors for each $\\lambda_i$ are found by solving the homogeneous system $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$.

// Row reduce $A - \\lambda_i I$ and express the general solution in parametric form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for the eigenspace $E_{\\lambda_i}$.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// For $\\lambda_1 = 5$: $A - 5I = \\begin{pmatrix} -4 & 2 \\\\ 4 & -2 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = t/2$. Eigenvector: $\\mathbf{v}_1 = (1, 2)^T$.

// For $\\lambda_2 = -1$: $A + I = \\begin{pmatrix} 2 & 2 \\\\ 4 & 4 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = -t$. Eigenvector: $\\mathbf{v}_2 = (-1, 1)^T$.

// Verification: $A\\mathbf{v}_1 = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix} = 5\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = -1 \\cdot \\mathbf{v}_2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Cayley-Hamilton Theorem`,
//     content: `Every square matrix satisfies its own characteristic polynomial. If $p(\\lambda) = \\det(A - \\lambda I)$ is the characteristic polynomial, then

// $$p(A) = 0$$

// where $0$ is the zero matrix and $\\lambda$ is replaced by $A$ (with constant terms multiplied by $I$).

// For example, if $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$, then $A^2 - 5A + 6I = O$. This can be rearranged to express $A^{-1}$ as a polynomial in $A$: $A^{-1} = \\frac{1}{6}(5I - A)$ (provided $\\det(A) = 6 \\neq 0$). More generally, the Cayley-Hamilton theorem guarantees that $A^{-1}$ can always be written as a polynomial in $A$ of degree at most $n - 1$.

// The theorem also shows that any power $A^k$ with $k \\geq n$ can be reduced to a polynomial in $A$ of degree at most $n - 1$ — the characteristic polynomial provides a recurrence that expresses higher powers in terms of lower ones.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Characteristic Polynomial and Similarity`,
//     content: `[Similar](!/linear-algebra/transformations/basis-change) matrices have the same characteristic polynomial:

// $$\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$$

// The second equality uses the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)$, since $\\det(P^{-1})\\det(P) = 1$.

// This means the characteristic polynomial is a property of the linear transformation itself, not of any particular matrix representation. Changing the basis changes the matrix but not the polynomial. Since the eigenvalues are the roots of the polynomial, similar matrices have the same eigenvalues with the same algebraic multiplicities.

// The [trace](!/linear-algebra/matrix/trace) and [determinant](!/linear-algebra/determinants) are just two of the $n$ coefficients of the characteristic polynomial. The polynomial carries more information than either one alone — it determines the complete multiset of eigenvalues, not just their sum and product.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: The Characteristic Polynomial at a Glance`,
//     content: `The characteristic polynomial p(λ) = det(A − λI) carries every spectral fact about A — its degree, individual coefficients, roots, and behavior under similarity all encode information about the matrix. The table below collects each structural property of the polynomial alongside its statement and the connection it makes to A.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 4 callouts (obj1 characteristic_equation direct, obj2 characteristic_polynomial inline-promote, obj3 characteristic_polynomial_2x2 inline-promote, obj8 cayley_hamilton direct)

// Concept introduction (section 1, "From Eigenvectors to the Determinant
// Condition") — template C, failure first. Running instance: A with rows
// (5, 2), (3, 4), the matrix of the section 3 worked example, eigenvalues 2
// and 7; picture: the eigenvalue tool's frozen shift state. Old obj1 text is
// kept in sectionsContent.obj1, unused; its formula box with link and three
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciGuessTable = ciTableOpen(['guess for λ', 'A − λI (rows)', 'det(A − λI)', 'nonzero v with (A − λI)v = 0?']) +
  ciRow(['1', '(4, 2), (3, 3)', '6', 'no — only v = 0']) +
  ciRow(['2', '(3, 2), (3, 2)', '0', 'yes: v = (2, −3)'], { shade: true, color: '#2563EB', cols: [2, 3] }) +
  ciRow(['3', '(2, 2), (3, 1)', '−4', 'no — only v = 0']) +
  ciRow(['7', '(−2, 2), (3, −3)', '0', 'yes: v = (1, 1)'], { shade: true, last: true, color: '#2563EB', cols: [2, 3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `From Eigenvectors to the Determinant Condition`,
    content: `The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. This is a [homogeneous system](!/linear-algebra/linear-systems/homogeneous), and eigenvectors are its nontrivial solutions. Nontrivial solutions exist if and only if the coefficient matrix $A - \\lambda I$ is singular:

@academic[formula_callout:characteristic_equation|Characteristic Equation|$$\\det(A - \\lambda I) = 0$$]@
@academic[formulas_link:/linear-algebra/formulas#characteristic_equation]@

This is the characteristic equation. It holds for exactly those values of $\\lambda$ that are eigenvalues of $A$. Every other value of $\\lambda$ makes $A - \\lambda I$ [invertible](!/linear-algebra/matrix/inverse), the system has only the trivial solution, and no eigenvector exists for that $\\lambda$.

The characteristic equation transforms the geometric question "which directions does $A$ preserve?" into the algebraic question "for which $\\lambda$ is this [determinant](!/linear-algebra/determinants) zero?"`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Eigenvalue Notation`,
    lead: `The Greek letter no one dares rename, the identity matrix that must not be dropped, and the subscript that names a space after a number.`,
    inherited: `$\\det$ and its bars — [determinant notation](!/linear-algebra/determinants/properties#notation); $I$ and matrix algebra — [matrix notation](!/linear-algebra/matrix/operations#notation); $\\text{Null}$ — [the four subspaces](!/linear-algebra/vector-spaces/fundamental-spaces#notation).`,
    entries: [
      {
        id: 'lambda-reserved',
        tex: `$A\\mathbf{v} = \\lambda\\mathbf{v}$`,
        read: `A v equals lambda v`,
        means: `$\\lambda$ is the subject's reserved letter — eigenvalues are $\\lambda$ in every textbook on earth, enumerated $\\lambda_1, \\lambda_2, \\ldots$ when there are several. The defining equation reads as a balance: matrix action on the left, plain scaling on the right, same vector both sides.`,
        cases: `The full set of eigenvalues has its own mark in advanced texts: the spectrum $\\sigma(A)$ — a set-valued operator, sibling to $\\text{Col}$ and $\\text{Null}$.`,
        alsoWritten: `$\\mu$ when $\\lambda$ is spoken for, in perturbation and two-matrix arguments.`,
        confusedWith: `A matrix. $\\lambda$ is a **scalar** — which is exactly why $A - \\lambda$ is illegal and the next entry's $I$ exists.`,
      },
      {
        id: 'lambda-i-object',
        tex: `$\\det(A - \\lambda I) = 0$`,
        read: `The determinant of A minus lambda I, set to zero`,
        means: `The $I$ is load-bearing: a scalar cannot be subtracted from a matrix, so $\\lambda$ must first become $\\lambda I$ — a scaling of the identity. Writing $A - \\lambda$ is the classic species error; the notation $A - \\lambda I$ is its permanent correction. The equation itself is derived in **From Eigenvectors to the Determinant Condition** above.`,
        cases: `Two sign conventions circulate: $\\det(A - \\lambda I)$ — this site's, keeping $A$ first — and $\\det(\\lambda I - A)$, which makes the polynomial monic. They differ by $(-1)^n$; the roots, being what matters, agree.`,
        alsoWritten: `$p(\\lambda)$, or $p_A(\\lambda)$ with the matrix as subscript — the [characteristic polynomial](!/linear-algebra/eigen/characteristic-equation) named as a function, per **The Characteristic Polynomial** below.`,
        confusedWith: `An equation to solve for $A$. The unknown is $\\lambda$ — the matrix is data, the scalar is the variable, an inversion of the usual roles that the notation quietly performs.`,
      },
      {
        id: 'eigenspace-subscript',
        tex: `$E_{\\lambda} = \\text{Null}(A - \\lambda I)$`,
        read: `The eigenspace for lambda`,
        means: `A space named after a number: the subscript on $E_{\\lambda}$ is the eigenvalue whose eigenvectors (plus $\\mathbf{0}$) fill it. One subscripted letter per eigenvalue — $E_3$ is the eigenspace for $\\lambda = 3$, not a third eigenspace.`,
        cases: `Each $\\lambda$ carries two counted quantities: algebraic multiplicity — its exponent as a root of $p(\\lambda)$, the [multiplicity notation](!/algebra/polynomials/roots#notation) of polynomials — and geometric multiplicity, $\\dim E_{\\lambda}$. The pair drives **Algebraic Multiplicity** below and the whole of diagonalization.`,
        alsoWritten: `$\\ker(A - \\lambda I)$ — the map-dialect spelling, per [kernel notation](!/linear-algebra/transformations/image-kernel#notation).`,
        confusedWith: `The standard-basis letter. $\\mathbf{e}_i$ is a basis vector, $E_{ij}$ a matrix unit, $E_{\\lambda}$ an eigenspace — one letter, three species, separated by bold, double subscripts, and a Greek subscript respectively.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/eigen`,
    parentLabel: `Eigenvalues and Eigenvectors`,
  },
  obj2: {
    title: `The Characteristic Polynomial`,
    content: `The characteristic polynomial of $A$ is the determinant of $A - \\lambda I$ viewed as a function of $\\lambda$:

@academic[formula_callout:characteristic_polynomial|Characteristic Polynomial|$$p(\\lambda) = \\det(A - \\lambda I)$$]@
@academic[formulas_link:/linear-algebra/formulas#characteristic_polynomial]@

It is a polynomial of degree $n$ in the variable $\\lambda$.

For an $n \\times n$ matrix, $p(\\lambda)$ has degree $n$ with leading term $(-1)^n \\lambda^n$. The constant term is $p(0) = \\det(A)$ — the determinant of the matrix itself. The coefficient of $\\lambda^{n-1}$ is $(-1)^{n-1}\\text{tr}(A)$, [connecting the next-to-leading term](https://linearalgebranotes.com/eigen/characteristic-polynomial#rule-trace-coefficient) to the [trace](!/linear-algebra/matrix/trace).

[The eigenvalues are precisely the roots](!#eigenvalue-iff-det-zero) of $p(\\lambda) = 0$.

[Every root is an eigenvalue, and every eigenvalue is a root](https://linearalgebranotes.com/eigen/characteristic-polynomial#rule-roots). The characteristic polynomial packages the entire eigenvalue structure of the matrix into a single algebraic expression.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Computing the Characteristic Polynomial: 2×2`,
    content: `For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the characteristic polynomial is

@academic[formula_callout:Computing the Characteristic Polynomial: 2×2
$$p(\\lambda) = \\det\\begin{pmatrix} a - \\lambda & b \\\\ c & d - \\lambda \\end{pmatrix} = (a - \\lambda)(d - \\lambda) - bc = \\lambda^2 - (a + d)\\lambda + (ad - bc)$$]@

Rewritten in terms of trace and determinant:

@academic[formula_callout:characteristic_polynomial_2x2|Characteristic Polynomial 2x2|$$p(\\lambda) = \\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#characteristic_polynomial_2x2]@

The eigenvalues follow from the quadratic formula:

@academic[formula_callout:Computing the Characteristic Polynomial: 2×2
$$\\lambda = \\frac{\\text{tr}(A) \\pm \\sqrt{\\text{tr}(A)^2 - 4\\det(A)}}{2}$$]@

The discriminant $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ [classifies the eigenvalue type](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-two-by-two). When $\\Delta > 0$, there are two distinct real eigenvalues. When $\\Delta = 0$, there is one repeated real eigenvalue. When $\\Delta < 0$, the eigenvalues are a [complex](!/linear-algebra/eigen/complex) conjugate pair.

@academic[example:Worked Example

For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$: $\\text{tr}(A) = 9$, $\\det(A) = 14$, $\\Delta = 81 - 56 = 25$. The eigenvalues are $\\lambda = \\frac{9 \\pm 5}{2}$, giving $\\lambda_1 = 7$ and $\\lambda_2 = 2$.]@

@academic[pitfall,aside:true,width:35%:Flipping the sign of the trace term
Writing $p(\\lambda) = \\lambda^2 + \\text{tr}(A)\\lambda + \\det(A)$ for $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ gives $\\lambda^2 + 9\\lambda + 14 = (\\lambda + 7)(\\lambda + 2)$ and the eigenvalues $-7$ and $-2$. With the middle term $-\\text{tr}(A)\\lambda$, the roots are $7$ and $2$.
[Read more](!#pitfall-flipping-the-sign-of-the-trace-term)]@

In the worked example, both inputs to the formula are read straight off the matrix: the trace $5 + 4 = 9$ from the diagonal, and the determinant $5 \\cdot 4 - 2 \\cdot 3 = 14$ from the product of the diagonal entries minus the product of the off-diagonal ones. Nothing else about the matrix is needed. The discriminant, computed from the same two numbers, already showed that the two eigenvalues would be real and distinct before either was found.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Computing the Characteristic Polynomial: 3×3`,
    content: `For a $3 \\times 3$ matrix, expanding $\\det(A - \\lambda I)$ using [cofactor](!/linear-algebra/determinants/cofactors) expansion [produces a cubic polynomial](https://calculatematrix.com/matrix-calculators/characteristic-polynomial#methods):

@academic[formula_callout:Computing the Characteristic Polynomial: 3×3
$$p(\\lambda) = -\\lambda^3 + \\text{tr}(A)\\lambda^2 - (\\text{sum of } 2 \\times 2 \\text{ principal minors})\\lambda + \\det(A)$$]@

The computation is lengthier but follows the same cofactor mechanics as any $3 \\times 3$ determinant.

## Worked Example

For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$, this is upper [triangular](!/linear-algebra/matrix/types), so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$:

@academic[formula_callout:Computing the Characteristic Polynomial: 3×3
$$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$]@

@academic[fact,id:triangular-eigenvalues-diagonal:The eigenvalues of a triangular matrix are its diagonal entries
Finding eigenvalues usually means solving a polynomial equation. For a triangular matrix nothing has to be solved: $A - \\lambda I$ is triangular as well, so its determinant is the product $(a_{11} - \\lambda) \\cdots (a_{nn} - \\lambda)$, and the roots can be read from the diagonal.
---
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
builton: Triangular matrix | /linear-algebra/definitions#triangular_matrix
builton: The determinant of a triangular matrix | /linear-algebra/determinants/properties#det-triangular
summary: For a triangular matrix the characteristic polynomial is already factored.
===
The eigenvalues are $\\lambda = 1, 2, 3$ — readable directly from the diagonal. For non-triangular $3 \\times 3$ matrices, [the cubic must be factored](https://calculatematrix.com/matrix-calculators/eigenvalues#algorithm) by finding rational roots (testing factors of the constant term), by inspection, or by the cubic formula.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Larger Matrices`,
    content: `For an $n \\times n$ matrix, the characteristic polynomial has degree $n$, and finding its roots becomes increasingly difficult as $n$ grows.

`,
    contentAfterRule1: `So the roots of a characteristic polynomial can be found by hand only for small matrices or matrices with special structure.


[Diagonal](!/linear-algebra/matrix/types) and [triangular](!/linear-algebra/matrix/types) matrices are immediate: the eigenvalues are the diagonal entries. Block triangular matrices factor block by block: the characteristic polynomial is the product of the characteristic polynomials of the diagonal blocks.

For general large matrices, eigenvalues are computed numerically by iterative algorithms — most importantly the QR algorithm, which repeatedly applies [QR decompositions](!/linear-algebra/decompositions/qr) to converge on the eigenvalues without ever forming the characteristic polynomial explicitly. Computing the polynomial and then finding its roots is numerically unstable for large $n$ and is never used in practice.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Algebraic Multiplicity`,
    content: `If $\\lambda_0$ is a root of the characteristic polynomial $p(\\lambda)$, its algebraic multiplicity is the largest power $k$ such that $(\\lambda - \\lambda_0)^k$ divides $p(\\lambda)$. Equivalently, it is the multiplicity of $\\lambda_0$ as a root.

If $p(\\lambda) = (\\lambda - 2)^3(\\lambda + 1)$, then $\\lambda = 2$ has algebraic multiplicity $3$ and $\\lambda = -1$ has algebraic multiplicity $1$. The algebraic multiplicities of all eigenvalues sum to $n$ — the degree of the polynomial — when complex roots are included. The [complex eigenvalues 2D visualizer](!/linear-algebra/visual-tools/complex-eigenvalues-2d) shows what a 2 by 2 matrix does to the plane when its roots are complex.

[The algebraic multiplicity is an upper bound for the geometric multiplicity](!#geometric-le-algebraic): $1 \\leq m_g(\\lambda) \\leq m_a(\\lambda)$.

@academic[pitfall,aside:true,width:35%:Assuming a double root gives two eigenvectors
Counting a double root as two independent eigenvectors fails for $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$: $p(\\lambda) = (\\lambda - 2)^2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has only one free variable. The eigenspace $E_2$ is the line through $(1, 0)^T$, so $m_a = 2$ while $m_g = 1$.
[Read more](!#pitfall-assuming-a-double-root-gives-two-eigenvectors)]@

The geometric multiplicity is the dimension of the eigenspace, and it [can be strictly smaller than the algebraic multiplicity](https://linearalgebranotes.com/eigen/algebraic-and-geometric-multiplicity#rule-bounds). When this gap occurs for any eigenvalue, the matrix is not [diagonalizable](!/linear-algebra/eigen/diagonalization).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Finding Eigenvectors After Finding Eigenvalues`,
    content: `Once the eigenvalues are known, the eigenvectors for each $\\lambda_i$ are found by solving the homogeneous system $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$.

Row reduce $A - \\lambda_i I$ and [express the general solution in parametric form](https://calculatematrix.com/matrix-calculators/eigenvectors#algorithm). Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for the eigenspace $E_{\\lambda_i}$.

@academic[example:Worked Example

For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

For $\\lambda_1 = 5$: $A - 5I = \\begin{pmatrix} -4 & 2 \\\\ 4 & -2 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = t/2$. Eigenvector: $\\mathbf{v}_1 = (1, 2)^T$.

For $\\lambda_2 = -1$: $A + I = \\begin{pmatrix} 2 & 2 \\\\ 4 & 4 \\end{pmatrix}$. Row reducing: $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Free variable $v_2 = t$, so $v_1 = -t$. Eigenvector: $\\mathbf{v}_2 = (-1, 1)^T$.

Verification: $A\\mathbf{v}_1 = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix} = 5\\mathbf{v}_1$ and $A\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = -1 \\cdot \\mathbf{v}_2$.]@

@academic[pitfall,aside:true,width:35%:Taking a row as the eigenvector
Reading the row $(1, -1/2)$ of the reduced $A - 5I$ as the eigenvector fails: $A(1, -1/2)^T = (0, 5/2)^T$, which is not a multiple of $(1, -1/2)^T$. The eigenvector is a solution of that row's equation, $(1, 2)^T$.
[Read more](!#pitfall-taking-a-row-as-the-eigenvector)]@

In both cases the reduced matrix keeps a single nonzero row, which encodes one equation in the two unknowns: $v_1 - \\frac{1}{2}v_2 = 0$ for $\\lambda_1 = 5$ and $v_1 + v_2 = 0$ for $\\lambda_2 = -1$. Setting the free variable $v_2 = t$ turns each equation into a line of solutions through the origin, and any nonzero point on that line serves as the eigenvector. Choosing $t = 2$ in the first case and $t = 1$ in the second keeps the entries whole.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `The Cayley-Hamilton Theorem`,
    content: `[Every square matrix satisfies its own characteristic polynomial](https://calculatematrix.com/matrix-calculators/cayley-hamilton#about). If $p(\\lambda) = \\det(A - \\lambda I)$ is the characteristic polynomial, then

@academic[formula_callout:cayley_hamilton|Cayley-Hamilton|$$p(A) = O$$]@
@academic[formulas_link:/linear-algebra/formulas#cayley-hamilton]@

where $O$ is the zero matrix and $\\lambda$ is replaced by $A$ (with constant terms multiplied by $I$).


For example, if $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$, then $A^2 - 5A + 6I = O$. This can be rearranged to express $A^{-1}$ as a polynomial in $A$: $A^{-1} = \\frac{1}{6}(5I - A)$ (provided $\\det(A) = 6 \\neq 0$). More generally, [the Cayley-Hamilton theorem guarantees](https://linearalgebranotes.com/eigen/cayley-hamilton-theorem#rule-inverse-polynomial) that, whenever $A$ is invertible, $A^{-1}$ can be written as a polynomial in $A$ of degree at most $n - 1$.

The theorem also shows that any power $A^k$ with $k \\geq n$ can be reduced to a polynomial in $A$ of degree at most $n - 1$ — the characteristic polynomial provides a recurrence that expresses higher powers in terms of lower ones.

@academic[punchline:Because an $n \\times n$ matrix satisfies its own characteristic polynomial, every power of it reduces to a combination of $I, A, \\ldots, A^{n-1}$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Characteristic Polynomial and Similarity`,
    content: `[Similar](!/linear-algebra/transformations/basis-change) matrices have the same characteristic polynomial:

@academic[formula_callout:Characteristic Polynomial and Similarity
$$\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)$$]@

The second equality uses the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)$, since $\\det(P^{-1})\\det(P) = 1$.

This means the characteristic polynomial is a property of the linear transformation itself, not of any particular matrix representation. [Changing the basis changes the matrix but not the polynomial](https://linearalgebranotes.com/maps/similar-matrices#rule-char-poly). Since the eigenvalues are the roots of the polynomial, similar matrices have the same eigenvalues with the same algebraic multiplicities.

The [trace](!/linear-algebra/matrix/trace) and [determinant](!/linear-algebra/determinants) are just two of the $n$ coefficients of the characteristic polynomial. The polynomial carries more information than either one alone — it determines the complete multiset of eigenvalues, not just their sum and product.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: The Characteristic Polynomial at a Glance`,
    content: `The characteristic polynomial p(λ) = det(A − λI) carries every spectral fact about A — its degree, individual coefficients, roots, and behavior under similarity all encode information about the matrix. The table below collects each structural property of the polynomial alongside its statement and the connection it makes to A.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong answers when the characteristic polynomial is used to find eigenvalues and eigenvectors. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads the characteristic polynomial or what it gives. For a $2 \\times 2$ matrix it is $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A)$; a double root may bring only one independent eigenvector; and an eigenvector solves the equations of the reduced rows rather than being one of them. Checking that the eigenvalues add up to the trace, computing $n - \\text{rank}(A - \\lambda I)$, or multiplying $A$ by the candidate catches each slip.`,
    link: ``,
  },
}



 const introContent = {
   id: "intro",
  title: `The Polynomial Whose Roots Are the Eigenvalues`,
  content: `The eigenvalue problem Av = λv converts into a determinant condition: det(A − λI) = 0. This determinant is a polynomial in λ whose roots are the eigenvalues. Computing the characteristic polynomial and factoring it is the standard method for finding eigenvalues of small matrices — and the polynomial's coefficients encode the trace, determinant, and other invariants of the matrix.

For step-by-step results on your own numbers, use the [characteristic polynomial](https://calculatematrix.com/matrix-calculators/characteristic-polynomial) and [eigenvalue](https://calculatematrix.com/matrix-calculators/eigenvalues) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added polynomial
// root finding through the companion matrix (fact box under "Larger
// Matrices"), the inverse from Cayley-Hamilton (one paragraph under "The
// Cayley-Hamilton Theorem") and whether an equal characteristic polynomial
// means similar (only in the summary table's card text and the double-root
// pitfall, no heading asks it).
const faqQuestions = {
  obj1: {
    question: "Why is it $\\det(A - \\lambda I)$ rather than $\\det(A - \\lambda)$?",
    answer: "Because $\\lambda$ is a scalar and $A$ is a matrix, so $A - \\lambda$ subtracts incompatible objects and is simply not defined. Multiplying by the identity turns the scalar into a matrix of the right shape, $\\lambda I$, which subtracts $\\lambda$ from each diagonal entry and leaves everything else alone. The $I$ is doing real work.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is it $\\det(A - \\lambda I)$ or $\\det(\\lambda I - A)$?",
    answer: "Both conventions circulate and neither is wrong. They differ by a factor of $(-1)^n$, so the polynomials are not identical, but their roots are the same and the roots are what you are after. The second form has the advantage of coming out monic. Pick one and stay with it inside a single calculation.",
    sectionId: "notation"
  },
  obj3: {
    question: "What is the difference between $\\mathbf{e}_i$, $E_{ij}$ and $E_{\\lambda}$?",
    answer: "Three different objects sharing one letter, separated only by their decoration. Bold $\\mathbf{e}_i$ is a standard basis vector, $E_{ij}$ with two subscripts is a matrix unit, and $E_{\\lambda}$ with a Greek subscript is an eigenspace, a whole subspace rather than a single vector or array.",
    sectionId: "notation"
  },
  obj4: {
    question: "How do NumPy and MATLAB find the roots of a polynomial?",
    answer: "By computing eigenvalues. Every polynomial $\\lambda^n + c_{n-1}\\lambda^{n-1} + \\cdots + c_0$ is, up to sign, the characteristic polynomial of its companion matrix, which has ones just below the diagonal and $-c_0, \\ldots, -c_{n-1}$ down the last column. The roots functions build such a matrix and return its eigenvalues, found iteratively by the QR algorithm. It is the textbook route run backwards: roots are found as eigenvalues.",
    sectionId: "5"
  },
  obj5: {
    question: "How do you find the inverse of a matrix with the Cayley-Hamilton theorem?",
    answer: "Rearrange $p(A) = O$ so that $A$ times a polynomial in $A$ equals the identity. If $p(\\lambda) = \\lambda^2 - 5\\lambda + 6$, then $A^2 - 5A + 6I = O$, so $A(5I - A) = 6I$ and $A^{-1} = \\frac{1}{6}(5I - A)$. The constant term of $p$ is $\\det(A)$, so the division works exactly when $\\det(A) \\neq 0$, and $A^{-1}$ always comes out as a polynomial in $A$ of degree at most $n - 1$.",
    sectionId: "8"
  },
  obj6: {
    question: "Are two matrices with the same characteristic polynomial similar?",
    answer: "Not necessarily. Similar matrices always share the polynomial, but the converse fails: $2I$ and the matrix with rows $(2, 1)$, $(0, 2)$ both have $p(\\lambda) = (\\lambda - 2)^2$, yet $P^{-1}(2I)P = 2I$ for every invertible $P$, so $2I$ is similar only to itself. The polynomial is a test in one direction: different polynomials prove two matrices are not similar, equal ones prove nothing.",
    sectionId: "10"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Characteristic Equation",
    "description": "Learn the characteristic equation det(A - λI) = 0: characteristic polynomial, 2×2 and 3×3 examples, algebraic multiplicity, Cayley-Hamilton theorem, and similarity invariance.",
    "url": "https://www.learnmathclass.com/linear-algebra/eigen/characteristic-equation",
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
      "name": "Characteristic Equation"
    },
    "teaches": [
      "Characteristic equation det(A - λI) = 0",
      "Characteristic polynomial structure",
      "2×2 and 3×3 eigenvalue computation",
      "Algebraic multiplicity of eigenvalues",
      "Finding eigenvectors from eigenvalues",
      "Cayley-Hamilton theorem",
      "Similarity invariance of characteristic polynomial"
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
        "name": "Characteristic Equation",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen/characteristic-equation"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    guessTable: ciGuessTable,
    shift: eigenDiagrams.shift,
  };

  const demoUnits = {
    polynomial: demoUnitFrame({
      svg: eigenDiagrams.expand,
      caption: 'The determinant expanded into a polynomial',
      text: 'Taking the determinant of the shifted matrix has produced a polynomial in &#955; whose degree equals the size of the matrix. Its roots are the eigenvalues, so the question has been converted from a matrix problem into a root-finding problem. Expand it for a matrix of your own on the',
      href: '/linear-algebra/visual-tools/eigenvalues-eigenvectors',
      linkText: 'eigenvalues and eigenvectors visualizer',
    }),
    roots: demoUnitFrame({
      svg: eigenDiagrams.roots,
      caption: 'Roots extracted from the characteristic polynomial',
      text: 'The polynomial has been solved and its roots listed &#8212; these are the eigenvalues, and a repeated root is recorded with its multiplicity rather than collapsed into one. That bookkeeping matters later, because algebraic multiplicity and the number of independent eigenvectors need not agree. See the repeated and complex cases on the',
      href: '/linear-algebra/visual-tools/eigenvalues-eigenvectors',
      linkText: 'eigenvalues and eigenvectors visualizer',
    }),
    eigvec: demoUnitFrame({
      svg: eigenDiagrams.eigvec,
      caption: 'Solving the shifted system for one eigenvalue',
      text: 'With a specific eigenvalue substituted, the shifted matrix is being reduced and its null space read off. Any non-zero vector in that space is an eigenvector, and the whole space is the eigenspace &#8212; which is why eigenvectors are never unique and are usually quoted normalised. Run the solve for each eigenvalue in turn on the',
      href: '/linear-algebra/visual-tools/eigenvalues-eigenvectors',
      linkText: 'eigenvalues and eigenvectors visualizer',
    }),
    repeatedRoot: demoUnitFrame({
      svg: eigenDiagrams.repeated,
      caption: 'A repeated eigenvalue, &#955; = 1',
      text: 'Here &#955; = 1 is a double root of the characteristic polynomial, so its algebraic multiplicity is 2. Substituting it back, A &#8722; I has two free columns, and the solutions of (A &#8722; I)v = 0 fill a whole plane &#8212; for this matrix the eigenspace is as large as the multiplicity allows. That is not guaranteed, which is what the geometric multiplicity measures. Work through the repeated preset on the',
      href: '/linear-algebra/visual-tools/eigenvalues-eigenvectors',
      linkText: 'eigenvalues and eigenvectors visualizer',
    }),
  };
  // TheoremCard data (cayley-hamilton-apply); every fact is from the section text
  const cayleyHamiltonApply = {
    header: { kicker: 'Characteristic equation', title: 'The Cayley–Hamilton Theorem', lede: 'Every square matrix satisfies its own characteristic polynomial.' },
    theorem: {
      statement: 'If $p(\\lambda) = \\det(A - \\lambda I)$, then $p(A) = O$, with $\\lambda$ replaced by $A$ and constant terms multiplied by $I$.',
      steps: [
        { label: 'Characteristic polynomial', text: '$p(\\lambda) = \\lambda^2 - 5\\lambda + 6$.' },
        { label: 'Substitute $A$', hit: true, text: '$A^2 - 5A + 6I = O$.' },
        { label: 'Inverse', text: 'Rearranging: $A^{-1} = \\frac{1}{6}(5I - A)$, provided $\\det(A) = 6 \\neq 0$.' },
        { label: 'Higher powers', text: 'Any $A^k$ with $k \\geq n$ reduces to a polynomial in $A$ of degree at most $n - 1$.' },
      ],
    },
  };



  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'flipping-the-sign-of-the-trace-term', name: `Flipping the sign of the trace term`, errorAt: 1,
        what: `The $2 \\times 2$ shortcut is remembered as $\\lambda^2 + \\text{tr}(A)\\lambda + \\det(A)$, with a plus sign in the middle. Every eigenvalue then comes out with the wrong sign.`,
        wrong: [`For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$,`, `With $\\text{tr}(A) = 9$ and $\\det(A) = 14$,
$$\\lambda^2 + 9\\lambda + 14 = (\\lambda + 7)(\\lambda + 2)$$
$$= 0$$
$$\\Rightarrow$$
$$\\lambda = -7, \\; -2$$`],
        right: [`For $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$,`, `Expand the determinant.`, `$$(5 - \\lambda)(4 - \\lambda) - 2 \\cdot 3$$
$$= \\lambda^2 - 9\\lambda + 20 - 6$$
$$= \\lambda^2 - 9\\lambda + 14$$
$$= (\\lambda - 7)(\\lambda - 2)$$`, `The eigenvalues are $\\lambda_1 = 7$ and $\\lambda_2 = 2$.`],
        why: `In $(a - \\lambda)(d - \\lambda)$ the two cross terms $-a\\lambda$ and $-d\\lambda$ both carry a minus sign. That sign is easy to lose when the result is memorised as a pattern rather than derived from the determinant.`,
        check: `The eigenvalues must add up to the trace. Here $7 + 2 = 9 = \\text{tr}(A)$, while $-7 + (-2) = -9$. The product check does not help with this slip, because $(-7)(-2) = 14 = \\det(A)$ as well.` },
      { id: 'assuming-a-double-root-gives-two-eigenvectors', name: `Assuming a double root gives two eigenvectors`, errorAt: 1,
        what: `A root of multiplicity $2$ is taken to supply two independent eigenvectors, and the matrix is declared [diagonalizable](!/linear-algebra/eigen/diagonalization) as soon as its characteristic polynomial is factored.`,
        wrong: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$,`, `The polynomial is $p(\\lambda) = (2 - \\lambda)^2 = (\\lambda - 2)^2$, so $\\lambda = 2$ has $m_a = 2$. Two eigenvectors, such as $(1, 0)^T$ and $(0, 1)^T$, are assumed, and $A$ is called diagonalizable.`],
        right: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$,`, `Substitute the root back and count free variables.`, `$$A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$$`, `The only equation is $v_2 = 0$, and $v_1 = t$ is free, so $E_2$ is the line through $(1, 0)^T$ and $m_g = 1$. The vector $(0, 1)^T$ is not an eigenvector: $A(0, 1)^T = (1, 2)^T$, which is not a multiple of $(0, 1)^T$. With $m_g = 1 < m_a = 2$, the matrix is not diagonalizable.`],
        why: `For distinct roots each root brings exactly one eigenvector direction, and for a matrix such as $2I$ a double root really does bring a whole plane. The polynomial cannot tell the two cases apart: $2I$ and this $A$ both have $p(\\lambda) = (\\lambda - 2)^2$.`,
        check: `Compute the geometric multiplicity directly, as $n - \\text{rank}(A - \\lambda I)$. Here the rank of $A - 2I$ is $1$, so $m_g = 2 - 1 = 1$.` },
      { id: 'taking-a-row-as-the-eigenvector', name: `Taking a row as the eigenvector`, errorAt: 1,
        what: `After $A - \\lambda I$ is row reduced, its nonzero row is written down as the eigenvector. The row holds the coefficients of an equation that the eigenvector must satisfy; the eigenvector is a solution of that equation, not the row itself.`,
        wrong: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ and $\\lambda = 5$,`, `The reduced matrix is $\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$, and $(1, -1/2)^T$ is taken as the eigenvector. But
$$A\\begin{pmatrix} 1 \\\\ -1/2 \\end{pmatrix}$$
$$= \\begin{pmatrix} 0 \\\\ 5/2 \\end{pmatrix} \\neq 5\\begin{pmatrix} 1 \\\\ -1/2 \\end{pmatrix}$$
$$= \\begin{pmatrix} 5 \\\\ -5/2 \\end{pmatrix}$$`],
        right: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ and $\\lambda = 5$,`, `The row says $v_1 - \\frac{1}{2}v_2 = 0$. With $v_2 = t$, $v_1 = t/2$, and $t = 2$ gives $\\mathbf{v}_1 = (1, 2)^T$. Then
$$A\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix} = 5\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$`],
        why: `The reduced matrix is the last thing written before the answer, and its nonzero row looks like a vector of the right size.`,
        check: `Multiply $A$ by the candidate and compare with $\\lambda$ times the candidate. A quicker test: the eigenvector must give $0$ when combined with each row of the reduced matrix. For $(1, -1/2)$ this gives $1 \\cdot 1 + (-1/2)(-1/2) = 5/4 \\neq 0$; for $(1, 2)$ it gives $1 - 1 = 0$.` },
    ],
  };

  // Procedure rollout 2026-11-14: Finding an eigenvector, step by step (obj7).
  const findEigenvectorSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, $\\lambda_1 = 5$',
      rows: [
        { step: 'Form $A - \\lambda_i I$', example: '$\\begin{pmatrix} -4 & 2 \\\\ 4 & -2 \\end{pmatrix}$' },
        { step: 'Row reduce it', example: '$\\begin{pmatrix} 1 & -1/2 \\\\ 0 & 0 \\end{pmatrix}$' },
        { step: 'Express the solution with the free variable', example: '$v_2 = t$, so $v_1 = t/2$' },
        { step: 'Choose a basis vector for the eigenspace', example: '$\\mathbf{v}_1 = (1, 2)^T$' },
        { check: true, step: 'Check that $A\\mathbf{v} = \\lambda\\mathbf{v}$', example: '$A\\mathbf{v}_1 = (5, 10)^T = 5\\mathbf{v}_1$' },
      ],
    },
  };

   return {
  props: {
    pageTheorems,
    findEigenvectorSteps,
    pitfallData,
      cayleyHamiltonApply,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj5Table,
    characteristicPolynomial,
    faqQuestions,
    schemas,
    seoData: {
      title: "Characteristic Equation: Polynomial & Eigenvalues | Learn Math Class",
      description: "Learn the characteristic equation det(A - λI) = 0: characteristic polynomial, 2×2 and 3×3 examples, algebraic multiplicity, Cayley-Hamilton theorem, and similarity invariance.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/eigen/characteristic-equation",
      name: "Characteristic Equation"
    },
  }
}
   }
const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function CharacteristicEquationPage({ pageTheorems, findEigenvectorSteps, pitfallData,cayleyHamiltonApply, 
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj5Table,
  characteristicPolynomial,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Eigenvalues are defined by Av = λv, so it seems natural to find them by solving that equation directly.`,
        content: [
          `For $A$ with rows $(5, 2)$, $(3, 4)$, that means finding a number $\\lambda$ and a nonzero $\\mathbf{v} = (x, y)$ with $5x + 2y = \\lambda x$ and $3x + 4y = \\lambda y$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `The unknowns are tangled: λ multiplies x and y, so this is not a linear system — and guessing λ fails almost every time.`,
        content: [
          ciTable('guessTable'),
          `Out of four guesses only $2$ and $7$ produce an eigenvector. Guessing cannot be how eigenvalues are found.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `The guesses that worked are exactly the ones that make A − λI singular: its determinant is 0.`,
        content: [
          `For $\\lambda = 2$ and $\\lambda = 7$ the shifted matrix has proportional rows, so $\\det(A - \\lambda I) = 0$ and nonzero solutions appear; for $1$ and $3$ the determinant is not $0$ and only $\\mathbf{v} = \\mathbf{0}$ works. So the search for $\\mathbf{v}$ can wait: first find the values of $\\lambda$ that make one number, the determinant, vanish. The shift is shown step by step on the [eigenvalues and eigenvectors visualizer](!/linear-algebra/visual-tools/eigenvalues-eigenvectors).`,
        ],
        visual: ciSvg('shift'),
        caption: `The same shift on a 3×3 matrix: λ is subtracted from every diagonal entry.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The characteristic equation of a square matrix $A$ is $\\det(A - \\lambda I) = 0$; its left side, a polynomial in $\\lambda$, is the [characteristic polynomial](!/linear-algebra/definitions#characteristic_polynomial).`,
        formula: [
          `The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. This is a [homogeneous system](!/linear-algebra/linear-systems/homogeneous), and eigenvectors are its nontrivial solutions. Nontrivial solutions exist if and only if the coefficient matrix $A - \\lambda I$ is singular:`,
          `@academic[formula_callout:characteristic_equation|Characteristic Equation|$$\\det(A - \\lambda I) = 0$$]@
@academic[formulas_link:/linear-algebra/formulas#characteristic_equation]@`,
          `This is the characteristic equation. It holds for exactly those values of $\\lambda$ that are eigenvalues of $A$. Every other value of $\\lambda$ makes $A - \\lambda I$ [invertible](!/linear-algebra/matrix/inverse), the system has only the trivial solution, and no eigenvector exists for that $\\lambda$.`,
        ],
        footer: `So for $A$ with rows $(5, 2)$, $(3, 4)$: $\\det(A - \\lambda I) = \\lambda^2 - 9\\lambda + 14 = (\\lambda - 2)(\\lambda - 7)$, and the eigenvalues are $2$ and $7$.`,
      },
      {
        id: 'kind',
        lead: `The characteristic equation turns a question about directions into a question about roots.`,
        content: [
          `The characteristic equation transforms the geometric question "which directions does $A$ preserve?" into the algebraic question "for which $\\lambda$ is this [determinant](!/linear-algebra/determinants) zero?"`,
        ],
      },
      {
        id: 'caveat',
        lead: `The equation finds only the eigenvalues; the eigenvectors take a second step.`,
        content: `Each root $\\lambda$ is put back into $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ and that system is solved, as [finding eigenvectors after finding eigenvalues](!/linear-algebra/eigen/characteristic-equation#7) shows. The polynomial itself, and what its coefficients say about $A$, comes in [the characteristic polynomial](!/linear-algebra/eigen/characteristic-equation#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the characteristic polynomial, computing it for 2×2, 3×3 and larger matrices, algebraic multiplicity, finding eigenvectors, the Cayley-Hamilton theorem, and similarity.`,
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
          <Theorem key={'thm-eigenvalue-iff-det-zero'} id="eigenvalue-iff-det-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            sheet={laEigenNotationSheet}
            current={'/linear-algebra/eigen/characteristic-equation'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-polynomial'} dangerouslySetInnerHTML={{ __html: demoUnits.polynomial }} />,
          `Because the degree matches the size, an n×n matrix has exactly n eigenvalues once multiplicity and complex roots are counted.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-characteristic-equation-computing-characteristic-polynomial-matrix'}
            id="characteristic-equation-computing-characteristic-polynomial-matrix"
            title="Computing the Characteristic Polynomial: 2×2"
            source="/linear-algebra/eigen/characteristic-equation"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
                  <div key={'unit-roots'} dangerouslySetInnerHTML={{ __html: demoUnits.roots }} />,
          `Beyond 4×4 no formula exists for these roots, which is why large eigenvalue problems are solved iteratively rather than algebraically.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the characteristic polynomial](!/linear-algebra/eigen/methods/characteristic-polynomial) →@`,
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
          <Theorem key={'thm-abel-ruffini'} id="abel-ruffini" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-eigenvalues-by-structure'}
            id="eigenvalues-by-matrix-structure"
            title="Finding Eigenvalues by Matrix Structure"
            source="/linear-algebra/eigen/characteristic-equation"
            related={false}
          >
            <FeatureMatrix data={fm_eigenvalueByStructure} />
          </DiagramFrame>,
          `@academic[punchline:The characteristic polynomial defines the eigenvalues, but beyond small or structured matrices it is not how they are computed.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-geometric-le-algebraic'} id="geometric-le-algebraic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-repeatedRoot'} dangerouslySetInnerHTML={{ __html: demoUnits.repeatedRoot }} />,
          `Algebraic multiplicity counts the root; how many independent eigenvectors it brings is a separate question.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-procedure'}
            id="find-eigenvector-steps"
            title="Finding an eigenvector, step by step"
            source="/linear-algebra/eigen/characteristic-equation"
            before={"The first eigenvalue of the worked example. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={findEigenvectorSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-eigvec'} dangerouslySetInnerHTML={{ __html: demoUnits.eigvec }} />,
          `Finding the eigenvalues is therefore only half the work; each one still has its own null space to compute.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find eigenvectors](!/linear-algebra/eigen/methods/eigenvectors) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-theorem'}
            id="cayley-hamilton-apply"
            title="Cayley–Hamilton, applied"
            source="/linear-algebra/eigen/characteristic-equation"
            before={`The theorem used as a tool, on the page’s own example.`}
            after={`Once $A$ satisfies a polynomial of degree $n$, every higher power, and the inverse when it exists, collapses to a combination of $I, A, \\ldots, A^{n-1}$.`}
          >
            <TheoremCard data={cayleyHamiltonApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,

        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `The polynomial is usually formed in order to solve it, and the roots are indeed the point. But the coefficients are informative before any solving happens: the constant term is the determinant, the next coefficient is the trace, and both are readable off the matrix directly. The grouping below separates what the coefficients tell you from what the roots tell you, with the closed forms and their consequences last.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="characteristic-polynomial"
            title="What the polynomial encodes"
            source="/linear-algebra/eigen/characteristic-equation"
          >
            <IdentitySheet data={characteristicPolynomial} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Two of these are worth using as checks rather than as facts. Since the roots must sum to the trace and multiply to the determinant, both are available from the matrix in seconds and can be compared against any computed spectrum — a mismatch means an arithmetic error, found without redoing the work. For a $2 \\times 2$ matrix the discriminant $\\operatorname{tr}^2 - 4\\det$ goes further and classifies the eigenvalues before they are computed at all.`,
          `The one thing the polynomial cannot report is how many independent eigenvectors an eigenvalue has. Algebraic multiplicity counts root repetition; geometric multiplicity counts eigenvectors, and it can be strictly smaller. That gap is invisible in $p(\\lambda)$ and only appears when the null space of $A - \\lambda I$ is actually computed — which is why [diagonalizability](!/linear-algebra/eigen/diagonalization) is a separate question from finding the eigenvalues.`,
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
            id="characteristic-equation-pitfalls"
            title="Common pitfalls with the characteristic equation"
            source="/linear-algebra/eigen/characteristic-equation"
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
        title:`Characteristic Equation FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Characteristic Equation</h1>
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