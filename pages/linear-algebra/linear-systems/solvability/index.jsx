
// // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj8 aggregation, obj10 aggregation, obj11 summary capstone)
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
// //   "solvability linear systems",
// //   "existence uniqueness solutions",
// //   "Rouché-Capelli theorem",
// //   "rank condition solvability",
// //   "consistent inconsistent system",
// //   "overdetermined system",
// //   "underdetermined system",
// //   "unique solution condition",
// //   "infinitely many solutions",
// //   "column space solvability",
// //   "solution set structure",
// //   "affine subspace coset",
// //   "square system determinant",
// //   "least squares overdetermined"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj8 — aggregation: solvability behavior by matrix shape, consolidating obj6 / obj7 / obj8
// // const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Shape</th>
// //       <th style="${tableHeaders.aggregation}">Distinguishing condition</th>
// //       <th style="${tableHeaders.aggregation}">Existence for a given b</th>
// //       <th style="${tableHeaders.aggregation}">Uniqueness</th>
// //       <th style="${tableHeaders.aggregation}">Practical approach</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square (m = n), det(A) ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n; A invertible</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always exists for every b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always unique</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = A⁻¹b; or Gaussian elimination</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square (m = n), det(A) = 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; n; A singular</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends on b — exists iff b ∈ Col(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">never unique (when it exists)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row reduce [A | b]; compare ranks</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overdetermined (m &gt; n)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is tall; column space is a proper subspace of ℝᵐ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unusual — most b fall outside Col(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique when it exists and rank(A) = n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when inconsistent: <a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">least squares</a> via AᵀA x̂ = Aᵀb</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Underdetermined (m &lt; n)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A is wide; rank ≤ m &lt; n forces free variables</td>
// //       <td style="padding: 12px 15px; color: #34495e;">depends on b — exists iff rank(A) = rank([A | b])</td>
// //       <td style="padding: 12px 15px; color: #34495e;">never unique; at least n − m free parameters</td>
// //       <td style="padding: 12px 15px; color: #34495e;">minimum-norm via pseudoinverse Aᵀ(AAᵀ)⁻¹b, or other selection criterion</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj10 — aggregation: the solution-set decomposition x = xp + xh
// // const obj10Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sed-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Component</th>
// //       <th style="${tableHeaders.aggregation}">Symbol</th>
// //       <th style="${tableHeaders.aggregation}">Where it comes from</th>
// //       <th style="${tableHeaders.aggregation}">What it captures</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Particular solution</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any one vector satisfying A x<sub>p</sub> = b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;forced&quot; part; the response to the right-hand side b</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Homogeneous part</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>h</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any vector in Null(A), i.e. A x<sub>h</sub> = 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;free&quot; directions along which the solution can shift</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Complete solution</td>
// //       <td style="padding: 12px 15px; color: #34495e;">x = x<sub>p</sub> + x<sub>h</sub></td>
// //       <td style="padding: 12px 15px; color: #34495e;">sum over all x<sub>h</sub> ∈ Null(A)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">affine flat of dimension n − rank(A) through x<sub>p</sub></td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj11 — summary capstone: solvability questions and answers
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Question about A x = b</th>
// //       <th style="${tableHeaders.summary}">Answer</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Does a solution exist?</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes ⟺ rank(A) = rank([A | b]); equivalently, b ∈ Col(A) (Rouché–Capelli)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">If so, is the solution unique?</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes ⟺ rank(A) = n; equivalently, Null(A) = {0} (no free variables)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What does the solution set look like?</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{x<sub>p</sub> + x<sub>h</sub> : x<sub>h</sub> ∈ Null(A)} — affine flat of dimension n − rank(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A is square with det(A) ≠ 0?</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique solution for every b: x = A⁻¹b</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overdetermined (m &gt; n) and no exact solution?</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use least squares: x̂ minimizes ‖Ax − b‖² via AᵀA x̂ = Aᵀb</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Underdetermined (m &lt; n), need a specific x?</td>
// //       <td style="padding: 12px 15px; color: #34495e;">apply a selection criterion: minimum norm via the pseudoinverse, or sparsity, or physical constraints</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `


// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `The Two Questions`,
// // //     content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

// // // Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// // // Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

// // // The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Existence Condition`,
// // //     content: `The system $A\\mathbf{x} = \\mathbf{b}$ has at least one solution if and only if

// // // $$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$

// // // When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

// // // When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and the system is inconsistent.

// // // Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Uniqueness Condition`,
// // //     content: `When a solution exists, it is unique if and only if

// // // $$\\text{rank}(A) = n$$

// // // where $n$ is the number of unknowns. Full column rank means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

// // // When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `The Three Cases Combined`,
// // //     content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

// // // $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

// // // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

// // // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

// // // There is no case with a finite number of solutions greater than one. If two distinct solutions exist, their difference lies in the null space, which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `The Rouché–Capelli Theorem`,
// // //     content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions). It states:

// // // The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the coefficient matrix and the augmented matrix have the same rank. When consistent, the solution set has dimension $n - \\text{rank}(A)$.

// // // The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. The proof follows directly from the column-space interpretation: $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Square Systems`,
// // //     content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

// // // If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

// // // If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Overdetermined Systems`,
// // //     content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and generically, no solution exists.

// // // The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

// // // A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

// // // When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — the closest approximation. The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Underdetermined Systems`,
// // //     content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain.

// // // The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

// // // Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, given by the pseudoinverse $\\mathbf{x} = A^T(AA^T)^{-1}\\mathbf{b}$), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).

// // // Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Geometric Interpretation`,
// // //     content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

// // // When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

// // // When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

// // // When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Structure of the Solution Set`,
// // //     content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, the complete solution set has the form

// // // $$\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$$

// // // where $\\mathbf{x}_p$ is any one particular solution. This set is a coset of the null space — the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

// // // The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

// // // The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into "forced" and "free" parts is one of the most fundamental structural results in linear algebra.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Summary: Solvability Questions Answered`,
// // //     content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }

// // // formulas-injected: v1 | 2026-06-16 | 2 callouts (obj5 solvability_rank_criterion direct, obj10 solution_structure_decomposition direct)

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Two Questions`,
// //     content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

// // Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// // Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

// // The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Existence Condition`,
// //     content: `The system $A\\mathbf{x} = \\mathbf{b}$ has at least one solution if and only if

// // $$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$

// // When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

// // When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and the system is inconsistent.

// // Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Uniqueness Condition`,
// //     content: `When a solution exists, it is unique if and only if

// // $$\\text{rank}(A) = n$$

// // where $n$ is the number of unknowns. Full column rank means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

// // When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Three Cases Combined`,
// //     content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

// // $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

// // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

// // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

// // There is no case with a finite number of solutions greater than one. If two distinct solutions exist, their difference lies in the null space, which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Rouché–Capelli Theorem`,
// //     content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions):

// // @academic[formula_callout:solvability_rank_criterion|Solvability Rank Criterion|$$A\\mathbf{x} = \\mathbf{b} \\text{ consistent} \\iff \\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$]@
// // @academic[formulas_link:/linear-algebra/formulas#solvability_rank_criterion]@

// // When consistent, the solution set has dimension $n - \\text{rank}(A)$.

// // The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. The proof follows directly from the column-space interpretation: $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Square Systems`,
// //     content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

// // If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

// // If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Overdetermined Systems`,
// //     content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and generically, no solution exists.

// // The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

// // A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

// // When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — the closest approximation. The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Underdetermined Systems`,
// //     content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain.

// // The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

// // Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, given by the pseudoinverse $\\mathbf{x} = A^T(AA^T)^{-1}\\mathbf{b}$), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).

// // Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Geometric Interpretation`,
// //     content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

// // When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

// // When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

// // When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Structure of the Solution Set`,
// //     content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, the complete solution set has the form

// // @academic[formula_callout:solution_structure_decomposition|Solution Structure Decomposition|$$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h, \\quad \\mathbf{x}_h \\in \\text{Null}(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#solution_structure_decomposition]@

// // where $\\mathbf{x}_p$ is any one particular solution and $\\mathbf{x}_h$ ranges over the null space. Equivalently, the solution set is $\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$ — a coset of the null space, the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

// // The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

// // The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into &quot;forced&quot; and &quot;free&quot; parts is one of the most fundamental structural results in linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Solvability Questions Answered`,
// //     content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&amp;A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// //  const introContent = {
// //   title: `When Solutions Exist and When They Are Unique`,
// //   content: `Two separate questions govern every linear system: does at least one solution exist, and if so, is that solution the only one? The rank of the coefficient matrix answers both. A single integer determines whether the system is inconsistent, uniquely solvable, or infinitely underdetermined — and characterizes the geometry of the solution set in each case.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "When does a linear system have a solution?",
// //     answer: "The system Ax = b has a solution if and only if rank(A) = rank([A | b]), meaning b lies in the column space of A. If appending b as a column increases the rank, the system is inconsistent and no solution exists.",
// //     sectionId: "2"
// //   },
// //   obj2: {
// //     question: "When is the solution unique?",
// //     answer: "When a solution exists, it is unique if and only if rank(A) = n (the number of unknowns). Full column rank means no free variables and a trivial null space. When rank(A) < n, there are n − rank(A) free parameters and infinitely many solutions.",
// //     sectionId: "3"
// //   },
// //   obj3: {
// //     question: "What is the Rouché-Capelli theorem?",
// //     answer: "The Rouché-Capelli theorem states that Ax = b is consistent if and only if the coefficient matrix and the augmented matrix have the same rank. When consistent, the solution set has dimension n − rank(A). It unifies existence and dimension into a single rank comparison.",
// //     sectionId: "5"
// //   },
// //   obj4: {
// //     question: "What happens with overdetermined systems?",
// //     answer: "When there are more equations than unknowns (m > n), no exact solution usually exists because most vectors b lie outside the column space. When no exact solution exists, the least-squares approach finds the x that minimizes ‖Ax − b‖² by solving the normal equations AᵀAx = Aᵀb.",
// //     sectionId: "7"
// //   },
// //   obj5: {
// //     question: "What is the structure of the solution set?",
// //     answer: "When consistent, the solution set is {xₚ + xₕ : xₕ ∈ Null(A)} — the null space translated by a particular solution. Its dimension equals n − rank(A). When this is 0, the solution is a single point. When positive, it is a line, plane, or higher-dimensional flat.",
// //     sectionId: "10"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Solvability of Linear Systems",
// //     "description": "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability",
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
// //       "name": "Solvability of Linear Systems"
// //     },
// //     "teaches": [
// //       "Existence condition via rank comparison",
// //       "Uniqueness condition via full column rank",
// //       "The three cases: none, unique, infinitely many",
// //       "Rouché-Capelli theorem",
// //       "Square systems and the determinant test",
// //       "Overdetermined systems and least squares",
// //       "Underdetermined systems and minimum norm",
// //       "Geometric interpretation as hyperplane intersections",
// //       "Solution set as translated null space"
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
// //         "name": "Linear Systems",
// //         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Solvability",
// //         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability"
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

