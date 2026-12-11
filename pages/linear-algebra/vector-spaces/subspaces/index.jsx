// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)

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
//   "subspaces linear algebra",
//   "subspace test",
//   "null space subspace",
//   "column space subspace",
//   "row space",
//   "subspaces of R2 R3",
//   "closure addition scalar multiplication",
//   "trivial subspace",
//   "intersection subspaces",
//   "direct sum subspaces",
//   "solution set subspace",
//   "affine subspace coset",
//   "subspace definition",
//   "null space column space row space"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj7 — comparison: null, column, row spaces side by side
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">Null space Null(A)</th>
//       <th style="${tableHeaders.comparison}">Column space Col(A)</th>
//       <th style="${tableHeaders.comparison}">Row space Row(A)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ x : Ax = 0 }</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ Ax : x ∈ ℝⁿ } = Span of columns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Span of rows = Col(Aᵀ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lives in</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Dimension</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity = n − r</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank r</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank r (same as Col)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reader question it answers</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">what inputs does A annihilate? (information lost)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is Ax = b solvable? (set of reachable outputs)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">what is the total reach of the rows? (also equals Col(A) dim)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basis from row reduction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parametric form of Ax = 0; one vector per free variable</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">original columns of A at pivot positions (not RREF columns)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero rows of the echelon form</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthogonal complement (in its ambient space)</td>
//       <td style="padding: 12px 15px; color: #34495e;">row space Row(A), in ℝⁿ</td>
//       <td style="padding: 12px 15px; color: #34495e;">left null space Null(Aᵀ), in ℝᵐ</td>
//       <td style="padding: 12px 15px; color: #34495e;">null space Null(A), in ℝⁿ</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation: operations on subspaces
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation on W₁, W₂ ⊆ V</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Always a subspace?</th>
//       <th style="${tableHeaders.aggregation}">Reason / formula</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection W₁ ∩ W₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closure inherits from both — anything in both stays in both under + and scaling</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union W₁ ∪ W₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in general not: u ∈ W₁ ∖ W₂ and v ∈ W₂ ∖ W₁ give u + v in neither (exception: one is contained in the other)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum W₁ + W₂ = { w₁ + w₂ }</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smallest subspace containing both; dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Direct sum W₁ ⊕ W₂ (when W₁ ∩ W₂ = {0})</td>
//       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; color: #34495e;">special case of sum; every v ∈ W₁ ⊕ W₂ has a unique decomposition v = w₁ + w₂</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: subspace verdict landscape
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Candidate set</th>
//       <th style="${tableHeaders.summary} text-align: center;">Subspace?</th>
//       <th style="${tableHeaders.summary}">Reason</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">The whole space V</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trivially closed; the largest subspace</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">The zero subspace {0}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closures hold trivially; the smallest subspace; dim 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line through origin: { tv : t ∈ ℝ }, v ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed under + and scalar mult; dim 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Plane through origin in ℝ³: Span{u, v}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of any set is a subspace; dim 2</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line / plane NOT through origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">does not contain 0; affine, not linear</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space Null(A) = { x : Ax = 0 }</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearity of Ax forces closure: A(cu + dv) = 0 whenever Au = Av = 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column space Col(A) = { Ax }</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the columns of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row space Row(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the rows of A (= Col(Aᵀ))</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solution set of Ax = b, b ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">does not contain 0 (A·0 = 0 ≠ b); affine subspace — Null(A) translated by any particular solution xₚ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">First quadrant of ℝ²: { (x, y) : x ≥ 0, y ≥ 0 }</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; color: #34495e;">contains 0 and is closed under + but not under scaling by negative scalars</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `A subspace of a vector space $V$ is a nonempty subset $W \\subseteq V$ that is itself a vector space when equipped with the same addition and scalar multiplication as $V$.

// // Most of the ten axioms — commutativity, associativity, distributivity, the identity $1\\mathbf{v} = \\mathbf{v}$ — hold automatically in $W$ because they hold for all vectors in $V$, and vectors in $W$ are vectors in $V$. The properties that can fail are the closure conditions: the sum of two vectors in $W$ might land outside $W$, or scaling a vector in $W$ might produce something not in $W$. These are the only things that need checking.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Subspace Test`,
// //     content: `A nonempty subset $W \\subseteq V$ is a subspace if and only if it satisfies two conditions:

// // Closure under addition: for all $\\mathbf{u}, \\mathbf{v} \\in W$, the sum $\\mathbf{u} + \\mathbf{v}$ is in $W$.

// // Closure under scalar multiplication: for all $c \\in \\mathbb{R}$ and all $\\mathbf{v} \\in W$, the product $c\\mathbf{v}$ is in $W$.

// // These two conditions can be compressed into one: $W$ is a subspace if and only if $c\\mathbf{u} + d\\mathbf{v} \\in W$ for all $\\mathbf{u}, \\mathbf{v} \\in W$ and all scalars $c, d$. This single condition captures both closure properties simultaneously.

// // The requirement that $W$ be nonempty is essential. Once at least one vector $\\mathbf{v}$ is known to lie in $W$, closure under scalar multiplication with $c = 0$ guarantees $\\mathbf{0} = 0\\mathbf{v} \\in W$. So the zero vector belongs to every subspace. Conversely, if $\\mathbf{0} \\notin W$, then $W$ cannot be a subspace — this is often the fastest way to disqualify a candidate.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Trivial Subspaces`,
// //     content: `Every vector space $V$ has two subspaces that require no verification. The set $\\{\\mathbf{0}\\}$ containing only the zero vector is a subspace: adding $\\mathbf{0}$ to itself gives $\\mathbf{0}$, and scaling $\\mathbf{0}$ by any scalar gives $\\mathbf{0}$, so both closure conditions hold. This is the smallest possible subspace, with [dimension](!/linear-algebra/vector-spaces/dimension) zero.

// // The entire space $V$ is also a subspace of itself — trivially, since every vector in $V$ is in $V$ and every operation on $V$ stays in $V$. This is the largest possible subspace.

// // Every other subspace lies strictly between these two extremes: it contains $\\mathbf{0}$ but does not contain everything. Finding and classifying these intermediate subspaces is one of the central tasks of linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Subspaces of R² and R³`,
// //     content: `The subspaces of $\\mathbb{R}^2$ are completely classified: $\\{\\mathbf{0}\\}$, lines through the origin, and $\\mathbb{R}^2$ itself. There is nothing else. Every line through the origin has the form $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ for some nonzero vector $\\mathbf{v}$, and it is straightforward to verify that this set is closed under addition and scalar multiplication.

// // The subspaces of $\\mathbb{R}^3$ are: $\\{\\mathbf{0}\\}$, lines through the origin (dimension $1$), planes through the origin (dimension $2$), and $\\mathbb{R}^3$ itself (dimension $3$).

// // A line that does not pass through the origin — say the set $\\{(1, 0) + t(2, 3) : t \\in \\mathbb{R}\\}$ — is not a subspace. It does not contain $\\mathbf{0}$, and adding two vectors on this line produces a vector that is generally not on the line. Similarly, a plane that does not contain the origin fails the subspace test.

// // The geometric intuition is that subspaces are the "flat" subsets that pass through the origin. In $\\mathbb{R}^n$, every subspace is a [span](!/linear-algebra/vector-spaces/span) of some set of vectors, and its dimension equals the number of independent vectors needed to span it.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Null Space`,
// //     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the null space is

// // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // the set of all vectors that $A$ maps to the zero vector. This is a subspace of $\\mathbb{R}^n$.

// // Verification is direct. The zero vector satisfies $A\\mathbf{0} = \\mathbf{0}$, so $\\mathbf{0} \\in \\text{Null}(A)$. If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$, so $\\mathbf{u} + \\mathbf{v} \\in \\text{Null}(A)$. If $A\\mathbf{v} = \\mathbf{0}$, then $A(c\\mathbf{v}) = cA\\mathbf{v} = c\\mathbf{0} = \\mathbf{0}$, so $c\\mathbf{v} \\in \\text{Null}(A)$. Both closure conditions hold.

// // The dimension of the null space is the nullity. By the [rank-nullity theorem](!/linear-algebra/matrix/rank), $\\text{rank}(A) + \\text{nullity}(A) = n$. When $A$ has full column [rank](!/linear-algebra/matrix/rank) ($\\text{rank} = n$), the null space is $\\{\\mathbf{0}\\}$ and the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ is injective. When the rank is less than $n$, the null space is nontrivial and the map collapses some directions to zero.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Column Space`,
// //     content: `For an $m \\times n$ matrix $A$ with columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$, the column space is

// // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$.

// // The column space is a subspace because the span of any set of vectors is always a subspace. Its dimension equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// // The column space answers the solvability question: the system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in $\\text{Col}(A)$. If $\\mathbf{b}$ is a linear combination of the columns of $A$, the coefficients in that combination are a solution vector $\\mathbf{x}$. If $\\mathbf{b}$ is not in the column space, no solution exists.

// // To find a [basis](!/linear-algebra/vector-spaces/basis) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — form a basis for $\\text{Col}(A)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Row Space`,
// //     content: `The row space of an $m \\times n$ matrix $A$ is the [span](!/linear-algebra/vector-spaces/span) of the rows of $A$, viewed as vectors in $\\mathbb{R}^n$. Equivalently, it is the column space of $A^T$:

// // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // The row space lives in $\\mathbb{R}^n$ and has dimension equal to the rank of $A$ — the same dimension as the column space, despite the two spaces living in different ambient spaces.

// // A key property is that elementary row operations do not change the row space. Each row operation replaces rows with linear combinations of existing rows, so every row of the echelon form lies in the span of the original rows, and vice versa. The nonzero rows of the echelon form therefore provide a basis for the row space.

// // The row space and the null space together account for all of $\\mathbb{R}^n$. They are [orthogonal](!/linear-algebra/orthogonality) complements: every vector in the null space is perpendicular to every row of $A$ (since $A\\mathbf{x} = \\mathbf{0}$ means the dot product of $\\mathbf{x}$ with each row is zero), and their dimensions add up to $n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Subspaces from Operations`,
// //     content: `New subspaces can be built from existing ones through set-theoretic operations, though not all operations preserve the subspace property.

// // The intersection of two subspaces $W_1$ and $W_2$ is always a subspace. If $\\mathbf{u}$ and $\\mathbf{v}$ both lie in $W_1 \\cap W_2$, then $\\mathbf{u} + \\mathbf{v}$ lies in $W_1$ (since $W_1$ is a subspace) and in $W_2$ (since $W_2$ is a subspace), so it lies in $W_1 \\cap W_2$. The same argument works for scalar multiples. The intersection can be anything from $\\{\\mathbf{0}\\}$ (if the two subspaces share only the zero vector) to one of the original subspaces (if one contains the other).

// // The union of two subspaces is almost never a subspace. If $\\mathbf{u} \\in W_1 \\setminus W_2$ and $\\mathbf{v} \\in W_2 \\setminus W_1$, the sum $\\mathbf{u} + \\mathbf{v}$ typically lies in neither $W_1$ nor $W_2$, violating closure. The only exception is when one subspace contains the other.

// // The sum $W_1 + W_2 = \\{\\mathbf{w}_1 + \\mathbf{w}_2 : \\mathbf{w}_1 \\in W_1, \\mathbf{w}_2 \\in W_2\\}$ is always a subspace — it is the smallest subspace containing both $W_1$ and $W_2$. Its dimension satisfies

