
// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj7 comparison, obj10 summary capstone)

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
//   "image linear transformation",
//   "kernel linear transformation",
//   "null space column space",
//   "rank-nullity theorem",
//   "injective linear map",
//   "surjective linear map",
//   "isomorphism linear algebra",
//   "kernel null space",
//   "image range transformation",
//   "one-to-one onto linear",
//   "dimension constraints transformations",
//   "computing image kernel",
//   "fundamental decomposition",
//   "bijective linear transformation"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — comparison: injectivity vs surjectivity equivalence chains
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Equivalent condition</th>
//       <th style="${tableHeaders.comparison}">Injectivity (one-to-one)</th>
//       <th style="${tableHeaders.comparison}">Surjectivity (onto)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Map-level definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(u) = T(v) ⇒ u = v</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every w ∈ W is the image of some v</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Kernel / image</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ker(T) = {0}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Im(T) = W</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank condition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n (full column rank)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = m (full row rank)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Columns / rows of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">linearly independent</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns span ℝᵐ (column space = ℝᵐ)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System Ax = b behavior</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at most one solution for every b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at least one solution for every b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Echelon-form trait</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no free variables in Ax = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every row contains a pivot</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Determinant (square A only)</td>
//       <td style="padding: 12px 15px; color: #34495e;">det(A) ≠ 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">det(A) ≠ 0 (collapses to the same test)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — comparison: dimension relations × possibility of inj./surj./bij.
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Dimension relation</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Injective possible?</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Surjective possible?</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Bijective possible?</th>
//       <th style="${tableHeaders.comparison}">Forced consequence</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(V) &lt; dim(W)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">image is a proper subspace of W</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(V) = dim(W)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">injective ⇔ surjective ⇔ bijective (one check establishes all three)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">dim(V) &gt; dim(W)</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; color: #34495e;">kernel forced to have dim ≥ dim(V) − dim(W)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: image vs kernel side-by-side
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Attribute</th>
//       <th style="${tableHeaders.summary}">Image of T</th>
//       <th style="${tableHeaders.summary}">Kernel of T</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set-theoretic definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ T(v) : v ∈ V }</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ v ∈ V : T(v) = 0 }</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Where it lives</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subspace of the codomain W</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subspace of the domain V</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix counterpart (T(x) = Ax)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/vector-spaces/fundamental-spaces" style="${linkStyle}">column space</a> of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/vector-spaces/fundamental-spaces" style="${linkStyle}">null space</a> of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Dimension</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) = n − rank(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it measures</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reachable outputs — directions T can produce</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">information destroyed — directions T collapses to 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computed by</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pivot columns of A (original columns, not RREF)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parametric solution of Ax = 0 from RREF</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trivial case</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0} ⇔ T is the zero map</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0} ⇔ T is injective</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Full case</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">= W ⇔ T is surjective</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">= V ⇔ T is the zero map</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Linked by rank-nullity</td>
//       <td style="padding: 12px 15px; color: #34495e;" colspan="2">dim(Im(T)) + dim(ker(T)) = dim(V) — what survives plus what is destroyed equals the input dimension</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Image`,
// //     content: `The image (or range) of a linear transformation $T: V \\to W$ is the set of all outputs:

// // $$\\text{Im}(T) = \\{T(\\mathbf{v}) : \\mathbf{v} \\in V\\}$$

// // The image is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $W$. It contains $T(\\mathbf{0}) = \\mathbf{0}$, and if $T(\\mathbf{u})$ and $T(\\mathbf{v})$ are in the image, then so is $cT(\\mathbf{u}) + dT(\\mathbf{v}) = T(c\\mathbf{u} + d\\mathbf{v})$ — closure under both operations follows from linearity.

// // When $T(\\mathbf{x}) = A\\mathbf{x}$ for a [matrix](!/linear-algebra/matrix) $A$, the image is the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: the set of all vectors expressible as linear combinations of the columns. The [dimension](!/linear-algebra/vector-spaces/dimension) of the image equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// // The image answers the reachability question: a vector $\\mathbf{w} \\in W$ is in the image if and only if the equation $T(\\mathbf{v}) = \\mathbf{w}$ — equivalently, $A\\mathbf{x} = \\mathbf{w}$ — has a solution.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Kernel`,
// //     content: `The kernel (or null space) of $T: V \\to W$ is the set of all inputs that map to zero:

// // $$\\ker(T) = \\{\\mathbf{v} \\in V : T(\\mathbf{v}) = \\mathbf{0}\\}$$

// // The kernel is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$. It contains $\\mathbf{0}$ (since $T(\\mathbf{0}) = \\mathbf{0}$), and if $T(\\mathbf{u}) = \\mathbf{0}$ and $T(\\mathbf{v}) = \\mathbf{0}$, then $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v}) = \\mathbf{0}$, so $c\\mathbf{u} + d\\mathbf{v} \\in \\ker(T)$.

// // When $T(\\mathbf{x}) = A\\mathbf{x}$, the kernel is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: all solutions to the [homogeneous](!/linear-algebra/linear-systems/homogeneous) system $A\\mathbf{x} = \\mathbf{0}$. Its dimension is the nullity, equal to $n - \\text{rank}(A)$.

// // The kernel measures the information lost by $T$. Vectors in the kernel are collapsed to $\\mathbf{0}$ — they represent directions that the transformation annihilates. A larger kernel means more information is destroyed.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Injectivity`,
// //     content: `A linear transformation $T$ is injective (one-to-one) if different inputs always produce different outputs: $T(\\mathbf{u}) = T(\\mathbf{v})$ implies $\\mathbf{u} = \\mathbf{v}$.

// // For linear maps, injectivity has an elegant equivalent: $T$ is injective if and only if $\\ker(T) = \\{\\mathbf{0}\\}$. The proof is short. If $T(\\mathbf{u}) = T(\\mathbf{v})$, then $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v}) = \\mathbf{0}$, so $\\mathbf{u} - \\mathbf{v} \\in \\ker(T)$. If the kernel is trivial, $\\mathbf{u} - \\mathbf{v} = \\mathbf{0}$ and $\\mathbf{u} = \\mathbf{v}$.

// // For matrix transformations, injectivity is equivalent to full column rank: $\\text{rank}(A) = n$. This means every column is a pivot column, no free variables exist in $A\\mathbf{x} = \\mathbf{0}$, the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), and the [determinant](!/linear-algebra/determinants) is nonzero (in the square case).

// // Injectivity means the transformation preserves distinctness — no two different inputs are confused with each other.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Surjectivity`,
// //     content: `A linear transformation $T: V \\to W$ is surjective (onto) if $\\text{Im}(T) = W$ — every vector in the codomain is the image of some vector in the domain.

// // For matrix transformations, surjectivity is equivalent to full row rank: $\\text{rank}(A) = m$. This means every row contains a pivot, the column space is all of $\\mathbb{R}^m$, and the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has a solution for every right-hand side $\\mathbf{b}$.

// // Surjectivity means the transformation has no blind spots — every output is reachable from some input. Failure of surjectivity means the image is a proper subspace of the codomain: certain vectors in $W$ are inherently unreachable, no matter what input is chosen.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Bijectivity and Isomorphisms`,
// //     content: `A linear transformation that is both injective and surjective is bijective. A bijective linear transformation is called an isomorphism — it establishes that the domain and codomain are structurally identical as [vector spaces](!/linear-algebra/vector-spaces).

// // For a map $T: V \\to W$ between spaces of equal dimension ($\\dim(V) = \\dim(W) = n$), the three conditions collapse: injective $\\iff$ surjective $\\iff$ bijective. Checking any one of the three establishes the other two. This is because the rank-nullity theorem forces $\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = n$, and $\\dim(\\text{Im}(T)) \\leq n = \\dim(W)$. If the kernel is trivial (injective), the image has dimension $n$ and must equal all of $W$ (surjective). If the image is all of $W$ (surjective), the kernel must have dimension $0$ (injective).

// // For matrix transformations between spaces of the same dimension, bijectivity is equivalent to the matrix being square and [invertible](!/linear-algebra/matrix/inverse).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Rank-Nullity Theorem for Maps`,
// //     content: `For a linear transformation $T: V \\to W$ with $V$ finite-dimensional:

// // $$\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = \\dim(V)$$

// // The domain dimensions split between what the map preserves and what it destroys. The image captures the dimensions that survive; the kernel captures the dimensions that are annihilated.

// // For [matrix](!/linear-algebra/matrix) transformations $T(\\mathbf{x}) = A\\mathbf{x}$, this becomes $\\text{rank}(A) + \\text{nullity}(A) = n$ — the familiar [rank-nullity theorem](!/linear-algebra/matrix/rank) in concrete language.

// // The theorem constrains the interplay between injectivity and surjectivity. If $\\dim(V) > \\dim(W)$, the image can have at most $\\dim(W)$ dimensions, forcing the kernel to have at least $\\dim(V) - \\dim(W)$ dimensions — the map cannot be injective. If $\\dim(V) < \\dim(W)$, the image cannot fill all of $W$ — the map cannot be surjective.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Dimension Constraints`,
// //     content: `The rank-nullity theorem imposes hard limits on what a linear transformation can achieve.

// // $T: V \\to W$ can be injective only if $\\dim(V) \\leq \\dim(W)$. A map from a larger space to a smaller one must collapse some directions — the kernel is forced to be nontrivial.

// // $T: V \\to W$ can be surjective only if $\\dim(V) \\geq \\dim(W)$. A map from a smaller space to a larger one cannot cover all directions — the image is a proper subspace.

// // $T$ can be bijective only if $\\dim(V) = \\dim(W)$. This is necessary but not sufficient — even with equal dimensions, the map must still have full rank.

// // These constraints apply to all linear maps, not just matrix transformations. They are consequences of the rank-nullity theorem and the dimension theory of [vector spaces](!/linear-algebra/vector-spaces/dimension).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Computing the Image and Kernel`,
// //     content: `For a matrix transformation $T(\\mathbf{x}) = A\\mathbf{x}$, the image and kernel are computed by [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // The kernel is the null space of $A$: solve $A\\mathbf{x} = \\mathbf{0}$, reduce to [echelon form](!/linear-algebra/linear-systems/echelon-form), and express the solution in parametric vector form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for $\\ker(T)$.

// // The image is the column space of $A$: row reduce $A$, identify the pivot columns, and take the corresponding columns of the original matrix $A$ as a basis for $\\text{Im}(T)$.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$. Pivots in columns $1$ and $2$. The image has basis $\\{(1, 0, 1), (2, 1, 3)\\}$ — two-dimensional. The kernel has one free variable ($x_3 = t$), giving $\\ker(T) = \\text{Span}\\{(-1, -1, 1)\\}$ — one-dimensional. Check: $2 + 1 = 3 = n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Fundamental Decomposition`,
// //     content: `The rank-nullity theorem has a structural interpretation that goes beyond dimension counting. The domain $V$ decomposes as a direct sum:

// // $$V = \\ker(T) \\oplus (\\text{a complement of } \\ker(T))$$

// // The transformation $T$ kills everything in the kernel and maps the complement bijectively onto the image. Every vector $\\mathbf{v} \\in V$ splits as $\\mathbf{v} = \\mathbf{v}_k + \\mathbf{v}_c$ where $\\mathbf{v}_k \\in \\ker(T)$ and $\\mathbf{v}_c$ is in the complement. Then $T(\\mathbf{v}) = T(\\mathbf{v}_c)$, and the restriction of $T$ to the complement is a bijection onto $\\text{Im}(T)$.

// // For matrix transformations, the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces) provide the natural complement: the row space of $A$ is the orthogonal complement of the null space in $\\mathbb{R}^n$, and $A$ maps the row space bijectively onto the column space. The null-space component is destroyed; the row-space component survives intact.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: Image and Kernel Side by Side`,
// //     content: `The whole page revolves around a single duality: the image lives in the codomain and records what T reaches, while the kernel lives in the domain and records what T destroys. Every concept introduced — injectivity, surjectivity, bijectivity, rank-nullity, dimension constraints, the fundamental decomposition — is a relation between these two subspaces. The table below sets them side by side across every attribute the page has touched, so the symmetry and the link supplied by rank-nullity are visible at a glance.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj7 comparison, obj10 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Image`,
//     content: `The image (or range) of a linear transformation $T: V \\to W$ is the set of all outputs:

// @academic[formula_callout:Image Definition
// $$\\text{Im}(T) = \\{T(\\mathbf{v}) : \\mathbf{v} \\in V\\} \\subseteq W$$
// /linear-algebra/formulas#image_definition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The image is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $W$. It contains $T(\\mathbf{0}) = \\mathbf{0}$, and if $T(\\mathbf{u})$ and $T(\\mathbf{v})$ are in the image, then so is $cT(\\mathbf{u}) + dT(\\mathbf{v}) = T(c\\mathbf{u} + d\\mathbf{v})$ — closure under both operations follows from linearity.

// When $T(\\mathbf{x}) = A\\mathbf{x}$ for a [matrix](!/linear-algebra/matrix) $A$, the image is the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: the set of all vectors expressible as linear combinations of the columns. The [dimension](!/linear-algebra/vector-spaces/dimension) of the image equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// The image answers the reachability question: a vector $\\mathbf{w} \\in W$ is in the image if and only if the equation $T(\\mathbf{v}) = \\mathbf{w}$ — equivalently, $A\\mathbf{x} = \\mathbf{w}$ — has a solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Kernel`,
//     content: `The kernel (or null space) of $T: V \\to W$ is the set of all inputs that map to zero:

// @academic[formula_callout:Kernel Definition
// $$\\ker(T) = \\{\\mathbf{v} \\in V : T(\\mathbf{v}) = \\mathbf{0}\\} \\subseteq V$$
// /linear-algebra/formulas#kernel_definition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The kernel is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$. It contains $\\mathbf{0}$ (since $T(\\mathbf{0}) = \\mathbf{0}$), and if $T(\\mathbf{u}) = \\mathbf{0}$ and $T(\\mathbf{v}) = \\mathbf{0}$, then $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v}) = \\mathbf{0}$, so $c\\mathbf{u} + d\\mathbf{v} \\in \\ker(T)$.

// When $T(\\mathbf{x}) = A\\mathbf{x}$, the kernel is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: all solutions to the [homogeneous](!/linear-algebra/linear-systems/homogeneous) system $A\\mathbf{x} = \\mathbf{0}$. Its dimension is the nullity, equal to $n - \\text{rank}(A)$.

// The kernel measures the information lost by $T$. Vectors in the kernel are collapsed to $\\mathbf{0}$ — they represent directions that the transformation annihilates. A larger kernel means more information is destroyed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Injectivity`,
//     content: `A linear transformation $T$ is injective (one-to-one) if different inputs always produce different outputs: $T(\\mathbf{u}) = T(\\mathbf{v})$ implies $\\mathbf{u} = \\mathbf{v}$.

// For linear maps, injectivity has an elegant equivalent:

// @academic[formula_callout:Injectivity Kernel Criterion
// $$T \\text{ injective} \\iff \\ker(T) = \\{\\mathbf{0}\\}$$
// /linear-algebra/formulas#injectivity_kernel_criterion]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The proof is short. If $T(\\mathbf{u}) = T(\\mathbf{v})$, then $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v}) = \\mathbf{0}$, so $\\mathbf{u} - \\mathbf{v} \\in \\ker(T)$. If the kernel is trivial, $\\mathbf{u} - \\mathbf{v} = \\mathbf{0}$ and $\\mathbf{u} = \\mathbf{v}$.

// For matrix transformations, injectivity is equivalent to full column rank: $\\text{rank}(A) = n$. This means every column is a pivot column, no free variables exist in $A\\mathbf{x} = \\mathbf{0}$, the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), and the [determinant](!/linear-algebra/determinants) is nonzero (in the square case).

// Injectivity means the transformation preserves distinctness — no two different inputs are confused with each other.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Surjectivity`,
//     content: `A linear transformation $T: V \\to W$ is surjective (onto) if $\\text{Im}(T) = W$ — every vector in the codomain is the image of some vector in the domain.

// For matrix transformations, surjectivity is equivalent to full row rank: $\\text{rank}(A) = m$. This means every row contains a pivot, the column space is all of $\\mathbb{R}^m$, and the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has a solution for every right-hand side $\\mathbf{b}$.

// Surjectivity means the transformation has no blind spots — every output is reachable from some input. Failure of surjectivity means the image is a proper subspace of the codomain: certain vectors in $W$ are inherently unreachable, no matter what input is chosen.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Bijectivity and Isomorphisms`,
//     content: `A linear transformation that is both injective and surjective is bijective. A bijective linear transformation is called an isomorphism — it establishes that the domain and codomain are structurally identical as [vector spaces](!/linear-algebra/vector-spaces).

// For a map $T: V \\to W$ between spaces of equal dimension, the three conditions collapse:

// @academic[formula_callout:Bijectivity Equal Dim Case
// $$\\dim V = \\dim W \\Rightarrow \\bigl(T \\text{ injective} \\iff T \\text{ surjective} \\iff T \\text{ bijective}\\bigr)$$
// /linear-algebra/formulas#bijectivity_equal_dim_case]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Checking any one of the three establishes the other two. This is because the rank-nullity theorem forces $\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = n$ (where $n = \\dim(V) = \\dim(W)$), and $\\dim(\\text{Im}(T)) \\leq n$. If the kernel is trivial (injective), the image has dimension $n$ and must equal all of $W$ (surjective). If the image is all of $W$ (surjective), the kernel must have dimension $0$ (injective).

// For matrix transformations between spaces of the same dimension, bijectivity is equivalent to the matrix being square and [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Rank-Nullity Theorem for Maps`,
//     content: `For a linear transformation $T: V \\to W$ with $V$ finite-dimensional:

// @academic[formula_callout:Rank-Nullity for Maps
// $$\\dim\\text{Im}(T) + \\dim\\ker(T) = \\dim V$$
// /linear-algebra/formulas#rank_nullity_for_maps]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The domain dimensions split between what the map preserves and what it destroys. The image captures the dimensions that survive; the kernel captures the dimensions that are annihilated.

// For [matrix](!/linear-algebra/matrix) transformations $T(\\mathbf{x}) = A\\mathbf{x}$, this becomes $\\text{rank}(A) + \\text{nullity}(A) = n$ — the familiar [rank-nullity theorem](!/linear-algebra/matrix/rank) in concrete language.

// The theorem constrains the interplay between injectivity and surjectivity. If $\\dim(V) > \\dim(W)$, the image can have at most $\\dim(W)$ dimensions, forcing the kernel to have at least $\\dim(V) - \\dim(W)$ dimensions — the map cannot be injective. If $\\dim(V) < \\dim(W)$, the image cannot fill all of $W$ — the map cannot be surjective.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Dimension Constraints`,
//     content: `The rank-nullity theorem imposes hard limits on what a linear transformation can achieve.

// $T: V \\to W$ can be injective only if $\\dim(V) \\leq \\dim(W)$. A map from a larger space to a smaller one must collapse some directions — the kernel is forced to be nontrivial.

// $T: V \\to W$ can be surjective only if $\\dim(V) \\geq \\dim(W)$. A map from a smaller space to a larger one cannot cover all directions — the image is a proper subspace.

// $T$ can be bijective only if $\\dim(V) = \\dim(W)$. This is necessary but not sufficient — even with equal dimensions, the map must still have full rank.

// These constraints apply to all linear maps, not just matrix transformations. They are consequences of the rank-nullity theorem and the dimension theory of [vector spaces](!/linear-algebra/vector-spaces/dimension).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Computing the Image and Kernel`,
//     content: `For a matrix transformation $T(\\mathbf{x}) = A\\mathbf{x}$, the image and kernel are computed by [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// The kernel is the null space of $A$: solve $A\\mathbf{x} = \\mathbf{0}$, reduce to [echelon form](!/linear-algebra/linear-systems/echelon-form), and express the solution in parametric vector form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for $\\ker(T)$.

// The image is the column space of $A$: row reduce $A$, identify the pivot columns, and take the corresponding columns of the original matrix $A$ as a basis for $\\text{Im}(T)$.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$. Pivots in columns $1$ and $2$. The image has basis $\\{(1, 0, 1), (2, 1, 3)\\}$ — two-dimensional. The kernel has one free variable ($x_3 = t$), giving $\\ker(T) = \\text{Span}\\{(-1, -1, 1)\\}$ — one-dimensional. Check: $2 + 1 = 3 = n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Fundamental Decomposition`,
//     content: `The rank-nullity theorem has a structural interpretation that goes beyond dimension counting. The domain $V$ decomposes as a direct sum:

// $$V = \\ker(T) \\oplus (\\text{a complement of } \\ker(T))$$

// The transformation $T$ kills everything in the kernel and maps the complement bijectively onto the image. Every vector $\\mathbf{v} \\in V$ splits as $\\mathbf{v} = \\mathbf{v}_k + \\mathbf{v}_c$ where $\\mathbf{v}_k \\in \\ker(T)$ and $\\mathbf{v}_c$ is in the complement. Then $T(\\mathbf{v}) = T(\\mathbf{v}_c)$, and the restriction of $T$ to the complement is a bijection onto $\\text{Im}(T)$.