// // //    return {
// // //       props:{
// // //          sectionsContent,
// // //          introContent,
// // //           seoData: {
// // //         title: "Title | Learn Math Class",
// // //         description: "Metadescription",
// // //         keywords: keyWords.join(", "),
// // //         url: "/linear-algebra/linear-systems/solvability",
// // //          name: "name"
// // //       },
        
// // //        }
// // //     }

// // return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj8Table,
// //     obj10Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Solvability: Existence & Uniqueness | Learn Math Class",
// //       description: "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/linear-systems/solvability",
// //       name: "Solvability of Linear Systems"
// //     },
// //   }
// // }
// //    }

// // // export default function PageTemplate({seoData,sectionsContent , introContent}) {
// // export default function SolvabilityPage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj8Table,
// //   obj10Table,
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
// //           <div
// //             key={'obj8-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj8Table }}
// //           />,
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
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //           <div
// //             key={'obj10-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj10Table }}
// //           />,
// //         ]
// //     },
// //     {
// //         id:'11',
// //         title:sectionsContent.obj11.title,
// //         link:sectionsContent.obj11.link,
// //         content:[
// //           sectionsContent.obj11.content,
// //           <div
// //             key={'summary-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: summaryTable }}
// //           />,
// //         ]
// //     },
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Solvability of Linear Systems</h1>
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



// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj8 aggregation, obj10 aggregation, obj11 summary capstone)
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
//   "solvability linear systems",
//   "existence uniqueness solutions",
//   "Rouché-Capelli theorem",
//   "rank condition solvability",
//   "consistent inconsistent system",
//   "overdetermined system",
//   "underdetermined system",
//   "unique solution condition",
//   "infinitely many solutions",
//   "column space solvability",
//   "solution set structure",
//   "affine subspace coset",
//   "square system determinant",
//   "least squares overdetermined"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj8 — aggregation: solvability behavior by matrix shape, consolidating obj6 / obj7 / obj8
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Shape</th>
//       <th style="${tableHeaders.aggregation}">Distinguishing condition</th>
//       <th style="${tableHeaders.aggregation}">Existence for a given b</th>
//       <th style="${tableHeaders.aggregation}">Uniqueness</th>
//       <th style="${tableHeaders.aggregation}">Practical approach</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square (m = n), det(A) ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n; A invertible</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always exists for every b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always unique</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = A⁻¹b; or Gaussian elimination</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square (m = n), det(A) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; n; A singular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends on b — exists iff b ∈ Col(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">never unique (when it exists)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row reduce [A | b]; compare ranks</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overdetermined (m &gt; n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is tall; column space is a proper subspace of ℝᵐ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unusual — most b fall outside Col(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique when it exists and rank(A) = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when inconsistent: <a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">least squares</a> via AᵀA x̂ = Aᵀb</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Underdetermined (m &lt; n)</td>
//       <td style="padding: 12px 15px; color: #34495e;">A is wide; rank ≤ m &lt; n forces free variables</td>
//       <td style="padding: 12px 15px; color: #34495e;">depends on b — exists iff rank(A) = rank([A | b])</td>
//       <td style="padding: 12px 15px; color: #34495e;">never unique; at least n − m free parameters</td>
//       <td style="padding: 12px 15px; color: #34495e;">minimum-norm via pseudoinverse Aᵀ(AAᵀ)⁻¹b, or other selection criterion</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — aggregation: the solution-set decomposition x = xp + xh
// const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sed-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Component</th>
//       <th style="${tableHeaders.aggregation}">Symbol</th>
//       <th style="${tableHeaders.aggregation}">Where it comes from</th>
//       <th style="${tableHeaders.aggregation}">What it captures</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Particular solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any one vector satisfying A x<sub>p</sub> = b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;forced&quot; part; the response to the right-hand side b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Homogeneous part</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>h</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any vector in Null(A), i.e. A x<sub>h</sub> = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;free&quot; directions along which the solution can shift</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Complete solution</td>
//       <td style="padding: 12px 15px; color: #34495e;">x = x<sub>p</sub> + x<sub>h</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">sum over all x<sub>h</sub> ∈ Null(A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">affine flat of dimension n − rank(A) through x<sub>p</sub></td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: solvability questions and answers
// // obj11 — the two rank comparisons, then what to do when the answer is unwelcome
// const solvabilityQuestions = {
//   kicker: 'Linear systems \u00B7 solvability',
//   title: 'Every solvability question, answered by rank',
//   tallyLabel: 'questions',
//   intro: 'Two comparisons settle existence and uniqueness completely. Everything below them is what to do once the answer is known \u2014 and the shape of the system determines which of those situations you are in.',
//   footnote: 'The whole of solvability is two numbers compared three ways: $\\operatorname{rank}(A)$ against $\\operatorname{rank}([A \\mid \\mathbf{b}])$ decides existence, and $\\operatorname{rank}(A)$ against $n$ decides uniqueness. Both come from one [reduction](!/linear-algebra/linear-systems/echelon-form), which is why the two questions are never asked separately in practice.',
//   groups: [
//     {
//       heading: 'The two questions',
//       identities: [
//         {
//           name: 'Does a solution exist?',
//           anchor: '#2',
//           formula: '$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$',
//           condition: 'equivalently $\\mathbf{b} \\in \\operatorname{Col}(A)$',
//           key: true,
//           note: 'Rouch\u00e9\u2013Capelli. If the augmented column raises the rank, it contributes a direction the columns of $A$ cannot reach, and the reduction reports this as a row reading $0 = d$. Existence is a question about $\\mathbf{b}$, not about $A$.',
//         },
//         {
//           name: 'Is the solution unique?',
//           anchor: '#3',
//           formula: '$\\operatorname{rank}(A) = n$',
//           condition: 'equivalently $\\operatorname{Null}(A) = \\{\\mathbf{0}\\}$',
//           key: true,
//           note: 'A pivot in every column means no free variables. Note this says nothing about whether a solution exists \u2014 uniqueness is a question about $A$ alone, which is why the two conditions are independent and both must be checked.',
//         },
//         {
//           name: 'What does the solution set look like?',
//           anchor: '#10',
//           formula: '$\\mathbf{x}_p + \\operatorname{Null}(A)$',
//           condition: 'when a solution exists',
//           note: 'One particular solution plus the entire null space. The set is a point when the nullity is zero, a line when it is one, a plane when it is two \u2014 never anything else, because it is always a translated [subspace](!/linear-algebra/vector-spaces/subspaces).',
//         },
//       ],
//     },
//     {
//       heading: 'What the shape of the system implies',
//       identities: [
//         {
//           name: 'Square and nonsingular',
//           anchor: '#6',
//           formula: '$\\mathbf{x} = A^{-1}\\mathbf{b}$',
//           condition: '$m = n$ and $\\det A \\neq 0$',
//           note: 'Both conditions hold at once and for every $\\mathbf{b}$ \u2014 the only case where the answer is unconditional. In practice solve by [factorization](!/linear-algebra/decompositions/lower-upper) rather than by forming the inverse; the formula is a statement about existence, not a method.',
//         },
//         {
//           name: 'Overdetermined, inconsistent',
//           anchor: '#7',
//           formula: '$A^{\\mathsf{T}}A\\hat{\\mathbf{x}} = A^{\\mathsf{T}}\\mathbf{b}$',
//           condition: '$m > n$, no exact solution',
//           strict: true,
//           note: 'More equations than unknowns usually means no solution at all, so the question changes: least squares minimises $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ instead of solving. The answer is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space \u2014 the closest reachable point.',
//         },
//         {
//           name: 'Underdetermined',
//           anchor: '#8',
//           formula: 'infinitely many; choose one',
//           condition: '$m < n$, consistent',
//           strict: true,
//           note: 'Fewer equations than unknowns leaves free variables, so a solution is never unique and the algebra cannot pick between them. The criterion comes from outside: minimum norm via the pseudoinverse, sparsity, or a physical constraint the model imposes.',
//         },
//       ],
//     },
//   ],
// }


// // const sectionsContent = {
// //   obj1: {
// //     title: `The Two Questions`,
// //     content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

// // Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// // Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

// // The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Existence Condition`,
// //     content: `The system $A\\mathbf{x} = \\mathbf{b}$ has at least one solution if and only if

// // $$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$

// // When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

// // When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and the system is inconsistent.

// // Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Uniqueness Condition`,
// //     content: `When a solution exists, it is unique if and only if

// // $$\\text{rank}(A) = n$$

// // where $n$ is the number of unknowns. Full column rank means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

// // When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Three Cases Combined`,
// //     content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

// // $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

// // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

// // $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

// // There is no case with a finite number of solutions greater than one. If two distinct solutions exist, their difference lies in the null space, which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Rouché–Capelli Theorem`,
// //     content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions). It states:

// // The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the coefficient matrix and the augmented matrix have the same rank. When consistent, the solution set has dimension $n - \\text{rank}(A)$.

// // The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. The proof follows directly from the column-space interpretation: $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Square Systems`,
// //     content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

// // If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

// // If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Overdetermined Systems`,
// //     content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and generically, no solution exists.

// // The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

// // A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

// // When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — the closest approximation. The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Underdetermined Systems`,
// //     content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain.

// // The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

// // Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, given by the pseudoinverse $\\mathbf{x} = A^T(AA^T)^{-1}\\mathbf{b}$), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).

// // Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Geometric Interpretation`,
// //     content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

// // When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

// // When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

// // When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Structure of the Solution Set`,
// //     content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, the complete solution set has the form

// // $$\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$$

// // where $\\mathbf{x}_p$ is any one particular solution. This set is a coset of the null space — the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

// // The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

// // The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into "forced" and "free" parts is one of the most fundamental structural results in linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Solvability Questions Answered`,
// //     content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // formulas-injected: v1 | 2026-06-16 | 2 callouts (obj5 solvability_rank_criterion direct, obj10 solution_structure_decomposition direct)

// const sectionsContent = {
//   obj1: {
//     title: `The Two Questions`,
//     content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

// Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

// The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Existence Condition`,
//     content: `The system $A\\mathbf{x} = \\mathbf{b}$ has at least one solution if and only if

// $$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$

// When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

// When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and the system is inconsistent.

// Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Uniqueness Condition`,
//     content: `When a solution exists, it is unique if and only if

// $$\\text{rank}(A) = n$$

// where $n$ is the number of unknowns. Full column rank means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

