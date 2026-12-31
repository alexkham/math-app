
// // // tables-optimized: v4 | 2026-05-18 | 2 tables (obj6 aggregation, obj10 summary capstone)
// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import React from 'react'
// // import '../../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import { tableHeaders } from '@/app/styles/theme'


// // export async function getStaticProps(){
// // const keyWords = [
// //   "spectral decomposition",
// //   "spectral theorem",
// //   "symmetric matrix eigenvalues",
// //   "QDQ^T factorization",
// //   "orthogonal diagonalization",
// //   "quadratic forms classification",
// //   "principal component analysis PCA",
// //   "outer product decomposition",
// //   "real symmetric eigenvalues",
// //   "positive definite matrix",
// //   "eigenvector projection",
// //   "covariance matrix eigenvalues",
// //   "spectral decomposition vs SVD",
// //   "symmetric matrix factorization"
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj6 — aggregation: classification of quadratic forms / symmetric matrices by definiteness
// //   const obj6Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Classification</th>
// //       <th style="${tableHeaders.aggregation}">Eigenvalue signs</th>
// //       <th style="${tableHeaders.aggregation}">Sign of x<sup>T</sup>Ax (x ≠ 0)</th>
// //       <th style="${tableHeaders.aggregation}">Geometric surface</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> &gt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&gt; 0 for every x ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ellipsoid</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive semi-definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> ≥ 0, at least one zero</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≥ 0; vanishes on the null space</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degenerate ellipsoid (cylinder)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> &lt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&lt; 0 for every x ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverted ellipsoid</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative semi-definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> ≤ 0, at least one zero</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≤ 0; vanishes on the null space</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degenerate inverted ellipsoid</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Indefinite</td>
// //       <td style="padding: 12px 15px; color: #34495e;">eigenvalues of both signs</td>
// //       <td style="padding: 12px 15px; color: #34495e;">takes both positive and negative values</td>
// //       <td style="padding: 12px 15px; color: #34495e;">hyperboloid / saddle</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj10 — summary capstone: properties available via QDQ^T
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Property</th>
// //       <th style="${tableHeaders.summary}">Formula via A = QDQ<sup>T</sup></th>
// //       <th style="${tableHeaders.summary}">In terms of eigenvalues</th>
// //       <th style="${tableHeaders.summary}">Conditions</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/inverse" style="${linkStyle}">Inverse</a> A<sup>−1</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q D<sup>−1</sup> Q<sup>T</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become 1/λ<sub>i</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> ≠ 0</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power A<sup>k</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q D<sup>k</sup> Q<sup>T</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become λ<sub>i</sub><sup>k</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integer k ≥ 0, or all λ<sub>i</sub> &gt; 0 for fractional k</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential e<sup>At</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q e<sup>Dt</sup> Q<sup>T</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalues become e<sup>λ<sub>i</sub>t</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always defined</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a> tr(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(D) = sum of diagonal</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ<sub>1</sub> + λ<sub>2</sub> + ··· + λ<sub>n</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a> det(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(D) = product of diagonal</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ<sub>1</sub> · λ<sub>2</sub> ··· λ<sub>n</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a></td>
// //       <td style="padding: 12px 15px; color: #34495e;">number of nonzero diagonal entries of D</td>
// //       <td style="padding: 12px 15px; color: #34495e;">count of λ<sub>i</sub> ≠ 0</td>
// //       <td style="padding: 12px 15px; color: #34495e;">always</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `What the Spectral Decomposition Is`,
// // //     content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

// // // $$A = QDQ^T$$

// // // where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // // This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Spectral Theorem`,
// // //     content: `The spectral theorem for real symmetric matrices states three facts.

// // // All eigenvalues of a real symmetric matrix are real. No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

// // // Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

// // // Every real symmetric matrix is orthogonally diagonalizable. There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

// // // Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Outer Product Form`,
// // //     content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

// // // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

// // // The spectral decomposition says that $A$ acts by projecting onto each eigenvector direction independently, scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Computing the Spectral Decomposition`,
// // //     content: `The computation follows the standard eigenvalue workflow, with one additional step for repeated eigenvalues.

// // // Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

// // // For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // // If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

// // // Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

// // // ## Worked Example

// // // For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Properties of the Factors`,
// // //     content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

// // // The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

// // // Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

// // // The matrix exponential is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

// // // The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

// // // Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal rotation $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Quadratic Forms`,
// // //     content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be diagonalized by the change of variables $\\mathbf{x} = Q\\mathbf{y}$:

// // // $$f = \\mathbf{y}^TQ^TAQ\\mathbf{y} = \\mathbf{y}^TD\\mathbf{y} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\cdots + \\lambda_n y_n^2$$

// // // In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

// // // Positive definite ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

// // // Classification of quadratic forms reduces entirely to checking the signs of the eigenvalues. The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Principal Component Analysis`,
// // //     content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

// // // The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

// // // The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is the direction of maximum variance. The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

// // // Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Spectral Decomposition vs. General Eigendecomposition`,
// // //     content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

// // // The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. Multiplication preserves norms: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

// // // The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or Hermitian matrices (complex case). For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Spectral Decomposition and SVD`,
// // //     content: `For a symmetric positive semi-definite matrix $A$ (all eigenvalues $\\geq 0$), the spectral decomposition and the [singular value decomposition](!/linear-algebra/decompositions/svd) coincide. The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

// // // For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. The singular values are the absolute values $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.

// // // The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   // NEW capstone section: obj10
// // //   obj10: {
// // //     title: `Summary: What the Spectral Decomposition Gives You`,
// // //     content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }



// // // linear-algebra/decompositions/spectral — sectionsContent with formula callouts (v1)
// // // 1 callout injected:
// // //   obj6 (Quadratic Form Diagonalization) — direct $$ replacement, canonical compact form
// // // obj1 $$A = QDQ^T$$ and obj3 outer-product $$ display left intact:
// // //   their matching data-file entries (Spectral Theorem, Spectral Decomposition) target
// // //   /linear-algebra/eigen/diagonalization#7, not this page.

// // const sectionsContent = {
// //   obj1: {
// //     title: `What the Spectral Decomposition Is`,
// //     content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

// // $$A = QDQ^T$$

// // where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Spectral Theorem`,
// //     content: `The spectral theorem for real symmetric matrices states three facts.

// // All eigenvalues of a real symmetric matrix are real. No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

// // Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

// // Every real symmetric matrix is orthogonally diagonalizable. There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

// // Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Outer Product Form`,
// //     content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

// // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

// // The spectral decomposition says that $A$ acts by projecting onto each eigenvector direction independently, scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing the Spectral Decomposition`,
// //     content: `The computation follows the standard eigenvalue workflow, with one additional step for repeated eigenvalues.

// // Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

// // For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

// // Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

// // ## Worked Example

// // For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Properties of the Factors`,
// //     content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

// // The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

// // Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

// // The matrix exponential is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

// // The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

// // Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal rotation $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Quadratic Forms`,
// //     content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be diagonalized by the change of variables $\\mathbf{x} = Q\\mathbf{y}$:

// // @academic[formula_callout:quadratic_form_diagonalization|Quadratic Form Diagonalization|$$\\mathbf{x}^T A \\mathbf{x} = \\mathbf{y}^T D \\mathbf{y} = \\sum_{i=1}^{n} \\lambda_i y_i^2, \\qquad \\mathbf{x} = Q\\mathbf{y}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#quadratic_form_diagonalization]@

// // In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

// // Positive definite ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

// // Classification of quadratic forms reduces entirely to checking the signs of the eigenvalues. The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Principal Component Analysis`,
// //     content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

// // The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

// // The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is the direction of maximum variance. The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

// // Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Spectral Decomposition vs. General Eigendecomposition`,
// //     content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

// // The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. Multiplication preserves norms: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

// // The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or Hermitian matrices (complex case). For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Spectral Decomposition and SVD`,
// //     content: `For a symmetric positive semi-definite matrix $A$ (all eigenvalues $\\geq 0$), the spectral decomposition and the [singular value decomposition](!/linear-algebra/decompositions/svd) coincide. The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

// // For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. The singular values are the absolute values $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.

// // The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: What the Spectral Decomposition Gives You`,
// //     content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// //  const introContent = {
// //   title: `A Symmetric Matrix as a Sum of Projections`,
// //   content: `The spectral decomposition factors a real symmetric matrix as QDQᵀ — an orthogonal matrix of eigenvectors times a diagonal matrix of eigenvalues times the transpose. In outer product form, this becomes a sum of rank-one projections weighted by eigenvalues. The decomposition is the factorization form of the spectral theorem and the foundation of principal component analysis, quadratic form classification, and positive definiteness testing.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the spectral decomposition?",
// //     answer: "The spectral decomposition factors a real symmetric matrix A as A = QDQᵀ, where Q is orthogonal (columns are orthonormal eigenvectors) and D is diagonal (eigenvalues on the diagonal). In outer product form, A is a sum of rank-one projections weighted by eigenvalues.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "What does the spectral theorem guarantee?",
// //     answer: "The spectral theorem guarantees three things for real symmetric matrices: all eigenvalues are real, eigenvectors from distinct eigenvalues are automatically orthogonal, and the matrix is always orthogonally diagonalizable — even when eigenvalues are repeated.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How does the spectral decomposition classify quadratic forms?",
// //     answer: "A quadratic form xᵀAx diagonalizes to λ₁y₁² + λ₂y₂² + ⋯ + λₙyₙ² in eigenvector coordinates. All positive eigenvalues mean positive definite (ellipsoid), all non-negative mean positive semi-definite, and mixed signs mean indefinite (hyperboloid). Classification reduces to checking eigenvalue signs.",
// //     sectionId: "6"
// //   },
// //   obj4: {
// //     question: "How is the spectral decomposition used in PCA?",
// //     answer: "PCA applies the spectral decomposition to a covariance matrix. The eigenvectors are the principal component directions (axes of maximum variance), and the eigenvalues measure the variance along each direction. Projecting data onto the top k eigenvectors achieves optimal dimensionality reduction.",
// //     sectionId: "7"
// //   },
// //   obj5: {
// //     question: "What is the difference between spectral decomposition and SVD?",
// //     answer: "The spectral decomposition A = QDQᵀ applies only to symmetric matrices and uses a single orthogonal matrix Q. The SVD A = UΣVᵀ applies to any matrix and uses two orthogonal matrices. For symmetric positive semi-definite matrices, the two coincide with U = V = Q and singular values equal to eigenvalues.",
// //     sectionId: "9"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Spectral Decomposition",
// //     "description": "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral",
// //     "inLanguage": "en-US",
// //     "learningResourceType": "Explanation",
// //     "educationalLevel": "College",
// //     "educationalUse": "Learning",
// //     "audience": {
// //       "@type": "EducationalAudience",
// //       "educationalRole": "student"
// //     },
// //     "about": {
// //       "@type": "Thing",
// //       "name": "Spectral Decomposition"
// //     },
// //     "teaches": [
// //       "Spectral decomposition A = QDQᵀ",
// //       "The spectral theorem for real symmetric matrices",
// //       "Outer product form as sum of rank-one projections",
// //       "Powers, inverse, and exponential via spectral decomposition",
// //       "Quadratic form classification by eigenvalue signs",
// //       "Principal component analysis from covariance eigendecomposition",
// //       "Relationship between spectral decomposition and SVD",
// //       "Reference card of matrix properties (inverse, powers, exponential, trace, determinant, rank) computable directly from QDQᵀ"
// //     ],
// //     "keywords": keyWords.join(", "),
// //     "author": {
// //       "@type": "Organization",
// //       "name": "Learn Math Class"
// //     },
// //     "publisher": {
// //       "@type": "Organization",
// //       "name": "Learn Math Class"
// //     },
// //     "datePublished": "2024-01-15",
// //     "dateModified": new Date().toISOString()
// //   },

// //   breadcrumb: {
// //     "@context": "https://schema.org",
// //     "@type": "BreadcrumbList",
// //     "itemListElement": [
// //       {
// //         "@type": "ListItem",
// //         "position": 1,
// //         "name": "Home",
// //         "item": "https://www.learnmathclass.com"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 2,
// //         "name": "Linear Algebra",
// //         "item": "https://www.learnmathclass.com/linear-algebra"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 3,
// //         "name": "Decompositions",
// //         "item": "https://www.learnmathclass.com/linear-algebra/decompositions"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Spectral Decomposition",
// //         "item": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral"
// //       }
// //     ]
// //   },

