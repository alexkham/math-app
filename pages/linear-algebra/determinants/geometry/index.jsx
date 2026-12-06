
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj4 aggregation, obj7 aggregation, obj8 summary capstone)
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

//   const keyWords = [
//   "geometric interpretation determinant",
//   "determinant area",
//   "determinant volume",
//   "signed area parallelogram",
//   "signed volume parallelepiped",
//   "scalar triple product determinant",
//   "determinant orientation",
//   "volume scaling factor",
//   "Jacobian determinant",
//   "change of variables formula",
//   "triangle area determinant",
//   "tetrahedron volume formula",
//   "determinant handedness",
//   "linear transformation volume"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — aggregation: standard transformations and their det signatures
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Transformation</th>
//       <th style="${tableHeaders.aggregation}">det(A)</th>
//       <th style="${tableHeaders.aggregation}">Volume effect</th>
//       <th style="${tableHeaders.aggregation}">Orientation effect</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rotation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection (across line in ℝ², plane in ℝ³)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Improper rotation (rotation ∘ reflection)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Singular (e.g., projection)</td>
//       <td style="padding: 12px 15px; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; color: #34495e;">collapsed to lower dimension</td>
//       <td style="padding: 12px 15px; color: #34495e;">undefined</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — aggregation: area / volume formulas for common shapes
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Shape</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Matrix columns</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parallelogram (2D)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|det(A)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the two spanning vectors u, v</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangle (2D)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">½ · |det(A)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">edge vectors from one vertex to the other two</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parallelepiped (3D)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|det(A)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the three spanning vectors a, b, c</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tetrahedron (3D)</td>
//       <td style="padding: 12px 15px; color: #34495e;">⅙ · |det(A)|</td>
//       <td style="padding: 12px 15px; color: #34495e;">edge vectors from one vertex to the other three</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — summary capstone: what det(A) means dimension by dimension
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Dimension</th>
//       <th style="${tableHeaders.summary}">Geometric object</th>
//       <th style="${tableHeaders.summary}">|det(A)| measures</th>
//       <th style="${tableHeaders.summary}">sign(det) means</th>
//       <th style="${tableHeaders.summary}">det(A) = 0 means</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n = 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">segment on a line</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">length scaling factor</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direction preserved (+) or reversed (−)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">collapse to a point</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n = 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parallelogram</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">area</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">counterclockwise (+) vs clockwise (−)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns parallel; collapse to a line</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n = 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parallelepiped</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">volume</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right-handed (+) vs left-handed (−)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns coplanar; collapse to a plane (or lower)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">n ≥ 4</td>
//       <td style="padding: 12px 15px; color: #34495e;">n-parallelepiped</td>
//       <td style="padding: 12px 15px; color: #34495e;">n-dimensional volume (volume of the image of the unit hypercube)</td>
//       <td style="padding: 12px 15px; color: #34495e;">orientation preserved (+) or reversed (−)</td>
//       <td style="padding: 12px 15px; color: #34495e;">image lies in a proper subspace of ℝⁿ</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Signed Area in Two Dimensions`,
// //     content: `The columns of a $2 \\times 2$ matrix $A$ define two vectors in $\\mathbb{R}^2$ emanating from the origin. These vectors span a parallelogram, and the determinant of $A$ equals the signed area of that parallelogram.

// // For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the columns are $\\mathbf{u} = (a, c)$ and $\\mathbf{v} = (b, d)$. The unsigned area of the parallelogram they span can be computed from the [cross product](!/linear-algebra/vectors/cross-product) magnitude in three dimensions by embedding both vectors with a zero third component, but in two dimensions the formula reduces directly to

// // $$\\text{signed area} = ad - bc = \\det(A)$$

// // The sign encodes orientation. When $\\det(A) > 0$, the pair $(\\mathbf{u}, \\mathbf{v})$ follows the standard counterclockwise ordering — rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise. When $\\det(A) < 0$, the pair is clockwise. When $\\det(A) = 0$, the two vectors are parallel and the parallelogram degenerates to a line segment with zero area.

// // ## Example

// // For $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$, the columns are $(3, 0)$ and $(1, 4)$. The determinant is $3 \\cdot 4 - 1 \\cdot 0 = 12$. The parallelogram has area $12$, and since the sign is positive, the columns are counterclockwise-ordered.

// // For $A = \\begin{pmatrix} 1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, the determinant is $1 \\cdot 0 - 3 \\cdot 4 = -12$. The area is still $12$, but the negative sign means the columns are clockwise-ordered — swapping the columns reversed the orientation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Signed Volume in Three Dimensions`,
// //     content: `Three vectors in $\\mathbb{R}^3$ span a parallelepiped — the three-dimensional analogue of a parallelogram. Arranging these vectors as columns of a $3 \\times 3$ matrix $A$, the determinant equals the signed volume of that parallelepiped.

// // This is identical to the scalar triple product. If the columns of $A$ are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$, then

// // $$\\det(A) = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// // The [dot product](!/linear-algebra/vectors/dot-product) projects $\\mathbf{a}$ onto the direction perpendicular to the base parallelogram spanned by $\\mathbf{b}$ and $\\mathbf{c}$, and $|\\mathbf{b} \\times \\mathbf{c}|$ gives the base area. Their product is the volume.

// // The sign reflects handedness. When $\\det(A) > 0$, the three column vectors form a right-handed system — the same orientation as the standard basis $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$. When $\\det(A) < 0$, they form a left-handed system. When $\\det(A) = 0$, the three vectors are coplanar and the parallelepiped is flat.

// // ## Example

// // Let $\\mathbf{a} = (1, 0, 0)$, $\\mathbf{b} = (0, 2, 0)$, $\\mathbf{c} = (0, 0, 3)$. The matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$ has $\\det(A) = 6$. The parallelepiped is an axis-aligned box with side lengths $1, 2, 3$ and volume $6$, oriented right-handedly.

// // Swapping two columns — say placing $\\mathbf{b}$ first and $\\mathbf{a}$ second — gives $\\det = -6$. The volume is unchanged, but the orientation flips to left-handed.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The General Case: n-Dimensional Volume Scaling`,
// //     content: `The pattern generalizes to arbitrary dimension. For an $n \\times n$ matrix $A$, the absolute value $|\\det(A)|$ is the factor by which the [linear map](!/linear-algebra/transformations) $x \\mapsto Ax$ scales $n$-dimensional volumes.

// // More precisely, consider the unit hypercube in $\\mathbb{R}^n$ — the set of all vectors whose components lie between $0$ and $1$. Its $n$-dimensional volume is $1$. The image of this hypercube under the map $x \\mapsto Ax$ is a parallelepiped whose $n$-dimensional volume equals $|\\det(A)|$.

// // This scaling factor applies uniformly to every region, not just the unit hypercube. If $S$ is any measurable subset of $\\mathbb{R}^n$ with volume $V$, then the image $A(S) = \\{Ax : x \\in S\\}$ has volume $|\\det(A)| \\cdot V$.

// // Three regimes emerge from this interpretation. When $|\\det(A)| > 1$, the map expands volumes. When $0 < |\\det(A)| < 1$, it compresses volumes. When $|\\det(A)| = 1$, volumes are preserved — the map is volume-preserving. Rotations and reflections both fall in this last category.

// // When $\\det(A) = 0$, the map collapses at least one dimension entirely. The image of $\\mathbb{R}^n$ under a singular matrix is a subspace of dimension less than $n$ — a hyperplane, a line, a point, or something in between — and all $n$-dimensional volumes map to zero.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Orientation`,
// //     content: `The sign of the determinant carries information that the absolute value discards. A positive determinant means the linear map preserves the orientation of $\\mathbb{R}^n$; a negative determinant means it reverses orientation.

// // In two dimensions, orientation is the sense of rotation. A positively oriented pair of vectors goes counterclockwise; a negatively oriented pair goes clockwise. A linear map with $\\det(A) > 0$ sends every counterclockwise pair to another counterclockwise pair. A map with $\\det(A) < 0$ flips counterclockwise to clockwise.

// // In three dimensions, orientation is handedness. The standard basis is right-handed. A transformation with positive determinant sends right-handed triples to right-handed triples; a transformation with negative determinant sends them to left-handed triples.

// // Standard examples make the distinction concrete. A rotation matrix in $\\mathbb{R}^2$ or $\\mathbb{R}^3$ always has $\\det = +1$ — it preserves both volume and orientation. A reflection across a line (in $\\mathbb{R}^2$) or a plane (in $\\mathbb{R}^3$) has $\\det = -1$ — it preserves volume but flips orientation. An improper rotation, which composes a rotation with a reflection, also has $\\det = -1$.

// // When $\\det(A) = 0$, orientation is undefined. The map crushes the space down to a lower-dimensional image, and the concept of clockwise versus counterclockwise or right-handed versus left-handed no longer applies in the collapsed image.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Linear Transformations as Geometric Mappings`,
// //     content: `Every invertible $n \\times n$ matrix defines a bijective [linear transformation](!/linear-algebra/transformations) from $\\mathbb{R}^n$ to itself. The determinant captures the two essential geometric facts about this transformation in a single number: it scales all volumes by $|\\det(A)|$, and it either preserves or reverses orientation according to the sign.

// // The [multiplicative property](!/linear-algebra/determinants/properties) $\\det(AB) = \\det(A)\\det(B)$ takes on a clean geometric reading in this context. Composing two linear maps multiplies their volume-scaling factors: if $A$ scales volumes by $|\\det(A)|$ and $B$ scales by $|\\det(B)|$, then $AB$ scales by $|\\det(A)| \\cdot |\\det(B)|$. The orientation effects compose as well — two orientation-reversing maps compose to an orientation-preserving one, matching the sign rule $(-1)(-1) = +1$.

// // The inverse $A^{-1}$ undoes both effects. Its determinant is $\\det(A^{-1}) = 1/\\det(A)$, so it scales volumes by the reciprocal factor and restores whatever orientation $A$ may have flipped.

// // A singular matrix ($\\det = 0$) is a transformation that is not bijective. It maps $\\mathbb{R}^n$ onto a proper subspace, losing information in the process. No inverse exists because the collapsed dimensions cannot be recovered.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Change-of-Variables Formula`,
// //     content: `The geometric interpretation of the determinant extends beyond linear maps through the change-of-variables formula in multivariable integration. Given a differentiable transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^n$, the formula reads

// // $$\\int f(\\mathbf{y}) \\, d\\mathbf{y} = \\int f(T(\\mathbf{x})) \\, |\\det(J_T(\\mathbf{x}))| \\, d\\mathbf{x}$$

// // where $J_T(\\mathbf{x})$ is the Jacobian matrix of $T$ at the point $\\mathbf{x}$ — the $n \\times n$ matrix of all partial derivatives $\\frac{\\partial T_i}{\\partial x_j}$.

// // The Jacobian matrix is the best linear approximation to $T$ near $\\mathbf{x}$. At each point, it acts like a linear transformation on a small neighborhood, and its determinant measures the local volume distortion. The absolute value appears because the integral accumulates unsigned volume — areas and volumes are always non-negative regardless of orientation.

// // In single-variable calculus, the substitution rule $\\int f(g(x)) \\, g'(x) \\, dx$ uses the derivative $g'(x)$ as a one-dimensional scaling factor. The Jacobian determinant is the natural generalization: $g'(x)$ is a $1 \\times 1$ "determinant," and $|\\det(J_T)|$ plays the same role in $n$ dimensions.

// // The most familiar instances are polar coordinates in $\\mathbb{R}^2$, where the Jacobian determinant is $r$, and spherical coordinates in $\\mathbb{R}^3$, where it is $r^2 \\sin\\phi$. Both factors arise from computing $\\det(J_T)$ for the respective coordinate transformations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Area and Volume Formulas from Determinants`,
// //     content: `The geometric interpretation yields direct coordinate-based formulas for the areas and volumes of common shapes.

// // ## Triangle Area

// // Given three vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ in the plane, the area of the triangle they form is