// For matrix transformations, the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces) provide the natural complement: the row space of $A$ is the orthogonal complement of the null space in $\\mathbb{R}^n$, and $A$ maps the row space bijectively onto the column space. The null-space component is destroyed; the row-space component survives intact.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Image and Kernel Side by Side`,
//     content: `The whole page revolves around a single duality: the image lives in the codomain and records what T reaches, while the kernel lives in the domain and records what T destroys. Every concept introduced — injectivity, surjectivity, bijectivity, rank-nullity, dimension constraints, the fundamental decomposition — is a relation between these two subspaces. The table below sets them side by side across every attribute the page has touched, so the symmetry and the link supplied by rank-nullity are visible at a glance.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   title: `What a Transformation Hits and What It Kills`,
//   content: `Every linear transformation partitions its domain into two complementary pieces: the kernel, consisting of everything that maps to zero, and a complement that maps bijectively onto the image. The dimensions of the kernel and image are locked together by the rank-nullity theorem, and their relationship determines whether the transformation is injective, surjective, or neither.`,
// }



// const faqQuestions = {
//   obj1: {
//     question: "What is the image of a linear transformation?",
//     answer: "The image (or range) of T is the set of all outputs: Im(T) = {T(v) : v ∈ V}. It is a subspace of the codomain. For matrix transformations, the image is the column space of A. Its dimension equals the rank of A, and a vector w is in the image if and only if Ax = w has a solution.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the kernel of a linear transformation?",
//     answer: "The kernel of T is the set of all inputs that map to zero: ker(T) = {v ∈ V : T(v) = 0}. It is a subspace of the domain. For matrix transformations, the kernel is the null space of A. Its dimension (the nullity) equals n minus the rank.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you determine if a linear transformation is injective?",
//     answer: "A linear transformation is injective (one-to-one) if and only if its kernel is trivial: ker(T) = {0}. For matrix transformations, this is equivalent to full column rank, linearly independent columns, no free variables, and (for square matrices) nonzero determinant.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is the rank-nullity theorem?",
//     answer: "The rank-nullity theorem states that dim(Im(T)) + dim(ker(T)) = dim(V) for any linear transformation T: V → W. The domain dimensions split between what the map preserves (the image) and what it destroys (the kernel). For matrices, rank + nullity = n.",
//     sectionId: "6"
//   },
//   obj5: {
//     question: "When is a linear transformation an isomorphism?",
//     answer: "A linear transformation is an isomorphism when it is both injective and surjective (bijective). For maps between spaces of equal dimension, any one of the three conditions implies the other two. For matrix transformations, this is equivalent to the matrix being square and invertible.",
//     sectionId: "5"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Image and Kernel of Linear Transformations",
//     "description": "Image and kernel of linear transformations: definitions, injectivity, surjectivity, isomorphisms, rank-nullity theorem, dimension constraints, computation, and fundamental decomposition.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations/image-kernel",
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
//       "name": "Image and Kernel"
//     },
//     "teaches": [
//       "Image (range) as column space of a matrix",
//       "Kernel (null space) as solution set of Ax = 0",
//       "Injectivity via trivial kernel",
//       "Surjectivity via full row rank",
//       "Isomorphisms and bijectivity",
//       "Rank-nullity theorem for linear maps",
//       "Dimension constraints on injectivity and surjectivity",
//       "Fundamental decomposition of the domain"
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
//         "name": "Transformations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Image and Kernel",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations/image-kernel"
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
//     obj4Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Image & Kernel: Injectivity and Surjectivity | Learn Math Class",
//       description: "Image and kernel of linear transformations: definitions, injectivity, surjectivity, isomorphisms, rank-nullity theorem, dimension constraints, computation, and fundamental decomposition.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations/image-kernel",
//       name: "Image and Kernel of Linear Transformations"
//     },
//   }
// }
//    }

