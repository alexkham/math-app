// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj7 comparison, obj10 summary capstone)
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

//   const keyWords = [
//   "homogeneous linear system",
//   "Ax = 0",
//   "trivial solution nontrivial",
//   "null space solution set",
//   "superposition principle",
//   "homogeneous vs non-homogeneous",
//   "nontrivial solutions rank",
//   "null space basis",
//   "parametric vector form homogeneous",
//   "eigenvalue homogeneous system",
//   "free variables nontrivial solutions",
//   "more unknowns than equations",
//   "nullity rank-nullity",
//   "linear independence homogeneous"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj2 — aggregation: conditions for nontrivial solutions, by matrix shape
// const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Setting</th>
//       <th style="${tableHeaders.aggregation}">Condition for nontrivial solutions to A x = 0</th>
//       <th style="${tableHeaders.aggregation}">Equivalent statements</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General m × n matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) &gt; 0; at least one free variable in the echelon form of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square n × n matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is singular; A is not <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">invertible</a>; columns are linearly dependent</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Wide matrix (n &gt; m)</td>
//       <td style="padding: 12px 15px; color: #34495e;">always — nontrivial solutions guaranteed</td>
//       <td style="padding: 12px 15px; color: #34495e;">rank(A) ≤ m &lt; n, so n − rank(A) ≥ n − m ≥ 1 free variables remain</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — comparison: homogeneous vs non-homogeneous systems
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">Homogeneous: A x = 0</th>
//       <th style="${tableHeaders.comparison}">Non-homogeneous: A x = b, b ≠ 0</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Always consistent?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — the trivial solution x = 0 always works</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — depends on whether b ∈ Col(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solution set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Null(A) — a subspace passing through the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub> + Null(A) — an affine flat shifted away from the origin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Superposition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed: any linear combination of solutions is a solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not closed: A(x<sub>1</sub> + x<sub>2</sub>) = 2b ≠ b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When uniquely solvable</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always uniquely &quot;solvable&quot; — only the trivial solution when rank(A) = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when rank(A) = rank([A | b]) = n</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Number of solutions</td>
//       <td style="padding: 12px 15px; color: #34495e;">just the trivial one, or infinitely many (never zero, never finite &gt; 1)</td>
//       <td style="padding: 12px 15px; color: #34495e;">zero, one, or infinitely many</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: where homogeneous systems show up across linear algebra
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Where homogeneous systems appear</th>
//       <th style="${tableHeaders.summary}">The equation</th>
//       <th style="${tableHeaders.summary}">What its solutions represent</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/fundamental-spaces" style="${linkStyle}">Null space</a> of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A x = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every vector in Null(A); basis vectors come from free variables</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">Testing linear independence</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A c = 0, with A = [v<sub>1</sub> ⋯ v<sub>k</sub>]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent ⟺ only c = 0; nontrivial c gives an explicit dependence relation</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvectors</a> for eigenvalue λ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A − λI) x = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvectors of A for λ; the eigenspace is Null(A − λI)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Kernel of a linear transformation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inputs mapped to zero; ker(T) measures how far T is from injective</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Free part of a <a href="/linear-algebra/linear-systems/solvability" style="${linkStyle}">non-homogeneous</a> system</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>h</sub> in x = x<sub>p</sub> + x<sub>h</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the freedom in A x = b; shape and dimension of its solution set</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Column dependence relations</td>
//       <td style="padding: 12px 15px; color: #34495e;">A c = 0 (nontrivial c)</td>
//       <td style="padding: 12px 15px; color: #34495e;">entries of c express one column of A as a combination of the others</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `A homogeneous linear system is one where every equation has zero on the right-hand side:

// // $$A\\mathbf{x} = \\mathbf{0}$$

// // The augmented matrix is $[A \\mid \\mathbf{0}]$. Since the last column is all zeros, row operations on the augmented matrix never produce a contradictory row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$. A homogeneous system is always consistent.

// // The vector $\\mathbf{x} = \\mathbf{0}$ satisfies every equation — this is the trivial solution. It always exists. The central question for a homogeneous system is never "does a solution exist?" but "does a nontrivial solution exist?"`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `When Do Nontrivial Solutions Exist?`,
// //     content: `Nontrivial solutions to $A\\mathbf{x} = \\mathbf{0}$ exist if and only if the [rank](!/linear-algebra/matrix/rank) of $A$ is less than $n$, the number of unknowns. When $\\text{rank}(A) < n$, at least one free variable appears in the [echelon form](!/linear-algebra/linear-systems/echelon-form), and that free variable parametrizes a family of nonzero solutions.

// // For a square $n \\times n$ matrix, nontrivial solutions exist if and only if $\\det(A) = 0$. A nonzero [determinant](!/linear-algebra/determinants) means full rank, which means no free variables, which means only the trivial solution.

// // One case is automatic: if the system has more unknowns than equations ($n > m$), nontrivial solutions always exist. The rank of an $m \\times n$ matrix cannot exceed $m$, and when $m < n$, the rank is strictly less than $n$. This guarantees at least $n - m$ free variables, producing an infinite family of nontrivial solutions. Fewer equations than unknowns always leaves room.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Solution Set Is the Null Space`,
// //     content: `The set of all solutions to $A\\mathbf{x} = \\mathbf{0}$ is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$:

// // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // The null space is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^n$. It contains $\\mathbf{0}$, and it is closed under addition and scalar multiplication: if $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = \\mathbf{0}$ and $A(c\\mathbf{u}) = \\mathbf{0}$.

// // The [dimension](!/linear-algebra/vector-spaces/dimension) of the null space is the nullity: $\\text{nullity}(A) = n - \\text{rank}(A)$. When the nullity is $0$, the null space is $\\{\\mathbf{0}\\}$ and only the trivial solution exists. When the nullity is $k > 0$, the null space is a $k$-dimensional subspace, and the solution set contains infinitely many vectors forming a $k$-dimensional flat through the origin.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Finding the Null Space`,
// //     content: `The algorithm is a direct application of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Row reduce $A$ to echelon form (reducing just $A$ — the zero augmented column adds nothing). Identify the pivot variables and the free variables. For each free variable, set it to $1$ with all other free variables at $0$, and solve for the pivot variables by back substitution. Each setting produces one basis vector for the null space.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 2 & 4 & 0 & 2 & 8 \\\\ -1 & -2 & 2 & 1 & 0 \\end{pmatrix}$$

// // Row reduce:

// // $$\\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 1 & 1 & 3 \\end{pmatrix} \\xrightarrow{R_3 - \\frac{1}{2}R_2} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 0 & 0 & 2 \\end{pmatrix}$$

// // Pivots in columns $1$, $3$, $5$. Free variables: $x_2 = s$, $x_4 = t$. Row $3$: $2x_5 = 0 \\Rightarrow x_5 = 0$. Row $2$: $2x_3 + 2t = 0 \\Rightarrow x_3 = -t$. Row $1$: $x_1 + 2s + t + 0 = 0 \\Rightarrow x_1 = -2s - t$.

// // Setting $s = 1, t = 0$: $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$. Setting $s = 0, t = 1$: $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.

// // The null space is $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$, a two-dimensional subspace of $\\mathbb{R}^5$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Parametric Vector Form`,
// //     content: `The general solution to $A\\mathbf{x} = \\mathbf{0}$ is a linear combination of the null-space basis vectors:

// // $$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2 + \\cdots + t_k\\mathbf{v}_k$$

// // where $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are the basis vectors found by the algorithm above and $t_1, \\dots, t_k$ are free parameters ranging over all real numbers. The number of parameters $k = n - \\text{rank}(A)$ is the nullity.

// // When $k = 0$, the only solution is $\\mathbf{x} = \\mathbf{0}$. When $k = 1$, the solutions form a line through the origin in $\\mathbb{R}^n$. When $k = 2$, a plane through the origin. In general, the solution set is a $k$-dimensional subspace passing through the origin.

// // There is no particular solution $\\mathbf{x}_p$ to add because the right-hand side is $\\mathbf{0}$ — the zero vector is itself the particular solution. The entire solution set is the null space, unshifted.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Superposition Principle`,
// //     content: `If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ are solutions to $A\\mathbf{x} = \\mathbf{0}$, then any linear combination $c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2$ is also a solution:

// // $$A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2 = c_1\\mathbf{0} + c_2\\mathbf{0} = \\mathbf{0}$$

// // This is precisely the statement that the solution set is a [subspace](!/linear-algebra/vector-spaces/subspaces) — it is closed under addition and scalar multiplication. The superposition principle is the reason the general solution is a linear combination of basis vectors, and it is the reason the null space has the clean structure of a [vector space](!/linear-algebra/vector-spaces) rather than an arbitrary collection of points.

// // Superposition holds only for homogeneous systems. For a non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$, the sum of two solutions is generally not a solution: $A(\\mathbf{x}_1 + \\mathbf{x}_2) = \\mathbf{b} + \\mathbf{b} = 2\\mathbf{b} \\neq \\mathbf{b}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Homogeneous vs. Non-Homogeneous`,
// //     content: `The homogeneous system $A\\mathbf{x} = \\mathbf{0}$ and the non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ are deeply connected. If $\\mathbf{x}_p$ is any particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// // $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// // where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system. The particular solution accounts for $\\mathbf{b}$; the null-space component accounts for the freedom.

// // This decomposition has two immediate consequences. If the null space is trivial ($\\text{nullity} = 0$), the non-homogeneous system has at most one solution — either $\\mathbf{x}_p$ alone or nothing. If the null space is nontrivial ($\\text{nullity} > 0$), then either $A\\mathbf{x} = \\mathbf{b}$ has no solution or it has infinitely many — there is no middle ground.

// // The [solution set](!/linear-algebra/linear-systems/solvability) of $A\\mathbf{x} = \\mathbf{b}$ is therefore a translated copy of the null space: the null space shifted by $\\mathbf{x}_p$. The homogeneous system determines the shape and dimension of the solution set; the particular solution determines its position.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Homogeneous Systems and Linear Independence`,
// //     content: `Testing whether vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence) is equivalent to checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A = [\\mathbf{v}_1 \\; \\mathbf{v}_2 \\; \\cdots \\; \\mathbf{v}_k]$.

// // The equation $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is literally the system $A\\mathbf{c} = \\mathbf{0}$. If the null space of $A$ is trivial, the only solution is $\\mathbf{c} = \\mathbf{0}$ and the vectors are independent. If the null space is nontrivial, some nonzero $\\mathbf{c}$ satisfies the equation, providing an explicit dependence relation — the entries of $\\mathbf{c}$ are the coefficients that express one vector as a combination of the others.

// // This is the computational link between homogeneous systems and independence. Row reducing $A$ and checking for free variables is the standard algorithm for deciding independence, and the null-space basis vectors encode the dependence relations when they exist.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Eigenvalue Connection`,
// //     content: `The [eigenvalue](!/linear-algebra/eigen) equation $A\\mathbf{x} = \\lambda\\mathbf{x}$ can be rewritten as

