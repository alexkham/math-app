// // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj4 aggregation, obj5 aggregation, obj9 summary capstone)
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
// //   "orthogonal projection",
// //   "projection onto subspace",
// //   "projection matrix",
// //   "projection formula linear algebra",
// //   "proj vector formula",
// //   "orthogonal decomposition",
// //   "projection orthogonal basis",
// //   "projection matrix properties",
// //   "idempotent symmetric matrix",
// //   "closest point subspace",
// //   "projection least squares",
// //   "normal equations projection",
// //   "projection onto vector",
// //   "A(ATA)^-1 AT formula"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj4 — aggregation: projection formulas by basis type (consolidates obj1, obj3, obj4)
// // const obj4Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Project onto…</th>
// //       <th style="${tableHeaders.aggregation}">Formula for the projection</th>
// //       <th style="${tableHeaders.aggregation}">Requirements on the basis</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a single nonzero vector a</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>a</sub>(b) = (a · b) / (a · a) · a</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a subspace W with an <em>orthogonal</em> basis {u<sub>1</sub>, …, u<sub>k</sub>}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>W</sub>(b) = Σᵢ (u<sub>i</sub> · b) / (u<sub>i</sub> · u<sub>i</sub>) · u<sub>i</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis pairwise orthogonal: u<sub>i</sub> · u<sub>j</sub> = 0 for i ≠ j</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a subspace W with an <em>orthonormal</em> basis {q<sub>1</sub>, …, q<sub>k</sub>}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>W</sub>(b) = Σᵢ (q<sub>i</sub> · b) · q<sub>i</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pairwise orthogonal + each ‖q<sub>i</sub>‖ = 1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a subspace W with an arbitrary basis (columns of A)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">proj<sub>W</sub>(b) = A (AᵀA)⁻¹ Aᵀ b</td>
// //       <td style="padding: 12px 15px; color: #34495e;">columns of A linearly independent (so AᵀA is invertible)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj5 — aggregation: properties of the projection matrix P = A(AᵀA)⁻¹Aᵀ
// // const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Property of P</th>
// //       <th style="${tableHeaders.aggregation}">Statement</th>
// //       <th style="${tableHeaders.aggregation}">Why it holds / what it means</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P² = P</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">projecting a second time changes nothing; vectors already in W are fixed</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Pᵀ = P</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">makes the projection orthogonal (residual ⊥ W); distinguishes from oblique projections, which satisfy P² = P but Pᵀ ≠ P</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complementary projection</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P projects onto W<sup>⊥</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P is also symmetric and idempotent</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decomposition of every b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b = Pb + (I − P) b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique split into a W-component and a W<sup>⊥</sup>-component</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only 0 and 1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vectors in W are eigenvectors for λ = 1; vectors in W<sup>⊥</sup> for λ = 0</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(P) = dim(W)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of independent directions preserved</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a></td>
// //       <td style="padding: 12px 15px; color: #34495e;">tr(P) = dim(W)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">trace = sum of eigenvalues = number of eigenvalues equal to 1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthonormal basis simplification</td>
// //       <td style="padding: 12px 15px; color: #34495e;">P = QQᵀ when A = Q has Qᵀ Q = I</td>
// //       <td style="padding: 12px 15px; color: #34495e;">the (AᵀA)⁻¹ factor disappears because QᵀQ = I</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj9 — summary capstone: where projections appear across linear algebra
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Where projection appears</th>
// //       <th style="${tableHeaders.summary}">What is being projected</th>
// //       <th style="${tableHeaders.summary}">What the projection gives</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Component along an axis</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto a single direction q</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(q · b) q — the part of b along q</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best approximation in a subspace</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto subspace W</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the w ∈ W minimizing ‖b − w‖</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal decomposition of ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every b onto W and onto W<sup>⊥</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique b = Pb + (I − P) b</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">Least squares</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b onto Col(A) when A x = b is inconsistent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A x̂ = Pb; residual ⊥ Col(A); normal equations AᵀA x̂ = Aᵀ b</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/gram-schmidt" style="${linkStyle}">Gram–Schmidt</a> orthogonalization</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each new basis vector onto the span of previous ones</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular remainder becomes the next orthogonal basis vector</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a></td>
// //       <td style="padding: 12px 15px; color: #34495e;">columns of A successively onto previous orthonormal q&apos;s</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A = QR with Q orthonormal columns and R upper triangular</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `


// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Projection onto a Vector`,
// // //     content: `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$:

// // // $$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$

// // // The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:

// // // $$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$

// // // ## Worked Example

// // // Project $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:

// // // $$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$

// // // Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Orthogonal Decomposition`,
// // //     content: `Every vector $\\mathbf{b} \\in \\mathbb{R}^n$ decomposes uniquely with respect to a [subspace](!/linear-algebra/vector-spaces/subspaces) $W$ as

// // // $$\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}$$

// // // where $\\hat{\\mathbf{b}} \\in W$ and $\\mathbf{z} \\in W^\\perp$. The component $\\hat{\\mathbf{b}}$ is the orthogonal projection of $\\mathbf{b}$ onto $W$, and $\\mathbf{z} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the perpendicular residual.

// // // The projection $\\hat{\\mathbf{b}}$ is the closest point in $W$ to $\\mathbf{b}$. For any other vector $\\mathbf{w} \\in W$:

// // // $$\\|\\mathbf{b} - \\mathbf{w}\\|^2 = \\|\\mathbf{z}\\|^2 + \\|\\hat{\\mathbf{b}} - \\mathbf{w}\\|^2 \\geq \\|\\mathbf{z}\\|^2 = \\|\\mathbf{b} - \\hat{\\mathbf{b}}\\|^2$$

// // // The inequality follows from the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product): $\\mathbf{z}$ is orthogonal to $\\hat{\\mathbf{b}} - \\mathbf{w}$ (both $\\hat{\\mathbf{b}}$ and $\\mathbf{w}$ are in $W$, so their difference is in $W$, and $\\mathbf{z} \\in W^\\perp$). The minimum distance $\\|\\mathbf{z}\\|$ is achieved uniquely at $\\mathbf{w} = \\hat{\\mathbf{b}}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Projection with an Orthogonal Basis`,
// // //     content: `When $W = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ and the [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ is orthogonal, the projection of $\\mathbf{b}$ onto $W$ decomposes into independent vector projections:

// // // $$\\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\frac{\\mathbf{u}_2 \\cdot \\mathbf{b}}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2}\\,\\mathbf{u}_2 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$$

// // // Each term is the projection of $\\mathbf{b}$ onto one basis vector. Orthogonality prevents interference: projecting onto $\\mathbf{u}_1$ does not affect the component along $\\mathbf{u}_2$, because $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // // When the basis is [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), the denominators are all $1$:

// // // $$\\text{proj}_W \\mathbf{b} = (\\mathbf{q}_1 \\cdot \\mathbf{b})\\,\\mathbf{q}_1 + (\\mathbf{q}_2 \\cdot \\mathbf{b})\\,\\mathbf{q}_2 + \\cdots + (\\mathbf{q}_k \\cdot \\mathbf{b})\\,\\mathbf{q}_k$$

// // // This is the cleanest formula in all of linear algebra — $k$ dot products and $k$ scalar multiplications.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Projection with an Arbitrary Basis`,
// // //     content: `When the basis for $W$ is not orthogonal, the individual vector projection formula does not apply — projecting onto one basis vector interferes with the others. Instead, the projection requires solving a system.

// // // If the columns of the $m \\times k$ [matrix](!/linear-algebra/matrix) $A$ form a basis for $W$, the projection of $\\mathbf{b}$ onto $W$ is

// // // $$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$$

// // // This formula requires $A^TA$ to be [invertible](!/linear-algebra/matrix/inverse), which holds whenever the columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// // // The derivation comes from the orthogonality condition. The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$: $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. Solving for $\\hat{\\mathbf{x}}$ gives $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$, and $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$.

// // // The alternative is to first orthogonalize the basis using [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt), then use the simpler orthogonal formula. Both approaches give the same projection.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `The Projection Matrix`,
// // //     content: `The matrix $P = A(A^TA)^{-1}A^T$ maps any vector $\\mathbf{b}$ to its projection onto $\\text{Col}(A)$: $\\hat{\\mathbf{b}} = P\\mathbf{b}$.

// // // When the basis is orthonormal ($A = Q$ with $Q^TQ = I$), the formula simplifies to $P = QQ^T$.

// // // The projection matrix satisfies two algebraic conditions. It is [symmetric](!/linear-algebra/matrix/types): $P^T = P$. And it is [idempotent](!/linear-algebra/matrix/types): $P^2 = P$ — projecting twice gives the same result as projecting once, because vectors already in $W$ are fixed by $P$.

// // // The complementary matrix $I - P$ projects onto $W^\\perp$. It satisfies $(I - P)^T = I - P$ and $(I - P)^2 = I - P$, and for every $\\mathbf{b}$: $P\\mathbf{b} + (I - P)\\mathbf{b} = \\mathbf{b}$, decomposing $\\mathbf{b}$ into its $W$-component and its $W^\\perp$-component.

// // // The [eigenvalues](!/linear-algebra/eigen) of $P$ are $0$ and $1$: vectors in $W$ map to themselves (eigenvalue $1$) and vectors in $W^\\perp$ map to zero (eigenvalue $0$). The rank of $P$ equals the [trace](!/linear-algebra/matrix/trace) of $P$, which equals $\\dim(W)$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Properties of Orthogonal Projections`,
// // //     content: `Orthogonal projections are characterized by two properties acting together.

// // // Idempotence ($P^2 = P$): once a vector has been projected, projecting again changes nothing. Every vector in $W$ is a fixed point of $P$. This distinguishes projections from other [linear transformations](!/linear-algebra/transformations) — most transformations continue to change vectors on repeated application.

// // // Symmetry ($P^T = P$): the projection is self-adjoint with respect to the dot product. This means $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for all $\\mathbf{u}, \\mathbf{v}$. The symmetry condition is what makes the projection orthogonal rather than oblique — it ensures the residual is perpendicular to $W$, not merely non-parallel.

// // // A matrix satisfying $P^2 = P$ and $P^T = P$ is an orthogonal projection. A matrix satisfying $P^2 = P$ but $P^T \\neq P$ is an oblique projection — it projects onto the same subspace but along a different direction, not the perpendicular one.

// // // The error $\\|\\mathbf{b} - P\\mathbf{b}\\|$ is the distance from $\\mathbf{b}$ to $W$. It is the smallest possible value of $\\|\\mathbf{b} - \\mathbf{w}\\|$ over all $\\mathbf{w} \\in W$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Projection and Least Squares`,
// // //     content: `When the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has no solution — when $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the [least-squares](!/linear-algebra/orthogonality/least-squares) solution $\\hat{\\mathbf{x}}$ produces the projection of $\\mathbf{b}$ onto $\\text{Col}(A)$:

// // // $$A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}} = P\\mathbf{b}$$

// // // The least-squares solution does not solve $A\\mathbf{x} = \\mathbf{b}$. It solves $A\\mathbf{x} = \\hat{\\mathbf{b}}$, where $\\hat{\\mathbf{b}}$ is the closest reachable vector to $\\mathbf{b}$.

// // // The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$ — it is orthogonal to every column of $A$. The condition $A^T\\mathbf{r} = \\mathbf{0}$ is exactly the normal equation $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.

// // // Every least-squares problem is a projection problem. Solving least squares means projecting the target $\\mathbf{b}$ onto the column space and finding the input $\\hat{\\mathbf{x}}$ that produces the projected output.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Worked Example: Full Projection Computation`,
// // //     content: `Project $\\mathbf{b} = (1, 2, 3)$ onto the subspace $W = \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$ in $\\mathbb{R}^3$.

// // // The basis is not orthogonal: $(1, 0, 1) \\cdot (0, 1, 1) = 0 + 0 + 1 = 1 \\neq 0$. Use the general formula. Set $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$.

// // // $$A^TA = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$$

// // // $$(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$$

// // // $$A^T\\mathbf{b} = \\begin{pmatrix} 1 + 0 + 3 \\\\ 0 + 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$$

// // // $$\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$

// // // $$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + 2\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$

// // // The projection equals $\\mathbf{b}$ itself — meaning $\\mathbf{b}$ was already in $W$. The residual is $\\mathbf{0}$, confirming $\\mathbf{b} \\in \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$. Indeed: $(1, 2, 3) = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1)$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Summary: Where Projections Appear`,
// // //     content: `Projection is not a single isolated construction — it threads through least squares, Gram&ndash;Schmidt, QR decomposition, the orthogonal decomposition of ℝⁿ, and every &quot;closest point&quot; or &quot;best approximation&quot; problem in linear algebra. The table below collects each context in which projection plays a role, alongside what is being projected and what the projection produces.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // formulas-injected: v1 | 2026-06-16 | 6 callouts (obj2 orthogonal_decomposition direct, obj3 projection_onto_orthonormal_basis direct, obj4 projection_onto_subspace direct, obj5 orthonormal_columns_projection inline-promote + complementary_projection prose-insert, obj6 projection_matrix_properties prose-insert)

// // const sectionsContent = {
// //   obj1: {
// //     title: `Projection onto a Vector`,
// //     content: `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$:

// // $$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$

// // The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:

// // $$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$

// // ## Worked Example

// // Project $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:

// // $$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$

// // Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Orthogonal Decomposition`,
// //     content: `Every vector $\\mathbf{b} \\in \\mathbb{R}^n$ decomposes uniquely with respect to a [subspace](!/linear-algebra/vector-spaces/subspaces) $W$ as

// // @academic[formula_callout:orthogonal_decomposition|Orthogonal Decomposition|$$\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}, \\quad \\hat{\\mathbf{b}} \\in W, \\ \\mathbf{z} \\in W^\\perp$$]@
// // @academic[formulas_link:/linear-algebra/formulas#orthogonal_decomposition]@

// // The component $\\hat{\\mathbf{b}}$ is the orthogonal projection of $\\mathbf{b}$ onto $W$, and $\\mathbf{z} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the perpendicular residual.

// // The projection $\\hat{\\mathbf{b}}$ is the closest point in $W$ to $\\mathbf{b}$. For any other vector $\\mathbf{w} \\in W$:

// // $$\\|\\mathbf{b} - \\mathbf{w}\\|^2 = \\|\\mathbf{z}\\|^2 + \\|\\hat{\\mathbf{b}} - \\mathbf{w}\\|^2 \\geq \\|\\mathbf{z}\\|^2 = \\|\\mathbf{b} - \\hat{\\mathbf{b}}\\|^2$$