// //   faq: {
// //     "@context": "https://schema.org",
// //     "@type": "FAQPage",
// //     "mainEntity": Object.keys(faqQuestions).map(key => ({
// //       "@type": "Question",
// //       "name": faqQuestions[key].question,
// //       "acceptedAnswer": {
// //         "@type": "Answer",
// //         "text": faqQuestions[key].answer
// //       }
// //     }))
// //   }
// // }

// //   return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj6Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Spectral Decomposition: QDQᵀ & PCA | Learn Math Class",
// //       description: "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/decompositions/spectral",
// //       name: "Spectral Decomposition"
// //     },
// //   }
// // }
// //    }

// // // export default function PageTemplate({seoData,sectionsContent , introContent}) {


// // export default function SpectralDecompositionPage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj6Table,
// //   summaryTable,
// //   faqQuestions,
// //   schemas,
// // }) {

// //   const tableWrapStyle = { margin: '20px auto', width: '100%' }

// //   const genericSections=[
// //     {
// //         id:'1',
// //         title:sectionsContent.obj1.title,
// //         link:sectionsContent.obj1.link,
// //         content:[
// //           sectionsContent.obj1.content,
// //         ]
// //     },
// //     {
// //         id:'2',
// //         title:sectionsContent.obj2.title,
// //         link:sectionsContent.obj2.link,
// //         content:[
// //           sectionsContent.obj2.content,
// //         ]
// //     },
// //     {
// //         id:'3',
// //         title:sectionsContent.obj3.title,
// //         link:sectionsContent.obj3.link,
// //         content:[
// //           sectionsContent.obj3.content,
// //         ]
// //     },
// //     {
// //         id:'4',
// //         title:sectionsContent.obj4.title,
// //         link:sectionsContent.obj4.link,
// //         content:[
// //           sectionsContent.obj4.content,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //         ]
// //     },
// //     {
// //         id:'6',
// //         title:sectionsContent.obj6.title,
// //         link:sectionsContent.obj6.link,
// //         content:[
// //           sectionsContent.obj6.content,
// //           <div key={'obj6-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj6Table }} />,
// //         ]
// //     },
// //     {
// //         id:'7',
// //         title:sectionsContent.obj7.title,
// //         link:sectionsContent.obj7.link,
// //         content:[
// //           sectionsContent.obj7.content,
// //         ]
// //     },
// //     {
// //         id:'8',
// //         title:sectionsContent.obj8.title,
// //         link:sectionsContent.obj8.link,
// //         content:[
// //           sectionsContent.obj8.content,
// //         ]
// //     },
// //     {
// //         id:'9',
// //         title:sectionsContent.obj9.title,
// //         link:sectionsContent.obj9.link,
// //         content:[
// //           sectionsContent.obj9.content,
// //         ]
// //     },
// //     // NEW capstone section: obj10
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// //         ]
// //     },
// //     // {
// //     //     id:'11',
// //     //     title:sectionsContent.obj11.title,
// //     //     link:sectionsContent.obj11.link,
// //     //     content:[
// //     //       sectionsContent.obj11.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'12',
// //     //     title:sectionsContent.obj12.title,
// //     //     link:sectionsContent.obj12.link,
// //     //     content:[
// //     //       sectionsContent.obj12.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'13',
// //     //     title:sectionsContent.obj13.title,
// //     //     link:sectionsContent.obj13.link,
// //     //     content:[
// //     //       sectionsContent.obj13.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'14',
// //     //     title:sectionsContent.obj14.title,
// //     //     link:sectionsContent.obj14.link,
// //     //     content:[
// //     //       sectionsContent.obj14.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'15',
// //     //     title:sectionsContent.obj15.title,
// //     //     link:sectionsContent.obj15.link,
// //     //     content:[
// //     //       sectionsContent.obj15.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },

// // ]

// //   return (
// //    <>
// //    {/* <Head>
// //   <title>{seoData.title}</title>
// //   <meta name="description" content={seoData.description} />
// //   <meta name="keywords" content={seoData.keywords} />
// //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

// //   <meta property="og:title" content={seoData.title} />
// //   <meta property="og:description" content={seoData.description} />
// //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// //   <meta property="og:type" content="article" />
// //   <meta property="og:site_name" content="Learn Math Class" />

// //   <meta name="twitter:card" content="summary" />
// //   <meta name="twitter:title" content={seoData.title} />
// //   <meta name="twitter:description" content={seoData.description} />

// //   <meta name="robots" content="index, follow" />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify({
// //         "@context": "https://schema.org",
// //         "@type": "WebPage",
// //         "name": seoData.name,
// //         "description": seoData.description,
// //         "keywords": seoData.keywords,
// //         "url": `https://www.learnmathclass.com${seoData.url}`,
// //         "dateModified": new Date().toISOString(),
// //         "inLanguage": "en-US",
// //         "mainEntity": {
// //           "@type": "Article",
// //           "name": seoData.name,
// //           "dateModified": new Date().toISOString(),
// //           "author": {
// //             "@type": "Organization",
// //             "name": "Learn Math Class"
// //           }
// //         }
// //       })
// //     }}
// //   />
// // </Head> */}

// // <Head>
// //   <title>{seoData.title}</title>
// //   <meta name="description" content={seoData.description} />
// //   <meta name="keywords" content={seoData.keywords} />
// //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

// //   <meta property="og:title" content={seoData.title} />
// //   <meta property="og:description" content={seoData.description} />
// //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// //   <meta property="og:type" content="article" />
// //   <meta property="og:site_name" content="Learn Math Class" />

// //   <meta name="twitter:card" content="summary" />
// //   <meta name="twitter:title" content={seoData.title} />
// //   <meta name="twitter:description" content={seoData.description} />

// //   <meta name="robots" content="index, follow" />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.learningResource)
// //     }}
// //   />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.breadcrumb)
// //     }}
// //   />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.faq)
// //     }}
// //   />
// // </Head>
// //    {/* <GenericNavbar/> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //    <br/>
// //     <OperaSidebar
// //            side='right'
// //            // topOffset='65px'
// //            sidebarWidth='45px'
// //            panelWidth='200px'
// //            iconColor='white'
// //            panelBackgroundColor='#f2f2f2'
// //          />
// //    <Breadcrumb/>
// //    <br/>
// //    <br/>
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Spectral Decompositions</h1>
// //    <br/>
// //    <br/>
// //    <SectionTableOfContents sections={genericSections}
// //     showSecondaryNav={true}
// //          secondaryNavMode="siblings"  // or "children"
// //          secondaryNavTitle="More in this Section"

// //    />
// //    <br/>
// //    <br/>
// //    <br/>
// //     <IntroSection
// //           id={introContent.id}
// //           title={introContent.title}
// //           content={introContent.content}
// //            backgroundColor='#f9fafb'
// //           //  "#f2f2f2"
// //           textColor="#06357a"
// //         />
// //    <br/>
// //    <br/>
// //    <Sections sections={genericSections}/>
// //    <br/>
// //    <br/>
// //    <br/>
// //    {/* <ScrollUpButton/> */}
// //    </>
// //   )
// // }


// // tables-optimized: v4 | 2026-05-18 | 2 tables (obj6 aggregation, obj10 summary capstone)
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
// import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// export async function getStaticProps(){
// const keyWords = [
//   "spectral decomposition",
//   "spectral theorem",
//   "symmetric matrix eigenvalues",
//   "QDQ^T factorization",
//   "orthogonal diagonalization",
//   "quadratic forms classification",
//   "principal component analysis PCA",
//   "outer product decomposition",
//   "real symmetric eigenvalues",
//   "positive definite matrix",
//   "eigenvector projection",
//   "covariance matrix eigenvalues",
//   "spectral decomposition vs SVD",
//   "symmetric matrix factorization"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — aggregation: classification of quadratic forms / symmetric matrices by definiteness
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Classification</th>
//       <th style="${tableHeaders.aggregation}">Eigenvalue signs</th>
//       <th style="${tableHeaders.aggregation}">Sign of x<sup>T</sup>Ax (x ≠ 0)</th>
//       <th style="${tableHeaders.aggregation}">Geometric surface</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&gt; 0 for every x ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ellipsoid</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive semi-definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> ≥ 0, at least one zero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≥ 0; vanishes on the null space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degenerate ellipsoid (cylinder)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&lt; 0 for every x ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverted ellipsoid</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative semi-definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all λ<sub>i</sub> ≤ 0, at least one zero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≤ 0; vanishes on the null space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degenerate inverted ellipsoid</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Indefinite</td>
//       <td style="padding: 12px 15px; color: #34495e;">eigenvalues of both signs</td>
//       <td style="padding: 12px 15px; color: #34495e;">takes both positive and negative values</td>
//       <td style="padding: 12px 15px; color: #34495e;">hyperboloid / saddle</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — summary capstone: properties available via QDQ^T
//   // obj10 — what the factorization buys, split into functions and scalars
//   const spectralReadings = {
//     kicker: 'Decompositions \u00B7 spectral',
//     title: 'What the decomposition gives you',
//     tallyLabel: 'readings',
//     intro: 'Once $A = QDQ^{\\mathsf{T}}$ is in hand, every entry below is read off $D$ alone. The orthogonal factor never changes \u2014 which is the whole reason functions of the matrix become functions of its eigenvalues.',
//     footnote: 'The pattern is one rule: $f(A) = Qf(D)Q^{\\mathsf{T}}$, and $f(D)$ applies $f$ to each diagonal entry. Powers, inverses, roots and exponentials are all the same statement with a different $f$, which is what makes a symmetric matrix genuinely easier to work with rather than merely nicer to look at.',
//     groups: [
//       {
//         heading: 'Functions of the matrix',
//         identities: [
//           {
//             name: 'Powers',
//             anchor: '#3',
//             formula: '$A^k = QD^kQ^{\\mathsf{T}}$',
//             condition: '$k \\geq 0$ integer; any $k$ if all $\\lambda_i > 0$',
//             key: true,
//             note: 'The middle factors collapse: $QDQ^{\\mathsf{T}}QDQ^{\\mathsf{T}} = QD^2Q^{\\mathsf{T}}$, since $Q^{\\mathsf{T}}Q = I$. Raising a diagonal matrix to a power means raising each entry, so $A^{100}$ costs no more than $A^2$ \u2014 the reason [diagonalization](!/linear-algebra/eigen/diagonalization) is worth the effort at all.',
//           },
//           {
//             name: 'Inverse',
//             anchor: '#5',
//             formula: '$A^{-1} = QD^{-1}Q^{\\mathsf{T}}$',
//             condition: 'all $\\lambda_i \\neq 0$',
//             note: 'Inverting a diagonal matrix means reciprocating its entries, so the whole inversion costs nothing once the factorization exists. A zero eigenvalue is precisely what makes it fail \u2014 the same condition as everywhere else, read off the diagonal.',
//           },
//           {
//             name: 'Square root',
//             anchor: '#5',
//             formula: '$A^{1/2} = QD^{1/2}Q^{\\mathsf{T}}$',
//             condition: 'all $\\lambda_i \\geq 0$ \u2014 positive semi-definite',
//             strict: true,
//             note: 'A symmetric square root exists exactly when no eigenvalue is negative, and it is unique among positive semi-definite matrices. This is the construction behind [Cholesky](!/linear-algebra/decompositions/cholesky) and behind whitening a covariance matrix.',
//           },
//           {
//             name: 'Exponential',
//             anchor: '#5',
//             formula: '$e^{A} = Qe^{D}Q^{\\mathsf{T}}$',
//             condition: 'always defined',
//             note: 'No condition at all, since $e^x$ is defined for every real $x$. This is what solves the linear system of differential equations $\\mathbf{x}\' = A\\mathbf{x}$ \u2014 the solution is $e^{At}\\mathbf{x}_0$, and the decomposition makes it computable.',
//           },
//         ],
//       },
//       {
//         heading: 'Scalars, straight off the diagonal',
//         identities: [
//           {
//             name: 'Trace',
//             anchor: '#5',
//             formula: '$\\operatorname{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$',
//             condition: 'always',
//             note: 'The trace is [similarity invariant](!/linear-algebra/matrix/trace), so $\\operatorname{tr}(A) = \\operatorname{tr}(D)$ and $D$ is diagonal \u2014 the sum is immediate.',
//           },
//           {
//             name: 'Determinant',
//             anchor: '#5',
//             formula: '$\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$',
//             condition: 'always',
//             note: 'Same argument with the multiplicative property: $\\det Q \\cdot \\det D \\cdot \\det Q^{\\mathsf{T}} = \\det D$, since $\\det Q = \\pm 1$ and the two cancel.',
//           },
//           {
//             name: 'Rank',
//             anchor: '#5',
//             formula: 'count of $\\lambda_i \\neq 0$',
//             condition: 'always',
//             note: 'Multiplying by an invertible matrix preserves rank, so $\\operatorname{rank}(A) = \\operatorname{rank}(D)$, which is the number of nonzero diagonal entries. For a symmetric matrix, algebraic and geometric multiplicity always agree \u2014 so this count is unambiguous in a way it is not for a general matrix.',
//           },
//         ],
//       },
//     ],
//   }

