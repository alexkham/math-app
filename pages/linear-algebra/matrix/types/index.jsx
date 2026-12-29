
// // tables-optimized: v4 | 2026-05-20 | 2 tables (obj8 comparison, obj11 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'
// import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'
// import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
// import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
// import matrixTypesDiagrams from '@/app/components/matrices/matrixTypesDiagrams'


// export async function getStaticProps(){

//   const keyWords = [
//   'types of matrices',
//   'symmetric matrix',
//   'diagonal matrix',
//   'orthogonal matrix',
//   'identity matrix',
//   'triangular matrix',
//   'nilpotent matrix',
//   'idempotent matrix',
//   'skew-symmetric matrix',
//   'permutation matrix',
//   'involutory matrix',
//   'singular matrix',
//   'square matrix types',
//   'matrix classification linear algebra',
//   'special matrices properties'
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj8 — comparison: nilpotent vs idempotent
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Attribute</th>
//       <th style="${tableHeaders.comparison}">Nilpotent</th>
//       <th style="${tableHeaders.comparison}">Idempotent</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining condition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵏ = O for some integer k ≥ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A² = A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalues</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all equal to 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only 0 or 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Determinant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 0 (singular)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 or 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trace</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equals <a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key identity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(I − A)⁻¹ = I + A + A² + ⋯ + A^(k−1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = tr(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Geometric meaning</td>
//       <td style="padding: 12px 15px; color: #34495e;">iterative collapse to the zero vector</td>
//       <td style="padding: 12px 15px; color: #34495e;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> onto column space along null space</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: all matrix types at a glance
//   // obj11 — eleven types, grouped by what defines them
//   const matrixTypeProfiles = {
//     kicker: 'Matrix \u00B7 types',
//     title: 'Eleven types and what each one forces',
//     tallyLabel: 'types',
//     intro: 'Each type is a condition on the entries, and the condition determines everything beside it. Grouped by what the condition constrains \u2014 the pattern of zeros, the transpose, or a power of the matrix.',
//     footnote: 'Read down a column rather than across a row and the families appear. Every type in the orthogonal group has $|\\det| = \\pm 1$; every type defined by a power condition has integer eigenvalues; only the diagonal family has an inverse computed entrywise. The groupings are not filing \u2014 they predict the columns.',
//     slots: [
//       { key: 'det',         label: 'det' },
//       { key: 'eigenvalues', label: 'eigenvalues' },
//       { key: 'inverse',     label: 'inverse' },
//       { key: 'consequence', label: 'key consequence' },
//     ],
//     groups: [
//       {
//         heading: 'Defined by a pattern of zeros',
//         types: [
//           {
//             name: 'Identity',
//             anchor: '#2',
//             shape: 'identity',
//             condition: '$I_{ij} = 1$ if $i = j$, else $0$',
//             properties: {
//               det: '$1$',
//               eigenvalues: 'all $1$',
//               inverse: '$I$',
//               consequence: '$AI = IA = A$',
//             },
//             note: 'The multiplicative identity, and the one matrix that commutes with everything of its size. Every type below is a generalisation of it in some direction.',
//           },
//           {
//             name: 'Diagonal',
//             anchor: '#3',
//             shape: 'diagonal',
//             condition: 'nonzero entries only on the main diagonal',
//             properties: {
//               det: '$\\prod d_i$',
//               eigenvalues: 'the $d_i$',
//               inverse: '$1/d_i$ entrywise',
//               consequence: 'products and powers act entrywise',
//             },
//             note: 'Everything is entrywise \u2014 which is the whole reason [diagonalization](!/linear-algebra/eigen/diagonalization) is worth the effort of computing eigenvectors.',
//           },
//           {
//             name: 'Upper triangular',
//             anchor: '#4',
//             shape: 'upper',
//             condition: 'all entries below the diagonal are $0$',
//             properties: {
//               det: '$\\prod a_{ii}$',
//               eigenvalues: 'the $a_{ii}$',
//               inverse: 'upper triangular',
//               consequence: 'closed under products',
//             },
//             note: 'The determinant and the spectrum are both read straight off the diagonal, which is what makes [LU](!/linear-algebra/decompositions/lower-upper) worth computing.',
//           },
//           {
//             name: 'Lower triangular',
//             anchor: '#4',
//             shape: 'lower',
//             condition: 'all entries above the diagonal are $0$',
//             properties: {
//               det: '$\\prod a_{ii}$',
//               eigenvalues: 'the $a_{ii}$',
//               inverse: 'lower triangular',
//               consequence: 'closed under products',
//             },
//             note: 'The mirror image, and the $L$ of an LU factorization. The transpose of one is the other.',
//           },
//         ],
//       },
//       {
//         heading: 'Defined by a transpose condition',
//         types: [
//           {
//             name: 'Symmetric',
//             anchor: '#5',
//             shape: 'symmetric',
//             condition: '$A = A^{\\mathsf{T}}$',
//             properties: {
//               det: '\u2014',
//               eigenvalues: 'all real',
//               inverse: 'symmetric',
//               consequence: '$A = QDQ^{\\mathsf{T}}$, $Q$ orthogonal',
//             },
//             note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral) case: not merely diagonalizable but orthogonally so, which means $P^{-1}$ is a transpose and nothing has to be inverted.',
//           },
//           {
//             name: 'Skew-symmetric',
//             anchor: '#6',
//             shape: 'skew',
//             condition: '$A^{\\mathsf{T}} = -A$ \u2014 forces a zero diagonal',
//             properties: {
//               det: '$0$ when $n$ is odd',
//               eigenvalues: '$0$ or $\\pm bi$ in pairs',
//               inverse: 'skew-symmetric',
//               consequence: 'rank is always even',
//             },
//             note: 'Setting $i = j$ in the condition gives $a_{ii} = -a_{ii}$, so the diagonal vanishes. Odd order then forces $\\det = 0$, since the eigenvalues pair off and one is left over at zero.',
//           },
//           {
//             name: 'Orthogonal',
//             anchor: '#7',
//             shape: 'orthogonal',
//             condition: '$Q^{\\mathsf{T}}Q = I$ \u2014 orthonormal columns',
//             properties: {
//               det: '$\\pm 1$',
//               eigenvalues: '$|\\lambda| = 1$',
//               inverse: '$Q^{\\mathsf{T}}$',
//               consequence: 'preserves lengths and angles',
//             },
//             note: 'The inverse is free \u2014 it is the transpose. This is what makes orthogonal factors numerically valuable: they cannot amplify error, since they change no lengths.',
//           },
//         ],
//       },
//       {
//         heading: 'Defined by a power condition',
//         types: [
//           {
//             name: 'Nilpotent',
//             anchor: '#8',
//             shape: 'strictUpper',
//             condition: '$A^k = O$ for some $k \\geq 1$',
//             properties: {
//               det: '$0$',
//               eigenvalues: 'all $0$',
//               inverse: 'none exists',
//               consequence: '$(I - A)^{-1} = I + A + \\cdots + A^{k-1}$',
//             },
//             note: 'Never [diagonalizable](!/linear-algebra/eigen/diagonalization) unless $A = O$: every eigenvalue is zero, so a diagonal form would be the zero matrix and hence so would $A$.',
//           },
//           {
//             name: 'Idempotent',
//             anchor: '#8',
//             shape: 'block',
//             condition: '$A^2 = A$',
//             properties: {
//               det: '$0$ or $1$',
//               eigenvalues: '$0$ or $1$ only',
//               inverse: 'only when $A = I$',
//               consequence: '$\\operatorname{rank}(A) = \\operatorname{tr}(A)$',
//             },
//             note: 'A [projection](!/linear-algebra/orthogonality/projections). Rank equals trace because the trace sums the eigenvalues and they are all zero or one \u2014 so it counts the ones.',
//           },
//           {
//             name: 'Involutory',
//             anchor: '#9',
//             shape: 'antidiagonal',
//             condition: '$A^2 = I$',
//             properties: {
//               det: '$\\pm 1$',
//               eigenvalues: '$+1$ or $-1$ only',
//               inverse: 'itself',
//               consequence: '$A^{-1} = A$',
//             },
//             note: 'Its own inverse. Reflections are the geometric case, and the eigenvalue $-1$ is the direction being reflected across.',
//           },
//           {
//             name: 'Permutation',
//             anchor: '#9',
//             shape: 'permutation',
//             condition: 'exactly one $1$ per row and column',
//             properties: {
//               det: '$\\pm 1$',
//               eigenvalues: 'roots of unity',
//               inverse: '$P^{\\mathsf{T}}$',
//               consequence: 'reorders coordinates',
//             },
//             note: 'Orthogonal, so the inverse is the transpose \u2014 and it is the $P$ of $PA = LU$, where it records the row swaps made during pivoting.',
//           },
//         ],
//       },
//     ],
//   }

//   // ---------- SECTIONS (original prose preserved verbatim) ----------


// // formulas-injected: v1 | 2026-06-16 | 18 callouts (obj2 identity_matrix_definition prose-insert + identity_matrix_property inline-promote, obj3 diagonal_matrix_definition + diagonal_matrix_power direct + diagonal_matrix_determinant inline-promote, obj4 triangular_matrix_determinant prose-insert, obj5 symmetric_matrix_definition inline-promote, obj6 skew_symmetric_matrix_definition inline-promote + symmetric_skew_decomposition + cross_product_skew_matrix direct, obj7 orthogonal_matrix_definition direct + orthogonal_matrix_determinant inline-promote, obj8 nilpotent_matrix_definition inline-promote + neumann_series_nilpotent direct + idempotent_matrix_definition + idempotent_rank_trace inline-promote, obj9 involutory_matrix_definition inline-promote, obj10 singular_matrix_definition prose-insert)

// const sectionsContent = {
//   obj1: {
//     title: `Square Matrices`,
//     content: `A matrix with equal numbers of rows and columns — $n$ rows and $n$ columns — is called square, and is said to have order $n$. Square matrices occupy a privileged position in linear algebra because several fundamental concepts are defined exclusively for them.

// Only square matrices have a [determinant](!/linear-algebra/determinants). Only square matrices can be [invertible](!/linear-algebra/matrix/inverse). Only square matrices have [eigenvalues](!/linear-algebra/eigen) and a [trace](!/linear-algebra/matrix/trace). Powers $A^k$ are defined only when $A$ is square, since the product $A \\cdot A$ requires the number of columns to equal the number of rows. Every type discussed on this page is a square matrix with additional structure imposed on top.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Identity Matrix`,
//     content: `The $n \\times n$ identity matrix $I_n$ has ones on the main diagonal and zeros elsewhere:

// @academic[formula_callout:identity_matrix_definition|Identity Matrix Definition|$$I_{ij} = \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases}$$]@
// @academic[formulas_link:/linear-algebra/formulas#identity_matrix_definition]@

// For example,

// $$I_3 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$

// It is the multiplicative identity, leaving any compatible matrix unchanged:

// @academic[formula_callout:identity_matrix_property|Identity Matrix Property|$$AI = IA = A$$]@
// @academic[formulas_link:/linear-algebra/formulas#identity_matrix_property]@

// As a [linear transformation](!/linear-algebra/transformations), $I$ is the map that sends every vector to itself.

// The identity is simultaneously diagonal, symmetric, orthogonal, upper triangular, and lower triangular. Its determinant is $1$, its inverse is itself, every eigenvalue is $1$, its trace equals $n$, and $I^k = I$ for every non-negative integer $k$. The subscript $n$ is dropped when the size is clear from context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Diagonal Matrices`,
//     content: `A diagonal matrix has nonzero entries only on the main diagonal:

// @academic[formula_callout:diagonal_matrix_definition|Diagonal Matrix Definition|$$D = \\text{diag}(d_1, d_2, \\dots, d_n) = \\begin{pmatrix} d_1 & 0 & \\cdots & 0 \\\\ 0 & d_2 & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & d_n \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_definition]@

// Diagonal matrices are the easiest matrices to work with. Their arithmetic reduces to operations on the diagonal entries alone:

// $$\\text{diag}(d_1, \\dots, d_n) \\cdot \\text{diag}(e_1, \\dots, e_n) = \\text{diag}(d_1 e_1, \\dots, d_n e_n)$$

// Powers act entry-wise on the diagonal:

// @academic[formula_callout:diagonal_matrix_power|Diagonal Matrix Power|$$D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$$]@
// @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_power]@

// $$D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$

// The inverse exists if and only if every diagonal entry is nonzero. The determinant is the product of the diagonal entries:

// @academic[formula_callout:diagonal_matrix_determinant|Diagonal Matrix Determinant|$$\\det(D) = d_1 d_2 \\cdots d_n = \\prod_{i=1}^{n} d_i$$]@
// @academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_determinant]@

// and the eigenvalues are the diagonal entries themselves. As a transformation, a diagonal matrix scales each coordinate axis independently — stretching along axes where $|d_i| > 1$ and compressing where $|d_i| < 1$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Triangular Matrices`,
//     content: `An upper triangular matrix has all entries below the main diagonal equal to zero:

// $$U = \\begin{pmatrix} u_{11} & u_{12} & u_{13} \\\\ 0 & u_{22} & u_{23} \\\\ 0 & 0 & u_{33} \\end{pmatrix}$$

// A lower triangular matrix has all entries above the main diagonal equal to zero:

// $$L = \\begin{pmatrix} l_{11} & 0 & 0 \\\\ l_{21} & l_{22} & 0 \\\\ l_{31} & l_{32} & l_{33} \\end{pmatrix}$$

// Triangular matrices share several convenient properties with diagonal matrices. The [determinant](!/linear-algebra/determinants) is the product of the diagonal entries:

// @academic[formula_callout:triangular_matrix_determinant|Triangular Matrix Determinant|$$\\det(T) = \\prod_{i=1}^{n} t_{ii}$$]@
// @academic[formulas_link:/linear-algebra/formulas#triangular_matrix_determinant]@

