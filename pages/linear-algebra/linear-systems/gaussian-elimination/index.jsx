// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj10 aggregation, obj12 summary capstone)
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
//   "Gaussian elimination",
//   "row reduction",
//   "forward elimination",
//   "back substitution",
//   "Gauss-Jordan elimination",
//   "elementary row operations",
//   "pivot position",
//   "row echelon form",
//   "reduced row echelon form",
//   "augmented matrix reduction",
//   "partial pivoting",
//   "parametric vector form",
//   "Gaussian elimination examples",
//   "computational cost elimination"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj2 — aggregation: reference card for the three elementary row operations
// const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Notation</th>
//       <th style="${tableHeaders.aggregation}">Effect on the system</th>
//       <th style="${tableHeaders.aggregation}">Reverse operation</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row swap</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>i</sub> ↔ R<sub>j</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reorders two equations; used to place a nonzero entry into the pivot position</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the same swap R<sub>i</sub> ↔ R<sub>j</sub></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row scaling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k · R<sub>i</sub> → R<sub>i</sub> &nbsp;(k ≠ 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rescales one equation; used to make pivots equal to 1 in RREF</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scaling the same row by 1 / k</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Row addition</td>
//       <td style="padding: 12px 15px; color: #34495e;">R<sub>i</sub> + c · R<sub>j</sub> → R<sub>i</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">replaces one equation by a combination; this is the operation that actually eliminates entries</td>
//       <td style="padding: 12px 15px; color: #34495e;">R<sub>i</sub> − c · R<sub>j</sub> → R<sub>i</sub></td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — aggregation: cost by phase and against alternatives
// const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Phase or method (n × n system)</th>
//       <th style="${tableHeaders.aggregation}">Approximate operation count</th>
//       <th style="${tableHeaders.aggregation}">Comment</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forward elimination (produces REF)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ (2/3) n³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dominant cost of Gaussian elimination</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Back substitution after REF</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ n²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negligible compared to forward elimination</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gauss-Jordan (forward + backward to RREF)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ n³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">backward pass roughly doubles the forward pass</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computing <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">A⁻¹</a> explicitly, then x = A⁻¹b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ 2 n³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">roughly 3× the cost of direct elimination</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants/applications" style="${linkStyle}">Cramer&apos;s rule</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">(n + 1) determinants, each O(n³) via row reduction</td>
//       <td style="padding: 12px 15px; color: #34495e;">orders of magnitude slower than elimination for large n; cofactor-expansion routes are O(n!), astronomically slow</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj12 — summary capstone: the algorithm's workflow at a glance
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Stage</th>
//       <th style="${tableHeaders.summary}">What happens</th>
//       <th style="${tableHeaders.summary}">Output / next step</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Input</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">augmented matrix [A | b] representing A x = b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ready for forward elimination</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forward elimination</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sweep left-to-right; row swaps (with partial pivoting if numerical) and row additions zero entries below each pivot</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row echelon form (REF)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Classify columns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify pivot columns (determined variables) and free columns (parameters); check for a contradiction row [0 ⋯ 0 | d ≠ 0]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank, free variables, solvability verdict</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Read solution — option A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">back substitution: solve each pivot variable from the bottom row upward</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit values (or parametric expressions) for each variable</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Read solution — option B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Gauss-Jordan: continue with row addition and scaling to zero entries above each pivot and make pivots = 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduced row echelon form (RREF); solution by direct inspection</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Output</td>
//       <td style="padding: 12px 15px; color: #34495e;">single point (unique), parametric vector form x<sub>p</sub> + free directions (infinitely many), or &quot;no solution&quot; (inconsistent)</td>
//       <td style="padding: 12px 15px; color: #34495e;">the solution set of A x = b</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `The Goal`,
// //     content: `The input is an augmented matrix $[A \\mid \\mathbf{b}]$ representing a linear system $A\\mathbf{x} = \\mathbf{b}$. The output is an equivalent system — one with exactly the same solution set — in a form simple enough that the solution can be read off directly or obtained with minimal effort.

// // The "simple form" is [echelon form](!/linear-algebra/linear-systems/echelon-form): a staircase pattern where the leading entry of each row is to the right of the leading entry of the row above, and everything below each leading entry is zero. Once the augmented matrix is in echelon form, the solution is extracted by back substitution — solving from the last equation upward.

// // Optionally, the reduction can continue to reduced row echelon form (RREF), where each leading entry is $1$ and is the only nonzero entry in its column. In RREF, the solution is visible by inspection.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Three Elementary Row Operations`,
// //     content: `Gaussian elimination uses three operations, each of which transforms the augmented matrix without changing the solution set.

// // Row swap ($R_i \\leftrightarrow R_j$): interchange two rows. This reorders the equations — a cosmetic change that is sometimes necessary to place a nonzero entry in the pivot position.

// // Row scaling ($kR_i \\to R_i$, $k \\neq 0$): multiply every entry in a row by a nonzero scalar. This rescales one equation. Multiplying by zero is forbidden because it would destroy information.

// // Row addition ($R_i + cR_j \\to R_i$): add $c$ times row $j$ to row $i$, replacing row $i$ with the result. This is the operation that actually eliminates entries — by choosing $c$ appropriately, a targeted entry becomes zero.

// // Each operation is reversible: swapping the same pair undoes the swap, scaling by $1/k$ undoes scaling by $k$, and subtracting $c$ times row $j$ from row $i$ undoes the addition. Reversibility guarantees that no solutions are created or lost. Each operation also corresponds to left-multiplication by an [elementary matrix](!/linear-algebra/matrix/operations), connecting the algorithm to the theory of [matrix factorization](!/linear-algebra/decompositions).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Forward Elimination`,
// //     content: `Forward elimination is the first phase of the algorithm. It sweeps through the augmented matrix from left to right, top to bottom, creating zeros below each pivot.

// // Start with the leftmost column that contains a nonzero entry. Identify a nonzero entry in that column to serve as the pivot — if the entry in the current top row is zero, swap that row with a row below that has a nonzero entry in this column. Then use row addition to eliminate every entry below the pivot: for each row $i$ below the pivot row, add $-\\frac{a_{ij}}{a_{pj}}$ times the pivot row to row $i$, zeroing out the $(i, j)$ entry.

// // Move one column to the right and one row down, and repeat the process on the submatrix below and to the right of the current pivot. Continue until no rows or columns remain to process.

// // The result is a matrix in row echelon form: a staircase of pivots descending from upper-left to lower-right, with zeros filling in below and to the left of each pivot. Any rows that are entirely zero sit at the bottom.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Pivots and Pivot Positions`,
// //     content: `A pivot is the leading (leftmost) nonzero entry in each row of the echelon form. The column containing a pivot is a pivot column; every other column is a free column.

// // The number of pivots equals the [rank](!/linear-algebra/matrix/rank) of the coefficient matrix. Pivot columns correspond to determined variables (pivot variables) whose values are fixed once the free variables are assigned. Free columns correspond to free variables (parameters) that can take any real value.

// // If every column of $A$ is a pivot column, the system has no free variables and the solution (if it exists) is unique. If at least one column is free, the solution set (if nonempty) is infinite, parametrized by the free variables. The distinction between pivot and free columns is the structural core of the algorithm — it determines both the form and the dimension of the solution set.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Back Substitution`,
// //     content: `Once the augmented matrix is in row echelon form, the solution is obtained by solving from the bottom row upward.

// // The last nonzero row contains the fewest unknowns — typically one pivot variable in terms of free variables and a constant. Solve for that pivot variable. Substitute the result into the row above, which now also becomes solvable for its pivot variable. Continue upward until every pivot variable is expressed in terms of the free variables and the constants from $\\mathbf{b}$.

// // ## Worked Example

// // $$\\left(\\begin{array}{ccc|c} 2 & -1 & 3 & 9 \\\\ 0 & 4 & -2 & 6 \\\\ 0 & 0 & 5 & 10 \\end{array}\\right)$$

// // The bottom row gives $5x_3 = 10$, so $x_3 = 2$. The middle row gives $4x_2 - 2(2) = 6$, so $4x_2 = 10$ and $x_2 = 5/2$. The top row gives $2x_1 - 5/2 + 3(2) = 9$, so $2x_1 = 9 + 5/2 - 6 = 11/2$ and $x_1 = 11/4$.

// // Each step required only previously solved variables. The process terminates in $n$ steps, with the solution fully determined.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Gauss-Jordan Elimination`,
// //     content: `Gauss-Jordan elimination extends the forward pass with a backward pass that creates zeros above each pivot as well, and scales each pivot to $1$. The result is [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) (RREF), where every pivot variable is already isolated in its row.

// // After forward elimination produces REF, continue by working from the bottom pivot upward. For each pivot, add appropriate multiples of its row to the rows above to eliminate all entries above the pivot. Then scale the pivot row so the pivot entry becomes $1$.

// // The payoff is that in RREF, the solution is visible by direct inspection — no back substitution is needed. Each pivot row reads "$x_i = \\text{(expression in free variables and constants)}$." The trade-off is that the backward pass requires additional row operations, roughly doubling the total work compared to forward elimination alone.

// // For hand computation, the choice between back substitution (stop at REF) and Gauss-Jordan (continue to RREF) is a matter of preference. For computer implementations, both approaches are standard.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Worked Example: Unique Solution`,
// //     content: `Solve the system

// // $$x_1 + 2x_2 - x_3 = 3, \\quad 2x_1 + 5x_2 + x_3 = 8, \\quad 3x_1 + 8x_2 + 2x_3 = 13$$

// // Form the augmented matrix and apply forward elimination:

// // $$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 8 \\\\ 3 & 8 & 2 & 13 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1,\\; R_3 - 3R_1} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 2 & 5 & 4 \\end{array}\\right)$$

// // $$\\xrightarrow{R_3 - 2R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 0 & -1 & 0 \\end{array}\\right)$$

// // Three pivots in three columns — unique solution. Back substitution: row $3$ gives $-x_3 = 0$, so $x_3 = 0$. Row $2$ gives $x_2 + 3(0) = 2$, so $x_2 = 2$. Row $1$ gives $x_1 + 2(2) - 0 = 3$, so $x_1 = -1$.

// // Verification: $-1 + 4 - 0 = 3$, $-2 + 10 + 0 = 8$, $-3 + 16 + 0 = 13$. All three equations are satisfied.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Worked Example: Infinitely Many Solutions`,
// //     content: `Solve the system

// // $$x_1 - x_2 + 2x_3 + x_4 = 3, \\quad 2x_1 - 2x_2 + 5x_3 + 4x_4 = 8$$

// // Two equations in four unknowns — more unknowns than equations, so the solution (if it exists) cannot be unique. Form and reduce:

// // $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 2 & -2 & 5 & 4 & 8 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 2 & 2 \\end{array}\\right)$$

// // Pivots in columns $1$ and $3$. Columns $2$ and $4$ are free. Let $x_2 = s$ and $x_4 = t$. Row $2$ gives $x_3 = 2 - 2t$. Row $1$ gives $x_1 = 3 + s - 2(2 - 2t) - t = -1 + s + 3t$.

// // The general solution in parametric vector form:

// // $$\\mathbf{x} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 1 \\end{pmatrix}$$

// // The solution set is a two-dimensional plane in $\\mathbb{R}^4$, passing through $(-1, 0, 2, 0)$ and spanned by two direction vectors.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Worked Example: No Solution`,
// //     content: `Solve the system

// // $$x_1 + x_2 = 2, \\quad 2x_1 + 2x_2 = 3$$

// // Form and reduce:

// // $$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 2 & 2 & 3 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & -1 \\end{array}\\right)$$

// // The second row reads $0x_1 + 0x_2 = -1$, which is the equation $0 = -1$. This is a contradiction — no values of $x_1$ and $x_2$ can satisfy it.

// // The system is inconsistent. Geometrically, the two equations represent parallel lines in $\\mathbb{R}^2$: $x_1 + x_2 = 2$ and $x_1 + x_2 = 3/2$ (the second equation, after dividing by $2$). Parallel lines with different intercepts never intersect.

