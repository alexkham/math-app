// // // tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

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
// //   "geometric transformations linear algebra",
// //   "rotation matrix",
// //   "reflection matrix",
// //   "projection matrix geometric",
// //   "shear transformation",
// //   "scaling matrix",
// //   "rotation matrix R2 R3",
// //   "Householder reflection",
// //   "determinant area volume",
// //   "orthogonal transformation",
// //   "transformation matrix columns",
// //   "combining linear transformations",
// //   "rotation angle matrix formula",
// //   "geometric interpretation determinant"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj4 — aggregation: rotations about each coordinate axis in R³
// // const obj4Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Axis of rotation</th>
// //       <th style="${tableHeaders.aggregation}">Matrix</th>
// //       <th style="${tableHeaders.aggregation}">Fixed direction</th>
// //       <th style="${tableHeaders.aggregation}">Plane that rotates</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-axis: Rₓ(θ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0 &nbsp;0; 0 &nbsp;cosθ &nbsp;−sinθ; 0 &nbsp;sinθ &nbsp;cosθ]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-coordinate unchanged</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yz-plane</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-axis: R_y(θ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cosθ &nbsp;0 &nbsp;sinθ; 0 &nbsp;1 &nbsp;0; −sinθ &nbsp;0 &nbsp;cosθ]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-coordinate unchanged</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xz-plane</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z-axis: R_z(θ)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">[cosθ &nbsp;−sinθ &nbsp;0; sinθ &nbsp;cosθ &nbsp;0; 0 &nbsp;0 &nbsp;1]</td>
// //       <td style="padding: 12px 15px; color: #34495e;">z-coordinate unchanged</td>
// //       <td style="padding: 12px 15px; color: #34495e;">xy-plane</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj5 — aggregation: reflections in R² across common mirror lines
// // const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Mirror line</th>
// //       <th style="${tableHeaders.aggregation}">Matrix</th>
// //       <th style="${tableHeaders.aggregation}">Coordinate effect</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-axis</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0; 0 &nbsp;−1]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (x, −y)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-axis</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1 &nbsp;0; 0 &nbsp;1]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (−x, y)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">line y = x</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0 &nbsp;1; 1 &nbsp;0]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (y, x) — swaps coordinates</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">line through origin at angle α</td>
// //       <td style="padding: 12px 15px; color: #34495e;">[cos 2α &nbsp;sin 2α; sin 2α &nbsp;−cos 2α]</td>
// //       <td style="padding: 12px 15px; color: #34495e;">general formula; specializes to the rows above for α = 0°, 90°, 45°</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj10 — comparison/decision: classifying transformations by det(A)
// // const obj10Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">det(A)</th>
// //       <th style="${tableHeaders.comparison}">Effect on area / volume</th>
// //       <th style="${tableHeaders.comparison}">Effect on orientation</th>
// //       <th style="${tableHeaders.comparison}">Typical transformations</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|det(A)| &gt; 1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expands by factor |det(A)|</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with |c| &gt; 1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; |det(A)| &lt; 1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shrinks by factor |det(A)|</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with 0 &lt; |c| &lt; 1</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = +1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves orientation</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotation, shear</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = −1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reverses orientation (handedness flip)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection, improper rotation</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">det(A) = 0</td>
// //       <td style="padding: 12px 15px; color: #34495e;">collapses at least one dimension (image is a proper subspace)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">undefined / degenerate</td>
// //       <td style="padding: 12px 15px; color: #34495e;">projection onto a proper subspace, any singular matrix</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj11 — summary capstone: algebraic signature of each transformation family
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Family</th>
// //       <th style="${tableHeaders.summary} text-align: center;">Orthogonal?</th>
// //       <th style="${tableHeaders.summary} text-align: center;">det(A)</th>
// //       <th style="${tableHeaders.summary}">Eigenvalues</th>
// //       <th style="${tableHeaders.summary}">Algebraic identity</th>
// //       <th style="${tableHeaders.summary} text-align: center;">Preserves length?</th>
// //       <th style="${tableHeaders.summary} text-align: center;">Preserves area/vol?</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling (uniform by c)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">only when c = ±1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">cⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c (n-fold)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = cI (diagonal)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">only c = ±1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">only c = ±1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rotation R_θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e^±iθ (complex pair; ℝ: 1 on rotation axis in ℝ³)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">RᵀR = I; R⁻¹ = Rᵀ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection H</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+1 (on mirror) and −1 (perpendicular to mirror)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">H² = I (involutory); Hᵀ = H</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection P (orthogonal)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">only when P = I</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0 (proper); 1 (= I)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 (perpendicular component) and 1 (in-subspace component)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P² = P (idempotent); Pᵀ = P</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Shear</td>
// //       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">+1</td>
// //       <td style="padding: 12px 15px; color: #34495e;">1 (repeated; defective — not diagonalizable)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">triangular with 1's on the diagonal</td>
// //       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
// //       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // ---------- SECTIONS ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `How to Read a Transformation Matrix`,
// // //     content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

// // // Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.

// // // The absolute value $|\\det(A)|$ measures how the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Scaling`,
// // //     content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it reflects through the origin and scales.

// // // Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

// // // The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

// // // In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Rotations in R²`,
// // //     content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

// // // $$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$

// // // The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

// // // The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: rotations preserve areas and orientation. The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

// // // Rotations compose by adding angles: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$. This follows from the trigonometric addition formulas and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.

// // // Common cases: $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Rotations in R³`,
// // //     content: `In three dimensions, a rotation is specified by an axis and an angle. Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

// // // $$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// // // Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

// // // $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$

// // // Every $3 \\times 3$ rotation matrix is orthogonal with determinant $+1$. The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Reflections in R²`,
// // //     content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

// // // Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // // Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

// // // Reflection across an arbitrary line through the origin at angle $\\alpha$ has matrix

// // // $$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$

// // // All reflection matrices share the same properties: the determinant is $-1$ (orientation-reversing, area-preserving), the matrix is [orthogonal](!/linear-algebra/matrix/types) (lengths and angles preserved), and the matrix is [involutory](!/linear-algebra/matrix/types) ($H^2 = I$) — reflecting twice returns every vector to its starting point. The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Reflections in R³`,
// // //     content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

// // // Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

// // // $$H = I - 2\\mathbf{n}\\mathbf{n}^T$$

// // // This matrix subtracts twice the component of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Projections`,
// // //     content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace collapses each vector onto its nearest point in the subspace, discarding the perpendicular component.

// // // Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

// // // Projection onto a line through the origin in direction $\\mathbf{u}$:

// // // $$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$

// // // Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

// // // $$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$

// // // All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ and $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — projections always collapse at least one dimension.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Shears`,
// // //     content: `A shear displaces each point in proportion to its distance from a fixed line or plane. In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

// // // $$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$

// // // A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

// // // $$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$

// // // Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: shears are area-preserving and orientation-preserving. They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

// // // In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$. Shears are fundamental building blocks — any invertible matrix with determinant $1$ can be written as a product of shears.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Combining Transformations`,
// // //     content: `Composing transformations corresponds to [multiplying](!/linear-algebra/matrix/operations) their matrices. A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

// // // Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

// // // The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation, followed by a scaling along the coordinate axes, followed by another rotation. The singular values in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

// // // This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Determinant as Geometric Signature`,
// // //     content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

// // // $|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

// // // $\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

// // // $\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

// // // $\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

// // // $|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Summary: Algebraic Signature of Each Family`,
// // //     content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

// // // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `How to Read a Transformation Matrix`,
// //     content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

// // Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.

// // The absolute value $|\\det(A)|$ measures how the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Scaling`,
// //     content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it reflects through the origin and scales.

// // Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

// // The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

// // In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Rotations in R²`,
// //     content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

// // @academic[formula_callout:Rotation Matrix 2D
// // $$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
// // /linear-algebra/formulas#rotation_matrix_2d]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

// // The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: rotations preserve areas and orientation. The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

// // Rotations compose by adding angles: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$. This follows from the trigonometric addition formulas and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.

// // Common cases: $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Rotations in R³`,
// //     content: `In three dimensions, a rotation is specified by an axis and an angle. The three coordinate-axis rotation matrices are:

// // @academic[formula_callout:Rotation Matrices 3D
// // $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\;\\; R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}, \\;\\; R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
// // /linear-algebra/formulas#rotation_matrices_3d]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

// // $$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// // Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

// // $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$

// // Every $3 \\times 3$ rotation matrix is orthogonal with determinant $+1$. The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Reflections in R²`,
// //     content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

// // Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

// // Reflection across an arbitrary line through the origin at angle $\\alpha$ has matrix

// // @academic[formula_callout:Reflection Across Line 2D
// // $$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$
// // /linear-algebra/formulas#reflection_across_line_2d]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // All reflection matrices share the same properties: the determinant is $-1$ (orientation-reversing, area-preserving), the matrix is [orthogonal](!/linear-algebra/matrix/types) (lengths and angles preserved), and the matrix is [involutory](!/linear-algebra/matrix/types) ($H^2 = I$) — reflecting twice returns every vector to its starting point. The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Reflections in R³`,
// //     content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

// // Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

// // @academic[formula_callout:Householder Reflection
// // $$H = I - 2\\,\\mathbf{n}\\mathbf{n}^T$$
// // /linear-algebra/formulas#householder_reflection]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // This matrix subtracts twice the component of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Projections`,
// //     content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace collapses each vector onto its nearest point in the subspace, discarding the perpendicular component.

// // Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

// // Projection onto a line through the origin in direction $\\mathbf{u}$:

// // @academic[formula_callout:Projection onto Line
// // $$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$
// // /linear-algebra/formulas#projection_onto_line]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

// // @academic[formula_callout:Projection onto Plane
// // $$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$
// // /linear-algebra/formulas#projection_onto_plane]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ and $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — projections always collapse at least one dimension.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Shears`,
// //     content: `A shear displaces each point in proportion to its distance from a fixed line or plane. The two $2 \\times 2$ shear matrices are:

// // @academic[formula_callout:Shear Matrix
// // $$\\text{Shear}_x = \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}, \\qquad \\text{Shear}_y = \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$
// // /linear-algebra/formulas#shear_matrix]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

// // $$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$

// // A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

// // $$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$

// // Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: shears are area-preserving and orientation-preserving. They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

// // In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$. Shears are fundamental building blocks — any invertible matrix with determinant $1$ can be written as a product of shears.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Combining Transformations`,
// //     content: `Composing transformations corresponds to [multiplying](!/linear-algebra/matrix/operations) their matrices. A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

// // Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

// // The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation, followed by a scaling along the coordinate axes, followed by another rotation. The singular values in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

// // This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Determinant as Geometric Signature`,
// //     content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

// // $|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

// // $\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

// // $\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

// // $\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