// // $$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$$

// // This is a homogeneous system with coefficient matrix $A - \\lambda I$. Eigenvectors are precisely the nontrivial solutions. They exist when and only when $A - \\lambda I$ is singular — that is, when $\\det(A - \\lambda I) = 0$.

// // The values of $\\lambda$ satisfying this [determinant](!/linear-algebra/determinants) condition are the eigenvalues. For each eigenvalue $\\lambda$, the set of all solutions to $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ is the eigenspace — the null space of $A - \\lambda I$. The dimension of this eigenspace is the nullity of $A - \\lambda I$, which equals $n - \\text{rank}(A - \\lambda I)$.

// // This rewriting connects homogeneous systems directly to spectral theory. Every eigenvalue problem is, at its core, a question about when a particular homogeneous system has nontrivial solutions. The machinery of row reduction, null spaces, and rank that governs homogeneous systems is the same machinery that computes eigenvectors and eigenspaces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: Where Homogeneous Systems Appear`,
// //     content: `The homogeneous system A·x = 0 shows up far beyond its own statement: every test of linear independence, every eigenvector calculation, every analysis of a non-homogeneous solution set, and every kernel computation reduces to solving one. The table below collects each construction in which homogeneous systems play a role, alongside the specific equation involved and what its solutions represent in that context.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 2 callouts (obj2 underdetermined_homogeneous_has_nontrivial prose-insert, obj3 homogeneous_solution_space_dimension inline-promote)

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A homogeneous linear system is one where every equation has zero on the right-hand side:

// $$A\\mathbf{x} = \\mathbf{0}$$

// The augmented matrix is $[A \\mid \\mathbf{0}]$. Since the last column is all zeros, row operations on the augmented matrix never produce a contradictory row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$. A homogeneous system is always consistent.

// The vector $\\mathbf{x} = \\mathbf{0}$ satisfies every equation — this is the trivial solution. It always exists. The central question for a homogeneous system is never &quot;does a solution exist?&quot; but &quot;does a nontrivial solution exist?&quot;`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `When Do Nontrivial Solutions Exist?`,
//     content: `Nontrivial solutions to $A\\mathbf{x} = \\mathbf{0}$ exist if and only if the [rank](!/linear-algebra/matrix/rank) of $A$ is less than $n$, the number of unknowns. When $\\text{rank}(A) < n$, at least one free variable appears in the [echelon form](!/linear-algebra/linear-systems/echelon-form), and that free variable parametrizes a family of nonzero solutions.

// For a square $n \\times n$ matrix, nontrivial solutions exist if and only if $\\det(A) = 0$. A nonzero [determinant](!/linear-algebra/determinants) means full rank, which means no free variables, which means only the trivial solution.

// One case is automatic: if the system has more unknowns than equations ($n > m$), nontrivial solutions always exist:

// @academic[formula_callout:underdetermined_homogeneous_has_nontrivial|Underdetermined Homogeneous Has Nontrivial|$$m < n \\Rightarrow A\\mathbf{x} = \\mathbf{0} \\text{ has nontrivial solutions}$$]@
// @academic[formulas_link:/linear-algebra/formulas#underdetermined_homogeneous_has_nontrivial]@

// The rank of an $m \\times n$ matrix cannot exceed $m$, and when $m < n$, the rank is strictly less than $n$. This guarantees at least $n - m$ free variables, producing an infinite family of nontrivial solutions. Fewer equations than unknowns always leaves room.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Solution Set Is the Null Space`,
//     content: `The set of all solutions to $A\\mathbf{x} = \\mathbf{0}$ is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$:

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// The null space is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^n$. It contains $\\mathbf{0}$, and it is closed under addition and scalar multiplication: if $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = \\mathbf{0}$ and $A(c\\mathbf{u}) = \\mathbf{0}$.

// The [dimension](!/linear-algebra/vector-spaces/dimension) of the null space is the nullity:

// @academic[formula_callout:homogeneous_solution_space_dimension|Homogeneous Solution Space Dimension|$$\\dim(\\text{Null}(A)) = n - \\text{rank}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#homogeneous_solution_space_dimension]@

// When the nullity is $0$, the null space is $\\{\\mathbf{0}\\}$ and only the trivial solution exists. When the nullity is $k > 0$, the null space is a $k$-dimensional subspace, and the solution set contains infinitely many vectors forming a $k$-dimensional flat through the origin.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Finding the Null Space`,
//     content: `The algorithm is a direct application of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Row reduce $A$ to echelon form (reducing just $A$ — the zero augmented column adds nothing). Identify the pivot variables and the free variables. For each free variable, set it to $1$ with all other free variables at $0$, and solve for the pivot variables by back substitution. Each setting produces one basis vector for the null space.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 2 & 4 & 0 & 2 & 8 \\\\ -1 & -2 & 2 & 1 & 0 \\end{pmatrix}$$

// Row reduce:

// $$\\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 1 & 1 & 3 \\end{pmatrix} \\xrightarrow{R_3 - \\frac{1}{2}R_2} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 0 & 0 & 2 \\end{pmatrix}$$

// Pivots in columns $1$, $3$, $5$. Free variables: $x_2 = s$, $x_4 = t$. Row $3$: $2x_5 = 0 \\Rightarrow x_5 = 0$. Row $2$: $2x_3 + 2t = 0 \\Rightarrow x_3 = -t$. Row $1$: $x_1 + 2s + t + 0 = 0 \\Rightarrow x_1 = -2s - t$.

// Setting $s = 1, t = 0$: $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$. Setting $s = 0, t = 1$: $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.

// The null space is $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$, a two-dimensional subspace of $\\mathbb{R}^5$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Parametric Vector Form`,
//     content: `The general solution to $A\\mathbf{x} = \\mathbf{0}$ is a linear combination of the null-space basis vectors:

// $$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2 + \\cdots + t_k\\mathbf{v}_k$$

// where $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are the basis vectors found by the algorithm above and $t_1, \\dots, t_k$ are free parameters ranging over all real numbers. The number of parameters $k = n - \\text{rank}(A)$ is the nullity.

// When $k = 0$, the only solution is $\\mathbf{x} = \\mathbf{0}$. When $k = 1$, the solutions form a line through the origin in $\\mathbb{R}^n$. When $k = 2$, a plane through the origin. In general, the solution set is a $k$-dimensional subspace passing through the origin.

// There is no particular solution $\\mathbf{x}_p$ to add because the right-hand side is $\\mathbf{0}$ — the zero vector is itself the particular solution. The entire solution set is the null space, unshifted.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Superposition Principle`,
//     content: `If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ are solutions to $A\\mathbf{x} = \\mathbf{0}$, then any linear combination $c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2$ is also a solution:

// $$A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2 = c_1\\mathbf{0} + c_2\\mathbf{0} = \\mathbf{0}$$

// This is precisely the statement that the solution set is a [subspace](!/linear-algebra/vector-spaces/subspaces) — it is closed under addition and scalar multiplication. The superposition principle is the reason the general solution is a linear combination of basis vectors, and it is the reason the null space has the clean structure of a [vector space](!/linear-algebra/vector-spaces) rather than an arbitrary collection of points.

// Superposition holds only for homogeneous systems. For a non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$, the sum of two solutions is generally not a solution: $A(\\mathbf{x}_1 + \\mathbf{x}_2) = \\mathbf{b} + \\mathbf{b} = 2\\mathbf{b} \\neq \\mathbf{b}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Homogeneous vs. Non-Homogeneous`,
//     content: `The homogeneous system $A\\mathbf{x} = \\mathbf{0}$ and the non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ are deeply connected. If $\\mathbf{x}_p$ is any particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system. The particular solution accounts for $\\mathbf{b}$; the null-space component accounts for the freedom.

// This decomposition has two immediate consequences. If the null space is trivial ($\\text{nullity} = 0$), the non-homogeneous system has at most one solution — either $\\mathbf{x}_p$ alone or nothing. If the null space is nontrivial ($\\text{nullity} > 0$), then either $A\\mathbf{x} = \\mathbf{b}$ has no solution or it has infinitely many — there is no middle ground.

// The [solution set](!/linear-algebra/linear-systems/solvability) of $A\\mathbf{x} = \\mathbf{b}$ is therefore a translated copy of the null space: the null space shifted by $\\mathbf{x}_p$. The homogeneous system determines the shape and dimension of the solution set; the particular solution determines its position.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Homogeneous Systems and Linear Independence`,
//     content: `Testing whether vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence) is equivalent to checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A = [\\mathbf{v}_1 \\; \\mathbf{v}_2 \\; \\cdots \\; \\mathbf{v}_k]$.

// The equation $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is literally the system $A\\mathbf{c} = \\mathbf{0}$. If the null space of $A$ is trivial, the only solution is $\\mathbf{c} = \\mathbf{0}$ and the vectors are independent. If the null space is nontrivial, some nonzero $\\mathbf{c}$ satisfies the equation, providing an explicit dependence relation — the entries of $\\mathbf{c}$ are the coefficients that express one vector as a combination of the others.

// This is the computational link between homogeneous systems and independence. Row reducing $A$ and checking for free variables is the standard algorithm for deciding independence, and the null-space basis vectors encode the dependence relations when they exist.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Eigenvalue Connection`,
//     content: `The [eigenvalue](!/linear-algebra/eigen) equation $A\\mathbf{x} = \\lambda\\mathbf{x}$ can be rewritten as

// $$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$$

// This is a homogeneous system with coefficient matrix $A - \\lambda I$. Eigenvectors are precisely the nontrivial solutions. They exist when and only when $A - \\lambda I$ is singular — that is, when $\\det(A - \\lambda I) = 0$.

// The values of $\\lambda$ satisfying this [determinant](!/linear-algebra/determinants) condition are the eigenvalues. For each eigenvalue $\\lambda$, the set of all solutions to $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ is the eigenspace — the null space of $A - \\lambda I$. The dimension of this eigenspace is the nullity of $A - \\lambda I$, which equals $n - \\text{rank}(A - \\lambda I)$.

// This rewriting connects homogeneous systems directly to spectral theory. Every eigenvalue problem is, at its core, a question about when a particular homogeneous system has nontrivial solutions. The machinery of row reduction, null spaces, and rank that governs homogeneous systems is the same machinery that computes eigenvectors and eigenspaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Where Homogeneous Systems Appear`,
//     content: `The homogeneous system A·x = 0 shows up far beyond its own statement: every test of linear independence, every eigenvector calculation, every analysis of a non-homogeneous solution set, and every kernel computation reduces to solving one. The table below collects each construction in which homogeneous systems play a role, alongside the specific equation involved and what its solutions represent in that context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