// // $$\\text{Area} = \\frac{1}{2} \\left| \\det\\begin{pmatrix} x_2 - x_1 & x_3 - x_1 \\\\ y_2 - y_1 & y_3 - y_1 \\end{pmatrix} \\right|$$

// // The $2 \\times 2$ matrix has as its columns the edge vectors from vertex $1$ to the other two vertices. The determinant gives the signed area of the parallelogram spanned by these edges, and the triangle occupies exactly half of that parallelogram.

// // For the vertices $(1, 2)$, $(4, 6)$, $(3, 1)$: the edge vectors are $(3, 4)$ and $(2, -1)$, the determinant is $3(-1) - 4(2) = -11$, and the area is $\\frac{11}{2}$.

// // ## Parallelogram Area

// // The parallelogram spanned by vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^2$ has area $|\\det(\\mathbf{u} \\; \\mathbf{v})|$ — the full absolute value of the determinant, without the factor of $\\frac{1}{2}$.

// // ## Tetrahedron Volume

// // Given four vertices in $\\mathbb{R}^3$, pick one as the origin and form the three edge vectors to the other three. The volume of the tetrahedron is

// // $$\\text{Volume} = \\frac{1}{6} \\left| \\det\\begin{pmatrix} \\mathbf{e}_1 & \\mathbf{e}_2 & \\mathbf{e}_3 \\end{pmatrix} \\right|$$

// // where $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ are the edge vectors arranged as columns. The factor $\\frac{1}{6}$ arises because a tetrahedron occupies one-sixth of the parallelepiped spanned by its three edges.

// // For vertices at $(0,0,0)$, $(1,0,0)$, $(0,2,0)$, $(0,0,3)$: the edge vectors are the standard-scaled basis vectors, the determinant is $6$, and the tetrahedron volume is $1$.

// // ## Parallelepiped Volume

// // The parallelepiped spanned by three vectors in $\\mathbb{R}^3$ has volume equal to the full absolute value of the $3 \\times 3$ determinant formed by those vectors as columns — no fractional factor needed.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Summary: Geometric Meaning by Dimension`,
// //     content: `The geometric content of the determinant takes a recognizable shape in each dimension, with the underlying picture — signed n-volume of an n-parallelepiped — running through them all. The table below collects what det(A) measures, what its sign indicates, and what its vanishing represents, dimension by dimension.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 5 callouts (obj1 determinant_signed_area_2d direct, obj2 determinant_signed_volume_3d direct, obj3 determinant_volume_scaling_factor prose, obj7 triangle_area_via_determinant direct + tetrahedron_volume_via_determinant direct)

// const sectionsContent = {
//   obj1: {
//     title: `Signed Area in Two Dimensions`,
//     content: `The columns of a $2 \\times 2$ matrix $A$ define two vectors in $\\mathbb{R}^2$ emanating from the origin. These vectors span a parallelogram, and the determinant of $A$ equals the signed area of that parallelogram.

// For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the columns are $\\mathbf{u} = (a, c)$ and $\\mathbf{v} = (b, d)$. The unsigned area of the parallelogram they span can be computed from the [cross product](!/linear-algebra/vectors/cross-product) magnitude in three dimensions by embedding both vectors with a zero third component, but in two dimensions the formula reduces directly to

// @academic[formula_callout:determinant_signed_area_2d|Determinant Signed Area 2D|$$\\text{signed area}(\\mathbf{u}, \\mathbf{v}) = \\det\\!\\begin{pmatrix} u_1 & v_1 \\\\ u_2 & v_2 \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_signed_area_2d]@

// For the matrix above, this evaluates to $ad - bc = \\det(A)$.

// The sign encodes orientation. When $\\det(A) > 0$, the pair $(\\mathbf{u}, \\mathbf{v})$ follows the standard counterclockwise ordering — rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise. When $\\det(A) < 0$, the pair is clockwise. When $\\det(A) = 0$, the two vectors are parallel and the parallelogram degenerates to a line segment with zero area.

// ## Example

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$, the columns are $(3, 0)$ and $(1, 4)$. The determinant is $3 \\cdot 4 - 1 \\cdot 0 = 12$. The parallelogram has area $12$, and since the sign is positive, the columns are counterclockwise-ordered.

// For $A = \\begin{pmatrix} 1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, the determinant is $1 \\cdot 0 - 3 \\cdot 4 = -12$. The area is still $12$, but the negative sign means the columns are clockwise-ordered — swapping the columns reversed the orientation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Signed Volume in Three Dimensions`,
//     content: `Three vectors in $\\mathbb{R}^3$ span a parallelepiped — the three-dimensional analogue of a parallelogram. Arranging these vectors as columns of a $3 \\times 3$ matrix $A$, the determinant equals the signed volume of that parallelepiped.

// This is identical to the scalar triple product. If the columns of $A$ are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$, then

// @academic[formula_callout:determinant_signed_volume_3d|Determinant Signed Volume 3D|$$\\text{signed volume}(\\mathbf{a}, \\mathbf{b}, \\mathbf{c}) = \\det\\!\\begin{pmatrix} \\mathbf{a} & \\mathbf{b} & \\mathbf{c} \\end{pmatrix} = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_signed_volume_3d]@

// The [dot product](!/linear-algebra/vectors/dot-product) projects $\\mathbf{a}$ onto the direction perpendicular to the base parallelogram spanned by $\\mathbf{b}$ and $\\mathbf{c}$, and $|\\mathbf{b} \\times \\mathbf{c}|$ gives the base area. Their product is the volume.

// The sign reflects handedness. When $\\det(A) > 0$, the three column vectors form a right-handed system — the same orientation as the standard basis $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$. When $\\det(A) < 0$, they form a left-handed system. When $\\det(A) = 0$, the three vectors are coplanar and the parallelepiped is flat.

// ## Example

// Let $\\mathbf{a} = (1, 0, 0)$, $\\mathbf{b} = (0, 2, 0)$, $\\mathbf{c} = (0, 0, 3)$. The matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$ has $\\det(A) = 6$. The parallelepiped is an axis-aligned box with side lengths $1, 2, 3$ and volume $6$, oriented right-handedly.

// Swapping two columns — say placing $\\mathbf{b}$ first and $\\mathbf{a}$ second — gives $\\det = -6$. The volume is unchanged, but the orientation flips to left-handed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The General Case: n-Dimensional Volume Scaling`,
//     content: `The pattern generalizes to arbitrary dimension. For an $n \\times n$ matrix $A$, the absolute value $|\\det(A)|$ is the factor by which the [linear map](!/linear-algebra/transformations) $x \\mapsto Ax$ scales $n$-dimensional volumes.

// More precisely, consider the unit hypercube in $\\mathbb{R}^n$ — the set of all vectors whose components lie between $0$ and $1$. Its $n$-dimensional volume is $1$. The image of this hypercube under the map $x \\mapsto Ax$ is a parallelepiped whose $n$-dimensional volume equals $|\\det(A)|$.

// This scaling factor applies uniformly to every region, not just the unit hypercube. If $S$ is any measurable subset of $\\mathbb{R}^n$ with volume $V$, then the image $A(S) = \\{Ax : x \\in S\\}$ has volume $|\\det(A)| \\cdot V$. Formally:

// @academic[formula_callout:determinant_volume_scaling_factor|Determinant Volume Scaling Factor|$$\\operatorname{vol}(A(S)) = |\\det(A)| \\cdot \\operatorname{vol}(S)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_volume_scaling_factor]@

// Three regimes emerge from this interpretation. When $|\\det(A)| > 1$, the map expands volumes. When $0 < |\\det(A)| < 1$, it compresses volumes. When $|\\det(A)| = 1$, volumes are preserved — the map is volume-preserving. Rotations and reflections both fall in this last category.

// When $\\det(A) = 0$, the map collapses at least one dimension entirely. The image of $\\mathbb{R}^n$ under a singular matrix is a subspace of dimension less than $n$ — a hyperplane, a line, a point, or something in between — and all $n$-dimensional volumes map to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Orientation`,
//     content: `The sign of the determinant carries information that the absolute value discards. A positive determinant means the linear map preserves the orientation of $\\mathbb{R}^n$; a negative determinant means it reverses orientation.

// In two dimensions, orientation is the sense of rotation. A positively oriented pair of vectors goes counterclockwise; a negatively oriented pair goes clockwise. A linear map with $\\det(A) > 0$ sends every counterclockwise pair to another counterclockwise pair. A map with $\\det(A) < 0$ flips counterclockwise to clockwise.

// In three dimensions, orientation is handedness. The standard basis is right-handed. A transformation with positive determinant sends right-handed triples to right-handed triples; a transformation with negative determinant sends them to left-handed triples.

// Standard examples make the distinction concrete. A rotation matrix in $\\mathbb{R}^2$ or $\\mathbb{R}^3$ always has $\\det = +1$ — it preserves both volume and orientation. A reflection across a line (in $\\mathbb{R}^2$) or a plane (in $\\mathbb{R}^3$) has $\\det = -1$ — it preserves volume but flips orientation. An improper rotation, which composes a rotation with a reflection, also has $\\det = -1$.

// When $\\det(A) = 0$, orientation is undefined. The map crushes the space down to a lower-dimensional image, and the concept of clockwise versus counterclockwise or right-handed versus left-handed no longer applies in the collapsed image.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Linear Transformations as Geometric Mappings`,
//     content: `Every invertible $n \\times n$ matrix defines a bijective [linear transformation](!/linear-algebra/transformations) from $\\mathbb{R}^n$ to itself. The determinant captures the two essential geometric facts about this transformation in a single number: it scales all volumes by $|\\det(A)|$, and it either preserves or reverses orientation according to the sign.

// The [multiplicative property](!/linear-algebra/determinants/properties) $\\det(AB) = \\det(A)\\det(B)$ takes on a clean geometric reading in this context. Composing two linear maps multiplies their volume-scaling factors: if $A$ scales volumes by $|\\det(A)|$ and $B$ scales by $|\\det(B)|$, then $AB$ scales by $|\\det(A)| \\cdot |\\det(B)|$. The orientation effects compose as well — two orientation-reversing maps compose to an orientation-preserving one, matching the sign rule $(-1)(-1) = +1$.

// The inverse $A^{-1}$ undoes both effects. Its determinant is $\\det(A^{-1}) = 1/\\det(A)$, so it scales volumes by the reciprocal factor and restores whatever orientation $A$ may have flipped.

// A singular matrix ($\\det = 0$) is a transformation that is not bijective. It maps $\\mathbb{R}^n$ onto a proper subspace, losing information in the process. No inverse exists because the collapsed dimensions cannot be recovered.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Change-of-Variables Formula`,
//     content: `The geometric interpretation of the determinant extends beyond linear maps through the change-of-variables formula in multivariable integration. Given a differentiable transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^n$, the formula reads

// $$\\int f(\\mathbf{y}) \\, d\\mathbf{y} = \\int f(T(\\mathbf{x})) \\, |\\det(J_T(\\mathbf{x}))| \\, d\\mathbf{x}$$

// where $J_T(\\mathbf{x})$ is the Jacobian matrix of $T$ at the point $\\mathbf{x}$ — the $n \\times n$ matrix of all partial derivatives $\\frac{\\partial T_i}{\\partial x_j}$.

// The Jacobian matrix is the best linear approximation to $T$ near $\\mathbf{x}$. At each point, it acts like a linear transformation on a small neighborhood, and its determinant measures the local volume distortion. The absolute value appears because the integral accumulates unsigned volume — areas and volumes are always non-negative regardless of orientation.

// In single-variable calculus, the substitution rule $\\int f(g(x)) \\, g'(x) \\, dx$ uses the derivative $g'(x)$ as a one-dimensional scaling factor. The Jacobian determinant is the natural generalization: $g'(x)$ is a $1 \\times 1$ "determinant," and $|\\det(J_T)|$ plays the same role in $n$ dimensions.