// // The inequality follows from the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product): $\\mathbf{z}$ is orthogonal to $\\hat{\\mathbf{b}} - \\mathbf{w}$ (both $\\hat{\\mathbf{b}}$ and $\\mathbf{w}$ are in $W$, so their difference is in $W$, and $\\mathbf{z} \\in W^\\perp$). The minimum distance $\\|\\mathbf{z}\\|$ is achieved uniquely at $\\mathbf{w} = \\hat{\\mathbf{b}}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Projection with an Orthogonal Basis`,
// //     content: `When $W = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ and the [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ is orthogonal, the projection of $\\mathbf{b}$ onto $W$ decomposes into independent vector projections:

// // $$\\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\frac{\\mathbf{u}_2 \\cdot \\mathbf{b}}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2}\\,\\mathbf{u}_2 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$$

// // Each term is the projection of $\\mathbf{b}$ onto one basis vector. Orthogonality prevents interference: projecting onto $\\mathbf{u}_1$ does not affect the component along $\\mathbf{u}_2$, because $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // When the basis is [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), the denominators are all $1$:

// // @academic[formula_callout:projection_onto_orthonormal_basis|Projection onto Orthonormal Basis|$$\\text{proj}_W \\mathbf{b} = \\sum_{i=1}^{k} (\\mathbf{q}_i \\cdot \\mathbf{b})\\,\\mathbf{q}_i$$]@
// // @academic[formulas_link:/linear-algebra/formulas#projection_onto_orthonormal_basis]@

// // This is the cleanest formula in all of linear algebra — $k$ dot products and $k$ scalar multiplications.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Projection with an Arbitrary Basis`,
// //     content: `When the basis for $W$ is not orthogonal, the individual vector projection formula does not apply — projecting onto one basis vector interferes with the others. Instead, the projection requires solving a system.

// // If the columns of the $m \\times k$ [matrix](!/linear-algebra/matrix) $A$ form a basis for $W$, the projection of $\\mathbf{b}$ onto $W$ is

// // @academic[formula_callout:projection_onto_subspace|Projection onto Subspace|$$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#projection_onto_subspace]@

// // This formula requires $A^TA$ to be [invertible](!/linear-algebra/matrix/inverse), which holds whenever the columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// // The derivation comes from the orthogonality condition. The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$: $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. Solving for $\\hat{\\mathbf{x}}$ gives $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$, and $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$.

// // The alternative is to first orthogonalize the basis using [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt), then use the simpler orthogonal formula. Both approaches give the same projection.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Projection Matrix`,
// //     content: `The matrix $P = A(A^TA)^{-1}A^T$ maps any vector $\\mathbf{b}$ to its projection onto $\\text{Col}(A)$: $\\hat{\\mathbf{b}} = P\\mathbf{b}$.

// // When the basis is orthonormal ($A = Q$ with $Q^TQ = I$), the formula simplifies:

// // @academic[formula_callout:orthonormal_columns_projection|Orthonormal Columns Projection|$$P = QQ^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#orthonormal_columns_projection]@

// // The projection matrix satisfies two algebraic conditions. It is [symmetric](!/linear-algebra/matrix/types): $P^T = P$. And it is [idempotent](!/linear-algebra/matrix/types): $P^2 = P$ — projecting twice gives the same result as projecting once, because vectors already in $W$ are fixed by $P$.

// // The complementary matrix $I - P$ projects onto the orthogonal complement $W^\\perp$:

// // @academic[formula_callout:complementary_projection|Complementary Projection|$$I - P \\text{ projects onto } W^\\perp$$]@
// // @academic[formulas_link:/linear-algebra/formulas#complementary_projection]@

// // It satisfies $(I - P)^T = I - P$ and $(I - P)^2 = I - P$, and for every $\\mathbf{b}$: $P\\mathbf{b} + (I - P)\\mathbf{b} = \\mathbf{b}$, decomposing $\\mathbf{b}$ into its $W$-component and its $W^\\perp$-component.

// // The [eigenvalues](!/linear-algebra/eigen) of $P$ are $0$ and $1$: vectors in $W$ map to themselves (eigenvalue $1$) and vectors in $W^\\perp$ map to zero (eigenvalue $0$). The rank of $P$ equals the [trace](!/linear-algebra/matrix/trace) of $P$, which equals $\\dim(W)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Properties of Orthogonal Projections`,
// //     content: `Orthogonal projections are characterized by two properties acting together:

// // @academic[formula_callout:projection_matrix_properties|Projection Matrix Properties|$$P^2 = P, \\quad P^T = P$$]@
// // @academic[formulas_link:/linear-algebra/formulas#projection_matrix_properties]@

// // Idempotence ($P^2 = P$): once a vector has been projected, projecting again changes nothing. Every vector in $W$ is a fixed point of $P$. This distinguishes projections from other [linear transformations](!/linear-algebra/transformations) — most transformations continue to change vectors on repeated application.

// // Symmetry ($P^T = P$): the projection is self-adjoint with respect to the dot product. This means $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for all $\\mathbf{u}, \\mathbf{v}$. The symmetry condition is what makes the projection orthogonal rather than oblique — it ensures the residual is perpendicular to $W$, not merely non-parallel.

// // A matrix satisfying $P^2 = P$ and $P^T = P$ is an orthogonal projection. A matrix satisfying $P^2 = P$ but $P^T \\neq P$ is an oblique projection — it projects onto the same subspace but along a different direction, not the perpendicular one.

// // The error $\\|\\mathbf{b} - P\\mathbf{b}\\|$ is the distance from $\\mathbf{b}$ to $W$. It is the smallest possible value of $\\|\\mathbf{b} - \\mathbf{w}\\|$ over all $\\mathbf{w} \\in W$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Projection and Least Squares`,
// //     content: `When the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has no solution — when $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the [least-squares](!/linear-algebra/orthogonality/least-squares) solution $\\hat{\\mathbf{x}}$ produces the projection of $\\mathbf{b}$ onto $\\text{Col}(A)$:

// // $$A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}} = P\\mathbf{b}$$

// // The least-squares solution does not solve $A\\mathbf{x} = \\mathbf{b}$. It solves $A\\mathbf{x} = \\hat{\\mathbf{b}}$, where $\\hat{\\mathbf{b}}$ is the closest reachable vector to $\\mathbf{b}$.

// // The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$ — it is orthogonal to every column of $A$. The condition $A^T\\mathbf{r} = \\mathbf{0}$ is exactly the normal equation $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.

// // Every least-squares problem is a projection problem. Solving least squares means projecting the target $\\mathbf{b}$ onto the column space and finding the input $\\hat{\\mathbf{x}}$ that produces the projected output.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Worked Example: Full Projection Computation`,
// //     content: `Project $\\mathbf{b} = (1, 2, 3)$ onto the subspace $W = \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$ in $\\mathbb{R}^3$.

// // The basis is not orthogonal: $(1, 0, 1) \\cdot (0, 1, 1) = 0 + 0 + 1 = 1 \\neq 0$. Use the general formula. Set $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$.

// // $$A^TA = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$$

// // $$(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$$

// // $$A^T\\mathbf{b} = \\begin{pmatrix} 1 + 0 + 3 \\\\ 0 + 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$$

// // $$\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$

// // $$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + 2\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$

// // The projection equals $\\mathbf{b}$ itself — meaning $\\mathbf{b}$ was already in $W$. The residual is $\\mathbf{0}$, confirming $\\mathbf{b} \\in \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$. Indeed: $(1, 2, 3) = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: Where Projections Appear`,
// //     content: `Projection is not a single isolated construction — it threads through least squares, Gram&ndash;Schmidt, QR decomposition, the orthogonal decomposition of ℝⁿ, and every &quot;closest point&quot; or &quot;best approximation&quot; problem in linear algebra. The table below collects each context in which projection plays a role, alongside what is being projected and what the projection produces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // const introContent = {
// //   title: `The Closest Point in a Subspace`,
// //   content: `The orthogonal projection of a vector onto a subspace is the point in the subspace closest to the original vector. The residual — the difference between the vector and its projection — is perpendicular to the subspace. This orthogonal decomposition is the geometric engine behind least squares, the QR decomposition, and every approximation problem in linear algebra.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the formula for projecting a vector onto another vector?",
// //     answer: "The projection of b onto a nonzero vector a is proj_a(b) = (a·b / a·a) · a. The scalar a·b / a·a gives the component of b in the direction of a, and the residual b minus the projection is orthogonal to a.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "What is the orthogonal decomposition of a vector?",
// //     answer: "Every vector b in Rⁿ decomposes uniquely as b = b̂ + z, where b̂ is the orthogonal projection onto a subspace W and z is the perpendicular residual in W⊥. The projection b̂ is the closest point in W to b.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How do you project onto a subspace with a non-orthogonal basis?",
// //     answer: "If the columns of matrix A form a basis for W, the projection of b onto W is b̂ = A(AᵀA)⁻¹Aᵀb. This formula comes from requiring the residual b − Ab̂ to be orthogonal to every column of A, which yields the normal equations AᵀAx̂ = Aᵀb.",
// //     sectionId: "4"
// //   },
// //   obj4: {
// //     question: "What are the properties of a projection matrix?",
// //     answer: "An orthogonal projection matrix P satisfies two conditions: it is symmetric (Pᵀ = P) and idempotent (P² = P). Symmetry ensures the projection is orthogonal rather than oblique. Idempotence means projecting twice gives the same result as projecting once.",
// //     sectionId: "5"
// //   },
// //   obj5: {
// //     question: "How is projection related to least squares?",
// //     answer: "When Ax = b has no exact solution, the least-squares solution x̂ produces the projection of b onto the column space of A. The residual b − Ax̂ is orthogonal to the column space, and x̂ satisfies the normal equations AᵀAx̂ = Aᵀb.",
// //     sectionId: "7"
// //   }
// // }

// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Orthogonal Projections",
// //     "description": "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections",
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
// //       "name": "Orthogonal Projections"
// //     },
// //     "teaches": [
// //       "Projection of a vector onto another vector",
// //       "Orthogonal decomposition into subspace and complement",
// //       "Projection using orthogonal and orthonormal bases",
// //       "General projection formula A(AᵀA)⁻¹Aᵀ",
// //       "Projection matrix properties: symmetry and idempotence",
// //       "Connection between projection and least squares"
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
// //         "name": "Orthogonality",
// //         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Projections",
// //         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections"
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
// // //         title: "Projections | Learn Math Class",
// // //         description: "Metadescription",
// // //         keywords: keyWords.join(", "),
// // //         url: "/linear-algebra/orthogonality/projections",
// // //          name: "name"
// // //       },
        
// // //        }
// // //     }

// // return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj4Table,
// //     obj5Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Projections: Formulas & Matrix Properties | Learn Math Class",
// //       description: "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/orthogonality/projections",
// //       name: "Orthogonal Projections"
// //     },
// //   }
// // }
// //    }

// // // export default function ProjectionsPage({seoData,sectionsContent , introContent}) {
// // export default function ProjectionsPage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj4Table,
// //   obj5Table,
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
// //           <div
// //             key={'obj4-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj4Table }}
// //           />,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //           <div
// //             key={'obj5-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj5Table }}
// //           />,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Orthogonal Projections</h1>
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


// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj4 aggregation, obj5 aggregation, obj9 summary capstone)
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
// import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// export async function getStaticProps(){
// const keyWords = [
//   "orthogonal projection",
//   "projection onto subspace",
//   "projection matrix",
//   "projection formula linear algebra",
//   "proj vector formula",
//   "orthogonal decomposition",
//   "projection orthogonal basis",
//   "projection matrix properties",
//   "idempotent symmetric matrix",
//   "closest point subspace",
//   "projection least squares",
//   "normal equations projection",
//   "projection onto vector",
//   "A(ATA)^-1 AT formula"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — aggregation: projection formulas by basis type (consolidates obj1, obj3, obj4)
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Project onto…</th>
//       <th style="${tableHeaders.aggregation}">Formula for the projection</th>
//       <th style="${tableHeaders.aggregation}">Requirements on the basis</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a single nonzero vector a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>a</sub>(b) = (a · b) / (a · a) · a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a subspace W with an <em>orthogonal</em> basis {u<sub>1</sub>, …, u<sub>k</sub>}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>W</sub>(b) = Σᵢ (u<sub>i</sub> · b) / (u<sub>i</sub> · u<sub>i</sub>) · u<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis pairwise orthogonal: u<sub>i</sub> · u<sub>j</sub> = 0 for i ≠ j</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a subspace W with an <em>orthonormal</em> basis {q<sub>1</sub>, …, q<sub>k</sub>}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proj<sub>W</sub>(b) = Σᵢ (q<sub>i</sub> · b) · q<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pairwise orthogonal + each ‖q<sub>i</sub>‖ = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a subspace W with an arbitrary basis (columns of A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">proj<sub>W</sub>(b) = A (AᵀA)⁻¹ Aᵀ b</td>
//       <td style="padding: 12px 15px; color: #34495e;">columns of A linearly independent (so AᵀA is invertible)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj5 — aggregation: properties of the projection matrix P = A(AᵀA)⁻¹Aᵀ
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property of P</th>
//       <th style="${tableHeaders.aggregation}">Statement</th>
//       <th style="${tableHeaders.aggregation}">Why it holds / what it means</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P² = P</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">projecting a second time changes nothing; vectors already in W are fixed</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Pᵀ = P</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">makes the projection orthogonal (residual ⊥ W); distinguishes from oblique projections, which satisfy P² = P but Pᵀ ≠ P</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complementary projection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P projects onto W<sup>⊥</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P is also symmetric and idempotent</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decomposition of every b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b = Pb + (I − P) b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique split into a W-component and a W<sup>⊥</sup>-component</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only 0 and 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vectors in W are eigenvectors for λ = 1; vectors in W<sup>⊥</sup> for λ = 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(P) = dim(W)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of independent directions preserved</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">tr(P) = dim(W)</td>
//       <td style="padding: 12px 15px; color: #34495e;">trace = sum of eigenvalues = number of eigenvalues equal to 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthonormal basis simplification</td>
//       <td style="padding: 12px 15px; color: #34495e;">P = QQᵀ when A = Q has Qᵀ Q = I</td>
//       <td style="padding: 12px 15px; color: #34495e;">the (AᵀA)⁻¹ factor disappears because QᵀQ = I</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: where projections appear across linear algebra
// // obj6 — what characterises an orthogonal projection, and what follows from it
// const projectionProperties = {
//   kicker: 'Orthogonality \u00B7 projections',
//   title: 'Properties of orthogonal projections',
//   tallyLabel: 'properties',
//   intro: 'Two conditions define the whole object, and everything below them is a consequence. Idempotence alone gives a projection; symmetry is what makes it the perpendicular one.',
//   footnote: 'Drop symmetry and $P$ still projects onto $W$, but along some other direction \u2014 an oblique projection. The residual is then no longer perpendicular, the distance is no longer minimal, and [least squares](#7) loses its justification entirely. That is how much rests on the second condition.',
//   laws: [
//     {
//       name: 'Idempotence',
//       anchor: '#6',
//       statement: '$P^2 = P$',
//       verdict: 'holds',
//       requires: 'defining condition',
//       note: 'Projecting twice changes nothing \u2014 once a vector is in $W$ it stays put, so every vector of $W$ is a fixed point of $P$. This is unusual among [linear transformations](!/linear-algebra/transformations), most of which keep changing a vector on repeated application.',
//     },
//     {
//       name: 'Symmetry',
//       anchor: '#6',
//       statement: '$P^{\\mathsf{T}} = P$',
//       verdict: 'holds',
//       requires: 'defining condition',
//       note: 'Self-adjoint with respect to the [dot product](!/linear-algebra/vectors/dot-product), meaning $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for every pair. This is the condition that makes the projection **orthogonal** rather than merely a projection \u2014 it forces the residual to be perpendicular to $W$, not just outside it.',
//     },
//     {
//       name: 'Oblique projection',
//       anchor: '#6',
//       statement: '$P^2 = P$ but $P^{\\mathsf{T}} \\neq P$',
//       verdict: 'fails',
//       verdictLabel: 'Not orthogonal',
//       failsWhen: 'symmetry is dropped',
//       commonError: 'treating idempotence alone as the definition of a projection onto $W$',
//       note: 'Still a projection, and still onto the same subspace \u2014 but along a slanted direction rather than the perpendicular one. The two conditions are independent, and this entry exists to show that the second is not implied by the first.',
//       witness: {
//         label: 'Witness',
//         lines: [
//           'P = [[1, 1], [0, 0]]',
//           'P\u00B2 = P, so it projects \u2014 onto the x-axis',
//           'P\u1D40 \u2260 P, so it projects along the line y = \u2212x, not perpendicular',
//         ],
//       },
//     },
//     {
//       name: 'Orthogonal decomposition',
//       anchor: '#2',
//       statement: '$\\mathbf{b} = P\\mathbf{b} + (\\mathbf{b} - P\\mathbf{b})$',
//       verdict: 'conditional',
//       holdsWhen: '$P$ orthogonal \u2014 both conditions',
//       note: 'Every vector splits uniquely into a part in $W$ and a part perpendicular to it. Uniqueness is what makes this a decomposition rather than merely one way of writing $\\mathbf{b}$, and it is the reason $W$ and $W^\\perp$ intersect only at the origin.',
//     },
//     {
//       name: 'Complementary projection',
//       anchor: '#2',
//       statement: '$I - P$ projects onto $W^{\\perp}$',
//       verdict: 'holds',
//       requires: '$P$ orthogonal',
//       note: 'The residual is itself a projection, onto the orthogonal complement. Check: $(I-P)^2 = I - 2P + P^2 = I - P$ by idempotence, and $(I-P)^{\\mathsf{T}} = I - P$ by symmetry \u2014 so it satisfies both defining conditions.',
//     },
//     {
//       name: 'Minimal distance',
//       anchor: '#7',
//       statement: '$\\|\\mathbf{b} - P\\mathbf{b}\\| \\leq \\|\\mathbf{b} - \\mathbf{w}\\|$ for all $\\mathbf{w} \\in W$',
//       verdict: 'conditional',
//       holdsWhen: 'equality iff $\\mathbf{w} = P\\mathbf{b}$',
//       note: 'The projection is the closest point of $W$ to $\\mathbf{b}$, and the only one achieving the minimum. This is the entire content of [least squares](#7) \u2014 the best approximation is a projection, and the perpendicularity of the residual is why no other point can do better.',
//     },
//     {
//       name: 'Eigenvalues',
//       anchor: '#5',
//       statement: '$\\lambda \\in \\{0, 1\\}$',
//       verdict: 'holds',
//       requires: 'follows from $P^2 = P$',
//       note: 'From $P\\mathbf{v} = \\lambda\\mathbf{v}$ and idempotence, $\\lambda^2 = \\lambda$, so $\\lambda$ is $0$ or $1$. The eigenvectors for $1$ span $W$, those for $0$ span $W^\\perp$, and $\\operatorname{rank}(P) = \\operatorname{tr}(P) = \\dim W$ \u2014 the trace counts the ones. See [spectral properties](!/linear-algebra/eigen/properties).',
//     },
//   ],
// }


// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Where projection appears</th>
//       <th style="${tableHeaders.summary}">What is being projected</th>
//       <th style="${tableHeaders.summary}">What the projection gives</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Component along an axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto a single direction q</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(q · b) q — the part of b along q</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best approximation in a subspace</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto subspace W</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the w ∈ W minimizing ‖b − w‖</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal decomposition of ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every b onto W and onto W<sup>⊥</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique b = Pb + (I − P) b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">Least squares</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b onto Col(A) when A x = b is inconsistent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A x̂ = Pb; residual ⊥ Col(A); normal equations AᵀA x̂ = Aᵀ b</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/gram-schmidt" style="${linkStyle}">Gram–Schmidt</a> orthogonalization</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each new basis vector onto the span of previous ones</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular remainder becomes the next orthogonal basis vector</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">columns of A successively onto previous orthonormal q&apos;s</td>
//       <td style="padding: 12px 15px; color: #34495e;">A = QR with Q orthonormal columns and R upper triangular</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Projection onto a Vector`,
// //     content: `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$:

// // $$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$

// // The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:

// // $$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$

// // ## Worked Example

// // Project $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:

// // $$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$

// // Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Orthogonal Decomposition`,
// //     content: `Every vector $\\mathbf{b} \\in \\mathbb{R}^n$ decomposes uniquely with respect to a [subspace](!/linear-algebra/vector-spaces/subspaces) $W$ as

// // $$\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}$$

// // where $\\hat{\\mathbf{b}} \\in W$ and $\\mathbf{z} \\in W^\\perp$. The component $\\hat{\\mathbf{b}}$ is the orthogonal projection of $\\mathbf{b}$ onto $W$, and $\\mathbf{z} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the perpendicular residual.

// // The projection $\\hat{\\mathbf{b}}$ is the closest point in $W$ to $\\mathbf{b}$. For any other vector $\\mathbf{w} \\in W$:

// // $$\\|\\mathbf{b} - \\mathbf{w}\\|^2 = \\|\\mathbf{z}\\|^2 + \\|\\hat{\\mathbf{b}} - \\mathbf{w}\\|^2 \\geq \\|\\mathbf{z}\\|^2 = \\|\\mathbf{b} - \\hat{\\mathbf{b}}\\|^2$$

// // The inequality follows from the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product): $\\mathbf{z}$ is orthogonal to $\\hat{\\mathbf{b}} - \\mathbf{w}$ (both $\\hat{\\mathbf{b}}$ and $\\mathbf{w}$ are in $W$, so their difference is in $W$, and $\\mathbf{z} \\in W^\\perp$). The minimum distance $\\|\\mathbf{z}\\|$ is achieved uniquely at $\\mathbf{w} = \\hat{\\mathbf{b}}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Projection with an Orthogonal Basis`,
// //     content: `When $W = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ and the [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ is orthogonal, the projection of $\\mathbf{b}$ onto $W$ decomposes into independent vector projections:

// // $$\\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\frac{\\mathbf{u}_2 \\cdot \\mathbf{b}}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2}\\,\\mathbf{u}_2 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$$

// // Each term is the projection of $\\mathbf{b}$ onto one basis vector. Orthogonality prevents interference: projecting onto $\\mathbf{u}_1$ does not affect the component along $\\mathbf{u}_2$, because $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // When the basis is [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), the denominators are all $1$:

// // $$\\text{proj}_W \\mathbf{b} = (\\mathbf{q}_1 \\cdot \\mathbf{b})\\,\\mathbf{q}_1 + (\\mathbf{q}_2 \\cdot \\mathbf{b})\\,\\mathbf{q}_2 + \\cdots + (\\mathbf{q}_k \\cdot \\mathbf{b})\\,\\mathbf{q}_k$$

// // This is the cleanest formula in all of linear algebra — $k$ dot products and $k$ scalar multiplications.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Projection with an Arbitrary Basis`,
// //     content: `When the basis for $W$ is not orthogonal, the individual vector projection formula does not apply — projecting onto one basis vector interferes with the others. Instead, the projection requires solving a system.

// // If the columns of the $m \\times k$ [matrix](!/linear-algebra/matrix) $A$ form a basis for $W$, the projection of $\\mathbf{b}$ onto $W$ is

// // $$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$$

// // This formula requires $A^TA$ to be [invertible](!/linear-algebra/matrix/inverse), which holds whenever the columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// // The derivation comes from the orthogonality condition. The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$: $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. Solving for $\\hat{\\mathbf{x}}$ gives $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$, and $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$.

// // The alternative is to first orthogonalize the basis using [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt), then use the simpler orthogonal formula. Both approaches give the same projection.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Projection Matrix`,
// //     content: `The matrix $P = A(A^TA)^{-1}A^T$ maps any vector $\\mathbf{b}$ to its projection onto $\\text{Col}(A)$: $\\hat{\\mathbf{b}} = P\\mathbf{b}$.

// // When the basis is orthonormal ($A = Q$ with $Q^TQ = I$), the formula simplifies to $P = QQ^T$.

// // The projection matrix satisfies two algebraic conditions. It is [symmetric](!/linear-algebra/matrix/types): $P^T = P$. And it is [idempotent](!/linear-algebra/matrix/types): $P^2 = P$ — projecting twice gives the same result as projecting once, because vectors already in $W$ are fixed by $P$.

// // The complementary matrix $I - P$ projects onto $W^\\perp$. It satisfies $(I - P)^T = I - P$ and $(I - P)^2 = I - P$, and for every $\\mathbf{b}$: $P\\mathbf{b} + (I - P)\\mathbf{b} = \\mathbf{b}$, decomposing $\\mathbf{b}$ into its $W$-component and its $W^\\perp$-component.

// // The [eigenvalues](!/linear-algebra/eigen) of $P$ are $0$ and $1$: vectors in $W$ map to themselves (eigenvalue $1$) and vectors in $W^\\perp$ map to zero (eigenvalue $0$). The rank of $P$ equals the [trace](!/linear-algebra/matrix/trace) of $P$, which equals $\\dim(W)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Properties of Orthogonal Projections`,
// //     content: `Orthogonal projections are characterized by two properties acting together.

// // Idempotence ($P^2 = P$): once a vector has been projected, projecting again changes nothing. Every vector in $W$ is a fixed point of $P$. This distinguishes projections from other [linear transformations](!/linear-algebra/transformations) — most transformations continue to change vectors on repeated application.

// // Symmetry ($P^T = P$): the projection is self-adjoint with respect to the dot product. This means $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for all $\\mathbf{u}, \\mathbf{v}$. The symmetry condition is what makes the projection orthogonal rather than oblique — it ensures the residual is perpendicular to $W$, not merely non-parallel.

// // A matrix satisfying $P^2 = P$ and $P^T = P$ is an orthogonal projection. A matrix satisfying $P^2 = P$ but $P^T \\neq P$ is an oblique projection — it projects onto the same subspace but along a different direction, not the perpendicular one.

// // The error $\\|\\mathbf{b} - P\\mathbf{b}\\|$ is the distance from $\\mathbf{b}$ to $W$. It is the smallest possible value of $\\|\\mathbf{b} - \\mathbf{w}\\|$ over all $\\mathbf{w} \\in W$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Projection and Least Squares`,
// //     content: `When the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has no solution — when $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the [least-squares](!/linear-algebra/orthogonality/least-squares) solution $\\hat{\\mathbf{x}}$ produces the projection of $\\mathbf{b}$ onto $\\text{Col}(A)$:

// // $$A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}} = P\\mathbf{b}$$

// // The least-squares solution does not solve $A\\mathbf{x} = \\mathbf{b}$. It solves $A\\mathbf{x} = \\hat{\\mathbf{b}}$, where $\\hat{\\mathbf{b}}$ is the closest reachable vector to $\\mathbf{b}$.

// // The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$ — it is orthogonal to every column of $A$. The condition $A^T\\mathbf{r} = \\mathbf{0}$ is exactly the normal equation $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.

// // Every least-squares problem is a projection problem. Solving least squares means projecting the target $\\mathbf{b}$ onto the column space and finding the input $\\hat{\\mathbf{x}}$ that produces the projected output.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Worked Example: Full Projection Computation`,
// //     content: `Project $\\mathbf{b} = (1, 2, 3)$ onto the subspace $W = \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$ in $\\mathbb{R}^3$.

// // The basis is not orthogonal: $(1, 0, 1) \\cdot (0, 1, 1) = 0 + 0 + 1 = 1 \\neq 0$. Use the general formula. Set $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$.

// // $$A^TA = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$$

// // $$(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$$

// // $$A^T\\mathbf{b} = \\begin{pmatrix} 1 + 0 + 3 \\\\ 0 + 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$$

// // $$\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$

// // $$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + 2\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$

// // The projection equals $\\mathbf{b}$ itself — meaning $\\mathbf{b}$ was already in $W$. The residual is $\\mathbf{0}$, confirming $\\mathbf{b} \\in \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$. Indeed: $(1, 2, 3) = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: Where Projections Appear`,
// //     content: `Projection is not a single isolated construction — it threads through least squares, Gram&ndash;Schmidt, QR decomposition, the orthogonal decomposition of ℝⁿ, and every &quot;closest point&quot; or &quot;best approximation&quot; problem in linear algebra. The table below collects each context in which projection plays a role, alongside what is being projected and what the projection produces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 6 callouts (obj2 orthogonal_decomposition direct, obj3 projection_onto_orthonormal_basis direct, obj4 projection_onto_subspace direct, obj5 orthonormal_columns_projection inline-promote + complementary_projection prose-insert, obj6 projection_matrix_properties prose-insert)

// const sectionsContent = {
//   obj1: {
//     title: `Projection onto a Vector`,
//     content: `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$:

// $$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$

// The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:

// $$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$

// ## Worked Example

// Project $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:

// $$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$

// Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Orthogonal Decomposition`,
//     content: `Every vector $\\mathbf{b} \\in \\mathbb{R}^n$ decomposes uniquely with respect to a [subspace](!/linear-algebra/vector-spaces/subspaces) $W$ as

// @academic[formula_callout:orthogonal_decomposition|Orthogonal Decomposition|$$\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}, \\quad \\hat{\\mathbf{b}} \\in W, \\ \\mathbf{z} \\in W^\\perp$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthogonal_decomposition]@

// The component $\\hat{\\mathbf{b}}$ is the orthogonal projection of $\\mathbf{b}$ onto $W$, and $\\mathbf{z} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the perpendicular residual.