// // Inconsistency is always detectable in echelon form: a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ means $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$, and by the [Rouché-Capelli theorem](!/linear-algebra/linear-systems/solvability), no solution exists.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Computational Cost`,
// //     content: `Forward elimination on an $n \\times n$ system requires roughly $\\frac{2}{3}n^3$ arithmetic operations (multiplications and additions). The cost comes from the nested loop structure: for each of the $n$ pivot columns, elimination involves $O(n)$ rows, each requiring $O(n)$ operations.

// // Back substitution requires roughly $n^2$ operations — a negligible addition compared to forward elimination. Gauss-Jordan elimination (continuing to RREF) raises the total to roughly $n^3$, because the backward pass does comparable work to the forward pass.

// // These costs are dramatically better than the alternatives for large systems. [Cramer's rule](!/linear-algebra/determinants/applications) requires $n + 1$ [determinant](!/linear-algebra/determinants) evaluations, each costing $O(n^3)$ via row reduction or $O(n!)$ via cofactor expansion — orders of magnitude slower. Computing the [inverse](!/linear-algebra/matrix/inverse) explicitly costs roughly $2n^3$ operations. Gaussian elimination is the standard baseline against which all other direct methods are measured.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Partial Pivoting`,
// //     content: `In exact arithmetic, any nonzero entry can serve as a pivot. In floating-point arithmetic, the choice matters. A very small pivot amplifies rounding errors — dividing by a number close to zero magnifies any imprecision in the numerator.

// // Partial pivoting addresses this by modifying the pivot selection step. At each stage, instead of using whatever nonzero entry happens to sit in the pivot position, the algorithm scans the entries below (and including) the current position in the pivot column and swaps the row with the largest absolute value into the pivot position. This keeps the multipliers $-a_{ij}/a_{pj}$ small, which limits the accumulation of rounding error.

// // Partial pivoting does not change the mathematical structure of Gaussian elimination — it only changes which row swaps are performed. The echelon form, the rank, the pivots, and the solution are all the same in exact arithmetic. The difference is entirely numerical: partial pivoting makes the computation stable.

// // Every serious numerical implementation of Gaussian elimination uses partial pivoting by default. In the [LU decomposition](!/linear-algebra/decompositions/lower-upper), the row swaps are recorded in a permutation matrix $P$, giving the factorization $PA = LU$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj12: {
// //     title: `Summary: The Algorithm at a Glance`,
// //     content: `Gaussian elimination splits cleanly into a small number of stages — preparing the augmented matrix, reducing it forward, classifying columns as pivot or free, and reading the solution by back substitution or Gauss-Jordan. The table below collects each stage alongside what happens in it and what the next step receives as input, providing a single-page workflow card for the procedure.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // formulas-injected: v1 | 2026-06-16 | 1 callout (obj2 elementary_row_operations prose-insert/aggregation)

// const sectionsContent = {
//   obj1: {
//     title: `The Goal`,
//     content: `The input is an augmented matrix $[A \\mid \\mathbf{b}]$ representing a linear system $A\\mathbf{x} = \\mathbf{b}$. The output is an equivalent system — one with exactly the same solution set — in a form simple enough that the solution can be read off directly or obtained with minimal effort.

// The "simple form" is [echelon form](!/linear-algebra/linear-systems/echelon-form): a staircase pattern where the leading entry of each row is to the right of the leading entry of the row above, and everything below each leading entry is zero. Once the augmented matrix is in echelon form, the solution is extracted by back substitution — solving from the last equation upward.

// Optionally, the reduction can continue to reduced row echelon form (RREF), where each leading entry is $1$ and is the only nonzero entry in its column. In RREF, the solution is visible by inspection.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Three Elementary Row Operations`,
//     content: `Gaussian elimination uses three operations, each of which transforms the augmented matrix without changing the solution set:

// @academic[formula_callout:elementary_row_operations|Elementary Row Operations|$$\\begin{aligned} R_i &\\leftrightarrow R_j \\quad \\text{(swap)} \\\\ kR_i &\\to R_i, \\quad k \\neq 0 \\quad \\text{(scaling)} \\\\ R_i + cR_j &\\to R_i \\quad \\text{(addition)} \\end{aligned}$$]@
// @academic[formulas_link:/linear-algebra/formulas#elementary_row_operations]@

// Row swap ($R_i \\leftrightarrow R_j$): interchange two rows. This reorders the equations — a cosmetic change that is sometimes necessary to place a nonzero entry in the pivot position.

// Row scaling ($kR_i \\to R_i$, $k \\neq 0$): multiply every entry in a row by a nonzero scalar. This rescales one equation. Multiplying by zero is forbidden because it would destroy information.

// Row addition ($R_i + cR_j \\to R_i$): add $c$ times row $j$ to row $i$, replacing row $i$ with the result. This is the operation that actually eliminates entries — by choosing $c$ appropriately, a targeted entry becomes zero.

// Each operation is reversible: swapping the same pair undoes the swap, scaling by $1/k$ undoes scaling by $k$, and subtracting $c$ times row $j$ from row $i$ undoes the addition. Reversibility guarantees that no solutions are created or lost. Each operation also corresponds to left-multiplication by an [elementary matrix](!/linear-algebra/matrix/operations), connecting the algorithm to the theory of [matrix factorization](!/linear-algebra/decompositions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Forward Elimination`,
//     content: `Forward elimination is the first phase of the algorithm. It sweeps through the augmented matrix from left to right, top to bottom, creating zeros below each pivot.

// Start with the leftmost column that contains a nonzero entry. Identify a nonzero entry in that column to serve as the pivot — if the entry in the current top row is zero, swap that row with a row below that has a nonzero entry in this column. Then use row addition to eliminate every entry below the pivot: for each row $i$ below the pivot row, add $-\\frac{a_{ij}}{a_{pj}}$ times the pivot row to row $i$, zeroing out the $(i, j)$ entry.

// Move one column to the right and one row down, and repeat the process on the submatrix below and to the right of the current pivot. Continue until no rows or columns remain to process.

// The result is a matrix in row echelon form: a staircase of pivots descending from upper-left to lower-right, with zeros filling in below and to the left of each pivot. Any rows that are entirely zero sit at the bottom.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Pivots and Pivot Positions`,
//     content: `A pivot is the leading (leftmost) nonzero entry in each row of the echelon form. The column containing a pivot is a pivot column; every other column is a free column.

// The number of pivots equals the [rank](!/linear-algebra/matrix/rank) of the coefficient matrix. Pivot columns correspond to determined variables (pivot variables) whose values are fixed once the free variables are assigned. Free columns correspond to free variables (parameters) that can take any real value.

// If every column of $A$ is a pivot column, the system has no free variables and the solution (if it exists) is unique. If at least one column is free, the solution set (if nonempty) is infinite, parametrized by the free variables. The distinction between pivot and free columns is the structural core of the algorithm — it determines both the form and the dimension of the solution set.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Back Substitution`,
//     content: `Once the augmented matrix is in row echelon form, the solution is obtained by solving from the bottom row upward.

// The last nonzero row contains the fewest unknowns — typically one pivot variable in terms of free variables and a constant. Solve for that pivot variable. Substitute the result into the row above, which now also becomes solvable for its pivot variable. Continue upward until every pivot variable is expressed in terms of the free variables and the constants from $\\mathbf{b}$.

// ## Worked Example

// $$\\left(\\begin{array}{ccc|c} 2 & -1 & 3 & 9 \\\\ 0 & 4 & -2 & 6 \\\\ 0 & 0 & 5 & 10 \\end{array}\\right)$$

// The bottom row gives $5x_3 = 10$, so $x_3 = 2$. The middle row gives $4x_2 - 2(2) = 6$, so $4x_2 = 10$ and $x_2 = 5/2$. The top row gives $2x_1 - 5/2 + 3(2) = 9$, so $2x_1 = 9 + 5/2 - 6 = 11/2$ and $x_1 = 11/4$.

// Each step required only previously solved variables. The process terminates in $n$ steps, with the solution fully determined.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Gauss-Jordan Elimination`,
//     content: `Gauss-Jordan elimination extends the forward pass with a backward pass that creates zeros above each pivot as well, and scales each pivot to $1$. The result is [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) (RREF), where every pivot variable is already isolated in its row.

// After forward elimination produces REF, continue by working from the bottom pivot upward. For each pivot, add appropriate multiples of its row to the rows above to eliminate all entries above the pivot. Then scale the pivot row so the pivot entry becomes $1$.

// The payoff is that in RREF, the solution is visible by direct inspection — no back substitution is needed. Each pivot row reads "$x_i = \\text{(expression in free variables and constants)}$." The trade-off is that the backward pass requires additional row operations, roughly doubling the total work compared to forward elimination alone.

// For hand computation, the choice between back substitution (stop at REF) and Gauss-Jordan (continue to RREF) is a matter of preference. For computer implementations, both approaches are standard.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Worked Example: Unique Solution`,
//     content: `Solve the system

// $$x_1 + 2x_2 - x_3 = 3, \\quad 2x_1 + 5x_2 + x_3 = 8, \\quad 3x_1 + 8x_2 + 2x_3 = 13$$

// Form the augmented matrix and apply forward elimination:

// $$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 8 \\\\ 3 & 8 & 2 & 13 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1,\\; R_3 - 3R_1} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 2 & 5 & 4 \\end{array}\\right)$$

// $$\\xrightarrow{R_3 - 2R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 0 & -1 & 0 \\end{array}\\right)$$

// Three pivots in three columns — unique solution. Back substitution: row $3$ gives $-x_3 = 0$, so $x_3 = 0$. Row $2$ gives $x_2 + 3(0) = 2$, so $x_2 = 2$. Row $1$ gives $x_1 + 2(2) - 0 = 3$, so $x_1 = -1$.

// Verification: $-1 + 4 - 0 = 3$, $-2 + 10 + 0 = 8$, $-3 + 16 + 0 = 13$. All three equations are satisfied.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Worked Example: Infinitely Many Solutions`,
//     content: `Solve the system

// $$x_1 - x_2 + 2x_3 + x_4 = 3, \\quad 2x_1 - 2x_2 + 5x_3 + 4x_4 = 8$$

// Two equations in four unknowns — more unknowns than equations, so the solution (if it exists) cannot be unique. Form and reduce:

// $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 2 & -2 & 5 & 4 & 8 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 2 & 2 \\end{array}\\right)$$

// Pivots in columns $1$ and $3$. Columns $2$ and $4$ are free. Let $x_2 = s$ and $x_4 = t$. Row $2$ gives $x_3 = 2 - 2t$. Row $1$ gives $x_1 = 3 + s - 2(2 - 2t) - t = -1 + s + 3t$.

// The general solution in parametric vector form:

// $$\\mathbf{x} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 1 \\end{pmatrix}$$

// The solution set is a two-dimensional plane in $\\mathbb{R}^4$, passing through $(-1, 0, 2, 0)$ and spanned by two direction vectors.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Worked Example: No Solution`,
//     content: `Solve the system

// $$x_1 + x_2 = 2, \\quad 2x_1 + 2x_2 = 3$$

// Form and reduce:

// $$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 2 & 2 & 3 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & -1 \\end{array}\\right)$$

// The second row reads $0x_1 + 0x_2 = -1$, which is the equation $0 = -1$. This is a contradiction — no values of $x_1$ and $x_2$ can satisfy it.

// The system is inconsistent. Geometrically, the two equations represent parallel lines in $\\mathbb{R}^2$: $x_1 + x_2 = 2$ and $x_1 + x_2 = 3/2$ (the second equation, after dividing by $2$). Parallel lines with different intercepts never intersect.

// Inconsistency is always detectable in echelon form: a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ means $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$, and by the [Rouché-Capelli theorem](!/linear-algebra/linear-systems/solvability), no solution exists.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Computational Cost`,
//     content: `Forward elimination on an $n \\times n$ system requires roughly $\\frac{2}{3}n^3$ arithmetic operations (multiplications and additions). The cost comes from the nested loop structure: for each of the $n$ pivot columns, elimination involves $O(n)$ rows, each requiring $O(n)$ operations.

// Back substitution requires roughly $n^2$ operations — a negligible addition compared to forward elimination. Gauss-Jordan elimination (continuing to RREF) raises the total to roughly $n^3$, because the backward pass does comparable work to the forward pass.