// The most familiar instances are polar coordinates in $\\mathbb{R}^2$, where the Jacobian determinant is $r$, and spherical coordinates in $\\mathbb{R}^3$, where it is $r^2 \\sin\\phi$. Both factors arise from computing $\\det(J_T)$ for the respective coordinate transformations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Area and Volume Formulas from Determinants`,
//     content: `The geometric interpretation yields direct coordinate-based formulas for the areas and volumes of common shapes.

// ## Triangle Area

// Given three vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ in the plane, the area of the triangle they form is

// @academic[formula_callout:triangle_area_via_determinant|Triangle Area via Determinant|$$\\text{Area} = \\frac{1}{2} \\left| \\det\\!\\begin{pmatrix} x_2 - x_1 & x_3 - x_1 \\\\ y_2 - y_1 & y_3 - y_1 \\end{pmatrix} \\right|$$]@
// @academic[formulas_link:/linear-algebra/formulas#triangle_area_via_determinant]@

// The $2 \\times 2$ matrix has as its columns the edge vectors from vertex $1$ to the other two vertices. The determinant gives the signed area of the parallelogram spanned by these edges, and the triangle occupies exactly half of that parallelogram.

// For the vertices $(1, 2)$, $(4, 6)$, $(3, 1)$: the edge vectors are $(3, 4)$ and $(2, -1)$, the determinant is $3(-1) - 4(2) = -11$, and the area is $\\frac{11}{2}$.

// ## Parallelogram Area

// The parallelogram spanned by vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^2$ has area $|\\det(\\mathbf{u} \\; \\mathbf{v})|$ — the full absolute value of the determinant, without the factor of $\\frac{1}{2}$.

// ## Tetrahedron Volume

// Given four vertices in $\\mathbb{R}^3$, pick one as the origin and form the three edge vectors to the other three. The volume of the tetrahedron is

// @academic[formula_callout:tetrahedron_volume_via_determinant|Tetrahedron Volume via Determinant|$$V = \\frac{1}{6} \\left| \\det\\!\\begin{pmatrix} \\mathbf{e}_1 & \\mathbf{e}_2 & \\mathbf{e}_3 \\end{pmatrix} \\right|$$]@
// @academic[formulas_link:/linear-algebra/formulas#tetrahedron_volume_via_determinant]@

// where $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ are the edge vectors arranged as columns. The factor $\\frac{1}{6}$ arises because a tetrahedron occupies one-sixth of the parallelepiped spanned by its three edges.

// For vertices at $(0,0,0)$, $(1,0,0)$, $(0,2,0)$, $(0,0,3)$: the edge vectors are the standard-scaled basis vectors, the determinant is $6$, and the tetrahedron volume is $1$.

// ## Parallelepiped Volume

// The parallelepiped spanned by three vectors in $\\mathbb{R}^3$ has volume equal to the full absolute value of the $3 \\times 3$ determinant formed by those vectors as columns — no fractional factor needed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Summary: Geometric Meaning by Dimension`,
//     content: `The geometric content of the determinant takes a recognizable shape in each dimension, with the underlying picture — signed n-volume of an n-parallelepiped — running through them all. The table below collects what det(A) measures, what its sign indicates, and what its vanishing represents, dimension by dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   id: "intro",
//   title: `Area, Volume, and Orientation`,
//   content: `The determinant measures how a linear transformation scales regions and whether it preserves or reverses their orientation. This geometric reading connects an algebraic formula to spatial intuition, turning abstract sign patterns and products into statements about parallelograms, parallelepipeds, and higher-dimensional volumes.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is the geometric meaning of a 2×2 determinant?",
//     answer: "The determinant of a 2×2 matrix equals the signed area of the parallelogram spanned by its column vectors. Positive means counterclockwise orientation, negative means clockwise, zero means the vectors are parallel (collapsed to a line).",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the geometric meaning of a 3×3 determinant?",
//     answer: "The determinant of a 3×3 matrix equals the signed volume of the parallelepiped spanned by its three column vectors. This equals the scalar triple product a·(b×c). Positive means right-handed, negative means left-handed, zero means coplanar.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How does a matrix scale n-dimensional volume?",
//     answer: "For an n×n matrix A, |det(A)| is the factor by which the linear map x ↦ Ax scales all n-dimensional volumes. If |det| > 1, volumes expand; if |det| < 1, volumes compress; if |det| = 1, volumes are preserved. If det = 0, all volumes collapse to zero.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What does the sign of the determinant mean geometrically?",
//     answer: "The sign indicates orientation. Positive preserves orientation (counterclockwise stays counterclockwise in 2D, right-handed stays right-handed in 3D). Negative reverses orientation. Rotations have det = +1; reflections have det = -1.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How do determinants relate to linear transformations?",
//     answer: "An invertible matrix defines a bijective linear transformation. Its determinant captures two facts: |det| is the volume scaling factor, and sign(det) indicates whether orientation is preserved or reversed. det(AB) = det(A)det(B) means scaling factors multiply.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the Jacobian determinant in integration?",
//     answer: "In the change-of-variables formula ∫f(y)dy = ∫f(T(x))|det(J)|dx, the Jacobian determinant |det(J)| measures local volume distortion at each point. For polar coordinates it's r; for spherical coordinates it's r²sin(φ).",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "How do you calculate triangle and tetrahedron volume with determinants?",
//     answer: "Triangle area = ½|det([edge vectors])|. Parallelogram area = |det|. Tetrahedron volume = ⅙|det([edge vectors])|. Parallelepiped volume = |det|. The fractions (½, ⅙) arise because triangles and tetrahedra are fractions of their enclosing parallelogram/parallelepiped.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Geometric Interpretation of Determinants",
//     "description": "Learn the geometric meaning of determinants: signed area in 2D, signed volume in 3D, orientation, volume scaling, Jacobian in change-of-variables, and formulas for triangle area and tetrahedron volume.",
//     "url": "https://www.learnmathclass.com/linear-algebra/determinants/geometry",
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
//       "name": "Geometric Interpretation of Determinants"
//     },
//     "teaches": [
//       "Signed area of parallelograms in 2D",
//       "Signed volume of parallelepipeds in 3D",
//       "n-dimensional volume scaling",
//       "Orientation and handedness",
//       "Jacobian determinant and change of variables",
//       "Triangle area and tetrahedron volume formulas"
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
//         "name": "Geometric Interpretation of Determinants",
//         "item": "https://www.learnmathclass.com/linear-algebra/determinants/geometry"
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
//     obj4Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Determinant Geometry: Area, Volume & Orientation | Learn Math Class",
//       description: "Learn the geometric meaning of determinants: signed area in 2D, signed volume in 3D, orientation, volume scaling, Jacobian in change-of-variables, and formulas for triangle area and tetrahedron volume.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/determinants/geometry",
//       name: "Geometric Interpretation of Determinants"
//     },
//   }
// }
//    }

