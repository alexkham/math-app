
// // // // tables-optimized: v4 | 2026-05-20 | 4 tables (obj3 aggregation, obj8 aggregation, obj9 comparison, obj11 summary capstone)

// // // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // // import Sections from '@/app/components/page-components/section/Sections'
// // // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // // import '../../../pages.css'
// // // import Head from 'next/head'
// // // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // // import { tableHeaders } from '@/app/styles/theme'


// // // export async function getStaticProps(){
// // // const keyWords = [
// // //   'inverse matrix',
// // //   'matrix inverse',
// // //   'inverse of a matrix',
// // //   'invertible matrix',
// // //   'how to find inverse matrix',
// // //   '2x2 inverse formula',
// // //   'inverse matrix row reduction',
// // //   'adjugate matrix inverse',
// // //   'invertible matrix theorem',
// // //   'singular matrix',
// // //   'nonsingular matrix',
// // //   'matrix inverse properties',
// // //   'inverse matrix determinant',
// // //   'solve system matrix inverse',
// // //   'inverse special matrices'
// // // ]

// // //   const linkStyle = 'color: inherit; text-decoration: underline;'

// // //   // ---------- TABLES ----------

// // //   // obj3 — aggregation: the Invertible Matrix Theorem (TFAE)
// // //   const obj3Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Category</th>
// // //       <th style="${tableHeaders.aggregation}">Equivalent condition (for n × n matrix A)</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n (full rank)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Columns</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">linearly independent</a>; <a href="/linear-algebra/vector-spaces/span" style="${linkStyle}">span</a> ℝⁿ; form a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a> for ℝⁿ</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rows</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearly independent</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">null(A) = {0}</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Homogeneous system</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Ax = 0 has only the trivial solution</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General system</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Ax = b has a unique solution for every b ∈ ℝⁿ</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row reduction</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/linear-systems/echelon-form" style="${linkStyle}">rref</a>(A) = I</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Factorization</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is a product of elementary matrices</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Spectrum</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">0 is not an <a href="/linear-algebra/eigen" style="${linkStyle}">eigenvalue</a> of A</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj8 — aggregation: inverses of special matrix types
// // //   const obj8Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Type</th>
// // //       <th style="${tableHeaders.aggregation}">Invertible when</th>
// // //       <th style="${tableHeaders.aggregation}">Inverse</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> D = diag(d₁,…,dₙ)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every dᵢ ≠ 0</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D⁻¹ = diag(1/d₁,…,1/dₙ)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal Q</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always (det Q = ±1)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q⁻¹ = Qᵀ (free — just transpose)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper triangular</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper triangular (back-substitution)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower triangular</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lower triangular (forward substitution)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also symmetric: (A⁻¹)ᵀ = A⁻¹</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Block diagonal diag(A₁,…,Aₖ)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">each block Aᵢ invertible</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">diag(A₁⁻¹,…,Aₖ⁻¹) &nbsp;(block-wise)</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj9 — comparison: common errors (wrong vs correct)
// // //   const obj9Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.comparison}">Mistake</th>
// // //       <th style="${tableHeaders.comparison}">Wrong</th>
// // //       <th style="${tableHeaders.comparison}">Correct</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributing over sum</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(A + B)⁻¹ = A⁻¹ + B⁻¹</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no simple formula relates them</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order in a product</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(AB)⁻¹ = A⁻¹B⁻¹</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)⁻¹ = B⁻¹A⁻¹ (order reverses)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming invertibility</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">every square A has an inverse</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A⁻¹ exists iff det(A) ≠ 0</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Entry-by-entry reciprocal</td>
// // //       <td style="padding: 12px 15px; color: #e74c3c;">(A⁻¹)ᵢⱼ = 1/aᵢⱼ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">inverse is a global operation depending on all entries</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj11 — summary capstone: methods of computing the inverse
// // //   const summaryTable = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.summary}">Method</th>
// // //       <th style="${tableHeaders.summary}">Applies when</th>
// // //       <th style="${tableHeaders.summary}">Cost (n × n)</th>
// // //       <th style="${tableHeaders.summary}">Best for</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 × 2 swap-and-negate formula</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 2 and ad − bc ≠ 0</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trivial (constant time)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">by-hand work on 2 × 2 matrices</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row reduction of [A | I]</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0 (verified during reduction)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ 2n³ operations</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical computation when A⁻¹ itself is needed</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate formula &nbsp;A⁻¹ = adj(A)/det(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0; symbolic entries</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n² <a href="/linear-algebra/determinants/cofactors" style="${linkStyle}">cofactors</a>, each an (n−1)-determinant</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical derivations, sensitivity formulas</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Solve Ax = b directly (skip A⁻¹)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">only A⁻¹b is needed, not A⁻¹ itself</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">≈ ⅔ n³ (<a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gaussian elimination</a>) + reusable LU</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">virtually every practical linear system</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // // // const sectionsContent = {
// // // //   obj1: {
// // // //     title: `Definition of the Inverse`,
// // // //     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// // // // $$AA^{-1} = A^{-1}A = I$$

// // // // Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// // // // Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// // // // The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj2: {
// // // //     title: `The 2×2 Inverse Formula`,
// // // //     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// // // // $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// // // // The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// // // // ## Worked Examples

// // // // For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// // // // Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // // // For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// // // // For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj3: {
// // // //     title: `When Does the Inverse Exist?`,
// // // //     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// // // // $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// // // // The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj4: {
// // // //     title: `Computing the Inverse by Row Reduction`,
// // // //     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// // // // $$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$

// // // // Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// // // // ## Worked Example

// // // // $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// // // // Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// // // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// // // // Subtract row $2$ from row $3$:

// // // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // // Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// // // // $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // // Subtract $2$ times row $2$ from row $1$:

// // // // $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // // So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// // // // If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj5: {
// // // //     title: `Computing the Inverse via the Adjugate`,
// // // //     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// // // // $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// // // // The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// // // // For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// // // // For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj6: {
// // // //     title: `Properties of the Inverse`,
// // // //     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// // // // Applying the inverse twice recovers the original: $(A^{-1})^{-1} = A$. The inverse of a product reverses the order: $(AB)^{-1} = B^{-1}A^{-1}$. This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// // // // Transpose and inverse commute: $(A^T)^{-1} = (A^{-1})^T$. It does not matter whether you transpose first and then invert, or invert first and then transpose.

// // // // Scalars pass through as expected: $(cA)^{-1} = \\frac{1}{c} A^{-1}$ for any nonzero scalar $c$. Powers behave cleanly: $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

// // // // The determinant of the inverse is the reciprocal of the determinant: $\\det(A^{-1}) = 1/\\det(A)$. This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj7: {
// // // //     title: `Solving Systems with the Inverse`,
// // // //     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// // // // $$\\mathbf{x} = A^{-1}\\mathbf{b}$$

// // // // This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// // // // In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// // // // The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj8: {
// // // //     title: `Inverses of Special Matrix Types`,
// // // //     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// // // // A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse is $D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$ — simply reciprocate each entry.

// // // // An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ satisfies $Q^{-1} = Q^T$. The inverse is the transpose, which costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// // // // The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// // // // If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// // // // A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj9: {
// // // //     title: `Common Errors`,
// // // //     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// // // // The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// // // // The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation "first apply $B$, then apply $A$," you must first undo $A$, then undo $B$.

// // // // Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// // // // The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj10: {
// // // //     title: `When Not to Compute the Inverse`,
// // // //     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// // // // Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// // // // The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj11: {
// // // //     title: `Methods of Computing the Inverse`,
// // // //     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // // }


// // // // formulas-injected: v1 | 2026-06-16 | 14 callouts (obj1 inverse_definition direct, obj2 inverse_2x2_formula direct, obj3 invertible_matrix_theorem prose-insert, obj4 inverse_via_row_reduction direct, obj5 inverse_via_adjugate direct, obj6 inverse_involution + inverse_of_product + inverse_of_transpose + inverse_of_scalar_multiple + inverse_of_power + determinant_of_inverse inline-promote, obj7 solve_system_via_inverse direct, obj8 diagonal_matrix_inverse + orthogonal_matrix_inverse inline-promote)

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Definition of the Inverse`,
// // //     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// // // @academic[formula_callout:inverse_definition|Inverse Definition|$$AA^{-1} = A^{-1}A = I$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_definition]@

// // // Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// // // Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// // // The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The 2×2 Inverse Formula`,
// // //     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// // // @academic[formula_callout:inverse_2x2_formula|Inverse 2x2 Formula|$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_2x2_formula]@

// // // The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// // // ## Worked Examples

// // // For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// // // Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // // For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// // // For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `When Does the Inverse Exist?`,
// // //     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// // // @academic[formula_callout:invertible_matrix_theorem|Invertible Matrix Theorem|$$\\begin{aligned} \\text{For } A \\in \\mathbb{R}^{n \\times n}, \\text{ the following are equivalent:} & \\\\ (1)\\ A \\text{ is invertible} \\quad (2)\\ \\det(A) \\neq 0 \\quad (3)\\ \\operatorname{rank}(A) = n & \\\\ (4)\\ \\text{columns of } A \\text{ are linearly independent} & \\\\ (5)\\ \\text{rows of } A \\text{ are linearly independent} & \\\\ (6)\\ \\text{columns of } A \\text{ span } \\mathbb{R}^n \\quad (7)\\ \\text{columns form a basis of } \\mathbb{R}^n & \\\\ (8)\\ A\\mathbf{x} = \\mathbf{0} \\text{ has only the trivial solution} & \\\\ (9)\\ A\\mathbf{x} = \\mathbf{b} \\text{ has a unique solution for every } \\mathbf{b} & \\\\ (10)\\ \\operatorname{Null}(A) = \\{\\mathbf{0}\\} & \\\\ (11)\\ \\operatorname{rref}(A) = I \\quad (12)\\ A \\text{ is a product of elementary matrices} & \\\\ (13)\\ 0 \\text{ is not an eigenvalue of } A & \\end{aligned}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#invertible_matrix_theorem]@

// // // $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// // // The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Computing the Inverse by Row Reduction`,
// // //     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// // // @academic[formula_callout:inverse_via_row_reduction|Inverse via Row Reduction|$$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_via_row_reduction]@

// // // Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// // // Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// // // Subtract row $2$ from row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // Subtract $2$ times row $2$ from row $1$:

// // // $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// // // If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Computing the Inverse via the Adjugate`,
// // //     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// // // @academic[formula_callout:inverse_via_adjugate|Inverse via Adjugate|$$A^{-1} = \\frac{1}{\\det(A)}\\, \\operatorname{adj}(A)$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_via_adjugate]@

// // // The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// // // For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// // // For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Properties of the Inverse`,
// // //     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// // // Applying the inverse twice recovers the original:

// // // @academic[formula_callout:inverse_involution|Inverse Involution|$$(A^{-1})^{-1} = A$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_involution]@

// // // The inverse of a product reverses the order:

// // // @academic[formula_callout:inverse_of_product|Inverse of Product|$$(AB)^{-1} = B^{-1} A^{-1}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_of_product]@

// // // This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// // // Transpose and inverse commute:

// // // @academic[formula_callout:inverse_of_transpose|Inverse of Transpose|$$(A^T)^{-1} = (A^{-1})^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_of_transpose]@

// // // It does not matter whether you transpose first and then invert, or invert first and then transpose.

// // // Scalars pass through as expected:

// // // @academic[formula_callout:inverse_of_scalar_multiple|Inverse of Scalar Multiple|$$(cA)^{-1} = \\frac{1}{c}\\, A^{-1}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_of_scalar_multiple]@

// // // for any nonzero scalar $c$. Powers behave cleanly:

// // // @academic[formula_callout:inverse_of_power|Inverse of Power|$$(A^k)^{-1} = A^{-k}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#inverse_of_power]@

// // // equivalently $(A^{-1})^k$.

// // // The determinant of the inverse is the reciprocal of the determinant:

// // // @academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

// // // This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Solving Systems with the Inverse`,
// // //     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// // // @academic[formula_callout:solve_system_via_inverse|Solve System via Inverse|$$A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#solve_system_via_inverse]@

// // // This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// // // In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// // // The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Inverses of Special Matrix Types`,
// // //     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// // // A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse simply reciprocates each entry:

// // // @academic[formula_callout:diagonal_matrix_inverse|Diagonal Matrix Inverse|$$D = \\text{diag}(d_1, \\dots, d_n) \\Rightarrow D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_inverse]@

// // // An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ has the cheapest possible inverse — its transpose:

// // // @academic[formula_callout:orthogonal_matrix_inverse|Orthogonal Matrix Inverse|$$Q^{-1} = Q^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_inverse]@

// // // The inverse costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// // // The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// // // If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// // // A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Common Errors`,
// // //     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// // // The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// // // The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation &quot;first apply $B$, then apply $A$,&quot; you must first undo $A$, then undo $B$.

// // // Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// // // The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `When Not to Compute the Inverse`,
// // //     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// // // Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// // // The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Methods of Computing the Inverse`,
// // //     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // const introContent = {
// // //   id: "intro",
// // //   title: `Undoing a Matrix`,
// // //   content: `For real numbers, dividing by a means multiplying by 1/a. Matrices have no division operation, but invertible matrices have an inverse that plays the same role — multiplying by A⁻¹ reverses the effect of multiplying by A. Not every matrix has an inverse, and understanding when one exists, how to compute it, and what properties it carries is central to linear algebra.`,
// // // }

// // // const faqQuestions = {
// // //   obj1: {
// // //     question: "What is the inverse of a matrix?",
// // //     answer: "The inverse of a square matrix A is the unique matrix A⁻¹ satisfying AA⁻¹ = A⁻¹A = I. It effectively undoes the action of A. Not every square matrix has an inverse — a matrix is invertible if and only if its determinant is nonzero.",
// // //     sectionId: "1"
// // //   },
// // //   obj2: {
// // //     question: "How do you find the inverse of a 2×2 matrix?",
// // //     answer: "For a 2×2 matrix with entries a, b, c, d, swap the diagonal entries, negate the off-diagonal entries, and divide by the determinant ad − bc. The formula is A⁻¹ = (1/(ad−bc)) times the matrix [d, −b; −c, a]. The inverse exists only when ad − bc is nonzero.",
// // //     sectionId: "2"
// // //   },
// // //   obj3: {
// // //     question: "How do you compute the inverse using row reduction?",
// // //     answer: "Form the augmented matrix [A | I] and apply row operations to reduce the left half to the identity matrix. If the reduction succeeds, the right half becomes A⁻¹. If a row of zeros appears in the left half during reduction, the matrix is singular and has no inverse.",
// // //     sectionId: "4"
// // //   },
// // //   obj4: {
// // //     question: "What conditions make a matrix invertible?",
// // //     answer: "A square matrix is invertible if and only if its determinant is nonzero, its rank equals its order, its columns are linearly independent, the homogeneous system Ax = 0 has only the trivial solution, and zero is not an eigenvalue. All of these conditions are equivalent.",
// // //     sectionId: "3"
// // //   },
// // //   obj5: {
// // //     question: "Why is computing the inverse often avoided in practice?",
// // //     answer: "Computing A⁻¹ requires roughly three times the work of solving Ax = b by row reduction and introduces more rounding error. For solving linear systems, LU decomposition is faster and more stable. The inverse is best reserved for theoretical work, symbolic formulas, and small matrices computed by hand.",
// // //     sectionId: "10"
// // //   }
// // // }


// // // const schemas = {
// // //   learningResource: {
// // //     "@context": "https://schema.org",
// // //     "@type": "LearningResource",
// // //     "name": "Inverse of a Matrix",
// // //     "description": "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
// // //     "url": "https://www.learnmathclass.com/linear-algebra/matrix/inverse",
// // //     "inLanguage": "en-US",
// // //     "learningResourceType": "Explanation",
// // //     "educationalLevel": "High School, College",
// // //     "educationalUse": "Learning",
// // //     "audience": {
// // //       "@type": "EducationalAudience",
// // //       "educationalRole": "student"
// // //     },
// // //     "about": {
// // //       "@type": "Thing",
// // //       "name": "Inverse of a Matrix"
// // //     },
// // //     "teaches": [
// // //       "Definition and uniqueness of the matrix inverse",
// // //       "The 2×2 inverse formula with worked examples",
// // //       "The invertible matrix theorem and equivalent conditions",
// // //       "Computing inverses by row reduction and adjugate formula",
// // //       "Properties of the inverse including product reversal",
// // //       "When to use the inverse versus direct system solving"
// // //     ],
// // //     "keywords": keyWords.join(", "),
// // //     "author": {
// // //       "@type": "Organization",
// // //       "name": "Learn Math Class"
// // //     },
// // //     "publisher": {
// // //       "@type": "Organization",
// // //       "name": "Learn Math Class"
// // //     },
// // //     "datePublished": "2024-01-15",
// // //     "dateModified": new Date().toISOString()
// // //   },

// // //   breadcrumb: {
// // //     "@context": "https://schema.org",
// // //     "@type": "BreadcrumbList",
// // //     "itemListElement": [
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 1,
// // //         "name": "Home",
// // //         "item": "https://www.learnmathclass.com"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 2,
// // //         "name": "Linear Algebra",
// // //         "item": "https://www.learnmathclass.com/linear-algebra"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 3,
// // //         "name": "Matrices",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 4,
// // //         "name": "Inverse of a Matrix",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/matrix/inverse"
// // //       }
// // //     ]
// // //   },