//  const introContent = {
//   title: `Systems with Zero Right-Hand Side`,
//   content: `A homogeneous system Ax = 0 always has the trivial solution x = 0. The real question is whether nontrivial solutions exist — and when they do, the solution set is a subspace of Rⁿ whose structure is governed entirely by the rank of the coefficient matrix.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is a homogeneous linear system?",
//     answer: "A homogeneous system has the form Ax = 0, where every equation has zero on the right-hand side. It is always consistent because x = 0 (the trivial solution) always works. The key question is whether nontrivial (nonzero) solutions exist.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "When does a homogeneous system have nontrivial solutions?",
//     answer: "Nontrivial solutions exist if and only if rank(A) < n (the number of unknowns). For square matrices, this is equivalent to det(A) = 0. If there are more unknowns than equations (n > m), nontrivial solutions are guaranteed because the rank cannot reach n.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the superposition principle?",
//     answer: "If x₁ and x₂ are solutions to Ax = 0, then any linear combination c₁x₁ + c₂x₂ is also a solution. This means the solution set is a subspace — the null space. Superposition holds only for homogeneous systems; for Ax = b with b ≠ 0, the sum of two solutions is generally not a solution.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "How are homogeneous and non-homogeneous systems related?",
//     answer: "Every solution to Ax = b has the form x = xₚ + xₕ, where xₚ is one particular solution and xₕ is any solution to Ax = 0. The homogeneous system determines the shape and dimension of the solution set; the particular solution determines its position.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "How do homogeneous systems connect to eigenvalues?",
//     answer: "The eigenvalue equation Ax = λx rewrites as (A − λI)x = 0, a homogeneous system. Eigenvectors are its nontrivial solutions. Eigenvalues are the values of λ for which det(A − λI) = 0, making the system have nontrivial solutions. The eigenspace is the null space of A − λI.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Homogeneous Systems of Equations",
//     "description": "Homogeneous linear systems Ax = 0: trivial and nontrivial solutions, null space as solution set, superposition principle, connection to non-homogeneous systems, independence, and eigenvalues.",
//     "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/homogeneous",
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
//       "name": "Homogeneous Linear Systems"
//     },
//     "teaches": [
//       "Definition and always-consistent property",
//       "Conditions for nontrivial solutions via rank",
//       "Solution set equals the null space",
//       "Finding null space basis by row reduction",
//       "Parametric vector form of solutions",
//       "Superposition principle for homogeneous systems",
//       "Relationship to non-homogeneous systems via x = xₚ + xₕ",
//       "Connection to linear independence testing",
//       "Eigenvalue problems as homogeneous systems"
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
//         "name": "Homogeneous Systems",
//         "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/homogeneous"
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
// //         url: "/linear-algebra/linear-systems/homogeneous",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj2Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Homogeneous Systems: Ax = 0 & Null Space | Learn Math Class",
//       description: "Homogeneous linear systems Ax = 0: trivial and nontrivial solutions, null space as solution set, superposition principle, connection to non-homogeneous systems, independence, and eigenvalues.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/linear-systems/homogeneous",
//       name: "Homogeneous Systems of Equations"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {

// export default function HomogeneousSystemsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj7Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Homogeneous Systems of Equations</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj2 aggregation, obj7 comparison, obj10 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearSystemDiagrams from '@/app/components/linear-algebra copy/matrix/linearSystemDiagrams'
import subspacesDiagrams from '@/app/components/linear-algebra copy/matrix/subspacesDiagrams'
import renderVectorArrowsV6 from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows.v6'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSystemsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-linear-systems'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Homogeneous systems Ax = 0 always have the trivial solution; the question is when they have more. The page explains when nontrivial solutions exist, shows that the solution set is the null space and how to find it in parametric vector form, covers the superposition principle and the link to non-homogeneous systems.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="14.0" y="12.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="22.0" y="12.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="12.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.0" y="20.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="22.0" y="20.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="20.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="14.0" y="28.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="22.0" y="28.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="28.0" width="8.0" height="8.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="44" y="26" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">x =</text><rect x="54.0" y="12.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><rect x="54.0" y="20.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><rect x="54.0" y="28.0" width="8.0" height="8.0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.8"/><text x="58" y="18.5" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="58" y="26.5" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="58" y="34.5" font-family="Georgia,serif" font-size="5.5" fill="#27500A" text-anchor="middle">0</text><text x="40" y="56" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">Ax = 0</text><text x="40" y="70" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">solutions form the null space</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("When Do Nontrivial Solutions Exist?"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Setting","features":[{"id":"c1","name":"Condition for nontrivial solutions to A x = 0","type":"text"},{"id":"c2","name":"Equivalent statements","type":"text"}],"items":[{"id":"r1","name":"General m × n matrix","values":{"c1":"rank(A) < n","c2":"nullity(A) > 0; at least one free variable in the echelon form of A"}},{"id":"r2","name":"Square n × n matrix","values":{"c1":"det(A) = 0","c2":"A is singular; A is not [invertible](!/linear-algebra/matrix/inverse); columns are linearly dependent"}},{"id":"r3","name":"Wide matrix (n > m)","values":{"c1":"always — nontrivial solutions guaranteed","c2":"rank(A) ≤ m < n, so n − rank(A) ≥ n − m ≥ 1 free variables remain"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Homogeneous vs. Non-Homogeneous"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Homogeneous: A x = 0","type":"text"},{"id":"c2","name":"Non-homogeneous: A x = b, b ≠ 0","type":"text"}],"items":[{"id":"r1","name":"Always consistent?","values":{"c1":"yes — the trivial solution x = 0 always works","c2":"no — depends on whether b ∈ Col(A)"}},{"id":"r2","name":"Solution set","values":{"c1":"Null(A) — a subspace passing through the origin","c2":"xₚ + Null(A) — an affine flat shifted away from the origin"}},{"id":"r3","name":"Superposition","values":{"c1":"closed: any linear combination of solutions is a solution","c2":"not closed: A(x₁ + x₂) = 2b ≠ b"}},{"id":"r4","name":"When uniquely solvable","values":{"c1":"always uniquely \"solvable\" — only the trivial solution when rank(A) = n","c2":"when rank(A) = rank([A | b]) = n"}},{"id":"r5","name":"Number of solutions","values":{"c1":"just the trivial one, or infinitely many (never zero, never finite > 1)","c2":"zero, one, or infinitely many"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a homogeneous system", href: "/linear-algebra/linear-systems/methods/homogeneous-systems", desc: "Ax = 0 always has the zero solution; reduce A and write the null space with one vector per free variable.", level: "composite", here: "#4" },
    ] },
    { title: "More linear system methods", items: [
      { skill: "Write the general solution in parametric vector form", href: "/linear-algebra/linear-systems/methods/parametric-solutions", desc: "Infinitely many solutions: a particular solution plus one direction vector per free variable.", level: "composite" },
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite" },
      { skill: "Tell how many solutions a system has", href: "/linear-algebra/linear-systems/methods/solvability-check", desc: "One, none or infinitely many: reduce, look for a contradictory row, count the pivots.", level: "composite" },
    ] },
    { title: "Eigenvalue methods", items: [
      { skill: "Find eigenvectors", href: "/linear-algebra/eigen/methods/eigenvectors", desc: "For each eigenvalue, row reduce $A - \\lambda I$ and solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/linear-systems/methods", label: "All linear system methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/linear-systems/homogeneous')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/linear-systems/homogeneous')


  const keyWords = [
  "homogeneous linear system",
  "Ax = 0",
  "trivial solution nontrivial",
  "null space solution set",
  "superposition principle",
  "homogeneous vs non-homogeneous",
  "nontrivial solutions rank",
  "null space basis",
  "parametric vector form homogeneous",
  "eigenvalue homogeneous system",
  "free variables nontrivial solutions",
  "more unknowns than equations",
  "nullity rank-nullity",
  "linear independence homogeneous"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj2 — aggregation: conditions for nontrivial solutions, by matrix shape
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Setting</th>
      <th style="${tableHeaders.aggregation}">Condition for nontrivial solutions to A x = 0</th>
      <th style="${tableHeaders.aggregation}">Equivalent statements</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General m × n matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) &gt; 0; at least one free variable in the echelon form of A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square n × n matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is singular; A is not <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">invertible</a>; columns are linearly dependent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Wide matrix (n &gt; m)</td>
      <td style="padding: 12px 15px; color: #34495e;">always — nontrivial solutions guaranteed</td>
      <td style="padding: 12px 15px; color: #34495e;">rank(A) ≤ m &lt; n, so n − rank(A) ≥ n − m ≥ 1 free variables remain</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison: homogeneous vs non-homogeneous systems
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Homogeneous: A x = 0</th>
      <th style="${tableHeaders.comparison}">Non-homogeneous: A x = b, b ≠ 0</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Always consistent?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — the trivial solution x = 0 always works</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — depends on whether b ∈ Col(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solution set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Null(A) — a subspace passing through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub> + Null(A) — an affine flat shifted away from the origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Superposition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed: any linear combination of solutions is a solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not closed: A(x<sub>1</sub> + x<sub>2</sub>) = 2b ≠ b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When uniquely solvable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always uniquely &quot;solvable&quot; — only the trivial solution when rank(A) = n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when rank(A) = rank([A | b]) = n</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Number of solutions</td>
      <td style="padding: 12px 15px; color: #34495e;">just the trivial one, or infinitely many (never zero, never finite &gt; 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">zero, one, or infinitely many</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: where homogeneous systems show up across linear algebra
// obj10 — the same equation, six places it turns up
const homogeneousAppearances = {
  kicker: 'Linear systems \u00B7 homogeneous',
  title: 'Where $A\\mathbf{x} = \\mathbf{0}$ turns up',
  tallyLabel: 'settings',
  intro: 'Six questions from six different chapters, all of which reduce to solving one homogeneous system. What differs is only what the null space is being called and what its being trivial is taken to mean.',
  footnote: 'One computation serves all six: reduce, identify the free variables, read off a basis. That is why the homogeneous case is worth treating first \u2014 the non-homogeneous system, the independence test, the eigenvector calculation and the kernel are the same reduction asked about differently.',
  groups: [
    {
      heading: 'The system itself',
      identities: [
        {
          name: 'Solution set',
          anchor: '#3',
          formula: '$A\\mathbf{x} = \\mathbf{0}$',
          condition: 'always consistent \u2014 $\\mathbf{x} = \\mathbf{0}$ works',
          key: true,
          note: 'The solution set is $\\operatorname{Null}(A)$, a [subspace](!/linear-algebra/vector-spaces/subspaces) rather than merely a set: closed under addition and scaling, which is the [superposition principle](#6). One basis vector per free variable, so the dimension is $n - \\operatorname{rank}(A)$.',
        },
        {
          name: 'Non-homogeneous solution set',
          anchor: '#7',
          formula: '$\\mathbf{x} = \\mathbf{x}_p + \\operatorname{Null}(A)$',
          condition: 'when $A\\mathbf{x} = \\mathbf{b}$ is consistent',
          note: 'The homogeneous solution supplies the entire shape and size of the general solution; the particular solution only translates it off the origin. This is why the two systems are never solved independently \u2014 the same reduction gives both.',
        },
      ],
    },
    {
      heading: 'The same equation, asked differently',
      identities: [
        {
          name: 'Linear independence',
          anchor: '#8',
          formula: '$A\\mathbf{c} = \\mathbf{0}$, columns $= \\mathbf{v}_i$',
          condition: 'independent $\\iff$ only $\\mathbf{c} = \\mathbf{0}$',
          key: true,
          note: 'Independence is the statement that this system has only the trivial solution. When it does not, the nontrivial $\\mathbf{c}$ is not merely evidence of dependence \u2014 its entries are the coefficients of an explicit [dependence relation](!/linear-algebra/vector-spaces/linear-independence) among the vectors.',
        },
        {
          name: 'Column dependence relations',
          anchor: '#8',
          formula: 'nontrivial $\\mathbf{c}$ with $A\\mathbf{c} = \\mathbf{0}$',
          condition: 'one relation per null space basis vector',
          note: 'Read the same solution the other way round: each entry of $\\mathbf{c}$ says how much of the corresponding column enters the relation, so one column is written as a combination of the others. Which columns are redundant is exactly which are non-pivot.',
        },
        {
          name: 'Eigenvectors',
          anchor: '#9',
          formula: '$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$',
          condition: '$\\lambda$ already known',
          note: 'The eigenspace for $\\lambda$ is $\\operatorname{Null}(A - \\lambda I)$, so finding [eigenvectors](!/linear-algebra/eigen) is solving a homogeneous system. A nontrivial solution must exist, which is precisely why $\\det(A - \\lambda I) = 0$ is the condition defining $\\lambda$ in the first place.',
        },
        {
          name: 'Kernel of a transformation',
          anchor: '#3',
          formula: '$T(\\mathbf{x}) = \\mathbf{0}$',
          condition: '$\\ker(T) = \\operatorname{Null}(A)$ for the matrix of $T$',
          note: 'The abstract statement of the same thing. $T$ is injective exactly when the kernel is trivial \u2014 so the size of the null space measures how far a [transformation](!/linear-algebra/transformations/image-kernel) is from being one-to-one.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A homogeneous linear system is one where every equation has zero on the right-hand side:

// $$A\\mathbf{x} = \\mathbf{0}$$

// The augmented matrix is $[A \\mid \\mathbf{0}]$. Since the last column is all zeros, row operations on the augmented matrix never produce a contradictory row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$. A homogeneous system is always consistent.

// The vector $\\mathbf{x} = \\mathbf{0}$ satisfies every equation — this is the trivial solution. It always exists. The central question for a homogeneous system is never "does a solution exist?" but "does a nontrivial solution exist?"`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `When Do Nontrivial Solutions Exist?`,
//     content: `Nontrivial solutions to $A\\mathbf{x} = \\mathbf{0}$ exist if and only if the [rank](!/linear-algebra/matrix/rank) of $A$ is less than $n$, the number of unknowns. When $\\text{rank}(A) < n$, at least one free variable appears in the [echelon form](!/linear-algebra/linear-systems/echelon-form), and that free variable parametrizes a family of nonzero solutions.

// For a square $n \\times n$ matrix, nontrivial solutions exist if and only if $\\det(A) = 0$. A nonzero [determinant](!/linear-algebra/determinants) means full rank, which means no free variables, which means only the trivial solution.

// One case is automatic: if the system has more unknowns than equations ($n > m$), nontrivial solutions always exist. The rank of an $m \\times n$ matrix cannot exceed $m$, and when $m < n$, the rank is strictly less than $n$. This guarantees at least $n - m$ free variables, producing an infinite family of nontrivial solutions. Fewer equations than unknowns always leaves room.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Solution Set Is the Null Space`,
//     content: `The set of all solutions to $A\\mathbf{x} = \\mathbf{0}$ is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$:

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// The null space is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^n$. It contains $\\mathbf{0}$, and it is closed under addition and scalar multiplication: if $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = \\mathbf{0}$ and $A(c\\mathbf{u}) = \\mathbf{0}$.

// The [dimension](!/linear-algebra/vector-spaces/dimension) of the null space is the nullity: $\\text{nullity}(A) = n - \\text{rank}(A)$. When the nullity is $0$, the null space is $\\{\\mathbf{0}\\}$ and only the trivial solution exists. When the nullity is $k > 0$, the null space is a $k$-dimensional subspace, and the solution set contains infinitely many vectors forming a $k$-dimensional flat through the origin.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Finding the Null Space`,
//     content: `The algorithm is a direct application of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Row reduce $A$ to echelon form (reducing just $A$ — the zero augmented column adds nothing). Identify the pivot variables and the free variables. For each free variable, set it to $1$ with all other free variables at $0$, and solve for the pivot variables by back substitution. Each setting produces one basis vector for the null space.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 2 & 4 & 0 & 2 & 8 \\\\ -1 & -2 & 2 & 1 & 0 \\end{pmatrix}$$

// Row reduce:

// $$\\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 1 & 1 & 3 \\end{pmatrix} \\xrightarrow{R_3 - \\frac{1}{2}R_2} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 0 & 0 & 2 \\end{pmatrix}$$

// Pivots in columns $1$, $3$, $5$. Free variables: $x_2 = s$, $x_4 = t$. Row $3$: $2x_5 = 0 \\Rightarrow x_5 = 0$. Row $2$: $2x_3 + 2t = 0 \\Rightarrow x_3 = -t$. Row $1$: $x_1 + 2s + t + 0 = 0 \\Rightarrow x_1 = -2s - t$.

// Setting $s = 1, t = 0$: $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$. Setting $s = 0, t = 1$: $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.

// The null space is $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$, a two-dimensional subspace of $\\mathbb{R}^5$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Parametric Vector Form`,
//     content: `The general solution to $A\\mathbf{x} = \\mathbf{0}$ is a linear combination of the null-space basis vectors:

// $$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2 + \\cdots + t_k\\mathbf{v}_k$$

// where $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are the basis vectors found by the algorithm above and $t_1, \\dots, t_k$ are free parameters ranging over all real numbers. The number of parameters $k = n - \\text{rank}(A)$ is the nullity.

// When $k = 0$, the only solution is $\\mathbf{x} = \\mathbf{0}$. When $k = 1$, the solutions form a line through the origin in $\\mathbb{R}^n$. When $k = 2$, a plane through the origin. In general, the solution set is a $k$-dimensional subspace passing through the origin.

// There is no particular solution $\\mathbf{x}_p$ to add because the right-hand side is $\\mathbf{0}$ — the zero vector is itself the particular solution. The entire solution set is the null space, unshifted.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Superposition Principle`,
//     content: `If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ are solutions to $A\\mathbf{x} = \\mathbf{0}$, then any linear combination $c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2$ is also a solution:

// $$A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2 = c_1\\mathbf{0} + c_2\\mathbf{0} = \\mathbf{0}$$

// This is precisely the statement that the solution set is a [subspace](!/linear-algebra/vector-spaces/subspaces) — it is closed under addition and scalar multiplication. The superposition principle is the reason the general solution is a linear combination of basis vectors, and it is the reason the null space has the clean structure of a [vector space](!/linear-algebra/vector-spaces) rather than an arbitrary collection of points.

// Superposition holds only for homogeneous systems. For a non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$, the sum of two solutions is generally not a solution: $A(\\mathbf{x}_1 + \\mathbf{x}_2) = \\mathbf{b} + \\mathbf{b} = 2\\mathbf{b} \\neq \\mathbf{b}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Homogeneous vs. Non-Homogeneous`,
//     content: `The homogeneous system $A\\mathbf{x} = \\mathbf{0}$ and the non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ are deeply connected. If $\\mathbf{x}_p$ is any particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system. The particular solution accounts for $\\mathbf{b}$; the null-space component accounts for the freedom.

// This decomposition has two immediate consequences. If the null space is trivial ($\\text{nullity} = 0$), the non-homogeneous system has at most one solution — either $\\mathbf{x}_p$ alone or nothing. If the null space is nontrivial ($\\text{nullity} > 0$), then either $A\\mathbf{x} = \\mathbf{b}$ has no solution or it has infinitely many — there is no middle ground.

// The [solution set](!/linear-algebra/linear-systems/solvability) of $A\\mathbf{x} = \\mathbf{b}$ is therefore a translated copy of the null space: the null space shifted by $\\mathbf{x}_p$. The homogeneous system determines the shape and dimension of the solution set; the particular solution determines its position.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Homogeneous Systems and Linear Independence`,
//     content: `Testing whether vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence) is equivalent to checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A = [\\mathbf{v}_1 \\; \\mathbf{v}_2 \\; \\cdots \\; \\mathbf{v}_k]$.

// The equation $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is literally the system $A\\mathbf{c} = \\mathbf{0}$. If the null space of $A$ is trivial, the only solution is $\\mathbf{c} = \\mathbf{0}$ and the vectors are independent. If the null space is nontrivial, some nonzero $\\mathbf{c}$ satisfies the equation, providing an explicit dependence relation — the entries of $\\mathbf{c}$ are the coefficients that express one vector as a combination of the others.

// This is the computational link between homogeneous systems and independence. Row reducing $A$ and checking for free variables is the standard algorithm for deciding independence, and the null-space basis vectors encode the dependence relations when they exist.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Eigenvalue Connection`,
//     content: `The [eigenvalue](!/linear-algebra/eigen) equation $A\\mathbf{x} = \\lambda\\mathbf{x}$ can be rewritten as

// $$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$$

// This is a homogeneous system with coefficient matrix $A - \\lambda I$. Eigenvectors are precisely the nontrivial solutions. They exist when and only when $A - \\lambda I$ is singular — that is, when $\\det(A - \\lambda I) = 0$.

// The values of $\\lambda$ satisfying this [determinant](!/linear-algebra/determinants) condition are the eigenvalues. For each eigenvalue $\\lambda$, the set of all solutions to $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ is the eigenspace — the null space of $A - \\lambda I$. The dimension of this eigenspace is the nullity of $A - \\lambda I$, which equals $n - \\text{rank}(A - \\lambda I)$.

// This rewriting connects homogeneous systems directly to spectral theory. Every eigenvalue problem is, at its core, a question about when a particular homogeneous system has nontrivial solutions. The machinery of row reduction, null spaces, and rank that governs homogeneous systems is the same machinery that computes eigenvectors and eigenspaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Where Homogeneous Systems Appear`,
//     content: `The homogeneous system A·x = 0 shows up far beyond its own statement: every test of linear independence, every eigenvector calculation, every analysis of a non-homogeneous solution set, and every kernel computation reduces to solving one. The table below collects each construction in which homogeneous systems play a role, alongside the specific equation involved and what its solutions represent in that context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 2 callouts (obj2 underdetermined_homogeneous_has_nontrivial prose-insert, obj3 homogeneous_solution_space_dimension inline-promote)

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: x + 2y = 0, 2x + 4y = 0 against x + y = 0,
// x − y = 0. Old obj1 text is kept in sectionsContent.obj1, unused; its
// formula box, theorem box and three passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTryTable = ciTableOpen(['system', '(0, 0) works?', 'other solutions']) +
  ciRow(['x + 2y = 0, 2x + 4y = 0', 'yes', '(2, −1), (−4, 2), … — every (2t, −t)'], { color: '#2563EB', cols: [2] }) +
  ciRow(['x + y = 0, x − y = 0', 'yes', 'none: adding gives 2x = 0, so x = 0 and y = 0'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A homogeneous linear system is one where every equation has zero on the right-hand side:

@academic[formula_callout:Definition
$$A\\mathbf{x} = \\mathbf{0}$$]@

The augmented matrix is $[A \\mid \\mathbf{0}]$. Since the last column is all zeros, row operations on the augmented matrix never produce a contradictory row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$.



The vector $\\mathbf{x} = \\mathbf{0}$ satisfies every equation — this is the trivial solution. It always exists. The central question for a homogeneous system is never &quot;does a solution exist?&quot; but &quot;does a nontrivial solution exist?&quot;`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Homogeneous System Notation`,
    lead: `One boldface character carries the whole definition: the right-hand side is a vector of zeros, not the number zero. From that follow a solution that is guaranteed rather than sought, and a vocabulary that names the two cases a homogeneous system can be in. All of it is catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The augmented bar $[A \\mid \\mathbf{0}]$ and the row-operation conventions come from [Gaussian elimination notation](!/linear-algebra/linear-systems/gaussian-elimination#notation); $\\operatorname{Nul}(A)$ from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation); $\\operatorname{rank}$ and the free-variable count from [rank](!/linear-algebra/matrix/rank#notation) and [echelon form notation](!/linear-algebra/linear-systems/echelon-form#notation); $\\det$ from [determinant notation](!/linear-algebra/determinants/properties#notation).`,
    entries: [
      {
        id: 'bold-zero',
        tex: `$A\\mathbf{x} = \\mathbf{0}$`,
        read: `A x equals the zero vector`,
        means: `The boldface is the definition, not styling: $\\mathbf{0}$ is a **column of** $m$ **zeros**, while a plain $0$ is a single number. Writing $A\\mathbf{x} = 0$ equates a vector with a scalar — the shapes do not match, and the equation only typechecks once the right side is bold.`,
        alsoWritten: `$\\vec{0}$ where the site's [arrow convention](!/linear-algebra/vectors/basic-operations#notation) is in force, and $\\mathbf{0}_m$ when the length needs stating; handwriting has no bold, so an underline or an arrow does the work at the board — which is exactly where the scalar/vector slip happens.`,
        confusedWith: `The zero **matrix** $O$. Same idea, different shape: $O$ is a rectangular array of zeros, $\\mathbf{0}$ a single column, and [matrix operation notation](!/linear-algebra/matrix/operations#notation) reserves the two letters separately for that reason.`,
      },
      {
        id: 'trivial-solution',
        tex: `$\\mathbf{x} = \\mathbf{0}$`,
        read: `the trivial solution`,
        means: `A named solution rather than a described one: $\\mathbf{x} = \\mathbf{0}$ satisfies $A\\mathbf{x} = \\mathbf{0}$ for every $A$, so it is **guaranteed, never discovered**. As **Definition** above puts it, the question for a homogeneous system is never whether a solution exists but whether another one does.`,
        cases: `"Nontrivial" is the entire vocabulary for the interesting case, and it is a claim about **existence of a second solution**, not about complexity — a nontrivial solution can be as simple as $(1, 0, 0)$. Its presence is equivalent to a free column, to $\\operatorname{rank}(A) < n$, and for square $A$ to $\\det(A) = 0$.`,
        confusedWith: `"Trivial" as a comment on difficulty. Here it is a technical label for one specific vector, not an editorial judgement — and a system whose only solution is trivial is the more constrained, often harder case.`,
      },
      {
        id: 'solution-set-is-a-space',
        tex: `$\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\} = \\operatorname{Nul}(A)$`,
        read: `the solution set is the null space of A`,
        means: `An equality between two descriptions of one object: set-builder on the left, a named [fundamental space](!/linear-algebra/vector-spaces/fundamental-spaces#notation) on the right. Only homogeneous systems earn this — the notation records that the solutions form a subspace rather than a scattered set.`,
        cases: `The **Superposition Principle** below is that subspace closure spelled out: if $\\mathbf{u}$ and $\\mathbf{v}$ solve the system then so does $c\\mathbf{u} + d\\mathbf{v}$, which is why the general solution can be written as a span rather than a list.`,
        confusedWith: `Expecting the same of $A\\mathbf{x} = \\mathbf{b}$. A non-homogeneous solution set is a **translate** of $\\operatorname{Nul}(A)$, not a subspace — it misses $\\mathbf{0}$ unless $\\mathbf{b} = \\mathbf{0}$, which is precisely the structural difference **Homogeneous vs. Non-Homogeneous** below turns on.`,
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
    title: `When Do Nontrivial Solutions Exist?`,
    content: `Nontrivial solutions to $A\\mathbf{x} = \\mathbf{0}$ exist if and only if the [rank](!/linear-algebra/matrix/rank) of $A$ is less than $n$, the number of unknowns. See [the rank-nullity theorem](!/linear-algebra/matrix/rank#rank-nullity-theorem).


When $\\text{rank}(A) < n$, at least one free variable appears in the [echelon form](!/linear-algebra/linear-systems/echelon-form), and that free variable [parametrizes a family of nonzero solutions](https://linearalgebranotes.com/systems/homogeneous-systems#rule-nontrivial-iff).

For a square $n \\times n$ matrix, nontrivial solutions exist if and only if $\\det(A) = 0$. A nonzero [determinant](!/linear-algebra/determinants) means full rank, which means no free variables, which means only the trivial solution.

[One case is automatic](https://linearalgebranotes.com/systems/homogeneous-systems#rule-more-unknowns): if the system has more unknowns than equations ($n > m$), nontrivial solutions always exist:

@academic[formula_callout:underdetermined_homogeneous_has_nontrivial|Underdetermined Homogeneous Has Nontrivial|$$m < n \\Rightarrow A\\mathbf{x} = \\mathbf{0} \\text{ has nontrivial solutions}$$]@
@academic[formulas_link:/linear-algebra/formulas#underdetermined_homogeneous_has_nontrivial]@

@academic[pitfall,aside:true,width:35%:Reading the fewer-equations rule backwards
Concluding from $m \\ge n$ that only $\\mathbf{x} = \\mathbf{0}$ works fails for $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$: three equations, two unknowns, yet $\\text{rank}(A) = 1 < 2$ and $\\mathbf{x} = (-2, 1)$ solves $A\\mathbf{x} = \\mathbf{0}$.
[Read more](!#pitfall-reading-the-fewer-equations-rule-backwards)]@

The rank of an $m \\times n$ matrix cannot exceed $m$, and when $m < n$, the rank is strictly less than $n$. This guarantees at least $n - m$ free variables, producing an infinite family of nontrivial solutions. Fewer equations than unknowns always leaves room.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Solution Set Is the Null Space`,
    content: `The set of all solutions to $A\\mathbf{x} = \\mathbf{0}$ is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$:

@academic[formula_callout:The Solution Set Is the Null Space
$$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$]@

@academic[fact,id:homogeneous-solutions-subspace:The solutions of a homogeneous system form a subspace
The solutions of an equation are usually just a set. Here they are more. The set contains $\\mathbf{0}$, and it is closed under addition and scalar multiplication: if $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = \\mathbf{0}$ and $A(c\\mathbf{u}) = \\mathbf{0}$.
---
builton: Null space | /linear-algebra/definitions#null_space
builton: Subspace | /linear-algebra/definitions#subspace
builton: Homogeneous system | /linear-algebra/definitions#homogeneous_system
summary: The null space of $A$ is a subspace of $\\mathbb{R}^n$.]@

The [dimension](!/linear-algebra/vector-spaces/dimension) of the null space is the nullity:

@academic[formula_callout:homogeneous_solution_space_dimension|Homogeneous Solution Space Dimension|$$\\dim(\\text{Null}(A)) = n - \\text{rank}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#homogeneous_solution_space_dimension]@

This is the [rank-nullity theorem](!/linear-algebra/matrix/rank#rank-nullity-theorem), stated with its meaning and an example on the rank page.

@academic[pitfall,aside:true,width:35%:Subtracting the rank from the number of equations
Computing the nullity as $m - \\text{rank}(A)$ gives $3 - 3 = 0$ for a $3 \\times 5$ matrix of rank $3$, wrongly ruling out nontrivial solutions. The nullity counts unknowns: $n - \\text{rank}(A) = 5 - 3 = 2$.
[Read more](!#pitfall-subtracting-the-rank-from-the-number-of-equations)]@

When the nullity is $0$, the null space is $\\{\\mathbf{0}\\}$ and only the trivial solution exists. When the nullity is $k > 0$, the null space is a $k$-dimensional subspace, and the solution set contains infinitely many vectors forming a $k$-dimensional flat through the origin.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Finding the Null Space`,
    content: `The algorithm is a direct application of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). The [Gaussian elimination calculator](!/linear-algebra/visual-tools/gauss-elimination) runs it step by step on any matrix you enter. Row reduce $A$ to echelon form (reducing just $A$ — the zero augmented column adds nothing). [Identify the pivot variables and the free variables](https://calculatematrix.com/matrix-calculators/nullspace#method). For each free variable, set it to $1$ with all other free variables at $0$, and solve for the pivot variables by back substitution. [Each setting produces one basis vector for the null space](https://linearalgebranotes.com/spaces/null-space#rule-special-solutions-basis).

## Worked Example

@academic[formula_callout:Finding the Null Space
$$A = \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 2 & 4 & 0 & 2 & 8 \\\\ -1 & -2 & 2 & 1 & 0 \\end{pmatrix}$$]@

Row reduce:

@academic[formula_callout:Finding the Null Space
$$\\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 1 & 1 & 3 \\end{pmatrix} \\xrightarrow{R_3 - \\frac{1}{2}R_2} \\begin{pmatrix} 1 & 2 & -1 & 0 & 3 \\\\ 0 & 0 & 2 & 2 & 2 \\\\ 0 & 0 & 0 & 0 & 2 \\end{pmatrix}$$]@

Pivots in columns $1$, $3$, $5$. Free variables: $x_2 = s$, $x_4 = t$. Row $3$: $2x_5 = 0 \\Rightarrow x_5 = 0$. Row $2$: $2x_3 + 2t = 0 \\Rightarrow x_3 = -t$. Row $1$: $x_1 + 2s + t + 0 = 0 \\Rightarrow x_1 = -2s - t$.

Setting $s = 1, t = 0$: $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$. Setting $s = 0, t = 1$: $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.

@academic[pitfall,aside:true,width:35%:Reading null-space vectors from the rows
Taking the rows of the echelon form as null-space vectors fails: $A(1, 2, -1, 0, 3) = (15, 34, -7)$, not $\\mathbf{0}$. Those rows span the row space; the null space comes from solving, here $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$ and $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.
[Read more](!#pitfall-reading-null-space-vectors-from-the-rows)]@

The null space is $\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$, a two-dimensional subspace of $\\mathbb{R}^5$.

Each basis vector can be tested against the original matrix $A$, since row operations change the rows but keep the solutions. For $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$, the three rows of $A$ give $-1 + 1 = 0$, $-2 + 2 = 0$ and $1 - 2 + 1 = 0$. The count matches as well: one basis vector for each free variable, two in all.

@academic[punchline:Row reduction turns the null space into a recipe: one free variable, one basis vector, and nothing to guess.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Parametric Vector Form`,
    content: `The general solution to $A\\mathbf{x} = \\mathbf{0}$ is [a linear combination of the null-space basis vectors](https://calculatematrix.com/linear-systems/homogeneous-system-solver#about):

@academic[formula_callout:Parametric Vector Form
$$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2 + \\cdots + t_k\\mathbf{v}_k$$]@


where $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ are the basis vectors found by the algorithm above and $t_1, \\dots, t_k$ are free parameters ranging over all real numbers. The number of parameters $k = n - \\text{rank}(A)$ is the nullity.

When $k = 0$, the only solution is $\\mathbf{x} = \\mathbf{0}$. When $k = 1$, the solutions form a line through the origin in $\\mathbb{R}^n$. When $k = 2$, a plane through the origin. In general, the solution set is a $k$-dimensional subspace passing through the origin.`,
    afterCases: `There is no particular solution $\\mathbf{x}_p$ to add because the right-hand side is $\\mathbf{0}$ — the zero vector is itself the particular solution. The entire solution set is the null space, unshifted.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Superposition Principle`,
    content: `If $\\mathbf{x}_1$ and $\\mathbf{x}_2$ are solutions to $A\\mathbf{x} = \\mathbf{0}$, then any linear combination $c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2$ is also a solution:

@academic[formula_callout:The Superposition Principle
$$A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2 = c_1\\mathbf{0} + c_2\\mathbf{0} = \\mathbf{0}$$]@`,
    afterProof: `This is precisely the statement that the solution set is a [subspace](!/linear-algebra/vector-spaces/subspaces) — it is closed under addition and scalar multiplication. [The superposition principle](https://linearalgebranotes.com/systems/system-of-linear-equations#rule-superposition) is the reason the general solution is a linear combination of basis vectors, and it is the reason the null space has the clean structure of a [vector space](!/linear-algebra/vector-spaces) rather than an arbitrary collection of points.

For a non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$, [the sum of two solutions is generally not a solution](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-not-subspace): $A(\\mathbf{x}_1 + \\mathbf{x}_2) = \\mathbf{b} + \\mathbf{b} = 2\\mathbf{b} \\neq \\mathbf{b}$.

@academic[punchline:Solutions of $A\\mathbf{x} = \\mathbf{0}$ can be added and scaled freely, so a few basis solutions describe every one of them.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Homogeneous vs. Non-Homogeneous`,
    content: `The homogeneous system $A\\mathbf{x} = \\mathbf{0}$ and the non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ are deeply connected. If $\\mathbf{x}_p$ is any particular solution to $A\\mathbf{x} = \\mathbf{b}$, then [every solution has the form](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-complete-solution)

@academic[formula_callout:Homogeneous vs. Non-Homogeneous
$$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$]@

where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system. The particular solution accounts for $\\mathbf{b}$; the null-space component accounts for the freedom.

This decomposition has two immediate consequences.

If the null space is trivial ($\\text{nullity} = 0$), the non-homogeneous system has at most one solution — either $\\mathbf{x}_p$ alone or nothing. If the null space is nontrivial ($\\text{nullity} > 0$), then either $A\\mathbf{x} = \\mathbf{b}$ has no solution or it has infinitely many — there is no middle ground.

The [solution set](!/linear-algebra/linear-systems/solvability) of $A\\mathbf{x} = \\mathbf{b}$ is therefore a translated copy of the null space: the null space shifted by $\\mathbf{x}_p$. The homogeneous system determines the shape and dimension of the solution set; the particular solution determines its position.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Homogeneous Systems and Linear Independence`,
    content: `@academic[fact,id:independence-is-homogeneous-system:Linear independence is a question about a homogeneous system
Independence sounds like a property of the vectors alone. It is a statement about a system: with the vectors as the columns of $A$, asking whether they are independent is asking whether $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, and row reduction decides that.
---
builton: Linear independence | /linear-algebra/definitions#linear_independence
builton: Homogeneous system | /linear-algebra/definitions#homogeneous_system
summary: The vectors are independent exactly when $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution.
===
The equation $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is literally the system $A\\mathbf{c} = \\mathbf{0}$. If the null space of $A$ is trivial, the only solution is $\\mathbf{c} = \\mathbf{0}$ and the vectors are independent. If the null space is nontrivial, some nonzero $\\mathbf{c}$ satisfies the equation, providing an explicit dependence relation — the entries of $\\mathbf{c}$ are the coefficients that express one vector as a combination of the others.]@

This is the computational link between homogeneous systems and independence. Row reducing $A$ and checking for free variables is [the standard algorithm for deciding independence](https://calculatematrix.com/vector-calculators/linear-independence#algorithm), and the null-space basis vectors encode the dependence relations when they exist.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `The Eigenvalue Connection`,
    content: `The [eigenvalue](!/linear-algebra/eigen) equation $A\\mathbf{x} = \\lambda\\mathbf{x}$ can be rewritten as

@academic[formula_callout:The Eigenvalue Connection
$$(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$$]@

@academic[pitfall,aside:true,width:35%:Subtracting λ from every entry
Subtracting $\\lambda$ from all four entries of $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ gives $(2 - \\lambda)^2 - (1 - \\lambda)^2 = 3 - 2\\lambda$ and the false eigenvalue $3/2$. With $\\lambda I$ only the diagonal changes: $(2 - \\lambda)^2 - 1 = 0$, so $\\lambda = 1$ and $\\lambda = 3$.
[Read more](!#pitfall-subtracting-from-every-entry)]@

This is a homogeneous system with coefficient matrix $A - \\lambda I$. Eigenvectors are precisely the nontrivial solutions. They exist when and only when $A - \\lambda I$ is singular — that is, when $\\det(A - \\lambda I) = 0$.

The values of $\\lambda$ satisfying this [determinant](!/linear-algebra/determinants) condition are the eigenvalues. For each eigenvalue $\\lambda$, the set of all solutions to $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ is the eigenspace — the null space of $A - \\lambda I$. The dimension of this eigenspace is the nullity of $A - \\lambda I$, which equals $n - \\text{rank}(A - \\lambda I)$.

This rewriting connects homogeneous systems directly to spectral theory. Every eigenvalue problem is, at its core, a question about when a particular homogeneous system has nontrivial solutions. The machinery of row reduction, null spaces, and rank that governs homogeneous systems is the same machinery that [computes eigenvectors and eigenspaces](https://calculatematrix.com/matrix-calculators/eigenvectors#algorithm).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: Where Homogeneous Systems Appear`,
    content: `The homogeneous system A·x = 0 shows up far beyond its own statement: every test of linear independence, every eigenvector calculation, every analysis of a non-homogeneous solution set, and every kernel computation reduces to solving one. The table below collects each construction in which homogeneous systems play a role, alongside the specific equation involved and what its solutions represent in that context.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers about homogeneous systems. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misjudges the null space. Nontrivial solutions depend on the rank, not on the shape alone; the nullity is $n - \\text{rank}(A)$, counting columns; the rows of the echelon form span the row space, not the null space; and $A - \\lambda I$ subtracts $\\lambda$ only on the diagonal. Multiplying each candidate by $A$ catches each slip.`,
    link: ``,
  },
}


 const introContent = {
  title: `Systems with Zero Right-Hand Side`,
  content: `A homogeneous system Ax = 0 always has the trivial solution x = 0. The real question is whether nontrivial solutions exist — and when they do, the solution set is a subspace of Rⁿ whose structure is governed entirely by the rank of the coefficient matrix.

For step-by-step results on your own numbers, use the [homogeneous system](https://calculatematrix.com/linear-systems/homogeneous-system-solver) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added balancing a
// chemical equation (fact box under "When Do Nontrivial Solutions Exist?"),
// n - rank versus m - rank (pitfall box under "The Solution Set Is the Null
// Space") and echelon rows versus null-space vectors (pitfall box under
// "Finding the Null Space").
const faqQuestions = {
  obj1: {
    question: "Does \"trivial solution\" mean the easy one?",
    answer: "No, it is a technical label for one specific vector, the all-zeros solution that every homogeneous system has. Nothing about difficulty is implied, and a system whose only solution is the trivial one is the more constrained case. Similarly, nontrivial claims that a second solution exists, not that it is complicated: $(1, 0, 0)$ qualifies.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the solution set of $A\\mathbf{x} = \\mathbf{b}$ a subspace?",
    answer: "Only when $\\mathbf{b} = \\mathbf{0}$. A homogeneous solution set is the null space and is closed under addition and scaling, which is why the general solution can be written as a span. A non-homogeneous set is a translate of that null space: it has the same shape but misses the origin, so it fails the first subspace test.",
    sectionId: "notation"
  },
  obj3: {
    question: "What is the difference between $\\mathbf{0}$ and $O$?",
    answer: "Shape. Bold $\\mathbf{0}$ is the zero vector, a single column, while $O$ is the zero matrix, a rectangular array. The two letters are reserved separately precisely so an equation can hold both without ambiguity, and the bold face is what distinguishes the vector from the plain scalar zero as well.",
    sectionId: "notation"
  },
  obj4: {
    question: "How do you balance a chemical equation with linear algebra?",
    answer: "Give each molecule an unknown coefficient and write one equation per element; the result is a homogeneous system. For $a\\,\\text{C}_3\\text{H}_8 + b\\,\\text{O}_2 \\to c\\,\\text{CO}_2 + d\\,\\text{H}_2\\text{O}$, carbon gives $3a = c$, hydrogen $8a = 2d$ and oxygen $2b = 2c + d$. Three equations in four unknowns force a nontrivial solution, and its smallest whole-number point, $(1, 5, 3, 4)$, is the balanced equation.",
    sectionId: "2"
  },
  obj5: {
    question: "Is the nullity the number of rows or the number of columns minus the rank?",
    answer: "Columns: the nullity is $n - \\operatorname{rank}(A)$, where $n$ counts the unknowns, because each column without a pivot is one free variable. Using the number of equations instead gives $3 - 3 = 0$ for a $3 \\times 5$ matrix of rank $3$ and wrongly rules out nontrivial solutions; the true nullity is $5 - 3 = 2$. The two formulas agree for square matrices, so the slip shows only on non-square ones.",
    sectionId: "3"
  },
  obj6: {
    question: "Are the rows of the echelon form a basis for the null space?",
    answer: "No, they span the row space, a different subspace. Null-space vectors come only from solving: set each free variable to $1$ in turn, the others to $0$, and solve for the pivot variables. In the worked example, $A(1, 2, -1, 0, 3) = (15, 34, -7)$, not $\\mathbf{0}$, while the solved vectors $(-2, 1, 0, 0, 0)$ and $(-1, 0, -1, 1, 0)$ both give $\\mathbf{0}$. The count differs too: three nonzero rows, but two free variables.",
    sectionId: "4"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Homogeneous Systems of Equations",
    "description": "Homogeneous linear systems Ax = 0: trivial and nontrivial solutions, null space as solution set, superposition principle, connection to non-homogeneous systems, independence, and eigenvalues.",
    "url": "https://www.learnmathclass.com/linear-algebra/linear-systems/homogeneous",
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
      "name": "Homogeneous Linear Systems"
    },
    "teaches": [
      "Definition and always-consistent property",
      "Conditions for nontrivial solutions via rank",
      "Solution set equals the null space",
      "Finding null space basis by row reduction",
      "Parametric vector form of solutions",
      "Superposition principle for homogeneous systems",
      "Relationship to non-homogeneous systems via x = xₚ + xₕ",
      "Connection to linear independence testing",
      "Eigenvalue problems as homogeneous systems"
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
        "name": "Homogeneous Systems",
        "item": "https://www.learnmathclass.com/linear-algebra/linear-systems/homogeneous"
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
//         url: "/linear-algebra/linear-systems/homogeneous",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const vaSolutionSet = {
    kind: 'solutionSet', normal: [1, 2], c: 4, xp: [2, 1], xh: [-2, 1],
    svgTitle: 'The solutions of Ax = b form a line parallel to the null space',
    labels: {
      xp: ['x\u209a = (2, 1)', 2.15, 0.6], xh: ['x\u2095 = (\u22122, 1)', -2.1, 1.35, 'end'], x: ['x = x\u209a + x\u2095 = (0, 2)', 0.2, 2.35],
      solutionLine: ['solutions of Ax = b', 5.9, -0.95, 'end', -8], nullLine: ['null space: Ax = 0', -3.9, 2.25],
    },
    notes: ['A = [1 2; 2 4], b = (4, 8): every solution satisfies x + 2y = 4', 'parallel lines: moving along the null space stays among the solutions'],
    caption: 'every solution = one particular solution + a null-space vector',
  };

  const conceptIntroFigures = {
    tryTable: ciTryTable,
  };

  const demoUnits = {
    nontrivial: demoUnitFrame({
      svg: linearSystemDiagrams.infinite,
      caption: 'A free column, and with it a family of solutions',
      text: 'The elimination has left a column without a pivot, so one unknown can be chosen freely and the others follow. For a homogeneous system that guarantees solutions beyond the zero one, which is why more unknowns than equations always produces them &#8212; there are not enough pivots to go round. Vary the shape and watch the free columns appear on the',
      href: '/linear-algebra/visual-tools/linear-system-solutions',
      linkText: 'linear system solutions visualizer',
    }),
    nullspace: demoUnitFrame({
      svg: subspacesDiagrams.nullspace,
      caption: 'Special solutions, one per free column',
      text: 'Each free variable is set to one in turn while the others are held at zero, and the pivot variables are solved to match. The vectors produced are independent and they span every solution of the system, which is what it means to call the solution set the null space rather than merely to say it resembles one. Generate them for your own matrix on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    solutionSet: demoUnitFrame({
      svg: renderVectorArrowsV6(vaSolutionSet),
      caption: 'Ax = b is Ax = 0, shifted',
      text: 'Both equations of this system reduce to x + 2y = 4, so its solutions fill the amber line; the homogeneous system Ax = 0 has the dashed line x + 2y = 0 through the origin. Pick one solution x<sub>p</sub> = (2, 1), add any vector of the null space &#8212; here x<sub>h</sub> = (&#8722;2, 1) &#8212; and you land on the amber line again, at (0, 2). Every solution is reached this way, which is why the two lines are parallel copies of each other.',
    }),
  };

  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-fewer-equations-rule-backwards', name: `Reading the fewer-equations rule backwards`, errorAt: 0,
        what: `The rule says that fewer equations than unknowns ($m < n$) forces nontrivial solutions. It is read in reverse: with at least as many equations as unknowns, the system is assumed to have only the trivial solution. The rule goes one way only; when $m \\ge n$, the rank decides.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$ has $3$ equations and $2$ unknowns, so only $\\mathbf{x} = \\mathbf{0}$ is accepted.`],
        right: [`Row reduce.`, `$$\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$$
$$\\xrightarrow{R_2 - 2R_1,\\; R_3 - 3R_1} \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$$`, `The rank is $1 < 2$, so $x_2 = t$ is free and $x_1 = -2t$. Setting $t = 1$ gives the nontrivial solution $(-2, 1)$.`],
        why: `"more equations than unknowns" sounds like too many conditions to leave any freedom. But equations can repeat one another; here rows $2$ and $3$ are multiples of row $1$ and add no condition.`,
        check: `Compute the rank instead of comparing the shape, and substitute the candidate: $A(-2, 1) = (0, 0, 0)$.` },
      { id: 'subtracting-the-rank-from-the-number-of-equations', name: `Subtracting the rank from the number of equations`, errorAt: 0,
        what: `The nullity is computed as $m - \\text{rank}(A)$, the number of rows minus the rank, instead of $n - \\text{rank}(A)$. The free variables are counted among the unknowns, that is, among the columns.`,
        wrong: [`The $3 \\times 5$ matrix of the worked example in Finding the Null Space has rank $3$, so the nullity is taken as $3 - 3 = 0$ and only the trivial solution is expected.`],
        right: [`The nullity is $n - \\text{rank}(A) = 5 - 3 = 2$. The null space is two-dimensional, spanned by $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$ and $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$.`],
        why: `$m$ and $n$ are both sizes of the same matrix, and for a square matrix the two formulas agree, so the slip shows only on a non-square one.`,
        check: `The nullity equals the number of columns without a pivot; here columns $2$ and $4$. A matrix with $m < n$ can never have nullity $0$, since its rank is at most $m$.` },
      { id: 'reading-null-space-vectors-from-the-rows', name: `Reading null-space vectors from the rows`, errorAt: 0,
        what: `After row reduction, the nonzero rows of the echelon form are taken as a basis of the null space. Those rows span the row space, a different subspace; null-space vectors come only from solving the system.`,
        wrong: [`From the echelon form in Finding the Null Space, the rows $(1, 2, -1, 0, 3)$, $(0, 0, 2, 2, 2)$ and $(0, 0, 0, 0, 2)$ are listed as the basis, giving a three-dimensional null space.`],
        right: [`Set the free variables $x_2 = s$, $x_4 = t$, solve the pivot variables, and set each free variable to $1$ in turn: $\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$ and $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$. Both give $A\\mathbf{v} = \\mathbf{0}$.`],
        why: `The reduced rows are the visible result of the elimination, and the last step, turning the reduced equations into vectors, is skipped.`,
        check: `Multiply each claimed basis vector by the original matrix. $A(1, 2, -1, 0, 3) = (15, 34, -7)$, not $\\mathbf{0}$. The count also gives it away: there must be one vector per free variable, two here, while the echelon form has three nonzero rows.` },
      { id: 'subtracting-from-every-entry', name: `Subtracting λ from every entry`, errorAt: 1,
        what: `The matrix $A - \\lambda I$ is formed by subtracting $\\lambda$ from every entry of $A$, instead of only from the diagonal entries. $\\lambda I$ is the matrix with $\\lambda$ on the diagonal and $0$ elsewhere.`,
        wrong: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$,`, `$$\\det\\begin{pmatrix} 2 - \\lambda & 1 - \\lambda \\\\ 1 - \\lambda & 2 - \\lambda \\end{pmatrix}$$
$$= (2 - \\lambda)^2 - (1 - \\lambda)^2$$
$$= 3 - 2\\lambda = 0$$`, `Gives the single value $\\lambda = 3/2$.`],
        right: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$,`, `$$\\det\\begin{pmatrix} 2 - \\lambda & 1 \\\\ 1 & 2 - \\lambda \\end{pmatrix}$$
$$= (2 - \\lambda)^2 - 1$$
$$= \\lambda^2 - 4\\lambda + 3$$
$$= (\\lambda - 1)(\\lambda - 3) = 0$$`, `So $\\lambda = 1$ and $\\lambda = 3$. The eigenvectors are the null spaces of $A - I = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$, spanned by $(1, -1)$, and of $A - 3I = \\begin{pmatrix} -1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, spanned by $(1, 1)$.`],
        why: `Rewriting $A\\mathbf{x} = \\lambda\\mathbf{x}$ as $(A - \\lambda)\\mathbf{x} = \\mathbf{0}$ skips the step $\\lambda\\mathbf{x} = \\lambda I\\mathbf{x}$, and $A - \\lambda$ is then read as "subtract $\\lambda$ everywhere".`,
        check: `Test the value found. $A - \\frac{3}{2}I = \\begin{pmatrix} 1/2 & 1 \\\\ 1 & 1/2 \\end{pmatrix}$ has determinant $1/4 - 1 = -3/4 \\neq 0$, so $(A - \\frac{3}{2}I)\\mathbf{x} = \\mathbf{0}$ has only the trivial solution and $3/2$ is not an eigenvalue. For a $2 \\times 2$ matrix the two eigenvalues must also add up to the trace: $1 + 3 = 4$.` },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the superposition principle" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'If $A\\mathbf{x}_1 = \\mathbf{0}$ and $A\\mathbf{x}_2 = \\mathbf{0}$, then $A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = \\mathbf{0}$' },
    steps: [
      { math: '$A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2$', tag: 'linearity', why: 'Matrix multiplication distributes over sums and lets scalars through' },
      { math: '$= c_1\\mathbf{0} + c_2\\mathbf{0}$', tag: 'key step', key: true, why: '$\\mathbf{x}_1$ and $\\mathbf{x}_2$ are solutions' },
      { math: '$= \\mathbf{0}$', tag: 'zero', why: 'Multiples of $\\mathbf{0}$ are $\\mathbf{0}$' },
    ],
    conclusion: { text: '$c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2$ is also a solution' },
  };

  // SpecialCases 2026-11-09: "Solution sets by number of parameters" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2 + \\cdots + t_k\\mathbf{v}_k$', say: '$k = n - \\text{rank}(A)$, the nullity' },
    cases: [
      { when: '$k = 0$', tag: 'a point', rule: 'only $\\mathbf{x} = \\mathbf{0}$',
        why: 'With no parameters, the only solution is the zero vector.',
        more: 'The number of parameters is $k = n - \\text{rank}(A)$, so $k = 0$ means $\\text{rank}(A) = n$.' },
      { when: '$k = 1$', tag: 'a line', rule: '$\\mathbf{x} = t_1\\mathbf{v}_1$',
        why: 'The solutions form a line through the origin in $\\mathbb{R}^n$.',
        more: 'The parameter $t_1$ ranges over all real numbers.' },
      { when: '$k = 2$', tag: 'a plane', rule: '$\\mathbf{x} = t_1\\mathbf{v}_1 + t_2\\mathbf{v}_2$',
        why: 'The solutions form a plane through the origin.',
        more: 'In general, the solution set is a $k$-dimensional subspace passing through the origin.' },
    ],
  };

  // Procedure rollout 2026-11-14: Finding the null space, step by step (obj4).
  const nullSpaceSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $3 \\times 5$ matrix $A$ of the worked example',
      rows: [
        { step: 'Row reduce $A$ to echelon form', example: 'pivots in columns $1$, $3$, $5$' },
        { step: 'Identify the free variables', example: '$x_2 = s$, $x_4 = t$' },
        { step: 'Solve for the pivot variables by back substitution', example: '$x_5 = 0$, $x_3 = -t$, $x_1 = -2s - t$' },
        { step: 'Set each free variable to $1$ in turn, the others to $0$', stepSub: 'Each setting gives one basis vector', example: '$\\mathbf{v}_1 = (-2, 1, 0, 0, 0)$, $\\mathbf{v}_2 = (-1, 0, -1, 1, 0)$' },
        { check: true, step: 'Check a basis vector against the rows of $A$', example: '$\\mathbf{v}_2$: $-1 + 1 = 0$, $-2 + 2 = 0$, $1 - 2 + 1 = 0$' },
      ],
    },
  };

  // RowOperationTrace 2026-11-14: The reduction, row operation by row operation (obj4).
  const nullSpaceTrace = {
    goal: 'Row reduce $A$ to echelon form to find the pivot and free variables.',
    reading: 'Pivots in columns $1$, $3$ and $5$. The variables $x_2$ and $x_4$ are free, and each one gives a basis vector of the null space.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 2, -1, 0, 3], [2, 4, 0, 2, 8], [-1, -2, 2, 1, 0]], pivots: [[0, 0]],
        why: 'The matrix $A$. The zero column on the right is left out.' },
      { id: 's1', label: 'Column 1', matrix: [[1, 2, -1, 0, 3], [0, 0, 2, 2, 2], [0, 0, 1, 1, 3]], pivots: [[0, 0], [1, 2]],
        changed: [[1, 0], [1, 1], [1, 2], [1, 4], [2, 0], [2, 1], [2, 2], [2, 4]],
        operation: ['R2 − 2·R1', 'R3 + R1'], why: 'Clears the entries below the first pivot. Column $2$ empties too, so the next pivot is in column $3$.' },
      { id: 's2', label: 'Column 3', matrix: [[1, 2, -1, 0, 3], [0, 0, 2, 2, 2], [0, 0, 0, 0, 2]], pivots: [[0, 0], [1, 2], [2, 4]],
        changed: [[2, 2], [2, 3], [2, 4]],
        operation: 'R3 − ½·R2', why: 'Clears the entry below the second pivot. Column $4$ empties too, so the last pivot is in column $5$.', final: true },
    ],
  };

return {
  props:{
    pageFacts,
    pageRules,
    pageTheorems,
    nullSpaceTrace,
    nullSpaceSteps,
    specialCasesData,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj7Table,
    homogeneousAppearances,
    faqQuestions,
    schemas,
    seoData: {
      title: "Homogeneous Systems: Ax = 0 & Null Space | Learn Math Class",
      description: "Homogeneous linear systems Ax = 0: trivial and nontrivial solutions, null space as solution set, superposition principle, connection to non-homogeneous systems, independence, and eigenvalues.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/linear-systems/homogeneous",
      name: "Homogeneous Systems of Equations"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {

const THEOREM_COMPONENTS = { MatrixSteps }

export default function HomogeneousSystemsPage({ pageFacts, pageRules, pageTheorems, nullSpaceTrace, nullSpaceSteps, specialCasesData, proofStepsData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj7Table,
  homogeneousAppearances,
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
        lead: `Some systems of equations ask which combinations of the unknowns balance out to nothing.`,
        content: [
          `Every equation has $0$ on the right: forces that cancel, currents that sum to zero at a junction, a mixture with no net change. Such systems behave very differently from ones with numbers on the right.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Two systems with zero right-hand sides: both are solved by (0, 0), but only one has other solutions.`,
        content: [
          `In the first system the second equation is just twice the first, so there is really one condition, $x = -2y$, and a whole line of solutions. In the second, the two conditions together pin both unknowns to $0$.`,
          ciTable('tryTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `The zero solution is forced: putting zeros into a system whose right side is zero always balances.`,
        content: [
          `The augmented matrix is $[A \\mid \\mathbf{0}]$. Since the last column is all zeros, row operations on the augmented matrix never produce a contradictory row $[0 \\; \\cdots \\; 0 \\mid d]$ with $d \\neq 0$.`,
          `@academic[fact,id:homogeneous-always-solvable:$A\\mathbf{x} = \\mathbf{0}$ always has at least one solution
Some systems have no solution at all. A homogeneous one never does that: $\\mathbf{x} = \\mathbf{0}$ works for every $A$, since $A\\mathbf{0} = \\mathbf{0}$, and no row reduction is needed to see it.
---
builton: Homogeneous system | /linear-algebra/definitions#homogeneous_system
builton: Consistent system | /linear-algebra/definitions#consistent_system
summary: $\\mathbf{x} = \\mathbf{0}$ works for every $A$.]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [homogeneous system](!/linear-algebra/definitions#homogeneous_system) is a linear system in which every equation has zero on the right-hand side, written $A\\mathbf{x} = \\mathbf{0}$.`,
        formula: [
          `A homogeneous linear system is one where every equation has zero on the right-hand side:`,
          `@academic[formula_callout:Definition
$$A\\mathbf{x} = \\mathbf{0}$$]@`,
        ],
        footer: `So both systems in the table are homogeneous, with coefficient matrices having rows $(1, 2), (2, 4)$ and $(1, 1), (1, -1)$.`,
      },
      {
        id: 'kind',
        lead: `A homogeneous system is never inconsistent: it always has at least the trivial solution.`,
        content: [
          `The vector $\\mathbf{x} = \\mathbf{0}$ satisfies every equation — this is the trivial solution. It always exists. The central question for a homogeneous system is never &quot;does a solution exist?&quot; but &quot;does a nontrivial solution exist?&quot;`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes and what does not: (0, 0) always works, but whether anything else does depends on the coefficients.`,
        content: `The first system had a redundant equation and gained a line of solutions; the second did not. Telling the two cases apart — by free variables, rank or the determinant — is the subject of [when do nontrivial solutions exist](!/linear-algebra/linear-systems/homogeneous#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, when nontrivial solutions exist, the solution set as the null space, finding it, parametric vector form, superposition, and the comparison with non-homogeneous systems.`,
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
            current={'/linear-algebra/linear-systems/homogeneous'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-more-unknowns-nontrivial'} id="more-unknowns-nontrivial" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-square-homogeneous-dichotomy'} id="square-homogeneous-dichotomy" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-homogeneous-when-do-nontrivial-solutions-matrix'}
            id="homogeneous-when-do-nontrivial-solutions-matrix"
            title="When Do Nontrivial Solutions Exist?"
            source="/linear-algebra/linear-systems/homogeneous"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
                  <div key={'unit-nontrivial'} dangerouslySetInnerHTML={{ __html: demoUnits.nontrivial }} />,
          `Counting pivots against unknowns therefore answers the question before any solution is written down.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-nullspace'} dangerouslySetInnerHTML={{ __html: demoUnits.nullspace }} />,
          `Because the set is closed under addition and scaling, it is a subspace, and that is what makes a basis for it worth having.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-row-trace'}
            id="null-space-row-trace"
            title="The reduction, row operation by row operation"
            source="/linear-algebra/linear-systems/homogeneous"
            before={"The worked example with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={nullSpaceTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-procedure'}
            id="null-space-steps"
            title="Finding the null space, step by step"
            source="/linear-algebra/linear-systems/homogeneous"
            before={"The algorithm on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={nullSpaceSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a homogeneous system](!/linear-algebra/linear-systems/methods/homogeneous-systems) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'special-cases-homogeneous-solution-set-edge-cases'}
            id="homogeneous-solution-set-edge-cases"
            title="Solution sets by number of parameters"
            source="/linear-algebra/linear-systems/homogeneous"
            related={false}
            before={"One row for each small value of $k$, the number of free parameters. Click a row for more on it."}
            after={"Each value of $k$ gives a flat of that dimension through the origin; $k = 0$ leaves only the origin itself."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj5.afterCases,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-superposition'} id="superposition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-superposition-principle-proof'}
            id="superposition-principle-proof"
            title="Proving the superposition principle"
            source="/linear-algebra/linear-systems/homogeneous"
            related={false}
            before={"The callout above as a chain, one equality per line."}
            after={"The second line is where the right side $\\mathbf{0}$ matters: scaling and adding zeros can only give zero."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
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
          <Theorem key={'thm-homogeneous-decides-uniqueness'} id="homogeneous-decides-uniqueness" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-solutionSet'} dangerouslySetInnerHTML={{ __html: demoUnits.solutionSet }} />,
          `Solving Ax = b therefore splits into two jobs: find one solution, and find the null space.`,
          <DiagramFrame
            key={'feature-matrix-homogeneous-homogeneous-vs-non-homogeneous-matrix'}
            id="homogeneous-homogeneous-vs-non-homogeneous-matrix"
            title="Homogeneous vs. Non-Homogeneous"
            source="/linear-algebra/linear-systems/homogeneous"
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
          `The six settings below are not applications of homogeneous systems so much as the same system wearing different names. In each case something is being asked about a null space, and the only thing that changes is what the trivial solution is taken to mean — no redundancy among vectors, no eigenvector for that scalar, no collapse under the transformation.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="homogeneous-appearances"
            title="Where Ax = 0 turns up"
            source="/linear-algebra/linear-systems/homogeneous"
          >
            <IdentitySheet data={homogeneousAppearances} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Two of these are worth reading together, because they are the same solution used twice. Solving $A\\mathbf{c} = \\mathbf{0}$ answers whether the columns are independent, and when the answer is no, the vector $\\mathbf{c}$ is not merely a witness to dependence — its entries are the coefficients of the relation. The test and the explanation come from one computation, which is why nothing further is needed once the null space basis is in hand.`,
          `The eigenvector row is where the ordering matters. $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$ is only worth solving once $\\lambda$ is known, and $\\lambda$ is chosen precisely so that this system has a nontrivial solution — which is what $\\det(A - \\lambda I) = 0$ asserts. The characteristic equation exists to make the homogeneous system interesting; the eigenvector calculation that follows is ordinary null space work.`,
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
            id="homogeneous-system-pitfalls"
            title="Common pitfalls with homogeneous systems"
            source="/linear-algebra/linear-systems/homogeneous"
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
        title:`Homogeneous Systems FAQ`,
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

  // Facts section goes right before the FAQ, in the side menu too.
  const pageSections = withFactsSection(withRulesSection(genericSections, pageRules), pageFacts)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Homogeneous Systems of Equations</h1>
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