// // // tables-optimized: v4 | 2026-05-18 | 2 tables (obj2 aggregation, obj11 summary capstone)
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
// //   "Cholesky decomposition",
// //   "Cholesky factorization",
// //   "LL^T factorization",
// //   "symmetric positive definite matrix",
// //   "Cholesky algorithm",
// //   "positive definiteness test",
// //   "Cholesky vs LU",
// //   "LDL^T decomposition",
// //   "Cholesky solve linear system",
// //   "matrix square root",
// //   "covariance matrix Cholesky",
// //   "pivoted Cholesky",
// //   "Cholesky computational cost",
// //   "lower triangular factorization"
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj2 — aggregation: equivalent characterizations of positive definiteness
// //   const obj2Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Criterion</th>
// //       <th style="${tableHeaders.aggregation}">Condition</th>
// //       <th style="${tableHeaders.aggregation}">Computational cost</th>
// //       <th style="${tableHeaders.aggregation}">When most useful</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = A<sup>T</sup> and x<sup>T</sup>Ax &gt; 0 for every x ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not directly testable</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical reasoning, proofs</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every eigenvalue λ<sub>i</sub> &gt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">O(n<sup>3</sup>) (full eigenvalue computation)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when eigenvalues are needed anyway</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leading principal minors</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a> of every upper-left k × k submatrix &gt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n determinants, O(n<sup>4</sup>) total</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small matrices, exact arithmetic</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Cholesky pivots</td>
// //       <td style="padding: 12px 15px; color: #34495e;">every algorithm pivot (under the square root) &gt; 0</td>
// //       <td style="padding: 12px 15px; color: #34495e;">n<sup>3</sup>/3 (and yields L as a byproduct)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">practical default: test and factor in one pass</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj11 — summary capstone: matrix property → Cholesky outcome
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Matrix property</th>
// //       <th style="${tableHeaders.summary} text-align: center;">A = LL<sup>T</sup> exists?</th>
// //       <th style="${tableHeaders.summary}">Algorithm behavior</th>
// //       <th style="${tableHeaders.summary}">Remedy / interpretation</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric positive definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">yes, uniquely</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">runs to completion with strictly positive diagonal of L</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard solver — use directly</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric positive semi-definite (some λ = 0)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">not in standard form; <a href="#10" style="${linkStyle}">pivoted form exists</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">encounters a zero diagonal in L</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use pivoted Cholesky PAP<sup>T</sup> = LL<sup>T</sup>, or regularize with A + εI</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric indefinite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">no</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative value under the square root halts the algorithm</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use LDL<sup>T</sup> with symmetric pivoting, or a different decomposition</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-symmetric</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">no</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the form A = LL<sup>T</sup> requires A = A<sup>T</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use <a href="/linear-algebra/decompositions/lower-upper" style="${linkStyle}">LU</a> instead</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Numerically near-singular SPD</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">yes, but ill-conditioned</td>
// //       <td style="padding: 12px 15px; color: #34495e;">runs, but small pivots amplify rounding error in L</td>
// //       <td style="padding: 12px 15px; color: #34495e;">add small regularization εI; monitor smallest pivot</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `What Cholesky Decomposition Is`,
// // //     content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

// // // $$A = LL^T$$

// // // where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

// // // The factorization is unique: for a given symmetric positive definite $A$, there is exactly one lower triangular $L$ with positive diagonal satisfying $A = LL^T$. The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Existence: Symmetric Positive Definite Matrices`,
// // //     content: `The Cholesky factorization exists if and only if $A$ is symmetric and positive definite. Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

// // // Several equivalent conditions characterize positive definiteness: all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

// // // If either symmetry or positive definiteness fails, the Cholesky algorithm breaks down. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, halting the algorithm.

// // // These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Algorithm`,
// // //     content: `The Cholesky factor $L$ is computed column by column, from left to right.

// // // For column $j$, the diagonal entry is

// // // $$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$

// // // and the sub-diagonal entries (for $i > j$) are

// // // $$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$

// // // The square root in the diagonal formula is always real and positive because positive definiteness guarantees that the expression under the root is strictly positive at every step.

// // // ## Worked Example

// // // For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

// // // $l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

// // // $l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

// // // $l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

// // // $$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$

// // // Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Solving Systems with Cholesky`,
// // //     content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is solved in two steps:

// // // Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

// // // Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

// // // The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Computational Cost`,
// // //     content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — exactly half the cost of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

// // // Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

// // // For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `No Pivoting Needed`,
// // //     content: `Unlike LU, the Cholesky algorithm never requires row swaps. Positive definiteness guarantees that the quantity under the square root is strictly positive at every step — no zero or negative pivots can occur.

// // // This makes the algorithm simpler (no permutation matrix to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).

// // // If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: attempt the factorization and check whether it succeeds.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Cholesky as a Positive Definiteness Test`,
// // //     content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring. If $A = LL^T$ completes with all diagonal entries of $L$ strictly positive, $A$ is positive definite. If the algorithm breaks down at any step, $A$ is not positive definite.

// // // This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

// // // The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Where Cholesky Appears`,
// // //     content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.

// // // The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ solves least squares, though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

// // // Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

// // // Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite at a strict local minimum. In both cases, Cholesky is the standard solver.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Cholesky and LU: The Relationship`,
// // //     content: `For a symmetric positive definite matrix, [LU](!/linear-algebra/decompositions/lower-upper) factorization without pivoting always succeeds and produces $A = L_U D L_U^T$, where $L_U$ is unit lower triangular and $D$ is diagonal with positive entries. This is the $LDL^T$ decomposition.

// // // The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

// // // Cholesky is the symmetric-positive-definite specialization of LU. It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant avoids square roots entirely (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `The Semi-Definite and Rank-Deficient Case`,
// // //     content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

// // // Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

// // // In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   // NEW capstone section: obj11
// // //   obj11: {
// // //     title: `Summary: Matrix Property and Cholesky Outcome`,
// // //     content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }

// // // linear-algebra/decompositions/cholesky — sectionsContent with formula callouts (v1)
// // // 3 callouts injected: obj1 (Cholesky Decomposition), obj3 (Diagonal Formula + Off-Diagonal Formula)
// // // Worked example $$ displays in obj3 preserved untouched (derivation steps, not canonical formulas)

// // const sectionsContent = {
// //   obj1: {
// //     title: `What Cholesky Decomposition Is`,
// //     content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

// // @academic[formula_callout:cholesky_decomposition|Cholesky Decomposition|$$A = LL^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#cholesky_decomposition]@

// // where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

// // The factorization is unique: for a given symmetric positive definite $A$, there is exactly one lower triangular $L$ with positive diagonal satisfying $A = LL^T$. The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Existence: Symmetric Positive Definite Matrices`,
// //     content: `The Cholesky factorization exists if and only if $A$ is symmetric and positive definite. Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

// // Several equivalent conditions characterize positive definiteness: all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

// // If either symmetry or positive definiteness fails, the Cholesky algorithm breaks down. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, halting the algorithm.

// // These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Algorithm`,
// //     content: `The Cholesky factor $L$ is computed column by column, from left to right.

// // For column $j$, the diagonal entry is

// // @academic[formula_callout:cholesky_diagonal_formula|Cholesky Diagonal Formula|$$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#cholesky_diagonal_formula]@

// // and the sub-diagonal entries (for $i > j$) are

// // @academic[formula_callout:cholesky_off_diagonal_formula|Cholesky Off-Diagonal Formula|$$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#cholesky_off_diagonal_formula]@

// // The square root in the diagonal formula is always real and positive because positive definiteness guarantees that the expression under the root is strictly positive at every step.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

// // $l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

// // $l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

// // $l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

// // $$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$

// // Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Solving Systems with Cholesky`,
// //     content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is solved in two steps:

// // Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

// // Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

// // The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Computational Cost`,
// //     content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — exactly half the cost of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

// // Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

// // For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `No Pivoting Needed`,
// //     content: `Unlike LU, the Cholesky algorithm never requires row swaps. Positive definiteness guarantees that the quantity under the square root is strictly positive at every step — no zero or negative pivots can occur.

// // This makes the algorithm simpler (no permutation matrix to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).

// // If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: attempt the factorization and check whether it succeeds.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Cholesky as a Positive Definiteness Test`,
// //     content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring. If $A = LL^T$ completes with all diagonal entries of $L$ strictly positive, $A$ is positive definite. If the algorithm breaks down at any step, $A$ is not positive definite.

// // This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

// // The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Where Cholesky Appears`,
// //     content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.

// // The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ solves least squares, though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

// // Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

// // Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite at a strict local minimum. In both cases, Cholesky is the standard solver.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Cholesky and LU: The Relationship`,
// //     content: `For a symmetric positive definite matrix, [LU](!/linear-algebra/decompositions/lower-upper) factorization without pivoting always succeeds and produces $A = L_U D L_U^T$, where $L_U$ is unit lower triangular and $D$ is diagonal with positive entries. This is the $LDL^T$ decomposition.

// // The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

// // Cholesky is the symmetric-positive-definite specialization of LU. It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant avoids square roots entirely (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `The Semi-Definite and Rank-Deficient Case`,
// //     content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

// // Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

// // In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Matrix Property and Cholesky Outcome`,
// //     content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }




// // const introContent = {
// //   title: `The Square Root of a Symmetric Positive Definite Matrix`,
// //   content: `The Cholesky decomposition factors a symmetric positive definite matrix as A = LLᵀ, where L is lower triangular with positive diagonal entries. It exploits symmetry to achieve half the cost of LU, requires no pivoting, and doubles as a positive definiteness test. It is the fastest direct solver for the class of matrices that appears most often in optimization, statistics, and simulation.`,
// // }


// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the Cholesky decomposition?",
// //     answer: "The Cholesky decomposition writes a symmetric positive definite matrix A as A = LLᵀ, where L is lower triangular with strictly positive diagonal entries. It is the unique matrix square root in this form and is the fastest direct solver for symmetric positive definite systems.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "When does the Cholesky decomposition exist?",
// //     answer: "The Cholesky factorization exists if and only if the matrix is symmetric and positive definite — meaning xᵀAx > 0 for every nonzero vector x. Equivalently, all eigenvalues must be strictly positive. If the matrix is only positive semi-definite or indefinite, the standard algorithm breaks down.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How is Cholesky different from LU decomposition?",
// //     answer: "Cholesky exploits symmetry and positive definiteness to achieve half the cost of LU (n³/3 vs 2n³/3 operations), requires no pivoting, and stores only one triangular factor since the other is its transpose. Cholesky is the symmetric-positive-definite specialization of LU.",
// //     sectionId: "9"
// //   },
// //   obj4: {
// //     question: "Why does Cholesky not require pivoting?",
// //     answer: "Positive definiteness guarantees that every quantity under the square root during the algorithm is strictly positive. No zero or negative pivots can occur, so row swaps are never needed. If the algorithm encounters a non-positive value, the matrix is not positive definite.",
// //     sectionId: "6"
// //   },
// //   obj5: {
// //     question: "Where is Cholesky decomposition used?",
// //     answer: "Cholesky appears in solving normal equations for least squares, sampling from multivariate normal distributions using covariance matrices, finite element stiffness matrices, and Newton's method in optimization. It is the default solver whenever the matrix is symmetric positive definite.",
// //     sectionId: "8"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Cholesky Decomposition",
// //     "description": "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky",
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
// //       "name": "Cholesky Decomposition"
// //     },
// //     "teaches": [
// //       "Cholesky factorization A = LLᵀ",
// //       "Existence conditions: symmetric positive definite",
// //       "Column-by-column Cholesky algorithm",
// //       "Forward and back substitution for system solving",
// //       "Cholesky as a positive definiteness test",
// //       "Relationship to LU and LDLᵀ decompositions",
// //       "Applications in statistics, optimization, and simulation",
// //       "How algorithm behavior depends on matrix property (SPD, PSD, indefinite, non-symmetric, near-singular) and the appropriate remedy in each case"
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
// //         "name": "Cholesky Decomposition",
// //         "item": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky"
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
// //     obj2Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Cholesky Decomposition: Algorithm & Uses | Learn Math Class",
// //       description: "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/decompositions/cholesky",
// //       name: "Cholesky Decomposition"
// //     },
// //   }
// // }
// //    }
// // export default function PageTemplate({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj2Table,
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
// //           <div key={'obj2-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj2Table }} />,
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
// //     // obj10 was previously commented out in the source; uncommented so the
// //     // "Semi-Definite and Rank-Deficient Case" content actually renders.
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //         ]
// //     },
// //     // NEW capstone section: obj11
// //     {
// //         id:'11',
// //         title:sectionsContent.obj11.title,
// //         link:sectionsContent.obj11.link,
// //         content:[
// //           sectionsContent.obj11.content,
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// //         ]
// //     },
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cholesky Decomposition</h1>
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


// // tables-optimized: v4 | 2026-05-18 | 2 tables (obj2 aggregation, obj11 summary capstone)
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
//   "Cholesky decomposition",
//   "Cholesky factorization",
//   "LL^T factorization",
//   "symmetric positive definite matrix",
//   "Cholesky algorithm",
//   "positive definiteness test",
//   "Cholesky vs LU",
//   "LDL^T decomposition",
//   "Cholesky solve linear system",
//   "matrix square root",
//   "covariance matrix Cholesky",
//   "pivoted Cholesky",
//   "Cholesky computational cost",
//   "lower triangular factorization"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation: equivalent characterizations of positive definiteness
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Criterion</th>
//       <th style="${tableHeaders.aggregation}">Condition</th>
//       <th style="${tableHeaders.aggregation}">Computational cost</th>
//       <th style="${tableHeaders.aggregation}">When most useful</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = A<sup>T</sup> and x<sup>T</sup>Ax &gt; 0 for every x ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not directly testable</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical reasoning, proofs</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every eigenvalue λ<sub>i</sub> &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">O(n<sup>3</sup>) (full eigenvalue computation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when eigenvalues are needed anyway</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leading principal minors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a> of every upper-left k × k submatrix &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n determinants, O(n<sup>4</sup>) total</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small matrices, exact arithmetic</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Cholesky pivots</td>
//       <td style="padding: 12px 15px; color: #34495e;">every algorithm pivot (under the square root) &gt; 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">n<sup>3</sup>/3 (and yields L as a byproduct)</td>
//       <td style="padding: 12px 15px; color: #34495e;">practical default: test and factor in one pass</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: matrix property → Cholesky outcome
//   // obj11 — how the algorithm responds to each class of matrix
//   const choleskyOutcomes = {
//     kicker: 'Decompositions \u00B7 Cholesky',
//     title: 'What the algorithm does with each matrix',
//     tallyLabel: 'cases',
//     intro: 'The algorithm is also a test. Feed it a matrix and how it terminates classifies the matrix \u2014 completion means positive definite, and each way of failing identifies a different reason.',
//     footnote: 'This is why Cholesky is the standard positive-definiteness test. Computing eigenvalues to check they are all positive costs $O(n^3)$ with an iterative method and gives approximate answers; running Cholesky costs $\\tfrac{1}{3}n^3$, terminates in finitely many steps, and answers exactly \u2014 with the factorization in hand as a byproduct when the answer is yes.',
//     groups: [
//       {
//         heading: 'The algorithm completes',
//         identities: [
//           {
//             name: 'Symmetric positive definite',
//             anchor: '#2',
//             formula: '$A = LL^{\\mathsf{T}}$, all $\\ell_{ii} > 0$',
//             condition: 'all $\\lambda_i > 0$',
//             key: true,
//             note: 'The intended case. Every square root is taken of a strictly positive number, the diagonal of $L$ comes out positive, and the factorization is unique. Half the cost of [LU](!/linear-algebra/decompositions/lower-upper) because symmetry means only one triangle is computed.',
//           },
//           {
//             name: 'Near-singular but definite',
//             anchor: '#7',
//             formula: 'runs; $\\ell_{ii}$ very small',
//             condition: 'smallest $\\lambda$ near zero',
//             strict: true,
//             note: 'Completes without complaint while the accuracy quietly degrades \u2014 small pivots amplify rounding into $L$. The failure is silent, so the smallest diagonal entry is worth monitoring; adding $\\varepsilon I$ regularizes at the cost of solving a slightly different problem.',
//           },
//         ],
//       },
//       {
//         heading: 'The algorithm halts \u2014 and the halt is the answer',
//         identities: [
//           {
//             name: 'Positive semi-definite',
//             anchor: '#10',
//             formula: 'zero appears on the diagonal of $L$',
//             condition: 'some $\\lambda_i = 0$',
//             note: 'Rank-deficient rather than wrong. Pivoted Cholesky, $P^{\\mathsf{T}}AP = LL^{\\mathsf{T}}$, handles it by reordering so the zeros arrive last \u2014 the factorization exists but is no longer unique.',
//           },
//           {
//             name: 'Symmetric indefinite',
//             anchor: '#7',
//             formula: 'negative under the square root',
//             condition: 'some $\\lambda_i < 0$',
//             key: true,
//             note: 'No real $L$ exists, and the algorithm discovers this the moment it tries. Use $LDL^{\\mathsf{T}}$, which permits negative entries in $D$ and so handles any symmetric matrix \u2014 at the price of no longer testing definiteness.',
//           },
//           {
//             name: 'Not symmetric',
//             anchor: '#9',
//             formula: '$A = LL^{\\mathsf{T}}$ is impossible',
//             condition: 'fails before it starts',
//             note: 'Any product $LL^{\\mathsf{T}}$ is symmetric by construction, so a non-symmetric $A$ has no such factorization whatever its eigenvalues are. This is a precondition rather than an outcome \u2014 check symmetry first and use LU if it fails.',
//           },
//         ],
//       },
//     ],
//   }

// // const sectionsContent = {
// //   obj1: {
// //     title: `What Cholesky Decomposition Is`,
// //     content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

// // $$A = LL^T$$

// // where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

// // The factorization is unique: for a given symmetric positive definite $A$, there is exactly one lower triangular $L$ with positive diagonal satisfying $A = LL^T$. The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Existence: Symmetric Positive Definite Matrices`,
// //     content: `The Cholesky factorization exists if and only if $A$ is symmetric and positive definite. Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

// // Several equivalent conditions characterize positive definiteness: all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

// // If either symmetry or positive definiteness fails, the Cholesky algorithm breaks down. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, halting the algorithm.

// // These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Algorithm`,
// //     content: `The Cholesky factor $L$ is computed column by column, from left to right.

// // For column $j$, the diagonal entry is

// // $$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$

// // and the sub-diagonal entries (for $i > j$) are

// // $$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$

// // The square root in the diagonal formula is always real and positive because positive definiteness guarantees that the expression under the root is strictly positive at every step.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

// // $l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

// // $l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

// // $l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

// // $$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$

// // Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Solving Systems with Cholesky`,
// //     content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is solved in two steps:

// // Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

// // Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

// // The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Computational Cost`,
// //     content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — exactly half the cost of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

// // Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

// // For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `No Pivoting Needed`,
// //     content: `Unlike LU, the Cholesky algorithm never requires row swaps. Positive definiteness guarantees that the quantity under the square root is strictly positive at every step — no zero or negative pivots can occur.

// // This makes the algorithm simpler (no permutation matrix to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).

// // If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: attempt the factorization and check whether it succeeds.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Cholesky as a Positive Definiteness Test`,
// //     content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring. If $A = LL^T$ completes with all diagonal entries of $L$ strictly positive, $A$ is positive definite. If the algorithm breaks down at any step, $A$ is not positive definite.

// // This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

// // The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Where Cholesky Appears`,
// //     content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.

// // The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ solves least squares, though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

// // Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

// // Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite at a strict local minimum. In both cases, Cholesky is the standard solver.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Cholesky and LU: The Relationship`,
// //     content: `For a symmetric positive definite matrix, [LU](!/linear-algebra/decompositions/lower-upper) factorization without pivoting always succeeds and produces $A = L_U D L_U^T$, where $L_U$ is unit lower triangular and $D$ is diagonal with positive entries. This is the $LDL^T$ decomposition.

// // The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

// // Cholesky is the symmetric-positive-definite specialization of LU. It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant avoids square roots entirely (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `The Semi-Definite and Rank-Deficient Case`,
// //     content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

// // Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

// // In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   // NEW capstone section: obj11
// //   obj11: {
// //     title: `Summary: Matrix Property and Cholesky Outcome`,
// //     content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // linear-algebra/decompositions/cholesky — sectionsContent with formula callouts (v1)
// // 3 callouts injected: obj1 (Cholesky Decomposition), obj3 (Diagonal Formula + Off-Diagonal Formula)
// // Worked example $$ displays in obj3 preserved untouched (derivation steps, not canonical formulas)

// const sectionsContent = {
//   obj1: {
//     title: `What Cholesky Decomposition Is`,
//     content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

// @academic[formula_callout:cholesky_decomposition|Cholesky Decomposition|$$A = LL^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#cholesky_decomposition]@