// // $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// // When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the sum is called a direct sum, written $W_1 \\oplus W_2$, and every vector in the sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Solution Sets and Subspaces`,
// //     content: `The solution set of a [linear system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is a subspace only when $\\mathbf{b} = \\mathbf{0}$. In that case, the solution set is the null space of $A$, which passes the subspace test as shown above.

// // When $\\mathbf{b} \\neq \\mathbf{0}$, the solution set is not a subspace. It does not contain $\\mathbf{0}$ (since $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$), and it is not closed under addition or scalar multiplication in general. However, the solution set has a clean geometric description in terms of subspaces.

// // If $\\mathbf{x}_p$ is any one particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// // $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// // where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system $A\\mathbf{x} = \\mathbf{0}$. The full solution set is a translated copy of the null space — shifted away from the origin by the vector $\\mathbf{x}_p$. In geometry, this is an affine subspace (also called a coset or a flat): a subspace that has been displaced from the origin.

// // This decomposition separates the particular and homogeneous contributions. The particular solution $\\mathbf{x}_p$ accounts for the right-hand side $\\mathbf{b}$, while the null-space component $\\mathbf{x}_h$ parametrizes the freedom in the solution. When the null space is trivial ($\\text{Null}(A) = \\{\\mathbf{0}\\}$), the solution is unique: $\\mathbf{x} = \\mathbf{x}_p$ with no freedom.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: Subspace Recognition`,
// //     content: `Every section of this page has answered a version of the same question — when is a given subset of a vector space a subspace? The two-condition test fixes the criterion, but in practice the answer follows almost mechanically from a small catalog of cases: the trivial subspaces; subspaces of ℝⁿ as flats through the origin; the matrix-derived null, column, and row spaces; affine sets that fail because they miss the origin; and asymmetric sets like the first quadrant that fail under negative scaling. The table below collects the recognition card across the candidates the page has discussed, with the verdict and a one-line reason.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A subspace of a vector space $V$ is a nonempty subset $W \\subseteq V$ that is itself a vector space when equipped with the same addition and scalar multiplication as $V$.

// Most of the ten axioms — commutativity, associativity, distributivity, the identity $1\\mathbf{v} = \\mathbf{v}$ — hold automatically in $W$ because they hold for all vectors in $V$, and vectors in $W$ are vectors in $V$. The properties that can fail are the closure conditions: the sum of two vectors in $W$ might land outside $W$, or scaling a vector in $W$ might produce something not in $W$. These are the only things that need checking.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Subspace Test`,
//     content: `A nonempty subset $W \\subseteq V$ is a subspace if and only if it satisfies two closure conditions:

// @academic[formula_callout:Subspace Test
// $$W \\subseteq V \\text{ is a subspace} \\iff \\begin{cases} W \\neq \\emptyset \\\\ \\mathbf{u}, \\mathbf{v} \\in W \\Rightarrow \\mathbf{u} + \\mathbf{v} \\in W \\\\ \\mathbf{v} \\in W,\\ c \\in \\mathbb{F} \\Rightarrow c\\mathbf{v} \\in W \\end{cases}$$
// /linear-algebra/formulas#subspace_test]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Closure under addition: for all $\\mathbf{u}, \\mathbf{v} \\in W$, the sum $\\mathbf{u} + \\mathbf{v}$ is in $W$.

// Closure under scalar multiplication: for all $c \\in \\mathbb{R}$ and all $\\mathbf{v} \\in W$, the product $c\\mathbf{v}$ is in $W$.

// These two conditions can be compressed into a single closure-under-linear-combinations condition:

// @academic[formula_callout:Subspace Test Combined
// $$W \\subseteq V \\text{ is a subspace} \\iff W \\neq \\emptyset \\text{ and } c\\mathbf{u} + d\\mathbf{v} \\in W \\text{ for all } \\mathbf{u}, \\mathbf{v} \\in W,\\ c, d \\in \\mathbb{F}$$
// /linear-algebra/formulas#subspace_test_combined]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This single condition captures both closure properties simultaneously.

// The requirement that $W$ be nonempty is essential. Once at least one vector $\\mathbf{v}$ is known to lie in $W$, closure under scalar multiplication with $c = 0$ guarantees $\\mathbf{0} = 0\\mathbf{v} \\in W$. So the zero vector belongs to every subspace. Conversely, if $\\mathbf{0} \\notin W$, then $W$ cannot be a subspace — this is often the fastest way to disqualify a candidate.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Trivial Subspaces`,
//     content: `Every vector space $V$ has two subspaces that require no verification. The set $\\{\\mathbf{0}\\}$ containing only the zero vector is a subspace: adding $\\mathbf{0}$ to itself gives $\\mathbf{0}$, and scaling $\\mathbf{0}$ by any scalar gives $\\mathbf{0}$, so both closure conditions hold. This is the smallest possible subspace, with [dimension](!/linear-algebra/vector-spaces/dimension) zero.

// The entire space $V$ is also a subspace of itself — trivially, since every vector in $V$ is in $V$ and every operation on $V$ stays in $V$. This is the largest possible subspace.

// Every other subspace lies strictly between these two extremes: it contains $\\mathbf{0}$ but does not contain everything. Finding and classifying these intermediate subspaces is one of the central tasks of linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Subspaces of R² and R³`,
//     content: `The subspaces of $\\mathbb{R}^2$ are completely classified: $\\{\\mathbf{0}\\}$, lines through the origin, and $\\mathbb{R}^2$ itself. There is nothing else. Every line through the origin has the form $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ for some nonzero vector $\\mathbf{v}$, and it is straightforward to verify that this set is closed under addition and scalar multiplication.

// The subspaces of $\\mathbb{R}^3$ are: $\\{\\mathbf{0}\\}$, lines through the origin (dimension $1$), planes through the origin (dimension $2$), and $\\mathbb{R}^3$ itself (dimension $3$).

// A line that does not pass through the origin — say the set $\\{(1, 0) + t(2, 3) : t \\in \\mathbb{R}\\}$ — is not a subspace. It does not contain $\\mathbf{0}$, and adding two vectors on this line produces a vector that is generally not on the line. Similarly, a plane that does not contain the origin fails the subspace test.

// The geometric intuition is that subspaces are the "flat" subsets that pass through the origin. In $\\mathbb{R}^n$, every subspace is a [span](!/linear-algebra/vector-spaces/span) of some set of vectors, and its dimension equals the number of independent vectors needed to span it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Null Space`,
//     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the null space is

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// the set of all vectors that $A$ maps to the zero vector. This is a subspace of $\\mathbb{R}^n$.

// Verification is direct. The zero vector satisfies $A\\mathbf{0} = \\mathbf{0}$, so $\\mathbf{0} \\in \\text{Null}(A)$. If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$, so $\\mathbf{u} + \\mathbf{v} \\in \\text{Null}(A)$. If $A\\mathbf{v} = \\mathbf{0}$, then $A(c\\mathbf{v}) = cA\\mathbf{v} = c\\mathbf{0} = \\mathbf{0}$, so $c\\mathbf{v} \\in \\text{Null}(A)$. Both closure conditions hold.

// The dimension of the null space is the nullity. By the [rank-nullity theorem](!/linear-algebra/matrix/rank), $\\text{rank}(A) + \\text{nullity}(A) = n$. When $A$ has full column [rank](!/linear-algebra/matrix/rank) ($\\text{rank} = n$), the null space is $\\{\\mathbf{0}\\}$ and the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ is injective. When the rank is less than $n$, the null space is nontrivial and the map collapses some directions to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Column Space`,
//     content: `For an $m \\times n$ matrix $A$ with columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$, the column space is

// $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$.

// The column space is a subspace because the span of any set of vectors is always a subspace. Its dimension equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// The column space answers the solvability question: the system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in $\\text{Col}(A)$. If $\\mathbf{b}$ is a linear combination of the columns of $A$, the coefficients in that combination are a solution vector $\\mathbf{x}$. If $\\mathbf{b}$ is not in the column space, no solution exists.

// To find a [basis](!/linear-algebra/vector-spaces/basis) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — form a basis for $\\text{Col}(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Row Space`,
//     content: `The row space of an $m \\times n$ matrix $A$ is the [span](!/linear-algebra/vector-spaces/span) of the rows of $A$, viewed as vectors in $\\mathbb{R}^n$. Equivalently, it is the column space of $A^T$:

// $$\\text{Row}(A) = \\text{Col}(A^T)$$

// The row space lives in $\\mathbb{R}^n$ and has dimension equal to the rank of $A$ — the same dimension as the column space, despite the two spaces living in different ambient spaces.

// A key property is that elementary row operations do not change the row space. Each row operation replaces rows with linear combinations of existing rows, so every row of the echelon form lies in the span of the original rows, and vice versa. The nonzero rows of the echelon form therefore provide a basis for the row space.

// The row space and the null space together account for all of $\\mathbb{R}^n$. They are [orthogonal](!/linear-algebra/orthogonality) complements: every vector in the null space is perpendicular to every row of $A$ (since $A\\mathbf{x} = \\mathbf{0}$ means the dot product of $\\mathbf{x}$ with each row is zero), and their dimensions add up to $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Subspaces from Operations`,
//     content: `New subspaces can be built from existing ones through set-theoretic operations, though not all operations preserve the subspace property.

// The intersection of two subspaces $W_1$ and $W_2$ is always a subspace. If $\\mathbf{u}$ and $\\mathbf{v}$ both lie in $W_1 \\cap W_2$, then $\\mathbf{u} + \\mathbf{v}$ lies in $W_1$ (since $W_1$ is a subspace) and in $W_2$ (since $W_2$ is a subspace), so it lies in $W_1 \\cap W_2$. The same argument works for scalar multiples. The intersection can be anything from $\\{\\mathbf{0}\\}$ (if the two subspaces share only the zero vector) to one of the original subspaces (if one contains the other).

// The union of two subspaces is almost never a subspace. If $\\mathbf{u} \\in W_1 \\setminus W_2$ and $\\mathbf{v} \\in W_2 \\setminus W_1$, the sum $\\mathbf{u} + \\mathbf{v}$ typically lies in neither $W_1$ nor $W_2$, violating closure. The only exception is when one subspace contains the other.

// The sum $W_1 + W_2 = \\{\\mathbf{w}_1 + \\mathbf{w}_2 : \\mathbf{w}_1 \\in W_1, \\mathbf{w}_2 \\in W_2\\}$ is always a subspace — it is the smallest subspace containing both $W_1$ and $W_2$. Its dimension satisfies

// $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the sum is called a direct sum, written $W_1 \\oplus W_2$, and every vector in the sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Solution Sets and Subspaces`,
//     content: `The solution set of a [linear system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is a subspace only when $\\mathbf{b} = \\mathbf{0}$. In that case, the solution set is the null space of $A$, which passes the subspace test as shown above.

// When $\\mathbf{b} \\neq \\mathbf{0}$, the solution set is not a subspace. It does not contain $\\mathbf{0}$ (since $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$), and it is not closed under addition or scalar multiplication in general. However, the solution set has a clean geometric description in terms of subspaces.