// // const sectionsContent = {
// //   obj1: {
// //     title: `What the Spectral Decomposition Is`,
// //     content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

// // $$A = QDQ^T$$

// // where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Spectral Theorem`,
// //     content: `The spectral theorem for real symmetric matrices states three facts.

// // All eigenvalues of a real symmetric matrix are real. No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

// // Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

// // Every real symmetric matrix is orthogonally diagonalizable. There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

// // Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Outer Product Form`,
// //     content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

// // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

// // The spectral decomposition says that $A$ acts by projecting onto each eigenvector direction independently, scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing the Spectral Decomposition`,
// //     content: `The computation follows the standard eigenvalue workflow, with one additional step for repeated eigenvalues.

// // Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

// // For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

// // Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

// // ## Worked Example

// // For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Properties of the Factors`,
// //     content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

// // The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

// // Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

// // The matrix exponential is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

// // The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

// // Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal rotation $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Quadratic Forms`,
// //     content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be diagonalized by the change of variables $\\mathbf{x} = Q\\mathbf{y}$:

// // $$f = \\mathbf{y}^TQ^TAQ\\mathbf{y} = \\mathbf{y}^TD\\mathbf{y} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\cdots + \\lambda_n y_n^2$$

// // In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

// // Positive definite ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

// // Classification of quadratic forms reduces entirely to checking the signs of the eigenvalues. The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Principal Component Analysis`,
// //     content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

// // The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

// // The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is the direction of maximum variance. The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

// // Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Spectral Decomposition vs. General Eigendecomposition`,
// //     content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

// // The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. Multiplication preserves norms: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

// // The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or Hermitian matrices (complex case). For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Spectral Decomposition and SVD`,
// //     content: `For a symmetric positive semi-definite matrix $A$ (all eigenvalues $\\geq 0$), the spectral decomposition and the [singular value decomposition](!/linear-algebra/decompositions/svd) coincide. The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

// // For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. The singular values are the absolute values $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.

// // The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   // NEW capstone section: obj10
// //   obj10: {
// //     title: `Summary: What the Spectral Decomposition Gives You`,
// //     content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // linear-algebra/decompositions/spectral — sectionsContent with formula callouts (v1)
// // 1 callout injected:
// //   obj6 (Quadratic Form Diagonalization) — direct $$ replacement, canonical compact form
// // obj1 $$A = QDQ^T$$ and obj3 outer-product $$ display left intact:
// //   their matching data-file entries (Spectral Theorem, Spectral Decomposition) target
// //   /linear-algebra/eigen/diagonalization#7, not this page.

// const sectionsContent = {
//   obj1: {
//     title: `What the Spectral Decomposition Is`,
//     content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

// $$A = QDQ^T$$

// where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Spectral Theorem`,
//     content: `The spectral theorem for real symmetric matrices states three facts.

// All eigenvalues of a real symmetric matrix are real. No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

// Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

// Every real symmetric matrix is orthogonally diagonalizable. There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

// Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Outer Product Form`,
//     content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

// $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

// The spectral decomposition says that $A$ acts by projecting onto each eigenvector direction independently, scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Spectral Decomposition`,
//     content: `The computation follows the standard eigenvalue workflow, with one additional step for repeated eigenvalues.

// Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

// For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

// Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

// ## Worked Example

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Properties of the Factors`,
//     content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

// The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

// Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

// The matrix exponential is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

// The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

// Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal rotation $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Quadratic Forms`,
//     content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be diagonalized by the change of variables $\\mathbf{x} = Q\\mathbf{y}$:

// @academic[formula_callout:quadratic_form_diagonalization|Quadratic Form Diagonalization|$$\\mathbf{x}^T A \\mathbf{x} = \\mathbf{y}^T D \\mathbf{y} = \\sum_{i=1}^{n} \\lambda_i y_i^2, \\qquad \\mathbf{x} = Q\\mathbf{y}$$]@
// @academic[formulas_link:/linear-algebra/formulas#quadratic_form_diagonalization]@

// In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

// Positive definite ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

// Classification of quadratic forms reduces entirely to checking the signs of the eigenvalues. The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Principal Component Analysis`,
//     content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

// The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

// The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is the direction of maximum variance. The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

// Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Spectral Decomposition vs. General Eigendecomposition`,
//     content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

// The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. Multiplication preserves norms: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

// The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or Hermitian matrices (complex case). For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Spectral Decomposition and SVD`,
//     content: `For a symmetric positive semi-definite matrix $A$ (all eigenvalues $\\geq 0$), the spectral decomposition and the [singular value decomposition](!/linear-algebra/decompositions/svd) coincide. The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

// For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. The singular values are the absolute values $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.

// The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: What the Spectral Decomposition Gives You`,
//     content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

//  const introContent = {
//   title: `A Symmetric Matrix as a Sum of Projections`,
//   content: `The spectral decomposition factors a real symmetric matrix as QDQᵀ — an orthogonal matrix of eigenvectors times a diagonal matrix of eigenvalues times the transpose. In outer product form, this becomes a sum of rank-one projections weighted by eigenvalues. The decomposition is the factorization form of the spectral theorem and the foundation of principal component analysis, quadratic form classification, and positive definiteness testing.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the spectral decomposition?",
//     answer: "The spectral decomposition factors a real symmetric matrix A as A = QDQᵀ, where Q is orthogonal (columns are orthonormal eigenvectors) and D is diagonal (eigenvalues on the diagonal). In outer product form, A is a sum of rank-one projections weighted by eigenvalues.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What does the spectral theorem guarantee?",
//     answer: "The spectral theorem guarantees three things for real symmetric matrices: all eigenvalues are real, eigenvectors from distinct eigenvalues are automatically orthogonal, and the matrix is always orthogonally diagonalizable — even when eigenvalues are repeated.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How does the spectral decomposition classify quadratic forms?",
//     answer: "A quadratic form xᵀAx diagonalizes to λ₁y₁² + λ₂y₂² + ⋯ + λₙyₙ² in eigenvector coordinates. All positive eigenvalues mean positive definite (ellipsoid), all non-negative mean positive semi-definite, and mixed signs mean indefinite (hyperboloid). Classification reduces to checking eigenvalue signs.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "How is the spectral decomposition used in PCA?",
//     answer: "PCA applies the spectral decomposition to a covariance matrix. The eigenvectors are the principal component directions (axes of maximum variance), and the eigenvalues measure the variance along each direction. Projecting data onto the top k eigenvectors achieves optimal dimensionality reduction.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "What is the difference between spectral decomposition and SVD?",
//     answer: "The spectral decomposition A = QDQᵀ applies only to symmetric matrices and uses a single orthogonal matrix Q. The SVD A = UΣVᵀ applies to any matrix and uses two orthogonal matrices. For symmetric positive semi-definite matrices, the two coincide with U = V = Q and singular values equal to eigenvalues.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Spectral Decomposition",
//     "description": "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
//     "url": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral",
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
//       "name": "Spectral Decomposition"
//     },
//     "teaches": [
//       "Spectral decomposition A = QDQᵀ",
//       "The spectral theorem for real symmetric matrices",
//       "Outer product form as sum of rank-one projections",
//       "Powers, inverse, and exponential via spectral decomposition",
//       "Quadratic form classification by eigenvalue signs",
//       "Principal component analysis from covariance eigendecomposition",
//       "Relationship between spectral decomposition and SVD",
//       "Reference card of matrix properties (inverse, powers, exponential, trace, determinant, rank) computable directly from QDQᵀ"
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
//         "name": "Decompositions",
//         "item": "https://www.learnmathclass.com/linear-algebra/decompositions"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Spectral Decomposition",
//         "item": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral"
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

//   return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj6Table,
//     spectralReadings,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Spectral Decomposition: QDQᵀ & PCA | Learn Math Class",
//       description: "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/decompositions/spectral",
//       name: "Spectral Decomposition"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {


// export default function SpectralDecompositionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj6Table,
//   spectralReadings,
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
//     // NEW capstone section: obj10
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           `Every entry below reads $D$ and leaves $Q$ alone. That is the structural fact worth carrying away: the orthogonal factor is fixed by the matrix, so anything asked of $A$ becomes the same question asked of its eigenvalues. The first group applies a function to them, the second reduces them to a single number.`,
//           <DiagramFrame
//             key={'obj10-diagram'}
//             id="spectral-readings"
//             title="What the decomposition gives you"
//             source="/linear-algebra/decompositions/spectral"
//           >
//             <IdentitySheet data={spectralReadings} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `The four function entries are one rule with four choices of $f$: powers, reciprocals, roots and exponentials all reduce to $f(A) = Qf(D)Q^{\\mathsf{T}}$. What differs is only which eigenvalues $f$ accepts — every real number for the exponential, nonzero for the inverse, non-negative for the square root. Read the condition column downward and it is a list of what each function needs, not a list of separate theorems.`,
//           `This works because $A$ is symmetric. A general matrix may fail to diagonalize at all, and even when it does the eigenvector matrix need not be orthogonal, so $P^{-1}$ must be computed rather than transposed. The [spectral theorem](#2) is what guarantees both the orthogonality and the existence — which is why this page can state everything unconditionally where the general case cannot.`,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Spectral Decompositions</h1>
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