// These costs are dramatically better than the alternatives for large systems. [Cramer&apos;s rule](!/linear-algebra/determinants/applications) requires $n + 1$ [determinant](!/linear-algebra/determinants) evaluations, each costing $O(n^3)$ via row reduction or $O(n!)$ via cofactor expansion — orders of magnitude slower. Computing the [inverse](!/linear-algebra/matrix/inverse) explicitly costs roughly $2n^3$ operations. Gaussian elimination is the standard baseline against which all other direct methods are measured.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Partial Pivoting`,
//     content: `In exact arithmetic, any nonzero entry can serve as a pivot. In floating-point arithmetic, the choice matters. A very small pivot amplifies rounding errors — dividing by a number close to zero magnifies any imprecision in the numerator.

// Partial pivoting addresses this by modifying the pivot selection step. At each stage, instead of using whatever nonzero entry happens to sit in the pivot position, the algorithm scans the entries below (and including) the current position in the pivot column and swaps the row with the largest absolute value into the pivot position. This keeps the multipliers $-a_{ij}/a_{pj}$ small, which limits the accumulation of rounding error.

// Partial pivoting does not change the mathematical structure of Gaussian elimination — it only changes which row swaps are performed. The echelon form, the rank, the pivots, and the solution are all the same in exact arithmetic. The difference is entirely numerical: partial pivoting makes the computation stable.