// If $\\mathbf{x}_p$ is any one particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system $A\\mathbf{x} = \\mathbf{0}$. The full solution set is a translated copy of the null space — shifted away from the origin by the vector $\\mathbf{x}_p$. In geometry, this is an affine subspace (also called a coset or a flat): a subspace that has been displaced from the origin.

// This decomposition separates the particular and homogeneous contributions. The particular solution $\\mathbf{x}_p$ accounts for the right-hand side $\\mathbf{b}$, while the null-space component $\\mathbf{x}_h$ parametrizes the freedom in the solution. When the null space is trivial ($\\text{Null}(A) = \\{\\mathbf{0}\\}$), the solution is unique: $\\mathbf{x} = \\mathbf{x}_p$ with no freedom.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Subspace Recognition`,
//     content: `Every section of this page has answered a version of the same question — when is a given subset of a vector space a subspace? The two-condition test fixes the criterion, but in practice the answer follows almost mechanically from a small catalog of cases: the trivial subspaces; subspaces of ℝⁿ as flats through the origin; the matrix-derived null, column, and row spaces; affine sets that fail because they miss the origin; and asymmetric sets like the first quadrant that fail under negative scaling. The table below collects the recognition card across the candidates the page has discussed, with the verdict and a one-line reason.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


//  const introContent = {
//   title: `Vector Spaces Inside Vector Spaces`,
//   content: `A subspace is a subset of a vector space that is itself a vector space under the same operations. Lines and planes through the origin in R³, null spaces and column spaces of matrices, and solution sets of homogeneous systems are all subspaces. A simple two-condition test determines whether a given subset qualifies.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is a subspace?",
//     answer: "A subspace is a nonempty subset of a vector space that is itself a vector space under the same operations. It must be closed under addition and scalar multiplication. Every subspace contains the zero vector, and these two closure conditions are the only things that need checking.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you test if a subset is a subspace?",
//     answer: "Check two conditions: for all u, v in the subset, u + v is also in the subset (closure under addition), and for all scalars c and vectors v in the subset, cv is also in the subset (closure under scalar multiplication). If the zero vector is not in the subset, it fails immediately.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What are the subspaces of R³?",
//     answer: "The subspaces of R³ are: the zero vector alone (dimension 0), lines through the origin (dimension 1), planes through the origin (dimension 2), and R³ itself (dimension 3). A line or plane not passing through the origin is not a subspace.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "Why is the null space a subspace?",
//     answer: "The null space of A is the set of all x satisfying Ax = 0. It contains the zero vector (A·0 = 0), and if Au = 0 and Av = 0, then A(u + v) = 0 and A(cv) = 0. Both closure conditions hold, so the null space is a subspace of Rⁿ.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "Is the solution set of Ax = b a subspace?",
//     answer: "Only when b = 0 (the homogeneous case), giving the null space. When b ≠ 0, the solution set does not contain the zero vector and is not a subspace. It is an affine subspace — the null space translated by any particular solution xₚ, so every solution has the form x = xₚ + xₕ where xₕ is in the null space.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Subspaces",
//     "description": "Subspaces in linear algebra: definition, subspace test, null space, column space, row space, subspaces of R² and R³, intersections, direct sums, and solution sets as affine subspaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/subspaces",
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
//       "name": "Subspaces"
//     },
//     "teaches": [
//       "Subspace definition and the two-condition test",
//       "Trivial subspaces: zero vector and full space",
//       "Classification of subspaces in R² and R³",
//       "Null space, column space, and row space as subspaces",
//       "Intersections, sums, and direct sums of subspaces",
//       "Solution sets of Ax = b as affine subspaces"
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
//         "name": "Subspaces",
//         "item": "https://www.learnmathclass.com/linear-algebra/subspaces"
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


// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj7Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Subspaces: Definition, Test & Examples | Learn Math Class",
//       description: "Subspaces in linear algebra: definition, subspace test, null space, column space, row space, subspaces of R² and R³, intersections, direct sums, and solution sets as affine subspaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/subspaces",
//       name: "Subspaces"
//     },
//   }
// }

//    }

// export default function SubspacesPage({seoData, sectionsContent, introContent, obj7Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//           <div key={'obj7-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj7Table }} />,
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
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Subspaces</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)

import TestSelector from '@/app/components/infographics/linear-algebra/TestSelector'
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
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A subspace is a vector space inside another one. The page gives the definition and the subspace test, the trivial subspaces, all subspaces of R² and R³, the null, column and row spaces as subspaces, subspaces built from operations, and when a solution set is a subspace.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="48" rx="4" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><text x="14" y="17" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">V</text><ellipse cx="44" cy="34" rx="18" ry="12" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.1"/><text x="44" y="36" font-family="Georgia,serif" font-size="8" fill="#854F0B" text-anchor="middle" font-style="italic">W</text><circle cx="44" cy="44" r="1.6" fill="#042C53"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">a space inside a space</text></svg>`,
}