// // //   faq: {
// // //     "@context": "https://schema.org",
// // //     "@type": "FAQPage",
// // //     "mainEntity": Object.keys(faqQuestions).map(key => ({
// // //       "@type": "Question",
// // //       "name": faqQuestions[key].question,
// // //       "acceptedAnswer": {
// // //         "@type": "Answer",
// // //         "text": faqQuestions[key].answer
// // //       }
// // //     }))
// // //   }
// // // }



// // //   return {
// // //   props: {
// // //     sectionsContent,
// // //     introContent,
// // //     obj3Table,
// // //     obj8Table,
// // //     obj9Table,
// // //     summaryTable,
// // //     faqQuestions,
// // //     schemas,
// // //     seoData: {
// // //       title: "Inverse Matrix: Formula & Computation | Learn Math Class",
// // //       description: "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
// // //       keywords: keyWords.join(", "),
// // //       url: "/linear-algebra/matrix/inverse",
// // //       name: "Inverse of a Matrix"
// // //     },
// // //   }
// // // }
// // //    }


// // // export default function MatrixInversePage({seoData, sectionsContent, introContent, obj3Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

// // //   const tableWrapStyle = { margin: '20px auto', width: '100%' }

// // //   const genericSections=[
// // //     {
// // //         id:'1',
// // //         title:sectionsContent.obj1.title,
// // //         link:sectionsContent.obj1.link,
// // //         content:[
// // //           sectionsContent.obj1.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'2',
// // //         title:sectionsContent.obj2.title,
// // //         link:sectionsContent.obj2.link,
// // //         content:[
// // //           sectionsContent.obj2.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'3',
// // //         title:sectionsContent.obj3.title,
// // //         link:sectionsContent.obj3.link,
// // //         content:[
// // //           sectionsContent.obj3.content,
// // //           <div key={'obj3-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'4',
// // //         title:sectionsContent.obj4.title,
// // //         link:sectionsContent.obj4.link,
// // //         content:[
// // //           sectionsContent.obj4.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'5',
// // //         title:sectionsContent.obj5.title,
// // //         link:sectionsContent.obj5.link,
// // //         content:[
// // //           sectionsContent.obj5.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'6',
// // //         title:sectionsContent.obj6.title,
// // //         link:sectionsContent.obj6.link,
// // //         content:[
// // //           sectionsContent.obj6.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'7',
// // //         title:sectionsContent.obj7.title,
// // //         link:sectionsContent.obj7.link,
// // //         content:[
// // //           sectionsContent.obj7.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'8',
// // //         title:sectionsContent.obj8.title,
// // //         link:sectionsContent.obj8.link,
// // //         content:[
// // //           sectionsContent.obj8.content,
// // //           <div key={'obj8-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'9',
// // //         title:sectionsContent.obj9.title,
// // //         link:sectionsContent.obj9.link,
// // //         content:[
// // //           sectionsContent.obj9.content,
// // //           <div key={'obj9-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'10',
// // //         title:sectionsContent.obj10.title,
// // //         link:sectionsContent.obj10.link,
// // //         content:[
// // //           sectionsContent.obj10.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'11',
// // //         title:sectionsContent.obj11.title,
// // //         link:sectionsContent.obj11.link,
// // //         content:[
// // //           sectionsContent.obj11.content,
// // //           <div key={'summary-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// // //         ]
// // //     },
// // //     // {
// // //     //     id:'12',
// // //     //     title:sectionsContent.obj12.title,
// // //     //     link:sectionsContent.obj12.link,
// // //     //     content:[
// // //     //       sectionsContent.obj12.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'13',
// // //     //     title:sectionsContent.obj13.title,
// // //     //     link:sectionsContent.obj13.link,
// // //     //     content:[
// // //     //       sectionsContent.obj13.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'14',
// // //     //     title:sectionsContent.obj14.title,
// // //     //     link:sectionsContent.obj14.link,
// // //     //     content:[
// // //     //       sectionsContent.obj14.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'15',
// // //     //     title:sectionsContent.obj15.title,
// // //     //     link:sectionsContent.obj15.link,
// // //     //     content:[
// // //     //       sectionsContent.obj15.content,
// // //     //     ]
// // //     // },

// // // ]

// // //   return (
// // //    <>
// // //  <Head>
// // //   <title>{seoData.title}</title>
// // //   <meta name="description" content={seoData.description} />
// // //   <meta name="keywords" content={seoData.keywords} />
// // //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

// // //   <meta property="og:title" content={seoData.title} />
// // //   <meta property="og:description" content={seoData.description} />
// // //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// // //   <meta property="og:type" content="article" />
// // //   <meta property="og:site_name" content="Learn Math Class" />

// // //   <meta name="twitter:card" content="summary" />
// // //   <meta name="twitter:title" content={seoData.title} />
// // //   <meta name="twitter:description" content={seoData.description} />

// // //   <meta name="robots" content="index, follow" />