// where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

// The factorization is unique: for a given symmetric positive definite $A$, there is exactly one lower triangular $L$ with positive diagonal satisfying $A = LL^T$. The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Existence: Symmetric Positive Definite Matrices`,
//     content: `The Cholesky factorization exists if and only if $A$ is symmetric and positive definite. Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

// Several equivalent conditions characterize positive definiteness: all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

// If either symmetry or positive definiteness fails, the Cholesky algorithm breaks down. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, halting the algorithm.

// These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Algorithm`,
//     content: `The Cholesky factor $L$ is computed column by column, from left to right.

// For column $j$, the diagonal entry is

// @academic[formula_callout:cholesky_diagonal_formula|Cholesky Diagonal Formula|$$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$]@
// @academic[formulas_link:/linear-algebra/formulas#cholesky_diagonal_formula]@

// and the sub-diagonal entries (for $i > j$) are

// @academic[formula_callout:cholesky_off_diagonal_formula|Cholesky Off-Diagonal Formula|$$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$]@
// @academic[formulas_link:/linear-algebra/formulas#cholesky_off_diagonal_formula]@

// The square root in the diagonal formula is always real and positive because positive definiteness guarantees that the expression under the root is strictly positive at every step.

// ## Worked Example

// For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

// $l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

// $l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

// $l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

// $$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$

// Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Solving Systems with Cholesky`,
//     content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is solved in two steps:

// Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

// Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

// The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Computational Cost`,
//     content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — exactly half the cost of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

// Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

// For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `No Pivoting Needed`,
//     content: `Unlike LU, the Cholesky algorithm never requires row swaps. Positive definiteness guarantees that the quantity under the square root is strictly positive at every step — no zero or negative pivots can occur.

// This makes the algorithm simpler (no permutation matrix to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).

// If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: attempt the factorization and check whether it succeeds.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Cholesky as a Positive Definiteness Test`,
//     content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring. If $A = LL^T$ completes with all diagonal entries of $L$ strictly positive, $A$ is positive definite. If the algorithm breaks down at any step, $A$ is not positive definite.

// This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

// The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Where Cholesky Appears`,
//     content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.

// The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ solves least squares, though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

// Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

// Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite at a strict local minimum. In both cases, Cholesky is the standard solver.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Cholesky and LU: The Relationship`,
//     content: `For a symmetric positive definite matrix, [LU](!/linear-algebra/decompositions/lower-upper) factorization without pivoting always succeeds and produces $A = L_U D L_U^T$, where $L_U$ is unit lower triangular and $D$ is diagonal with positive entries. This is the $LDL^T$ decomposition.

// The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

// Cholesky is the symmetric-positive-definite specialization of LU. It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant avoids square roots entirely (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `The Semi-Definite and Rank-Deficient Case`,
//     content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

// Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

// In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Matrix Property and Cholesky Outcome`,
//     content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }




// const introContent = {
//   title: `The Square Root of a Symmetric Positive Definite Matrix`,
//   content: `The Cholesky decomposition factors a symmetric positive definite matrix as A = LLᵀ, where L is lower triangular with positive diagonal entries. It exploits symmetry to achieve half the cost of LU, requires no pivoting, and doubles as a positive definiteness test. It is the fastest direct solver for the class of matrices that appears most often in optimization, statistics, and simulation.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is the Cholesky decomposition?",
//     answer: "The Cholesky decomposition writes a symmetric positive definite matrix A as A = LLᵀ, where L is lower triangular with strictly positive diagonal entries. It is the unique matrix square root in this form and is the fastest direct solver for symmetric positive definite systems.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "When does the Cholesky decomposition exist?",
//     answer: "The Cholesky factorization exists if and only if the matrix is symmetric and positive definite — meaning xᵀAx > 0 for every nonzero vector x. Equivalently, all eigenvalues must be strictly positive. If the matrix is only positive semi-definite or indefinite, the standard algorithm breaks down.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How is Cholesky different from LU decomposition?",
//     answer: "Cholesky exploits symmetry and positive definiteness to achieve half the cost of LU (n³/3 vs 2n³/3 operations), requires no pivoting, and stores only one triangular factor since the other is its transpose. Cholesky is the symmetric-positive-definite specialization of LU.",
//     sectionId: "9"
//   },
//   obj4: {
//     question: "Why does Cholesky not require pivoting?",
//     answer: "Positive definiteness guarantees that every quantity under the square root during the algorithm is strictly positive. No zero or negative pivots can occur, so row swaps are never needed. If the algorithm encounters a non-positive value, the matrix is not positive definite.",
//     sectionId: "6"
//   },
//   obj5: {
//     question: "Where is Cholesky decomposition used?",
//     answer: "Cholesky appears in solving normal equations for least squares, sampling from multivariate normal distributions using covariance matrices, finite element stiffness matrices, and Newton's method in optimization. It is the default solver whenever the matrix is symmetric positive definite.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Cholesky Decomposition",
//     "description": "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
//     "url": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky",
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
//       "name": "Cholesky Decomposition"
//     },
//     "teaches": [
//       "Cholesky factorization A = LLᵀ",
//       "Existence conditions: symmetric positive definite",
//       "Column-by-column Cholesky algorithm",
//       "Forward and back substitution for system solving",
//       "Cholesky as a positive definiteness test",
//       "Relationship to LU and LDLᵀ decompositions",
//       "Applications in statistics, optimization, and simulation",
//       "How algorithm behavior depends on matrix property (SPD, PSD, indefinite, non-symmetric, near-singular) and the appropriate remedy in each case"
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
//         "name": "Cholesky Decomposition",
//         "item": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky"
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
//     obj2Table,
//     choleskyOutcomes,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Cholesky Decomposition: Algorithm & Uses | Learn Math Class",
//       description: "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/decompositions/cholesky",
//       name: "Cholesky Decomposition"
//     },
//   }
// }
//    }
// export default function PageTemplate({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   choleskyOutcomes,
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
//           <div key={'obj2-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj2Table }} />,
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
//     // obj10 was previously commented out in the source; uncommented so the
//     // "Semi-Definite and Rank-Deficient Case" content actually renders.
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//         ]
//     },
//     // NEW capstone section: obj11
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           `Read the table below as a diagnostic rather than a list of caveats. Cholesky is unusual among algorithms in that its failure modes are informative: it does not merely stop, it stops in a way that identifies what is wrong with the matrix. The split is between the cases that run to completion and the cases where the halt itself is the answer.`,
//           <DiagramFrame
//             key={'obj11-diagram'}
//             id="cholesky-outcomes"
//             title="What the algorithm does with each matrix"
//             source="/linear-algebra/decompositions/cholesky"
//           >
//             <IdentitySheet data={choleskyOutcomes} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `That property is what makes it the standard definiteness test. The alternative is computing every eigenvalue and checking the signs, which costs more, converges iteratively rather than terminating, and returns approximations that then have to be judged against zero. Cholesky answers in $\\tfrac{1}{3}n^3$ operations, finishes in a fixed number of steps, and hands back the factorization as well when the answer is yes.`,
//           `One case deserves separate attention because it does not announce itself. A matrix that is positive definite but nearly singular runs to completion — no error, no halt — while the small pivots quietly amplify rounding error through $L$. The result looks like a successful factorization and is not a reliable one, which is why the smallest diagonal entry of $L$ is worth reading rather than assuming.`,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cholesky Decomposition</h1>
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
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-18 | 2 tables (obj2 aggregation, obj11 summary capstone)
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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import choleskyDiagrams from '@/app/components/linear-algebra copy/matrix/choleskyDiagrams'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDecompNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-decompositions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The Cholesky decomposition A = LLᵀ for symmetric positive definite matrices. The page explains when it exists, runs the algorithm on a worked example, shows how to solve systems with it, why it needs no pivoting, what it costs compared with LU, and how it doubles as a test for positive definiteness.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="2.0" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="20.0" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="2.0" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="26.4" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="2.0" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.4" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.8" y="32.8" width="6.4" height="6.4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="11.600000000000001" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="25" y="32" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle">=</text><rect x="29.0" y="20.0" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="20.0" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="26.4" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="26.4" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="32.8" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="35.4" y="32.8" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="41.8" y="32.8" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><text x="38.6" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">L</text><rect x="50.7" y="20.0" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="20.0" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="20.0" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="50.7" y="26.4" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="26.4" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="26.4" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="50.7" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="57.1" y="32.8" width="6.4" height="6.4" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="63.5" y="32.8" width="6.4" height="6.4" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><text x="60.300000000000004" y="17" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">L&#7488;</text><text x="40" y="62" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">A = L L&#7488;</text><text x="40" y="74" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">symmetric positive definite</text></svg>`,
}



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the Cholesky decomposition", href: "/linear-algebra/decompositions/methods/cholesky-decomposition", desc: "Symmetric positive definite matrix: build L column by column with square roots so that $A = LL^T$.", level: "composite", here: "#3" },
    ] },
    { title: "More decomposition methods", items: [
      { skill: "Choose the right matrix decomposition", href: "/linear-algebra/decompositions/methods/which-decomposition", desc: "A decision tree: the task and the shape of the matrix pick LU, Cholesky, QR, spectral or SVD.", level: "strategy" },
      { skill: "Find the LU decomposition", href: "/linear-algebra/decompositions/methods/lu-decomposition", desc: "Run Gaussian elimination, keep the multipliers in L and the result in U; pivot when a zero appears.", level: "composite" },
      { skill: "Find the spectral decomposition", href: "/linear-algebra/decompositions/methods/spectral-decomposition", desc: "Symmetric matrix: orthonormal eigenvectors and eigenvalues give $A = QDQ^T$, a sum of projections.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/decompositions/methods", label: "All decomposition methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/decompositions/cholesky')
const keyWords = [
  "Cholesky decomposition",
  "Cholesky factorization",
  "LL^T factorization",
  "symmetric positive definite matrix",
  "Cholesky algorithm",
  "positive definiteness test",
  "Cholesky vs LU",
  "LDL^T decomposition",
  "Cholesky solve linear system",
  "matrix square root",
  "covariance matrix Cholesky",
  "pivoted Cholesky",
  "Cholesky computational cost",
  "lower triangular factorization"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: equivalent characterizations of positive definiteness
  // obj2 — four equivalent criteria, at wildly different prices
  const definitenessTests = {
    kicker: 'Decompositions \u00B7 positive definiteness',
    title: 'Four criteria, four prices',
    tallyLabel: 'criteria',
    intro: 'All four decide the same question and any of them could serve as the definition. What separates them is cost \u2014 from not computable at all to cheaper than anything else on the page.',
    footnote: 'They are equivalent, so the choice is purely practical: the definition for proving, the eigenvalues when they are wanted anyway, the minors for small symbolic matrices, and Cholesky whenever the answer is actually needed. That the cheapest test also produces a useful factorization is what makes it the standard one.',
    slots: [
      { key: 'condition', label: 'condition' },
      { key: 'cost',      label: 'cost' },
      { key: 'useFor',    label: 'use it when' },
    ],
    groups: [
      {
        heading: 'Not a computation',
        types: [
          {
            name: 'The definition',
            anchor: '#2',
            shape: 'symmetric',
            condition: 'the statement itself',
            properties: {
              condition: '$\\mathbf{x}^{\\mathsf{T}}A\\mathbf{x} > 0$ for every $\\mathbf{x} \\neq \\mathbf{0}$',
              cost: 'not directly testable',
              useFor: 'proofs and derivations',
            },
            note: 'Quantified over infinitely many vectors, so it cannot be checked by evaluation. Its value is in arguments \u2014 it is the form every other criterion is proved equivalent to.',
          },
        ],
      },
      {
        heading: 'Computable, expensive',
        types: [
          {
            name: 'Eigenvalue signs',
            anchor: '#2',
            shape: 'diagonal',
            condition: 'all $\\lambda_i > 0$',
            properties: {
              condition: 'every eigenvalue strictly positive',
              cost: '$O(n^3)$, iterative',
              useFor: 'the eigenvalues are wanted anyway',
            },
            note: 'Correct and slow. The computation converges rather than terminating, and it returns approximations that then have to be judged against zero \u2014 which is precisely the comparison a near-singular matrix makes unreliable.',
          },
          {
            name: 'Leading principal minors',
            anchor: '#2',
            shape: 'upper',
            condition: 'every upper-left $k \\times k$ determinant $> 0$',
            properties: {
              condition: '$\\det A_k > 0$ for $k = 1, \\ldots, n$',
              cost: '$n$ determinants',
              useFor: 'small or symbolic matrices',
            },
            note: 'Sylvester\u2019s criterion. Note it is the **leading** minors only \u2014 all $2^n - 1$ principal minors would be needed for semi-definiteness, which is why the semi-definite case is so much harder to test.',
          },
        ],
      },
      {
        heading: 'Computable, cheapest',
        types: [
          {
            name: 'Cholesky attempt',
            anchor: '#7',
            shape: 'lower',
            condition: 'the algorithm runs to completion',
            properties: {
              condition: 'no negative under a square root',
              cost: '$\\tfrac{1}{3}n^3$, terminating',
              useFor: 'whenever the answer is needed',
            },
            note: 'Cheaper than the eigenvalues, exact rather than approximate, and finishes in a fixed number of steps. Success returns the factorization as well \u2014 so the test costs nothing beyond work you would have done anyway if the answer is yes.',
          },
        ],
      },
    ],
  }

  // obj11 — summary capstone: matrix property → Cholesky outcome
  // obj11 — how the algorithm responds to each class of matrix
  const choleskyOutcomes = {
    kicker: 'Decompositions \u00B7 Cholesky',
    title: 'What the algorithm does with each matrix',
    tallyLabel: 'cases',
    intro: 'The algorithm is also a test. Feed it a matrix and how it terminates classifies the matrix \u2014 completion means positive definite, and each way of failing identifies a different reason.',
    footnote: 'This is why Cholesky is the standard positive-definiteness test. Computing eigenvalues to check they are all positive costs $O(n^3)$ with an iterative method and gives approximate answers; running Cholesky costs $\\tfrac{1}{3}n^3$, terminates in finitely many steps, and answers exactly \u2014 with the factorization in hand as a byproduct when the answer is yes.',
    groups: [
      {
        heading: 'The algorithm completes',
        identities: [
          {
            name: 'Symmetric positive definite',
            anchor: '#2',
            formula: '$A = LL^{\\mathsf{T}}$, all $\\ell_{ii} > 0$',
            condition: 'all $\\lambda_i > 0$',
            key: true,
            note: 'The intended case. Every square root is taken of a strictly positive number, the diagonal of $L$ comes out positive, and the factorization is unique. Half the cost of [LU](!/linear-algebra/decompositions/lower-upper) because symmetry means only one triangle is computed.',
          },
          {
            name: 'Near-singular but definite',
            anchor: '#7',
            formula: 'runs; $\\ell_{ii}$ very small',
            condition: 'smallest $\\lambda$ near zero',
            strict: true,
            note: 'Completes without complaint while the accuracy quietly degrades \u2014 small pivots amplify rounding into $L$. The failure is silent, so the smallest diagonal entry is worth monitoring; adding $\\varepsilon I$ regularizes at the cost of solving a slightly different problem.',
          },
        ],
      },
      {
        heading: 'The algorithm halts \u2014 and the halt is the answer',
        identities: [
          {
            name: 'Positive semi-definite',
            anchor: '#10',
            formula: 'zero appears on the diagonal of $L$',
            condition: 'some $\\lambda_i = 0$',
            note: 'Rank-deficient rather than wrong. Pivoted Cholesky, $P^{\\mathsf{T}}AP = LL^{\\mathsf{T}}$, handles it by reordering so the zeros arrive last \u2014 the factorization exists but is no longer unique.',
          },
          {
            name: 'Symmetric indefinite',
            anchor: '#7',
            formula: 'negative under the square root',
            condition: 'some $\\lambda_i < 0$',
            key: true,
            note: 'No real $L$ exists, and the algorithm discovers this the moment it tries. Use $LDL^{\\mathsf{T}}$, which permits negative entries in $D$ and so handles any symmetric matrix \u2014 at the price of no longer testing definiteness.',
          },
          {
            name: 'Not symmetric',
            anchor: '#9',
            formula: '$A = LL^{\\mathsf{T}}$ is impossible',
            condition: 'fails before it starts',
            note: 'Any product $LL^{\\mathsf{T}}$ is symmetric by construction, so a non-symmetric $A$ has no such factorization whatever its eigenvalues are. This is a precondition rather than an outcome \u2014 check symmetry first and use LU if it fails.',
          },
        ],
      },
    ],
  }

// const sectionsContent = {
//   obj1: {
//     title: `What Cholesky Decomposition Is`,
//     content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

// $$A = LL^T$$

// where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

// The factorization is unique: for a given symmetric positive definite $A$, there is exactly one lower triangular $L$ with positive diagonal satisfying $A = LL^T$. The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Existence: Symmetric Positive Definite Matrices`,
//     content: `The Cholesky factorization exists if and only if $A$ is symmetric and positive definite. Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

// Several equivalent conditions characterize positive definiteness: all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

// If either symmetry or positive definiteness fails, the Cholesky algorithm breaks down. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, halting the algorithm.

// These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Algorithm`,
//     content: `The Cholesky factor $L$ is computed column by column, from left to right.

// For column $j$, the diagonal entry is

// $$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$

// and the sub-diagonal entries (for $i > j$) are

// $$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$

// The square root in the diagonal formula is always real and positive because positive definiteness guarantees that the expression under the root is strictly positive at every step.

// ## Worked Example

// For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

// $l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

// $l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

// $l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

// $$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$

// Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Solving Systems with Cholesky`,
//     content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is solved in two steps:

// Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

// Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

// The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Computational Cost`,
//     content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — exactly half the cost of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

// Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

// For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `No Pivoting Needed`,
//     content: `Unlike LU, the Cholesky algorithm never requires row swaps. Positive definiteness guarantees that the quantity under the square root is strictly positive at every step — no zero or negative pivots can occur.

// This makes the algorithm simpler (no permutation matrix to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).

// If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: attempt the factorization and check whether it succeeds.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Cholesky as a Positive Definiteness Test`,
//     content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring. If $A = LL^T$ completes with all diagonal entries of $L$ strictly positive, $A$ is positive definite. If the algorithm breaks down at any step, $A$ is not positive definite.

// This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

// The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Where Cholesky Appears`,
//     content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.

// The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ solves least squares, though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

// Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

// Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite at a strict local minimum. In both cases, Cholesky is the standard solver.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Cholesky and LU: The Relationship`,
//     content: `For a symmetric positive definite matrix, [LU](!/linear-algebra/decompositions/lower-upper) factorization without pivoting always succeeds and produces $A = L_U D L_U^T$, where $L_U$ is unit lower triangular and $D$ is diagonal with positive entries. This is the $LDL^T$ decomposition.

// The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

// Cholesky is the symmetric-positive-definite specialization of LU. It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant avoids square roots entirely (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `The Semi-Definite and Rank-Deficient Case`,
//     content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

// Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

// In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   // NEW capstone section: obj11
//   obj11: {
//     title: `Summary: Matrix Property and Cholesky Outcome`,
//     content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// linear-algebra/decompositions/cholesky — sectionsContent with formula callouts (v1)
// 3 callouts injected: obj1 (Cholesky Decomposition), obj3 (Diagonal Formula + Off-Diagonal Formula)
// Worked example $$ displays in obj3 preserved untouched (derivation steps, not canonical formulas)

// Concept introduction (section 1, "What Cholesky Decomposition Is") —
// template E, widening. Running instance: A with rows (4, 2), (2, 5), whose
// Cholesky factor has rows (2, 0), (1, 2). Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box with link, theorem box, two
// passages and the choleskyDone demo frame with its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTryTable = ciTableOpen(['candidate "square root" S', 'S times its transpose', 'equals A = (4, 2), (2, 5)?']) +
  ciRow(['square root of each entry: (2, √2), (√2, √5)', '(6, 2√2 + √10), (2√2 + √10, 7)', 'no'], { color: '#a4243b', cols: [2] }) +
  ciRow(['lower triangular L: (2, 0), (1, 2)', '(4, 2), (2, 5)', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What Cholesky Decomposition Is`,
    content: `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as

@academic[formula_callout:cholesky_decomposition|Cholesky Decomposition|$$A = LL^T$$]@
@academic[formulas_link:/linear-algebra/formulas#cholesky_decomposition]@

where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).

The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Cholesky Notation`,
    lead: `One letter does the work of two, a word that sounds like a claim about entries is a claim about something else entirely, and a set of quotation marks marks the one place the wording is loose.`,
    inherited: `The habit of naming a factorisation by its factors is described at [the singular value decomposition](!/linear-algebra/decompositions/svd), and the unit diagonal, the multiplier entries and the one-sided permutation $PA = LU$ at [LU](!/linear-algebra/decompositions/lower-upper). Transpose notation itself belongs to [matrix operations](!/linear-algebra/matrix/operations).`,
    entries: [
      {
        id: `one-letter-twice`,
        tex: `$A = LL^{T}$`,
        read: `A equals L times L transpose`,
        means: `Every other factorisation on this site names its factors with separate letters. Here there is one factor, written twice, and the second appearance is fully determined by the first. That is the notation carrying a fact: $LL^{T}$ comes out symmetric no matter what $L$ is, so the shape of the equation already restricts which matrices can appear on the left.`,
        cases: `Only the lower triangle of $L$ is ever stored. The transposed copy is the same array of numbers read in the other direction, which is where the halved storage comes from.`,
        alsoWritten: `The upper-first spelling $A = R^{T}R$ with $R = L^{T}$ is the identical factorisation, and both are called the Cholesky decomposition. Which one a library returns is a convention, not a result.`,
        confusedWith: `Reading the second factor as an independent unknown to be found. There is nothing to solve for beyond $L$ — the algorithm produces one triangular matrix and the equation supplies the rest.`,
        sameGlyphElsewhere: `$L$ is also the lower factor at [LU](!/linear-algebra/decompositions/lower-upper), where it is unit lower triangular and its partner $U$ is independent. The two $L$ matrices of one symmetric $A$ are different matrices.`,
      },
      {
        id: `positive-definite-form`,
        tex: `$\\mathbf{x}^{T}A\\mathbf{x} > 0 \\quad \\text{for all } \\mathbf{x} \\neq \\mathbf{0}$`,
        read: `x transpose A x is greater than zero for every nonzero vector x`,
        means: `The sandwich collapses to a single number: a row times a matrix times a column leaves a scalar, not a matrix. **Positive** in the name **positive definite** describes those numbers and nothing else. **Definite** carries the strictness — every nonzero $\\mathbf{x}$, with no exceptions allowed.`,
        cases: `Semi-definite weakens $>$ to $\\geq$, admitting vectors the form sends to zero. Indefinite means both signs occur. Each weakening changes exactly one symbol and changes which factorisation exists.`,
        alsoWritten: `Compressed to $A \\succ 0$, with the curved comparison sign chosen precisely so it cannot be read entrywise; $A \\succeq 0$ is the semi-definite case. Plain $A > 0$ appears too and is ambiguous for that reason.`,
        confusedWith: `Taking **positive** to describe the entries of $A$. The worked example on this page is positive definite and contains $-2$ and $-1$; a matrix whose entries are all positive need not be positive definite. The two properties are unrelated.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `square-root-quotes`,
        tex: `$LL^{T} = A, \\qquad LL \\neq A$`,
        read: `L times L transpose is A, but L times L is not`,
        means: `$L$ is described as a matrix square root, and the quotation marks around that phrase are doing real work. A square root normally multiplies by itself; this one multiplies by its transpose. $LL$ is again lower triangular and cannot equal a full symmetric $A$.`,
        cases: `A genuine matrix square root exists: the unique symmetric positive definite $S$ with $SS = A$, built from the eigenvalues. It is a different matrix from $L$ — $S$ is symmetric, $L$ is triangular — and it costs far more to compute.`,
        alsoWritten: `The true root is written $A^{1/2}$. The Cholesky factor is written $L$ and should not inherit that exponent.`,
        confusedWith: `Writing $A^{1/2}$ for the Cholesky factor. Both reproduce $A$ through a product, and they are not the same matrix; substituting one for the other silently changes any result that depends on symmetry.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `two-sided-permutation`,
        tex: `$PAP^{T} = LL^{T}$`,
        read: `P A P transpose equals L L transpose`,
        means: `$P$ stands on both sides because one side alone would break the symmetry the method depends on. Multiplying on the left reorders the rows; multiplying by $P^{T}$ on the right applies the same reordering to the columns, so an entry and its mirror image move together and the result is still symmetric.`,
        cases: `Since $P$ is a permutation, $P^{T} = P^{-1}$, so $PAP^{T}$ is [similar](!/linear-algebra/transformations/basis-change) to $A$: the eigenvalues are untouched, and with them positive definiteness. Reordering is safe here in a way that is not obvious from the symbols.`,
        alsoWritten: `Written $P^{T}AP$ when the permutation is defined in the opposite direction, which describes the same reordering with $P$ replaced by its inverse.`,
        confusedWith: `The one-sided $PA = LU$ at [LU](!/linear-algebra/decompositions/lower-upper). There the swaps act on rows only, because nothing about $LU$ requires symmetry; copying that form here would produce a matrix with no Cholesky factorisation at all.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `ldl-variant`,
        tex: `$A = LDL^{T}, \\qquad L_{\\text{Chol}} = L_UD^{1/2}$`,
        read: `A equals L D L transpose, and the Cholesky factor is the unit lower triangular L times the square root of D`,
        means: `The two factorisations differ only in whether the diagonal is carried separately. In $LDL^{T}$ the triangular factor has ones on its diagonal and $D$ holds the positive numbers; the Cholesky factor absorbs $\\sqrt{D}$ and gives up the ones.`,
        cases: `$D^{1/2}$ means the diagonal matrix of square roots of the entries. For a diagonal matrix that happens to agree with the genuine matrix square root, which is why the exponent passes here without comment and would not for a general matrix.`,
        alsoWritten: `$LDL^{T}$ is the square-root-free variant, computing $D$ and the unit factor separately. It survives some semi-definite matrices that break the standard algorithm.`,
        confusedWith: `The two lower triangular factors of one $A$. They differ by a diagonal scaling and sources write $L$ for both, so a factor taken from one formula and used in the other is wrong by exactly $D^{1/2}$.`,
        sameGlyphElsewhere: `$D$ holds eigenvalues at [diagonalization](!/linear-algebra/eigen/diagonalization) and pivots here. Both are diagonal matrices of positive numbers for a positive definite $A$, and they are not the same numbers.`,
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
    title: `Existence: Symmetric Positive Definite Matrices`,
    content: ``,
    contentAfterRule1: `

Symmetry means $A = A^T$. Positive definiteness means $\\mathbf{x}^TA\\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$.

@academic[pitfall,aside:true,width:35%:Skipping the symmetry check
Testing only positivity passes $B = \\begin{pmatrix} 4 & 0 \\\\ 2 & 5 \\end{pmatrix}$: its eigenvalues $4, 5$ and leading minors $4, 20$ are all positive. But $B \\neq B^T$, so no $L$ exists; the formulas still return an $L$, with $LL^T = \\begin{pmatrix} 4 & 2 \\\\ 2 & 5 \\end{pmatrix} \\neq B$.
[Read more](!#pitfall-skipping-the-symmetry-check)]@

[Several equivalent conditions characterize positive definiteness](https://linearalgebranotes.com/matrices/positive-definite-matrix#rules): all [eigenvalues](!/linear-algebra/eigen) of $A$ are strictly positive; all leading principal minors (the [determinants](!/linear-algebra/determinants) of the upper-left $k \\times k$ submatrices) are positive; all pivots in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) (without pivoting) are positive.

If either symmetry or positive definiteness fails, there is no Cholesky factor. A non-symmetric matrix has no $LL^T$ form. A symmetric matrix that is positive semi-definite (some eigenvalue is zero) produces a zero on the diagonal of $L$. An indefinite matrix (eigenvalues of both signs) produces a negative number under the square root, [halting the algorithm](https://linearalgebranotes.com/matrices/cholesky-decomposition#failure-modes).

These equivalent characterizations differ in computational cost and in when each is the practical tool of choice.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Algorithm`,
    content: `The Cholesky factor $L$ is [computed column by column](https://calculatematrix.com/matrix-calculators/cholesky-decomposition#algorithm), from left to right.

For column $j$, the diagonal entry is

@academic[formula_callout:cholesky_diagonal_formula|Cholesky Diagonal Formula|$$l_{jj} = \\sqrt{a_{jj} - \\sum_{k=1}^{j-1} l_{jk}^2}$$]@
@academic[formulas_link:/linear-algebra/formulas#cholesky_diagonal_formula]@

and the sub-diagonal entries (for $i > j$) are

@academic[formula_callout:cholesky_off_diagonal_formula|Cholesky Off-Diagonal Formula|$$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k=1}^{j-1} l_{ik}l_{jk}\\right)$$]@
@academic[formulas_link:/linear-algebra/formulas#cholesky_off-diagonal_formula]@

The square root in the diagonal formula is always real and positive because [positive definiteness guarantees](https://linearalgebranotes.com/matrices/cholesky-decomposition#rule-existence) that the expression under the root is strictly positive at every step.

## Worked Example

For $A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix}$:

$l_{11} = \\sqrt{4} = 2$. $l_{21} = 2/2 = 1$. $l_{31} = -2/2 = -1$.

$l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$. $l_{32} = (1 - (-1)(1))/2 = 2/2 = 1$.

$l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.

@academic[formula_callout:The Algorithm
$$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$$]@

Verification: $LL^T = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 5 & 1 \\\\ -2 & 1 & 6 \\end{pmatrix} = A$.

@academic[pitfall,aside:true,width:35%:Dropping the subtracted sum
Computing $l_{32} = a_{32}/l_{22} = \\frac{1}{2}$ leaves out $l_{31}l_{21} = -1$. Entry $(3, 2)$ of $LL^T$ then comes out $(-1)(1) + \\frac{1}{2} \\cdot 2 = 0$, not $a_{32} = 1$. With the sum, $l_{32} = (1 - (-1)(1))/2 = 1$.
[Read more](!#pitfall-dropping-the-subtracted-sum)]@

Each entry of $L$ is built from the matching entry of $A$ and from entries of $L$ already found to its left. The first column uses only $A$ and $l_{11}$, while every later entry first subtracts the products collected so far: $l_{32}$ draws on $l_{31}$ and $l_{21}$, and $l_{33}$ on the whole third row before it. This is why the columns have to be computed in order, from left to right.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Solving Systems with Cholesky`,
    content: `Given $A = LL^T$, the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is [solved in two steps](https://linearalgebranotes.com/matrices/lu-decomposition#rule-two-solves):

Forward substitution: solve $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$. Cost: $O(n^2)$.

Back substitution: solve $L^T\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$. Cost: $O(n^2)$.

@academic[pitfall,aside:true,width:35%:Using L in both solves
Solving $L\\mathbf{x} = \\mathbf{y}$ in the second step solves $L^2\\mathbf{x} = \\mathbf{b}$. For the worked example with $\\mathbf{b} = (0, 6, 7)^T$, so $\\mathbf{y} = (0, 3, 2)^T$, it gives $\\mathbf{x} = (0, \\frac{3}{2}, \\frac{1}{4})^T$. Back substitution on $L^T$ gives $\\mathbf{x} = (0, 1, 1)^T$.
[Read more](!#pitfall-using-l-in-both-solves)]@

The structure is identical to [LU](!/linear-algebra/decompositions/lower-upper), but only one triangular factor needs to be stored. The other is its transpose, which costs nothing extra — the same array of numbers is read in reverse order.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Computational Cost`,
    content: `The Cholesky factorization requires roughly $\\frac{1}{3}n^3$ arithmetic operations — [exactly half the cost](https://linearalgebranotes.com/matrices/cholesky-decomposition#cost) of [LU](!/linear-algebra/decompositions/lower-upper) factorization ($\\frac{2}{3}n^3$). The saving comes from symmetry: the lower triangle of $A$ determines the upper triangle ($a_{ij} = a_{ji}$), so only half the entries need processing.

Each triangular solve costs $O(n^2)$. For a single system, the total is $\\frac{1}{3}n^3 + O(n^2)$. For $k$ systems sharing the same coefficient matrix, the cost is $\\frac{1}{3}n^3 + 2kn^2$.

For large symmetric positive definite systems, Cholesky is the fastest direct solver available. It is roughly twice as fast as LU and requires roughly half the storage (only the lower triangle of $L$).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `No Pivoting Needed`,
    content: `@academic[fact,id:cholesky-no-permutation-matrix:Cholesky needs no permutation matrix
LU factorization often comes with a permutation matrix, $PA = LU$. Cholesky has none: for a positive definite matrix the quantity under the square root is strictly positive at every step, so the order of the rows never has to change.
---
builton: Cholesky factorization | /linear-algebra/definitions#cholesky_factorization
builton: Positive definite matrix | /linear-algebra/definitions#positive_definite_matrix
builton: LU decomposition | /linear-algebra/definitions#lu_decomposition
summary: Cholesky factors a positive definite matrix without any permutation.
===
This makes the algorithm simpler (no [permutation matrix](!/linear-algebra/matrix/types#12) to track), more stable (no near-zero pivots to amplify errors), and more predictable (the algorithm either runs to completion or breaks down, with no ambiguity).]@

If the algorithm encounters a non-positive value under the square root, the matrix is not positive definite. The breakdown happens at the first index $j$ where the leading $j \\times j$ principal submatrix fails to be positive definite. This makes Cholesky an efficient positive definiteness test: [attempt the factorization and check whether it succeeds](https://calculatematrix.com/matrix-calculators/cholesky-decomposition#how-to-use).

@academic[punchline:Positive definiteness does the job that pivoting does in LU: every pivot is positive, so no row ever has to move.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Cholesky as a Positive Definiteness Test`,
    content: `The Cholesky algorithm tests positive definiteness as a side effect of factoring.

`,
    contentAfterRule2: `

This is often more practical than computing all [eigenvalues](!/linear-algebra/eigen) (also $O(n^3)$ but with a larger constant) or checking all leading principal minors (which requires $n$ [determinant](!/linear-algebra/determinants) computations).

The test is binary: the factorization either succeeds or fails. When it succeeds, $L$ is available for immediate use in system solving. When it fails, the index at which it breaks indicates which leading submatrix is the first to lose positive definiteness.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Where Cholesky Appears`,
    content: `Symmetric positive definite matrices appear throughout applied mathematics, and Cholesky is the default solver for all of them.



The [normal equations](!/linear-algebra/orthogonality/least-squares) $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ produce a symmetric positive definite matrix $A^TA$ (when $A$ has full column [rank](!/linear-algebra/matrix/rank)). Cholesky on $A^TA$ [solves least squares](https://calculatematrix.com/linear-systems/least-squares-solver#algorithm), though [QR](!/linear-algebra/decompositions/qr) is preferred for numerical stability.

Covariance matrices in statistics are symmetric positive semi-definite (positive definite when no variable is a linear combination of the others). Cholesky is used to sample from multivariate normal distributions: if $\\Sigma = LL^T$, then $L\\mathbf{z}$ (with $\\mathbf{z}$ standard normal) has distribution $\\mathcal{N}(\\mathbf{0}, \\Sigma)$.

Stiffness matrices in finite element analysis are symmetric positive definite. Newton's method in optimization solves $H\\mathbf{d} = -\\nabla f$ where $H$ (the Hessian) is positive definite near a minimum that the second-derivative test confirms. In both cases, Cholesky is the standard solver.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Cholesky and LU: The Relationship`,
    content: ``,
    contentAfterRule3: `

This is the $LDL^T$ decomposition.

The Cholesky factor is $L_{\\text{Chol}} = L_U D^{1/2}$ — the unit lower triangular factor with $\\sqrt{D}$ absorbed into it. Equivalently, $A = (L_U D^{1/2})(L_U D^{1/2})^T = LL^T$.

Cholesky is [the symmetric-positive-definite specialization of LU](https://linearalgebranotes.com/matrices/lu-decomposition#rule-ldu). It exploits $A = A^T$ to halve the work and the storage, and it exploits positive definiteness to eliminate the need for pivoting. The $LDL^T$ variant [avoids square roots entirely](https://calculatematrix.com/matrix-calculators/ldu-decomposition#symmetric) (computing $D$ and $L_U$ separately) and is sometimes preferred when the square roots are expensive or when the matrix is only positive semi-definite.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `The Semi-Definite and Rank-Deficient Case`,
    content: `A symmetric positive semi-definite matrix ($\\mathbf{x}^TA\\mathbf{x} \\geq 0$ with equality for some nonzero $\\mathbf{x}$) has at least one zero eigenvalue. The standard Cholesky factorization breaks down when it encounters the corresponding zero diagonal entry.

Pivoted Cholesky handles this case: $PAP^T = LL^T$ with a [permutation](!/linear-algebra/matrix/types) matrix $P$ and $L$ possibly having some zero diagonal entries. The permutation reorders the rows and columns to push the rank deficiency to the end.

In practice, numerical near-singularity — eigenvalues very close to zero but not exactly zero — is more common than exact singularity. A condition-number-based threshold determines which eigenvalues are treated as zero. Adding a small regularization $\\epsilon I$ to $A$ (making it $A + \\epsilon I$, which is positive definite for any $\\epsilon > 0$) is a common remedy that restores the standard Cholesky factorization at the cost of a controlled perturbation.

@academic[punchline:Zero eigenvalues stop the plain algorithm and near-zero ones spoil it; pivoting or a small shift $\\epsilon I$ is the repair.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Matrix Property and Cholesky Outcome`,
    content: `The behavior of the Cholesky algorithm depends entirely on what kind of matrix it is asked to factor — positive definite, positive semi-definite, indefinite, non-symmetric, or merely near-singular. The table below collects each scenario, what the algorithm does in each case, and the standard remedy when the straightforward $A = LL^T$ form does not apply. The "positive semi-definite" row links back to the pivoted-Cholesky treatment above.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong results with the Cholesky decomposition. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip skips a part of the Cholesky recipe. The matrix must be symmetric as well as positive definite, every off-diagonal entry subtracts the sum of earlier products before dividing, and the second solve uses $L^T$, from the bottom up. Multiplying $LL^T$ back out and comparing it with $A$ entry by entry catches each slip.`,
    link: ``,
  },
}




const introContent = {
  title: `The Square Root of a Symmetric Positive Definite Matrix`,
  content: `The Cholesky decomposition factors a symmetric positive definite matrix as A = LLᵀ, where L is lower triangular with positive diagonal entries. It exploits symmetry to achieve half the cost of LU, requires no pivoting, and doubles as a positive definiteness test. It is the fastest direct solver for the class of matrices that appears most often in optimization, statistics, and simulation.

For step-by-step results on your own numbers, use the [Cholesky decomposition](https://calculatematrix.com/matrix-calculators/cholesky-decomposition) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added uniqueness
// and the near-singular silent failure (both only in the summary table's
// card text, no heading asks them) and multivariate-normal sampling (one
// sentence under "Where Cholesky Appears").
const faqQuestions = {
  obj1: {
    question: "Does positive definite mean all the entries are positive?",
    answer: "No, the two properties are unrelated. Positive definiteness is a statement about the quadratic form $\\mathbf{x}^{T}A\\mathbf{x}$ being positive for every nonzero $\\mathbf{x}$, not about the numbers in the array. A positive definite matrix can contain negative entries, and a matrix of entirely positive entries need not be positive definite.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the Cholesky factor the same as the matrix square root?",
    answer: "No, though both reproduce $A$ through a product. A genuine square root exists as the unique symmetric positive definite $S$ with $SS = A$, built from the eigenvalues, whereas the Cholesky factor $L$ is triangular. Writing $A^{1/2}$ for $L$ silently changes any result that depends on symmetry, and $S$ costs far more to compute.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why is the pivoting written $PAP^{T}$ here rather than $PA$?",
    answer: "Because symmetry has to survive. The one-sided form used for LU swaps rows only, which destroys the symmetry Cholesky depends on and can leave a matrix with no factorisation at all. Applying the permutation on both sides reorders rows and columns together, and since $P^{T} = P^{-1}$ the result is similar to $A$, preserving eigenvalues and definiteness.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is the Cholesky decomposition unique?",
    answer: "Yes, for a symmetric positive definite matrix, once the diagonal of $L$ is required to be positive. Every square root in the algorithm is then taken of a strictly positive number, so each entry of $L$ is forced. Uniqueness is lost in the semi-definite case: pivoted Cholesky still produces a factor, but zeros appear on its diagonal and more than one $L$ reproduces $A$.",
    sectionId: "11"
  },
  obj5: {
    question: "Can Cholesky finish without error and still give a bad answer?",
    answer: "Yes, when the matrix is positive definite but nearly singular. The algorithm runs to completion, yet the smallest diagonal entries of $L$ are tiny, and they amplify rounding error through the factor and every solve that uses it. The smallest $l_{ii}$ is the warning sign worth reading after factoring; adding a small shift $\\epsilon I$ restores accuracy at the cost of solving a slightly different problem.",
    sectionId: "11"
  },
  obj6: {
    question: "How is Cholesky used to generate correlated random numbers?",
    answer: "Factor the covariance matrix as $\\Sigma = LL^{T}$, draw a vector $\\mathbf{z}$ of independent standard normal values, and form $L\\mathbf{z}$. Its covariance is $L I L^{T} = \\Sigma$, so it follows $\\mathcal{N}(\\mathbf{0}, \\Sigma)$; adding a mean vector $\\boldsymbol{\\mu}$ moves it to $\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)$. This is the standard way simulations produce correlated inputs.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Cholesky Decomposition",
    "description": "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
    "url": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky",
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
      "name": "Cholesky Decomposition"
    },
    "teaches": [
      "Cholesky factorization A = LLᵀ",
      "Existence conditions: symmetric positive definite",
      "Column-by-column Cholesky algorithm",
      "Forward and back substitution for system solving",
      "Cholesky as a positive definiteness test",
      "Relationship to LU and LDLᵀ decompositions",
      "Applications in statistics, optimization, and simulation",
      "How algorithm behavior depends on matrix property (SPD, PSD, indefinite, non-symmetric, near-singular) and the appropriate remedy in each case"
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
        "name": "Cholesky Decomposition",
        "item": "https://www.learnmathclass.com/linear-algebra/decompositions/cholesky"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    tryTable: ciTryTable,
  };

  const demoUnits = {
    algorithm: demoUnitFrame({
      svg: choleskyDiagrams.diag,
      caption: 'A diagonal entry taken as a square root',
      text: 'Each diagonal entry of the factor is the square root of what is left after the entries already computed in that row have been subtracted off. The whole algorithm alternates between these roots and simple divisions, and it touches only half the matrix because symmetry makes the other half redundant. Run it entry by entry on the',
      href: '/linear-algebra/visual-tools/cholesky-decomposition',
      linkText: 'Cholesky decomposition visualizer',
    }),
    test: demoUnitFrame({
      svg: choleskyDiagrams.notpd,
      caption: 'A negative value under the square root',
      text: 'The quantity about to be square-rooted has come out negative, and the algorithm stops. That failure is not a numerical accident: it happens precisely when the matrix is not positive definite, which makes attempting the decomposition the standard test for the property. Feed in a matrix that fails on the',
      href: '/linear-algebra/visual-tools/cholesky-decomposition',
      linkText: 'Cholesky decomposition visualizer',
    }),
    choleskyDone: demoUnitFrame({
      svg: choleskyDiagrams.done,
      caption: 'A = LL&#7488;, complete',
      text: 'The finished Cholesky factor L, lower triangular with positive diagonal entries, and its mirror image L<sup>T</sup>. One triangle is enough to rebuild the whole symmetric matrix: L times its own transpose gives A back. That is why Cholesky costs half of LU &#8212; half of the factorization comes free by symmetry. Follow the column-by-column computation on the',
      href: '/linear-algebra/visual-tools/cholesky-decomposition',
      linkText: 'Cholesky decomposition visualizer',
    }),
  };

  const choleskyLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Each form specializes the one below',
    preface: 'For a symmetric positive definite matrix, LU without pivoting always succeeds. Absorbing structure step by step leads from LU to Cholesky.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Why specialize',
    conclusion: 'Cholesky exploits $A = A^T$ to halve the work and storage, and positive definiteness to remove pivoting. The $LDL^T$ form avoids square roots entirely.',
    axis: { top: 'most specialized', label: 'specialization', bottom: 'most general' },
    levels: [
      { id: 'chol', name: 'Cholesky', sub: '$A = LL^T$' },
      { id: 'ldl', name: '$LDL^T$', sub: 'symmetric positive definite, no pivoting' },
      { id: 'lu', name: '[LU](!/linear-algebra/decompositions/lower-upper)', sub: 'general square matrices' },
    ],
  };

  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'skipping-the-symmetry-check', name: `Skipping the symmetry check`, errorAt: 1,
        what: `Before factoring, the eigenvalues or the leading principal minors are checked, and when they are positive the matrix is taken to be positive definite. The matrix is never compared with its transpose, although those tests describe positive definiteness only for symmetric matrices.`,
        wrong: [`$B = \\begin{pmatrix} 4 & 0 \\\\ 2 & 5 \\end{pmatrix}$ is triangular, so its eigenvalues are $4$ and $5$, and its leading minors are $4$ and $4 \\cdot 5 - 0 \\cdot 2 = 20$.`, `All are positive, so $B = LL^T$ is expected. The formulas read only $b_{11}$, $b_{21}$ and $b_{22}$:
$$l_{11} = \\sqrt{4} = 2,$$
$$l_{21} = 2/2 = 1,$$
$$l_{22} = \\sqrt{5 - 1^2} = 2,$$
$$L = \\begin{pmatrix} 2 & 0 \\\\ 1 & 2 \\end{pmatrix}$$`],
        right: [`$B = \\begin{pmatrix} 4 & 0 \\\\ 2 & 5 \\end{pmatrix}$ is triangular, so its eigenvalues are $4$ and $5$, and its leading minors are $4$ and $4 \\cdot 5 - 0 \\cdot 2 = 20$.`, `Compare $B$ with $B^T$ first.`, `$$B^T = \\begin{pmatrix} 4 & 2 \\\\ 0 & 5 \\end{pmatrix} \\neq B$$`, `Since $LL^T$ is symmetric for every $L$, no Cholesky factor exists. The $L$ found above gives $LL^T = \\begin{pmatrix} 4 & 2 \\\\ 2 & 5 \\end{pmatrix}$, which differs from $B$ in the entry above the diagonal.`],
        why: `The list of equivalent conditions is quoted without its standing assumption that $A$ is symmetric. The formulas use only the entries on and below the diagonal, so they run without any warning.`,
        check: `Compare $a_{ij}$ with $a_{ji}$ before anything else. After factoring, multiply out $LL^T$ and compare every entry with $A$, including those above the diagonal.` },
      { id: 'dropping-the-subtracted-sum', name: `Dropping the subtracted sum`, errorAt: 0,
        what: `In the off-diagonal formula, the sum $\\sum_{k=1}^{j-1} l_{ik}l_{jk}$ is left out once $j > 1$, and the entry is computed as $a_{ij}/l_{jj}$, the way the first column is.`,
        wrong: [`In the worked example,
$$l_{32} = \\frac{a_{32}}{l_{22}} = \\frac{1}{2}$$`, `Entry $(3, 2)$ of $LL^T$ is row $3$ of $L$ times row $2$ of $L$:
$$l_{31}l_{21} + l_{32}l_{22}$$
$$= (-1)(1) + \\frac{1}{2} \\cdot 2 = 0 \\neq a_{32}$$
$$= 1$$`, `The error spreads: $l_{33} = \\sqrt{6 - (-1)^2 - (\\frac{1}{2})^2} = \\frac{\\sqrt{19}}{2} \\approx 2.18$ instead of $2$.`],
        right: [`Subtract the products already available.`, `$$l_{32} = \\frac{a_{32} - l_{31}l_{21}}{l_{22}}$$
$$= \\frac{1 - (-1)(1)}{2} = 1,$$
$$l_{31}l_{21} + l_{32}l_{22} = -1 + 2 = 1$$
$$= a_{32}$$`],
        why: `In the first column the sum is empty, so the first entries are plain divisions, and that pattern is carried over to the later columns.`,
        check: `Rebuild one entry at a time. Entry $(i, j)$ of $LL^T$ is row $i$ of $L$ times row $j$ of $L$, and it must equal $a_{ij}$.` },
      { id: 'using-l-in-both-solves', name: `Using L in both solves`, errorAt: 0,
        what: `After forward substitution, the second triangular solve is done with $L$ again instead of $L^T$. Only $L$ is stored, and the array is read in the same order twice.`,
        wrong: [`With the worked example and $\\mathbf{b} = (0, 6, 7)^T$, forward substitution gives $\\mathbf{y}$:
$$y_1 = \\frac{0}{2} = 0,$$
$$y_2 = \\frac{6 - 1 \\cdot 0}{2} = 3,$$
$$y_3 = \\frac{7 - (-1) \\cdot 0 - 1 \\cdot 3}{2}$$
$$= 2$$`, `Then $L\\mathbf{x} = \\mathbf{y}$ is solved from the top:
$$x_1 = 0,$$
$$x_2 = \\frac{3 - 0}{2} = \\frac{3}{2},$$
$$x_3 = \\frac{2 + 0 - \\frac{3}{2}}{2} = \\frac{1}{4}$$`, `And $A(0, \\frac{3}{2}, \\frac{1}{4})^T = (\\frac{5}{2}, \\frac{31}{4}, 3)^T \\neq \\mathbf{b}$. This $\\mathbf{x}$ solves $L^2\\mathbf{x} = \\mathbf{b}$.`],
        right: [`Solve $L^T\\mathbf{x} = \\mathbf{y}$ from the bottom, with $L^T = \\begin{pmatrix} 2 & 1 & -1 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{pmatrix}$.`, `$$x_3 = \\frac{2}{2} = 1,$$
$$x_2 = \\frac{3 - 1}{2} = 1,$$
$$x_1 = \\frac{0 - 1 + 1}{2} = 0$$`, `And $A(0, 1, 1)^T = (0, 6, 7)^T = \\mathbf{b}$.`],
        why: `The second factor is not stored as a separate matrix, so it is easy to run the same routine on the same array twice.`,
        check: `Forward substitution starts at the top with $y_1$, back substitution at the bottom with $x_n$. If both solves start at the top, $L$ was used twice. Multiplying $A\\mathbf{x}$ and comparing with $\\mathbf{b}$ settles it.` },
    ],
  };

  // Procedure rollout 2026-11-14: The Cholesky algorithm as a loop (obj3).
  const choleskyLoop = {
    loop: {
      label: 'Algorithm',
      repeat: 'until the last column',
      steps: [
        { text: 'Start at column $j = 1$' },
        { text: 'Compute the diagonal entry $l_{jj}$', repeat: true },
        { text: 'Compute the entries below it, $l_{ij}$ for $i > j$', repeat: true },
        { text: 'Move to the next column and repeat until every column is done', repeat: true, test: true },
        { text: 'The filled columns form $L$', output: true },
      ],
    },
    run: {
      label: 'The $3 \\times 3$ matrix $A$ of the worked example',
      vars: [
        { key: 'j', label: 'column $j$' },
        { key: 'd', label: 'diagonal' },
      ],
      start: { j: '$1$' },
      startNote: 'The factor $L$ is filled from left to right, starting with column $1$.',
      passes: [
        { steps: [
            { set: { d: '$2$' }, note: '$l_{11} = \\sqrt{4} = 2$.' },
            { note: '$l_{21} = 2/2 = 1$ and $l_{31} = -2/2 = -1$.' },
            { set: { j: '$2$' }, note: 'Column $2$ is still to do, so go back to step 2.' },
          ], row: ['$1$', '$l_{11} = 2$', '$l_{21} = 1$, $l_{31} = -1$'] },
        { steps: [
            { set: { d: '$2$' }, note: '$l_{22} = \\sqrt{5 - 1^2} = \\sqrt{4} = 2$.' },
            { note: '$l_{32} = (1 - (-1)(1))/2 = 1$.' },
            { set: { j: '$3$' }, note: 'Column $3$ is still to do, so go back to step 2.' },
          ], row: ['$2$', '$l_{22} = 2$', '$l_{32} = 1$'] },
        { steps: [
            { set: { d: '$2$' }, note: '$l_{33} = \\sqrt{6 - (-1)^2 - 1^2} = \\sqrt{4} = 2$.' },
            { note: 'No entries lie below the last diagonal entry.' },
            { note: 'All three columns are done, so the loop ends here.' },
          ], row: ['$3$', '$l_{33} = 2$', 'none'] },
      ],
      tableLabel: 'Columns finished so far',
      columns: ['column', 'diagonal', 'below the diagonal'],
      result: '$L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & 0 \\\\ -1 & 1 & 2 \\end{pmatrix}$',
      resultNote: 'The three columns give $L$, and $LL^T = A$.',
    },
  };

  // FactorizationAnatomy 2026-11-14: What each factor of Cholesky holds (obj5).
  const choleskyFactorAnatomy = {
    factors: [
      { symbol: 'A', name: 'Symmetric positive definite', dim: 'n × n', fill: 'dense', width: 110, height: 110,
        requires: 'Only the lower triangle is read, since $a_{ij} = a_{ji}$' },
      { symbol: 'L', name: 'Lower triangular', dim: 'n × n', fill: 'lower', width: 110, height: 110,
        contains: 'The only factor computed and stored' },
      { symbol: 'Lᵀ', name: 'Upper triangular', dim: 'n × n', fill: 'upper', width: 110, height: 110,
        contains: 'The same numbers as $L$, read the other way' },
    ],
    existsWhen: 'If and only if $A$ is symmetric positive definite.',
    uniqueWhen: 'The diagonal entries of $L$ are positive.',
    cost: '⅓n³ once, then 2n² per system',
    preferredWhen: 'Large symmetric positive definite systems: twice as fast as LU, half the storage.',
  };

  return {
  props:{
    pageTheorems,
    choleskyFactorAnatomy,
    choleskyLoop,
    pitfallData,
    choleskyLevels,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    definitenessTests,
    choleskyOutcomes,
    faqQuestions,
    schemas,
    seoData: {
      title: "Cholesky Decomposition: Algorithm & Uses | Learn Math Class",
      description: "Cholesky decomposition A = LLᵀ for symmetric positive definite matrices: algorithm, worked example, system solving, computational cost, positive definiteness test, and applications.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/decompositions/cholesky",
      name: "Cholesky Decomposition"
    },
  }
}
   }
const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function PageTemplate({ pageTheorems, choleskyFactorAnatomy, choleskyLoop, pitfallData,choleskyLevels, 
  seoData,
  sectionsContent,
  introContent,
  definitenessTests,
  choleskyOutcomes,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A positive number can be split into two equal factors: its square root times itself.`,
        content: [
          `$9 = 3 \\cdot 3$ and $5 = \\sqrt{5} \\cdot \\sqrt{5}$. Splitting a number this way makes many calculations easier, because the two halves are simpler than the whole.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `For the matrix A with rows (4, 2), (2, 5), taking the square root of each entry does not work.`,
        content: [
          `Matrix products mix rows with columns, so square-rooting the entries and multiplying back does not reproduce $A$. A different kind of "square root" is needed — one built to survive matrix multiplication.`,
          ciTable('tryTable'),
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [Cholesky decomposition](!/linear-algebra/definitions#cholesky_factorization) writes a symmetric positive definite matrix as $A = LL^T$, with $L$ lower triangular and its diagonal entries positive.`,
        formula: [
          `The Cholesky decomposition writes a [symmetric](!/linear-algebra/matrix/types) positive definite [matrix](!/linear-algebra/matrix) $A$ as`,
          `@academic[formula_callout:cholesky_decomposition|Cholesky Decomposition|$$A = LL^T$$]@
@academic[formulas_link:/linear-algebra/formulas#cholesky_decomposition]@`,
          `where $L$ is lower [triangular](!/linear-algebra/matrix/types) with strictly positive diagonal entries. The matrix $L$ is the Cholesky factor — the matrix "square root" of $A$ in the sense that $A$ is reconstructed by multiplying $L$ by its own [transpose](!/linear-algebra/matrix/operations).`,
        ],
        footer: `So for $A$ with rows $(4, 2)$, $(2, 5)$, the factor is $L$ with rows $(2, 0)$, $(1, 2)$ — the matrix counterpart of $9 = 3 \\cdot 3$.`,
      },
      {
        id: 'kind',
        lead: `The Cholesky factor is a single matrix, and there is only one of it.`,
        content: [
          <Theorem key={'thm-cholesky-unique'} id="cholesky-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `The convention can also be written $A = R^TR$ with $R = L^T$ upper triangular — the choice between lower and upper is a matter of convention.`,
          <div key={'unit-choleskyDone'} dangerouslySetInnerHTML={{ __html: demoUnits.choleskyDone }} />,
          `A symmetric positive definite matrix is exactly one that can be written this way.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost for ordinary numbers: a 1 × 1 matrix (a) has Cholesky factor (√a).`,
        content: [
          `For $a > 0$, $(a) = (\\sqrt{a})(\\sqrt{a})^T$, the ordinary square root in brackets. The decomposition extends square roots to matrices rather than replacing them.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is lost: like square roots of negative numbers, the factor does not exist for every matrix.`,
        content: `The matrix has to be symmetric and positive definite — the matrix version of "positive". The matrix with rows $(1, 2)$, $(2, 1)$ is symmetric but not positive definite, and has no Cholesky factor. Which matrices qualify is set out in [existence: symmetric positive definite matrices](!/linear-algebra/decompositions/cholesky#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, existence, the algorithm, solving systems with Cholesky, and the computational cost.`,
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
            current={'/linear-algebra/decompositions/cholesky'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <Theorem key={'thm-cholesky-exists'} id="cholesky-exists" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'obj2-diagram'}
            id="definiteness-tests"
            title="Four criteria, four prices"
            source="/linear-algebra/decompositions/cholesky"
          >
            <ObjectTypeProfile data={definitenessTests} theme="navy" variant="grid" />
          </DiagramFrame>,
          `Reading down the cost column is the argument for the last row. The definition cannot be evaluated at all, being quantified over infinitely many vectors; the eigenvalue test converges rather than terminating and returns numbers that must then be compared against zero; the minors need $n$ determinants. Cholesky settles the question in $\\tfrac{1}{3}n^3$ operations, terminates, and hands back the factorization when the answer is yes — so the test is free whenever the answer was the one you wanted.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'obj3-procedure'}
            id="cholesky-column-loop"
            title="The Cholesky algorithm as a loop"
            source="/linear-algebra/decompositions/cholesky"
            before={"The worked example of this section, one column at a time. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={choleskyLoop} variant="loop" />
          </DiagramFrame>,
                  <div key={'unit-algorithm'} dangerouslySetInnerHTML={{ __html: demoUnits.algorithm }} />,
          `Working on half the matrix is what makes this roughly twice as fast as the LU factorisation it specialises.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the Cholesky decomposition](!/linear-algebra/decompositions/methods/cholesky-decomposition) →@`,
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
          <DiagramFrame
            key={'obj5-factor-anatomy'}
            id="cholesky-factor-anatomy"
            title="What each factor of Cholesky holds"
            source="/linear-algebra/decompositions/cholesky"
            before={"The factorization taken apart, with its cost: the shading shows where the nonzero entries of each factor sit."}
          >
            <div style={{ overflowX: 'auto' }}>
              <FactorizationAnatomy data={choleskyFactorAnatomy} theme="navy" variant="anatomy" />
            </div>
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
          <Theorem key={'thm-cholesky-definiteness-test'} id="cholesky-definiteness-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          sectionsContent.obj7.content,
                  <div key={'unit-test'} dangerouslySetInnerHTML={{ __html: demoUnits.test }} />,
          `Testing by attempting the factorisation is cheaper than computing eigenvalues and gives a definite answer either way.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          <Theorem key={'thm-ldlt-without-pivoting'} id="ldlt-without-pivoting" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule3,
          sectionsContent.obj9.content,
          <DiagramFrameV2
            key={'obj9-diagram'}
            id="lu-to-cholesky-ladder"
            title="From LU to Cholesky"
            source="/linear-algebra/decompositions/cholesky"
          >
            <Hierarchy data={choleskyLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrameV2>,
          `@academic[punchline:Cholesky is LU for a symmetric positive definite matrix: half the work, no pivoting, and $\\sqrt{D}$ folded into $L$.]@`,
        ]
    },
    // obj10 was previously commented out in the source; uncommented so the
    // "Semi-Definite and Rank-Deficient Case" content actually renders.
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    // NEW capstone section: obj11
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `Read the table below as a diagnostic rather than a list of caveats. Cholesky is unusual among algorithms in that its failure modes are informative: it does not merely stop, it stops in a way that identifies what is wrong with the matrix. The split is between the cases that run to completion and the cases where the halt itself is the answer.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="cholesky-outcomes"
            title="What the algorithm does with each matrix"
            source="/linear-algebra/decompositions/cholesky"
          >
            <IdentitySheet data={choleskyOutcomes} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `That property is what makes it the standard definiteness test. The alternative is computing every eigenvalue and checking the signs, which costs more, converges iteratively rather than terminating, and returns approximations that then have to be judged against zero. Cholesky answers in $\\tfrac{1}{3}n^3$ operations, finishes in a fixed number of steps, and hands back the factorization as well when the answer is yes.`,
          `One case deserves separate attention because it does not announce itself. A matrix that is positive definite but nearly singular runs to completion — no error, no halt — while the small pivots quietly amplify rounding error through $L$. The result looks like a successful factorization and is not a reliable one, which is why the smallest diagonal entry of $L$ is worth reading rather than assuming.`,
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
            id="cholesky-pitfalls"
            title="Common pitfalls with the Cholesky decomposition"
            source="/linear-algebra/decompositions/cholesky"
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
        title:`Cholesky Decomposition FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cholesky Decomposition</h1>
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