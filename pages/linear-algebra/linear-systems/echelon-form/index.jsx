
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj9 aggregation, obj11 summary capstone)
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
//   "row echelon form",
//   "reduced row echelon form",
//   "REF RREF",
//   "pivot position",
//   "pivot column free column",
//   "back substitution",
//   "parametric vector form",
//   "RREF uniqueness",
//   "echelon form rank",
//   "reading solutions echelon form",
//   "inconsistent system echelon",
//   "staircase pattern matrix",
//   "Gauss-Jordan RREF",
//   "free variables pivot variables"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — comparison: REF vs RREF on all the dimensions that distinguish them
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">Row Echelon Form (REF)</th>
//       <th style="${tableHeaders.comparison}">Reduced Row Echelon Form (RREF)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining conditions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero rows at the bottom; pivots staircase strictly right; entries below each pivot are 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all REF conditions + each pivot equals 1 + each pivot is the only nonzero entry in its column</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pivot values</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any nonzero number</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Entries above pivots</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">anything (not constrained)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not unique — different row-operation paths give different REFs (pivot positions stay the same)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique — every matrix has exactly one RREF, regardless of reduction path</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reached by</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">forward elimination only</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gauss-Jordan</a> (forward + backward, plus pivot scaling)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reading the solution</td>
//       <td style="padding: 12px 15px; color: #34495e;">by back substitution from the bottom row upward</td>
//       <td style="padding: 12px 15px; color: #34495e;">by direct inspection — each pivot variable is already isolated</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — aggregation: echelon-form status of special matrix types
// const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix type</th>
//       <th style="${tableHeaders.aggregation}">Echelon status</th>
//       <th style="${tableHeaders.aggregation}">Pivot structure</th>
//       <th style="${tableHeaders.aggregation}">Rank</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity I<sub>n</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">already in RREF</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n pivots, each equal to 1, each alone in its column</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal — all entries nonzero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in REF; reaches RREF after scaling each row</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one pivot per row, equal to the diagonal entry</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal — some entries zero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in REF (zero rows reorder to the bottom)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a pivot only where the diagonal entry is nonzero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">already in REF</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero diagonal entries serve as pivots</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT in REF — the staircase goes the wrong direction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">forward elimination converts it quickly; at most one elimination per column</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends on the matrix</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Zero matrix O</td>
//       <td style="padding: 12px 15px; color: #34495e;">already in both REF and RREF</td>
//       <td style="padding: 12px 15px; color: #34495e;">no pivots; every column is free</td>
//       <td style="padding: 12px 15px; color: #34495e;">0</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: everything readable from RREF
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Property of A</th>
//       <th style="${tableHeaders.summary}">How to read it from RREF</th>
//       <th style="${tableHeaders.summary}">Why</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a> of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count the pivots</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pivots correspond to independent rows and to independent columns</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nullity (dim of Null(A))</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n − (number of pivots) = number of free columns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank-nullity theorem</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basis for the column space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the original columns of A at pivot positions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row operations preserve linear dependence among columns</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basis for the row space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the nonzero rows of the RREF</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row operations preserve the row space</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basis for the <a href="/linear-algebra/vector-spaces/fundamental-spaces" style="${linkStyle}">null space</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parametric solution to A x = 0; one basis vector per free variable</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each free variable parametrizes one direction in Null(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Consistency of A x = b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no row of the form [0 ⋯ 0 | d] with d ≠ 0 in the reduced augmented matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = rank([A | b]); b ∈ Col(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness of solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every column of A has a pivot (no free variables)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n; Null(A) = {0}</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Invertibility (square A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">RREF of A equals I<sub>n</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">full rank n + square ⟺ invertible</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Row Echelon Form`,
// //     content: `A matrix is in row echelon form (REF) if it satisfies three conditions. Every zero row (a row of all zeros) sits at the bottom of the matrix. The leading entry of each nonzero row — called the pivot — is strictly to the right of the pivot in the row above. Every entry below a pivot is zero.

// // These conditions create a staircase pattern that descends from upper-left to lower-right:

// // $$\\begin{pmatrix} \\boxed{2} & 3 & -1 & 4 & 7 \\\\ 0 & \\boxed{1} & 5 & 0 & 2 \\\\ 0 & 0 & 0 & \\boxed{4} & -3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// // The boxed entries are pivots. Each sits to the right of and below the previous one, with zeros filling in below and to the left. The bottom row is all zeros.

// // REF is not unique. Different sequences of row operations applied to the same matrix can produce different echelon forms — the pivots may have different values, and the non-pivot entries above the pivots may differ. What remains the same across all echelon forms of a given matrix is the set of pivot positions (which columns contain pivots).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Reduced Row Echelon Form`,
// //     content: `A matrix is in reduced row echelon form (RREF) if it satisfies two additional conditions beyond REF. Each pivot is equal to $1$. Each pivot is the only nonzero entry in its column — all entries above the pivot are also zero, not just below.

// // Applying these conditions to the previous example:

// // $$\\begin{pmatrix} 1 & 0 & -16 & 0 & \\frac{29}{4} \\\\ 0 & 1 & 5 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & -\\frac{3}{4} \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// // Every pivot is $1$, and every other entry in a pivot column is $0$. The pivot columns are clean unit vectors within the matrix. The non-pivot columns (columns $3$ and $5$ in this example) can contain anything.

// // RREF is achieved from REF by [Gauss-Jordan elimination](!/linear-algebra/linear-systems/gaussian-elimination): scale each pivot row so the pivot becomes $1$, then use row addition to eliminate all entries above each pivot.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Uniqueness of RREF`,
// //     content: `Every matrix has exactly one RREF. No matter which sequence of row operations is used to reach it, the result is the same.

// // This is not true of REF — different reduction paths can produce different row echelon forms of the same matrix, with different values in the non-pivot entries. But RREF is canonical: it is the unique representative of the matrix's row-equivalence class in reduced form.

// // The uniqueness of RREF implies that the pivot positions are intrinsic to the matrix. They do not depend on how the reduction is carried out. This means the [rank](!/linear-algebra/matrix/rank) (the number of pivots), the free variables (the non-pivot columns), and the entire solution structure are determined by the matrix itself, not by any particular algorithm applied to it.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Pivot Columns and Free Columns`,
// //     content: `Pivot columns are the columns that contain a pivot position in the echelon form. Free columns are everything else.

// // The number of pivot columns equals the rank of the matrix. The number of free columns in the coefficient matrix $A$ (not counting the augmented column) equals $n - \\text{rank}(A)$, which is the nullity — the dimension of the [null space](!/linear-algebra/vector-spaces/fundamental-spaces).

// // In the context of a linear system, each pivot column corresponds to a pivot variable: a variable whose value is determined once the free variables are assigned. Each free column corresponds to a free variable: a parameter that can take any real value, generating a family of solutions.

// // For the RREF example above, columns $1$, $2$, and $4$ are pivot columns, while columns $3$ and $5$ are free. The variables $x_1$, $x_2$, $x_4$ are pivot variables determined by $x_3$ and $x_5$, which are free.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Reading Solutions from REF`,
// //     content: `In row echelon form, the solution is extracted by back substitution: solve from the bottom nonzero row upward, one pivot variable at a time.

// // ## Worked Example

// // $$\\left(\\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// // Row $3$: $x_3 = 2$.

// // Row $2$: $x_2 + 4(2) = -1$, so $x_2 = -9$.

// // Row $1$: $x_1 + 3(-9) - 2(2) = 5$, so $x_1 = 5 + 27 + 4 = 36$.

// // Each step uses values computed in previous steps. The process requires $n$ substitutions for an $n \\times n$ system with a unique solution. When free variables are present, they appear as unresolved symbols carried through the substitution, producing a parametric expression.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Reading Solutions from RREF`,
// //     content: `In RREF, each pivot variable is already isolated. The solution is visible by inspection — no back substitution is needed.

// // ## Worked Example

// // The same system in RREF:

// // $$\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 36 \\\\ 0 & 1 & 0 & -9 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// // Reading directly: $x_1 = 36$, $x_2 = -9$, $x_3 = 2$.

// // When free variables are present, RREF isolates each pivot variable in terms of the free variables:

// // $$\\left(\\begin{array}{cccc|c} 1 & 0 & 3 & 0 & 7 \\\\ 0 & 1 & -2 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 4 \\end{array}\\right)$$

// // Column $3$ is free. Reading off: $x_1 = 7 - 3x_3$, $x_2 = 1 + 2x_3$, $x_4 = 4$, and $x_3$ is free. Setting $x_3 = t$ gives the parametric solution without any backward solving.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Parametric Vector Form`,
// //     content: `When free variables exist, the general solution is best expressed in parametric vector form. Each free variable becomes a parameter, and the solution is written as a particular solution plus a linear combination of direction vectors — one per free variable.

// // For the system with RREF

// // $$\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 5 \\\\ 0 & 0 & 1 & 3 & -2 \\end{array}\\right)$$

// // Pivots in columns $1$ and $3$. Free variables: $x_2 = s$, $x_4 = t$. Reading off: $x_1 = 5 - 2s + t$, $x_3 = -2 - 3t$.

// // $$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$$

// // The first vector is a particular solution $\\mathbf{x}_p$. The two direction vectors form a [basis](!/linear-algebra/vector-spaces) for the null space of the coefficient matrix. The solution set is the null space translated by $\\mathbf{x}_p$ — an affine subspace of dimension $2$ in $\\mathbb{R}^4$.

// // For a [homogeneous](!/linear-algebra/linear-systems/homogeneous) system ($\\mathbf{b} = \\mathbf{0}$), the particular solution is $\\mathbf{0}$ and the general solution is purely a null-space combination.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Detecting Inconsistency`,
// //     content: `A system is inconsistent — has no solution — if and only if the echelon form of the augmented matrix contains a row of the form

// // $$[0 \\quad 0 \\quad \\cdots \\quad 0 \\mid d] \\qquad \\text{with } d \\neq 0$$

// // This row represents the equation $0 = d$, which no values of the unknowns can satisfy.

// // In terms of [rank](!/linear-algebra/matrix/rank), inconsistency occurs when $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$. The extra column $\\mathbf{b}$ introduces a new pivot that the coefficient matrix alone does not have — meaning $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// // If no such contradictory row appears, the system is consistent. The distinction between unique and infinite solutions then depends on whether free variables exist: rank $= n$ gives a unique solution, rank $< n$ gives infinitely many.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Echelon Form of Special Matrices`,
// //     content: `Several [matrix types](!/linear-algebra/matrix/types) are already in echelon form or reach it with minimal work.

// // The [identity matrix](!/linear-algebra/matrix/types) $I_n$ is in RREF: $n$ pivots, each equal to $1$, each alone in its column. Rank $n$, no free variables.

