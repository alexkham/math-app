
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj7 comparison, obj8 summary capstone)
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//  const keyWords = [
//   "cofactors",
//   "minors determinant",
//   "Laplace expansion",
//   "cofactor expansion",
//   "adjugate matrix",
//   "cofactor matrix",
//   "determinant expansion",
//   "signed minor",
//   "checkerboard sign pattern",
//   "classical adjoint",
//   "expand along row",
//   "expand along column",
//   "adjugate inverse formula",
//   "matrix minor"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj2 — aggregation: minors and cofactors for the running 3×3 example,
// // with the sign factor (-1)^(i+j) made explicit so the contrast is scannable.
// const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Position (i, j)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Minor M<sub>ij</sub></th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Sign (−1)<sup>i+j</sup></th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Cofactor C<sub>ij</sub></th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">20</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">20</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−8</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−12</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−12</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">29</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−29</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−18</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">18</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(3, 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−13</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−13</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(3, 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">(3, 3)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">6</td>
//       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold;">+</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">6</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — comparison/data: cofactor expansion vs row reduction by matrix size
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison} text-align: center;">Matrix size n</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Cofactor expansion ≈ n!</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Row reduction ≈ (2/3)n³</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Ratio</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">24</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 43</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">cofactor faster</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">120</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 83</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 1.4×</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">10</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 3.6 million</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 670</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 5400×</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">20</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 2.4 × 10<sup>18</sup></td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 5,300</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 5 × 10<sup>14</sup>×</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — summary capstone: the minor → cofactor → cofactor matrix → adjugate chain
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Object</th>
//       <th style="${tableHeaders.summary}">Definition</th>
//       <th style="${tableHeaders.summary}">Shape</th>
//       <th style="${tableHeaders.summary}">Role in the chain</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Minor M<sub>ij</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">determinant of the (n−1) × (n−1) submatrix left after deleting row i and column j</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unsigned building block</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cofactor C<sub>ij</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C<sub>ij</sub> = (−1)<sup>i+j</sup> M<sub>ij</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signed minor; coefficient in the Laplace expansion</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Laplace expansion</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = Σ<sub>j</sub> a<sub>ij</sub> C<sub>ij</sub> (any fixed row i) = Σ<sub>i</sub> a<sub>ij</sub> C<sub>ij</sub> (any fixed column j)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how cofactors compute det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cofactor matrix cof(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix whose (i, j) entry is C<sub>ij</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × n matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">collects every cofactor in one matrix</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate adj(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adj(A) = cof(A)<sup>T</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × n matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">satisfies A · adj(A) = det(A) · I</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inverse formula</td>
//       <td style="padding: 12px 15px; color: #34495e;">A<sup>−1</sup> = adj(A) / det(A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">n × n matrix</td>
//       <td style="padding: 12px 15px; color: #34495e;">valid when det(A) ≠ 0; end of the chain</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Minors`,
// //     content: `Given an $n \\times n$ matrix $A$, the $(i,j)$ minor $M_{ij}$ is the determinant of the $(n-1) \\times (n-1)$ submatrix that remains after removing row $i$ and column $j$. The minor is itself a determinant — a number, not a matrix.

// // For a $3 \\times 3$ matrix

// // $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// // there are nine minors, one for each entry. Deleting row $1$ and column $1$ leaves $\\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$, so $M_{11} = 3 \\cdot 6 - (-2) \\cdot 1 = 20$. Deleting row $1$ and column $2$ leaves $\\begin{pmatrix} 0 & -2 \\\\ 4 & 6 \\end{pmatrix}$, so $M_{12} = 0 \\cdot 6 - (-2) \\cdot 4 = 8$. Deleting row $1$ and column $3$ leaves $\\begin{pmatrix} 0 & 3 \\\\ 4 & 1 \\end{pmatrix}$, so $M_{13} = 0 \\cdot 1 - 3 \\cdot 4 = -12$.

// // Continuing this way produces all nine values:

// // $$M_{21} = 5 \\cdot 6 - 1 \\cdot 1 = 29, \\quad M_{22} = 2 \\cdot 6 - 1 \\cdot 4 = 8, \\quad M_{23} = 2 \\cdot 1 - 5 \\cdot 4 = -18$$

// // $$M_{31} = 5 \\cdot (-2) - 1 \\cdot 3 = -13, \\quad M_{32} = 2 \\cdot (-2) - 1 \\cdot 0 = -4, \\quad M_{33} = 2 \\cdot 3 - 5 \\cdot 0 = 6$$

// // For a $4 \\times 4$ matrix, each minor is a $3 \\times 3$ determinant. For a $5 \\times 5$ matrix, each minor is $4 \\times 4$. The recursive chain continues until reaching $1 \\times 1$ sub-determinants, where the minor is simply the lone entry.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Cofactors and the Sign Pattern`,
// //     content: `The cofactor $C_{ij}$ attaches a prescribed sign to the minor:

// // $$C_{ij} = (-1)^{i+j} M_{ij}$$

// // The exponent $i + j$ determines whether the sign is positive or negative. When $i + j$ is even, the cofactor equals the minor; when $i + j$ is odd, the cofactor is the negative of the minor. This produces a checkerboard of signs across the matrix:

// // $$\\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$

// // The pattern always starts with $+$ at position $(1,1)$ and alternates from there. The sign depends entirely on the position — the actual entries of the matrix play no role in determining it.

// // Using the $3 \\times 3$ matrix from the previous section, the cofactors are:

// // $$C_{11} = (+1)(20) = 20, \\quad C_{12} = (-1)(8) = -8, \\quad C_{13} = (+1)(-12) = -12$$

// // $$C_{21} = (-1)(29) = -29, \\quad C_{22} = (+1)(8) = 8, \\quad C_{23} = (-1)(-18) = 18$$

// // $$C_{31} = (+1)(-13) = -13, \\quad C_{32} = (-1)(-4) = 4, \\quad C_{33} = (+1)(6) = 6$$

// // Comparing cofactors to minors, entries at even-sum positions are unchanged while entries at odd-sum positions flip sign.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Laplace Expansion Along a Row`,
// //     content: `The determinant of $A$ can be computed by selecting any row $i$ and summing the products of each entry in that row with its cofactor:

// // $$\\det(A) = \\sum_{j=1}^{n} a_{ij} \\, C_{ij} = \\sum_{j=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$$

// // The remarkable fact is that every row produces the same number. Expanding along row $1$, row $2$, or row $n$ all yield the same determinant. This is not obvious from the formula itself — the proof relies on the algebraic [properties](!/linear-algebra/determinants/properties) of the determinant or on the permutation-based definition.

// // ## Worked Example: 4×4 Matrix

// // $$A = \\begin{pmatrix} 1 & 3 & 0 & 2 \\\\ -1 & 0 & 2 & 1 \\\\ 0 & 4 & -1 & 3 \\\\ 2 & 1 & 0 & -2 \\end{pmatrix}$$

// // Expanding along row $1$:

// // $$\\det(A) = 1 \\cdot C_{11} + 3 \\cdot C_{12} + 0 \\cdot C_{13} + 2 \\cdot C_{14}$$

// // The zero entry at position $(1,3)$ eliminates one $3 \\times 3$ determinant entirely. The three remaining cofactors require expanding the sub-determinants:

// // $$M_{11} = \\det\\begin{pmatrix} 0 & 2 & 1 \\\\ 4 & -1 & 3 \\\\ 1 & 0 & -2 \\end{pmatrix} = 0(2 - 0) - 2(-8 - 3) + 1(0 + 1) = 0 + 22 + 1 = 23$$

// // $$M_{12} = \\det\\begin{pmatrix} -1 & 2 & 1 \\\\ 0 & -1 & 3 \\\\ 2 & 0 & -2 \\end{pmatrix} = -1(2 - 0) - 2(0 - 6) + 1(0 + 2) = -2 + 12 + 2 = 12$$

// // $$M_{14} = \\det\\begin{pmatrix} -1 & 0 & 2 \\\\ 0 & 4 & -1 \\\\ 2 & 1 & 0 \\end{pmatrix} = -1(0 + 1) - 0(0 + 2) + 2(0 - 8) = -1 + 0 - 16 = -17$$

// // Applying the signs: $C_{11} = +23$, $C_{12} = -12$, $C_{14} = +(-17) = -17$. The determinant is

// // $$\\det(A) = 1(23) + 3(-12) + 0 + 2(-17) = 23 - 36 - 34 = -47$$

// // ## Verification via a Different Row

// // Expanding the same matrix along row $3$ (which has a zero in the first position) would produce the same value $-47$, confirming that the choice of row is purely a matter of computational convenience.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Laplace Expansion Along a Column`,
// //     content: `The expansion formula works identically along columns. Fixing column $j$:

// // $$\\det(A) = \\sum_{i=1}^{n} a_{ij} \\, C_{ij} = \\sum_{i=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$$

// // That column expansion gives the same result as row expansion follows from [transpose invariance](!/linear-algebra/determinants/properties): since $\\det(A^T) = \\det(A)$, expanding $A$ along column $j$ is the same as expanding $A^T$ along row $j$.

// // The practical consequence is that before starting any cofactor expansion, the first step should be to scan the matrix for the row or column containing the most zeros. Each zero entry eliminates an entire sub-determinant from the sum.

// // ## Worked Example

// // $$B = \\begin{pmatrix} 3 & 0 & 0 \\\\ 1 & -2 & 5 \\\\ 4 & 0 & 7 \\end{pmatrix}$$

// // Column $2$ has two zeros. Expanding along column $2$:

// // $$\\det(B) = 0 \\cdot C_{12} + (-2) \\cdot C_{22} + 0 \\cdot C_{32} = (-2) \\cdot C_{22}$$

// // The minor $M_{22}$ is the $2 \\times 2$ determinant from deleting row $2$ and column $2$:

// // $$M_{22} = \\det\\begin{pmatrix} 3 & 0 \\\\ 4 & 7 \\end{pmatrix} = 21$$

// // Since $C_{22} = (-1)^{2+2}(21) = 21$, we get $\\det(B) = (-2)(21) = -42$.

// // An expansion along row $1$ or column $1$ would require more terms but produce the same result. The column $2$ expansion reduced the work to a single $2 \\times 2$ determinant.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Cofactor Matrix`,
// //     content: `The cofactor matrix of $A$, sometimes written $\\text{cof}(A)$, is the $n \\times n$ matrix whose $(i,j)$ entry is the cofactor $C_{ij}$. It is not the matrix of minors — the sign factors $(-1)^{i+j}$ are already incorporated.

// // For the $3 \\times 3$ matrix used earlier,

// // $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// // the cofactor matrix is

// // $$\\text{cof}(A) = \\begin{pmatrix} 20 & -8 & -12 \\\\ -29 & 8 & 18 \\\\ -13 & 4 & 6 \\end{pmatrix}$$

// // where each entry was computed in the earlier sections. As a check, the Laplace expansion along row $1$ should give $\\det(A) = 2(20) + 5(-8) + 1(-12) = 40 - 40 - 12 = -12$. Along row $2$: $0(-29) + 3(8) + (-2)(18) = 0 + 24 - 36 = -12$. Along row $3$: $4(-13) + 1(4) + 6(6) = -52 + 4 + 36 = -12$. All three rows agree.

// // The cofactor matrix encodes every possible cofactor expansion simultaneously — each row of $\\text{cof}(A)$ contains the cofactors needed for expansion along the corresponding row of $A$, and each column contains those needed for column expansion.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Adjugate`,
// //     content: `The adjugate (also called the classical adjoint) of $A$ is the transpose of the cofactor matrix:

// // $$\\operatorname{adj}(A) = \\text{cof}(A)^T$$

// // For the running example:

// // $$\\operatorname{adj}(A) = \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix}$$

// // ## The Fundamental Identity

// // The adjugate satisfies

// // $$A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$$