// The eigenvalues are the diagonal entries. The product of two upper triangular matrices is upper triangular, and the same holds for lower triangular matrices. The inverse of an invertible upper triangular matrix is also upper triangular.

// These properties make triangular matrices the natural endpoint of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Row reduction converts a general matrix into upper triangular form, and the LU [decomposition](!/linear-algebra/decompositions/lower-upper) factors a matrix into lower and upper triangular components, reducing system-solving to two simple back-substitution passes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Symmetric Matrices`,
//     content: `A square matrix is symmetric if it equals its own [transpose](!/linear-algebra/matrix/operations), meaning $a_{ij} = a_{ji}$ for every pair of indices. Defining a whole matrix type by a single equation is itself a notational habit — [transpose notation](!/linear-algebra/matrix/operations#notation) collects the family: $A = A^T$ for symmetry, $A^T = -A$ for skew-symmetry, $Q^TQ = I$ for orthogonality:

// @academic[formula_callout:symmetric_matrix_definition|Symmetric Matrix Definition|$$A = A^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#symmetric_matrix_definition]@

// The matrix is determined by its entries on and above the diagonal — everything below is a mirror image.

// Symmetric matrices arise constantly in practice. Covariance matrices, Hessians in optimization, adjacency matrices of undirected graphs, and distance matrices are all symmetric. Any product of the form $A^T A$ or $AA^T$ is symmetric regardless of the shape of $A$, since $(A^T A)^T = A^T (A^T)^T = A^T A$.

// The spectral properties of real symmetric matrices are exceptionally clean. Every eigenvalue is real — no complex eigenvalues can appear. Eigenvectors corresponding to distinct eigenvalues are automatically orthogonal. And the spectral theorem guarantees that every real symmetric matrix can be diagonalized by an orthogonal matrix: $A = Q D Q^T$ where $Q$ is orthogonal and $D$ is diagonal. This is a much stronger conclusion than ordinary diagonalizability, which requires only an invertible change-of-basis matrix.

// A symmetric matrix is called positive definite if $\\mathbf{x}^T A \\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$. Positive definiteness is equivalent to all eigenvalues being strictly positive, and it guarantees the existence of the [Cholesky decomposition](!/linear-algebra/decompositions/cholesky) $A = LL^T$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Skew-Symmetric Matrices`,
//     content: `A square matrix is skew-symmetric if its transpose equals its negative, meaning $a_{ij} = -a_{ji}$ for all $i, j$:

// @academic[formula_callout:skew_symmetric_matrix_definition|Skew-Symmetric Matrix Definition|$$A^T = -A$$]@
// @academic[formulas_link:/linear-algebra/formulas#skew_symmetric_matrix_definition]@

// Setting $i = j$ forces $a_{ii} = -a_{ii}$, so every diagonal entry must be zero.

// Every square matrix admits a unique decomposition into a symmetric part and a skew-symmetric part:

// @academic[formula_callout:symmetric_skew_decomposition|Symmetric Skew Decomposition|$$A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)$$]@
// @academic[formulas_link:/linear-algebra/formulas#symmetric_skew_decomposition]@

// The first term is symmetric, the second is skew-symmetric, and this splitting is unique.

// The eigenvalues of a real skew-symmetric matrix are either zero or purely imaginary — they come in conjugate pairs $\\pm bi$ with real eigenvalues restricted to zero. For matrices of odd order, the determinant is always zero: $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A)$, and when $n$ is odd, this forces $\\det(A) = 0$. For even order, the determinant can be nonzero.

// In $\\mathbb{R}^3$, the [cross product](!/linear-algebra/vectors/cross-product) $\\mathbf{a} \\times \\mathbf{b}$ can be written as $[\\mathbf{a}]_\\times \\mathbf{b}$, where $[\\mathbf{a}]_\\times$ is the $3 \\times 3$ skew-symmetric matrix

// @academic[formula_callout:cross_product_skew_matrix|Cross Product Skew Matrix|$$[\\mathbf{a}]_\\times = \\begin{pmatrix} 0 & -a_3 & a_2 \\\\ a_3 & 0 & -a_1 \\\\ -a_2 & a_1 & 0 \\end{pmatrix}$$]@
// @academic[formulas_link:/linear-algebra/formulas#cross_product_skew_matrix]@

// This reformulates the cross product as a matrix-vector multiplication.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Orthogonal Matrices`,
//     content: `A square matrix $Q$ is orthogonal if its transpose equals its inverse:

// @academic[formula_callout:orthogonal_matrix_definition|Orthogonal Matrix Definition|$$Q^T Q = QQ^T = I \\iff Q^{-1} = Q^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_definition]@

// This means the columns of $Q$ form an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) set: each column has unit length, and distinct columns are perpendicular. The same is true of the rows.

// The determinant of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^T Q) = \\det(Q)^2$:

// @academic[formula_callout:orthogonal_matrix_determinant|Orthogonal Matrix Determinant|$$\\det(Q) = \\pm 1$$]@
// @academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_determinant]@

// When $\\det(Q) = +1$, the matrix is a rotation. When $\\det(Q) = -1$, it involves a reflection.

// The defining geometric property is that orthogonal matrices preserve lengths: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$ for every vector $\\mathbf{x}$. They also preserve dot products ($Q\\mathbf{x} \\cdot Q\\mathbf{y} = \\mathbf{x} \\cdot \\mathbf{y}$) and therefore angles between vectors. A transformation that preserves all distances and angles is called an isometry, and the orthogonal matrices are precisely the linear isometries.

// Common examples include rotation matrices in $\\mathbb{R}^2$ and $\\mathbb{R}^3$, reflection matrices across any line or plane through the origin, and permutation matrices that reorder coordinates. The inverse of an orthogonal matrix is its transpose — making it the cheapest matrix inverse to compute.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Nilpotent and Idempotent Matrices`,
//     content: `A square matrix $A$ is nilpotent if some positive power of it equals the zero matrix:

// @academic[formula_callout:nilpotent_matrix_definition|Nilpotent Matrix Definition|$$A^k = O \\text{ for some integer } k \\geq 1$$]@
// @academic[formulas_link:/linear-algebra/formulas#nilpotent_matrix_definition]@

// The smallest such $k$ is called the index of nilpotency. Every eigenvalue of a nilpotent matrix is zero, which forces both the determinant and the trace to vanish.

// Nilpotent matrices have a useful algebraic consequence: the matrix $I - A$ is always invertible, with inverse given by a finite geometric series:

// @academic[formula_callout:neumann_series_nilpotent|Neumann Series Nilpotent|$$A^k = O \\implies (I - A)^{-1} = I + A + A^2 + \\cdots + A^{k-1}$$]@
// @academic[formulas_link:/linear-algebra/formulas#neumann_series_nilpotent]@

// The series terminates because $A^k = O$, so there is no convergence issue.

// A square matrix $A$ is idempotent if applying the transformation twice is the same as applying it once:

// @academic[formula_callout:idempotent_matrix_definition|Idempotent Matrix Definition|$$A^2 = A$$]@
// @academic[formulas_link:/linear-algebra/formulas#idempotent_matrix_definition]@

// The eigenvalues of an idempotent matrix can only be $0$ or $1$, since $\\lambda^2 = \\lambda$ implies $\\lambda = 0$ or $\\lambda = 1$. A striking identity links the rank and the trace:

// @academic[formula_callout:idempotent_rank_trace|Idempotent Rank Trace|$$A^2 = A \\implies \\text{rank}(A) = \\text{tr}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#idempotent_rank_trace]@

// because the trace counts the eigenvalues equal to $1$, which is the dimension of the image.

// Geometrically, idempotent matrices are [projections](!/linear-algebra/orthogonality/projections). They project $\\mathbb{R}^n$ onto the column space of $A$ along the null space. If $A$ is also symmetric, the projection is orthogonal.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Involutory and Permutation Matrices`,
//     content: `A square matrix is involutory if applying it twice yields the identity — it is its own inverse:

// @academic[formula_callout:involutory_matrix_definition|Involutory Matrix Definition|$$A^2 = I$$]@
// @academic[formulas_link:/linear-algebra/formulas#involutory_matrix_definition]@

// The eigenvalues of an involutory matrix must satisfy $\\lambda^2 = 1$, so they are restricted to $+1$ and $-1$. Reflections are the prototypical example: reflecting twice across the same line or plane returns every vector to its starting point.

// The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is involutory — it swaps the two coordinates and swapping twice restores the original. More generally, any matrix of the form $2P - I$, where $P$ is idempotent, is involutory.

// A permutation matrix is a square matrix with exactly one entry equal to $1$ in each row and each column, and all other entries zero. Left-multiplying a matrix $A$ by a permutation matrix $P$ reorders the rows of $A$ according to the permutation. Right-multiplying reorders the columns.

// Permutation matrices are orthogonal ($P^{-1} = P^T$), their determinant is $+1$ or $-1$ depending on whether the permutation is even or odd, and the product of two permutation matrices is another permutation matrix. They appear in the LU decomposition with partial pivoting, where row swaps are tracked by a permutation matrix: $PA = LU$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Singular and Nonsingular Matrices`,
//     content: `The classification of a square matrix as singular or nonsingular is not a structural pattern like symmetry or triangularity — it is a behavioral property that depends on the values of the entries.

// A singular matrix is one with zero determinant — equivalently, less than full rank:

// @academic[formula_callout:singular_matrix_definition|Singular Matrix Definition|$$A \\text{ singular} \\iff \\det(A) = 0 \\iff \\text{rank}(A) < n$$]@
// @academic[formulas_link:/linear-algebra/formulas#singular_matrix_definition]@

// Its columns are [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), and the system $Ax = \\mathbf{b}$ fails to have a unique solution for every $\\mathbf{b}$. As a transformation, a singular matrix collapses at least one dimension — its image is a proper subspace of $\\mathbb{R}^n$.

// A nonsingular (invertible) matrix has nonzero determinant, full rank, and linearly independent columns and rows. The system $Ax = \\mathbf{b}$ has exactly one solution for every right-hand side, and the [inverse](!/linear-algebra/matrix/inverse) $A^{-1}$ exists.

// Any matrix type can be singular or nonsingular depending on its entries. A diagonal matrix is singular if any diagonal entry is zero. A triangular matrix is singular if any diagonal entry is zero. An orthogonal matrix is never singular, since its determinant is $\\pm 1$. A nilpotent matrix (other than the zero matrix of order $1$) is always singular, since all its eigenvalues are zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary of Matrix Types`,
//     content: `The defining property of each type, together with its most important consequence, can be collected for quick reference.

// The identity matrix ($I_{ij} = \\delta_{ij}$) is the multiplicative identity. Diagonal matrices (off-diagonal entries all zero) have trivially simple powers, products, and inverses. Upper and lower triangular matrices (zeros below or above the diagonal) have eigenvalues visible on the diagonal. Symmetric matrices ($A = A^T$) have real eigenvalues and orthogonal eigenvectors. Skew-symmetric matrices ($A = -A^T$) have zero diagonal and purely imaginary eigenvalues. Orthogonal matrices ($Q^T = Q^{-1}$) preserve lengths and angles. Nilpotent matrices ($A^k = O$) have all eigenvalues zero. Idempotent matrices ($A^2 = A$) are projections with $\\text{rank} = \\text{tr}$. Involutory matrices ($A^2 = I$) are their own inverse. Permutation matrices (one $1$ per row and column) reorder coordinates and are always orthogonal.

// These categories are not mutually exclusive. The identity matrix is diagonal, symmetric, orthogonal, triangular, idempotent, and involutory simultaneously. A $1 \\times 1$ zero matrix is diagonal, symmetric, skew-symmetric, triangular, nilpotent, and singular. Recognizing which types a given matrix belongs to is often the fastest route to understanding its behavior.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//     id: "intro",
//   title: `Special Forms and Their Properties`,
//   content: `Certain matrices have structural patterns — zeros in prescribed positions, symmetry across the diagonal, orthonormal columns — that guarantee specific algebraic and geometric behaviors. Recognizing these patterns often transforms a difficult computation into a straightforward one and determines which theorems apply.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "Why must the diagonal of a skew-symmetric matrix be zero?",
//     answer: "Because the defining condition applies to the diagonal too. Setting $i = j$ in $a_{ij} = -a_{ji}$ gives $a_{ii} = -a_{ii}$, and the only number equal to its own negative is zero. So every diagonal entry vanishes automatically, without being imposed as a separate requirement.",
//     sectionId: "6"
//   },
//   obj2: {
//     question: "Can any square matrix be split into symmetric and skew-symmetric parts?",
//     answer: "Yes, and the split is unique. Writing $A = \\frac{1}{2}(A + A^{T}) + \\frac{1}{2}(A - A^{T})$ gives a symmetric first term and a skew-symmetric second term. No other decomposition into those two kinds exists, which makes the pairing a genuine structural fact rather than one construction among several.",
//     sectionId: "6"
//   },
//   obj3: {
//     question: "Why does rank equal trace for an idempotent matrix?",
//     answer: "Because $A^2 = A$ forces every eigenvalue to satisfy $\\lambda^2 = \\lambda$, leaving only $0$ and $1$ as possibilities. The trace sums the eigenvalues, so it simply counts how many equal $1$, and that count is the dimension of the image. Two quantities defined quite differently coincide for this one family.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Types of Matrices",
//     "description": "Learn about matrix types — diagonal, symmetric, orthogonal, triangular, nilpotent, idempotent, and permutation matrices. Defining properties, eigenvalue behavior, and key theorems.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix/types",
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
//       "name": "Types of Matrices"
//     },
//     "teaches": [
//       "Diagonal, identity, and triangular matrix structures",
//       "Symmetric and skew-symmetric matrix properties",
//       "Orthogonal matrices and length preservation",
//       "Nilpotent and idempotent matrices as algebraic types",
//       "Involutory and permutation matrices",
//       "Singular versus nonsingular classification"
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
//         "name": "Matrices",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Types of Matrices",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix/types"
//       }
//     ]
//   },
// }