const tx_subspacesByDimension = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  scale: {
    axisLabel: 'dimension',
    initial: 1,
    steps: [
      { key: '0', name: '$\\{\\mathbf{0}\\}$', short: 'the zero vector alone',
        text: 'The smallest subspace, in $\\mathbb{R}^2$ and in $\\mathbb{R}^3$ alike.' },
      { key: '1', name: 'Lines through the origin', form: '$\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$',
        text: 'Every line through the origin has this form for some nonzero vector $\\mathbf{v}$. A line that does not pass through the origin is not a subspace: it does not contain $\\mathbf{0}$.' },
      { key: '2', name: 'Planes through the origin', short: 'in $\\mathbb{R}^3$',
        text: 'A plane that does not contain the origin fails the subspace test. In $\\mathbb{R}^2$ this step is the whole space, $\\mathbb{R}^2$ itself.' },
      { key: '3', name: '$\\mathbb{R}^3$ itself', short: 'the whole space',
        text: 'There is nothing else: the subspaces are the flat subsets that pass through the origin.' }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'

import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import subspacesDiagrams from '@/app/components/linear-algebra copy/matrix/subspacesDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("The Row Space"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Null space Null(A)","type":"text"},{"id":"c2","name":"Column space Col(A)","type":"text"},{"id":"c3","name":"Row space Row(A)","type":"text"}],"items":[{"id":"r1","name":"Definition","values":{"c1":"{ x : Ax = 0 }","c2":"{ Ax : x ∈ ℝⁿ } = Span of columns","c3":"Span of rows = Col(Aᵀ)"}},{"id":"r2","name":"Lives in","values":{"c1":"ℝⁿ","c2":"ℝᵐ","c3":"ℝⁿ"}},{"id":"r3","name":"Dimension","values":{"c1":"nullity = n − r","c2":"rank r","c3":"rank r (same as Col)"}},{"id":"r4","name":"Reader question it answers","values":{"c1":"what inputs does A annihilate? (information lost)","c2":"is Ax = b solvable? (set of reachable outputs)","c3":"what is the total reach of the rows? (also equals Col(A) dim)"}},{"id":"r5","name":"Basis from row reduction","values":{"c1":"parametric form of Ax = 0; one vector per free variable","c2":"original columns of A at pivot positions (not RREF columns)","c3":"nonzero rows of the echelon form"}},{"id":"r6","name":"Orthogonal complement (in its ambient space)","values":{"c1":"row space Row(A), in ℝⁿ","c2":"left null space Null(Aᵀ), in ℝᵐ","c3":"null space Null(A), in ℝⁿ"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Subspaces from Operations"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation on W₁, W₂ ⊆ V","features":[{"id":"c1","name":"Always a subspace?","type":"verdict"},{"id":"c2","name":"Reason / formula","type":"text"}],"items":[{"id":"r1","name":"Intersection W₁ ∩ W₂","values":{"c1":"yes","c2":"closure inherits from both — anything in both stays in both under + and scaling"}},{"id":"r2","name":"Union W₁ ∪ W₂","values":{"c1":"no","c2":"in general not: u ∈ W₁ ∖ W₂ and v ∈ W₂ ∖ W₁ give u + v in neither (exception: one is contained in the other)"}},{"id":"r3","name":"Sum W₁ + W₂ = { w₁ + w₂ }","values":{"c1":"yes","c2":"smallest subspace containing both; dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂)"}},{"id":"r4","name":"Direct sum W₁ ⊕ W₂ (when W₁ ∩ W₂ = {0})","values":{"c1":"yes","c2":"special case of sum; every v ∈ W₁ ⊕ W₂ has a unique decomposition v = w₁ + w₂"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Test whether a set is a subspace", href: "/linear-algebra/vector-spaces/methods/subspace-test", desc: "Check the zero vector, closure under addition and closure under scalar multiplication.", level: "composite", here: "#2" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite" },
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite" },
      { skill: "Find the dimension of a subspace", href: "/linear-algebra/vector-spaces/methods/dimension", desc: "Count the vectors in a basis: the rank for a span, n minus the rank for a solution set.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/subspaces')
const keyWords = [
  "subspaces linear algebra",
  "subspace test",
  "null space subspace",
  "column space subspace",
  "row space",
  "subspaces of R2 R3",
  "closure addition scalar multiplication",
  "trivial subspace",
  "intersection subspaces",
  "direct sum subspaces",
  "solution set subspace",
  "affine subspace coset",
  "subspace definition",
  "null space column space row space"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj7 — comparison: null, column, row spaces side by side
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Null space Null(A)</th>
      <th style="${tableHeaders.comparison}">Column space Col(A)</th>
      <th style="${tableHeaders.comparison}">Row space Row(A)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ x : Ax = 0 }</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ Ax : x ∈ ℝⁿ } = Span of columns</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Span of rows = Col(Aᵀ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lives in</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Dimension</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity = n − r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank r (same as Col)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reader question it answers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">what inputs does A annihilate? (information lost)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is Ax = b solvable? (set of reachable outputs)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">what is the total reach of the rows? (also equals Col(A) dim)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basis from row reduction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parametric form of Ax = 0; one vector per free variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">original columns of A at pivot positions (not RREF columns)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero rows of the echelon form</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthogonal complement (in its ambient space)</td>
      <td style="padding: 12px 15px; color: #34495e;">row space Row(A), in ℝⁿ</td>
      <td style="padding: 12px 15px; color: #34495e;">left null space Null(Aᵀ), in ℝᵐ</td>
      <td style="padding: 12px 15px; color: #34495e;">null space Null(A), in ℝⁿ</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: operations on subspaces
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation on W₁, W₂ ⊆ V</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Always a subspace?</th>
      <th style="${tableHeaders.aggregation}">Reason / formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection W₁ ∩ W₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closure inherits from both — anything in both stays in both under + and scaling</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union W₁ ∪ W₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in general not: u ∈ W₁ ∖ W₂ and v ∈ W₂ ∖ W₁ give u + v in neither (exception: one is contained in the other)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum W₁ + W₂ = { w₁ + w₂ }</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smallest subspace containing both; dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Direct sum W₁ ⊕ W₂ (when W₁ ∩ W₂ = {0})</td>
      <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; color: #34495e;">special case of sum; every v ∈ W₁ ⊕ W₂ has a unique decomposition v = w₁ + w₂</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: subspace verdict landscape
// obj10 — candidates sorted by which clause of the test they pass or fail
const subspaceRecognition = {
  kicker: 'Vector spaces \u00B7 recognition',
  title: 'Subspace or not, and which clause decides',
  tallyLabel: 'candidates',
  intro: 'The [test](#2) has three clauses \u2014 contains $\\mathbf{0}$, closed under addition, closed under scaling \u2014 and a candidate fails by failing one of them. Sorting by which clause is what turns a list of examples into a diagnostic.',
  footnote: 'Note the near-misses are near in different ways. An affine set is closed under nothing that matters because it misses the origin; the first quadrant contains the origin and survives addition but not negative scaling. Both are the same distance from being a subspace and fail for unrelated reasons \u2014 which is why all three clauses have to be checked rather than the one that looks likeliest.',
  groups: [
    {
      heading: 'Passes \u2014 by definition or trivially',
      identities: [
        {
          name: 'The whole space',
          anchor: '#3',
          formula: '$V \\subseteq V$',
          condition: 'the largest subspace',
          note: 'Closure holds because $V$ is a vector space to begin with. Worth stating so that "subspace" is understood as **at most** $V$ rather than strictly smaller \u2014 proper subspaces are the special case, not the definition.',
        },
        {
          name: 'The zero subspace',
          anchor: '#3',
          formula: '$\\{\\mathbf{0}\\}$',
          condition: '$\\dim = 0$; the smallest',
          strict: true,
          note: 'All three clauses hold directly: $\\mathbf{0} + \\mathbf{0} = \\mathbf{0}$ and $c\\mathbf{0} = \\mathbf{0}$. Its dimension is zero, not one \u2014 the [empty set is its basis](!/linear-algebra/vector-spaces/dimension), since $\\mathbf{0}$ is dependent on its own and cannot belong to one.',
        },
        {
          name: 'Any span',
          anchor: '#4',
          formula: '$\\operatorname{Span}\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\}$',
          condition: 'automatically a subspace',
          key: true,
          note: 'A combination of combinations is a combination, so closure is immediate. This is the cheapest way to prove something is a subspace \u2014 exhibit it as a span and the test is already passed. Lines and planes through the origin are the $k = 1$ and $k = 2$ cases.',
        },
      ],
    },
    {
      heading: 'Passes \u2014 because linearity forces it',
      identities: [
        {
          name: 'Null space',
          anchor: '#5',
          formula: '$\\operatorname{Null}(A) = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$',
          condition: 'subspace of $\\mathbb{R}^n$',
          key: true,
          note: 'If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$ then $A(c\\mathbf{u} + d\\mathbf{v}) = \\mathbf{0}$ \u2014 one line, both closure clauses. The [homogeneous](!/linear-algebra/linear-systems/homogeneous) right-hand side is what makes it work, which is exactly why $A\\mathbf{x} = \\mathbf{b}$ below fails.',
        },
        {
          name: 'Column and row spaces',
          anchor: '#6',
          formula: '$\\operatorname{Col}(A)$, $\\operatorname{Row}(A)$',
          condition: 'spans of the columns and rows',
          note: 'Both are spans, so they inherit the result above without further argument. Together with the null space and left null space these are the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces).',
        },
      ],
    },
    {
      heading: 'Fails \u2014 and which clause',
      identities: [
        {
          name: 'Line or plane off the origin',
          anchor: '#4',
          formula: '$\\{\\mathbf{x}_0 + t\\mathbf{v}\\}$, $\\mathbf{x}_0 \\notin \\operatorname{Span}\\{\\mathbf{v}\\}$',
          condition: 'fails clause 1 \u2014 no $\\mathbf{0}$',
          strict: true,
          note: 'Affine rather than linear. The origin test is the cheapest of the three and should be run first \u2014 it disqualifies this immediately, with no closure argument needed.',
        },
        {
          name: 'Solution set of $A\\mathbf{x} = \\mathbf{b}$',
          anchor: '#9',
          formula: '$\\mathbf{x}_p + \\operatorname{Null}(A)$, $\\mathbf{b} \\neq \\mathbf{0}$',
          condition: 'fails clause 1 \u2014 $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$',
          key: true,
          note: 'The null space translated off the origin. Not a subspace, but a coset of one \u2014 which is why the general solution has the shape it does and why its **dimension** still comes from the null space.',
        },
        {
          name: 'First quadrant of $\\mathbb{R}^2$',
          anchor: '#2',
          formula: '$\\{(x, y) : x \\geq 0,\\, y \\geq 0\\}$',
          condition: 'fails clause 3 only',
          strict: true,
          note: 'Contains the origin and is closed under addition \u2014 two clauses out of three. Multiplying by $-1$ leaves the set, and that alone disqualifies it. The instructive case: passing most of the test is not passing it.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A subspace of a vector space $V$ is a nonempty subset $W \\subseteq V$ that is itself a vector space when equipped with the same addition and scalar multiplication as $V$.

// Most of the ten axioms — commutativity, associativity, distributivity, the identity $1\\mathbf{v} = \\mathbf{v}$ — hold automatically in $W$ because they hold for all vectors in $V$, and vectors in $W$ are vectors in $V$. The properties that can fail are the closure conditions: the sum of two vectors in $W$ might land outside $W$, or scaling a vector in $W$ might produce something not in $W$. These are the only things that need checking.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Subspace Test`,
//     content: `A nonempty subset $W \\subseteq V$ is a subspace if and only if it satisfies two conditions:

// Closure under addition: for all $\\mathbf{u}, \\mathbf{v} \\in W$, the sum $\\mathbf{u} + \\mathbf{v}$ is in $W$.

// Closure under scalar multiplication: for all $c \\in \\mathbb{R}$ and all $\\mathbf{v} \\in W$, the product $c\\mathbf{v}$ is in $W$.

// These two conditions can be compressed into one: $W$ is a subspace if and only if $c\\mathbf{u} + d\\mathbf{v} \\in W$ for all $\\mathbf{u}, \\mathbf{v} \\in W$ and all scalars $c, d$. This single condition captures both closure properties simultaneously.

// The requirement that $W$ be nonempty is essential. Once at least one vector $\\mathbf{v}$ is known to lie in $W$, closure under scalar multiplication with $c = 0$ guarantees $\\mathbf{0} = 0\\mathbf{v} \\in W$. So the zero vector belongs to every subspace. Conversely, if $\\mathbf{0} \\notin W$, then $W$ cannot be a subspace — this is often the fastest way to disqualify a candidate.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Trivial Subspaces`,
//     content: `Every vector space $V$ has two subspaces that require no verification. The set $\\{\\mathbf{0}\\}$ containing only the zero vector is a subspace: adding $\\mathbf{0}$ to itself gives $\\mathbf{0}$, and scaling $\\mathbf{0}$ by any scalar gives $\\mathbf{0}$, so both closure conditions hold. This is the smallest possible subspace, with [dimension](!/linear-algebra/vector-spaces/dimension) zero.

// The entire space $V$ is also a subspace of itself — trivially, since every vector in $V$ is in $V$ and every operation on $V$ stays in $V$. This is the largest possible subspace.

// Every other subspace lies strictly between these two extremes: it contains $\\mathbf{0}$ but does not contain everything. Finding and classifying these intermediate subspaces is one of the central tasks of linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Subspaces of R² and R³`,
//     content: `The subspaces of $\\mathbb{R}^2$ are completely classified: $\\{\\mathbf{0}\\}$, lines through the origin, and $\\mathbb{R}^2$ itself. There is nothing else. Every line through the origin has the form $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ for some nonzero vector $\\mathbf{v}$, and it is straightforward to verify that this set is closed under addition and scalar multiplication.

// The subspaces of $\\mathbb{R}^3$ are: $\\{\\mathbf{0}\\}$, lines through the origin (dimension $1$), planes through the origin (dimension $2$), and $\\mathbb{R}^3$ itself (dimension $3$).

// A line that does not pass through the origin — say the set $\\{(1, 0) + t(2, 3) : t \\in \\mathbb{R}\\}$ — is not a subspace. It does not contain $\\mathbf{0}$, and adding two vectors on this line produces a vector that is generally not on the line. Similarly, a plane that does not contain the origin fails the subspace test.

// The geometric intuition is that subspaces are the "flat" subsets that pass through the origin. In $\\mathbb{R}^n$, every subspace is a [span](!/linear-algebra/vector-spaces/span) of some set of vectors, and its dimension equals the number of independent vectors needed to span it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Null Space`,
//     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the null space is

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// the set of all vectors that $A$ maps to the zero vector. This is a subspace of $\\mathbb{R}^n$.

// Verification is direct. The zero vector satisfies $A\\mathbf{0} = \\mathbf{0}$, so $\\mathbf{0} \\in \\text{Null}(A)$. If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$, so $\\mathbf{u} + \\mathbf{v} \\in \\text{Null}(A)$. If $A\\mathbf{v} = \\mathbf{0}$, then $A(c\\mathbf{v}) = cA\\mathbf{v} = c\\mathbf{0} = \\mathbf{0}$, so $c\\mathbf{v} \\in \\text{Null}(A)$. Both closure conditions hold.

// The dimension of the null space is the nullity. By the [rank-nullity theorem](!/linear-algebra/matrix/rank), $\\text{rank}(A) + \\text{nullity}(A) = n$. When $A$ has full column [rank](!/linear-algebra/matrix/rank) ($\\text{rank} = n$), the null space is $\\{\\mathbf{0}\\}$ and the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ is injective. When the rank is less than $n$, the null space is nontrivial and the map collapses some directions to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Column Space`,
//     content: `For an $m \\times n$ matrix $A$ with columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$, the column space is

// $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$.

// The column space is a subspace because the span of any set of vectors is always a subspace. Its dimension equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// The column space answers the solvability question: the system $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ lies in $\\text{Col}(A)$. If $\\mathbf{b}$ is a linear combination of the columns of $A$, the coefficients in that combination are a solution vector $\\mathbf{x}$. If $\\mathbf{b}$ is not in the column space, no solution exists.

// To find a [basis](!/linear-algebra/vector-spaces/basis) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — form a basis for $\\text{Col}(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Row Space`,
//     content: `The row space of an $m \\times n$ matrix $A$ is the [span](!/linear-algebra/vector-spaces/span) of the rows of $A$, viewed as vectors in $\\mathbb{R}^n$. Equivalently, it is the column space of $A^T$:

// $$\\text{Row}(A) = \\text{Col}(A^T)$$

// The row space lives in $\\mathbb{R}^n$ and has dimension equal to the rank of $A$ — the same dimension as the column space, despite the two spaces living in different ambient spaces.

// A key property is that elementary row operations do not change the row space. Each row operation replaces rows with linear combinations of existing rows, so every row of the echelon form lies in the span of the original rows, and vice versa. The nonzero rows of the echelon form therefore provide a basis for the row space.

// The row space and the null space together account for all of $\\mathbb{R}^n$. They are [orthogonal](!/linear-algebra/orthogonality) complements: every vector in the null space is perpendicular to every row of $A$ (since $A\\mathbf{x} = \\mathbf{0}$ means the dot product of $\\mathbf{x}$ with each row is zero), and their dimensions add up to $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Subspaces from Operations`,
//     content: `New subspaces can be built from existing ones through set-theoretic operations, though not all operations preserve the subspace property.

// The intersection of two subspaces $W_1$ and $W_2$ is always a subspace. If $\\mathbf{u}$ and $\\mathbf{v}$ both lie in $W_1 \\cap W_2$, then $\\mathbf{u} + \\mathbf{v}$ lies in $W_1$ (since $W_1$ is a subspace) and in $W_2$ (since $W_2$ is a subspace), so it lies in $W_1 \\cap W_2$. The same argument works for scalar multiples. The intersection can be anything from $\\{\\mathbf{0}\\}$ (if the two subspaces share only the zero vector) to one of the original subspaces (if one contains the other).

// The union of two subspaces is almost never a subspace. If $\\mathbf{u} \\in W_1 \\setminus W_2$ and $\\mathbf{v} \\in W_2 \\setminus W_1$, the sum $\\mathbf{u} + \\mathbf{v}$ typically lies in neither $W_1$ nor $W_2$, violating closure. The only exception is when one subspace contains the other.

// The sum $W_1 + W_2 = \\{\\mathbf{w}_1 + \\mathbf{w}_2 : \\mathbf{w}_1 \\in W_1, \\mathbf{w}_2 \\in W_2\\}$ is always a subspace — it is the smallest subspace containing both $W_1$ and $W_2$. Its dimension satisfies

// $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the sum is called a direct sum, written $W_1 \\oplus W_2$, and every vector in the sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Solution Sets and Subspaces`,
//     content: `The solution set of a [linear system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ is a subspace only when $\\mathbf{b} = \\mathbf{0}$. In that case, the solution set is the null space of $A$, which passes the subspace test as shown above.

// When $\\mathbf{b} \\neq \\mathbf{0}$, the solution set is not a subspace. It does not contain $\\mathbf{0}$ (since $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$), and it is not closed under addition or scalar multiplication in general. However, the solution set has a clean geometric description in terms of subspaces.

// If $\\mathbf{x}_p$ is any one particular solution to $A\\mathbf{x} = \\mathbf{b}$, then every solution has the form

// $$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$

// where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system $A\\mathbf{x} = \\mathbf{0}$. The full solution set is a translated copy of the null space — shifted away from the origin by the vector $\\mathbf{x}_p$. In geometry, this is an affine subspace (also called a coset or a flat): a subspace that has been displaced from the origin.

// This decomposition separates the particular and homogeneous contributions. The particular solution $\\mathbf{x}_p$ accounts for the right-hand side $\\mathbf{b}$, while the null-space component $\\mathbf{x}_h$ parametrizes the freedom in the solution. When the null space is trivial ($\\text{Null}(A) = \\{\\mathbf{0}\\}$), the solution is unique: $\\mathbf{x} = \\mathbf{x}_p$ with no freedom.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Subspace Recognition`,
//     content: `Every section of this page has answered a version of the same question — when is a given subset of a vector space a subspace? The two-condition test fixes the criterion, but in practice the answer follows almost mechanically from a small catalog of cases: the trivial subspaces; subspaces of ℝⁿ as flats through the origin; the matrix-derived null, column, and row spaces; affine sets that fail because they miss the origin; and asymmetric sets like the first quadrant that fail under negative scaling. The table below collects the recognition card across the candidates the page has discussed, with the verdict and a one-line reason.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition") — template G, exclusion.
// Running instance: six subsets of the plane, with the line y = 2x as the
// one to keep. Old obj1 text (two paragraphs, no widgets) is kept in
// sectionsContent.obj1, unused, and reused verbatim.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandTable = ciTableOpen(['subset of the plane', 'described as']) +
  ciRow(['A', 'the line y = 2x']) +
  ciRow(['B', 'the line y = 2x + 1'], { shade: true }) +
  ciRow(['C', 'the parabola y = x²']) +
  ciRow(['D', 'the quadrant x ≥ 0, y ≥ 0'], { shade: true }) +
  ciRow(['E', 'the single point (0, 0)']) +
  ciRow(['F', 'the whole plane'], { shade: true, last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['subset', 'add two of its vectors', 'scale one of its vectors', 'subspace?']) +
  ciRow(['A: y = 2x', '(1, 2) + (2, 4) = (3, 6), on the line', '−5 · (1, 2) = (−5, −10), on the line', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B: y = 2x + 1', '(0, 1) + (1, 3) = (1, 4), off the line', '0 · (0, 1) = (0, 0), off the line', 'no'], { shade: true }) +
  ciRow(['C: y = x²', '(1, 1) + (−1, 1) = (0, 2), off', '2 · (1, 1) = (2, 2), off', 'no']) +
  ciRow(['D: quadrant', 'stays in the quadrant', '−1 · (1, 1) = (−1, −1), out', 'no'], { shade: true }) +
  ciRow(['E: {(0, 0)}', '(0, 0) + (0, 0) = (0, 0)', 'c · (0, 0) = (0, 0)', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F: the plane', 'always in the plane', 'always in the plane', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A subspace of a vector space $V$ is a nonempty subset $W \\subseteq V$ that is itself a vector space when equipped with the same addition and scalar multiplication as $V$.

Most of the ten axioms — commutativity, associativity, distributivity, the identity $1\\mathbf{v} = \\mathbf{v}$ — hold automatically in $W$ because they hold for all vectors in $V$, and vectors in $W$ are vectors in $V$. The properties that can fail are the closure conditions: the sum of two vectors in $W$ might land outside $W$, or scaling a vector in $W$ might produce something not in $W$. [These are the only things that need checking](https://linearalgebranotes.com/spaces/subspace#rule-subspace-test).`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Subspace Notation`,
    lead: `The containment sign here is doing more work than it does in set theory — it is asked to carry a structural claim it cannot actually make on its own. Alongside it sit the two subspaces every space owns for free, and a circled plus that adds a uniqueness guarantee to an ordinary sum. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\subseteq$, $\\cap$, $\\emptyset$ and set-builder braces come from [set operation notation](!/set-theory/operations#notation); $\\mathbf{0}$ and the bold-vector convention from [vector notation](!/linear-algebra/vectors/basic-operations#notation); $\\operatorname{Col}$, $\\operatorname{Nul}$ and $\\operatorname{Row}$ from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation); $\\dim$ from [dimension notation](!/linear-algebra/vector-spaces/dimension#notation).`,
    entries: [
      {
        id: 'containment-vs-subspace',
        tex: `$W \\subseteq V$`,
        read: `W is contained in V — which is necessary for being a subspace, not sufficient`,
        means: `The same [containment sign](!/set-theory/operations#notation) set theory uses, and it claims only membership: every element of $W$ lies in $V$. Being a **subspace** is a strictly stronger condition that the symbol cannot express — closure under addition and scalar multiplication, which is what **The Subspace Test** below exists to check.`,
        alsoWritten: `$W \\le V$ in algebra texts, where the order symbol is borrowed precisely to say "substructure" rather than "subset" — the same convention that writes $H \\le G$ for subgroups. It is the honest notation for the claim, and this site does not use it.`,
        confusedWith: `Reading $\\subseteq$ as though it already asserted subspacehood. The unit circle in $\\mathbb{R}^2$ satisfies $\\subseteq$ and fails every closure test; the symbol is silent about structure, so the test has to be performed rather than read off.`,
      },
      {
        id: 'trivial-subspaces',
        tex: `$\\{\\mathbf{0}\\}$ and $V$`,
        read: `the zero subspace and the whole space`,
        means: `Every space owns exactly two subspaces for free, and both are called **trivial** — including $V$ itself. The braces matter: $\\{\\mathbf{0}\\}$ is a set containing the zero vector, a space of [dimension](!/linear-algebra/vector-spaces/dimension#notation) $0$, while a bare $\\mathbf{0}$ is the vector itself.`,
        cases: `"Proper" excludes $V$ and nothing else, so a proper subspace may still be trivial in the other direction — $\\{\\mathbf{0}\\}$ is proper. The two words cut the collection differently, which is why careful statements say "proper nonzero subspace" when they mean neither extreme.`,
        confusedWith: `The empty set. $\\emptyset$ is **not** a subspace of anything: a subspace must contain $\\mathbf{0}$, so the smallest one is $\\{\\mathbf{0}\\}$ — and this is the one place where a set-theory instinct gives the wrong smallest object.`,
      },
      {
        id: 'direct-sum',
        tex: `$W_1 \\oplus W_2$`,
        read: `the direct sum of W-one and W-two`,
        means: `The circle is a promise. Ordinary $W_1 + W_2$ collects every $\\mathbf{w}_1 + \\mathbf{w}_2$; the circled version additionally asserts $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, which makes each vector's decomposition **unique** — as **Subspaces from Operations** below states.`,
        cases: `Writing $\\oplus$ is therefore a claim, not a choice of typography: $V = W_1 \\oplus W_2$ says the pieces are independent as well as spanning, and it is what licenses $\\dim(W_1) + \\dim(W_2) = \\dim(V)$ with no correction term.`,
        sameGlyphElsewhere: `The same circled plus means exclusive or in [logic](!/logic/propositional-logic/syntax#notation) and addition modulo 2 in computing — unrelated jobs that happen to share the glyph, resolved entirely by what stands on either side of it.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `The Subspace Test`,
    content: `A nonempty subset $W \\subseteq V$ is a subspace if and only if it satisfies two closure conditions:

@academic[formula_callout:Subspace Test
$$W \\subseteq V \\text{ is a subspace} \\iff \\begin{cases} W \\neq \\emptyset \\\\ \\mathbf{u}, \\mathbf{v} \\in W \\Rightarrow \\mathbf{u} + \\mathbf{v} \\in W \\\\ \\mathbf{v} \\in W,\\ c \\in \\mathbb{F} \\Rightarrow c\\mathbf{v} \\in W \\end{cases}$$
/linear-algebra/formulas#subspace_test]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Closure under addition: for all $\\mathbf{u}, \\mathbf{v} \\in W$, the sum $\\mathbf{u} + \\mathbf{v}$ is in $W$.

Closure under scalar multiplication: for all $c \\in \\mathbb{F}$ and all $\\mathbf{v} \\in W$, the product $c\\mathbf{v}$ is in $W$.

These two conditions can be [compressed into a single closure-under-linear-combinations condition](https://linearalgebranotes.com/spaces/subspace#rule-one-condition):

@academic[formula_callout:Subspace Test Combined
$$W \\subseteq V \\text{ is a subspace} \\iff W \\neq \\emptyset \\text{ and } c\\mathbf{u} + d\\mathbf{v} \\in W \\text{ for all } \\mathbf{u}, \\mathbf{v} \\in W,\\ c, d \\in \\mathbb{F}$$
/linear-algebra/formulas#subspace_test_combined]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This single condition captures both closure properties simultaneously.

@academic[pitfall,aside:true,width:35%:Stopping at the zero vector
Taking $\\{(x, y) : y = x^2\\}$ as a subspace because it contains $(0, 0)$ skips closure: $2 \\cdot (1, 1) = (2, 2)$ is not in the set, since $2 \\neq 2^2$. Containing $\\mathbf{0}$ is necessary but not sufficient, and this set is not a subspace.
[Read more](!#pitfall-stopping-at-the-zero-vector)]@

The requirement that $W$ be nonempty is essential. Once at least one vector $\\mathbf{v}$ is known to lie in $W$, closure under scalar multiplication with $c = 0$ guarantees $\\mathbf{0} = 0\\mathbf{v} \\in W$. So the zero vector belongs to every subspace. Conversely, if $\\mathbf{0} \\notin W$, then $W$ cannot be a subspace — this is often the fastest way to disqualify a candidate.

@academic[punchline:A nonempty subset is a subspace exactly when combining its vectors never leads outside it; the other axioms come free from $V$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Trivial Subspaces`,
    content: `Every vector space $V$ has two subspaces that require no verification. The set $\\{\\mathbf{0}\\}$ containing only the zero vector is a subspace: adding $\\mathbf{0}$ to itself gives $\\mathbf{0}$, and scaling $\\mathbf{0}$ by any scalar gives $\\mathbf{0}$, so both closure conditions hold. This is the smallest possible subspace, with [dimension](!/linear-algebra/vector-spaces/dimension) zero.

The entire space $V$ is also a subspace of itself — trivially, since every vector in $V$ is in $V$ and every operation on $V$ stays in $V$. This is the largest possible subspace.

Every other subspace lies strictly between these two extremes: it contains $\\mathbf{0}$ but does not contain everything. Finding and classifying these intermediate subspaces is one of the central tasks of linear algebra.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Subspaces of R² and R³`,
    content: ``,
    contentAfterRule1: `

There is nothing else. Every line through the origin has the form $\\{t\\mathbf{v} : t \\in \\mathbb{R}\\}$ for some nonzero vector $\\mathbf{v}$, and it is straightforward to verify that this set is closed under addition and scalar multiplication.



The subspaces of $\\mathbb{R}^3$ are: $\\{\\mathbf{0}\\}$, lines through the origin (dimension $1$), planes through the origin (dimension $2$), and $\\mathbb{R}^3$ itself (dimension $3$).

A line that does not pass through the origin — say the set $\\{(1, 0) + t(2, 3) : t \\in \\mathbb{R}\\}$ — is not a subspace. It does not contain $\\mathbf{0}$, and adding two vectors on this line produces a vector that is generally not on the line. Similarly, a plane that does not contain the origin fails the subspace test.

The geometric intuition is that subspaces are the "flat" subsets that pass through the origin. In $\\mathbb{R}^n$, every subspace is a [span](!/linear-algebra/vector-spaces/span) of some set of vectors, and its dimension equals the number of independent vectors needed to span it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Null Space`,
    content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the null space is

@academic[formula_callout:The Null Space
$$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$]@

the set of all vectors that $A$ maps to the zero vector. This is a subspace of $\\mathbb{R}^n$.

[Verification is direct](https://linearalgebranotes.com/maps/kernel#rule-subspace). The zero vector satisfies $A\\mathbf{0} = \\mathbf{0}$, so $\\mathbf{0} \\in \\text{Null}(A)$. If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$, so $\\mathbf{u} + \\mathbf{v} \\in \\text{Null}(A)$. If $A\\mathbf{v} = \\mathbf{0}$, then $A(c\\mathbf{v}) = cA\\mathbf{v} = c\\mathbf{0} = \\mathbf{0}$, so $c\\mathbf{v} \\in \\text{Null}(A)$. Both closure conditions hold.`,
    afterProof: `The dimension of the null space is the nullity. By the [rank-nullity theorem](!/linear-algebra/matrix/rank), $\\text{rank}(A) + \\text{nullity}(A) = n$. When $A$ has full column [rank](!/linear-algebra/matrix/rank) ($\\text{rank} = n$), the null space is $\\{\\mathbf{0}\\}$ and the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ is injective. When the rank is less than $n$, the null space is nontrivial and the map collapses some directions to zero.

@academic[pitfall,aside:true,width:35%:Counting rows instead of columns
For $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}$ of rank $2$, using its $2$ rows gives nullity $2 - 2 = 0$, yet $(-1, -1, 1)$ solves $A\\mathbf{x} = \\mathbf{0}$. With $n = 3$ columns, the nullity is $3 - 2 = 1$.
[Read more](!#pitfall-counting-rows-instead-of-columns)]@

[The count can be read off the reduced form](https://calculatematrix.com/matrix-calculators/nullspace#rank-nullity) of $A$. Every column holds either a pivot or a free variable, the pivot columns number $\\text{rank}(A)$, and each free variable contributes one vector to a basis of the null space. With $n$ columns in all, that leaves $n - \\text{rank}(A)$ free variables.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Column Space`,
    content: `For an $m \\times n$ matrix $A$ with columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$, the column space is

@academic[formula_callout:The Column Space
$$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$]@

It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$.

The column space is a subspace because the span of any set of vectors is always a subspace. Its dimension equals the [rank](!/linear-algebra/matrix/rank) of $A$.

`,
    contentAfterRule1: `

If $\\mathbf{b}$ is a linear combination of the columns of $A$, [the coefficients in that combination are a solution vector](https://linearalgebranotes.com/systems/consistency#rule-column-space) $\\mathbf{x}$. If $\\mathbf{b}$ is not in the column space, no solution exists.

To find a [basis](!/linear-algebra/vector-spaces/basis) for the column space, row reduce $A$ and [identify the pivot columns](https://calculatematrix.com/matrix-calculators/column-space#method). The corresponding columns of the original matrix $A$ — not the echelon form — form a basis for $\\text{Col}(A)$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Row Space`,
    content: `The row space of an $m \\times n$ matrix $A$ is the [span](!/linear-algebra/vector-spaces/span) of the rows of $A$, viewed as vectors in $\\mathbb{R}^n$. Equivalently, it is the column space of $A^T$:

@academic[formula_callout:The Row Space
$$\\text{Row}(A) = \\text{Col}(A^T)$$]@

The row space lives in $\\mathbb{R}^n$ and has dimension equal to the rank of $A$ — the same dimension as the column space, despite the two spaces living in different ambient spaces.

`,
    contentAfterRule2: `

Each row operation replaces rows with linear combinations of existing rows, so every row of the echelon form lies in the span of the original rows, and vice versa. The nonzero rows of the echelon form therefore provide a basis for the row space.

The row space and the null space together account for all of $\\mathbb{R}^n$. They are [orthogonal](!/linear-algebra/orthogonality) complements: every vector in the null space is perpendicular to every row of $A$ (since $A\\mathbf{x} = \\mathbf{0}$ means the dot product of $\\mathbf{x}$ with each row is zero), and their dimensions add up to $n$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Subspaces from Operations`,
    content: `New subspaces can be built from existing ones through set-theoretic operations, though not all operations preserve the subspace property.

The intersection of two subspaces $W_1$ and $W_2$ [is always a subspace](https://linearalgebranotes.com/spaces/subspace#rule-intersection). If $\\mathbf{u}$ and $\\mathbf{v}$ both lie in $W_1 \\cap W_2$, then $\\mathbf{u} + \\mathbf{v}$ lies in $W_1$ (since $W_1$ is a subspace) and in $W_2$ (since $W_2$ is a subspace), so it lies in $W_1 \\cap W_2$. The same argument works for scalar multiples. The intersection can be anything from $\\{\\mathbf{0}\\}$ (if the two subspaces share only the zero vector) to one of the original subspaces (if one contains the other).



[The union of two subspaces is almost never a subspace](https://linearalgebranotes.com/spaces/subspace#rule-union). If $\\mathbf{u} \\in W_1 \\setminus W_2$ and $\\mathbf{v} \\in W_2 \\setminus W_1$, the sum $\\mathbf{u} + \\mathbf{v}$ always lies in neither $W_1$ nor $W_2$, violating closure. The only exception is when one subspace contains the other.

The sum $W_1 + W_2 = \\{\\mathbf{w}_1 + \\mathbf{w}_2 : \\mathbf{w}_1 \\in W_1, \\mathbf{w}_2 \\in W_2\\}$ is always a subspace — it is the smallest subspace containing both $W_1$ and $W_2$. [Its dimension satisfies](https://calculatematrix.com/matrix-calculators/subspace-intersection#algorithm)

@academic[formula_callout:Dimension Sum Formula
$$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$
/linear-algebra/formulas#dimension_sum_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Adding dimensions without the overlap
Adding the dimensions of the $xy$-plane and the $xz$-plane in $\\mathbb{R}^3$ gives $\\dim(W_1 + W_2) = 2 + 2 = 4$, more than $\\dim \\mathbb{R}^3 = 3$. The planes share the $x$-axis, so the sum has dimension $2 + 2 - 1 = 3$.
[Read more](!#pitfall-adding-dimensions-without-the-overlap)]@

The subtracted term accounts for overlap. A basis of $W_1 \\cap W_2$ can be extended to a basis of $W_1$ and to a basis of $W_2$, so the directions shared by both subspaces are counted once in $\\dim(W_1)$ and again in $\\dim(W_2)$; subtracting $\\dim(W_1 \\cap W_2)$ counts them a single time.

When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the sum is called a direct sum, written $W_1 \\oplus W_2$, and every vector in the sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Solution Sets and Subspaces`,
    content: `@academic[fact,id:solution-set-subspace-only-for-zero:A solution set is a subspace only when the right-hand side is zero
One might expect every solution set to be a subspace, since the solution sets of homogeneous systems are. The right-hand side decides: for $\\mathbf{b} \\neq \\mathbf{0}$ the zero vector is not a solution, because $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$, and a set without $\\mathbf{0}$ is never a subspace.
---
builton: Subspace | /linear-algebra/definitions#subspace
builton: Homogeneous system | /linear-algebra/definitions#homogeneous_system
summary: The solution set of $A\\mathbf{x} = \\mathbf{b}$ is a subspace only when $\\mathbf{b} = \\mathbf{0}$.]@

When $\\mathbf{b} = \\mathbf{0}$, the solution set is the null space of $A$, which passes the subspace test as shown above.

When $\\mathbf{b} \\neq \\mathbf{0}$, the solution set is not a subspace. It does not contain $\\mathbf{0}$ (since $A\\mathbf{0} = \\mathbf{0} \\neq \\mathbf{b}$), and it is not closed under addition or scalar multiplication in general. However, the solution set has a clean geometric description in terms of subspaces.

If $\\mathbf{x}_p$ is any one particular solution to $A\\mathbf{x} = \\mathbf{b}$, then [every solution has the form](https://linearalgebranotes.com/systems/structure-of-the-solution-set#rule-complete-solution)

@academic[formula_callout:Solution Sets and Subspaces
$$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$$]@

where $\\mathbf{x}_h \\in \\text{Null}(A)$ is a solution to the homogeneous system $A\\mathbf{x} = \\mathbf{0}$. The full solution set is a translated copy of the null space — shifted away from the origin by the vector $\\mathbf{x}_p$. In geometry, this is an affine subspace (also called a coset or a flat): a subspace that has been displaced from the origin.

This decomposition separates the particular and homogeneous contributions. The particular solution $\\mathbf{x}_p$ accounts for the right-hand side $\\mathbf{b}$, while the null-space component $\\mathbf{x}_h$ parametrizes the freedom in the solution. When the null space is trivial ($\\text{Null}(A) = \\{\\mathbf{0}\\}$), the solution is unique: $\\mathbf{x} = \\mathbf{x}_p$ with no freedom.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: Subspace Recognition`,
    content: `Every section of this page has answered a version of the same question — when is a given subset of a vector space a subspace? The two-condition test fixes the criterion, but in practice the answer follows almost mechanically from a small catalog of cases: the trivial subspaces; subspaces of ℝⁿ as flats through the origin; the matrix-derived null, column, and row spaces; affine sets that fail because they miss the origin; and asymmetric sets like the first quadrant that fail under negative scaling. The table below collects the recognition card across the candidates the page has discussed, with the verdict and a one-line reason.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again with subspaces. Each one is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip stops a subspace test too early, or counts the wrong thing. The zero vector is only the first of three conditions, the nullity is $n - \\text{rank}(A)$, and $\\dim(W_1 + W_2)$ subtracts the dimension of the overlap. Trying one sum and one negative multiple, or counting the free variables, catches each slip.`,
    link: ``,
  },
}


 const introContent = {
  title: `Vector Spaces Inside Vector Spaces`,
  content: `A subspace is a subset of a vector space that is itself a vector space under the same operations. Lines and planes through the origin in R³, null spaces and column spaces of matrices, and solution sets of homogeneous systems are all subspaces. A simple two-condition test determines whether a given subset qualifies.

For step-by-step results on your own numbers, use the [subspace intersection](https://calculatematrix.com/matrix-calculators/subspace-intersection) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the zero
// vector not being enough (pitfall box under "The Subspace Test"), the union
// and finitely many subspaces covering R^n (paragraph and fact box under
// "Subspaces from Operations") and the first quadrant (summary card).
// Solution sets of Ax = b left to linear-systems/homogeneous, which already
// asks it.
const faqQuestions = {
  obj1: {
    question: "Is every subset of a vector space a subspace?",
    answer: "No, and the containment symbol is silent on the matter. The unit circle in $\\mathbb{R}^2$ is a perfectly good subset and fails closure immediately, since adding two points on it usually lands off it — $(1, 0) + (0, 1) = (1, 1)$, at distance $\\sqrt{2}$ from the origin. Writing $W \\subseteq V$ asserts membership only; subspacehood is a structural claim that has to be tested.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the empty set a subspace?",
    answer: "No. Every subspace must contain the zero vector, so the smallest possible subspace is $\\{\\mathbf{0}\\}$ rather than $\\emptyset$. This is the one place where set-theoretic instinct points at the wrong smallest object, since in ordinary set theory the empty set sits below everything.",
    sectionId: "notation"
  },
  obj3: {
    question: "What does writing $V = W_1 \\oplus W_2$ claim?",
    answer: "More than that the pieces combine to give $V$. The circled plus asserts independence as well as spanning: every vector decomposes in exactly one way, and the two subspaces meet only at $\\mathbf{0}$. That extra content is what licenses adding dimensions directly, with no correction term for overlap.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is a set that contains the zero vector a subspace?",
    answer: "Not necessarily. Containing $\\mathbf{0}$ is necessary but not sufficient: the parabola $y = x^2$ passes through $(0, 0)$, yet $2 \\cdot (1, 1) = (2, 2)$ is not on it, and neither is $(1, 1) + (-1, 1) = (0, 2)$. The zero-vector check works in one direction only, ruling out sets that miss the origin. A set that passes it still has to be closed under addition and scaling.",
    sectionId: "2"
  },
  obj5: {
    question: "Is the union of two subspaces a subspace?",
    answer: "Almost never. If $\\mathbf{u}$ lies in $W_1$ but not $W_2$, and $\\mathbf{v}$ lies in $W_2$ but not $W_1$, then $\\mathbf{u} + \\mathbf{v}$ lies in neither, so closure fails: the $x$-axis and the $y$-axis contain $(1, 0)$ and $(0, 1)$ but not $(1, 1)$. The only exception is when one subspace contains the other. The intersection and the sum $W_1 + W_2$, by contrast, are always subspaces.",
    sectionId: "8"
  },
  obj6: {
    question: "Is the first quadrant a subspace of $\\mathbb{R}^2$?",
    answer: "No, although it passes two of the three checks. The quadrant $x \\geq 0$, $y \\geq 0$ contains the origin, and adding two vectors with non-negative entries gives non-negative entries again. Scaling is what fails: $(-1) \\cdot (1, 1) = (-1, -1)$ leaves the set. Passing most of the test is not passing it, because closure under addition says nothing about closure under scaling.",
    sectionId: "10"
  },
  obj7: {
    question: "Can finitely many proper subspaces cover $\\mathbb{R}^n$?",
    answer: "No, not even a million of them. Each proper subspace is a flat slice of zero volume, and finitely many zero volumes add up to zero, so most of $\\mathbb{R}^n$ stays uncovered. The real scalars matter here: over the field with two elements, using arithmetic mod $2$, the plane has only four points, and its three lines through the origin cover all of them.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Subspaces",
    "description": "Subspaces in linear algebra: definition, subspace test, null space, column space, row space, subspaces of R² and R³, intersections, direct sums, and solution sets as affine subspaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/subspaces",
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
      "name": "Subspaces"
    },
    "teaches": [
      "Subspace definition and the two-condition test",
      "Trivial subspaces: zero vector and full space",
      "Classification of subspaces in R² and R³",
      "Null space, column space, and row space as subspaces",
      "Intersections, sums, and direct sums of subspaces",
      "Solution sets of Ax = b as affine subspaces"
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
        "name": "Subspaces",
        "item": "https://www.learnmathclass.com/linear-algebra/subspaces"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.


  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    geometry: demoUnitFrame({
      svg: [spanIndependenceDiagrams.independent, spanIndependenceDiagrams.dependent],
      caption: 'The two non-trivial subspaces of R&#178;',
      text: 'A plane through the origin above, a line through the origin below &#8212; in two dimensions these are the only shapes a subspace can take besides the origin itself and the whole space. Both pass through the origin, because a subspace must contain the zero vector, and both are closed: adding or scaling anything inside keeps you inside. Move the arrows and watch one become the other on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
    nullspace: demoUnitFrame({
      svg: subspacesDiagrams.nullspace,
      caption: 'The null space read off the reduced form',
      text: 'Each free column has produced one special solution, and together they form a basis for everything the matrix sends to zero. The null space is a subspace for a reason visible right here: any combination of these solutions is still killed by the matrix, so the set is closed under exactly the two operations a subspace has to survive. Step through all four spaces on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    zeroSubspace: demoUnitFrame({
      svg: subspacesDiagrams.trivial,
      caption: 'A null space that is just {0}',
      text: 'An invertible matrix: reducing it leaves a pivot in every column and no free variable, so the only solution of Ax = 0 is x = 0. Its null space is the zero subspace {0} &#8212; the smallest subspace there is, and a subspace all the same. Compare it with a matrix whose null space is a line on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    colspace: demoUnitFrame({
      svg: subspacesDiagrams.colspace,
      caption: 'Pivot columns as a basis for the column space',
      text: 'Row reduction marks the pivot columns; the matching columns of the original matrix, not of the echelon form, span every output Ax and form a basis for Col(A). Their number is the rank. Cycle through all four subspaces of this matrix on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
  };

  const subspaceOpNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Subspaces built from two subspaces',
    preface: 'From two subspaces $W_1$ and $W_2$ of $V$, the intersection and the sum are again subspaces, and they bracket each of the originals.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Dimension bookkeeping',
    conclusion: '$\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)$. The union, unlike these, is almost never a subspace.',
    levels: [
      { id: 'int', symbol: 'W₁ ∩ W₂', name: 'Intersection', note: 'always a subspace; between {0} and one of the originals' },
      { id: 'w1', symbol: 'W₁', name: '[Subspace](!/linear-algebra/vector-spaces/subspaces)', note: 'one of the two originals' },
      { id: 'sum', symbol: 'W₁ + W₂', name: 'Sum', adds: 'all combinations', note: 'the smallest subspace containing both' },
      { id: 'v', symbol: 'V', name: 'The whole space' },
    ],
    chainSymbol: '⊆',
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'stopping-at-the-zero-vector', name: `Stopping at the zero vector`, errorAt: 0,
        what: `A candidate set is checked for the zero vector, found to contain it, and declared a subspace without the two closure conditions being tested.`,
        wrong: [`$W = \\{(x, y) : y = x^2\\}$ contains $(0, 0)$, since $0 = 0^2$, so $W$ is taken to be a subspace of $\\mathbb{R}^2$.`],
        right: [`Test closure with vectors from $W$. The point $(1, 1)$ is in $W$, but $2 \\cdot (1, 1) = (2, 2)$, and $2 \\neq 2^2 = 4$, so $(2, 2) \\notin W$. Addition fails as well: $(1, 1)$ and $(-1, 1)$ are in $W$, but $(1, 1) + (-1, 1) = (0, 2)$, and $2 \\neq 0^2$. $W$ is not a subspace.`],
        why: `The zero-vector check is the quickest test and often the one that settles the question, so it gets treated as the whole test. It works in one direction only: a set without $\\mathbf{0}$ is ruled out, but a set with $\\mathbf{0}$ still has to pass both closure conditions.`,
        check: `After the zero-vector check, try one sum and one multiple with a negative scalar, using vectors from the set. A single result outside $W$ settles the question; if none turns up, prove closure with general vectors and a general scalar.` },
      { id: 'counting-rows-instead-of-columns', name: `Counting rows instead of columns`, errorAt: 0,
        what: `The rank-nullity theorem is applied with the number of rows $m$ in place of the number of columns $n$, so the nullity comes out as $m - \\text{rank}(A)$.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}$ has rank $2$ and $2$ rows, so the nullity is taken as $2 - 2 = 0$ and $\\text{Null}(A)$ as $\\{\\mathbf{0}\\}$.`],
        right: [`The null space lives in $\\mathbb{R}^n$, with $n = 3$ the number of columns. $A$ is already in reduced form, with pivots in columns $1$ and $2$ and $x_3$ free. The equations $x_1 + x_3 = 0$ and $x_2 + x_3 = 0$ give $\\mathbf{x} = x_3(-1, -1, 1)$, so $\\text{Null}(A) = \\text{Span}\\{(-1, -1, 1)\\}$ and the nullity is $3 - 2 = 1$.`],
        why: `An $m \\times n$ matrix has two sizes, and the rows are what one sees when writing out the equations, while the null space is a set of inputs, one entry per column.`,
        check: `Count the free variables in the reduced form, one for each column without a pivot. Here column $3$ has no pivot, so the nullity is $1$. Multiplying back confirms it: $A(-1, -1, 1) = (-1 + 1, -1 + 1) = (0, 0)$.` },
      { id: 'adding-dimensions-without-the-overlap', name: `Adding dimensions without the overlap`, errorAt: 0,
        what: `The dimension of a sum of subspaces is taken as $\\dim(W_1) + \\dim(W_2)$, leaving out the correction for the intersection.`,
        wrong: [`The $xy$-plane $W_1$ and the $xz$-plane $W_2$ in $\\mathbb{R}^3$ both have dimension $2$, so $\\dim(W_1 + W_2) = 2 + 2 = 4$.`],
        right: [`The two planes meet in the $x$-axis, so $\\dim(W_1 \\cap W_2) = 1$ and $\\dim(W_1 + W_2) = 2 + 2 - 1 = 3$. The sum is all of $\\mathbb{R}^3$: any $(a, b, c)$ equals $(a, b, 0) + (0, 0, c)$.`],
        why: `For a direct sum the dimensions do simply add, and that case is carried over to sums whose pieces overlap.`,
        check: `A subspace can never have a larger dimension than the space it lies in. A result of $4$ inside $\\mathbb{R}^3$ is impossible, so the overlap has been missed.` },
    ],
  };

  // ProofSteps 2026-11-08: "The null space is a subspace" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\text{Null}(A)$ is a subspace of $\\mathbb{R}^n$' },
    steps: [
      { action: 'Contains the zero vector', math: '$A\\mathbf{0} = \\mathbf{0}$', why: 'So $\\mathbf{0} \\in \\text{Null}(A)$.' },
      { action: 'Closed under addition', math: '$A(\\mathbf{u} + \\mathbf{v}) = A\\mathbf{u} + A\\mathbf{v} = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$', why: 'If $A\\mathbf{u} = \\mathbf{0}$ and $A\\mathbf{v} = \\mathbf{0}$, then $\\mathbf{u} + \\mathbf{v} \\in \\text{Null}(A)$.' },
      { action: 'Closed under scalar multiplication', math: '$A(c\\mathbf{v}) = cA\\mathbf{v} = c\\mathbf{0} = \\mathbf{0}$', why: 'If $A\\mathbf{v} = \\mathbf{0}$, then $c\\mathbf{v} \\in \\text{Null}(A)$.' },
    ],
    conclusion: { text: '$\\text{Null}(A)$ is a subspace of $\\mathbb{R}^n$', say: 'Both closure conditions hold.' },
  };

  // TestSelector 2026-11-14: Which form of the subspace test to use (obj2).
  const subspaceTestSelector = {
    question: 'Which check shows that a subset $W$ is a subspace?',
    intro: 'Look for the zero vector first. If it is there, run the closure test in either of its two forms.',
    shortcutsLabel: 'Check first',
    shortcuts: [
      { when: '$\\mathbf{0}$ is not in $W$', then: 'Not a subspace. Stop.' },
    ],
    gateLabel: 'Otherwise, choose a form',
    branches: [
      { condition: 'The two operations are easier to check one at a time',
        test: {
          name: 'Two closure conditions',
          doThis: 'Show that $\\mathbf{u} + \\mathbf{v}$ stays in $W$, then that $c\\mathbf{v}$ stays in $W$.',
          needs: 'Arbitrary $\\mathbf{u}, \\mathbf{v}$ in $W$ and an arbitrary scalar $c$',
          verdict: 'A subspace exactly when both closures hold and $W$ is not empty.',
          limit: 'Containing $\\mathbf{0}$ is necessary but not sufficient: $\\{(x, y) : y = x^2\\}$ contains it and still fails.',
        } },
      { condition: 'One computation is preferred',
        test: {
          name: 'Closure under linear combinations',
          doThis: 'Show that $c\\mathbf{u} + d\\mathbf{v}$ stays in $W$ for all $\\mathbf{u}, \\mathbf{v}$ in $W$ and all scalars $c, d$.',
          why: 'This single condition captures both closure properties at once.',
          verdict: 'A subspace exactly when the combination stays in $W$ and $W$ is not empty.',
          limit: 'One example that works proves nothing. The vectors and scalars have to be arbitrary.',
        } },
    ],
  };

return {
  props:{
    pageTheorems,
    subspaceTestSelector,
    proofStepsData,
    pitfallData,
    subspaceOpNest,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj7Table,
    obj8Table,
    subspaceRecognition,
    faqQuestions,
    schemas,
    seoData: {
      title: "Subspaces: Definition, Test & Examples | Learn Math Class",
      description: "Subspaces in linear algebra: definition, subspace test, null space, column space, row space, subspaces of R² and R³, intersections, direct sums, and solution sets as affine subspaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/subspaces",
      name: "Subspaces"
    },
  }
}

   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function SubspacesPage({ pageTheorems, subspaceTestSelector, proofStepsData, pitfallData,subspaceOpNest, seoData, sectionsContent, introContent, obj7Table, obj8Table, subspaceRecognition, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six subsets of the plane. Which of them are vector spaces in their own right, using the plane's own addition and scaling?`,
        content: [
          `Lines, curves, regions and a single point — each is a set of vectors in the plane. The question is whether adding and scaling vectors inside the set keeps you inside it.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Three pass — the line y = 2x, the origin alone, and the whole plane — and three fail.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `Each failure is a step that leaves the set; the shifted line fails before any step, because it misses (0, 0).`,
        content: [
          `The parabola bends, so sums and multiples fall off it. The quadrant survives addition but not multiplication by a negative number. The line $y = 2x + 1$ looks like the good line $y = 2x$, yet scaling by $0$ must give the zero vector, and $(0, 0)$ is not on it.`,
          `Most of the ten axioms — commutativity, associativity, distributivity, the identity $1\\mathbf{v} = \\mathbf{v}$ — hold automatically in $W$ because they hold for all vectors in $V$, and vectors in $W$ are vectors in $V$. The properties that can fail are the closure conditions: the sum of two vectors in $W$ might land outside $W$, or scaling a vector in $W$ might produce something not in $W$. These are the only things that need checking.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: a nonempty set that stays closed when its vectors are added and scaled.`,
        content: [
          `Think of a room with no exits: whatever moves you make with the vectors inside, you never leave. The line $y = 2x$ through the origin is such a room; the shifted line is not.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [subspace](!/linear-algebra/definitions#subspace) of a vector space $V$ is a nonempty subset that is closed under the addition and scalar multiplication of $V$ — and so is a vector space itself.`,
        formula: [
          `A subspace of a vector space $V$ is a nonempty subset $W \\subseteq V$ that is itself a vector space when equipped with the same addition and scalar multiplication as $V$.`,
        ],
        footer: `So the line $y = 2x$, the set $\\{(0, 0)\\}$ and the whole plane are subspaces of $\\mathbb{R}^2$; the other three are not.`,
      },
      {
        id: 'kind',
        lead: `A subspace is a vector space sitting inside a bigger one, always passing through the zero vector.`,
        content: [
          `In the plane the only subspaces are the origin, the lines through the origin, and the plane itself; in space, planes through the origin join the list. Each is flat and passes through $\\mathbf{0}$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected sets are not useless: the shifted line, in particular, is a subspace moved off the origin.`,
        content: `$y = 2x + 1$ is the subspace $y = 2x$ slid up by one unit; sets like it describe the solutions of equations with a nonzero right-hand side. The parabola and the quadrant have uses of their own, just not as vector spaces. The [subspace test](!/linear-algebra/vector-spaces/subspaces#2) turns the rule into a quick check.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the subspace test, trivial subspaces, the subspaces of the plane and space, and the null, column and row spaces.`,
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
            sheet={laSpacesNotationSheet}
            current={'/linear-algebra/vector-spaces/subspaces'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-subspace-test'} id="subspace-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-subspace-test-one-condition'} id="subspace-test-one-condition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj2-test-selector'}
            id="subspace-test-selector"
            title="Which form of the subspace test to use"
            source="/linear-algebra/vector-spaces/subspaces"
            before={"The checks of this section in one place: the quick disqualifier first, then the two forms of the test."}
          >
            <div style={{ overflowX: 'auto' }}>
              <TestSelector data={subspaceTestSelector} theme="navy" variant="tree" />
            </div>
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to test whether a set is a subspace](!/linear-algebra/vector-spaces/methods/subspace-test) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-zeroSubspace'} dangerouslySetInnerHTML={{ __html: demoUnits.zeroSubspace }} />,
          `The zero subspace appears naturally: it is the null space of every invertible matrix.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          <Theorem key={'thm-subspaces-of-r2'} id="subspaces-of-r2" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          sectionsContent.obj4.content,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `Anything that misses the origin — a line offset from it, a shifted plane — fails the test before any closure question is asked.`,
          <DiagramFrame
            key={'taxonomy-subspaces-of-r2-and-r3'}
            id="subspaces-of-r2-and-r3"
            title="Subspaces of R² and R³"
            source="/linear-algebra/vector-spaces/subspaces"
            related={false}
          >
            <Taxonomy data={tx_subspacesByDimension} variant="scale" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'proof-steps-null-space-subspace-steps'}
            id="null-space-subspace-steps"
            title="The null space is a subspace"
            source="/linear-algebra/vector-spaces/subspaces"
            related={false}
            before={"The verification above in three checks; use Next and Back to move through them."}
            after={"Each closure check is one use of the rule that $A$ distributes over sums and lets scalars through."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
                  <div key={'unit-nullspace'} dangerouslySetInnerHTML={{ __html: demoUnits.nullspace }} />,
          `The column space in the next section is built the same way, from the pivot columns rather than the free ones.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-combination-as-system'} id="combination-as-system" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
                  <div key={'unit-colspace'} dangerouslySetInnerHTML={{ __html: demoUnits.colspace }} />,
          `Ax = b is solvable exactly when b is a combination of these pivot columns.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          <Theorem key={'thm-row-operations-keep-row-space'} id="row-operations-keep-row-space" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-subspaces-row-space-matrix'}
            id="subspaces-row-space-matrix"
            title="The Row Space"
            source="/linear-algebra/vector-spaces/subspaces"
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
          <Theorem key={'thm-intersection-of-subspaces'} id="intersection-of-subspaces" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-sum-of-two-subspaces'} id="sum-of-two-subspaces" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-sum-of-subspaces'} id="sum-of-subspaces" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-sum-smallest-subspace'} id="sum-smallest-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-direct-sum-intersection'} id="direct-sum-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-direct-sum-zero'} id="direct-sum-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-direct-sum-several-intersection'} id="direct-sum-several-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-direct-sum-several-zero'} id="direct-sum-several-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-subspaces-subspaces-operations-matrix'}
            id="subspaces-subspaces-operations-matrix"
            title="Subspaces from Operations"
            source="/linear-algebra/vector-spaces/subspaces"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          <DiagramFrameV2
            key={'obj8-diagram'}
            id="subspace-operations-nesting"
            title="Intersection and sum of subspaces"
            source="/linear-algebra/vector-spaces/subspaces"
          >
            <NestedContainment data={subspaceOpNest} />
          </DiagramFrameV2>,
          `@academic[punchline:Intersections and sums of subspaces are always subspaces; a union almost never is, because closure breaks between the pieces.]@`,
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
          `A list of examples answers whether each one is a subspace. Sorting them by **which clause of the test decides** answers something more useful: what to check first, and what a near-miss looks like. The three groups below are the candidates that pass by definition, those that pass because linearity forces them to, and those that fail — with the failing clause named in each case.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="subspace-recognition"
            title="Subspace or not, and which clause decides"
            source="/linear-algebra/vector-spaces/subspaces"
          >
            <IdentitySheet data={subspaceRecognition} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `In practice the origin test comes first because it is nearly free. Two of the three failures below are settled by it alone — an affine line and the solution set of $A\\mathbf{x} = \\mathbf{b}$ both miss $\\mathbf{0}$, and neither needs a closure argument. Running the clauses in the order cheap-to-expensive means most non-subspaces are disqualified before any real work.`,
          `The first quadrant is the case worth dwelling on, because it passes two clauses out of three. It contains the origin, and the sum of two vectors with non-negative components has non-negative components — everything looks right until scaling by $-1$ leaves the set entirely. Passing most of the test is not passing it, and the clauses fail independently: nothing about closure under addition implies closure under scaling.`,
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
            id="subspace-pitfalls"
            title="Common pitfalls with subspaces"
            source="/linear-algebra/vector-spaces/subspaces"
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
        title:`Subspaces FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Subspaces</h1>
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