// // To see why, consider the $(i,k)$ entry of the product $A \\cdot \\operatorname{adj}(A)$. This is $\\sum_{j=1}^{n} a_{ij} \\cdot [\\operatorname{adj}(A)]_{jk} = \\sum_{j=1}^{n} a_{ij} \\, C_{kj}$. When $i = k$, this sum is exactly the Laplace expansion of $\\det(A)$ along row $i$, so the diagonal entries equal $\\det(A)$. When $i \\neq k$, the sum pairs the entries of row $i$ with the cofactors of a different row $k$. This is equivalent to computing the determinant of a matrix with two identical rows (row $i$ appears in both its own position and row $k$'s), which is always zero. So the off-diagonal entries vanish.

// // ## Verification

// // With $\\det(A) = -12$:

// // $$A \\cdot \\operatorname{adj}(A) = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix} \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix} = \\begin{pmatrix} -12 & 0 & 0 \\\\ 0 & -12 & 0 \\\\ 0 & 0 & -12 \\end{pmatrix} = -12 \\, I$$

// // This identity is the foundation of the [adjugate inverse formula](!/linear-algebra/determinants/applications): dividing both sides by $\\det(A)$ gives $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$, valid whenever $\\det(A) \\neq 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Computational Cost`,
// //     content: `Cofactor expansion is a recursive algorithm. Each $n \\times n$ determinant spawns $n$ sub-problems of size $(n-1) \\times (n-1)$. Without any zero entries to prune terms, the total number of multiplications satisfies the recurrence $T(n) = n \\cdot T(n-1)$, which gives $T(n) = O(n!)$.

// // To put this in concrete terms: a $10 \\times 10$ determinant via cofactor expansion requires roughly $10! \\approx 3.6$ million multiplications. A $20 \\times 20$ determinant would require over $2 \\times 10^{18}$ — well beyond the reach of any computer running a naive recursive implementation. Row reduction, by contrast, computes the same determinant in roughly $\\frac{2}{3}n^3$ operations: about $670$ for $n = 10$ and about $5300$ for $n = 20$.

// // This cost difference does not make cofactor expansion useless. For matrices up to $4 \\times 4$, the expansion is fast enough to do by hand and gives the exact symbolic result. For matrices with many zero entries, the effective cost drops dramatically because each zero eliminates an entire recursive branch. In symbolic computation — where entries are polynomials or formal expressions rather than numbers — cofactor expansion preserves structure that row reduction would obscure.

// // The Laplace expansion is best understood as a theoretical instrument. It defines what the determinant is, establishes its algebraic properties, and produces the adjugate and the cofactor structure. For numerical computation on anything larger than a small matrix, the [row-reduction approach](!/linear-algebra/determinants/properties) is the practical choice.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Summary: The Cofactor Construction Chain`,
// //     content: `The objects introduced above — minor, cofactor, cofactor matrix, adjugate — form a single construction chain, each built from the previous one and culminating in the inverse formula. The table below collects each link in the chain alongside its definition, its shape (number or matrix), and the role it plays in connecting one stage to the next.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // formulas-injected: v1 | 2026-06-16 | 7 callouts (obj1 minor_definition prose, obj2 cofactor_definition direct, obj3 laplace_row_expansion direct, obj4 laplace_column_expansion direct, obj5 cofactor_matrix_definition prose, obj6 adjugate_definition direct + adjugate_identity direct)

// const sectionsContent = {
//   obj1: {
//     title: `Minors`,
//     content: `Given an $n \\times n$ matrix $A$, the $(i,j)$ minor $M_{ij}$ is the determinant of the $(n-1) \\times (n-1)$ submatrix that remains after removing row $i$ and column $j$. The minor is itself a determinant — a number, not a matrix.

// Formally:

// @academic[formula_callout:minor_definition|Minor Definition|$$M_{ij} = \\det\\!\\left(A^{(i,j)}\\right)$$]@
// @academic[formulas_link:/linear-algebra/formulas#minor_definition]@

// where $A^{(i,j)}$ denotes the submatrix of $A$ with row $i$ and column $j$ removed.

// For a $3 \\times 3$ matrix

// $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// there are nine minors, one for each entry. Deleting row $1$ and column $1$ leaves $\\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$, so $M_{11} = 3 \\cdot 6 - (-2) \\cdot 1 = 20$. Deleting row $1$ and column $2$ leaves $\\begin{pmatrix} 0 & -2 \\\\ 4 & 6 \\end{pmatrix}$, so $M_{12} = 0 \\cdot 6 - (-2) \\cdot 4 = 8$. Deleting row $1$ and column $3$ leaves $\\begin{pmatrix} 0 & 3 \\\\ 4 & 1 \\end{pmatrix}$, so $M_{13} = 0 \\cdot 1 - 3 \\cdot 4 = -12$.

// Continuing this way produces all nine values:

// $$M_{21} = 5 \\cdot 6 - 1 \\cdot 1 = 29, \\quad M_{22} = 2 \\cdot 6 - 1 \\cdot 4 = 8, \\quad M_{23} = 2 \\cdot 1 - 5 \\cdot 4 = -18$$

// $$M_{31} = 5 \\cdot (-2) - 1 \\cdot 3 = -13, \\quad M_{32} = 2 \\cdot (-2) - 1 \\cdot 0 = -4, \\quad M_{33} = 2 \\cdot 3 - 5 \\cdot 0 = 6$$

// For a $4 \\times 4$ matrix, each minor is a $3 \\times 3$ determinant. For a $5 \\times 5$ matrix, each minor is $4 \\times 4$. The recursive chain continues until reaching $1 \\times 1$ sub-determinants, where the minor is simply the lone entry.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Cofactors and the Sign Pattern`,
//     content: `The cofactor $C_{ij}$ attaches a prescribed sign to the minor:

// @academic[formula_callout:cofactor_definition|Cofactor Definition|$$C_{ij} = (-1)^{i+j} \\, M_{ij}$$]@
// @academic[formulas_link:/linear-algebra/formulas#cofactor_definition]@

// The exponent $i + j$ determines whether the sign is positive or negative. When $i + j$ is even, the cofactor equals the minor; when $i + j$ is odd, the cofactor is the negative of the minor. This produces a checkerboard of signs across the matrix:

// $$\\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$

// The pattern always starts with $+$ at position $(1,1)$ and alternates from there. The sign depends entirely on the position — the actual entries of the matrix play no role in determining it.

// Using the $3 \\times 3$ matrix from the previous section, the cofactors are:

// $$C_{11} = (+1)(20) = 20, \\quad C_{12} = (-1)(8) = -8, \\quad C_{13} = (+1)(-12) = -12$$

// $$C_{21} = (-1)(29) = -29, \\quad C_{22} = (+1)(8) = 8, \\quad C_{23} = (-1)(-18) = 18$$

// $$C_{31} = (+1)(-13) = -13, \\quad C_{32} = (-1)(-4) = 4, \\quad C_{33} = (+1)(6) = 6$$

// Comparing cofactors to minors, entries at even-sum positions are unchanged while entries at odd-sum positions flip sign.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Laplace Expansion Along a Row`,
//     content: `The determinant of $A$ can be computed by selecting any row $i$ and summing the products of each entry in that row with its cofactor:

// @academic[formula_callout:laplace_row_expansion|Laplace Row Expansion|$$\\det(A) = \\sum_{j=1}^{n} a_{ij} \\, C_{ij} \\qquad \\text{for any fixed row } i$$]@
// @academic[formulas_link:/linear-algebra/formulas#laplace_row_expansion]@

// Expanded with the explicit sign factor: $\\det(A) = \\sum_{j=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$.

// The remarkable fact is that every row produces the same number. Expanding along row $1$, row $2$, or row $n$ all yield the same determinant. This is not obvious from the formula itself — the proof relies on the algebraic [properties](!/linear-algebra/determinants/properties) of the determinant or on the permutation-based definition.

// ## Worked Example: 4×4 Matrix

// $$A = \\begin{pmatrix} 1 & 3 & 0 & 2 \\\\ -1 & 0 & 2 & 1 \\\\ 0 & 4 & -1 & 3 \\\\ 2 & 1 & 0 & -2 \\end{pmatrix}$$

// Expanding along row $1$:

// $$\\det(A) = 1 \\cdot C_{11} + 3 \\cdot C_{12} + 0 \\cdot C_{13} + 2 \\cdot C_{14}$$

// The zero entry at position $(1,3)$ eliminates one $3 \\times 3$ determinant entirely. The three remaining cofactors require expanding the sub-determinants:

// $$M_{11} = \\det\\begin{pmatrix} 0 & 2 & 1 \\\\ 4 & -1 & 3 \\\\ 1 & 0 & -2 \\end{pmatrix} = 0(2 - 0) - 2(-8 - 3) + 1(0 + 1) = 0 + 22 + 1 = 23$$

// $$M_{12} = \\det\\begin{pmatrix} -1 & 2 & 1 \\\\ 0 & -1 & 3 \\\\ 2 & 0 & -2 \\end{pmatrix} = -1(2 - 0) - 2(0 - 6) + 1(0 + 2) = -2 + 12 + 2 = 12$$

// $$M_{14} = \\det\\begin{pmatrix} -1 & 0 & 2 \\\\ 0 & 4 & -1 \\\\ 2 & 1 & 0 \\end{pmatrix} = -1(0 + 1) - 0(0 + 2) + 2(0 - 8) = -1 + 0 - 16 = -17$$

// Applying the signs: $C_{11} = +23$, $C_{12} = -12$, $C_{14} = +(-17) = -17$. The determinant is

// $$\\det(A) = 1(23) + 3(-12) + 0 + 2(-17) = 23 - 36 - 34 = -47$$

// ## Verification via a Different Row

// Expanding the same matrix along row $3$ (which has a zero in the first position) would produce the same value $-47$, confirming that the choice of row is purely a matter of computational convenience.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Laplace Expansion Along a Column`,
//     content: `The expansion formula works identically along columns. Fixing column $j$:

// @academic[formula_callout:laplace_column_expansion|Laplace Column Expansion|$$\\det(A) = \\sum_{i=1}^{n} a_{ij} \\, C_{ij} \\qquad \\text{for any fixed column } j$$]@
// @academic[formulas_link:/linear-algebra/formulas#laplace_column_expansion]@

// Expanded with the explicit sign factor: $\\det(A) = \\sum_{i=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$.

// That column expansion gives the same result as row expansion follows from [transpose invariance](!/linear-algebra/determinants/properties): since $\\det(A^T) = \\det(A)$, expanding $A$ along column $j$ is the same as expanding $A^T$ along row $j$.

// The practical consequence is that before starting any cofactor expansion, the first step should be to scan the matrix for the row or column containing the most zeros. Each zero entry eliminates an entire sub-determinant from the sum.

// ## Worked Example

// $$B = \\begin{pmatrix} 3 & 0 & 0 \\\\ 1 & -2 & 5 \\\\ 4 & 0 & 7 \\end{pmatrix}$$

// Column $2$ has two zeros. Expanding along column $2$:

// $$\\det(B) = 0 \\cdot C_{12} + (-2) \\cdot C_{22} + 0 \\cdot C_{32} = (-2) \\cdot C_{22}$$

// The minor $M_{22}$ is the $2 \\times 2$ determinant from deleting row $2$ and column $2$:

// $$M_{22} = \\det\\begin{pmatrix} 3 & 0 \\\\ 4 & 7 \\end{pmatrix} = 21$$

// Since $C_{22} = (-1)^{2+2}(21) = 21$, we get $\\det(B) = (-2)(21) = -42$.

// An expansion along row $1$ or column $1$ would require more terms but produce the same result. The column $2$ expansion reduced the work to a single $2 \\times 2$ determinant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Cofactor Matrix`,
//     content: `The cofactor matrix of $A$, sometimes written $\\text{cof}(A)$, is the $n \\times n$ matrix whose $(i,j)$ entry is the cofactor $C_{ij}$:

// @academic[formula_callout:cofactor_matrix_definition|Cofactor Matrix Definition|$$\\operatorname{cof}(A) = \\bigl[C_{ij}\\bigr]_{n \\times n}$$]@
// @academic[formulas_link:/linear-algebra/formulas#cofactor_matrix_definition]@

// It is not the matrix of minors — the sign factors $(-1)^{i+j}$ are already incorporated.

// For the $3 \\times 3$ matrix used earlier,