// export default function ImageKernelPage({seoData, sectionsContent, introContent, obj4Table, obj7Table, summaryTable, faqQuestions, schemas}) {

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
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Image and Kernel of Linear Transformation</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj7 comparison, obj10 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import DimensionLedger from '@/app/components/infographics/linear-algebra/DimensionLedger'
import FourSubspaceMap from '@/app/components/infographics/linear-algebra/FourSubspaceMap'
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
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import kernelImageDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/kernel-image/kernelImageDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laTransformNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-transformations'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The image and the kernel of a linear transformation, side by side. The page defines both, links the kernel to injectivity and the image to surjectivity, covers isomorphisms, the rank-nullity theorem for maps and its dimension constraints, and shows how to compute both from a matrix.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="32" rx="12" ry="20" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.1"/><ellipse cx="60" cy="32" rx="12" ry="20" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.1"/><ellipse cx="20" cy="40" rx="6" ry="7" fill="#FAC775" stroke="#854F0B" stroke-width="0.9"/><text x="20" y="42" font-family="Georgia,serif" font-size="5.5" fill="#042C53" text-anchor="middle">ker</text><circle cx="60" cy="40" r="2.2" fill="#854F0B"/><text x="60" y="47" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">0</text><path d="M26 40 Q40 46 58 40" fill="none" stroke="#185FA5" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="60" cy="24" rx="7" ry="8" fill="#E9F3DD" stroke="#27500A" stroke-width="0.9"/><text x="60" y="26" font-family="Georgia,serif" font-size="5.5" fill="#042C53" text-anchor="middle">im</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">kernel and image</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Dimension Constraints"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Dimension relation","features":[{"id":"c1","name":"Injective possible?","type":"verdict"},{"id":"c2","name":"Surjective possible?","type":"verdict"},{"id":"c3","name":"Bijective possible?","type":"verdict"},{"id":"c4","name":"Forced consequence","type":"text"}],"items":[{"id":"r1","name":"dim(V) < dim(W)","values":{"c1":"yes","c2":"no","c3":"no","c4":"image is a proper subspace of W"}},{"id":"r2","name":"dim(V) = dim(W)","values":{"c1":"yes","c2":"yes","c3":"yes","c4":"injective ⇔ surjective ⇔ bijective (one check establishes all three)"}},{"id":"r3","name":"dim(V) > dim(W)","values":{"c1":"no","c2":"yes","c3":"no","c4":"kernel forced to have dim ≥ dim(V) − dim(W)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Surjectivity"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equivalent condition","features":[{"id":"c1","name":"Injectivity (one-to-one)","type":"text"},{"id":"c2","name":"Surjectivity (onto)","type":"text"}],"items":[{"id":"r1","name":"Map-level definition","values":{"c1":"T(u) = T(v) ⇒ u = v","c2":"every w ∈ W is the image of some v"}},{"id":"r2","name":"Kernel / image","values":{"c1":"ker(T) = {0}","c2":"Im(T) = W"}},{"id":"r3","name":"Rank condition","values":{"c1":"rank(A) = n (full column rank)","c2":"rank(A) = m (full row rank)"}},{"id":"r4","name":"Columns / rows of A","values":{"c1":"columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)","c2":"columns span ℝᵐ (column space = ℝᵐ)"}},{"id":"r5","name":"System Ax = b behavior","values":{"c1":"at most one solution for every b","c2":"at least one solution for every b"}},{"id":"r6","name":"Echelon-form trait","values":{"c1":"no free variables in Ax = 0","c2":"every row contains a pivot"}},{"id":"r7","name":"Determinant (square A only)","values":{"c1":"det(A) ≠ 0","c2":"det(A) ≠ 0 (collapses to the same test)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the kernel and image of a linear transformation", href: "/linear-algebra/transformations/methods/kernel-and-image", desc: "Row reduce the matrix once: the kernel comes from the free variables, the image from the pivot columns of $A$.", level: "composite", here: "#8" },
    ] },
    { title: "More linear transformation methods", items: [
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite" },
      { skill: "Check if a transformation is linear", href: "/linear-algebra/transformations/methods/linearity-check", desc: "Test $T(c\\mathbf{u} + \\mathbf{v}) = cT(\\mathbf{u}) + T(\\mathbf{v})$ with general vectors; one failing example disproves it.", level: "composite" },
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations/image-kernel')
const keyWords = [
  "image linear transformation",
  "kernel linear transformation",
  "null space column space",
  "rank-nullity theorem",
  "injective linear map",
  "surjective linear map",
  "isomorphism linear algebra",
  "kernel null space",
  "image range transformation",
  "one-to-one onto linear",
  "dimension constraints transformations",
  "computing image kernel",
  "fundamental decomposition",
  "bijective linear transformation"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — comparison: injectivity vs surjectivity equivalence chains
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Equivalent condition</th>
      <th style="${tableHeaders.comparison}">Injectivity (one-to-one)</th>
      <th style="${tableHeaders.comparison}">Surjectivity (onto)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Map-level definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(u) = T(v) ⇒ u = v</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every w ∈ W is the image of some v</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Kernel / image</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ker(T) = {0}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Im(T) = W</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n (full column rank)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = m (full row rank)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Columns / rows of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">linearly independent</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns span ℝᵐ (column space = ℝᵐ)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System Ax = b behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at most one solution for every b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at least one solution for every b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Echelon-form trait</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no free variables in Ax = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every row contains a pivot</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Determinant (square A only)</td>
      <td style="padding: 12px 15px; color: #34495e;">det(A) ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">det(A) ≠ 0 (collapses to the same test)</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison: dimension relations × possibility of inj./surj./bij.
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Dimension relation</th>
      <th style="${tableHeaders.comparison} text-align: center;">Injective possible?</th>
      <th style="${tableHeaders.comparison} text-align: center;">Surjective possible?</th>
      <th style="${tableHeaders.comparison} text-align: center;">Bijective possible?</th>
      <th style="${tableHeaders.comparison}">Forced consequence</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(V) &lt; dim(W)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">image is a proper subspace of W</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dim(V) = dim(W)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">injective ⇔ surjective ⇔ bijective (one check establishes all three)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">dim(V) &gt; dim(W)</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #34495e;">kernel forced to have dim ≥ dim(V) − dim(W)</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: image vs kernel side-by-side
// obj10 — the two subspaces, paired attribute by attribute
const imageKernelPairs = {
  kicker: 'Transformations \u00B7 image and kernel',
  title: 'Image and kernel, side by side',
  tallyLabel: 'attributes',
  intro: 'Two subspaces that live in different spaces and answer opposite questions. Every line below states the same attribute for both, and reading them in pairs is what makes the symmetry \u2014 and where it breaks \u2014 visible.',
  footnote: 'The pairing is not decorative: rank-nullity ties the two dimensions together, so the subspaces are not independent objects that happen to be worth comparing. Every direction of the domain is accounted for exactly once \u2014 either it survives into the image or it collapses into the kernel.',
  groups: [
    {
      heading: 'What each one is',
      identities: [
        {
          name: 'Definition',
          anchor: '#1',
          formula: '$\\operatorname{im}(T) = \\{T(\\mathbf{v})\\}$ vs $\\ker(T) = \\{\\mathbf{v} : T(\\mathbf{v}) = \\mathbf{0}\\}$',
          condition: 'outputs produced vs inputs destroyed',
          key: true,
          note: 'The image collects what comes out; the kernel collects what goes in and vanishes. Both are subspaces rather than arbitrary sets \u2014 which is what makes dimension the right way to measure them.',
        },
        {
          name: 'Where it lives',
          anchor: '#1',
          formula: '$\\operatorname{im}(T) \\subseteq W$, $\\ker(T) \\subseteq V$',
          condition: 'codomain vs domain',
          strict: true,
          note: 'They sit in different spaces, so they cannot be compared directly, intersected, or added. This is the asymmetry the side-by-side layout most easily hides \u2014 the two columns are not two views of one object.',
        },
        {
          name: 'Matrix counterpart',
          anchor: '#8',
          formula: '$\\operatorname{Col}(A)$ vs $\\operatorname{Null}(A)$',
          condition: 'for $T(\\mathbf{x}) = A\\mathbf{x}$',
          note: 'The [column space and null space](!/linear-algebra/vector-spaces/fundamental-spaces) under different names. Everything on this page is therefore computable by row reduction, and the abstract statement and the matrix statement never diverge.',
        },
      ],
    },
    {
      heading: 'How each is computed and measured',
      identities: [
        {
          name: 'Dimension',
          anchor: '#6',
          formula: '$\\operatorname{rank}(A)$ vs $n - \\operatorname{rank}(A)$',
          condition: 'summing to $n = \\dim V$',
          key: true,
          note: 'Rank-nullity. The two dimensions are not independently chosen \u2014 fixing one fixes the other, because every dimension of the domain either survives or collapses. Note the sum is $\\dim V$, not $\\dim W$: the theorem is about the domain.',
        },
        {
          name: 'How to compute it',
          anchor: '#8',
          formula: 'pivot columns of the **original** $A$ vs RREF parametric solution',
          condition: 'both from one reduction',
          strict: true,
          note: 'The image basis is taken from $A$ itself \u2014 row operations change the column space \u2014 while the kernel basis comes from the reduced form. Opposite rules from the same computation, and the pair most often confused.',
        },
      ],
    },
    {
      heading: 'What the extreme cases mean',
      identities: [
        {
          name: 'Trivial',
          anchor: '#3',
          formula: '$\\operatorname{im}(T) = \\{\\mathbf{0}\\}$ vs $\\ker(T) = \\{\\mathbf{0}\\}$',
          condition: '$T$ is the zero map vs $T$ is injective',
          note: 'Here the symmetry breaks hardest. A trivial image means the map does nothing at all; a trivial kernel means it loses nothing \u2014 the strongest possible statement in the other direction. Same word, opposite significance.',
        },
        {
          name: 'Full',
          anchor: '#4',
          formula: '$\\operatorname{im}(T) = W$ vs $\\ker(T) = V$',
          condition: '$T$ is surjective vs $T$ is the zero map',
          note: 'And again reversed. A full image is surjectivity, the ideal end; a full kernel is the zero map, the degenerate end. Read with the row above, each column runs from degenerate to ideal, but in opposite directions.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Image`,
//     content: `The image (or range) of a linear transformation $T: V \\to W$ is the set of all outputs:

// $$\\text{Im}(T) = \\{T(\\mathbf{v}) : \\mathbf{v} \\in V\\}$$

// The image is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $W$. It contains $T(\\mathbf{0}) = \\mathbf{0}$, and if $T(\\mathbf{u})$ and $T(\\mathbf{v})$ are in the image, then so is $cT(\\mathbf{u}) + dT(\\mathbf{v}) = T(c\\mathbf{u} + d\\mathbf{v})$ — closure under both operations follows from linearity.

// When $T(\\mathbf{x}) = A\\mathbf{x}$ for a [matrix](!/linear-algebra/matrix) $A$, the image is the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: the set of all vectors expressible as linear combinations of the columns. The [dimension](!/linear-algebra/vector-spaces/dimension) of the image equals the [rank](!/linear-algebra/matrix/rank) of $A$.

// The image answers the reachability question: a vector $\\mathbf{w} \\in W$ is in the image if and only if the equation $T(\\mathbf{v}) = \\mathbf{w}$ — equivalently, $A\\mathbf{x} = \\mathbf{w}$ — has a solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Kernel`,
//     content: `The kernel (or null space) of $T: V \\to W$ is the set of all inputs that map to zero:

// $$\\ker(T) = \\{\\mathbf{v} \\in V : T(\\mathbf{v}) = \\mathbf{0}\\}$$

// The kernel is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $V$. It contains $\\mathbf{0}$ (since $T(\\mathbf{0}) = \\mathbf{0}$), and if $T(\\mathbf{u}) = \\mathbf{0}$ and $T(\\mathbf{v}) = \\mathbf{0}$, then $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v}) = \\mathbf{0}$, so $c\\mathbf{u} + d\\mathbf{v} \\in \\ker(T)$.

// When $T(\\mathbf{x}) = A\\mathbf{x}$, the kernel is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: all solutions to the [homogeneous](!/linear-algebra/linear-systems/homogeneous) system $A\\mathbf{x} = \\mathbf{0}$. Its dimension is the nullity, equal to $n - \\text{rank}(A)$.

// The kernel measures the information lost by $T$. Vectors in the kernel are collapsed to $\\mathbf{0}$ — they represent directions that the transformation annihilates. A larger kernel means more information is destroyed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Injectivity`,
//     content: `A linear transformation $T$ is injective (one-to-one) if different inputs always produce different outputs: $T(\\mathbf{u}) = T(\\mathbf{v})$ implies $\\mathbf{u} = \\mathbf{v}$.

// For linear maps, injectivity has an elegant equivalent: $T$ is injective if and only if $\\ker(T) = \\{\\mathbf{0}\\}$. The proof is short. If $T(\\mathbf{u}) = T(\\mathbf{v})$, then $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v}) = \\mathbf{0}$, so $\\mathbf{u} - \\mathbf{v} \\in \\ker(T)$. If the kernel is trivial, $\\mathbf{u} - \\mathbf{v} = \\mathbf{0}$ and $\\mathbf{u} = \\mathbf{v}$.

// For matrix transformations, injectivity is equivalent to full column rank: $\\text{rank}(A) = n$. This means every column is a pivot column, no free variables exist in $A\\mathbf{x} = \\mathbf{0}$, the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), and the [determinant](!/linear-algebra/determinants) is nonzero (in the square case).

// Injectivity means the transformation preserves distinctness — no two different inputs are confused with each other.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Surjectivity`,
//     content: `A linear transformation $T: V \\to W$ is surjective (onto) if $\\text{Im}(T) = W$ — every vector in the codomain is the image of some vector in the domain.

// For matrix transformations, surjectivity is equivalent to full row rank: $\\text{rank}(A) = m$. This means every row contains a pivot, the column space is all of $\\mathbb{R}^m$, and the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has a solution for every right-hand side $\\mathbf{b}$.

// Surjectivity means the transformation has no blind spots — every output is reachable from some input. Failure of surjectivity means the image is a proper subspace of the codomain: certain vectors in $W$ are inherently unreachable, no matter what input is chosen.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Bijectivity and Isomorphisms`,
//     content: `A linear transformation that is both injective and surjective is bijective. A bijective linear transformation is called an isomorphism — it establishes that the domain and codomain are structurally identical as [vector spaces](!/linear-algebra/vector-spaces).

// For a map $T: V \\to W$ between spaces of equal dimension ($\\dim(V) = \\dim(W) = n$), the three conditions collapse: injective $\\iff$ surjective $\\iff$ bijective. Checking any one of the three establishes the other two. This is because the rank-nullity theorem forces $\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = n$, and $\\dim(\\text{Im}(T)) \\leq n = \\dim(W)$. If the kernel is trivial (injective), the image has dimension $n$ and must equal all of $W$ (surjective). If the image is all of $W$ (surjective), the kernel must have dimension $0$ (injective).

// For matrix transformations between spaces of the same dimension, bijectivity is equivalent to the matrix being square and [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Rank-Nullity Theorem for Maps`,
//     content: `For a linear transformation $T: V \\to W$ with $V$ finite-dimensional:

// $$\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = \\dim(V)$$

// The domain dimensions split between what the map preserves and what it destroys. The image captures the dimensions that survive; the kernel captures the dimensions that are annihilated.

// For [matrix](!/linear-algebra/matrix) transformations $T(\\mathbf{x}) = A\\mathbf{x}$, this becomes $\\text{rank}(A) + \\text{nullity}(A) = n$ — the familiar [rank-nullity theorem](!/linear-algebra/matrix/rank) in concrete language.

// The theorem constrains the interplay between injectivity and surjectivity. If $\\dim(V) > \\dim(W)$, the image can have at most $\\dim(W)$ dimensions, forcing the kernel to have at least $\\dim(V) - \\dim(W)$ dimensions — the map cannot be injective. If $\\dim(V) < \\dim(W)$, the image cannot fill all of $W$ — the map cannot be surjective.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Dimension Constraints`,
//     content: `The rank-nullity theorem imposes hard limits on what a linear transformation can achieve.

// $T: V \\to W$ can be injective only if $\\dim(V) \\leq \\dim(W)$. A map from a larger space to a smaller one must collapse some directions — the kernel is forced to be nontrivial.

// $T: V \\to W$ can be surjective only if $\\dim(V) \\geq \\dim(W)$. A map from a smaller space to a larger one cannot cover all directions — the image is a proper subspace.

// $T$ can be bijective only if $\\dim(V) = \\dim(W)$. This is necessary but not sufficient — even with equal dimensions, the map must still have full rank.

// These constraints apply to all linear maps, not just matrix transformations. They are consequences of the rank-nullity theorem and the dimension theory of [vector spaces](!/linear-algebra/vector-spaces/dimension).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Computing the Image and Kernel`,
//     content: `For a matrix transformation $T(\\mathbf{x}) = A\\mathbf{x}$, the image and kernel are computed by [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// The kernel is the null space of $A$: solve $A\\mathbf{x} = \\mathbf{0}$, reduce to [echelon form](!/linear-algebra/linear-systems/echelon-form), and express the solution in parametric vector form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for $\\ker(T)$.

// The image is the column space of $A$: row reduce $A$, identify the pivot columns, and take the corresponding columns of the original matrix $A$ as a basis for $\\text{Im}(T)$.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$. Pivots in columns $1$ and $2$. The image has basis $\\{(1, 0, 1), (2, 1, 3)\\}$ — two-dimensional. The kernel has one free variable ($x_3 = t$), giving $\\ker(T) = \\text{Span}\\{(-1, -1, 1)\\}$ — one-dimensional. Check: $2 + 1 = 3 = n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Fundamental Decomposition`,
//     content: `The rank-nullity theorem has a structural interpretation that goes beyond dimension counting. The domain $V$ decomposes as a direct sum:

// $$V = \\ker(T) \\oplus (\\text{a complement of } \\ker(T))$$

// The transformation $T$ kills everything in the kernel and maps the complement bijectively onto the image. Every vector $\\mathbf{v} \\in V$ splits as $\\mathbf{v} = \\mathbf{v}_k + \\mathbf{v}_c$ where $\\mathbf{v}_k \\in \\ker(T)$ and $\\mathbf{v}_c$ is in the complement. Then $T(\\mathbf{v}) = T(\\mathbf{v}_c)$, and the restriction of $T$ to the complement is a bijection onto $\\text{Im}(T)$.

// For matrix transformations, the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces) provide the natural complement: the row space of $A$ is the orthogonal complement of the null space in $\\mathbb{R}^n$, and $A$ maps the row space bijectively onto the column space. The null-space component is destroyed; the row-space component survives intact.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: Image and Kernel Side by Side`,
//     content: `The whole page revolves around a single duality: the image lives in the codomain and records what T reaches, while the kernel lives in the domain and records what T destroys. Every concept introduced — injectivity, surjectivity, bijectivity, rank-nullity, dimension constraints, the fundamental decomposition — is a relation between these two subspaces. The table below sets them side by side across every attribute the page has touched, so the symmetry and the link supplied by rank-nullity are visible at a glance.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj7 comparison, obj10 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "The Image") — template A, definition
// last. Running instance: the projection T(x, y) = (x, 0), whose outputs fill
// only the horizontal axis. Old obj1 text is kept in sectionsContent.obj1,
// unused; its formula box with link, theorem box, three passages and the image
// demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciOutTable = ciTableOpen(['input (x, y)', 'output T(x, y) = (x, 0)']) +
  ciRow(['(1, 2)', '(1, 0)']) +
  ciRow(['(−3, 5)', '(−3, 0)'], { shade: true }) +
  ciRow(['(0, 4)', '(0, 0)']) +
  ciRow(['(2.5, −1)', '(2.5, 0)'], { shade: true }) +
  ciRow(['any input at all', 'second coordinate always 0'], { last: true, color: '#2563EB', cols: [1] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Image`,
    content: `The image (or range) of a linear transformation $T: V \\to W$ is the set of all outputs:

@academic[formula_callout:Image Definition
$$\\text{Im}(T) = \\{T(\\mathbf{v}) : \\mathbf{v} \\in V\\} \\subseteq W$$
/linear-algebra/formulas#image_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@



It contains $T(\\mathbf{0}) = \\mathbf{0}$, and if $T(\\mathbf{u})$ and $T(\\mathbf{v})$ are in the image, then so is $cT(\\mathbf{u}) + dT(\\mathbf{v}) = T(c\\mathbf{u} + d\\mathbf{v})$ — [closure under both operations follows from linearity](https://linearalgebranotes.com/maps/image#rule-subspace).

When $T(\\mathbf{x}) = A\\mathbf{x}$ for a [matrix](!/linear-algebra/matrix) $A$, the image is the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: the set of all vectors expressible as linear combinations of the columns. The [dimension](!/linear-algebra/vector-spaces/dimension) of the image equals the [rank](!/linear-algebra/matrix/rank) of $A$.

The image answers the reachability question: a vector $\\mathbf{w} \\in W$ is in the image if and only if the equation $T(\\mathbf{v}) = \\mathbf{w}$ — equivalently, $A\\mathbf{x} = \\mathbf{w}$ — has a solution.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Kernel`,
    content: `The kernel (or null space) of $T: V \\to W$ is the set of all inputs that map to zero:

@academic[formula_callout:Kernel Definition
$$\\ker(T) = \\{\\mathbf{v} \\in V : T(\\mathbf{v}) = \\mathbf{0}\\} \\subseteq V$$
/linear-algebra/formulas#kernel_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

`,
    contentAfterRule1: `

It contains $\\mathbf{0}$ (since $T(\\mathbf{0}) = \\mathbf{0}$), and if $T(\\mathbf{u}) = \\mathbf{0}$ and $T(\\mathbf{v}) = \\mathbf{0}$, then $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v}) = \\mathbf{0}$, so $c\\mathbf{u} + d\\mathbf{v} \\in \\ker(T)$.

When $T(\\mathbf{x}) = A\\mathbf{x}$, the kernel is the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: all solutions to the [homogeneous](!/linear-algebra/linear-systems/homogeneous) system $A\\mathbf{x} = \\mathbf{0}$. [Its dimension is the nullity](https://calculatematrix.com/matrix-calculators/nullspace#rank-nullity), equal to $n - \\text{rank}(A)$.

@academic[pitfall,aside:true,width:35%:Placing the kernel in the codomain
Reading the kernel as the zero output gives $\\ker(T) = \\{(0, 0)\\}$ for $T(x, y, z) = (x, y)$, so $T$ looks injective. The kernel is a set of inputs in $\\mathbb{R}^3$: solving $T(\\mathbf{v}) = \\mathbf{0}$ gives the line $\\text{Span}\\{(0, 0, 1)\\}$.
[Read more](!#pitfall-placing-the-kernel-in-the-codomain)]@

The kernel measures the information lost by $T$. Vectors in the kernel are collapsed to $\\mathbf{0}$ — they represent directions that the transformation annihilates. A larger kernel means more information is destroyed.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Kernel and Image Notation`,
    lead: `A lowercase German survivor next to a capitalized rival with a double life, the colon that declares a map, and the dictionary between map-speak and matrix-speak.`,
    inherited: `$\\to$ and $\\mapsto$ — [the four-subspace notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation); bold vectors — [vector notation](!/linear-algebra/vectors/basic-operations#notation).`,
    entries: [
      {
        id: 'ker-im-marks',
        tex: `$\\ker(T)$ · $\\text{Im}(T)$`,
        read: `The kernel and image of T`,
        means: `Both defined above — the notational quirk is the mismatched capitalization, faithfully mirroring the literature: lowercase $\\ker$, from the German **Kern** of Emmy Noether's school, against a usually-capitalized $\\text{Im}$.`,
        cases: `The capital on $\\text{Im}$ is mostly habit, and the lowercase $\\operatorname{im}$ is the safer form: $\\text{Im}$ has a double life — $\\text{Im}(z)$ is the [imaginary part](!/complex-numbers/algebraic-form) of a complex number, and in complex vector spaces both readings can occur in one paragraph.`,
        alsoWritten: `$\\operatorname{im}(T)$, $\\operatorname{ran}(T)$, or the word “range” — with range itself ambiguous, as the $R(A)$ wars at the [four subspaces](!/linear-algebra/vector-spaces/fundamental-spaces#notation) attest.`,
        confusedWith: `Each other's habitat. $\\ker(T) \\subseteq V$ lives in the **domain**, $\\text{Im}(T) \\subseteq W$ in the **codomain** — swapping the homes is the commonest conceptual slip the notation guards against.`,
      },
      {
        id: 'map-signature',
        tex: `$T: V \\to W$`,
        read: `T, from V to W`,
        means: `The signature: colon binds the name to its spaces, the arrow points from domain to codomain. It declares **where** the map operates before any formula says **what** it does.`,
        cases: `Linear maps inherit a matrix privilege: $T\\mathbf{v}$ without parentheses, written like the product $A\\mathbf{x}$ it secretly is. General functions keep their parentheses; linearity is what licenses the juxtaposition.`,
        alsoWritten: `$V \\xrightarrow{\\;T\\;} W$ — the name riding on the arrow, standard in diagram-heavy texts.`,
        confusedWith: `The such-that colon. In $\\{\\mathbf{v} : T(\\mathbf{v}) = \\mathbf{0}\\}$ the colon means “such that” — the kernel's own definition above uses it — while in $T: V \\to W$ it binds a name. Same mark, adjacent lines, different grammar.`,
      },
      {
        id: 'two-languages',
        tex: `$\\text{Im}(T) = \\text{Col}(A)$, $\\; \\ker(T) = \\text{Null}(A)$`,
        read: `Image is column space; kernel is null space`,
        means: `The dictionary between the two dialects: map-speak ($\\ker$, $\\text{Im}$) and matrix-speak ($\\text{Null}$, $\\text{Col}$) name identical subspaces whenever $T(\\mathbf{x}) = A\\mathbf{x}$ — the translation both definitions above perform in their closing paragraphs.`,
        cases: `The dimensions translate too: rank–nullity reads $\\dim \\text{Im}(T) + \\dim \\ker(T) = \\dim V$ in map dialect and $\\text{rank}(A) + \\text{nullity}(A) = n$ in matrix dialect — as in **The Rank-Nullity Theorem for Maps** below. One theorem, two vocabularies.`,
        alsoWritten: `“Nullity” — the named dimension of the kernel; the rare case where a **dimension** got its own word instead of a $\\dim$ expression.`,
        confusedWith: `Two different theories. Nothing differs but vocabulary — a reader fluent in one dialect and not the other misses that every fact transfers verbatim.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/transformations`,
    parentLabel: `Transformations`,
  },
  obj3: {
    title: `Injectivity`,
    content: `A linear transformation $T$ is injective (one-to-one) if different inputs always produce different outputs: $T(\\mathbf{u}) = T(\\mathbf{v})$ implies $\\mathbf{u} = \\mathbf{v}$.

For linear maps, injectivity has an elegant equivalent:

@academic[formula_callout:Injectivity Kernel Criterion
$$T \\text{ injective} \\iff \\ker(T) = \\{\\mathbf{0}\\}$$
/linear-algebra/formulas#injectivity_kernel_criterion]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[The proof is short](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-kernel-test). If $T(\\mathbf{u}) = T(\\mathbf{v})$, then $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v}) = \\mathbf{0}$, so $\\mathbf{u} - \\mathbf{v} \\in \\ker(T)$. If the kernel is trivial, $\\mathbf{u} - \\mathbf{v} = \\mathbf{0}$ and $\\mathbf{u} = \\mathbf{v}$.`,
    afterProof: ``,
    afterProofAfterRule1: `

This means every column is a pivot column, no free variables exist in $A\\mathbf{x} = \\mathbf{0}$, the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), and the [determinant](!/linear-algebra/determinants) is nonzero (in the square case).

Injectivity means the transformation preserves distinctness — no two different inputs are confused with each other.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Surjectivity`,
    content: `A linear transformation $T: V \\to W$ is surjective (onto) if $\\text{Im}(T) = W$ — every vector in the codomain is the image of some vector in the domain.

`,
    contentAfterRule2: `

This means every row contains a pivot, the column space is all of $\\mathbb{R}^m$, and the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has a solution for every right-hand side $\\mathbf{b}$.

Surjectivity means the transformation has no blind spots — every output is reachable from some input. Failure of surjectivity means the image is a proper subspace of the codomain: certain vectors in $W$ are inherently unreachable, no matter what input is chosen.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Bijectivity and Isomorphisms`,
    content: `A linear transformation that is both injective and surjective is bijective. A bijective linear transformation is called an isomorphism — it establishes that the domain and codomain are structurally identical as [vector spaces](!/linear-algebra/vector-spaces).

For a map $T: V \\to W$ between spaces of equal dimension, the three conditions collapse:

@academic[formula_callout:Bijectivity Equal Dim Case
$$\\dim V = \\dim W \\Rightarrow \\bigl(T \\text{ injective} \\iff T \\text{ surjective} \\iff T \\text{ bijective}\\bigr)$$
/linear-algebra/formulas#bijectivity_equal_dim_case]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Taking equal dimensions as bijective
Calling $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ an isomorphism because it maps $\\mathbb{R}^2$ to $\\mathbb{R}^2$ fails: $A(-2, 1) = \\mathbf{0}$, so it is neither injective nor surjective. Its kernel is the line $\\text{Span}\\{(-2, 1)\\}$ and its image only the line $\\text{Span}\\{(1, 2)\\}$.
[Read more](!#pitfall-taking-equal-dimensions-as-bijective)]@

[Checking any one of the three establishes the other two](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-equal-dimensions). This is because the rank-nullity theorem forces $\\dim(\\text{Im}(T)) + \\dim(\\ker(T)) = n$ (where $n = \\dim(V) = \\dim(W)$), and $\\dim(\\text{Im}(T)) \\leq n$. If the kernel is trivial (injective), the image has dimension $n$ and must equal all of $W$ (surjective). If the image is all of $W$ (surjective), the kernel must have dimension $0$ (injective).

For matrix transformations between spaces of the same dimension, bijectivity is equivalent to the matrix being square and [invertible](!/linear-algebra/matrix/inverse).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Rank-Nullity Theorem for Maps`,
    content: `For a linear transformation $T: V \\to W$ with $V$ finite-dimensional:

@academic[formula_callout:Rank-Nullity for Maps
$$\\dim\\text{Im}(T) + \\dim\\ker(T) = \\dim V$$
/linear-algebra/formulas#rank-nullity_for_maps]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[The domain dimensions split](https://linearalgebranotes.com/spaces/rank-nullity-theorem#rule-linear-maps) between what the map preserves and what it destroys. The image captures the dimensions that survive; the kernel captures the dimensions that are annihilated.

For [matrix](!/linear-algebra/matrix) transformations $T(\\mathbf{x}) = A\\mathbf{x}$, this becomes $\\text{rank}(A) + \\text{nullity}(A) = n$ — the familiar [rank-nullity theorem](!/linear-algebra/matrix/rank) in concrete language.

@academic[pitfall,aside:true,width:35%:Counting the codomain in rank-nullity
Subtracting the rank from the number of rows gives, for a $3 \\times 5$ matrix of rank $3$, nullity $3 - 3 = 0$, as if $A\\mathbf{x} = \\mathbf{0}$ had only the zero solution. The count runs over the $n = 5$ columns: $\\text{nullity}(A) = 5 - 3 = 2$.
[Read more](!#pitfall-counting-the-codomain-in-rank-nullity)]@

The theorem constrains the interplay between injectivity and surjectivity. If $\\dim(V) > \\dim(W)$, the image can have at most $\\dim(W)$ dimensions, forcing the kernel to have at least $\\dim(V) - \\dim(W)$ dimensions — the map cannot be injective. If $\\dim(V) < \\dim(W)$, the image cannot fill all of $W$ — the map cannot be surjective.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Dimension Constraints`,
    content: `The rank-nullity theorem imposes hard limits on what a linear transformation can achieve.

$T: V \\to W$ [can be injective only if](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-dimension-limits) $\\dim(V) \\leq \\dim(W)$. A map from a larger space to a smaller one must collapse some directions — the kernel is forced to be nontrivial.

$T: V \\to W$ can be surjective only if $\\dim(V) \\geq \\dim(W)$. A map from a smaller space to a larger one cannot cover all directions — the image is a proper subspace.

$T$ can be bijective only if $\\dim(V) = \\dim(W)$. This is necessary but not sufficient — even with equal dimensions, the map must still have full rank.

These constraints apply to all linear maps, not just matrix transformations. They are consequences of the rank-nullity theorem and the dimension theory of [vector spaces](!/linear-algebra/vector-spaces/dimension).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Computing the Image and Kernel`,
    content: `For a matrix transformation $T(\\mathbf{x}) = A\\mathbf{x}$, the image and kernel are computed by [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

[The kernel is the null space of](https://calculatematrix.com/matrix-calculators/nullspace#method) $A$: solve $A\\mathbf{x} = \\mathbf{0}$, reduce to [echelon form](!/linear-algebra/linear-systems/echelon-form), and express the solution in parametric vector form. Each free variable contributes one [basis](!/linear-algebra/vector-spaces) vector for $\\ker(T)$.

The image is the column space of $A$: row reduce $A$, [identify the pivot columns](https://calculatematrix.com/matrix-calculators/column-space#method), and take the corresponding columns of the original matrix $A$ as a basis for $\\text{Im}(T)$.

@academic[example:Worked Example

For $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$. Pivots in columns $1$ and $2$. The image has basis $\\{(1, 0, 1), (2, 1, 3)\\}$ — two-dimensional. The kernel has one free variable ($x_3 = t$), giving $\\ker(T) = \\text{Span}\\{(-1, -1, 1)\\}$ — one-dimensional. Check: $2 + 1 = 3 = n$.]@

@academic[pitfall,aside:true,width:35%:Using pivot columns of the echelon form
Taking the pivot columns of the reduced matrix gives $\\{(1, 0, 0), (2, 1, 0)\\}$, the plane $x_3 = 0$, which contains $(1, 0, 0)$, a vector $A$ never outputs. The image is the plane $x_3 = x_1 + x_2$ spanned by $(1, 0, 1)$ and $(2, 1, 3)$.
[Read more](!#pitfall-using-pivot-columns-of-the-echelon-form)]@

Both answers come from one reduction, but they are read off in different places. The kernel is a set of inputs, so its basis is built from the solution of the reduced system. The image is a set of outputs, so the echelon form only says which columns to keep, and the vectors themselves are the columns that $A$ produces. Here the third column is redundant, since $(3, 1, 4) = (1, 0, 1) + (2, 1, 3)$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `The Fundamental Decomposition`,
    content: `The rank-nullity theorem has a structural interpretation that goes beyond dimension counting. The domain $V$ decomposes as a direct sum:

@academic[formula_callout:The Fundamental Decomposition
$$V = \\ker(T) \\oplus (\\text{a complement of } \\ker(T))$$]@

`,
    contentAfterRule3: `

Every vector $\\mathbf{v} \\in V$ splits as $\\mathbf{v} = \\mathbf{v}_k + \\mathbf{v}_c$ where $\\mathbf{v}_k \\in \\ker(T)$ and $\\mathbf{v}_c$ is in the complement. Then $T(\\mathbf{v}) = T(\\mathbf{v}_c)$, and the restriction of $T$ to the complement is a bijection onto $\\text{Im}(T)$.



For matrix transformations, the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces) provide the natural complement: the row space of $A$ is [the orthogonal complement of the null space](https://linearalgebranotes.com/orthogonality/orthogonal-complement#rule-fundamental) in $\\mathbb{R}^n$, and $A$ maps the row space bijectively onto the column space. The null-space component is destroyed; the row-space component survives intact.

The same split governs equations. If $T(\\mathbf{v}_0) = \\mathbf{w}$, then every $\\mathbf{v}_0 + \\mathbf{k}$ with $\\mathbf{k} \\in \\ker(T)$ is also a solution of $T(\\mathbf{v}) = \\mathbf{w}$, and [any two solutions differ by a vector of the kernel](https://linearalgebranotes.com/maps/kernel#rule-same-output). The complete solution set is therefore one particular solution shifted by the whole kernel: a single point when the kernel is trivial, a line, a plane or a larger flat piece when it is not.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: Image and Kernel Side by Side`,
    content: `The whole page revolves around a single duality: the image lives in the codomain and records what T reaches, while the kernel lives in the domain and records what T destroys. Every concept introduced — injectivity, surjectivity, bijectivity, rank-nullity, dimension constraints, the fundamental decomposition — is a relation between these two subspaces. The table below sets them side by side across every attribute the page has touched, so the symmetry and the link supplied by rank-nullity are visible at a glance.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers about image and kernel. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip confuses where the kernel and the image live, or how big they are. The kernel is a set of inputs in $V$; equal dimensions make injective, surjective and bijective stand or fall together without deciding them; the nullity is $n - \\text{rank}(A)$; and a basis of the image comes from the pivot columns of $A$ itself. Counting entries, counting the columns without a pivot, or solving $A\\mathbf{x} = \\mathbf{w}$ catches each slip.`,
    link: ``,
  },
}


const introContent = {
  title: `What a Transformation Hits and What It Kills`,
  content: `Every linear transformation partitions its domain into two complementary pieces: the kernel, consisting of everything that maps to zero, and a complement that maps bijectively onto the image. The dimensions of the kernel and image are locked together by the rank-nullity theorem, and their relationship determines whether the transformation is injective, surjective, or neither.

For step-by-step results on your own numbers, use the [null space](https://calculatematrix.com/matrix-calculators/nullspace) and [column space](https://calculatematrix.com/matrix-calculators/column-space) calculators on CalculateMatrix.`,
}



// FAQ pass 2026-10-31: kept obj1 and obj3. Rewrote obj2: it said the capital
// keeps Im apart from the imaginary part, when the capital is the form that
// clashes. Added equal dimensions without an isomorphism (pitfall under
// "Bijectivity and Isomorphisms"), rows or columns in rank-nullity (pitfall
// under "The Rank-Nullity Theorem for Maps") and the + C of integration as a
// kernel (fact box under "The Fundamental Decomposition").
const faqQuestions = {
  obj1: {
    question: "Does the kernel live in the domain or the codomain?",
    answer: "The kernel sits in the domain, since it collects inputs that get sent to zero, while the image sits in the codomain, collecting outputs actually reached. Swapping their homes is the commonest conceptual slip in the topic. The notation guards against it: $\\ker(T) \\subseteq V$ and $\\text{Im}(T) \\subseteq W$.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why is $\\text{Im}$ capitalised?",
    answer: "Mostly by habit: the capitalised form is the more common one in the literature, while the kernel's $\\ker$, from the German Kern, stays lowercase. The habit has a cost. $\\text{Im}$ also names the imaginary part of a complex number, and in a complex vector space both meanings can appear within a paragraph, so the lowercase $\\operatorname{im}$ is the safer choice where the two could meet.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why can you write $T\\mathbf{v}$ without parentheses?",
    answer: "Linearity licenses it. Because $T$ behaves exactly like the matrix product it secretly is, the juxtaposition of $A\\mathbf{x}$ carries over. General functions keep their parentheses. Watch the colon too, which does two jobs on adjacent lines: in $T : V \\to W$ it binds a name, while in $\\{\\mathbf{v} : T(\\mathbf{v}) = \\mathbf{0}\\}$ it means \"such that\".",
    sectionId: "notation"
  },
  obj4: {
    question: "Is every linear map between spaces of the same dimension an isomorphism?",
    answer: "No. Equal dimensions only make injective, surjective and bijective stand or fall together, and all three can fail at once. The matrix $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ maps $\\mathbb{R}^2$ to $\\mathbb{R}^2$, yet it sends $(-2, 1)$ to $\\mathbf{0}$ and reaches only the line through $(1, 2)$. One real test is still needed: a trivial kernel, full rank, or a nonzero determinant.",
    sectionId: "5"
  },
  obj5: {
    question: "Does rank-nullity count the rows or the columns?",
    answer: "The columns. The theorem splits the domain, $\\dim\\text{Im}(T) + \\dim\\ker(T) = \\dim V$, and for a matrix $\\dim V = n$, the number of columns. A $3 \\times 5$ matrix of rank $3$ therefore has nullity $5 - 3 = 2$, not $3 - 3 = 0$. The codomain plays no part in the count, which is also why no linear map from $\\mathbb{R}^5$ to $\\mathbb{R}^3$ can be injective.",
    sectionId: "6"
  },
  obj6: {
    question: "What does the kernel have to do with the $+ C$ in integration?",
    answer: "The constants are the kernel of differentiation. On functions defined on an interval, differentiation is linear and sends exactly the constant functions to $0$. Any two antiderivatives of $f$ therefore differ by a kernel element, and $\\int f\\,dx = F + C$ is one answer plus the whole kernel. It is the same pattern as for any linear equation $T(\\mathbf{v}) = \\mathbf{w}$: one particular solution shifted by every vector of $\\ker(T)$.",
    sectionId: "9"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Image and Kernel of Linear Transformations",
    "description": "Image and kernel of linear transformations: definitions, injectivity, surjectivity, isomorphisms, rank-nullity theorem, dimension constraints, computation, and fundamental decomposition.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations/image-kernel",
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
      "name": "Image and Kernel"
    },
    "teaches": [
      "Image (range) as column space of a matrix",
      "Kernel (null space) as solution set of Ax = 0",
      "Injectivity via trivial kernel",
      "Surjectivity via full row rank",
      "Isomorphisms and bijectivity",
      "Rank-nullity theorem for linear maps",
      "Dimension constraints on injectivity and surjectivity",
      "Fundamental decomposition of the domain"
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
        "name": "Transformations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Image and Kernel",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations/image-kernel"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    outTable: ciOutTable,
  };

  const demoUnits = {
    image: demoUnitFrame({
      svg: kernelImageDiagrams.full,
      caption: 'A map reaching the whole plane',
      text: 'The output fills the plane, so the image is everything and the map is onto. The image is spanned by where the basis vectors land, which is why it is the column space of the matrix by another name. Shrink the image by making the columns dependent on the',
      href: '/linear-algebra/visual-tools/kernel-image-2d',
      linkText: 'kernel and image explorer',
    }),
    kernel: demoUnitFrame({
      svg: kernelImageDiagrams.rankOne,
      caption: 'A line crushed to the origin',
      text: 'The image has collapsed to a line, and a whole line of inputs is now being sent to the origin &#8212; that line is the kernel. The two losses are the same loss counted twice: one dimension gone from the image is one dimension gained by the kernel, which is rank-nullity in its shortest form. Watch both change together on the',
      href: '/linear-algebra/visual-tools/kernel-image-2d',
      linkText: 'kernel and image explorer',
    }),
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'placing-the-kernel-in-the-codomain', name: `Placing the kernel in the codomain`, errorAt: 1,
        what: `The kernel is treated as a set of outputs, usually as the zero output itself, and written as a subspace of $W$. It is a set of inputs: it lives in $V$, and its vectors have as many entries as $A$ has columns.`,
        wrong: [`For $T(x, y, z) = (x, y)$,`, `With matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix}$, the kernel is described as the zero output, $\\ker(T) = \\{(0, 0)\\} \\subseteq \\mathbb{R}^2$. The kernel looks trivial, so $T$ is declared injective.`],
        right: [`For $T(x, y, z) = (x, y)$,`, `Solve $A\\mathbf{x} = \\mathbf{0}$. The equations are $x = 0$ and $y = 0$, and $z$ is free, so
$$\\ker(T) = \\text{Span}\\{(0, 0, 1)\\} \\subseteq \\mathbb{R}^3$$`, `A line, one-dimensional. $T$ is not injective: $T(0, 0, 5) = T(0, 0, 0) = (0, 0)$.`],
        why: `The definition contains $\\mathbf{0}$, the zero vector of $W$, and it is easy to read the kernel as where the zero is rather than as what is sent to it. The equation $A\\mathbf{x} = \\mathbf{0}$ also has the zero with $m$ entries on its right-hand side.`,
        check: `Count entries. Kernel vectors have $n$ entries, one per column of $A$; image vectors have $m$ entries, one per row. Rank-nullity agrees: the rank is $2$ and $n = 3$, so the nullity must be $1$, not $0$.` },
      { id: 'taking-equal-dimensions-as-bijective', name: `Taking equal dimensions as bijective`, errorAt: 1,
        what: `The equal-dimension rule is read as: if $\\dim V = \\dim W$, then $T$ is bijective. The rule says only that the three properties then stand or fall together.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ maps $\\mathbb{R}^2$ to $\\mathbb{R}^2$.`, `The dimensions are equal, so $T$ is declared an isomorphism and its inverse is looked for.`],
        right: [`$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ maps $\\mathbb{R}^2$ to $\\mathbb{R}^2$.`, `Test one of the three properties.`, `$$A\\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -2 + 2 \\\\ -4 + 4 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$`, `So $\\ker(T) = \\text{Span}\\{(-2, 1)\\}$ and $T$ is not injective. By the equal-dimension rule it is not surjective either: the image is only the line $\\text{Span}\\{(1, 2)\\}$, and $(1, 0)$ is never reached. Also $\\det A = 4 - 4 = 0$, so there is no inverse.`],
        why: `The formula puts the word bijective right next to $\\dim V = \\dim W$, and the dimension test of the Dimension Constraints section is easy to remember as a sufficient condition when it is only a necessary one.`,
        check: `A dimension count can only rule a property out. To confirm bijectivity, one real test is still needed: a trivial kernel, full rank, or, for a square matrix, $\\det A \\neq 0$.` },
      { id: 'counting-the-codomain-in-rank-nullity', name: `Counting the codomain in rank-nullity`, errorAt: 0,
        what: `The nullity is computed as $\\dim W - \\text{rank}$, that is $m - \\text{rank}(A)$, using the number of rows instead of the number of columns.`,
        wrong: [`Take the $3 \\times 5$ matrix
$$A = \\begin{pmatrix} 1 & 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 1 & 1 \\end{pmatrix}$$`, `Of rank $3$, a map $T: \\mathbb{R}^5 \\to \\mathbb{R}^3$. Then nullity $= 3 - 3 = 0$, so $A\\mathbf{x} = \\mathbf{0}$ would have only the zero solution and $T$ would be injective.`],
        right: [`$\\text{nullity}(A) = n - \\text{rank}(A) = 5 - 3 = 2$. The matrix is already in reduced form, with $x_4$ and $x_5$ free, and the kernel has the basis
$$(-1, 0, -1, 1, 0), \\qquad (0, -1, -1, 0, 1)$$`],
        why: `$m$ and $n$ are both sizes of $A$, and the rank is bounded by both. The image also sits in the codomain, so it is tempting to think the codomain is the space being split. The theorem splits the domain.`,
        check: `Count the columns without a pivot; that is the number of free variables, $n - \\text{rank}(A)$. And when $\\dim V > \\dim W$, the kernel can never be trivial, so a nullity of $0$ is impossible.` },
      { id: 'using-pivot-columns-of-the-echelon-form', name: `Using pivot columns of the echelon form`, errorAt: 1,
        what: `For the image, the pivot columns are taken from the echelon form instead of from $A$. Row operations keep the null space and the relations between the columns, but they change the column space.`,
        wrong: [`In the worked example the echelon form is $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$, with pivots in columns $1$ and $2$.`, `Its pivot columns give the basis $\\{(1, 0, 0), (2, 1, 0)\\}$, which spans the plane $x_3 = 0$.`],
        right: [`In the worked example the echelon form is $\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$, with pivots in columns $1$ and $2$.`, `Take columns $1$ and $2$ of the original $A$, $\\{(1, 0, 1), (2, 1, 3)\\}$. They span the plane $x_3 = x_1 + x_2$, and all three columns of $A$ lie in it. The vector $(1, 0, 0)$ does not: the system $A\\mathbf{x} = (1, 0, 0)$ has no solution, since row $3$ minus rows $1$ and $2$ gives $0 = -1$.`],
        why: `The kernel basis really does come from the reduced form, so the same habit is carried over to the image, and the echelon form is the matrix already on the page.`,
        check: `Test each proposed basis vector $\\mathbf{w}$ by solving $A\\mathbf{x} = \\mathbf{w}$. A quicker sign: when the echelon form has a row of zeros, all its columns have a $0$ in that position, while the columns of $A$ usually do not.` },
    ],
  };

  // ProofSteps 2026-11-08: "A trivial kernel means injective" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'If $\\ker(T) = \\{\\mathbf{0}\\}$, then $T(\\mathbf{u}) = T(\\mathbf{v})$ implies $\\mathbf{u} = \\mathbf{v}$' },
    steps: [
      { math: '$T(\\mathbf{u}) = T(\\mathbf{v})$', tag: 'suppose', why: 'Two inputs with the same output' },
      { math: '$T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v})$', tag: 'linearity', why: 'A linear map preserves subtraction' },
      { math: '$= \\mathbf{0}$', tag: 'equal outputs', why: 'The two outputs are equal' },
      { math: '$\\mathbf{u} - \\mathbf{v} \\in \\ker(T)$', tag: 'kernel', why: 'It is sent to $\\mathbf{0}$' },
      { math: '$\\mathbf{u} - \\mathbf{v} = \\mathbf{0}$', tag: 'key step', key: true, why: 'The kernel is trivial' },
    ],
    conclusion: { text: '$\\mathbf{u} = \\mathbf{v}$' },
  };

  // Procedure rollout 2026-11-14: Image and kernel from one reduction (obj8).
  const imageKernelSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $3 \\times 3$ matrix $A$ of the worked example',
      rows: [
        { step: 'Row reduce $A$ and find the pivot columns', example: 'pivots in columns $1$ and $2$' },
        { step: 'Image: take those columns of the original $A$', example: '$\\{(1, 0, 1), (2, 1, 3)\\}$' },
        { step: 'Kernel: solve with the free variables', stepSub: 'One basis vector for each free variable', example: '$x_3 = t$: $\\text{Span}\\{(-1, -1, 1)\\}$' },
        { check: true, step: 'Check that the two dimensions add up to $n$', example: '$2 + 1 = 3$' },
      ],
    },
  };

  // FourSubspaceMap 2026-11-14: The decomposition for the worked example (obj9).
  const imageKernelSubspaces = {
    intro: 'For the $3 \\times 3$ matrix $A$ of the worked example, which has rank $2$.',
    mapName: 'T',
    domainLabel: 'R³',
    codomainLabel: 'R³',
    facts: [
      { label: 'Shape', value: '3 × 3' },
      { label: 'Rank', value: '2' },
    ],
    spaces: {
      row: { name: 'Row space (the complement)', dim: 2, basis: ['(1, 2, 3)', '(0, 1, 1)'] },
      null: { name: 'Kernel', dim: 1, basis: ['(−1, −1, 1)'] },
      column: { name: 'Image', dim: 2, basis: ['(1, 0, 1)', '(2, 1, 3)'] },
      leftNull: { name: 'Left null space', dim: 1, basis: ['(1, 1, −1)'] },
    },
    readingLabel: 'How to read it',
    reading: 'The kernel component of a vector is destroyed. The row-space component survives and is carried one-to-one onto the image.',
  };

  // DimensionLedger 2026-11-14: The domain split for a three by five matrix (obj6).
  const rankNullityMapBar = {
    intro: 'A $3 \\times 5$ matrix of rank $3$. The count runs over the $n = 5$ columns.',
    identity: '$\\dim\\text{Im}(T) + \\dim\\ker(T) = \\dim V$',
    bars: [
      { label: 'Domain', space: 'R⁵', total: 5,
        segments: [
          { label: 'Image', size: 3, hot: true },
          { label: 'Kernel', size: 2 },
        ] },
    ],
  };

return {
  props:{
    pageTheorems,
    rankNullityMapBar,
    imageKernelSubspaces,
    imageKernelSteps,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    imageKernelPairs,
    faqQuestions,
    schemas,
    seoData: {
      title: "Image & Kernel: Injectivity and Surjectivity | Learn Math Class",
      description: "Image and kernel of linear transformations: definitions, injectivity, surjectivity, isomorphisms, rank-nullity theorem, dimension constraints, computation, and fundamental decomposition.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations/image-kernel",
      name: "Image and Kernel of Linear Transformations"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function ImageKernelPage({ pageTheorems, rankNullityMapBar, imageKernelSubspaces, imageKernelSteps, proofStepsData, pitfallData,seoData, sectionsContent, introContent, obj4Table, obj7Table, imageKernelPairs, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A transformation sends vectors into a target space, but it need not reach every vector there.`,
        content: [
          `Like a printer that can only print in black, a map may have a big target space and still produce only part of it. Which outputs actually occur is a question about the map, not about the target.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The projection T(x, y) = (x, 0) lands in the plane, yet every output lies on the horizontal axis.`,
        content: [
          `Feed in any vectors you like: the first coordinate passes through and the second is replaced by $0$. A target such as $(2, 1)$ is never produced.`,
          ciTable('outTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `The outputs are forced to form a subspace: sums and multiples of outputs are again outputs.`,
        content: [
          <Theorem key={'thm-image-is-subspace'} id="image-is-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `It contains $T(\\mathbf{0}) = \\mathbf{0}$, and if $T(\\mathbf{u})$ and $T(\\mathbf{v})$ are in the image, then so is $cT(\\mathbf{u}) + dT(\\mathbf{v}) = T(c\\mathbf{u} + d\\mathbf{v})$ — closure under both operations follows from linearity.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [image](!/linear-algebra/definitions#image) of a linear transformation $T: V \\to W$ is the set of all its outputs $T(\\mathbf{v})$ — the part of $W$ that $T$ actually reaches.`,
        formula: [
          `The image (or range) of a linear transformation $T: V \\to W$ is the set of all outputs:`,
          `@academic[formula_callout:Image Definition
$$\\text{Im}(T) = \\{T(\\mathbf{v}) : \\mathbf{v} \\in V\\} \\subseteq W$$
/linear-algebra/formulas#image_definition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So the image of $T(x, y) = (x, 0)$ is the horizontal axis, a line inside the plane.`,
      },
      {
        id: 'kind',
        lead: `The image is a subspace of the codomain — for a matrix, the span of its columns.`,
        content: [
          `When $T(\\mathbf{x}) = A\\mathbf{x}$ for a [matrix](!/linear-algebra/matrix) $A$, the image is the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$: the set of all vectors expressible as linear combinations of the columns. The [dimension](!/linear-algebra/vector-spaces/dimension) of the image equals the [rank](!/linear-algebra/matrix/rank) of $A$.`,
          <div key={'unit-image'} dangerouslySetInnerHTML={{ __html: demoUnits.image }} />,
          `Whether the image fills the codomain is precisely the question of surjectivity dealt with below.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes: the image can be the whole codomain, a smaller subspace, or just the zero vector.`,
        content: [
          `The image answers the reachability question: a vector $\\mathbf{w} \\in W$ is in the image if and only if the equation $T(\\mathbf{v}) = \\mathbf{w}$ — equivalently, $A\\mathbf{x} = \\mathbf{w}$ — has a solution.`,
          `A rotation reaches the whole plane, the projection only a line, the zero map only $\\mathbf{0}$. The inputs that are sent to $\\mathbf{0}$ form the companion subspace, the [kernel](!/linear-algebra/transformations/image-kernel#2), and the image filling everything is the subject of [surjectivity](!/linear-algebra/transformations/image-kernel#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the kernel, the notation, injectivity, surjectivity, isomorphisms, the rank-nullity theorem for maps, and dimension constraints.`,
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
          <Theorem key={'thm-image-of-subspace'} id="image-of-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-image-spanned-by-images'} id="image-spanned-by-images" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-image-kernel-of-matrix-map'} id="image-kernel-of-matrix-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-kernel-is-subspace'} id="kernel-is-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
                  <div key={'unit-kernel'} dangerouslySetInnerHTML={{ __html: demoUnits.kernel }} />,
          `A kernel containing only the origin is what injectivity means, which is why the two properties are so often checked together.`,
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
            sheet={laTransformNotationSheet}
            current={'/linear-algebra/transformations/image-kernel'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-injective-iff-trivial-kernel'} id="injective-iff-trivial-kernel" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-injective-keeps-independence'} id="injective-keeps-independence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-injectivity-kernel-criterion-proof'}
            id="injectivity-kernel-criterion-proof"
            title="A trivial kernel means injective"
            source="/linear-algebra/transformations/image-kernel"
            related={false}
            before={"The short proof above, one step per line."}
            after={"Linearity turns a question about two inputs into a question about one vector, $\\mathbf{u} - \\mathbf{v}$, and the kernel answers it."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          <Theorem key={'thm-injective-iff-full-column-rank'} id="injective-iff-full-column-rank" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.afterProofAfterRule1,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          <Theorem key={'thm-onto-iff-full-row-rank'} id="onto-iff-full-row-rank" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-image-kernel-surjectivity-matrix'}
            id="image-kernel-surjectivity-matrix"
            title="Surjectivity"
            source="/linear-algebra/transformations/image-kernel"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-inverse-of-isomorphism'} id="inverse-of-isomorphism" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-isomorphic-same-dimension'} id="isomorphic-same-dimension" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-same-dimension-isomorphic'} id="same-dimension-isomorphic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-isomorphic-to-fn'} id="isomorphic-to-fn" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-isomorphic-iff-same-dimension'} id="isomorphic-iff-same-dimension" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[punchline:Between finite-dimensional spaces of the same dimension, one-to-one and onto stand or fall together, so checking either one settles both.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-dimension-theorem-for-maps'} id="dimension-theorem-for-maps" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj6-dimension-ledger'}
            id="rank-nullity-map-bar"
            title="The domain split for a three by five matrix"
            source="/linear-algebra/transformations/image-kernel"
            before={"The matrix from the note beside the text: the five dimensions of the domain, split between what survives and what is destroyed."}
          >
            <div style={{ overflowX: 'auto' }}>
              <DimensionLedger data={rankNullityMapBar} theme="navy" variant="bars" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-equal-dimension-isomorphism-test'} id="equal-dimension-isomorphism-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-image-kernel-dimension-constraints-matrix'}
            id="image-kernel-dimension-constraints-matrix"
            title="Dimension Constraints"
            source="/linear-algebra/transformations/image-kernel"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Comparing dimensions can rule out injectivity or surjectivity, but it can never guarantee either.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-procedure'}
            id="image-and-kernel-steps"
            title="Image and kernel from one reduction"
            source="/linear-algebra/transformations/image-kernel"
            before={"The worked example of this section, one step at a time. Press Next to carry out each step."}
          >
            <ProcedureV2 data={imageKernelSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the kernel and image of a linear transformation](!/linear-algebra/transformations/methods/kernel-and-image) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          <Theorem key={'thm-kernel-complement-onto-image'} id="kernel-complement-onto-image" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule3,
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-subspace-map'}
            id="image-kernel-subspace-map"
            title="The decomposition for the worked example"
            source="/linear-algebra/transformations/image-kernel"
            before={"The same split drawn for the matrix of the worked example: kernel and row space in the domain, image and what stays unreachable in the codomain."}
          >
            <div style={{ overflowX: 'auto' }}>
              <FourSubspaceMap data={imageKernelSubspaces} theme="navy" variant="strang" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `Setting the two side by side invites reading them as mirror images, and for the first few attributes they very nearly are. They are not, and the places where the symmetry fails carry more information than the places where it holds — so the entries below are worth reading in pairs, with attention to which lines match and which reverse.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="image-kernel-pairs"
            title="Image and kernel, side by side"
            source="/linear-algebra/transformations/image-kernel"
          >
            <IdentitySheet data={imageKernelPairs} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The clearest break is at the extremes. A trivial kernel is the best case — the map destroys nothing and is injective — while a trivial image is the worst, since the map sends everything to zero. Reverse them and the same reversal happens: a full image means surjectivity, a full kernel means the zero map again. The kernel column runs from ideal to degenerate; the image column runs the other way.`,
          `What ties them together is dimension rather than structure. Rank-nullity says the two dimensions sum to $\\dim V$, so neither can be chosen independently of the other — every direction in the domain is accounted for exactly once, surviving into the image or collapsing into the kernel. Note the sum is over the domain: the codomain plays no part, which is why a map can have an image much smaller than its codomain and still have a trivial kernel.`,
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
            id="image-kernel-pitfalls"
            title="Common pitfalls with image and kernel"
            source="/linear-algebra/transformations/image-kernel"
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
        title:`Image and Kernel FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Image and Kernel of Linear Transformation</h1>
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