//  export default function DeterminantGeometryPage({
//    seoData,
//    sectionsContent,
//    introContent,
//    obj4Table,
//    obj7Table,
//    summaryTable,
//    faqQuestions,
//    schemas,
//  }) {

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Determinant as Area and Volume</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj4 aggregation, obj7 aggregation, obj8 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearTransformationDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/linear-transformations/linearTransformationDiagrams'
import reflectionDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/reflection/reflectionDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDeterminantsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-determinants'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import AreaScaling from '@/app/components/page-components/rules/pictures/AreaScaling'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "What the determinant measures geometrically: signed area in two dimensions, signed volume in three and volume scaling in n. The page explains orientation, linear transformations as geometric maps, the change-of-variables formula, and area and volume formulas built from determinants.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="54" x2="72" y2="54" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="14" y1="8" x2="14" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><polygon points="14,54 46,46 62,22 30,30" fill="#FAC775" fill-opacity="0.55" stroke="#854F0B" stroke-width="1.1"/><line x1="14" y1="54" x2="44.544786249782" y2="46.3638034375545" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="46.0,46.0 42.8,48.7 41.9,45.1" fill="#185FA5"/><line x1="14" y1="54" x2="29.167949705662156" y2="31.248075441506767" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><polygon points="30.0,30.0 29.4,34.2 26.4,32.1" fill="#27500A"/><text x="40" y="72" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">|det| = area</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Area and Volume Formulas from Determinants"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Shape","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Matrix columns","type":"text"}],"items":[{"id":"r1","name":"Parallelogram (2D)","values":{"c1":"|det(A)|","c2":"the two spanning vectors u, v"}},{"id":"r2","name":"Triangle (2D)","values":{"c1":"½ · |det(A)|","c2":"edge vectors from one vertex to the other two"}},{"id":"r3","name":"Parallelepiped (3D)","values":{"c1":"|det(A)|","c2":"the three spanning vectors a, b, c"}},{"id":"r4","name":"Tetrahedron (3D)","values":{"c1":"⅙ · |det(A)|","c2":"edge vectors from one vertex to the other three"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Orientation"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"det(A)","type":"text"},{"id":"c2","name":"Volume effect","type":"text"},{"id":"c3","name":"Orientation effect","type":"text"}],"items":[{"id":"r1","name":"Rotation","values":{"c1":"+1","c2":"preserved","c3":"preserved"}},{"id":"r2","name":"Reflection (across line in ℝ², plane in ℝ³)","values":{"c1":"−1","c2":"preserved","c3":"reversed"}},{"id":"r3","name":"Improper rotation (rotation ∘ reflection)","values":{"c1":"−1","c2":"preserved","c3":"reversed"}},{"id":"r4","name":"Singular (e.g., projection)","values":{"c1":"0","c2":"collapsed to lower dimension","c3":"undefined"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find area and volume with determinants", href: "/linear-algebra/determinants/methods/area-volume-determinant", desc: "Put edge vectors into a matrix; the absolute value of its determinant is the area or volume.", level: "composite", here: "#1" },
    ] },
    { title: "More determinant methods", items: [
      { skill: "Find a 2×2 determinant", href: "/linear-algebra/determinants/methods#determinant-2x2", desc: "A $2 \\times 2$ matrix inside $\\det$ or between vertical bars: $\\det\\begin{pmatrix} 4 & 3 \\\\ 2 & 5 \\end{pmatrix}$, $\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}$, or each minor inside a larger expansion.", level: "atomic" },
      { skill: "Use determinant properties", href: "/linear-algebra/determinants/methods/determinant-properties", desc: "Evaluate $\\det(2AB^TA^{-1})$ or the effect of row changes from known determinants, without entries.", level: "composite" },
      { skill: "Find a 3×3 determinant with the rule of Sarrus", href: "/linear-algebra/determinants/methods/sarrus-rule", desc: "Copy the first two columns, add the three downward diagonal products, subtract the three upward ones.", level: "composite" },
      { skill: "Choose the right determinant method", href: "/linear-algebra/determinants/methods/which-determinant-method", desc: "A decision tree: what you are given, whether the matrix is triangular, then its size and zeros.", level: "strategy" },
    ] },
  ],
  hub: { href: "/linear-algebra/determinants/methods", label: "All determinant methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/determinants/geometry')

  const keyWords = [
  "geometric interpretation determinant",
  "determinant area",
  "determinant volume",
  "signed area parallelogram",
  "signed volume parallelepiped",
  "scalar triple product determinant",
  "determinant orientation",
  "volume scaling factor",
  "Jacobian determinant",
  "change of variables formula",
  "triangle area determinant",
  "tetrahedron volume formula",
  "determinant handedness",
  "linear transformation volume"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — aggregation: standard transformations and their det signatures
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Transformation</th>
      <th style="${tableHeaders.aggregation}">det(A)</th>
      <th style="${tableHeaders.aggregation}">Volume effect</th>
      <th style="${tableHeaders.aggregation}">Orientation effect</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rotation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection (across line in ℝ², plane in ℝ³)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Improper rotation (rotation ∘ reflection)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Singular (e.g., projection)</td>
      <td style="padding: 12px 15px; color: #34495e;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">collapsed to lower dimension</td>
      <td style="padding: 12px 15px; color: #34495e;">undefined</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation: area / volume formulas for common shapes
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Shape</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Matrix columns</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parallelogram (2D)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|det(A)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the two spanning vectors u, v</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangle (2D)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">½ · |det(A)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">edge vectors from one vertex to the other two</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parallelepiped (3D)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|det(A)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the three spanning vectors a, b, c</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tetrahedron (3D)</td>
      <td style="padding: 12px 15px; color: #34495e;">⅙ · |det(A)|</td>
      <td style="padding: 12px 15px; color: #34495e;">edge vectors from one vertex to the other three</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: what det(A) means dimension by dimension
// obj8 — the same three readings, dimension by dimension
const determinantGeometry = {
  kicker: 'Determinants \u00B7 geometry',
  title: 'What the determinant measures, by dimension',
  tallyLabel: 'dimensions',
  intro: 'The magnitude is a volume, the sign is an orientation, and zero is a collapse. Only the word for &quot;volume&quot; changes as the dimension rises \u2014 which is the argument for calling the general case a volume at all.',
  footnote: 'Read down the column and the pattern is one definition stated four ways: $|\\det|$ is the factor by which the unit cube\u2019s content is scaled, the sign says whether the image is reflected, and $\\det = 0$ says the image has no content because it fits inside a smaller subspace. Length, area and volume are not analogies here \u2014 they are the $n = 1, 2, 3$ cases of the same quantity.',
  groups: [
    {
      heading: 'Where the picture is available',
      identities: [
        {
          name: 'One dimension',
          anchor: '#3',
          formula: '$\\det[a] = a$',
          condition: 'length scaling; sign = direction',
          note: 'A segment on a line. The determinant is the number itself, and its sign says whether the direction is preserved or reversed \u2014 the degenerate case that makes the general statement believable rather than surprising.',
        },
        {
          name: 'Two dimensions',
          anchor: '#1',
          formula: '$|\\det A| = $ area of the parallelogram',
          condition: 'sign: counterclockwise $+$, clockwise $-$',
          key: true,
          note: 'The columns of $A$ span a parallelogram, and the determinant is its signed area. Zero means the columns are parallel and the parallelogram has collapsed to a line \u2014 which is the same statement as the columns being [linearly dependent](!/linear-algebra/vector-spaces/linear-independence).',
        },
        {
          name: 'Three dimensions',
          anchor: '#2',
          formula: '$|\\det A| = $ volume of the parallelepiped',
          condition: 'sign: right-handed $+$, left-handed $-$',
          note: 'Three columns span a parallelepiped. The sign distinguishes a right-handed frame from a left-handed one \u2014 the same distinction the [cross product](!/linear-algebra/vectors/cross-product) encodes, and the reason $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$ is a determinant.',
        },
      ],
    },
    {
      heading: 'Where it is not',
      identities: [
        {
          name: 'Four dimensions and above',
          anchor: '#3',
          formula: '$|\\det A| = $ volume of the image of the unit cube',
          condition: 'orientation preserved $+$ or reversed $-$',
          key: true,
          note: 'No picture, and none needed \u2014 the algebra is unchanged. This is where the determinant stops being a description of something already visible and becomes the definition of $n$-dimensional content, which is what the [change of variables formula](#6) then relies on.',
        },
        {
          name: 'Determinant zero',
          anchor: '#5',
          formula: '$\\det A = 0$',
          condition: 'image lies in a proper subspace',
          strict: true,
          note: 'The collapse case in every dimension: the image has zero content because it fits inside something lower-dimensional. Note the determinant reports **that** a collapse happened but not by how much \u2014 a matrix flattening $\\mathbb{R}^3$ to a plane and one flattening it to a point both give zero. That is what [rank](!/linear-algebra/matrix/rank) is for.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Signed Area in Two Dimensions`,
//     content: `The columns of a $2 \\times 2$ matrix $A$ define two vectors in $\\mathbb{R}^2$ emanating from the origin. These vectors span a parallelogram, and the determinant of $A$ equals the signed area of that parallelogram.

// For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the columns are $\\mathbf{u} = (a, c)$ and $\\mathbf{v} = (b, d)$. The unsigned area of the parallelogram they span can be computed from the [cross product](!/linear-algebra/vectors/cross-product) magnitude in three dimensions by embedding both vectors with a zero third component, but in two dimensions the formula reduces directly to

// $$\\text{signed area} = ad - bc = \\det(A)$$

// The sign encodes orientation. When $\\det(A) > 0$, the pair $(\\mathbf{u}, \\mathbf{v})$ follows the standard counterclockwise ordering — rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise. When $\\det(A) < 0$, the pair is clockwise. When $\\det(A) = 0$, the two vectors are parallel and the parallelogram degenerates to a line segment with zero area.

// ## Example

// For $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$, the columns are $(3, 0)$ and $(1, 4)$. The determinant is $3 \\cdot 4 - 1 \\cdot 0 = 12$. The parallelogram has area $12$, and since the sign is positive, the columns are counterclockwise-ordered.

// For $A = \\begin{pmatrix} 1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, the determinant is $1 \\cdot 0 - 3 \\cdot 4 = -12$. The area is still $12$, but the negative sign means the columns are clockwise-ordered — swapping the columns reversed the orientation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Signed Volume in Three Dimensions`,
//     content: `Three vectors in $\\mathbb{R}^3$ span a parallelepiped — the three-dimensional analogue of a parallelogram. Arranging these vectors as columns of a $3 \\times 3$ matrix $A$, the determinant equals the signed volume of that parallelepiped.

// This is identical to the scalar triple product. If the columns of $A$ are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$, then

// $$\\det(A) = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// The [dot product](!/linear-algebra/vectors/dot-product) projects $\\mathbf{a}$ onto the direction perpendicular to the base parallelogram spanned by $\\mathbf{b}$ and $\\mathbf{c}$, and $|\\mathbf{b} \\times \\mathbf{c}|$ gives the base area. Their product is the volume.

// The sign reflects handedness. When $\\det(A) > 0$, the three column vectors form a right-handed system — the same orientation as the standard basis $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$. When $\\det(A) < 0$, they form a left-handed system. When $\\det(A) = 0$, the three vectors are coplanar and the parallelepiped is flat.

// ## Example

// Let $\\mathbf{a} = (1, 0, 0)$, $\\mathbf{b} = (0, 2, 0)$, $\\mathbf{c} = (0, 0, 3)$. The matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$ has $\\det(A) = 6$. The parallelepiped is an axis-aligned box with side lengths $1, 2, 3$ and volume $6$, oriented right-handedly.

// Swapping two columns — say placing $\\mathbf{b}$ first and $\\mathbf{a}$ second — gives $\\det = -6$. The volume is unchanged, but the orientation flips to left-handed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The General Case: n-Dimensional Volume Scaling`,
//     content: `The pattern generalizes to arbitrary dimension. For an $n \\times n$ matrix $A$, the absolute value $|\\det(A)|$ is the factor by which the [linear map](!/linear-algebra/transformations) $x \\mapsto Ax$ scales $n$-dimensional volumes.

// More precisely, consider the unit hypercube in $\\mathbb{R}^n$ — the set of all vectors whose components lie between $0$ and $1$. Its $n$-dimensional volume is $1$. The image of this hypercube under the map $x \\mapsto Ax$ is a parallelepiped whose $n$-dimensional volume equals $|\\det(A)|$.

// This scaling factor applies uniformly to every region, not just the unit hypercube. If $S$ is any measurable subset of $\\mathbb{R}^n$ with volume $V$, then the image $A(S) = \\{Ax : x \\in S\\}$ has volume $|\\det(A)| \\cdot V$.

// Three regimes emerge from this interpretation. When $|\\det(A)| > 1$, the map expands volumes. When $0 < |\\det(A)| < 1$, it compresses volumes. When $|\\det(A)| = 1$, volumes are preserved — the map is volume-preserving. Rotations and reflections both fall in this last category.

// When $\\det(A) = 0$, the map collapses at least one dimension entirely. The image of $\\mathbb{R}^n$ under a singular matrix is a subspace of dimension less than $n$ — a hyperplane, a line, a point, or something in between — and all $n$-dimensional volumes map to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Orientation`,
//     content: `The sign of the determinant carries information that the absolute value discards. A positive determinant means the linear map preserves the orientation of $\\mathbb{R}^n$; a negative determinant means it reverses orientation.

// In two dimensions, orientation is the sense of rotation. A positively oriented pair of vectors goes counterclockwise; a negatively oriented pair goes clockwise. A linear map with $\\det(A) > 0$ sends every counterclockwise pair to another counterclockwise pair. A map with $\\det(A) < 0$ flips counterclockwise to clockwise.

// In three dimensions, orientation is handedness. The standard basis is right-handed. A transformation with positive determinant sends right-handed triples to right-handed triples; a transformation with negative determinant sends them to left-handed triples.

// Standard examples make the distinction concrete. A rotation matrix in $\\mathbb{R}^2$ or $\\mathbb{R}^3$ always has $\\det = +1$ — it preserves both volume and orientation. A reflection across a line (in $\\mathbb{R}^2$) or a plane (in $\\mathbb{R}^3$) has $\\det = -1$ — it preserves volume but flips orientation. An improper rotation, which composes a rotation with a reflection, also has $\\det = -1$.

// When $\\det(A) = 0$, orientation is undefined. The map crushes the space down to a lower-dimensional image, and the concept of clockwise versus counterclockwise or right-handed versus left-handed no longer applies in the collapsed image.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Linear Transformations as Geometric Mappings`,
//     content: `Every invertible $n \\times n$ matrix defines a bijective [linear transformation](!/linear-algebra/transformations) from $\\mathbb{R}^n$ to itself. The determinant captures the two essential geometric facts about this transformation in a single number: it scales all volumes by $|\\det(A)|$, and it either preserves or reverses orientation according to the sign.

// The [multiplicative property](!/linear-algebra/determinants/properties) $\\det(AB) = \\det(A)\\det(B)$ takes on a clean geometric reading in this context. Composing two linear maps multiplies their volume-scaling factors: if $A$ scales volumes by $|\\det(A)|$ and $B$ scales by $|\\det(B)|$, then $AB$ scales by $|\\det(A)| \\cdot |\\det(B)|$. The orientation effects compose as well — two orientation-reversing maps compose to an orientation-preserving one, matching the sign rule $(-1)(-1) = +1$.

// The inverse $A^{-1}$ undoes both effects. Its determinant is $\\det(A^{-1}) = 1/\\det(A)$, so it scales volumes by the reciprocal factor and restores whatever orientation $A$ may have flipped.

// A singular matrix ($\\det = 0$) is a transformation that is not bijective. It maps $\\mathbb{R}^n$ onto a proper subspace, losing information in the process. No inverse exists because the collapsed dimensions cannot be recovered.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Change-of-Variables Formula`,
//     content: `The geometric interpretation of the determinant extends beyond linear maps through the change-of-variables formula in multivariable integration. Given a differentiable transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^n$, the formula reads

// $$\\int f(\\mathbf{y}) \\, d\\mathbf{y} = \\int f(T(\\mathbf{x})) \\, |\\det(J_T(\\mathbf{x}))| \\, d\\mathbf{x}$$

// where $J_T(\\mathbf{x})$ is the Jacobian matrix of $T$ at the point $\\mathbf{x}$ — the $n \\times n$ matrix of all partial derivatives $\\frac{\\partial T_i}{\\partial x_j}$.

// The Jacobian matrix is the best linear approximation to $T$ near $\\mathbf{x}$. At each point, it acts like a linear transformation on a small neighborhood, and its determinant measures the local volume distortion. The absolute value appears because the integral accumulates unsigned volume — areas and volumes are always non-negative regardless of orientation.

// In single-variable calculus, the substitution rule $\\int f(g(x)) \\, g'(x) \\, dx$ uses the derivative $g'(x)$ as a one-dimensional scaling factor. The Jacobian determinant is the natural generalization: $g'(x)$ is a $1 \\times 1$ "determinant," and $|\\det(J_T)|$ plays the same role in $n$ dimensions.

// The most familiar instances are polar coordinates in $\\mathbb{R}^2$, where the Jacobian determinant is $r$, and spherical coordinates in $\\mathbb{R}^3$, where it is $r^2 \\sin\\phi$. Both factors arise from computing $\\det(J_T)$ for the respective coordinate transformations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Area and Volume Formulas from Determinants`,
//     content: `The geometric interpretation yields direct coordinate-based formulas for the areas and volumes of common shapes.

// ## Triangle Area

// Given three vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ in the plane, the area of the triangle they form is

// $$\\text{Area} = \\frac{1}{2} \\left| \\det\\begin{pmatrix} x_2 - x_1 & x_3 - x_1 \\\\ y_2 - y_1 & y_3 - y_1 \\end{pmatrix} \\right|$$

// The $2 \\times 2$ matrix has as its columns the edge vectors from vertex $1$ to the other two vertices. The determinant gives the signed area of the parallelogram spanned by these edges, and the triangle occupies exactly half of that parallelogram.

// For the vertices $(1, 2)$, $(4, 6)$, $(3, 1)$: the edge vectors are $(3, 4)$ and $(2, -1)$, the determinant is $3(-1) - 4(2) = -11$, and the area is $\\frac{11}{2}$.

// ## Parallelogram Area

// The parallelogram spanned by vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^2$ has area $|\\det(\\mathbf{u} \\; \\mathbf{v})|$ — the full absolute value of the determinant, without the factor of $\\frac{1}{2}$.

// ## Tetrahedron Volume

// Given four vertices in $\\mathbb{R}^3$, pick one as the origin and form the three edge vectors to the other three. The volume of the tetrahedron is

// $$\\text{Volume} = \\frac{1}{6} \\left| \\det\\begin{pmatrix} \\mathbf{e}_1 & \\mathbf{e}_2 & \\mathbf{e}_3 \\end{pmatrix} \\right|$$

// where $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ are the edge vectors arranged as columns. The factor $\\frac{1}{6}$ arises because a tetrahedron occupies one-sixth of the parallelepiped spanned by its three edges.

// For vertices at $(0,0,0)$, $(1,0,0)$, $(0,2,0)$, $(0,0,3)$: the edge vectors are the standard-scaled basis vectors, the determinant is $6$, and the tetrahedron volume is $1$.

// ## Parallelepiped Volume

// The parallelepiped spanned by three vectors in $\\mathbb{R}^3$ has volume equal to the full absolute value of the $3 \\times 3$ determinant formed by those vectors as columns — no fractional factor needed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Summary: Geometric Meaning by Dimension`,
//     content: `The geometric content of the determinant takes a recognizable shape in each dimension, with the underlying picture — signed n-volume of an n-parallelepiped — running through them all. The table below collects what det(A) measures, what its sign indicates, and what its vanishing represents, dimension by dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 5 callouts (obj1 determinant_signed_area_2d direct, obj2 determinant_signed_volume_3d direct, obj3 determinant_volume_scaling_factor prose, obj7 triangle_area_via_determinant direct + tetrahedron_volume_via_determinant direct)

// Concept introduction (section 1, "Signed Area in Two Dimensions") —
// template F, two descriptions shown to agree. Running instance: four pairs of
// columns, area measured by geometry against ad − bc. Old obj1 text is kept in
// sectionsContent.obj1, unused; its five passages, the formula box, the
// example box, the signed-area diagram, the signedarea demo frame and its line
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciAreaTable = ciTableOpen(['columns u, v', 'area by geometry', 'ad − bc']) +
  ciRow(['(3, 0), (1, 4)', 'base 3 × height 4 = 12', '12']) +
  ciRow(['(2, 0), (0, 2)', 'a 2 × 2 square: 4', '4'], { shade: true }) +
  ciRow(['(2, 1), (4, 2)', 'on one line: 0', '0']) +
  ciRow(['(1, 4), (3, 0)', 'the first shape again: 12', '−12'], { shade: true, last: true, color: '#a4243b', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Signed Area in Two Dimensions`,
    content: `The columns of a $2 \\times 2$ matrix $A$ define two vectors in $\\mathbb{R}^2$ emanating from the origin. These vectors span a parallelogram, and the determinant of $A$ equals [the signed area of that parallelogram](https://linearalgebranotes.com/matrices/determinant#intuition).

For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the columns are $\\mathbf{u} = (a, c)$ and $\\mathbf{v} = (b, d)$. The unsigned area of the parallelogram they span can be computed from the [cross product](!/linear-algebra/vectors/cross-product) magnitude in three dimensions by embedding both vectors with a zero third component, but in two dimensions the formula reduces directly to

@academic[formula_callout:determinant_signed_area_2d|Determinant Signed Area 2D|$$\\text{signed area}(\\mathbf{u}, \\mathbf{v}) = \\det\\!\\begin{pmatrix} u_1 & v_1 \\\\ u_2 & v_2 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_signed_area_2d]@

For the matrix above, this evaluates to $ad - bc = \\det(A)$.

The sign encodes orientation. When $\\det(A) > 0$, the pair $(\\mathbf{u}, \\mathbf{v})$ follows the standard counterclockwise ordering — rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise. When $\\det(A) < 0$, the pair is clockwise. When $\\det(A) = 0$, the two vectors are parallel and the parallelogram degenerates to a line segment with zero area.

@academic[example:Example

For $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$, the columns are $(3, 0)$ and $(1, 4)$. The determinant is $3 \\cdot 4 - 1 \\cdot 0 = 12$. The parallelogram has area $12$, and since the sign is positive, the columns are counterclockwise-ordered.

For $A = \\begin{pmatrix} 1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, the determinant is $1 \\cdot 0 - 3 \\cdot 4 = -12$. The area is still $12$, but the negative sign means the columns are clockwise-ordered — swapping the columns reversed the orientation.]@`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Determinant Geometry Notation`,
    lead: `The same three marks appear here as in the algebraic treatment, but each is read for a different thing: the sign becomes a direction, the bars become a size, and a matrix of derivatives inherits the whole apparatus so it can measure how a change of coordinates stretches space. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\det(A)$, the $|A|$ bars and the $\\Delta$ tradition come from [determinant notation](!/linear-algebra/determinants/properties#notation); $\\|\\mathbf{v}\\|$ from [norm notation](!/linear-algebra/vectors/magnitude#notation); the cross product and its determinant mnemonic from [cross product notation](!/linear-algebra/vectors/cross-product#notation); $T$ and its matrix from [matrix representation notation](!/linear-algebra/transformations/matrix-representation#notation).`,
    entries: [
      {
        id: 'sign-as-orientation',
        tex: `$\\det(A) < 0$`,
        read: `a negative determinant — the map reverses orientation`,
        means: `Here the minus sign is **geometric information, not an error**: it records that the transformation flips handedness, turning a counterclockwise pair clockwise. **Orientation** below reads it directly; the algebraic treatment only notes that determinants can be negative, without saying what the sign means.`,
        cases: `A reflection has $\\det = -1$, a rotation $\\det = +1$, and $\\det = 0$ is the degenerate case where the image collapses to lower dimension — three readings of one number, and the reason "signed area" carries its adjective.`,
        confusedWith: `Reading the sign as a mistake to be dropped. Taking $|\\det|$ too early discards the orientation the sign was carrying — the absolute value is the right move only when a **size** is wanted, which is exactly the next entry's distinction.`,
      },
      {
        id: 'absolute-value-as-size',
        tex: `$|\\det(A)|$`,
        read: `the absolute value of the determinant — the area or volume scale factor`,
        means: `A double-decker of bars with two different jobs: the inner pair (or the $\\det$ spelling) makes a number from a matrix, the outer pair strips its sign to leave a magnitude. That magnitude is the factor by which areas in $\\mathbb{R}^2$ or volumes in $\\mathbb{R}^3$ are multiplied.`,
        cases: `The nesting is why this page prefers $|\\det(A)|$ over $||A||$ — writing the determinant with its own word keeps the two bar-pairs visually distinct, and [norm notation](!/linear-algebra/vectors/magnitude#notation) has already claimed the doubled bar for something else entirely.`,
        confusedWith: `The [norm](!/linear-algebra/vectors/magnitude#notation) of a matrix. $\\|A\\|$ measures how far the matrix moves vectors; $|\\det(A)|$ measures how much it inflates volume. Both are "size", and they are different numbers with different units.`,
      },
      {
        id: 'jacobian',
        tex: `$J_T(\\mathbf{x})$, $\\det J_T$`,
        read: `the Jacobian matrix at x, and the Jacobian determinant`,
        means: `The local version of everything above: $J_T$ collects the partial derivatives $\\frac{\\partial T_i}{\\partial x_j}$ into a matrix, so $\\det J_T$ is the volume scale factor **at a point** for a map that need not be linear — **The Change-of-Variables Formula** below is where it earns its keep.`,
        alsoWritten: `$\\frac{\\partial(x, y)}{\\partial(u, v)}$ — the fraction-of-tuples spelling, standard in multivariable calculus and integral change-of-variables, where the numerator lists the output coordinates and the denominator the input ones. It denotes the determinant, not the matrix.`,
        confusedWith: `Matrix and determinant sharing one word. "The Jacobian" means the **matrix** in some texts and its **determinant** in others; here $J_T$ is the matrix and $\\det J_T$ the number, and an integral that asks for "the Jacobian" always wants the number.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/determinants`,
    parentLabel: `Determinants`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Signed Volume in Three Dimensions`,
    content: `Three vectors in $\\mathbb{R}^3$ span a parallelepiped — the three-dimensional analogue of a parallelogram. Arranging these vectors as columns of a $3 \\times 3$ matrix $A$, the determinant equals the signed volume of that parallelepiped.

This is [identical to the scalar triple product](https://linearalgebranotes.com/vectors/scalar-triple-product#rule-determinant). If the columns of $A$ are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$, then

@academic[formula_callout:determinant_signed_volume_3d|Determinant Signed Volume 3D|$$\\text{signed volume}(\\mathbf{a}, \\mathbf{b}, \\mathbf{c}) = \\det\\!\\begin{pmatrix} \\mathbf{a} & \\mathbf{b} & \\mathbf{c} \\end{pmatrix} = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_signed_volume_3d]@

The [dot product](!/linear-algebra/vectors/dot-product) projects $\\mathbf{a}$ onto the direction perpendicular to the base parallelogram spanned by $\\mathbf{b}$ and $\\mathbf{c}$, and $|\\mathbf{b} \\times \\mathbf{c}|$ gives the base area. [Their product is the volume](https://linearalgebranotes.com/vectors/scalar-triple-product#rule-volume).

The sign reflects handedness. When $\\det(A) > 0$, the three column vectors form a right-handed system — the same orientation as the standard basis $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$. When $\\det(A) < 0$, they form a left-handed system. When $\\det(A) = 0$, the three vectors are coplanar and the parallelepiped is flat.

@academic[example:Example

Let $\\mathbf{a} = (1, 0, 0)$, $\\mathbf{b} = (0, 2, 0)$, $\\mathbf{c} = (0, 0, 3)$. The matrix $A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$ has $\\det(A) = 6$. The parallelepiped is an axis-aligned box with side lengths $1, 2, 3$ and volume $6$, oriented right-handedly.

Swapping two columns — say placing $\\mathbf{b}$ first and $\\mathbf{a}$ second — gives $\\det = -6$. The volume is unchanged, but the orientation flips to left-handed.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The General Case: n-Dimensional Volume Scaling`,
    content: `The pattern generalizes to arbitrary dimension. For an $n \\times n$ matrix $A$, the absolute value $|\\det(A)|$ is the factor by which the [linear map](!/linear-algebra/transformations) $x \\mapsto Ax$ scales $n$-dimensional volumes.

More precisely, consider the unit hypercube in $\\mathbb{R}^n$ — the set of all vectors whose components lie between $0$ and $1$. Its $n$-dimensional volume is $1$. The image of this hypercube under the map $x \\mapsto Ax$ is a parallelepiped whose $n$-dimensional volume equals $|\\det(A)|$.

This scaling factor applies uniformly to every region, not just the unit hypercube. If $S$ is any measurable subset of $\\mathbb{R}^n$ with volume $V$, then the image $A(S) = \\{Ax : x \\in S\\}$ has volume $|\\det(A)| \\cdot V$. Formally:

@academic[formula_callout:determinant_volume_scaling_factor|Determinant Volume Scaling Factor|$$\\operatorname{vol}(A(S)) = |\\det(A)| \\cdot \\operatorname{vol}(S)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_volume_scaling_factor]@

@academic[pitfall,aside:true,width:35%:Pulling the scaling factor out once
Taking the map $\\mathbf{x} \\mapsto 2\\mathbf{x}$ on $\\mathbb{R}^3$ to scale volumes by $2$ treats $\\det(2I)$ as $2\\det(I) = 2$. All three directions double, so $\\det(2I) = 2^3 = 8$; in general $\\det(kA) = k^n \\det(A)$.
[Read more](!#pitfall-pulling-the-scaling-factor-out-once)]@

Three regimes emerge from this interpretation. When $|\\det(A)| > 1$, the map expands volumes. When $0 < |\\det(A)| < 1$, it compresses volumes. When $|\\det(A)| = 1$, volumes are preserved — the map is volume-preserving. Rotations and reflections both fall in this last category.

When $\\det(A) = 0$, the map collapses at least one dimension entirely. The image of $\\mathbb{R}^n$ under a singular matrix is a subspace of dimension less than $n$ — a hyperplane, a line, a point, or something in between — and all $n$-dimensional volumes map to zero.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Orientation`,
    content: `@academic[fact,id:negative-det-reverses-orientation:A negative determinant means the map reverses orientation
The sign of a number seems to say nothing about shape. For the determinant it does. Interchanging two columns of $A$ changes the sign of $\\det A$ and mirrors the figure that the columns span, so a negative value marks a map that turns a counterclockwise order into a clockwise one. A positive determinant keeps the orientation of $\\mathbb{R}^n$.
---
builton: Determinant | /linear-algebra/definitions#determinant
builton: Orientation | /linear-algebra/definitions#orientation
summary: $\\det A > 0$ keeps orientation, $\\det A < 0$ reverses it.
===
The sign of the determinant carries information that the absolute value discards. In two dimensions, orientation is the sense of rotation. A positively oriented pair of vectors goes counterclockwise; a negatively oriented pair goes clockwise. A linear map with $\\det(A) > 0$ sends every counterclockwise pair to another counterclockwise pair. A map with $\\det(A) < 0$ flips counterclockwise to clockwise.]@

In three dimensions, orientation is handedness. The standard basis is right-handed. A transformation with positive determinant sends right-handed triples to right-handed triples; a transformation with negative determinant sends them to left-handed triples.

Standard examples make the distinction concrete. [A rotation matrix](https://calculatematrix.com/matrix-calculators/rotation-matrix#properties) in $\\mathbb{R}^2$ or $\\mathbb{R}^3$ always has $\\det = +1$ — it preserves both volume and orientation. A reflection across a line (in $\\mathbb{R}^2$) or a plane (in $\\mathbb{R}^3$) has $\\det = -1$ — it preserves volume but flips orientation. An improper rotation, which composes a rotation with a reflection, also has $\\det = -1$.

@academic[pitfall,aside:true,width:35%:Reading a determinant of 1 as a rotation
Concluding that $A$ is a rotation because $\\det(A) = 1$ fails for the shear $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$: its determinant is $1$, yet it sends $(0, 1)$ to $(1, 1)$, of length $\\sqrt{2}$. A determinant of $1$ only says that area and orientation are kept.
[Read more](!#pitfall-reading-a-determinant-of-1-as-a-rotation)]@

The examples above start from a known map and then compute its determinant. Classifying an unknown map runs the other way: the matrix is given, [its determinant is computed](https://calculatematrix.com/matrix-calculators/determinant#walkthrough), and the number is then read for what it says about the map. The size of that number and its sign are the two readings that this section and the previous one provide.

When $\\det(A) = 0$, orientation is undefined. The map crushes the space down to a lower-dimensional image, and the concept of clockwise versus counterclockwise or right-handed versus left-handed no longer applies in the collapsed image.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Linear Transformations as Geometric Mappings`,
    content: `Every invertible $n \\times n$ matrix defines a bijective [linear transformation](!/linear-algebra/transformations) from $\\mathbb{R}^n$ to itself. The determinant captures the two essential geometric facts about this transformation in a single number: it scales all volumes by $|\\det(A)|$, and it either preserves or reverses orientation according to the sign.

The [multiplicative property](!/linear-algebra/determinants/properties) $\\det(AB) = \\det(A)\\det(B)$ [takes on a clean geometric reading](https://linearalgebranotes.com/matrices/determinant#rule-product) in this context.

By [the product rule](!/linear-algebra/determinants/properties#det-of-product), composing two linear maps multiplies their volume-scaling factors: if $A$ scales volumes by $|\\det(A)|$ and $B$ scales by $|\\det(B)|$, then $AB$ scales by $|\\det(A)| \\cdot |\\det(B)|$.

The orientation effects compose as well — two orientation-reversing maps compose to an orientation-preserving one, matching the sign rule $(-1)(-1) = +1$.

The inverse $A^{-1}$ [undoes both effects](https://linearalgebranotes.com/matrices/determinant#rule-inverse). Its determinant is $\\det(A^{-1}) = 1/\\det(A)$, so it scales volumes by the reciprocal factor and restores whatever orientation $A$ may have flipped.

A singular matrix ($\\det = 0$) is a transformation that is not bijective. It maps $\\mathbb{R}^n$ onto a proper subspace, losing information in the process. No inverse exists because the collapsed dimensions cannot be recovered.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Change-of-Variables Formula`,
    content: `The geometric interpretation of the determinant extends beyond linear maps through the change-of-variables formula in multivariable integration. Given a continuously differentiable transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^n$ that is one-to-one on the region of integration, with $\\det(J_T) \\neq 0$ there, the formula reads

@academic[formula_callout:The Change-of-Variables Formula
$$\\int f(\\mathbf{y}) \\, d\\mathbf{y} = \\int f(T(\\mathbf{x})) \\, |\\det(J_T(\\mathbf{x}))| \\, d\\mathbf{x}$$]@

where $J_T(\\mathbf{x})$ is the Jacobian matrix of $T$ at the point $\\mathbf{x}$ — the $n \\times n$ matrix of all partial derivatives $\\frac{\\partial T_i}{\\partial x_j}$.

@academic[pitfall,aside:true,width:35%:Dropping the Jacobian factor
Writing $dA = dr\\,d\\theta$ in polar coordinates gives the unit disk an area of $\\int_0^{2\\pi}\\!\\int_0^1 dr\\,d\\theta = 2\\pi$. With the factor $|\\det(J_T)| = r$, the area is $\\int_0^{2\\pi}\\!\\int_0^1 r\\,dr\\,d\\theta = \\pi$.
[Read more](!#pitfall-dropping-the-jacobian-factor)]@

The Jacobian matrix is the best linear approximation to $T$ near $\\mathbf{x}$. At each point, it acts like a linear transformation on a small neighborhood, and its determinant measures the local volume distortion. The absolute value appears because the integral accumulates unsigned volume — areas and volumes are always non-negative regardless of orientation.

In single-variable calculus, the substitution rule $\\int f(g(x)) \\, g'(x) \\, dx$ uses the derivative $g'(x)$ as a one-dimensional scaling factor. The Jacobian determinant is the natural generalization: $g'(x)$ is a $1 \\times 1$ "determinant," and $|\\det(J_T)|$ plays the same role in $n$ dimensions.

The most familiar instances are polar coordinates in $\\mathbb{R}^2$, where the Jacobian determinant is $r$, and spherical coordinates in $\\mathbb{R}^3$, where it is $r^2 \\sin\\phi$. Both factors arise from computing $\\det(J_T)$ for the respective coordinate transformations.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Area and Volume Formulas from Determinants`,
    content: `The geometric interpretation yields direct coordinate-based formulas for the areas and volumes of common shapes.

## Triangle Area

Given three vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ in the plane, the area of the triangle they form is

@academic[formula_callout:triangle_area_via_determinant|Triangle Area via Determinant|$$\\text{Area} = \\frac{1}{2} \\left| \\det\\!\\begin{pmatrix} x_2 - x_1 & x_3 - x_1 \\\\ y_2 - y_1 & y_3 - y_1 \\end{pmatrix} \\right|$$]@
@academic[formulas_link:/linear-algebra/formulas#triangle_area_via_determinant]@

The $2 \\times 2$ matrix has as its columns the edge vectors from vertex $1$ to the other two vertices. The determinant gives the signed area of the parallelogram spanned by these edges, and the triangle occupies exactly half of that parallelogram.

@academic[example:Example
For the vertices $(1, 2)$, $(4, 6)$, $(3, 1)$: the edge vectors are $(3, 4)$ and $(2, -1)$, the determinant is $3(-1) - 4(2) = -11$, and the area is $\\frac{11}{2}$.]@

@academic[pitfall,aside:true,width:35%:Using the vertices instead of edge vectors
Putting the vertices $(4, 6)$ and $(3, 1)$ in as columns gives $\\frac{1}{2}|4 \\cdot 1 - 3 \\cdot 6| = 7$, the area of the triangle with corners $(0, 0)$, $(4, 6)$, $(3, 1)$. The edge vectors $(3, 4)$ and $(2, -1)$ give the true area $\\frac{11}{2}$.
[Read more](!#pitfall-using-the-vertices-instead-of-edge-vectors)]@

Each edge vector is a difference of two vertices, so the formula depends only on the shape of the triangle and not on where it sits in the plane: moving all three vertices by the same amount leaves both edge vectors unchanged. Any vertex can serve as vertex $1$. Another choice gives different edge vectors and may flip the sign of the determinant, but its absolute value, and so the area, stays the same.

## Parallelogram Area

The parallelogram spanned by vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^2$ has area $|\\det(\\mathbf{u} \\; \\mathbf{v})|$ — the full absolute value of the determinant, without the factor of $\\frac{1}{2}$.

## Tetrahedron Volume

Given four vertices in $\\mathbb{R}^3$, pick one as the origin and form the three edge vectors to the other three. The volume of the tetrahedron is

@academic[formula_callout:tetrahedron_volume_via_determinant|Tetrahedron Volume via Determinant|$$V = \\frac{1}{6} \\left| \\det\\!\\begin{pmatrix} \\mathbf{e}_1 & \\mathbf{e}_2 & \\mathbf{e}_3 \\end{pmatrix} \\right|$$]@
@academic[formulas_link:/linear-algebra/formulas#tetrahedron_volume_via_determinant]@



where $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ are the edge vectors arranged as columns. The factor $\\frac{1}{6}$ arises because [a tetrahedron occupies one-sixth of the parallelepiped](https://linearalgebranotes.com/vectors/scalar-triple-product#facts) spanned by its three edges.

@academic[example:Example
For vertices at $(0,0,0)$, $(1,0,0)$, $(0,2,0)$, $(0,0,3)$: the edge vectors are the standard-scaled basis vectors, the determinant is $6$, and the tetrahedron volume is $1$.]@

When all the vertices have whole-number coordinates, every edge vector has whole-number entries, so the determinant is a whole number and the volume is a multiple of $\\frac{1}{6}$. One dimension down the same holds with $\\frac{1}{2}$: a triangle with whole-number corners has an area that is a multiple of $\\frac{1}{2}$, as the area $\\frac{11}{2}$ found above shows.

## Parallelepiped Volume

The parallelepiped spanned by three vectors in $\\mathbb{R}^3$ [has volume equal to the full absolute value](https://calculatematrix.com/vector-calculators/scalar-triple-product#example) of the $3 \\times 3$ determinant formed by those vectors as columns — no fractional factor needed.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Summary: Geometric Meaning by Dimension`,
    content: `The geometric content of the determinant takes a recognizable shape in each dimension, with the underlying picture — signed n-volume of an n-parallelepiped — running through them all. The table below collects what det(A) measures, what its sign indicates, and what its vanishing represents, dimension by dimension.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when the determinant is used to measure areas and volumes. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads what a determinant measures. Scaling every coordinate by $k$ in $n$ dimensions multiplies volume by $k^n$, a determinant of $1$ preserves area but does not make a rotation, a change of variables needs the factor $|\\det(J)|$, and an area uses edge vectors, not vertices. Picturing the unit square, checking the lengths of the columns, or integrating $1$ over a known region catches each slip.`,
    link: ``,
  },
}


const introContent = {
  id: "intro",
  title: `Area, Volume, and Orientation`,
  content: `The determinant measures how a linear transformation scales regions and whether it preserves or reverses their orientation. This geometric reading connects an algebraic formula to spatial intuition, turning abstract sign patterns and products into statements about parallelograms, parallelepipeds, and higher-dimensional volumes.

For step-by-step results on your own numbers, use the [determinant](https://calculatematrix.com/matrix-calculators/determinant) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added determinant 1
// versus rotation (pitfall box under "Orientation"), what a zero determinant
// does not say (summary card and closing paragraph, rank) and the absolute
// value on the Jacobian (sentence under "The Change-of-Variables Formula");
// no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Should you drop the minus sign from a negative determinant?",
    answer: "Not straight away, because the sign is carrying orientation. A rotation has determinant $+1$, a reflection $-1$, and $0$ marks the degenerate case where the image collapses into a lower dimension. Taking the absolute value is the right move only once you genuinely want a size, and doing it earlier discards information.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $|\\det(A)|$ the same as the matrix norm $\\|A\\|$?",
    answer: "No, they are different numbers measuring different things. The norm measures how far the matrix moves vectors, while $|\\det(A)|$ measures how much it inflates volume. Both get described loosely as the size of a matrix, which is why keeping the determinant's own word visible avoids confusing two bar notations.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does \"the Jacobian\" mean the matrix or the determinant?",
    answer: "Both, depending on the text, which is a genuine source of confusion. Some authors use the word for the matrix of partial derivatives and others for its determinant. The practical rule: an integral asking for the Jacobian always wants the number, since it is the volume scaling factor that the change of variables requires.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does a determinant of 1 mean the matrix is a rotation?",
    answer: "No. A determinant of $1$ only says that the map keeps area and orientation; lengths and angles can still change. The shear $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ has determinant $1$ but sends $(0, 1)$ to $(1, 1)$, a vector of length $\\sqrt{2}$. A rotation also needs $A^T A = I$, so that its columns have length $1$ and are perpendicular. The fact that rotations have determinant $1$ does not run backwards.",
    sectionId: "4"
  },
  obj5: {
    question: "Does a zero determinant tell you how much a matrix collapses space?",
    answer: "No, it only reports that a collapse happened. A matrix that flattens $\\mathbb{R}^3$ onto a plane and one that crushes it to a single point both have determinant $0$, because in either case the image has no three-dimensional volume. How far the collapse went, meaning the dimension of the image, is measured by the rank: $2$ for the plane, $0$ for the point. The determinant detects a collapse; the rank measures it.",
    sectionId: "8"
  },
  obj6: {
    question: "Why is there an absolute value on the Jacobian in a change of variables?",
    answer: "Because the integral adds up unsigned area or volume. The Jacobian determinant $\\det(J_T)$ is the local scale factor of the map, and its sign only records whether the map reverses orientation near that point. Areas and volumes are never negative, so the formula uses $|\\det(J_T)|$. In polar coordinates the factor is $r$, and leaving it out gives the unit disk an area of $2\\pi$ instead of $\\pi$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Geometric Interpretation of Determinants",
    "description": "Learn the geometric meaning of determinants: signed area in 2D, signed volume in 3D, orientation, volume scaling, Jacobian in change-of-variables, and formulas for triangle area and tetrahedron volume.",
    "url": "https://www.learnmathclass.com/linear-algebra/determinants/geometry",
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
      "name": "Geometric Interpretation of Determinants"
    },
    "teaches": [
      "Signed area of parallelograms in 2D",
      "Signed volume of parallelepipeds in 3D",
      "n-dimensional volume scaling",
      "Orientation and handedness",
      "Jacobian determinant and change of variables",
      "Triangle area and tetrahedron volume formulas"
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
        "name": "Geometric Interpretation of Determinants",
        "item": "https://www.learnmathclass.com/linear-algebra/determinants/geometry"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    areaTable: ciAreaTable,
  };

  const demoUnits = {
    signedarea: demoUnitFrame({
      svg: linearTransformationDiagrams.fullRank,
      caption: 'The unit square after the matrix has acted',
      text: 'The square has become a parallelogram, and the factor by which its area changed is the determinant. Every other region on the plane is scaled by that same factor, however it is shaped, which is what lets one number describe the whole map. Change the matrix and watch the parallelogram follow on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
    collapse: demoUnitFrame({
      svg: linearTransformationDiagrams.rankOne,
      caption: 'The plane flattened onto a line',
      text: 'The two columns now point along the same line, the grid has collapsed, and every region on the plane has been crushed to zero area. A zero determinant is exactly this: not a small scaling but a loss of a dimension, which is why nothing can be recovered and no inverse exists. Push a matrix into and out of this state on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
    orientationFlip: demoUnitFrame({
      svg: reflectionDiagrams.axes,
      caption: 'A reflection: area kept, orientation reversed',
      text: 'Reflection across the x-axis, the matrix with rows (1, 0) and (0, &#8722;1), whose determinant is &#8722;1. The unit square comes out the same size &#8212; |det| = 1, so no area is gained or lost &#8212; but flipped over: the turn from the first basis vector to the second, counter-clockwise before, is clockwise after. That reversal is exactly what the negative sign records. Try other mirror lines on the',
      href: '/linear-algebra/visual-tools/reflection-2d',
      linkText: 'reflection visualizer',
    }),
  };

  const detScaleCases = {
    prefaceTitle: 'What the size of the determinant says',
    preface: 'For an $n \\times n$ matrix $A$, the map $x \\mapsto Ax$ scales every $n$-dimensional volume by the same factor $|\\det(A)|$. Comparing that factor with $1$ and with $0$ gives four regimes.',
    conclusionTitle: 'Takeaway',
    conclusion: 'The absolute value discards the sign: a rotation and a reflection both have $|\\det(A)| = 1$. The sign itself, orientation, is read separately.',
    parent: {
      kicker: 'Volume scaling',
      formula: '$\\operatorname{vol}(A(S)) = |\\det(A)| \\cdot \\operatorname{vol}(S)$',
      splitBy: 'the size of $|\\det(A)|$',
    },
    cases: [
      {
        id: 'expand', condition: '$|\\det(A)| > 1$',
        count: { n: '↑' },
        headline: 'Expands volumes',
        desc: 'every region comes out larger than it went in',
      },
      {
        id: 'compress', condition: '$0 < |\\det(A)| < 1$',
        count: { n: '↓' },
        headline: 'Compresses volumes',
        desc: 'every region comes out smaller',
      },
      {
        id: 'preserve', condition: '$|\\det(A)| = 1$',
        count: { n: '=' },
        headline: 'Volume-preserving',
        desc: 'volumes are unchanged',
        example: 'rotations and reflections',
      },
      {
        id: 'collapse', condition: '$\\det(A) = 0$',
        count: { n: '0' },
        headline: 'Collapses a dimension',
        desc: 'the image is a subspace of dimension less than $n$, and all $n$-dimensional volumes map to zero',
        example: 'a hyperplane, a line or a point',
      },
    ],
  };

  const detSignCases = {
    prefaceTitle: 'What the sign says',
    preface: 'For three vectors $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ in $\\mathbb{R}^3$, the determinant of the matrix with those columns is the signed volume of the parallelepiped they span. Its sign reflects handedness.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Swapping two columns flips the sign but not the volume: the box with $\\det = 6$ becomes $\\det = -6$, left-handed instead of right-handed.',
    parent: {
      kicker: 'Signed volume',
      formula: '$\\det(A) = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$',
      splitBy: 'the sign of $\\det(A)$',
    },
    cases: [
      {
        id: 'right', condition: '$\\det(A) > 0$',
        count: { n: '+' },
        headline: 'Right-handed',
        desc: 'the same orientation as the standard basis $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$',
        example: 'columns $(1,0,0)$, $(0,2,0)$, $(0,0,3)$: $\\det = 6$',
      },
      {
        id: 'left', condition: '$\\det(A) < 0$',
        count: { n: '−' },
        headline: 'Left-handed',
        desc: 'the opposite orientation; the volume is $|\\det(A)|$',
        example: 'the same columns with the first two swapped: $\\det = -6$',
      },
      {
        id: 'flat', condition: '$\\det(A) = 0$',
        count: { n: '0' },
        headline: 'Flat',
        desc: 'the three vectors are coplanar and the parallelepiped has no volume',
      },
    ],
  };

  const signedAreaCases = {
    prefaceTitle: 'What the sign says',
    preface: 'The columns $\\mathbf{u}$ and $\\mathbf{v}$ of a $2 \\times 2$ matrix span a parallelogram, and $\\det(A) = ad - bc$ is its signed area. The sign encodes orientation.',
    conclusionTitle: 'Takeaway',
    conclusion: 'The size is the area, the sign is the orientation: $\\det = 12$ and $\\det = -12$ give the same area, and swapping the columns reverses the orientation.',
    parent: {
      kicker: 'Signed area',
      formula: '$\\det(A) = ad - bc$',
      splitBy: 'the sign of $\\det(A)$',
    },
    cases: [
      {
        id: 'ccw', condition: '$\\det(A) > 0$',
        count: { n: '+' },
        headline: 'Counterclockwise',
        desc: 'rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise',
        example: 'columns $(3, 0)$, $(1, 4)$: $\\det = 12$',
      },
      {
        id: 'cw', condition: '$\\det(A) < 0$',
        count: { n: '−' },
        headline: 'Clockwise',
        desc: 'the pair is clockwise-ordered',
        example: 'columns $(1, 4)$, $(3, 0)$: $\\det = -12$',
      },
      {
        id: 'flat', condition: '$\\det(A) = 0$',
        count: { n: '0' },
        headline: 'Parallel',
        desc: 'the parallelogram degenerates to a line segment with zero area',
      },
    ],
  };

  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'pulling-the-scaling-factor-out-once', name: `Pulling the scaling factor out once`, errorAt: 0,
        what: `A map that multiplies every coordinate by the same number $k$ has the matrix $kI$, and scaling a map $A$ in the same way gives $kA$. The factor $k$ is taken out of the determinant once, so the volume factor is taken to be $k\\det(A)$.`,
        wrong: [`For the map $\\mathbf{x} \\mapsto 2\\mathbf{x}$ on $\\mathbb{R}^3$, $\\det(2I) = 2\\det(I) = 2$, so the unit cube is expected to go to a solid of volume $2$.`],
        right: [`Every one of the three rows of $2I$ carries the factor $2$.`, `$$\\det(2I) = \\det\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$
$$= 2 \\cdot 2 \\cdot 2$$
$$= 8$$`, `The unit cube goes to the cube with side $2$, whose volume is $8$. For an $n \\times n$ matrix, $\\det(kA) = k^n \\det(A)$.`],
        why: `The determinant is linear in each row separately, so a factor in one row comes out once. Multiplying the whole matrix by $k$ puts the factor in all $n$ rows. For a single number, the case $n = 1$, scaling by $k$ really does scale by $k$, and that habit is carried over.`,
        check: `Picture the unit square or cube. Doubling every side of a square gives area $4$, and doubling every side of a cube gives volume $8$, never $2$.` },
      { id: 'reading-a-determinant-of-1-as-a-rotation', name: `Reading a determinant of 1 as a rotation`, errorAt: 1,
        what: `Rotations have determinant $+1$ and reflections $-1$, and the statement is read backwards: a matrix with determinant $1$ is taken to be a rotation, one with $-1$ a reflection. The determinant records only how volumes scale and whether orientation is kept. Lengths and angles can still change.`,
        wrong: [`For $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, $\\det(S) = 1 \\cdot 1 - 1 \\cdot 0 = 1$,`, `So $S$ is called a rotation.`],
        right: [`For $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, $\\det(S) = 1 \\cdot 1 - 1 \\cdot 0 = 1$,`, `$S$ sends $(1, 0)$ to $(1, 0)$ and $(0, 1)$ to $(1, 1)$. The second image has length $\\sqrt{2}$, and the two images meet at $45^\\circ$ instead of $90^\\circ$. $S$ is a shear: it keeps area and orientation but changes the shape of the square. A rotation also needs $S^T S = I$, and here
$$S^T S = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix} \\neq I$$`],
        why: `The standard examples are always given in one direction, from the map to its determinant, and "rotations have determinant $1$" is remembered as "determinant $1$ means rotation".`,
        check: `Look at the columns. For a rotation or a reflection both columns have length $1$ and are perpendicular. The second column of $S$ is $(1, 1)$, of length $\\sqrt{2}$.` },
      { id: 'dropping-the-jacobian-factor', name: `Dropping the Jacobian factor`, errorAt: 0,
        what: `When an integral is moved to new coordinates, the differentials are replaced, for example $dx\\,dy$ by $dr\\,d\\theta$, but the factor $|\\det(J_T)|$ that measures how the map stretches area is left out.`,
        wrong: [`The area of the unit disk in polar coordinates,
$$\\int_0^{2\\pi}\\!\\int_0^1 dr\\,d\\theta = 2\\pi$$`],
        right: [`For $T(r, \\theta) = (r\\cos\\theta, r\\sin\\theta)$,
$$\\det(J_T) = \\det\\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix}$$
$$= r\\cos^2\\theta + r\\sin^2\\theta$$
$$= r$$`, `So the area is
$$\\int_0^{2\\pi}\\!\\int_0^1 r\\,dr\\,d\\theta = \\int_0^{2\\pi} \\frac{1}{2}\\,d\\theta = \\pi$$`],
        why: `In the new variables the region is a plain rectangle, $0 \\le r \\le 1$ and $0 \\le \\theta \\le 2\\pi$, and the integral looks complete without the factor. The stretching done by the map cannot be seen in the new coordinates.`,
        check: `Integrate $1$ over a region whose area is known. The unit disk must give $\\pi$; the wrong answer $2\\pi$ is the area of the rectangle in the $(r, \\theta)$ plane, not of the disk.` },
      { id: 'using-the-vertices-instead-of-edge-vectors', name: `Using the vertices instead of edge vectors`, errorAt: 0,
        what: `The two columns of the $2 \\times 2$ matrix are filled with two of the vertices themselves instead of the edge vectors from vertex $1$. This measures a different triangle, the one with a corner at the origin.`,
        wrong: [`For the vertices $(1, 2)$, $(4, 6)$, $(3, 1)$, taking $(4, 6)$ and $(3, 1)$ as columns,
$$\\frac{1}{2}\\left|\\det\\begin{pmatrix} 4 & 3 \\\\ 6 & 1 \\end{pmatrix}\\right| = \\frac{1}{2}|4 - 18| = 7$$`],
        right: [`The edge vectors are $(4 - 1, 6 - 2) = (3, 4)$ and $(3 - 1, 1 - 2) = (2, -1)$, and
$$\\frac{1}{2}\\left|\\det\\begin{pmatrix} 3 & 2 \\\\ 4 & -1 \\end{pmatrix}\\right| = \\frac{1}{2}|-3 - 8| = \\frac{11}{2}$$`],
        why: `The parallelogram formula takes vectors that start at the origin, and vertex coordinates look like such vectors. The shortcut is right only when one of the vertices is the origin.`,
        check: `Shift all three vertices by the same amount; the area must not change. Moving $(1, 2)$ to the origin gives the vertices $(0, 0)$, $(3, 4)$, $(2, -1)$, and the shortcut now gives $\\frac{11}{2}$ instead of $7$, so it cannot have been measuring the original triangle.` },
    ],
  };

   return {
  props: {
    pageTheorems,
    pitfallData,
    signedAreaCases,
    detSignCases,
    detScaleCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    determinantGeometry,
    faqQuestions,
    schemas,
    seoData: {
      title: "Determinant Geometry: Area, Volume & Orientation | Learn Math Class",
      description: "Learn the geometric meaning of determinants: signed area in 2D, signed volume in 3D, orientation, volume scaling, Jacobian in change-of-variables, and formulas for triangle area and tetrahedron volume.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/determinants/geometry",
      name: "Geometric Interpretation of Determinants"
    },
  }
}
   }

 const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, AreaScaling }

export default function DeterminantGeometryPage({ pageTheorems, pitfallData,signedAreaCases, detSignCases, detScaleCases, 
   seoData,
   sectionsContent,
   introContent,
   obj4Table,
   obj7Table,
   determinantGeometry,
   faqQuestions,
   schemas, demoUnits, conceptIntroFigures
 }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The columns of a 2×2 matrix are two arrows from the origin, and together they span a parallelogram.`,
        content: [
          `How large is that parallelogram — and does the number $ad - bc$ already know?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Measured by geometry and computed as ad − bc, the areas agree — up to a sign.`,
        content: [
          ciTable('areaTable'),
          `The last row is the first parallelogram with its columns listed in the other order. The shape is the same; only the sign of $ad - bc$ changes.`,
        ],
      },
      {
        id: 'agree',
        lead: `The determinant is the area, with a sign that records the order of the columns.`,
        content: [
          `The sign encodes orientation. When $\\det(A) > 0$, the pair $(\\mathbf{u}, \\mathbf{v})$ follows the standard counterclockwise ordering — rotating from $\\mathbf{u}$ toward $\\mathbf{v}$ sweeps counterclockwise. When $\\det(A) < 0$, the pair is clockwise. When $\\det(A) = 0$, the two vectors are parallel and the parallelogram degenerates to a line segment with zero area.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The determinant of a $2 \\times 2$ matrix is the **signed area** of the parallelogram spanned by its columns: the area, positive when the columns turn counterclockwise and negative when they turn clockwise.`,
        formula: [
          `The columns of a $2 \\times 2$ matrix $A$ define two vectors in $\\mathbb{R}^2$ emanating from the origin. These vectors span a parallelogram, and the determinant of $A$ equals the signed area of that parallelogram.`,
          `For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the columns are $\\mathbf{u} = (a, c)$ and $\\mathbf{v} = (b, d)$. The unsigned area of the parallelogram they span can be computed from the [cross product](!/linear-algebra/vectors/cross-product) magnitude in three dimensions by embedding both vectors with a zero third component, but in two dimensions the formula reduces directly to`,
          `@academic[formula_callout:determinant_signed_area_2d|Determinant Signed Area 2D|$$\\text{signed area}(\\mathbf{u}, \\mathbf{v}) = \\det\\!\\begin{pmatrix} u_1 & v_1 \\\\ u_2 & v_2 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_signed_area_2d]@`,
          `For the matrix above, this evaluates to $ad - bc = \\det(A)$.`,
        ],
        footer: `So $\\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$ has signed area $12$, and swapping its columns gives $-12$.`,
      },
      {
        id: 'kind',
        lead: `A 2×2 determinant is a geometric quantity, not just a formula.`,
        content: [
          <DiagramFrameV2
            key={'obj1-diagram'}
            id="determinant-signed-area-cases"
            title="The sign of a 2×2 determinant"
            source="/linear-algebra/determinants/geometry"
          >
            <CaseSplit data={signedAreaCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
          `@academic[example:Example

For $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 4 \\end{pmatrix}$, the columns are $(3, 0)$ and $(1, 4)$. The determinant is $3 \\cdot 4 - 1 \\cdot 0 = 12$. The parallelogram has area $12$, and since the sign is positive, the columns are counterclockwise-ordered.

For $A = \\begin{pmatrix} 1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, the determinant is $1 \\cdot 0 - 3 \\cdot 4 = -12$. The area is still $12$, but the negative sign means the columns are clockwise-ordered — swapping the columns reversed the orientation.]@`,
          <div key={'unit-signedarea'} dangerouslySetInnerHTML={{ __html: demoUnits.signedarea }} />,
          `The sign of that number, set aside for now, is what the orientation section below is about.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Zero area means the columns are parallel, not that the matrix is zero.`,
        content: [
          `$\\begin{pmatrix} 2 & 4 \\\\ 1 & 2 \\end{pmatrix}$ has no zero entries, yet its determinant is $0$: both columns lie on one line. The same reading in three dimensions, with volume in place of area, is in [signed volume in three dimensions](!/linear-algebra/determinants/geometry#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, signed volume in three dimensions, volume scaling in n dimensions, orientation, linear transformations as geometric mappings, the change-of-variables formula, area and volume formulas, a summary and common pitfalls.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find area and volume with determinants](!/linear-algebra/determinants/methods/area-volume-determinant) →@`,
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
            sheet={laDeterminantsNotationSheet}
            current={'/linear-algebra/determinants/geometry'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrameV2
            key={'obj2-diagram'}
            id="determinant-sign-volume-cases"
            title="The sign of the determinant in three dimensions"
            source="/linear-algebra/determinants/geometry"
          >
            <CaseSplit data={detSignCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-det-volume-scaling'} id="det-volume-scaling" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'obj3-diagram'}
            id="determinant-volume-scaling-cases"
            title="The size of the determinant: four regimes"
            source="/linear-algebra/determinants/geometry"
          >
            <CaseSplit data={detScaleCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
          `@academic[punchline:A linear map multiplies every volume by the same factor, $|\\det(A)|$, whatever the shape or size of the region.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-orientationFlip'} dangerouslySetInnerHTML={{ __html: demoUnits.orientationFlip }} />,
          `No rotation or stretch can undo a reflection's flip; only another orientation-reversing map can.`,
          <DiagramFrame
            key={'feature-matrix-geometry-orientation-matrix'}
            id="geometry-orientation-matrix"
            title="Orientation"
            source="/linear-algebra/determinants/geometry"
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
                  <div key={'unit-collapse'} dangerouslySetInnerHTML={{ __html: demoUnits.collapse }} />,
          `Invertibility, independence of the columns and a non-zero determinant are three descriptions of this single picture not collapsing.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `@academic[punchline:The Jacobian determinant is the local area or volume factor, and every change of variables in an integral must include it.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-geometry-area-volume-formulas-determinants-matrix'}
            id="geometry-area-volume-formulas-determinants-matrix"
            title="Area and Volume Formulas from Determinants"
            source="/linear-algebra/determinants/geometry"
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
          `Each row below says the same three things: what the magnitude measures, what the sign records, and what zero means. Only the name of the measurement changes — length, then area, then volume, then nothing in particular. The split is between the dimensions where a picture is available and the dimension where the algebra has to carry the meaning alone.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="determinant-geometry"
            title="What the determinant measures, by dimension"
            source="/linear-algebra/determinants/geometry"
          >
            <IdentitySheet data={determinantGeometry} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `That the pattern continues past three dimensions is a claim rather than an observation, and it is worth being clear about which way the definition runs. In $\\mathbb{R}^2$ and $\\mathbb{R}^3$ the determinant is checked against an area and a volume that were already understood. Above that there is no prior notion of content to check against, so the determinant supplies one — $n$-dimensional volume is **defined** as what the determinant measures, and the [change of variables formula](#6) is what makes that definition useful rather than arbitrary.`,
          `The zero case deserves separate attention because it is the one that loses information. A determinant of zero says the image fits inside a proper subspace, but says nothing about which subspace or how far the collapse went — a matrix squashing $\\mathbb{R}^3$ onto a plane and one squashing it onto a point both report zero. The determinant detects collapse; [rank](!/linear-algebra/matrix/rank) measures it.`,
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
            id="determinant-geometry-pitfalls"
            title="Common pitfalls with the geometry of determinants"
            source="/linear-algebra/determinants/geometry"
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
        title:`Determinant Geometry FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Determinant as Area and Volume</h1>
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