// $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// the cofactor matrix is

// $$\\text{cof}(A) = \\begin{pmatrix} 20 & -8 & -12 \\\\ -29 & 8 & 18 \\\\ -13 & 4 & 6 \\end{pmatrix}$$

// where each entry was computed in the earlier sections. As a check, the Laplace expansion along row $1$ should give $\\det(A) = 2(20) + 5(-8) + 1(-12) = 40 - 40 - 12 = -12$. Along row $2$: $0(-29) + 3(8) + (-2)(18) = 0 + 24 - 36 = -12$. Along row $3$: $4(-13) + 1(4) + 6(6) = -52 + 4 + 36 = -12$. All three rows agree.

// The cofactor matrix encodes every possible cofactor expansion simultaneously — each row of $\\text{cof}(A)$ contains the cofactors needed for expansion along the corresponding row of $A$, and each column contains those needed for column expansion.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Adjugate`,
//     content: `The adjugate (also called the classical adjoint) of $A$ is the transpose of the cofactor matrix:

// @academic[formula_callout:adjugate_definition|Adjugate Definition|$$\\operatorname{adj}(A) = \\operatorname{cof}(A)^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#adjugate_definition]@

// For the running example:

// $$\\operatorname{adj}(A) = \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix}$$

// ## The Fundamental Identity

// The adjugate satisfies

// @academic[formula_callout:adjugate_identity|Adjugate Identity|$$A \\cdot \\operatorname{adj}(A) = \\operatorname{adj}(A) \\cdot A = \\det(A) \\, I$$]@
// @academic[formulas_link:/linear-algebra/formulas#adjugate_identity]@

// To see why, consider the $(i,k)$ entry of the product $A \\cdot \\operatorname{adj}(A)$. This is $\\sum_{j=1}^{n} a_{ij} \\cdot [\\operatorname{adj}(A)]_{jk} = \\sum_{j=1}^{n} a_{ij} \\, C_{kj}$. When $i = k$, this sum is exactly the Laplace expansion of $\\det(A)$ along row $i$, so the diagonal entries equal $\\det(A)$. When $i \\neq k$, the sum pairs the entries of row $i$ with the cofactors of a different row $k$. This is equivalent to computing the determinant of a matrix with two identical rows (row $i$ appears in both its own position and row $k$'s), which is always zero. So the off-diagonal entries vanish.

// ## Verification

// With $\\det(A) = -12$:

// $$A \\cdot \\operatorname{adj}(A) = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix} \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix} = \\begin{pmatrix} -12 & 0 & 0 \\\\ 0 & -12 & 0 \\\\ 0 & 0 & -12 \\end{pmatrix} = -12 \\, I$$

// This identity is the foundation of the [adjugate inverse formula](!/linear-algebra/determinants/applications): dividing both sides by $\\det(A)$ gives $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$, valid whenever $\\det(A) \\neq 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Computational Cost`,
//     content: `Cofactor expansion is a recursive algorithm. Each $n \\times n$ determinant spawns $n$ sub-problems of size $(n-1) \\times (n-1)$. Without any zero entries to prune terms, the total number of multiplications satisfies the recurrence $T(n) = n \\cdot T(n-1)$, which gives $T(n) = O(n!)$.

// To put this in concrete terms: a $10 \\times 10$ determinant via cofactor expansion requires roughly $10! \\approx 3.6$ million multiplications. A $20 \\times 20$ determinant would require over $2 \\times 10^{18}$ — well beyond the reach of any computer running a naive recursive implementation. Row reduction, by contrast, computes the same determinant in roughly $\\frac{2}{3}n^3$ operations: about $670$ for $n = 10$ and about $5300$ for $n = 20$.

// This cost difference does not make cofactor expansion useless. For matrices up to $4 \\times 4$, the expansion is fast enough to do by hand and gives the exact symbolic result. For matrices with many zero entries, the effective cost drops dramatically because each zero eliminates an entire recursive branch. In symbolic computation — where entries are polynomials or formal expressions rather than numbers — cofactor expansion preserves structure that row reduction would obscure.

// The Laplace expansion is best understood as a theoretical instrument. It defines what the determinant is, establishes its algebraic properties, and produces the adjugate and the cofactor structure. For numerical computation on anything larger than a small matrix, the [row-reduction approach](!/linear-algebra/determinants/properties) is the practical choice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Summary: The Cofactor Construction Chain`,
//     content: `The objects introduced above — minor, cofactor, cofactor matrix, adjugate — form a single construction chain, each built from the previous one and culminating in the inverse formula. The table below collects each link in the chain alongside its definition, its shape (number or matrix), and the role it plays in connecting one stage to the next.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//     id: "intro",
//   title: `Expanding Along Any Row or Column`,
//   content: `The cofactor expansion generalizes the recursive pattern seen in the 3×3 case to matrices of arbitrary size. By systematically pairing each entry with a signed sub-determinant, it reduces an n×n determinant to n determinants of size (n−1)×(n−1), with complete freedom in choosing which row or column drives the expansion.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is a minor of a matrix?",
//     answer: "The (i,j) minor Mᵢⱼ is the determinant of the (n-1)×(n-1) submatrix remaining after deleting row i and column j. It's a number, not a matrix. A 3×3 matrix has nine minors; a 4×4 has sixteen.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is a cofactor?",
//     answer: "The cofactor Cᵢⱼ = (-1)^(i+j) Mᵢⱼ is the minor with a sign attached. The sign follows a checkerboard pattern: + at (1,1), alternating from there. When i+j is even, cofactor equals minor; when odd, it's negated.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is Laplace expansion along a row?",
//     answer: "Laplace expansion computes det(A) by summing each entry in a chosen row times its cofactor: det(A) = Σ aᵢⱼ·Cᵢⱼ. Every row gives the same result. Choose the row with the most zeros to minimize work.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "Can you expand a determinant along a column?",
//     answer: "Yes. Column expansion works identically: det(A) = Σ aᵢⱼ·Cᵢⱼ summing over rows i for fixed column j. This equals row expansion because det(Aᵀ) = det(A). Always scan for the row or column with the most zeros first.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is the cofactor matrix?",
//     answer: "The cofactor matrix cof(A) has the cofactor Cᵢⱼ at position (i,j). It encodes all possible cofactor expansions: row i of cof(A) contains cofactors for expanding along row i of A. Note: signs are already incorporated.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the adjugate matrix?",
//     answer: "The adjugate adj(A) = cof(A)ᵀ is the transpose of the cofactor matrix. It satisfies A·adj(A) = det(A)·I. When det(A) ≠ 0, this gives the inverse formula: A⁻¹ = adj(A)/det(A).",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "How expensive is cofactor expansion?",
//     answer: "Cofactor expansion costs O(n!) operations — impractical for n > 10. Row reduction computes the same determinant in O(n³). Cofactor expansion remains useful for small matrices, symbolic computation, and deriving the adjugate formula.",
//     sectionId: "7"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Cofactors and Laplace Expansion",
//     "description": "Learn minors, cofactors, and Laplace expansion for determinants. Includes the cofactor matrix, adjugate, inverse formula, worked examples for 3×3 and 4×4 matrices, and computational cost analysis.",
//     "url": "https://www.learnmathclass.com/linear-algebra/determinants/cofactors",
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
//       "name": "Cofactors and Laplace Expansion"
//     },
//     "teaches": [
//       "Computing minors of a matrix",
//       "Cofactors and the checkerboard sign pattern",
//       "Laplace expansion along rows and columns",
//       "The cofactor matrix",
//       "The adjugate and A·adj(A) = det(A)·I",
//       "Adjugate formula for matrix inverse",
//       "Computational complexity of cofactor expansion"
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
//         "name": "Determinants",
//         "item": "https://www.learnmathclass.com/linear-algebra/determinants"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Cofactors and Laplace Expansion",
//         "item": "https://www.learnmathclass.com/linear-algebra/determinants/cofactors"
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
//     obj2Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Cofactors: Minors, Laplace Expansion & Adjugate | Learn Math Class",
//       description: "Learn minors, cofactors, and Laplace expansion for determinants. Includes the cofactor matrix, adjugate, inverse formula, worked examples for 3×3 and 4×4 matrices, and computational cost analysis.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/determinants/cofactors",
//       name: "Cofactors and Laplace Expansion"
//     },
//   }
// }
//    }