// // Any [diagonal](!/linear-algebra/matrix/types) matrix is in REF. If all diagonal entries are nonzero, scaling each to $1$ produces RREF. If some diagonal entries are zero, the corresponding rows are zero rows and the rank drops.

// // An upper [triangular](!/linear-algebra/matrix/types) matrix is already in REF. Its pivots are the nonzero diagonal entries, and its rank equals the number of nonzero entries on the diagonal.

// // A lower triangular matrix is not in REF (the staircase goes the wrong way), but forward elimination converts it quickly — each column requires at most one elimination step.

// // The zero matrix is in both REF and RREF. It has rank $0$, and the corresponding homogeneous system $O\\mathbf{x} = \\mathbf{0}$ has every variable free.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Echelon Form and Rank`,
// //     content: `The [rank](!/linear-algebra/matrix/rank) of any matrix equals the number of pivots in any echelon form. This is the standard computational method for determining rank: row reduce and count pivots.

// // From the rank, everything else follows. The dimension of the column space is $r$. The dimension of the row space is $r$. The number of free variables is $n - r$. The dimension of the null space is $n - r$. The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the augmented matrix has the same rank $r$ as $A$. The solution, when it exists, is unique if $r = n$ and infinite if $r < n$.

// // The pivot positions also identify [bases](!/linear-algebra/vector-spaces) for the fundamental subspaces. The original columns at pivot positions form a basis for the column space. The nonzero rows of the echelon form are a basis for the row space. The parametric solution of $A\\mathbf{x} = \\mathbf{0}$ gives a basis for the null space. Everything flows from counting and locating the pivots.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Everything Readable from RREF`,
// //     content: `The RREF of A is a single canonical form, but it carries a remarkable amount of structural information about the matrix — the rank, the nullity, bases for the column, row, and null spaces, and the consistency, uniqueness, and invertibility verdicts for any system A·x = b. The table below collects each property that can be extracted directly from RREF alongside the rule for reading it and the underlying reason.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 5 callouts (obj1 pivot_definition prose-insert + row_echelon_form_definition direct, obj2 reduced_row_echelon_form_definition direct, obj3 rref_uniqueness prose-insert, obj4 free_variables_count inline-promote)

// const sectionsContent = {
//   obj1: {
//     title: `Row Echelon Form`,
//     content: `A matrix is in row echelon form (REF) if it satisfies three conditions. Every zero row (a row of all zeros) sits at the bottom of the matrix. The leading entry of each nonzero row — called the pivot — is strictly to the right of the pivot in the row above. Every entry below a pivot is zero.

// @academic[formula_callout:pivot_definition|Pivot Definition|$$\\text{pivot} = \\text{leading nonzero entry of a row in echelon form}$$]@
// @academic[formulas_link:/linear-algebra/formulas#pivot_definition]@

// These conditions create a staircase pattern that descends from upper-left to lower-right:

// $$\\begin{pmatrix} \\boxed{2} & 3 & -1 & 4 & 7 \\\\ 0 & \\boxed{1} & 5 & 0 & 2 \\\\ 0 & 0 & 0 & \\boxed{4} & -3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// The boxed entries are pivots. Each sits to the right of and below the previous one, with zeros filling in below and to the left. The bottom row is all zeros. In general schematic form, with $\\boxed{\\ast}$ marking pivots and $\\bullet$ any entry:

// @academic[formula_callout:row_echelon_form_definition|Row Echelon Form Definition|$$\\text{REF: } \\begin{pmatrix} \\boxed{\\ast} & \\bullet & \\bullet & \\bullet & \\bullet \\\\ 0 & \\boxed{\\ast} & \\bullet & \\bullet & \\bullet \\\\ 0 & 0 & 0 & \\boxed{\\ast} & \\bullet \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#row_echelon_form_definition]@

// REF is not unique. Different sequences of row operations applied to the same matrix can produce different echelon forms — the pivots may have different values, and the non-pivot entries above the pivots may differ. What remains the same across all echelon forms of a given matrix is the set of pivot positions (which columns contain pivots).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Reduced Row Echelon Form`,
//     content: `A matrix is in reduced row echelon form (RREF) if it satisfies two additional conditions beyond REF. Each pivot is equal to $1$. Each pivot is the only nonzero entry in its column — all entries above the pivot are also zero, not just below.

// Applying these conditions to the previous example:

// $$\\begin{pmatrix} 1 & 0 & -16 & 0 & \\frac{29}{4} \\\\ 0 & 1 & 5 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & -\\frac{3}{4} \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// Every pivot is $1$, and every other entry in a pivot column is $0$. The pivot columns are clean unit vectors within the matrix. The non-pivot columns (columns $3$ and $5$ in this example) can contain anything. In general schematic form:

// @academic[formula_callout:reduced_row_echelon_form_definition|Reduced Row Echelon Form Definition|$$\\text{RREF: } \\begin{pmatrix} \\boxed{1} & 0 & \\bullet & 0 & \\bullet \\\\ 0 & \\boxed{1} & \\bullet & 0 & \\bullet \\\\ 0 & 0 & 0 & \\boxed{1} & \\bullet \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#reduced_row_echelon_form_definition]@

// RREF is achieved from REF by [Gauss-Jordan elimination](!/linear-algebra/linear-systems/gaussian-elimination): scale each pivot row so the pivot becomes $1$, then use row addition to eliminate all entries above each pivot.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Uniqueness of RREF`,
//     content: `Every matrix has exactly one RREF. No matter which sequence of row operations is used to reach it, the result is the same:

// @academic[formula_callout:rref_uniqueness|RREF Uniqueness|$$\\text{RREF}(A) \\text{ is unique}$$]@
// @academic[formulas_link:/linear-algebra/formulas#rref_uniqueness]@

// This is not true of REF — different reduction paths can produce different row echelon forms of the same matrix, with different values in the non-pivot entries. But RREF is canonical: it is the unique representative of the matrix&apos;s row-equivalence class in reduced form.

// The uniqueness of RREF implies that the pivot positions are intrinsic to the matrix. They do not depend on how the reduction is carried out. This means the [rank](!/linear-algebra/matrix/rank) (the number of pivots), the free variables (the non-pivot columns), and the entire solution structure are determined by the matrix itself, not by any particular algorithm applied to it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Pivot Columns and Free Columns`,
//     content: `Pivot columns are the columns that contain a pivot position in the echelon form. Free columns are everything else.

// The number of pivot columns equals the rank of the matrix. The number of free columns in the coefficient matrix $A$ (not counting the augmented column) is the nullity — the dimension of the [null space](!/linear-algebra/vector-spaces/fundamental-spaces):

// @academic[formula_callout:free_variables_count|Free Variables Count|$$\\text{(number of free variables)} = n - \\text{rank}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#free_variables_count]@

// In the context of a linear system, each pivot column corresponds to a pivot variable: a variable whose value is determined once the free variables are assigned. Each free column corresponds to a free variable: a parameter that can take any real value, generating a family of solutions.

// For the RREF example above, columns $1$, $2$, and $4$ are pivot columns, while columns $3$ and $5$ are free. The variables $x_1$, $x_2$, $x_4$ are pivot variables determined by $x_3$ and $x_5$, which are free.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Reading Solutions from REF`,
//     content: `In row echelon form, the solution is extracted by back substitution: solve from the bottom nonzero row upward, one pivot variable at a time.

// ## Worked Example

// $$\\left(\\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// Row $3$: $x_3 = 2$.

// Row $2$: $x_2 + 4(2) = -1$, so $x_2 = -9$.

// Row $1$: $x_1 + 3(-9) - 2(2) = 5$, so $x_1 = 5 + 27 + 4 = 36$.

// Each step uses values computed in previous steps. The process requires $n$ substitutions for an $n \\times n$ system with a unique solution. When free variables are present, they appear as unresolved symbols carried through the substitution, producing a parametric expression.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Reading Solutions from RREF`,
//     content: `In RREF, each pivot variable is already isolated. The solution is visible by inspection — no back substitution is needed.

// ## Worked Example

// The same system in RREF:

// $$\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 36 \\\\ 0 & 1 & 0 & -9 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// Reading directly: $x_1 = 36$, $x_2 = -9$, $x_3 = 2$.

// When free variables are present, RREF isolates each pivot variable in terms of the free variables:

// $$\\left(\\begin{array}{cccc|c} 1 & 0 & 3 & 0 & 7 \\\\ 0 & 1 & -2 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 4 \\end{array}\\right)$$

// Column $3$ is free. Reading off: $x_1 = 7 - 3x_3$, $x_2 = 1 + 2x_3$, $x_4 = 4$, and $x_3$ is free. Setting $x_3 = t$ gives the parametric solution without any backward solving.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Parametric Vector Form`,
//     content: `When free variables exist, the general solution is best expressed in parametric vector form. Each free variable becomes a parameter, and the solution is written as a particular solution plus a linear combination of direction vectors — one per free variable.

// For the system with RREF

// $$\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 5 \\\\ 0 & 0 & 1 & 3 & -2 \\end{array}\\right)$$

// Pivots in columns $1$ and $3$. Free variables: $x_2 = s$, $x_4 = t$. Reading off: $x_1 = 5 - 2s + t$, $x_3 = -2 - 3t$.

// $$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$$

// The first vector is a particular solution $\\mathbf{x}_p$. The two direction vectors form a [basis](!/linear-algebra/vector-spaces) for the null space of the coefficient matrix. The solution set is the null space translated by $\\mathbf{x}_p$ — an affine subspace of dimension $2$ in $\\mathbb{R}^4$.

// For a [homogeneous](!/linear-algebra/linear-systems/homogeneous) system ($\\mathbf{b} = \\mathbf{0}$), the particular solution is $\\mathbf{0}$ and the general solution is purely a null-space combination.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Detecting Inconsistency`,
//     content: `A system is inconsistent — has no solution — if and only if the echelon form of the augmented matrix contains a row of the form

// $$[0 \\quad 0 \\quad \\cdots \\quad 0 \\mid d] \\qquad \\text{with } d \\neq 0$$

// This row represents the equation $0 = d$, which no values of the unknowns can satisfy.

// In terms of [rank](!/linear-algebra/matrix/rank), inconsistency occurs when $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$. The extra column $\\mathbf{b}$ introduces a new pivot that the coefficient matrix alone does not have — meaning $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// If no such contradictory row appears, the system is consistent. The distinction between unique and infinite solutions then depends on whether free variables exist: rank $= n$ gives a unique solution, rank $< n$ gives infinitely many.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Echelon Form of Special Matrices`,
//     content: `Several [matrix types](!/linear-algebra/matrix/types) are already in echelon form or reach it with minimal work.

// The [identity matrix](!/linear-algebra/matrix/types) $I_n$ is in RREF: $n$ pivots, each equal to $1$, each alone in its column. Rank $n$, no free variables.

// Any [diagonal](!/linear-algebra/matrix/types) matrix is in REF. If all diagonal entries are nonzero, scaling each to $1$ produces RREF. If some diagonal entries are zero, the corresponding rows are zero rows and the rank drops.