// The projection $\\hat{\\mathbf{b}}$ is the closest point in $W$ to $\\mathbf{b}$. For any other vector $\\mathbf{w} \\in W$:

// $$\\|\\mathbf{b} - \\mathbf{w}\\|^2 = \\|\\mathbf{z}\\|^2 + \\|\\hat{\\mathbf{b}} - \\mathbf{w}\\|^2 \\geq \\|\\mathbf{z}\\|^2 = \\|\\mathbf{b} - \\hat{\\mathbf{b}}\\|^2$$

// The inequality follows from the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product): $\\mathbf{z}$ is orthogonal to $\\hat{\\mathbf{b}} - \\mathbf{w}$ (both $\\hat{\\mathbf{b}}$ and $\\mathbf{w}$ are in $W$, so their difference is in $W$, and $\\mathbf{z} \\in W^\\perp$). The minimum distance $\\|\\mathbf{z}\\|$ is achieved uniquely at $\\mathbf{w} = \\hat{\\mathbf{b}}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Projection with an Orthogonal Basis`,
//     content: `When $W = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ and the [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ is orthogonal, the projection of $\\mathbf{b}$ onto $W$ decomposes into independent vector projections:

// $$\\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\frac{\\mathbf{u}_2 \\cdot \\mathbf{b}}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2}\\,\\mathbf{u}_2 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$$

// Each term is the projection of $\\mathbf{b}$ onto one basis vector. Orthogonality prevents interference: projecting onto $\\mathbf{u}_1$ does not affect the component along $\\mathbf{u}_2$, because $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// When the basis is [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), the denominators are all $1$:

// @academic[formula_callout:projection_onto_orthonormal_basis|Projection onto Orthonormal Basis|$$\\text{proj}_W \\mathbf{b} = \\sum_{i=1}^{k} (\\mathbf{q}_i \\cdot \\mathbf{b})\\,\\mathbf{q}_i$$]@
// @academic[formulas_link:/linear-algebra/formulas#projection_onto_orthonormal_basis]@

// This is the cleanest formula in all of linear algebra — $k$ dot products and $k$ scalar multiplications.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Projection with an Arbitrary Basis`,
//     content: `When the basis for $W$ is not orthogonal, the individual vector projection formula does not apply — projecting onto one basis vector interferes with the others. Instead, the projection requires solving a system.

// If the columns of the $m \\times k$ [matrix](!/linear-algebra/matrix) $A$ form a basis for $W$, the projection of $\\mathbf{b}$ onto $W$ is

// @academic[formula_callout:projection_onto_subspace|Projection onto Subspace|$$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$$]@
// @academic[formulas_link:/linear-algebra/formulas#projection_onto_subspace]@

// This formula requires $A^TA$ to be [invertible](!/linear-algebra/matrix/inverse), which holds whenever the columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

// The derivation comes from the orthogonality condition. The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$: $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. Solving for $\\hat{\\mathbf{x}}$ gives $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$, and $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$.

// The alternative is to first orthogonalize the basis using [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt), then use the simpler orthogonal formula. Both approaches give the same projection.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Projection Matrix`,
//     content: `The matrix $P = A(A^TA)^{-1}A^T$ maps any vector $\\mathbf{b}$ to its projection onto $\\text{Col}(A)$: $\\hat{\\mathbf{b}} = P\\mathbf{b}$.

// When the basis is orthonormal ($A = Q$ with $Q^TQ = I$), the formula simplifies:

// @academic[formula_callout:orthonormal_columns_projection|Orthonormal Columns Projection|$$P = QQ^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthonormal_columns_projection]@

// The projection matrix satisfies two algebraic conditions. It is [symmetric](!/linear-algebra/matrix/types): $P^T = P$. And it is [idempotent](!/linear-algebra/matrix/types): $P^2 = P$ — projecting twice gives the same result as projecting once, because vectors already in $W$ are fixed by $P$.

// The complementary matrix $I - P$ projects onto the orthogonal complement $W^\\perp$:

// @academic[formula_callout:complementary_projection|Complementary Projection|$$I - P \\text{ projects onto } W^\\perp$$]@
// @academic[formulas_link:/linear-algebra/formulas#complementary_projection]@

// It satisfies $(I - P)^T = I - P$ and $(I - P)^2 = I - P$, and for every $\\mathbf{b}$: $P\\mathbf{b} + (I - P)\\mathbf{b} = \\mathbf{b}$, decomposing $\\mathbf{b}$ into its $W$-component and its $W^\\perp$-component.

// The [eigenvalues](!/linear-algebra/eigen) of $P$ are $0$ and $1$: vectors in $W$ map to themselves (eigenvalue $1$) and vectors in $W^\\perp$ map to zero (eigenvalue $0$). The rank of $P$ equals the [trace](!/linear-algebra/matrix/trace) of $P$, which equals $\\dim(W)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Properties of Orthogonal Projections`,
//     content: `Orthogonal projections are characterized by two properties acting together:

// @academic[formula_callout:projection_matrix_properties|Projection Matrix Properties|$$P^2 = P, \\quad P^T = P$$]@
// @academic[formulas_link:/linear-algebra/formulas#projection_matrix_properties]@

// Idempotence ($P^2 = P$): once a vector has been projected, projecting again changes nothing. Every vector in $W$ is a fixed point of $P$. This distinguishes projections from other [linear transformations](!/linear-algebra/transformations) — most transformations continue to change vectors on repeated application.

// Symmetry ($P^T = P$): the projection is self-adjoint with respect to the dot product. This means $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for all $\\mathbf{u}, \\mathbf{v}$. The symmetry condition is what makes the projection orthogonal rather than oblique — it ensures the residual is perpendicular to $W$, not merely non-parallel.

// A matrix satisfying $P^2 = P$ and $P^T = P$ is an orthogonal projection. A matrix satisfying $P^2 = P$ but $P^T \\neq P$ is an oblique projection — it projects onto the same subspace but along a different direction, not the perpendicular one.

// The error $\\|\\mathbf{b} - P\\mathbf{b}\\|$ is the distance from $\\mathbf{b}$ to $W$. It is the smallest possible value of $\\|\\mathbf{b} - \\mathbf{w}\\|$ over all $\\mathbf{w} \\in W$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Projection and Least Squares`,
//     content: `When the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has no solution — when $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the [least-squares](!/linear-algebra/orthogonality/least-squares) solution $\\hat{\\mathbf{x}}$ produces the projection of $\\mathbf{b}$ onto $\\text{Col}(A)$:

// $$A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}} = P\\mathbf{b}$$

// The least-squares solution does not solve $A\\mathbf{x} = \\mathbf{b}$. It solves $A\\mathbf{x} = \\hat{\\mathbf{b}}$, where $\\hat{\\mathbf{b}}$ is the closest reachable vector to $\\mathbf{b}$.

// The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$ — it is orthogonal to every column of $A$. The condition $A^T\\mathbf{r} = \\mathbf{0}$ is exactly the normal equation $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.

// Every least-squares problem is a projection problem. Solving least squares means projecting the target $\\mathbf{b}$ onto the column space and finding the input $\\hat{\\mathbf{x}}$ that produces the projected output.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Worked Example: Full Projection Computation`,
//     content: `Project $\\mathbf{b} = (1, 2, 3)$ onto the subspace $W = \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$ in $\\mathbb{R}^3$.

// The basis is not orthogonal: $(1, 0, 1) \\cdot (0, 1, 1) = 0 + 0 + 1 = 1 \\neq 0$. Use the general formula. Set $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$.

// $$A^TA = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$$

// $$(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$$

// $$A^T\\mathbf{b} = \\begin{pmatrix} 1 + 0 + 3 \\\\ 0 + 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$$

// $$\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$

// $$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + 2\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$

// The projection equals $\\mathbf{b}$ itself — meaning $\\mathbf{b}$ was already in $W$. The residual is $\\mathbf{0}$, confirming $\\mathbf{b} \\in \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$. Indeed: $(1, 2, 3) = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Where Projections Appear`,
//     content: `Projection is not a single isolated construction — it threads through least squares, Gram&ndash;Schmidt, QR decomposition, the orthogonal decomposition of ℝⁿ, and every &quot;closest point&quot; or &quot;best approximation&quot; problem in linear algebra. The table below collects each context in which projection plays a role, alongside what is being projected and what the projection produces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   title: `The Closest Point in a Subspace`,
//   content: `The orthogonal projection of a vector onto a subspace is the point in the subspace closest to the original vector. The residual — the difference between the vector and its projection — is perpendicular to the subspace. This orthogonal decomposition is the geometric engine behind least squares, the QR decomposition, and every approximation problem in linear algebra.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the formula for projecting a vector onto another vector?",
//     answer: "The projection of b onto a nonzero vector a is proj_a(b) = (a·b / a·a) · a. The scalar a·b / a·a gives the component of b in the direction of a, and the residual b minus the projection is orthogonal to a.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the orthogonal decomposition of a vector?",
//     answer: "Every vector b in Rⁿ decomposes uniquely as b = b̂ + z, where b̂ is the orthogonal projection onto a subspace W and z is the perpendicular residual in W⊥. The projection b̂ is the closest point in W to b.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you project onto a subspace with a non-orthogonal basis?",
//     answer: "If the columns of matrix A form a basis for W, the projection of b onto W is b̂ = A(AᵀA)⁻¹Aᵀb. This formula comes from requiring the residual b − Ab̂ to be orthogonal to every column of A, which yields the normal equations AᵀAx̂ = Aᵀb.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "What are the properties of a projection matrix?",
//     answer: "An orthogonal projection matrix P satisfies two conditions: it is symmetric (Pᵀ = P) and idempotent (P² = P). Symmetry ensures the projection is orthogonal rather than oblique. Idempotence means projecting twice gives the same result as projecting once.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "How is projection related to least squares?",
//     answer: "When Ax = b has no exact solution, the least-squares solution x̂ produces the projection of b onto the column space of A. The residual b − Ax̂ is orthogonal to the column space, and x̂ satisfies the normal equations AᵀAx̂ = Aᵀb.",
//     sectionId: "7"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Orthogonal Projections",
//     "description": "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
//     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections",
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
//       "name": "Orthogonal Projections"
//     },
//     "teaches": [
//       "Projection of a vector onto another vector",
//       "Orthogonal decomposition into subspace and complement",
//       "Projection using orthogonal and orthonormal bases",
//       "General projection formula A(AᵀA)⁻¹Aᵀ",
//       "Projection matrix properties: symmetry and idempotence",
//       "Connection between projection and least squares"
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
//         "name": "Orthogonality",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Projections",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections"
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
// //         title: "Projections | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/linear-algebra/orthogonality/projections",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj4Table,
//     obj5Table,
//     summaryTable,
//     projectionProperties,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Projections: Formulas & Matrix Properties | Learn Math Class",
//       description: "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/orthogonality/projections",
//       name: "Orthogonal Projections"
//     },
//   }
// }
//    }