// When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Three Cases Combined`,
//     content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

// $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

// $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

// $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

// There is no case with a finite number of solutions greater than one. If two distinct solutions exist, their difference lies in the null space, which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Rouché–Capelli Theorem`,
//     content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions):

// @academic[formula_callout:solvability_rank_criterion|Solvability Rank Criterion|$$A\\mathbf{x} = \\mathbf{b} \\text{ consistent} \\iff \\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$]@
// @academic[formulas_link:/linear-algebra/formulas#solvability_rank_criterion]@

// When consistent, the solution set has dimension $n - \\text{rank}(A)$.

// The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. The proof follows directly from the column-space interpretation: $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Square Systems`,
//     content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

// If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

// If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Overdetermined Systems`,
//     content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and generically, no solution exists.

// The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

// A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

// When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — the closest approximation. The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Underdetermined Systems`,
//     content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain.

// The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

// Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, given by the pseudoinverse $\\mathbf{x} = A^T(AA^T)^{-1}\\mathbf{b}$), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).

// Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Geometric Interpretation`,
//     content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

// When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

// When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

// When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Structure of the Solution Set`,
//     content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, the complete solution set has the form

// @academic[formula_callout:solution_structure_decomposition|Solution Structure Decomposition|$$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h, \\quad \\mathbf{x}_h \\in \\text{Null}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#solution_structure_decomposition]@

// where $\\mathbf{x}_p$ is any one particular solution and $\\mathbf{x}_h$ ranges over the null space. Equivalently, the solution set is $\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$ — a coset of the null space, the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

// The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