// Every serious numerical implementation of Gaussian elimination uses partial pivoting by default. In the [LU decomposition](!/linear-algebra/decompositions/lower-upper), the row swaps are recorded in a permutation matrix $P$, giving the factorization $PA = LU$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Summary: The Algorithm at a Glance`,
//     content: `Gaussian elimination splits cleanly into a small number of stages — preparing the augmented matrix, reducing it forward, classifying columns as pivot or free, and reading the solution by back substitution or Gauss-Jordan. The table below collects each stage alongside what happens in it and what the next step receives as input, providing a single-page workflow card for the procedure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `The Workhorse Algorithm of Linear Algebra`,
//   content: `Gaussian elimination transforms a linear system into a simpler equivalent form by systematically applying row operations. Forward elimination creates zeros below each pivot, producing row echelon form. Back substitution then solves from the bottom up. The algorithm handles every case — unique solutions, infinitely many solutions, and inconsistent systems — within a single unified framework.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is Gaussian elimination?",
//     answer: "Gaussian elimination transforms a linear system into row echelon form using three elementary row operations: row swaps, row scaling, and adding multiples of one row to another. Forward elimination creates zeros below each pivot, then back substitution solves from the bottom up.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the difference between REF and RREF?",
//     answer: "Row echelon form (REF) has a staircase of pivots with zeros below each one — the solution requires back substitution. Reduced row echelon form (RREF) additionally has each pivot equal to 1 and zeros above each pivot, so the solution is visible by direct inspection.",
//     sectionId: "6"
//   },
//   obj3: {
//     question: "How do you know if a system has no solution?",
//     answer: "A system is inconsistent when row reduction produces a row of the form [0 0 ⋯ 0 | d] with d ≠ 0, representing the impossible equation 0 = d. This means rank([A | b]) > rank(A), and no solution exists.",
//     sectionId: "9"
//   },
//   obj4: {
//     question: "What are pivot and free variables?",
//     answer: "Pivot variables correspond to columns containing a pivot in the echelon form — their values are determined by back substitution. Free variables correspond to non-pivot columns and can take any real value. If there are free variables and the system is consistent, infinitely many solutions exist.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is partial pivoting?",
//     answer: "Partial pivoting selects the largest absolute value in the current pivot column and swaps it into the pivot position. This keeps multipliers small and limits rounding error accumulation in floating-point arithmetic. Every serious numerical implementation uses partial pivoting by default.",
//     sectionId: "11"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Gaussian Elimination",
//     "description": "Gaussian elimination: forward elimination, back substitution, Gauss-Jordan, row operations, pivots, worked examples for unique, infinite, and no-solution cases, partial pivoting, and cost.",
//     "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/gaussian-elimination",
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
//       "name": "Gaussian Elimination"
//     },
//     "teaches": [
//       "Three elementary row operations",
//       "Forward elimination to row echelon form",
//       "Pivots, pivot columns, and free variables",
//       "Back substitution procedure",
//       "Gauss-Jordan elimination to RREF",
//       "Worked examples: unique, infinite, and no solution",
//       "Parametric vector form for infinite solutions",
//       "Partial pivoting for numerical stability",
//       "Computational cost: 2n³/3 operations"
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
//         "name": "Linear Systems",
//         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Gaussian Elimination",
//         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/gaussian-elimination"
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
// //         url: "/linear-algebra/linear-systems/gaussian-elimination",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj2Table,
//     obj10Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Gaussian Elimination: Row Reduction | Learn Math Class",
//       description: "Gaussian elimination: forward elimination, back substitution, Gauss-Jordan, row operations, pivots, worked examples for unique, infinite, and no-solution cases, partial pivoting, and cost.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/linear-systems/gaussian-elimination",
//       name: "Gaussian Elimination"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {
// export default function GaussianEliminationPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj10Table,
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
//             key={'obj10-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj10Table }}
//           />,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Gaussian Elimination</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj10 aggregation, obj12 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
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
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import gaussEliminationDiagrams from '@/app/components/matrix-multiplication/gaussEliminationDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSystemsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-linear-systems'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Gaussian elimination solves a linear system with row operations, stage by stage. The page covers the three row operations, forward elimination and pivots, back substitution and Gauss-Jordan elimination, with worked examples for a unique solution, infinitely many solutions and no solution, and notes on partial pivoting.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="24.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="8.0" y="20.0" width="8.0" height="8.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="20.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="24.0" y="20.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="8.0" y="28.0" width="8.0" height="8.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="28.0" width="8.0" height="8.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="24.0" y="28.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="40" y="26" font-family="Georgia,serif" font-size="10" fill="#185FA5" text-anchor="middle">&#8594;</text><rect x="48.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="56.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="64.0" y="12.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="48.0" y="20.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="56.0" y="20.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="64.0" y="20.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="48.0" y="28.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="56.0" y="28.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#185FA5" stroke-width="0.8"/><rect x="64.0" y="28.0" width="8.0" height="8.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="52" y="26" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="52" y="34" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="60" y="34" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="40" y="56" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">R&#8322; &#8722; 2R&#8321;</text><text x="40" y="70" font-family="Georgia,serif" font-size="5.6" fill="#185FA5" text-anchor="middle">eliminate, then back substitute</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Computational Cost"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Phase or method (n × n system)","features":[{"id":"c1","name":"Approximate operation count","type":"text"},{"id":"c2","name":"Comment","type":"text"}],"items":[{"id":"r1","name":"Forward elimination (produces REF)","values":{"c1":"~ (2/3) n³","c2":"dominant cost of Gaussian elimination"}},{"id":"r2","name":"Back substitution after REF","values":{"c1":"~ n²","c2":"negligible compared to forward elimination"}},{"id":"r3","name":"Gauss-Jordan (forward + backward to RREF)","values":{"c1":"~ n³","c2":"backward pass adds up to roughly 50% to the forward pass"}},{"id":"r4","name":"Computing [A⁻¹](!/linear-algebra/matrix/inverse) explicitly, then x = A⁻¹b","values":{"c1":"~ 2 n³","c2":"roughly 3× the cost of direct elimination"}},{"id":"r5","name":"[Cramer's rule](!/linear-algebra/determinants/applications)","values":{"c1":"(n + 1) determinants, each O(n³) via row reduction","c2":"orders of magnitude slower than elimination for large n; cofactor-expansion routes are O(n!), astronomically slow"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("The Three Elementary Row Operations"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Notation","type":"text"},{"id":"c2","name":"Effect on the system","type":"text"},{"id":"c3","name":"Reverse operation","type":"text"}],"items":[{"id":"r1","name":"Row swap","values":{"c1":"Rᵢ ↔ Rⱼ","c2":"reorders two equations; used to place a nonzero entry into the pivot position","c3":"the same swap Rᵢ ↔ Rⱼ"}},{"id":"r2","name":"Row scaling","values":{"c1":"k · Rᵢ → Rᵢ (k ≠ 0)","c2":"rescales one equation; used to make pivots equal to 1 in RREF","c3":"scaling the same row by 1 / k"}},{"id":"r3","name":"Row addition","values":{"c1":"Rᵢ + c · Rⱼ → Rᵢ","c2":"replaces one equation by a combination; this is the operation that actually eliminates entries","c3":"Rᵢ − c · Rⱼ → Rᵢ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite", here: "#3" },
      { skill: "Solve a triangular system by back substitution", href: "/linear-algebra/linear-systems/methods/back-substitution", desc: "Solve the last equation first, then substitute upward one row at a time.", level: "composite", here: "#5" },
      { skill: "Solve a system by Gauss-Jordan elimination", href: "/linear-algebra/linear-systems/methods/gauss-jordan-elimination", desc: "Row-reduce all the way to reduced form, so each unknown can be read off its own row.", level: "composite", here: "#6" },
    ] },
    { title: "More linear system methods", items: [
      { skill: "Apply an elementary row operation", href: "/linear-algebra/linear-systems/methods#elementary-row-operations", desc: "One step of row reduction on an augmented matrix: swap two rows, scale a row by a nonzero number, or add a multiple of one row to another: $R_1 \\leftrightarrow R_2$, $\\frac{1}{2}R_1 \\to R_1$, $R_2 - 3R_1 \\to R_2$.", level: "atomic" },
      { skill: "Write the general solution in parametric vector form", href: "/linear-algebra/linear-systems/methods/parametric-solutions", desc: "Infinitely many solutions: a particular solution plus one direction vector per free variable.", level: "composite" },
      { skill: "Choose the right method to solve a linear system", href: "/linear-algebra/linear-systems/methods/which-system-method", desc: "A decision tree: what the question asks, a zero right-hand side, then the shape of the system.", level: "strategy" },
      { skill: "Reduce a matrix to row echelon form", href: "/linear-algebra/linear-systems/methods/row-echelon-form", desc: "Build the staircase: find each pivot, clear below it, move down and right, zero rows last.", level: "composite" },
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite" },
      { skill: "Solve a system with the inverse matrix", href: "/linear-algebra/linear-systems/methods/inverse-matrix-method", desc: "Write the system as Ax = b, find the inverse of A, and multiply: x is the inverse times b.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a system of equations by elimination", href: "/algebra/equations/methods/systems-elimination", desc: "Scale the equations so one variable has opposite coefficients, then add.", level: "composite" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find an inverse by Gauss-Jordan elimination", href: "/linear-algebra/matrix/methods/inverse-gauss-jordan", desc: "Row reduce $[A \\mid I]$ until the left half is $I$; the right half is then $A^{-1}$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/linear-systems/methods", label: "All linear system methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/linear-systems/gaussian-elimination')
const keyWords = [
  "Gaussian elimination",
  "row reduction",
  "forward elimination",
  "back substitution",
  "Gauss-Jordan elimination",
  "elementary row operations",
  "pivot position",
  "row echelon form",
  "reduced row echelon form",
  "augmented matrix reduction",
  "partial pivoting",
  "parametric vector form",
  "Gaussian elimination examples",
  "computational cost elimination"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj2 — aggregation: reference card for the three elementary row operations
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">Effect on the system</th>
      <th style="${tableHeaders.aggregation}">Reverse operation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row swap</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>i</sub> ↔ R<sub>j</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reorders two equations; used to place a nonzero entry into the pivot position</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the same swap R<sub>i</sub> ↔ R<sub>j</sub></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k · R<sub>i</sub> → R<sub>i</sub> &nbsp;(k ≠ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rescales one equation; used to make pivots equal to 1 in RREF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scaling the same row by 1 / k</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Row addition</td>
      <td style="padding: 12px 15px; color: #34495e;">R<sub>i</sub> + c · R<sub>j</sub> → R<sub>i</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">replaces one equation by a combination; this is the operation that actually eliminates entries</td>
      <td style="padding: 12px 15px; color: #34495e;">R<sub>i</sub> − c · R<sub>j</sub> → R<sub>i</sub></td>
    </tr>
  </tbody>
</table>
`

// obj10 — aggregation: cost by phase and against alternatives
const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Phase or method (n × n system)</th>
      <th style="${tableHeaders.aggregation}">Approximate operation count</th>
      <th style="${tableHeaders.aggregation}">Comment</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forward elimination (produces REF)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ (2/3) n³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dominant cost of Gaussian elimination</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Back substitution after REF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ n²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negligible compared to forward elimination</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gauss-Jordan (forward + backward to RREF)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ n³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">backward pass adds up to roughly 50% to the forward pass</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computing <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">A⁻¹</a> explicitly, then x = A⁻¹b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ 2 n³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">roughly 3× the cost of direct elimination</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/determinants/applications" style="${linkStyle}">Cramer&apos;s rule</a></td>
      <td style="padding: 12px 15px; color: #34495e;">(n + 1) determinants, each O(n³) via row reduction</td>
      <td style="padding: 12px 15px; color: #34495e;">orders of magnitude slower than elimination for large n; cofactor-expansion routes are O(n!), astronomically slow</td>
    </tr>
  </tbody>
</table>
`

// obj12 — summary capstone: the algorithm's workflow at a glance
// obj12 — the algorithm as stages, with the fork in how the answer is read
const eliminationStages = {
  kicker: 'Linear systems \u00B7 the algorithm',
  title: 'Gaussian elimination, stage by stage',
  tallyLabel: 'stages',
  intro: 'Two stages are compulsory and the third is a choice. Forward elimination and classification happen once; after that, back substitution and Gauss\u2013Jordan reach the same solution set by different amounts of work.',
  footnote: 'The whole algorithm is three [row operations](#2) applied until the shape is triangular, and every one of them is reversible \u2014 which is why the solution set is unchanged at every step. Elimination does not solve the system so much as rewrite it into a form where the solution can be read.',
  groups: [
    {
      heading: 'Compulsory \u2014 every system, every time',
      identities: [
        {
          name: 'Forward elimination',
          anchor: '#3',
          formula: '$[A \\mid \\mathbf{b}] \\to$ row echelon form',
          condition: 'swaps and row additions, left to right',
          key: true,
          note: 'Sweep column by column, using each pivot to zero everything beneath it. This is the expensive stage at roughly $\\tfrac{2}{3}n^3$ operations, and it is where [partial pivoting](#11) belongs \u2014 choosing the largest available pivot rather than the first nonzero one.',
        },
        {
          name: 'Classify the columns',
          anchor: '#4',
          formula: 'pivot columns vs free columns',
          condition: 'and check for $[\\,0 \\cdots 0 \\mid d \\neq 0\\,]$',
          key: true,
          note: 'Everything diagnostic happens here. The pivot count is the [rank](!/linear-algebra/matrix/rank), the free columns are the parameters, and a contradiction row settles [solvability](!/linear-algebra/linear-systems/solvability) before any solution is attempted.',
        },
      ],
    },
    {
      heading: 'A choice \u2014 two ways to read the answer',
      identities: [
        {
          name: 'Back substitution',
          anchor: '#5',
          formula: 'solve upward from the last pivot row',
          condition: 'stops at REF',
          note: 'Less arithmetic: roughly $n^2$ operations on top of the elimination, and no further row operations at all. The usual choice by hand and the one every numerical library uses, since the triangular form is already enough to solve from.',
        },
        {
          name: 'Gauss\u2013Jordan',
          anchor: '#6',
          formula: 'continue to reduced row echelon form',
          condition: 'zero above the pivots, scale pivots to $1$',
          strict: true,
          note: 'Roughly $50\\%$ more arithmetic than back substitution for the same solution, so it is not the method of choice for solving. Its value is elsewhere: the RREF is unique, which makes it the right form for reading a [null space basis](!/linear-algebra/linear-systems/echelon-form) or inverting a matrix.',
        },
      ],
    },
    {
      heading: 'What comes out',
      identities: [
        {
          name: 'The solution set',
          anchor: '#7',
          formula: 'a point, or $\\mathbf{x}_p + \\operatorname{Null}(A)$, or empty',
          condition: 'decided at the classification stage',
          note: 'Never anything else. Unique when every column has a pivot, a translated subspace when some do not, empty when a contradiction row appeared \u2014 and which of the three it is was known before the solution was computed.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `The Goal`,
//     content: `The input is an augmented matrix $[A \\mid \\mathbf{b}]$ representing a linear system $A\\mathbf{x} = \\mathbf{b}$. The output is an equivalent system — one with exactly the same solution set — in a form simple enough that the solution can be read off directly or obtained with minimal effort.

// The "simple form" is [echelon form](!/linear-algebra/linear-systems/echelon-form): a staircase pattern where the leading entry of each row is to the right of the leading entry of the row above, and everything below each leading entry is zero. Once the augmented matrix is in echelon form, the solution is extracted by back substitution — solving from the last equation upward.

// Optionally, the reduction can continue to reduced row echelon form (RREF), where each leading entry is $1$ and is the only nonzero entry in its column. In RREF, the solution is visible by inspection.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Three Elementary Row Operations`,
//     content: `Gaussian elimination uses three operations, each of which transforms the augmented matrix without changing the solution set.

// Row swap ($R_i \\leftrightarrow R_j$): interchange two rows. This reorders the equations — a cosmetic change that is sometimes necessary to place a nonzero entry in the pivot position.

// Row scaling ($kR_i \\to R_i$, $k \\neq 0$): multiply every entry in a row by a nonzero scalar. This rescales one equation. Multiplying by zero is forbidden because it would destroy information.

// Row addition ($R_i + cR_j \\to R_i$): add $c$ times row $j$ to row $i$, replacing row $i$ with the result. This is the operation that actually eliminates entries — by choosing $c$ appropriately, a targeted entry becomes zero.

// Each operation is reversible: swapping the same pair undoes the swap, scaling by $1/k$ undoes scaling by $k$, and subtracting $c$ times row $j$ from row $i$ undoes the addition. Reversibility guarantees that no solutions are created or lost. Each operation also corresponds to left-multiplication by an [elementary matrix](!/linear-algebra/matrix/operations), connecting the algorithm to the theory of [matrix factorization](!/linear-algebra/decompositions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Forward Elimination`,
//     content: `Forward elimination is the first phase of the algorithm. It sweeps through the augmented matrix from left to right, top to bottom, creating zeros below each pivot.

// Start with the leftmost column that contains a nonzero entry. Identify a nonzero entry in that column to serve as the pivot — if the entry in the current top row is zero, swap that row with a row below that has a nonzero entry in this column. Then use row addition to eliminate every entry below the pivot: for each row $i$ below the pivot row, add $-\\frac{a_{ij}}{a_{pj}}$ times the pivot row to row $i$, zeroing out the $(i, j)$ entry.

// Move one column to the right and one row down, and repeat the process on the submatrix below and to the right of the current pivot. Continue until no rows or columns remain to process.

// The result is a matrix in row echelon form: a staircase of pivots descending from upper-left to lower-right, with zeros filling in below and to the left of each pivot. Any rows that are entirely zero sit at the bottom.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Pivots and Pivot Positions`,
//     content: `A pivot is the leading (leftmost) nonzero entry in each row of the echelon form. The column containing a pivot is a pivot column; every other column is a free column.

// The number of pivots equals the [rank](!/linear-algebra/matrix/rank) of the coefficient matrix. Pivot columns correspond to determined variables (pivot variables) whose values are fixed once the free variables are assigned. Free columns correspond to free variables (parameters) that can take any real value.

// If every column of $A$ is a pivot column, the system has no free variables and the solution (if it exists) is unique. If at least one column is free, the solution set (if nonempty) is infinite, parametrized by the free variables. The distinction between pivot and free columns is the structural core of the algorithm — it determines both the form and the dimension of the solution set.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Back Substitution`,
//     content: `Once the augmented matrix is in row echelon form, the solution is obtained by solving from the bottom row upward.

// The last nonzero row contains the fewest unknowns — typically one pivot variable in terms of free variables and a constant. Solve for that pivot variable. Substitute the result into the row above, which now also becomes solvable for its pivot variable. Continue upward until every pivot variable is expressed in terms of the free variables and the constants from $\\mathbf{b}$.

// ## Worked Example

// $$\\left(\\begin{array}{ccc|c} 2 & -1 & 3 & 9 \\\\ 0 & 4 & -2 & 6 \\\\ 0 & 0 & 5 & 10 \\end{array}\\right)$$

// The bottom row gives $5x_3 = 10$, so $x_3 = 2$. The middle row gives $4x_2 - 2(2) = 6$, so $4x_2 = 10$ and $x_2 = 5/2$. The top row gives $2x_1 - 5/2 + 3(2) = 9$, so $2x_1 = 9 + 5/2 - 6 = 11/2$ and $x_1 = 11/4$.

// Each step required only previously solved variables. The process terminates in $n$ steps, with the solution fully determined.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Gauss-Jordan Elimination`,
//     content: `Gauss-Jordan elimination extends the forward pass with a backward pass that creates zeros above each pivot as well, and scales each pivot to $1$. The result is [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) (RREF), where every pivot variable is already isolated in its row.

// After forward elimination produces REF, continue by working from the bottom pivot upward. For each pivot, add appropriate multiples of its row to the rows above to eliminate all entries above the pivot. Then scale the pivot row so the pivot entry becomes $1$.

// The payoff is that in RREF, the solution is visible by direct inspection — no back substitution is needed. Each pivot row reads "$x_i = \\text{(expression in free variables and constants)}$." The trade-off is that the backward pass requires additional row operations, roughly doubling the total work compared to forward elimination alone.

// For hand computation, the choice between back substitution (stop at REF) and Gauss-Jordan (continue to RREF) is a matter of preference. For computer implementations, both approaches are standard.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Worked Example: Unique Solution`,
//     content: `Solve the system

// $$x_1 + 2x_2 - x_3 = 3, \\quad 2x_1 + 5x_2 + x_3 = 8, \\quad 3x_1 + 8x_2 + 2x_3 = 13$$

// Form the augmented matrix and apply forward elimination:

// $$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 8 \\\\ 3 & 8 & 2 & 13 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1,\\; R_3 - 3R_1} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 2 & 5 & 4 \\end{array}\\right)$$

// $$\\xrightarrow{R_3 - 2R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 0 & -1 & 0 \\end{array}\\right)$$

// Three pivots in three columns — unique solution. Back substitution: row $3$ gives $-x_3 = 0$, so $x_3 = 0$. Row $2$ gives $x_2 + 3(0) = 2$, so $x_2 = 2$. Row $1$ gives $x_1 + 2(2) - 0 = 3$, so $x_1 = -1$.

// Verification: $-1 + 4 - 0 = 3$, $-2 + 10 + 0 = 8$, $-3 + 16 + 0 = 13$. All three equations are satisfied.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Worked Example: Infinitely Many Solutions`,
//     content: `Solve the system

// $$x_1 - x_2 + 2x_3 + x_4 = 3, \\quad 2x_1 - 2x_2 + 5x_3 + 4x_4 = 8$$

// Two equations in four unknowns — more unknowns than equations, so the solution (if it exists) cannot be unique. Form and reduce:

// $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 2 & -2 & 5 & 4 & 8 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 2 & 2 \\end{array}\\right)$$

// Pivots in columns $1$ and $3$. Columns $2$ and $4$ are free. Let $x_2 = s$ and $x_4 = t$. Row $2$ gives $x_3 = 2 - 2t$. Row $1$ gives $x_1 = 3 + s - 2(2 - 2t) - t = -1 + s + 3t$.

// The general solution in parametric vector form:

// $$\\mathbf{x} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 1 \\end{pmatrix}$$

// The solution set is a two-dimensional plane in $\\mathbb{R}^4$, passing through $(-1, 0, 2, 0)$ and spanned by two direction vectors.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Worked Example: No Solution`,
//     content: `Solve the system

// $$x_1 + x_2 = 2, \\quad 2x_1 + 2x_2 = 3$$

// Form and reduce:

// $$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 2 & 2 & 3 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & -1 \\end{array}\\right)$$

// The second row reads $0x_1 + 0x_2 = -1$, which is the equation $0 = -1$. This is a contradiction — no values of $x_1$ and $x_2$ can satisfy it.

// The system is inconsistent. Geometrically, the two equations represent parallel lines in $\\mathbb{R}^2$: $x_1 + x_2 = 2$ and $x_1 + x_2 = 3/2$ (the second equation, after dividing by $2$). Parallel lines with different intercepts never intersect.

// Inconsistency is always detectable in echelon form: a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ means $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$, and by the [Rouché-Capelli theorem](!/linear-algebra/linear-systems/solvability), no solution exists.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Computational Cost`,
//     content: `Forward elimination on an $n \\times n$ system requires roughly $\\frac{2}{3}n^3$ arithmetic operations (multiplications and additions). The cost comes from the nested loop structure: for each of the $n$ pivot columns, elimination involves $O(n)$ rows, each requiring $O(n)$ operations.

// Back substitution requires roughly $n^2$ operations — a negligible addition compared to forward elimination. Gauss-Jordan elimination (continuing to RREF) raises the total to roughly $n^3$, because the backward pass does comparable work to the forward pass.

// These costs are dramatically better than the alternatives for large systems. [Cramer's rule](!/linear-algebra/determinants/applications) requires $n + 1$ [determinant](!/linear-algebra/determinants) evaluations, each costing $O(n^3)$ via row reduction or $O(n!)$ via cofactor expansion — orders of magnitude slower. Computing the [inverse](!/linear-algebra/matrix/inverse) explicitly costs roughly $2n^3$ operations. Gaussian elimination is the standard baseline against which all other direct methods are measured.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Partial Pivoting`,
//     content: `In exact arithmetic, any nonzero entry can serve as a pivot. In floating-point arithmetic, the choice matters. A very small pivot amplifies rounding errors — dividing by a number close to zero magnifies any imprecision in the numerator.

// Partial pivoting addresses this by modifying the pivot selection step. At each stage, instead of using whatever nonzero entry happens to sit in the pivot position, the algorithm scans the entries below (and including) the current position in the pivot column and swaps the row with the largest absolute value into the pivot position. This keeps the multipliers $-a_{ij}/a_{pj}$ small, which limits the accumulation of rounding error.

// Partial pivoting does not change the mathematical structure of Gaussian elimination — it only changes which row swaps are performed. The echelon form, the rank, the pivots, and the solution are all the same in exact arithmetic. The difference is entirely numerical: partial pivoting makes the computation stable.

// Every serious numerical implementation of Gaussian elimination uses partial pivoting by default. In the [LU decomposition](!/linear-algebra/decompositions/lower-upper), the row swaps are recorded in a permutation matrix $P$, giving the factorization $PA = LU$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Summary: The Algorithm at a Glance`,
//     content: `Gaussian elimination splits cleanly into a small number of stages — preparing the augmented matrix, reducing it forward, classifying columns as pivot or free, and reading the solution by back substitution or Gauss-Jordan. The table below collects each stage alongside what happens in it and what the next step receives as input, providing a single-page workflow card for the procedure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// formulas-injected: v1 | 2026-06-16 | 1 callout (obj2 elementary_row_operations prose-insert/aggregation)

// Concept introduction (section 1, "The Goal") — template A, definition
// last. Running instance: a full 3 × 3 system and an equivalent staircase
// system with solution (1, 2, 3). Old obj1 text is kept in
// sectionsContent.obj1, unused; its three passages and the fact aside are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciStairTable = ciTableOpen(['original system', 'equivalent staircase system']) +
  ciRow(['x + y + z = 6', 'x + y + z = 6']) +
  ciRow(['2x + 3y + z = 11', 'y − z = −1'], { shade: true }) +
  ciRow(['x + 2y + 3z = 14', '3z = 9'], { last: true, color: '#2563EB', cols: [1] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Goal`,
    content: `

The input is an augmented matrix $[A \\mid \\mathbf{b}]$ representing a linear system $A\\mathbf{x} = \\mathbf{b}$. The output is an equivalent system — [one with exactly the same solution set](https://linearalgebranotes.com/systems/elementary-row-operations#rule-solution-set) — in a form simple enough that the solution can be read off directly or obtained with minimal effort.

The "simple form" is [echelon form](!/linear-algebra/linear-systems/echelon-form): a staircase pattern where the leading entry of each row is to the right of the leading entry of the row above, and everything below each leading entry is zero. Once the augmented matrix is in echelon form, the solution is extracted by back substitution — solving from the last equation upward.

Optionally, the reduction can continue to reduced row echelon form (RREF), where each leading entry is $1$ and is the only nonzero entry in its column. In RREF, the solution is visible by inspection.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Three Elementary Row Operations`,
    content: `Gaussian elimination uses three operations, each of which transforms the augmented matrix without changing the solution set:

@academic[formula_callout:elementary_row_operations|Elementary Row Operations|$$\\begin{aligned} R_i &\\leftrightarrow R_j \\quad \\text{(swap)} \\\\ kR_i &\\to R_i, \\quad k \\neq 0 \\quad \\text{(scaling)} \\\\ R_i + cR_j &\\to R_i \\quad \\text{(addition)} \\end{aligned}$$]@
@academic[formulas_link:/linear-algebra/formulas#elementary_row_operations]@

Row swap ($R_i \\leftrightarrow R_j$): interchange two rows. This reorders the equations — a cosmetic change that is [sometimes necessary to place a nonzero entry in the pivot position](https://linearalgebranotes.com/systems/gaussian-elimination#rule-exchanges-suffice).

Row scaling ($kR_i \\to R_i$, $k \\neq 0$): multiply every entry in a row by a nonzero scalar. This rescales one equation. Multiplying by zero is forbidden because it would destroy information.

Row addition ($R_i + cR_j \\to R_i$): add $c$ times row $j$ to row $i$, replacing row $i$ with the result. This is the operation that actually eliminates entries — by choosing $c$ appropriately, a targeted entry becomes zero.

Each operation is reversible: swapping the same pair undoes the swap, scaling by $1/k$ undoes scaling by $k$, and subtracting $c$ times row $j$ from row $i$ undoes the addition. Reversibility guarantees that no solutions are created or lost. See [the rule on elementary operations](!#elementary-changes-equivalent).

Each operation also corresponds to left-multiplication by an [elementary matrix](!/linear-algebra/matrix/operations), connecting the algorithm to the theory of [matrix factorization](!/linear-algebra/decompositions).`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Elimination Notation`,
    lead: `The bar that keeps a system from being just a matrix, the arrow that must point at the right row, and the tilde that says “same solutions, different entries.”`,
    inherited: `Matrices and their entries — [matrix notation](!/linear-algebra/matrix/operations#notation); bold $\\mathbf{x}$, $\\mathbf{b}$ — [vector notation](!/linear-algebra/vectors/basic-operations#notation); $R_i \\leftrightarrow R_j$, $kR_i \\to R_i$, $R_i + cR_j \\to R_i$ are defined in **The Three Elementary Row Operations** above.`,
    entries: [
      {
        id: 'augmented-bar',
        tex: `$[A \\mid \\mathbf{b}]$`,
        read: `The augmented matrix — A, bar, b`,
        means: `The vertical bar is punctuation, not an operation: left of it, coefficient columns; right of it, the constants. The bar records where the $=$ signs of the original system stood, and it rides along unchanged through every row operation.`,
        cases: `Erase the bar and the object changes species — from a record of a **system** to a plain $m \\times (n{+}1)$ matrix. Multiple right-hand sides stack more columns behind the bar: $[A \\mid \\mathbf{b}_1 \\; \\mathbf{b}_2]$, the device that computes an [inverse](!/linear-algebra/matrix/inverse) via $[A \\mid I]$.`,
        alsoWritten: `$(A \\mid \\mathbf{b})$ with parentheses, matching this site's matrix brackets; some texts drop the bar entirely and trust the reader's memory — the bar exists so nobody has to.`,
        confusedWith: `A determinant or divisibility bar. The single upright stroke has many jobs; between matrix columns inside brackets it only ever separates.`,
      },
      {
        id: 'replacement-direction',
        tex: `$R_i + cR_j \\to R_i$`,
        read: `Row i plus c times row j, replacing row i`,
        means: `The arrow points at the row being **replaced** — that is the entire convention, and the entire hazard. In every legal addition step, the row that survives unscaled is the one being written over; row $j$ is only read, never changed.`,
        cases: `Texts disagree on the spelling: $R_i \\to R_i + cR_j$ (arrow first), $R_i := R_i + cR_j$ (assignment), $R_i' = R_i + cR_j$ (primes). Same operation throughout — but the illegal move $cR_j \\to R_i$, overwriting a row with a multiple of **another**, destroys information and no notation makes it legal.`,
        alsoWritten: `Annotations over a long arrow between displayed matrices — $\\xrightarrow{R_2 - 3R_1}$ — the compact form worked examples use.`,
        confusedWith: `The limit arrow. Same glyph as [approach](!/calculus/limits/two-sided#notation); here it means “becomes” — an update, not a tendency.`,
      },
      {
        id: 'row-equivalence-tilde',
        tex: `$A \\sim B$`,
        read: `A is row-equivalent to B`,
        means: `The tilde asserts that a chain of row operations connects $A$ to $B$ — entries differ, solution sets agree. It is precisely **not** equality: writing $=$ between elimination steps is the classic false statement, because the matrices are genuinely different.`,
        cases: `Every elimination chain is a chain of tildes ending in [echelon form](!/linear-algebra/linear-systems/echelon-form); the tilde is what licenses reading the final matrix's solutions as the first matrix's.`,
        alsoWritten: `$\\rightarrow$ between displayed matrices, arrow standing in for the tilde in worked examples — including this page's.`,
        confusedWith: `The tilde's other lives: [equivalent sets](!/set-theory/relationships) in set theory, “is distributed as” in statistics, $\\approx$'s single-stroke cousin for approximation. One squiggle, four fields, four meanings.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/linear-systems`,
    parentLabel: `Linear Systems`,
  },
  obj3: {
    title: `Forward Elimination`,
    content: `Forward elimination is the first phase of the algorithm. It sweeps through the augmented matrix from left to right, top to bottom, creating zeros below each pivot.

Start with the leftmost column that contains a nonzero entry. Identify a nonzero entry in that column to serve as the pivot — if the entry in the current top row is zero, swap that row with a row below that has a nonzero entry in this column. Then use row addition to eliminate every entry below the pivot: for each row $i$ below the pivot row, add $-\\frac{a_{ij}}{a_{pj}}$ times the pivot row to row $i$, zeroing out the $(i, j)$ entry.

@academic[pitfall,aside:true,width:35%:Updating two rows from each other at once
Doing $R_1 - R_2 \\to R_1$ and $R_2 - R_1 \\to R_2$ in one step on $x_1 + x_2 = 2$, $x_1 - x_2 = 0$ gives the rows $[0 \\; 2 \\mid 2]$ and $[0 \\; {-2} \\mid {-2}]$, which allow infinitely many solutions. $R_2 - R_1 \\to R_2$ alone gives the unique solution $x_1 = x_2 = 1$.
[Read more](!#pitfall-updating-two-rows-from-each-other-at-once)]@

Move one column to the right and one row down, and repeat the process on the submatrix below and to the right of the current pivot. Continue until no rows or columns remain to process.

[The result is a matrix in row echelon form](https://calculatematrix.com/matrix-calculators/ref#walkthrough): a staircase of pivots descending from upper-left to lower-right, with zeros filling in below and to the left of each pivot. Any rows that are entirely zero sit at the bottom.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Pivots and Pivot Positions`,
    content: `A pivot is the leading (leftmost) nonzero entry in each row of the echelon form. The column containing a pivot is a pivot column; every other column is a free column.

The number of pivots equals the [rank](!/linear-algebra/matrix/rank) of the coefficient matrix. Pivot columns correspond to determined variables (pivot variables) whose values are fixed once the free variables are assigned. Free columns correspond to free variables (parameters) that can take any real value.

If every column of $A$ is a pivot column, the system has no free variables and the solution (if it exists) is unique. If at least one column is free, the solution set (if nonempty) is infinite, parametrized by the free variables. See [the number of solutions](!/linear-algebra/linear-systems/solvability#number-of-solutions).

The distinction between pivot and free columns is the structural core of the algorithm — it determines both the form and the dimension of the solution set.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Back Substitution`,
    content: `Once the augmented matrix is in row echelon form, the solution is obtained by [solving from the bottom row upward](https://linearalgebranotes.com/systems/gaussian-elimination#rule-back-substitution).

The last nonzero row contains the fewest unknowns — typically one pivot variable in terms of free variables and a constant. Solve for that pivot variable. Substitute the result into the row above, which now also becomes solvable for its pivot variable. Continue upward until every pivot variable is expressed in terms of the free variables and the constants from $\\mathbf{b}$.

## Worked Example

@academic[formula_callout:Back Substitution
$$\\left(\\begin{array}{ccc|c} 2 & -1 & 3 & 9 \\\\ 0 & 4 & -2 & 6 \\\\ 0 & 0 & 5 & 10 \\end{array}\\right)$$]@

The bottom row gives $5x_3 = 10$, so $x_3 = 2$. The middle row gives $4x_2 - 2(2) = 6$, so $4x_2 = 10$ and $x_2 = 5/2$. The top row gives $2x_1 - 5/2 + 3(2) = 9$, so $2x_1 = 9 + 5/2 - 6 = 11/2$ and $x_1 = 11/4$.

Each step required only previously solved variables. The process terminates in $n$ steps, with the solution fully determined.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Gauss-Jordan Elimination`,
    content: `Gauss-Jordan elimination extends the forward pass with a backward pass that creates zeros above each pivot as well, and scales each pivot to $1$. The result is [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) (RREF), where every pivot variable is already isolated in its row.

After forward elimination produces REF, continue by working from the bottom pivot upward. For each pivot, add appropriate multiples of its row to the rows above to [eliminate all entries above the pivot](https://calculatematrix.com/matrix-calculators/rref#algorithm). Then scale the pivot row so the pivot entry becomes $1$.

@academic[pitfall,aside:true,width:35%:Reading the answer off echelon form
Reading the last column of the echelon form in the back substitution example as the solution gives $(9, 6, 10)$, and already the bottom row fails: $5 \\cdot 10 \\neq 10$. That matrix is in REF, not RREF; the solution is $(11/4, 5/2, 2)$.
[Read more](!#pitfall-reading-the-answer-off-echelon-form)]@

The payoff is that in RREF, the solution is visible by direct inspection — no back substitution is needed. Each pivot row reads "$x_i = \\text{(expression in free variables and constants)}$." The trade-off is that the backward pass requires additional row operations, raising the total work by up to roughly $50\\%$ compared to forward elimination alone.

For hand computation, the choice between back substitution (stop at REF) and Gauss-Jordan (continue to RREF) is a matter of preference. For computer implementations, back substitution is the standard way to solve a system; Gauss-Jordan is used when the reduced form itself is wanted.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Worked Example: Unique Solution`,
    content: `Solve the system

@academic[formula_callout:Worked Example: Unique Solution
$$x_1 + 2x_2 - x_3 = 3, \\quad 2x_1 + 5x_2 + x_3 = 8, \\quad 3x_1 + 8x_2 + 2x_3 = 13$$]@

Form the augmented matrix and [apply forward elimination](https://calculatematrix.com/linear-systems/gaussian-elimination-calculator#walkthrough):

@academic[formula_callout:Worked Example: Unique Solution
$$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 8 \\\\ 3 & 8 & 2 & 13 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1,\\; R_3 - 3R_1} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 2 & 5 & 4 \\end{array}\\right)$$]@

@academic[formula_callout:Worked Example: Unique Solution
$$\\xrightarrow{R_3 - 2R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 2 \\\\ 0 & 0 & -1 & 0 \\end{array}\\right)$$]@

@academic[pitfall,aside:true,width:35%:Dropping the right-hand side
Applying $R_2 - 2R_1$ to the coefficients only keeps the constant $8$ instead of $8 - 2 \\cdot 3 = 2$. Back substitution then gives $(71, -28, 12)$, which fails the second equation: $14 \\neq 8$. The full row operation gives $(-1, 2, 0)$.
[Read more](!#pitfall-dropping-the-right-hand-side)]@

Three pivots in three columns — unique solution. Back substitution: row $3$ gives $-x_3 = 0$, so $x_3 = 0$. Row $2$ gives $x_2 + 3(0) = 2$, so $x_2 = 2$. Row $1$ gives $x_1 + 2(2) - 0 = 3$, so $x_1 = -1$.

Verification: $-1 + 4 - 0 = 3$, $-2 + 10 + 0 = 8$, $-3 + 16 + 0 = 13$. All three equations are satisfied.

To run the same elimination on your own system, use the [linear systems calculator](!/linear-algebra/calculators/linear-systems).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Worked Example: Infinitely Many Solutions`,
    content: `Solve the system

@academic[formula_callout:Worked Example: Infinitely Many Solutions
$$x_1 - x_2 + 2x_3 + x_4 = 3, \\quad 2x_1 - 2x_2 + 5x_3 + 4x_4 = 8$$]@

Two equations in four unknowns — more unknowns than equations, so the solution (if it exists) [cannot be unique](https://linearalgebranotes.com/systems/overdetermined-and-underdetermined-systems#rule-wide-not-unique). Form and reduce:

@academic[formula_callout:Worked Example: Infinitely Many Solutions
$$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 2 & -2 & 5 & 4 & 8 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 2 & 2 \\end{array}\\right)$$]@

Pivots in columns $1$ and $3$. Columns $2$ and $4$ are free. Let $x_2 = s$ and $x_4 = t$. Row $2$ gives $x_3 = 2 - 2t$. Row $1$ gives $x_1 = 3 + s - 2(2 - 2t) - t = -1 + s + 3t$.

The general solution in parametric vector form:

@academic[formula_callout:Worked Example: Infinitely Many Solutions
$$\\mathbf{x} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 1 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Dropping the free variable's own entry
Writing the $s$-vector as $(1, 0, 0, 0)$, without the $1$ for $x_2 = s$, gives at $s = 1, t = 0$ the point $(0, 0, 2, 0)$, where the first equation reads $4 = 3$. The direction vectors are $(1, 1, 0, 0)$ and $(3, 0, -2, 1)$.
[Read more](!#pitfall-dropping-the-free-variable-s-own-entry)]@

The solution set is a two-dimensional plane in $\\mathbb{R}^4$, passing through $(-1, 0, 2, 0)$ and spanned by two direction vectors.

Each row of the vector form belongs to one unknown, $x_1$ to $x_4$ from top to bottom. The constant vector is the solution with $s = t = 0$, and the vector multiplied by $s$ records how every unknown changes when $s$ grows by $1$ and $t$ stays fixed. Any choice of the two parameters, such as $s = 1, t = 0$, must give a point that satisfies both original equations.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Worked Example: No Solution`,
    content: `Solve the system

@academic[formula_callout:Worked Example: No Solution
$$x_1 + x_2 = 2, \\quad 2x_1 + 2x_2 = 3$$]@

Form and reduce:

@academic[formula_callout:Worked Example: No Solution
$$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 2 & 2 & 3 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & -1 \\end{array}\\right)$$]@

The second row reads $0x_1 + 0x_2 = -1$, which is the equation $0 = -1$. This is a contradiction — no values of $x_1$ and $x_2$ can satisfy it.

The system is inconsistent. Geometrically, the two equations represent parallel lines in $\\mathbb{R}^2$: $x_1 + x_2 = 2$ and $x_1 + x_2 = 3/2$ (the second equation, after dividing by $2$). Parallel lines with different intercepts never intersect.

@academic[pitfall,aside:true,width:35%:Treating a zero row as a contradiction
For $x_1 + x_2 = 2$, $2x_1 + 2x_2 = 4$, $R_2 - 2R_1$ leaves the row $[0 \\; 0 \\mid 0]$. Reading it as no solution is wrong: it says $0 = 0$, true for every pair, and the system has infinitely many solutions $(2 - s, s)$.
[Read more](!#pitfall-treating-a-zero-row-as-a-contradiction)]@

[Inconsistency is always detectable in echelon form](https://linearalgebranotes.com/systems/consistency#rule-elimination-test): a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ means $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$, and by the [Rouché-Capelli theorem](!/linear-algebra/linear-systems/solvability), no solution exists.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Computational Cost`,
    content: `Forward elimination on an $n \\times n$ system requires roughly $\\frac{2}{3}n^3$ arithmetic operations (multiplications and additions). [The cost comes from the nested loop structure](https://linearalgebranotes.com/systems/gaussian-elimination#cost): for each of the $n$ pivot columns, elimination involves $O(n)$ rows, each requiring $O(n)$ operations.

Back substitution requires roughly $n^2$ operations — a negligible addition compared to forward elimination. Gauss-Jordan elimination (continuing to RREF) raises the total to roughly $n^3$, because, in the classical form that clears above each pivot during the sweep, the backward pass adds about half the work of the forward pass.

These costs are dramatically better than the alternatives for large systems. [Cramer&apos;s rule](!/linear-algebra/determinants/applications) requires $n + 1$ [determinant](!/linear-algebra/determinants) evaluations, each costing $O(n^3)$ via row reduction or $O(n!)$ via cofactor expansion — orders of magnitude slower. Computing the [inverse](!/linear-algebra/matrix/inverse) explicitly costs roughly $2n^3$ operations. Gaussian elimination is the standard baseline against which all other direct methods are measured.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Partial Pivoting`,
    content: `In exact arithmetic, any nonzero entry can serve as a pivot. In floating-point arithmetic, the choice matters. A very small pivot amplifies rounding errors — dividing by a number close to zero magnifies any imprecision in the numerator.



Partial pivoting addresses this by modifying the pivot selection step. At each stage, instead of using whatever nonzero entry happens to sit in the pivot position, the algorithm scans the entries below (and including) the current position in the pivot column and swaps the row with the largest absolute value into the pivot position. [This keeps the multipliers](https://linearalgebranotes.com/systems/partial-pivoting#rule-multipliers-bounded) $-a_{ij}/a_{pj}$ small, which limits the accumulation of rounding error.

Partial pivoting does not change the mathematical structure of Gaussian elimination — it only changes which row swaps are performed. The pivot positions, the rank, and the solution are the same in exact arithmetic; only the echelon form and the pivot values can differ. The difference is entirely numerical: partial pivoting makes the computation stable.

Every serious numerical implementation of Gaussian elimination uses partial pivoting by default. In the [LU decomposition](!/linear-algebra/decompositions/lower-upper), the row swaps are recorded in a [permutation matrix](!/linear-algebra/matrix/types#12) $P$, giving the factorization $PA = LU$.

@academic[punchline:Pivoting never changes the answer in exact arithmetic; it decides whether a computer actually finds it.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Summary: The Algorithm at a Glance`,
    content: `Gaussian elimination splits cleanly into a small number of stages — preparing the augmented matrix, reducing it forward, classifying columns as pivot or free, and reading the solution by back substitution or Gauss-Jordan. The table below collects each stage alongside what happens in it and what the next step receives as input, providing a single-page workflow card for the procedure.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj13: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers in Gaussian elimination. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks one of the rules of elimination. Row operations are done one after another, an echelon form still needs back substitution, every operation includes the constant behind the bar, a free variable's own entry is $1$ in its direction vector, and a zero row is a contradiction only with a nonzero constant. Substituting the answer into the original equations catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `The Workhorse Algorithm of Linear Algebra`,
  content: `Gaussian elimination transforms a linear system into a simpler equivalent form by systematically applying row operations. Forward elimination creates zeros below each pivot, producing row echelon form. Back substitution then solves from the bottom up. The algorithm handles every case — unique solutions, infinitely many solutions, and inconsistent systems — within a single unified framework.

For step-by-step results on your own numbers, use the [Gaussian elimination](https://calculatematrix.com/linear-systems/gaussian-elimination-calculator) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added combining
// row operations in one step (pitfall box under "Forward Elimination"), the
// tiny-pivot wrong answer (fact box under "Partial Pivoting"), the Nine
// Chapters origin (fact box under "The Goal") and whether Gauss-Jordan is
// worth its cost (only in the "stage by stage" summary card).
const faqQuestions = {
  obj1: {
    question: "What is the bar doing in $[A \\mid \\mathbf{b}]$?",
    answer: "Separating, nothing more. It marks the array as a record of a system rather than a plain matrix, and erasing it changes the object's species into an ordinary $m \\times (n{+}1)$ matrix. The same device stacks more columns behind the bar for multiple right-hand sides, which is how $[A \\mid I]$ computes an inverse.",
    sectionId: "notation"
  },
  obj2: {
    question: "Can you overwrite a row with a multiple of a different row?",
    answer: "No, and no notation makes it legal. The valid replacement keeps the target row in the expression, as in $R_i \\to R_i + cR_j$, so the operation is reversible. Writing $cR_j \\to R_i$ discards whatever $R_i$ contained, destroying information the system needed and producing a matrix that is not row-equivalent to the original.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does the tilde in $A \\sim B$ mean approximately equal?",
    answer: "Not here, where it means row-equivalent: one matrix reaches the other through elementary row operations, so both describe the same solution set. The squiggle leads several lives across mathematics, marking equivalent sets in set theory and \"is distributed as\" in statistics, besides its single-stroke role as a cousin of the approximation sign.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can you do two row operations in one step?",
    answer: "Only if neither one changes a row the other reads. Worked examples put $R_2 - 2R_1$ and $R_3 - 3R_1$ over one arrow safely, because both read row $1$ and neither alters it. Doing $R_1 - R_2 \\to R_1$ and $R_2 - R_1 \\to R_2$ together on $x_1 + x_2 = 2$, $x_1 - x_2 = 0$ gives the rows $[0 \\; 2 \\mid 2]$ and $[0 \\; {-2} \\mid {-2}]$: the rank drops from $2$ to $1$, and the unique solution $(1, 1)$ looks like one of infinitely many.",
    sectionId: "3"
  },
  obj5: {
    question: "Can Gaussian elimination give a wrong answer on a computer?",
    answer: "Yes, when a tiny pivot is used without a row swap. Solving $10^{-20}x_1 + x_2 = 1$, $x_1 + x_2 = 2$ in double precision with $10^{-20}$ as the pivot needs the multiplier $10^{20}$, which swamps the second row, and the computer returns $x_1 = 0$ although the true value is $1$ to twenty decimal places. Partial pivoting swaps the rows first and gets $x_1 = x_2 = 1$.",
    sectionId: "11"
  },
  obj6: {
    question: "Did Gauss invent Gaussian elimination?",
    answer: "No, the method is far older than Gauss. The Chinese Nine Chapters on the Mathematical Art, compiled by the 1st century AD, sets out a system as columns of rods on a counting board, in effect an augmented matrix, and eliminates column against column, some 1,700 years before Gauss. Because the subtractions produce negative numbers, the same chapter also gives rules for working with them.",
    sectionId: "1"
  },
  obj7: {
    question: "Is Gauss-Jordan elimination worth the extra work?",
    answer: "For solving a system, usually not. Back substitution adds only about $n^2$ operations to the forward elimination, while the Gauss-Jordan backward pass raises the total from about $\\frac{2}{3}n^3$ to about $n^3$, roughly $50\\%$ more, for the same solution. It earns its cost when the reduced form itself is wanted: the RREF is unique, so it is the form to read a null space basis from, to invert a matrix through $[A \\mid I]$, or to compare two matrices.",
    sectionId: "12"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Gaussian Elimination",
    "description": "Gaussian elimination: forward elimination, back substitution, Gauss-Jordan, row operations, pivots, worked examples for unique, infinite, and no-solution cases, partial pivoting, and cost.",
    "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/gaussian-elimination",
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
      "name": "Gaussian Elimination"
    },
    "teaches": [
      "Three elementary row operations",
      "Forward elimination to row echelon form",
      "Pivots, pivot columns, and free variables",
      "Back substitution procedure",
      "Gauss-Jordan elimination to RREF",
      "Worked examples: unique, infinite, and no solution",
      "Parametric vector form for infinite solutions",
      "Partial pivoting for numerical stability",
      "Computational cost: 2n³/3 operations"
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
        "name": "Linear Systems",
        "item": "https://www.learnmathclass.com/linear-algebra/linear-systems"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Gaussian Elimination",
        "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/gaussian-elimination"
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
//         url: "/linear-algebra/linear-systems/gaussian-elimination",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    stairTable: ciStairTable,
  };

  const demoUnits = {
    forward: demoUnitFrame({
      svg: gaussEliminationDiagrams.eliminate,
      caption: 'Clearing one entry beneath a pivot',
      text: 'A multiple of the pivot row is being subtracted from the row below to put a zero under the pivot. Nothing about the solution set changes, because the operation is reversible &#8212; the same multiple added back restores the original. That reversibility is the licence for the whole algorithm. Step through a full elimination on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
    jordan: demoUnitFrame({
      svg: gaussEliminationDiagrams.rrefDone,
      caption: 'Reduced row echelon form reached',
      text: 'Pivots have been scaled to one and cleared above as well as below, so each pivot column now holds a single one and nothing else. At this point no back substitution is left: the values are sitting in the final column. Compare the effort against stopping at echelon form on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
    nosolution: demoUnitFrame({
      svg: gaussEliminationDiagrams.zeroError,
      caption: 'A row of zeros against a non-zero constant',
      text: 'The coefficients in this row have all been eliminated while the constant has not, so the row now asserts that zero equals something non-zero. One such row is enough to make the entire system inconsistent, regardless of how well the other rows behaved. Construct one deliberately on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
  };

  const rowOperationTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Three moves, all reversible',
    preface: 'Gaussian elimination uses only three operations on rows. Each one changes the system without changing its solutions, and each can be undone.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Only one move eliminates',
    conclusion: 'Swapping and scaling tidy the rows; adding a multiple of one row to another is the operation that actually creates the zeros.',
    root: { name: 'Elementary row operations', sub: '3 operations' },
    children: [
      { id: 'swap', name: 'Swap', symbol: '$R_i \\leftrightarrow R_j$', items: [
        { label: 'Does', text: 'reorders equations, fixes a zero pivot' }, { label: 'Undone by', text: 'the same swap' } ] },
      { id: 'scale', name: 'Scaling', symbol: '$kR_i,\\ k \\neq 0$', flag: true, warn: '$k = 0$ is forbidden', items: [
        { label: 'Undone by', text: 'scaling by $1/k$' } ] },
      { id: 'add', name: 'Addition', symbol: '$R_i + cR_j$', items: [
        { label: 'Does', text: 'eliminates entries' }, { label: 'Undone by', text: 'subtracting $cR_j$' } ] },
    ],
  };

  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj13 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'updating-two-rows-from-each-other-at-once', name: `Updating two rows from each other at once`, errorAt: 1,
        what: `Two row additions are carried out in the same step, and each one reads the other row before it has changed: $R_1 - R_2 \\to R_1$ and $R_2 - R_1 \\to R_2$ together. Each move on its own is a legal row operation, but the pair is not, and information is lost.`,
        wrong: [`For $x_1 + x_2 = 2$, $x_1 - x_2 = 0$,`, `$$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 1 & -1 & 0 \\end{array}\\right)$$
$$\\to \\left(\\begin{array}{cc|c} 0 & 2 & 2 \\\\ 0 & -2 & -2 \\end{array}\\right)$$`, `The second row is $-1$ times the first, so only $x_2 = 1$ remains, $x_1$ looks free, and the system seems to have infinitely many solutions.`],
        right: [`For $x_1 + x_2 = 2$, $x_1 - x_2 = 0$,`, `One operation, with the pivot row left as it is.`, `$$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 1 & -1 & 0 \\end{array}\\right)$$
$$\\xrightarrow{R_2 - R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & -2 & -2 \\end{array}\\right)$$`, `Row $2$ gives $x_2 = 1$ and row $1$ gives $x_1 = 1$: the unique solution $(1, 1)$.`],
        why: `Worked examples write several operations over one arrow, such as $R_2 - 2R_1,\\; R_3 - 3R_1$, and that looks as if any two operations can be combined. Those two are safe only because both read row $1$, which neither of them changes.`,
        check: `Row operations never change the rank. The coefficient matrix $\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ has rank $2$, but the wrong result has rank $1$, so a step was not a row operation.` },
      { id: 'reading-the-answer-off-echelon-form', name: `Reading the answer off echelon form`, errorAt: 0,
        what: `The last column of the augmented matrix is read as the solution as soon as the matrix is in row echelon form. That reading is valid only in reduced row echelon form, where every pivot is $1$ and is the only nonzero entry in its column.`,
        wrong: [`From the matrix of the back substitution example,
$$\\left(\\begin{array}{ccc|c} 2 & -1 & 3 & 9 \\\\ 0 & 4 & -2 & 6 \\\\ 0 & 0 & 5 & 10 \\end{array}\\right)$$`, `The values $x_1 = 9$, $x_2 = 6$, $x_3 = 10$ are read off.`],
        right: [`Back substitution from the bottom row gives $x_3 = 2$, then $x_2 = 5/2$, then $x_1 = 11/4$. Continuing to RREF gives the same values in the last column:
$$\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 11/4 \\\\ 0 & 1 & 0 & 5/2 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$`],
        why: `Both forms are staircases with zeros below the pivots, and in RREF the last column really is the answer, so the habit carries over to REF.`,
        check: `Substitute into the bottom row. With $x_3 = 10$ it reads $5 \\cdot 10 = 50$, not $10$. Before reading the last column, check that every pivot is $1$ and has zeros above it.` },
      { id: 'dropping-the-right-hand-side', name: `Dropping the right-hand side`, errorAt: 0,
        what: `A row operation is applied to the coefficients but not to the constant behind the bar. The coefficient part still reduces correctly, so nothing looks wrong until the end.`,
        wrong: [`In the unique-solution example, $R_2 - 2R_1$ turns $(2, 5, 1)$ into $(0, 1, 3)$ but the constant $8$ is kept.`, `$$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 8 \\\\ 0 & 2 & 5 & 4 \\end{array}\\right)$$`, `Then $R_3 - 2R_2$ gives
$$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 8 \\\\ 0 & 0 & -1 & -12 \\end{array}\\right)$$`, `Back substitution gives $x_3 = 12$, $x_2 = 8 - 36 = -28$ and $x_1 = 3 - 2(-28) + 12 = 71$.`],
        right: [`The constant becomes $8 - 2 \\cdot 3 = 2$, the third row ends in $0$ instead of $-12$, and back substitution gives $x_3 = 0$, $x_2 = 2$, $x_1 = -1$.`],
        why: `The bar sets the constants apart, and attention goes to the entries being eliminated, which all sit to the left of it.`,
        check: `Substitute into the original equations. The wrong answer $(71, -28, 12)$ satisfies the first and third equations, but the second gives $2(71) + 5(-28) + 12 = 14$, not $8$.` },
      { id: 'dropping-the-free-variable-s-own-entry', name: `Dropping the free variable's own entry`, errorAt: 0,
        what: `When the parametric vector form is assembled, each direction vector is filled in only from the pivot rows. The entry of the free variable itself, which equals its parameter, is left at $0$.`,
        wrong: [`From $x_1 = -1 + s + 3t$ and $x_3 = 2 - 2t$,
$$\\mathbf{x} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix}$$`],
        right: [`Write all four unknowns, including $x_2 = s$ and $x_4 = t$, and then split by parameter.`, `$$\\mathbf{x} = \\begin{pmatrix} -1 + s + 3t \\\\ s \\\\ 2 - 2t \\\\ t \\end{pmatrix}$$
$$= \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$$
$$+ t\\begin{pmatrix} 3 \\\\ 0 \\\\ -2 \\\\ 1 \\end{pmatrix}$$`],
        why: `The free variables never stand alone on the left of an equation from the echelon form, so they are easy to miss when the vector is built from those equations.`,
        check: `Set one parameter to $1$ and the other to $0$, and substitute. The wrong form gives $(0, 0, 2, 0)$ at $s = 1, t = 0$, and the first equation reads $0 - 0 + 4 + 0 = 4$, not $3$. The right form gives $(0, 1, 2, 0)$, which satisfies both equations. In the right form, the free-variable entries of the direction vectors are always $1$ and $0$.` },
      { id: 'treating-a-zero-row-as-a-contradiction', name: `Treating a zero row as a contradiction`, errorAt: 1,
        what: `Any row with zeros in all the coefficient columns is read as a sign that the system has no solution. Only a row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ is a contradiction; a row that is zero all the way across says $0 = 0$.`,
        wrong: [`For $x_1 + x_2 = 2$, $2x_1 + 2x_2 = 4$,`, `$$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 2 & 2 & 4 \\end{array}\\right)$$
$$\\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & 0 \\end{array}\\right)$$`, `And the second row is taken to mean that the system is inconsistent.`],
        right: [`For $x_1 + x_2 = 2$, $2x_1 + 2x_2 = 4$,`, `The second row reads $0 = 0$, which every pair $(x_1, x_2)$ satisfies, so it puts no condition on the solution. Row $1$ has its pivot in column $1$ and column $2$ is free: $x_2 = s$, $x_1 = 2 - s$. There are infinitely many solutions; the two equations describe the same line.`],
        why: `The no-solution example also ends in a row whose coefficients are all zero, and the entry behind the bar is overlooked.`,
        check: `Look behind the bar before deciding. Here $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = 1$, so the system is consistent; the point $(2, 0)$ satisfies both equations.` },
    ],
  };

  // RowOperationTrace 2026-11-14: The elimination, row operation by row operation (obj7).
  const uniqueSolutionTrace = {
    goal: 'Reduce the augmented matrix of the system to echelon form.',
    reading: 'Three pivots in three columns, so the solution is unique. Back substitution gives $x_3 = 0$, $x_2 = 2$, $x_1 = -1$.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 2, -1, 3], [2, 5, 1, 8], [3, 8, 2, 13]], pivots: [[0, 0]], augmentedAfterCol: 2,
        why: 'The augmented matrix of the system.', note: 'Augmented matrix' },
      { id: 's1', label: 'Column 1', matrix: [[1, 2, -1, 3], [0, 1, 3, 2], [0, 2, 5, 4]], pivots: [[0, 0], [1, 1]],
        changed: [[1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3]], augmentedAfterCol: 2,
        operation: ['R2 − 2·R1', 'R3 − 3·R1'], why: 'Clears the two entries below the first pivot.', note: 'Column 1 cleared' },
      { id: 's2', label: 'Column 2', matrix: [[1, 2, -1, 3], [0, 1, 3, 2], [0, 0, -1, 0]], pivots: [[0, 0], [1, 1], [2, 2]],
        changed: [[2, 1], [2, 2], [2, 3]], augmentedAfterCol: 2,
        operation: 'R3 − 2·R2', why: 'Clears the entry below the second pivot. The matrix is now in echelon form.', note: 'Echelon form', final: true },
    ],
  };

  const backSubstitutionSteps = {
    loop: {
      label: 'Back substitution',
      repeat: 'until the top row is solved',
      steps: [
        { text: 'Start at the last nonzero row' },
        { text: 'Solve the row for its pivot variable', repeat: true },
        { text: 'Substitute the result into the row above', repeat: true },
        { text: 'Continue upward until every pivot variable is found', repeat: true, test: true },
        { text: 'The pivot variables give the solution', output: true },
      ],
    },
    run: {
      label: 'The worked example',
      vars: [
        { key: 'x3', label: '$x_3$' },
        { key: 'x2', label: '$x_2$' },
        { key: 'x1', label: '$x_1$' },
      ],
      start: {},
      startNote: 'The bottom row reads $5x_3 = 10$.',
      passes: [
        {
          steps: [
            { set: { x3: '$2$' }, note: '$5x_3 = 10$, so $x_3 = 2$.' },
            { note: 'The middle row becomes $4x_2 - 2(2) = 6$.' },
            { note: '$x_2$ and $x_1$ are not found yet, so move up a row.' },
          ],
          row: ['$5x_3 = 10$', '$x_3 = 2$'],
        },
        {
          steps: [
            { set: { x2: '$5/2$' }, note: '$4x_2 = 10$, so $x_2 = 5/2$.' },
            { note: 'The top row becomes $2x_1 - 5/2 + 3(2) = 9$.' },
            { note: '$x_1$ is not found yet, so move up a row.' },
          ],
          row: ['$4x_2 - 2(2) = 6$', '$x_2 = 5/2$'],
        },
        {
          steps: [
            { set: { x1: '$11/4$' }, note: '$2x_1 = 9 + 5/2 - 6 = 11/2$, so $x_1 = 11/4$.' },
            { note: 'The top row has no row above it.' },
            { note: 'Every pivot variable is found, so stop.' },
          ],
          row: ['$2x_1 - 5/2 + 3(2) = 9$', '$x_1 = 11/4$'],
        },
      ],
      tableLabel: 'From the bottom row upward',
      columns: ['Row after substitution', 'Solved'],
      eqCol: 0,
      result: '$x_1 = 11/4$, $x_2 = 5/2$, $x_3 = 2$',
      resultNote: 'Each step needed only the variables already solved.',
    },
  };

return {
  props:{
    pageTheorems,
    backSubstitutionSteps,
    uniqueSolutionTrace,
    pitfallData,
    rowOperationTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj10Table,
    eliminationStages,
    faqQuestions,
    schemas,
    seoData: {
      title: "Gaussian Elimination: Row Reduction | Learn Math Class",
      description: "Gaussian elimination: forward elimination, back substitution, Gauss-Jordan, row operations, pivots, worked examples for unique, infinite, and no-solution cases, partial pivoting, and cost.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/linear-systems/gaussian-elimination",
      name: "Gaussian Elimination"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { MatrixSteps }

export default function GaussianEliminationPage({ pageTheorems, backSubstitutionSteps, uniqueSolutionTrace, pitfallData,rowOperationTree, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj10Table,
  eliminationStages,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Some systems are easy: the last equation has one unknown, the one above it two, and so on.`,
        content: [
          `Such a system is solved by working upward. Most systems do not arrive in that shape.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `A full 3 × 3 system and a staircase system can have exactly the same solution.`,
        content: [
          ciTable('stairTable'),
          `Both systems have the single solution $(1, 2, 3)$. The second gives it at once, from the bottom up: $z = 3$, then $y = 2$, then $x = 1$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The work is turning the first kind of system into the second without changing its solutions.`,
        content: [
          `The input is an augmented matrix $[A \\mid \\mathbf{b}]$ representing a linear system $A\\mathbf{x} = \\mathbf{b}$. The output is an equivalent system — one with exactly the same solution set — in a form simple enough that the solution can be read off directly or obtained with minimal effort.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `[Gaussian elimination](!/linear-algebra/definitions#gaussian_elimination) uses row operations to turn the augmented matrix of a linear system into an equivalent one in [row echelon form](!/linear-algebra/definitions#row_echelon_form), which is then solved by back substitution.`,
        formula: [
          `The "simple form" is [echelon form](!/linear-algebra/linear-systems/echelon-form): a staircase pattern where the leading entry of each row is to the right of the leading entry of the row above, and everything below each leading entry is zero. Once the augmented matrix is in echelon form, the solution is extracted by back substitution — solving from the last equation upward.`,
        ],
        footer: `So the system above becomes $x + y + z = 6$, $y - z = -1$, $3z = 9$, and back substitution gives $(x, y, z) = (1, 2, 3)$.`,
      },
      {
        id: 'kind',
        lead: `Going further, to reduced row echelon form, makes the solution visible without back substitution.`,
        content: [
          `Optionally, the reduction can continue to reduced row echelon form (RREF), where each leading entry is $1$ and is the only nonzero entry in its column. In RREF, the solution is visible by inspection.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Not every system ends with a single solution.`,
        content: [
          `The same steps can end in a row that says $0 = 5$, meaning there is no solution, or in a row of zeros that leaves an unknown free. Both outcomes are worked through in the examples ending with [worked example: no solution](!/linear-algebra/linear-systems/gaussian-elimination#9).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the three row operations, forward elimination, pivots, back substitution, Gauss–Jordan elimination, three worked examples, computational cost, partial pivoting, a summary and common pitfalls.`,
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
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-elementary-changes-equivalent'} id="elementary-changes-equivalent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-gaussian-elimination-three-elementary-row-matrix'}
            id="gaussian-elimination-three-elementary-row-matrix"
            title="The Three Elementary Row Operations"
            source="/linear-algebra/linear-systems/gaussian-elimination"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          <DiagramFrameV2
            key={'obj2-diagram'}
            id="row-operations-tree"
            title="The three elementary row operations"
            source="/linear-algebra/linear-systems/gaussian-elimination"
          >
            <TopDownTree data={rowOperationTree} />
          </DiagramFrameV2>,
          `@academic[punchline:Row operations change the equations but never the solutions, because every one of them can be undone.]@`,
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
            sheet={laSystemsNotationSheet}
            current={'/linear-algebra/linear-systems/gaussian-elimination'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-forward'} dangerouslySetInnerHTML={{ __html: demoUnits.forward }} />,
          `Every step of forward elimination is one instance of this move, applied downward and then leftward across the matrix.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a system by Gaussian elimination](!/linear-algebra/linear-systems/methods/gaussian-elimination) →@`,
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
          <DiagramFrame key={'obj5-procedure'} id="back-substitution-steps" title="Back substitution, row by row"
            source="/linear-algebra/linear-systems/gaussian-elimination" related={false}
            before={"The worked example of this section, from the bottom row upward. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={backSubstitutionSteps} variant="loop" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a triangular system by back substitution](!/linear-algebra/linear-systems/methods/back-substitution) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-jordan'} dangerouslySetInnerHTML={{ __html: demoUnits.jordan }} />,
          `Whether the extra clearing is worth it depends entirely on whether you want the answer or the structure.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a system by Gauss-Jordan elimination](!/linear-algebra/linear-systems/methods/gauss-jordan-elimination) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-row-trace'}
            id="unique-solution-row-trace"
            title="The elimination, row operation by row operation"
            source="/linear-algebra/linear-systems/gaussian-elimination"
            before={"The same reduction with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={uniqueSolutionTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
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
          sectionsContent.obj9.content,
                  <div key={'unit-nosolution'} dangerouslySetInnerHTML={{ __html: demoUnits.nosolution }} />,
          `Inconsistency is therefore detected, not decided — it announces itself as a row rather than having to be tested for.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-gaussian-elimination-computational-cost-matrix'}
            id="gaussian-elimination-computational-cost-matrix"
            title="Computational Cost"
            source="/linear-algebra/linear-systems/gaussian-elimination"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
          `@academic[punchline:At about $\\frac{2}{3}n^3$ operations, elimination is cheaper than Cramer's rule or an explicit inverse, so direct solvers build on it.]@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          `The stages below are not all of the same kind. The first two happen for every system and in that order; the third is a fork, where two different amounts of work lead to the same solution set. Separating the compulsory part from the choice is what makes the cost comparison meaningful — the elimination is paid either way, and only the reading differs.`,
          <DiagramFrame
            key={'obj12-diagram'}
            id="elimination-stages"
            title="Gaussian elimination, stage by stage"
            source="/linear-algebra/linear-systems/gaussian-elimination"
          >
            <IdentitySheet data={eliminationStages} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The classification stage is the one most easily skipped and the one that carries the most. Before any solution is written down, the pivot positions already give the rank, the free columns already give the number of parameters, and a contradiction row already settles that there is no solution at all. Work done after that point is filling in a shape that has already been determined.`,
          `Between the two readings, back substitution wins on arithmetic and Gauss–Jordan wins on form. Continuing to the reduced row echelon form costs up to roughly half again as much for the same answer, which is a poor trade if solving is the goal. It is the right trade when the **form** is the goal — the RREF is unique where the REF is not, so it is what a null space basis, a matrix inverse, or a comparison between two matrices has to be read from.`,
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
            id="gaussian-elimination-pitfalls"
            title="Common pitfalls with Gaussian elimination"
            source="/linear-algebra/linear-systems/gaussian-elimination"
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
        title:`Gaussian Elimination FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Gaussian Elimination</h1>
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