// // //   <script
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{
// // //       __html: JSON.stringify(schemas.learningResource)
// // //     }}
// // //   />

// // //   <script
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{
// // //       __html: JSON.stringify(schemas.breadcrumb)
// // //     }}
// // //   />

// // //   <script
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{
// // //       __html: JSON.stringify(schemas.faq)
// // //     }}
// // //   />
// // // </Head>
// // //    {/* <GenericNavbar/> */}
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //     <OperaSidebar
// // //            side='right'
// // //            // topOffset='65px'
// // //            sidebarWidth='45px'
// // //            panelWidth='200px'
// // //            iconColor='white'
// // //            panelBackgroundColor='#f2f2f2'
// // //          />
// // //    <Breadcrumb/>
// // //    <br/>
// // //    <br/>
// // //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse of a Matrix</h1>
// // //    <br/>
// // //    <br/>
// // //    <SectionTableOfContents sections={genericSections}
// // //     showSecondaryNav={true}
// // //          secondaryNavMode="siblings"  // or "children"
// // //          secondaryNavTitle="More in this Section"

// // //    />
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //     <IntroSection
// // //           id={introContent.id}
// // //           title={introContent.title}
// // //           content={introContent.content}
// // //            backgroundColor='#f9fafb'
// // //           //  "#f2f2f2"
// // //           textColor="#06357a"
// // //         />
// // //    <br/>
// // //    <br/>
// // //    <Sections sections={genericSections}/>
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //    {/* <ScrollUpButton/> */}
// // //    </>
// // //   )
// // // }




// // // tables-optimized: v4 | 2026-05-20 | 4 tables (obj3 aggregation, obj8 aggregation, obj9 comparison, obj11 summary capstone)

// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import '../../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import { tableHeaders } from '@/app/styles/theme'
// // import EquivalenceRing from '@/app/components/infographics/linear-algebra/EquivalenceRing'


// // export async function getStaticProps(){
// // const keyWords = [
// //   'inverse matrix',
// //   'matrix inverse',
// //   'inverse of a matrix',
// //   'invertible matrix',
// //   'how to find inverse matrix',
// //   '2x2 inverse formula',
// //   'inverse matrix row reduction',
// //   'adjugate matrix inverse',
// //   'invertible matrix theorem',
// //   'singular matrix',
// //   'nonsingular matrix',
// //   'matrix inverse properties',
// //   'inverse matrix determinant',
// //   'solve system matrix inverse',
// //   'inverse special matrices'
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj3 — the Invertible Matrix Theorem, rendered as an equivalence ring
// //   const invertibilityRing = {
// //     kicker: 'Square matrices · TFAE',
// //     title: 'The invertibility equivalence',
// //     subject: 'A is invertible',
// //     tallyLabel: 'statements',
// //     intro: 'Twelve statements about an $n \\times n$ matrix, no one of them primary. Any may be taken as the definition and the rest derived — which is why the picture is a ring and not a list.',
// //     statements: [
// //       { text: '$\\det(A) \\neq 0$', domain: 'det' },
// //       { text: 'A is a product of [elementary matrices](!/linear-algebra/matrix/operations)', domain: 'det' },
// //       { text: '0 is not an [eigenvalue](!/linear-algebra/eigen) of A', domain: 'det' },
// //       { text: '$\\operatorname{rank}(A) = n$ — full rank', domain: 'rank' },
// //       { text: '$\\operatorname{rref}(A) = I_n$', domain: 'rank' },
// //       { text: 'The columns of A are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)', domain: 'space' },
// //       { text: 'The columns of A [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$', domain: 'space' },
// //       { text: 'The columns of A form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$', domain: 'space' },
// //       { text: 'The rows of A are linearly independent', domain: 'space' },
// //       { text: '$\\operatorname{null}(A) = \\{\\mathbf{0}\\}$', domain: 'space' },
// //       { text: '$A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution', domain: 'system' },
// //       { text: '$A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$', domain: 'system' },
// //     ],
// //     balance: 'The twelve are not twelve independent claims so much as one fact seen from four sides. $\\operatorname{rank}(A) = n$ and $\\operatorname{rref}(A) = I_n$ are the same statement in two notations, and the row condition follows from the column condition because [row rank equals column rank](!/linear-algebra/matrix/rank). What the tagging exposes is how much of the theorem lives in the subspace corner — five of twelve — against a determinant corner that gets stated first and remembered longest.',
// //   }

// //   // obj8 — aggregation: inverses of special matrix types
// //   const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Type</th>
// //       <th style="${tableHeaders.aggregation}">Invertible when</th>
// //       <th style="${tableHeaders.aggregation}">Inverse</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> D = diag(d₁,…,dₙ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every dᵢ ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D⁻¹ = diag(1/d₁,…,1/dₙ)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal Q</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always (det Q = ±1)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q⁻¹ = Qᵀ (free — just transpose)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper triangular</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper triangular (back-substitution)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower triangular</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lower triangular (forward substitution)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also symmetric: (A⁻¹)ᵀ = A⁻¹</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Block diagonal diag(A₁,…,Aₖ)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">each block Aᵢ invertible</td>
// //       <td style="padding: 12px 15px; color: #34495e;">diag(A₁⁻¹,…,Aₖ⁻¹) &nbsp;(block-wise)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj9 — comparison: common errors (wrong vs correct)
// //   const obj9Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Mistake</th>
// //       <th style="${tableHeaders.comparison}">Wrong</th>
// //       <th style="${tableHeaders.comparison}">Correct</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributing over sum</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(A + B)⁻¹ = A⁻¹ + B⁻¹</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no simple formula relates them</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order in a product</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(AB)⁻¹ = A⁻¹B⁻¹</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)⁻¹ = B⁻¹A⁻¹ (order reverses)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming invertibility</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">every square A has an inverse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A⁻¹ exists iff det(A) ≠ 0</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Entry-by-entry reciprocal</td>
// //       <td style="padding: 12px 15px; color: #e74c3c;">(A⁻¹)ᵢⱼ = 1/aᵢⱼ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">inverse is a global operation depending on all entries</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj11 — summary capstone: methods of computing the inverse
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Method</th>
// //       <th style="${tableHeaders.summary}">Applies when</th>
// //       <th style="${tableHeaders.summary}">Cost (n × n)</th>
// //       <th style="${tableHeaders.summary}">Best for</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 × 2 swap-and-negate formula</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 2 and ad − bc ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trivial (constant time)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">by-hand work on 2 × 2 matrices</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row reduction of [A | I]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0 (verified during reduction)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ 2n³ operations</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical computation when A⁻¹ itself is needed</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate formula &nbsp;A⁻¹ = adj(A)/det(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0; symbolic entries</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n² <a href="/linear-algebra/determinants/cofactors" style="${linkStyle}">cofactors</a>, each an (n−1)-determinant</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical derivations, sensitivity formulas</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Solve Ax = b directly (skip A⁻¹)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">only A⁻¹b is needed, not A⁻¹ itself</td>
// //       <td style="padding: 12px 15px; color: #34495e;">≈ ⅔ n³ (<a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gaussian elimination</a>) + reusable LU</td>
// //       <td style="padding: 12px 15px; color: #34495e;">virtually every practical linear system</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Definition of the Inverse`,
// // //     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// // // $$AA^{-1} = A^{-1}A = I$$

// // // Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// // // Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// // // The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The 2×2 Inverse Formula`,
// // //     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// // // $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// // // The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// // // ## Worked Examples

// // // For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// // // Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // // For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// // // For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `When Does the Inverse Exist?`,
// // //     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// // // $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// // // The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Computing the Inverse by Row Reduction`,
// // //     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// // // $$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$

// // // Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// // // Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// // // Subtract row $2$ from row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // Subtract $2$ times row $2$ from row $1$:

// // // $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // // So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// // // If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Computing the Inverse via the Adjugate`,
// // //     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// // // $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// // // The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// // // For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// // // For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Properties of the Inverse`,
// // //     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// // // Applying the inverse twice recovers the original: $(A^{-1})^{-1} = A$. The inverse of a product reverses the order: $(AB)^{-1} = B^{-1}A^{-1}$. This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// // // Transpose and inverse commute: $(A^T)^{-1} = (A^{-1})^T$. It does not matter whether you transpose first and then invert, or invert first and then transpose.

// // // Scalars pass through as expected: $(cA)^{-1} = \\frac{1}{c} A^{-1}$ for any nonzero scalar $c$. Powers behave cleanly: $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

// // // The determinant of the inverse is the reciprocal of the determinant: $\\det(A^{-1}) = 1/\\det(A)$. This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Solving Systems with the Inverse`,
// // //     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// // // $$\\mathbf{x} = A^{-1}\\mathbf{b}$$

// // // This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// // // In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// // // The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Inverses of Special Matrix Types`,
// // //     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// // // A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse is $D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$ — simply reciprocate each entry.

// // // An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ satisfies $Q^{-1} = Q^T$. The inverse is the transpose, which costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// // // The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// // // If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// // // A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Common Errors`,
// // //     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// // // The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// // // The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation "first apply $B$, then apply $A$," you must first undo $A$, then undo $B$.

// // // Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// // // The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `When Not to Compute the Inverse`,
// // //     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// // // Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// // // The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Methods of Computing the Inverse`,
// // //     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // formulas-injected: v1 | 2026-06-16 | 14 callouts (obj1 inverse_definition direct, obj2 inverse_2x2_formula direct, obj3 invertible_matrix_theorem prose-insert, obj4 inverse_via_row_reduction direct, obj5 inverse_via_adjugate direct, obj6 inverse_involution + inverse_of_product + inverse_of_transpose + inverse_of_scalar_multiple + inverse_of_power + determinant_of_inverse inline-promote, obj7 solve_system_via_inverse direct, obj8 diagonal_matrix_inverse + orthogonal_matrix_inverse inline-promote)

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition of the Inverse`,
// //     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// // @academic[formula_callout:inverse_definition|Inverse Definition|$$AA^{-1} = A^{-1}A = I$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_definition]@

// // Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// // Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// // The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The 2×2 Inverse Formula`,
// //     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// // @academic[formula_callout:inverse_2x2_formula|Inverse 2x2 Formula|$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_2x2_formula]@

// // The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// // ## Worked Examples

// // For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// // Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// // For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `When Does the Inverse Exist?`,
// //     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// // @academic[formula_callout:invertible_matrix_theorem|Invertible Matrix Theorem|$$\\begin{aligned} \\text{For } A \\in \\mathbb{R}^{n \\times n}, \\text{ the following are equivalent:} & \\\\ (1)\\ A \\text{ is invertible} \\quad (2)\\ \\det(A) \\neq 0 \\quad (3)\\ \\operatorname{rank}(A) = n & \\\\ (4)\\ \\text{columns of } A \\text{ are linearly independent} & \\\\ (5)\\ \\text{rows of } A \\text{ are linearly independent} & \\\\ (6)\\ \\text{columns of } A \\text{ span } \\mathbb{R}^n \\quad (7)\\ \\text{columns form a basis of } \\mathbb{R}^n & \\\\ (8)\\ A\\mathbf{x} = \\mathbf{0} \\text{ has only the trivial solution} & \\\\ (9)\\ A\\mathbf{x} = \\mathbf{b} \\text{ has a unique solution for every } \\mathbf{b} & \\\\ (10)\\ \\operatorname{Null}(A) = \\{\\mathbf{0}\\} & \\\\ (11)\\ \\operatorname{rref}(A) = I \\quad (12)\\ A \\text{ is a product of elementary matrices} & \\\\ (13)\\ 0 \\text{ is not an eigenvalue of } A & \\end{aligned}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#invertible_matrix_theorem]@

// // $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// // The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing the Inverse by Row Reduction`,
// //     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// // @academic[formula_callout:inverse_via_row_reduction|Inverse via Row Reduction|$$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_via_row_reduction]@

// // Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// // Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// // Subtract row $2$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // Subtract $2$ times row $2$ from row $1$:

// // $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// // If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Computing the Inverse via the Adjugate`,
// //     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// // @academic[formula_callout:inverse_via_adjugate|Inverse via Adjugate|$$A^{-1} = \\frac{1}{\\det(A)}\\, \\operatorname{adj}(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_via_adjugate]@

// // The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// // For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// // For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Properties of the Inverse`,
// //     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// // Applying the inverse twice recovers the original:

// // @academic[formula_callout:inverse_involution|Inverse Involution|$$(A^{-1})^{-1} = A$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_involution]@

// // The inverse of a product reverses the order:

// // @academic[formula_callout:inverse_of_product|Inverse of Product|$$(AB)^{-1} = B^{-1} A^{-1}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_of_product]@

// // This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// // Transpose and inverse commute:

// // @academic[formula_callout:inverse_of_transpose|Inverse of Transpose|$$(A^T)^{-1} = (A^{-1})^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_of_transpose]@

// // It does not matter whether you transpose first and then invert, or invert first and then transpose.

// // Scalars pass through as expected:

// // @academic[formula_callout:inverse_of_scalar_multiple|Inverse of Scalar Multiple|$$(cA)^{-1} = \\frac{1}{c}\\, A^{-1}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_of_scalar_multiple]@

// // for any nonzero scalar $c$. Powers behave cleanly:

// // @academic[formula_callout:inverse_of_power|Inverse of Power|$$(A^k)^{-1} = A^{-k}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#inverse_of_power]@

// // equivalently $(A^{-1})^k$.

// // The determinant of the inverse is the reciprocal of the determinant:

// // @academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

// // This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Solving Systems with the Inverse`,
// //     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// // @academic[formula_callout:solve_system_via_inverse|Solve System via Inverse|$$A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#solve_system_via_inverse]@

// // This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// // In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// // The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Inverses of Special Matrix Types`,
// //     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// // A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse simply reciprocates each entry:

// // @academic[formula_callout:diagonal_matrix_inverse|Diagonal Matrix Inverse|$$D = \\text{diag}(d_1, \\dots, d_n) \\Rightarrow D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_inverse]@

// // An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ has the cheapest possible inverse — its transpose:

// // @academic[formula_callout:orthogonal_matrix_inverse|Orthogonal Matrix Inverse|$$Q^{-1} = Q^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_inverse]@

// // The inverse costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// // The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// // If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// // A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Common Errors`,
// //     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// // The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// // The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation &quot;first apply $B$, then apply $A$,&quot; you must first undo $A$, then undo $B$.

// // Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// // The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `When Not to Compute the Inverse`,
// //     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// // Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// // The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Methods of Computing the Inverse`,
// //     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // const introContent = {
// //   id: "intro",
// //   title: `Undoing a Matrix`,
// //   content: `For real numbers, dividing by a means multiplying by 1/a. Matrices have no division operation, but invertible matrices have an inverse that plays the same role — multiplying by A⁻¹ reverses the effect of multiplying by A. Not every matrix has an inverse, and understanding when one exists, how to compute it, and what properties it carries is central to linear algebra.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the inverse of a matrix?",
// //     answer: "The inverse of a square matrix A is the unique matrix A⁻¹ satisfying AA⁻¹ = A⁻¹A = I. It effectively undoes the action of A. Not every square matrix has an inverse — a matrix is invertible if and only if its determinant is nonzero.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How do you find the inverse of a 2×2 matrix?",
// //     answer: "For a 2×2 matrix with entries a, b, c, d, swap the diagonal entries, negate the off-diagonal entries, and divide by the determinant ad − bc. The formula is A⁻¹ = (1/(ad−bc)) times the matrix [d, −b; −c, a]. The inverse exists only when ad − bc is nonzero.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How do you compute the inverse using row reduction?",
// //     answer: "Form the augmented matrix [A | I] and apply row operations to reduce the left half to the identity matrix. If the reduction succeeds, the right half becomes A⁻¹. If a row of zeros appears in the left half during reduction, the matrix is singular and has no inverse.",
// //     sectionId: "4"
// //   },
// //   obj4: {
// //     question: "What conditions make a matrix invertible?",
// //     answer: "A square matrix is invertible if and only if its determinant is nonzero, its rank equals its order, its columns are linearly independent, the homogeneous system Ax = 0 has only the trivial solution, and zero is not an eigenvalue. All of these conditions are equivalent.",
// //     sectionId: "3"
// //   },
// //   obj5: {
// //     question: "Why is computing the inverse often avoided in practice?",
// //     answer: "Computing A⁻¹ requires roughly three times the work of solving Ax = b by row reduction and introduces more rounding error. For solving linear systems, LU decomposition is faster and more stable. The inverse is best reserved for theoretical work, symbolic formulas, and small matrices computed by hand.",
// //     sectionId: "10"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Inverse of a Matrix",
// //     "description": "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/matrix/inverse",
// //     "inLanguage": "en-US",
// //     "learningResourceType": "Explanation",
// //     "educationalLevel": "High School, College",
// //     "educationalUse": "Learning",
// //     "audience": {
// //       "@type": "EducationalAudience",
// //       "educationalRole": "student"
// //     },
// //     "about": {
// //       "@type": "Thing",
// //       "name": "Inverse of a Matrix"
// //     },
// //     "teaches": [
// //       "Definition and uniqueness of the matrix inverse",
// //       "The 2×2 inverse formula with worked examples",
// //       "The invertible matrix theorem and equivalent conditions",
// //       "Computing inverses by row reduction and adjugate formula",
// //       "Properties of the inverse including product reversal",
// //       "When to use the inverse versus direct system solving"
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
// //         "name": "Matrices",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Inverse of a Matrix",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix/inverse"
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
// //   props: {
// //     sectionsContent,
// //     introContent,
// //     invertibilityRing,
// //     obj8Table,
// //     obj9Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Inverse Matrix: Formula & Computation | Learn Math Class",
// //       description: "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/matrix/inverse",
// //       name: "Inverse of a Matrix"
// //     },
// //   }
// // }
// //    }


// // export default function MatrixInversePage({seoData, sectionsContent, introContent, invertibilityRing, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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
// //           <EquivalenceRing key={'obj3-ring'} data={invertibilityRing} theme="navy" variant="ring" />,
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
// //           <div key={'obj8-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
// //         ]
// //     },
// //     {
// //         id:'9',
// //         title:sectionsContent.obj9.title,
// //         link:sectionsContent.obj9.link,
// //         content:[
// //           sectionsContent.obj9.content,
// //           <div key={'obj9-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
// //         ]
// //     },
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //         ]
// //     },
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

// // ]

// //   return (
// //    <>
// //  <Head>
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse of a Matrix</h1>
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


// // tables-optimized: v4 | 2026-05-20 | 4 tables (obj3 aggregation, obj8 aggregation, obj9 comparison, obj11 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'
// import EquivalenceRing from '@/app/components/infographics/linear-algebra/EquivalenceRing'
// import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// export async function getStaticProps(){
// const keyWords = [
//   'inverse matrix',
//   'matrix inverse',
//   'inverse of a matrix',
//   'invertible matrix',
//   'how to find inverse matrix',
//   '2x2 inverse formula',
//   'inverse matrix row reduction',
//   'adjugate matrix inverse',
//   'invertible matrix theorem',
//   'singular matrix',
//   'nonsingular matrix',
//   'matrix inverse properties',
//   'inverse matrix determinant',
//   'solve system matrix inverse',
//   'inverse special matrices'
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj3 — the Invertible Matrix Theorem, rendered as an equivalence ring
//   const invertibilityRing = {
//     kicker: 'Square matrices · TFAE',
//     title: 'The invertibility equivalence',
//     subject: 'A is invertible',
//     tallyLabel: 'statements',
//     intro: 'Twelve statements about an $n \\times n$ matrix, no one of them primary. Any may be taken as the definition and the rest derived — which is why the picture is a ring and not a list.',
//     statements: [
//       { text: '$\\det(A) \\neq 0$', domain: 'det' },
//       { text: 'A is a product of [elementary matrices](!/linear-algebra/matrix/operations)', domain: 'det' },
//       { text: '0 is not an [eigenvalue](!/linear-algebra/eigen) of A', domain: 'det' },
//       { text: '$\\operatorname{rank}(A) = n$ — full rank', domain: 'rank' },
//       { text: '$\\operatorname{rref}(A) = I_n$', domain: 'rank' },
//       { text: 'The columns of A are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)', domain: 'space' },
//       { text: 'The columns of A [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$', domain: 'space' },
//       { text: 'The columns of A form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$', domain: 'space' },
//       { text: 'The rows of A are linearly independent', domain: 'space' },
//       { text: '$\\operatorname{null}(A) = \\{\\mathbf{0}\\}$', domain: 'space' },
//       { text: '$A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution', domain: 'system' },
//       { text: '$A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$', domain: 'system' },
//     ],
//     balance: 'The twelve are not twelve independent claims so much as one fact seen from four sides. $\\operatorname{rank}(A) = n$ and $\\operatorname{rref}(A) = I_n$ are the same statement in two notations, and the row condition follows from the column condition because [row rank equals column rank](!/linear-algebra/matrix/rank). What the tagging exposes is how much of the theorem lives in the subspace corner — five of twelve — against a determinant corner that gets stated first and remembered longest.',
//   }

//   // obj6 — identities the inverse satisfies, indexed against the page sections
//   const inverseProperties = {
//     kicker: 'Matrix · inverse',
//     title: 'Properties of the inverse',
//     tallyLabel: 'identities',
//     intro: 'Seven identities that mirror the rules for reciprocals — with two that do not. The order reversal and the missing sum rule are where the analogy with real numbers stops.',
//     footnote: 'Every identity here presupposes the matrices involved are invertible, which is exactly what the [equivalence above](#3) characterises. Sum and difference are absent from this list because no rule exists — that absence is the entry, not an omission.',
//     laws: [
//       {
//         name: 'Involution',
//         anchor: '#6',
//         statement: '$(A^{-1})^{-1} = A$',
//         verdict: 'conditional',
//         holdsWhen: '$A$ invertible',
//         note: 'Inverting twice returns the original. The inverse relation is symmetric — if $B$ is the inverse of $A$ then $A$ is the inverse of $B$, so neither matrix in the pair is privileged.',
//       },
//       {
//         name: 'Inverse of a product',
//         anchor: '#6',
//         statement: '$(AB)^{-1} = B^{-1}A^{-1}$',
//         verdict: 'conditional',
//         holdsWhen: 'both $A$ and $B$ invertible',
//         commonError: 'writing $(AB)^{-1} = A^{-1}B^{-1}$ — the order must reverse',
//         note: 'The order reverses, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$ only in that arrangement. This extends to any number of factors: $(A_1A_2\\cdots A_k)^{-1} = A_k^{-1}\\cdots A_2^{-1}A_1^{-1}$. The reversal is the same one the [transpose](!/linear-algebra/matrix/operations) performs, and both trace back to matrix multiplication not commuting.',
//       },
//       {
//         name: 'Inverse of a transpose',
//         anchor: '#6',
//         statement: '$(A^{\\mathsf{T}})^{-1} = (A^{-1})^{\\mathsf{T}}$',
//         verdict: 'conditional',
//         holdsWhen: '$A$ invertible',
//         note: 'The two operations commute — transpose then invert, or invert then transpose, and the result is the same. Worth contrasting with the product rule directly above: there the order matters, here it does not.',
//       },
//       {
//         name: 'Scalar multiple',
//         anchor: '#6',
//         statement: '$(cA)^{-1} = \\tfrac{1}{c}A^{-1}$',
//         verdict: 'conditional',
//         holdsWhen: '$A$ invertible and $c \\neq 0$',
//         note: 'Scalars pass through and invert. The condition $c \\neq 0$ is doing real work — $0 \\cdot A$ is the zero matrix, which is never invertible whatever $A$ was.',
//       },
//       {
//         name: 'Powers',
//         anchor: '#6',
//         statement: '$(A^k)^{-1} = (A^{-1})^k$',
//         verdict: 'conditional',
//         holdsWhen: '$A$ invertible, $k$ a positive integer',
//         note: 'Follows from the product rule applied $k$ times; the order reversal cancels out because every factor is the same matrix. This is what lets negative exponents be defined at all, with $A^{-k}$ meaning either side of the identity.',
//       },
//       {
//         name: 'Determinant of the inverse',
//         anchor: '#6',
//         statement: '$\\det(A^{-1}) = \\dfrac{1}{\\det(A)}$',
//         verdict: 'conditional',
//         holdsWhen: '$\\det(A) \\neq 0$',
//         note: 'Immediate from $\\det(AB) = \\det(A)\\det(B)$ applied to $AA^{-1} = I$. It also gives a one-line proof that a singular matrix has no inverse: there is no real number whose product with zero is one. See [determinant properties](!/linear-algebra/determinants/properties).',
//       },
//       {
//         name: 'Sum and difference',
//         anchor: '#9',
//         statement: '$(A + B)^{-1} \\neq A^{-1} + B^{-1}$',
//         verdict: 'fails',
//         failsWhen: 'in general — no rule exists',
//         note: 'There is no product-style identity for the inverse of a sum, and $A + B$ may not even be invertible when both $A$ and $B$ are. The Woodbury identity handles a restricted case, but nothing does in general. This entry exists so the absence is stated rather than inferred from silence.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'A = I,  B = −I,  both invertible',
//             'A + B = O, which has no inverse at all',
//           ],
//         },
//       },
//     ],
//   }


//   // obj8 — aggregation: inverses of special matrix types
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Type</th>
//       <th style="${tableHeaders.aggregation}">Invertible when</th>
//       <th style="${tableHeaders.aggregation}">Inverse</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> D = diag(d₁,…,dₙ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every dᵢ ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D⁻¹ = diag(1/d₁,…,1/dₙ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal Q</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always (det Q = ±1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q⁻¹ = Qᵀ (free — just transpose)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper triangular (back-substitution)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lower triangular (forward substitution)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also symmetric: (A⁻¹)ᵀ = A⁻¹</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Block diagonal diag(A₁,…,Aₖ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">each block Aᵢ invertible</td>
//       <td style="padding: 12px 15px; color: #34495e;">diag(A₁⁻¹,…,Aₖ⁻¹) &nbsp;(block-wise)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — comparison: common errors (wrong vs correct)
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Mistake</th>
//       <th style="${tableHeaders.comparison}">Wrong</th>
//       <th style="${tableHeaders.comparison}">Correct</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributing over sum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(A + B)⁻¹ = A⁻¹ + B⁻¹</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no simple formula relates them</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order in a product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(AB)⁻¹ = A⁻¹B⁻¹</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)⁻¹ = B⁻¹A⁻¹ (order reverses)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming invertibility</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">every square A has an inverse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A⁻¹ exists iff det(A) ≠ 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Entry-by-entry reciprocal</td>
//       <td style="padding: 12px 15px; color: #e74c3c;">(A⁻¹)ᵢⱼ = 1/aᵢⱼ</td>
//       <td style="padding: 12px 15px; color: #34495e;">inverse is a global operation depending on all entries</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: methods of computing the inverse
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Method</th>
//       <th style="${tableHeaders.summary}">Applies when</th>
//       <th style="${tableHeaders.summary}">Cost (n × n)</th>
//       <th style="${tableHeaders.summary}">Best for</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 × 2 swap-and-negate formula</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 2 and ad − bc ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trivial (constant time)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">by-hand work on 2 × 2 matrices</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row reduction of [A | I]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0 (verified during reduction)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ 2n³ operations</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical computation when A⁻¹ itself is needed</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate formula &nbsp;A⁻¹ = adj(A)/det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0; symbolic entries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n² <a href="/linear-algebra/determinants/cofactors" style="${linkStyle}">cofactors</a>, each an (n−1)-determinant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical derivations, sensitivity formulas</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Solve Ax = b directly (skip A⁻¹)</td>
//       <td style="padding: 12px 15px; color: #34495e;">only A⁻¹b is needed, not A⁻¹ itself</td>
//       <td style="padding: 12px 15px; color: #34495e;">≈ ⅔ n³ (<a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gaussian elimination</a>) + reusable LU</td>
//       <td style="padding: 12px 15px; color: #34495e;">virtually every practical linear system</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition of the Inverse`,
// //     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// // $$AA^{-1} = A^{-1}A = I$$

// // Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// // Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// // The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The 2×2 Inverse Formula`,
// //     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// // $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// // The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// // ## Worked Examples

// // For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// // Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// // For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `When Does the Inverse Exist?`,
// //     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// // $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// // The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing the Inverse by Row Reduction`,
// //     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// // $$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$

// // Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// // Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// // Subtract row $2$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // Subtract $2$ times row $2$ from row $1$:

// // $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// // So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// // If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Computing the Inverse via the Adjugate`,
// //     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// // $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// // The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// // For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// // For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Properties of the Inverse`,
// //     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// // Applying the inverse twice recovers the original: $(A^{-1})^{-1} = A$. The inverse of a product reverses the order: $(AB)^{-1} = B^{-1}A^{-1}$. This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// // Transpose and inverse commute: $(A^T)^{-1} = (A^{-1})^T$. It does not matter whether you transpose first and then invert, or invert first and then transpose.

// // Scalars pass through as expected: $(cA)^{-1} = \\frac{1}{c} A^{-1}$ for any nonzero scalar $c$. Powers behave cleanly: $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

// // The determinant of the inverse is the reciprocal of the determinant: $\\det(A^{-1}) = 1/\\det(A)$. This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Solving Systems with the Inverse`,
// //     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// // $$\\mathbf{x} = A^{-1}\\mathbf{b}$$

// // This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// // In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// // The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Inverses of Special Matrix Types`,
// //     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// // A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse is $D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$ — simply reciprocate each entry.

// // An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ satisfies $Q^{-1} = Q^T$. The inverse is the transpose, which costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// // The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// // If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// // A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Common Errors`,
// //     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// // The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// // The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation "first apply $B$, then apply $A$," you must first undo $A$, then undo $B$.

// // Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// // The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `When Not to Compute the Inverse`,
// //     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// // Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// // The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Methods of Computing the Inverse`,
// //     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 14 callouts (obj1 inverse_definition direct, obj2 inverse_2x2_formula direct, obj3 invertible_matrix_theorem prose-insert, obj4 inverse_via_row_reduction direct, obj5 inverse_via_adjugate direct, obj6 inverse_involution + inverse_of_product + inverse_of_transpose + inverse_of_scalar_multiple + inverse_of_power + determinant_of_inverse inline-promote, obj7 solve_system_via_inverse direct, obj8 diagonal_matrix_inverse + orthogonal_matrix_inverse inline-promote)

// const sectionsContent = {
//   obj1: {
//     title: `Definition of the Inverse`,
//     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// @academic[formula_callout:inverse_definition|Inverse Definition|$$AA^{-1} = A^{-1}A = I$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_definition]@

// Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The 2×2 Inverse Formula`,
//     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// @academic[formula_callout:inverse_2x2_formula|Inverse 2x2 Formula|$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_2x2_formula]@

// The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// ## Worked Examples

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `When Does the Inverse Exist?`,
//     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// @academic[formula_callout:invertible_matrix_theorem|Invertible Matrix Theorem|$$\\begin{aligned} \\text{For } A \\in \\mathbb{R}^{n \\times n}, \\text{ the following are equivalent:} & \\\\ (1)\\ A \\text{ is invertible} \\quad (2)\\ \\det(A) \\neq 0 \\quad (3)\\ \\operatorname{rank}(A) = n & \\\\ (4)\\ \\text{columns of } A \\text{ are linearly independent} & \\\\ (5)\\ \\text{rows of } A \\text{ are linearly independent} & \\\\ (6)\\ \\text{columns of } A \\text{ span } \\mathbb{R}^n \\quad (7)\\ \\text{columns form a basis of } \\mathbb{R}^n & \\\\ (8)\\ A\\mathbf{x} = \\mathbf{0} \\text{ has only the trivial solution} & \\\\ (9)\\ A\\mathbf{x} = \\mathbf{b} \\text{ has a unique solution for every } \\mathbf{b} & \\\\ (10)\\ \\operatorname{Null}(A) = \\{\\mathbf{0}\\} & \\\\ (11)\\ \\operatorname{rref}(A) = I \\quad (12)\\ A \\text{ is a product of elementary matrices} & \\\\ (13)\\ 0 \\text{ is not an eigenvalue of } A & \\end{aligned}$$]@
// @academic[formulas_link:/linear-algebra/formulas#invertible_matrix_theorem]@

// $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Inverse by Row Reduction`,
//     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// @academic[formula_callout:inverse_via_row_reduction|Inverse via Row Reduction|$$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_via_row_reduction]@

// Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// Subtract row $2$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// Subtract $2$ times row $2$ from row $1$:

// $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Computing the Inverse via the Adjugate`,
//     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// @academic[formula_callout:inverse_via_adjugate|Inverse via Adjugate|$$A^{-1} = \\frac{1}{\\det(A)}\\, \\operatorname{adj}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_via_adjugate]@

// The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Properties of the Inverse`,
//     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// Applying the inverse twice recovers the original:

// @academic[formula_callout:inverse_involution|Inverse Involution|$$(A^{-1})^{-1} = A$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_involution]@

// The inverse of a product reverses the order:

// @academic[formula_callout:inverse_of_product|Inverse of Product|$$(AB)^{-1} = B^{-1} A^{-1}$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_of_product]@

// This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// Transpose and inverse commute:

// @academic[formula_callout:inverse_of_transpose|Inverse of Transpose|$$(A^T)^{-1} = (A^{-1})^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_of_transpose]@

// It does not matter whether you transpose first and then invert, or invert first and then transpose.

// Scalars pass through as expected:

// @academic[formula_callout:inverse_of_scalar_multiple|Inverse of Scalar Multiple|$$(cA)^{-1} = \\frac{1}{c}\\, A^{-1}$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_of_scalar_multiple]@

// for any nonzero scalar $c$. Powers behave cleanly:

// @academic[formula_callout:inverse_of_power|Inverse of Power|$$(A^k)^{-1} = A^{-k}$$]@
// @academic[formulas_link:/linear-algebra/formulas#inverse_of_power]@

// equivalently $(A^{-1})^k$.

// The determinant of the inverse is the reciprocal of the determinant:

// @academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

// This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Solving Systems with the Inverse`,
//     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// @academic[formula_callout:solve_system_via_inverse|Solve System via Inverse|$$A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}$$]@
// @academic[formulas_link:/linear-algebra/formulas#solve_system_via_inverse]@

// This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Inverses of Special Matrix Types`,
//     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse simply reciprocates each entry:

// @academic[formula_callout:diagonal_matrix_inverse|Diagonal Matrix Inverse|$$D = \\text{diag}(d_1, \\dots, d_n) \\Rightarrow D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$]@
// @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_inverse]@

// An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ has the cheapest possible inverse — its transpose:

// @academic[formula_callout:orthogonal_matrix_inverse|Orthogonal Matrix Inverse|$$Q^{-1} = Q^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_inverse]@

// The inverse costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Common Errors`,
//     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation &quot;first apply $B$, then apply $A$,&quot; you must first undo $A$, then undo $B$.

// Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `When Not to Compute the Inverse`,
//     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Methods of Computing the Inverse`,
//     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   id: "intro",
//   title: `Undoing a Matrix`,
//   content: `For real numbers, dividing by a means multiplying by 1/a. Matrices have no division operation, but invertible matrices have an inverse that plays the same role — multiplying by A⁻¹ reverses the effect of multiplying by A. Not every matrix has an inverse, and understanding when one exists, how to compute it, and what properties it carries is central to linear algebra.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the inverse of a matrix?",
//     answer: "The inverse of a square matrix A is the unique matrix A⁻¹ satisfying AA⁻¹ = A⁻¹A = I. It effectively undoes the action of A. Not every square matrix has an inverse — a matrix is invertible if and only if its determinant is nonzero.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you find the inverse of a 2×2 matrix?",
//     answer: "For a 2×2 matrix with entries a, b, c, d, swap the diagonal entries, negate the off-diagonal entries, and divide by the determinant ad − bc. The formula is A⁻¹ = (1/(ad−bc)) times the matrix [d, −b; −c, a]. The inverse exists only when ad − bc is nonzero.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you compute the inverse using row reduction?",
//     answer: "Form the augmented matrix [A | I] and apply row operations to reduce the left half to the identity matrix. If the reduction succeeds, the right half becomes A⁻¹. If a row of zeros appears in the left half during reduction, the matrix is singular and has no inverse.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "What conditions make a matrix invertible?",
//     answer: "A square matrix is invertible if and only if its determinant is nonzero, its rank equals its order, its columns are linearly independent, the homogeneous system Ax = 0 has only the trivial solution, and zero is not an eigenvalue. All of these conditions are equivalent.",
//     sectionId: "3"
//   },
//   obj5: {
//     question: "Why is computing the inverse often avoided in practice?",
//     answer: "Computing A⁻¹ requires roughly three times the work of solving Ax = b by row reduction and introduces more rounding error. For solving linear systems, LU decomposition is faster and more stable. The inverse is best reserved for theoretical work, symbolic formulas, and small matrices computed by hand.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Inverse of a Matrix",
//     "description": "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix/inverse",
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
//       "name": "Inverse of a Matrix"
//     },
//     "teaches": [
//       "Definition and uniqueness of the matrix inverse",
//       "The 2×2 inverse formula with worked examples",
//       "The invertible matrix theorem and equivalent conditions",
//       "Computing inverses by row reduction and adjugate formula",
//       "Properties of the inverse including product reversal",
//       "When to use the inverse versus direct system solving"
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
//         "name": "Matrices",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Inverse of a Matrix",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix/inverse"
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
//   props: {
//     sectionsContent,
//     introContent,
//     invertibilityRing,
//       inverseProperties,
//     obj8Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Inverse Matrix: Formula & Computation | Learn Math Class",
//       description: "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix/inverse",
//       name: "Inverse of a Matrix"
//     },
//   }
// }
//    }


// export default function MatrixInversePage({seoData, sectionsContent, introContent, invertibilityRing, inverseProperties, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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
//           <DiagramFrame
//             key={'obj3-diagram'}
//             id="invertibility-equivalence"
//             title="The invertibility equivalence"
//             source="/linear-algebra/matrix/inverse"
//             formats={['png', 'pdf', 'svg']}
//           >
//             <EquivalenceRing data={invertibilityRing} theme="navy" variant="ring" />
//           </DiagramFrame>,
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
//           <DiagramFrame
//             key={'obj6-diagram'}
//             id="inverse-properties"
//             title="Properties of the inverse"
//             source="/linear-algebra/matrix/inverse"
//           >
//             <PropertyLawCard data={inverseProperties} theme="navy" />
//           </DiagramFrame>,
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
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse of a Matrix</h1>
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


// tables-optimized: v4 | 2026-05-20 | 4 tables (obj3 aggregation, obj8 aggregation, obj9 comparison, obj11 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import InverseRoutes from '@/app/components/page-components/rules/pictures/InverseRoutes'
import InverseTwice from '@/app/components/page-components/rules/pictures/InverseTwice'
import RowEquivalence from '@/app/components/page-components/rules/pictures/RowEquivalence'
import ReducesToIdentity from '@/app/components/page-components/rules/pictures/ReducesToIdentity'
import ConditionMap from '@/app/components/page-components/rules/theorem/ConditionMap'
import CancelFactor from '@/app/components/page-components/rules/pictures/CancelFactor'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import EquivalenceRing from '@/app/components/infographics/linear-algebra/EquivalenceRing'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import inverseDiagrams from '@/app/components/linear-algebra copy/matrix/inverseDiagrams'
import renderMatrixGridV2 from '@/app/utils/illustrations/linear-algebra/matrix/matrixGrid.v2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MatrixOperation from '@/app/components/infographics/linear-algebra/MatrixOperation'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laMatrixNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-matrix'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The inverse of a matrix and how to find it. The page gives the definition and notation, the 2×2 formula, the conditions for the inverse to exist, computing it by row reduction and with the adjugate, its properties, the structures that make inverses cheap, and when it is better not to compute it at all.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6.0" y="14.0" width="10.0" height="10.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="14.0" width="10.0" height="10.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="6.0" y="24.0" width="10.0" height="10.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="24.0" width="10.0" height="10.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="32" y="26" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle">&#215;</text><rect x="38.0" y="14.0" width="10.0" height="10.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><rect x="48.0" y="14.0" width="10.0" height="10.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><rect x="38.0" y="24.0" width="10.0" height="10.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><rect x="48.0" y="24.0" width="10.0" height="10.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><text x="64" y="26" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">= I</text><text x="40" y="56" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">A A&#8315;&#185; = I</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">undo a matrix</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Methods of Computing the Inverse"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Applies when","type":"text"},{"id":"c2","name":"Cost (n × n)","type":"text"},{"id":"c3","name":"Best for","type":"text"}],"items":[{"id":"r1","name":"2 × 2 swap-and-negate formula","values":{"c1":"n = 2 and ad − bc ≠ 0","c2":"trivial (constant time)","c3":"by-hand work on 2 × 2 matrices"}},{"id":"r2","name":"Row reduction of [A | I]","values":{"c1":"det(A) ≠ 0 (verified during reduction)","c2":"≈ 2n³ operations","c3":"numerical computation when A⁻¹ itself is needed"}},{"id":"r3","name":"Adjugate formula A⁻¹ = adj(A)/det(A)","values":{"c1":"det(A) ≠ 0; symbolic entries","c2":"n² [cofactors](!/linear-algebra/determinants/cofactors), each an (n−1)-determinant","c3":"theoretical derivations, sensitivity formulas"}},{"id":"r4","name":"Solve Ax = b directly (skip A⁻¹)","values":{"c1":"only A⁻¹b is needed, not A⁻¹ itself","c2":"≈ ⅔ n³ ([Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination)) + reusable LU","c3":"virtually every practical linear system"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Common Errors"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Wrong","type":"text"},{"id":"c2","name":"Correct","type":"text"}],"items":[{"id":"r1","name":"Distributing over sum","values":{"c1":"(A + B)⁻¹ = A⁻¹ + B⁻¹","c2":"no simple formula relates them"}},{"id":"r2","name":"Order in a product","values":{"c1":"(AB)⁻¹ = A⁻¹B⁻¹","c2":"(AB)⁻¹ = B⁻¹A⁻¹ (order reverses)"}},{"id":"r3","name":"Assuming invertibility","values":{"c1":"every square A has an inverse","c2":"A⁻¹ exists iff det(A) ≠ 0"}},{"id":"r4","name":"Entry-by-entry reciprocal","values":{"c1":"(A⁻¹)ᵢⱼ = 1/aᵢⱼ","c2":"inverse is a global operation depending on all entries"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite", here: "#2" },
      { skill: "Find an inverse by Gauss-Jordan elimination", href: "/linear-algebra/matrix/methods/inverse-gauss-jordan", desc: "Row reduce $[A \\mid I]$ until the left half is $I$; the right half is then $A^{-1}$.", level: "composite", here: "#4" },
      { skill: "Find an inverse with the adjugate", href: "/linear-algebra/matrix/methods/inverse-adjugate", desc: "Compute every cofactor, transpose them into $\\operatorname{adj}(A)$, divide by $\\det(A)$.", level: "composite", here: "#5" },
      { skill: "Solve a system with the inverse matrix", href: "/linear-algebra/linear-systems/methods/inverse-matrix-method", desc: "Write the system as Ax = b, find the inverse of A, and multiply: x is the inverse times b.", level: "composite", here: "#7" },
    ] },
    { title: "More matrix methods", items: [
      { skill: "Multiply matrices", href: "/linear-algebra/matrix/methods/matrix-multiplication", desc: "Check the inner sizes, then fill each entry with a row of the first times a column of the second.", level: "composite" },
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gauss-Jordan elimination", href: "/linear-algebra/linear-systems/methods/gauss-jordan-elimination", desc: "Row-reduce all the way to reduced form, so each unknown can be read off its own row.", level: "composite" },
      { skill: "Solve a system with Cramer's rule", href: "/linear-algebra/linear-systems/methods/cramers-rule", desc: "A square system with nonzero determinant: each unknown is a ratio of two determinants.", level: "composite" },
      { skill: "Choose the right method to solve a linear system", href: "/linear-algebra/linear-systems/methods/which-system-method", desc: "A decision tree: what the question asks, a zero right-hand side, then the shape of the system.", level: "strategy" },
    ] },
    { title: "Determinant methods", items: [
      { skill: "Find a 2×2 determinant", href: "/linear-algebra/determinants/methods#determinant-2x2", desc: "A $2 \\times 2$ matrix inside $\\det$ or between vertical bars: $\\det\\begin{pmatrix} 4 & 3 \\\\ 2 & 5 \\end{pmatrix}$, $\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}$, or each minor inside a larger expansion.", level: "atomic" },
      { skill: "Find a determinant by cofactor expansion", href: "/linear-algebra/determinants/methods/cofactor-expansion", desc: "Expand along the row or column with the most zeros: entry times sign times minor, added up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/matrix/inverse')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/inverse')

const keyWords = [
  'inverse matrix',
  'matrix inverse',
  'inverse of a matrix',
  'invertible matrix',
  'how to find inverse matrix',
  '2x2 inverse formula',
  'inverse matrix row reduction',
  'adjugate matrix inverse',
  'invertible matrix theorem',
  'singular matrix',
  'nonsingular matrix',
  'matrix inverse properties',
  'inverse matrix determinant',
  'solve system matrix inverse',
  'inverse special matrices'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — the Invertible Matrix Theorem, rendered as an equivalence ring
  const invertibilityRing = {
    kicker: 'Square matrices · TFAE',
    title: 'The invertibility equivalence',
    subject: 'A is invertible',
    tallyLabel: 'statements',
    intro: 'Twelve statements about an $n \\times n$ matrix, no one of them primary. Any may be taken as the definition and the rest derived — which is why the picture is a ring and not a list.',
    statements: [
      { text: '$\\det(A) \\neq 0$', domain: 'det' },
      { text: 'A is a product of [elementary matrices](!/linear-algebra/matrix/operations)', domain: 'det' },
      { text: '0 is not an [eigenvalue](!/linear-algebra/eigen) of A', domain: 'det' },
      { text: '$\\operatorname{rank}(A) = n$ — full rank', domain: 'rank' },
      { text: '$\\operatorname{rref}(A) = I_n$', domain: 'rank' },
      { text: 'The columns of A are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)', domain: 'space' },
      { text: 'The columns of A [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$', domain: 'space' },
      { text: 'The columns of A form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$', domain: 'space' },
      { text: 'The rows of A are linearly independent', domain: 'space' },
      { text: '$\\operatorname{null}(A) = \\{\\mathbf{0}\\}$', domain: 'space' },
      { text: '$A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution', domain: 'system' },
      { text: '$A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$', domain: 'system' },
    ],
    balance: 'The twelve are not twelve independent claims so much as one fact seen from four sides. $\\operatorname{rank}(A) = n$ and $\\operatorname{rref}(A) = I_n$ are the same statement in two notations, and the row condition follows from the column condition because [row rank equals column rank](!/linear-algebra/matrix/rank). What the tagging exposes is how much of the theorem lives in the subspace corner — five of twelve — against a determinant corner that gets stated first and remembered longest.',
  }

  // obj6 — identities the inverse satisfies, indexed against the page sections
  const inverseProperties = {
    kicker: 'Matrix · inverse',
    title: 'Properties of the inverse',
    tallyLabel: 'identities',
    intro: 'Seven identities that mirror the rules for reciprocals — with two that do not. The order reversal and the missing sum rule are where the analogy with real numbers stops.',
    footnote: 'Every identity here presupposes the matrices involved are invertible, which is exactly what the [equivalence above](#3) characterises. Sum and difference are absent from this list because no rule exists — that absence is the entry, not an omission.',
    laws: [
      {
        name: 'Involution',
        anchor: '#6',
        statement: '$(A^{-1})^{-1} = A$',
        verdict: 'conditional',
        holdsWhen: '$A$ invertible',
        note: 'Inverting twice returns the original. The inverse relation is symmetric — if $B$ is the inverse of $A$ then $A$ is the inverse of $B$, so neither matrix in the pair is privileged.',
      },
      {
        name: 'Inverse of a product',
        anchor: '#6',
        statement: '$(AB)^{-1} = B^{-1}A^{-1}$',
        verdict: 'conditional',
        holdsWhen: 'both $A$ and $B$ invertible',
        commonError: 'writing $(AB)^{-1} = A^{-1}B^{-1}$ — the order must reverse',
        note: 'The order reverses, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$ only in that arrangement. This extends to any number of factors: $(A_1A_2\\cdots A_k)^{-1} = A_k^{-1}\\cdots A_2^{-1}A_1^{-1}$. The reversal is the same one the [transpose](!/linear-algebra/matrix/operations) performs, and both trace back to matrix multiplication not commuting.',
      },
      {
        name: 'Inverse of a transpose',
        anchor: '#6',
        statement: '$(A^{\\mathsf{T}})^{-1} = (A^{-1})^{\\mathsf{T}}$',
        verdict: 'conditional',
        holdsWhen: '$A$ invertible',
        note: 'The two operations commute — transpose then invert, or invert then transpose, and the result is the same. Worth contrasting with the product rule directly above: there the order matters, here it does not.',
      },
      {
        name: 'Scalar multiple',
        anchor: '#6',
        statement: '$(cA)^{-1} = \\tfrac{1}{c}A^{-1}$',
        verdict: 'conditional',
        holdsWhen: '$A$ invertible and $c \\neq 0$',
        note: 'Scalars pass through and invert. The condition $c \\neq 0$ is doing real work — $0 \\cdot A$ is the zero matrix, which is never invertible whatever $A$ was.',
      },
      {
        name: 'Powers',
        anchor: '#6',
        statement: '$(A^k)^{-1} = (A^{-1})^k$',
        verdict: 'conditional',
        holdsWhen: '$A$ invertible, $k$ a positive integer',
        note: 'Follows from the product rule applied $k$ times; the order reversal cancels out because every factor is the same matrix. This is what lets negative exponents be defined at all, with $A^{-k}$ meaning either side of the identity.',
      },
      {
        name: 'Determinant of the inverse',
        anchor: '#6',
        statement: '$\\det(A^{-1}) = \\dfrac{1}{\\det(A)}$',
        verdict: 'conditional',
        holdsWhen: '$\\det(A) \\neq 0$',
        note: 'Immediate from $\\det(AB) = \\det(A)\\det(B)$ applied to $AA^{-1} = I$. It also gives a one-line proof that a singular matrix has no inverse: there is no real number whose product with zero is one. See [determinant properties](!/linear-algebra/determinants/properties).',
      },
      {
        name: 'Sum and difference',
        anchor: '#9',
        statement: '$(A + B)^{-1} \\neq A^{-1} + B^{-1}$',
        verdict: 'fails',
        failsWhen: 'in general — no rule exists',
        note: 'There is no product-style identity for the inverse of a sum, and $A + B$ may not even be invertible when both $A$ and $B$ are. The Woodbury identity handles a restricted case, but nothing does in general. This entry exists so the absence is stated rather than inferred from silence.',
        witness: {
          label: 'Witness',
          lines: [
            'A = I,  B = −I,  both invertible',
            'A + B = O, which has no inverse at all',
          ],
        },
      },
    ],
  }


  // obj8 — aggregation: inverses of special matrix types
  // obj8 — six structured types, each with a cheaper route to the inverse
  const specialInverses = {
    kicker: 'Matrix \u00B7 inverse',
    title: 'When structure makes the inverse cheap',
    tallyLabel: 'types',
    intro: 'Each of these is invertible under a condition readable off the matrix, and each has an inverse that inherits the same structure. Recognising the type is worth more than any general algorithm.',
    footnote: 'Two things recur down the table. The invertibility condition is always local \u2014 a diagonal entry, a block, never a determinant \u2014 and the inverse always belongs to the same family, which is what makes these routes composable. General [row reduction](#4) discards both advantages and should be the fallback rather than the first move.',
    slots: [
      { key: 'invertibleWhen', label: 'invertible when' },
      { key: 'inverse',        label: 'inverse' },
      { key: 'cost',           label: 'cost' },
    ],
    groups: [
      {
        heading: 'The inverse is free',
        types: [
          {
            name: 'Orthogonal',
            anchor: '#8',
            shape: 'orthogonal',
            condition: '$Q^{\\mathsf{T}}Q = I$',
            properties: {
              invertibleWhen: 'always \u2014 $\\det Q = \\pm 1$',
              inverse: '$Q^{-1} = Q^{\\mathsf{T}}$',
              cost: 'none \u2014 transpose',
            },
            note: 'The only row where no arithmetic happens at all. Always invertible, and the inverse is a relabelling of the entries \u2014 which is why [orthogonal factors](!/linear-algebra/decompositions/qr) are worth arranging for in a factorization.',
          },
        ],
      },
      {
        heading: 'The inverse is entrywise or blockwise',
        types: [
          {
            name: 'Diagonal',
            anchor: '#8',
            shape: 'diagonal',
            condition: '$D = \\operatorname{diag}(d_1, \\ldots, d_n)$',
            properties: {
              invertibleWhen: 'every $d_i \\neq 0$',
              inverse: '$\\operatorname{diag}(1/d_1, \\ldots, 1/d_n)$',
              cost: '$n$ divisions',
            },
            note: 'Reciprocate the diagonal. The condition is visible without computing anything, since the determinant is the product of exactly those entries.',
          },
          {
            name: 'Block diagonal',
            anchor: '#8',
            shape: 'block',
            condition: '$\\operatorname{diag}(A_1, \\ldots, A_k)$',
            properties: {
              invertibleWhen: 'every block $A_i$ invertible',
              inverse: '$\\operatorname{diag}(A_1^{-1}, \\ldots, A_k^{-1})$',
              cost: 'invert each block',
            },
            note: 'The diagonal case with numbers replaced by blocks. An $n \\times n$ matrix in $k$ equal blocks costs $k$ inversions of size $n/k$ rather than one of size $n$ \u2014 a saving of $k^2$, since the cost is cubic.',
          },
        ],
      },
      {
        heading: 'The inverse comes from substitution',
        types: [
          {
            name: 'Upper triangular',
            anchor: '#8',
            shape: 'upper',
            condition: 'zeros below the diagonal',
            properties: {
              invertibleWhen: 'every diagonal entry $\\neq 0$',
              inverse: 'upper triangular',
              cost: 'back substitution, $n^2$',
            },
            note: 'Solve for the columns from the bottom up. The inverse stays upper triangular, which is why an [LU factorization](!/linear-algebra/decompositions/lower-upper) is worth keeping rather than discarding after the first solve.',
          },
          {
            name: 'Lower triangular',
            anchor: '#8',
            shape: 'lower',
            condition: 'zeros above the diagonal',
            properties: {
              invertibleWhen: 'every diagonal entry $\\neq 0$',
              inverse: 'lower triangular',
              cost: 'forward substitution, $n^2$',
            },
            note: 'The mirror image, worked from the top down. Together with the row above, these are the two solves an LU-based inverse actually performs.',
          },
        ],
      },
      {
        heading: 'Structure preserved but no shortcut',
        types: [
          {
            name: 'Symmetric',
            anchor: '#8',
            shape: 'symmetric',
            condition: '$A = A^{\\mathsf{T}}$',
            properties: {
              invertibleWhen: '$\\det(A) \\neq 0$',
              inverse: 'also symmetric',
              cost: 'half of a general solve',
            },
            note: 'The one row whose condition is not local \u2014 symmetry constrains the inverse without deciding whether it exists. The saving is real but modest: only one triangle need be computed. When the matrix is also positive definite, [Cholesky](!/linear-algebra/decompositions/cholesky) halves it again.',
          },
        ],
      },
    ],
  }

  // obj9 — comparison: common errors (wrong vs correct)
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Mistake</th>
      <th style="${tableHeaders.comparison}">Wrong</th>
      <th style="${tableHeaders.comparison}">Correct</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributing over sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(A + B)⁻¹ = A⁻¹ + B⁻¹</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no simple formula relates them</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order in a product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">(AB)⁻¹ = A⁻¹B⁻¹</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)⁻¹ = B⁻¹A⁻¹ (order reverses)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming invertibility</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c;">every square A has an inverse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A⁻¹ exists iff det(A) ≠ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Entry-by-entry reciprocal</td>
      <td style="padding: 12px 15px; color: #e74c3c;">(A⁻¹)ᵢⱼ = 1/aᵢⱼ</td>
      <td style="padding: 12px 15px; color: #34495e;">inverse is a global operation depending on all entries</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: methods of computing the inverse
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">Applies when</th>
      <th style="${tableHeaders.summary}">Cost (n × n)</th>
      <th style="${tableHeaders.summary}">Best for</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 × 2 swap-and-negate formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 2 and ad − bc ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trivial (constant time)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">by-hand work on 2 × 2 matrices</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row reduction of [A | I]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0 (verified during reduction)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ 2n³ operations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical computation when A⁻¹ itself is needed</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate formula &nbsp;A⁻¹ = adj(A)/det(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0; symbolic entries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n² <a href="/linear-algebra/determinants/cofactors" style="${linkStyle}">cofactors</a>, each an (n−1)-determinant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">theoretical derivations, sensitivity formulas</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Solve Ax = b directly (skip A⁻¹)</td>
      <td style="padding: 12px 15px; color: #34495e;">only A⁻¹b is needed, not A⁻¹ itself</td>
      <td style="padding: 12px 15px; color: #34495e;">≈ ⅔ n³ (<a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gaussian elimination</a>) + reusable LU</td>
      <td style="padding: 12px 15px; color: #34495e;">virtually every practical linear system</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose preserved verbatim) ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition of the Inverse`,
//     content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

// $$AA^{-1} = A^{-1}A = I$$

// Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

// Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

// The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because the products would require incompatible dimensions. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The 2×2 Inverse Formula`,
//     content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

// $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// The recipe is: swap the diagonal entries, negate the off-diagonal entries, and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

// ## Worked Examples

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

// Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

// For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `When Does the Inverse Exist?`,
//     content: `The invertible matrix theorem collects a list of conditions that are all equivalent for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

// $A$ is invertible. The [determinant](!/linear-algebra/determinants) $\\det(A) \\neq 0$. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The system $Ax = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is $I$. The matrix $A$ is a product of elementary matrices. Zero is not an [eigenvalue](!/linear-algebra/eigen) of $A$.

// The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing the Inverse by Row Reduction`,
//     content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and apply row operations to reduce the left half to the identity. If the reduction succeeds, the right half becomes $A^{-1}$:

// $$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$

// Each row operation is left-multiplication by an elementary matrix. If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$

// Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$

// Subtract row $2$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

// $$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// Subtract $2$ times row $2$ from row $1$:

// $$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$

// So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

// If at any point during reduction the left half develops a row of all zeros, $A$ is singular and no inverse exists.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Computing the Inverse via the Adjugate`,
//     content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives an explicit formula when $\\det(A) \\neq 0$:

// $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

// For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

// For $3 \\times 3$ and larger matrices, the adjugate formula remains exact and fully symbolic — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Properties of the Inverse`,
//     content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

// Applying the inverse twice recovers the original: $(A^{-1})^{-1} = A$. The inverse of a product reverses the order: $(AB)^{-1} = B^{-1}A^{-1}$. This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

// Transpose and inverse commute: $(A^T)^{-1} = (A^{-1})^T$. It does not matter whether you transpose first and then invert, or invert first and then transpose.

// Scalars pass through as expected: $(cA)^{-1} = \\frac{1}{c} A^{-1}$ for any nonzero scalar $c$. Powers behave cleanly: $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

// The determinant of the inverse is the reciprocal of the determinant: $\\det(A^{-1}) = 1/\\det(A)$. This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Solving Systems with the Inverse`,
//     content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

// $$\\mathbf{x} = A^{-1}\\mathbf{b}$$

// This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

// In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires roughly as much work as solving the system by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, the LU decomposition is preferred: factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

// The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that an invertible system always has a unique solution, and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Inverses of Special Matrix Types`,
//     content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute.

// A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse is $D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$ — simply reciprocate each entry.

// An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ satisfies $Q^{-1} = Q^T$. The inverse is the transpose, which costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

// The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

// If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

// A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Common Errors`,
//     content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

// The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

// The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation "first apply $B$, then apply $A$," you must first undo $A$, then undo $B$.

// Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

// The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `When Not to Compute the Inverse`,
//     content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.

// Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

// The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Methods of Computing the Inverse`,
//     content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 14 callouts (obj1 inverse_definition direct, obj2 inverse_2x2_formula direct, obj3 invertible_matrix_theorem prose-insert, obj4 inverse_via_row_reduction direct, obj5 inverse_via_adjugate direct, obj6 inverse_involution + inverse_of_product + inverse_of_transpose + inverse_of_scalar_multiple + inverse_of_power + determinant_of_inverse inline-promote, obj7 solve_system_via_inverse direct, obj8 diagonal_matrix_inverse + orthogonal_matrix_inverse inline-promote)

// Concept introduction (section 1, "Definition of the Inverse") — template
// E, widening. Running instance: A with rows (3, 1), (5, 2), the matrix of
// the section-2 recipe frame, inverse rows (2, −1), (−5, 3). Old obj1 text is
// kept in sectionsContent.obj1, unused; its formula box with link and four
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciProductTable = ciTableOpen(['entry of A·B', 'row of A · column of B', 'value']) +
  ciRow(['row 1, column 1', '3·2 + 1·(−5)', '1'], { color: '#2563EB', cols: [2] }) +
  ciRow(['row 1, column 2', '3·(−1) + 1·3', '0'], { shade: true }) +
  ciRow(['row 2, column 1', '5·2 + 2·(−5)', '0']) +
  ciRow(['row 2, column 2', '5·(−1) + 2·3', '1'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition of the Inverse`,
    content: `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying

@academic[formula_callout:inverse_definition|Inverse Definition|$$AA^{-1} = A^{-1}A = I$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_definition]@

Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.

[Uniqueness follows from a short argument](https://linearalgebranotes.com/matrices/inverse#rule-unique). Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.

The inverse is defined only for square matrices. A rectangular matrix cannot satisfy $AA^{-1} = A^{-1}A = I$ because $\\text{rank}(A) \\le \\min(m, n)$, so at least one of the products ($m \\times m$ or $n \\times n$) has rank too low to be an identity. One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Inverse Notation`,
    lead: `The last stop of the −1 superscript, the division sign that deliberately does not exist, and what happens when inverse meets transpose.`,
    inherited: `$A$, juxtaposition and $I$ — [matrix notation](!/linear-algebra/matrix/operations#notation); the arithmetic $a^{-1}$ the label imitates — [negative exponents](!/algebra/powers/negative-exponents#notation).`,
    entries: [
      {
        id: 'inverse-label',
        tex: `$A^{-1}$`,
        read: `A inverse`,
        means: `The $-1$ superscript's fourth habitat — and like $f^{-1}$ and $\\sin^{-1}$, a **label**: $A^{-1}$ is defined by $AA^{-1} = A^{-1}A = I$ in the **Definition** above, not by any division. Only on plain [numbers](!/algebra/powers/negative-exponents#notation) does the superscript mean a genuine reciprocal.`,
        cases: `Exists only for square, nonsingular matrices — writing $A^{-1}$ silently asserts both. The vocabulary pair travels with the mark: **invertible**/**nonsingular** when it exists, **singular** when it does not.`,
        alsoWritten: `$\\operatorname{inv}(A)$ — the functional spelling in software (MATLAB, NumPy), rarely in print.`,
        confusedWith: `$\\frac{1}{A}$. There is no matrix fraction — the reciprocal habit has nothing to grab, because “over $A$” cannot say on **which side** $A^{-1}$ multiplies.`,
      },
      {
        id: 'no-division',
        tex: `$A/B$ — does not exist`,
        read: `Matrix division — a notation deliberately never defined`,
        means: `The missing sign is itself a convention: since $AB^{-1} \\neq B^{-1}A$ in general, a fraction bar cannot record which side the inverse acts on. Every “division” must be spelled out as a one-sided product.`,
        cases: `From $AX = B$: **pre**multiply to get $X = A^{-1}B$. From $XA = B$: **post**multiply to get $X = BA^{-1}$. Different sides, different answers — the fraction bar would erase the distinction that decides the result.`,
        alsoWritten: `@[A\\B]@ and @[B/A]@ do exist in MATLAB — as **solver** commands, precisely because the machine tracks the side for you.`,
        confusedWith: `Scalar division. Writing $\\frac{B}{A}$ in a matrix computation is not shorthand — it is ambiguous between two generally different matrices, which is why no textbook defines it.`,
      },
      {
        id: 'inverse-combinations',
        tex: `$(AB)^{-1} = B^{-1}A^{-1}$`,
        read: `The inverse of a product reverses the order`,
        means: `Same reversal the transpose performs — undoing a sequence means undoing the **last** step first. The proof is one line of the **Properties** below; the notation habit it breaks is the scalar one, where order never mattered.`,
        cases: `The superscripts compose and commute with each other: $A^{-n} = (A^{-1})^n$ extends matrix powers downward, and $(A^{-1})^{T} = (A^{T})^{-1}$ — written $A^{-T}$ in advanced and numerical texts, one compact mark for the pair.`,
        alsoWritten: `$A^{-T}$, as above — worth recognizing on sight in optimization and statistics writing.`,
        confusedWith: `$(AB)^{-1} = A^{-1}B^{-1}$ — the scalar-habit version, false for matrices whenever $AB \\neq BA$; the same trap as $(AB)^T$, and the same cure: reverse.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/matrix`,
    parentLabel: `Matrices`,
  },
  obj2: {
    title: `The 2×2 Inverse Formula`,
    content: `For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ with $ad - bc \\neq 0$, the inverse is

@academic[formula_callout:inverse_2x2_formula|Inverse 2x2 Formula|$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_2x2_formula]@

The recipe is: [swap the diagonal entries, negate the off-diagonal entries](https://linearalgebranotes.com/matrices/inverse#rule-two-by-two), and divide everything by the [determinant](!/linear-algebra/determinants) $ad - bc$.

## Worked Examples

@academic[pitfall,aside:true,width:35%:Dropping the determinant factor
Swapping and negating without dividing turns $A = \\begin{pmatrix} 4 & 7 \\\\ 2 & 6 \\end{pmatrix}$ into $\\begin{pmatrix} 6 & -7 \\\\ -2 & 4 \\end{pmatrix}$, and $A$ times that is $10I$, not $I$. With $\\det(A) = 10$, the inverse is $\\frac{1}{10}\\begin{pmatrix} 6 & -7 \\\\ -2 & 4 \\end{pmatrix}$.
[Read more](!#pitfall-dropping-the-determinant-factor)]@

For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$, the determinant is $3 \\cdot 2 - 1 \\cdot 5 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. Since $\\det(A) = 1$, every entry of $A^{-1}$ is an integer.

Verification: $AA^{-1} = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

For $A = \\begin{pmatrix} 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$, the determinant is $2 \\cdot 6 - 4 \\cdot 3 = 0$. The second column is twice the first, the columns are linearly dependent, and no inverse exists.

For $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 7 \\end{pmatrix}$, the determinant is $7 - 6 = 1$. The inverse is $A^{-1} = \\begin{pmatrix} 7 & -3 \\\\ -2 & 1 \\end{pmatrix}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `When Does the Inverse Exist?`,
    content: `The invertible matrix theorem [collects a list of conditions that are all equivalent](https://linearalgebranotes.com/matrices/invertible-matrix-theorem#rule-imt) for an $n \\times n$ matrix $A$. Each approaches invertibility from a different angle — algebraic, geometric, computational, spectral — but they are all either simultaneously true or simultaneously false.

`,
    contentPower: `
@academic[formulas_link:/linear-algebra/formulas#invertible_matrix_theorem]@

The power of this theorem is that proving any one condition automatically establishes all the others. Checking the determinant is often the fastest single test, but in large-scale computation, rank determination via row reduction is more practical.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Computing the Inverse by Row Reduction`,
    content: `The standard algorithm for computing the inverse of an $n \\times n$ matrix $A$ is to form the $n \\times 2n$ augmented matrix $[A \\mid I]$ and [apply row operations to reduce the left half to the identity](https://calculatematrix.com/matrix-calculators/matrix-inverse#methods). If the reduction succeeds, the right half becomes $A^{-1}$:

@academic[formula_callout:inverse_via_row_reduction|Inverse via Row Reduction|$$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_via_row_reduction]@

[Each row operation is left-multiplication by an elementary matrix](https://linearalgebranotes.com/matrices/elementary-matrix#rule-left-multiplication). If the sequence of operations is $E_1, E_2, \\dots, E_k$, then $E_k \\cdots E_2 E_1 A = I$, which means $A^{-1} = E_k \\cdots E_2 E_1$. Applying the same operations to $I$ produces exactly this product.

`,
    contentWorked: `

## Worked Example

@academic[formula_callout:Computing the Inverse by Row Reduction
$$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}$$]@

Form $[A \\mid I]$ and reduce. Subtract $2$ times row $1$ from row $2$, and subtract row $1$ from row $3$:

@academic[formula_callout:Computing the Inverse by Row Reduction
$$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{pmatrix}$$]@

Subtract row $2$ from row $3$:

@academic[formula_callout:Computing the Inverse by Row Reduction
$$\\begin{pmatrix} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$]@

Subtract row $3$ from row $2$, and subtract row $3$ from row $1$:

@academic[formula_callout:Computing the Inverse by Row Reduction
$$\\begin{pmatrix} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$]@

Subtract $2$ times row $2$ from row $1$:

@academic[formula_callout:Computing the Inverse by Row Reduction
$$\\begin{pmatrix} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{pmatrix}$$]@

So $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$.

@academic[pitfall,aside:true,width:35%:Stopping at echelon form
Reading the right half once the left half is triangular, after the second step, gives $\\begin{pmatrix} 1 & 0 & 0 \\\\ -2 & 1 & 0 \\\\ 1 & -1 & 1 \\end{pmatrix}$; $A$ times it has first row $(-2, 1, 1)$, not $(1, 0, 0)$. The left half has to reach $I$; then the right half is $A^{-1}$, with first row $(6, -3, 1)$.
[Read more](!#pitfall-stopping-at-echelon-form)]@

The reduction ran in two stages. The first two steps cleared the entries below the diagonal and left an upper triangular left half with ones on the diagonal. The last two steps worked upward from row $3$ and cleared the entries above the diagonal, and every operation was applied to the whole row of six entries. Multiplying $A$ by the final right half returns $I$, which confirms the result.

To compute the inverse of a specific matrix with each step shown, use the [matrix calculator](!/linear-algebra/calculators/matrix).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Computing the Inverse via the Adjugate`,
    content: `The [adjugate](!/linear-algebra/determinants/cofactors) identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ gives [an explicit formula](https://linearalgebranotes.com/matrices/adjugate#rule-inverse-formula) when $\\det(A) \\neq 0$:

@academic[formula_callout:inverse_via_adjugate|Inverse via Adjugate|$$A^{-1} = \\frac{1}{\\det(A)}\\, \\operatorname{adj}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_via_adjugate]@

The adjugate is the transpose of the [cofactor](!/linear-algebra/determinants/cofactors) matrix, so each entry of $A^{-1}$ is a cofactor of $A$ divided by $\\det(A)$.

@academic[pitfall,aside:true,width:35%:Forgetting to transpose the cofactors
Dividing the cofactor matrix itself by $\\det(A)$ for $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$ gives $\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$, and $A$ times it is $\\begin{pmatrix} 5 & -12 \\\\ 8 & -19 \\end{pmatrix}$. Transposed first, it gives the inverse $\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$.
[Read more](!#pitfall-forgetting-to-transpose-the-cofactors)]@

For the $2 \\times 2$ case, the adjugate formula reduces to the swap-and-negate formula from section $2$. The cofactor matrix of $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, which is exactly the numerator matrix in the $2 \\times 2$ inverse formula.

For $3 \\times 3$ and larger matrices, [the adjugate formula remains exact and fully symbolic](https://calculatematrix.com/matrix-calculators/adjugate#formula) — it shows explicitly how each entry of $A^{-1}$ depends on the entries of $A$. This makes it valuable for theoretical work and for deriving sensitivity formulas. For numerical computation, however, it is vastly more expensive than row reduction: computing the adjugate requires $n^2$ cofactors, each of which is an $(n-1) \\times (n-1)$ determinant.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Properties of the Inverse`,
    content: `The inverse satisfies a collection of identities that mirror and extend the familiar rules for reciprocals of real numbers.

The inverse has the following basic properties.

`,
    contentReverse: `
@academic[formulas_link:/linear-algebra/formulas#inverse_involution]@

[The inverse of a product reverses the order](https://linearalgebranotes.com/matrices/inverse#rule-product):

`,
    contentAfterProduct: `
@academic[formulas_link:/linear-algebra/formulas#inverse_of_product]@

@academic[pitfall,aside:true,width:35%:Keeping the order in a product
Writing $(AB)^{-1} = A^{-1}B^{-1}$ for $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}$ gives $\\begin{pmatrix} 2 & -1 \\\\ -1 & 1 \\end{pmatrix}$. The inverse of $AB = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ is $B^{-1}A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$.
[Read more](!#9)]@

This generalizes to any number of factors — $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} \\cdots A_2^{-1} A_1^{-1}$.

The reason is the order in which the matrices act. In $AB\\mathbf{x}$, the matrix $B$ acts on $\\mathbf{x}$ first and $A$ acts second, so getting $\\mathbf{x}$ back means removing $A$ first and $B$ second: $B^{-1}A^{-1}(AB)\\mathbf{x} = B^{-1}(A^{-1}A)B\\mathbf{x} = B^{-1}B\\mathbf{x} = \\mathbf{x}$.`,
    afterProof: `[Transpose and inverse commute](https://linearalgebranotes.com/matrices/transpose#rule-inverse):

@academic[formula_callout:inverse_of_transpose|Inverse of Transpose|$$(A^T)^{-1} = (A^{-1})^T$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_of_transpose]@

It does not matter whether you transpose first and then invert, or invert first and then transpose.

Scalars pass through as expected:

@academic[formula_callout:inverse_of_scalar_multiple|Inverse of Scalar Multiple|$$(cA)^{-1} = \\frac{1}{c}\\, A^{-1}$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_of_scalar_multiple]@

for any nonzero scalar $c$. Powers behave cleanly:

@academic[formula_callout:inverse_of_power|Inverse of Power|$$(A^k)^{-1} = A^{-k}$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_of_power]@

equivalently $(A^{-1})^k$.

The determinant of the inverse is the reciprocal of the determinant:

@academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

This follows immediately from the [multiplicative property](!/linear-algebra/determinants/properties) of the determinant: $\\det(A)\\det(A^{-1}) = \\det(AA^{-1}) = \\det(I) = 1$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  objCancel: {
    title: `Cancellation`,
    content: `For real numbers, $ab = ac$ and $a \\neq 0$ imply $b = c$. The analogous implication fails for matrices. For
$$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}, \\quad C = O,$$
one has $AB = O = AC$, although $A \\neq O$ and $B \\neq C$. Thus a nonzero matrix cannot, in general, be cancelled.

The appropriate hypothesis is invertibility.

`,
    contentEquations: `

The same reasoning is used to solve matrix equations. If $A$ is invertible, the equation $AX = M$ has the unique solution $X = A^{-1}M$, and the equation $XA = M$ has the unique solution $X = MA^{-1}$. In general, $A^{-1}M \\neq MA^{-1}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Solving Systems with the Inverse`,
    content: `When $A$ is invertible, the system $Ax = \\mathbf{b}$ has the unique solution

@academic[formula_callout:solve_system_via_inverse|Solve System via Inverse|$$A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}$$]@
@academic[formulas_link:/linear-algebra/formulas#solve_system_via_inverse]@

This is the matrix analogue of dividing both sides by $A$. Multiplying both sides on the left by $A^{-1}$ gives $A^{-1}A\\mathbf{x} = A^{-1}\\mathbf{b}$, which simplifies to $\\mathbf{x} = A^{-1}\\mathbf{b}$.

In principle, this solves the system in one matrix-vector multiplication — but only if $A^{-1}$ is already known. Computing $A^{-1}$ from scratch requires about three times as much work as solving the system once by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination), and the elimination approach is more numerically stable. The [Gaussian elimination calculator](!/linear-algebra/visual-tools/gauss-elimination) shows that elimination step by step. Even when multiple systems share the same coefficient matrix $A$ with different right-hand sides, [the LU decomposition is preferred](https://calculatematrix.com/matrix-calculators/lu-decomposition#uses): factor $A = LU$ once, then solve each system with two cheap triangular substitutions.

The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is most valuable as a theoretical tool. It proves that [an invertible system always has a unique solution](https://linearalgebranotes.com/matrices/inverse#rule-solution), and it makes the dependence of $\\mathbf{x}$ on $\\mathbf{b}$ explicit and linear.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Inverses of Special Matrix Types`,
    content: `Several matrix types have inverses with guaranteed structure, and some are trivially cheap to compute. The cheapest case of all is the identity, whose inverse needs no computation.

@academic[fact,id:identity-self-inverse:$I$ is its own inverse
Inverses usually take work to find. For the identity there is nothing to do: $I \\cdot I = I$ is exactly the condition $AB = BA = I$ with $A = B = I$. It plays the role of the number $1$, and $1^{-1} = 1$.
---
builton: Identity matrix | /linear-algebra/definitions#identity_matrix
builton: Inverse matrix | /linear-algebra/definitions#inverse_matrix
similar: Only a square matrix can have an inverse | #inverse-square-only]@

A [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$ is invertible if and only if every diagonal entry is nonzero, and its inverse simply reciprocates each entry:

@academic[formula_callout:diagonal_matrix_inverse|Diagonal Matrix Inverse|$$D = \\text{diag}(d_1, \\dots, d_n) \\Rightarrow D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$]@
@academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_inverse]@

@academic[pitfall,aside:true,width:35%:Reciprocating every entry
Applying the diagonal rule to $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$ gives $\\begin{pmatrix} 1/3 & 1 \\\\ 1/5 & 1/2 \\end{pmatrix}$, and $A$ times it has first row $(6/5, 7/2)$, not $(1, 0)$. The inverse is $\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$.
[Read more](!#9)]@

The rule works because a diagonal matrix scales each coordinate on its own: $D$ multiplies the $i$-th coordinate by $d_i$ and never mixes one coordinate into another. Undoing it means dividing each coordinate by its own $d_i$, which is exactly what $\\text{diag}(1/d_1, \\dots, 1/d_n)$ does. For example, $\\text{diag}(2, -4, 5)^{-1} = \\text{diag}(1/2, -1/4, 1/5)$.

An [orthogonal](!/linear-algebra/matrix/types) matrix $Q$ has the cheapest possible inverse — its transpose:

@academic[formula_callout:orthogonal_matrix_inverse|Orthogonal Matrix Inverse|$$Q^{-1} = Q^T$$]@
@academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_inverse]@

The inverse costs nothing to compute — just reinterpret the matrix with rows and columns swapped.

The inverse of an upper triangular matrix is upper triangular, and the inverse of a lower triangular matrix is lower triangular. The computation can be done by back-substitution without forming the full augmented matrix.

If $A$ is [symmetric](!/linear-algebra/matrix/types) and invertible, then $A^{-1}$ is also symmetric: $(A^{-1})^T = (A^T)^{-1} = A^{-1}$.

A block diagonal matrix $\\text{diag}(A_1, \\dots, A_k)$ is invertible if and only if each block is invertible, and the inverse is $\\text{diag}(A_1^{-1}, \\dots, A_k^{-1})$ — each block is inverted independently.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas of the page in three families, and the buttons above the cards show one family at a time. Each card holds a formula, a sentence on what it gives or when it applies, and a link to the section that explains it.

The first family defines the inverse, gives the determinant test for when it exists, and lists three ways to compute it: the swap-and-negate formula for two-by-two matrices, the adjugate formula, and row reduction beside the identity. The second holds six rules, for the inverse of an inverse, a product, a transpose, a scalar multiple, a power and a determinant. The last solves a system with the inverse and inverts diagonal and orthogonal matrices.`,
    before: ``,
    after: `Every formula here can be checked the same way: multiply the matrix by the answer and look for the identity. Testing the determinant before computing anything, and reversing the order for a product, prevent most of the errors made with inverses.`,
    link: '',
  },
  obj9: {
    title: `Common Errors`,
    content: `Several incorrect analogies from scalar arithmetic cause persistent mistakes when working with matrix inverses.

The inverse does not distribute over addition. The expression $(A + B)^{-1}$ is not equal to $A^{-1} + B^{-1}$, and there is no simple formula relating the two. If $A = B = I$, then $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = I + I = 2I$ — these are clearly different.

The inverse of a product reverses order. Writing $(AB)^{-1} = A^{-1}B^{-1}$ is wrong; the correct identity is $(AB)^{-1} = B^{-1}A^{-1}$. The reversal is a consequence of non-commutativity: to undo the operation &quot;first apply $B$, then apply $A$,&quot; you must first undo $A$, then undo $B$.

Not every matrix is invertible. Assuming an inverse exists without checking the determinant or rank leads to division-by-zero errors in the $2 \\times 2$ formula and to contradictions in row reduction.

The inverse is not the entry-by-entry reciprocal. The matrix $A^{-1}$ is not obtained by replacing each $a_{ij}$ with $1/a_{ij}$. The inverse is a global operation that depends on all entries simultaneously.`,
    before: ``,
    after: `Each slip stops the inverse one step short. The $2 \\times 2$ formula divides by $ad - bc$, row reduction of $[A \\mid I]$ continues until the left half is $I$, and the adjugate is the transposed cofactor matrix. Multiplying $A$ by the answer, which must give $I$, catches each slip.`,
    link: ``,
  },
  obj10: {
    title: `When Not to Compute the Inverse`,
    content: `The formula $\\mathbf{x} = A^{-1}\\mathbf{b}$ is clean on paper but misleading as a computational strategy. In almost every practical setting, solving $Ax = \\mathbf{b}$ by row reduction or LU decomposition is faster and more numerically stable than computing $A^{-1}$ first and then multiplying.


Row reduction requires roughly $\\frac{2}{3}n^3$ operations to factor a system. Computing the full inverse requires roughly $2n^3$ operations — three times the cost — and introduces additional rounding error in floating-point arithmetic. When multiple systems with the same $A$ need to be solved, the LU factorization should be computed once and reused, not replaced by an explicit inverse.

The inverse is the right object when $A^{-1}$ itself — the entire matrix, not just its action on a specific $\\mathbf{b}$ — is what matters. This happens in theoretical derivations, in symbolic formulas where the dependence on parameters must be made explicit, in sensitivity analysis, and when working with small matrices by hand. For a $2 \\times 2$ or $3 \\times 3$ matrix, computing the inverse directly is perfectly reasonable. For an $n \\times n$ matrix with $n$ in the hundreds or thousands, it is almost never the right approach.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Methods of Computing the Inverse`,
    content: `Three methods can produce $A^{-1}$ explicitly — the $2 \\times 2$ swap-and-negate formula, row reduction of $[A \\mid I]$, and the adjugate identity — and a fourth strategy, often the best one in practice, is to skip computing $A^{-1}$ altogether and solve $A\\mathbf{x} = \\mathbf{b}$ directly. The table below collects them with the conditions each requires, the cost in operations, and the situation each fits.`,
    before: ``,
    after: ``,
    link: ``,
  },
}


const introContent = {
  id: "intro",
  title: `Undoing a Matrix`,
  content: `For real numbers, dividing by a means multiplying by 1/a. Matrices have no division operation, but invertible matrices have an inverse that plays the same role — multiplying by A⁻¹ reverses the effect of multiplying by A. Not every matrix has an inverse, and understanding when one exists, how to compute it, and what properties it carries is central to linear algebra.

For step-by-step results on your own numbers, use the [matrix inverse](https://calculatematrix.com/matrix-calculators/matrix-inverse) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the B/A and A^{-T} questions. Rewrote the
// (AB)^{-1} answer to follow section 6's reading (in ABx, B acts first; the
// old "multiplying by A then B" wording read the order backwards). Added
// one-sided inverses of rectangular matrices (a paragraph in section 1), the
// inverse of a sum (Common Errors), the random-matrix fact box (section 3)
// and the Hilbert-matrix fact box (section 10); no heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Can you write $\\frac{B}{A}$ for matrices?",
    answer: "No, because a fraction bar cannot record which side the inverse acts on, and the two sides give different answers. From $AX = B$ you premultiply to get $X = A^{-1}B$; from $XA = B$ you postmultiply to get $X = BA^{-1}$. Since $A^{-1}B \\neq BA^{-1}$ in general, no textbook defines matrix division.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why is $(AB)^{-1}$ equal to $B^{-1}A^{-1}$ rather than $A^{-1}B^{-1}$?",
    answer: "Because undoing a sequence means undoing the last step first, the way you take off a coat before the shirt under it. In $AB\\mathbf{x}$, $B$ acts on $\\mathbf{x}$ first and $A$ second, so getting $\\mathbf{x}$ back means removing $A$ first: $B^{-1}A^{-1}(AB)\\mathbf{x} = \\mathbf{x}$. The scalar habit, where order never mattered, produces the wrong version here. The transpose reverses for the same reason: $(AB)^{T} = B^{T}A^{T}$.",
    sectionId: "notation"
  },
  obj3: {
    question: "What does $A^{-T}$ mean?",
    answer: "It is a compact spelling for the inverse and the transpose together, and the order does not matter: $(A^{-1})^{T} = (A^{T})^{-1}$, so one mark covers both readings. It appears frequently in optimization, statistics and numerical writing, where the combination is common enough to deserve its own abbreviation.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a non-square matrix have an inverse?",
    answer: "Not a two-sided one. For an $m \\times n$ matrix with $m \\neq n$, $\\text{rank}(A) \\le \\min(m, n)$, so one of the two products, $m \\times m$ or $n \\times n$, has rank too low to be an identity. What can exist is a one-sided inverse: a left inverse when the columns are independent (full column rank), or a right inverse when the rows are (full row rank).",
    sectionId: "1"
  },
  obj5: {
    question: "Is $(A + B)^{-1}$ equal to $A^{-1} + B^{-1}$?",
    answer: "No, and there is no general formula for the inverse of a sum. With $A = B = I$, $(A + B)^{-1} = (2I)^{-1} = \\frac{1}{2}I$, while $A^{-1} + B^{-1} = 2I$. The sum need not even be invertible when both terms are: $A = I$ and $B = -I$ are invertible, but $A + B = O$ has no inverse at all.",
    sectionId: "9"
  },
  obj6: {
    question: "Is a randomly chosen matrix invertible?",
    answer: "Almost surely, if the entries are drawn at random from an interval of real numbers: the probability is $1$. The singular matrices are exactly those with $\\det(A) = 0$, a single equation that cuts out a surface with no volume in the space of entries. With entries restricted to $0$ and $1$ the odds change sharply: only $6$ of the $16$ such $2 \\times 2$ matrices are invertible.",
    sectionId: "3"
  },
  obj7: {
    question: "Why is the Hilbert matrix so hard to invert on a computer?",
    answer: "Because its inverse has enormous entries. The Hilbert matrix has entries $\\frac{1}{i + j - 1}$, and its inverse is made entirely of whole numbers; for the $10 \\times 10$ case the largest is $3{,}480{,}673{,}996{,}800$. Rounding errors in the stored fractions get multiplied by numbers that large, so arithmetic carrying about 16 digits can lose about 13 of them.",
    sectionId: "10"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Inverse of a Matrix",
    "description": "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix/inverse",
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
      "name": "Inverse of a Matrix"
    },
    "teaches": [
      "Definition and uniqueness of the matrix inverse",
      "The 2×2 inverse formula with worked examples",
      "The invertible matrix theorem and equivalent conditions",
      "Computing inverses by row reduction and adjugate formula",
      "Properties of the inverse including product reversal",
      "When to use the inverse versus direct system solving"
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
        "name": "Matrices",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Inverse of a Matrix",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix/inverse"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mgInverseRecipe = {
    kind: 'recipe',
    svgTitle: 'The 2 by 2 inverse: swap the diagonal, negate the off-diagonal, divide by the determinant',
    caption: 'only possible when ad \u2212 bc \u2260 0',
  };

  const conceptIntroFigures = {
    productTable: ciProductTable,
  };

  const demoUnits = {
    rowreduce: demoUnitFrame({
      svg: inverseDiagrams.done,
      caption: 'The identity reached on the left, the inverse on the right',
      text: 'The same row operations were applied to both halves throughout. By the time the left block has become the identity, the right block has recorded everything that was done to get there &#8212; and that record is the inverse. A matrix that cannot reach the identity has no inverse to record. Step through the operations on the',
      href: '/linear-algebra/visual-tools/matrix-inverse',
      linkText: 'matrix inverse visualizer',
    }),
    adjugate: demoUnitFrame({
      svg: inverseDiagrams.cofactor,
      caption: 'Cofactors assembled before transposing and dividing',
      text: 'Each position is being filled with the signed determinant of the matrix left when its row and column are deleted. Transposing this array and dividing by the determinant gives the inverse, which shows plainly where the failure lives: a zero determinant makes the final division impossible no matter how well the cofactors came out. Follow the full route on the',
      href: '/linear-algebra/visual-tools/matrix-inverse',
      linkText: 'matrix inverse visualizer',
    }),
    inverseRecipe: demoUnitFrame({
      svg: renderMatrixGridV2(mgInverseRecipe),
      caption: 'The 2 &#215; 2 recipe',
      text: 'Follow the colours across the arrow. The amber entries a and d trade corners; the blue entries b and c stay where they are but change sign; and the whole matrix is scaled by 1/(ad &#8722; bc). Multiply the result by A and every product collapses to the identity &#8212; which is also why the recipe fails the moment ad &#8722; bc is zero: there is nothing to divide by.',
    }),
  };

  const inverse2x2Strip = {
    operation: 'inverse',
    A: [[3, 1], [5, 2]],
    intro: 'Swap the diagonal, negate the off-diagonal, divide by the determinant. Here det = 1, so every entry of the inverse is an integer.',
  };

  // DecisionMaker + DecisionWalker (obj11): inverse-method-decision
  const inverseMethodDecision = {
    header: {
      kicker: 'computing the inverse',
      title: 'Which method for the inverse?',
      lede: 'Ask first whether the inverse itself is needed; most practical work stops there.',
    },
    first: [{ label: 'Exists only if', text: 'det(A) ≠ 0. Every method below assumes an invertible matrix.' }],
    start: 'only',
    nodes: {
      only: { question: 'Only the solution of Ax = b needed?', hint: 'not the matrix A⁻¹ itself', answers: [
        { label: 'yes', to: 'solve' },
        { label: 'no', to: 'small' },
      ] },
      small: { question: 'Is A a 2 × 2 matrix?', answers: [
        { label: 'yes', to: 'formula' },
        { label: 'no', to: 'symbolic' },
      ] },
      symbolic: { question: 'Are the entries symbolic?', hint: 'letters or parameters, not numbers', answers: [
        { label: 'yes', to: 'adjugate' },
        { label: 'no', to: 'rowred' },
      ] },
    },
    outcomes: {
      solve: { title: 'Solve Ax = b directly', action: 'Gaussian elimination, about ⅔n³ operations; the LU factors can be reused', link: { label: 'When not to compute the inverse', href: '/linear-algebra/matrix/inverse#10' } },
      formula: { title: 'Swap-and-negate formula', action: 'swap the diagonal entries, negate the off-diagonal ones, divide by ad − bc', link: { label: 'The 2×2 formula', href: '/linear-algebra/matrix/inverse#2' } },
      adjugate: { title: 'Adjugate formula', action: 'A⁻¹ = adj(A) / det(A): n² cofactors, each an (n − 1) determinant', link: { label: 'Via the adjugate', href: '/linear-algebra/matrix/inverse#5' } },
      rowred: { title: 'Row reduction of [A | I]', action: 'reduce to [I | A⁻¹], about 2n³ operations; a singular A shows up during the reduction', link: { label: 'By row reduction', href: '/linear-algebra/matrix/inverse#4' } },
    },
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-determinant-factor', name: `Dropping the determinant factor`, errorAt: 1,
        what: `In the $2 \\times 2$ formula, the swap and the sign changes are the visible part of the work, and the division by $ad - bc$ is left out. The result is $\\det(A)$ times the inverse, not the inverse.`,
        wrong: [`For $A = \\begin{pmatrix} 4 & 7 \\\\ 2 & 6 \\end{pmatrix}$,`, `Swap the diagonal entries and negate the off-diagonal ones:
$$A^{-1} = \\begin{pmatrix} 6 & -7 \\\\ -2 & 4 \\end{pmatrix}$$`],
        right: [`For $A = \\begin{pmatrix} 4 & 7 \\\\ 2 & 6 \\end{pmatrix}$,`, `$\\det(A) = 4 \\cdot 6 - 7 \\cdot 2 = 10$, so
$$A^{-1} = \\frac{1}{10}\\begin{pmatrix} 6 & -7 \\\\ -2 & 4 \\end{pmatrix}$$
$$= \\begin{pmatrix} 0.6 & -0.7 \\\\ -0.2 & 0.4 \\end{pmatrix}$$`],
        why: `Many practice matrices, including the worked examples in section $2$, have determinant $1$, where the division changes nothing and is easy to forget.`,
        check: `Multiply $A$ by the answer. The wrong form gives $\\begin{pmatrix} 10 & 0 \\\\ 0 & 10 \\end{pmatrix} = 10I$; the right form gives $I$.` },
      { id: 'stopping-at-echelon-form', name: `Stopping at echelon form`, errorAt: 0,
        what: `Row reduction of $[A \\mid I]$ has two stages: clearing the entries below the diagonal, then clearing the entries above it. After the first stage the left half is triangular and looks finished, and the right half is read off as the inverse.`,
        wrong: [`For the matrix $A$ of section $4$, stop when the left half is $\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$ and take
$$A^{-1} = \\begin{pmatrix} 1 & 0 & 0 \\\\ -2 & 1 & 0 \\\\ 1 & -1 & 1 \\end{pmatrix}$$`],
        right: [`Continue upward. Subtract row $3$ from rows $2$ and $1$, then subtract $2$ times row $2$ from row $1$. The left half becomes $I$, and
$$A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$$`],
        why: `When Gaussian elimination is used to solve a system, it stops at echelon form and finishes with back-substitution, and that habit carries over to the inverse.`,
        check: `The left half must be exactly $I$ before the right half is read. Multiplying also catches it: $A$ times the wrong form is $\\begin{pmatrix} -2 & 1 & 1 \\\\ -5 & 2 & 3 \\\\ -2 & 0 & 3 \\end{pmatrix}$, while $A$ times the right form is $I$.` },
      { id: 'forgetting-to-transpose-the-cofactors', name: `Forgetting to transpose the cofactors`, errorAt: 1,
        what: `The adjugate formula needs two steps once the cofactors are known: transpose the cofactor matrix, then divide by the determinant. The transpose is skipped, and the cofactor matrix itself is divided by $\\det(A)$.`,
        wrong: [`For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$,`, `The cofactors are $C_{11} = 2$, $C_{12} = -5$, $C_{21} = -1$, $C_{22} = 3$, and $\\det(A) = 1$, so
$$A^{-1} = \\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$$`],
        right: [`For $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$,`, `Transpose first, so $\\operatorname{adj}(A) = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$, and
$$A^{-1} = \\frac{1}{1}\\operatorname{adj}(A) = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$$`],
        why: `The cofactor $C_{ij}$ is computed for position $(i, j)$, and it feels natural to leave it there. For a symmetric matrix the transpose changes nothing, so the slip goes unnoticed in such examples.`,
        check: `Multiply $A$ by the answer. The wrong form gives $\\begin{pmatrix} 5 & -12 \\\\ 8 & -19 \\end{pmatrix}$, the right form gives $I$. For a $2 \\times 2$ matrix, the result must also agree with the swap-and-negate formula.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'find', name: 'Finding the inverse', sub: 'What the inverse is, when it exists, and three ways to compute it.', pairs: [
        [{ formula: '$AA^{-1} = A^{-1}A = I$', text: 'Both products must give the identity; only a square matrix can have an inverse, and then exactly one, as [the definition](!#1) shows.' },
         { formula: '$\\det(A) \\neq 0$', text: 'The quickest of the equivalent tests in [the invertible matrix theorem](!#3); rank $n$, independent columns and a null space of only $\\mathbf{0}$ say the same thing.' }],
        [{ formula: '$\\displaystyle \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$', text: 'Swap the diagonal entries, negate the other two and divide by $ad - bc$, which must not be zero; see [the swap-and-negate formula](!#2).' },
         { formula: '$\\displaystyle A^{-1} = \\frac{1}{\\det(A)}\\, \\operatorname{adj}(A)$', text: 'The adjugate is the transposed cofactor matrix; the formula is exact for any size but costly, as [the adjugate method](!#5) explains.' }],
        [{ formula: '$[A \\mid I] \\xrightarrow{\\text{row ops}} [I \\mid A^{-1}]$', text: 'Reduce the left half to $I$ and the right half becomes $A^{-1}$; a row of zeros on the left means there is no inverse ([row reduction](!#4)).' }, ''],
      ] },
      { id: 'rules', name: 'Rules for the inverse', sub: 'How the inverse behaves with products, transposes, scalars, powers and determinants.', pairs: [
        [{ formula: '$(A^{-1})^{-1} = A$', text: 'Inverting twice gives back the original matrix, from [the properties](!#6).' },
         { formula: '$(AB)^{-1} = B^{-1} A^{-1}$', text: 'The order reverses: the matrix applied last is the first one undone, as [properties of the inverse](!#6) explains.' }],
        [{ formula: '$(A^T)^{-1} = (A^{-1})^T$', text: 'Transposing and inverting can be done in either order ([properties of the inverse](!#6)).' },
         { formula: '$\\displaystyle (cA)^{-1} = \\frac{1}{c}\\, A^{-1}$', text: 'A nonzero scalar comes out as its reciprocal, from [the same section](!#6).' }],
        [{ formula: '$(A^k)^{-1} = A^{-k}$', text: 'The inverse of a power equals the same power of $A^{-1}$, as [the properties](!#6) note.' },
         { formula: '$\\displaystyle \\det(A^{-1}) = \\frac{1}{\\det(A)}$', text: 'It follows from $\\det(A)\\det(A^{-1}) = \\det(I) = 1$, shown in [properties of the inverse](!#6).' }],
      ] },
      { id: 'use', name: 'Systems and special matrices', sub: 'Where the inverse is put to work or comes ready-made.', pairs: [
        [{ formula: '$A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}$', text: 'The unique solution of an invertible system; elimination usually reaches it more cheaply, as [solving systems with the inverse](!#7) explains.' }, ''],
        [{ formula: '$D = \\text{diag}(d_1, \\dots, d_n) \\Rightarrow D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$', text: 'A diagonal matrix with no zero on its diagonal is inverted entry by entry, from [special matrix types](!#8).' },
         { formula: '$Q^{-1} = Q^T$', text: 'An orthogonal matrix is inverted by transposing it, at no cost ([inverses of special matrix types](!#8)).' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Why the inverse of a product reverses the order" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(AB)^{-1} = B^{-1} A^{-1}$' },
    steps: [
      { math: '$B^{-1}A^{-1}(AB)\\mathbf{x} = B^{-1}(A^{-1}A)B\\mathbf{x}$', tag: 'regroup', why: 'Matrix multiplication is associative' },
      { math: '$= B^{-1}B\\mathbf{x}$', tag: 'key step', key: true, why: '$A$ acted second, so it is removed first: $A^{-1}A = I$' },
      { math: '$= \\mathbf{x}$', tag: 'cancel', why: 'Then $B$ is removed: $B^{-1}B = I$' },
    ],
    conclusion: { text: '$B^{-1}A^{-1}$ undoes $AB$, so $(AB)^{-1} = B^{-1} A^{-1}$' },
  };

  // ProofSteps 2026-11-08: "Determinant of the inverse" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\det(A^{-1}) = \\frac{1}{\\det(A)}$' },
    steps: [
      { math: '$\\det(A)\\det(A^{-1}) = \\det(AA^{-1})$', tag: 'key step', key: true, why: 'The multiplicative property of the determinant' },
      { math: '$= \\det(I)$', tag: 'inverse', why: '$AA^{-1} = I$' },
      { math: '$= 1$', tag: 'identity', why: 'The identity matrix has determinant $1$' },
    ],
    conclusion: { text: '$\\det(A^{-1}) = \\frac{1}{\\det(A)}$' },
  };

  // Procedure rollout 2026-11-14: The inverse by row reduction, step by step (obj4).
  const inverseRowReductionSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $3 \\times 3$ matrix $A$ of the worked example',
      rows: [
        { step: 'Form the augmented matrix $[A \\mid I]$', example: '$3 \\times 6$' },
        { step: 'Clear the entries below the pivots', example: '$R_2 - 2R_1$, $R_3 - R_1$, then $R_3 - R_2$' },
        { step: 'Clear the entries above the pivots', stepSub: 'The left half has to reach $I$', example: '$R_2 - R_3$, $R_1 - R_3$, then $R_1 - 2R_2$' },
        { step: 'Read $A^{-1}$ from the right half', example: '$\\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$' },
      ],
    },
  };

  // RowOperationTrace 2026-11-14: The reduction, row operation by row operation (obj4).
  const inverseRowReductionTrace = {
    goal: 'Reduce $[A \\mid I]$ until the left half is the identity.',
    reading: 'The left half is $I$, so the right half is $A^{-1}$: its rows are $(6, -3, 1)$, $(-3, 2, -1)$ and $(1, -1, 1)$.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 2, 1, 1, 0, 0], [2, 5, 3, 0, 1, 0], [1, 3, 3, 0, 0, 1]], pivots: [[0, 0]], augmentedAfterCol: 2,
        why: 'The matrix $A$ with the identity attached.' },
      { id: 's1', label: 'Below pivot 1', matrix: [[1, 2, 1, 1, 0, 0], [0, 1, 1, -2, 1, 0], [0, 1, 2, -1, 0, 1]], pivots: [[0, 0], [1, 1]], augmentedAfterCol: 2,
        changed: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 5]],
        operation: ['R2 − 2·R1', 'R3 − R1'], why: 'Clears the entries below the first pivot.' },
      { id: 's2', label: 'Below pivot 2', matrix: [[1, 2, 1, 1, 0, 0], [0, 1, 1, -2, 1, 0], [0, 0, 1, 1, -1, 1]], pivots: [[0, 0], [1, 1], [2, 2]], augmentedAfterCol: 2,
        changed: [[2, 1], [2, 2], [2, 3], [2, 4]],
        operation: 'R3 − R2', why: 'The left half is now triangular, which is not yet the identity.' },
      { id: 's3', label: 'Above pivot 3', matrix: [[1, 2, 0, 0, 1, -1], [0, 1, 0, -3, 2, -1], [0, 0, 1, 1, -1, 1]], pivots: [[0, 0], [1, 1], [2, 2]], augmentedAfterCol: 2,
        changed: [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5]],
        operation: ['R2 − R3', 'R1 − R3'], why: 'Clears the entries above the third pivot.' },
      { id: 's4', label: 'Above pivot 2', matrix: [[1, 0, 0, 6, -3, 1], [0, 1, 0, -3, 2, -1], [0, 0, 1, 1, -1, 1]], pivots: [[0, 0], [1, 1], [2, 2]], augmentedAfterCol: 2,
        changed: [[0, 1], [0, 3], [0, 4], [0, 5]],
        operation: 'R1 − 2·R2', why: 'Clears the entry above the second pivot. The left half is the identity.', final: true },
    ],
  };

  return {
  props: {
    pageFacts,
    pageRules,
    pageTheorems,
    inverseRowReductionTrace,
    inverseRowReductionSteps,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    inverseMethodDecision,
    inverse2x2Strip,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    invertibilityRing,
      inverseProperties,
    specialInverses,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Inverse Matrix: Formula & Computation | Learn Math Class",
      description: "Learn how to find the inverse of a matrix — 2×2 formula, row reduction method, adjugate approach, invertibility conditions, properties, and when to avoid computing the inverse.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix/inverse",
      name: "Inverse of a Matrix"
    },
  }
}
   }


// Picture components the theorem tabs of this page may use.
const THEOREM_COMPONENTS = { InverseRoutes, InverseTwice, RowEquivalence, ReducesToIdentity, ConditionMap, CancelFactor, MatrixSteps }

export default function MatrixInversePage({ pageFacts, pageRules, pageTheorems, inverseRowReductionTrace, inverseRowReductionSteps, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,inverseMethodDecision, inverse2x2Strip, seoData, sectionsContent, introContent, invertibilityRing, inverseProperties, specialInverses, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `With numbers, an equation like 3x = 6 is undone by dividing — or, the same thing, multiplying by 1/3.`,
        content: [
          `The number $\\frac{1}{3}$ cancels $3$ because $\\frac{1}{3} \\cdot 3 = 1$, and multiplying by $1$ changes nothing. That is all "dividing by 3" means.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `With matrices there is no division: A x = b cannot be "solved" by writing x = b / A.`,
        content: [
          `Take $A$ with rows $(3, 1)$ and $(5, 2)$. There is no rule for dividing by a matrix, so the move that settles $3x = 6$ is not available. The question becomes: is there a matrix that does for $A$ what $\\frac{1}{3}$ does for $3$?`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [inverse](!/linear-algebra/definitions#inverse_matrix) of a square matrix $A$ is a matrix $A^{-1}$ whose product with $A$, in either order, is the identity matrix $I$ — the matrix version of $\\frac{1}{3} \\cdot 3 = 1$.`,
        formula: [
          `For a square matrix $A$ of order $n$, the inverse — if it exists — is the unique matrix $A^{-1}$ satisfying`,
          `@academic[formula_callout:inverse_definition|Inverse Definition|$$AA^{-1} = A^{-1}A = I$$]@
@academic[formulas_link:/linear-algebra/formulas#inverse_definition]@`,
        ],
        footer: `So for $A$ with rows $(3, 1)$, $(5, 2)$, the inverse is the matrix with rows $(2, -1)$, $(-5, 3)$; then $A\\mathbf{x} = \\mathbf{b}$ is solved by $\\mathbf{x} = A^{-1}\\mathbf{b}$.`,
      },
      {
        id: 'kind',
        lead: `The inverse is another matrix of the same size, and there is at most one of it.`,
        content: [
          ciTable('productTable'),
          `Both products must equal the identity. A matrix possessing an inverse is called invertible or nonsingular. A matrix with no inverse is called singular.`,
          `Uniqueness follows from a short argument. Suppose both $B$ and $C$ satisfy $AB = I$ and $CA = I$. Then $B = IB = (CA)B = C(AB) = CI = C$, so $B$ and $C$ must be the same matrix. This means a matrix either has no inverse or has exactly one.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost for ordinary numbers: a 1 × 1 matrix (a) has inverse (1/a).`,
        content: [
          `The identity of size $1$ is $(1)$, and $(a)(\\frac{1}{a}) = (1)$ — the old reciprocal, written in brackets. Matrix inverses extend reciprocals; they do not replace them.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is lost: many nonzero matrices have no inverse, and only square matrices can have one.`,
        content: [
          `Every nonzero number has a reciprocal, but the matrix with rows $(1, 2)$ and $(2, 4)$ is not zero and still has no inverse — its second row is a multiple of the first. Which matrices are invertible is settled in [when does the inverse exist](!/linear-algebra/matrix/inverse#3).`,
          `@academic[fact,id:inverse-square-only:Only a square matrix can have an inverse
An inverse must give $AB = I$ and $BA = I$. If $A$ is $m \\times n$ with $m < n$, then $BA$ is $n \\times n$ but its rank is at most $m$, so it cannot be $I_n$. The same argument works for $m > n$ with $AB$.
---
builton: Inverse matrix | /linear-algebra/definitions#inverse_matrix
builton: Rank | /linear-algebra/definitions#rank
similar: $I$ is its own inverse | #identity-self-inverse
summary: For a non-square $A$, one of $AB$ and $BA$ has rank too low to be an identity.]@

One-sided inverses (left or right) can exist for rectangular matrices with full column or full row [rank](!/linear-algebra/matrix/rank), but the two-sided inverse is a strictly square concept.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the 2 × 2 formula, when the inverse exists, computing it by row reduction or the adjugate, its properties, and solving systems with it.`,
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
            sheet={laMatrixNotationSheet}
            current={'/linear-algebra/matrix/inverse'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-inverseRecipe'} dangerouslySetInnerHTML={{ __html: demoUnits.inverseRecipe }} />,
          `Three moves and one division: the 2 × 2 inverse is the one case simple enough to carry out by eye.`,
          <DiagramFrameV2
            key={'obj2-diagram'}
            id="inverse-2x2-strip"
            title="The 2×2 inverse, one example"
            source="/linear-algebra/matrix/inverse"
          >
            <MatrixOperation data={inverse2x2Strip} theme="navy" variant="strip" />
          </DiagramFrameV2>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the inverse of a 2×2 matrix](!/linear-algebra/matrix/methods/inverse-2x2) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-invertible-matrix-theorem'} id="invertible-matrix-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentPower,
          <DiagramFrame
            key={'obj3-diagram'}
            id="invertibility-equivalence"
            title="The invertibility equivalence"
            source="/linear-algebra/matrix/inverse"
            formats={['png', 'pdf', 'svg']}
          >
            <EquivalenceRing data={invertibilityRing} theme="navy" variant="ring" />
          </DiagramFrame>,
          `@academic[punchline:All thirteen conditions are one fact seen from different sides: $A$ sends no nonzero vector to $\\mathbf{0}$.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-row-equivalence-invertible-factor'} id="row-equivalence-invertible-factor" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentWorked,
          <DiagramFrame
            key={'obj4-row-trace'}
            id="inverse-row-reduction-trace"
            title="The reduction, row operation by row operation"
            source="/linear-algebra/matrix/inverse"
            before={"The worked example with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={inverseRowReductionTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-procedure'}
            id="inverse-row-reduction-steps"
            title="The inverse by row reduction, step by step"
            source="/linear-algebra/matrix/inverse"
            before={"The algorithm on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={inverseRowReductionSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-rowreduce'} dangerouslySetInnerHTML={{ __html: demoUnits.rowreduce }} />,
          `For anything larger than 3×3 this is the method that is actually used; the adjugate route below is for understanding rather than for computing.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find an inverse by Gauss-Jordan elimination](!/linear-algebra/matrix/methods/inverse-gauss-jordan) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-adjugate'} dangerouslySetInnerHTML={{ __html: demoUnits.adjugate }} />,
          `The formula is exact and completely impractical beyond small matrices, since the number of cofactors grows faster than any gain in clarity.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find an inverse with the adjugate](!/linear-algebra/matrix/methods/inverse-adjugate) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-inverse-properties'} id="inverse-of-inverse-transpose-scalar" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentReverse,
          <Theorem key={'thm-inverse-of-product'} id="inverse-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterProduct,
          <DiagramFrame
            key={'proof-steps-inverse-of-product-proof'}
            id="inverse-of-product-proof"
            title="Why the inverse of a product reverses the order"
            source="/linear-algebra/matrix/inverse"
            related={false}
            before={"The check above, one equality per line."}
            after={"The factors cancel from the inside out, which is why the one applied last has to be undone first."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
          <DiagramFrame
            key={'proof-steps-inverse-determinant-proof'}
            id="inverse-determinant-proof"
            title="Determinant of the inverse"
            source="/linear-algebra/matrix/inverse"
            related={false}
            before={"The chain above, one equality per line."}
            after={"The product rule for determinants does the work; the rest is the definition of the inverse."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj6-diagram'}
            id="inverse-properties"
            title="Properties of the inverse"
            source="/linear-algebra/matrix/inverse"
          >
            <PropertyLawCard data={inverseProperties} theme="navy" />
          </DiagramFrame>,
          `@academic[punchline:The inverse follows the rules of reciprocals except that order matters: to undo a product, undo the last factor first.]@`,
        ]
    },
    {
        id:'cancellation',
        title:sectionsContent.objCancel.title,
        link:sectionsContent.objCancel.link,
        content:[
          sectionsContent.objCancel.content,
          <Theorem key={'thm-cancellation-invertible'} id="cancellation-invertible" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.objCancel.contentEquations,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a system with the inverse matrix](!/linear-algebra/linear-systems/methods/inverse-matrix-method) →@`,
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
            id="special-inverses"
            title="When structure makes the inverse cheap"
            source="/linear-algebra/matrix/inverse"
          >
            <ObjectTypeProfile data={specialInverses} theme="navy" variant="stack" />
          </DiagramFrame>,
          `Two patterns run down the table and both are worth naming. The invertibility condition is local in every row but the last — a diagonal entry, a block, never a determinant — so whether the inverse exists can be settled by inspection. And the inverse always belongs to the same family as the original, which means these routes compose: the inverse of a product of triangular matrices is triangular, and nothing has to be recomputed from scratch.`,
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
            id="matrix-inverse-formula-summary"
            title="Inverse matrix formulas"
            source="/linear-algebra/matrix/inverse"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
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
            key={'feature-matrix-inverse-common-errors-matrix'}
            id="inverse-common-errors-matrix"
            title="Common Errors"
            source="/linear-algebra/matrix/inverse"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="matrix-inverse-pitfalls"
            title="Common pitfalls with the inverse"
            source="/linear-algebra/matrix/inverse"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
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
            key={'feature-matrix-inverse-methods-computing-inverse-matrix'}
            id="inverse-methods-computing-inverse-matrix"
            title="Methods of Computing the Inverse"
            source="/linear-algebra/matrix/inverse"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          `The table compares the four methods by cost. The map below puts them in the order to ask about them, starting with whether the inverse is needed at all.`,
          <DiagramFrame
            key={'obj11-decision'}
            id="inverse-method-decision"
            title="Which method for the inverse?"
            source="/linear-algebra/matrix/inverse"
          >
            <DecisionBox data={inverseMethodDecision} />
          </DiagramFrame>,
          `The first exit is the one numerical work takes most often. Computing $A^{-1}$ from scratch costs about three times as much as solving the system once, so the other three routes are for when the matrix $A^{-1}$ itself is the goal. [When not to compute the inverse](!#10) goes through the cost in detail.`,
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
        title:`Matrix Inverse FAQ`,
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

]

  // Facts section goes right before the FAQ, in the side menu too.
  const pageSections = withFactsSection(withRulesSection(genericSections, pageRules), pageFacts)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse of a Matrix</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={pageSections}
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
   <Sections sections={pageSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}