// The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into &quot;forced&quot; and &quot;free&quot; parts is one of the most fundamental structural results in linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Solvability Questions Answered`,
//     content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&amp;A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `When Solutions Exist and When They Are Unique`,
//   content: `Two separate questions govern every linear system: does at least one solution exist, and if so, is that solution the only one? The rank of the coefficient matrix answers both. A single integer determines whether the system is inconsistent, uniquely solvable, or infinitely underdetermined — and characterizes the geometry of the solution set in each case.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "When does a linear system have a solution?",
//     answer: "The system Ax = b has a solution if and only if rank(A) = rank([A | b]), meaning b lies in the column space of A. If appending b as a column increases the rank, the system is inconsistent and no solution exists.",
//     sectionId: "2"
//   },
//   obj2: {
//     question: "When is the solution unique?",
//     answer: "When a solution exists, it is unique if and only if rank(A) = n (the number of unknowns). Full column rank means no free variables and a trivial null space. When rank(A) < n, there are n − rank(A) free parameters and infinitely many solutions.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "What is the Rouché-Capelli theorem?",
//     answer: "The Rouché-Capelli theorem states that Ax = b is consistent if and only if the coefficient matrix and the augmented matrix have the same rank. When consistent, the solution set has dimension n − rank(A). It unifies existence and dimension into a single rank comparison.",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "What happens with overdetermined systems?",
//     answer: "When there are more equations than unknowns (m > n), no exact solution usually exists because most vectors b lie outside the column space. When no exact solution exists, the least-squares approach finds the x that minimizes ‖Ax − b‖² by solving the normal equations AᵀAx = Aᵀb.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "What is the structure of the solution set?",
//     answer: "When consistent, the solution set is {xₚ + xₕ : xₕ ∈ Null(A)} — the null space translated by a particular solution. Its dimension equals n − rank(A). When this is 0, the solution is a single point. When positive, it is a line, plane, or higher-dimensional flat.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Solvability of Linear Systems",
//     "description": "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
//     "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability",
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
//       "name": "Solvability of Linear Systems"
//     },
//     "teaches": [
//       "Existence condition via rank comparison",
//       "Uniqueness condition via full column rank",
//       "The three cases: none, unique, infinitely many",
//       "Rouché-Capelli theorem",
//       "Square systems and the determinant test",
//       "Overdetermined systems and least squares",
//       "Underdetermined systems and minimum norm",
//       "Geometric interpretation as hyperplane intersections",
//       "Solution set as translated null space"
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
//         "name": "Solvability",
//         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability"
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
// //         url: "/linear-algebra/linear-systems/solvability",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj8Table,
//     obj10Table,
//     solvabilityQuestions,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Solvability: Existence & Uniqueness | Learn Math Class",
//       description: "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/linear-systems/solvability",
//       name: "Solvability of Linear Systems"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {
// export default function SolvabilityPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj8Table,
//   obj10Table,
//   solvabilityQuestions,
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
//           `The first group below is the theory and the second is what to do about it. Existence and uniqueness are each a single rank comparison, and they are independent — a system can have solutions without having one solution, or have at most one without having any. The second group takes the cases where the answer is unwelcome and says what replaces the original question.`,
//           <DiagramFrame
//             key={'obj11-diagram'}
//             id="solvability-questions"
//             title="Every solvability question, answered by rank"
//             source="/linear-algebra/linear-systems/solvability"
//           >
//             <IdentitySheet data={solvabilityQuestions} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `Both comparisons come out of the same reduction, which is why they are never computed separately. Reduce $[A \\mid \\mathbf{b}]$ once: a contradiction row settles existence, and the count of pivot columns settles uniqueness. Nothing else is needed, and no determinant is involved — which matters because the determinant test only applies to square systems, while these two apply to every system.`,
//           `The last two rows are worth reading as a change of question rather than a failure. An overdetermined system usually has no solution, so least squares asks for the closest approximation instead and answers with a projection. An underdetermined system has too many, so a selection criterion is imposed from outside the algebra — minimum norm, sparsity, or whatever the model requires. In both cases the linear algebra is finished; what remains is deciding what you wanted.`,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Solvability of Linear Systems</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj8 aggregation, obj10 aggregation, obj11 summary capstone)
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
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_threeCases = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'Linear system $A\\mathbf{x} = \\mathbf{b}$', sub: 'falls into exactly one of three cases' },
    branches: [
      { condition: 'the two ranks differ', leaves: [
        { name: 'No solution', condition: '$\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: the system is inconsistent.' }
      ] },
      { condition: 'the two ranks are equal', leaves: [
        { name: 'Exactly one solution', condition: '$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: consistent and fully determined.' },
        { name: 'Infinitely many solutions', condition: '$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: consistent but underdetermined.', example: '$n - \\text{rank}(A)$ free parameters' }
      ] }
    ]
  },
  note: { label: 'No fourth case', text: 'There is no case with a finite number of solutions greater than one.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearSystemDiagrams from '@/app/components/linear-algebra copy/matrix/linearSystemDiagrams'
import spanMembershipDiagrams from '@/app/components/linear-algebra copy/matrix/spanMembershipDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSystemsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-linear-systems'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Structure of the Solution Set"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Component","features":[{"id":"c1","name":"Symbol","type":"text"},{"id":"c2","name":"Where it comes from","type":"text"},{"id":"c3","name":"What it captures","type":"text"}],"items":[{"id":"r1","name":"Particular solution","values":{"c1":"xₚ","c2":"any one vector satisfying A xₚ = b","c3":"the \"forced\" part; the response to the right-hand side b"}},{"id":"r2","name":"Homogeneous part","values":{"c1":"xₕ","c2":"any vector in Null(A), i.e. A xₕ = 0","c3":"the \"free\" directions along which the solution can shift"}},{"id":"r3","name":"Complete solution","values":{"c1":"x = xₚ + xₕ","c2":"sum over all xₕ ∈ Null(A)","c3":"affine flat of dimension n − rank(A) through xₚ"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Tell how many solutions a system has", href: "/linear-algebra/linear-systems/methods/solvability-check", desc: "One, none or infinitely many: reduce, look for a contradictory row, count the pivots.", level: "composite", here: "#5" },
    ] },
    { title: "More linear system methods", items: [
      { skill: "Choose the right method to solve a linear system", href: "/linear-algebra/linear-systems/methods/which-system-method", desc: "A decision tree: what the question asks, a zero right-hand side, then the shape of the system.", level: "strategy" },
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
      { skill: "Solve a homogeneous system", href: "/linear-algebra/linear-systems/methods/homogeneous-systems", desc: "Ax = 0 always has the zero solution; reduce A and write the null space with one vector per free variable.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/linear-systems/methods", label: "All linear system methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/linear-systems/solvability')
const keyWords = [
  "solvability linear systems",
  "existence uniqueness solutions",
  "Rouché-Capelli theorem",
  "rank condition solvability",
  "consistent inconsistent system",
  "overdetermined system",
  "underdetermined system",
  "unique solution condition",
  "infinitely many solutions",
  "column space solvability",
  "solution set structure",
  "affine subspace coset",
  "square system determinant",
  "least squares overdetermined"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj8 — aggregation: solvability behavior by matrix shape, consolidating obj6 / obj7 / obj8
const systemShapes = {
  kicker: 'Linear systems \u00B7 by shape',
  title: 'What the shape of A predicts',
  tallyLabel: 'shapes',
  intro: 'Before any reduction, the shape of $A$ narrows what can happen. It never settles the question \u2014 $\\mathbf{b}$ still decides existence \u2014 but it says which outcomes are available and which are ruled out.',
  footnote: 'Shape constrains, rank decides. A wide matrix cannot have a unique solution whatever $\\mathbf{b}$ is; a tall one usually has none. What no shape determines is existence, which depends on whether $\\mathbf{b}$ lies in the column space \u2014 and that is a fact about $\\mathbf{b}$, not about the dimensions.',
  slots: [
    { key: 'existence',   label: 'existence' },
    { key: 'uniqueness',  label: 'uniqueness' },
    { key: 'approach',    label: 'practical approach' },
  ],
  groups: [
    {
      heading: 'Square',
      types: [
        {
          name: 'Nonsingular',
          anchor: '#6',
          shape: 'identity',
          condition: '$m = n$, $\\det A \\neq 0$',
          properties: {
            existence: 'always, for every $\\mathbf{b}$',
            uniqueness: 'always unique',
            approach: 'factorize once, solve per $\\mathbf{b}$',
          },
          note: 'The only row where both answers are unconditional. Every question about this system is settled by $A$ alone \u2014 $\\mathbf{b}$ never enters the decision, only the answer.',
        },
        {
          name: 'Singular',
          anchor: '#6',
          shape: 'block',
          condition: '$m = n$, $\\det A = 0$',
          properties: {
            existence: 'iff $\\mathbf{b} \\in \\operatorname{Col}(A)$',
            uniqueness: 'never, when it exists',
            approach: 'reduce $[A \\mid \\mathbf{b}]$, compare ranks',
          },
          note: 'Square but rank-deficient, so it behaves like an underdetermined system despite the shape. Free variables exist, so a solution is either absent or infinite \u2014 never exactly one.',
        },
      ],
    },
    {
      heading: 'More equations than unknowns',
      types: [
        {
          name: 'Overdetermined',
          anchor: '#7',
          shape: 'lower',
          condition: '$m > n$ \u2014 tall',
          properties: {
            existence: 'unusual \u2014 most $\\mathbf{b}$ miss $\\operatorname{Col}(A)$',
            uniqueness: 'unique when it exists and $\\operatorname{rank}(A) = n$',
            approach: '[least squares](!/linear-algebra/orthogonality/least-squares) when inconsistent',
          },
          note: 'The column space is at most $n$-dimensional inside $\\mathbb{R}^m$, so it is a thin slice and a randomly chosen $\\mathbf{b}$ almost never lands in it. This is the case where the question changes from solving to approximating.',
        },
      ],
    },
    {
      heading: 'More unknowns than equations',
      types: [
        {
          name: 'Underdetermined',
          anchor: '#8',
          shape: 'upper',
          condition: '$m < n$ \u2014 wide',
          properties: {
            existence: 'iff $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$',
            uniqueness: 'never \u2014 at least $n - m$ free parameters',
            approach: 'impose a criterion: minimum norm, sparsity',
          },
          note: 'Rank cannot exceed $m$, which is below $n$, so free variables are guaranteed by the shape alone. Uniqueness is impossible here regardless of $\\mathbf{b}$ \u2014 the only row where the shape rules out an outcome outright.',
        },
      ],
    },
  ],
}

// obj10 — aggregation: the solution-set decomposition x = xp + xh
const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Component</th>
      <th style="${tableHeaders.aggregation}">Symbol</th>
      <th style="${tableHeaders.aggregation}">Where it comes from</th>
      <th style="${tableHeaders.aggregation}">What it captures</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Particular solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any one vector satisfying A x<sub>p</sub> = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;forced&quot; part; the response to the right-hand side b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Homogeneous part</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>h</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any vector in Null(A), i.e. A x<sub>h</sub> = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;free&quot; directions along which the solution can shift</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Complete solution</td>
      <td style="padding: 12px 15px; color: #34495e;">x = x<sub>p</sub> + x<sub>h</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">sum over all x<sub>h</sub> ∈ Null(A)</td>
      <td style="padding: 12px 15px; color: #34495e;">affine flat of dimension n − rank(A) through x<sub>p</sub></td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: solvability questions and answers
// obj11 — the two rank comparisons, then what to do when the answer is unwelcome
const solvabilityQuestions = {
  kicker: 'Linear systems \u00B7 solvability',
  title: 'Every solvability question, answered by rank',
  tallyLabel: 'questions',
  intro: 'Two comparisons settle existence and uniqueness completely. Everything below them is what to do once the answer is known \u2014 and the shape of the system determines which of those situations you are in.',
  footnote: 'The whole of solvability is two numbers compared three ways: $\\operatorname{rank}(A)$ against $\\operatorname{rank}([A \\mid \\mathbf{b}])$ decides existence, and $\\operatorname{rank}(A)$ against $n$ decides uniqueness. Both come from one [reduction](!/linear-algebra/linear-systems/echelon-form), which is why the two questions are never asked separately in practice.',
  groups: [
    {
      heading: 'The two questions',
      identities: [
        {
          name: 'Does a solution exist?',
          anchor: '#2',
          formula: '$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$',
          condition: 'equivalently $\\mathbf{b} \\in \\operatorname{Col}(A)$',
          key: true,
          note: 'Rouch\u00e9\u2013Capelli. If the augmented column raises the rank, it contributes a direction the columns of $A$ cannot reach, and the reduction reports this as a row reading $0 = d$. Existence is a question about $\\mathbf{b}$, not about $A$.',
        },
        {
          name: 'Is the solution unique?',
          anchor: '#3',
          formula: '$\\operatorname{rank}(A) = n$',
          condition: 'equivalently $\\operatorname{Null}(A) = \\{\\mathbf{0}\\}$',
          key: true,
          note: 'A pivot in every column means no free variables. Note this says nothing about whether a solution exists \u2014 uniqueness is a question about $A$ alone, which is why the two conditions are independent and both must be checked.',
        },
        {
          name: 'What does the solution set look like?',
          anchor: '#10',
          formula: '$\\mathbf{x}_p + \\operatorname{Null}(A)$',
          condition: 'when a solution exists',
          note: 'One particular solution plus the entire null space. The set is a point when the nullity is zero, a line when it is one, a plane when it is two \u2014 never anything else, because it is always a translated [subspace](!/linear-algebra/vector-spaces/subspaces).',
        },
      ],
    },
    {
      heading: 'What the shape of the system implies',
      identities: [
        {
          name: 'Square and nonsingular',
          anchor: '#6',
          formula: '$\\mathbf{x} = A^{-1}\\mathbf{b}$',
          condition: '$m = n$ and $\\det A \\neq 0$',
          note: 'Both conditions hold at once and for every $\\mathbf{b}$ \u2014 the only case where the answer is unconditional. In practice solve by [factorization](!/linear-algebra/decompositions/lower-upper) rather than by forming the inverse; the formula is a statement about existence, not a method.',
        },
        {
          name: 'Overdetermined, inconsistent',
          anchor: '#7',
          formula: '$A^{\\mathsf{T}}A\\hat{\\mathbf{x}} = A^{\\mathsf{T}}\\mathbf{b}$',
          condition: '$m > n$, no exact solution',
          strict: true,
          note: 'More equations than unknowns usually means no solution at all, so the question changes: least squares minimises $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ instead of solving. The answer makes $A\\hat{\\mathbf{x}}$ the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space \u2014 the closest reachable point.',
        },
        {
          name: 'Underdetermined',
          anchor: '#8',
          formula: 'infinitely many; choose one',
          condition: '$m < n$, consistent',
          strict: true,
          note: 'Fewer equations than unknowns leaves free variables, so a solution is never unique and the algebra cannot pick between them. The criterion comes from outside: minimum norm via the pseudoinverse, sparsity, or a physical constraint the model imposes.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `The Two Questions`,
//     content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

// Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

// Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

// The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Existence Condition`,
//     content: `The system $A\\mathbf{x} = \\mathbf{b}$ has at least one solution if and only if

// $$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$

// When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

// When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and the system is inconsistent.

// Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Uniqueness Condition`,
//     content: `When a solution exists, it is unique if and only if

// $$\\text{rank}(A) = n$$

// where $n$ is the number of unknowns. Full column rank means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

// When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Three Cases Combined`,
//     content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

// $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

// $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

// $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

// There is no case with a finite number of solutions greater than one. If two distinct solutions exist, their difference lies in the null space, which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Rouché–Capelli Theorem`,
//     content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions). It states:

// The system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if the coefficient matrix and the augmented matrix have the same rank. When consistent, the solution set has dimension $n - \\text{rank}(A)$.

// The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. The proof follows directly from the column-space interpretation: $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Square Systems`,
//     content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

// If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

// If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Overdetermined Systems`,
//     content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and generically, no solution exists.

// The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

// A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

// When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — the closest approximation. The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Underdetermined Systems`,
//     content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain.

// The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

// Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, given by the pseudoinverse $\\mathbf{x} = A^T(AA^T)^{-1}\\mathbf{b}$), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).

// Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Geometric Interpretation`,
//     content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

// When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

// When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

// When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Structure of the Solution Set`,
//     content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, the complete solution set has the form

// $$\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$$

// where $\\mathbf{x}_p$ is any one particular solution. This set is a coset of the null space — the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

// The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

// The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into "forced" and "free" parts is one of the most fundamental structural results in linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Solvability Questions Answered`,
//     content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// formulas-injected: v1 | 2026-06-16 | 2 callouts (obj5 solvability_rank_criterion direct, obj10 solution_structure_decomposition direct)

// Concept introduction (section 1, "The Two Questions") — template D,
// comparison. Running instance: three look-alike 2 × 2 systems with one,
// infinitely many and no solutions. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciThreeSystemsTable = ciTableOpen(['system', 'solutions', 'exists?', 'unique?']) +
  ciRow(['x + y = 2, x − y = 0', 'only (1, 1)', 'yes', 'yes'], { color: '#2563EB', cols: [2, 3] }) +
  ciRow(['x + y = 2, 2x + 2y = 4', 'every point of the line x + y = 2', 'yes', 'no'], { shade: true }) +
  ciRow(['x + y = 2, x + y = 3', 'none', 'no', '—'], { last: true, color: '#a4243b', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Two Questions`,
    content: `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.

Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.

Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.

The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Solvability Notation`,
    lead: `Two words that classify a system before any solving happens, a rank comparison that answers the existence question without producing a single solution, and a count of solutions that is never anything but zero, one, or infinity. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$A\\mathbf{x} = \\mathbf{b}$, the augmented matrix $[A \\mid \\mathbf{b}]$ and its bar come from [Gaussian elimination notation](!/linear-algebra/linear-systems/gaussian-elimination#notation); $\\operatorname{rank}$ from [rank notation](!/linear-algebra/matrix/rank#notation); free variables and pivot positions from [echelon form notation](!/linear-algebra/linear-systems/echelon-form#notation); $\\operatorname{Col}$ and $\\operatorname{Nul}$ from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation).`,
    entries: [
      {
        id: 'consistent-vocabulary',
        tex: `$\\text{consistent / inconsistent}$`,
        read: `the system has at least one solution — or none at all`,
        means: `A two-word classification applied to the **system**, not to any solution: consistent means at least one exists, inconsistent means none does. The words settle existence only and say nothing about how many, which is why **The Two Questions** above keeps existence and uniqueness apart.`,
        cases: `The marks that detect inconsistency are visual: a row reading $[\\,0 \\; \\cdots \\; 0 \\mid d\\,]$ with $d \\neq 0$ asserts $0 = d$, so a single such row in the [augmented matrix](!/linear-algebra/linear-systems/gaussian-elimination#notation) decides the whole system.`,
        confusedWith: `"Inconsistent" as a comment on the equations being contradictory in some loose sense. It is a precise verdict about the solution set being empty — and a system can look perfectly reasonable and still be inconsistent, which is what the rank test below is for.`,
      },
      {
        id: 'rank-comparison',
        tex: `$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$`,
        read: `the ranks agree, so the system is consistent`,
        means: `Existence written as a comparison rather than a search: appending $\\mathbf{b}$ adds no new independent direction exactly when $\\mathbf{b}$ already lies in the column space. The test answers **whether** a solution exists while producing none — the point of **The Existence Condition** below.`,
        cases: `Adding the second rank gives the whole classification, the [Rouché–Capelli](!/linear-algebra/matrix/rank#notation) statement below: ranks unequal means no solution, ranks equal to $n$ means exactly one, ranks equal but less than $n$ means infinitely many — with $n - \\operatorname{rank}(A)$ counting the free parameters.`,
        confusedWith: `Reading $\\operatorname{rank}([A \\mid \\mathbf{b}])$ as a rank of two things. The bar is [punctuation, not an operation](!/linear-algebra/linear-systems/gaussian-elimination#notation) — the argument is one matrix that happens to have been assembled from a coefficient block and a column.`,
      },
      {
        id: 'zero-one-infinity',
        tex: `$0$, $1$, or $\\infty$`,
        read: `a linear system has no solutions, exactly one, or infinitely many`,
        means: `The count of solutions is not an arbitrary number: **The Three Cases Combined** below shows only these three occur. A system with two distinct solutions has infinitely many, because the whole line through them solves it as well — linearity forbids any finite count above one.`,
        cases: `The infinite case is written as a parametrised family rather than the bare $\\infty$ — a particular solution plus the [null space](!/linear-algebra/vector-spaces/fundamental-spaces#notation), which is why "infinitely many" still admits a precise description and a dimension.`,
        confusedWith: `Expecting "more equations than unknowns" to force zero and "fewer" to force infinitely many. Neither holds: an [overdetermined](!/linear-algebra/orthogonality/least-squares#notation) system can be consistent and an underdetermined one inconsistent — the shape suggests the outcome, the ranks decide it.`,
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
    title: `The Existence Condition`,
    content: `The system $A\\mathbf{x} = \\mathbf{b}$ [has at least one solution if and only if](https://linearalgebranotes.com/systems/consistency#rule-rank-test)

@academic[formula_callout:The Existence Condition
$$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$]@

When this condition holds, $\\mathbf{b}$ is already a linear combination of the columns of $A$, so appending $\\mathbf{b}$ as an extra column does not introduce a new independent direction — the rank stays the same.

When the condition fails — $\\text{rank}([A \\mid \\mathbf{b}]) > \\text{rank}(A)$ — the vector $\\mathbf{b}$ is not in the column space. In the [echelon form](!/linear-algebra/linear-systems/echelon-form) of the augmented matrix, this appears as a row $[0 \\; 0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$: the equation $0 = d$ has no solution, and [the system is inconsistent](https://calculatematrix.com/linear-systems/consistency-checker#algorithm).

Since appending one column can increase the rank by at most $1$, the only possibilities are $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$ (consistent) or $\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$ (inconsistent).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Uniqueness Condition`,
    content: `When a solution exists, it is unique if and only if

@academic[formula_callout:The Uniqueness Condition
$$\\text{rank}(A) = n$$]@

where $n$ is the number of unknowns. [Full column rank](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-unique-iff) means every column of $A$ contains a pivot, leaving no free variables. The null space is $\\{\\mathbf{0}\\}$, so the particular solution $\\mathbf{x}_p$ stands alone with nothing to add.

When $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables. Each free variable parametrizes a direction along which the solution can move without violating the equations. The solution set is infinite — a translated copy of the null space, which has dimension $n - \\text{rank}(A)$. That dimension is given by the [rank-nullity theorem](!/linear-algebra/matrix/rank#rank-nullity-theorem).

@academic[pitfall,aside:true,width:35%:Skipping the existence check
Concluding "exactly one solution" from $\\text{rank}(A) = n$ alone fails for $x_1 = 1$, $x_1 = 2$: here $\\text{rank}(A) = 1 = n$, yet $\\text{rank}([A \\mid \\mathbf{b}]) = 2$ and there is no solution. Uniqueness can be claimed only after $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ has been checked.
[Read more](!#pitfall-skipping-the-existence-check)]@

The rank test for uniqueness looks only at the coefficient matrix. It compares the number of pivot columns of $A$ with the number of unknowns, and $\\mathbf{b}$ plays no part in it. The same count comes out for every right-hand side the system could be given.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Three Cases Combined`,
    content: `Putting existence and uniqueness together, every linear system falls into exactly one of three cases.

$\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$: no solution. The system is inconsistent.

$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$: exactly one solution. The system is consistent and fully determined.

$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$: infinitely many solutions. The system is consistent but underdetermined, with $n - \\text{rank}(A)$ free parameters.

There is no case with a finite number of solutions greater than one. See [the number of solutions](!#number-of-solutions).



If two distinct solutions exist, [their difference lies in the null space](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-difference), which is a [subspace](!/linear-algebra/vector-spaces/subspaces) — and a nontrivial subspace contains infinitely many vectors, generating infinitely many solutions.

The argument uses only one property of the scalars: there are infinitely many of them. The points $\\mathbf{x}_1 + t(\\mathbf{x}_2 - \\mathbf{x}_1)$ all solve the system, because $A(\\mathbf{x}_2 - \\mathbf{x}_1) = \\mathbf{b} - \\mathbf{b} = \\mathbf{0}$, and different values of $t$ give different points since $\\mathbf{x}_2 - \\mathbf{x}_1 \\neq \\mathbf{0}$. The number of solutions is therefore at least the number of scalars available for $t$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Rouché–Capelli Theorem`,
    content: `The existence condition $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$ is known as the Rouché–Capelli theorem (or the Kronecker–Capelli theorem in some traditions):

@academic[formula_callout:solvability_rank_criterion|Solvability Rank Criterion|$$A\\mathbf{x} = \\mathbf{b} \\text{ consistent} \\iff \\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$$]@
@academic[formulas_link:/linear-algebra/formulas#solvability_rank_criterion]@

When consistent, the solution set has dimension $n - \\text{rank}(A)$.

The theorem unifies the existence and dimension questions into a single rank comparison. It applies to every linear system regardless of the shape of $A$ — square, tall, or wide. [The proof follows directly from the column-space interpretation](https://linearalgebranotes.com/systems/consistency#rule-column-space): $\\mathbf{b} \\in \\text{Col}(A)$ if and only if adding $\\mathbf{b}$ as a column does not increase the rank.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Square Systems`,
    content: `When $A$ is $n \\times n$, the [determinant](!/linear-algebra/determinants) provides the sharpest diagnostic.

If $\\det(A) \\neq 0$: the matrix is [invertible](!/linear-algebra/matrix/inverse), the rank is $n$, and the system $A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$. See [the invertible matrix theorem](!/linear-algebra/matrix/inverse#invertible-matrix-theorem).

The solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$, or equivalently, the solution obtained by [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Existence and uniqueness both hold universally — the right-hand side does not matter.

@academic[pitfall,aside:true,width:35%:Reading a zero determinant as no solution
Concluding "no solution" from $\\det(A) = 0$ fails for $x_1 + 2x_2 = 3$, $2x_1 + 4x_2 = 6$: the determinant is $0$, yet $x_1 = 3 - 2t$, $x_2 = t$ solves it for every $t$. Only a $\\mathbf{b}$ outside $\\text{Col}(A)$, such as $(3, 5)$, leaves no solution.
[Read more](!#pitfall-reading-a-zero-determinant-as-no-solution)]@

If $\\det(A) = 0$: the matrix is singular, the rank is less than $n$, and the outcome depends on $\\mathbf{b}$. For some $\\mathbf{b}$ (those in the column space), infinitely many solutions exist. For other $\\mathbf{b}$ (those outside the column space), no solution exists. The determinant test determines whether the coefficient matrix is adequate; the rank comparison with the augmented matrix determines whether the specific $\\mathbf{b}$ is reachable.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Overdetermined Systems`,
    content: `When $m > n$ — more equations than unknowns — the system is overdetermined. The coefficient matrix is tall, and [generically, no solution exists](https://linearalgebranotes.com/systems/overdetermined-and-underdetermined-systems#rule-tall-not-onto).

The column space of $A$ is at most $n$-dimensional inside $\\mathbb{R}^m$. When $m > n$, this column space is a proper subspace — most vectors in $\\mathbb{R}^m$ lie outside it. A randomly chosen $\\mathbf{b}$ will almost certainly not be in the column space, making the system inconsistent.

@academic[pitfall,aside:true,width:35%:Deciding existence from the shape alone
Concluding "no solution" because $m = 3 > n = 2$ fails for $x_1 + x_2 = 2$, $x_1 - x_2 = 0$, $2x_1 = 2$: both ranks equal $2$, and $\\mathbf{x} = (1, 1)$ is the unique solution. Only the rank comparison decides.
[Read more](!#pitfall-deciding-existence-from-the-shape-alone)]@

A solution exists only when $\\mathbf{b}$ happens to lie in the column space — when the extra equations are consistent with the first $n$. When a solution does exist and $\\text{rank}(A) = n$, it is unique.

When no exact solution exists, the [least-squares](!/linear-algebra/orthogonality/least-squares) approach finds the $\\hat{\\mathbf{x}}$ that minimizes $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ — [the closest approximation](https://calculatematrix.com/linear-systems/least-squares-solver#about). The least-squares solution satisfies the normal equations $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$ and $A\\hat{\\mathbf{x}}$ is the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space.

@academic[punchline:Extra equations rarely agree, so a tall system usually has no exact solution and least squares settles for the nearest one.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Underdetermined Systems`,
    content: `When $m < n$ — fewer equations than unknowns — the system is underdetermined. If a solution exists, it is never unique: the rank cannot exceed $m$, which is less than $n$, so at least $n - m$ free variables remain. See [the number of solutions](!#number-of-solutions).

@academic[pitfall,aside:true,width:35%:Assuming a wide system always has solutions
Expecting infinitely many solutions because $m = 2 < n = 3$ fails for $x_1 + x_2 + x_3 = 1$, $x_1 + x_2 + x_3 = 2$: $\\text{rank}(A) = 1$ but $\\text{rank}([A \\mid \\mathbf{b}]) = 2$, so there is no solution. A wide shape rules out uniqueness, not inconsistency.
[Read more](!#pitfall-assuming-a-wide-system-always-has-solutions)]@

The solution set, when nonempty, is an affine subspace of dimension at least $n - m$. Multiple vectors $\\mathbf{x}$ satisfy the equations, and additional criteria beyond the linear system itself are needed to select a preferred one.

Common selection criteria include minimum norm (the $\\mathbf{x}$ closest to $\\mathbf{0}$, [given by the pseudoinverse](https://calculatematrix.com/matrix-calculators/pseudo-inverse#about) $\\mathbf{x} = A^+\\mathbf{b}$, which equals $A^T(AA^T)^{-1}\\mathbf{b}$ when $A$ has full row rank), sparsity (the $\\mathbf{x}$ with the fewest nonzero entries, central to compressed sensing), and physical constraints (bounds or nonnegativity in engineering applications).



Sparsity deserves a closer look, because it changes how much information a solution carries. A vector in $\\mathbb{R}^{1000}$ with only $5$ nonzero entries is described by $10$ numbers: where those entries sit and what they are. Compressed sensing measures such a vector with far fewer equations than unknowns and then looks, among the infinitely many solutions, for the sparsest one.

Underdetermined systems are not defective — they arise naturally whenever a problem has more degrees of freedom than constraints. The linear system identifies the feasible set; the selection criterion picks a point within it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Geometric Interpretation`,
    content: `Each equation $a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n = b_i$ defines a hyperplane in $\\mathbb{R}^n$ — a flat set of dimension $n - 1$. The solution set of the full system is the intersection of all $m$ hyperplanes.

When the system is inconsistent, the hyperplanes have no common point. In $\\mathbb{R}^2$ this means parallel lines. In $\\mathbb{R}^3$ it can mean parallel planes, or planes arranged in a triangular prism where each pair intersects but no point lies on all three.

When the system has a unique solution, the hyperplanes meet at a single point. This requires at least $n$ independent equations — enough to cut the solution space down from $n$ dimensions to $0$.

When the system has infinitely many solutions, the hyperplanes meet along a flat of dimension $n - r$, where $r = \\text{rank}(A)$. Each independent equation reduces the dimension of the intersection by one, and the rank counts how many equations cut independently. The remaining $n - r$ dimensions are the free directions in the solution set.`,
    afterCases: `@academic[punchline:Solving a linear system is intersecting hyperplanes, and each independent equation cuts the intersection down by one dimension.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Structure of the Solution Set`,
    content: `When $A\\mathbf{x} = \\mathbf{b}$ is consistent, [the complete solution set has the form](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-complete-solution)

@academic[formula_callout:solution_structure_decomposition|Solution Structure Decomposition|$$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h, \\quad \\mathbf{x}_h \\in \\text{Null}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#solution_structure_decomposition]@

where $\\mathbf{x}_p$ is any one particular solution and $\\mathbf{x}_h$ ranges over the null space. Equivalently, the solution set is $\\{\\mathbf{x}_p + \\mathbf{x}_h : \\mathbf{x}_h \\in \\text{Null}(A)\\}$ — a coset of the null space, the null space translated by $\\mathbf{x}_p$. In geometric terms, it is an affine subspace: a [subspace](!/linear-algebra/vector-spaces/subspaces) shifted away from the origin.

The dimension of the solution set equals the dimension of the null space: $n - \\text{rank}(A)$. When this is $0$, the solution set is a single point $\\{\\mathbf{x}_p\\}$. When it is $1$, the solution set is a line. When it is $2$, a plane. The shape is always a flat, and the null space determines its orientation.

@academic[pitfall,aside:true,width:35%:Dropping the particular solution
Writing the solutions of $x_1 + x_2 = 2$ as $\\mathbf{x} = t(-1, 1)$ gives only the null space: at $t = 0$ it offers $\\mathbf{0}$, and $0 + 0 \\neq 2$. Adding $\\mathbf{x}_p = (2, 0)$ gives the solution set $\\mathbf{x} = (2, 0) + t(-1, 1)$.
[Read more](!#pitfall-dropping-the-particular-solution)]@

The particular solution $\\mathbf{x}_p$ captures the effect of the right-hand side $\\mathbf{b}$. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) component $\\mathbf{x}_h$ captures the inherent freedom in the system — the directions along which the solution can shift without violating any equation. This decomposition into &quot;forced&quot; and &quot;free&quot; parts is one of the most fundamental structural results in linear algebra.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Solvability Questions Answered`,
    content: `The two foundational questions about A·x = b — existence and uniqueness — together with the structure of the solution set and the special behavior of square, overdetermined, and underdetermined shapes, can be collected as a six-row Q&amp;A reference. The table below pairs each question a reader might bring to a linear system with the answer in terms of rank, determinant, or solution-set structure.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Five mistakes cause many wrong verdicts about linear systems. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip decides solvability from too little. Full column rank gives uniqueness only once a solution exists, $\\det(A) = 0$ leaves the question of existence open, the shape of a system never decides existence on its own, and the solution set of $A\\mathbf{x} = \\mathbf{b}$ is a particular solution plus the null space. Comparing $\\text{rank}(A)$ with $\\text{rank}([A \\mid \\mathbf{b}])$, or setting every parameter to $0$, catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `When Solutions Exist and When They Are Unique`,
  content: `Two separate questions govern every linear system: does at least one solution exist, and if so, is that solution the only one? The rank of the coefficient matrix answers both. A single integer determines whether the system is inconsistent, uniquely solvable, or infinitely underdetermined — and characterizes the geometry of the solution set in each case.

For step-by-step results on your own numbers, use the [consistency](https://calculatematrix.com/linear-systems/consistency-checker) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added exactly two
// solutions (fact box under "The Three Cases Combined"), a zero determinant
// (pitfall box under "Square Systems"), full column rank without existence
// (pitfall box under "The Uniqueness Condition") and the triangular prism
// (one sentence under "Geometric Interpretation").
const faqQuestions = {
  obj1: {
    question: "Does having more equations than unknowns mean there is no solution?",
    answer: "No, and the converse fails too. An overdetermined system can be perfectly consistent, and an underdetermined one can be inconsistent. The shape of a system suggests an outcome without deciding it; comparing the rank of the coefficient matrix with the rank of the augmented matrix is what actually settles the question.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $\\operatorname{rank}([A \\mid \\mathbf{b}])$ the rank of two things?",
    answer: "No, it is the rank of one matrix that happens to have been assembled from a coefficient block and an extra column. The bar is punctuation rather than an operation, so nothing is being combined or compared inside the brackets. The comparison happens outside, between this number and $\\operatorname{rank}(A)$.",
    sectionId: "notation"
  },
  obj3: {
    question: "What does \"inconsistent\" mean exactly?",
    answer: "That the solution set is empty, which is a precise verdict rather than a loose remark about the equations disagreeing. A system can look entirely reasonable and still be inconsistent. The visual tell during elimination is a row reading all zeros to the left of the bar with a nonzero entry to its right, asserting $0 = d$.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a linear system have exactly two solutions?",
    answer: "Not over the real numbers. If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ are different solutions, every point $\\mathbf{x}_1 + t(\\mathbf{x}_2 - \\mathbf{x}_1)$ is one too, since $A(\\mathbf{x}_2 - \\mathbf{x}_1) = \\mathbf{0}$, and each value of $t$ gives a new point. The argument needs infinitely many scalars: in arithmetic mod $2$, where $1 + 1 = 0$, the equation $x_1 + x_2 = 1$ has exactly the two solutions $(1, 0)$ and $(0, 1)$.",
    sectionId: "4"
  },
  obj5: {
    question: "Does a zero determinant mean the system has no solution?",
    answer: "No. It means a solution, when one exists, is not unique; whether one exists depends on $\\mathbf{b}$. The system $x_1 + 2x_2 = 3$, $2x_1 + 4x_2 = 6$ has determinant $0$ and infinitely many solutions, $x_1 = 3 - 2t$, $x_2 = t$. Change the right-hand side to $(3, 5)$, which lies outside $\\text{Col}(A)$, and there is none. After finding $\\det(A) = 0$, compare $\\operatorname{rank}(A)$ with $\\operatorname{rank}([A \\mid \\mathbf{b}])$ to decide.",
    sectionId: "6"
  },
  obj6: {
    question: "Does $\\operatorname{rank}(A) = n$ guarantee a solution?",
    answer: "No, it guarantees at most one. Full column rank leaves no free variables, so a solution cannot be shifted, but existence still depends on $\\mathbf{b}$. For $x_1 = 1$, $x_1 = 2$ the coefficient matrix has rank $1 = n$, yet reduction gives the row $[0 \\mid 1]$, so $\\operatorname{rank}([A \\mid \\mathbf{b}]) = 2$ and there is no solution. Full rank is enough on its own only for a square matrix, where it means $\\det(A) \\neq 0$.",
    sectionId: "3"
  },
  obj7: {
    question: "Can three planes have no common point when no two of them are parallel?",
    answer: "Yes. Three planes in $\\mathbb{R}^3$ can be arranged like the sides of a triangular prism: each pair meets in a line, but the three lines are parallel, so no point lies on all three planes and the system is inconsistent. The planes $x = 0$, $y = 0$ and $x + y = 1$ do this; there $\\operatorname{rank}(A) = 2$ while $\\operatorname{rank}([A \\mid \\mathbf{b}]) = 3$.",
    sectionId: "9"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Solvability of Linear Systems",
    "description": "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
    "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability",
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
      "name": "Solvability of Linear Systems"
    },
    "teaches": [
      "Existence condition via rank comparison",
      "Uniqueness condition via full column rank",
      "The three cases: none, unique, infinitely many",
      "Rouché-Capelli theorem",
      "Square systems and the determinant test",
      "Overdetermined systems and least squares",
      "Underdetermined systems and minimum norm",
      "Geometric interpretation as hyperplane intersections",
      "Solution set as translated null space"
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
        "name": "Solvability",
        "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/solvability"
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
//         url: "/linear-algebra/linear-systems/solvability",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    threeSystemsTable: ciThreeSystemsTable,
  };

  const demoUnits = {
    cases: demoUnitFrame({
      svg: [linearSystemDiagrams.unique, linearSystemDiagrams.none, linearSystemDiagrams.infinite],
      caption: 'The three endings, side by side',
      text: 'Existence fails only in the middle case, where a contradiction row appears. Uniqueness fails only in the last, where a free column leaves an unknown unpinned. The two questions are independent of each other, and between them they exhaust what can happen. Build a system for each ending on the',
      href: '/linear-algebra/visual-tools/linear-system-solutions',
      linkText: 'linear system solutions visualizer',
    }),
    existsIn: demoUnitFrame({
      svg: spanMembershipDiagrams.membership,
      caption: 'b in the column space: consistent',
      text: 'Here the columns are v&#8321; = (1, 0, 1) and v&#8322; = (0, 1, 1), and the target is w = (2, 3, 5). Reducing [V | w] produces no row of the form 0 = nonzero: the last column carries no pivot, so appending w did not raise the rank, and w is a combination of the columns &#8212; the system has a solution. Try other targets on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span and membership visualizer',
    }),
    notUnique: demoUnitFrame({
      svg: spanMembershipDiagrams.dependent,
      caption: 'Dependent columns: no uniqueness',
      text: 'Three columns with v&#8323; = v&#8321; + v&#8322;. The reduction finds only two pivots, so the rank is 2 while there are 3 unknowns: one column is free. Whenever a solution exists it can be shifted along that free direction, so it is never unique. Uniqueness needs rank equal to the number of unknowns. Explore dependent sets on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span and membership visualizer',
    }),
    rankJumps: demoUnitFrame({
      svg: spanMembershipDiagrams.notin,
      caption: 'The rank goes up when b is appended',
      text: 'The off-plane preset: the target lies outside the plane of the columns. Reducing [V | w] puts a pivot in the last column &#8212; a row that reads 0 = nonzero &#8212; so rank([V | w]) is one more than rank(V). That jump is exactly the Rouch&#233;&#8211;Capelli condition failing, and the system has no solution. Move the target on and off the plane on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span and membership visualizer',
    }),
  };

  const squareSystemCases = {
    prefaceTitle: 'The sharpest diagnostic',
    preface: 'When $A$ is $n \\times n$, the determinant decides whether the coefficient matrix is adequate; when it is not, the rank comparison with the augmented matrix decides whether the specific $\\mathbf{b}$ is reachable.',
    conclusionTitle: 'Takeaway',
    conclusion: 'With $\\det(A) \\neq 0$ the right-hand side does not matter. With $\\det(A) = 0$ everything depends on whether $\\mathbf{b}$ lies in the column space.',
    parent: {
      kicker: 'Square system',
      formula: '$A\\mathbf{x} = \\mathbf{b}$, $A$ is $n \\times n$',
      splitBy: '$\\det(A)$',
    },
    cases: [
      {
        id: 'invertible', condition: '$\\det(A) \\neq 0$',
        count: { n: '1', label: 'solution for every $\\mathbf{b}$' },
        headline: 'Exactly one',
        desc: 'the matrix is invertible and the rank is $n$; existence and uniqueness both hold universally',
        formula: '$\\mathbf{x} = A^{-1}\\mathbf{b}$',
      },
      {
        id: 'singular', condition: '$\\det(A) = 0$',
        count: { n: '∞ or 0', label: 'depends on $\\mathbf{b}$' },
        headline: 'Infinitely many or none',
        desc: 'the matrix is singular and the rank is less than $n$: infinitely many solutions for $\\mathbf{b}$ in the column space, none for $\\mathbf{b}$ outside it',
      },
    ],
  };

  const existenceCases = {
    prefaceTitle: 'Only two possibilities',
    preface: 'Appending $\\mathbf{b}$ as an extra column can raise the rank by at most $1$. So comparing the two ranks leaves exactly two outcomes.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Existence is a question about $\\mathbf{b}$ alone: is it already a linear combination of the columns of $A$?',
    parent: {
      kicker: 'Existence',
      formula: '$A\\mathbf{x} = \\mathbf{b}$',
      splitBy: '$\\text{rank}([A \\mid \\mathbf{b}])$ compared with $\\text{rank}(A)$',
    },
    cases: [
      {
        id: 'consistent', condition: '$\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A)$',
        count: { n: '✓' },
        headline: 'Consistent',
        desc: '$\\mathbf{b}$ is a linear combination of the columns; appending it adds no new independent direction',
      },
      {
        id: 'inconsistent', condition: '$\\text{rank}([A \\mid \\mathbf{b}]) = \\text{rank}(A) + 1$',
        count: { n: '✗' },
        headline: 'Inconsistent',
        desc: '$\\mathbf{b}$ is not in the column space; echelon form shows a row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$',
      },
    ],
  };  // TheoremCard data (rouche-capelli-iff); every fact is from the section text
  const roucheCapelliIff = {
    header: { kicker: 'Solvability', title: 'The Rouché–Capelli Theorem', lede: 'Existence of a solution, read off the ranks.' },
    theorem: {
      left: '$A\\mathbf{x} = \\mathbf{b}$ is consistent', leftSay: 'a solution exists',
      right: '$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$', rightSay: 'adding $\\mathbf{b}$ as a column does not raise the rank',
      forward: 'implies', backward: 'conversely',
      general: { label: 'When consistent', text: 'the solution set has dimension $n - \\text{rank}(A)$',
        say: 'Existence and dimension in a single rank comparison; $A$ may be square, tall or wide. The proof: $\\mathbf{b} \\in \\text{Col}(A)$ exactly when the rank does not grow.' },
    },
  };  // ScopeCard data (uniqueness-condition-scope); every fact is from the section text
  const uniquenessScope = {
    header: { kicker: 'Solvability', title: 'Exactly one solution', lede: 'When a solution exists, it is unique if and only if the rank equals the number of unknowns.' },
    rule: { name: 'Uniqueness', expr: '$\\text{rank}(A) = n$', condition: 'a solution exists, and $n$ is the number of unknowns' },
    inside: { title: 'Unique', items: [
      { id: 'full', expr: 'Full column rank', why: 'Every column has a pivot, no free variables, null space $\\{\\mathbf{0}\\}$: $\\mathbf{x}_p$ stands alone.' },
    ] },
    outside: { title: 'Infinitely many', items: [
      { id: 'free', expr: '$\\text{rank}(A) < n$', why: '$n - \\text{rank}(A)$ free variables, each a direction the solution can move along: a translated copy of the null space.' },
    ] },
    edgeCases: { badge: 'Outside the test', items: [
      { id: 'exist', marker: 'existence', body: '$x_1 = 1$, $x_1 = 2$ has $\\text{rank}(A) = 1 = n$, yet $\\text{rank}([A \\mid \\mathbf{b}]) = 2$ and no solution. Uniqueness can be claimed only after the existence check.' },
      { id: 'b', marker: '$\\mathbf{b}$', body: 'The rank test compares pivot columns of $A$ with the unknowns; $\\mathbf{b}$ plays no part, so the count is the same for every right-hand side.' },
    ] },
  };





  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'skipping-the-existence-check', name: `Skipping the existence check`, errorAt: 0,
        what: `A unique solution is announced as soon as $\\text{rank}(A) = n$, without checking that a solution exists at all. Full column rank says there is at most one solution; it does not say there is one.`,
        wrong: [`For the system $x_1 = 1$, $x_1 = 2$,
$$A = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix},$$
$$\\text{rank}(A) = 1 = n$$
$$\\Longrightarrow$$
$$\\text{exactly one solution}$$`],
        right: [`Reduce the augmented matrix first.`, `$$\\left(\\begin{array}{c|c} 1 & 1 \\\\ 1 & 2 \\end{array}\\right) \\sim \\left(\\begin{array}{c|c} 1 & 1 \\\\ 0 & 1 \\end{array}\\right)$$`, `The second row reads $0 = 1$, so $\\text{rank}([A \\mid \\mathbf{b}]) = 2 > \\text{rank}(A)$ and there is no solution.`],
        why: `For a square matrix with $\\det(A) \\neq 0$, full rank does guarantee a solution, and the habit carries over to tall matrices, where it does not.`,
        check: `Ask the existence question first. Look for a row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$ in the reduced augmented matrix before counting pivot columns.` },
      { id: 'reading-a-zero-determinant-as-no-solution', name: `Reading a zero determinant as no solution`, errorAt: 0,
        what: `$\\det(A) = 0$ is taken to mean that $A\\mathbf{x} = \\mathbf{b}$ has no solution. A zero determinant says only that a solution, when there is one, is not unique; whether one exists depends on $\\mathbf{b}$.`,
        wrong: [`$$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix},$$
$$\\det(A) = 4 - 4 = 0$$
$$\\Longrightarrow$$
$$x_1 + 2x_2 = 3, \\; 2x_1 + 4x_2$$
$$= 6 \\text{ has no solution}$$`],
        right: [`Reduce the augmented matrix.`, `$$\\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\end{array}\\right) \\sim \\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\end{array}\\right)$$`, `Both ranks are $1$, so the system is consistent, with one free variable: $x_2 = t$, $x_1 = 3 - 2t$. With $\\mathbf{b} = (3, 5)$ instead, the second row becomes $[0 \\; 0 \\mid -1]$ and there is no solution.`],
        why: `For a single equation $ax = b$, $a = 0$ usually means no solution, and $\\det(A) = 0$ is read the same way. The case $0x = 0$, true for every $x$, is the one that gets forgotten.`,
        check: `After finding $\\det(A) = 0$, compare $\\text{rank}(A)$ with $\\text{rank}([A \\mid \\mathbf{b}])$. Equal ranks mean infinitely many solutions, unequal ranks mean none.` },
      { id: 'deciding-existence-from-the-shape-alone', name: `Deciding existence from the shape alone`, errorAt: 0,
        what: `A system with more equations than unknowns is declared inconsistent without any reduction. Most right-hand sides do make a tall system inconsistent, but some do not.`,
        wrong: [`$$x_1 + x_2 = 2,$$
$$x_1 - x_2 = 0,$$
$$2x_1 = 2$$
$$m = 3 > n = 2$$
$$\\Longrightarrow$$
$$\\text{no solution}$$`],
        right: [`Reduce the augmented matrix.`, `$$\\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 1 & -1 & 0 \\\\ 2 & 0 & 2 \\end{array}\\right)$$
$$\\sim \\left(\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & -2 & -2 \\\\ 0 & 0 & 0 \\end{array}\\right)$$`, `Both ranks are $2 = n$, so there is exactly one solution: $x_2 = 1$, $x_1 = 1$.`],
        why: `The third equation looks like one constraint too many, and a randomly chosen right-hand side would indeed break the system. Here the third equation is the sum of the first two, so it adds nothing new.`,
        check: `Substitute the candidate solution into every equation. $\\mathbf{x} = (1, 1)$ gives $2$, $0$ and $2$, matching all three right-hand sides.` },
      { id: 'assuming-a-wide-system-always-has-solutions', name: `Assuming a wide system always has solutions`, errorAt: 0,
        what: `A system with fewer equations than unknowns is expected to have infinitely many solutions. The shape guarantees free variables, so a solution is never unique, but it does not guarantee that a solution exists.`,
        wrong: [`$$x_1 + x_2 + x_3 = 1,$$
$$x_1 + x_2 + x_3 = 2$$
$$m = 2 < n = 3$$
$$\\Longrightarrow$$
$$\\text{infinitely many solutions}$$`],
        right: [`Reduce the augmented matrix.`, `$$\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 2 \\end{array}\\right)$$
$$\\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\end{array}\\right)$$`, `The second row reads $0 = 1$, so $\\text{rank}(A) = 1$ but $\\text{rank}([A \\mid \\mathbf{b}]) = 2$, and there is no solution.`],
        why: `"more unknowns than equations" is remembered as "always solvable", and the condition that a solution must exist first is dropped.`,
        check: `Before counting free variables, check that the reduction produced no row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$. Two equations with the same left side and different right sides, as here, always produce one.` },
      { id: 'dropping-the-particular-solution', name: `Dropping the particular solution`, errorAt: 1,
        what: `The solution set of $A\\mathbf{x} = \\mathbf{b}$ is written using only the free directions, as if $\\mathbf{b}$ were $\\mathbf{0}$. That describes the null space, the solution set of the homogeneous system, not the solutions of $A\\mathbf{x} = \\mathbf{b}$.`,
        wrong: [`For $x_1 + x_2 = 2$,`, `The free variable $x_2 = t$ gives the direction $(-1, 1)$, and the answer is written as
$$\\mathbf{x} = t\\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}$$`],
        right: [`For $x_1 + x_2 = 2$,`, `$x_1 = 2 - t$, so the constant $2$ stays in the answer.`, `$$\\mathbf{x} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}$$`, `This is a line through $(2, 0)$, parallel to the null space and not through the origin.`],
        why: `The free directions are the part of the answer that takes work to find, and the constant column is easy to leave behind. For homogeneous systems the particular solution really is $\\mathbf{0}$, which reinforces the habit.`,
        check: `Set every parameter to $0$. The result must solve $A\\mathbf{x} = \\mathbf{b}$; the wrong answer gives $\\mathbf{0}$, and $0 + 0 \\neq 2$.` },
    ],
  };

  // SpecialCases 2026-11-09: "Three ways hyperplanes meet" (outcomes), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    path: { label: 'Intersecting', steps: ['Each equation defines a hyperplane of dimension $n - 1$', 'Intersect all $m$ hyperplanes', 'What do they have in common?'] },
    cases: [
      { tone: 'normal', when: 'One point', name: 'Unique solution', chain: ['at least $n$ independent equations', 'dimension cut from $n$ to $0$'],
        text: 'The hyperplanes meet at a single point.', set: '$1$' },
      { tone: 'good', when: 'A flat', name: 'Infinitely many solutions', chain: ['$r = \\text{rank}(A)$', 'a flat of dimension $n - r$'],
        text: 'The remaining $n - r$ dimensions are the free directions in the solution set.', set: '$\\infty$' },
      { tone: 'bad', when: 'No common point', name: 'Inconsistent', chain: ['$\\mathbb{R}^2$: parallel lines', '$\\mathbb{R}^3$: parallel planes'],
        text: 'In $\\mathbb{R}^3$ the planes can also form a triangular prism: each pair intersects, but no point lies on all three.', set: '$0$' },
    ],
  };

return {
  props:{
    pageTheorems,
    specialCasesData,
    pitfallData,
      uniquenessScope,
      roucheCapelliIff,
    existenceCases,
    squareSystemCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    systemShapes,
    obj10Table,
    solvabilityQuestions,
    faqQuestions,
    schemas,
    seoData: {
      title: "Solvability: Existence & Uniqueness | Learn Math Class",
      description: "Solvability of linear systems: existence and uniqueness via rank, Rouché-Capelli theorem, three cases, square and rectangular systems, overdetermined least squares, and solution set structure.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/linear-systems/solvability",
      name: "Solvability of Linear Systems"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {
const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function SolvabilityPage({ pageTheorems, specialCasesData, pitfallData,uniquenessScope, roucheCapelliIff, existenceCases, squareSystemCases, 
  seoData,
  sectionsContent,
  introContent,
  systemShapes,
  obj10Table,
  solvabilityQuestions,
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
        lead: `Solving a system seems to be one question: what is x?`,
        content: [
          `Before that question can be answered, two others have to be settled.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Three systems that look alike have one solution, infinitely many, and none.`,
        content: [
          ciTable('threeSystemsTable'),
          `The second system states the same equation twice; the third contradicts itself.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Whether a solution exists and whether it is the only one are separate questions.`,
        content: [
          `Existence: is there at least one vector $\\mathbf{x}$ satisfying $A\\mathbf{x} = \\mathbf{b}$? This asks whether $\\mathbf{b}$ lies in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$.`,
          `Uniqueness: if a solution exists, is it the only one? This asks whether the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is trivial.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A system $A\\mathbf{x} = \\mathbf{b}$ is [consistent](!/linear-algebra/definitions#consistent_system) when at least one solution exists; its solution is **unique** when no other vector satisfies it.`,
        formula: [
          `Given the system $A\\mathbf{x} = \\mathbf{b}$ with $A$ of size $m \\times n$, two logically independent questions arise.`,
        ],
        footer: `So the first system is consistent with a unique solution, the second is consistent without uniqueness, and the third is inconsistent.`,
      },
      {
        id: 'kind',
        lead: `Every linear system falls into exactly one of these three cases.`,
        content: [
          `The two questions are independent — existence can hold without uniqueness, and non-existence makes uniqueness moot. Both are answered by the [rank](!/linear-algebra/matrix/rank) of $A$.`,
          `How rank sorts a system into its case is set out in [the three cases combined](!/linear-algebra/linear-systems/solvability#4).`,
        ],
      },
      {
        id: 'caveat',
        lead: `No linear system has exactly two solutions.`,
        content: [
          `If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ both solve the system, so does every point $\\mathbf{x}_1 + t(\\mathbf{x}_2 - \\mathbf{x}_1)$ on the line through them. Two solutions always bring infinitely many.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the existence and uniqueness conditions, the three cases combined, the Rouché–Capelli theorem, square, overdetermined and underdetermined systems, the geometric picture, the structure of the solution set, a summary and common pitfalls.`,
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
            sheet={laSystemsNotationSheet}
            current={'/linear-algebra/linear-systems/solvability'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-echelon-consistency-test'} id="echelon-consistency-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'obj2-diagram'}
            id="existence-condition-rank-cases"
            title="Existence: comparing the two ranks"
            source="/linear-algebra/linear-systems/solvability"
          >
            <CaseSplit data={existenceCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
          <div key={'unit-existsIn'} dangerouslySetInnerHTML={{ __html: demoUnits.existsIn }} />,
          `Existence is a question about b alone: is it one of the vectors the columns can reach?`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-notUnique'} dangerouslySetInnerHTML={{ __html: demoUnits.notUnique }} />,
          `Uniqueness is a question about A alone: whatever b is, a free column always leaves room to move.`,
          <DiagramFrame
            key={'obj3-scope'}
            id="uniqueness-condition-scope"
            title="The uniqueness condition"
            source="/linear-algebra/linear-systems/solvability"
            before={`The rank test for uniqueness looks only at the coefficient matrix. The card shows what it decides and what it cannot decide.`}
            after={`Uniqueness is a statement about the null space; existence is a separate check that comes first.`}
          >
            <ScopeCard data={uniquenessScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-number-of-solutions'} id="number-of-solutions" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-cases'} dangerouslySetInnerHTML={{ __html: demoUnits.cases }} />,
          `The rank conditions in the next section are these three pictures restated as arithmetic on two numbers.`,
          <DiagramFrame
            key={'taxonomy-solvability-three-cases'}
            id="solvability-three-cases"
            title="The Three Cases Combined"
            source="/linear-algebra/linear-systems/solvability"
            related={false}
          >
            <Taxonomy data={tx_threeCases} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-rankJumps'} dangerouslySetInnerHTML={{ __html: demoUnits.rankJumps }} />,
          `Comparing two ranks is all the theorem asks, and row reduction computes both at once.`,          <DiagramFrame
            key={'obj5-theorem'}
            id="rouche-capelli-iff"
            title="The Rouché–Capelli Theorem"
            source="/linear-algebra/linear-systems/solvability"
            before={`The theorem is a two-way statement: consistency and the rank comparison imply each other.`}
            after={`One rank comparison answers both questions, existence and dimension, for a matrix of any shape.`}
          >
            <TheoremCard data={roucheCapelliIff} variant="iff" theme={theoremTheme} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to tell how many solutions a system has](!/linear-algebra/linear-systems/methods/solvability-check) →@`,

        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-unique-solution-iff-identity'} id="unique-solution-iff-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-unique-for-one-unique-for-all'} id="unique-for-one-unique-for-all" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'obj6-diagram'}
            id="square-system-determinant-cases"
            title="Square systems: what the determinant decides"
            source="/linear-algebra/linear-systems/solvability"
          >
            <CaseSplit data={squareSystemCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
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
            key={'obj8-diagram'}
            id="system-shapes"
            title="What the shape of A predicts"
            source="/linear-algebra/linear-systems/solvability"
          >
            <ObjectTypeProfile data={systemShapes} theme="navy" variant="grid" />
          </DiagramFrame>,
          `Read down the uniqueness column and the shape does more work than down the existence column. A wide matrix can never have a unique solution — rank is capped by $m$, which is below $n$, so free variables are guaranteed before $\\mathbf{b}$ is even mentioned. Existence is different: every row except the first says "depends on $\\mathbf{b}$", because whether $\\mathbf{b}$ lies in the column space is not a fact about the dimensions of $A$ at all.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'special-cases-hyperplane-intersection-outcomes'}
            id="hyperplane-intersection-outcomes"
            title="Three ways hyperplanes meet"
            source="/linear-algebra/linear-systems/solvability"
            related={false}
            before={"The intersection of the hyperplanes, read as a procedure: the question on the left leads to one of three outcomes."}
            after={"The three algebraic outcomes are the three ways hyperplanes can meet: in one point, along a flat, or not at all."}
          >
            <SpecialCases data={specialCasesData} variant="outcomes" />
          </DiagramFrame>,
          sectionsContent.obj9.afterCases,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-solvability-structure-solution-set-matrix'}
            id="solvability-structure-solution-set-matrix"
            title="Structure of the Solution Set"
            source="/linear-algebra/linear-systems/solvability"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `The first group below is the theory and the second is what to do about it. Existence and uniqueness are each a single rank comparison, and they are independent — a system can have solutions without having one solution, or have at most one without having any. The second group takes the cases where the answer is unwelcome and says what replaces the original question.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="solvability-questions"
            title="Every solvability question, answered by rank"
            source="/linear-algebra/linear-systems/solvability"
          >
            <IdentitySheet data={solvabilityQuestions} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Both comparisons come out of the same reduction, which is why they are never computed separately. Reduce $[A \\mid \\mathbf{b}]$ once: a contradiction row settles existence, and the count of pivot columns settles uniqueness. Nothing else is needed, and no determinant is involved — which matters because the determinant test only applies to square systems, while these two apply to every system.`,
          `The last two rows are worth reading as a change of question rather than a failure. An overdetermined system usually has no solution, so least squares asks for the closest approximation instead and answers with a projection. An underdetermined system has too many, so a selection criterion is imposed from outside the algebra — minimum norm, sparsity, or whatever the model requires. In both cases the linear algebra is finished; what remains is deciding what you wanted.`,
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
            id="solvability-pitfalls"
            title="Common pitfalls with solvability"
            source="/linear-algebra/linear-systems/solvability"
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
        title:`Solvability FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Solvability of Linear Systems</h1>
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