// // $|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Algebraic Signature of Each Family`,
// //     content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// //  const introContent = {
// //   title: `Rotations, Reflections, Projections, and More`,
// //   content: `In R² and R³, linear transformations have concrete geometric meanings. Each has an explicit matrix encoding its action: rotations spin, reflections mirror, projections flatten, shears skew, and scalings stretch or compress. The determinant of the matrix classifies the transformation by how it affects area, volume, and orientation.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the rotation matrix in R²?",
// //     answer: "The matrix for counterclockwise rotation by angle θ about the origin is [[cos θ, −sin θ], [sin θ, cos θ]]. It is orthogonal with determinant 1, preserving lengths, angles, and orientation. Rotations compose by adding angles: R_α · R_β = R_(α+β).",
// //     sectionId: "3"
// //   },
// //   obj2: {
// //     question: "What is a reflection matrix?",
// //     answer: "A reflection matrix mirrors vectors across a line (in R²) or plane (in R³). Reflection across a line at angle α has matrix [[cos 2α, sin 2α], [sin 2α, −cos 2α]]. All reflection matrices are orthogonal, have determinant −1, and satisfy H² = I — reflecting twice returns to the original.",
// //     sectionId: "5"
// //   },
// //   obj3: {
// //     question: "What is a shear transformation?",
// //     answer: "A shear displaces each point proportionally to its distance from a fixed line or plane. A horizontal shear in R² has matrix [[1, k], [0, 1]], shifting x-coordinates by k times the y-coordinate. Shears have determinant 1, so they preserve area despite distorting angles.",
// //     sectionId: "8"
// //   },
// //   obj4: {
// //     question: "How does the determinant classify geometric transformations?",
// //     answer: "The absolute value |det(A)| gives the area or volume scaling factor. Positive determinant means orientation is preserved, negative means reversed. Determinant ±1 means area/volume is preserved (rotations, reflections, shears). Determinant 0 means the transformation collapses at least one dimension.",
// //     sectionId: "10"
// //   },
// //   obj5: {
// //     question: "How do you combine geometric transformations?",
// //     answer: "Composing transformations corresponds to multiplying their matrices, applied right-to-left. Order matters: rotating then shearing differs from shearing then rotating. The SVD reveals that every linear transformation decomposes into a rotation, a coordinate-axis scaling, and another rotation.",
// //     sectionId: "9"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Geometric Transformations",
// //     "description": "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/transformations/geometric",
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
// //       "name": "Geometric Transformations"
// //     },
// //     "teaches": [
// //       "Reading a transformation from its matrix columns",
// //       "Scaling matrices: uniform and non-uniform",
// //       "Rotation matrices in R² and R³",
// //       "Reflection matrices and Householder reflections",
// //       "Projection matrices as geometric operations",
// //       "Shear transformations and their properties",
// //       "Composing transformations via matrix multiplication",
// //       "Determinant as area/volume scaling and orientation indicator"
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
// //         "name": "Transformations",
// //         "item": "https://www.learnmathclass.com/linear-algebra/transformations"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Geometric Transformations",
// //         "item": "https://www.learnmathclass.com/linear-algebra/transformations/geometric"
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

// // return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj4Table,
// //     obj5Table,
// //     obj10Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Geometric Transformations: Matrices in R² & R³ | Learn Math Class",
// //       description: "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/transformations/geometric",
// //       name: "Geometric Transformations"
// //     },
// //   }
// // }   

// // }


// // export default function GeometricTransformationsPage({seoData, sectionsContent, introContent, obj4Table, obj5Table, obj10Table, summaryTable, faqQuestions, schemas}) {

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
// //           <div key={'obj4-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //           <div key={'obj5-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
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
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //           <div key={'obj10-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj10Table }} />,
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
// // ]

// //   return (
// //    <>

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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Transformations</h1>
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


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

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
//   "geometric transformations linear algebra",
//   "rotation matrix",
//   "reflection matrix",
//   "projection matrix geometric",
//   "shear transformation",
//   "scaling matrix",
//   "rotation matrix R2 R3",
//   "Householder reflection",
//   "determinant area volume",
//   "orthogonal transformation",
//   "transformation matrix columns",
//   "combining linear transformations",
//   "rotation angle matrix formula",
//   "geometric interpretation determinant"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — aggregation: rotations about each coordinate axis in R³
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Axis of rotation</th>
//       <th style="${tableHeaders.aggregation}">Matrix</th>
//       <th style="${tableHeaders.aggregation}">Fixed direction</th>
//       <th style="${tableHeaders.aggregation}">Plane that rotates</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-axis: Rₓ(θ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0 &nbsp;0; 0 &nbsp;cosθ &nbsp;−sinθ; 0 &nbsp;sinθ &nbsp;cosθ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-coordinate unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yz-plane</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-axis: R_y(θ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cosθ &nbsp;0 &nbsp;sinθ; 0 &nbsp;1 &nbsp;0; −sinθ &nbsp;0 &nbsp;cosθ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-coordinate unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xz-plane</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z-axis: R_z(θ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">[cosθ &nbsp;−sinθ &nbsp;0; sinθ &nbsp;cosθ &nbsp;0; 0 &nbsp;0 &nbsp;1]</td>
//       <td style="padding: 12px 15px; color: #34495e;">z-coordinate unchanged</td>
//       <td style="padding: 12px 15px; color: #34495e;">xy-plane</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj5 — aggregation: reflections in R² across common mirror lines
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Mirror line</th>
//       <th style="${tableHeaders.aggregation}">Matrix</th>
//       <th style="${tableHeaders.aggregation}">Coordinate effect</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0; 0 &nbsp;−1]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (x, −y)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1 &nbsp;0; 0 &nbsp;1]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (−x, y)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">line y = x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0 &nbsp;1; 1 &nbsp;0]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x, y) ↦ (y, x) — swaps coordinates</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">line through origin at angle α</td>
//       <td style="padding: 12px 15px; color: #34495e;">[cos 2α &nbsp;sin 2α; sin 2α &nbsp;−cos 2α]</td>
//       <td style="padding: 12px 15px; color: #34495e;">general formula; specializes to the rows above for α = 0°, 90°, 45°</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — comparison/decision: classifying transformations by det(A)
// const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">det(A)</th>
//       <th style="${tableHeaders.comparison}">Effect on area / volume</th>
//       <th style="${tableHeaders.comparison}">Effect on orientation</th>
//       <th style="${tableHeaders.comparison}">Typical transformations</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|det(A)| &gt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expands by factor |det(A)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with |c| &gt; 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; |det(A)| &lt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shrinks by factor |det(A)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with 0 &lt; |c| &lt; 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = +1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves orientation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotation, shear</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reverses orientation (handedness flip)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection, improper rotation</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">det(A) = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">collapses at least one dimension (image is a proper subspace)</td>
//       <td style="padding: 12px 15px; color: #34495e;">undefined / degenerate</td>
//       <td style="padding: 12px 15px; color: #34495e;">projection onto a proper subspace, any singular matrix</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: algebraic signature of each transformation family
// // obj11 — each family identified by its algebra rather than its picture
// const transformationSignatures = {
//   kicker: 'Transformations \u00B7 signatures',
//   title: 'Recognising a family from its matrix',
//   tallyLabel: 'families',
//   intro: 'Each family has an algebraic fingerprint \u2014 an identity its matrix satisfies and a spectrum it must have. Given an unfamiliar matrix, these are what identify it without drawing anything.',
//   footnote: 'The determinant sorts them at a glance: rotations and shears preserve area, reflections flip it, projections destroy it, and scaling multiplies it by $c^n$. Two families share $\\det = 1$ \u2014 rotation and shear \u2014 and the eigenvalues separate them: a rotation has a complex pair, a shear has a repeated real one and too few eigenvectors to diagonalise.',
//   groups: [
//     {
//       heading: 'Rigid \u2014 lengths preserved',
//       identities: [
//         {
//           name: 'Rotation',
//           anchor: '#3',
//           formula: '$R^{\\mathsf{T}}R = I, \\quad \\det R = 1$',
//           condition: 'eigenvalues $e^{\\pm i\\theta}$ \u2014 complex pair',
//           note: 'Orthogonal with positive determinant. Over $\\mathbb{R}$ a plane rotation has no eigenvectors at all, since no direction survives unturned \u2014 which is exactly what the complex pair records. In $\\mathbb{R}^3$ there is one real eigenvalue $1$, and its eigenvector is the axis.',
//         },
//         {
//           name: 'Reflection',
//           anchor: '#5',
//           formula: '$H^2 = I, \\quad H^{\\mathsf{T}} = H, \\quad \\det H = -1$',
//           condition: 'eigenvalues $+1$ on the mirror, $-1$ across it',
//           note: 'Involutory and symmetric. Applying it twice returns the original, so $H$ is its own inverse. The eigenvalue $-1$ is what the negative determinant reports \u2014 orientation reverses, and no rotation can do that.',
//         },
//       ],
//     },
//     {
//       heading: 'Non-rigid \u2014 lengths change',
//       identities: [
//         {
//           name: 'Uniform scaling',
//           anchor: '#2',
//           formula: '$A = cI, \\quad \\det A = c^n$',
//           condition: 'eigenvalue $c$, repeated $n$ times',
//           note: 'The only family commuting with everything, since $cI$ passes through any product. Every direction is an eigenvector, so the matrix is diagonal in every basis \u2014 the extreme opposite of a shear.',
//         },
//         {
//           name: 'Shear',
//           anchor: '#8',
//           formula: 'triangular, $1$s on the diagonal, $\\det = 1$',
//           condition: 'eigenvalue $1$ repeated \u2014 **defective**',
//           strict: true,
//           note: 'Area is preserved yet nothing is rigid. The repeated eigenvalue has only one eigenvector rather than two, so a shear cannot be [diagonalised](!/linear-algebra/eigen/diagonalization) \u2014 the standard example of algebraic multiplicity exceeding geometric.',
//         },
//       ],
//     },
//     {
//       heading: 'Not invertible',
//       identities: [
//         {
//           name: 'Orthogonal projection',
//           anchor: '#7',
//           formula: '$P^2 = P, \\quad P^{\\mathsf{T}} = P, \\quad \\det P = 0$',
//           condition: 'eigenvalues $0$ and $1$ only',
//           key: true,
//           note: 'Idempotent and symmetric. The zero determinant is not incidental \u2014 a projection collapses the perpendicular directions and nothing recovers them, so it is the only family here with no inverse. See [projection properties](!/linear-algebra/orthogonality/projections).',
//         },
//       ],
//     },
//   ],
// }

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `How to Read a Transformation Matrix`,
// //     content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

// // Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.

// // The absolute value $|\\det(A)|$ measures how the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Scaling`,
// //     content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it reflects through the origin and scales.

// // Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

// // The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

// // In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Rotations in R²`,
// //     content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

// // $$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$

// // The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

// // The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: rotations preserve areas and orientation. The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

// // Rotations compose by adding angles: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$. This follows from the trigonometric addition formulas and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.

// // Common cases: $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Rotations in R³`,
// //     content: `In three dimensions, a rotation is specified by an axis and an angle. Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

// // $$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// // Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

// // $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$

// // Every $3 \\times 3$ rotation matrix is orthogonal with determinant $+1$. The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Reflections in R²`,
// //     content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

// // Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// // Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

// // Reflection across an arbitrary line through the origin at angle $\\alpha$ has matrix

// // $$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$

// // All reflection matrices share the same properties: the determinant is $-1$ (orientation-reversing, area-preserving), the matrix is [orthogonal](!/linear-algebra/matrix/types) (lengths and angles preserved), and the matrix is [involutory](!/linear-algebra/matrix/types) ($H^2 = I$) — reflecting twice returns every vector to its starting point. The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Reflections in R³`,
// //     content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

// // Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

// // $$H = I - 2\\mathbf{n}\\mathbf{n}^T$$

// // This matrix subtracts twice the component of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Projections`,
// //     content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace collapses each vector onto its nearest point in the subspace, discarding the perpendicular component.

// // Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

// // Projection onto a line through the origin in direction $\\mathbf{u}$:

// // $$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$

// // Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

// // $$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$

// // All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ and $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — projections always collapse at least one dimension.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Shears`,
// //     content: `A shear displaces each point in proportion to its distance from a fixed line or plane. In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

// // $$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$

// // A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

// // $$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$

// // Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: shears are area-preserving and orientation-preserving. They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

// // In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$. Shears are fundamental building blocks — any invertible matrix with determinant $1$ can be written as a product of shears.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Combining Transformations`,
// //     content: `Composing transformations corresponds to [multiplying](!/linear-algebra/matrix/operations) their matrices. A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

// // Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

// // The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation, followed by a scaling along the coordinate axes, followed by another rotation. The singular values in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

// // This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Determinant as Geometric Signature`,
// //     content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

// // $|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

// // $\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

// // $\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

// // $\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

// // $|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Algebraic Signature of Each Family`,
// //     content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `How to Read a Transformation Matrix`,
//     content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

// Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.

// The absolute value $|\\det(A)|$ measures how the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Scaling`,
//     content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it reflects through the origin and scales.

// Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

// The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

// In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Rotations in R²`,
//     content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

// @academic[formula_callout:Rotation Matrix 2D
// $$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
// /linear-algebra/formulas#rotation_matrix_2d]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

// The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: rotations preserve areas and orientation. The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

// Rotations compose by adding angles: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$. This follows from the trigonometric addition formulas and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.

// Common cases: $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Rotations in R³`,
//     content: `In three dimensions, a rotation is specified by an axis and an angle. The three coordinate-axis rotation matrices are:

// @academic[formula_callout:Rotation Matrices 3D
// $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\;\\; R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}, \\;\\; R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
// /linear-algebra/formulas#rotation_matrices_3d]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

// $$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

// $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$

// Every $3 \\times 3$ rotation matrix is orthogonal with determinant $+1$. The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Reflections in R²`,
//     content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

// Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

// Reflection across an arbitrary line through the origin at angle $\\alpha$ has matrix

// @academic[formula_callout:Reflection Across Line 2D
// $$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$
// /linear-algebra/formulas#reflection_across_line_2d]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// All reflection matrices share the same properties: the determinant is $-1$ (orientation-reversing, area-preserving), the matrix is [orthogonal](!/linear-algebra/matrix/types) (lengths and angles preserved), and the matrix is [involutory](!/linear-algebra/matrix/types) ($H^2 = I$) — reflecting twice returns every vector to its starting point. The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Reflections in R³`,
//     content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

// Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

// @academic[formula_callout:Householder Reflection
// $$H = I - 2\\,\\mathbf{n}\\mathbf{n}^T$$
// /linear-algebra/formulas#householder_reflection]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This matrix subtracts twice the component of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Projections`,
//     content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace collapses each vector onto its nearest point in the subspace, discarding the perpendicular component.

// Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

// Projection onto a line through the origin in direction $\\mathbf{u}$:

// @academic[formula_callout:Projection onto Line
// $$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$
// /linear-algebra/formulas#projection_onto_line]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

// @academic[formula_callout:Projection onto Plane
// $$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$
// /linear-algebra/formulas#projection_onto_plane]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ and $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — projections always collapse at least one dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Shears`,
//     content: `A shear displaces each point in proportion to its distance from a fixed line or plane. The two $2 \\times 2$ shear matrices are:

// @academic[formula_callout:Shear Matrix
// $$\\text{Shear}_x = \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}, \\qquad \\text{Shear}_y = \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$
// /linear-algebra/formulas#shear_matrix]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

// $$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$

// A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

// $$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$

// Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: shears are area-preserving and orientation-preserving. They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

// In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$. Shears are fundamental building blocks — any invertible matrix with determinant $1$ can be written as a product of shears.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Combining Transformations`,
//     content: `Composing transformations corresponds to [multiplying](!/linear-algebra/matrix/operations) their matrices. A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

// Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

// The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation, followed by a scaling along the coordinate axes, followed by another rotation. The singular values in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

// This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Determinant as Geometric Signature`,
//     content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

// $|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

// $\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

// $\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

// $\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

// $|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Algebraic Signature of Each Family`,
//     content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `Rotations, Reflections, Projections, and More`,
//   content: `In R² and R³, linear transformations have concrete geometric meanings. Each has an explicit matrix encoding its action: rotations spin, reflections mirror, projections flatten, shears skew, and scalings stretch or compress. The determinant of the matrix classifies the transformation by how it affects area, volume, and orientation.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the rotation matrix in R²?",
//     answer: "The matrix for counterclockwise rotation by angle θ about the origin is [[cos θ, −sin θ], [sin θ, cos θ]]. It is orthogonal with determinant 1, preserving lengths, angles, and orientation. Rotations compose by adding angles: R_α · R_β = R_(α+β).",
//     sectionId: "3"
//   },
//   obj2: {
//     question: "What is a reflection matrix?",
//     answer: "A reflection matrix mirrors vectors across a line (in R²) or plane (in R³). Reflection across a line at angle α has matrix [[cos 2α, sin 2α], [sin 2α, −cos 2α]]. All reflection matrices are orthogonal, have determinant −1, and satisfy H² = I — reflecting twice returns to the original.",
//     sectionId: "5"
//   },
//   obj3: {
//     question: "What is a shear transformation?",
//     answer: "A shear displaces each point proportionally to its distance from a fixed line or plane. A horizontal shear in R² has matrix [[1, k], [0, 1]], shifting x-coordinates by k times the y-coordinate. Shears have determinant 1, so they preserve area despite distorting angles.",
//     sectionId: "8"
//   },
//   obj4: {
//     question: "How does the determinant classify geometric transformations?",
//     answer: "The absolute value |det(A)| gives the area or volume scaling factor. Positive determinant means orientation is preserved, negative means reversed. Determinant ±1 means area/volume is preserved (rotations, reflections, shears). Determinant 0 means the transformation collapses at least one dimension.",
//     sectionId: "10"
//   },
//   obj5: {
//     question: "How do you combine geometric transformations?",
//     answer: "Composing transformations corresponds to multiplying their matrices, applied right-to-left. Order matters: rotating then shearing differs from shearing then rotating. The SVD reveals that every linear transformation decomposes into a rotation, a coordinate-axis scaling, and another rotation.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Geometric Transformations",
//     "description": "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations/geometric",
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
//       "name": "Geometric Transformations"
//     },
//     "teaches": [
//       "Reading a transformation from its matrix columns",
//       "Scaling matrices: uniform and non-uniform",
//       "Rotation matrices in R² and R³",
//       "Reflection matrices and Householder reflections",
//       "Projection matrices as geometric operations",
//       "Shear transformations and their properties",
//       "Composing transformations via matrix multiplication",
//       "Determinant as area/volume scaling and orientation indicator"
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
//         "name": "Geometric Transformations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations/geometric"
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
//     obj5Table,
//     obj10Table,
//     transformationSignatures,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Geometric Transformations: Matrices in R² & R³ | Learn Math Class",
//       description: "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations/geometric",
//       name: "Geometric Transformations"
//     },
//   }
// }   

// }


// export default function GeometricTransformationsPage({seoData, sectionsContent, introContent, obj4Table, obj5Table, obj10Table, transformationSignatures, faqQuestions, schemas}) {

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
//           <div key={'obj5-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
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
//           <div key={'obj10-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj10Table }} />,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           `Read the other way round, this is a recognition problem: given a matrix and no picture, which family is it? The two columns below answer that without any geometry — an identity the matrix satisfies, and the spectrum it must have. Both are checkable by computation, which matters because in dimensions above three the picture is unavailable anyway.`,
//           <DiagramFrame
//             key={'obj11-diagram'}
//             id="transformation-signatures"
//             title="Recognising a family from its matrix"
//             source="/linear-algebra/transformations/geometric"
//           >
//             <IdentitySheet data={transformationSignatures} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `Notice which pairs are hard to tell apart. Rotation and shear both have $\\det = 1$, so area alone will not separate them — the eigenvalues do, a complex pair against a defective repeated root. Reflection and projection are both symmetric, and there the determinant separates them: $-1$ against $0$, orientation reversed against information destroyed. No single test identifies a family; the identity and the spectrum together do.`,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Transformations</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="children"  // or "children"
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



// tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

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
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import reflectionDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/reflection/reflectionDiagrams'
import projection2dDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/projection/projectionDiagrams'
import linearTransformationDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/linear-transformations/linearTransformationDiagrams'
import matrixCompositionDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/matrix-composition/matrixCompositionDiagrams'
import renderVectorArrowsV7 from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows.v7'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laTransformNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-transformations'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The matrices of scaling, rotation, reflection, projection and shear in R² and R³. The page shows how to read a transformation from its matrix, builds each family, combines transformations by multiplication, and explains the determinant as the geometric signature of a map.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="16" height="16" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.1" transform="rotate(25 18 32)"/><text x="18" y="50" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">rotate</text><polygon points="34,40 50,40 56,24 40,24" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.1"/><text x="45" y="50" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">shear</text><rect x="58" y="28" width="18" height="10" rx="0" fill="#E9F3DD" stroke="#27500A" stroke-width="1.1"/><text x="67" y="50" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">scale</text><text x="40" y="68" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">rotation, reflection, shear</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Rotations in R³"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Axis of rotation","features":[{"id":"c1","name":"Matrix","type":"text"},{"id":"c2","name":"Fixed direction","type":"text"},{"id":"c3","name":"Plane that rotates","type":"text"}],"items":[{"id":"r1","name":"x-axis: Rₓ(θ)","values":{"c1":"[1 0 0; 0 cosθ −sinθ; 0 sinθ cosθ]","c2":"x-coordinate unchanged","c3":"yz-plane"}},{"id":"r2","name":"y-axis: R_y(θ)","values":{"c1":"[cosθ 0 sinθ; 0 1 0; −sinθ 0 cosθ]","c2":"y-coordinate unchanged","c3":"xz-plane"}},{"id":"r3","name":"z-axis: R_z(θ)","values":{"c1":"[cosθ −sinθ 0; sinθ cosθ 0; 0 0 1]","c2":"z-coordinate unchanged","c3":"xy-plane"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import AreaScaling from '@/app/components/page-components/rules/pictures/AreaScaling'

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Determinant as Geometric Signature"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"det(A)","features":[{"id":"c1","name":"Effect on area / volume","type":"text"},{"id":"c2","name":"Effect on orientation","type":"text"},{"id":"c3","name":"Typical transformations","type":"text"}],"items":[{"id":"r1","name":"|det(A)| > 1","values":{"c1":"expands by factor |det(A)|","c2":"preserves if det > 0, reverses if det < 0","c3":"uniform scaling with |c| > 1"}},{"id":"r2","name":"0 < |det(A)| < 1","values":{"c1":"shrinks by factor |det(A)|","c2":"preserves if det > 0, reverses if det < 0","c3":"uniform scaling with 0 < |c| < 1"}},{"id":"r3","name":"det(A) = +1","values":{"c1":"preserves area / volume","c2":"preserves orientation","c3":"rotation, shear"}},{"id":"r4","name":"det(A) = −1","values":{"c1":"preserves area / volume","c2":"reverses orientation (handedness flip)","c3":"reflection, improper rotation"}},{"id":"r5","name":"det(A) = 0","values":{"c1":"collapses at least one dimension (image is a proper subspace)","c2":"undefined / degenerate","c3":"projection onto a proper subspace, any singular matrix"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the matrix of a geometric transformation", href: "/linear-algebra/transformations/methods/geometric-transformations", desc: "Rotations, reflections, projections, shears: track where $\\mathbf{e}_1$ and $\\mathbf{e}_2$ go, and multiply right to left to combine.", level: "composite", here: "#9" },
    ] },
    { title: "More linear transformation methods", items: [
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite" },
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite" },
      { skill: "Check if a transformation is linear", href: "/linear-algebra/transformations/methods/linearity-check", desc: "Test $T(c\\mathbf{u} + \\mathbf{v}) = cT(\\mathbf{u}) + T(\\mathbf{v})$ with general vectors; one failing example disproves it.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations/geometric')
const keyWords = [
  "geometric transformations linear algebra",
  "rotation matrix",
  "reflection matrix",
  "projection matrix geometric",
  "shear transformation",
  "scaling matrix",
  "rotation matrix R2 R3",
  "Householder reflection",
  "determinant area volume",
  "orthogonal transformation",
  "transformation matrix columns",
  "combining linear transformations",
  "rotation angle matrix formula",
  "geometric interpretation determinant"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — aggregation: rotations about each coordinate axis in R³
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Axis of rotation</th>
      <th style="${tableHeaders.aggregation}">Matrix</th>
      <th style="${tableHeaders.aggregation}">Fixed direction</th>
      <th style="${tableHeaders.aggregation}">Plane that rotates</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-axis: Rₓ(θ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0 &nbsp;0; 0 &nbsp;cosθ &nbsp;−sinθ; 0 &nbsp;sinθ &nbsp;cosθ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-coordinate unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yz-plane</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-axis: R_y(θ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cosθ &nbsp;0 &nbsp;sinθ; 0 &nbsp;1 &nbsp;0; −sinθ &nbsp;0 &nbsp;cosθ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-coordinate unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xz-plane</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z-axis: R_z(θ)</td>
      <td style="padding: 12px 15px; color: #34495e;">[cosθ &nbsp;−sinθ &nbsp;0; sinθ &nbsp;cosθ &nbsp;0; 0 &nbsp;0 &nbsp;1]</td>
      <td style="padding: 12px 15px; color: #34495e;">z-coordinate unchanged</td>
      <td style="padding: 12px 15px; color: #34495e;">xy-plane</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation: reflections in R² across common mirror lines
const reflectionCases = {
  kicker: 'Transformations \u00B7 reflections',
  title: 'Reflections in the plane',
  tallyLabel: 'mirrors',
  intro: 'Four mirrors, four matrices. The first three are special cases of the fourth \u2014 substituting $\\alpha = 0$, $\\tfrac{\\pi}{2}$ and $\\tfrac{\\pi}{4}$ into the general form recovers them exactly.',
  footnote: 'Every reflection has $\\det = -1$, eigenvalues $+1$ along the mirror and $-1$ across it, and equals its own inverse. Those three facts hold whatever $\\alpha$ is, which is what makes reflection a **family** rather than a list \u2014 and why the general row is the only one that has to be remembered.',
  slots: [
    { key: 'matrix', label: 'matrix' },
    { key: 'effect', label: 'effect on (x, y)' },
    { key: 'fixed',  label: 'fixed direction' },
  ],
  groups: [
    {
      heading: 'Mirrors along the axes',
      types: [
        {
          name: 'The x-axis',
          anchor: '#5',
          shape: 'diagonal',
          condition: '$\\alpha = 0$',
          properties: {
            matrix: '$\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$',
            effect: '$(x, y) \\mapsto (x, -y)$',
            fixed: 'the $x$-axis',
          },
          note: 'Diagonal, so its action is entrywise: the first coordinate survives and the second flips. The eigenvalues sit on the diagonal, $+1$ and $-1$, exactly as the general result predicts.',
        },
        {
          name: 'The y-axis',
          anchor: '#5',
          shape: 'diagonal',
          condition: '$\\alpha = \\tfrac{\\pi}{2}$',
          properties: {
            matrix: '$\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}$',
            effect: '$(x, y) \\mapsto (-x, y)$',
            fixed: 'the $y$-axis',
          },
          note: 'The same matrix with the signs exchanged, which makes it the negative of the row above. Negating both diagonal entries of $I$ instead gives $-I$, a rotation by $\\pi$, which reverses both coordinates and has $\\det = +1$.',
        },
      ],
    },
    {
      heading: 'Mirror at 45 degrees',
      types: [
        {
          name: 'The line $y = x$',
          anchor: '#5',
          shape: 'antidiagonal',
          condition: '$\\alpha = \\tfrac{\\pi}{4}$',
          properties: {
            matrix: '$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$',
            effect: '$(x, y) \\mapsto (y, x)$',
            fixed: 'the line $y = x$',
          },
          note: 'Swapping coordinates is a reflection, which is worth noticing because it also describes the [transpose](!/linear-algebra/matrix/operations) at the level of a $2 \\times 2$ permutation. Its own inverse, as every reflection is.',
        },
      ],
    },
    {
      heading: 'The general mirror',
      types: [
        {
          name: 'Line at angle $\\alpha$',
          anchor: '#5',
          shape: 'symmetric',
          condition: 'any line through the origin',
          properties: {
            matrix: '$\\begin{bmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{bmatrix}$',
            effect: 'reflects across that line',
            fixed: 'the mirror line itself',
          },
          note: 'The $2\\alpha$ is not a typo: rotating the mirror by $\\alpha$ turns the image by $2\\alpha$, since the incoming and outgoing rays each make angle $\\alpha$ with it. Symmetric and orthogonal at once, which is unusual and is why $A^{-1} = A^{\\mathsf{T}} = A$.',
        },
      ],
    },
  ],
}

// obj10 — comparison/decision: classifying transformations by det(A)
const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">det(A)</th>
      <th style="${tableHeaders.comparison}">Effect on area / volume</th>
      <th style="${tableHeaders.comparison}">Effect on orientation</th>
      <th style="${tableHeaders.comparison}">Typical transformations</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|det(A)| &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expands by factor |det(A)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with |c| &gt; 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; |det(A)| &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shrinks by factor |det(A)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves if det &gt; 0, reverses if det &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform scaling with 0 &lt; |c| &lt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = +1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves orientation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotation, shear</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">det(A) = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves area / volume</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reverses orientation (handedness flip)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection, improper rotation</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">det(A) = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">collapses at least one dimension (image is a proper subspace)</td>
      <td style="padding: 12px 15px; color: #34495e;">undefined / degenerate</td>
      <td style="padding: 12px 15px; color: #34495e;">projection onto a proper subspace, any singular matrix</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: algebraic signature of each transformation family
// obj11 — each family identified by its algebra rather than its picture
const transformationSignatures = {
  kicker: 'Transformations \u00B7 signatures',
  title: 'Recognising a family from its matrix',
  tallyLabel: 'families',
  intro: 'Each family has an algebraic fingerprint \u2014 an identity its matrix satisfies and a spectrum it must have. Given an unfamiliar matrix, these are what identify it without drawing anything.',
  footnote: 'The determinant sorts them at a glance: rotations and shears preserve area, reflections flip it, projections destroy it, and scaling multiplies it by $c^n$. Two families share $\\det = 1$ \u2014 rotation and shear \u2014 and the eigenvalues separate them: a rotation has a complex pair, a shear has a repeated real one and too few eigenvectors to diagonalise.',
  groups: [
    {
      heading: 'Rigid \u2014 lengths preserved',
      identities: [
        {
          name: 'Rotation',
          anchor: '#3',
          formula: '$R^{\\mathsf{T}}R = I, \\quad \\det R = 1$',
          condition: 'eigenvalues $e^{\\pm i\\theta}$ \u2014 a complex pair, real only at $0\u00b0$ and $180\u00b0$',
          note: 'Orthogonal with positive determinant. Over $\\mathbb{R}$ a plane rotation has no real eigenvectors unless $\\theta$ is $0\u00b0$ or $180\u00b0$, since at any other angle no direction survives unturned \u2014 which is exactly what the complex pair records. In $\\mathbb{R}^3$ there is one real eigenvalue $1$, and its eigenvector is the axis.',
        },
        {
          name: 'Reflection',
          anchor: '#5',
          formula: '$H^2 = I, \\quad H^{\\mathsf{T}} = H, \\quad \\det H = -1$',
          condition: 'eigenvalues $+1$ on the mirror, $-1$ across it',
          note: 'Involutory and symmetric. Applying it twice returns the original, so $H$ is its own inverse. The eigenvalue $-1$ is what the negative determinant reports \u2014 orientation reverses, and no rotation can do that.',
        },
      ],
    },
    {
      heading: 'Non-rigid \u2014 lengths change',
      identities: [
        {
          name: 'Uniform scaling',
          anchor: '#2',
          formula: '$A = cI, \\quad \\det A = c^n$',
          condition: 'eigenvalue $c$, repeated $n$ times',
          note: 'The only family commuting with everything, since $cI$ passes through any product. Every direction is an eigenvector, so the matrix is diagonal in every basis \u2014 the extreme opposite of a shear.',
        },
        {
          name: 'Shear',
          anchor: '#8',
          formula: 'triangular, $1$s on the diagonal, $\\det = 1$',
          condition: 'eigenvalue $1$ repeated \u2014 **defective**',
          strict: true,
          note: 'Area is preserved yet nothing is rigid. The repeated eigenvalue has only one eigenvector rather than two, so a shear cannot be [diagonalised](!/linear-algebra/eigen/diagonalization) \u2014 the standard example of algebraic multiplicity exceeding geometric.',
        },
      ],
    },
    {
      heading: 'Not invertible',
      identities: [
        {
          name: 'Orthogonal projection',
          anchor: '#7',
          formula: '$P^2 = P, \\quad P^{\\mathsf{T}} = P, \\quad \\det P = 0$',
          condition: 'eigenvalues only $0$ or $1$',
          key: true,
          note: 'Idempotent and symmetric. The zero determinant is not incidental \u2014 a projection collapses the perpendicular directions and nothing recovers them, so it is the only family here with no inverse. See [projection properties](!/linear-algebra/orthogonality/projections).',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `How to Read a Transformation Matrix`,
//     content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

// Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.

// The absolute value $|\\det(A)|$ measures how the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Scaling`,
//     content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it reflects through the origin and scales.

// Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

// The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

// In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Rotations in R²`,
//     content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

// $$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$

// The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

// The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: rotations preserve areas and orientation. The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

// Rotations compose by adding angles: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$. This follows from the trigonometric addition formulas and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.

// Common cases: $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Rotations in R³`,
//     content: `In three dimensions, a rotation is specified by an axis and an angle. Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

// $$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

// $$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$

// Every $3 \\times 3$ rotation matrix is orthogonal with determinant $+1$. The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Reflections in R²`,
//     content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

// Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

// Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

// Reflection across an arbitrary line through the origin at angle $\\alpha$ has matrix

// $$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$

// All reflection matrices share the same properties: the determinant is $-1$ (orientation-reversing, area-preserving), the matrix is [orthogonal](!/linear-algebra/matrix/types) (lengths and angles preserved), and the matrix is [involutory](!/linear-algebra/matrix/types) ($H^2 = I$) — reflecting twice returns every vector to its starting point. The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Reflections in R³`,
//     content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

// Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

// $$H = I - 2\\mathbf{n}\\mathbf{n}^T$$

// This matrix subtracts twice the component of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Projections`,
//     content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace collapses each vector onto its nearest point in the subspace, discarding the perpendicular component.

// Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

// Projection onto a line through the origin in direction $\\mathbf{u}$:

// $$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$

// Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

// $$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$

// All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ and $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — projections always collapse at least one dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Shears`,
//     content: `A shear displaces each point in proportion to its distance from a fixed line or plane. In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

// $$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$

// A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

// $$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$

// Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: shears are area-preserving and orientation-preserving. They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

// In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$. Shears are fundamental building blocks — any invertible matrix with determinant $1$ can be written as a product of shears.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Combining Transformations`,
//     content: `Composing transformations corresponds to [multiplying](!/linear-algebra/matrix/operations) their matrices. A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

// Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

// The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation, followed by a scaling along the coordinate axes, followed by another rotation. The singular values in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

// This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Determinant as Geometric Signature`,
//     content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

// $|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

// $\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

// $\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

// $\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

// $|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Algebraic Signature of Each Family`,
//     content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj4 aggregation, obj5 aggregation, obj10 comparison, obj11 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "How to Read a Transformation Matrix") —
// template A, definition last. Running instance: four 2 × 2 matrices read
// from their columns and determinants. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages, rule box and pitfall are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciReadTable = ciTableOpen(['matrix', '(1, 0) goes to', '(0, 1) goes to', 'det', 'effect']) +
  ciRow(['(2 0; 0 2)', '(2, 0)', '(0, 2)', '4', 'scales everything by 2']) +
  ciRow(['(0 −1; 1 0)', '(0, 1)', '(−1, 0)', '1', 'rotates by 90°'], { shade: true }) +
  ciRow(['(1 0; 0 −1)', '(1, 0)', '(0, −1)', '−1', 'reflects in the x-axis']) +
  ciRow(['(1 1; 0 1)', '(1, 0)', '(1, 1)', '1', 'shears sideways'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `How to Read a Transformation Matrix`,
    content: `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.

Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.



The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) [preserves all lengths and angles](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-lengths) — it is a rigid motion.

@academic[pitfall,aside:true,width:35%:Mistaking area-preserving for rigid
Treating $\\det = \\pm 1$ as proof of a rigid motion fails for $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$: its determinant is $1$, yet it sends $(0, 1)$ to $(1, 1)$, of length $\\sqrt{2}$. A rigid motion needs $A^T A = I$; here $A^T A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$.
[Read more](!#pitfall-mistaking-area-preserving-for-rigid)]@

Both readings are needed. The determinant is a single number, and it records only what happens to area and to orientation. The columns carry the rest of the picture: their lengths and the angle between them show whether each square of the grid keeps its shape or comes out stretched and tilted.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Geometric Transformation Notation`,
    lead: `Named matrices with their defining parameter hung in the subscript — an angle, an axis, a factor — so the letter says what kind of motion it is and the subscript says which one. Two sign conventions ride along, and one composition order that reads backwards. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The matrix bracket anatomy and $AB$ juxtaposition come from [matrix operation notation](!/linear-algebra/matrix/operations#notation); $\\det$ and $|\\det|$ as a scale factor from [determinant](!/linear-algebra/determinants/properties#notation) and [determinant geometry notation](!/linear-algebra/determinants/geometry#notation); $[T]$ and its columns from [matrix representation notation](!/linear-algebra/transformations/matrix-representation#notation); $\\theta$, $\\cos$ and $\\sin$ from [trigonometric notation](!/trigonometry/unit-circle#notation).`,
    entries: [
      {
        id: 'parameter-subscript',
        tex: `$R_\\theta$, $S_k$, $P_W$`,
        read: `rotation by theta, scaling by k, projection onto W`,
        means: `A naming scheme rather than three separate symbols: the letter names the **kind** of motion and the subscript supplies the parameter that pins down which one. The subscript's type varies with the letter — an angle for $R$, a number for $S$, a whole subspace for the [projection matrix](!/linear-algebra/orthogonality/projections#notation) — and reading it wrongly is the usual way these get confused.`,
        cases: `In $\\mathbb{R}^3$ the rotation needs an axis as well, so the subscript grows: $R_{z,\\theta}$ or $R_{\\mathbf{n}}(\\theta)$ name the axis first and the angle second — the convention varies, and **Rotations in R³** below fixes one.`,
        confusedWith: `$P$ at its other jobs. The same letter is a projection here, a [change-of-basis matrix](!/linear-algebra/vector-spaces/basis#notation) elsewhere, and a permutation matrix in factorisations — three unrelated tenants distinguished only by what sits in the subscript.`,
      },
      {
        id: 'rotation-sign-convention',
        tex: `$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$`,
        read: `the minus sign sits above the diagonal — counterclockwise`,
        means: `The placement of the single minus is the entire convention: with $-\\sin\\theta$ in the upper right, positive $\\theta$ turns **counterclockwise**, the standard orientation this page uses. Transposing the matrix — equivalently negating $\\theta$ — reverses the direction.`,
        cases: `Computer graphics often uses the opposite sign because screen coordinates run $y$ downward, so the same matrix appears with the minus below the diagonal and still called "rotation by $\\theta$"; the convention is a property of the coordinate system, not of the formula.`,
        confusedWith: `The rotation's [inverse](!/linear-algebra/matrix/inverse#notation) as something to be computed. $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^{T}$ — the transpose already is the inverse, since a rotation is [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets#notation), and inverting one by elimination is wasted effort.`,
      },
      {
        id: 'composition-order',
        tex: `$BA$ means "do $A$ first"`,
        read: `the rightmost factor acts first`,
        means: `Composing transformations writes the matrices in the reverse of the order they happen — **Combining Transformations** below relies on it — because each acts on the column to its right. The notation inherits its direction from function composition, not from reading order.`,
        cases: `The consequence is that $AB \\neq BA$ carries geometric meaning here: rotating then reflecting is a different motion from reflecting then rotating, and the notation's order is what records which was meant.`,
        confusedWith: `Left-to-right execution. Writing $R_\\theta S_k$ and reading it as "rotate, then scale" reverses the actual sequence — the scaling happens first, and the mistake is invisible until the two operations fail to commute.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/transformations`,
    parentLabel: `Linear Transformations`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Scaling`,
    content: `Uniform scaling multiplies every coordinate by the same factor: $T(\\mathbf{x}) = c\\mathbf{x}$, with matrix $cI$. When $c > 1$ the transformation enlarges, when $0 < c < 1$ it shrinks, and when $c < 0$ it flips every vector through the origin and scales (in the plane, that flip is the $180°$ rotation, not a reflection).

Non-uniform scaling stretches each axis independently. In $\\mathbb{R}^2$, $T(x, y) = (c_1 x, c_2 y)$ has matrix $\\text{diag}(c_1, c_2)$. The horizontal axis is scaled by $c_1$ and the vertical by $c_2$. A unit square maps to a rectangle with side lengths $|c_1|$ and $|c_2|$.

The [determinant](!/linear-algebra/determinants/geometry) is $c^n$ for uniform scaling and $c_1 c_2$ (or $c_1 c_2 c_3$) for non-uniform. When any scaling factor is zero, the transformation collapses that axis entirely and the determinant is zero.

@academic[pitfall,aside:true,width:35%:Forgetting the power of c
Writing $\\det(cI) = c$ gives $\\det(3I) = 3$ in $\\mathbb{R}^3$, although the unit cube becomes a cube of side $3$. Each of the three axes contributes a factor $3$, so $\\det(3I) = 3^3 = 27$.
[Read more](!#pitfall-forgetting-the-power-of-c)]@

In $\\mathbb{R}^3$, $\\text{diag}(c_1, c_2, c_3)$ scales each coordinate axis independently. The unit cube maps to a rectangular box with side lengths $|c_1|$, $|c_2|$, $|c_3|$ and volume $|c_1 c_2 c_3|$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Rotations in R²`,
    content: `Rotation by angle $\\theta$ counterclockwise about the origin has matrix

@academic[formula_callout:Rotation Matrix 2D
$$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
/linear-algebra/formulas#rotation_matrix_2d]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The first column $R_\\theta \\mathbf{e}_1 = (\\cos\\theta, \\sin\\theta)$ is the image of $(1, 0)$ — the point on the unit circle at angle $\\theta$. The second column $R_\\theta \\mathbf{e}_2 = (-\\sin\\theta, \\cos\\theta)$ is the image of $(0, 1)$ — the point at angle $\\theta + 90°$.

The determinant is $\\cos^2\\theta + \\sin^2\\theta = 1$ for every $\\theta$: [rotations preserve areas and orientation](https://linearalgebranotes.com/maps/rotation-matrix#rule-det). The matrix is [orthogonal](!/linear-algebra/matrix/types): $R_\\theta^T R_\\theta = I$, so lengths and angles are preserved. The inverse is $R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T$ — rotating backward by the same angle.

@academic[fact,id:rotations-add-angles:Rotations compose by adding angles
Multiplying two rotation matrices means multiplying sines and cosines, which looks messy. The product is simply another rotation: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$.
---
builton: Rotation | /linear-algebra/definitions#rotation
summary: $R_\\alpha R_\\beta = R_{\\alpha + \\beta}$.
===
[This follows from the trigonometric addition formulas](https://linearalgebranotes.com/maps/rotation-matrix#rule-addition) and corresponds to the fact that rotating by $\\beta$ then by $\\alpha$ is the same as rotating by $\\alpha + \\beta$.]@

[Common cases](https://calculatematrix.com/matrix-calculators/rotation-matrix#exact-values): $R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $R_{180°} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $R_{45°} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Rotations in R³`,
    content: `In three dimensions, a rotation is specified by an axis and an angle. The three coordinate-axis rotation matrices are:

@academic[formula_callout:Rotation Matrices 3D
$$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\;\\; R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}, \\;\\; R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
/linear-algebra/formulas#rotation_matrices_3d]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Rotation by $\\theta$ about the $z$-axis leaves the $z$-coordinate unchanged and rotates the $xy$-plane:

@academic[formula_callout:Rotations in R³
$$R_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$]@

Rotations about the $x$-axis and $y$-axis have the same $2 \\times 2$ rotation block embedded in different positions:

@academic[formula_callout:Rotations in R³
$$R_x(\\theta) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad R_y(\\theta) = \\begin{pmatrix} \\cos\\theta & 0 & \\sin\\theta \\\\ 0 & 1 & 0 \\\\ -\\sin\\theta & 0 & \\cos\\theta \\end{pmatrix}$$]@

@academic[fact,id:rotation-3d-orthogonal-det-one:Every rotation of space is orthogonal with determinant 1
Rotations about different axes have different matrices. All of them share two properties: $R^TR = I$, so lengths and angles are kept, and $\\det R = +1$, so orientation is kept.
---
builton: Rotation | /linear-algebra/definitions#rotation
builton: Orthogonal matrix | /linear-algebra/definitions#orthogonal_matrix
builton: Determinant | /linear-algebra/definitions#determinant
summary: Every $3 \\times 3$ rotation matrix $R$ has $R^TR = I$ and $\\det R = 1$.]@

@academic[pitfall,aside:true,width:35%:Misplacing the sign for the y-axis
Copying the top-right $-\\sin\\theta$ of $R_x$ and $R_z$ into $R_y$ gives $R_y(-\\theta)$: at $\\theta = 90°$ it sends $(0, 0, 1)$ to $(-1, 0, 0)$. In the correct $R_y(\\theta)$ the $-\\sin\\theta$ sits bottom left, and $R_y(90°)$ sends $(0, 0, 1)$ to $(1, 0, 0)$.
[Read more](!#pitfall-misplacing-the-sign-for-the-y-axis)]@

Each of these matrices can be checked one column at a time, exactly as in the plane: column $j$ is the image of $\\mathbf{e}_j$. The direction of turn comes from the right-hand rule. With the thumb along the positive $y$-axis, the fingers curl from the positive $z$-axis toward the positive $x$-axis, so in the $xz$-plane the turn runs from $z$ to $x$ rather than from $x$ to $z$.

The axis of rotation is the [eigenvector](!/linear-algebra/eigen) with eigenvalue $1$ — the direction that remains fixed. Any rotation in $\\mathbb{R}^3$ can be decomposed into rotations about the coordinate axes (Euler angles), though the decomposition is not unique.



Products of these matrices are where the templates stop helping. Turning by $90°$ about the $x$-axis and then by $90°$ about the $z$-axis gives $R_z(90°)\\,R_x(90°) = \\begin{pmatrix} 0 & 0 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix}$. None of the coordinate axes is left in place, since the columns send $\\mathbf{e}_1$ to $\\mathbf{e}_2$, $\\mathbf{e}_2$ to $\\mathbf{e}_3$ and $\\mathbf{e}_3$ to $\\mathbf{e}_1$. The matrix is still orthogonal with determinant $+1$, yet none of the three templates above describes the motion it performs.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Reflections in R²`,
    content: `Reflection across the $x$-axis flips the $y$-coordinate: $T(x, y) = (x, -y)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.

Reflection across the $y$-axis flips the $x$-coordinate: matrix $\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.

Reflection across the line $y = x$ swaps coordinates: matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.

[Reflection across an arbitrary line through the origin](https://linearalgebranotes.com/maps/reflection-matrix#rule-double-angle) at angle $\\alpha$ has matrix

@academic[formula_callout:Reflection Across Line 2D
$$H_\\alpha = \\begin{pmatrix} \\cos 2\\alpha & \\sin 2\\alpha \\\\ \\sin 2\\alpha & -\\cos 2\\alpha \\end{pmatrix}$$
/linear-algebra/formulas#reflection_across_line_2d]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[fact,id:reflection-matrix-properties:Every reflection has the same three properties
Reflections across different lines have different matrices, but they behave alike. The determinant is $-1$, so orientation is reversed and areas are kept. The matrix is orthogonal, so lengths and angles are kept. And $H^2 = I$: reflecting twice gives every vector back.
---
builton: Reflection | /linear-algebra/definitions#reflection
builton: Orthogonal matrix | /linear-algebra/definitions#orthogonal_matrix
builton: Determinant | /linear-algebra/definitions#determinant
summary: A reflection matrix $H$ has $\\det H = -1$, $H^TH = I$ and $H^2 = I$.
===
The [eigenvalues](!/linear-algebra/eigen) are $+1$ (vectors on the mirror line) and $-1$ (vectors perpendicular to it).]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Reflections in R³`,
    content: `Reflection across a coordinate plane negates the coordinate perpendicular to that plane. Reflection across the $xy$-plane: $\\text{diag}(1, 1, -1)$. Across the $xz$-plane: $\\text{diag}(1, -1, 1)$. Across the $yz$-plane: $\\text{diag}(-1, 1, 1)$.

Reflection across an arbitrary plane through the origin with unit normal $\\mathbf{n}$ is given by the Householder matrix:

@academic[formula_callout:Householder Reflection
$$H = I - 2\\,\\mathbf{n}\\mathbf{n}^T$$
/linear-algebra/formulas#householder_reflection]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This matrix [subtracts twice the component](https://linearalgebranotes.com/maps/reflection-matrix#rule-from-projection) of each vector in the direction of $\\mathbf{n}$, effectively mirroring across the plane perpendicular to $\\mathbf{n}$. Householder reflections are orthogonal, have determinant $-1$, and satisfy $H^2 = I$. They are the building blocks of the [QR decomposition](!/linear-algebra/decompositions/qr) and are widely used in numerical algorithms.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Projections`,
    content: `Orthogonal [projection](!/linear-algebra/orthogonality/projections) onto a subspace [collapses each vector onto its nearest point in the subspace](https://linearalgebranotes.com/orthogonality/orthogonal-projection#rule-closest), discarding the perpendicular component.

Projection onto the $x$-axis in $\\mathbb{R}^2$: $T(x, y) = (x, 0)$, with matrix $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$.

[Projection onto a line through the origin](https://calculatematrix.com/matrix-calculators/projection-matrix#about) in direction $\\mathbf{u}$:

@academic[formula_callout:Projection onto Line
$$P = \\frac{\\mathbf{u}\\mathbf{u}^T}{\\mathbf{u}^T\\mathbf{u}}$$
/linear-algebra/formulas#projection_onto_line]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Projection onto a plane with unit normal $\\mathbf{n}$ in $\\mathbb{R}^3$:

@academic[formula_callout:Projection onto Plane
$$P = I - \\frac{\\mathbf{n}\\mathbf{n}^T}{\\mathbf{n}^T\\mathbf{n}}$$
/linear-algebra/formulas#projection_onto_plane]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the denominator of P
Using $\\mathbf{u}\\mathbf{u}^T$ alone for $\\mathbf{u} = (1, 2)$ gives $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$, which sends $(1, 2)$ to $(5, 10)$ instead of leaving it in place. Dividing by $\\mathbf{u}^T\\mathbf{u} = 5$ gives $P = \\frac{1}{5}\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$, and $P(1, 2) = (1, 2)$.
[Read more](!#pitfall-dropping-the-denominator-of-p)]@

All orthogonal projection matrices share the same algebraic signature: $P^2 = P$ ([idempotent](!/linear-algebra/matrix/types) — projecting twice is the same as projecting once), $P^T = P$ (symmetric), [eigenvalues](!/linear-algebra/eigen) are $0$ or $1$, and $\\text{rank}(P) = \\text{tr}(P)$. The determinant is $0$ unless the projection is onto the full space — any projection onto a proper subspace collapses at least one dimension.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Shears`,
    content: `A shear displaces each point in proportion to its distance from a fixed line or plane. The two $2 \\times 2$ shear matrices are:

@academic[formula_callout:Shear Matrix
$$\\text{Shear}_x = \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}, \\qquad \\text{Shear}_y = \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$
/linear-algebra/formulas#shear_matrix]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

In $\\mathbb{R}^2$, a horizontal shear shifts the $x$-coordinate by $k$ times the $y$-coordinate:

@academic[formula_callout:Shears
$$T(x, y) = (x + ky, \\; y), \\quad \\text{matrix } \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}$$]@

A vertical shear shifts the $y$-coordinate by $k$ times the $x$-coordinate:

@academic[formula_callout:Shears
$$T(x, y) = (x, \\; kx + y), \\quad \\text{matrix } \\begin{pmatrix} 1 & 0 \\\\ k & 1 \\end{pmatrix}$$]@



Both are [triangular](!/linear-algebra/matrix/types) matrices with determinant $1$: [shears are area-preserving and orientation-preserving](https://linearalgebranotes.com/maps/shear-matrix#rule-det). They are not orthogonal — angles are distorted. A square sheared horizontally becomes a parallelogram of the same area but with tilted sides.

In $\\mathbb{R}^3$, there are six possible shear directions (each coordinate shifted by a multiple of each other coordinate). Each is represented by an identity matrix with one off-diagonal entry replaced by $k$.

Shears and rotations look like opposites. A rotation keeps every length and every angle, while a shear tilts the grid and changes the angle at the corners of every square. Yet both have determinant $1$, and the tilt that one shear puts in can be taken out again by a shear acting in the other direction.

`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Combining Transformations`,
    content: ``,
    contentAfterRule1: `

A rotation followed by a scaling is $SA$ where $S$ is the scaling matrix and $A$ is the rotation matrix. The product is applied right-to-left: $A$ acts first, then $S$.

Order matters. Rotating then shearing produces a different result from shearing then rotating: $\\text{Shear} \\cdot \\text{Rotation} \\neq \\text{Rotation} \\cdot \\text{Shear}$ in general.

@academic[pitfall,aside:true,width:35%:Reading a product left to right
Writing rotate by $90°$, then reflect across the $x$-axis, as $R_{90°} H$ with $H = \\text{diag}(1, -1)$ gives $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, which sends $(1, 0)$ to $(0, 1)$. The rotation acts first in $H R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$, which sends $(1, 0)$ to $(0, -1)$.
[Read more](!#pitfall-reading-a-product-left-to-right)]@

Turning a description into a matrix is therefore a matter of placement. The step named first in the description stands at the far right, next to the vector it acts on, and each later step is written to the left of the steps before it. A three-step description such as scale, then rotate, then shear becomes $\\text{Shear} \\cdot R_\\theta \\cdot S_k$.

The [singular value decomposition](!/linear-algebra/decompositions/svd) reveals the hidden geometric structure of any matrix: $A = U\\Sigma V^T$, where $V^T$ is a rotation (or rotation-reflection), $\\Sigma$ is a coordinate-axis scaling, and $U$ is another rotation (or rotation-reflection). Every linear transformation is a rotation or reflection, followed by a scaling along the coordinate axes, followed by another rotation or reflection. [The singular values](https://calculatematrix.com/matrix-calculators/svd#about) in $\\Sigma$ measure the maximum stretching in each orthogonal direction.

This decomposition means no linear transformation is truly exotic — even the most complex-looking matrix is just three simple geometric operations composed together.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Determinant as Geometric Signature`,
    content: `The [determinant](!/linear-algebra/determinants/geometry) classifies every linear transformation by its effect on size and orientation.

$|\\det(A)|$ is the factor by which the transformation scales areas (in $\\mathbb{R}^2$) or volumes (in $\\mathbb{R}^3$). A unit square maps to a parallelogram of area $|\\det(A)|$. A unit cube maps to a parallelepiped of volume $|\\det(A)|$.

$\\det(A) > 0$: the transformation preserves orientation. Counterclockwise stays counterclockwise in $\\mathbb{R}^2$; right-handed stays right-handed in $\\mathbb{R}^3$. Rotations and shears fall in this category.

$\\det(A) < 0$: the transformation reverses orientation. Counterclockwise becomes clockwise; right-handed becomes left-handed. Reflections are the canonical example.

$\\det(A) = 0$: the transformation collapses at least one dimension. The image is a proper subspace — a line or point in $\\mathbb{R}^2$, a plane, line, or point in $\\mathbb{R}^3$. Projections onto proper subspaces and singular matrices fall here.

$|\\det(A)| = 1$: the transformation preserves area or volume. Rotations ($\\det = +1$) and reflections ($\\det = -1$) are the area-preserving and volume-preserving transformations. Shears also have $\\det = 1$, preserving area despite distorting angles.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Algebraic Signature of Each Family`,
    content: `Each family of geometric transformations has been treated in its own section, with its own matrix templates and its own algebraic identities. The table below sets all five side by side across the diagnostic signatures that distinguish them — orthogonality, determinant, eigenvalues, the characteristic algebraic identity, and what each family does to length and to area. It is the recognition card to keep nearby when a matrix is in hand and the question is which geometric family it belongs to.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when a transformation is read from its matrix or a matrix is written down from a description. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads what a transformation matrix does to space. A determinant of $\\pm 1$ preserves area without making the map rigid, $\\det(cI) = c^n$, the $-\\sin\\theta$ of $R_y$ sits below the diagonal, a projection onto a line divides by $\\mathbf{u}^T\\mathbf{u}$, and a product of transformations acts from right to left. Checking the columns, following one basis vector by hand, or testing $P^2 = P$ catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `Rotations, Reflections, Projections, and More`,
  content: `In R² and R³, linear transformations have concrete geometric meanings. Each has an explicit matrix encoding its action: rotations spin, reflections mirror, projections flatten, shears skew, and scalings stretch or compress. The determinant of the matrix classifies the transformation by how it affects area, volume, and orientation.

For step-by-step results on your own numbers, use the [rotation matrix](https://calculatematrix.com/matrix-calculators/rotation-matrix) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the doubled
// angle in the reflection matrix and the composition of two reflections (both
// from the reflections card text and the sentence after it), rotation from
// three shears (fact box under "Shears") and the axis of every 3D rotation
// (fact box under "Rotations in R³").
const faqQuestions = {
  obj1: {
    question: "In $R_{\\theta}S_k$, does the rotation or the scaling happen first?",
    answer: "The scaling, because the rightmost factor acts first. Reading the product left to right as \"rotate, then scale\" reverses the actual sequence, and the mistake stays invisible until the two operations fail to commute. Here $AB \\neq BA$ carries real geometric weight: rotating then reflecting is a different motion from reflecting then rotating.",
    sectionId: "notation"
  },
  obj2: {
    question: "How do you invert a rotation matrix?",
    answer: "You do not need to compute anything: $R_{\\theta}^{-1} = R_{-\\theta} = R_{\\theta}^{T}$. Because a rotation is orthogonal, its transpose already is its inverse, so running elimination on one is wasted effort. Negating the angle and transposing the matrix are two descriptions of the same operation.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why does $P$ mean different things in different places?",
    answer: "It has three unrelated tenants in linear algebra: a projection matrix here, a change-of-basis matrix in coordinate work, and a permutation matrix in factorisations such as $PA = LU$. Only the subscript and the surrounding claim distinguish them, so the letter alone never settles which object is meant.",
    sectionId: "notation"
  },
  obj4: {
    question: "Why does the reflection matrix use $2\\alpha$ instead of $\\alpha$?",
    answer: "Because a mirror at angle $\\alpha$ sends $\\mathbf{e}_1$ to the direction at angle $2\\alpha$: the incoming and outgoing directions each make angle $\\alpha$ with the line. That image is the first column of $H_\\alpha$, namely $(\\cos 2\\alpha, \\sin 2\\alpha)$. Substituting $\\alpha = 0$, $\\frac{\\pi}{2}$ and $\\frac{\\pi}{4}$ recovers the reflections in the $x$-axis, the $y$-axis and the line $y = x$.",
    sectionId: "5"
  },
  obj5: {
    question: "What do you get when you compose two reflections?",
    answer: "A rotation, by twice the angle between the mirrors. Reflecting across the line at angle $\\alpha$ and then across the line at angle $\\beta$ gives $H_\\beta H_\\alpha = R_{2(\\beta - \\alpha)}$, and the determinants agree: $(-1)(-1) = 1$. For example, the $x$-axis mirror followed by the $y = x$ mirror gives $R_{90°}$. Swapping the order of the two mirrors reverses the direction of the turn.",
    sectionId: "5"
  },
  obj6: {
    question: "Can a rotation be made out of shears?",
    answer: "Yes, out of three, for any angle except $180°$. $R_\\theta$ equals a horizontal shear by $-\\tan\\frac{\\theta}{2}$, then a vertical shear by $\\sin\\theta$, then the same horizontal shear again. Each shear only slides whole rows or columns of pixels, which is why Paeth's 1986 method rotates digital images this way. More generally, any invertible matrix with determinant $1$ is a product of shears.",
    sectionId: "8"
  },
  obj7: {
    question: "Does every rotation in 3D have an axis?",
    answer: "Yes. By Euler's rotation theorem, every rotation of space leaves one line fixed and turns everything about it. For a rotation $\\det(R - I) = \\det(I - R)$, while in three dimensions $\\det(I - R) = -\\det(R - I)$, so the value is $0$ and $R$ has eigenvalue $1$. The axis need not be a coordinate axis: $R_z(90°)\\,R_x(90°)$ is a single $120°$ turn about the line through $(1, 1, 1)$.",
    sectionId: "4"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Geometric Transformations",
    "description": "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations/geometric",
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
      "name": "Geometric Transformations"
    },
    "teaches": [
      "Reading a transformation from its matrix columns",
      "Scaling matrices: uniform and non-uniform",
      "Rotation matrices in R² and R³",
      "Reflection matrices and Householder reflections",
      "Projection matrices as geometric operations",
      "Shear transformations and their properties",
      "Composing transformations via matrix multiplication",
      "Determinant as area/volume scaling and orientation indicator"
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
        "name": "Geometric Transformations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations/geometric"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const c30 = Math.cos(Math.PI / 6), s30 = Math.sin(Math.PI / 6);
  const vaSquareMaps = {
    scaling: { kind: 'unitSquareMap', A: [[1.5, 0], [0, 1.5]], xRange: [-0.5, 2.5], yRange: [-0.5, 2], svgTitle: 'Uniform scaling by 1.5 applied to the unit square',
      labels: [['Ae\u2081 = (1.5, 0)', 1.55, -0.3, 'e1', 'end'], ['Ae\u2082 = (0, 1.5)', 0.08, 1.62, 'e2'], ['unit square', 0.55, 0.45, 'orig', 'middle']],
      notes: ['A = 1.5 I: a square of side 1.5, area 2.25'], caption: 'uniform scaling: every direction stretched by 1.5' },
    rotation: { kind: 'unitSquareMap', A: [[c30, -s30], [s30, c30]], xRange: [-1, 2], yRange: [-0.5, 2], svgTitle: 'Rotation by 30 degrees applied to the unit square',
      labels: [['Ae\u2081 = (cos \u03b8, sin \u03b8)', 0.95, 0.35, 'e1'], ['Ae\u2082 = (\u2212sin \u03b8, cos \u03b8)', -0.95, 1.6, 'e2'], ['unit square', 0.62, -0.25, 'orig', 'middle']],
      notes: ['\u03b8 = 30\u00b0: the columns of A are where e\u2081 and e\u2082 land'], caption: 'rotation by 30\u00b0: the square turns, its size unchanged' },
    shear: { kind: 'unitSquareMap', A: [[1, 1], [0, 1]], xRange: [-0.5, 2.5], yRange: [-0.5, 1.8], svgTitle: 'A horizontal shear applied to the unit square',
      labels: [['Ae\u2081 = e\u2081 = (1, 0)', 1.02, -0.3, 'e1', 'end'], ['Ae\u2082 = (1, 1)', 1.08, 1.12, 'e2'], ['unit square', 0.5, 0.45, 'orig', 'middle']],
      notes: ['A = [1 1; 0 1]: same base, same height, area still 1'], caption: 'horizontal shear: e\u2081 stays, e\u2082 leans over' },
  };

  const conceptIntroFigures = {
    readTable: ciReadTable,
  };

  const demoUnits = {
    reflection: demoUnitFrame({
      svg: [reflectionDiagrams.axes, reflectionDiagrams.diagonals],
      caption: 'Reflection in an axis, then in a diagonal',
      text: 'Points on the mirror line stay exactly where they are while everything else swaps to the far side at equal distance. Changing the line changes the matrix but not the behaviour, and applying either matrix twice returns every point to its start. Rotate the mirror line and watch the entries change on the',
      href: '/linear-algebra/visual-tools/reflection-2d',
      linkText: 'reflection explorer',
    }),
    projection: demoUnitFrame({
      svg: projection2dDiagrams.axes,
      caption: 'The plane dropped onto a line',
      text: 'Unlike a reflection, this one destroys information: two different points can land on the same place and there is no way back. The determinant is zero and the matrix is idempotent, which are the algebraic signatures of exactly that loss. Compare it against the reflection above on the',
      href: '/linear-algebra/visual-tools/projection-2d',
      linkText: '2D projection explorer',
    }),
    determinant: demoUnitFrame({
      svg: [linearTransformationDiagrams.fullRank, linearTransformationDiagrams.rankOne],
      caption: 'Area scaled, then area destroyed',
      text: 'The determinant reports what the transformation does to area: above, the unit square has become a parallelogram of some definite size; below, it has been flattened to nothing. A negative value would mean the square had been turned over as well. One number, carrying both the scaling and the orientation. Change the matrix and watch it respond on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
    orderMatters: demoUnitFrame({
      svg: matrixCompositionDiagrams.noncommute,
      caption: 'Shear after rotation, rotation after shear',
      text: 'A shear and a rotation applied to the same vector in both orders. The solid two-step trail is one order, ending at ABv; the dashed trail is the other order, ending somewhere else &#8212; and the unit square is carried to a different parallelogram by each. The matrices are the same two; only the order of multiplication changed. Swap the order yourself on the',
      href: '/linear-algebra/visual-tools/matrix-composition-2d',
      linkText: 'matrix composition visualizer',
    }),
    squareScaling: demoUnitFrame({
      svg: renderVectorArrowsV7(vaSquareMaps.scaling),
      caption: 'Scaling the unit square by 1.5',
      text: 'The dashed unit square and its image. With A = 1.5I, e&#8321; lands at (1.5, 0) and e&#8322; at (0, 1.5), so the square becomes a square of side 1.5 &#8212; every direction stretched by the same factor, the area multiplied by 1.5&#178; = 2.25, the shape unchanged.',
    }),
    squareRotation: demoUnitFrame({
      svg: renderVectorArrowsV7(vaSquareMaps.rotation),
      caption: 'Rotating the unit square by 30&#176;',
      text: 'Under a rotation by &#952;, e&#8321; lands at (cos &#952;, sin &#952;) and e&#8322; at (&#8722;sin &#952;, cos &#952;) &#8212; exactly the two columns of the rotation matrix. The image is the same square turned about the origin: lengths, angles and area all survive, which is why the determinant is 1.',
    }),
    squareShear: demoUnitFrame({
      svg: renderVectorArrowsV7(vaSquareMaps.shear),
      caption: 'Shearing the unit square',
      text: 'The horizontal shear [1 1; 0 1] leaves e&#8321; where it is and pushes e&#8322; sideways to (1, 1). Every point slides parallel to the x-axis by its own height, so the square leans into a parallelogram with the same base and the same height &#8212; and therefore the same area, 1.',
    }),
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'mistaking-area-preserving-for-rigid', name: `Mistaking area-preserving for rigid`, errorAt: 0,
        what: `A matrix with determinant $1$ or $-1$ is taken to be a rotation or a reflection, because it preserves area. The determinant measures only area and orientation; lengths and angles are never tested.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ has $\\det A = 1 \\cdot 1 - 1 \\cdot 0 = 1$, so it is declared a rotation, and every length is assumed to stay the same.`],
        right: [`Test orthogonality directly.`, `$$A^T A$$
$$= \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix} \\neq I$$`, `The matrix is a horizontal shear. It sends $(0, 1)$ to $(1, 1)$, of length $\\sqrt{2}$, and the right angle between the two axes becomes $45°$.`],
        why: `Every rotation and every reflection has $\\det = \\pm 1$, so the reverse statement feels natural. It is false: area can be kept while shape is lost.`,
        check: `Look at the columns. A rigid motion has columns of length $1$ that are perpendicular to each other. Here the second column $(1, 1)$ has length $\\sqrt{2}$, and the dot product of the two columns is $1$, not $0$.` },
      { id: 'forgetting-the-power-of-c', name: `Forgetting the power of c`, errorAt: 0,
        what: `The determinant of the uniform scaling $cI$ is taken to be $c$, as if one factor of $c$ were enough. Each of the $n$ axes is stretched by $c$, so the factor appears $n$ times.`,
        wrong: [`In $\\mathbb{R}^3$, $\\det(3I) = 3$, so the unit cube would map to a solid of volume $3$.`],
        right: [`$3I = \\text{diag}(3, 3, 3)$, so
$$\\det(3I) = 3 \\cdot 3 \\cdot 3 = 27$$`, `The unit cube becomes a cube of side $3$ and volume $27$. In $\\mathbb{R}^2$ the same matrix has $\\det(3I) = 9$.`],
        why: `$cI$ reads as $c$ times $I$, and $\\det I = 1$, so taking the $c$ outside once seems natural. The general rule for an $n \\times n$ matrix is $\\det(cA) = c^n \\det(A)$.`,
        check: `Compute the area or volume of the image of the unit square or cube directly. Its sides have lengths $|c|$, one per axis, and their product is $|c|^n$.` },
      { id: 'misplacing-the-sign-for-the-y-axis', name: `Misplacing the sign for the y-axis`, errorAt: 0,
        what: `$R_x$ and $R_z$ both have $-\\sin\\theta$ above the diagonal, and that pattern is carried over to $R_y$. In $R_y$ the $-\\sin\\theta$ sits below the diagonal, in the bottom-left corner.`,
        wrong: [`The copied pattern at $\\theta = 90°$ is
$$\\begin{pmatrix} \\cos\\theta & 0 & -\\sin\\theta \\\\ 0 & 1 & 0 \\\\ \\sin\\theta & 0 & \\cos\\theta \\end{pmatrix} = \\begin{pmatrix} 0 & 0 & -1 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\end{pmatrix}$$`, `It sends $(0, 0, 1)$ to $(-1, 0, 0)$ and $(1, 0, 0)$ to $(0, 0, 1)$. This is $R_y(-\\theta)$, a turn the wrong way.`],
        right: [`$$R_y(90°) = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ -1 & 0 & 0 \\end{pmatrix}$$`, `It sends $(0, 0, 1)$ to $(1, 0, 0)$ and $(1, 0, 0)$ to $(0, 0, -1)$, as the right-hand rule about the positive $y$-axis requires.`],
        why: `The plane that turns is the $xz$-plane, and the matrix lists its coordinates in the order $x$, $z$. The cyclic order $x \\to y \\to z \\to x$ puts $z$ before $x$, so reading the $2 \\times 2$ block in the matrix's own order reverses the turn.`,
        check: `Look at column $3$, the image of $(0, 0, 1)$. For a small positive angle about the $y$-axis, the $z$-axis tips toward the positive $x$-axis, so the top entry of column $3$ must be $+\\sin\\theta$.` },
      { id: 'dropping-the-denominator-of-p', name: `Dropping the denominator of P`, errorAt: 1,
        what: `The projection onto the line through $\\mathbf{u}$ is written as $\\mathbf{u}\\mathbf{u}^T$, without the division by $\\mathbf{u}^T\\mathbf{u}$. This is correct only when $\\mathbf{u}$ is a unit vector.`,
        wrong: [`With $\\mathbf{u} = (1, 2)$,`, `$$\\mathbf{u}\\mathbf{u}^T = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix},$$
$$\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix}$$`, `A vector already on the line is moved and made five times as long.`],
        right: [`With $\\mathbf{u} = (1, 2)$,`, `$\\mathbf{u}^T\\mathbf{u} = 1 + 4 = 5$, so
$$P = \\frac{1}{5}\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix},$$
$$P\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix},$$
$$P\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 1/5 \\\\ 2/5 \\end{pmatrix}$$`],
        why: `Many formulas are stated for unit vectors, such as the Householder matrix $I - 2\\,\\mathbf{n}\\mathbf{n}^T$ on this page. There the denominator equals $1$ and is left out, and the shorter form is then used for vectors that are not unit vectors.`,
        check: `A projection satisfies $P^2 = P$, and its trace equals its rank. Here $(\\mathbf{u}\\mathbf{u}^T)^2 = \\begin{pmatrix} 5 & 10 \\\\ 10 & 20 \\end{pmatrix} = 5\\,\\mathbf{u}\\mathbf{u}^T$, and the trace of $\\mathbf{u}\\mathbf{u}^T$ is $5$, while a projection onto a line has rank $1$.` },
      { id: 'reading-a-product-left-to-right', name: `Reading a product left to right`, errorAt: 0,
        what: `A sequence of transformations is written down in the order the steps happen, from left to right. The product then performs them in the reverse order, because the rightmost factor acts first.`,
        wrong: [`Rotate by $90°$, then reflect across the $x$-axis, with $H = \\text{diag}(1, -1)$, written as
$$R_{90°} H$$
$$= \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$$`, `This is the reflection across the line $y = x$, and it sends $(1, 0)$ to $(0, 1)$.`],
        right: [`The first step goes on the right.`, `$$H R_{90°}$$
$$= \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$$
$$= \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$$`, `The rotation takes $(1, 0)$ to $(0, 1)$ and the reflection takes that to $(0, -1)$. The result is the reflection across the line $y = -x$.`],
        why: `Text is read from left to right, and the description lists the steps in that order. But each matrix acts on the vector to its right: $(H R_{90°})\\mathbf{x} = H(R_{90°}\\mathbf{x})$.`,
        check: `Follow one basis vector through the steps by hand, then compare the result with the matching column of the product. Here $(1, 0)$ must end at $(0, -1)$, the first column of $H R_{90°}$.` },
    ],
  };

return {
  props:{
    pageTheorems,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    reflectionCases,
    obj10Table,
    transformationSignatures,
    faqQuestions,
    schemas,
    seoData: {
      title: "Geometric Transformations: Matrices in R² & R³ | Learn Math Class",
      description: "Geometric transformations in linear algebra: rotation, reflection, projection, shear, and scaling matrices in R² and R³. Determinant as geometric signature and SVD decomposition.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations/geometric",
      name: "Geometric Transformations"
    },
  }
}   

}


const THEOREM_COMPONENTS = { MatrixSteps, AreaScaling }

export default function GeometricTransformationsPage({ pageTheorems, pitfallData,seoData, sectionsContent, introContent, obj4Table, reflectionCases, obj10Table, transformationSignatures, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A 2×2 matrix is four numbers. What does it do to the plane?`,
        content: [
          `Applying it to vector after vector would answer point by point. Two vectors turn out to be enough.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The columns show where (1, 0) and (0, 1) land, and the determinant shows what happens to area.`,
        content: [
          ciTable('readTable'),
          `Every other vector follows: $(x, y) = x(1, 0) + y(0, 1)$ lands on $x$ times column $1$ plus $y$ times column $2$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The columns carry the shape; the determinant carries area and orientation.`,
        content: [
          `Column $1$ is the image of $\\mathbf{e}_1 = (1, 0)$ in $\\mathbb{R}^2$ or $(1, 0, 0)$ in $\\mathbb{R}^3$. Column $2$ is the image of $\\mathbf{e}_2$. The matrix maps the standard grid to the parallelogram (or parallelepiped) spanned by these column vectors.`,
          <Theorem key={'thm-det-volume-scaling'} id="det-volume-scaling" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `The sign of $\\det(A)$ indicates orientation: positive means the transformation preserves handedness, negative means it reverses it. An [orthogonal](!/linear-algebra/matrix/types) matrix ($\\det = \\pm 1$) preserves all lengths and angles — it is a rigid motion.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **matrix of a linear transformation** of the plane or of space has as its columns the images of the standard basis vectors: column $j$ is $A\\mathbf{e}_j$.`,
        formula: [
          `The geometric effect of a [matrix](!/linear-algebra/matrix) $A$ is revealed by two pieces of information: what it does to the standard [basis](!/linear-algebra/vector-spaces) vectors (the columns) and what its [determinant](!/linear-algebra/determinants) is.`,
        ],
        footer: `So $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ sends $(1, 0)$ to $(0, 1)$ and $(0, 1)$ to $(-1, 0)$: it is the rotation by $90°$.`,
      },
      {
        id: 'kind',
        lead: `Both readings together name the transformation.`,
        content: [
          `Both readings are needed. The determinant is a single number, and it records only what happens to area and to orientation. The columns carry the rest of the picture: their lengths and the angle between them show whether each square of the grid keeps its shape or comes out stretched and tilted.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A determinant of ±1 does not make a transformation rigid.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Mistaking area-preserving for rigid
Treating $\\det = \\pm 1$ as proof of a rigid motion fails for $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$: its determinant is $1$, yet it sends $(0, 1)$ to $(1, 1)$, of length $\\sqrt{2}$. A rigid motion needs $A^T A = I$; here $A^T A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$.
[Read more](!#pitfall-mistaking-area-preserving-for-rigid)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, scaling, rotations and reflections in two and three dimensions, projections, shears, combining transformations, the determinant as a signature, a summary and common pitfalls.`,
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
            sheet={laTransformNotationSheet}
            current={'/linear-algebra/transformations/geometric'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-squareScaling'} dangerouslySetInnerHTML={{ __html: demoUnits.squareScaling }} />,
          `Scaling by c multiplies every length by |c| and every area by c².`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-squareRotation'} dangerouslySetInnerHTML={{ __html: demoUnits.squareRotation }} />,
          `A rotation matrix is written down by asking one question: where do e₁ and e₂ go?`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-geometric-rotations-r-matrix'}
            id="geometric-rotations-r-matrix"
            title="Rotations in R³"
            source="/linear-algebra/transformations/geometric"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@academic[punchline:A rotation of space is a plane rotation around a fixed axis: the axis stays put while everything turns around it.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="reflection-cases"
            title="Reflections in the plane"
            source="/linear-algebra/transformations/geometric"
          >
            <ObjectTypeProfile data={reflectionCases} theme="navy" variant="stack" />
          </DiagramFrame>,
          `The doubled angle in the general matrix is the detail worth pausing on. Rotating the mirror by $\\alpha$ moves the image by $2\\alpha$, because the incoming ray and the outgoing ray each make angle $\\alpha$ with the line — so the total turn is twice the tilt. It also explains why composing two reflections gives a rotation by twice the angle between their mirrors, which is the fastest route to that result.`,
                  <div key={'unit-reflection'} dangerouslySetInnerHTML={{ __html: demoUnits.reflection }} />,
          `Any orthogonal matrix with determinant −1 in two dimensions is a reflection of this kind, and such a matrix is automatically its own inverse.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `@academic[punchline:A reflection keeps its mirror fixed and reverses only the one direction perpendicular to it.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-projection'} dangerouslySetInnerHTML={{ __html: demoUnits.projection }} />,
          `Reflections and rotations preserve information; projections and their relatives are where it starts being lost.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-det-one-product-of-shears'} id="det-one-product-of-shears" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-squareShear'} dangerouslySetInnerHTML={{ __html: demoUnits.squareShear }} />,
          `A shear changes shape but never area, which is why its determinant is 1.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-matrix-of-composition'} id="matrix-of-composition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule1,
          <div key={'unit-orderMatters'} dangerouslySetInnerHTML={{ __html: demoUnits.orderMatters }} />,
          `Because matrix products do not commute, the order in which transformations are applied is part of the transformation.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the matrix of a geometric transformation](!/linear-algebra/transformations/methods/geometric-transformations) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-geometric-determinant-as-geometric-signature-matrix'}
            id="geometric-determinant-as-geometric-signature-matrix"
            title="Determinant as Geometric Signature"
            source="/linear-algebra/transformations/geometric"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
                  <div key={'unit-determinant'} dangerouslySetInnerHTML={{ __html: demoUnits.determinant }} />,
          `This is why the determinant can classify a transformation family before any of its entries are examined individually.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `Read the other way round, this is a recognition problem: given a matrix and no picture, which family is it? The two columns below answer that without any geometry — an identity the matrix satisfies, and the spectrum it must have. Both are checkable by computation, which matters because in dimensions above three the picture is unavailable anyway.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="transformation-signatures"
            title="Recognising a family from its matrix"
            source="/linear-algebra/transformations/geometric"
          >
            <IdentitySheet data={transformationSignatures} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Notice which pairs are hard to tell apart. Rotation and shear both have $\\det = 1$, so area alone will not separate them — the eigenvalues do, a complex pair against a defective repeated root. Reflection and projection are both symmetric, and there the determinant separates them: $-1$ against $0$, orientation reversed against information destroyed. No single test identifies a family; the identity and the spectrum together do.`,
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
            id="geometric-transformation-pitfalls"
            title="Common pitfalls with geometric transformations"
            source="/linear-algebra/transformations/geometric"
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
        title:`Geometric Transformations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Transformations</h1>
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