//    export default function CofactorsPage({
//      seoData,
//      sectionsContent,
//      introContent,
//      obj2Table,
//      obj7Table,
//      summaryTable,
//      faqQuestions,
//      schemas,
//    }) {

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Minors, Cofactors, and the Adjugate</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj7 comparison, obj8 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import determinantDiagrams from '@/app/components/linear-algebra copy/determinants/determinantDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDeterminantsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-determinants'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Minors, cofactors and the adjugate, and how they compute determinants and inverses. The page builds the chain step by step: minors, the cofactor sign pattern, Laplace expansion along any row or column, the cofactor matrix, the adjugate and the inverse formula, with 3×3 and 4×4 examples and the computational cost.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8.0" y="12.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="17.0" y="12.0" width="9.0" height="9.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="26.0" y="12.0" width="9.0" height="9.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="8.0" y="21.0" width="9.0" height="9.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="17.0" y="21.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="26.0" y="21.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="8.0" y="30.0" width="9.0" height="9.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="17.0" y="30.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="26.0" y="30.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><line x1="8" y1="16.5" x2="35" y2="16.5" stroke="#854F0B" stroke-width="1" stroke-linecap="round"/><line x1="12.5" y1="12" x2="12.5" y2="39" stroke="#854F0B" stroke-width="1" stroke-linecap="round"/><text x="46" y="24" font-family="Georgia,serif" font-size="10" fill="#185FA5" text-anchor="middle">&#8594;</text><rect x="54.0" y="16.0" width="9.0" height="9.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><rect x="63.0" y="16.0" width="9.0" height="9.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><rect x="54.0" y="25.0" width="9.0" height="9.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><rect x="63.0" y="25.0" width="9.0" height="9.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><text x="40" y="56" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">C&#7522;&#11388; = (&#8722;1)&#8305;&#8314;&#690; M&#7522;&#11388;</text><text x="40" y="70" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">minors, cofactors, adjugate</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Computational Cost"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix size n","features":[{"id":"c1","name":"Cofactor expansion ≈ n!","type":"text"},{"id":"c2","name":"Row reduction ≈ (2/3)n³","type":"text"},{"id":"c3","name":"Ratio","type":"text"}],"items":[{"id":"r1","name":"4","values":{"c1":"24","c2":"≈ 43","c3":"cofactor faster"}},{"id":"r2","name":"5","values":{"c1":"120","c2":"≈ 83","c3":"≈ 1.4×"}},{"id":"r3","name":"10","values":{"c1":"≈ 3.6 million","c2":"≈ 670","c3":"≈ 5400×"}},{"id":"r4","name":"20","values":{"c1":"≈ 2.4 × 10¹⁸","c2":"≈ 5,300","c3":"≈ 5 × 10¹⁴×"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Summary: The Cofactor Construction Chain"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Position (i, j)","features":[{"id":"c1","name":"Minor Mᵢⱼ","type":"text"},{"id":"c2","name":"Sign (−1)$^{i+j}$","type":"text"},{"id":"c3","name":"Cofactor Cᵢⱼ","type":"text"}],"items":[{"id":"r1","name":"(1, 1)","values":{"c1":"20","c2":"+","c3":"20"}},{"id":"r2","name":"(1, 2)","values":{"c1":"8","c2":"−","c3":"−8"}},{"id":"r3","name":"(1, 3)","values":{"c1":"−12","c2":"+","c3":"−12"}},{"id":"r4","name":"(2, 1)","values":{"c1":"29","c2":"−","c3":"−29"}},{"id":"r5","name":"(2, 2)","values":{"c1":"8","c2":"+","c3":"8"}},{"id":"r6","name":"(2, 3)","values":{"c1":"−18","c2":"−","c3":"18"}},{"id":"r7","name":"(3, 1)","values":{"c1":"−13","c2":"+","c3":"−13"}},{"id":"r8","name":"(3, 2)","values":{"c1":"−4","c2":"−","c3":"4"}},{"id":"r9","name":"(3, 3)","values":{"c1":"6","c2":"+","c3":"6"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a determinant by cofactor expansion", href: "/linear-algebra/determinants/methods/cofactor-expansion", desc: "Expand along the row or column with the most zeros: entry times sign times minor, added up.", level: "composite", here: "#3" },
    ] },
    { title: "More determinant methods", items: [
      { skill: "Find a 3×3 determinant with the rule of Sarrus", href: "/linear-algebra/determinants/methods/sarrus-rule", desc: "Copy the first two columns, add the three downward diagonal products, subtract the three upward ones.", level: "composite" },
      { skill: "Find a determinant by row reduction", href: "/linear-algebra/determinants/methods/determinant-row-reduction", desc: "Reduce to triangular form, multiply the diagonal, and correct for row swaps and scalings.", level: "composite" },
      { skill: "Choose the right determinant method", href: "/linear-algebra/determinants/methods/which-determinant-method", desc: "A decision tree: what you are given, whether the matrix is triangular, then its size and zeros.", level: "strategy" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find an inverse with the adjugate", href: "/linear-algebra/matrix/methods/inverse-adjugate", desc: "Compute every cofactor, transpose them into $\\operatorname{adj}(A)$, divide by $\\det(A)$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/determinants/methods", label: "All determinant methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/determinants/cofactors')

 const keyWords = [
  "cofactors",
  "minors determinant",
  "Laplace expansion",
  "cofactor expansion",
  "adjugate matrix",
  "cofactor matrix",
  "determinant expansion",
  "signed minor",
  "checkerboard sign pattern",
  "classical adjoint",
  "expand along row",
  "expand along column",
  "adjugate inverse formula",
  "matrix minor"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj2 — aggregation: minors and cofactors for the running 3×3 example,
// with the sign factor (-1)^(i+j) made explicit so the contrast is scannable.
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Position (i, j)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Minor M<sub>ij</sub></th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign (−1)<sup>i+j</sup></th>
      <th style="${tableHeaders.aggregation} text-align: center;">Cofactor C<sub>ij</sub></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">20</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">20</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−8</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(1, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−12</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">29</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−29</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(2, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−18</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">18</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(3, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−13</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−13</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">(3, 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">(3, 3)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">6</td>
      <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold;">+</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">6</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison/data: cofactor expansion vs row reduction by matrix size
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;">Matrix size n</th>
      <th style="${tableHeaders.comparison} text-align: center;">Cofactor expansion ≈ n!</th>
      <th style="${tableHeaders.comparison} text-align: center;">Row reduction ≈ (2/3)n³</th>
      <th style="${tableHeaders.comparison} text-align: center;">Ratio</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">24</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 43</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">cofactor faster</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">120</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 83</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 1.4×</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">10</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 3.6 million</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 670</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 5400×</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">20</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 2.4 × 10<sup>18</sup></td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 5,300</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 5 × 10<sup>14</sup>×</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: the minor → cofactor → cofactor matrix → adjugate chain
// obj8 — one chain: each definition exists to make the next one possible
const cofactorChain = {
  kicker: 'Determinants \u00B7 cofactors',
  title: 'The cofactor construction chain',
  tallyLabel: 'steps',
  intro: 'Six definitions in strict order, each built from the one above it. Read alone they look like six pieces of terminology; read as a chain they are one construction, and the last step is what the first five were for.',
  footnote: 'Nothing in this chain is a good way to compute anything. A minor is a determinant, so each level multiplies the work by $n$ \u2014 which is why [row reduction](!/linear-algebra/linear-systems/gaussian-elimination) computes determinants and factorization computes inverses. The chain earns its place by giving a closed form, not a method.',
  groups: [
    {
      heading: 'Building a number',
      identities: [
        {
          name: 'Minor',
          anchor: '#1',
          formula: '$M_{ij} = \\det(A$ with row $i$, column $j$ deleted$)$',
          condition: 'a number; unsigned',
          note: 'The raw building block, and note it is itself a determinant \u2014 the definition is recursive, which is where the cost comes from. For a $3 \\times 3$ matrix each minor is a $2 \\times 2$ determinant; for a $4 \\times 4$ each is a $3 \\times 3$, and so on down.',
        },
        {
          name: 'Cofactor',
          anchor: '#2',
          formula: '$C_{ij} = (-1)^{i+j} M_{ij}$',
          condition: 'a number; signed',
          strict: true,
          note: 'The minor with a checkerboard sign attached. The sign is not decoration \u2014 it is what makes the expansion below add up to the determinant rather than to nothing in particular, and dropping it is the most common error in the whole construction.',
        },
        {
          name: 'Laplace expansion',
          anchor: '#3',
          formula: '$\\det(A) = \\sum_j a_{ij}C_{ij}$',
          condition: 'any single row or column',
          key: true,
          note: 'Where the cofactors do their work. Any row or column gives the same answer \u2014 a consequence of [transpose invariance](!/linear-algebra/determinants/properties) \u2014 so choose the one with the most zeros, since each zero entry removes an entire minor from the calculation.',
        },
      ],
    },
    {
      heading: 'Building a matrix',
      identities: [
        {
          name: 'Cofactor matrix',
          anchor: '#5',
          formula: '$\\operatorname{cof}(A)_{ij} = C_{ij}$',
          condition: 'an $n \\times n$ matrix',
          note: 'Every cofactor collected in position. On its own it does nothing; it exists to be transposed in the next step, which is the only reason to compute all $n^2$ of them rather than the single row the expansion needs.',
        },
        {
          name: 'Adjugate',
          anchor: '#6',
          formula: '$\\operatorname{adj}(A) = \\operatorname{cof}(A)^{\\mathsf{T}}$',
          condition: '$A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$',
          key: true,
          note: 'The transpose, and the identity beside it is the whole point of the chain. It holds for **every** square matrix including singular ones \u2014 when $\\det(A) = 0$ it says $A \\cdot \\operatorname{adj}(A) = O$, which is a real statement rather than a failure.',
        },
        {
          name: 'Inverse formula',
          anchor: '#6',
          formula: '$A^{-1} = \\dfrac{1}{\\det A}\\operatorname{adj}(A)$',
          condition: '$\\det(A) \\neq 0$',
          strict: true,
          note: 'Divide the identity above by $\\det(A)$ and the [inverse](!/linear-algebra/matrix/inverse) falls out. This is the end of the chain and its justification \u2014 an explicit formula for every entry of the inverse in terms of the entries of $A$.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Minors`,
//     content: `Given an $n \\times n$ matrix $A$, the $(i,j)$ minor $M_{ij}$ is the determinant of the $(n-1) \\times (n-1)$ submatrix that remains after removing row $i$ and column $j$. The minor is itself a determinant — a number, not a matrix.

// For a $3 \\times 3$ matrix

// $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// there are nine minors, one for each entry. Deleting row $1$ and column $1$ leaves $\\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$, so $M_{11} = 3 \\cdot 6 - (-2) \\cdot 1 = 20$. Deleting row $1$ and column $2$ leaves $\\begin{pmatrix} 0 & -2 \\\\ 4 & 6 \\end{pmatrix}$, so $M_{12} = 0 \\cdot 6 - (-2) \\cdot 4 = 8$. Deleting row $1$ and column $3$ leaves $\\begin{pmatrix} 0 & 3 \\\\ 4 & 1 \\end{pmatrix}$, so $M_{13} = 0 \\cdot 1 - 3 \\cdot 4 = -12$.

// Continuing this way produces all nine values:

// $$M_{21} = 5 \\cdot 6 - 1 \\cdot 1 = 29, \\quad M_{22} = 2 \\cdot 6 - 1 \\cdot 4 = 8, \\quad M_{23} = 2 \\cdot 1 - 5 \\cdot 4 = -18$$

// $$M_{31} = 5 \\cdot (-2) - 1 \\cdot 3 = -13, \\quad M_{32} = 2 \\cdot (-2) - 1 \\cdot 0 = -4, \\quad M_{33} = 2 \\cdot 3 - 5 \\cdot 0 = 6$$

// For a $4 \\times 4$ matrix, each minor is a $3 \\times 3$ determinant. For a $5 \\times 5$ matrix, each minor is $4 \\times 4$. The recursive chain continues until reaching $1 \\times 1$ sub-determinants, where the minor is simply the lone entry.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Cofactors and the Sign Pattern`,
//     content: `The cofactor $C_{ij}$ attaches a prescribed sign to the minor:

// $$C_{ij} = (-1)^{i+j} M_{ij}$$

// The exponent $i + j$ determines whether the sign is positive or negative. When $i + j$ is even, the cofactor equals the minor; when $i + j$ is odd, the cofactor is the negative of the minor. This produces a checkerboard of signs across the matrix:

// $$\\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$

// The pattern always starts with $+$ at position $(1,1)$ and alternates from there. The sign depends entirely on the position — the actual entries of the matrix play no role in determining it.

// Using the $3 \\times 3$ matrix from the previous section, the cofactors are:

// $$C_{11} = (+1)(20) = 20, \\quad C_{12} = (-1)(8) = -8, \\quad C_{13} = (+1)(-12) = -12$$

// $$C_{21} = (-1)(29) = -29, \\quad C_{22} = (+1)(8) = 8, \\quad C_{23} = (-1)(-18) = 18$$

// $$C_{31} = (+1)(-13) = -13, \\quad C_{32} = (-1)(-4) = 4, \\quad C_{33} = (+1)(6) = 6$$

// Comparing cofactors to minors, entries at even-sum positions are unchanged while entries at odd-sum positions flip sign.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Laplace Expansion Along a Row`,
//     content: `The determinant of $A$ can be computed by selecting any row $i$ and summing the products of each entry in that row with its cofactor:

// $$\\det(A) = \\sum_{j=1}^{n} a_{ij} \\, C_{ij} = \\sum_{j=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$$

// The remarkable fact is that every row produces the same number. Expanding along row $1$, row $2$, or row $n$ all yield the same determinant. This is not obvious from the formula itself — the proof relies on the algebraic [properties](!/linear-algebra/determinants/properties) of the determinant or on the permutation-based definition.

// ## Worked Example: 4×4 Matrix

// $$A = \\begin{pmatrix} 1 & 3 & 0 & 2 \\\\ -1 & 0 & 2 & 1 \\\\ 0 & 4 & -1 & 3 \\\\ 2 & 1 & 0 & -2 \\end{pmatrix}$$

// Expanding along row $1$:

// $$\\det(A) = 1 \\cdot C_{11} + 3 \\cdot C_{12} + 0 \\cdot C_{13} + 2 \\cdot C_{14}$$

// The zero entry at position $(1,3)$ eliminates one $3 \\times 3$ determinant entirely. The three remaining cofactors require expanding the sub-determinants:

// $$M_{11} = \\det\\begin{pmatrix} 0 & 2 & 1 \\\\ 4 & -1 & 3 \\\\ 1 & 0 & -2 \\end{pmatrix} = 0(2 - 0) - 2(-8 - 3) + 1(0 + 1) = 0 + 22 + 1 = 23$$

// $$M_{12} = \\det\\begin{pmatrix} -1 & 2 & 1 \\\\ 0 & -1 & 3 \\\\ 2 & 0 & -2 \\end{pmatrix} = -1(2 - 0) - 2(0 - 6) + 1(0 + 2) = -2 + 12 + 2 = 12$$

// $$M_{14} = \\det\\begin{pmatrix} -1 & 0 & 2 \\\\ 0 & 4 & -1 \\\\ 2 & 1 & 0 \\end{pmatrix} = -1(0 + 1) - 0(0 + 2) + 2(0 - 8) = -1 + 0 - 16 = -17$$

// Applying the signs: $C_{11} = +23$, $C_{12} = -12$, $C_{14} = +(-17) = -17$. The determinant is

// $$\\det(A) = 1(23) + 3(-12) + 0 + 2(-17) = 23 - 36 - 34 = -47$$

// ## Verification via a Different Row

// Expanding the same matrix along row $3$ (which has a zero in the first position) would produce the same value $-47$, confirming that the choice of row is purely a matter of computational convenience.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Laplace Expansion Along a Column`,
//     content: `The expansion formula works identically along columns. Fixing column $j$:

// $$\\det(A) = \\sum_{i=1}^{n} a_{ij} \\, C_{ij} = \\sum_{i=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$$

// That column expansion gives the same result as row expansion follows from [transpose invariance](!/linear-algebra/determinants/properties): since $\\det(A^T) = \\det(A)$, expanding $A$ along column $j$ is the same as expanding $A^T$ along row $j$.

// The practical consequence is that before starting any cofactor expansion, the first step should be to scan the matrix for the row or column containing the most zeros. Each zero entry eliminates an entire sub-determinant from the sum.

// ## Worked Example

// $$B = \\begin{pmatrix} 3 & 0 & 0 \\\\ 1 & -2 & 5 \\\\ 4 & 0 & 7 \\end{pmatrix}$$

// Column $2$ has two zeros. Expanding along column $2$:

// $$\\det(B) = 0 \\cdot C_{12} + (-2) \\cdot C_{22} + 0 \\cdot C_{32} = (-2) \\cdot C_{22}$$

// The minor $M_{22}$ is the $2 \\times 2$ determinant from deleting row $2$ and column $2$:

// $$M_{22} = \\det\\begin{pmatrix} 3 & 0 \\\\ 4 & 7 \\end{pmatrix} = 21$$

// Since $C_{22} = (-1)^{2+2}(21) = 21$, we get $\\det(B) = (-2)(21) = -42$.

// An expansion along row $1$ or column $1$ would require more terms but produce the same result. The column $2$ expansion reduced the work to a single $2 \\times 2$ determinant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Cofactor Matrix`,
//     content: `The cofactor matrix of $A$, sometimes written $\\text{cof}(A)$, is the $n \\times n$ matrix whose $(i,j)$ entry is the cofactor $C_{ij}$. It is not the matrix of minors — the sign factors $(-1)^{i+j}$ are already incorporated.

// For the $3 \\times 3$ matrix used earlier,

// $$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$

// the cofactor matrix is

// $$\\text{cof}(A) = \\begin{pmatrix} 20 & -8 & -12 \\\\ -29 & 8 & 18 \\\\ -13 & 4 & 6 \\end{pmatrix}$$

// where each entry was computed in the earlier sections. As a check, the Laplace expansion along row $1$ should give $\\det(A) = 2(20) + 5(-8) + 1(-12) = 40 - 40 - 12 = -12$. Along row $2$: $0(-29) + 3(8) + (-2)(18) = 0 + 24 - 36 = -12$. Along row $3$: $4(-13) + 1(4) + 6(6) = -52 + 4 + 36 = -12$. All three rows agree.

// The cofactor matrix encodes every possible cofactor expansion simultaneously — each row of $\\text{cof}(A)$ contains the cofactors needed for expansion along the corresponding row of $A$, and each column contains those needed for column expansion.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Adjugate`,
//     content: `The adjugate (also called the classical adjoint) of $A$ is the transpose of the cofactor matrix:

// $$\\operatorname{adj}(A) = \\text{cof}(A)^T$$

// For the running example:

// $$\\operatorname{adj}(A) = \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix}$$

// ## The Fundamental Identity

// The adjugate satisfies

// $$A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$$

// To see why, consider the $(i,k)$ entry of the product $A \\cdot \\operatorname{adj}(A)$. This is $\\sum_{j=1}^{n} a_{ij} \\cdot [\\operatorname{adj}(A)]_{jk} = \\sum_{j=1}^{n} a_{ij} \\, C_{kj}$. When $i = k$, this sum is exactly the Laplace expansion of $\\det(A)$ along row $i$, so the diagonal entries equal $\\det(A)$. When $i \\neq k$, the sum pairs the entries of row $i$ with the cofactors of a different row $k$. This is equivalent to computing the determinant of a matrix with two identical rows (row $i$ appears in both its own position and row $k$'s), which is always zero. So the off-diagonal entries vanish.

// ## Verification

// With $\\det(A) = -12$:

// $$A \\cdot \\operatorname{adj}(A) = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix} \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix} = \\begin{pmatrix} -12 & 0 & 0 \\\\ 0 & -12 & 0 \\\\ 0 & 0 & -12 \\end{pmatrix} = -12 \\, I$$

// This identity is the foundation of the [adjugate inverse formula](!/linear-algebra/determinants/applications): dividing both sides by $\\det(A)$ gives $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$, valid whenever $\\det(A) \\neq 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Computational Cost`,
//     content: `Cofactor expansion is a recursive algorithm. Each $n \\times n$ determinant spawns $n$ sub-problems of size $(n-1) \\times (n-1)$. Without any zero entries to prune terms, the total number of multiplications satisfies the recurrence $T(n) = n \\cdot T(n-1)$, which gives $T(n) = O(n!)$.

// To put this in concrete terms: a $10 \\times 10$ determinant via cofactor expansion requires roughly $10! \\approx 3.6$ million multiplications. A $20 \\times 20$ determinant would require over $2 \\times 10^{18}$ — well beyond the reach of any computer running a naive recursive implementation. Row reduction, by contrast, computes the same determinant in roughly $\\frac{2}{3}n^3$ operations: about $670$ for $n = 10$ and about $5300$ for $n = 20$.

// This cost difference does not make cofactor expansion useless. For matrices up to $4 \\times 4$, the expansion is fast enough to do by hand and gives the exact symbolic result. For matrices with many zero entries, the effective cost drops dramatically because each zero eliminates an entire recursive branch. In symbolic computation — where entries are polynomials or formal expressions rather than numbers — cofactor expansion preserves structure that row reduction would obscure.

// The Laplace expansion is best understood as a theoretical instrument. It defines what the determinant is, establishes its algebraic properties, and produces the adjugate and the cofactor structure. For numerical computation on anything larger than a small matrix, the [row-reduction approach](!/linear-algebra/determinants/properties) is the practical choice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Summary: The Cofactor Construction Chain`,
//     content: `The objects introduced above — minor, cofactor, cofactor matrix, adjugate — form a single construction chain, each built from the previous one and culminating in the inverse formula. The table below collects each link in the chain alongside its definition, its shape (number or matrix), and the role it plays in connecting one stage to the next.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// formulas-injected: v1 | 2026-06-16 | 7 callouts (obj1 minor_definition prose, obj2 cofactor_definition direct, obj3 laplace_row_expansion direct, obj4 laplace_column_expansion direct, obj5 cofactor_matrix_definition prose, obj6 adjugate_definition direct + adjugate_identity direct)

// Concept introduction (section 2, "Cofactors and the Sign Pattern") —
// template C, failure first. Running instance: the section-1 matrix with rows
// (2, 5, 1), (0, 3, −2), (4, 1, 6), determinant −12. Section 1 (minors) is
// left as is. Old obj2 text is kept in sectionsContent.obj2, unused; its five
// formula boxes with link, four passages, obj2Table and the signs demo frame
// with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRowTable = ciTableOpen(['row-1 entry', 'its minor', 'entry × minor', 'with the checkerboard sign']) +
  ciRow(['a₁₁ = 2', 'M₁₁ = 20', '40', '+40']) +
  ciRow(['a₁₂ = 5', 'M₁₂ = 8', '40', '−40'], { shade: true }) +
  ciRow(['a₁₃ = 1', 'M₁₃ = −12', '−12', '−12']) +
  ciRow(['total', '', '68 — wrong', '−12 — the determinant'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Minors`,
    content: `Given an $n \\times n$ matrix $A$, the $(i,j)$ minor $M_{ij}$ is the determinant of the $(n-1) \\times (n-1)$ submatrix that remains after removing row $i$ and column $j$. The minor is itself a determinant — a number, not a matrix.

Formally:

@academic[formula_callout:minor_definition|Minor Definition|$$M_{ij} = \\det\\!\\left(A^{(i,j)}\\right)$$]@
@academic[formulas_link:/linear-algebra/formulas#minor_definition]@

where $A^{(i,j)}$ denotes the submatrix of $A$ with row $i$ and column $j$ removed.

For a $3 \\times 3$ matrix

@academic[formula_callout:Minors
$$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$]@



there are nine minors, one for each entry. Deleting row $1$ and column $1$ leaves $\\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$, so $M_{11} = 3 \\cdot 6 - (-2) \\cdot 1 = 20$. Deleting row $1$ and column $2$ leaves $\\begin{pmatrix} 0 & -2 \\\\ 4 & 6 \\end{pmatrix}$, so $M_{12} = 0 \\cdot 6 - (-2) \\cdot 4 = 8$. Deleting row $1$ and column $3$ leaves $\\begin{pmatrix} 0 & 3 \\\\ 4 & 1 \\end{pmatrix}$, so $M_{13} = 0 \\cdot 1 - 3 \\cdot 4 = -12$.

Continuing this way produces all nine values:

@academic[formula_callout:Minors
$$M_{21} = 5 \\cdot 6 - 1 \\cdot 1 = 29, \\quad M_{22} = 2 \\cdot 6 - 1 \\cdot 4 = 8, \\quad M_{23} = 2 \\cdot 1 - 5 \\cdot 4 = -18$$]@

@academic[formula_callout:Minors
$$M_{31} = 5 \\cdot (-2) - 1 \\cdot 3 = -13, \\quad M_{32} = 2 \\cdot (-2) - 1 \\cdot 0 = -4, \\quad M_{33} = 2 \\cdot 3 - 5 \\cdot 0 = 6$$]@

For a $4 \\times 4$ matrix, each minor is a $3 \\times 3$ determinant. For a $5 \\times 5$ matrix, each minor is $4 \\times 4$. The recursive chain continues until reaching $1 \\times 1$ sub-determinants, where the minor is simply the lone entry.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Cofactor Notation`,
    lead: `Capital letters that secretly name numbers, a superscript that deletes instead of multiplying, and an operator with a dangerous old name.`,
    inherited: `$\\det$ and its bars — [determinant notation](!/linear-algebra/determinants/properties#notation); $(a_{ij})$ and $A^{T}$ — [matrix notation](!/linear-algebra/matrix/operations#notation); $\\Sigma$ — [sequence notation](!/algebra/sequences/arithmetic#notation).`,
    entries: [
      {
        id: 'capital-scalars',
        tex: `$M_{ij}$ · $C_{ij}$`,
        read: `The minor and cofactor at position i, j`,
        means: `A convention wrinkle: capitals usually name matrices, but $M_{ij}$ and $C_{ij}$ are **numbers** — determinants of submatrices, defined in **Minors** and **Cofactors and the Sign Pattern** above and below. The double subscript locates which entry they belong to; the capital honours their determinant ancestry.`,
        cases: `The letters regroup into genuine matrices one level up: the cofactor matrix $C = (C_{ij})$ collects all $n^2$ cofactors — a matrix whose entries are the capital-named scalars.`,
        alsoWritten: `$A_{ij}$ for the cofactor in many Russian and older texts — colliding head-on with the entry notation $a_{ij}$, which is why $C_{ij}$ won.`,
        confusedWith: `Submatrices. $M_{ij}$ is not the deleted-row-and-column **matrix** — it is that matrix's determinant; the matrix itself needs its own mark, next entry.`,
      },
      {
        id: 'deletion-superscript',
        tex: `$A^{(i,j)}$`,
        read: `A with row i and column j removed`,
        means: `A parenthesized superscript that **deletes**: the $(n-1) \\times (n-1)$ submatrix left after striking row $i$ and column $j$. The parentheses are load-bearing — they fence the indices off from the exponent reading.`,
        cases: `The same fencing device appears wherever a superscript must not mean a power: the $n$-th [derivative](!/calculus/derivatives/higher-order#notation) $f^{(n)}$ uses identical armor. Un-parenthesized, $A^{ij}$ would collide with powers and tensor conventions at once.`,
        alsoWritten: `$A_{\\hat{i}\\hat{j}}$ with deletion hats, or verbal “the $(i,j)$ submatrix” — no universal standard exists; every text declares its own mark.`,
        confusedWith: `A power or an entry. Three decorations, three meanings: $a_{ij}$ selects an entry, $A^n$ multiplies, $A^{(i,j)}$ deletes — subscript, superscript, and fenced superscript all working different jobs on one letter.`,
      },
      {
        id: 'adjugate-mark',
        tex: `$\\operatorname{adj}(A) = C^{T}$`,
        read: `The adjugate of A — the transpose of the cofactor matrix`,
        means: `The transpose inside the definition is the notation trap: the adjugate is **not** the cofactor matrix but its transpose, and forgetting the flip is the classic error in the inverse formula of **The Adjugate** below.`,
        cases: `Its one starring role: $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$ — the closed-form [inverse](!/linear-algebra/matrix/inverse), where the adjugate carries all the cofactor bookkeeping.`,
        alsoWritten: `$\\operatorname{adj} A$ without parentheses; older texts say “classical adjoint” and write $\\operatorname{adj}$ the same way.`,
        confusedWith: `The modern adjoint. In advanced linear algebra “adjoint” means the conjugate transpose $A^{*}$ — an unrelated operation. The name migrated; the word “adjugate” exists precisely to escape the collision, and careful reading of older texts must check which one “adjoint” means.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/determinants`,
    parentLabel: `Determinants`,
  },
  obj2: {
    title: `Cofactors and the Sign Pattern`,
    content: `The cofactor $C_{ij}$ attaches a prescribed sign to the minor:

@academic[formula_callout:cofactor_definition|Cofactor Definition|$$C_{ij} = (-1)^{i+j} \\, M_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#cofactor_definition]@

The exponent $i + j$ determines whether the sign is positive or negative. When $i + j$ is even, the cofactor equals the minor; when $i + j$ is odd, the cofactor is the negative of the minor. This produces [a checkerboard of signs](https://calculatematrix.com/matrix-calculators/cofactor#sign-pattern) across the matrix:

@academic[formula_callout:Cofactors and the Sign Pattern
$$\\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$]@

The pattern always starts with $+$ at position $(1,1)$ and alternates from there. The sign depends entirely on the position — the actual entries of the matrix play no role in determining it.

Using the $3 \\times 3$ matrix from the previous section, the cofactors are:

@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{11} = (+1)(20) = 20, \\quad C_{12} = (-1)(8) = -8, \\quad C_{13} = (+1)(-12) = -12$$]@

@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{21} = (-1)(29) = -29, \\quad C_{22} = (+1)(8) = 8, \\quad C_{23} = (-1)(-18) = 18$$]@

@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{31} = (+1)(-13) = -13, \\quad C_{32} = (-1)(-4) = 4, \\quad C_{33} = (+1)(6) = 6$$]@

Comparing cofactors to minors, entries at even-sum positions are unchanged while entries at odd-sum positions flip sign.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Laplace Expansion Along a Row`,
    content: `The determinant of $A$ can be computed by selecting any row $i$ and summing the products of each entry in that row with its cofactor:

@academic[formula_callout:laplace_row_expansion|Laplace Row Expansion|$$\\det(A) = \\sum_{j=1}^{n} a_{ij} \\, C_{ij} \\qquad \\text{for any fixed row } i$$]@
@academic[formulas_link:/linear-algebra/formulas#laplace_row_expansion]@

Expanded with the explicit sign factor: $\\det(A) = \\sum_{j=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$.

The remarkable fact is that every row produces the same number. Expanding along row $1$, row $2$, or row $n$ all yield the same determinant. This is not obvious from the formula itself — the proof relies on the algebraic [properties](!/linear-algebra/determinants/properties) of the determinant or on the permutation-based definition.

## Worked Example: 4×4 Matrix

@academic[formula_callout:Laplace Expansion Along a Row
$$A = \\begin{pmatrix} 1 & 3 & 0 & 2 \\\\ -1 & 0 & 2 & 1 \\\\ 0 & 4 & -1 & 3 \\\\ 2 & 1 & 0 & -2 \\end{pmatrix}$$]@

Expanding along row $1$:

@academic[formula_callout:Laplace Expansion Along a Row
$$\\det(A) = 1 \\cdot C_{11} + 3 \\cdot C_{12} + 0 \\cdot C_{13} + 2 \\cdot C_{14}$$]@

The zero entry at position $(1,3)$ eliminates one $3 \\times 3$ determinant entirely. The three remaining cofactors require expanding the sub-determinants:

@academic[formula_callout:Laplace Expansion Along a Row
$$M_{11} = \\det\\begin{pmatrix} 0 & 2 & 1 \\\\ 4 & -1 & 3 \\\\ 1 & 0 & -2 \\end{pmatrix} = 0(2 - 0) - 2(-8 - 3) + 1(0 + 1) = 0 + 22 + 1 = 23$$]@

@academic[formula_callout:Laplace Expansion Along a Row
$$M_{12} = \\det\\begin{pmatrix} -1 & 2 & 1 \\\\ 0 & -1 & 3 \\\\ 2 & 0 & -2 \\end{pmatrix} = -1(2 - 0) - 2(0 - 6) + 1(0 + 2) = -2 + 12 + 2 = 12$$]@

@academic[formula_callout:Laplace Expansion Along a Row
$$M_{14} = \\det\\begin{pmatrix} -1 & 0 & 2 \\\\ 0 & 4 & -1 \\\\ 2 & 1 & 0 \\end{pmatrix} = -1(0 + 1) - 0(0 + 2) + 2(0 - 8) = -1 + 0 - 16 = -17$$]@

Applying the signs: $C_{11} = +23$, $C_{12} = -12$, $C_{14} = -(-17) = +17$. The determinant is

@academic[formula_callout:Laplace Expansion Along a Row
$$\\det(A) = 1(23) + 3(-12) + 0 + 2(17) = 23 - 36 + 34 = 21$$]@

@academic[pitfall,aside:true,width:35%:Dropping the sign factor
Using the minors in place of the cofactors gives $1(23) + 3(12) + 0 + 2(-17) = 25$. With the signs $+, -, +, -$ of row $1$, the sum is $23 - 36 + 34 = 21$.
[Read more](!#pitfall-dropping-the-sign-factor)]@

Every term of the expansion is built from three pieces: an entry of the chosen row, the minor left after deleting that entry's row and column, and the sign the checkerboard gives to its position. The minors are plain determinants of the smaller matrices and carry no sign of their own; the sign enters only when each minor is turned into a cofactor.

## Verification via a Different Row

Expanding the same matrix along row $3$ (which has a zero in the first position) would produce the same value $21$, confirming that the choice of row is purely a matter of computational convenience.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Laplace Expansion Along a Column`,
    content: `The expansion formula works identically along columns. Fixing column $j$:

@academic[formula_callout:laplace_column_expansion|Laplace Column Expansion|$$\\det(A) = \\sum_{i=1}^{n} a_{ij} \\, C_{ij} \\qquad \\text{for any fixed column } j$$]@
@academic[formulas_link:/linear-algebra/formulas#laplace_column_expansion]@

Expanded with the explicit sign factor: $\\det(A) = \\sum_{i=1}^{n} (-1)^{i+j} \\, a_{ij} \\, M_{ij}$.

That column expansion gives the same result as row expansion follows from [transpose invariance](!/linear-algebra/determinants/properties): since $\\det(A^T) = \\det(A)$, expanding $A$ along column $j$ is the same as expanding $A^T$ along row $j$.

The practical consequence is that before starting any cofactor expansion, the first step should be to [scan the matrix for the row or column containing the most zeros](https://linearalgebranotes.com/matrices/determinant#examples). Each zero entry eliminates an entire sub-determinant from the sum.

## Worked Example

@academic[formula_callout:Laplace Expansion Along a Column
$$B = \\begin{pmatrix} 3 & 0 & 0 \\\\ 1 & -2 & 5 \\\\ 4 & 0 & 7 \\end{pmatrix}$$]@

Column $2$ has two zeros. Expanding along column $2$:

@academic[formula_callout:Laplace Expansion Along a Column
$$\\det(B) = 0 \\cdot C_{12} + (-2) \\cdot C_{22} + 0 \\cdot C_{32} = (-2) \\cdot C_{22}$$]@

The minor $M_{22}$ is the $2 \\times 2$ determinant from deleting row $2$ and column $2$:

@academic[formula_callout:Laplace Expansion Along a Column
$$M_{22} = \\det\\begin{pmatrix} 3 & 0 \\\\ 4 & 7 \\end{pmatrix} = 21$$]@

Since $C_{22} = (-1)^{2+2}(21) = 21$, we get $\\det(B) = (-2)(21) = -42$.

An expansion along row $1$ or column $1$ would require more terms but produce the same result. The column $2$ expansion reduced the work to a single $2 \\times 2$ determinant.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Cofactor Matrix`,
    content: `The cofactor matrix of $A$, sometimes written $\\text{cof}(A)$, is the $n \\times n$ matrix whose $(i,j)$ entry is the cofactor $C_{ij}$:

@academic[formula_callout:cofactor_matrix_definition|Cofactor Matrix Definition|$$\\operatorname{cof}(A) = \\bigl[C_{ij}\\bigr]_{n \\times n}$$]@
@academic[formulas_link:/linear-algebra/formulas#cofactor_matrix_definition]@

It is not the matrix of minors — the sign factors $(-1)^{i+j}$ are already incorporated.

For the $3 \\times 3$ matrix used earlier,

@academic[formula_callout:The Cofactor Matrix
$$A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$$]@

the cofactor matrix is

@academic[formula_callout:The Cofactor Matrix
$$\\text{cof}(A) = \\begin{pmatrix} 20 & -8 & -12 \\\\ -29 & 8 & 18 \\\\ -13 & 4 & 6 \\end{pmatrix}$$]@

where each entry was computed in the earlier sections. As a check, the Laplace expansion along row $1$ should give $\\det(A) = 2(20) + 5(-8) + 1(-12) = 40 - 40 - 12 = -12$. Along row $2$: $0(-29) + 3(8) + (-2)(18) = 0 + 24 - 36 = -12$. Along row $3$: $4(-13) + 1(4) + 6(6) = -52 + 4 + 36 = -12$. All three rows agree.

@academic[pitfall,aside:true,width:35%:Starting every row with a plus sign
Giving row $2$ the signs $+, -, +$ turns its expansion into $0(29) - 3(8) + (-2)(-18) = 12$. Row $2$ starts with $(-1)^{2+1} = -1$, so its signs are $-, +, -$ and the sum is $-12$.
[Read more](!#pitfall-starting-every-row-with-a-plus-sign)]@

The cofactor matrix encodes every possible cofactor expansion simultaneously — each row of $\\text{cof}(A)$ contains the cofactors needed for expansion along the corresponding row of $A$, and each column contains those needed for column expansion.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Adjugate`,
    content: `The adjugate (also called the classical adjoint) of $A$ is [the transpose of the cofactor matrix](https://calculatematrix.com/matrix-calculators/adjugate#formula):

@academic[formula_callout:adjugate_definition|Adjugate Definition|$$\\operatorname{adj}(A) = \\operatorname{cof}(A)^T$$]@
@academic[formulas_link:/linear-algebra/formulas#adjugate_definition]@

For the running example:

@academic[formula_callout:The Adjugate
$$\\operatorname{adj}(A) = \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix}$$]@

## The Fundamental Identity

The adjugate satisfies

@academic[formula_callout:adjugate_identity|Adjugate Identity|$$A \\cdot \\operatorname{adj}(A) = \\operatorname{adj}(A) \\cdot A = \\det(A) \\, I$$]@
@academic[formulas_link:/linear-algebra/formulas#adjugate_identity]@

@academic[pitfall,aside:true,width:35%:Forgetting to transpose the cofactors
Using $\\operatorname{cof}(A)$ itself as the adjugate pairs row $1$ of $A$ with column $1$ of $\\operatorname{cof}(A)$: $2(20) + 5(-29) + 1(-13) = -118$, not $-12$. After the transpose, row $1$ meets its own cofactors: $2(20) + 5(-8) + 1(-12) = -12$.
[Read more](!#pitfall-forgetting-to-transpose-the-cofactors)]@

[To see why](https://linearalgebranotes.com/matrices/adjugate#rule-key-identity), consider the $(i,k)$ entry of the product $A \\cdot \\operatorname{adj}(A)$. This is $\\sum_{j=1}^{n} a_{ij} \\cdot [\\operatorname{adj}(A)]_{jk} = \\sum_{j=1}^{n} a_{ij} \\, C_{kj}$. When $i = k$, this sum is exactly the Laplace expansion of $\\det(A)$ along row $i$, so the diagonal entries equal $\\det(A)$. When $i \\neq k$, the sum pairs the entries of row $i$ with the cofactors of a different row $k$. This is equivalent to computing the determinant of a matrix with two identical rows (row $i$ appears in both its own position and row $k$'s), which is always zero. So the off-diagonal entries vanish.`,
    afterProof: `## Verification

With $\\det(A) = -12$:

@academic[formula_callout:The Adjugate
$$A \\cdot \\operatorname{adj}(A) = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix} \\begin{pmatrix} 20 & -29 & -13 \\\\ -8 & 8 & 4 \\\\ -12 & 18 & 6 \\end{pmatrix} = \\begin{pmatrix} -12 & 0 & 0 \\\\ 0 & -12 & 0 \\\\ 0 & 0 & -12 \\end{pmatrix} = -12 \\, I$$]@



This identity is the foundation of the [adjugate inverse formula](!/linear-algebra/determinants/applications): [dividing both sides by](https://linearalgebranotes.com/matrices/adjugate#rule-inverse-formula) $\\det(A)$ gives $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$, valid whenever $\\det(A) \\neq 0$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Computational Cost`,
    content: `Cofactor expansion is a recursive algorithm. Each $n \\times n$ determinant spawns $n$ sub-problems of size $(n-1) \\times (n-1)$. Without any zero entries to prune terms, the total number of multiplications satisfies the recurrence $T(n) = n \\cdot T(n-1)$, which gives $T(n) = O(n!)$.

To put this in concrete terms: a $10 \\times 10$ determinant via cofactor expansion requires roughly $10! \\approx 3.6$ million multiplications. A $20 \\times 20$ determinant would require over $2 \\times 10^{18}$ — well beyond the reach of any computer running a naive recursive implementation. [Row reduction, by contrast, computes the same determinant](https://calculatematrix.com/matrix-calculators/determinant#methods) in roughly $\\frac{2}{3}n^3$ operations: about $670$ for $n = 10$ and about $5300$ for $n = 20$.

This cost difference does not make cofactor expansion useless. For matrices up to $4 \\times 4$, the expansion is fast enough to do by hand and gives the exact symbolic result. For matrices with many zero entries, the effective cost drops dramatically because each zero eliminates an entire recursive branch. In symbolic computation — where entries are polynomials or formal expressions rather than numbers — cofactor expansion preserves structure that row reduction would obscure.

The Laplace expansion is best understood as a theoretical instrument. It defines what the determinant is, [establishes its algebraic properties](https://linearalgebranotes.com/matrices/determinant#properties), and produces the adjugate and the cofactor structure. For numerical computation on anything larger than a small matrix, the [row-reduction approach](!/linear-algebra/determinants/properties) is the practical choice.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Summary: The Cofactor Construction Chain`,
    content: `The objects introduced above — minor, cofactor, cofactor matrix, adjugate — form a single construction chain, each built from the previous one and culminating in the inverse formula. The table below collects each link in the chain alongside its definition, its shape (number or matrix), and the role it plays in connecting one stage to the next.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Three slips come up again and again in cofactor work. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip loses a sign or a transpose. A cofactor is $(-1)^{i+j}$ times its minor, the signs of each row are read from the checkerboard, and the adjugate is the transpose of the cofactor matrix. Expanding along a second row, or checking that $A \\cdot \\operatorname{adj}(A) = \\det(A)\\,I$, catches each slip.`,
    link: ``,
  },
}


const introContent = {
    id: "intro",
  title: `Expanding Along Any Row or Column`,
  content: `The cofactor expansion generalizes the recursive pattern seen in the 3×3 case to matrices of arbitrary size. By systematically pairing each entry with a signed sub-determinant, it reduces an n×n determinant to n determinants of size (n−1)×(n−1), with complete freedom in choosing which row or column drives the expansion.

For step-by-step results on your own numbers, use the [cofactor](https://calculatematrix.com/matrix-calculators/cofactor), [matrix of minors](https://calculatematrix.com/matrix-calculators/matrix-of-minors) and [adjugate](https://calculatematrix.com/matrix-calculators/adjugate) calculators on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the adjugate
// of a singular matrix (fact box and paragraph under "Verification"), why a
// row against another row's cofactors sums to zero (under "The Fundamental
// Identity") and when cofactor expansion still wins (under "Computational
// Cost"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Is the minor $M_{ij}$ a matrix or a number?",
    answer: "A number. Deleting row $i$ and column $j$ produces a smaller matrix, but $M_{ij}$ names that matrix's determinant rather than the matrix itself. The submatrix needs its own notation if you want to refer to it. Treating $M_{ij}$ as an array is a species error that surfaces as soon as you try to add or multiply with it.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why is the superscript in $A^{(i,j)}$ written inside parentheses?",
    answer: "The parentheses are armour against misreading it as a power. Unfenced, $A^{ij}$ would collide with exponents and with tensor index conventions at once. The same device appears in the $n$-th derivative $f^{(n)}$. Three decorations then do three jobs on one letter: $a_{ij}$ selects an entry, $A^n$ multiplies, $A^{(i,j)}$ deletes.",
    sectionId: "notation"
  },
  obj3: {
    question: "Is the adjugate the same thing as the adjoint?",
    answer: "Not in modern usage. In advanced linear algebra the adjoint means the conjugate transpose $A^{*}$, an unrelated operation. The word adjugate exists precisely to escape that collision, since older texts did use adjoint for this cofactor construction. When reading an older source, check which meaning is intended before applying anything.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does the adjugate exist when the determinant is zero?",
    answer: "Yes. Every entry of the adjugate is a signed minor, so it can be built for any square matrix, singular or not, and the identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\, I$ still holds. With $\\det(A) = 0$ it reads $A \\cdot \\operatorname{adj}(A) = O$, so every column of the adjugate lies in the null space of $A$, and its rank drops to $1$ or $0$. Only the step to the inverse fails, since it divides by $\\det(A)$.",
    sectionId: "6"
  },
  obj5: {
    question: "Why does a row times another row's cofactors give zero?",
    answer: "Because the sum is secretly the determinant of a matrix with two equal rows. The cofactors of row $k$ never look at row $k$ itself, so $\\sum_j a_{ij} C_{kj}$ is exactly the expansion along row $k$ of the matrix in which row $k$ has been overwritten by a copy of row $i$. Two identical rows force that determinant to $0$. This is what makes the off-diagonal entries of $A \\cdot \\operatorname{adj}(A)$ vanish.",
    sectionId: "6"
  },
  obj6: {
    question: "When is cofactor expansion better than row reduction?",
    answer: "When the matrix is small, sparse or symbolic. Up to about $4 \\times 4$ it is quick enough by hand and gives an exact result; each zero in the chosen row or column removes a whole branch of the recursion; and when the entries are polynomials or letters, it keeps the structure that elimination would bury in fractions. For a general numerical matrix it loses badly: about $10! \\approx 3.6$ million multiplications at $n = 10$, against roughly $670$ operations for row reduction.",
    sectionId: "7"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Cofactors and Laplace Expansion",
    "description": "Learn minors, cofactors, and Laplace expansion for determinants. Includes the cofactor matrix, adjugate, inverse formula, worked examples for 3×3 and 4×4 matrices, and computational cost analysis.",
    "url": "https://www.learnmathclass.com/linear-algebra/determinants/cofactors",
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
      "name": "Cofactors and Laplace Expansion"
    },
    "teaches": [
      "Computing minors of a matrix",
      "Cofactors and the checkerboard sign pattern",
      "Laplace expansion along rows and columns",
      "The cofactor matrix",
      "The adjugate and A·adj(A) = det(A)·I",
      "Adjugate formula for matrix inverse",
      "Computational complexity of cofactor expansion"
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
        "name": "Determinants",
        "item": "https://www.learnmathclass.com/linear-algebra/determinants"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Cofactors and Laplace Expansion",
        "item": "https://www.learnmathclass.com/linear-algebra/determinants/cofactors"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    rowTable: ciRowTable,
  };

  const demoUnits = {
    signs: demoUnitFrame({
      svg: determinantDiagrams["sign-pattern"],
      caption: 'The alternating sign board',
      text: 'Signs alternate from the top-left corner outward, so a position\'s sign depends only on whether its row and column indices sum to an even or an odd number. The board is fixed, independent of the matrix\'s contents, and it is the only thing separating a minor from a cofactor. Generate it at other sizes on the',
      href: '/linear-algebra/visual-tools/matrix-determinant',
      linkText: 'determinant visualizer',
    }),
    laplace: demoUnitFrame({
      svg: determinantDiagrams["cofactor-row"],
      caption: 'One row expanded, term by term',
      text: 'Each entry of the row is multiplied by the determinant of the matrix left when its own row and column are removed, and the sign board decides whether the term is added or subtracted. The recursion is visible: every minor is itself a determinant awaiting the same treatment. Expand along a column instead and check the answer matches on the',
      href: '/linear-algebra/visual-tools/matrix-determinant',
      linkText: 'determinant visualizer',
    }),
    laplaceColumn: demoUnitFrame({
      svg: determinantDiagrams['cofactor-col'],
      caption: 'Expanding down column 1',
      text: 'The same expansion, turned ninety degrees. The pivot is now a<sub>21</sub>, the second entry of the first column; its row and column are struck out, and what is left is the minor M<sub>21</sub>, shown alongside. Its sign comes from the same checkerboard, (&#8722;1)<sup>2+1</sup> = &#8722;1. Summing a<sub>i1</sub>C<sub>i1</sub> down the column gives exactly the determinant the row expansion gave. Run both directions on the',
      href: '/linear-algebra/visual-tools/matrix-determinant',
      linkText: 'determinant visualizer',
    }),
  };

  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-sign-factor', name: `Dropping the sign factor`, errorAt: 0,
        what: `The entries of the expansion row are multiplied by their minors $M_{ij}$ instead of their cofactors $C_{ij}$. The checkerboard signs never enter, so every term at a position where $i + j$ is odd comes out with the wrong sign.`,
        wrong: [`For the $4 \\times 4$ matrix of the worked example, expanding along row $1$ with the minors $M_{11} = 23$, $M_{12} = 12$, $M_{14} = -17$,
$$1 \\cdot 23 + 3 \\cdot 12 + 0$$
$$+ 2 \\cdot (-17) = 23 + 36 - 34$$
$$= 25$$`],
        right: [`The positions $(1,1), (1,2), (1,3), (1,4)$ carry the signs $+, -, +, -$, so $C_{12} = -12$ and $C_{14} = +17$.`, `$$1 \\cdot 23 + 3 \\cdot (-12) + 0$$
$$+ 2 \\cdot 17 = 23 - 36 + 34$$
$$= 21$$`],
        why: `The minors take all the effort, and once they are found the expansion looks finished. The $2 \\times 2$ minors already contain a minus sign of their own, in $ad - bc$, which makes it easy to believe the signs have been taken care of.`,
        check: `Expand along a second row. Along row $3$, which is $(0, 4, -1, 3)$, the minors are $M_{32} = -12$, $M_{33} = -3$, $M_{34} = 10$, and with the signs $-, +, -$ at those positions the sum is $4 \\cdot 12 + (-1)(-3) + 3 \\cdot (-10) = 48 + 3 - 30 = 21$, matching row $1$. Without signs the same row gives $4(-12) + (-1)(-3) + 3(10) = -15$, which disagrees with the $25$ from row $1$.` },
      { id: 'starting-every-row-with-a-plus-sign', name: `Starting every row with a plus sign`, errorAt: 1,
        what: `The signs $+, -, +$ are written down afresh at the start of every row or column instead of being read from the checkerboard. Along an odd-numbered row or column the pattern really does start with $+$, so the slip goes unnoticed there; along an even-numbered one every sign is reversed, and so is the determinant.`,
        wrong: [`For $A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$,`, `Row $2$ has the minors $M_{21} = 29$, $M_{22} = 8$, $M_{23} = -18$. With the signs $+, -, +$,
$$0 \\cdot 29 - 3 \\cdot 8 + (-2)(-18)$$
$$= 0 - 24 + 36 = 12$$`],
        right: [`For $A = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix}$,`, `The sign at position $(2,1)$ is $(-1)^{2+1} = -1$, so row $2$ runs $-, +, -$.`, `$$-0 \\cdot 29 + 3 \\cdot 8 - (-2)(-18)$$
$$= 0 + 24 - 36 = -12$$`, `Which matches the expansions along rows $1$ and $3$.`],
        why: `Most first examples are expanded along row $1$, where the pattern begins with $+$, and the habit is carried over to the other rows.`,
        check: `The first sign of row $i$ is $(-1)^{i+1}$, plus for odd rows and minus for even rows. If a second expansion gives the same size but the opposite sign, this slip is the usual cause.` },
      { id: 'forgetting-to-transpose-the-cofactors', name: `Forgetting to transpose the cofactors`, errorAt: 0,
        what: `The cofactor matrix itself is used as the adjugate. The identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\, I$ then fails, and so does the inverse formula built on it. The slip is invisible only when $\\operatorname{cof}(A)$ happens to be symmetric.`,
        wrong: [`With the running example,
$$A \\cdot \\operatorname{cof}(A)$$
$$= \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 3 & -2 \\\\ 4 & 1 & 6 \\end{pmatrix} \\begin{pmatrix} 20 & -8 & -12 \\\\ -29 & 8 & 18 \\\\ -13 & 4 & 6 \\end{pmatrix}$$
$$= \\begin{pmatrix} -118 & 28 & 72 \\\\ -61 & 16 & 42 \\\\ -27 & 0 & 6 \\end{pmatrix}$$`, `Which is not a multiple of $I$, so dividing it by $\\det(A) = -12$ does not give $A^{-1}$.`],
        right: [`Transpose first, $\\operatorname{adj}(A) = \\operatorname{cof}(A)^T$. The product is then $-12 \\, I$, as in the verification of the adjugate section.`],
        why: `The cofactor matrix is where all the work goes, and the transpose is a last step with no arithmetic in it. The cofactor $C_{ij}$ belongs to position $(i,j)$ of $A$, so it feels natural to leave it there.`,
        check: `Every diagonal entry of $A$ times the candidate adjugate is a Laplace expansion and must equal $\\det(A)$. Row $2$ of $A$ against column $2$ of the true adjugate gives $0(-29) + 3(8) + (-2)(18) = -12$; against column $2$ of $\\operatorname{cof}(A)$ it gives $0(-8) + 3(8) + (-2)(4) = 16$.` },
    ],
  };

  // ProofSteps 2026-11-08: "Why the adjugate identity holds" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$A \\cdot \\operatorname{adj}(A) = \\det(A) \\, I$' },
    steps: [
      { action: 'Write out one entry', math: '$\\displaystyle\\sum_{j=1}^{n} a_{ij} \\cdot [\\operatorname{adj}(A)]_{jk}$', why: 'The $(i,k)$ entry of the product $A \\cdot \\operatorname{adj}(A)$.' },
      { action: 'Use the transpose', math: '$\\displaystyle= \\sum_{j=1}^{n} a_{ij} \\, C_{kj}$', why: 'The adjugate is the transpose of the cofactor matrix.' },
      { action: 'Diagonal entries, $i = k$', math: '$\\displaystyle\\sum_{j=1}^{n} a_{ij} \\, C_{kj} = \\det(A)$', why: 'The sum is exactly the Laplace expansion of $\\det(A)$ along row $i$.' },
      { action: 'Off-diagonal entries, $i \\neq k$', math: '$\\displaystyle\\sum_{j=1}^{n} a_{ij} \\, C_{kj} = 0$', why: 'The entries of row $i$ meet the cofactors of a different row $k$. That is the determinant of a matrix with two identical rows, which is always zero.' },
    ],
    conclusion: { text: '$A \\cdot \\operatorname{adj}(A) = \\det(A) \\, I$', say: 'The diagonal entries equal $\\det(A)$ and the off-diagonal entries vanish.' },
  };

   return {
  props: {
    pageTheorems,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj7Table,
    cofactorChain,
    faqQuestions,
    schemas,
    seoData: {
      title: "Cofactors: Minors, Laplace Expansion & Adjugate | Learn Math Class",
      description: "Learn minors, cofactors, and Laplace expansion for determinants. Includes the cofactor matrix, adjugate, inverse formula, worked examples for 3×3 and 4×4 matrices, and computational cost analysis.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/determinants/cofactors",
      name: "Cofactors and Laplace Expansion"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps }

   export default function CofactorsPage({ pageTheorems, proofStepsData, pitfallData,
     seoData,
     sectionsContent,
     introContent,
     obj2Table,
     obj7Table,
     cofactorChain,
     faqQuestions,
     schemas, demoUnits, conceptIntroFigures
   }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `With the minors in hand, the natural guess is that a determinant is each entry times its minor, added up.`,
        content: [
          `Across row 1 of the matrix from the previous section, that means $2 \\cdot M_{11} + 5 \\cdot M_{12} + 1 \\cdot M_{13}$ — every entry weighted by the determinant of what is left when its row and column are removed.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `The plain sum comes out to 68, but the determinant is −12.`,
        content: [
          ciTable('rowTable'),
          `Flipping the sign of the middle term turns $68$ into $-12$, the correct value.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `The failure was predictable: even the 2 × 2 determinant ad − bc already carries a minus sign.`,
        content: [
          `Expanding $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ along its first row gives $a \\cdot d$ and $b \\cdot c$, and they must be subtracted, not added. Larger determinants inherit that alternation, like the colours of a chessboard: neighbouring positions always have opposite signs.`,
          `The exponent $i + j$ determines whether the sign is positive or negative. When $i + j$ is even, the cofactor equals the minor; when $i + j$ is odd, the cofactor is the negative of the minor. This produces a checkerboard of signs across the matrix:`,
          `@academic[formula_callout:Cofactors and the Sign Pattern
$$\\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [cofactor](!/linear-algebra/definitions#cofactor) $C_{ij}$ is the minor $M_{ij}$ with the sign of position $(i, j)$ on the checkerboard attached: $C_{ij} = (-1)^{i+j} M_{ij}$. Entries times their cofactors add up to the determinant.`,
        formula: [
          `The cofactor $C_{ij}$ attaches a prescribed sign to the minor:`,
          `@academic[formula_callout:cofactor_definition|Cofactor Definition|$$C_{ij} = (-1)^{i+j} \\, M_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#cofactor_definition]@`,
        ],
        footer: `So $C_{12} = (-1)^{3} \\cdot 8 = -8$, and $2 \\cdot 20 + 5 \\cdot (-8) + 1 \\cdot (-12) = -12$.`,
      },
      {
        id: 'kind',
        lead: `A cofactor is a signed minor: one number for each position of the matrix.`,
        content: [
          `Using the $3 \\times 3$ matrix from the previous section, the cofactors are:`,
          `@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{11} = (+1)(20) = 20, \\quad C_{12} = (-1)(8) = -8, \\quad C_{13} = (+1)(-12) = -12$$]@`,
          `@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{21} = (-1)(29) = -29, \\quad C_{22} = (+1)(8) = 8, \\quad C_{23} = (-1)(-18) = 18$$]@`,
          `@academic[formula_callout:Cofactors and the Sign Pattern
$$C_{31} = (+1)(-13) = -13, \\quad C_{32} = (-1)(-4) = 4, \\quad C_{33} = (+1)(6) = 6$$]@`,
          `Comparing cofactors to minors, entries at even-sum positions are unchanged while entries at odd-sum positions flip sign.`,
          <DiagramFrame
            key={'feature-matrix-cofactors-summary-cofactor-construction-chain-matrix'}
            id="cofactors-summary-cofactor-construction-chain-matrix"
            title="Summary: The Cofactor Construction Chain"
            source="/linear-algebra/determinants/cofactors"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'caveat',
        lead: `Read backwards, the sign rule is a test: a sign depends only on position, never on the entries.`,
        content: [
          `The pattern always starts with $+$ at position $(1,1)$ and alternates from there. The sign depends entirely on the position — the actual entries of the matrix play no role in determining it.`,
          <div key={'unit-signs'} dangerouslySetInnerHTML={{ __html: demoUnits.signs }} />,
          `Because the board never changes, the sign of a cofactor can always be read off its position without any computation.`,
          `The full expansion of a determinant by cofactors is the subject of the next section, [Laplace expansion along a row](!/linear-algebra/determinants/cofactors#3).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers Laplace expansion along a row and along a column, the cofactor matrix, the adjugate, and the computational cost.`,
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
            sheet={laDeterminantsNotationSheet}
            current={'/linear-algebra/determinants/cofactors'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-cofactor-expansion'} id="cofactor-expansion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-laplace'} dangerouslySetInnerHTML={{ __html: demoUnits.laplace }} />,
          `Expanding along a row with zeros in it kills those terms before their minors are ever computed, which is the only real economy available here.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a determinant by cofactor expansion](!/linear-algebra/determinants/methods/cofactor-expansion) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-laplaceColumn'} dangerouslySetInnerHTML={{ __html: demoUnits.laplaceColumn }} />,
          `Whichever row or column is chosen, the answer is the same, so the practical choice is always the line with the most zeros.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-adjugate-identity'} id="adjugate-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-adjugate-identity-steps'}
            id="adjugate-identity-steps"
            title="Why the adjugate identity holds"
            source="/linear-algebra/determinants/cofactors"
            related={false}
            before={"The argument above in four steps; use Next and Back to move through them."}
            after={"The off-diagonal step is the clever one: a sum that looks like nothing in particular is the expansion of a determinant with a repeated row."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
          `The identity itself asks nothing of $\\det(A)$. The adjugate is built entry by entry from the minors, so it exists for every square matrix, singular or not. For $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$, whose determinant is $0$, the adjugate is $\\begin{pmatrix} 4 & -2 \\\\ -2 & 1 \\end{pmatrix}$, and the product of the two matrices is the zero matrix, exactly as $\\det(A) \\, I$ predicts.`,
          `@academic[punchline:A row paired with its own cofactors gives the determinant; paired with another row's cofactors, it gives zero.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-cofactors-computational-cost-matrix'}
            id="cofactors-computational-cost-matrix"
            title="Computational Cost"
            source="/linear-algebra/determinants/cofactors"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          `These six are a chain rather than a list, and the order is not negotiable: a cofactor needs a minor, an expansion needs cofactors, the cofactor matrix collects them, the adjugate transposes it, and the inverse formula divides by the determinant. Each definition exists because the next one requires it, which is why the terminology is worth learning in one pass rather than six.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="cofactor-chain"
            title="The cofactor construction chain"
            source="/linear-algebra/determinants/cofactors"
          >
            <IdentitySheet data={cofactorChain} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The identity $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ is the destination, and it is more general than the inverse formula it produces. It holds for every square matrix, singular ones included — where it says $A \\cdot \\operatorname{adj}(A) = O$, which is informative rather than vacuous. Dividing by $\\det(A)$ is the last step, and it is the only step that requires a hypothesis.`,
          `None of this is how anything is computed. A minor is a determinant, so every level of the recursion multiplies the work by another factor of $n$ — the adjugate of a $5 \\times 5$ matrix means twenty-five $4 \\times 4$ determinants, each of which means four $3 \\times 3$ determinants. Reduction computes a determinant in $\\tfrac{2}{3}n^3$ operations and factorization inverts in $2n^3$. What the chain provides instead is a closed form, and closed forms are what proofs and symbolic work need.`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="cofactor-pitfalls"
            title="Common pitfalls with cofactors"
            source="/linear-algebra/determinants/cofactors"
            after={sectionsContent.obj9.after}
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
        title:`Cofactors and Minors FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Minors, Cofactors, and the Adjugate</h1>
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