//   // Operation A demonstration units: a frozen tool state, an explanation
//   // panel reading that state, and the contextual link, in one frame. Built
//   // here and rendered as content-array items - never interpolated into
//   // sectionsContent, which cannot carry a wrapper div around an <svg>.
//   const demoUnits = {
//     identity: demoUnitFrame({
//       svg: matrixTypesDiagrams.identity,
//       caption: 'The identity, generated at this size',
//       text: 'Ones the whole length of the diagonal, zeros everywhere else. Multiplying by this matrix leaves any compatible matrix untouched, and the picture shows why: each row of the identity selects exactly one row of whatever it meets and ignores the rest. Generate it at other sizes, alongside every other type on this page, on the',
//       href: '/linear-algebra/visual-tools/matrix-types',
//       linkText: 'matrix type generator',
//     }),
//     triangular: demoUnitFrame({
//       svg: matrixTypesDiagrams.upperTriangular,
//       caption: 'Upper triangular: everything below the diagonal is zero',
//       text: 'The zeros form a solid block beneath the diagonal, which is what makes this shape so cheap to work with: the determinant is just the diagonal product, and a system in this form can be solved by substituting upwards with no elimination left to do. Flip to the lower form and compare on the',
//       href: '/linear-algebra/visual-tools/matrix-types',
//       linkText: 'matrix type generator',
//     }),
//     symmetric: demoUnitFrame({
//       svg: matrixTypesDiagrams.symmetric,
//       caption: 'Symmetric: entries mirrored across the diagonal',
//       text: 'Each entry above the diagonal is matched by an equal entry below it, so the matrix is unchanged by reflection in that line &#8212; it equals its own transpose. This is the shape that guarantees real eigenvalues and an orthogonal set of eigenvectors later on. Compare it with the skew-symmetric case, where the mirrored entries carry opposite signs, on the',
//       href: '/linear-algebra/visual-tools/matrix-types',
//       linkText: 'matrix type generator',
//     }),
//   };

// return {
//   props: {
//     demoUnits,
//     sectionsContent,
//     introContent,
//     obj8Table,
//     matrixTypeProfiles,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Types of Matrices: Properties & Examples | Learn Math Class",
//       description: "Learn about matrix types — diagonal, symmetric, orthogonal, triangular, nilpotent, idempotent, and permutation matrices. Defining properties, eigenvalue behavior, and key theorems.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix/types",
//       name: "Types of Matrices"
//     },
//   }
// }

// }