// // export default function ProjectionsPage({seoData,sectionsContent , introContent}) {
// export default function ProjectionsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj4Table,
//   obj5Table,
//   summaryTable,
//   projectionProperties,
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
//           <div
//             key={'obj4-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj4Table }}
//           />,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div
//             key={'obj5-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj5Table }}
//           />,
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
//             id="projection-properties"
//             title="Properties of orthogonal projections"
//             source="/linear-algebra/orthogonality/projections"
//           >
//             <PropertyLawCard data={projectionProperties} theme="navy" />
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
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Orthogonal Projections</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj4 aggregation, obj5 aggregation, obj9 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import MatrixOperation from '@/app/components/infographics/linear-algebra/MatrixOperation'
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
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import projectionDiagrams from '@/app/components/linear-algebra copy/matrix/projectionDiagrams'
import projection2dDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/projection/projectionDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laOrthoNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-orthogonality'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Orthogonal projection drops a vector onto a line or a subspace. The page covers projection onto a vector, the orthogonal decomposition, projection with an orthogonal basis and with any basis, the projection matrix P = A(AᵀA)⁻¹Aᵀ and its properties, and how projection solves least squares.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="28" stroke="#9DB8D6" stroke-width="1" stroke-linecap="round"/><line x1="14" y1="50" x2="39.121764169233465" y2="15.216018842599821" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="40.0,14.0 39.3,18.1 36.3,16.0" fill="#185FA5"/><line x1="14" y1="50" x2="48.59550623364643" y2="37.026685162382584" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="50.0,36.5 47.1,39.5 45.8,36.1" fill="#854F0B"/><line x1="40" y1="14" x2="50" y2="36.5" stroke="#27500A" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="40" y="66" font-family="Georgia,serif" font-size="9" fill="#854F0B" text-anchor="middle" font-style="italic">proj&#7525; u</text><text x="40" y="77" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">drop a vector onto a line</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Where Projections Appear"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Where projection appears","features":[{"id":"c1","name":"What is being projected","type":"text"},{"id":"c2","name":"What the projection gives","type":"text"}],"items":[{"id":"r1","name":"Component along an axis","values":{"c1":"vector b onto a single direction q","c2":"(q · b) q — the part of b along q"}},{"id":"r2","name":"Best approximation in a subspace","values":{"c1":"vector b onto subspace W","c2":"the w ∈ W minimizing ‖b − w‖"}},{"id":"r3","name":"Orthogonal decomposition of ℝⁿ","values":{"c1":"every b onto W and onto W$^{⊥}$","c2":"unique b = Pb + (I − P) b"}},{"id":"r4","name":"[Least squares](!/linear-algebra/orthogonality/least-squares)","values":{"c1":"b onto Col(A) when A x = b is inconsistent","c2":"A x̂ = Pb; residual ⊥ Col(A); normal equations AᵀA x̂ = Aᵀ b"}},{"id":"r5","name":"[Gram–Schmidt](!/linear-algebra/orthogonality/gram-schmidt) orthogonalization","values":{"c1":"each new basis vector onto the span of previous ones","c2":"perpendicular remainder becomes the next orthogonal basis vector"}},{"id":"r6","name":"[QR decomposition](!/linear-algebra/decompositions/qr)","values":{"c1":"columns of A successively onto previous orthonormal q's","c2":"A = QR with Q orthonormal columns and R upper triangular"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("The Projection Matrix"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property of P","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Why it holds / what it means","type":"text"}],"items":[{"id":"r1","name":"Idempotent","values":{"c1":"P² = P","c2":"projecting a second time changes nothing; vectors already in W are fixed"}},{"id":"r2","name":"Symmetric","values":{"c1":"Pᵀ = P","c2":"makes the projection orthogonal (residual ⊥ W); distinguishes from oblique projections, which satisfy P² = P but Pᵀ ≠ P"}},{"id":"r3","name":"Complementary projection","values":{"c1":"I − P projects onto W$^{⊥}$","c2":"I − P is also symmetric and idempotent"}},{"id":"r4","name":"Decomposition of every b","values":{"c1":"b = Pb + (I − P) b","c2":"unique split into a W-component and a W$^{⊥}$-component"}},{"id":"r5","name":"[Eigenvalues](!/linear-algebra/eigen)","values":{"c1":"only 0 and 1","c2":"vectors in W are eigenvectors for λ = 1; vectors in W$^{⊥}$ for λ = 0"}},{"id":"r6","name":"Rank","values":{"c1":"rank(P) = dim(W)","c2":"number of independent directions preserved"}},{"id":"r7","name":"[Trace](!/linear-algebra/matrix/trace)","values":{"c1":"tr(P) = dim(W)","c2":"trace = sum of eigenvalues = number of eigenvalues equal to 1"}},{"id":"r8","name":"Orthonormal basis simplification","values":{"c1":"P = QQᵀ when A = Q has Qᵀ Q = I","c2":"the (AᵀA)⁻¹ factor disappears because QᵀQ = I"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find an orthogonal projection", href: "/linear-algebra/orthogonality/methods/orthogonal-projection", desc: "Project a vector onto a line, a plane or a subspace; split it into a part inside and a part perpendicular.", level: "composite", here: "#3" },
    ] },
    { title: "More orthogonality methods", items: [
      { skill: "Apply the Gram-Schmidt process", href: "/linear-algebra/orthogonality/methods/gram-schmidt", desc: "Turn any basis into an orthogonal one: subtract projections one vector at a time, then normalize.", level: "composite" },
      { skill: "Solve a least-squares problem", href: "/linear-algebra/orthogonality/methods/least-squares", desc: "When $A\\mathbf{x} = \\mathbf{b}$ has no solution, solve the normal equations for the closest fit.", level: "composite" },
      { skill: "Check if a set is orthogonal or orthonormal", href: "/linear-algebra/orthogonality/methods/orthogonal-set-check", desc: "Dot every pair: all zero means orthogonal; unit lengths as well means orthonormal.", level: "composite" },
    ] },
    { title: "Vector methods", items: [
      { skill: "Project one vector onto another", href: "/linear-algebra/vectors/methods/vector-projection", desc: "Scale the target vector by the dot product over its squared length; the rest is perpendicular.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/orthogonality/methods", label: "All orthogonality methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/orthogonality/projections')
const keyWords = [
  "orthogonal projection",
  "projection onto subspace",
  "projection matrix",
  "projection formula linear algebra",
  "proj vector formula",
  "orthogonal decomposition",
  "projection orthogonal basis",
  "projection matrix properties",
  "idempotent symmetric matrix",
  "closest point subspace",
  "projection least squares",
  "normal equations projection",
  "projection onto vector",
  "A(ATA)^-1 AT formula"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — aggregation: projection formulas by basis type (consolidates obj1, obj3, obj4)
// obj4 — four projection formulas, ordered by how much the basis is assumed
const projectionFormulas = {
  kicker: 'Orthogonality \u00B7 projection formulas',
  title: 'Four formulas, one operation',
  tallyLabel: 'cases',
  intro: 'All four compute the same thing \u2014 the closest point of the target to $\\mathbf{b}$. They differ only in what is assumed about the basis, and the formula gets simpler as the assumption gets stronger.',
  footnote: 'Reading upward is the argument for [Gram\u2013Schmidt](!/linear-algebra/orthogonality/gram-schmidt). The general formula needs a matrix inverse; orthogonality removes the coupling between coefficients; normalisation removes the denominators. Each assumption bought by preprocessing is a computation avoided on every projection afterwards.',
  slots: [
    { key: 'formula',  label: 'formula' },
    { key: 'requires', label: 'requires' },
    { key: 'cost',     label: 'cost per projection' },
  ],
  groups: [
    {
      heading: 'Onto a single vector',
      types: [
        {
          name: 'A line',
          anchor: '#1',
          shape: 'diagonal',
          condition: 'the target is $\\operatorname{Span}\\{\\mathbf{a}\\}$',
          properties: {
            formula: '$\\dfrac{\\mathbf{b} \\cdot \\mathbf{a}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$',
            requires: '$\\mathbf{a} \\neq \\mathbf{0}$',
            cost: 'two dot products',
          },
          note: 'The base case, and the one every formula below is built from. The denominator is what normalisation removes \u2014 for a unit vector it is $1$ and disappears.',
        },
      ],
    },
    {
      heading: 'Onto a subspace \u2014 basis assumed orthogonal',
      types: [
        {
          name: 'Orthogonal basis',
          anchor: '#3',
          shape: 'block',
          condition: '$\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$',
          properties: {
            formula: '$\\sum \\dfrac{\\mathbf{b} \\cdot \\mathbf{u}_i}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i$',
            requires: 'pairwise orthogonal, nonzero',
            cost: '$2k$ dot products',
          },
          note: 'A sum of independent line projections. Orthogonality is what makes the terms independent \u2014 each coefficient can be computed without knowing the others, and adding a basis vector does not disturb them.',
        },
        {
          name: 'Orthonormal basis',
          anchor: '#3',
          shape: 'identity',
          condition: 'orthogonal **and** $\\|\\mathbf{q}_i\\| = 1$',
          properties: {
            formula: '$\\sum (\\mathbf{b} \\cdot \\mathbf{q}_i)\\,\\mathbf{q}_i$',
            requires: 'pairwise orthogonal, unit length',
            cost: '$k$ dot products',
          },
          note: 'The denominators vanish because each is $1$. This is the form worth arranging for \u2014 see [orthonormal operations](!/linear-algebra/orthogonality/orthogonal-sets), where every operation simplifies the same way.',
        },
      ],
    },
    {
      heading: 'Onto a subspace \u2014 nothing assumed',
      types: [
        {
          name: 'Arbitrary basis',
          anchor: '#4',
          shape: 'dense',
          condition: 'columns of $A$ span the target',
          properties: {
            formula: '$A(A^{\\mathsf{T}}A)^{-1}A^{\\mathsf{T}}\\mathbf{b}$',
            requires: 'columns of $A$ independent',
            cost: 'a $k \\times k$ inverse',
          },
          note: 'The general case, and the expensive one. $(A^{\\mathsf{T}}A)^{-1}$ exists exactly when the columns are independent \u2014 and when they happen to be orthonormal, $A^{\\mathsf{T}}A = I$ and this collapses to the row above.',
        },
      ],
    },
  ],
}

// obj5 — aggregation: properties of the projection matrix P = A(AᵀA)⁻¹Aᵀ
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property of P</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Why it holds / what it means</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P² = P</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">projecting a second time changes nothing; vectors already in W are fixed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Pᵀ = P</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">makes the projection orthogonal (residual ⊥ W); distinguishes from oblique projections, which satisfy P² = P but Pᵀ ≠ P</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complementary projection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P projects onto W<sup>⊥</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">I − P is also symmetric and idempotent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decomposition of every b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b = Pb + (I − P) b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique split into a W-component and a W<sup>⊥</sup>-component</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/eigen" style="${linkStyle}">Eigenvalues</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only 0 and 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vectors in W are eigenvectors for λ = 1; vectors in W<sup>⊥</sup> for λ = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(P) = dim(W)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of independent directions preserved</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a></td>
      <td style="padding: 12px 15px; color: #34495e;">tr(P) = dim(W)</td>
      <td style="padding: 12px 15px; color: #34495e;">trace = sum of eigenvalues = number of eigenvalues equal to 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthonormal basis simplification</td>
      <td style="padding: 12px 15px; color: #34495e;">P = QQᵀ when A = Q has Qᵀ Q = I</td>
      <td style="padding: 12px 15px; color: #34495e;">the (AᵀA)⁻¹ factor disappears because QᵀQ = I</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: where projections appear across linear algebra
// obj6 — what characterises an orthogonal projection, and what follows from it
const projectionProperties = {
  kicker: 'Orthogonality \u00B7 projections',
  title: 'Properties of orthogonal projections',
  tallyLabel: 'properties',
  intro: 'Two conditions define the whole object, and everything below them is a consequence. Idempotence alone gives a projection; symmetry is what makes it the perpendicular one.',
  footnote: 'Drop symmetry and $P$ still projects onto $W$, but along some other direction \u2014 an oblique projection. The residual is then no longer perpendicular, the distance is no longer minimal, and [least squares](#7) loses its justification entirely. That is how much rests on the second condition.',
  laws: [
    {
      name: 'Idempotence',
      anchor: '#6',
      statement: '$P^2 = P$',
      verdict: 'holds',
      requires: 'defining condition',
      note: 'Projecting twice changes nothing \u2014 once a vector is in $W$ it stays put, so every vector of $W$ is a fixed point of $P$. This is unusual among [linear transformations](!/linear-algebra/transformations), most of which keep changing a vector on repeated application.',
    },
    {
      name: 'Symmetry',
      anchor: '#6',
      statement: '$P^{\\mathsf{T}} = P$',
      verdict: 'holds',
      requires: 'defining condition',
      note: 'Self-adjoint with respect to the [dot product](!/linear-algebra/vectors/dot-product), meaning $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for every pair. This is the condition that makes the projection **orthogonal** rather than merely a projection \u2014 it forces the residual to be perpendicular to $W$, not just outside it.',
    },
    {
      name: 'Oblique projection',
      anchor: '#6',
      statement: '$P^2 = P$ but $P^{\\mathsf{T}} \\neq P$',
      verdict: 'fails',
      verdictLabel: 'Not orthogonal',
      failsWhen: 'symmetry is dropped',
      commonError: 'treating idempotence alone as the definition of a projection onto $W$',
      note: 'Still a projection, and still onto the same subspace \u2014 but along a slanted direction rather than the perpendicular one. The two conditions are independent, and this entry exists to show that the second is not implied by the first.',
      witness: {
        label: 'Witness',
        lines: [
          'P = [[1, 1], [0, 0]]',
          'P\u00B2 = P, so it projects \u2014 onto the x-axis',
          'P\u1D40 \u2260 P, so it projects along the line y = \u2212x, not perpendicular',
        ],
      },
    },
    {
      name: 'Orthogonal decomposition',
      anchor: '#2',
      statement: '$\\mathbf{b} = P\\mathbf{b} + (\\mathbf{b} - P\\mathbf{b})$',
      verdict: 'conditional',
      holdsWhen: '$P$ orthogonal \u2014 both conditions',
      note: 'Every vector splits uniquely into a part in $W$ and a part perpendicular to it. Uniqueness is what makes this a decomposition rather than merely one way of writing $\\mathbf{b}$, and it is the reason $W$ and $W^\\perp$ intersect only at the origin.',
    },
    {
      name: 'Complementary projection',
      anchor: '#2',
      statement: '$I - P$ projects onto $W^{\\perp}$',
      verdict: 'holds',
      requires: '$P$ orthogonal',
      note: 'The residual is itself a projection, onto the orthogonal complement. Check: $(I-P)^2 = I - 2P + P^2 = I - P$ by idempotence, and $(I-P)^{\\mathsf{T}} = I - P$ by symmetry \u2014 so it satisfies both defining conditions.',
    },
    {
      name: 'Minimal distance',
      anchor: '#2',
      statement: '$\\|\\mathbf{b} - P\\mathbf{b}\\| \\leq \\|\\mathbf{b} - \\mathbf{w}\\|$ for all $\\mathbf{w} \\in W$',
      verdict: 'conditional',
      holdsWhen: 'equality iff $\\mathbf{w} = P\\mathbf{b}$',
      note: 'The projection is the closest point of $W$ to $\\mathbf{b}$, and the only one achieving the minimum. This is the entire content of [least squares](#7) \u2014 the best approximation is a projection, and the perpendicularity of the residual is why no other point can do better.',
    },
    {
      name: 'Eigenvalues',
      anchor: '#5',
      statement: '$\\lambda \\in \\{0, 1\\}$',
      verdict: 'holds',
      requires: 'follows from $P^2 = P$',
      note: 'From $P\\mathbf{v} = \\lambda\\mathbf{v}$ and idempotence, $\\lambda^2 = \\lambda$, so $\\lambda$ is $0$ or $1$. The eigenvectors for $1$ span $W$, those for $0$ span $W^\\perp$, and $\\operatorname{rank}(P) = \\operatorname{tr}(P) = \\dim W$ \u2014 the trace counts the ones. See [spectral properties](!/linear-algebra/eigen/properties).',
    },
  ],
}


const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Where projection appears</th>
      <th style="${tableHeaders.summary}">What is being projected</th>
      <th style="${tableHeaders.summary}">What the projection gives</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Component along an axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto a single direction q</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(q · b) q — the part of b along q</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best approximation in a subspace</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector b onto subspace W</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the w ∈ W minimizing ‖b − w‖</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Orthogonal decomposition of ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every b onto W and onto W<sup>⊥</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique b = Pb + (I − P) b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/least-squares" style="${linkStyle}">Least squares</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b onto Col(A) when A x = b is inconsistent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A x̂ = Pb; residual ⊥ Col(A); normal equations AᵀA x̂ = Aᵀ b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/gram-schmidt" style="${linkStyle}">Gram–Schmidt</a> orthogonalization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each new basis vector onto the span of previous ones</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular remainder becomes the next orthogonal basis vector</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a></td>
      <td style="padding: 12px 15px; color: #34495e;">columns of A successively onto previous orthonormal q&apos;s</td>
      <td style="padding: 12px 15px; color: #34495e;">A = QR with Q orthonormal columns and R upper triangular</td>
    </tr>
  </tbody>
</table>
`



// formulas-injected: v1 | 2026-06-16 | 6 callouts (obj2 orthogonal_decomposition direct, obj3 projection_onto_orthonormal_basis direct, obj4 projection_onto_subspace direct, obj5 orthonormal_columns_projection inline-promote + complementary_projection prose-insert, obj6 projection_matrix_properties prose-insert)

// Concept introduction (section 1, "Projection onto a Vector") — template
// H, open question. Running instance: the point on the line through
// a = (1, 1) closest to b = (3, 4), found at (3.5, 3.5). Old obj1 text is
// kept in sectionsContent.obj1, unused; its four formula boxes, pitfall
// aside, five passages, the heading line and the ontovector demo frame with
// its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciNearTable = ciTableOpen(['point t·(1, 1) on the line', 'leftover b − point', 'distance to b', 'leftover · (1, 1)']) +
  ciRow(['(2, 2)', '(1, 2)', '2.24', '3']) +
  ciRow(['(3, 3)', '(0, 1)', '1', '1'], { shade: true }) +
  ciRow(['(3.5, 3.5)', '(−0.5, 0.5)', '0.71 — the smallest', '0'], { color: '#2563EB', cols: [2, 3] }) +
  ciRow(['(4, 4)', '(−1, 0)', '1', '−1'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Projection onto a Vector`,
    content: `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is [the point on the line through](https://linearalgebranotes.com/vectors/vector-projection#rule-closest-point) $\\mathbf{a}$ nearest to $\\mathbf{b}$:

@academic[formula_callout:Projection onto a Vector
$$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$]@

The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:

@academic[formula_callout:Projection onto a Vector
$$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$]@

## Worked Example

[Project](https://calculatematrix.com/vector-calculators/vector-projection#walkthrough) $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:

@academic[formula_callout:Projection onto a Vector
$$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$]@

Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.

@academic[pitfall,aside:true,width:35%:Dividing by the length instead of its square
Dividing $\\mathbf{a} \\cdot \\mathbf{b} = 7$ by $\\|\\mathbf{a}\\| = \\sqrt{3}$ instead of $\\mathbf{a} \\cdot \\mathbf{a} = 3$ gives $\\frac{7}{\\sqrt{3}}(1, 1, 1)$, of length $7$, more than $\\|\\mathbf{b}\\| = 5$. The projection is $\\frac{7}{3}(1, 1, 1)$.
[Read more](!#pitfall-dividing-by-the-length-instead-of-its-square)]@

[The residual check is the quickest test](https://linearalgebranotes.com/vectors/vector-projection#rule-perpendicular-error) of a computed projection. Only one multiple of $\\mathbf{a}$ leaves a remainder perpendicular to $\\mathbf{a}$, so a slip in the coefficient shows up as a nonzero dot product. A second test is size: the projection and the residual are the two legs of a right triangle whose hypotenuse is $\\mathbf{b}$, so the projection is never longer than $\\mathbf{b}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Projection Notation`,
    lead: `A subscript that names the target, the hat's second job in this subject, and the letter P moonlighting for the third time.`,
    inherited: `The dot and its bars — [dot product notation](!/linear-algebra/vectors/dot-product#notation); $W^{\\perp}$ — [inner product notation](!/linear-algebra/orthogonality/inner-product#notation); the hat's first job — [norm notation](!/linear-algebra/vectors/magnitude#notation).`,
    entries: [
      {
        id: 'proj-subscript',
        tex: `$\\text{proj}_{\\mathbf{a}}\\mathbf{b}$ · $\\text{proj}_{W}\\mathbf{b}$`,
        read: `The projection of b onto a; onto W`,
        means: `The subscript names the **target** — onto what — and the argument is the vector being projected. Onto a vector in **Projection onto a Vector** above; onto a whole subspace as the sections below build up.`,
        cases: `The subscript's species matters: $\\text{proj}_{\\mathbf{a}}$ lands on a line, $\\text{proj}_{W}$ on a subspace of any dimension — same word-operator, widening target.`,
        alsoWritten: `$P_W\\mathbf{b}$ — the matrix form, once **The Projection Matrix** below is built; $\\hat{\\mathbf{b}}$ — the hat shorthand of the next entry.`,
        confusedWith: `A component index. $\\text{proj}_{\\mathbf{a}}$ is not the “$\\mathbf{a}$-th” anything — the subscript is a destination, joining the basis-labels of [coordinate notation](!/linear-algebra/vector-spaces/basis#notation) in the family of subscripts that name rather than count.`,
      },
      {
        id: 'estimate-hat',
        tex: `$\\hat{\\mathbf{b}}$ · $\\hat{\\mathbf{x}}$`,
        read: `b hat — the projection; x hat — the least-squares solution`,
        means: `The hat's second job in linear algebra: **best approximation of**. $\\hat{\\mathbf{b}}$ is the closest point to $\\mathbf{b}$ inside $W$ — the decomposition $\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}$ of **The Orthogonal Decomposition** below — and $\\hat{\\mathbf{x}}$ the closest-fit solution in [least squares](!/linear-algebra/orthogonality/least-squares).`,
        cases: `Two hats now live in this subject: the [unit-vector hat](!/linear-algebra/vectors/magnitude#notation) promises norm one; this one promises nearness. Bold-letter context usually decides — $\\hat{\\mathbf{u}}$ tends to be unit, $\\hat{\\mathbf{b}}$, $\\hat{\\mathbf{x}}$ tend to be estimates.`,
        alsoWritten: `$\\mathbf{b}_{W}$ or $\\mathbf{b}_{\\parallel}$ in some texts — subscript-flavoured alternatives that free the hat for unit vectors.`,
        confusedWith: `Statistics arrived here first: the estimator hat $\\hat{p}$, $\\hat{\\beta}$ **is** this hat — least squares is where the two fields share one convention honestly, not a collision at all.`,
      },
      {
        id: 'projection-matrix-p',
        tex: `$P = A(A^{T}A)^{-1}A^{T}$, $\\quad P^2 = P$`,
        read: `The projection matrix; applying it twice changes nothing`,
        means: `The letter $P$'s third job on this site: [change-of-basis](!/linear-algebra/vector-spaces/basis#notation) matrix, [permutation](!/linear-algebra/matrix/types#12) matrix, and now projection — built in **The Projection Matrix** below. The equation $P^2 = P$ is idempotence written as notation: project twice, land in the same place.`,
        cases: `Orthogonal projections add symmetry: $P^{T} = P$. The pair $P^2 = P = P^{T}$ **characterizes** orthogonal projection matrices — two equations serving as a definition.`,
        alsoWritten: `$P_W$ with the target as subscript, matching $\\text{proj}_{W}$; $\\Pi$ in texts that need $P$ elsewhere.`,
        confusedWith: `Invertibility. $P^2 = P$ makes $P$ singular whenever $W \\neq \\mathbb{R}^n$ — projection **discards** the $W^{\\perp}$ component, and discarded information is exactly what an [inverse](!/linear-algebra/matrix/inverse#notation) cannot recover.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/orthogonality`,
    parentLabel: `Orthogonality`,
  },
  obj2: {
    title: `The Orthogonal Decomposition`,
    content: `Every vector $\\mathbf{b} \\in \\mathbb{R}^n$ [decomposes uniquely](https://linearalgebranotes.com/orthogonality/orthogonal-complement#rule-direct-sum) with respect to a [subspace](!/linear-algebra/vector-spaces/subspaces) $W$ as

@academic[formula_callout:orthogonal_decomposition|Orthogonal Decomposition|$$\\mathbf{b} = \\hat{\\mathbf{b}} + \\mathbf{z}, \\quad \\hat{\\mathbf{b}} \\in W, \\ \\mathbf{z} \\in W^\\perp$$]@
@academic[formulas_link:/linear-algebra/formulas#orthogonal_decomposition]@

The component $\\hat{\\mathbf{b}}$ is the orthogonal projection of $\\mathbf{b}$ onto $W$, and $\\mathbf{z} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the perpendicular residual.

The projection $\\hat{\\mathbf{b}}$ is the closest point in $W$ to $\\mathbf{b}$. For any other vector $\\mathbf{w} \\in W$:

@academic[formula_callout:The Orthogonal Decomposition
$$\\|\\mathbf{b} - \\mathbf{w}\\|^2 = \\|\\mathbf{z}\\|^2 + \\|\\hat{\\mathbf{b}} - \\mathbf{w}\\|^2 \\geq \\|\\mathbf{z}\\|^2 = \\|\\mathbf{b} - \\hat{\\mathbf{b}}\\|^2$$]@



The inequality follows from the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product): $\\mathbf{z}$ is orthogonal to $\\hat{\\mathbf{b}} - \\mathbf{w}$ (both $\\hat{\\mathbf{b}}$ and $\\mathbf{w}$ are in $W$, so their difference is in $W$, and $\\mathbf{z} \\in W^\\perp$). The minimum distance $\\|\\mathbf{z}\\|$ is achieved uniquely at $\\mathbf{w} = \\hat{\\mathbf{b}}$.

The argument uses nothing but the Pythagorean theorem, so it holds in any inner product space, including spaces of functions where the dot product is the integral of a product. There, projecting a function onto the span of $1, \\cos x, \\sin x, \\dots, \\cos nx, \\sin nx$ gives the combination of those waves with the least total squared error, and that projection is exactly the Fourier partial sum of the function.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Projection with an Orthogonal Basis`,
    content: `When $W = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ and the [basis](!/linear-algebra/vector-spaces) $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$ is orthogonal, the projection of $\\mathbf{b}$ onto $W$ [decomposes into independent vector projections](https://linearalgebranotes.com/orthogonality/orthogonal-projection#rule-orthogonal-sum):

@academic[formula_callout:Projection with an Orthogonal Basis
$$\\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\frac{\\mathbf{u}_2 \\cdot \\mathbf{b}}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2}\\,\\mathbf{u}_2 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$$]@

Each term is the projection of $\\mathbf{b}$ onto one basis vector. Orthogonality prevents interference: projecting onto $\\mathbf{u}_1$ does not affect the component along $\\mathbf{u}_2$, because $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

When the basis is [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets), the denominators are all $1$:

@academic[formula_callout:projection_onto_orthonormal_basis|Projection onto Orthonormal Basis|$$\\text{proj}_W \\mathbf{b} = \\sum_{i=1}^{k} (\\mathbf{q}_i \\cdot \\mathbf{b})\\,\\mathbf{q}_i$$]@
@academic[formulas_link:/linear-algebra/formulas#projection_onto_orthonormal_basis]@

This is the cleanest formula in all of linear algebra — $k$ dot products and $k$ scalar multiplications.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Projection with an Arbitrary Basis`,
    content: `When the basis for $W$ is not orthogonal, the individual vector projection formula does not apply — projecting onto one basis vector interferes with the others. Instead, the projection requires solving a system.

If the columns of the $m \\times k$ [matrix](!/linear-algebra/matrix) $A$ form a basis for $W$, the projection of $\\mathbf{b}$ onto $W$ is

@academic[formula_callout:projection_onto_subspace|Projection onto Subspace|$$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$$]@
@academic[formulas_link:/linear-algebra/formulas#projection_onto_subspace]@

This formula requires $A^TA$ to be [invertible](!/linear-algebra/matrix/inverse), which holds whenever the columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence).

@academic[pitfall,aside:true,width:35%:Splitting the inverse of a product
Writing $(A^TA)^{-1} = A^{-1}(A^T)^{-1}$ cancels the formula to $P = I$, but an $m \\times k$ matrix $A$ with $k < m$ has no inverse. For the columns $(1, 0, 1)$ and $(0, 1, 1)$, $P = \\frac{1}{3}\\begin{pmatrix} 2 & -1 & 1 \\\\ -1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$, not $I$.
[Read more](!#pitfall-splitting-the-inverse-of-a-product)]@

[The derivation comes from the orthogonality condition](https://linearalgebranotes.com/orthogonality/normal-equations#rule-normal). The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$: $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$. Solving for $\\hat{\\mathbf{x}}$ gives $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$, and $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$.`,
    afterProof: `The alternative is to first orthogonalize the basis using [Gram-Schmidt](!/linear-algebra/orthogonality/gram-schmidt), then use the simpler orthogonal formula. Both approaches give the same projection.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Projection Matrix`,
    content: `The matrix $P = A(A^TA)^{-1}A^T$ maps any vector $\\mathbf{b}$ to its projection onto $\\text{Col}(A)$: $\\hat{\\mathbf{b}} = P\\mathbf{b}$.

When the basis is orthonormal ($A = Q$ with $Q^TQ = I$), the formula simplifies:

@academic[formula_callout:orthonormal_columns_projection|Orthonormal Columns Projection|$$P = QQ^T$$]@
@academic[formulas_link:/linear-algebra/formulas#orthonormal_columns_projection]@

@academic[pitfall,aside:true,width:35%:Taking QQ transpose to be the identity
Concluding $QQ^T = I$ from $Q^TQ = I$ fails for a non-square $Q$: with the single column $\\frac{1}{\\sqrt{2}}(1, 1, 0)$, $Q^TQ = (1)$, but $QQ^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ sends $(1, 0, 0)$ to $(\\frac{1}{2}, \\frac{1}{2}, 0)$.
[Read more](!#pitfall-taking-qq-transpose-to-be-the-identity)]@

The projection matrix satisfies two algebraic conditions. It is [symmetric](!/linear-algebra/matrix/types): $P^T = P$. And it is [idempotent](!/linear-algebra/matrix/types): $P^2 = P$ — [projecting twice gives the same result as projecting once](https://linearalgebranotes.com/maps/projection-matrix#rule-idempotent), because vectors already in $W$ are fixed by $P$.

The complementary matrix $I - P$ projects onto the orthogonal complement $W^\\perp$:

@academic[formula_callout:complementary_projection|Complementary Projection|$$I - P \\text{ projects onto } W^\\perp$$]@
@academic[formulas_link:/linear-algebra/formulas#complementary_projection]@

It satisfies $(I - P)^T = I - P$ and $(I - P)^2 = I - P$, and for every $\\mathbf{b}$: $P\\mathbf{b} + (I - P)\\mathbf{b} = \\mathbf{b}$, decomposing $\\mathbf{b}$ into its $W$-component and its $W^\\perp$-component.

@academic[fact,id:projection-rank-equals-trace:The trace of a projection matrix is the dimension it projects onto
The trace adds diagonal entries and a dimension counts basis vectors, so the two seem unrelated. The trace is also the sum of the eigenvalues. For $P$ that sum has a $1$ for each dimension of $W$ and nothing else, so it counts the dimensions.
---
builton: Trace | /linear-algebra/definitions#trace
builton: Rank | /linear-algebra/definitions#rank
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
summary: $\\operatorname{rank}(P) = \\operatorname{tr}(P) = \\dim W$.
===
The [eigenvalues](!/linear-algebra/eigen) of $P$ are $0$ and $1$: vectors in $W$ map to themselves (eigenvalue $1$) and vectors in $W^\\perp$ map to zero (eigenvalue $0$).]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Properties of Orthogonal Projections`,
    content: `Orthogonal projections are characterized by two properties acting together:

@academic[formula_callout:projection_matrix_properties|Projection Matrix Properties|$$P^2 = P, \\quad P^T = P$$]@
@academic[formulas_link:/linear-algebra/formulas#projection_matrix_properties]@

Idempotence ($P^2 = P$): once a vector has been projected, projecting again changes nothing. Every vector in $W$ is a fixed point of $P$. This distinguishes projections from other [linear transformations](!/linear-algebra/transformations) — most transformations continue to change vectors on repeated application.



Symmetry ($P^T = P$): the projection is self-adjoint with respect to the dot product. This means $P\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u} \\cdot P\\mathbf{v}$ for all $\\mathbf{u}, \\mathbf{v}$. The symmetry condition is what makes the projection orthogonal rather than oblique — it ensures the residual is perpendicular to $W$, not merely non-parallel.

A matrix satisfying $P^2 = P$ and $P^T = P$ is [an orthogonal projection](https://linearalgebranotes.com/maps/projection-matrix#rule-characterisation). A matrix satisfying $P^2 = P$ but $P^T \\neq P$ is an oblique projection — it projects onto the same subspace but along a different direction, not the perpendicular one.

The error $\\|\\mathbf{b} - P\\mathbf{b}\\|$ is the distance from $\\mathbf{b}$ to $W$. It is the smallest possible value of $\\|\\mathbf{b} - \\mathbf{w}\\|$ over all $\\mathbf{w} \\in W$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Projection and Least Squares`,
    content: `When the [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ has no solution — when $\\mathbf{b}$ is not in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the [least-squares](!/linear-algebra/orthogonality/least-squares) solution $\\hat{\\mathbf{x}}$ produces the projection of $\\mathbf{b}$ onto $\\text{Col}(A)$:

@academic[formula_callout:Projection and Least Squares
$$A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}} = P\\mathbf{b}$$]@

The least-squares solution does not solve $A\\mathbf{x} = \\mathbf{b}$. It solves $A\\mathbf{x} = \\hat{\\mathbf{b}}$, where $\\hat{\\mathbf{b}}$ is the closest reachable vector to $\\mathbf{b}$.

The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$ — it is orthogonal to every column of $A$. See [what is left after a projection](!/linear-algebra/orthogonality/gram-schmidt#projection-residual).

The condition $A^T\\mathbf{r} = \\mathbf{0}$ is exactly the normal equation $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.

[Every least-squares problem is a projection problem](https://calculatematrix.com/linear-systems/least-squares-solver#about). Solving least squares means projecting the target $\\mathbf{b}$ onto the column space and finding the input $\\hat{\\mathbf{x}}$ that produces the projected output.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Worked Example: Full Projection Computation`,
    content: `Project $\\mathbf{b} = (1, 2, 3)$ onto the subspace $W = \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$ in $\\mathbb{R}^3$.

The basis is not orthogonal: $(1, 0, 1) \\cdot (0, 1, 1) = 0 + 0 + 1 = 1 \\neq 0$. [Use the general formula](https://calculatematrix.com/matrix-calculators/projection-matrix#algorithm). Set $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$.

@academic[formula_callout:Worked Example: Full Projection Computation
$$A^TA = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$$]@

@academic[formula_callout:Worked Example: Full Projection Computation
$$(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$$]@

@academic[formula_callout:Worked Example: Full Projection Computation
$$A^T\\mathbf{b} = \\begin{pmatrix} 1 + 0 + 3 \\\\ 0 + 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$$]@

@academic[formula_callout:Worked Example: Full Projection Computation
$$\\hat{\\mathbf{x}} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$$]@

@academic[formula_callout:Worked Example: Full Projection Computation
$$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} + 2\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Adding projections onto a non-orthogonal basis
Summing the single-vector projections onto $(1, 0, 1)$ and $(0, 1, 1)$ gives $2(1, 0, 1) + \\frac{5}{2}(0, 1, 1) = (2, \\frac{5}{2}, \\frac{9}{2})$, which is not even $\\mathbf{b}$. The general formula gives $\\hat{\\mathbf{b}} = (1, 2, 3)$.
[Read more](!#pitfall-adding-projections-onto-a-non-orthogonal-basis)]@

The projection equals $\\mathbf{b}$ itself — meaning $\\mathbf{b}$ was already in $W$. The residual is $\\mathbf{0}$, confirming $\\mathbf{b} \\in \\text{Span}\\{(1, 0, 1), (0, 1, 1)\\}$. Indeed: $(1, 2, 3) = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1)$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: Where Projections Appear`,
    content: `Projection is not a single isolated construction — it threads through least squares, Gram&ndash;Schmidt, QR decomposition, the orthogonal decomposition of ℝⁿ, and every &quot;closest point&quot; or &quot;best approximation&quot; problem in linear algebra. The table below collects each context in which projection plays a role, alongside what is being projected and what the projection produces.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the projection formulas of the page on one set of cards, from a single vector up to the projection matrix. Each card gives a name and a formula, with a sentence on what it computes and a link to the section that explains it. A badge states what the vector or the basis must satisfy.

The first card projects onto one vector. Three cards project onto a subspace: with an orthogonal basis, with an orthonormal basis, and with any basis held in the columns of a matrix. The last three describe the projection matrix: its short form for orthonormal columns, the complementary projection, and the two properties of every orthogonal projection.`,
    before: ``,
    after: `Pick the formula that fits the basis at hand. An orthonormal basis needs only dot products, an orthogonal one adds one division per vector, and any other basis calls for the matrix formula or for Gram-Schmidt first; every route gives the same projection.`,
    link: '',
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Four slips account for many wrong projection computations. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip gets a projection formula slightly wrong. The coefficient divides by $\\|\\mathbf{a}\\|^2$, $(A^TA)^{-1}$ cannot be split into inverses, $QQ^T$ is the identity only for a square $Q$, and the sum of one-line projections works only for an orthogonal basis. Checking that the projection is no longer than the vector, that the residual is orthogonal to the subspace, or that $\\text{tr}(P) = \\dim W$, catches each slip.`,
    link: ``,
  },
}


const introContent = {
  title: `The Closest Point in a Subspace`,
  content: `The orthogonal projection of a vector onto a subspace is the point in the subspace closest to the original vector. The residual — the difference between the vector and its projection — is perpendicular to the subspace. This orthogonal decomposition is the geometric engine behind least squares, the QR decomposition, and every approximation problem in linear algebra.

For step-by-step results on your own numbers, use the [vector projection](https://calculatematrix.com/vector-calculators/vector-projection) and [projection matrix](https://calculatematrix.com/matrix-calculators/projection-matrix) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added oblique
// projections (the witness card and shadow fact box under "Properties of
// Orthogonal Projections"), the eigenvalues and trace of P (table under "The
// Projection Matrix") and the Fourier overshoot (fact box under "The
// Orthogonal Decomposition").
const faqQuestions = {
  obj1: {
    question: "Is a projection matrix invertible?",
    answer: "Not unless it projects onto the whole space. The defining relation $P^2 = P$ forces $P$ to be singular whenever the target subspace is smaller, and the reason is geometric rather than algebraic: projecting discards the component perpendicular to the subspace, and discarded information is exactly what no inverse can recover.",
    sectionId: "notation"
  },
  obj2: {
    question: "In $\\text{proj}_{\\mathbf{a}}$, what is the subscript doing?",
    answer: "Naming the destination, not counting anything. It is not the $\\mathbf{a}$-th projection of some sequence. The subscript's species also sets the target's size: $\\text{proj}_{\\mathbf{a}}$ lands on a line, while $\\text{proj}_{W}$ lands on a subspace of any dimension, using the same operator with a wider aim.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does the hat in $\\hat{\\mathbf{b}}$ mean the vector has length $1$?",
    answer: "Not here. Two hat conventions coexist in linear algebra: on a vector like $\\hat{\\mathbf{u}}$ it usually promises unit length, but in projection and least squares it marks an approximation or estimate instead. Statistics uses the same hat for estimators, which is where this second meaning comes from rather than a coincidence.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is every matrix with $P^2 = P$ an orthogonal projection?",
    answer: "No. Squaring to itself makes a matrix a projection, but only the extra condition $P^{T} = P$ makes it drop straight down. The matrix with rows $(1, 1)$ and $(0, 0)$ satisfies $P^2 = P$ and projects onto the $x$-axis, but along the line $y = -x$, and it sends $(1, 1)$ to $(2, 0)$, which is longer. Such oblique projections can lengthen vectors, like an evening shadow outgrowing its pole; an orthogonal projection never does.",
    sectionId: "6"
  },
  obj5: {
    question: "What are the eigenvalues of a projection matrix?",
    answer: "Only $0$ and $1$. If $P\\mathbf{v} = \\lambda\\mathbf{v}$ for a nonzero $\\mathbf{v}$, then $P^2 = P$ gives $\\lambda^2\\mathbf{v} = \\lambda\\mathbf{v}$, so $\\lambda^2 = \\lambda$. Vectors in $W$ are kept, with eigenvalue $1$, and vectors in $W^{\\perp}$ go to $\\mathbf{0}$, with eigenvalue $0$. The trace counts the ones, so $\\operatorname{tr}(P) = \\operatorname{rank}(P) = \\dim W$: for the plane spanned by $(1, 0, 1)$ and $(0, 1, 1)$ the trace is $\\frac{2 + 2 + 2}{3} = 2$.",
    sectionId: "5"
  },
  obj6: {
    question: "Why does a Fourier series overshoot at a jump if it is the closest approximation?",
    answer: "Because closest means least total squared error, not least error at every point. The Fourier partial sums are projections onto $1, \\cos x, \\sin x, \\ldots$, and beside each jump of a square wave they overshoot by about 9% of the jump however many terms are taken, which is known as the Gibbs phenomenon. The spike gets narrower as terms are added, so its share of the squared error still shrinks to zero.",
    sectionId: "2"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Orthogonal Projections",
    "description": "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
    "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections",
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
      "name": "Orthogonal Projections"
    },
    "teaches": [
      "Projection of a vector onto another vector",
      "Orthogonal decomposition into subspace and complement",
      "Projection using orthogonal and orthonormal bases",
      "General projection formula A(AᵀA)⁻¹Aᵀ",
      "Projection matrix properties: symmetry and idempotence",
      "Connection between projection and least squares"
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
        "name": "Orthogonality",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Projections",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/projections"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    nearTable: ciNearTable,
  };

  const demoUnits = {
    ontovector: demoUnitFrame({
      svg: projectionDiagrams.scale,
      caption: 'The coefficient applied to the direction',
      text: 'The scalar built from the two dot products is being multiplied onto the direction vector, turning a ratio into an actual vector on that line. The projection is always a multiple of the vector being projected onto, never of the one being projected &#8212; an asymmetry the formula hides and the picture does not. Follow the whole computation on the',
      href: '/linear-algebra/visual-tools/vector-projection',
      linkText: 'vector projection visualizer',
    }),
    decomposition: demoUnitFrame({
      svg: projectionDiagrams.remainder,
      caption: 'What is left after the projection is removed',
      text: 'Subtracting the projection leaves a remainder orthogonal to the direction projected onto. Every vector splits this way, into a part along a subspace and a part perpendicular to it, and the split is unique. That uniqueness is what makes least squares well posed later. Check the remainder\'s dot product on the',
      href: '/linear-algebra/visual-tools/vector-projection',
      linkText: 'vector projection visualizer',
    }),
    // The projection MATRIX acting on the plane is geometric, so the
    // 2D projection tool carries this one, not the symbolic vector tool.
    matrix: demoUnitFrame({
      svg: projection2dDiagrams.axes,
      caption: 'The whole plane collapsed onto a line',
      text: 'Every point has been dropped perpendicularly onto the line, and points already on it have not moved at all. That is why applying the matrix twice changes nothing the second time: idempotence is a geometric fact here, not an algebraic coincidence. Move the line and watch the whole plane follow on the',
      href: '/linear-algebra/visual-tools/projection-2d',
      linkText: '2D projection explorer',
    }),
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dividing-by-the-length-instead-of-its-square', name: `Dividing by the length instead of its square`, errorAt: 1,
        what: `The coefficient is computed as $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|}$, the signed length of the projection, and then multiplied by $\\mathbf{a}$ itself rather than by the unit vector in its direction. The result points the right way but has the wrong length, unless $\\mathbf{a}$ is a unit vector.`,
        wrong: [`With $\\mathbf{b} = (3, 4, 0)$ and $\\mathbf{a} = (1, 1, 1)$,`, `$$\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|}\\,\\mathbf{a} = \\frac{7}{\\sqrt{3}}(1, 1, 1)$$`, `A vector of length $\\frac{7}{\\sqrt{3}} \\cdot \\sqrt{3} = 7$.`],
        right: [`With $\\mathbf{b} = (3, 4, 0)$ and $\\mathbf{a} = (1, 1, 1)$,`, `Divide by $\\mathbf{a} \\cdot \\mathbf{a} = \\|\\mathbf{a}\\|^2 = 3$.`, `$$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a} = \\frac{7}{3}(1, 1, 1)$$`, `Of length $\\frac{7}{\\sqrt{3}} \\approx 4.04$. Written with the unit vector, the same result is $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|} \\cdot \\frac{\\mathbf{a}}{\\|\\mathbf{a}\\|}$, with two divisions by $\\|\\mathbf{a}\\|$.`],
        why: `The scalar projection $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|}$ has a single division, and it is mixed up with the vector projection, which needs two.`,
        check: `The projection is never longer than $\\mathbf{b}$, and here $\\|\\mathbf{b}\\| = 5 < 7$. The residual test fails too: $\\left((3, 4, 0) - \\frac{7}{\\sqrt{3}}(1, 1, 1)\\right) \\cdot (1, 1, 1) = 7 - 7\\sqrt{3} \\neq 0$.` },
      { id: 'splitting-the-inverse-of-a-product', name: `Splitting the inverse of a product`, errorAt: 0,
        what: `The rule $(XY)^{-1} = Y^{-1}X^{-1}$ is applied to $(A^TA)^{-1}$, although it holds only when both factors are square and invertible. Everything then cancels, and the projection matrix comes out as $I$, as if every vector were its own projection.`,
        wrong: [`$$A(A^TA)^{-1}A^T = A\\,A^{-1}(A^T)^{-1}A^T$$
$$= I$$`],
        right: [`$A$ is $m \\times k$ with $k < m$, so $A^{-1}$ does not exist, and only the $k \\times k$ matrix $A^TA$ is inverted. With the columns $(1, 0, 1)$ and $(0, 1, 1)$ of the worked example, $(A^TA)^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$ and
$$P = A(A^TA)^{-1}A^T$$
$$= \\frac{1}{3}\\begin{pmatrix} 2 & -1 & 1 \\\\ -1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$$`, `This $P$ sends $(1, 1, -1)$, which is perpendicular to both columns, to $\\mathbf{0}$, while $I$ would leave it unchanged.`],
        why: `The inverse rule for products is remembered without its condition, and $A^TA$ looks like a product of two matrices that can be inverted one at a time.`,
        check: `The trace of $P$ equals $\\dim W$. Here $\\operatorname{tr}(P) = \\frac{2 + 2 + 2}{3} = 2$, the dimension of the plane, while $\\operatorname{tr}(I) = 3$.` },
      { id: 'taking-qq-transpose-to-be-the-identity', name: `Taking QQ transpose to be the identity`, errorAt: 0,
        what: `For a matrix $Q$ with orthonormal columns, $Q^TQ = I$ is turned around into $QQ^T = I$. The reversed product is the identity only when $Q$ is square. With $k < m$ columns, $QQ^T$ is the $m \\times m$ projection onto $\\text{Col}(Q)$, of rank $k$.`,
        wrong: [`For $Q$ with the single column $\\frac{1}{\\sqrt{2}}(1, 1, 0)$, $Q^TQ = (1)$, so $QQ^T$ is taken to be $I$ and every $\\mathbf{b}$ is its own projection.`],
        right: [`$$QQ^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix},$$
$$QQ^T\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{2} \\\\ \\frac{1}{2} \\\\ 0 \\end{pmatrix}$$`, `Which matches the single-vector formula: $\\frac{(1, 1, 0) \\cdot (1, 0, 0)}{(1, 1, 0) \\cdot (1, 1, 0)}(1, 1, 0) = \\frac{1}{2}(1, 1, 0)$.`],
        why: `For a square orthogonal matrix both products are the identity, and the two products differ only in the order of the factors.`,
        check: `Compare sizes and rank. $Q^TQ$ is $k \\times k$, while $QQ^T$ is $m \\times m$ with rank $k$. Here the rank is $1$, so $QQ^T$ cannot be the $3 \\times 3$ identity.` },
      { id: 'adding-projections-onto-a-non-orthogonal-basis', name: `Adding projections onto a non-orthogonal basis`, errorAt: 0,
        what: `The sum formula from the orthogonal basis section is used with a basis that is not orthogonal. Each term is a correct projection onto one line, but the lines are not perpendicular, so the terms overlap and their sum is not the projection onto $W$.`,
        wrong: [`With $\\mathbf{b} = (1, 2, 3)$ and the basis $(1, 0, 1)$, $(0, 1, 1)$ of the worked example,
$$\\frac{4}{2}(1, 0, 1) + \\frac{5}{2}(0, 1, 1) = \\left(2, \\frac{5}{2}, \\frac{9}{2}\\right)$$`],
        right: [`The general formula gives $\\hat{\\mathbf{x}} = (1, 2)$ and $\\hat{\\mathbf{b}} = 1 \\cdot (1, 0, 1) + 2 \\cdot (0, 1, 1) = (1, 2, 3)$, which is $\\mathbf{b}$ itself, because $\\mathbf{b}$ lies in $W$.`],
        why: `The sum formula is shorter, and the condition that the basis be orthogonal is easy to skip when the basis vectors look simple.`,
        check: `Test the basis first, $(1, 0, 1) \\cdot (0, 1, 1) = 1 \\neq 0$. Or test the residual: $(1, 2, 3) - (2, \\frac{5}{2}, \\frac{9}{2}) = (-1, -\\frac{1}{2}, -\\frac{3}{2})$, whose dot product with $(1, 0, 1)$ is $-\\frac{5}{2}$, not $0$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Onto a vector', formula: '$\\displaystyle \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$', restriction: '$\\mathbf{a} \\neq \\mathbf{0}$',
        text: 'The point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$, with a residual orthogonal to $\\mathbf{a}$, as [projection onto a vector](!#1) shows.' },
      { name: 'Orthogonal basis', formula: '$\\displaystyle \\text{proj}_W \\mathbf{b} = \\frac{\\mathbf{u}_1 \\cdot \\mathbf{b}}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1 + \\cdots + \\frac{\\mathbf{u}_k \\cdot \\mathbf{b}}{\\mathbf{u}_k \\cdot \\mathbf{u}_k}\\,\\mathbf{u}_k$', restriction: 'the basis vectors must be orthogonal',
        text: 'One vector projection for each basis vector, with no interference between them, from [projection with an orthogonal basis](!#3).' },
      { name: 'Orthonormal basis', formula: '$\\displaystyle \\text{proj}_W \\mathbf{b} = \\sum_{i=1}^{k} (\\mathbf{q}_i \\cdot \\mathbf{b})\\,\\mathbf{q}_i$', restriction: 'unit-length, orthogonal basis vectors',
        text: 'With unit-length basis vectors every denominator is 1, leaving $k$ dot products, as [projection with an orthogonal basis](!#3) shows.' },
      { name: 'Any basis', formula: '$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$', restriction: 'the columns of $A$ must be independent',
        text: 'For a basis written as the columns of $A$, from the condition that the residual is perpendicular to every column; see [projection with an arbitrary basis](!#4).' },
      { name: 'Orthonormal columns', formula: '$P = QQ^T$', restriction: '$Q^TQ = I$',
        text: 'The projection matrix $P = A(A^TA)^{-1}A^T$ simplifies to this when the columns are orthonormal, as [the projection matrix](!#5) shows.' },
      { name: 'Complementary projection', formula: '$I - P$ projects onto $W^\\perp$',
        text: 'It takes the part of each vector that $P$ leaves out, the part perpendicular to $W$, from [the projection matrix](!#5).' },
      { name: 'Projection matrix properties', formula: '$P^2 = P, \\quad P^T = P$',
        text: 'Projecting twice changes nothing, and the symmetry makes the projection orthogonal rather than oblique, as [properties of orthogonal projections](!#6) explains.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the projection formula" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$' },
    steps: [
      { action: 'Require a perpendicular residual', math: '$A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$', why: 'The residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$ must be perpendicular to every column of $A$.' },
      { action: 'Rearrange', math: '$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$' },
      { action: 'Solve for the coefficients', math: '$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$', why: '$A^TA$ is invertible because the columns of $A$ are linearly independent.' },
      { action: 'Multiply by $A$', math: '$\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}} = A(A^TA)^{-1}A^T\\mathbf{b}$' },
    ],
    conclusion: { text: '$\\hat{\\mathbf{b}} = A(A^TA)^{-1}A^T\\mathbf{b}$' },
  };

  // MatrixOperation 2026-11-14: The product of A transpose and A (obj8).
  const projectionGramStrip = {
    operation: 'multiply',
    A: [[1, 0, 1], [0, 1, 1]],
    B: [[1, 0], [0, 1], [1, 1]],
    nameA: 'Aᵀ',
    nameB: 'A',
    nameC: 'AᵀA',
    intro: 'A $2 \\times 3$ matrix times a $3 \\times 2$ matrix gives the $2 \\times 2$ matrix $A^TA$. Each entry is the dot product of two columns of $A$.',
  };

return {
  props:{
    pageTheorems,
    projectionGramStrip,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    projectionFormulas,
    obj5Table,
    summaryTable,
    projectionProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Projections: Formulas & Matrix Properties | Learn Math Class",
      description: "Orthogonal projections in linear algebra: projection onto vectors and subspaces, projection matrix P = A(AᵀA)⁻¹Aᵀ, orthogonal decomposition, and connection to least squares.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/orthogonality/projections",
      name: "Orthogonal Projections"
    },
  }
}
   }

// export default function ProjectionsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { MatrixSteps }

export default function ProjectionsPage({ pageTheorems, projectionGramStrip, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  projectionFormulas,
  obj5Table,
  summaryTable,
  projectionProperties,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `Which point on the line through a = (1, 1) is closest to b = (3, 4)?`,
        content: [
          `Picture a light shining straight down onto the line: the shadow of the tip of $\\mathbf{b}$ falls on one point of it. The question is how to find that point with numbers alone.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Trying points t·(1, 1) along the line, the distance to b is smallest at (3.5, 3.5).`,
        content: [
          ciTable('nearTable'),
          `The last column is the telling one: only at the closest point is the dot product of the leftover with $(1, 1)$ equal to $0$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The closest point is the one whose leftover piece is perpendicular to the line.`,
        content: [
          `Anywhere else, the leftover leans along the line, and sliding toward it shortens the distance. Only when the leftover meets the line at a right angle is there nothing left to gain — which is why the shadow falls straight down.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The orthogonal [projection](!/linear-algebra/definitions#vector_projection) of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$: $\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$.`,
        formula: [
          `The orthogonal projection of $\\mathbf{b}$ onto a nonzero vector $\\mathbf{a}$ is the point on the line through $\\mathbf{a}$ nearest to $\\mathbf{b}$:`,
          `@academic[formula_callout:Projection onto a Vector
$$\\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a}$$]@`,
          `The scalar $\\hat{c} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is the component of $\\mathbf{b}$ in the direction of $\\mathbf{a}$. The projection $\\hat{c}\\,\\mathbf{a}$ lies on the line through $\\mathbf{a}$, and the residual $\\mathbf{b} - \\hat{c}\\,\\mathbf{a}$ is [orthogonal](!/linear-algebra/orthogonality) to $\\mathbf{a}$:`,
          `@academic[formula_callout:Projection onto a Vector
$$(\\mathbf{b} - \\hat{c}\\,\\mathbf{a}) \\cdot \\mathbf{a} = \\mathbf{b} \\cdot \\mathbf{a} - \\hat{c}(\\mathbf{a} \\cdot \\mathbf{a}) = \\mathbf{b} \\cdot \\mathbf{a} - \\mathbf{b} \\cdot \\mathbf{a} = 0$$]@`,
        ],
        footer: `So with $\\mathbf{a} \\cdot \\mathbf{b} = 7$ and $\\mathbf{a} \\cdot \\mathbf{a} = 2$, the projection of $(3, 4)$ onto $(1, 1)$ is $\\frac{7}{2}(1, 1) = (3.5, 3.5)$.`,
      },
      {
        id: 'kind',
        lead: `A projection is a vector on the line, and it splits b into a part along a and a part perpendicular to a.`,
        content: [
          `## Worked Example`,
          `Project $\\mathbf{b} = (3, 4, 0)$ onto $\\mathbf{a} = (1, 1, 1)$:`,
          `@academic[formula_callout:Projection onto a Vector
$$\\hat{c} = \\frac{3 + 4 + 0}{1 + 1 + 1} = \\frac{7}{3}, \\quad \\text{proj}_{\\mathbf{a}}\\mathbf{b} = \\frac{7}{3}(1, 1, 1) = \\left(\\frac{7}{3}, \\frac{7}{3}, \\frac{7}{3}\\right)$$]@`,
          `Residual: $\\mathbf{b} - \\text{proj}_{\\mathbf{a}}\\mathbf{b} = (\\frac{2}{3}, \\frac{5}{3}, -\\frac{7}{3})$. Check: $(\\frac{2}{3})(1) + (\\frac{5}{3})(1) + (-\\frac{7}{3})(1) = 0$.`,
          <div key={'unit-ontovector'} dangerouslySetInnerHTML={{ __html: demoUnits.ontovector }} />,
          `Projecting onto a subspace rather than a single vector is this same step repeated once per basis direction, provided the basis is orthogonal.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The classic slip is dividing by the length instead of its square — and the residual check catches it.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Dividing by the length instead of its square
Dividing $\\mathbf{a} \\cdot \\mathbf{b} = 7$ by $\\|\\mathbf{a}\\| = \\sqrt{3}$ instead of $\\mathbf{a} \\cdot \\mathbf{a} = 3$ gives $\\frac{7}{\\sqrt{3}}(1, 1, 1)$, of length $7$, more than $\\|\\mathbf{b}\\| = 5$. The projection is $\\frac{7}{3}(1, 1, 1)$.
[Read more](!#pitfall-dividing-by-the-length-instead-of-its-square)]@`,
          `The residual check is the quickest test of a computed projection. Only one multiple of $\\mathbf{a}$ leaves a remainder perpendicular to $\\mathbf{a}$, so a slip in the coefficient shows up as a nonzero dot product. A second test is size: the projection and the residual are the two legs of a right triangle whose hypotenuse is $\\mathbf{b}$, so the projection is never longer than $\\mathbf{b}$.`,
          `Splitting a vector against a whole plane or subspace is the subject of [the orthogonal decomposition](!/linear-algebra/orthogonality/projections#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the orthogonal decomposition, projection with orthogonal and arbitrary bases, the projection matrix, the properties of projections, least squares, and a worked example.`,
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
            sheet={laOrthoNotationSheet}
            current={'/linear-algebra/orthogonality/projections'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-decomposition'} dangerouslySetInnerHTML={{ __html: demoUnits.decomposition }} />,
          `The perpendicular part is the error, and minimising it is what the whole of least squares is about.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-projection-formula'} id="projection-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find an orthogonal projection](!/linear-algebra/orthogonality/methods/orthogonal-projection) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'proof-steps-projection-arbitrary-basis-steps'}
            id="projection-arbitrary-basis-steps"
            title="Deriving the projection formula"
            source="/linear-algebra/orthogonality/projections"
            related={false}
            before={"The derivation above in four steps; use Next and Back to move through them."}
            after={"Everything follows from the first line: once the residual is perpendicular to the columns, the rest is solving a square system."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
          <DiagramFrame
            key={'obj4-diagram'}
            id="projection-formulas"
            title="Four formulas, one operation"
            source="/linear-algebra/orthogonality/projections"
          >
            <ObjectTypeProfile data={projectionFormulas} theme="navy" variant="stack" />
          </DiagramFrame>,
          `Ordered this way the four are a single formula losing assumptions. Start at the bottom with an arbitrary basis and the projection needs a $k \\times k$ matrix inverse. Assume the basis orthogonal and the inverse disappears, because $A^{\\mathsf{T}}A$ becomes diagonal and the coefficients stop depending on each other. Assume it orthonormal as well and the denominators go too, since each is one.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-projection-matrix-properties'} id="projection-matrix-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-projections-projection-matrix-matrix'}
            id="projections-projection-matrix-matrix"
            title="The Projection Matrix"
            source="/linear-algebra/orthogonality/projections"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-matrix'} dangerouslySetInnerHTML={{ __html: demoUnits.matrix }} />,
          `A projection matrix is therefore recognisable by squaring to itself, without any need to know which subspace it projects onto.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-diagram'}
            id="projection-properties"
            title="Properties of orthogonal projections"
            source="/linear-algebra/orthogonality/projections"
          >
            <PropertyLawCard data={projectionProperties} theme="navy" />
          </DiagramFrame>,
          `@academic[punchline:Squaring to itself makes a matrix a projection; symmetry is what makes it drop straight down, onto the closest point.]@`,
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
            key={'obj8-matrix-operation'}
            id="projection-ata-strip"
            title="The product of A transpose and A"
            source="/linear-algebra/orthogonality/projections"
            before={"The first product of the worked example, written out."}
          >
            <div style={{ overflowX: 'auto' }}>
              <MatrixOperation data={projectionGramStrip} theme="navy" variant="strip" />
            </div>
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
            key={'feature-matrix-projections-summary-where-projections-appear-matrix'}
            id="projections-summary-where-projections-appear-matrix"
            title="Summary: Where Projections Appear"
            source="/linear-algebra/orthogonality/projections"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
            id="orthogonal-projection-formula-summary"
            title="Projection formulas"
            source="/linear-algebra/orthogonality/projections"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="projection-pitfalls"
            title="Common pitfalls with projections"
            source="/linear-algebra/orthogonality/projections"
            after={sectionsContent.obj10.after}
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
        title:`Projections FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Orthogonal Projections</h1>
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