// An upper [triangular](!/linear-algebra/matrix/types) matrix is already in REF. Its pivots are the nonzero diagonal entries, and its rank equals the number of nonzero entries on the diagonal.

// A lower triangular matrix is not in REF (the staircase goes the wrong way), but forward elimination converts it quickly — each column requires at most one elimination step.

// The zero matrix is in both REF and RREF. It has rank $0$, and the corresponding homogeneous system $O\\mathbf{x} = \\mathbf{0}$ has every variable free.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Echelon Form and Rank`,
//     content: `The [rank](!/linear-algebra/matrix/rank) of any matrix equals the number of pivots in any echelon form. This is the standard computational method for determining rank: row reduce and count pivots.

// From the rank, everything else follows. The dimension of the column space is $r$. The dimension of the row space is $r$. The number of free variables is $n - r$. The dimension of the null space is $n - r$. The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the augmented matrix has the same rank $r$ as $A$. The solution, when it exists, is unique if $r = n$ and infinite if $r < n$.

// The pivot positions also identify [bases](!/linear-algebra/vector-spaces) for the fundamental subspaces. The original columns at pivot positions form a basis for the column space. The nonzero rows of the echelon form are a basis for the row space. The parametric solution of $A\\mathbf{x} = \\mathbf{0}$ gives a basis for the null space. Everything flows from counting and locating the pivots.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Everything Readable from RREF`,
//     content: `The RREF of A is a single canonical form, but it carries a remarkable amount of structural information about the matrix — the rank, the nullity, bases for the column, row, and null spaces, and the consistency, uniqueness, and invertibility verdicts for any system A·x = b. The table below collects each property that can be extracted directly from RREF alongside the rule for reading it and the underlying reason.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `The Staircase That Reveals Everything`,
//   content: `Row echelon form and reduced row echelon form are the standard targets of Gaussian elimination. The staircase pattern of pivots immediately exposes the rank, the free variables, and the solvability of the system. RREF goes one step further — it is unique for every matrix, making it a canonical form from which the solution can be read without any back substitution.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is row echelon form?",
//     answer: "A matrix is in row echelon form (REF) when zero rows are at the bottom, each pivot is to the right of the pivot above, and all entries below each pivot are zero. This creates a staircase pattern. The solution is obtained by back substitution from the bottom row upward.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is reduced row echelon form?",
//     answer: "Reduced row echelon form (RREF) adds two conditions to REF: each pivot equals 1 and is the only nonzero entry in its column. RREF is unique for every matrix, and solutions can be read directly without back substitution.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the difference between pivot and free variables?",
//     answer: "Pivot variables correspond to columns containing a pivot — their values are determined by the system. Free variables correspond to non-pivot columns and can take any real value. Free variables parametrize the solution set: each one adds a dimension to the solution space.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "How do you detect an inconsistent system from echelon form?",
//     answer: "A system is inconsistent if the echelon form contains a row [0 0 ⋯ 0 | d] with d ≠ 0, representing the impossible equation 0 = d. This means rank([A | b]) > rank(A) and the right-hand side b is not in the column space of A.",
//     sectionId: "8"
//   },
//   obj5: {
//     question: "How does echelon form determine the rank?",
//     answer: "The rank of a matrix equals the number of pivots in any echelon form. From the rank r, everything follows: column space dimension r, null space dimension n − r, consistency when rank(A) = rank([A | b]), and uniqueness when r = n.",
//     sectionId: "10"
//   }
// }
// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Row Echelon Form and Reduced Row Echelon Form",
//     "description": "Row echelon form (REF) and reduced row echelon form (RREF): pivot positions, back substitution, parametric vector form, RREF uniqueness, inconsistency detection, and rank from pivots.",
//     "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/echelon-form",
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
//       "name": "Row Echelon Form"
//     },
//     "teaches": [
//       "Row echelon form definition and staircase pattern",
//       "Reduced row echelon form and its uniqueness",
//       "Pivot columns vs free columns",
//       "Reading solutions from REF by back substitution",
//       "Reading solutions from RREF by inspection",
//       "Parametric vector form for infinite solutions",
//       "Detecting inconsistency from echelon form",
//       "Rank as the number of pivots"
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
//         "name": "Echelon Form",
//         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/echelon-form"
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
// //         url: "/linear-algebra/linear-systems/echelon-form",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj3Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Row Echelon Form (REF) & RREF | Learn Math Class",
//       description: "Row echelon form (REF) and reduced row echelon form (RREF): pivot positions, back substitution, parametric vector form, RREF uniqueness, inconsistency detection, and rank from pivots.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/linear-systems/echelon-form",
//       name: "Row Echelon Form and Reduced Row Echelon Form"
//     },
//   }
// }
//    }
// export default function EchelonFormPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj9Table,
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
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div
//             key={'obj9-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj9Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Reduced Row Echelon Form(REF)</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj3 comparison, obj9 aggregation, obj11 summary capstone)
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
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import gaussEliminationDiagrams from '@/app/components/matrix-multiplication/gaussEliminationDiagrams'
import linearSystemDiagrams from '@/app/components/linear-algebra copy/matrix/linearSystemDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSystemsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-linear-systems'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Row echelon form (REF) and reduced row echelon form (RREF), and everything you can read from them. The page covers pivot and free columns, reading solutions by back substitution, the parametric vector form, why the RREF is unique, how to detect an inconsistent system, and the link to rank.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="18.0" y="10.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="27.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="45.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="27.0" y="19.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="45.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="27.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="28.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="45.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="22.5" y="16.8" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">1</text><text x="31.5" y="25.8" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">1</text><text x="40.5" y="34.8" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">1</text><text x="22.5" y="25.8" font-family="Georgia,serif" font-size="6" fill="#9DB8D6" text-anchor="middle">0</text><text x="22.5" y="34.8" font-family="Georgia,serif" font-size="6" fill="#9DB8D6" text-anchor="middle">0</text><text x="31.5" y="34.8" font-family="Georgia,serif" font-size="6" fill="#9DB8D6" text-anchor="middle">0</text><text x="40" y="56" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">pivots in a staircase</text><text x="40" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">REF and RREF</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Echelon Form of Special Matrices"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix type","features":[{"id":"c1","name":"Echelon status","type":"text"},{"id":"c2","name":"Pivot structure","type":"text"},{"id":"c3","name":"Rank","type":"text"}],"items":[{"id":"r1","name":"Identity Iₙ","values":{"c1":"already in RREF","c2":"n pivots, each equal to 1, each alone in its column","c3":"n"}},{"id":"r2","name":"Diagonal — all entries nonzero","values":{"c1":"in REF; reaches RREF after scaling each row","c2":"one pivot per row, equal to the diagonal entry","c3":"n"}},{"id":"r3","name":"Diagonal — some entries zero","values":{"c1":"in REF once zero rows are moved to the bottom","c2":"a pivot only where the diagonal entry is nonzero","c3":"number of nonzero diagonal entries"}},{"id":"r4","name":"Upper triangular, no zero on the diagonal","values":{"c1":"already in REF","c2":"nonzero diagonal entries serve as pivots","c3":"number of nonzero diagonal entries"}},{"id":"r5","name":"Lower triangular","values":{"c1":"NOT in REF — the staircase goes the wrong direction","c2":"forward elimination converts it quickly; with a nonzero diagonal, each elimination changes only the entry it clears","c3":"depends on the matrix"}},{"id":"r6","name":"Zero matrix O","values":{"c1":"already in both REF and RREF","c2":"no pivots; every column is free","c3":"0"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Uniqueness of RREF"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Row Echelon Form (REF)","type":"text"},{"id":"c2","name":"Reduced Row Echelon Form (RREF)","type":"text"}],"items":[{"id":"r1","name":"Defining conditions","values":{"c1":"zero rows at the bottom; pivots staircase strictly right; entries below each pivot are 0","c2":"all REF conditions + each pivot equals 1 + each pivot is the only nonzero entry in its column"}},{"id":"r2","name":"Pivot values","values":{"c1":"any nonzero number","c2":"always 1"}},{"id":"r3","name":"Entries above pivots","values":{"c1":"anything (not constrained)","c2":"always 0"}},{"id":"r4","name":"Uniqueness","values":{"c1":"not unique — different row-operation paths give different REFs (pivot positions stay the same)","c2":"unique — every matrix has exactly one RREF, regardless of reduction path"}},{"id":"r5","name":"Reached by","values":{"c1":"forward elimination only","c2":"[Gauss-Jordan](!/linear-algebra/linear-systems/gaussian-elimination) (forward + backward, plus pivot scaling)"}},{"id":"r6","name":"Reading the solution","values":{"c1":"by back substitution from the bottom row upward","c2":"by direct inspection — each pivot variable is already isolated"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Reduce a matrix to row echelon form", href: "/linear-algebra/linear-systems/methods/row-echelon-form", desc: "Build the staircase: find each pivot, clear below it, move down and right, zero rows last.", level: "composite", here: "#1" },
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite", here: "#2" },
      { skill: "Write the general solution in parametric vector form", href: "/linear-algebra/linear-systems/methods/parametric-solutions", desc: "Infinitely many solutions: a particular solution plus one direction vector per free variable.", level: "composite", here: "#7" },
    ] },
    { title: "More linear system methods", items: [
      { skill: "Solve a system by Gauss-Jordan elimination", href: "/linear-algebra/linear-systems/methods/gauss-jordan-elimination", desc: "Row-reduce all the way to reduced form, so each unknown can be read off its own row.", level: "composite" },
      { skill: "Solve a triangular system by back substitution", href: "/linear-algebra/linear-systems/methods/back-substitution", desc: "Solve the last equation first, then substitute upward one row at a time.", level: "composite" },
      { skill: "Tell how many solutions a system has", href: "/linear-algebra/linear-systems/methods/solvability-check", desc: "One, none or infinitely many: reduce, look for a contradictory row, count the pivots.", level: "composite" },
      { skill: "Solve a homogeneous system", href: "/linear-algebra/linear-systems/methods/homogeneous-systems", desc: "Ax = 0 always has the zero solution; reduce A and write the null space with one vector per free variable.", level: "composite" },
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/linear-systems/methods", label: "All linear system methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/linear-systems/echelon-form')
const keyWords = [
  "row echelon form",
  "reduced row echelon form",
  "REF RREF",
  "pivot position",
  "pivot column free column",
  "back substitution",
  "parametric vector form",
  "RREF uniqueness",
  "echelon form rank",
  "reading solutions echelon form",
  "inconsistent system echelon",
  "staircase pattern matrix",
  "Gauss-Jordan RREF",
  "free variables pivot variables"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — comparison: REF vs RREF on all the dimensions that distinguish them
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Row Echelon Form (REF)</th>
      <th style="${tableHeaders.comparison}">Reduced Row Echelon Form (RREF)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero rows at the bottom; pivots staircase strictly right; entries below each pivot are 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all REF conditions + each pivot equals 1 + each pivot is the only nonzero entry in its column</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pivot values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any nonzero number</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Entries above pivots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">anything (not constrained)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not unique — different row-operation paths give different REFs (pivot positions stay the same)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique — every matrix has exactly one RREF, regardless of reduction path</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reached by</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">forward elimination only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gauss-Jordan</a> (forward + backward, plus pivot scaling)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reading the solution</td>
      <td style="padding: 12px 15px; color: #34495e;">by back substitution from the bottom row upward</td>
      <td style="padding: 12px 15px; color: #34495e;">by direct inspection — each pivot variable is already isolated</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation: echelon-form status of special matrix types
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix type</th>
      <th style="${tableHeaders.aggregation}">Echelon status</th>
      <th style="${tableHeaders.aggregation}">Pivot structure</th>
      <th style="${tableHeaders.aggregation}">Rank</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity I<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">already in RREF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n pivots, each equal to 1, each alone in its column</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal — all entries nonzero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in REF; reaches RREF after scaling each row</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one pivot per row, equal to the diagonal entry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal — some entries zero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in REF once zero rows are moved to the bottom</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a pivot only where the diagonal entry is nonzero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper triangular, no zero on the diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">already in REF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero diagonal entries serve as pivots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower triangular</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT in REF — the staircase goes the wrong direction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">forward elimination converts it quickly; with a nonzero diagonal, each elimination changes only the entry it clears</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends on the matrix</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Zero matrix O</td>
      <td style="padding: 12px 15px; color: #34495e;">already in both REF and RREF</td>
      <td style="padding: 12px 15px; color: #34495e;">no pivots; every column is free</td>
      <td style="padding: 12px 15px; color: #34495e;">0</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: everything readable from RREF
// obj11 — everything one reduction yields, sorted by what it is read from
const rrefReadings = {
  kicker: 'Linear systems \u00B7 summary',
  title: 'Everything readable from the RREF',
  tallyLabel: 'readings',
  intro: 'One reduction answers all of these. What differs is where in the reduced form the answer sits \u2014 the pivot positions, the free columns, or the augmented column.',
  footnote: 'Nothing below requires a second computation. That is the return on reducing: rank, nullity, three bases, consistency, uniqueness and invertibility all come out of a single echelon form, which is why [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) is the one algorithm worth doing by hand.',
  groups: [
    {
      heading: 'From the pivot count',
      identities: [
        {
          name: 'Rank',
          anchor: '#10',
          formula: '$\\operatorname{rank}(A) = $ number of pivots',
          condition: 'count them; nothing else needed',
          note: 'Pivots correspond to independent rows and to independent columns simultaneously, which is why [row rank equals column rank](!/linear-algebra/matrix/rank) \u2014 they are the same pivots counted two ways.',
        },
        {
          name: 'Nullity',
          anchor: '#10',
          formula: '$n - \\operatorname{rank}(A)$',
          condition: 'the number of free columns',
          note: 'Every column without a pivot is a free variable, and every free variable contributes one dimension to the null space. Rank-nullity is not a separate theorem here so much as a restatement of the column count.',
        },
      ],
    },
    {
      heading: 'From the pivot positions \u2014 bases',
      identities: [
        {
          name: 'Column space basis',
          anchor: '#4',
          formula: 'pivot columns of the **original** $A$',
          condition: 'not of the reduced form',
          strict: true,
          note: 'Row operations change the column space but preserve which columns are dependent on which. So the reduction tells you **which** columns to take, and you take them from $A$ \u2014 the single most common error on this page.',
        },
        {
          name: 'Row space basis',
          anchor: '#4',
          formula: 'nonzero rows of the RREF',
          condition: 'of the reduced form, not the original',
          strict: true,
          note: 'The exact opposite of the rule above, and the reason both are stated here together. Row operations preserve the row space itself, so the reduced rows still span it \u2014 and they are independent, which the original rows may not be.',
        },
        {
          name: 'Null space basis',
          anchor: '#7',
          formula: 'one vector per free variable',
          condition: 'set each free variable to $1$ in turn',
          note: 'Read from the parametric vector form. The count matches the nullity above, and each basis vector is the solution obtained by turning one free variable on and the rest off.',
        },
      ],
    },
    {
      heading: 'From the augmented column',
      identities: [
        {
          name: 'Consistency',
          anchor: '#8',
          formula: 'no row $[\\,0 \\cdots 0 \\mid d\\,]$, $d \\neq 0$',
          condition: '$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$',
          note: 'Such a row asserts $0 = d$, so the system has no solution. Equivalently $\\mathbf{b}$ lies outside the column space \u2014 the augmented column raises the rank, and that is what the contradiction row records.',
        },
        {
          name: 'Uniqueness',
          anchor: '#6',
          formula: 'a pivot in every column of $A$',
          condition: 'no free variables',
          note: 'Consistency gives at least one solution, no free variables gives at most one. Both conditions are needed \u2014 an inconsistent system has none however many pivots it has.',
        },
        {
          name: 'Invertibility',
          anchor: '#9',
          formula: '$\\operatorname{rref}(A) = I_n$',
          condition: 'square and full rank',
          key: true,
          note: 'The two conditions above at once, for a square matrix: a pivot in every row and every column leaves the identity. This is one line of the [invertibility equivalence](!/linear-algebra/matrix/inverse), and reduction is how it is checked in practice.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Row Echelon Form`,
//     content: `A matrix is in row echelon form (REF) if it satisfies three conditions. Every zero row (a row of all zeros) sits at the bottom of the matrix. The leading entry of each nonzero row — called the pivot — is strictly to the right of the pivot in the row above. Every entry below a pivot is zero.

// These conditions create a staircase pattern that descends from upper-left to lower-right:

// $$\\begin{pmatrix} \\boxed{2} & 3 & -1 & 4 & 7 \\\\ 0 & \\boxed{1} & 5 & 0 & 2 \\\\ 0 & 0 & 0 & \\boxed{4} & -3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// The boxed entries are pivots. Each sits to the right of and below the previous one, with zeros filling in below and to the left. The bottom row is all zeros.

// REF is not unique. Different sequences of row operations applied to the same matrix can produce different echelon forms — the pivots may have different values, and the non-pivot entries above the pivots may differ. What remains the same across all echelon forms of a given matrix is the set of pivot positions (which columns contain pivots).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Reduced Row Echelon Form`,
//     content: `A matrix is in reduced row echelon form (RREF) if it satisfies two additional conditions beyond REF. Each pivot is equal to $1$. Each pivot is the only nonzero entry in its column — all entries above the pivot are also zero, not just below.

// Applying these conditions to the previous example:

// $$\\begin{pmatrix} 1 & 0 & -16 & 0 & \\frac{29}{4} \\\\ 0 & 1 & 5 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & -\\frac{3}{4} \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$

// Every pivot is $1$, and every other entry in a pivot column is $0$. The pivot columns are clean unit vectors within the matrix. The non-pivot columns (columns $3$ and $5$ in this example) can contain anything.

// RREF is achieved from REF by [Gauss-Jordan elimination](!/linear-algebra/linear-systems/gaussian-elimination): scale each pivot row so the pivot becomes $1$, then use row addition to eliminate all entries above each pivot.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Uniqueness of RREF`,
//     content: `Every matrix has exactly one RREF. No matter which sequence of row operations is used to reach it, the result is the same.

// This is not true of REF — different reduction paths can produce different row echelon forms of the same matrix, with different values in the non-pivot entries. But RREF is canonical: it is the unique representative of the matrix's row-equivalence class in reduced form.

// The uniqueness of RREF implies that the pivot positions are intrinsic to the matrix. They do not depend on how the reduction is carried out. This means the [rank](!/linear-algebra/matrix/rank) (the number of pivots), the free variables (the non-pivot columns), and the entire solution structure are determined by the matrix itself, not by any particular algorithm applied to it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Pivot Columns and Free Columns`,
//     content: `Pivot columns are the columns that contain a pivot position in the echelon form. Free columns are everything else.

// The number of pivot columns equals the rank of the matrix. The number of free columns in the coefficient matrix $A$ (not counting the augmented column) equals $n - \\text{rank}(A)$, which is the nullity — the dimension of the [null space](!/linear-algebra/vector-spaces/fundamental-spaces).

// In the context of a linear system, each pivot column corresponds to a pivot variable: a variable whose value is determined once the free variables are assigned. Each free column corresponds to a free variable: a parameter that can take any real value, generating a family of solutions.

// For the RREF example above, columns $1$, $2$, and $4$ are pivot columns, while columns $3$ and $5$ are free. The variables $x_1$, $x_2$, $x_4$ are pivot variables determined by $x_3$ and $x_5$, which are free.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Reading Solutions from REF`,
//     content: `In row echelon form, the solution is extracted by back substitution: solve from the bottom nonzero row upward, one pivot variable at a time.

// ## Worked Example

// $$\\left(\\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// Row $3$: $x_3 = 2$.

// Row $2$: $x_2 + 4(2) = -1$, so $x_2 = -9$.

// Row $1$: $x_1 + 3(-9) - 2(2) = 5$, so $x_1 = 5 + 27 + 4 = 36$.

// Each step uses values computed in previous steps. The process requires $n$ substitutions for an $n \\times n$ system with a unique solution. When free variables are present, they appear as unresolved symbols carried through the substitution, producing a parametric expression.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Reading Solutions from RREF`,
//     content: `In RREF, each pivot variable is already isolated. The solution is visible by inspection — no back substitution is needed.

// ## Worked Example

// The same system in RREF:

// $$\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 36 \\\\ 0 & 1 & 0 & -9 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$

// Reading directly: $x_1 = 36$, $x_2 = -9$, $x_3 = 2$.

// When free variables are present, RREF isolates each pivot variable in terms of the free variables:

// $$\\left(\\begin{array}{cccc|c} 1 & 0 & 3 & 0 & 7 \\\\ 0 & 1 & -2 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 4 \\end{array}\\right)$$

// Column $3$ is free. Reading off: $x_1 = 7 - 3x_3$, $x_2 = 1 + 2x_3$, $x_4 = 4$, and $x_3$ is free. Setting $x_3 = t$ gives the parametric solution without any backward solving.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Parametric Vector Form`,
//     content: `When free variables exist, the general solution is best expressed in parametric vector form. Each free variable becomes a parameter, and the solution is written as a particular solution plus a linear combination of direction vectors — one per free variable.

// For the system with RREF

// $$\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 5 \\\\ 0 & 0 & 1 & 3 & -2 \\end{array}\\right)$$

// Pivots in columns $1$ and $3$. Free variables: $x_2 = s$, $x_4 = t$. Reading off: $x_1 = 5 - 2s + t$, $x_3 = -2 - 3t$.

// $$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$$

// The first vector is a particular solution $\\mathbf{x}_p$. The two direction vectors form a [basis](!/linear-algebra/vector-spaces) for the null space of the coefficient matrix. The solution set is the null space translated by $\\mathbf{x}_p$ — an affine subspace of dimension $2$ in $\\mathbb{R}^4$.

// For a [homogeneous](!/linear-algebra/linear-systems/homogeneous) system ($\\mathbf{b} = \\mathbf{0}$), the particular solution is $\\mathbf{0}$ and the general solution is purely a null-space combination.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Detecting Inconsistency`,
//     content: `A system is inconsistent — has no solution — if and only if the echelon form of the augmented matrix contains a row of the form

// $$[0 \\quad 0 \\quad \\cdots \\quad 0 \\mid d] \\qquad \\text{with } d \\neq 0$$

// This row represents the equation $0 = d$, which no values of the unknowns can satisfy.

// In terms of [rank](!/linear-algebra/matrix/rank), inconsistency occurs when $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$. The extra column $\\mathbf{b}$ introduces a new pivot that the coefficient matrix alone does not have — meaning $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// If no such contradictory row appears, the system is consistent. The distinction between unique and infinite solutions then depends on whether free variables exist: rank $= n$ gives a unique solution, rank $< n$ gives infinitely many.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Echelon Form of Special Matrices`,
//     content: `Several [matrix types](!/linear-algebra/matrix/types) are already in echelon form or reach it with minimal work.

// The [identity matrix](!/linear-algebra/matrix/types) $I_n$ is in RREF: $n$ pivots, each equal to $1$, each alone in its column. Rank $n$, no free variables.

// Any [diagonal](!/linear-algebra/matrix/types) matrix is in REF. If all diagonal entries are nonzero, scaling each to $1$ produces RREF. If some diagonal entries are zero, the corresponding rows are zero rows and the rank drops.

// An upper [triangular](!/linear-algebra/matrix/types) matrix is already in REF. Its pivots are the nonzero diagonal entries, and its rank equals the number of nonzero entries on the diagonal.

// A lower triangular matrix is not in REF (the staircase goes the wrong way), but forward elimination converts it quickly — each column requires at most one elimination step.

// The zero matrix is in both REF and RREF. It has rank $0$, and the corresponding homogeneous system $O\\mathbf{x} = \\mathbf{0}$ has every variable free.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Echelon Form and Rank`,
//     content: `The [rank](!/linear-algebra/matrix/rank) of any matrix equals the number of pivots in any echelon form. This is the standard computational method for determining rank: row reduce and count pivots.

// From the rank, everything else follows. The dimension of the column space is $r$. The dimension of the row space is $r$. The number of free variables is $n - r$. The dimension of the null space is $n - r$. The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the augmented matrix has the same rank $r$ as $A$. The solution, when it exists, is unique if $r = n$ and infinite if $r < n$.

// The pivot positions also identify [bases](!/linear-algebra/vector-spaces) for the fundamental subspaces. The original columns at pivot positions form a basis for the column space. The nonzero rows of the echelon form are a basis for the row space. The parametric solution of $A\\mathbf{x} = \\mathbf{0}$ gives a basis for the null space. Everything flows from counting and locating the pivots.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Everything Readable from RREF`,
//     content: `The RREF of A is a single canonical form, but it carries a remarkable amount of structural information about the matrix — the rank, the nullity, bases for the column, row, and null spaces, and the consistency, uniqueness, and invertibility verdicts for any system A·x = b. The table below collects each property that can be extracted directly from RREF alongside the rule for reading it and the underlying reason.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 5 callouts (obj1 pivot_definition prose-insert + row_echelon_form_definition direct, obj2 reduced_row_echelon_form_definition direct, obj3 rref_uniqueness prose-insert, obj4 free_variables_count inline-promote)

// Concept introduction (section 1, "Row Echelon Form") — template G,
// exclusion. Running instance: six matrices A–F, three in row echelon form.
// Old obj1 text is kept in sectionsContent.obj1, unused; its fact aside,
// four formula boxes with links, theorem box, four passages and the ref demo
// frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['matrix', 'leading entries (row, column)', 'what goes wrong', 'staircase?']) +
  ciRow(['A', '(1, 1), (2, 2), (3, 3)', 'nothing', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B', '(1, 1), (2, 3), (3, 2)', 'row 3 steps back to the left', 'no'], { shade: true }) +
  ciRow(['C', '(1, 1), (3, 2)', 'a zero row sits above a nonzero row', 'no']) +
  ciRow(['D', '(1, 1), (2, 3)', 'nothing — the zero row is at the bottom', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['E', '(1, 1), (2, 1)', 'the 3 sits under the leading 1', 'no']) +
  ciRow(['F', '(1, 2), (2, 3)', 'nothing — an empty first column is allowed', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Row Echelon Form`,
    content: `

A matrix is in row echelon form (REF) if it satisfies three conditions. Every zero row (a row of all zeros) sits at the bottom of the matrix. The leading entry of each nonzero row — called the pivot — is strictly to the right of the pivot in the row above. Every entry below a pivot is zero.

@academic[formula_callout:pivot_definition|Pivot Definition|$$\\text{pivot} = \\text{leading nonzero entry of a row in echelon form}$$]@
@academic[formulas_link:/linear-algebra/formulas#pivot_definition]@

These conditions create a staircase pattern that descends from upper-left to lower-right:

@academic[formula_callout:Row Echelon Form
$$\\begin{pmatrix} \\boxed{2} & 3 & -1 & 4 & 7 \\\\ 0 & \\boxed{1} & 5 & 0 & 2 \\\\ 0 & 0 & 0 & \\boxed{4} & -3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@

The boxed entries are pivots. Each sits to the right of and below the previous one, with zeros filling in below and to the left. The bottom row is all zeros. In general schematic form, with $\\boxed{\\ast}$ marking pivots and $\\bullet$ any entry:

@academic[formula_callout:row_echelon_form_definition|Row Echelon Form Definition|$$\\text{REF: } \\begin{pmatrix} \\boxed{\\ast} & \\bullet & \\bullet & \\bullet & \\bullet \\\\ 0 & \\boxed{\\ast} & \\bullet & \\bullet & \\bullet \\\\ 0 & 0 & 0 & \\boxed{\\ast} & \\bullet \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#row_echelon_form_definition]@

[REF is not unique](https://linearalgebranotes.com/systems/row-echelon-form#rule-pivot-positions). Different sequences of row operations applied to the same matrix can produce different echelon forms — the pivots may have different values, and the non-pivot entries above the pivots may differ.

`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Echelon Form Notation`,
    lead: `Two acronyms that differ by one word and by whether the article in front of them may be "the", a marked entry that is a **position** rather than a value, and a solution written with letters that stand for nothing in particular. All of them are catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The augmented bar $[A \\mid \\mathbf{b}]$, the row-operation arrows and $A \\sim B$ row equivalence come from [Gaussian elimination notation](!/linear-algebra/linear-systems/gaussian-elimination#notation); the $m \\times n$ shape and entry brackets from [matrix operation notation](!/linear-algebra/matrix/operations#notation); $\\operatorname{rank}$ from [rank notation](!/linear-algebra/matrix/rank#notation).`,
    entries: [
      {
        id: 'ref-rref',
        tex: `$REF, RREF$`,
        read: `row echelon form; reduced row echelon form`,
        means: `Two acronyms one word apart, and the extra word changes the grammar around them. **REF is not unique** — as this section notes, different row operations give different echelon forms — so a matrix has an REF. **RREF is unique**, which is what licenses the definite article: the RREF of a matrix, the subject of **Uniqueness of RREF** below.`,
        alsoWritten: `Spelled out in full in most European texts, which avoids the acronym entirely; some sources write $\\operatorname{rref}(A)$ as an operator, treating the unique reduced form as a function of the matrix — a spelling only the reduced version can support, precisely because it is unique.`,
        confusedWith: `Using "the" with REF. Saying the echelon form of a matrix quietly asserts a uniqueness that only the reduced form has; what every echelon form does share is the **set of pivot positions**, not the entries.`,
      },
      {
        id: 'pivot-marking',
        tex: `$\\boxed{2}$, $\\boxed{\\ast}$`,
        read: `a boxed entry marks a pivot — the leading nonzero entry of its row`,
        means: `The box is presentational, not algebraic: it highlights which entries are pivots without changing them, and the schematic form replaces the values with $\\ast$ to show only the staircase. Circling is the common alternative on a blackboard. A **pivot position** is a location in the array; a **pivot column** is a column containing one.`,
        cases: `In RREF every pivot is forced to $1$ — the "leading 1" — so the box becomes redundant and texts drop it; in plain REF the pivot can be any nonzero value, which is exactly why it needs marking there and not here.`,
        confusedWith: `A pivot's value with its position. What is invariant across all echelon forms of a matrix is **where** the pivots sit, not what they are — so "the pivots of $A$" means the positions, and it is the positions that determine [rank](!/linear-algebra/matrix/rank#notation).`,
      },
      {
        id: 'free-parameters',
        tex: `$\\mathbf{x} = \\mathbf{p} + t\\mathbf{v}_1 + s\\mathbf{v}_2$`,
        read: `the general solution: a particular vector plus free directions`,
        means: `Each free column contributes one letter, and the letters are arbitrary: $t$, $s$, or $t_1, t_2, \\ldots$ when there are many — **Parametric Vector Form** below assembles them. A free variable is one whose column holds no pivot, so the pivot pattern decides how many letters the answer needs.`,
        cases: `The count is forced, not chosen: free variables $= n - \\operatorname{rank}(A)$, so the number of parameters is fixed even though their names are not. A unique solution is the case where that count is zero and the parameter part disappears entirely.`,
        confusedWith: `Reading the parameters as unknowns still to be solved for. They are not — they range over all scalars, and the expression is the whole solution set at once rather than an equation waiting to be finished.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/linear-systems`,
    parentLabel: `Linear Systems`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Reduced Row Echelon Form`,
    content: `A matrix is in reduced row echelon form (RREF) if it satisfies two additional conditions beyond REF. Each pivot is equal to $1$. Each pivot is the only nonzero entry in its column — all entries above the pivot are also zero, not just below.

Applying these conditions to the previous example:

@academic[formula_callout:Reduced Row Echelon Form
$$\\begin{pmatrix} 1 & 0 & -8 & 0 & 2 \\\\ 0 & 1 & 5 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & -\\frac{3}{4} \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@

Every pivot is $1$, and every other entry in a pivot column is $0$. The pivot columns are clean unit vectors within the matrix. The non-pivot columns (columns $3$ and $5$ in this example) can contain anything. In general schematic form:

@academic[formula_callout:reduced_row_echelon_form_definition|Reduced Row Echelon Form Definition|$$\\text{RREF: } \\begin{pmatrix} \\boxed{1} & 0 & \\bullet & 0 & \\bullet \\\\ 0 & \\boxed{1} & \\bullet & 0 & \\bullet \\\\ 0 & 0 & 0 & \\boxed{1} & \\bullet \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#reduced_row_echelon_form_definition]@

RREF is achieved from REF by [Gauss-Jordan elimination](!/linear-algebra/linear-systems/gaussian-elimination): scale each pivot row so the pivot becomes $1$, then use row addition to [eliminate all entries above each pivot](https://calculatematrix.com/matrix-calculators/rref#algorithm).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Uniqueness of RREF`,
    content: `[Every matrix has exactly one RREF](https://linearalgebranotes.com/systems/reduced-row-echelon-form#rule-uniqueness). No matter which sequence of row operations is used to reach it, the result is the same:

@academic[formula_callout:rref_uniqueness|RREF Uniqueness|$$\\text{RREF}(A) \\text{ is unique}$$]@
@academic[formulas_link:/linear-algebra/formulas#rref_uniqueness]@

This is not true of REF — different reduction paths can produce different row echelon forms of the same matrix, with different values in the non-pivot entries. But RREF is canonical: it is [the unique representative](https://linearalgebranotes.com/systems/reduced-row-echelon-form#rule-row-equivalence) of the matrix&apos;s row-equivalence class in reduced form.

The uniqueness of RREF implies that the pivot positions are intrinsic to the matrix. They do not depend on how the reduction is carried out. This means the [rank](!/linear-algebra/matrix/rank) (the number of pivots), the free variables (the non-pivot columns), and the entire solution structure are determined by the matrix itself, not by any particular algorithm applied to it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Pivot Columns and Free Columns`,
    content: `Pivot columns are the columns that contain a pivot position in the echelon form. Free columns are everything else.

The number of pivot columns equals the rank of the matrix. The number of free columns in the coefficient matrix $A$ (not counting the augmented column) is the nullity — the dimension of the [null space](!/linear-algebra/vector-spaces/fundamental-spaces):

@academic[formula_callout:free_variables_count|Free Variables Count|$$\\text{(number of free variables)} = n - \\text{rank}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#free_variables_count]@

This count is the [rank-nullity theorem](!/linear-algebra/matrix/rank#rank-nullity-theorem).

In the context of a linear system, each pivot column corresponds to a pivot variable: a variable whose value is determined once the free variables are assigned. Each free column corresponds to a free variable: a parameter that can take any real value, generating a family of solutions.

For the RREF example above, columns $1$, $2$, and $4$ are pivot columns, while columns $3$ and $5$ are free. The variables $x_1$, $x_2$, $x_4$ are pivot variables determined by $x_3$ and $x_5$, which are free.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Reading Solutions from REF`,
    content: `In row echelon form, [the solution is extracted by back substitution](https://linearalgebranotes.com/systems/gaussian-elimination#rule-back-substitution): solve from the bottom nonzero row upward, one pivot variable at a time.

## Worked Example

@academic[formula_callout:Reading Solutions from REF
$$\\left(\\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$]@

Row $3$: $x_3 = 2$.

Row $2$: $x_2 + 4(2) = -1$, so $x_2 = -9$.

Row $1$: $x_1 + 3(-9) - 2(2) = 5$, so $x_1 = 5 + 27 + 4 = 36$.

@academic[pitfall,aside:true,width:35%:Reading the answer straight off the REF
Taking the last column as the solution gives $x_1 = 5$, $x_2 = -1$, $x_3 = 2$, but row $1$ then reads $5 + 3(-1) - 2(2) = -2 \\neq 5$. The entries above the pivots still have to be cleared by back substitution, which gives $x_1 = 36$, $x_2 = -9$, $x_3 = 2$.
[Read more](!#pitfall-reading-the-answer-straight-off-the-ref)]@

Each step uses values computed in previous steps. The process requires $n$ substitutions for an $n \\times n$ system with a unique solution. When free variables are present, they appear as unresolved symbols carried through the substitution, producing a parametric expression.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Reading Solutions from RREF`,
    content: `In RREF, each pivot variable is already isolated. The solution is visible by inspection — no back substitution is needed.

## Worked Example

The same system in RREF:

@academic[formula_callout:Reading Solutions from RREF
$$\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 36 \\\\ 0 & 1 & 0 & -9 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$]@

Reading directly: $x_1 = 36$, $x_2 = -9$, $x_3 = 2$.

When free variables are present, RREF isolates each pivot variable in terms of the free variables:

@academic[formula_callout:Reading Solutions from RREF
$$\\left(\\begin{array}{cccc|c} 1 & 0 & 3 & 0 & 7 \\\\ 0 & 1 & -2 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 4 \\end{array}\\right)$$]@

Column $3$ is free. Reading off: $x_1 = 7 - 3x_3$, $x_2 = 1 + 2x_3$, $x_4 = 4$, and $x_3$ is free. Setting $x_3 = t$ gives the parametric solution without any backward solving.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Parametric Vector Form`,
    content: `When free variables exist, the general solution is best expressed in parametric vector form. Each free variable becomes a parameter, and the solution is written as a particular solution plus a linear combination of direction vectors — one per free variable.

For the system with RREF

@academic[formula_callout:Parametric Vector Form
$$\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 5 \\\\ 0 & 0 & 1 & 3 & -2 \\end{array}\\right)$$]@

Pivots in columns $1$ and $3$. Free variables: $x_2 = s$, $x_4 = t$. Reading off: $x_1 = 5 - 2s + t$, $x_3 = -2 - 3t$.

@academic[formula_callout:Parametric Vector Form
$$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Copying the free column without changing sign
Taking the entries of column $2$ as they stand gives the direction $(2, 1, 0, 0)$, and at $s = 1$ the point $(7, 1, -2, 0)$, where row $1$ gives $7 + 2(1) - 0 = 9 \\neq 5$. Moving $2x_2$ to the right side flips the sign, so the direction is $(-2, 1, 0, 0)$.
[Read more](!#pitfall-copying-the-free-column-without-changing-sign)]@

The first vector is a particular solution $\\mathbf{x}_p$. The two direction vectors form a [basis](!/linear-algebra/vector-spaces) for the null space of the coefficient matrix. [The solution set is the null space translated by](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-complete-solution) $\\mathbf{x}_p$ — an affine subspace of dimension $2$ in $\\mathbb{R}^4$.

For a [homogeneous](!/linear-algebra/linear-systems/homogeneous) system ($\\mathbf{b} = \\mathbf{0}$), the particular solution is $\\mathbf{0}$ and the general solution is purely a null-space combination.

@academic[punchline:Every solution set of a consistent linear system is one particular solution shifted by the whole null space.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Detecting Inconsistency`,
    content: `A system is inconsistent — has no solution — [if and only if the echelon form of the augmented matrix contains a row](https://linearalgebranotes.com/systems/consistency#rule-elimination-test) of the form

@academic[formula_callout:Detecting Inconsistency
$$[0 \\quad 0 \\quad \\cdots \\quad 0 \\mid d] \\qquad \\text{with } d \\neq 0$$]@

This row represents the equation $0 = d$, which no values of the unknowns can satisfy.

In terms of [rank](!/linear-algebra/matrix/rank), inconsistency occurs when $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$. See [existence of solutions and rank](!/linear-algebra/matrix/rank#solution-exists-iff-ranks-equal).

The extra column $\\mathbf{b}$ introduces a new pivot that the coefficient matrix alone does not have — meaning $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

@academic[pitfall,aside:true,width:35%:Reading a zero row as a contradiction
Declaring $\\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\end{array}\\right)$ inconsistent because of its zero row gives no solution. That row says $0 = 0$, which every $\\mathbf{x}$ satisfies, and the system has infinitely many solutions, $x_1 = 3 - 2t$, $x_2 = t$.
[Read more](!#pitfall-reading-a-zero-row-as-a-contradiction)]@

If no such contradictory row appears, [the system is consistent](https://calculatematrix.com/linear-systems/consistency-checker#example). The distinction between unique and infinite solutions then depends on whether free variables exist: rank $= n$ gives a unique solution, rank $< n$ gives infinitely many.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Echelon Form of Special Matrices`,
    content: `Several [matrix types](!/linear-algebra/matrix/types) are already in echelon form or reach it with minimal work.

The [identity matrix](!/linear-algebra/matrix/types) $I_n$ is in RREF: $n$ pivots, each equal to $1$, each alone in its column. Rank $n$, no free variables.

Any [diagonal](!/linear-algebra/matrix/types) matrix is in REF once its zero rows are moved to the bottom. If all diagonal entries are nonzero, scaling each to $1$ produces RREF. If some diagonal entries are zero, the corresponding rows are zero rows and the rank drops.

An upper [triangular](!/linear-algebra/matrix/types) matrix with no zeros on the diagonal is already in REF. Its pivots are the diagonal entries, and its rank is $n$; with zeros on the diagonal, further elimination may be needed and the rank is at least the number of nonzero diagonal entries.

A lower triangular matrix is not in REF (the staircase goes the wrong way), but forward elimination converts it quickly — when the diagonal entries are nonzero, each elimination step changes only the entry it clears.

The zero matrix is in both REF and RREF. It has rank $0$, and the corresponding homogeneous system $O\\mathbf{x} = \\mathbf{0}$ has every variable free.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Echelon Form and Rank`,
    content: `The [rank](!/linear-algebra/matrix/rank) of any matrix equals the number of pivots in any echelon form. See [the nonzero rows of a matrix in echelon form](!/linear-algebra/matrix/rank#echelon-nonzero-rows-basis).

This is the standard computational method for determining rank: [row reduce and count pivots](https://calculatematrix.com/matrix-calculators/matrix-rank#about).



From the rank, everything else follows. The dimension of the column space is $r$. The dimension of the row space is $r$. The number of free variables is $n - r$. The dimension of the null space is $n - r$. The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the augmented matrix has the same rank $r$ as $A$. The solution, when it exists, is unique if $r = n$ and infinite if $r < n$.

The pivot positions also identify [bases](!/linear-algebra/vector-spaces) for the fundamental subspaces. [The original columns at pivot positions form a basis for the column space](https://calculatematrix.com/matrix-calculators/column-space#method). The nonzero rows of the echelon form are a basis for the row space. The parametric solution of $A\\mathbf{x} = \\mathbf{0}$ gives a basis for the null space. Everything flows from counting and locating the pivots.

@academic[pitfall,aside:true,width:35%:Taking basis columns from the reduced matrix
For $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$, with reduced form $\\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$, taking pivot column $1$ of the reduced form gives $(1, 0)$, which is not in $\\text{Col}(A)$ at all. The basis is column $1$ of $A$ itself, $(1, 2)$.
[Read more](!#pitfall-taking-basis-columns-from-the-reduced-matrix)]@

Each basis is read after the same single reduction. The reduction locates the pivots, and that one list of positions then serves the column space, the row space and the null space. What differs from one basis to the next is the matrix the vectors are copied from, and that choice follows from how row operations act on rows and on columns.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Everything Readable from RREF`,
    content: `The RREF of A is a single canonical form, but it carries a remarkable amount of structural information about the matrix — the rank, the nullity, bases for the column, row, and null spaces, and the consistency, uniqueness, and invertibility verdicts for any system A·x = b. The table below collects each property that can be extracted directly from RREF alongside the rule for reading it and the underlying reason.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Four mistakes cause many wrong answers when solutions and bases are read from an echelon form. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reads an echelon form for more than it shows. A row echelon form still needs back substitution, a free column enters the direction vector with its sign changed, a zero row is a contradiction only when its last entry is nonzero, and a basis for the column space comes from the pivot columns of the original matrix. Substituting into the original rows catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `The Staircase That Reveals Everything`,
  content: `Row echelon form and reduced row echelon form are the standard targets of Gaussian elimination. The staircase pattern of pivots immediately exposes the rank, the free variables, and the solvability of the system. RREF goes one step further — it is unique for every matrix, making it a canonical form from which the solution can be read without any back substitution.

For step-by-step results on your own numbers, use the [REF](https://calculatematrix.com/matrix-calculators/ref) and [RREF](https://calculatematrix.com/matrix-calculators/rref) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the zero row
// that is not a contradiction (pitfall box under "Detecting Inconsistency"),
// column-space basis from the original matrix (pitfall box under "Echelon
// Form and Rank"), rounding and numerical rank (fact box in the same section)
// and the origin of the word echelon (fact box under "Row Echelon Form").
const faqQuestions = {
  obj1: {
    question: "Can you speak of \"the\" echelon form of a matrix?",
    answer: "Only for the reduced form, which is unique. Plain row echelon form is not: different elimination paths produce different entries, so the definite article quietly asserts a uniqueness that only RREF has. What every echelon form of a matrix does share is the set of pivot positions, and those are what determine the rank.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does a pivot have to equal $1$?",
    answer: "In reduced row echelon form yes, where each pivot is forced to $1$ and earns the name leading one. In plain echelon form a pivot can be any nonzero value, which is exactly why it needs marking there and not in RREF. Note that the phrase \"the pivots of $A$\" refers to positions rather than values.",
    sectionId: "notation"
  },
  obj3: {
    question: "Are the free parameters unknowns still waiting to be solved for?",
    answer: "No, they range over all scalars, and the expression containing them is the entire solution set written at once rather than an equation left unfinished. Their number is forced even though their names are not: there are $n - \\operatorname{rank}(A)$ of them, and a unique solution is simply the case where that count reaches zero.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does a row of zeros mean the system has no solution?",
    answer: "No. A row that is zero all the way across, including after the bar, reads $0 = 0$ and puts no condition on the unknowns. Only a row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ is a contradiction. The augmented matrix with rows $[1 \\; 2 \\mid 3]$ and $[0 \\; 0 \\mid 0]$ is consistent, with infinitely many solutions $x_1 = 3 - 2t$, $x_2 = t$.",
    sectionId: "8"
  },
  obj5: {
    question: "Can the pivot columns of the RREF be used as a basis for the column space?",
    answer: "No, take the pivot columns of the original matrix instead. Row operations preserve which columns depend on which, but they change the columns themselves, so the reduced columns need not lie in $\\text{Col}(A)$. For $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ the pivot is in column $1$; the reduced column $(1, 0)$ is not in $\\text{Col}(A)$, while column $1$ of $A$, $(1, 2)$, is a basis. For the row space it is the other way round: the reduced rows are the basis.",
    sectionId: "10"
  },
  obj6: {
    question: "Why can a computer report the wrong rank?",
    answer: "Because rounding can leave a tiny nonzero entry where elimination should give exactly $0$. The rows $(7, 21)$ and $(9, 27)$ are proportional, so the rank is $1$, yet $R_2 - \\frac{9}{7}R_1$ in double precision leaves an entry of about $3.6 \\times 10^{-15}$ in size where $0$ belongs, since $\\frac{9}{7}$ has no exact binary form. Counted as a pivot, it would make the rank $2$, so numerical software counts a pivot only above a small tolerance.",
    sectionId: "10"
  },
  obj7: {
    question: "Why is it called echelon form?",
    answer: "From the French échelon, a rung of a ladder (échelle). Armies use the word for troops drawn up in staggered steps, each unit set off to one side of the one ahead. The pivots of an echelon form make the same offset staircase: each sits strictly to the right of the pivot above it, with only zeros underneath.",
    sectionId: "1"
  }
}
const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Row Echelon Form and Reduced Row Echelon Form",
    "description": "Row echelon form (REF) and reduced row echelon form (RREF): pivot positions, back substitution, parametric vector form, RREF uniqueness, inconsistency detection, and rank from pivots.",
    "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/echelon-form",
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
      "name": "Row Echelon Form"
    },
    "teaches": [
      "Row echelon form definition and staircase pattern",
      "Reduced row echelon form and its uniqueness",
      "Pivot columns vs free columns",
      "Reading solutions from REF by back substitution",
      "Reading solutions from RREF by inspection",
      "Parametric vector form for infinite solutions",
      "Detecting inconsistency from echelon form",
      "Rank as the number of pivots"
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
        "name": "Echelon Form",
        "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/echelon-form"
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
//         url: "/linear-algebra/linear-systems/echelon-form",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    ref: demoUnitFrame({
      svg: gaussEliminationDiagrams.refDone,
      caption: 'Echelon form: a staircase of pivots',
      text: 'Each pivot sits strictly to the right of the one above it and every entry below a pivot is zero, which is what makes the shape a staircase. Rows of all zeros, if any, have sunk to the bottom. The form reached depends on the route taken through the elimination. Try a different pivot order and compare on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
    rref: demoUnitFrame({
      svg: gaussEliminationDiagrams.rrefDone,
      caption: 'Reduced form: pivots alone in their columns',
      text: 'Every pivot is one and is the only non-zero entry in its column. Unlike the echelon form above, this one does not depend on how the elimination was carried out &#8212; every route ends at the same matrix, which is what makes uniqueness claims about it possible. Verify that by taking a different route on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
    inconsistent: demoUnitFrame({
      svg: gaussEliminationDiagrams.zeroError,
      caption: 'The contradiction row',
      text: 'All coefficients gone, constant still present: the row claims zero equals a non-zero number. Detecting inconsistency needs no separate test, because reduction surfaces this row on its own if the system has no solution. Force one to appear on the',
      href: '/linear-algebra/visual-tools/gauss-elimination',
      linkText: 'Gaussian elimination visualizer',
    }),
    freeColumn: demoUnitFrame({
      svg: linearSystemDiagrams.infinite,
      caption: 'A free column becomes a direction',
      text: 'A reduced form with fewer pivots than unknowns. The pivot columns fix their variables; the column without a pivot is free, and its variable can take any value. That one free variable turns the solution into a particular point p plus every multiple of a direction v&#8321; &#8212; one free column, one dimension of solutions. Compare the unique and inconsistent cases on the',
      href: '/linear-algebra/visual-tools/linear-system-solutions',
      linkText: 'solution sets visualizer',
    }),
  };

  // BeforeAfter (obj7): the section's general solution regrouped into parametric vector form
  const parametricBeforeAfter = {
    header: {
      kicker: 'Parametric vector form',
      title: 'Four equations, one vector sum',
      lede: 'Every solution set of a consistent linear system is one particular solution shifted by the whole null space.',
    },
    before: {
      form: 'Read off the RREF',
      expr: '$\\footnotesize \\begin{aligned} x_1 &= 5 - 2s + t \\\\ x_2 &= s \\\\ x_3 &= -2 - 3t \\\\ x_4 &= t \\end{aligned}$',
      meta: 'Free variables x₂ = s, x₄ = t',
    },
    after: {
      form: 'Parametric vector form',
      expr: '$\\footnotesize \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$',
      meta: 'x = particular solution plus null-space directions',
    },
    operation: {
      name: 'Split by parameter',
      desc: 'one vector each for the constants, s and t',
      detailsLabel: 'Keep the signs',
      detailsTitle: '',
      details: 'The $-2$ in $x_1 = 5 - 2s + t$ comes from moving $2x_2$ to the right side. Copying column $2$ as it stands gives the direction $(2, 1, 0, 0)$, and at $s = 1$ the point $(7, 1, -2, 0)$ fails row $1$: $7 + 2(1) - 0 = 9 \\neq 5$.',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'Four scalar equations became one vector equation, read row by row: each vector holds one kind of term.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The solution set: a 2-dimensional affine subspace of ℝ⁴, the null space shifted by the particular solution.' },
    ],
  };

  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-answer-straight-off-the-ref', name: `Reading the answer straight off the REF`, errorAt: 0,
        what: `The last column of a row echelon form is taken as the solution, as if the matrix were already reduced. In REF a pivot row can still hold entries in the columns of later pivots, so the last column is not yet the answer.`,
        wrong: [`For the system of the worked example,
$$\\left(\\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$
$$\\Longrightarrow$$
$$x_1 = 5, \\; x_2 = -1, \\; x_3 = 2$$`],
        right: [`Solve from the bottom row upward.`, `$$x_3 = 2,$$
$$x_2 = -1 - 4(2) = -9,$$
$$x_1 = 5 - 3(-9) + 2(2) = 36$$`],
        why: `In RREF the last column really is the solution, and the two forms look alike at a glance. The difference sits in the entries above the pivots, which REF does not clear.`,
        check: `Substitute into the first row. The wrong values give $5 + 3(-1) - 2(2) = -2$, not $5$; the right ones give $36 + 3(-9) - 2(2) = 5$.` },
      { id: 'copying-the-free-column-without-changing-sign', name: `Copying the free column without changing sign`, errorAt: 0,
        what: `When a direction vector is built for a free variable, the entries of its column in the RREF are copied into the vector as they stand. Those entries sit on the left side of the equations, and moving them to the right side changes their sign.`,
        wrong: [`For the RREF
$$\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 5 \\\\ 0 & 0 & 1 & 3 & -2 \\end{array}\\right)$$`, `Copying columns $2$ and $4$ gives
$$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} -1 \\\\ 0 \\\\ 3 \\\\ 1 \\end{pmatrix}$$`],
        right: [`Write each row as an equation and solve for its pivot variable, $x_1 = 5 - 2s + t$ and $x_3 = -2 - 3t$. The coefficients of $s$ and $t$ are the free-column entries with the sign changed:
$$\\mathbf{x} = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\\\ 0 \\end{pmatrix} + s\\begin{pmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ -3 \\\\ 1 \\end{pmatrix}$$`],
        why: `The particular solution is copied from the last column with no change of sign, because those entries already sit on the right side. The same copying is then applied to the free columns, whose entries sit on the left.`,
        check: `Every direction vector must solve the homogeneous system. The wrong vector $(2, 1, 0, 0)$ gives $2 + 2(1) - 0 = 4$ in row $1$, not $0$; the right one gives $-2 + 2(1) - 0 = 0$.` },
      { id: 'reading-a-zero-row-as-a-contradiction', name: `Reading a zero row as a contradiction`, errorAt: 0,
        what: `A row of zeros in the reduced augmented matrix is taken as a sign that the system has no solution. Only a row with zeros on the left of the bar and a nonzero entry on the right is a contradiction.`,
        wrong: [`$$\\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\end{array}\\right)$$
$$\\Longrightarrow$$
$$\\text{a zero row, so no solution}$$`],
        right: [`The second row is the equation $0x_1 + 0x_2 = 0$, true for every $\\mathbf{x}$. Only the first row constrains the unknowns, $x_1 + 2x_2 = 3$. Column $2$ is free, so $x_2 = t$ and $x_1 = 3 - 2t$, infinitely many solutions. In rank terms, $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = 1 < 2$.`],
        why: `The contradiction row $[0 \\; \\cdots \\; 0 \\mid d]$ and the zero row look almost the same, and both turn up at the bottom of the matrix. The difference is one entry, the one to the right of the bar.`,
        check: `Look only at the last entry of each row whose coefficients are all zero. If it is $0$, the row can be dropped; if it is nonzero, the system is inconsistent.` },
      { id: 'taking-basis-columns-from-the-reduced-matrix', name: `Taking basis columns from the reduced matrix`, errorAt: 0,
        what: `The pivot columns of the reduced form are used as a basis for the column space of $A$. Row operations preserve which columns depend on which, but they change the columns themselves, so the reduced columns need not lie in $\\text{Col}(A)$.`,
        wrong: [`$$A$$
$$= \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$$
$$\\Longrightarrow$$
$$\\text{basis } \\left\\{ \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} \\right\\}$$`],
        right: [`The only pivot is in column $1$, so the basis is column $1$ of the original $A$:
$$\\text{Col}(A) = \\text{span}\\left\\{ \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} \\right\\}$$`],
        why: `For the row space the reduced rows are the right answer, and the two rules look symmetric. They are not, because row operations preserve the row space but not the column space.`,
        check: `Every column of $A$ must be a combination of the basis vectors. Column $1$ of $A$, $(1, 2)$, is not a multiple of $(1, 0)$, while both columns of $A$ are multiples of $(1, 2)$.` },
    ],
  };

return {
  props:{
    pageTheorems,
    pitfallData,
    parametricBeforeAfter,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj9Table,
    rrefReadings,
    faqQuestions,
    schemas,
    seoData: {
      title: "Row Echelon Form (REF) & RREF | Learn Math Class",
      description: "Row echelon form (REF) and reduced row echelon form (RREF): pivot positions, back substitution, parametric vector form, RREF uniqueness, inconsistency detection, and rank from pivots.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/linear-systems/echelon-form",
      name: "Row Echelon Form and Reduced Row Echelon Form"
    },
  }
}
   }
const THEOREM_COMPONENTS = { MatrixSteps }

export default function EchelonFormPage({ pageTheorems, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj9Table,
  rrefReadings,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures, parametricBeforeAfter
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six matrices. In which of them do the leading entries step down like a staircase?`,
        content: [
          `A: $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 5 \\end{pmatrix}$ $\\quad$ B: $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 4 \\\\ 0 & 1 & 5 \\end{pmatrix}$ $\\quad$ C: $\\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\\\ 0 & 3 \\end{pmatrix}$`,
          `D: $\\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 0 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$ $\\quad$ E: $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ $\\quad$ F: $\\begin{pmatrix} 0 & 1 & 2 \\\\ 0 & 0 & 3 \\end{pmatrix}$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Marking the first nonzero entry of each row settles it: A, D and F step down cleanly; B, C and E do not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `B, C and E each break the staircase a different way: a step back to the left, a zero row too high, an entry under a step.`,
        content: [
          `The steps may be wider than one column — D and F skip columns — but they may never move back left, and nothing nonzero may sit underneath a step.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: zero rows at the bottom, each leading entry to the right of the one above, zeros under every leading entry.`,
        content: [
          `These conditions create a staircase pattern that descends from upper-left to lower-right:`,
          `@academic[formula_callout:Row Echelon Form
$$\\begin{pmatrix} \\boxed{2} & 3 & -1 & 4 & 7 \\\\ 0 & \\boxed{1} & 5 & 0 & 2 \\\\ 0 & 0 & 0 & \\boxed{4} & -3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@`,
          `The boxed entries are pivots. Each sits to the right of and below the previous one, with zeros filling in below and to the left. The bottom row is all zeros. In general schematic form, with $\\boxed{\\ast}$ marking pivots and $\\bullet$ any entry:`,
          `@academic[formula_callout:row_echelon_form_definition|Row Echelon Form Definition|$$\\text{REF: } \\begin{pmatrix} \\boxed{\\ast} & \\bullet & \\bullet & \\bullet & \\bullet \\\\ 0 & \\boxed{\\ast} & \\bullet & \\bullet & \\bullet \\\\ 0 & 0 & 0 & \\boxed{\\ast} & \\bullet \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#row_echelon_form_definition]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A matrix is in [row echelon form](!/linear-algebra/definitions#row_echelon_form) when its zero rows are at the bottom, the leading nonzero entry of each row — its [pivot](!/linear-algebra/definitions#pivot) — lies strictly to the right of the pivot above, and every entry below a pivot is zero.`,
        formula: [
          `A matrix is in row echelon form (REF) if it satisfies three conditions. Every zero row (a row of all zeros) sits at the bottom of the matrix. The leading entry of each nonzero row — called the pivot — is strictly to the right of the pivot in the row above. Every entry below a pivot is zero.`,
          `@academic[formula_callout:pivot_definition|Pivot Definition|$$\\text{pivot} = \\text{leading nonzero entry of a row in echelon form}$$]@
@academic[formulas_link:/linear-algebra/formulas#pivot_definition]@`,
        ],
        footer: `So A, D and F are in row echelon form; B, C and E are not.`,
      },
      {
        id: 'kind',
        lead: `Row echelon form is a shape, and one matrix can be brought into many different shapes of this kind.`,
        content: [
          `@academic[fact,id:echelon-forms-same-pivots:Every echelon form of a matrix has its pivots in the same columns
A matrix has many echelon forms, so each of them could seem free to put its pivots somewhere else. Every one of them is reduced further to the same reduced form without moving a pivot, and the reduced form is unique. So the pivot columns belong to the matrix, not to the way it was reduced.
---
builton: Pivot | /linear-algebra/definitions#pivot
builton: Pivot column | /linear-algebra/definitions#pivot_column
builton: The reduced row echelon form | /linear-algebra/linear-systems/echelon-form#rref-exists-unique
summary: The pivot positions are the same in all echelon forms of a matrix.
===
REF is not unique. Different sequences of row operations applied to the same matrix can produce different echelon forms — the pivots may have different values, and the non-pivot entries above the pivots may differ.]@`,
          <div key={'unit-ref'} dangerouslySetInnerHTML={{ __html: demoUnits.ref }} />,
          `This is as far as plain Gaussian elimination goes; everything below this section is about what the extra reduction buys.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Echelon form is enough to solve a system, but not to read the answer off at a glance.`,
        content: `Back-substitution is still needed, working upward from the last pivot. The stricter [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form#2) finishes the job, and unlike row echelon form it is unique.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, reduced row echelon form and its uniqueness, pivot and free columns, reading solutions, parametric vector form, detecting inconsistency, special matrices, and rank.`,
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
          <Theorem key={'thm-every-matrix-echelon'} id="every-matrix-echelon" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to reduce a matrix to row echelon form](!/linear-algebra/linear-systems/methods/row-echelon-form) →@`,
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
            sheet={laSystemsNotationSheet}
            current={'/linear-algebra/linear-systems/echelon-form'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-rref'} dangerouslySetInnerHTML={{ __html: demoUnits.rref }} />,
          `Uniqueness is what lets the reduced form be used as a canonical description of the matrix rather than merely a convenient one.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the reduced row echelon form of a matrix](!/linear-algebra/linear-systems/methods/reduced-row-echelon-form) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-rref-exists-unique'} id="rref-exists-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-echelon-form-uniqueness-rref-matrix'}
            id="echelon-form-uniqueness-rref-matrix"
            title="Uniqueness of RREF"
            source="/linear-algebra/linear-systems/echelon-form"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:However a matrix is reduced, its RREF comes out the same, so whatever it shows belongs to the matrix itself.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-freeColumn'} dangerouslySetInnerHTML={{ __html: demoUnits.freeColumn }} />,
          `Count the free columns and you have counted the dimensions of the solution set.`,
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
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-diagram'}
            id="parametric-form-before-after"
            title="From scalar equations to parametric vector form"
            source="/linear-algebra/linear-systems/echelon-form"
            before={"The section's general solution, read off the RREF, then regrouped by parameter."}
            after={"The first vector is a particular solution; the two direction vectors span the null space of the coefficient matrix."}
          >
            <BeforeAfter
              data={parametricBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to write the general solution in parametric vector form](!/linear-algebra/linear-systems/methods/parametric-solutions) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-inconsistent'} dangerouslySetInnerHTML={{ __html: demoUnits.inconsistent }} />,
          `Spotting this row early saves the rest of the reduction, since no later step can repair it.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-echelon-form-echelon-form-special-matrix'}
            id="echelon-form-echelon-form-special-matrix"
            title="Echelon Form of Special Matrices"
            source="/linear-algebra/linear-systems/echelon-form"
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
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `The readings below are grouped by where in the reduced form each answer sits, because that is what makes them one computation rather than eight. Two come from counting pivots, three from noting which positions hold them, and three from the augmented column. Nothing needs a second reduction, and nothing needs the original matrix again except where the entry says so explicitly.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="rref-readings"
            title="Everything readable from the RREF"
            source="/linear-algebra/linear-systems/echelon-form"
          >
            <IdentitySheet data={rrefReadings} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The two basis rules are worth reading against each other. For the **column space** the reduction tells you which columns to take and you take them from the original matrix; for the **row space** you take the reduced rows themselves. They look symmetric and are not, because row operations preserve the row space while changing the column space — the pivots survive both, which is why one reduction serves both purposes.`,
          `The last three entries are the same question asked with increasing strictness: does a solution exist, is it unique, and does the matrix invert. Each adds a condition to the one before, and a square matrix satisfying all three reduces to the identity — which is the point at which reduction stops being a technique for solving systems and becomes a test of the matrix itself.`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="echelon-form-pitfalls"
            title="Common pitfalls with echelon forms"
            source="/linear-algebra/linear-systems/echelon-form"
            after={sectionsContent.obj12.after}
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
        title:`Echelon Form FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Reduced Row Echelon Form (RREF)</h1>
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
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}