// export default function MatrixTypesPage({seoData, sectionsContent, introContent, obj8Table, matrixTypeProfiles, faqQuestions, schemas, demoUnits}) {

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
//                   <div key={'unit-identity'} dangerouslySetInnerHTML={{ __html: demoUnits.identity }} />,
//           `Every notion of an inverse on this site is stated against this matrix: to invert something is to get back here.`,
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
//                   <div key={'unit-triangular'} dangerouslySetInnerHTML={{ __html: demoUnits.triangular }} />,
//           `Elimination is, in these terms, the business of turning an arbitrary matrix into this shape.`,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//                   <div key={'unit-symmetric'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetric }} />,
//           `Symmetry is the strongest structural gift a square matrix can have, and the spectral results later in the section are its payoff.`,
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
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           `The eleven types below are grouped by what their defining condition constrains: a pattern of zeros, a relation to the transpose, or a power of the matrix. That grouping is not filing — it predicts the columns. Every type defined by a transpose condition has something to say about its eigenvalues being real or imaginary; every type defined by a power condition has integer eigenvalues, because the condition is a polynomial equation the eigenvalues must satisfy.`,
//           <DiagramFrame
//             key={'obj11-diagram'}
//             id="matrix-type-profiles"
//             title="Eleven types and what each one forces"
//             source="/linear-algebra/matrix/types"
//           >
//             <ObjectTypeProfile data={matrixTypeProfiles} theme="navy" variant="stack" />
//           </DiagramFrame>,
//           `The power conditions are worth reading as polynomial equations. $A^2 = A$ says every eigenvalue satisfies $\\lambda^2 = \\lambda$, so $\\lambda \\in \\{0, 1\\}$; $A^2 = I$ says $\\lambda^2 = 1$, so $\\lambda = \\pm 1$; $A^k = O$ says $\\lambda^k = 0$, so every eigenvalue is zero. Three types, three constraints, and all of them fall out of substituting an eigenvector into the defining equation.`,
//           `Two entries are worth contrasting directly. A nilpotent matrix has every eigenvalue zero and is never diagonalizable unless it is the zero matrix — the eigenvalues say nothing is happening while the matrix plainly does something, which is precisely what a defective matrix looks like. An idempotent matrix also has a constrained spectrum, but it **is** diagonalizable, and its rank equals its trace. Same kind of condition, opposite structural outcome.`,
//         ]
//     },
//     // faq: rendered component — must be built here, not in getStaticProps
//     {
//         id:'faq',
//         title:`Matrix Types FAQ`,
//         link:``,
//         content:[
//           <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
//             <FAQSection
//               faqQuestions={faqQuestions}
//               theme={'leftBorder'}
//               width={'100%'}
//               openFirst={false}
//             />
//           </div>,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Types of Matrices</h1>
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
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-20 | 2 tables (obj8 comparison, obj11 summary capstone)
// types-regroup: v5 | permutation moved from the power-condition group to the zero-pattern group;
//   obj9 split into Involutory (obj9, anchor #9) and Permutation (obj12, anchor #12).
//   Anchors #1-#11 are unchanged so external links from the definitions and formulas
//   repositories keep resolving. New section uses anchor #12 but renders 5th in the TOC,
//   since SectionTableOfContents numbers by array index, not by id.

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import DiagonalScaling from '@/app/components/page-components/rules/pictures/DiagonalScaling'
import ZeroLineSingular from '@/app/components/page-components/rules/pictures/ZeroLineSingular'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import matrixTypesDiagrams from '@/app/components/matrices/matrixTypesDiagrams'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The eleven main types of matrices and what each one forces: square, identity, diagonal, scalar, triangular, permutation, symmetric, skew-symmetric, orthogonal, nilpotent and idempotent, involutory, and singular versus nonsingular, with a summary table of their properties.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6.0" y="12.0" width="6.0" height="6.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="12.0" y="12.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="12.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="6.0" y="18.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="12.0" y="18.0" width="6.0" height="6.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="18.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="6.0" y="24.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="12.0" y="24.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="24.0" width="6.0" height="6.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="12.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="12.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="42.0" y="12.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="18.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="18.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="42.0" y="18.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="30.0" y="24.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="36.0" y="24.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="42.0" y="24.0" width="6.0" height="6.0" fill="#FDF0D5" stroke="#185FA5" stroke-width="0.8"/><rect x="54.0" y="12.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="60.0" y="12.0" width="6.0" height="6.0" fill="#97C459" stroke="#185FA5" stroke-width="0.8"/><rect x="66.0" y="12.0" width="6.0" height="6.0" fill="#85B7EB" stroke="#185FA5" stroke-width="0.8"/><rect x="54.0" y="18.0" width="6.0" height="6.0" fill="#97C459" stroke="#185FA5" stroke-width="0.8"/><rect x="60.0" y="18.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="66.0" y="18.0" width="6.0" height="6.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="54.0" y="24.0" width="6.0" height="6.0" fill="#85B7EB" stroke="#185FA5" stroke-width="0.8"/><rect x="60.0" y="24.0" width="6.0" height="6.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="66.0" y="24.0" width="6.0" height="6.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="15" y="38" font-family="Georgia,serif" font-size="5" fill="#185FA5" text-anchor="middle">diagonal</text><text x="39" y="38" font-family="Georgia,serif" font-size="5" fill="#185FA5" text-anchor="middle">triangular</text><text x="63" y="38" font-family="Georgia,serif" font-size="5" fill="#185FA5" text-anchor="middle">symmetric</text><text x="40" y="60" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">11 types and their rules</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Nilpotent and Idempotent Matrices"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"Nilpotent","type":"text"},{"id":"c2","name":"Idempotent","type":"text"}],"items":[{"id":"r1","name":"Defining condition","values":{"c1":"Aᵏ = O for some integer k ≥ 1","c2":"A² = A"}},{"id":"r2","name":"Eigenvalues","values":{"c1":"all equal to 0","c2":"only 0 or 1"}},{"id":"r3","name":"Determinant","values":{"c1":"always 0 (singular)","c2":"0 or 1"}},{"id":"r4","name":"Trace","values":{"c1":"0","c2":"equals [rank](!/linear-algebra/matrix/rank)(A)"}},{"id":"r5","name":"Key identity","values":{"c1":"(I − A)⁻¹ = I + A + A² + ⋯ + A^(k−1)","c2":"rank(A) = tr(A)"}},{"id":"r6","name":"Geometric meaning","values":{"c1":"iterative collapse to the zero vector","c2":"[projection](!/linear-algebra/orthogonality/projections) onto column space along null space"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Permutation Matrices"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Permutation of (1,2,3)","features":[{"id":"c1","name":"Cycle structure","type":"text"},{"id":"c2","name":"Transpositions","type":"text"},{"id":"c3","name":"det","type":"text"},{"id":"c4","name":"trace","type":"text"}],"items":[{"id":"r1","name":"(1,2,3) → (1,2,3)","values":{"c1":"identity, three fixed points","c2":"0","c3":"+1","c4":"3"}},{"id":"r2","name":"(1,2,3) → (2,1,3)","values":{"c1":"one swap, one fixed point","c2":"1","c3":"−1","c4":"1"}},{"id":"r3","name":"(1,2,3) → (1,3,2)","values":{"c1":"one swap, one fixed point","c2":"1","c3":"−1","c4":"1"}},{"id":"r4","name":"(1,2,3) → (3,2,1)","values":{"c1":"one swap, one fixed point","c2":"1","c3":"−1","c4":"1"}},{"id":"r5","name":"(1,2,3) → (2,3,1)","values":{"c1":"3-cycle, no fixed point","c2":"2","c3":"+1","c4":"0"}},{"id":"r6","name":"(1,2,3) → (3,1,2)","values":{"c1":"3-cycle, no fixed point","c2":"2","c3":"+1","c4":"0"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Identify the type of a matrix", href: "/linear-algebra/matrix/methods/identify-matrix-type", desc: "Check the shape, the zero pattern, the transpose and a few products to name the type.", level: "composite", here: "#11" },
    ] },
    { title: "More matrix methods", items: [
      { skill: "Find the trace of a matrix", href: "/linear-algebra/matrix/methods/trace", desc: "Add the diagonal entries; use linearity and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ to skip products.", level: "composite" },
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite" },
      { skill: "Compute powers of a matrix", href: "/linear-algebra/matrix/methods/matrix-powers", desc: "Multiply the matrix by itself, square repeatedly for high powers, or use a diagonal or repeating pattern.", level: "composite" },
    ] },
    { title: "Determinant methods", items: [
      { skill: "Find the determinant of a triangular matrix", href: "/linear-algebra/determinants/methods/triangular-determinant", desc: "Multiply the diagonal entries; for block triangular matrices, multiply the block determinants.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/matrix/types')
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('linear-algebra', ['triangular-matrix-short'])
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/types')


  const keyWords = [
  'types of matrices',
  'symmetric matrix',
  'diagonal matrix',
  'orthogonal matrix',
  'identity matrix',
  'triangular matrix',
  'nilpotent matrix',
  'idempotent matrix',
  'skew-symmetric matrix',
  'permutation matrix',
  'involutory matrix',
  'singular matrix',
  'square matrix types',
  'matrix classification linear algebra',
  'special matrices properties',
  'permutation matrix determinant',
  'permutation matrix inverse transpose',
  'permutation matrix PA = LU'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj8 — comparison: nilpotent vs idempotent
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">Nilpotent</th>
      <th style="${tableHeaders.comparison}">Idempotent</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵏ = O for some integer k ≥ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A² = A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalues</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all equal to 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only 0 or 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Determinant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always 0 (singular)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 or 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trace</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equals <a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key identity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(I − A)⁻¹ = I + A + A² + ⋯ + A^(k−1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = tr(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Geometric meaning</td>
      <td style="padding: 12px 15px; color: #34495e;">iterative collapse to the zero vector</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> onto column space along null space</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — the six permutation matrices of order 3, by cycle type
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Permutation of (1,2,3)</th>
      <th style="${tableHeaders.comparison}">Cycle structure</th>
      <th style="${tableHeaders.comparison}">Transpositions</th>
      <th style="${tableHeaders.comparison}">det</th>
      <th style="${tableHeaders.comparison}">trace</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (1,2,3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identity, three fixed points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (2,1,3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one swap, one fixed point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&minus;1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (1,3,2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one swap, one fixed point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&minus;1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (3,2,1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one swap, one fixed point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&minus;1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (2,3,1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3-cycle, no fixed point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(1,2,3) &rarr; (3,1,2)</td>
      <td style="padding: 12px 15px; color: #34495e;">3-cycle, no fixed point</td>
      <td style="padding: 12px 15px; color: #34495e;">2</td>
      <td style="padding: 12px 15px; color: #34495e;">+1</td>
      <td style="padding: 12px 15px; color: #34495e;">0</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: all matrix types at a glance
  // obj11 — eleven types, grouped by what defines them
  const matrixTypeProfiles = {
    kicker: 'Matrix \u00B7 types',
    title: 'Eleven types and what each one forces',
    tallyLabel: 'types',
    intro: 'Each type is a condition on the entries, and the condition determines everything beside it. Grouped by what the condition constrains \u2014 the pattern of zeros, the transpose, or a power of the matrix.',
    footnote: 'Read down a column rather than across a row and the families appear. Every type defined by a power condition has eigenvalues confined to the roots of its own defining polynomial \u2014 $\\{0\\}$, $\\{0,1\\}$, $\\{\\pm 1\\}$ \u2014 because the condition is an equation the eigenvalues must satisfy. Every type in the zero-pattern group can be recognised by sight alone. The groupings are not filing \u2014 they predict the columns.',
    slots: [
      { key: 'det',         label: 'det' },
      { key: 'eigenvalues', label: 'eigenvalues' },
      { key: 'inverse',     label: 'inverse' },
      { key: 'consequence', label: 'key consequence' },
    ],
    groups: [
      {
        heading: 'Defined by a pattern of zeros',
        types: [
          {
            name: 'Identity',
            anchor: '#2',
            shape: 'identity',
            condition: '$I_{ij} = 1$ if $i = j$, else $0$',
            properties: {
              det: '$1$',
              eigenvalues: 'all $1$',
              inverse: '$I$',
              consequence: '$AI = IA = A$',
            },
            note: 'The multiplicative identity, and the one matrix that commutes with everything of its size. Every type below is a generalisation of it in some direction.',
          },
          {
            name: 'Diagonal',
            anchor: '#3',
            shape: 'diagonal',
            condition: 'nonzero entries only on the main diagonal',
            properties: {
              det: '$\\prod d_i$',
              eigenvalues: 'the $d_i$',
              inverse: '$1/d_i$ entrywise',
              consequence: 'products and powers act entrywise',
            },
            note: 'Everything is entrywise \u2014 which is the whole reason [diagonalization](!/linear-algebra/eigen/diagonalization) is worth the effort of computing eigenvectors.',
          },
          {
            name: 'Permutation',
            anchor: '#12',
            shape: 'permutation',
            condition: 'exactly one $1$ per row and column',
            properties: {
              det: '$\\pm 1$ \u2014 the sign of the permutation',
              eigenvalues: 'roots of unity',
              inverse: '$P^{\\mathsf{T}}$',
              consequence: 'reorders coordinates',
            },
            note: 'A zero pattern, not a power condition \u2014 you recognise one by looking at it. Orthogonal, so the inverse is the transpose, and it is the $P$ of $PA = LU$, where it records the row swaps made during pivoting.',
          },
          {
            name: 'Upper triangular',
            anchor: '#4',
            shape: 'upper',
            condition: 'all entries below the diagonal are $0$',
            properties: {
              det: '$\\prod a_{ii}$',
              eigenvalues: 'the $a_{ii}$',
              inverse: 'upper triangular',
              consequence: 'closed under products',
            },
            note: 'The determinant and the spectrum are both read straight off the diagonal, which is what makes [LU](!/linear-algebra/decompositions/lower-upper) worth computing.',
          },
          {
            name: 'Lower triangular',
            anchor: '#4',
            shape: 'lower',
            condition: 'all entries above the diagonal are $0$',
            properties: {
              det: '$\\prod a_{ii}$',
              eigenvalues: 'the $a_{ii}$',
              inverse: 'lower triangular',
              consequence: 'closed under products',
            },
            note: 'The mirror image, and the $L$ of an LU factorization. The transpose of one is the other.',
          },
        ],
      },
      {
        heading: 'Defined by a transpose condition',
        types: [
          {
            name: 'Symmetric',
            anchor: '#5',
            shape: 'symmetric',
            condition: '$A = A^{\\mathsf{T}}$',
            properties: {
              det: '\u2014',
              eigenvalues: 'all real',
              inverse: 'symmetric',
              consequence: '$A = QDQ^{\\mathsf{T}}$, $Q$ orthogonal',
            },
            note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral) case: not merely diagonalizable but orthogonally so, which means $P^{-1}$ is a transpose and nothing has to be inverted.',
          },
          {
            name: 'Skew-symmetric',
            anchor: '#6',
            shape: 'skew',
            condition: '$A^{\\mathsf{T}} = -A$ \u2014 forces a zero diagonal',
            properties: {
              det: '$0$ when $n$ is odd',
              eigenvalues: '$0$ or $\\pm bi$ in pairs',
              inverse: 'skew-symmetric',
              consequence: 'rank is always even',
            },
            note: 'Setting $i = j$ in the condition gives $a_{ii} = -a_{ii}$, so the diagonal vanishes. Odd order then forces $\\det = 0$, since the eigenvalues pair off and one is left over at zero.',
          },
          {
            name: 'Orthogonal',
            anchor: '#7',
            shape: 'orthogonal',
            condition: '$Q^{\\mathsf{T}}Q = I$ \u2014 orthonormal columns',
            properties: {
              det: '$\\pm 1$',
              eigenvalues: '$|\\lambda| = 1$',
              inverse: '$Q^{\\mathsf{T}}$',
              consequence: 'preserves lengths and angles',
            },
            note: 'The inverse is free \u2014 it is the transpose. This is what makes orthogonal factors numerically valuable: they cannot amplify error, since they change no lengths.',
          },
        ],
      },
      {
        heading: 'Defined by a power condition',
        types: [
          {
            name: 'Nilpotent',
            anchor: '#8',
            shape: 'strictUpper',
            condition: '$A^k = O$ for some $k \\geq 1$',
            properties: {
              det: '$0$',
              eigenvalues: 'all $0$',
              inverse: 'none exists',
              consequence: '$(I - A)^{-1} = I + A + \\cdots + A^{k-1}$',
            },
            note: 'Never [diagonalizable](!/linear-algebra/eigen/diagonalization) unless $A = O$: every eigenvalue is zero, so a diagonal form would be the zero matrix and hence so would $A$.',
          },
          {
            name: 'Idempotent',
            anchor: '#8',
            shape: 'block',
            condition: '$A^2 = A$',
            properties: {
              det: '$0$ or $1$',
              eigenvalues: '$0$ or $1$ only',
              inverse: 'only when $A = I$',
              consequence: '$\\operatorname{rank}(A) = \\operatorname{tr}(A)$',
            },
            note: 'A [projection](!/linear-algebra/orthogonality/projections). Rank equals trace because the trace sums the eigenvalues and they are all zero or one \u2014 so it counts the ones.',
          },
          {
            name: 'Involutory',
            anchor: '#9',
            shape: 'antidiagonal',
            condition: '$A^2 = I$',
            properties: {
              det: '$\\pm 1$',
              eigenvalues: '$+1$ or $-1$ only',
              inverse: 'itself',
              consequence: '$A^{-1} = A$',
            },
            note: 'Its own inverse. Reflections are the geometric case, and the eigenvalue $-1$ is the direction being reflected across.',
          },
        ],
      },
    ],
  }

  // ---------- SECTIONS (original prose preserved verbatim) ----------


// formulas-injected: v1 | 2026-06-16 | 18 callouts (obj2 identity_matrix_definition prose-insert + identity_matrix_property inline-promote, obj3 diagonal_matrix_definition + diagonal_matrix_power direct + diagonal_matrix_determinant inline-promote, obj4 triangular_matrix_determinant prose-insert, obj5 symmetric_matrix_definition inline-promote, obj6 skew_symmetric_matrix_definition inline-promote + symmetric_skew_decomposition + cross_product_skew_matrix direct, obj7 orthogonal_matrix_definition direct + orthogonal_matrix_determinant inline-promote, obj8 nilpotent_matrix_definition inline-promote + neumann_series_nilpotent direct + idempotent_matrix_definition + idempotent_rank_trace inline-promote, obj9 involutory_matrix_definition inline-promote, obj10 singular_matrix_definition prose-insert)

// Concept introduction (section 1, "Square Matrices") — template C, failure
// first. Running instance: a 2 × 3 matrix, for which A · A, the determinant
// and the eigenvalues are not defined, against 2 × 2 and 3 × 3 matrices. Old
// obj1 text is kept in sectionsContent.obj1, unused; its two passages are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciShapeTable = ciTableOpen(['shape of A', 'A · A', 'determinant', 'eigenvalues', 'inverse']) +
  ciRow(['2 × 3', 'not defined: 3 columns, 2 rows', 'not defined', 'not defined', 'not defined'], { color: '#a4243b', cols: [1, 2, 3, 4] }) +
  ciRow(['2 × 2', 'a 2 × 2 matrix', 'a number', '2 of them, with repeats', 'possible'], { shade: true }) +
  ciRow(['3 × 3', 'a 3 × 3 matrix', 'a number', '3 of them, with repeats', 'possible'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Square Matrices`,
    content: `A matrix with equal numbers of rows and columns — $n$ rows and $n$ columns — is called square, and is said to have order $n$. Square matrices occupy a privileged position in linear algebra because several fundamental concepts are defined exclusively for them.

Only square matrices have a [determinant](!/linear-algebra/determinants). Only square matrices can be [invertible](!/linear-algebra/matrix/inverse). Only square matrices have [eigenvalues](!/linear-algebra/eigen) and a [trace](!/linear-algebra/matrix/trace). Powers $A^k$ are defined only when $A$ is square, since the product $A \\cdot A$ requires the number of columns to equal the number of rows. Every type discussed on this page is a square matrix with additional structure imposed on top.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Identity Matrix`,
    content: `The $n \\times n$ identity matrix $I_n$ has ones on the main diagonal and zeros elsewhere:

@academic[formula_callout:identity_matrix_definition|Identity Matrix Definition|$$I_{ij} = \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases}$$]@
@academic[formulas_link:/linear-algebra/formulas#identity_matrix_definition]@

For example,

@academic[formula_callout:The Identity Matrix
$$I_3 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$]@

It is the multiplicative identity, leaving any compatible matrix unchanged:

@academic[formula_callout:identity_matrix_property|Identity Matrix Property|$$AI = IA = A$$]@
@academic[formulas_link:/linear-algebra/formulas#identity_matrix_property]@

As a [linear transformation](!/linear-algebra/transformations), $I$ is the map that sends every vector to itself.

@academic[fact,id:zero-all-types:The zero matrix is diagonal, symmetric, skew-symmetric and triangular
These types are defined for square matrices, so take a square zero matrix. Each of them only asks for some entries to be $0$ or to match other entries. When every entry is $0$, every such condition holds.
---
builton: Zero matrix | /linear-algebra/definitions#zero_matrix
builton: Diagonal matrix | /linear-algebra/definitions#diagonal_matrix
builton: Skew-symmetric matrix | /linear-algebra/definitions#skew_symmetric_matrix
similar: A diagonal matrix is both upper and lower triangular | #diagonal-both-triangular
===
Its determinant is $1$, its inverse is itself, every eigenvalue is $1$, its trace equals $n$, and $I^k = I$ for every non-negative integer $k$. The subscript $n$ is dropped when the size is clear from context, but the size never stops mattering.

The identity is simultaneously diagonal, symmetric, orthogonal, upper triangular, and lower triangular. Belonging to several types at once is common for matrices with many zeros, and the zero matrix is the extreme case.]@

@academic[fact,id:many-zero-matrices:There is a zero matrix for every size
There is only one number $0$, but $0_{2 \\times 3}$ and $0_{3 \\times 3}$ are different matrices: they cannot even be added. The same holds for the identity: $I_2$ and $I_3$ are different matrices.
---
builton: Zero matrix | /linear-algebra/definitions#zero_matrix
builton: Identity matrix | /linear-algebra/definitions#identity_matrix
summary: $0_{2 \\times 3}$ and $0_{3 \\times 3}$ are different matrices, and so are $I_2$ and $I_3$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Diagonal Matrices`,
    content: `A diagonal matrix has nonzero entries only on the main diagonal:

@academic[formula_callout:diagonal_matrix_definition|Diagonal Matrix Definition|$$D = \\text{diag}(d_1, d_2, \\dots, d_n) = \\begin{pmatrix} d_1 & 0 & \\cdots & 0 \\\\ 0 & d_2 & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & d_n \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_definition]@

Diagonal matrices are the easiest matrices to work with. [Their arithmetic reduces to operations on the diagonal entries alone](https://linearalgebranotes.com/matrices/diagonal-matrix#rule-product):

@academic[formula_callout:Diagonal Matrices
$$\\text{diag}(d_1, \\dots, d_n) \\cdot \\text{diag}(e_1, \\dots, e_n) = \\text{diag}(d_1 e_1, \\dots, d_n e_n)$$]@

Multiplication by a diagonal matrix, on either side, also has a simple description.

`,
    contentPowers: `

Powers act entry-wise on the diagonal:

@academic[formula_callout:diagonal_matrix_power|Diagonal Matrix Power|$$D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$$]@
@academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_power]@

@academic[formula_callout:Diagonal Matrices
$$D^{-1} = \\text{diag}(1/d_1, \\dots, 1/d_n)$$]@

The inverse exists if and only if every diagonal entry is nonzero. The determinant is the product of the diagonal entries:

@academic[formula_callout:diagonal_matrix_determinant|Diagonal Matrix Determinant|$$\\det(D) = d_1 d_2 \\cdots d_n = \\prod_{i=1}^{n} d_i$$]@
@academic[formulas_link:/linear-algebra/formulas#diagonal_matrix_determinant]@

and the eigenvalues are the diagonal entries themselves. As a transformation, a diagonal matrix scales each coordinate axis independently — stretching along axes where $|d_i| > 1$ and compressing where $|d_i| < 1$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  objScalar: {
    title: `Scalar Matrices`,
    content: `A **scalar matrix** of order $n$ is a matrix of the form $cI_n$, where $c$ is a scalar; equivalently, a diagonal matrix whose diagonal entries are all equal:

$$cI_n = \\operatorname{diag}(c, c, \\dots, c) = \\begin{pmatrix} c & 0 & \\cdots & 0 \\\\ 0 & c & \\cdots & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & c \\end{pmatrix}$$

The identity matrix ($c = 1$) and the zero matrix ($c = 0$) are scalar matrices.

For every $n \\times n$ matrix $A$, $(cI_n)A = c(I_nA) = cA$ and $A(cI_n) = c(AI_n) = cA$. Thus multiplication by $cI_n$, on either side, coincides with multiplication by the scalar $c$.

In particular, a scalar matrix commutes with every matrix of the same order. Since matrix multiplication is not commutative in general, this property is exceptional, and the following theorem shows that it characterizes the scalar matrices.

`,
    contentConsequently: `

Consequently, the scalar matrices are precisely the square matrices that commute with all matrices of the same order. A diagonal matrix with two distinct diagonal entries does not have this property.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Triangular Matrices`,
    content: `An upper triangular matrix has all entries below the main diagonal equal to zero:

@academic[formula_callout:Triangular Matrices
$$U = \\begin{pmatrix} u_{11} & u_{12} & u_{13} \\\\ 0 & u_{22} & u_{23} \\\\ 0 & 0 & u_{33} \\end{pmatrix}$$]@

A lower triangular matrix has all entries above the main diagonal equal to zero:

@academic[formula_callout:Triangular Matrices
$$L = \\begin{pmatrix} l_{11} & 0 & 0 \\\\ l_{21} & l_{22} & 0 \\\\ l_{31} & l_{32} & l_{33} \\end{pmatrix}$$]@

@academic[fact,id:diagonal-both-triangular:A diagonal matrix is both upper and lower triangular
Upper triangular asks for zeros below the diagonal, lower triangular for zeros above it. A diagonal matrix has both.
---
builton: Diagonal matrix | /linear-algebra/definitions#diagonal_matrix
builton: Triangular matrix | /linear-algebra/definitions#triangular_matrix
similar: The zero matrix is diagonal, symmetric, skew-symmetric and triangular | #zero-all-types
===
Triangular matrices share several convenient properties with diagonal matrices. That is no accident: a diagonal matrix is itself triangular in both directions, so every property proved for triangular matrices holds for diagonal ones too.]@

The [determinant](!/linear-algebra/determinants) of a triangular matrix is the product of the diagonal entries:

@academic[formula_callout:triangular_matrix_determinant|Triangular Matrix Determinant|$$\\det(T) = \\prod_{i=1}^{n} t_{ii}$$]@
@academic[formulas_link:/linear-algebra/formulas#triangular_matrix_determinant]@

[The eigenvalues are the diagonal entries](https://linearalgebranotes.com/matrices/triangular-matrix#rule-eigenvalues).

@academic[fact,id:triangular-product:The product of two upper triangular matrices is upper triangular
Multiplication mixes every row with every column, so the zeros below the diagonal seem easy to lose. They stay: in the sum for an entry below the diagonal, every term has a zero factor, from the row of the first matrix or from the column of the second. The same holds for lower triangular matrices.
---
builton: Triangular matrix | /linear-algebra/definitions#triangular_matrix
similar: A diagonal matrix is both upper and lower triangular | #diagonal-both-triangular
summary: The zeros below the diagonal survive the multiplication.
===
[The inverse of an invertible upper triangular matrix is also upper triangular](https://linearalgebranotes.com/matrices/triangular-matrix#rule-inverse). These properties make triangular matrices the natural endpoint of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). [Row reduction converts a general matrix into upper triangular form](https://calculatematrix.com/matrix-calculators/ref#algorithm), and the LU [decomposition](!/linear-algebra/decompositions/lower-upper) factors a matrix into lower and upper triangular components, reducing system-solving to two simple back-substitution passes.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Permutation Matrices`,
    content: `A permutation matrix is a square matrix with exactly one entry equal to $1$ in each row and each column, and zeros everywhere else. Equivalently, it is the [identity matrix](!/linear-algebra/matrix/types#2) with its rows rearranged:

@academic[formula_callout:Permutation Matrices
$$P = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 1 & 0 & 0 \\end{pmatrix}$$]@

The condition is a pattern of zeros, like the diagonal and triangular conditions above — a permutation matrix can be recognised by sight, without computing anything. What separates it from those two is that the nonzero positions are not tied to the diagonal.

Every [permutation](!/combinatorics/permutations) $\\sigma$ of $\\{1, \\dots, n\\}$ gives exactly one such matrix, and every such matrix comes from exactly one permutation. Writing $\\mathbf{e}_i$ for the standard basis vectors, $P_\\sigma$ is the matrix whose $j$-th column is $\\mathbf{e}_{\\sigma(j)}$. There are therefore $n!$ permutation matrices of order $n$.

**What multiplication does.** Left-multiplication reorders rows, right-multiplication reorders columns:

@academic[formula_callout:Permutation Matrices
$$P A \\;=\\; \\text{rows of } A \\text{ permuted}, \\qquad A P \\;=\\; \\text{columns of } A \\text{ permuted}$$]@

Nothing is scaled and nothing is combined — entries are only moved. This is why permutation matrices cost no arithmetic in practice: a library applies one by reindexing, never by multiplying.

**Properties.** Permutation matrices are [orthogonal](!/linear-algebra/matrix/types#7), since the columns are distinct standard basis vectors and are therefore orthonormal:

@academic[formula_callout:permutation_matrix_inverse|Permutation Matrix Inverse|$$P^{-1} = P^{\\mathsf{T}}$$]@
@academic[formulas_link:/linear-algebra/formulas#permutation_matrix_inverse]@

The [determinant](!/linear-algebra/determinants) is the sign of the permutation — $+1$ when $\\sigma$ is even, $-1$ when it is odd — which is the same fact as the rule that each row swap flips the sign of a determinant.

@academic[formula_callout:permutation_matrix_determinant|Permutation Matrix Determinant|$$\\det(P_\\sigma) = \\operatorname{sgn}(\\sigma)$$]@
@academic[formulas_link:/linear-algebra/formulas#permutation_matrix_determinant]@

The [trace](!/linear-algebra/matrix/trace) counts the fixed points of $\\sigma$, since a $1$ lands on the diagonal exactly where $\\sigma(i) = i$. The eigenvalues are roots of unity: a cycle of length $k$ contributes the $k$-th roots of unity, so the whole spectrum is read off the cycle type.

**Closure and the connection to row swaps.** The product of two permutation matrices is a permutation matrix, the inverse of one is one, and the identity is one — so the $n \\times n$ permutation matrices form a group under multiplication, a copy of the symmetric group $S_n$ sitting inside the invertible matrices.

@academic[pitfall,aside:true,width:35%:Inverting a permutation matrix by itself
Taking $P^{-1} = P$, as for a single row swap, fails for the $P$ above: $P^2 = \\begin{pmatrix} 0 & 0 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix} \\neq I$. The inverse is $P^{\\mathsf{T}}$, which for this cycle equals that same matrix $P^2$.
[Read more](!#pitfall-inverting-a-permutation-matrix-by-itself)]@

Inside that group, the matrices that swap exactly two rows are the row-swap [elementary matrices](!/linear-algebra/linear-systems/gaussian-elimination) of [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination). Every permutation matrix is a product of them, because every permutation is a product of transpositions. The relationship runs one way only: row-swap elementary matrices are permutation matrices, but a permutation matrix is elementary only when it swaps a single pair. The other two kinds of elementary matrix — scaling a row, adding a multiple of one row to another — are not permutation matrices at all, since they change values rather than only positions.

**Where it shows up.** [LU decomposition](!/linear-algebra/decompositions/lower-upper) without pivoting cannot always factor $A$ directly, because a zero may sit where a pivot is needed. Recording the row swaps in a permutation matrix repairs this, and the factorisation is stated as

@academic[formula_callout:PA LU Partial Pivoting
$$PA = LU$$
/linear-algebra/formulas#pa_lu_partial_pivoting]@

@academic[formulas_link:/linear-algebra/formulas#pa_lu_partial_pivoting]@

The $P$ is exactly the bookkeeping of which rows were exchanged on the way to upper triangular form.

**Nearby families.** Relaxing the definition in different directions gives the matrices a permutation is usually compared against. A signed permutation matrix allows $\\pm 1$ in place of $1$, which permutes the axes and may flip their direction — these are the symmetries of the cube. A monomial matrix allows any nonzero value, and factors as a permutation times a [diagonal](!/linear-algebra/matrix/types#3) matrix. A doubly stochastic matrix keeps the row and column sums equal to $1$ but drops the requirement that the entries be $0$ or $1$; Birkhoff's theorem says every such matrix is an average of permutation matrices, which makes the permutation matrices the corners of that set.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Symmetric Matrices`,
    content: `A square matrix is symmetric if it equals its own [transpose](!/linear-algebra/matrix/operations), meaning $a_{ij} = a_{ji}$ for every pair of indices:

@academic[formula_callout:symmetric_matrix_definition|Symmetric Matrix Definition|$$A = A^T$$]@
@academic[formulas_link:/linear-algebra/formulas#symmetric_matrix_definition]@

@academic[fact,id:symmetric-square-only:A symmetric matrix must be square
$A^T = A$ compares two matrices, so both must have the same size. The transpose of an $m \\times n$ matrix is $n \\times m$, so $m = n$.
---
builton: Symmetric matrix | /linear-algebra/definitions#symmetric_matrix
builton: Transpose | /linear-algebra/definitions#transpose
summary: $A^T = A$ needs both sides to have the same size, and $A^T$ of an $m \\times n$ matrix is $n \\times m$.]@

The matrix is determined by its entries on and above the diagonal — everything below is a mirror image.

Symmetric matrices arise constantly in practice. Covariance matrices, Hessians in optimization, adjacency matrices of undirected graphs, and distance matrices are all symmetric.

@academic[fact,id:ata-symmetric:$A^T A$ and $AA^T$ are always symmetric
A symmetric matrix must be square, and $A$ may have any shape, so a symmetric result looks unlikely. The transpose of a product reverses the order: $(A^T A)^T = A^T (A^T)^T = A^T A$. The same computation works for $AA^T$.
---
builton: Symmetric matrix | /linear-algebra/definitions#symmetric_matrix
builton: Transpose | /linear-algebra/definitions#transpose
similar: A symmetric matrix must be square | #symmetric-square-only
summary: For a matrix $A$ of any shape, $A^T A$ and $AA^T$ equal their own transposes.]@

The spectral properties of real symmetric matrices are exceptionally clean. Every eigenvalue is real — no complex eigenvalues can appear. Eigenvectors corresponding to distinct eigenvalues are automatically orthogonal. And [the spectral theorem guarantees](https://linearalgebranotes.com/eigen/spectral-theorem#definition) that every real symmetric matrix can be diagonalized by an orthogonal matrix: $A = Q D Q^T$ where $Q$ is orthogonal and $D$ is diagonal. This is a much stronger conclusion than ordinary diagonalizability, which requires only an invertible change-of-basis matrix.

A symmetric matrix is called positive definite if $\\mathbf{x}^T A \\mathbf{x} > 0$ for every nonzero vector $\\mathbf{x}$. Positive definiteness is equivalent to all eigenvalues being strictly positive, and it guarantees the existence of the [Cholesky decomposition](!/linear-algebra/decompositions/cholesky) $A = LL^T$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Skew-Symmetric Matrices`,
    content: `A square matrix is skew-symmetric if its transpose equals its negative, meaning $a_{ij} = -a_{ji}$ for all $i, j$:

@academic[formula_callout:skew_symmetric_matrix_definition|Skew-Symmetric Matrix Definition|$$A^T = -A$$]@
@academic[formulas_link:/linear-algebra/formulas#skew-symmetric_matrix_definition]@

@academic[fact,id:skew-zero-diagonal:A skew-symmetric matrix has zeros on its diagonal
The definition says nothing about the diagonal, yet it fixes it. On the diagonal, $A^T = -A$ reads $a_{ii} = -a_{ii}$, so $a_{ii} = 0$.
---
builton: Skew-symmetric matrix | /linear-algebra/definitions#skew_symmetric_matrix
builton: Main diagonal | /linear-algebra/definitions#main_diagonal
similar: Only the zero matrix is both symmetric and skew-symmetric | #sym-and-skew
summary: On the diagonal, $A^T = -A$ reads $a_{ii} = -a_{ii}$, so $a_{ii} = 0$.]@

Every square matrix admits [a unique decomposition into a symmetric part and a skew-symmetric part](https://linearalgebranotes.com/matrices/symmetric-matrix#rule-decomposition):

@academic[formula_callout:symmetric_skew_decomposition|Symmetric Skew Decomposition|$$A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)$$]@
@academic[formulas_link:/linear-algebra/formulas#symmetric_skew_decomposition]@

The first term is symmetric, the second is skew-symmetric, and this splitting is unique.

@academic[fact,id:sym-and-skew:Only the zero matrix is both symmetric and skew-symmetric
$A^T = A$ and $A^T = -A$ give $A = -A$, so $2A = 0$ and $A = 0$.
---
builton: Symmetric matrix | /linear-algebra/definitions#symmetric_matrix
builton: Skew-symmetric matrix | /linear-algebra/definitions#skew_symmetric_matrix
similar: A symmetric matrix must be square | #symmetric-square-only
===
Uniqueness rests on the fact beside this text. If $A = S_1 + K_1 = S_2 + K_2$ with $S_1, S_2$ symmetric and $K_1, K_2$ skew-symmetric, then $S_1 - S_2 = K_2 - K_1$ is both symmetric and skew-symmetric, so it is the zero matrix and the two splittings agree.]@

The eigenvalues of a real skew-symmetric matrix are zero or purely imaginary, and the nonzero ones come in conjugate pairs $\\pm bi$.


For matrices of odd order, the determinant is always zero: $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A)$, and when $n$ is odd, this forces $\\det(A) = 0$. For even order, the determinant can be nonzero.`,
    afterProof: `The smallest even case shows what kind of number comes out: $\\det \\begin{pmatrix} 0 & a \\\\ -a & 0 \\end{pmatrix} = a^2$. A $4 \\times 4$ skew-symmetric matrix is fixed by the six entries above its diagonal, since the diagonal is zero and everything below is a negated mirror image. Expanding its determinant by cofactors gives a polynomial of degree four in those six numbers.

In $\\mathbb{R}^3$, the [cross product](!/linear-algebra/vectors/cross-product) $\\mathbf{a} \\times \\mathbf{b}$ can be written as $[\\mathbf{a}]_\\times \\mathbf{b}$, where $[\\mathbf{a}]_\\times$ is the $3 \\times 3$ skew-symmetric matrix

@academic[formula_callout:cross_product_skew_matrix|Cross Product Skew Matrix|$$[\\mathbf{a}]_\\times = \\begin{pmatrix} 0 & -a_3 & a_2 \\\\ a_3 & 0 & -a_1 \\\\ -a_2 & a_1 & 0 \\end{pmatrix}$$]@
@academic[formulas_link:/linear-algebra/formulas#cross_product_skew_matrix]@

This reformulates the cross product as a matrix-vector multiplication.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Orthogonal Matrices`,
    content: `A square matrix $Q$ is orthogonal if its transpose equals its inverse:

@academic[formula_callout:orthogonal_matrix_definition|Orthogonal Matrix Definition|$$Q^T Q = QQ^T = I \\iff Q^{-1} = Q^T$$]@
@academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_definition]@

This means the columns of $Q$ form an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) set: each column has unit length, and distinct columns are perpendicular. [The same is true of the rows](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-rows).

The determinant of an orthogonal matrix is $\\pm 1$, since $1 = \\det(I) = \\det(Q^T Q) = \\det(Q)^2$:

@academic[formula_callout:orthogonal_matrix_determinant|Orthogonal Matrix Determinant|$$\\det(Q) = \\pm 1$$]@
@academic[formulas_link:/linear-algebra/formulas#orthogonal_matrix_determinant]@`,
    afterProof: `When $\\det(Q) = +1$, the matrix is a rotation. When $\\det(Q) = -1$, it involves a reflection.

@academic[fact,id:orthogonal-preserves-length:An orthogonal matrix never changes the length of a vector
Multiplying by a matrix usually stretches some vectors and shrinks others. With $Q^T Q = I$ the squared length survives: $\\|Q\\mathbf{x}\\|^2 = (Q\\mathbf{x})^T(Q\\mathbf{x}) = \\mathbf{x}^T Q^T Q\\,\\mathbf{x} = \\mathbf{x}^T\\mathbf{x} = \\|\\mathbf{x}\\|^2$.
---
builton: Orthogonal matrix | /linear-algebra/definitions#orthogonal_matrix
builton: Transpose | /linear-algebra/definitions#transpose
summary: $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$ for every vector $\\mathbf{x}$.
===
Orthogonal matrices also preserve dot products ($Q\\mathbf{x} \\cdot Q\\mathbf{y} = \\mathbf{x} \\cdot \\mathbf{y}$) and therefore angles between vectors. A transformation that preserves all distances and angles is called an isometry, and [the orthogonal matrices are precisely the linear isometries](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-length-converse).]@

@academic[pitfall,aside:true,width:35%:Orthogonal columns without unit length
Taking $Q^T$ as the inverse of $Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, whose columns are perpendicular but of length $\\sqrt{2}$, gives $Q^T Q = 2I$, not $I$. Here $Q^{-1} = \\frac{1}{2}Q^T$; dividing $Q$ by $\\sqrt{2}$ makes it orthogonal.
[Read more](!#pitfall-orthogonal-columns-without-unit-length)]@

Common examples include rotation matrices in $\\mathbb{R}^2$ and $\\mathbb{R}^3$, reflection matrices across any line or plane through the origin, and permutation matrices that reorder coordinates. The inverse of an orthogonal matrix is its transpose — making it the cheapest matrix inverse to compute.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Nilpotent and Idempotent Matrices`,
    content: `A square matrix $A$ is nilpotent if some positive power of it equals the zero matrix:

@academic[formula_callout:nilpotent_matrix_definition|Nilpotent Matrix Definition|$$A^k = O \\text{ for some integer } k \\geq 1$$]@
@academic[formulas_link:/linear-algebra/formulas#nilpotent_matrix_definition]@

The smallest such $k$ is called the index of nilpotency.


@academic[fact,id:nilpotent-eigenvalues-zero:Every eigenvalue of a nilpotent matrix is zero
A nonzero matrix is expected to have some nonzero eigenvalue. If $A\\mathbf{x} = \\lambda\\mathbf{x}$ with $\\mathbf{x} \\neq \\mathbf{0}$, then $A^k\\mathbf{x} = \\lambda^k\\mathbf{x}$, and $A^k = O$ forces $\\lambda^k = 0$, so $\\lambda = 0$. With all eigenvalues zero, the determinant and the trace are zero as well.
---
builton: Nilpotent matrix | /linear-algebra/definitions#nilpotent_matrix
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
similar: The eigenvalues of an involutory matrix are $+1$ or $-1$ | #involutory-eigenvalues
summary: $A^k = O$ leaves $0$ as the only possible eigenvalue.
===
The examples that come to mind first are [strictly upper triangular](https://linearalgebranotes.com/matrices/triangular-matrix#rule-nilpotent), with zeros on and below the diagonal. Each multiplication by such a matrix pushes the nonzero entries at least one diagonal further up and to the right, so after at most $n$ steps nothing is left. Seen this way, nilpotency looks like one more pattern of zeros, like the diagonal and triangular conditions earlier on this page, with the zeros spreading a little further at every power.]@

Nilpotent matrices have a useful algebraic consequence: the matrix $I - A$ is always invertible, with inverse given by a finite geometric series:

@academic[formula_callout:neumann_series_nilpotent|Neumann Series Nilpotent|$$A^k = O \\implies (I - A)^{-1} = I + A + A^2 + \\cdots + A^{k-1}$$]@
@academic[formulas_link:/linear-algebra/formulas#neumann_series_nilpotent]@

The series terminates because $A^k = O$, so there is no convergence issue.

A square matrix $A$ is idempotent if applying the transformation twice is the same as applying it once:

@academic[formula_callout:idempotent_matrix_definition|Idempotent Matrix Definition|$$A^2 = A$$]@
@academic[formulas_link:/linear-algebra/formulas#idempotent_matrix_definition]@

The eigenvalues of an idempotent matrix can only be $0$ or $1$, since $\\lambda^2 = \\lambda$ implies $\\lambda = 0$ or $\\lambda = 1$. A striking identity links the rank and the trace:

@academic[formula_callout:idempotent_rank_trace|Idempotent Rank Trace|$$A^2 = A \\implies \\text{rank}(A) = \\text{tr}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#idempotent_rank_trace]@

because the trace counts the eigenvalues equal to $1$, which is the dimension of the image.

Geometrically, idempotent matrices are [projections](!/linear-algebra/orthogonality/projections). They project $\\mathbb{R}^n$ onto the column space of $A$ along the null space. If $A$ is also symmetric, the projection is orthogonal.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Involutory Matrices`,
    content: `A square matrix is involutory if applying it twice yields the identity — it is its own inverse:

@academic[formula_callout:involutory_matrix_definition|Involutory Matrix Definition|$$A^2 = I$$]@
@academic[formulas_link:/linear-algebra/formulas#involutory_matrix_definition]@

@academic[fact,id:involutory-eigenvalues:The eigenvalues of an involutory matrix are $+1$ or $-1$
An involutory matrix can have any size and many different entries, so a list of only two possible eigenvalues is unexpected. If $A\\mathbf{x} = \\lambda\\mathbf{x}$ with $\\mathbf{x} \\neq \\mathbf{0}$, then $\\mathbf{x} = A^2\\mathbf{x} = \\lambda^2\\mathbf{x}$, so $\\lambda^2 = 1$.
---
builton: Involutory matrix | /linear-algebra/definitions#involutory_matrix
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
similar: Every eigenvalue of a nilpotent matrix is zero | #nilpotent-eigenvalues-zero
summary: $A^2 = I$ gives $\\lambda^2 = 1$ for every eigenvalue.
===
Reflections are the prototypical example: reflecting twice across the same line or plane returns every vector to its starting point. This is the third of the power conditions, and it constrains the spectrum the same way the other two do — by handing the eigenvalues a polynomial equation they cannot escape.]@

The matrix $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ is involutory — it swaps the two coordinates and swapping twice restores the original. It is also a [permutation matrix](!/linear-algebra/matrix/types#12), which is worth noting because the two conditions are independent: this matrix satisfies both, but most permutation matrices are not involutory and most involutory matrices are not permutations.

@academic[pitfall,aside:true,width:35%:Expecting only ±I to square to I
Factoring $A^2 - I = (A - I)(A + I) = O$ and setting a factor to zero gives only $A = \\pm I$. But $A = \\text{diag}(1, -1)$ also squares to $I$, with $A - I = \\text{diag}(0, -2)$ and $A + I = \\text{diag}(2, 0)$ both nonzero.
[Read more](!#pitfall-expecting-only-i-to-square-to-i)]@

More generally, any matrix of the form $2P - I$, where $P$ is idempotent, is involutory. Expanding gives $(2P - I)^2 = 4P^2 - 4P + I = 4P - 4P + I = I$, using $P^2 = P$. Geometrically this converts a projection into the reflection across the same subspace: instead of landing on the subspace, the vector travels the same distance again and comes out the other side.

The converse holds as well. If $A^2 = I$, then $P = \\frac{1}{2}(A + I)$ satisfies $P^2 = \\frac{1}{4}(A^2 + 2A + I) = \\frac{1}{4}(2A + 2I) = P$, so $P$ is idempotent and $A = 2P - I$. Every involutory matrix arises in this way, from the projection onto the subspace it leaves fixed.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Singular and Nonsingular Matrices`,
    content: `The classification of a square matrix as singular or nonsingular is not a structural pattern like symmetry or triangularity — it is a behavioral property that depends on the values of the entries.

A singular matrix is one with zero determinant — equivalently, less than full rank:

@academic[formula_callout:singular_matrix_definition|Singular Matrix Definition|$$A \\text{ singular} \\iff \\det(A) = 0 \\iff \\text{rank}(A) < n$$]@
@academic[formulas_link:/linear-algebra/formulas#singular_matrix_definition]@

Its columns are [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), and the system $Ax = \\mathbf{b}$ fails to have a unique solution for every $\\mathbf{b}$. As a transformation, a singular matrix collapses at least one dimension — its image is a proper subspace of $\\mathbb{R}^n$.

A nonsingular (invertible) matrix has nonzero determinant, full rank, and linearly independent columns and rows. The system $Ax = \\mathbf{b}$ has exactly one solution for every right-hand side, and the [inverse](!/linear-algebra/matrix/inverse) $A^{-1}$ exists.

Any matrix type can be singular or nonsingular depending on its entries. A diagonal matrix is singular if any diagonal entry is zero. A triangular matrix is singular if any diagonal entry is zero. An orthogonal matrix is never singular, since its determinant is $\\pm 1$. A nilpotent matrix is always singular, since all its eigenvalues are zero.

A zero row or a zero column rules out invertibility immediately.

`,
    contentPitfall: `

@academic[pitfall,aside:true,width:35%:Judging invertibility from the diagonal
Calling $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ nonsingular because no diagonal entry is zero misses $\\det = 1 \\cdot 4 - 2 \\cdot 2 = 0$. The diagonal test holds only for diagonal and triangular matrices; this one is singular, its second column twice the first.
[Read more](!#pitfall-judging-invertibility-from-the-diagonal)]@`,
    afterCases: `Most matrices met in practice have no special pattern at all. For them, deciding whether the matrix is singular takes a computation: evaluating the determinant, [finding the rank by row reduction](https://calculatematrix.com/matrix-calculators/matrix-rank#formula), or spotting a dependence among the columns. Which of the three is quickest depends on the size of the matrix and on how its entries are related.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary of Matrix Types`,
    content: `The defining property of each type, together with its most important consequence, can be collected for quick reference.

Four types are defined by where the zeros sit. The identity matrix ($I_{ij} = \\delta_{ij}$) is the multiplicative identity. Diagonal matrices (off-diagonal entries all zero) have trivially simple powers, products, and inverses. Permutation matrices (one $1$ per row and column) reorder coordinates and are always orthogonal. Upper and lower triangular matrices (zeros below or above the diagonal) have eigenvalues visible on the diagonal.

Three are defined by a relation to the transpose. Symmetric matrices ($A = A^T$) have real eigenvalues and orthogonal eigenvectors. Skew-symmetric matrices ($A = -A^T$) have zero diagonal and purely imaginary eigenvalues. Orthogonal matrices ($Q^T = Q^{-1}$) preserve lengths and angles.

Three are defined by a power condition. Nilpotent matrices ($A^k = O$) have all eigenvalues zero. Idempotent matrices ($A^2 = A$) are projections with $\\text{rank} = \\text{tr}$. Involutory matrices ($A^2 = I$) are their own inverse.

These categories are not mutually exclusive, and the three axes cut across each other freely. The identity matrix is diagonal, symmetric, orthogonal, triangular, idempotent, involutory, and a permutation simultaneously. A $1 \\times 1$ zero matrix is diagonal, symmetric, skew-symmetric, triangular, nilpotent, and singular. Permutation matrices are all orthogonal, but only the ones built from disjoint swaps are involutory. [Recognizing which types a given matrix belongs to](https://calculatematrix.com/matrix-calculators/matrix-properties#algorithm) is often the fastest route to understanding its behavior.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj13: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when the matrix types on this page are put to use. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reads a matrix type too loosely. A permutation matrix is its own inverse only when it is symmetric, an orthogonal matrix needs columns of length $1$ as well as perpendicular ones, $A^2 = I$ has solutions other than $\\pm I$, such as reflections, and the diagonal test for invertibility applies only to triangular matrices. Computing $P^T$ or $Q^TQ$, or testing a reflection, catches each slip.`,
    link: ``,
  },
}


const introContent = {
    id: "intro",
  title: `Special Forms and Their Properties`,
  content: `Certain matrices satisfy a condition strong enough to determine their behavior in advance. The conditions fall into three kinds: a prescribed pattern of zeros, a relation to the transpose, or an equation in the powers of the matrix. Which kind a type belongs to predicts what can be said about its determinant, its eigenvalues, and its inverse — so the grouping is a tool rather than a filing scheme. Recognizing the pattern often turns a difficult computation into a straightforward one and settles which theorems apply.

For step-by-step results on your own numbers, use the [matrix properties](https://calculatematrix.com/matrix-calculators/matrix-properties) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-11-01: the FAQ was not shown on the live page (only in the
// commented archive) while schemas.faq still sent it as FAQ data. Section
// added after Common Pitfalls and the FAQ data line removed, as on every other
// lesson page. Cut six questions that restate h2s (symmetric, diagonal,
// orthogonal, singular vs nonsingular, nilpotent and idempotent, permutation);
// kept the elementary-matrix question. Added: permutation inverse and nilpotent
// with no zero entry (pitfall and fact box), square roots of I beyond ±I and
// the diagonal test (pitfalls), odd-order skew-symmetric determinant (text).
const faqQuestions = {
  obj1: {
    question: "Is a permutation matrix an elementary matrix?",
    answer: "Only when it swaps exactly two rows. Row-swap elementary matrices are permutation matrices, but a general permutation matrix is a product of several of them rather than a single elementary matrix. The other two kinds of elementary matrix — scaling a row and adding a multiple of one row to another — are not permutation matrices, because they change entry values instead of only moving entries.",
    sectionId: "12"
  },
  obj2: {
    question: "Is a permutation matrix its own inverse?",
    answer: "Only when it swaps two rows and leaves the rest alone. The inverse of every permutation matrix is its transpose, $P^{-1} = P^{T}$, which undoes the reordering. For the cycle $P$ with rows $(0, 1, 0)$, $(0, 0, 1)$, $(1, 0, 0)$, the product $P \\cdot P$ is not $I$; it takes three applications to return every row to its place, and $P^{T}$ equals $P^2$.",
    sectionId: "12"
  },
  obj3: {
    question: "Can a matrix square to zero if none of its entries is zero?",
    answer: "Yes. The matrix with rows $(1, 1)$ and $(-1, -1)$ has no zero entry, yet its square is the zero matrix. Both columns lie on the line through $(1, -1)$, and that line is exactly what the matrix sends to $\\mathbf{0}$, so a second application wipes out everything. Being nilpotent says nothing about the entries; it shows in the eigenvalues, which are all $0$.",
    sectionId: "8"
  },
  obj4: {
    question: "Are $I$ and $-I$ the only matrices whose square is $I$?",
    answer: "No. From $A^2 - I = (A - I)(A + I) = O$ it does not follow that a factor is zero, because matrices can multiply to $O$ without either being $O$. The diagonal matrix with entries $1$ and $-1$ squares to $I$, and so does every reflection and every permutation matrix that swaps pairs of rows. Such matrices are called involutory.",
    sectionId: "9"
  },
  obj5: {
    question: "Is a matrix invertible if no diagonal entry is zero?",
    answer: "Not in general. The matrix with rows $(1, 2)$ and $(2, 4)$ has diagonal entries $1$ and $4$, yet $\\det = 1 \\cdot 4 - 2 \\cdot 2 = 0$, so it is singular: its second column is twice the first. The diagonal test works only for diagonal and triangular matrices, whose determinant is the product of the diagonal entries.",
    sectionId: "10"
  },
  obj6: {
    question: "Why is the determinant of an odd-size skew-symmetric matrix zero?",
    answer: "Because $A^{T} = -A$ gives $\\det(A) = \\det(A^{T}) = \\det(-A) = (-1)^n \\det(A)$. When $n$ is odd, $(-1)^n = -1$, so $\\det(A) = -\\det(A)$ and the determinant must be $0$. For even sizes it can be nonzero: the $2 \\times 2$ matrix with rows $(0, 1)$ and $(-1, 0)$ has determinant $1$.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Types of Matrices",
    "description": "Learn about matrix types — diagonal, permutation, symmetric, orthogonal, triangular, nilpotent, idempotent, and involutory matrices, grouped by what defines them: a pattern of zeros, a transpose condition, or a power condition.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix/types",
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
      "name": "Types of Matrices"
    },
    "teaches": [
      "Diagonal, identity, permutation, and triangular matrix structures",
      "Permutation matrices, their determinant sign, and PA = LU pivoting",
      "Symmetric and skew-symmetric matrix properties",
      "Orthogonal matrices and length preservation",
      "Nilpotent and idempotent matrices as algebraic types",
      "Involutory matrices and their relation to projections",
      "Singular versus nonsingular classification"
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
        "name": "Matrices",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Types of Matrices",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix/types"
      }
    ]
  },

  faq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": Object.keys(faqQuestions).map(key => ({
      "@type": "Question",
      "name": faqQuestions[key].question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faqQuestions[key].answer
      }
    }))
  }
}

  // Demonstration units (Operation A, 2026-09-13), lost when the page was rewritten and
  // re-planted 2026-09-28 from the archive above; diagonal and skewSymmetric added by the
  // illustration pass from the same tool.
  const conceptIntroFigures = {
    shapeTable: ciShapeTable,
  };

  const demoUnits = {
    identity: demoUnitFrame({
      svg: matrixTypesDiagrams.identity,
      caption: 'The identity, generated at this size',
      text: 'Ones the whole length of the diagonal, zeros everywhere else. Multiplying by this matrix leaves any compatible matrix untouched, and the picture shows why: each row of the identity selects exactly one row of whatever it meets and ignores the rest. Generate it at other sizes, alongside every other type on this page, on the',
      href: '/linear-algebra/visual-tools/matrix-types',
      linkText: 'matrix type generator',
    }),
    diagonal: demoUnitFrame({
      svg: matrixTypesDiagrams.diagonal,
      caption: 'Diagonal: only the diagonal is free',
      text: 'Every entry off the diagonal is zero, so the whole matrix is described by the n numbers running down it. That is why products, powers and inverses of diagonal matrices reduce to arithmetic on those numbers one at a time. Set the diagonal entries yourself on the',
      href: '/linear-algebra/visual-tools/matrix-types',
      linkText: 'matrix type generator',
    }),
    triangular: demoUnitFrame({
      svg: matrixTypesDiagrams.upperTriangular,
      caption: 'Upper triangular: everything below the diagonal is zero',
      text: 'The zeros form a solid block beneath the diagonal, which is what makes this shape so cheap to work with: the determinant is just the diagonal product, and a system in this form can be solved by substituting upwards with no elimination left to do. Flip to the lower form and compare on the',
      href: '/linear-algebra/visual-tools/matrix-types',
      linkText: 'matrix type generator',
    }),
    symmetric: demoUnitFrame({
      svg: matrixTypesDiagrams.symmetric,
      caption: 'Symmetric: entries mirrored across the diagonal',
      text: 'Each entry above the diagonal is matched by an equal entry below it, so the matrix is unchanged by reflection in that line &#8212; it equals its own transpose. This is the shape that guarantees real eigenvalues and an orthogonal set of eigenvectors later on. Compare it with the skew-symmetric case, where the mirrored entries carry opposite signs, on the',
      href: '/linear-algebra/visual-tools/matrix-types',
      linkText: 'matrix type generator',
    }),
    skewSymmetric: demoUnitFrame({
      svg: matrixTypesDiagrams.skewSymmetric,
      caption: 'Skew-symmetric: mirrored entries, opposite signs',
      text: 'Each entry above the diagonal is matched below it by its negative, and the diagonal itself is all zeros &#8212; an entry that must equal its own negative has nowhere else to go. Pair colours mark which entries mirror each other. Switch between symmetric and skew-symmetric on the',
      href: '/linear-algebra/visual-tools/matrix-types',
      linkText: 'matrix type generator',
    }),
  };

  const permNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Where permutation matrices live',
    preface: 'Permutation matrices sit inside a chain of matrix classes: a few are elementary row swaps, all of them are orthogonal, and every orthogonal matrix is invertible.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Inverting is free',
    conclusion: 'Because permutation matrices are orthogonal, $P^{-1} = P^T$: undoing a permutation means transposing it.',
    levels: [
      { id: 'swap', symbol: 'E', name: '[Row-swap elementary](!/linear-algebra/linear-systems/gaussian-elimination)', note: 'swaps a single pair of rows' },
      { id: 'perm', symbol: 'P', name: 'Permutation', adds: 'any reordering', note: 'one 1 in each row and column', example: 'n! of them' },
      { id: 'orth', symbol: 'Q', name: '[Orthogonal](!/linear-algebra/matrix/types)', note: '$Q^{-1} = Q^T$' },
      { id: 'inv', symbol: 'A', name: '[Invertible](!/linear-algebra/matrix/inverse)', note: '$A^{-1}$ exists' },
    ],
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj13 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'inverting-a-permutation-matrix-by-itself', name: `Inverting a permutation matrix by itself`, errorAt: 0,
        what: `A row swap undoes itself, so the inverse of every permutation matrix is taken to be the matrix itself. That holds only for permutations built from disjoint swaps; a cycle of three positions is not undone by repeating it.`,
        wrong: [`With $P = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 1 & 0 & 0 \\end{pmatrix}$ from the permutation section, take $P^{-1} = P$. Then
$$P \\cdot P = \\begin{pmatrix} 0 & 0 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix} \\neq I$$`],
        right: [`The inverse is the transpose.`, `$$P^{-1} = P^{\\mathsf{T}}$$
$$= \\begin{pmatrix} 0 & 0 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix},$$
$$P P^{\\mathsf{T}} = I$$`, `Applying the cycle twice moves every coordinate two steps along it, which is the same as one step back, so here $P^2 = P^{-1}$ and $P^3 = I$.`],
        why: `The first permutation matrices most learners meet are single swaps such as $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, which are their own inverses, and the property is carried over to all of them.`,
        check: `Since $P^{-1} = P^{\\mathsf{T}}$, a permutation matrix is its own inverse exactly when it is symmetric. The $P$ above is not symmetric, so $P^{-1} \\neq P$.` },
      { id: 'orthogonal-columns-without-unit-length', name: `Orthogonal columns without unit length`, errorAt: 0,
        what: `A matrix whose columns are perpendicular is called orthogonal, and its transpose is used as its inverse. The definition asks for more: the columns must be orthonormal, perpendicular and each of length $1$.`,
        wrong: [`The columns $(1, 1)$ and $(1, -1)$ of $Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ have dot product $0$, so take $Q^{-1} = Q^T$. But
$$Q^T Q = \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix} = 2I \\neq I$$`],
        right: [`Each column has length $\\sqrt{2}$, and $Q^T Q = 2I$ gives
$$Q^{-1} = \\tfrac{1}{2}Q^T = \\begin{pmatrix} 1/2 & 1/2 \\\\ 1/2 & -1/2 \\end{pmatrix}$$`, `Dividing by $\\sqrt{2}$ gives the orthogonal matrix $\\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, whose inverse really is its transpose.`],
        why: `The name says orthogonal, and the unit-length half of the condition is not in the name.`,
        check: `Compute $Q^T Q$. Its off-diagonal entries test perpendicularity and its diagonal entries are the squared column lengths, which must all be $1$. The determinant is a second test: here $\\det(Q) = -2$, not $\\pm 1$.` },
      { id: 'expecting-only-i-to-square-to-i', name: `Expecting only ±I to square to I`, errorAt: 1,
        what: `The equation $A^2 = I$ is solved like $x^2 = 1$: factor it as $(A - I)(A + I) = O$ and conclude that one factor is zero. For matrices that step fails, because two nonzero matrices can multiply to $O$.`,
        wrong: [`$$A^2 = I$$`, `$$\\implies (A - I)(A + I) = O$$`, `$$\\implies A = I \\text{ or } A = -I$$`],
        right: [`$$A^2 = I$$`, `$A = \\text{diag}(1, -1)$ is neither, yet
$$A^2 = \\text{diag}(1, 1) = I,$$
$$(A - I)(A + I)$$
$$= \\text{diag}(0, -2)\\,\\text{diag}(2, 0) = O$$`, `The swap $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ and every matrix $2P - I$ with $P$ idempotent are further solutions.`],
        why: `For numbers, a product is zero only when a factor is zero, and that rule is used without noticing.`,
        check: `Test a reflection. $\\text{diag}(1, -1)$ reflects the plane across the $x$-axis, and reflecting twice returns every vector, so it must satisfy $A^2 = I$.` },
      { id: 'judging-invertibility-from-the-diagonal', name: `Judging invertibility from the diagonal`, errorAt: 0,
        what: `The diagonal test from the diagonal and triangular sections is applied to a matrix with no such pattern: no zero on the diagonal is read as nonsingular, or a zero on the diagonal as singular.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ has diagonal entries $1$ and $4$, neither zero, so it is declared nonsingular.`],
        right: [`$$\\det(A) = 1 \\cdot 4 - 2 \\cdot 2 = 0$$`, `The second column is twice the first, the rank is $1$, and $A$ is singular. The test fails the other way too: $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ has only zeros on its diagonal, but its determinant is $-1$ and it is invertible.`],
        why: `For diagonal and triangular matrices the determinant is the product of the diagonal entries, and those are the first cases learned.`,
        check: `Before reading anything off the diagonal, confirm that every entry below it, or every entry above it, is zero. Otherwise compute the determinant or row reduce.` },
    ],
  };

  // ProofSteps 2026-11-08: "Odd skew-symmetric matrices are singular" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'For odd $n$, a skew-symmetric $A$ has $\\det(A) = 0$' },
    steps: [
      { math: '$\\det(A) = \\det(A^T)$', tag: 'transpose', why: 'Transposing does not change the determinant' },
      { math: '$= \\det(-A)$', tag: 'skew', why: '$A^T = -A$' },
      { math: '$= (-1)^n \\det(A)$', tag: 'key step', key: true, why: 'Each of the $n$ rows is multiplied by $-1$' },
    ],
    conclusion: { text: '$\\det(A) = 0$', say: 'When $n$ is odd, $\\det(A) = -\\det(A)$, which forces $\\det(A) = 0$.' },
  };

  // ProofSteps 2026-11-08: "Determinant of an orthogonal matrix" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\det(Q) = \\pm 1$' },
    steps: [
      { math: '$1 = \\det(I)$', tag: 'identity', why: 'The identity matrix has determinant $1$' },
      { math: '$= \\det(Q^T Q)$', tag: 'orthogonal', why: '$Q^T Q = I$' },
      { math: '$= \\det(Q)^2$', tag: 'key step', key: true, why: 'The determinant of a product is the product of the determinants, and $\\det(Q^T) = \\det(Q)$' },
    ],
    conclusion: { text: '$\\det(Q) = \\pm 1$' },
  };

  // SpecialCases 2026-11-09: "Types that settle singularity" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$A \\text{ singular} \\iff \\det(A) = 0 \\iff \\text{rank}(A) < n$' },
    cases: [
      { when: 'diagonal', tag: 'check the diagonal', rule: 'singular if any diagonal entry is zero',
        why: 'The determinant is the product of the diagonal entries.',
        more: '$\\det(D) = d_1 d_2 \\cdots d_n$' },
      { when: 'triangular', tag: 'check the diagonal', rule: 'singular if any diagonal entry is zero',
        why: 'The determinant is the product of the diagonal entries.',
        more: '$\\det(T) = \\prod_{i=1}^{n} t_{ii}$' },
      { when: 'orthogonal', tag: 'never singular', rule: '$\\det(Q) = \\pm 1$',
        why: 'Its determinant is $\\pm 1$, never zero.',
        more: '$1 = \\det(I) = \\det(Q^T Q) = \\det(Q)^2$' },
      { when: 'nilpotent', tag: 'always singular', tone: 'warn', rule: 'singular',
        why: 'All its eigenvalues are zero.',
        more: 'Every eigenvalue of a nilpotent matrix is zero, which forces the determinant to vanish.' },
    ],
  };

return {
  props: {
    pageVideos,
    pageFacts,
    pageRules,
    pageTheorems,
    specialCasesData,
    proofStepsData2,
    proofStepsData,
    pitfallData,
    permNest,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj8Table,
    obj12Table,
    matrixTypeProfiles,
    faqQuestions,
    schemas,
    seoData: {
      title: "Types of Matrices: Properties & Examples | Learn Math Class",
      description: "Learn about matrix types — diagonal, permutation, symmetric, orthogonal, triangular, nilpotent, idempotent, and involutory matrices, grouped by what defines them: a pattern of zeros, a transpose condition, or a power condition.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix/types",
      name: "Types of Matrices"
    },
  }
}

}


// Picture components the theorem tabs of this page may use.
const THEOREM_COMPONENTS = { DiagonalScaling, ZeroLineSingular, MatrixSteps }

export default function MatrixTypesPage({ pageVideos, pageFacts, pageRules, pageTheorems, specialCasesData, proofStepsData2, proofStepsData, pitfallData,permNest, demoUnits, seoData, sectionsContent, introContent, obj8Table, obj12Table, matrixTypeProfiles, faqQuestions, schemas, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Some things can be asked of any number: square it, ask whether it has an inverse. Ask the same of a matrix.`,
        content: [
          `For a $2 \\times 2$ matrix, $A \\cdot A$ and the determinant are routine. Try them on a matrix with two rows and three columns.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `With 2 rows and 3 columns, A · A cannot even be formed.`,
        content: [
          ciTable('shapeTable'),
          `A product $A \\cdot B$ needs as many columns in $A$ as rows in $B$. For $A \\cdot A$ that means as many columns as rows, and a $2 \\times 3$ matrix has $3$ columns but only $2$ rows.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Every operation that fails in the first row needs the same number of rows and columns.`,
        content: [
          `Only square matrices have a [determinant](!/linear-algebra/determinants). Only square matrices can be [invertible](!/linear-algebra/matrix/inverse). Only square matrices have [eigenvalues](!/linear-algebra/eigen) and a [trace](!/linear-algebra/matrix/trace). Powers $A^k$ are defined only when $A$ is square, since the product $A \\cdot A$ requires the number of columns to equal the number of rows. Every type discussed on this page is a square matrix with additional structure imposed on top.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [square matrix](!/linear-algebra/definitions#square_matrix) is a matrix with as many rows as columns; an $n \\times n$ matrix has order $n$.`,
        formula: [
          `A matrix with equal numbers of rows and columns — $n$ rows and $n$ columns — is called square, and is said to have order $n$. Square matrices occupy a privileged position in linear algebra because several fundamental concepts are defined exclusively for them.`,
        ],
        footer: `So $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ is square of order $2$, with determinant $1 \\cdot 4 - 2 \\cdot 3 = -2$, while a $2 \\times 3$ matrix has no determinant at all.`,
      },
      {
        id: 'kind',
        lead: `Square is the starting condition: each type that follows adds one more condition on the entries.`,
        content: [
          `The first of them, the [identity matrix](!/linear-algebra/matrix/types#2), comes next. All eleven are compared side by side in the [summary of matrix types](!/linear-algebra/matrix/types#11).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Being square does not make a matrix invertible.`,
        content: [
          `$\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ is square, yet its determinant is $1 \\cdot 4 - 2 \\cdot 2 = 0$ and it has no inverse. Square is needed for an inverse but does not guarantee one; the split is set out in [singular and nonsingular matrices](!/linear-algebra/matrix/types#10).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the identity, diagonal, triangular, permutation, symmetric, skew-symmetric, orthogonal, nilpotent and idempotent, involutory, and singular and nonsingular matrices, a summary, and common pitfalls.`,
      },
    ],
  }

  // Landing block for the triangular matrix post (app/api/db/post-landings/linear-algebra.landings.json).
  const triangularMatrixWidget = (
    <MediaWidget
      key={'what-is-a-triangular-matrix'}
      id="what-is-a-triangular-matrix"
      layout="compact"
      title="What is a triangular matrix? The short video"
      media={pageVideos['triangular-matrix-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'What the zeros are good for', content: 'In a system $U\\mathbf{x} = \\mathbf{b}$ with an upper triangular $U$ and no zeros on its diagonal, the last equation has only one unknown. Solve it, put the value into the equation above, and go up one row at a time. With $n$ unknowns this takes $n^2$ operations: one million for $n = 1000$. For a full matrix, elimination needs about $\\frac{2}{3}n^3$ operations, which is about $667$ million.' },
        { style: 'try', content: 'Take $U = \\begin{pmatrix} 2 & 5 & 1 \\\\ 0 & 0 & 3 \\\\ 0 & 0 & 4 \\end{pmatrix}$. Is it upper triangular? Is it invertible?', answer: 'It is upper triangular: only the entries below the main diagonal must be zero, and a zero on the diagonal is allowed. It is not invertible: its determinant is $2 \\cdot 0 \\cdot 4 = 0$.' },
      ]}
      links={{ related: [
        { url: '/linear-algebra/linear-systems/gaussian-elimination', label: 'How elimination makes a matrix triangular', kicker: 'Lesson' },
        { url: '/linear-algebra/visual-tools/lu-decomposition', label: 'Split a matrix into two triangular ones', kicker: 'Tool' },
      ] }}
    />
  )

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
          <div key={'unit-identity'} dangerouslySetInnerHTML={{ __html: demoUnits.identity }} />,
          `Every notion of an inverse on this site is stated against this matrix: to invert something is to get back here.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-diagonal-scales-rows-columns'} id="diagonal-scales-rows-columns" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentPowers,
          <div key={'unit-diagonal'} dangerouslySetInnerHTML={{ __html: demoUnits.diagonal }} />,
          `A diagonal matrix acts on each coordinate separately, stretching it by its own diagonal entry and leaving the others alone.`,
        ]
    },
    {
        id:'scalar-matrices',
        title:sectionsContent.objScalar.title,
        link:sectionsContent.objScalar.link,
        content:[
          sectionsContent.objScalar.content,
          <Theorem key={'thm-commutes-with-all-iff-scalar'} id="commutes-with-all-iff-scalar" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.objScalar.contentConsequently,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          triangularMatrixWidget,
          sectionsContent.obj4.content,
          <div key={'unit-triangular'} dangerouslySetInnerHTML={{ __html: demoUnits.triangular }} />,
          `Elimination is, in these terms, the business of turning an arbitrary matrix into this shape.`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-types-permutation-matrices-matrix'}
            id="types-permutation-matrices-matrix"
            title="Permutation Matrices"
            source="/linear-algebra/matrix/types"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          `Reading the table downward shows why the determinant is called the sign of the permutation rather than a separate quantity to compute. Each transposition is one row swap, one row swap flips the sign, and the parity of the swap count is the same however the permutation is decomposed.`,
          <DiagramFrameV2
            key={'obj12-diagram'}
            id="permutation-matrix-nesting"
            title="Where permutation matrices live"
            source="/linear-algebra/matrix/types"
          >
            <NestedContainment data={permNest} />
          </DiagramFrameV2>,
          `@academic[punchline:A permutation matrix only moves entries, so its inverse, determinant, trace and eigenvalues are all read off the permutation.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-symmetric'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetric }} />,
          `Symmetry is the strongest structural gift a square matrix can have, and the spectral results later in the section are its payoff.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'proof-steps-skew-symmetric-odd-determinant-proof'}
            id="skew-symmetric-odd-determinant-proof"
            title="Odd skew-symmetric matrices are singular"
            source="/linear-algebra/matrix/types"
            related={false}
            before={"The chain above, one equality per line."}
            after={"Only the parity of $n$ enters, through the factor $(-1)^n$ in the last line."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
          <div key={'unit-skewSymmetric'} dangerouslySetInnerHTML={{ __html: demoUnits.skewSymmetric }} />,
          `Adding a symmetric and a skew-symmetric matrix can produce any square matrix, which is why the two types are studied as a pair.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'proof-steps-orthogonal-matrix-determinant-proof'}
            id="orthogonal-matrix-determinant-proof"
            title="Determinant of an orthogonal matrix"
            source="/linear-algebra/matrix/types"
            related={false}
            before={"The one-line argument above, split at each equals sign."}
            after={"Orthogonality fixes $\\det(Q)^2$ at $1$; the sign that is left is what separates rotations from reflections."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj7.afterProof,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-types-nilpotent-idempotent-matrices-matrix'}
            id="types-nilpotent-idempotent-matrices-matrix"
            title="Nilpotent and Idempotent Matrices"
            source="/linear-algebra/matrix/types"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          `@academic[punchline:A matrix that is its own inverse is always a projection turned into a reflection: $A = 2P - I$.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-zero-row-not-invertible'} id="zero-row-not-invertible" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentPitfall,
          <DiagramFrame
            key={'special-cases-matrix-type-singularity-special-cases'}
            id="matrix-type-singularity-special-cases"
            title="Types that settle singularity"
            source="/linear-algebra/matrix/types"
            related={false}
            before={"One row per matrix type whose structure settles singularity in advance. Click a row for the determinant fact behind it."}
            after={"In every row the verdict comes from the determinant, read off the structure instead of computed."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj10.afterCases,
          `@academic[punchline:Only a few matrix types settle invertibility in advance; for every other matrix it takes a computation.]@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          `The eleven types below are grouped by what their defining condition constrains: a pattern of zeros, a relation to the transpose, or a power of the matrix. That grouping is not filing — it predicts the columns. Every type defined by a transpose condition has something to say about its eigenvalues being real or imaginary; every type defined by a power condition has integer eigenvalues, because the condition is a polynomial equation the eigenvalues must satisfy.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="matrix-type-profiles"
            title="Eleven types and what each one forces"
            source="/linear-algebra/matrix/types"
          >
            <ObjectTypeProfile data={matrixTypeProfiles} theme="navy" variant="stack" />
          </DiagramFrame>,
          `The power conditions are worth reading as polynomial equations. $A^2 = A$ says every eigenvalue satisfies $\\lambda^2 = \\lambda$, so $\\lambda \\in \\{0, 1\\}$; $A^2 = I$ says $\\lambda^2 = 1$, so $\\lambda = \\pm 1$; $A^k = O$ says $\\lambda^k = 0$, so every eigenvalue is zero. Three types, three constraints, and all of them fall out of substituting an eigenvector into the defining equation.`,
          `Two entries are worth contrasting directly. A nilpotent matrix has every eigenvalue zero and is never diagonalizable unless it is the zero matrix — the eigenvalues say nothing is happening while the matrix plainly does something, which is precisely what a defective matrix looks like. An idempotent matrix also has a constrained spectrum, but it is diagonalizable, and its rank equals its trace. Same kind of condition, opposite structural outcome.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to identify the type of a matrix](!/linear-algebra/matrix/methods/identify-matrix-type) →@`,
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
            id="matrix-type-pitfalls"
            title="Common pitfalls with types of matrices"
            source="/linear-algebra/matrix/types"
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
        title:`Matrix Types FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Types of Matrices</h1>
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
   
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}