// tables-optimized: v4 | 2026-05-18 | 2 tables (obj6 aggregation, obj10 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import FactorizationAnatomy from '@/app/components/infographics/linear-algebra/FactorizationAnatomy'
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
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import spectralDiagrams from '@/app/components/linear-algebra copy/matrix/spectralDiagrams'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDecompNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-decompositions'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The spectral decomposition A = QDQᵀ of a symmetric matrix into orthonormal eigenvectors and real eigenvalues. The page states the spectral theorem, shows the outer product form and how to compute the factors, reads definiteness from the signs, and applies it to quadratic forms, PCA and its link to the SVD.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="2.0" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="2.0" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="2.0" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="11.600000000000001" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="25" y="32" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle">=</text><rect x="29.0" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="38.6" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">Q</text><rect x="50.7" y="20.0" width="6.4" height="6.4" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="50.7" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="26.4" width="6.4" height="6.4" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="50.7" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="32.8" width="6.4" height="6.4" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><text x="60.300000000000004" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">D</text><text x="40" y="62" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">A = Q D Q&#7488;</text><text x="40" y="74" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">symmetric matrices</text></svg>`,
}



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the spectral decomposition", href: "/linear-algebra/decompositions/methods/spectral-decomposition", desc: "Symmetric matrix: orthonormal eigenvectors and eigenvalues give $A = QDQ^T$, a sum of projections.", level: "composite", here: "#4" },
    ] },
    { title: "More decomposition methods", items: [
      { skill: "Find the singular value decomposition", href: "/linear-algebra/decompositions/methods/svd", desc: "Eigenvalues of $A^TA$ give the singular values and $V$; then $\\mathbf{u}_i = A\\mathbf{v}_i / \\sigma_i$ gives $U$.", level: "composite" },
      { skill: "Find the Cholesky decomposition", href: "/linear-algebra/decompositions/methods/cholesky-decomposition", desc: "Symmetric positive definite matrix: build L column by column with square roots so that $A = LL^T$.", level: "composite" },
      { skill: "Choose the right matrix decomposition", href: "/linear-algebra/decompositions/methods/which-decomposition", desc: "A decision tree: the task and the shape of the matrix pick LU, Cholesky, QR, spectral or SVD.", level: "strategy" },
    ] },
    { title: "Eigenvalue methods", items: [
      { skill: "Diagonalize a matrix", href: "/linear-algebra/eigen/methods/diagonalization", desc: "Put eigenvectors in the columns of $P$ and eigenvalues on the diagonal of $D$, then check $AP = PD$.", level: "composite" },
      { skill: "Find eigenvalues", href: "/linear-algebra/eigen/methods/eigenvalues", desc: "Solve the characteristic equation $\\det(A - \\lambda I) = 0$ and check the roots against the trace and determinant.", level: "composite" },
      { skill: "Find eigenvectors", href: "/linear-algebra/eigen/methods/eigenvectors", desc: "For each eigenvalue, row reduce $A - \\lambda I$ and solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$.", level: "composite" },
    ] },
    { title: "Orthogonality methods", items: [
      { skill: "Apply the Gram-Schmidt process", href: "/linear-algebra/orthogonality/methods/gram-schmidt", desc: "Turn any basis into an orthogonal one: subtract projections one vector at a time, then normalize.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/decompositions/methods", label: "All decomposition methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/decompositions/spectral')
const keyWords = [
  "spectral decomposition",
  "spectral theorem",
  "symmetric matrix eigenvalues",
  "QDQ^T factorization",
  "orthogonal diagonalization",
  "quadratic forms classification",
  "principal component analysis PCA",
  "outer product decomposition",
  "real symmetric eigenvalues",
  "positive definite matrix",
  "eigenvector projection",
  "covariance matrix eigenvalues",
  "spectral decomposition vs SVD",
  "symmetric matrix factorization"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — aggregation: classification of quadratic forms / symmetric matrices by definiteness
  // obj6 — the definiteness classes, read off the eigenvalue signs
  const definitenessClasses = {
    kicker: 'Decompositions \u00B7 quadratic forms',
    title: 'Definiteness, read from the signs',
    tallyLabel: 'classes',
    intro: 'The quadratic form $\\mathbf{x}^{\\mathsf{T}}A\\mathbf{x}$ is classified entirely by the signs of the eigenvalues \u2014 not their sizes. Five classes, and the surface each one describes follows immediately.',
    footnote: 'In the eigenbasis the form becomes $\\sum \\lambda_i y_i^2$, and the sign question answers itself: a sum of squares with all-positive weights is positive, with mixed weights it takes both signs. Everything below is that substitution read off. In practice [Cholesky](!/linear-algebra/decompositions/cholesky) tests definiteness faster than computing the eigenvalues does.',
    slots: [
      { key: 'signs',   label: 'eigenvalue signs' },
      { key: 'form',    label: 'sign of the form' },
      { key: 'surface', label: 'level surface' },
    ],
    groups: [
      {
        heading: 'One sign throughout',
        types: [
          {
            name: 'Positive definite',
            anchor: '#6',
            shape: 'identity',
            condition: 'all $\\lambda_i > 0$',
            properties: {
              signs: 'all strictly positive',
              form: '$> 0$ for every $\\mathbf{x} \\neq \\mathbf{0}$',
              surface: 'ellipsoid',
            },
            note: 'The best-behaved case: invertible, [Cholesky](!/linear-algebra/decompositions/cholesky)-factorizable, and the form has a strict minimum at the origin. This is the condition a covariance matrix and a Hessian at a minimum both satisfy.',
          },
          {
            name: 'Negative definite',
            anchor: '#6',
            shape: 'antidiagonal',
            condition: 'all $\\lambda_i < 0$',
            properties: {
              signs: 'all strictly negative',
              form: '$< 0$ for every $\\mathbf{x} \\neq \\mathbf{0}$',
              surface: 'inverted ellipsoid',
            },
            note: 'The mirror image, and testable by checking that $-A$ is positive definite. A strict maximum rather than a minimum.',
          },
        ],
      },
      {
        heading: 'One sign, with zeros',
        types: [
          {
            name: 'Positive semi-definite',
            anchor: '#6',
            shape: 'block',
            condition: 'all $\\lambda_i \\geq 0$, at least one $= 0$',
            properties: {
              signs: 'non-negative, some zero',
              form: '$\\geq 0$; vanishes on the null space',
              surface: 'degenerate ellipsoid \u2014 a cylinder',
            },
            note: 'Singular, so not invertible, and the form is flat along the null space rather than curving. The surface is a cylinder because one axis has no curvature at all \u2014 the zero eigenvalue is that direction.',
          },
          {
            name: 'Negative semi-definite',
            anchor: '#6',
            shape: 'strictUpper',
            condition: 'all $\\lambda_i \\leq 0$, at least one $= 0$',
            properties: {
              signs: 'non-positive, some zero',
              form: '$\\leq 0$; vanishes on the null space',
              surface: 'inverted cylinder',
            },
            note: 'The mirror of the row above. Both semi-definite cases are the boundary between definite and indefinite, which is why they appear exactly where an optimisation problem becomes degenerate.',
          },
        ],
      },
      {
        heading: 'Both signs present',
        types: [
          {
            name: 'Indefinite',
            anchor: '#6',
            shape: 'skew',
            condition: 'some $\\lambda_i > 0$ and some $< 0$',
            properties: {
              signs: 'mixed',
              form: 'takes both signs',
              surface: 'saddle \u2014 hyperboloid',
            },
            note: 'The form rises along the positive eigenvectors and falls along the negative ones, so the origin is a saddle rather than an extremum. A single sign disagreement is enough \u2014 which is why definiteness is a statement about **every** eigenvalue.',
          },
        ],
      },
    ],
  }

  // obj10 — summary capstone: properties available via QDQ^T
  // obj10 — what the factorization buys, split into functions and scalars
  const spectralReadings = {
    kicker: 'Decompositions \u00B7 spectral',
    title: 'What the decomposition gives you',
    tallyLabel: 'readings',
    intro: 'Once $A = QDQ^{\\mathsf{T}}$ is in hand, every entry below is read off $D$ alone. The orthogonal factor never changes \u2014 which is the whole reason functions of the matrix become functions of its eigenvalues.',
    footnote: 'The pattern is one rule: $f(A) = Qf(D)Q^{\\mathsf{T}}$, and $f(D)$ applies $f$ to each diagonal entry. Powers, inverses, roots and exponentials are all the same statement with a different $f$, which is what makes a symmetric matrix genuinely easier to work with rather than merely nicer to look at.',
    groups: [
      {
        heading: 'Functions of the matrix',
        identities: [
          {
            name: 'Powers',
            anchor: '#5',
            formula: '$A^k = QD^kQ^{\\mathsf{T}}$',
            condition: '$k \\geq 0$ integer; any $k$ if all $\\lambda_i > 0$',
            key: true,
            note: 'The middle factors collapse: $QDQ^{\\mathsf{T}}QDQ^{\\mathsf{T}} = QD^2Q^{\\mathsf{T}}$, since $Q^{\\mathsf{T}}Q = I$. Raising a diagonal matrix to a power means raising each entry, so $A^{100}$ costs no more than $A^2$ \u2014 the reason [diagonalization](!/linear-algebra/eigen/diagonalization) is worth the effort at all.',
          },
          {
            name: 'Inverse',
            anchor: '#5',
            formula: '$A^{-1} = QD^{-1}Q^{\\mathsf{T}}$',
            condition: 'all $\\lambda_i \\neq 0$',
            note: 'Inverting a diagonal matrix means reciprocating its entries, so the whole inversion costs nothing once the factorization exists. A zero eigenvalue is precisely what makes it fail \u2014 the same condition as everywhere else, read off the diagonal.',
          },
          {
            name: 'Square root',
            anchor: '#5',
            formula: '$A^{1/2} = QD^{1/2}Q^{\\mathsf{T}}$',
            condition: 'all $\\lambda_i \\geq 0$ \u2014 positive semi-definite',
            strict: true,
            note: 'A symmetric square root exists exactly when no eigenvalue is negative, and it is unique among positive semi-definite matrices. It is a different factor from the triangular one in [Cholesky](!/linear-algebra/decompositions/cholesky), though both satisfy $A = BB^{\\mathsf{T}}$, and it is the one behind whitening a covariance matrix.',
          },
          {
            name: 'Exponential',
            anchor: '#5',
            formula: '$e^{A} = Qe^{D}Q^{\\mathsf{T}}$',
            condition: 'always defined',
            note: 'No condition at all, since $e^x$ is defined for every real $x$. This is what solves the linear system of differential equations $\\mathbf{x}\' = A\\mathbf{x}$ \u2014 the solution is $e^{At}\\mathbf{x}_0$, and the decomposition makes it computable.',
          },
        ],
      },
      {
        heading: 'Scalars, straight off the diagonal',
        identities: [
          {
            name: 'Trace',
            anchor: '#5',
            formula: '$\\operatorname{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$',
            condition: 'always',
            note: 'The trace is [similarity invariant](!/linear-algebra/matrix/trace), so $\\operatorname{tr}(A) = \\operatorname{tr}(D)$ and $D$ is diagonal \u2014 the sum is immediate.',
          },
          {
            name: 'Determinant',
            anchor: '#5',
            formula: '$\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$',
            condition: 'always',
            note: 'Same argument with the multiplicative property: $\\det Q \\cdot \\det D \\cdot \\det Q^{\\mathsf{T}} = \\det D$, since $\\det Q = \\pm 1$ and the two cancel.',
          },
          {
            name: 'Rank',
            anchor: '#5',
            formula: 'count of $\\lambda_i \\neq 0$',
            condition: 'always',
            note: 'Multiplying by an invertible matrix preserves rank, so $\\operatorname{rank}(A) = \\operatorname{rank}(D)$, which is the number of nonzero diagonal entries. For a symmetric matrix, algebraic and geometric multiplicity always agree \u2014 so this count is unambiguous in a way it is not for a general matrix.',
          },
        ],
      },
    ],
  }

// const sectionsContent = {
//   obj1: {
//     title: `What the Spectral Decomposition Is`,
//     content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

// $$A = QDQ^T$$

// where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Spectral Theorem`,
//     content: `The spectral theorem for real symmetric matrices states three facts.

// All eigenvalues of a real symmetric matrix are real. No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

// Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

// Every real symmetric matrix is orthogonally diagonalizable. There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

// Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Outer Product Form`,
//     content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

// $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

// The spectral decomposition says that $A$ acts by projecting onto each eigenvector direction independently, scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Spectral Decomposition`,
//     content: `The computation follows the standard eigenvalue workflow, with one additional step for repeated eigenvalues.

// Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

// For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

// Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

// ## Worked Example

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Properties of the Factors`,
//     content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

// The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

// Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

// The matrix exponential is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

// The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

// Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal rotation $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Quadratic Forms`,
//     content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be diagonalized by the change of variables $\\mathbf{x} = Q\\mathbf{y}$:

// $$f = \\mathbf{y}^TQ^TAQ\\mathbf{y} = \\mathbf{y}^TD\\mathbf{y} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\cdots + \\lambda_n y_n^2$$

// In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

// Positive definite ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

// Classification of quadratic forms reduces entirely to checking the signs of the eigenvalues. The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Principal Component Analysis`,
//     content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

// The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

// The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is the direction of maximum variance. The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

// Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Spectral Decomposition vs. General Eigendecomposition`,
//     content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

// The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. Multiplication preserves norms: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

// The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or Hermitian matrices (complex case). For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Spectral Decomposition and SVD`,
//     content: `For a symmetric positive semi-definite matrix $A$ (all eigenvalues $\\geq 0$), the spectral decomposition and the [singular value decomposition](!/linear-algebra/decompositions/svd) coincide. The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

// For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. The singular values are the absolute values $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.

// The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   // NEW capstone section: obj10
//   obj10: {
//     title: `Summary: What the Spectral Decomposition Gives You`,
//     content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// linear-algebra/decompositions/spectral — sectionsContent with formula callouts (v1)
// 1 callout injected:
//   obj6 (Quadratic Form Diagonalization) — direct $$ replacement, canonical compact form
// obj1 $$A = QDQ^T$$ and obj3 outer-product $$ display left intact:
//   their matching data-file entries (Spectral Theorem, Spectral Decomposition) target
//   /linear-algebra/eigen/diagonalization#7, not this page.

// Concept introduction (section 1, "What the Spectral Decomposition Is") —
// template D, comparison. Running instance: the non-symmetric B with rows
// (1, 1), (0, 2), eigenvectors at 45°, against the symmetric A with rows
// (2, 1), (1, 2), eigenvectors at 90°. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box, fact aside and three
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciEigTable = ciTableOpen(['matrix (rows)', 'symmetric?', 'eigenvalues', 'eigenvectors', 'angle between them']) +
  ciRow(['B = (1, 1), (0, 2)', 'no', '1, 2', '(1, 0), (1, 1)', '45°']) +
  ciRow(['A = (2, 1), (1, 2)', 'yes', '3, 1', '(1, 1), (1, −1)', '90°'], { shade: true, last: true, color: '#2563EB', cols: [4] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What the Spectral Decomposition Is`,
    content: `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as

@academic[formula_callout:What the Spectral Decomposition Is
$$A = QDQ^T$$]@


where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Spectral Decomposition Notation`,
    lead: `A single superscript carries the whole theorem, the same decomposition is written twice in shapes that look unrelated, and the letters collapse into one another when the matrix is symmetric.`,
    inherited: `The letter $\\lambda$, the spectrum and the characteristic determinant are set out at [the characteristic equation](!/linear-algebra/eigen/characteristic-equation); the factorisation $A = PDP^{-1}$ and the column-to-diagonal pairing at [diagonalization](!/linear-algebra/eigen/diagonalization). The reserved $Q$ with $Q^{T}Q = I$ and the Kronecker delta belong to [orthogonal sets](!/linear-algebra/orthogonality/orthogonal-sets), the transpose position that separates an outer product from an inner one to [QR](!/linear-algebra/decompositions/qr), and the condition $\\mathbf{x}^{T}A\\mathbf{x} > 0$ with its curved comparison signs to [Cholesky](!/linear-algebra/decompositions/cholesky).`,
    entries: [
      {
        id: `transpose-for-inverse`,
        tex: `$A = QDQ^{T}$`,
        read: `A equals Q D Q transpose`,
        means: `This is $A = PDP^{-1}$ with one superscript changed, and the change is the entire content. Writing $Q^{T}$ where an inverse is required asserts that $Q^{-1} = Q^{T}$, which holds only for an orthogonal matrix. The line therefore states the spectral theorem in a superscript: the eigenvector matrix can be chosen orthogonal, so no inversion is ever needed.`,
        cases: `The guarantee is unconditional for a real symmetric $A$, including when eigenvalues repeat. Where general diagonalization can fail outright, this factorisation always exists, and the letter $Q$ rather than $P$ is what announces it.`,
        alsoWritten: `The complex case replaces the transpose with the conjugate transpose, $A = UDU^{*}$ for Hermitian $A$, keeping the shape and widening the hypothesis.`,
        confusedWith: `Reading $Q^{T}$ as a factor unrelated to $Q^{-1}$, which makes the line look like an unusual choice rather than a saving. The two are the same matrix here, and $A = QDQ^{-1}$ is equally correct and never written.`,
        sameGlyphElsewhere: `The exponent $T$ marks an ordinary [transpose](!/linear-algebra/matrix/operations) throughout. Nothing about this equation makes it a special operation — the content is that the transpose happens to land on the inverse.`,
      },
      {
        id: `product-form-versus-sum-form`,
        tex: `$A = QDQ^{T} = \\lambda_1\\mathbf{q}_1\\mathbf{q}_1^{T} + \\cdots + \\lambda_n\\mathbf{q}_n\\mathbf{q}_n^{T}$`,
        read: `A equals Q D Q transpose, which also equals a sum of n rank-one terms`,
        means: `One decomposition written in two shapes that share no visible structure. On the left, three matrices multiplied. On the right, $n$ matrices added. Nothing in either expression records that they are the same thing; the equality comes from expanding the product column by column, and it has to be supplied by the reader.`,
        cases: `Each term $\\lambda_i\\mathbf{q}_i\\mathbf{q}_i^{T}$ is a rank-one matrix, and the factor $\\mathbf{q}_i\\mathbf{q}_i^{T}$ on its own is the [projection](!/linear-algebra/orthogonality/projections) onto the line through $\\mathbf{q}_i$. The sum form is the one that shows what $A$ does; the product form is the one that computes.`,
        alsoWritten: `Compressed to $A = \\sum_{i=1}^{n}\\lambda_iP_i$ where each $P_i$ is named as a projector, which hides the vectors and makes the decoupling explicit.`,
        confusedWith: `Reading the sum as an approximation, in the way a truncated series usually is. With all $n$ terms present the equality is exact; dropping terms is a separate decision, and it is what turns the same line into low-rank approximation.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `quadratic-form-change-of-variables`,
        tex: `$\\mathbf{x}^{T}A\\mathbf{x} = \\mathbf{y}^{T}D\\mathbf{y} = \\sum_{i=1}^{n}\\lambda_iy_i^2, \\qquad \\mathbf{x} = Q\\mathbf{y}$`,
        read: `x transpose A x equals y transpose D y, which equals the sum of lambda i times y i squared, where x is Q y`,
        means: `The two sandwiches describe one number, and the substitution written to the right is what licenses the equality. Replacing $A$ by $D$ is not a simplification of the matrix; it is the same form measured in different coordinates, and $\\mathbf{y}$ names the coordinates of $\\mathbf{x}$ along the eigenvectors.`,
        cases: `Because $D$ is diagonal, the middle expression has no cross terms, which is what the final sum makes visible: $n$ independent squares, each weighted by an eigenvalue. The cross terms did not cancel — they were absorbed into the change of variables.`,
        alsoWritten: `The substitution is sometimes folded in as $\\mathbf{y} = Q^{T}\\mathbf{x}$, the same statement read in the other direction, which is available only because $Q^{-1} = Q^{T}$.`,
        confusedWith: `Treating $\\mathbf{y}$ as a new unknown to solve for. It is a relabelling of the same vector, and the sign of each $\\lambda_i$ then classifies the form — positive definite, indefinite and their relatives are set out at [Cholesky](!/linear-algebra/decompositions/cholesky).`,
        sameGlyphElsewhere: `$\\Sigma$ appears on this page as a covariance matrix, as the summation sign above, and at [the singular value decomposition](!/linear-algebra/decompositions/svd) as the matrix of singular values — three unrelated jobs for one glyph, distinguished only by position.`,
      },
      {
        id: `letters-collapsing`,
        tex: `$U = V = Q, \\qquad \\sigma_i = |\\lambda_i|$`,
        read: `U and V both become Q, and each singular value is the absolute value of an eigenvalue`,
        means: `The three-letter form $A = U\\Sigma V^{T}$ and the two-letter form $A = QDQ^{T}$ describe the same matrix when $A$ is symmetric with non-negative eigenvalues. The separate names for the outer factors exist to allow them to differ; symmetry removes the need, and the notation contracts.`,
        cases: `When an eigenvalue is negative the collapse is incomplete. Singular values are never negative, so $\\sigma_i = |\\lambda_i|$, and the discarded sign is stored by negating the matching column of $U$ relative to $V$. The bars are doing bookkeeping, not measurement.`,
        alsoWritten: `Written $\\Sigma = |D|$ as a statement about the whole diagonal, which is entrywise here only because both matrices are diagonal.`,
        confusedWith: `Concluding that eigenvalues and singular values are the same quantity. They agree for symmetric positive semi-definite matrices and for nothing else, and the sign is the information the absolute value throws away.`,
        sameGlyphElsewhere: ``,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/decompositions`,
    parentLabel: `Matrix decompositions`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Spectral Theorem`,
    content: `The spectral theorem for real symmetric matrices states three facts.

[All eigenvalues of a real symmetric matrix are real](https://linearalgebranotes.com/eigen/spectral-theorem#rule-real-eigenvalues). No [complex](!/linear-algebra/eigen/complex) eigenvalues can appear.

Eigenvectors corresponding to distinct eigenvalues are [orthogonal](!/linear-algebra/orthogonality). If $\\lambda_i \\neq \\lambda_j$, then $\\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$ automatically — no [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) is needed between different eigenspaces.

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Assuming eigenvectors are always orthogonal
For $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$, row reduction gives $(1, -1, 0)^T$ and $(1, 0, -1)^T$ for the repeated eigenvalue $\\lambda = 1$, and their dot product is $1$, not $0$. Orthogonalizing within the eigenspace replaces the second by $\\frac{1}{2}(1, 1, -2)^T$.
[Read more](!#pitfall-assuming-eigenvectors-are-always-orthogonal)]@

There always exist $n$ orthonormal eigenvectors forming a [basis](!/linear-algebra/vector-spaces) for $\\mathbb{R}^n$, even when eigenvalues are repeated. For a repeated eigenvalue with geometric multiplicity $k$, the eigenspace is $k$-dimensional, and Gram-Schmidt within that eigenspace produces $k$ orthonormal eigenvectors.

Together these three facts guarantee that $A = QDQ^T$ exists for every real symmetric $A$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Outer Product Form`,
    content: `Expanding $A = QDQ^T$ column by column produces the spectral decomposition in outer product form:

@academic[formula_callout:The Outer Product Form
$$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$]@

Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is a rank-one matrix. The matrix $\\mathbf{q}_i\\mathbf{q}_i^T$ is the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$: it sends any vector $\\mathbf{x}$ to $(\\mathbf{q}_i \\cdot \\mathbf{x})\\mathbf{q}_i$. Multiplying by $\\lambda_i$ scales the projection by the eigenvalue.

The spectral decomposition says that $A$ [acts by projecting onto each eigenvector direction independently](https://linearalgebranotes.com/eigen/spectral-theorem#rule-spectral-decomposition), scaling each projection by the corresponding eigenvalue, and summing the results. There is no interaction between different eigenvector directions — the orthogonality of the $\\mathbf{q}_i$'s ensures complete decoupling.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Computing the Spectral Decomposition`,
    content: `The computation follows [the standard eigenvalue workflow](https://calculatematrix.com/matrix-calculators/diagonalization#algorithm), with one additional step for repeated eigenvalues.

Find the eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$. All roots are real.

For each eigenvalue $\\lambda_i$, find the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

If an eigenvalue has multiplicity greater than $1$, apply [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt) within its eigenspace to produce an orthonormal basis. Eigenvectors from different eigenspaces are already orthogonal — no cross-eigenspace orthogonalization is needed.

Assemble $Q$ (orthonormal eigenvectors as columns) and $D$ (eigenvalues on the diagonal in matching order).

@academic[example:Worked Example

For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$: eigenvalues are $\\lambda_1 = 4$, $\\lambda_2 = 2$. Eigenvectors: $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. Then $A = 4 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} + 2 \\cdot \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.]@

@academic[pitfall,aside:true,width:35%:Leaving the eigenvectors unnormalized
Using $Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ unscaled gives $Q^TQ = 2I$ and $QDQ^T = \\begin{pmatrix} 6 & 2 \\\\ 2 & 6 \\end{pmatrix} = 2A$. With the factor $\\frac{1}{\\sqrt{2}}$ on each column, $QDQ^T = A$.
[Read more](!#pitfall-leaving-the-eigenvectors-unnormalized)]@

Each eigenvector first comes out of row reduction as a direction, here $(1, 1)^T$ for $\\lambda_1 = 4$ and $(1, -1)^T$ for $\\lambda_2 = 2$, and any nonzero multiple of either would be an eigenvector as well. The factor $\\frac{1}{\\sqrt{2}}$ in front of each [fixes its length](https://calculatematrix.com/vector-calculators/unit-vector#algorithm) at $1$. The pairing is fixed too: the $i$-th column of $Q$ goes with the $i$-th diagonal entry of $D$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Properties of the Factors`,
    content: `The orthogonality of $Q$ makes every operation on the spectral decomposition cheap and clean.

The [inverse](!/linear-algebra/matrix/inverse) is immediate: $A^{-1} = QD^{-1}Q^T = Q\\,\\text{diag}(1/\\lambda_1, \\dots, 1/\\lambda_n)\\,Q^T$, valid when all eigenvalues are nonzero.

Powers are diagonal: $A^k = QD^kQ^T = Q\\,\\text{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)\\,Q^T$.

[The matrix exponential](https://calculatematrix.com/matrix-calculators/matrix-exponential#algorithm) is: $e^{At} = Qe^{Dt}Q^T = Q\\,\\text{diag}(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t})\\,Q^T$.

The [trace](!/linear-algebra/matrix/trace) is $\\text{tr}(A) = \\lambda_1 + \\cdots + \\lambda_n$. The [determinant](!/linear-algebra/determinants) is $\\det(A) = \\lambda_1 \\cdots \\lambda_n$. The [rank](!/linear-algebra/matrix/rank) is the number of nonzero eigenvalues.

@academic[pitfall,aside:true,width:35%:Powering the entries of A
Squaring each entry of $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ gives $\\begin{pmatrix} 9 & 1 \\\\ 1 & 9 \\end{pmatrix}$, which is not $A^2$. Only $D$ is powered entry by entry: $A^2 = Q\\,\\text{diag}(16, 4)\\,Q^T = \\begin{pmatrix} 10 & 6 \\\\ 6 & 10 \\end{pmatrix}$.
[Read more](!#pitfall-powering-the-entries-of-a)]@

Every property of $A$ reduces to a property of the diagonal $D$, mediated by the orthogonal matrix $Q$. This is the computational power of diagonalization — and for symmetric matrices, the orthogonality of $Q$ ensures numerical stability as well.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Quadratic Forms`,
    content: `A quadratic form $f(\\mathbf{x}) = \\mathbf{x}^TA\\mathbf{x}$ with $A$ symmetric can be [diagonalized by the change of variables](https://linearalgebranotes.com/eigen/quadratic-forms#rule-principal-axis) $\\mathbf{x} = Q\\mathbf{y}$:

@academic[formula_callout:quadratic_form_diagonalization|Quadratic Form Diagonalization|$$\\mathbf{x}^T A \\mathbf{x} = \\mathbf{y}^T D \\mathbf{y} = \\sum_{i=1}^{n} \\lambda_i y_i^2, \\qquad \\mathbf{x} = Q\\mathbf{y}$$]@
@academic[formulas_link:/linear-algebra/formulas#quadratic_form_diagonalization]@


In the eigenvector coordinate system, the quadratic form decouples into a sum of independent squared terms. The eigenvectors define the principal axes of the quadratic surface (ellipsoid, hyperboloid, etc.), and the eigenvalues determine the curvature along each axis.

[Positive definite](https://linearalgebranotes.com/matrices/positive-definite-matrix#rule-eigenvalue-test) ($f > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$) means all $\\lambda_i > 0$ — the surface is an ellipsoid. Positive semi-definite ($f \\geq 0$) means all $\\lambda_i \\geq 0$. Indefinite (eigenvalues of both signs) means the surface is a hyperboloid — $f$ takes both positive and negative values.

`,
    contentAfterRule2: `

The full taxonomy — including the negative-definite and negative-semi-definite cases — collects into the table below.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Principal Component Analysis`,
    content: `The spectral decomposition of a covariance matrix is the mathematical core of principal component analysis (PCA).

The covariance matrix $\\Sigma$ of a dataset is symmetric positive semi-definite. Its spectral decomposition $\\Sigma = QDQ^T$ identifies the eigenvectors $\\mathbf{q}_i$ as the principal component directions — the orthogonal axes along which the data varies most — and the eigenvalues $\\lambda_i$ as the variance captured by each direction.

The first principal component $\\mathbf{q}_1$ (corresponding to the largest eigenvalue $\\lambda_1$) is [the direction of maximum variance](https://linearalgebranotes.com/eigen/quadratic-forms#rule-rayleigh-bounds). The second $\\mathbf{q}_2$ is the direction of maximum variance orthogonal to $\\mathbf{q}_1$, and so on.

Dimensionality reduction follows: projecting the data onto the top $k$ eigenvectors (those with the $k$ largest eigenvalues) captures as much variance as possible in $k$ dimensions. The discarded directions have small eigenvalues and contribute little information. This is PCA — the spectral decomposition applied to the covariance matrix.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Spectral Decomposition vs. General Eigendecomposition`,
    content: `The general eigendecomposition writes a diagonalizable matrix as $A = PDP^{-1}$ with $P$ [invertible](!/linear-algebra/matrix/inverse) but not necessarily orthogonal. The spectral decomposition writes a symmetric matrix as $A = QDQ^T$ with $Q$ orthogonal.

The orthogonality of $Q$ provides three advantages. Inversion is free: $Q^{-1} = Q^T$, no computation needed. [Multiplication preserves norms](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-lengths): $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$, so numerical errors are not amplified. Projections are [orthogonal](!/linear-algebra/orthogonality/projections): the rank-one terms $\\mathbf{q}_i\\mathbf{q}_i^T$ are orthogonal projection matrices, making the outer product form geometrically transparent.

The spectral decomposition exists only for [symmetric](!/linear-algebra/matrix/types) matrices (real case) or normal matrices, those with $AA^{*} = A^{*}A$ (complex case, with $U$ unitary); among these, $D$ is real exactly for Hermitian $A$. For non-symmetric matrices, the eigendecomposition $PDP^{-1}$ may exist (when the matrix is diagonalizable) but $P$ is not orthogonal, and the computational and geometric advantages are lost.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Spectral Decomposition and SVD`,
    content: ``,
    contentAfterRule3: `

The singular values are the eigenvalues, and $U = V = Q$: $A = QDQ^T = Q\\Sigma Q^T$.

For a general symmetric matrix with negative eigenvalues, the relationship requires a sign adjustment. [The singular values are the absolute values](https://linearalgebranotes.com/eigen/singular-values#rule-symmetric) $|\\lambda_i|$, and the signs are absorbed into $U$ or $V$. If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.`,
    afterCases: `The [SVD](!/linear-algebra/decompositions/svd) generalizes the spectral decomposition to non-symmetric and non-square matrices. Every property that the spectral decomposition provides for symmetric matrices — rank, pseudoinverse, best low-rank approximation, condition number — the SVD provides for arbitrary matrices. The spectral decomposition is the special case where symmetry allows $U$ and $V$ to coincide.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: What the Spectral Decomposition Gives You`,
    content: `Once $A = QDQ^T$ is in hand, most matrix-level quantities of interest reduce to operations on the diagonal $D$, with the orthogonal $Q$ rotating in and out of the eigenvector basis. The table below collects the six properties most commonly read off the decomposition — inverse, power, exponential, trace, determinant, and rank — alongside the formula in terms of $Q$ and $D$, the parallel formula in terms of individual eigenvalues, and the conditions under which each formula applies.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers when a symmetric matrix is decomposed, or used through its decomposition. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip skips a property that $A = QDQ^T$ depends on. Eigenvectors for a repeated eigenvalue must be made orthogonal, every column of $Q$ must have length $1$, a power of $A$ powers the eigenvalues in $D$ and not the entries of $A$, and definiteness depends on the eigenvalues, not on the signs of the entries. Checking that $Q^TQ = I$, or testing one vector, catches each slip.`,
    link: ``,
  },
}

 const introContent = {
  title: `A Symmetric Matrix as a Sum of Projections`,
  content: `The spectral decomposition factors a real symmetric matrix as QDQᵀ — an orthogonal matrix of eigenvectors times a diagonal matrix of eigenvalues times the transpose. In outer product form, this becomes a sum of rank-one projections weighted by eigenvalues. The [vector outer product visualizer](!/linear-algebra/visual-tools/vector-outer-product) builds one such rank-one matrix from two vectors. The decomposition is the factorization form of the spectral theorem and the foundation of principal component analysis, quadratic form classification, and positive definiteness testing.

For step-by-step results on your own numbers, use the [orthogonal diagonalization](https://calculatematrix.com/matrix-calculators/orthogonal-diagonalization) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the
// repeated-eigenvalue case of orthogonal eigenvectors (pitfall box under
// "The Spectral Theorem"), the symmetric square root (summary card text
// only) and the origin of the name (fact box under "What the Spectral
// Decomposition Is"); no heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Why is it written $QDQ^{T}$ rather than $QDQ^{-1}$?",
    answer: "Because for an orthogonal $Q$ the two are the same matrix, and the transpose announces that no inversion is needed. Writing $A = QDQ^{-1}$ is equally correct and essentially never seen, since it hides the saving. The letter $Q$ rather than $P$ is itself the signal that the change of basis is orthogonal.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the outer product sum an approximation?",
    answer: "Not with all its terms present, where the equality is exact. The instinct comes from truncated series, but nothing is being discarded here: each term $\\lambda_i\\mathbf{q}_i\\mathbf{q}_i^{T}$ is a rank-one piece and together they reconstruct $A$ perfectly. Dropping terms is a separate decision, and that is precisely what turns the same line into low-rank approximation.",
    sectionId: "notation"
  },
  obj3: {
    question: "Are singular values the same as eigenvalues?",
    answer: "They coincide only for symmetric positive semi-definite matrices and for nothing else. Singular values are never negative, so where an eigenvalue is negative you get $\\sigma_i = |\\lambda_i|$ and the discarded sign is stored by negating the matching column elsewhere in the factorisation. The absolute value is doing bookkeeping, not measurement.",
    sectionId: "notation"
  },
  obj4: {
    question: "Are all eigenvectors of a symmetric matrix orthogonal?",
    answer: "No, only eigenvectors belonging to different eigenvalues are orthogonal automatically. Inside the eigenspace of a repeated eigenvalue every nonzero vector is an eigenvector, so the basis row reduction gives can be slanted: for the $3 \\times 3$ matrix with $2$ on the diagonal and $1$ elsewhere, $(1, -1, 0)$ and $(1, 0, -1)$ both belong to $\\lambda = 1$ and have dot product $1$. Gram-Schmidt inside that eigenspace makes them orthogonal.",
    sectionId: "2"
  },
  obj5: {
    question: "How do you find the square root of a symmetric matrix?",
    answer: "Take the square root of each eigenvalue: $A^{1/2} = QD^{1/2}Q^T$. Squaring it gives $QD^{1/2}Q^TQD^{1/2}Q^T = QDQ^T = A$, since $Q^TQ = I$. This needs every eigenvalue to be non-negative, so a symmetric square root exists exactly when $A$ is positive semi-definite, and it is then the only positive semi-definite matrix whose square is $A$. It is the root used to whiten a covariance matrix.",
    sectionId: "10"
  },
  obj6: {
    question: "Why is it called the spectral decomposition?",
    answer: "Because the set of eigenvalues is called the spectrum, a word mathematicians borrowed from light by the early 1900s. The name later turned out to be literal: in 1926 Schrödinger found the energy levels of hydrogen as the eigenvalues of a symmetric operator, and the gaps between those levels give the frequencies of its spectral lines. Decomposing a matrix by its eigenvalues is decomposing it by its spectrum.",
    sectionId: "1"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Spectral Decomposition",
    "description": "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
    "url": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral",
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
      "name": "Spectral Decomposition"
    },
    "teaches": [
      "Spectral decomposition A = QDQᵀ",
      "The spectral theorem for real symmetric matrices",
      "Outer product form as sum of rank-one projections",
      "Powers, inverse, and exponential via spectral decomposition",
      "Quadratic form classification by eigenvalue signs",
      "Principal component analysis from covariance eigendecomposition",
      "Relationship between spectral decomposition and SVD",
      "Reference card of matrix properties (inverse, powers, exponential, trace, determinant, rank) computable directly from QDQᵀ"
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
        "name": "Decompositions",
        "item": "https://www.learnmathclass.com/linear-algebra/decompositions"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Spectral Decomposition",
        "item": "https://www.learnmathclass.com/linear-algebra/decompositions/spectral"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    eigTable: ciEigTable,
  };

  const demoUnits = {
    outer: demoUnitFrame({
      svg: spectralDiagrams.rankone,
      caption: 'One eigenvalue times one rank-one piece',
      text: 'Each eigenvector has been multiplied by its own transpose to give a rank-one matrix, and each of those is weighted by its eigenvalue. The sum of these pieces reconstructs the original exactly. Dropping the pieces with the smallest weights is how the decomposition turns into an approximation. Add the pieces back one at a time on the',
      href: '/linear-algebra/visual-tools/spectral-decomposition',
      linkText: 'spectral decomposition visualizer',
    }),
    compute: demoUnitFrame({
      svg: spectralDiagrams.factor,
      caption: 'Q orthogonal, &#923; diagonal, Q transposed',
      text: 'Because the eigenvectors of a symmetric matrix can be chosen orthonormal, the matrix of them is orthogonal &#8212; and the inverse of an orthogonal matrix is simply its transpose. That is the whole economy of the spectral form: no inverse ever has to be computed. Check the orthogonality yourself on the',
      href: '/linear-algebra/visual-tools/spectral-decomposition',
      linkText: 'spectral decomposition visualizer',
    }),
    orthoCheck: demoUnitFrame({
      svg: spectralDiagrams.orthocheck,
      caption: 'Q&#7488;Q = I',
      text: 'The normalized eigenvectors of a symmetric matrix, placed as the columns of Q, and Q<sup>T</sup> multiplied by Q. Every off-diagonal entry is the dot product of two different eigenvectors and comes out 0; every diagonal entry is a squared length and comes out 1. So Q<sup>T</sup> = Q<sup>&#8722;1</sup>: inverting Q costs nothing but a transpose. Step through the check on the',
      href: '/linear-algebra/visual-tools/spectral-decomposition',
      linkText: 'spectral decomposition visualizer',
    }),
  };

  const spectralNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Special cases of eigendecomposition',
    preface: 'Every diagonalizable matrix has $A = PDP^{-1}$. Narrower classes get a better $P$: unitary for normal matrices, orthogonal for real symmetric ones.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'What symmetry buys',
    conclusion: 'With $A = QDQ^T$, inversion is free, norms are preserved and the pieces are orthogonal projections. $D$ is real exactly when the matrix is Hermitian.',
    levels: [
      { id: 'sym', symbol: 'Aᵀ = A', name: '[Real symmetric](!/linear-algebra/decompositions/spectral)', note: '$A = QDQ^T$, $Q$ orthogonal' },
      { id: 'norm', symbol: 'AA* = A*A', name: 'Normal', adds: 'the complex case', note: '$U$ unitary' },
      { id: 'diag', symbol: 'PDP⁻¹', name: '[Diagonalizable](!/linear-algebra/eigen/diagonalization)', note: '$P$ invertible' },
      { id: 'sq', symbol: 'n × n', name: 'Square', note: 'an eigendecomposition may not exist' },
    ],
  };
  // TheoremCard data (spectral-theorem-chain); every fact is from the section text
  const spectralChain = {
    header: { kicker: 'Spectral decomposition', title: 'The Spectral Theorem', lede: 'Every real symmetric matrix is orthogonally diagonalizable.' },
    chain: [
      { name: 'Real symmetric $A$', text: '$A = A^T$', edge: 'guarantees' },
      { name: 'Three facts', items: [
        'All eigenvalues are real; no complex eigenvalues can appear',
        'Eigenvectors for distinct eigenvalues are orthogonal: $\\lambda_i \\neq \\lambda_j \\implies \\mathbf{q}_i \\cdot \\mathbf{q}_j = 0$',
        'There are $n$ orthonormal eigenvectors even when eigenvalues repeat: Gram–Schmidt inside each repeated eigenspace',
      ], edge: 'together give' },
      { name: 'Orthogonal diagonalization', text: '$A = QDQ^T$', items: ['$Q$: an orthonormal basis of eigenvectors for $\\mathbb{R}^n$', 'Exists for every real symmetric $A$'] },
    ],
  };



  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'assuming-eigenvectors-are-always-orthogonal', name: `Assuming eigenvectors are always orthogonal`, errorAt: 1,
        what: `Eigenvectors that belong to different eigenvalues of a symmetric matrix are orthogonal automatically, and this is taken to hold for all eigenvectors. When an eigenvalue repeats, the basis that row reduction gives for its eigenspace is put into $Q$ unchanged.`,
        wrong: [`$A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$ has eigenvalues $4, 1, 1$.`, `For $\\lambda = 4$ the unit eigenvector is $\\frac{1}{\\sqrt{3}}(1, 1, 1)^T$. Row reducing $A - I$ leaves the single equation $x_1 + x_2 + x_3 = 0$, with basis $(1, -1, 0)^T$ and $(1, 0, -1)^T$. Normalizing these two and using them as columns,
$$Q = \\begin{pmatrix} 1/\\sqrt{3} & 1/\\sqrt{2} & 1/\\sqrt{2} \\\\ 1/\\sqrt{3} & -1/\\sqrt{2} & 0 \\\\ 1/\\sqrt{3} & 0 & -1/\\sqrt{2} \\end{pmatrix}$$`, `Has columns $2$ and $3$ with dot product $\\frac{1}{2}$, so $Q^TQ \\neq I$, and
$$QDQ^T = \\begin{pmatrix} 7/3 & 5/6 & 5/6 \\\\ 5/6 & 11/6 & 4/3 \\\\ 5/6 & 4/3 & 11/6 \\end{pmatrix} \\neq A$$`],
        right: [`$A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$ has eigenvalues $4, 1, 1$.`, `Apply Gram-Schmidt inside the eigenspace.`, `$$(1, 0, -1)^T - \\frac{1}{2}(1, -1, 0)^T$$
$$= \\frac{1}{2}(1, 1, -2)^T$$`, `This is still an eigenvector for $\\lambda = 1$, since $A(1, 1, -2)^T = (1, 1, -2)^T$. With $\\mathbf{q}_1 = \\frac{1}{\\sqrt{3}}(1, 1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1, 0)^T$, $\\mathbf{q}_3 = \\frac{1}{\\sqrt{6}}(1, 1, -2)^T$ and $D = \\text{diag}(4, 1, 1)$, the columns are orthonormal and $QDQ^T = A$.`],
        why: `The automatic orthogonality is stated for distinct eigenvalues. Inside one eigenspace every nonzero vector is an eigenvector, so any basis looks equally valid and nothing in the row reduction signals the problem.`,
        check: `Before assembling $Q$, compute the dot product of every pair of columns. Each must be $0$.` },
      { id: 'leaving-the-eigenvectors-unnormalized', name: `Leaving the eigenvectors unnormalized`, errorAt: 0,
        what: `Row reduction returns each eigenvector at a convenient scale, and the vectors go into $Q$ at that scale. The transpose is then used as the inverse, which is valid only for unit columns.`,
        wrong: [`For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ with $D = \\text{diag}(4, 2)$, take $Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. Then
$$QDQ^T$$
$$= \\begin{pmatrix} 4 & 2 \\\\ 4 & -2 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 6 & 2 \\\\ 2 & 6 \\end{pmatrix} = 2A$$`],
        right: [`Divide each column by its length $\\sqrt{2}$, so $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. Then $Q^TQ = I$ and
$$QDQ^T = \\frac{1}{2}\\begin{pmatrix} 6 & 2 \\\\ 2 & 6 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix} = A$$`],
        why: `In the general form $A = PDP^{-1}$ any scaling of the eigenvectors works, because $P^{-1}$ undoes it. Replacing $P^{-1}$ by $Q^T$ is what makes unit length necessary.`,
        check: `$Q^TQ$ must be $I$. Here the unscaled $Q$ gives $Q^TQ = 2I$, and the result comes out multiplied by exactly that factor $2$.` },
      { id: 'powering-the-entries-of-a', name: `Powering the entries of A`, errorAt: 1,
        what: `A power or another function of $A$ is computed by applying it to each entry of $A$, the way it is applied to each entry of $D$.`,
        wrong: [`For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$,`, `$$A^2 \\to \\begin{pmatrix} 9 & 1 \\\\ 1 & 9 \\end{pmatrix},$$
$$A^{-1} \\to \\begin{pmatrix} 1/3 & 1 \\\\ 1 & 1/3 \\end{pmatrix}$$`],
        right: [`For $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$,`, `Power the eigenvalues $4$ and $2$ and rebuild with the projections $\\mathbf{q}_1\\mathbf{q}_1^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$ and $\\mathbf{q}_2\\mathbf{q}_2^T = \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix}$.`, `$$A^2 = 16\\,\\mathbf{q}_1\\mathbf{q}_1^T + 4\\,\\mathbf{q}_2\\mathbf{q}_2^T$$
$$= \\begin{pmatrix} 8 & 8 \\\\ 8 & 8 \\end{pmatrix} + \\begin{pmatrix} 2 & -2 \\\\ -2 & 2 \\end{pmatrix}$$
$$= \\begin{pmatrix} 10 & 6 \\\\ 6 & 10 \\end{pmatrix}$$`, `$$A^{-1} = \\frac{1}{4}\\,\\mathbf{q}_1\\mathbf{q}_1^T + \\frac{1}{2}\\,\\mathbf{q}_2\\mathbf{q}_2^T$$
$$= \\begin{pmatrix} 1/8 & 1/8 \\\\ 1/8 & 1/8 \\end{pmatrix}$$
$$+ \\begin{pmatrix} 1/4 & -1/4 \\\\ -1/4 & 1/4 \\end{pmatrix}$$
$$= \\begin{pmatrix} 3/8 & -1/8 \\\\ -1/8 & 3/8 \\end{pmatrix}$$`],
        why: `For the diagonal matrix $D$, powers and other functions really do act entry by entry, and the rule is carried over to $A$, whose off-diagonal entries mix the eigenvector directions.`,
        check: `The trace of $A^k$ must equal $\\lambda_1^k + \\cdots + \\lambda_n^k$. For $A^2$ that is $16 + 4 = 20$; the correct matrix has trace $10 + 10 = 20$, the entry-by-entry one only $18$. For $A^{-1}$, multiply back: $AA^{-1}$ must be $I$.` },
      { id: 'judging-definiteness-by-the-entries', name: `Judging definiteness by the entries`, errorAt: 0,
        what: `A symmetric matrix whose entries are all positive is called positive definite, as if positive numbers in the matrix made the form $\\mathbf{x}^TA\\mathbf{x}$ positive.`,
        wrong: [`Every entry of $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ is positive, so $A$ is declared positive definite.`],
        right: [`$\\det(A - \\lambda I) = (1 - \\lambda)^2 - 4 = 0$ gives $\\lambda = 3$ and $\\lambda = -1$. The signs are mixed, so the form is indefinite. Directly, $\\mathbf{x}^TA\\mathbf{x} = x_1^2 + 4x_1x_2 + x_2^2$ is $6$ at $\\mathbf{x} = (1, 1)^T$ and $-2$ at $\\mathbf{x} = (1, -1)^T$.`],
        why: `For a diagonal matrix the entries are the eigenvalues, so positive entries do mean positive definite. With off-diagonal entries present, the cross term $2a_{12}x_1x_2$ changes sign with $x_1x_2$ and can outweigh the squares.`,
        check: `Test a vector whose components have opposite signs, or, for a $2 \\times 2$ matrix, use the test $a_{11} > 0$ and $\\det A > 0$. Here $\\det A = 1 - 4 = -3 < 0$.` },
    ],
  };

  // SpecialCases 2026-11-09: "When the two decompositions match" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$A = QDQ^T$', say: 'for a symmetric matrix $A$' },
    cases: [
      { when: 'all $\\lambda_i \\geq 0$', tag: 'semi-definite', rule: '$A = QDQ^T = Q\\Sigma Q^T$',
        why: 'The spectral decomposition and the SVD coincide.',
        more: 'The singular values are the eigenvalues, and $U = V = Q$.' },
      { when: 'some $\\lambda_i < 0$', tag: 'sign adjustment', tone: 'warn', rule: '$\\sigma_i = |\\lambda_i|$',
        why: 'The signs are absorbed into $U$ or $V$.',
        more: 'If $\\lambda_i < 0$, the corresponding column of $U$ is negated relative to the corresponding column of $V$.' },
    ],
  };

  // Procedure rollout 2026-11-14: Computing the spectral decomposition, step by step (obj4).
  const spectralSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$',
      rows: [
        { step: 'Find the eigenvalues from $\\det(A - \\lambda I) = 0$', example: '$\\lambda_1 = 4$, $\\lambda_2 = 2$' },
        { step: 'Find the eigenspace of each eigenvalue', example: 'directions $(1, 1)^T$ and $(1, -1)^T$' },
        { step: 'Make the eigenvectors orthonormal', stepSub: 'Gram-Schmidt is needed only inside a repeated eigenvalue', example: '$\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$, $\\mathbf{q}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$' },
        { step: 'Assemble $Q$ and $D$ in matching order', example: 'columns $\\mathbf{q}_1, \\mathbf{q}_2$; diagonal $4, 2$' },
      ],
    },
  };

  // FactorizationAnatomy 2026-11-14: What each factor of the spectral decomposition holds (obj5).
  const spectralFactorAnatomy = {
    factors: [
      { symbol: 'A', name: 'Symmetric matrix', dim: 'n × n', fill: 'dense', width: 110, height: 110,
        requires: 'Real and symmetric' },
      { symbol: 'Q', name: 'Orthogonal', dim: 'n × n', fill: 'ortho', width: 110, height: 110,
        property: '$Q^{-1} = Q^T$',
        contains: 'Orthonormal eigenvectors as columns' },
      { symbol: 'D', name: 'Diagonal', dim: 'n × n', fill: 'diag', width: 110, height: 110,
        contains: 'The eigenvalues $\\lambda_1, \\dots, \\lambda_n$',
        note: 'Inverse, powers and the exponential act on these entries one by one' },
      { symbol: 'Qᵀ', name: 'Transpose of Q', dim: 'n × n', fill: 'ortho', width: 110, height: 110,
        property: 'Undoes $Q$ with no inversion' },
    ],
    existsWhen: '$A$ is real and symmetric.',
    uniqueWhen: 'The eigenvalues are always the same. $Q$ is fixed up to signs when they are all distinct.',
    cost: 'inverse and powers are nearly free afterwards',
    preferredWhen: 'Symmetric eigenproblems, quadratic forms, PCA.',
  };

  return {
  props:{
    pageTheorems,
    spectralFactorAnatomy,
    spectralSteps,
    specialCasesData,
    pitfallData,
      spectralChain,
    spectralNest,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    definitenessClasses,
    spectralReadings,
    faqQuestions,
    schemas,
    seoData: {
      title: "Spectral Decomposition: QDQᵀ & PCA | Learn Math Class",
      description: "Spectral decomposition A = QDQᵀ for symmetric matrices: spectral theorem, outer product form, quadratic forms, PCA, positive definiteness, and relationship to SVD.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/decompositions/spectral",
      name: "Spectral Decomposition"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {


const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function SpectralDecompositionPage({ pageTheorems, spectralFactorAnatomy, spectralSteps, specialCasesData, pitfallData,spectralChain, spectralNest, 
  seoData,
  sectionsContent,
  introContent,
  definitenessClasses,
  spectralReadings,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A diagonalizable matrix comes with a set of eigenvector directions — and usually they meet at awkward angles.`,
        content: [
          `Diagonalizing as $A = PDP^{-1}$ puts those directions into the columns of $P$, and then needs the inverse $P^{-1}$, which takes real work to compute.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Side by side, the non-symmetric B has eigenvectors 45° apart; the symmetric A has them at exactly 90°.`,
        content: [
          ciTable('eigTable'),
          `$A$ equals its own transpose; $B$ does not. That single difference is what separates a slanted pair of eigenvectors from a perpendicular one.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Symmetry is what makes the eigenvectors perpendicular — always, for every real symmetric matrix.`,
        content: [
          `Scaled to length $1$, the eigenvectors $\\frac{1}{\\sqrt{2}}(1, 1)$ and $\\frac{1}{\\sqrt{2}}(1, -1)$ of $A$ form an orthonormal pair. A matrix $Q$ with these columns satisfies $Q^{-1} = Q^T$, so the hard inverse is replaced by a transpose.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [spectral decomposition](!/linear-algebra/definitions#spectral_decomposition) of a real symmetric matrix writes it as $A = QDQ^T$, with $Q$ orthogonal, its columns orthonormal eigenvectors, and $D$ diagonal, holding the eigenvalues.`,
        formula: [
          `Every real [symmetric](!/linear-algebra/matrix/types) [matrix](!/linear-algebra/matrix) $A$ factors as`,
          `@academic[formula_callout:What the Spectral Decomposition Is
$$A = QDQ^T$$]@`,
          `where $Q$ is [orthogonal](!/linear-algebra/matrix/types) ($Q^TQ = QQ^T = I$) and $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ is the diagonal matrix of [eigenvalues](!/linear-algebra/eigen). The columns of $Q$ are orthonormal eigenvectors: $Q = [\\mathbf{q}_1 \\; \\mathbf{q}_2 \\; \\cdots \\; \\mathbf{q}_n]$ with $A\\mathbf{q}_i = \\lambda_i\\mathbf{q}_i$ and $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.`,
        ],
        footer: `So for $A$ with rows $(2, 1)$, $(1, 2)$: $D = \\text{diag}(3, 1)$, and $Q$ has columns $\\frac{1}{\\sqrt{2}}(1, 1)$ and $\\frac{1}{\\sqrt{2}}(1, -1)$.`,
      },
      {
        id: 'kind',
        lead: `The spectral decomposition is diagonalization with a bonus that symmetry guarantees.`,
        content: [
          `This is the [diagonalization](!/linear-algebra/eigen/diagonalization) $A = PDP^{-1}$ specialized to symmetric matrices, where the crucial bonus is that $P$ can be chosen orthogonal — so $P^{-1} = P^T$. The orthogonality of $Q$ is not a convenience; it is a structural guarantee that holds for every real symmetric matrix, regardless of eigenvalue multiplicities.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The guarantee holds for symmetric matrices only.`,
        content: `$B$ with rows $(1, 1)$, $(0, 2)$ can be diagonalized, but its eigenvectors are not perpendicular, so no orthogonal $Q$ works for it. Why symmetry is enough is the content of [the spectral theorem](!/linear-algebra/decompositions/spectral#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the spectral theorem, the outer product form, computing the decomposition, the properties of the factors, quadratic forms, principal component analysis, and the comparison with eigendecomposition and SVD.`,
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
            sheet={laDecompNotationSheet}
            current={'/linear-algebra/decompositions/spectral'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-spectral-theorem'} id="spectral-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'obj2-theorem'}
            id="spectral-theorem-chain"
            title="The Spectral Theorem: three facts, one decomposition"
            source="/linear-algebra/decompositions/spectral"
            before={`The theorem rests on three facts about a real symmetric matrix. The chain shows how they combine into $A = QDQ^T$.`}
            after={`Only the third fact needs any work, and only inside a repeated eigenspace: between different eigenspaces the orthogonality is automatic.`}
          >
            <TheoremCard data={spectralChain} variant="chain" theme={theoremTheme} />
          </DiagramFrame>,

        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-outer'} dangerouslySetInnerHTML={{ __html: demoUnits.outer }} />,
          `This is the form principal component analysis uses, where the weights are variances and the pieces are the components.`,
          `@academic[punchline:Every symmetric matrix is a sum of independent stretches along perpendicular directions, and nothing more.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-procedure'}
            id="spectral-decomposition-steps"
            title="Computing the spectral decomposition, step by step"
            source="/linear-algebra/decompositions/spectral"
            before={"The four steps on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={spectralSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-compute'} dangerouslySetInnerHTML={{ __html: demoUnits.compute }} />,
          `Symmetry is doing all the work here; without it the eigenvector matrix need not be orthogonal and the transpose shortcut disappears.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the spectral decomposition](!/linear-algebra/decompositions/methods/spectral-decomposition) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-factor-anatomy'}
            id="spectral-factor-anatomy"
            title="What each factor of the spectral decomposition holds"
            source="/linear-algebra/decompositions/spectral"
            before={"The factorization taken apart: the shading shows where the nonzero entries of each factor sit."}
          >
            <div style={{ overflowX: 'auto' }}>
              <FactorizationAnatomy data={spectralFactorAnatomy} theme="navy" variant="anatomy" />
            </div>
          </DiagramFrame>,
          <div key={'unit-orthoCheck'} dangerouslySetInnerHTML={{ __html: demoUnits.orthoCheck }} />,
          `Because Q⁻¹ is just Qᵀ, the decomposition A = QDQᵀ needs no matrix inversion at all.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          <Theorem key={'thm-quadratic-form-signs'} id="quadratic-form-signs" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-diagram'}
            id="definiteness-classes"
            title="Definiteness, read from the signs"
            source="/linear-algebra/decompositions/spectral"
          >
            <ObjectTypeProfile data={definitenessClasses} theme="navy" variant="grid" />
          </DiagramFrame>,
          `@academic[pitfall,aside:true,width:35%:Judging definiteness by the entries
Every entry of $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ is positive, yet its eigenvalues are $3$ and $-1$, and $\\mathbf{x} = (1, -1)^T$ gives $\\mathbf{x}^TA\\mathbf{x} = -2$. The form is indefinite, not positive definite.
[Read more](!#pitfall-judging-definiteness-by-the-entries)]@

The classification is immediate once the decomposition is in hand. Substituting $\\mathbf{x} = Q\\mathbf{y}$ turns the form into $\\sum \\lambda_i y_i^2$ — a weighted sum of squares — and the sign of a sum of squares is decided by the signs of the weights and nothing else. The magnitudes only stretch the surface; they never change which of the five classes it belongs to.`,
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
          <DiagramFrameV2
            key={'obj8-diagram'}
            id="spectral-class-nesting"
            title="Special cases of eigendecomposition"
            source="/linear-algebra/decompositions/spectral"
          >
            <NestedContainment data={spectralNest} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          <Theorem key={'thm-psd-spectral-equals-svd'} id="psd-spectral-equals-svd" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule3,
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'special-cases-spectral-svd-special-cases'}
            id="spectral-svd-special-cases"
            title="When the two decompositions match"
            source="/linear-algebra/decompositions/spectral"
            related={false}
            before={"Two rows, split by the signs of the eigenvalues of a symmetric matrix. Click a row for how $U$ and $V$ relate."}
            after={"In both rows the singular values are the sizes $|\\lambda_i|$ of the eigenvalues; only their signs decide whether $U$ and $V$ can be the same matrix."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj9.afterCases,
        ]
    },
    // NEW capstone section: obj10
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `Every entry below reads $D$ and leaves $Q$ alone. That is the structural fact worth carrying away: the orthogonal factor is fixed by the matrix, so anything asked of $A$ becomes the same question asked of its eigenvalues. The first group applies a function to them, the second reduces them to a single number.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="spectral-readings"
            title="What the decomposition gives you"
            source="/linear-algebra/decompositions/spectral"
          >
            <IdentitySheet data={spectralReadings} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The four function entries are one rule with four choices of $f$: powers, reciprocals, roots and exponentials all reduce to $f(A) = Qf(D)Q^{\\mathsf{T}}$. What differs is only which eigenvalues $f$ accepts — every real number for the exponential, nonzero for the inverse, non-negative for the square root. Read the condition column downward and it is a list of what each function needs, not a list of separate theorems.`,
          `This works because $A$ is symmetric. A general matrix may fail to diagonalize at all, and even when it does the eigenvector matrix need not be orthogonal, so $P^{-1}$ must be computed rather than transposed. The [spectral theorem](#2) is what guarantees both the orthogonality and the existence — which is why this page can state everything unconditionally where the general case cannot.`,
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
            id="spectral-pitfalls"
            title="Common pitfalls with the spectral decomposition"
            source="/linear-algebra/decompositions/spectral"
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
        title:`Spectral Decomposition FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Spectral Decompositions</h1>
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