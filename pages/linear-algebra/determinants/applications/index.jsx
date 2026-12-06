
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj1 aggregation, obj6 aggregation, obj7 summary capstone)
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
// const keyWords = [
//   "Cramer's rule",
//   "adjugate inverse formula",
//   "cross product determinant",
//   "characteristic polynomial",
//   "Wronskian",
//   "Vandermonde determinant",
//   "solve linear system determinant",
//   "matrix inverse cofactors",
//   "eigenvalue determinant",
//   "function linear independence",
//   "structured determinants",
//   "2x2 inverse formula",
//   "polynomial interpolation determinant",
//   "determinant applications"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj1 — aggregation: Cramer's rule 3×3 worked example, three components side-by-side
// const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Component</th>
//       <th style="${tableHeaders.aggregation}">Column replaced by b in A</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">det(A<sub>i</sub>)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">x<sub>1</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column 1 → b = (5, 0, 3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−23</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">23 / 15</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">x<sub>2</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column 2 → b = (5, 0, 3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1 / 15</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">x<sub>3</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">column 3 → b = (5, 0, 3)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−26</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">26 / 15</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj6 — aggregation: structured-matrix families with closed-form determinant formulas
// const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Family</th>
//       <th style="${tableHeaders.aggregation}">Structure</th>
//       <th style="${tableHeaders.aggregation}">Determinant formula</th>
//       <th style="${tableHeaders.aggregation}">Key property / use</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vandermonde</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry V<sub>ij</sub> = x<sub>i</sub><sup>j−1</sup>; columns are 1, x, x², …, x<sup>n−1</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∏<sub>i &lt; j</sub> (x<sub>j</sub> − x<sub>i</sub>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero iff nodes are distinct → unique polynomial interpolation</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Circulant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each row is a cyclic shift of the first row (c<sub>0</sub>, c<sub>1</sub>, …, c<sub>n−1</sub>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∏<sub>k=0</sub><sup>n−1</sup> p(ω<sup>k</sup>), where p(x) = Σ c<sub>j</sub> x<sup>j</sup> and ω = e<sup>2πi/n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalized by the discrete Fourier transform</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hilbert</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry H<sub>ij</sub> = 1 / (i + j − 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed form involving products of factorials; shrinks rapidly with n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">notoriously ill-conditioned; benchmark for numerical sensitivity</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tridiagonal</td>
//       <td style="padding: 12px 15px; color: #34495e;">nonzero entries only on the main diagonal and the two adjacent diagonals</td>
//       <td style="padding: 12px 15px; color: #34495e;">three-term recurrence D<sub>n</sub> = a<sub>n</sub> D<sub>n−1</sub> − b<sub>n</sub> c<sub>n</sub> D<sub>n−2</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">O(n) computation — much faster than general methods</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — summary capstone: each application at a glance
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Application</th>
//       <th style="${tableHeaders.summary}">What the determinant produces</th>
//       <th style="${tableHeaders.summary}">Key formula</th>
//       <th style="${tableHeaders.summary}">When to reach for it</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cramer&apos;s rule</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each solution component of Ax = b as a ratio of determinants</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small systems; symbolic / sensitivity analysis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Adjugate inverse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit formula for every entry of A<sup>−1</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>−1</sup> = adj(A) / det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2×2 and 3×3 inverses; symbolic work</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cross product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector perpendicular to two given vectors in ℝ³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a × b = det([î ĵ k̂; a; b]) via row-1 expansion</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">recalling the component formula; geometry / physics</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Characteristic polynomial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree-n polynomial whose roots are the eigenvalues</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(λ) = det(A − λI); det(A) = ∏λ<sub>i</sub>, tr(A) = Σλ<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">eigenvalue problems; spectral theory</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Wronskian</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function-valued determinant testing linear independence of functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">W(x) = det of rows f<sub>k</sub>, f<sub>k</sub>′, …, f<sub>k</sub><sup>(n−1)</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fundamental solution sets of linear ODEs</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Structured determinants</td>
//       <td style="padding: 12px 15px; color: #34495e;">closed-form values exploiting matrix structure</td>
//       <td style="padding: 12px 15px; color: #34495e;">Vandermonde: ∏(x<sub>j</sub> − x<sub>i</sub>); circulant via DFT; tridiagonal recurrence</td>
//       <td style="padding: 12px 15px; color: #34495e;">interpolation, signal processing, special matrix families</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Cramer's Rule`,
// //     content: `Given a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ where $A$ is $n \\times n$ with $\\det(A) \\neq 0$, Cramer's rule expresses each component of the solution directly as a ratio of determinants:

// // $$x_i = \\frac{\\det(A_i)}{\\det(A)}$$

// // where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the right-hand side vector $\\mathbf{b}$. Every other column stays in place.

// // ## 2×2 Example

// // For the system

// // $$\\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$$

// // the coefficient determinant is $\\det(A) = 3 \\cdot 5 - 2 \\cdot 1 = 13$. Replacing column $1$ with $\\mathbf{b}$:

// // $$\\det(A_1) = \\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 40 - 14 = 26$$

// // Replacing column $2$ with $\\mathbf{b}$:

// // $$\\det(A_2) = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 21 - 8 = 13$$

// // So $x_1 = 26/13 = 2$ and $x_2 = 13/13 = 1$.

// // ## 3×3 Example

// // $$\\begin{pmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 2 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$$

// // The coefficient determinant is $\\det(A) = 1(0 - 1) - 0 + 2(-1 - 6) = -1 - 14 = -15$. The three modified determinants are:

// // $$\\det(A_1) = \\det\\begin{pmatrix} 5 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 3 & 1 & 0 \\end{pmatrix} = 5(0 - 1) - 0 + 2(0 - 9) = -5 - 18 = -23$$

// // $$\\det(A_2) = \\det\\begin{pmatrix} 1 & 5 & 2 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 0 \\end{pmatrix} = 1(0 - 3) - 5(0 - 2) + 2(-3 - 0) = -3 + 10 - 6 = 1$$

// // $$\\det(A_3) = \\det\\begin{pmatrix} 1 & 0 & 5 \\\\ -1 & 3 & 0 \\\\ 2 & 1 & 3 \\end{pmatrix} = 1(9 - 0) - 0 + 5(-1 - 6) = 9 - 35 = -26$$

// // The solution is $x_1 = -23/(-15) = 23/15$, $x_2 = 1/(-15) = -1/15$, $x_3 = -26/(-15) = 26/15$.

// // ## Theoretical Significance

// // Cramer's rule proves that each solution component is a rational function of the matrix entries and the right-hand side entries. This has consequences in pure algebra and in sensitivity analysis, where it shows how solutions respond to perturbations in the data. As a computational method, however, it requires $n + 1$ determinant evaluations, making it far more expensive than [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) for large systems.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Inverse via the Adjugate`,
// //     content: `The [adjugate identity](!/linear-algebra/determinants/cofactors) $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ immediately gives an explicit formula for the inverse when $\\det(A) \\neq 0$:

// // $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// // Every entry of $A^{-1}$ is expressed as a cofactor of $A$ divided by $\\det(A)$.

// // ## The 2×2 Case

// // For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the [cofactor](!/linear-algebra/determinants/cofactors) matrix is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\operatorname{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. The inverse is

// // $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// // This is the familiar swap-the-diagonal, negate-the-off-diagonal formula that appears in every introductory linear algebra course.

// // ## 3×3 Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$, first compute $\\det(A)$ by expanding along the first row:

// // $$\\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13$$

// // The nine cofactors are:

// // $$C_{11} = +(1 \\cdot 1 - 3 \\cdot 0) = 1, \\quad C_{12} = -(0 \\cdot 1 - 3 \\cdot 2) = 6, \\quad C_{13} = +(0 \\cdot 0 - 1 \\cdot 2) = -2$$

// // $$C_{21} = -(2 \\cdot 1 - 0 \\cdot 0) = -2, \\quad C_{22} = +(1 \\cdot 1 - 0 \\cdot 2) = 1, \\quad C_{23} = -(1 \\cdot 0 - 2 \\cdot 2) = 4$$

// // $$C_{31} = +(2 \\cdot 3 - 0 \\cdot 1) = 6, \\quad C_{32} = -(1 \\cdot 3 - 0 \\cdot 0) = -3, \\quad C_{33} = +(1 \\cdot 1 - 2 \\cdot 0) = 1$$

// // The adjugate is the transpose of the cofactor matrix:

// // $$\\operatorname{adj}(A) = \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$$

// // So $A^{-1} = \\frac{1}{13} \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$.

// // Verification: $A \\cdot A^{-1}$ should produce the identity. The $(1,1)$ entry is $\\frac{1}{13}(1 \\cdot 1 + 2 \\cdot 6 + 0 \\cdot (-2)) = \\frac{13}{13} = 1$. The $(1,2)$ entry is $\\frac{1}{13}(1 \\cdot (-2) + 2 \\cdot 1 + 0 \\cdot 4) = \\frac{0}{13} = 0$. The remaining entries check out similarly.

// // ## Practical Assessment

// // The adjugate formula writes every entry of the inverse as an explicit ratio of cofactors and the determinant. This is valuable for symbolic work — it shows exactly how each entry of $A^{-1}$ depends on the entries of $A$. For numerical computation on matrices larger than $3 \\times 3$, row reduction is vastly more efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Cross Product as a Determinant`,
// //     content: `The [cross product](!/linear-algebra/vectors/cross-product) of two vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$ can be computed as a symbolic $3 \\times 3$ determinant:

// // $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{pmatrix}$$

// // Expanding along the first row using the cofactor formula:

// // $$\\mathbf{a} \\times \\mathbf{b} = \\hat{\\mathbf{i}}(a_2 b_3 - a_3 b_2) - \\hat{\\mathbf{j}}(a_1 b_3 - a_3 b_1) + \\hat{\\mathbf{k}}(a_1 b_2 - a_2 b_1)$$

// // Each component of the resulting vector is a $2 \\times 2$ minor — the sub-determinant obtained by deleting the appropriate row and column from the lower two rows.

// // This is a formal rather than literal use of the determinant. The first row contains basis vectors, not numbers, so the "determinant" is not a scalar but a vector. The cofactor expansion still applies mechanically, and the alternating signs $+, -, +$ produce the correct cross product components.

// // ## Worked Example

// // For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$:

// // $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ 2 & -1 & 3 \\\\ 4 & 0 & -2 \\end{pmatrix}$$

// // $$= \\hat{\\mathbf{i}}((-1)(-2) - (3)(0)) - \\hat{\\mathbf{j}}((2)(-2) - (3)(4)) + \\hat{\\mathbf{k}}((2)(0) - (-1)(4))$$

// // $$= \\hat{\\mathbf{i}}(2) - \\hat{\\mathbf{j}}(-16) + \\hat{\\mathbf{k}}(4) = (2, 16, 4)$$

// // The magnitude is $|\\mathbf{a} \\times \\mathbf{b}| = \\sqrt{4 + 256 + 16} = \\sqrt{276} = 2\\sqrt{69}$. This equals the area of the parallelogram spanned by $\\mathbf{a}$ and $\\mathbf{b}$, connecting the cross product back to the [geometric interpretation](!/linear-algebra/determinants/geometry) of the determinant as an area measure.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Characteristic Polynomial`,
// //     content: `For an $n \\times n$ matrix $A$, the characteristic polynomial is defined as

// // $$p(\\lambda) = \\det(A - \\lambda I)$$

// // This is a polynomial of degree $n$ in the variable $\\lambda$. Its roots are the [eigenvalues](!/linear-algebra/eigen) of $A$ — the scalars $\\lambda$ for which the matrix $A - \\lambda I$ becomes singular.

// // ## 2×2 Example

// // For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$:

// // $$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$$

// // $$p(\\lambda) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$$

// // The eigenvalues are $\\lambda = 2$ and $\\lambda = 5$.

// // ## 3×3 Example

// // For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$:

// // This is upper triangular, so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$. The determinant of a [triangular matrix](!/linear-algebra/determinants/properties) is the product of its diagonal entries:

// // $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// // The eigenvalues are $\\lambda = 1, 2, 3$ — they sit directly on the diagonal, which is always the case for triangular matrices.

// // ## Two Identities

// // Setting $\\lambda = 0$ in the characteristic polynomial gives $p(0) = \\det(A)$, which means the constant term of the characteristic polynomial is the determinant. Since the roots of $p$ are the eigenvalues $\\lambda_1, \\dots, \\lambda_n$, this yields

// // $$\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$$

// // The determinant equals the product of all eigenvalues, counted with algebraic multiplicity. A second identity connects the coefficient of $\\lambda^{n-1}$ to the [trace](!/linear-algebra/matrix/trace):

// // $$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\operatorname{tr}(A)$$

// // Together, these two identities link the determinant and trace to the eigenvalue spectrum of the matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Wronskian`,
// //     content: `The Wronskian extends the determinant's role as a linear independence test from vectors to functions. Given $n$ functions $f_1, f_2, \\dots, f_n$, each differentiable at least $n - 1$ times, the Wronskian is

// // $$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$

// // Each column corresponds to one function, and each row raises the order of differentiation by one. The result is a function of $x$, not a constant.

// // ## The Independence Test

// // If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at some point $x_0$, then the functions $f_1, \\dots, f_n$ are linearly independent on any interval containing $x_0$. The logic mirrors the matrix case: a nonzero determinant means the "columns" — here the function-derivative profiles — are not proportional.

// // The converse requires care. A Wronskian that vanishes everywhere does not automatically imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation. Without that structural assumption, counterexamples exist.

// // ## Worked Example

// // Take $f_1 = e^x$, $f_2 = e^{2x}$, $f_3 = e^{3x}$. The Wronskian matrix is

// // $$\\begin{pmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{pmatrix}$$

// // Factoring $e^x$ from column $1$, $e^{2x}$ from column $2$, and $e^{3x}$ from column $3$:

// // $$W = e^{6x} \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$$

// // The remaining matrix is a Vandermonde matrix with nodes $1, 2, 3$. Its determinant is $(2 - 1)(3 - 1)(3 - 2) = 1 \\cdot 2 \\cdot 1 = 2$. So $W = 2e^{6x}$, which is nonzero for all $x$, confirming that $e^x, e^{2x}, e^{3x}$ are linearly independent.

// // ## Context

// // The Wronskian arises most naturally in the theory of linear ordinary differential equations, where it determines whether a proposed set of solutions forms a fundamental system. Abel's identity gives a differential equation for the Wronskian itself, relating its evolution to the coefficient in the ODE. These developments belong to differential equations rather than linear algebra, but the underlying mechanism — testing independence via a determinant — is purely algebraic.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Vandermonde and Structured Determinants`,
// //     content: `Certain matrices with patterned entries have determinants that admit elegant closed-form expressions. The most important of these is the Vandermonde matrix.

// // ## The Vandermonde Determinant

// // An $n \\times n$ Vandermonde matrix is built from $n$ distinct nodes $x_1, x_2, \\dots, x_n$:

// // $$V = \\begin{pmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^{n-1} \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^{n-1} \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^{n-1} \\end{pmatrix}$$

// // Its determinant has the closed form

// // $$\\det(V) = \\prod_{1 \\leq i < j \\leq n} (x_j - x_i)$$

// // The product runs over all pairs with $j > i$, so it contains $\\binom{n}{2}$ factors. Each factor is a difference between two nodes.

// // ## 3×3 Verification

// // For nodes $x_1 = 1$, $x_2 = 2$, $x_3 = 4$:

// // $$V = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// // Direct expansion: $\\det(V) = 1(32 - 16) - 1(16 - 4) + 1(4 - 2) = 16 - 12 + 2 = 6$.

// // The product formula: $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2) = (2 - 1)(4 - 1)(4 - 2) = 1 \\cdot 3 \\cdot 2 = 6$.

// // ## Why It Matters

// // The Vandermonde determinant is nonzero precisely when all nodes are distinct. This guarantees that a polynomial of degree at most $n - 1$ is uniquely determined by its values at $n$ distinct points — the theoretical foundation of polynomial interpolation. It also appears in the theory of symmetric polynomials and in the derivation of various discrete orthogonality relations.

// // ## Other Structured Determinants

// // Several other matrix families have known determinant formulas. Circulant matrices, built from cyclic shifts of a single row, have determinants expressible through the discrete Fourier transform: if the first row is $(c_0, c_1, \\dots, c_{n-1})$, then $\\det(C) = \\prod_{k=0}^{n-1} p(\\omega^k)$ where $p(x) = c_0 + c_1 x + \\cdots + c_{n-1} x^{n-1}$ and $\\omega = e^{2\\pi i/n}$ is a primitive $n$-th root of unity.

// // Hilbert matrices, with entries $H_{ij} = \\frac{1}{i + j - 1}$, have a closed-form determinant involving products of factorials. These matrices are notoriously ill-conditioned — their determinants shrink rapidly as $n$ grows, reflecting extreme sensitivity to perturbation.

// // Tridiagonal matrices, with nonzero entries only on the main diagonal and the two adjacent diagonals, have determinants satisfying a three-term recurrence: if $D_n$ denotes the determinant of the $n \\times n$ tridiagonal matrix, then $D_n = a_n D_{n-1} - b_n c_n D_{n-2}$, where $a_n$ is the $n$-th diagonal entry and $b_n, c_n$ are the adjacent off-diagonal entries. This recurrence allows $O(n)$ computation, much faster than general methods.

// // Each of these families illustrates the same principle: when a matrix has special structure, its determinant often has a formula that exploits that structure directly, bypassing both cofactor expansion and row reduction.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Summary: Determinant Applications at a Glance`,
// //     content: `The six applications above span linear systems, inverses, vector geometry, eigenvalue analysis, function-space independence, and structured matrix families. The table below collects each one alongside what the determinant produces, the key formula that drives it, and the situation in which it is the right tool to reach for.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // linear-algebra/determinants/applications — sectionsContent with formula callouts (v1)
// // 3 callouts injected:
// //   obj1 (Cramers Rule) — direct $$ replacement
// //   obj4 (Determinant Product of Eigenvalues) — direct $$ replacement
// //   obj6 (Vandermonde Determinant) — direct $$ replacement
// // obj2 (adjugate inverse), obj3 (cross product det form), obj4 (char polynomial,
// // trace identity), obj5 (Wronskian) — matching data entries live on other pages.
// // All worked-example $$ displays preserved.

// const sectionsContent = {
//   obj1: {
//     title: `Cramer's Rule`,
//     content: `Given a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ where $A$ is $n \\times n$ with $\\det(A) \\neq 0$, Cramer's rule expresses each component of the solution directly as a ratio of determinants:

// @academic[formula_callout:cramers_rule|Cramers Rule|$$x_i = \\frac{\\det(A_i)}{\\det(A)}$$]@
// @academic[formulas_link:/linear-algebra/formulas#cramers_rule]@

// where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the right-hand side vector $\\mathbf{b}$. Every other column stays in place.

// ## 2×2 Example

// For the system

// $$\\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$$

// the coefficient determinant is $\\det(A) = 3 \\cdot 5 - 2 \\cdot 1 = 13$. Replacing column $1$ with $\\mathbf{b}$:

// $$\\det(A_1) = \\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 40 - 14 = 26$$

// Replacing column $2$ with $\\mathbf{b}$:

// $$\\det(A_2) = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 21 - 8 = 13$$

// So $x_1 = 26/13 = 2$ and $x_2 = 13/13 = 1$.

// ## 3×3 Example

// $$\\begin{pmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 2 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$$

// The coefficient determinant is $\\det(A) = 1(0 - 1) - 0 + 2(-1 - 6) = -1 - 14 = -15$. The three modified determinants are:

// $$\\det(A_1) = \\det\\begin{pmatrix} 5 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 3 & 1 & 0 \\end{pmatrix} = 5(0 - 1) - 0 + 2(0 - 9) = -5 - 18 = -23$$

// $$\\det(A_2) = \\det\\begin{pmatrix} 1 & 5 & 2 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 0 \\end{pmatrix} = 1(0 - 3) - 5(0 - 2) + 2(-3 - 0) = -3 + 10 - 6 = 1$$

// $$\\det(A_3) = \\det\\begin{pmatrix} 1 & 0 & 5 \\\\ -1 & 3 & 0 \\\\ 2 & 1 & 3 \\end{pmatrix} = 1(9 - 0) - 0 + 5(-1 - 6) = 9 - 35 = -26$$

// The solution is $x_1 = -23/(-15) = 23/15$, $x_2 = 1/(-15) = -1/15$, $x_3 = -26/(-15) = 26/15$.

// ## Theoretical Significance

// Cramer's rule proves that each solution component is a rational function of the matrix entries and the right-hand side entries. This has consequences in pure algebra and in sensitivity analysis, where it shows how solutions respond to perturbations in the data. As a computational method, however, it requires $n + 1$ determinant evaluations, making it far more expensive than [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) for large systems.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Inverse via the Adjugate`,
//     content: `The [adjugate identity](!/linear-algebra/determinants/cofactors) $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ immediately gives an explicit formula for the inverse when $\\det(A) \\neq 0$:

// $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// Every entry of $A^{-1}$ is expressed as a cofactor of $A$ divided by $\\det(A)$.

// ## The 2×2 Case

// For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the [cofactor](!/linear-algebra/determinants/cofactors) matrix is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\operatorname{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. The inverse is

// $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// This is the familiar swap-the-diagonal, negate-the-off-diagonal formula that appears in every introductory linear algebra course.

// ## 3×3 Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$, first compute $\\det(A)$ by expanding along the first row:

// $$\\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13$$

// The nine cofactors are:

// $$C_{11} = +(1 \\cdot 1 - 3 \\cdot 0) = 1, \\quad C_{12} = -(0 \\cdot 1 - 3 \\cdot 2) = 6, \\quad C_{13} = +(0 \\cdot 0 - 1 \\cdot 2) = -2$$

// $$C_{21} = -(2 \\cdot 1 - 0 \\cdot 0) = -2, \\quad C_{22} = +(1 \\cdot 1 - 0 \\cdot 2) = 1, \\quad C_{23} = -(1 \\cdot 0 - 2 \\cdot 2) = 4$$

// $$C_{31} = +(2 \\cdot 3 - 0 \\cdot 1) = 6, \\quad C_{32} = -(1 \\cdot 3 - 0 \\cdot 0) = -3, \\quad C_{33} = +(1 \\cdot 1 - 2 \\cdot 0) = 1$$

// The adjugate is the transpose of the cofactor matrix:

// $$\\operatorname{adj}(A) = \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$$

// So $A^{-1} = \\frac{1}{13} \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$.

// Verification: $A \\cdot A^{-1}$ should produce the identity. The $(1,1)$ entry is $\\frac{1}{13}(1 \\cdot 1 + 2 \\cdot 6 + 0 \\cdot (-2)) = \\frac{13}{13} = 1$. The $(1,2)$ entry is $\\frac{1}{13}(1 \\cdot (-2) + 2 \\cdot 1 + 0 \\cdot 4) = \\frac{0}{13} = 0$. The remaining entries check out similarly.

// ## Practical Assessment

// The adjugate formula writes every entry of the inverse as an explicit ratio of cofactors and the determinant. This is valuable for symbolic work — it shows exactly how each entry of $A^{-1}$ depends on the entries of $A$. For numerical computation on matrices larger than $3 \\times 3$, row reduction is vastly more efficient.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Cross Product as a Determinant`,
//     content: `The [cross product](!/linear-algebra/vectors/cross-product) of two vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$ can be computed as a symbolic $3 \\times 3$ determinant:

// $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{pmatrix}$$

// Expanding along the first row using the cofactor formula:

// $$\\mathbf{a} \\times \\mathbf{b} = \\hat{\\mathbf{i}}(a_2 b_3 - a_3 b_2) - \\hat{\\mathbf{j}}(a_1 b_3 - a_3 b_1) + \\hat{\\mathbf{k}}(a_1 b_2 - a_2 b_1)$$

// Each component of the resulting vector is a $2 \\times 2$ minor — the sub-determinant obtained by deleting the appropriate row and column from the lower two rows.

// This is a formal rather than literal use of the determinant. The first row contains basis vectors, not numbers, so the "determinant" is not a scalar but a vector. The cofactor expansion still applies mechanically, and the alternating signs $+, -, +$ produce the correct cross product components.

// ## Worked Example

// For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$:

// $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ 2 & -1 & 3 \\\\ 4 & 0 & -2 \\end{pmatrix}$$

// $$= \\hat{\\mathbf{i}}((-1)(-2) - (3)(0)) - \\hat{\\mathbf{j}}((2)(-2) - (3)(4)) + \\hat{\\mathbf{k}}((2)(0) - (-1)(4))$$

// $$= \\hat{\\mathbf{i}}(2) - \\hat{\\mathbf{j}}(-16) + \\hat{\\mathbf{k}}(4) = (2, 16, 4)$$

// The magnitude is $|\\mathbf{a} \\times \\mathbf{b}| = \\sqrt{4 + 256 + 16} = \\sqrt{276} = 2\\sqrt{69}$. This equals the area of the parallelogram spanned by $\\mathbf{a}$ and $\\mathbf{b}$, connecting the cross product back to the [geometric interpretation](!/linear-algebra/determinants/geometry) of the determinant as an area measure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Characteristic Polynomial`,
//     content: `For an $n \\times n$ matrix $A$, the characteristic polynomial is defined as

// $$p(\\lambda) = \\det(A - \\lambda I)$$

// This is a polynomial of degree $n$ in the variable $\\lambda$. Its roots are the [eigenvalues](!/linear-algebra/eigen) of $A$ — the scalars $\\lambda$ for which the matrix $A - \\lambda I$ becomes singular.

// ## 2×2 Example

// For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$:

// $$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$$

// $$p(\\lambda) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$$

// The eigenvalues are $\\lambda = 2$ and $\\lambda = 5$.

// ## 3×3 Example

// For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$:

// This is upper triangular, so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$. The determinant of a [triangular matrix](!/linear-algebra/determinants/properties) is the product of its diagonal entries:

// $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// The eigenvalues are $\\lambda = 1, 2, 3$ — they sit directly on the diagonal, which is always the case for triangular matrices.

// ## Two Identities

// Setting $\\lambda = 0$ in the characteristic polynomial gives $p(0) = \\det(A)$, which means the constant term of the characteristic polynomial is the determinant. Since the roots of $p$ are the eigenvalues $\\lambda_1, \\dots, \\lambda_n$, this yields

// @academic[formula_callout:determinant_product_of_eigenvalues|Determinant Product of Eigenvalues|$$\\det(A) = \\lambda_1 \\, \\lambda_2 \\cdots \\lambda_n$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_product_of_eigenvalues]@

// The determinant equals the product of all eigenvalues, counted with algebraic multiplicity. A second identity connects the coefficient of $\\lambda^{n-1}$ to the [trace](!/linear-algebra/matrix/trace):

// $$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\operatorname{tr}(A)$$

// Together, these two identities link the determinant and trace to the eigenvalue spectrum of the matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Wronskian`,
//     content: `The Wronskian extends the determinant's role as a linear independence test from vectors to functions. Given $n$ functions $f_1, f_2, \\dots, f_n$, each differentiable at least $n - 1$ times, the Wronskian is

// $$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$

// Each column corresponds to one function, and each row raises the order of differentiation by one. The result is a function of $x$, not a constant.

// ## The Independence Test

// If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at some point $x_0$, then the functions $f_1, \\dots, f_n$ are linearly independent on any interval containing $x_0$. The logic mirrors the matrix case: a nonzero determinant means the "columns" — here the function-derivative profiles — are not proportional.

// The converse requires care. A Wronskian that vanishes everywhere does not automatically imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation. Without that structural assumption, counterexamples exist.

// ## Worked Example

// Take $f_1 = e^x$, $f_2 = e^{2x}$, $f_3 = e^{3x}$. The Wronskian matrix is

// $$\\begin{pmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{pmatrix}$$

// Factoring $e^x$ from column $1$, $e^{2x}$ from column $2$, and $e^{3x}$ from column $3$:

// $$W = e^{6x} \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$$

// The remaining matrix is a Vandermonde matrix with nodes $1, 2, 3$. Its determinant is $(2 - 1)(3 - 1)(3 - 2) = 1 \\cdot 2 \\cdot 1 = 2$. So $W = 2e^{6x}$, which is nonzero for all $x$, confirming that $e^x, e^{2x}, e^{3x}$ are linearly independent.

// ## Context

// The Wronskian arises most naturally in the theory of linear ordinary differential equations, where it determines whether a proposed set of solutions forms a fundamental system. Abel's identity gives a differential equation for the Wronskian itself, relating its evolution to the coefficient in the ODE. These developments belong to differential equations rather than linear algebra, but the underlying mechanism — testing independence via a determinant — is purely algebraic.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Vandermonde and Structured Determinants`,
//     content: `Certain matrices with patterned entries have determinants that admit elegant closed-form expressions. The most important of these is the Vandermonde matrix.

// ## The Vandermonde Determinant

// An $n \\times n$ Vandermonde matrix is built from $n$ distinct nodes $x_1, x_2, \\dots, x_n$:

// $$V = \\begin{pmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^{n-1} \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^{n-1} \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^{n-1} \\end{pmatrix}$$

// Its determinant has the closed form

// @academic[formula_callout:vandermonde_determinant|Vandermonde Determinant|$$\\det(V) = \\prod_{1 \\leq i < j \\leq n} (x_j - x_i)$$]@
// @academic[formulas_link:/linear-algebra/formulas#vandermonde_determinant]@

// The product runs over all pairs with $j > i$, so it contains $\\binom{n}{2}$ factors. Each factor is a difference between two nodes.

// ## 3×3 Verification

// For nodes $x_1 = 1$, $x_2 = 2$, $x_3 = 4$:

// $$V = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// Direct expansion: $\\det(V) = 1(32 - 16) - 1(16 - 4) + 1(4 - 2) = 16 - 12 + 2 = 6$.

// The product formula: $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2) = (2 - 1)(4 - 1)(4 - 2) = 1 \\cdot 3 \\cdot 2 = 6$.

// ## Why It Matters

// The Vandermonde determinant is nonzero precisely when all nodes are distinct. This guarantees that a polynomial of degree at most $n - 1$ is uniquely determined by its values at $n$ distinct points — the theoretical foundation of polynomial interpolation. It also appears in the theory of symmetric polynomials and in the derivation of various discrete orthogonality relations.

// ## Other Structured Determinants

// Several other matrix families have known determinant formulas. Circulant matrices, built from cyclic shifts of a single row, have determinants expressible through the discrete Fourier transform: if the first row is $(c_0, c_1, \\dots, c_{n-1})$, then $\\det(C) = \\prod_{k=0}^{n-1} p(\\omega^k)$ where $p(x) = c_0 + c_1 x + \\cdots + c_{n-1} x^{n-1}$ and $\\omega = e^{2\\pi i/n}$ is a primitive $n$-th root of unity.

// Hilbert matrices, with entries $H_{ij} = \\frac{1}{i + j - 1}$, have a closed-form determinant involving products of factorials. These matrices are notoriously ill-conditioned — their determinants shrink rapidly as $n$ grows, reflecting extreme sensitivity to perturbation.

// Tridiagonal matrices, with nonzero entries only on the main diagonal and the two adjacent diagonals, have determinants satisfying a three-term recurrence: if $D_n$ denotes the determinant of the $n \\times n$ tridiagonal matrix, then $D_n = a_n D_{n-1} - b_n c_n D_{n-2}$, where $a_n$ is the $n$-th diagonal entry and $b_n, c_n$ are the adjacent off-diagonal entries. This recurrence allows $O(n)$ computation, much faster than general methods.

// Each of these families illustrates the same principle: when a matrix has special structure, its determinant often has a formula that exploits that structure directly, bypassing both cofactor expansion and row reduction.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Summary: Determinant Applications at a Glance`,
//     content: `The six applications above span linear systems, inverses, vector geometry, eigenvalue analysis, function-space independence, and structured matrix families. The table below collects each one alongside what the determinant produces, the key formula that drives it, and the situation in which it is the right tool to reach for.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   id: "intro",
//   title: `Solving Problems with Determinants`,
//   content: `Beyond characterizing invertibility, determinants provide explicit closed-form tools for solving systems, computing inverses, and testing function independence. Each formula trades computational efficiency for structural transparency — the expressions are exact, symbolic, and reveal how solutions depend on the entries of the matrix.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is Cramer's rule?",
//     answer: "Cramer's rule solves Ax = b by expressing each solution component as xᵢ = det(Aᵢ)/det(A), where Aᵢ replaces column i with b. It requires n+1 determinants, so it's slower than elimination for large systems but useful for symbolic work.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you find the inverse using the adjugate?",
//     answer: "A⁻¹ = adj(A)/det(A), where adj(A) is the transpose of the cofactor matrix. For 2×2: swap diagonal, negate off-diagonal, divide by det. This gives explicit formulas showing how each inverse entry depends on matrix entries.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How is the cross product computed using a determinant?",
//     answer: "a × b = det([î, ĵ, k̂; a₁, a₂, a₃; b₁, b₂, b₃]). Expand along row 1: each component is a 2×2 minor. This is a formal determinant (first row has vectors, not numbers) but cofactor expansion works mechanically.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is the characteristic polynomial?",
//     answer: "p(λ) = det(A - λI) is a degree-n polynomial whose roots are the eigenvalues. Key facts: det(A) = product of eigenvalues (set λ=0); trace(A) = sum of eigenvalues (from the λⁿ⁻¹ coefficient).",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is the Wronskian?",
//     answer: "The Wronskian W(f₁,...,fₙ) is a determinant with functions in row 1, first derivatives in row 2, etc. If W ≠ 0 at some point, the functions are linearly independent. It's essential for testing solution sets of differential equations.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the Vandermonde determinant?",
//     answer: "For nodes x₁,...,xₙ, the Vandermonde matrix has entry xᵢʲ⁻¹. Its determinant is ∏(xⱼ - xᵢ) over i < j — nonzero iff all nodes are distinct. This guarantees unique polynomial interpolation through n points.",
//     sectionId: "6"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Applications of Determinants",
//     "description": "Learn determinant applications: Cramer's rule for linear systems, adjugate inverse formula, cross product as determinant, characteristic polynomial for eigenvalues, Wronskian, and Vandermonde determinants.",
//     "url": "https://www.learnmathclass.com/linear-algebra/determinants/applications",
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
//       "name": "Determinant Applications"
//     },
//     "teaches": [
//       "Cramer's rule for solving linear systems",
//       "Matrix inverse via adjugate formula",
//       "Cross product as symbolic determinant",
//       "Characteristic polynomial and eigenvalues",
//       "Wronskian for function independence",
//       "Vandermonde and structured determinants"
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
//         "name": "Applications of Determinants",
//         "item": "https://www.learnmathclass.com/linear-algebra/determinants/applications"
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
//     obj1Table,
//     obj6Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Determinant Applications: Cramer's Rule, Inverse & More | Learn Math Class",
//       description: "Learn determinant applications: Cramer's rule for linear systems, adjugate inverse formula, cross product as determinant, characteristic polynomial for eigenvalues, Wronskian, and Vandermonde determinants.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/determinants/applications",
//       name: "Applications of Determinants"
//     },
//   }
// }
//    }


//    export default function DeterminantApplicationsPage({
//      seoData,
//      sectionsContent,
//      introContent,
//      obj1Table,
//      obj6Table,
//      summaryTable,
//      faqQuestions,
//      schemas,
//    }) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//     {
//         id:'1',
//         title:sectionsContent.obj1.title,
//         link:sectionsContent.obj1.link,
//         content:[
//           sectionsContent.obj1.content,
//           <div
//             key={'obj1-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj1Table }}
//           />,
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
//           <div
//             key={'obj6-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj6Table }}
//           />,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Applications of Determinants</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj1 aggregation, obj6 aggregation, obj7 summary capstone)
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
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import cramerDiagrams from '@/app/components/linear-algebra copy/matrix/cramerDiagrams'
import inverseDiagrams from '@/app/components/linear-algebra copy/matrix/inverseDiagrams'
import crossProductDiagrams from '@/app/components/linear-algebra copy/matrix/crossProductDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDeterminantsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-determinants'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Where determinants do real work: Cramer's rule for linear systems, the inverse through the adjugate, the cross product as a determinant, the characteristic polynomial, the Wronskian and Vandermonde determinants, with a summary of every application at a glance.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="46" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1"/><text x="40" y="24" font-family="Georgia,serif" font-size="6.6" fill="#042C53" text-anchor="middle" font-style="italic">x&#7522; = det A&#7522; / det A</text><line x1="14" y1="32" x2="66" y2="32" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="40" y="44" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">u &#215; v,  A&#8315;&#185;,  Wronskian</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">where determinants work</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Vandermonde and Structured Determinants"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Family","features":[{"id":"c1","name":"Structure","type":"text"},{"id":"c2","name":"Determinant formula","type":"text"},{"id":"c3","name":"Key property / use","type":"text"}],"items":[{"id":"r1","name":"Vandermonde","values":{"c1":"entry Vᵢⱼ = xᵢ$^{j-1}$; columns are 1, x, x², …, xⁿ⁻¹","c2":"∏$_{i < j}$ (xⱼ − xᵢ)","c3":"nonzero iff nodes are distinct → unique polynomial interpolation"}},{"id":"r2","name":"Circulant","values":{"c1":"each row is a cyclic shift of the first row (c₀, c₁, …, cₙ₋₁)","c2":"∏ₖ₌₀ⁿ⁻¹ p(ωᵏ), where p(x) = Σ cⱼ x$^{j}$ and ω = e$^{2πi/n}$","c3":"diagonalized by the discrete Fourier transform"}},{"id":"r3","name":"Hilbert","values":{"c1":"entry Hᵢⱼ = 1 / (i + j − 1)","c2":"closed form involving products of factorials; shrinks rapidly with n","c3":"notoriously ill-conditioned; benchmark for numerical sensitivity"}},{"id":"r4","name":"Tridiagonal","values":{"c1":"nonzero entries only on the main diagonal and the two adjacent diagonals","c2":"three-term recurrence Dₙ = aₙ Dₙ₋₁ − bₙ cₙ Dₙ₋₂","c3":"O(n) computation — much faster than general methods"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Summary: Determinant Applications at a Glance"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Component","features":[{"id":"c1","name":"Column replaced by b in A","type":"text"},{"id":"c2","name":"det(Aᵢ)","type":"text"},{"id":"c3","name":"xᵢ = det(Aᵢ) / det(A)","type":"text"}],"items":[{"id":"r1","name":"x₁","values":{"c1":"column 1 → b = (5, 0, 3)","c2":"−23","c3":"23 / 15"}},{"id":"r2","name":"x₂","values":{"c1":"column 2 → b = (5, 0, 3)","c2":"1","c3":"−1 / 15"}},{"id":"r3","name":"x₃","values":{"c1":"column 3 → b = (5, 0, 3)","c2":"−26","c3":"26 / 15"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a system with Cramer's rule", href: "/linear-algebra/linear-systems/methods/cramers-rule", desc: "A square system with nonzero determinant: each unknown is a ratio of two determinants.", level: "composite", here: "#1" },
    ] },
    { title: "More determinant methods", items: [
      { skill: "Find a determinant by cofactor expansion", href: "/linear-algebra/determinants/methods/cofactor-expansion", desc: "Expand along the row or column with the most zeros: entry times sign times minor, added up.", level: "composite" },
      { skill: "Find a 3×3 determinant with the rule of Sarrus", href: "/linear-algebra/determinants/methods/sarrus-rule", desc: "Copy the first two columns, add the three downward diagonal products, subtract the three upward ones.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
      { skill: "Solve a system with the inverse matrix", href: "/linear-algebra/linear-systems/methods/inverse-matrix-method", desc: "Write the system as Ax = b, find the inverse of A, and multiply: x is the inverse times b.", level: "composite" },
      { skill: "Choose the right method to solve a linear system", href: "/linear-algebra/linear-systems/methods/which-system-method", desc: "A decision tree: what the question asks, a zero right-hand side, then the shape of the system.", level: "strategy" },
    ] },
  ],
  hub: { href: "/linear-algebra/determinants/methods", label: "All determinant methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/determinants/applications')
const keyWords = [
  "Cramer's rule",
  "adjugate inverse formula",
  "cross product determinant",
  "characteristic polynomial",
  "Wronskian",
  "Vandermonde determinant",
  "solve linear system determinant",
  "matrix inverse cofactors",
  "eigenvalue determinant",
  "function linear independence",
  "structured determinants",
  "2x2 inverse formula",
  "polynomial interpolation determinant",
  "determinant applications"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj1 — aggregation: Cramer's rule 3×3 worked example, three components side-by-side
const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Component</th>
      <th style="${tableHeaders.aggregation}">Column replaced by b in A</th>
      <th style="${tableHeaders.aggregation} text-align: center;">det(A<sub>i</sub>)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">x<sub>1</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column 1 → b = (5, 0, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−23</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">23 / 15</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">x<sub>2</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column 2 → b = (5, 0, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1 / 15</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">x<sub>3</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">column 3 → b = (5, 0, 3)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−26</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">26 / 15</td>
    </tr>
  </tbody>
</table>
`

// obj6 — aggregation: structured-matrix families with closed-form determinant formulas
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Family</th>
      <th style="${tableHeaders.aggregation}">Structure</th>
      <th style="${tableHeaders.aggregation}">Determinant formula</th>
      <th style="${tableHeaders.aggregation}">Key property / use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vandermonde</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry V<sub>ij</sub> = x<sub>i</sub><sup>j−1</sup>; columns are 1, x, x², …, x<sup>n−1</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∏<sub>i &lt; j</sub> (x<sub>j</sub> − x<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero iff nodes are distinct → unique polynomial interpolation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Circulant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each row is a cyclic shift of the first row (c<sub>0</sub>, c<sub>1</sub>, …, c<sub>n−1</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∏<sub>k=0</sub><sup>n−1</sup> p(ω<sup>k</sup>), where p(x) = Σ c<sub>j</sub> x<sup>j</sup> and ω = e<sup>2πi/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalized by the discrete Fourier transform</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hilbert</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry H<sub>ij</sub> = 1 / (i + j − 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed form involving products of factorials; shrinks rapidly with n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">notoriously ill-conditioned; benchmark for numerical sensitivity</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tridiagonal</td>
      <td style="padding: 12px 15px; color: #34495e;">nonzero entries only on the main diagonal and the two adjacent diagonals</td>
      <td style="padding: 12px 15px; color: #34495e;">three-term recurrence D<sub>n</sub> = a<sub>n</sub> D<sub>n−1</sub> − b<sub>n</sub> c<sub>n</sub> D<sub>n−2</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">O(n) computation — much faster than general methods</td>
    </tr>
  </tbody>
</table>
`

// obj7 — summary capstone: each application at a glance
// obj7 — six uses, split by whether the determinant computes or decides
const determinantApplications = {
  kicker: 'Determinants \u00B7 applications',
  title: 'Six places a determinant does the work',
  tallyLabel: 'applications',
  intro: 'Three of these produce a value and three produce a verdict. The split matters because the first group is almost never the fastest route to that value \u2014 while the second group has no competitor at all.',
  footnote: 'Where a determinant computes something, elimination usually computes it faster; where a determinant decides something, nothing else decides it as cleanly. That is the honest summary of the determinant\u2019s role: a poor algorithm and an excellent criterion.',
  groups: [
    {
      heading: 'Producing a value \u2014 correct, rarely fastest',
      identities: [
        {
          name: 'Cramer\u2019s rule',
          anchor: '#1',
          formula: '$x_i = \\dfrac{\\det(A_i)}{\\det(A)}$',
          condition: '$\\det(A) \\neq 0$; $A_i$ has column $i$ replaced by $\\mathbf{b}$',
          strict: true,
          note: 'Each component as a ratio of determinants. Costs $n{+}1$ determinants against one [elimination](!/linear-algebra/linear-systems/gaussian-elimination), so it is a formula rather than a method \u2014 valuable because it exhibits the solution as an explicit function of the entries, which is what sensitivity analysis needs.',
        },
        {
          name: 'Adjugate inverse',
          anchor: '#2',
          formula: '$A^{-1} = \\dfrac{1}{\\det A}\\operatorname{adj}(A)$',
          condition: '$\\det(A) \\neq 0$',
          strict: true,
          note: 'Every entry of the inverse in closed form. Practical at $2 \\times 2$ and defensible at $3 \\times 3$; beyond that the cofactor count makes it unusable numerically. Its real work is theoretical \u2014 it proves the inverse entries are rational functions of $A$.',
        },
        {
          name: 'Structured determinants',
          anchor: '#6',
          formula: 'Vandermonde: $\\prod_{i<j}(x_j - x_i)$',
          condition: 'the matrix has exploitable structure',
          note: 'Closed forms that skip the computation entirely. The Vandermonde value is nonzero exactly when the nodes are distinct, which is the statement that polynomial interpolation through distinct points has a unique solution.',
        },
      ],
    },
    {
      heading: 'Producing a verdict \u2014 nothing else does it as well',
      identities: [
        {
          name: 'Characteristic polynomial',
          anchor: '#4',
          formula: '$p(\\lambda) = \\det(A - \\lambda I)$',
          condition: 'roots are the [eigenvalues](!/linear-algebra/eigen)',
          key: true,
          note: 'The determinant is what converts &quot;this homogeneous system has a nontrivial solution&quot; into a polynomial equation in $\\lambda$. Without it there is no equation to solve, which is why eigenvalue theory begins here rather than with eigenvectors.',
        },
        {
          name: 'Cross product',
          anchor: '#3',
          formula: '$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{bmatrix}\\hat{\\imath} & \\hat{\\jmath} & \\hat{k} \\\\ \\mathbf{a} \\\\ \\mathbf{b}\\end{bmatrix}$',
          condition: '$\\mathbb{R}^3$ only',
          note: 'A mnemonic that is also an explanation. Expanding along the first row reproduces the component formula, and the determinant being zero when two rows match is exactly why $\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$ \u2014 see [cross product](!/linear-algebra/vectors/cross-product).',
        },
        {
          name: 'Wronskian',
          anchor: '#5',
          formula: '$W(x) = \\det\\bigl[f_i^{(j)}(x)\\bigr]$',
          condition: '$W \\neq 0$ somewhere $\\Rightarrow$ independent',
          strict: true,
          note: 'One-directional, and the direction matters. A nonzero value at a single point proves independence; $W \\equiv 0$ proves nothing in general \u2014 $x^2$ and $x|x|$ are independent with $W$ identically zero. The converse holds only for solutions of one linear ODE.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Cramer's Rule`,
//     content: `Given a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ where $A$ is $n \\times n$ with $\\det(A) \\neq 0$, Cramer's rule expresses each component of the solution directly as a ratio of determinants:

// $$x_i = \\frac{\\det(A_i)}{\\det(A)}$$

// where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the right-hand side vector $\\mathbf{b}$. Every other column stays in place.

// ## 2×2 Example

// For the system

// $$\\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$$

// the coefficient determinant is $\\det(A) = 3 \\cdot 5 - 2 \\cdot 1 = 13$. Replacing column $1$ with $\\mathbf{b}$:

// $$\\det(A_1) = \\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 40 - 14 = 26$$

// Replacing column $2$ with $\\mathbf{b}$:

// $$\\det(A_2) = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 21 - 8 = 13$$

// So $x_1 = 26/13 = 2$ and $x_2 = 13/13 = 1$.

// ## 3×3 Example

// $$\\begin{pmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 2 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$$

// The coefficient determinant is $\\det(A) = 1(0 - 1) - 0 + 2(-1 - 6) = -1 - 14 = -15$. The three modified determinants are:

// $$\\det(A_1) = \\det\\begin{pmatrix} 5 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 3 & 1 & 0 \\end{pmatrix} = 5(0 - 1) - 0 + 2(0 - 9) = -5 - 18 = -23$$

// $$\\det(A_2) = \\det\\begin{pmatrix} 1 & 5 & 2 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 0 \\end{pmatrix} = 1(0 - 3) - 5(0 - 2) + 2(-3 - 0) = -3 + 10 - 6 = 1$$

// $$\\det(A_3) = \\det\\begin{pmatrix} 1 & 0 & 5 \\\\ -1 & 3 & 0 \\\\ 2 & 1 & 3 \\end{pmatrix} = 1(9 - 0) - 0 + 5(-1 - 6) = 9 - 35 = -26$$

// The solution is $x_1 = -23/(-15) = 23/15$, $x_2 = 1/(-15) = -1/15$, $x_3 = -26/(-15) = 26/15$.

// ## Theoretical Significance

// Cramer's rule proves that each solution component is a rational function of the matrix entries and the right-hand side entries. This has consequences in pure algebra and in sensitivity analysis, where it shows how solutions respond to perturbations in the data. As a computational method, however, it requires $n + 1$ determinant evaluations, making it far more expensive than [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) for large systems.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Inverse via the Adjugate`,
//     content: `The [adjugate identity](!/linear-algebra/determinants/cofactors) $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ immediately gives an explicit formula for the inverse when $\\det(A) \\neq 0$:

// $$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$

// Every entry of $A^{-1}$ is expressed as a cofactor of $A$ divided by $\\det(A)$.

// ## The 2×2 Case

// For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the [cofactor](!/linear-algebra/determinants/cofactors) matrix is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\operatorname{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. The inverse is

// $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// This is the familiar swap-the-diagonal, negate-the-off-diagonal formula that appears in every introductory linear algebra course.

// ## 3×3 Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$, first compute $\\det(A)$ by expanding along the first row:

// $$\\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13$$

// The nine cofactors are:

// $$C_{11} = +(1 \\cdot 1 - 3 \\cdot 0) = 1, \\quad C_{12} = -(0 \\cdot 1 - 3 \\cdot 2) = 6, \\quad C_{13} = +(0 \\cdot 0 - 1 \\cdot 2) = -2$$

// $$C_{21} = -(2 \\cdot 1 - 0 \\cdot 0) = -2, \\quad C_{22} = +(1 \\cdot 1 - 0 \\cdot 2) = 1, \\quad C_{23} = -(1 \\cdot 0 - 2 \\cdot 2) = 4$$

// $$C_{31} = +(2 \\cdot 3 - 0 \\cdot 1) = 6, \\quad C_{32} = -(1 \\cdot 3 - 0 \\cdot 0) = -3, \\quad C_{33} = +(1 \\cdot 1 - 2 \\cdot 0) = 1$$

// The adjugate is the transpose of the cofactor matrix:

// $$\\operatorname{adj}(A) = \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$$

// So $A^{-1} = \\frac{1}{13} \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$.

// Verification: $A \\cdot A^{-1}$ should produce the identity. The $(1,1)$ entry is $\\frac{1}{13}(1 \\cdot 1 + 2 \\cdot 6 + 0 \\cdot (-2)) = \\frac{13}{13} = 1$. The $(1,2)$ entry is $\\frac{1}{13}(1 \\cdot (-2) + 2 \\cdot 1 + 0 \\cdot 4) = \\frac{0}{13} = 0$. The remaining entries check out similarly.

// ## Practical Assessment

// The adjugate formula writes every entry of the inverse as an explicit ratio of cofactors and the determinant. This is valuable for symbolic work — it shows exactly how each entry of $A^{-1}$ depends on the entries of $A$. For numerical computation on matrices larger than $3 \\times 3$, row reduction is vastly more efficient.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Cross Product as a Determinant`,
//     content: `The [cross product](!/linear-algebra/vectors/cross-product) of two vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$ can be computed as a symbolic $3 \\times 3$ determinant:

// $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{pmatrix}$$

// Expanding along the first row using the cofactor formula:

// $$\\mathbf{a} \\times \\mathbf{b} = \\hat{\\mathbf{i}}(a_2 b_3 - a_3 b_2) - \\hat{\\mathbf{j}}(a_1 b_3 - a_3 b_1) + \\hat{\\mathbf{k}}(a_1 b_2 - a_2 b_1)$$

// Each component of the resulting vector is a $2 \\times 2$ minor — the sub-determinant obtained by deleting the appropriate row and column from the lower two rows.

// This is a formal rather than literal use of the determinant. The first row contains basis vectors, not numbers, so the "determinant" is not a scalar but a vector. The cofactor expansion still applies mechanically, and the alternating signs $+, -, +$ produce the correct cross product components.

// ## Worked Example

// For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$:

// $$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ 2 & -1 & 3 \\\\ 4 & 0 & -2 \\end{pmatrix}$$

// $$= \\hat{\\mathbf{i}}((-1)(-2) - (3)(0)) - \\hat{\\mathbf{j}}((2)(-2) - (3)(4)) + \\hat{\\mathbf{k}}((2)(0) - (-1)(4))$$

// $$= \\hat{\\mathbf{i}}(2) - \\hat{\\mathbf{j}}(-16) + \\hat{\\mathbf{k}}(4) = (2, 16, 4)$$

// The magnitude is $|\\mathbf{a} \\times \\mathbf{b}| = \\sqrt{4 + 256 + 16} = \\sqrt{276} = 2\\sqrt{69}$. This equals the area of the parallelogram spanned by $\\mathbf{a}$ and $\\mathbf{b}$, connecting the cross product back to the [geometric interpretation](!/linear-algebra/determinants/geometry) of the determinant as an area measure.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Characteristic Polynomial`,
//     content: `For an $n \\times n$ matrix $A$, the characteristic polynomial is defined as

// $$p(\\lambda) = \\det(A - \\lambda I)$$

// This is a polynomial of degree $n$ in the variable $\\lambda$. Its roots are the [eigenvalues](!/linear-algebra/eigen) of $A$ — the scalars $\\lambda$ for which the matrix $A - \\lambda I$ becomes singular.

// ## 2×2 Example

// For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$:

// $$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$$

// $$p(\\lambda) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$$

// The eigenvalues are $\\lambda = 2$ and $\\lambda = 5$.

// ## 3×3 Example

// For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$:

// This is upper triangular, so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$. The determinant of a [triangular matrix](!/linear-algebra/determinants/properties) is the product of its diagonal entries:

// $$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$

// The eigenvalues are $\\lambda = 1, 2, 3$ — they sit directly on the diagonal, which is always the case for triangular matrices.

// ## Two Identities

// Setting $\\lambda = 0$ in the characteristic polynomial gives $p(0) = \\det(A)$, which means the constant term of the characteristic polynomial is the determinant. Since the roots of $p$ are the eigenvalues $\\lambda_1, \\dots, \\lambda_n$, this yields

// $$\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$$

// The determinant equals the product of all eigenvalues, counted with algebraic multiplicity. A second identity connects the coefficient of $\\lambda^{n-1}$ to the [trace](!/linear-algebra/matrix/trace):

// $$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\operatorname{tr}(A)$$

// Together, these two identities link the determinant and trace to the eigenvalue spectrum of the matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Wronskian`,
//     content: `The Wronskian extends the determinant's role as a linear independence test from vectors to functions. Given $n$ functions $f_1, f_2, \\dots, f_n$, each differentiable at least $n - 1$ times, the Wronskian is

// $$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$

// Each column corresponds to one function, and each row raises the order of differentiation by one. The result is a function of $x$, not a constant.

// ## The Independence Test

// If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at some point $x_0$, then the functions $f_1, \\dots, f_n$ are linearly independent on any interval containing $x_0$. The logic mirrors the matrix case: a nonzero determinant means the "columns" — here the function-derivative profiles — are not proportional.

// The converse requires care. A Wronskian that vanishes everywhere does not automatically imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation. Without that structural assumption, counterexamples exist.

// ## Worked Example

// Take $f_1 = e^x$, $f_2 = e^{2x}$, $f_3 = e^{3x}$. The Wronskian matrix is

// $$\\begin{pmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{pmatrix}$$

// Factoring $e^x$ from column $1$, $e^{2x}$ from column $2$, and $e^{3x}$ from column $3$:

// $$W = e^{6x} \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$$

// The remaining matrix is a Vandermonde matrix with nodes $1, 2, 3$. Its determinant is $(2 - 1)(3 - 1)(3 - 2) = 1 \\cdot 2 \\cdot 1 = 2$. So $W = 2e^{6x}$, which is nonzero for all $x$, confirming that $e^x, e^{2x}, e^{3x}$ are linearly independent.

// ## Context

// The Wronskian arises most naturally in the theory of linear ordinary differential equations, where it determines whether a proposed set of solutions forms a fundamental system. Abel's identity gives a differential equation for the Wronskian itself, relating its evolution to the coefficient in the ODE. These developments belong to differential equations rather than linear algebra, but the underlying mechanism — testing independence via a determinant — is purely algebraic.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Vandermonde and Structured Determinants`,
//     content: `Certain matrices with patterned entries have determinants that admit elegant closed-form expressions. The most important of these is the Vandermonde matrix.

// ## The Vandermonde Determinant

// An $n \\times n$ Vandermonde matrix is built from $n$ distinct nodes $x_1, x_2, \\dots, x_n$:

// $$V = \\begin{pmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^{n-1} \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^{n-1} \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^{n-1} \\end{pmatrix}$$

// Its determinant has the closed form

// $$\\det(V) = \\prod_{1 \\leq i < j \\leq n} (x_j - x_i)$$

// The product runs over all pairs with $j > i$, so it contains $\\binom{n}{2}$ factors. Each factor is a difference between two nodes.

// ## 3×3 Verification

// For nodes $x_1 = 1$, $x_2 = 2$, $x_3 = 4$:

// $$V = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// Direct expansion: $\\det(V) = 1(32 - 16) - 1(16 - 4) + 1(4 - 2) = 16 - 12 + 2 = 6$.

// The product formula: $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2) = (2 - 1)(4 - 1)(4 - 2) = 1 \\cdot 3 \\cdot 2 = 6$.

// ## Why It Matters

// The Vandermonde determinant is nonzero precisely when all nodes are distinct. This guarantees that a polynomial of degree at most $n - 1$ is uniquely determined by its values at $n$ distinct points — the theoretical foundation of polynomial interpolation. It also appears in the theory of symmetric polynomials and in the derivation of various discrete orthogonality relations.

// ## Other Structured Determinants

// Several other matrix families have known determinant formulas. Circulant matrices, built from cyclic shifts of a single row, have determinants expressible through the discrete Fourier transform: if the first row is $(c_0, c_1, \\dots, c_{n-1})$, then $\\det(C) = \\prod_{k=0}^{n-1} p(\\omega^k)$ where $p(x) = c_0 + c_1 x + \\cdots + c_{n-1} x^{n-1}$ and $\\omega = e^{2\\pi i/n}$ is a primitive $n$-th root of unity.

// Hilbert matrices, with entries $H_{ij} = \\frac{1}{i + j - 1}$, have a closed-form determinant involving products of factorials. These matrices are notoriously ill-conditioned — their determinants shrink rapidly as $n$ grows, reflecting extreme sensitivity to perturbation.

// Tridiagonal matrices, with nonzero entries only on the main diagonal and the two adjacent diagonals, have determinants satisfying a three-term recurrence: if $D_n$ denotes the determinant of the $n \\times n$ tridiagonal matrix, then $D_n = a_n D_{n-1} - b_n c_n D_{n-2}$, where $a_n$ is the $n$-th diagonal entry and $b_n, c_n$ are the adjacent off-diagonal entries. This recurrence allows $O(n)$ computation, much faster than general methods.

// Each of these families illustrates the same principle: when a matrix has special structure, its determinant often has a formula that exploits that structure directly, bypassing both cofactor expansion and row reduction.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Summary: Determinant Applications at a Glance`,
//     content: `The six applications above span linear systems, inverses, vector geometry, eigenvalue analysis, function-space independence, and structured matrix families. The table below collects each one alongside what the determinant produces, the key formula that drives it, and the situation in which it is the right tool to reach for.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// linear-algebra/determinants/applications — sectionsContent with formula callouts (v1)
// 3 callouts injected:
//   obj1 (Cramers Rule) — direct $$ replacement
//   obj4 (Determinant Product of Eigenvalues) — direct $$ replacement
//   obj6 (Vandermonde Determinant) — direct $$ replacement
// obj2 (adjugate inverse), obj3 (cross product det form), obj4 (char polynomial,
// trace identity), obj5 (Wronskian) — matching data entries live on other pages.
// All worked-example $$ displays preserved.

// Concept introduction (section 1, "Cramer's Rule") — template A, definition
// last. Running instance: 2x + y = 5, x + 3y = 5 solved by three
// determinants. Old obj1 text is kept in sectionsContent.obj1, unused; it is
// carried in unchanged in four blocks (statement, 2×2 example, 3×3 example,
// theoretical significance), with obj1Table, the cramer demo frame and its
// line.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCramerTable = ciTableOpen(['matrix', 'how it is formed', 'determinant']) +
  ciRow(['A = (2 1; 1 3)', 'the coefficients', '2 · 3 − 1 · 1 = 5']) +
  ciRow(['Aₓ = (5 1; 5 3)', 'right-hand side in column 1', '5 · 3 − 1 · 5 = 10'], { shade: true }) +
  ciRow(['Aᵧ = (2 5; 1 5)', 'right-hand side in column 2', '2 · 5 − 5 · 1 = 5'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Cramer's Rule`,
    content: `Given a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ where $A$ is $n \\times n$ with $\\det(A) \\neq 0$, Cramer's rule [expresses each component of the solution directly as a ratio of determinants](https://linearalgebranotes.com/systems/cramers-rule#rule-cramer):

@academic[formula_callout:cramers_rule|Cramers Rule|$$x_i = \\frac{\\det(A_i)}{\\det(A)}$$]@
@academic[formulas_link:/linear-algebra/formulas#cramers_rule]@

where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the right-hand side vector $\\mathbf{b}$. Every other column stays in place.

## 2×2 Example

For the system

@academic[formula_callout:Cramer's Rule
$$\\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$$]@

the coefficient determinant is $\\det(A) = 3 \\cdot 5 - 2 \\cdot 1 = 13$. Replacing column $1$ with $\\mathbf{b}$:

@academic[formula_callout:Cramer's Rule
$$\\det(A_1) = \\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 40 - 14 = 26$$]@

Replacing column $2$ with $\\mathbf{b}$:

@academic[formula_callout:Cramer's Rule
$$\\det(A_2) = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 21 - 8 = 13$$]@

So $x_1 = 26/13 = 2$ and $x_2 = 13/13 = 1$.

@academic[pitfall,aside:true,width:35%:Replacing a row instead of a column
Putting $\\mathbf{b}$ into row $1$ instead of column $1$ gives $\\det\\begin{pmatrix} 8 & 7 \\\\ 1 & 5 \\end{pmatrix} = 33$ and $x_1 = 33/13$. With column $1$ replaced, $\\det(A_1) = 26$ and $x_1 = 2$.
[Read more](!#pitfall-replacing-a-row-instead-of-a-column)]@

Both values can be checked in the original equations: $3 \\cdot 2 + 2 \\cdot 1 = 8$ and $1 \\cdot 2 + 5 \\cdot 1 = 7$. The denominator $\\det(A) = 13$ is shared by both components, while each numerator comes from its own modified matrix, in which $\\mathbf{b}$ stands where the coefficients of that unknown stood.

## 3×3 Example

@academic[formula_callout:Cramer's Rule
$$\\begin{pmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 2 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$$]@

The coefficient determinant is $\\det(A) = 1(0 - 1) - 0 + 2(-1 - 6) = -1 - 14 = -15$. [The three modified determinants](https://calculatematrix.com/linear-systems/cramers-rule-calculator#algorithm) are:

@academic[formula_callout:Cramer's Rule
$$\\det(A_1) = \\det\\begin{pmatrix} 5 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 3 & 1 & 0 \\end{pmatrix} = 5(0 - 1) - 0 + 2(0 - 9) = -5 - 18 = -23$$]@

@academic[formula_callout:Cramer's Rule
$$\\det(A_2) = \\det\\begin{pmatrix} 1 & 5 & 2 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 0 \\end{pmatrix} = 1(0 - 3) - 5(0 - 2) + 2(-3 - 0) = -3 + 10 - 6 = 1$$]@

@academic[formula_callout:Cramer's Rule
$$\\det(A_3) = \\det\\begin{pmatrix} 1 & 0 & 5 \\\\ -1 & 3 & 0 \\\\ 2 & 1 & 3 \\end{pmatrix} = 1(9 - 0) - 0 + 5(-1 - 6) = 9 - 35 = -26$$]@

The solution is $x_1 = -23/(-15) = 23/15$, $x_2 = 1/(-15) = -1/15$, $x_3 = -26/(-15) = 26/15$.

## Theoretical Significance


This has consequences in pure algebra and in sensitivity analysis, where it shows how solutions respond to perturbations in the data. As a computational method, however, it requires $n + 1$ determinant evaluations, making it [far more expensive](https://linearalgebranotes.com/systems/cramers-rule#cost) than [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) for large systems.

The ratios in the rule were written down before determinants had a name or a notation. Early statements spelled out each numerator and each denominator as a sum of signed products of coefficients, six products for three unknowns, and left the reader to follow the pattern of signs to larger systems. The theory of determinants later grew out of exactly these sums.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Determinant Application Notation`,
    lead: `Subscripts on this page rarely mean what subscripts usually mean. Four of them name a constructed matrix, a matrix size, a condition on pairs, and a point of evaluation.`,
    inherited: `The operator spelling $\\det(A)$, the bar delimiters $|A|$ and the $\\Delta_x/\\Delta$ tradition of Cramer's own school belong to [determinant properties](!/linear-algebra/determinants/properties). Minors, cofactors and the transpose hidden inside $\\operatorname{adj}(A)$ are set out at [cofactor expansion](!/linear-algebra/determinants/cofactors), the $\\hat{\\mathbf{i}}\\,\\hat{\\mathbf{j}}\\,\\hat{\\mathbf{k}}$ row and the symbolic-determinant device at [the cross product](!/linear-algebra/vectors/cross-product), and $p(\\lambda) = \\det(A - \\lambda I)$ at [the characteristic equation](!/linear-algebra/eigen/characteristic-equation).`,
    entries: [
      {
        id: `column-replacement-subscript`,
        tex: `$x_i = \\frac{\\det(A_i)}{\\det(A)}$`,
        read: `x sub i is the determinant of A sub i over the determinant of A`,
        means: `$A_i$ is not an entry, a row, a column or a member of a sequence. It is a whole matrix built for the occasion: $A$ with its $i$-th column thrown away and $\\mathbf{b}$ put in its place, every other column untouched. The subscript names a construction the notation never describes.`,
        cases: `The two subscripts in the formula do different jobs. On the left, $i$ selects a component of the solution; on the right, the same $i$ selects which column was replaced. They match because the rule pairs them, not because the symbols are the same kind of thing.`,
        alsoWritten: `Cramer's own school writes $\\Delta$ for the coefficient determinant and $\\Delta_{x}$, $\\Delta_{y}$ for the replaced ones, naming the columns by the unknown rather than by number.`,
        confusedWith: `Reading $A_i$ as a submatrix, in the way that deleting a row and column produces one for a minor. Nothing is deleted here: $A_i$ is the same size as $A$, and the replacement is a substitution rather than a removal.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `wronskian-two-argument-lists`,
        tex: `$W(f_1, \\dots, f_n)(x)$`,
        read: `the Wronskian of f one through f n, evaluated at x`,
        means: `Two bracketed lists in a row, and they hold different kinds of thing. The first takes the functions and fixes which determinant is being formed; the second supplies the point at which that determinant is worked out. $W$ consumes functions and returns a function, so the answer varies with $x$ and a single number is never the whole object.`,
        cases: `Inside the matrix, one symbol carries two indices with unrelated jobs: in $f_1^{(n-1)}$ the subscript picks the function and the parenthesised superscript gives the order of differentiation. The parentheses are what keep it from reading as a power.`,
        alsoWritten: `Shortened to $W(x)$ once the functions are fixed by context, which hides the first list entirely and makes the object look like an ordinary function of one variable.`,
        confusedWith: `Testing the value at one convenient point and concluding dependence when it comes out zero. A single nonzero value proves independence; vanishing everywhere proves nothing unless the functions are already known to solve one linear differential equation.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `product-over-pairs`,
        tex: `$\\det(V) = \\prod_{1 \\leq i < j \\leq n} (x_j - x_i)$`,
        read: `the product over all pairs i less than j between one and n, of x j minus x i`,
        means: `What sits under the product sign is a condition, not a counter running from a start to a finish. It selects every pair of indices with $i$ below $j$ and multiplies one factor for each, which is $\\binom{n}{2}$ factors rather than $n$.`,
        cases: `The condition also fixes the order inside each factor: the larger index comes first, so every difference is written $x_j - x_i$. Swapping them in one factor flips the sign of the whole product, which is why the inequality is part of the notation rather than a remark about it.`,
        alsoWritten: `Spelled out as $\\prod_{i<j}$ when the range $1$ to $n$ is clear, and occasionally as a nested double product, which obscures that each pair is counted once.`,
        confusedWith: `Reading it as a single-index product and expecting $n$ factors. For four nodes the formula has six, and the count is the first thing to check when a hand computation disagrees.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `size-indexed-determinant`,
        tex: `$D_n = a_nD_{n-1} - b_nc_nD_{n-2}$`,
        read: `D sub n equals a sub n times D sub n minus one, minus b sub n c sub n times D sub n minus two`,
        means: `The subscript on $D$ is a matrix size. $D_n$ is the determinant of the $n \\times n$ tridiagonal matrix, $D_{n-1}$ the determinant of a smaller one, so the recurrence relates numbers coming from matrices of three different dimensions in a single line.`,
        cases: `The subscripts on $a$, $b$ and $c$ mean something else in the same equation: they locate entries within one matrix. Two subscript conventions sit side by side, and only the letter tells them apart.`,
        alsoWritten: `Written $\\det(T_n)$ when the matrices are named explicitly, which makes the size-indexing visible at the cost of a longer line.`,
        confusedWith: `Treating $D_{n-1}$ and $D_{n-2}$ as earlier values of one fixed matrix, in the way a sequence recurrence usually works. Each term here belongs to a different matrix, and the family has to be defined before the recurrence means anything.`,
        sameGlyphElsewhere: `$D$ names a diagonal matrix at [diagonalization](!/linear-algebra/eigen/diagonalization) and a scalar determinant here, and the letter is also the older rival to $\\Delta$ in the Cramer tradition.`,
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
    title: `The Inverse via the Adjugate`,
    content: `The [adjugate identity](!/linear-algebra/determinants/cofactors) $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ immediately gives [an explicit formula for the inverse](https://linearalgebranotes.com/matrices/adjugate#rule-inverse-formula) when $\\det(A) \\neq 0$:

@academic[formula_callout:Inverse via Adjugate
$$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$$
/linear-algebra/formulas#inverse_via_adjugate]@

@academic[formulas_link:/linear-algebra/formulas#inverse_via_adjugate]@

Every entry of $A^{-1}$ is expressed as a cofactor of $A$ divided by $\\det(A)$.

## The 2×2 Case

For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the [cofactor](!/linear-algebra/determinants/cofactors) matrix is $\\begin{pmatrix} d & -c \\\\ -b & a \\end{pmatrix}$, and transposing gives $\\operatorname{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. The inverse is

@academic[formula_callout:The Inverse via the Adjugate
$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@

This is [the familiar swap-the-diagonal, negate-the-off-diagonal formula](https://linearalgebranotes.com/matrices/inverse#rule-two-by-two) that appears in every introductory linear algebra course.

## 3×3 Worked Example

For $A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{pmatrix}$, first compute $\\det(A)$ by expanding along the first row:

@academic[formula_callout:The Inverse via the Adjugate
$$\\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13$$]@

The nine cofactors are:

@academic[formula_callout:The Inverse via the Adjugate
$$C_{11} = +(1 \\cdot 1 - 3 \\cdot 0) = 1, \\quad C_{12} = -(0 \\cdot 1 - 3 \\cdot 2) = 6, \\quad C_{13} = +(0 \\cdot 0 - 1 \\cdot 2) = -2$$]@

@academic[formula_callout:The Inverse via the Adjugate
$$C_{21} = -(2 \\cdot 1 - 0 \\cdot 0) = -2, \\quad C_{22} = +(1 \\cdot 1 - 0 \\cdot 2) = 1, \\quad C_{23} = -(1 \\cdot 0 - 2 \\cdot 2) = 4$$]@

@academic[formula_callout:The Inverse via the Adjugate
$$C_{31} = +(2 \\cdot 3 - 0 \\cdot 1) = 6, \\quad C_{32} = -(1 \\cdot 3 - 0 \\cdot 0) = -3, \\quad C_{33} = +(1 \\cdot 1 - 2 \\cdot 0) = 1$$]@

[The adjugate is the transpose of the cofactor matrix](https://calculatematrix.com/matrix-calculators/adjugate#formula):

@academic[formula_callout:The Inverse via the Adjugate
$$\\operatorname{adj}(A) = \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$$]@

So $A^{-1} = \\frac{1}{13} \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix}$.

@academic[pitfall,aside:true,width:35%:Forgetting to transpose the cofactor matrix
Dividing the cofactor matrix by $13$ without transposing it gives a candidate whose product with $A$ has $(1,2)$ entry $\\frac{1}{13}(1 \\cdot 6 + 2 \\cdot 1 + 0 \\cdot (-3)) = \\frac{8}{13}$ instead of $0$. Transposed first, the cofactors give $\\operatorname{adj}(A)$ above.
[Read more](!#pitfall-forgetting-to-transpose-the-cofactor-matrix)]@

Verification: $A \\cdot A^{-1}$ should produce the identity. The $(1,1)$ entry is $\\frac{1}{13}(1 \\cdot 1 + 2 \\cdot 6 + 0 \\cdot (-2)) = \\frac{13}{13} = 1$. The $(1,2)$ entry is $\\frac{1}{13}(1 \\cdot (-2) + 2 \\cdot 1 + 0 \\cdot 4) = \\frac{0}{13} = 0$. The remaining entries check out similarly.

## Practical Assessment

The adjugate formula writes every entry of the inverse as an explicit ratio of cofactors and the determinant. This is valuable for symbolic work — it shows exactly how each entry of $A^{-1}$ depends on the entries of $A$. For numerical computation on matrices larger than $3 \\times 3$, [row reduction is vastly more efficient](https://calculatematrix.com/matrix-calculators/matrix-inverse#methods).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Cross Product as a Determinant`,
    content: `The [cross product](!/linear-algebra/vectors/cross-product) of two vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$ can be computed as a symbolic $3 \\times 3$ determinant:

@academic[formula_callout:The Cross Product as a Determinant
$$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{pmatrix}$$]@

Expanding along the first row using the cofactor formula:

@academic[formula_callout:The Cross Product as a Determinant
$$\\mathbf{a} \\times \\mathbf{b} = \\hat{\\mathbf{i}}(a_2 b_3 - a_3 b_2) - \\hat{\\mathbf{j}}(a_1 b_3 - a_3 b_1) + \\hat{\\mathbf{k}}(a_1 b_2 - a_2 b_1)$$]@

Each component of the resulting vector is a $2 \\times 2$ minor — the sub-determinant obtained by deleting the appropriate row and column from the lower two rows.

This is a formal rather than literal use of the determinant. The first row contains basis vectors, not numbers, so the "determinant" is not a scalar but a vector. The cofactor expansion still applies mechanically, and the alternating signs $+, -, +$ produce the correct cross product components.

## Worked Example

For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$:

@academic[formula_callout:The Cross Product as a Determinant
$$\\mathbf{a} \\times \\mathbf{b} = \\det\\begin{pmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ 2 & -1 & 3 \\\\ 4 & 0 & -2 \\end{pmatrix}$$]@

@academic[formula_callout:The Cross Product as a Determinant
$$= \\hat{\\mathbf{i}}((-1)(-2) - (3)(0)) - \\hat{\\mathbf{j}}((2)(-2) - (3)(4)) + \\hat{\\mathbf{k}}((2)(0) - (-1)(4))$$]@

@academic[formula_callout:The Cross Product as a Determinant
$$= \\hat{\\mathbf{i}}(2) - \\hat{\\mathbf{j}}(-16) + \\hat{\\mathbf{k}}(4) = (2, 16, 4)$$]@

@academic[pitfall,aside:true,width:35%:Dropping the minus sign on the middle component
Leaving out the minus in front of $\\hat{\\mathbf{j}}$ turns the result into $(2, -16, 4)$, whose dot product with $\\mathbf{a}$ is $4 + 16 + 12 = 32$, not $0$. With the sign, $\\mathbf{a} \\times \\mathbf{b} = (2, 16, 4)$.
[Read more](!#pitfall-dropping-the-minus-sign-on-the-middle-component)]@

The magnitude is $|\\mathbf{a} \\times \\mathbf{b}| = \\sqrt{4 + 256 + 16} = \\sqrt{276} = 2\\sqrt{69}$. This equals [the area of the parallelogram](https://linearalgebranotes.com/vectors/cross-product#rule-length) spanned by $\\mathbf{a}$ and $\\mathbf{b}$, connecting the cross product back to the [geometric interpretation](!/linear-algebra/determinants/geometry) of the determinant as an area measure.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Characteristic Polynomial`,
    content: `For an $n \\times n$ matrix $A$, the characteristic polynomial is defined as

@academic[formula_callout:Characteristic Polynomial
$$p(\\lambda) = \\det(A - \\lambda I)$$
/linear-algebra/formulas#characteristic_polynomial]@

@academic[formulas_link:/linear-algebra/formulas#characteristic_polynomial]@

This is a polynomial of degree $n$ in the variable $\\lambda$. Its roots are the [eigenvalues](!/linear-algebra/eigen) of $A$ — the scalars $\\lambda$ for which the matrix $A - \\lambda I$ becomes singular.

## 2×2 Example

For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$:

@academic[formula_callout:The Characteristic Polynomial
$$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$$]@

@academic[formula_callout:The Characteristic Polynomial
$$p(\\lambda) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$$]@

The eigenvalues are $\\lambda = 2$ and $\\lambda = 5$.

@academic[pitfall,aside:true,width:35%:Subtracting lambda from every entry
Taking $\\lambda$ off every entry gives $\\det\\begin{pmatrix} 4 - \\lambda & 1 - \\lambda \\\\ 2 - \\lambda & 3 - \\lambda \\end{pmatrix} = 10 - 4\\lambda$, a polynomial of degree $1$. Since $\\lambda I$ is diagonal, only the diagonal changes, and $p(\\lambda) = \\lambda^2 - 7\\lambda + 10$.
[Read more](!#pitfall-subtracting-lambda-from-every-entry)]@

Two quick checks come from the matrix itself. The eigenvalues add up to $2 + 5 = 7$, which is the sum $4 + 3$ of the diagonal entries of $A$, and they multiply to $2 \\cdot 5 = 10$, which is $\\det(A) = 4 \\cdot 3 - 1 \\cdot 2$. Both facts hold for every square matrix, as the two identities at the end of this section show.

## 3×3 Example

For $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$:

This is upper triangular, so $A - \\lambda I$ is also upper triangular with diagonal entries $2 - \\lambda$, $3 - \\lambda$, $1 - \\lambda$. The determinant of a [triangular matrix](!/linear-algebra/determinants/properties) is the product of its diagonal entries:

@academic[formula_callout:The Characteristic Polynomial
$$p(\\lambda) = (2 - \\lambda)(3 - \\lambda)(1 - \\lambda)$$]@

The eigenvalues are $\\lambda = 1, 2, 3$ — they sit directly on the diagonal, which is always the case for triangular matrices.

## Two Identities

Setting $\\lambda = 0$ in the characteristic polynomial gives $p(0) = \\det(A)$, which means [the constant term of the characteristic polynomial is the determinant](https://linearalgebranotes.com/eigen/characteristic-polynomial#rule-constant). Since the roots of $p$ are the eigenvalues $\\lambda_1, \\dots, \\lambda_n$, this yields

@academic[formula_callout:determinant_product_of_eigenvalues|Determinant Product of Eigenvalues|$$\\det(A) = \\lambda_1 \\, \\lambda_2 \\cdots \\lambda_n$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_product_of_eigenvalues]@

The determinant equals the product of all eigenvalues, counted with algebraic multiplicity. A second identity connects the coefficient of $\\lambda^{n-1}$ to the [trace](!/linear-algebra/matrix/trace):

@academic[formula_callout:The Characteristic Polynomial
$$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\operatorname{tr}(A)$$]@

Together, these two identities link the determinant and trace to the eigenvalue spectrum of the matrix.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Wronskian`,
    content: `The Wronskian extends the determinant's role as a linear independence test from vectors to functions. Given $n$ functions $f_1, f_2, \\dots, f_n$, each differentiable at least $n - 1$ times, the Wronskian is

@academic[formula_callout:The Wronskian
$$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$]@

Each column corresponds to one function, and each row raises the order of differentiation by one. The result is a function of $x$, not a constant.

## The Independence Test

`,
    contentAfterRule1: `

The logic mirrors the matrix case: a nonzero determinant means the "columns" — here the function-derivative profiles — are linearly independent.

The converse requires care. A Wronskian that vanishes everywhere does not automatically imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation. Without that structural assumption, counterexamples exist.

## Worked Example

Take $f_1 = e^x$, $f_2 = e^{2x}$, $f_3 = e^{3x}$. The Wronskian matrix is

@academic[formula_callout:The Wronskian
$$\\begin{pmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{pmatrix}$$]@

Factoring $e^x$ from column $1$, $e^{2x}$ from column $2$, and $e^{3x}$ from column $3$:

@academic[formula_callout:The Wronskian
$$W = e^{6x} \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$$]@

The remaining matrix is a Vandermonde matrix with nodes $1, 2, 3$. Its determinant is $(2 - 1)(3 - 1)(3 - 2) = 1 \\cdot 2 \\cdot 1 = 2$. So $W = 2e^{6x}$, which is nonzero for all $x$, confirming that $e^x, e^{2x}, e^{3x}$ are linearly independent.

## Context

The Wronskian arises most naturally in the theory of linear ordinary differential equations, where it determines whether a proposed set of solutions forms a fundamental system. Abel's identity gives a differential equation for the Wronskian itself, relating its evolution to the coefficient in the ODE. These developments belong to differential equations rather than linear algebra, but the underlying mechanism — testing independence via a determinant — is purely algebraic.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Vandermonde and Structured Determinants`,
    content: `Certain matrices with patterned entries have determinants that admit elegant closed-form expressions. The most important of these is the Vandermonde matrix.

## The Vandermonde Determinant

An $n \\times n$ Vandermonde matrix is built from $n$ distinct nodes $x_1, x_2, \\dots, x_n$:

@academic[formula_callout:Vandermonde and Structured Determinants
$$V = \\begin{pmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^{n-1} \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^{n-1} \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^{n-1} \\end{pmatrix}$$]@

Its determinant has the closed form

@academic[formula_callout:vandermonde_determinant|Vandermonde Determinant|$$\\det(V) = \\prod_{1 \\leq i < j \\leq n} (x_j - x_i)$$]@
@academic[formulas_link:/linear-algebra/formulas#vandermonde_determinant]@

The product runs over all pairs with $j > i$, so it contains $\\binom{n}{2}$ factors. Each factor is a difference between two nodes.

## 3×3 Verification

For nodes $x_1 = 1$, $x_2 = 2$, $x_3 = 4$:

@academic[formula_callout:Vandermonde and Structured Determinants
$$V = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{pmatrix}$$]@

Direct expansion: $\\det(V) = 1(32 - 16) - 1(16 - 4) + 1(4 - 2) = 16 - 12 + 2 = 6$.

The product formula: $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2) = (2 - 1)(4 - 1)(4 - 2) = 1 \\cdot 3 \\cdot 2 = 6$.

## Why It Matters

@academic[fact,id:vandermonde-distinct-nodes:A Vandermonde determinant is zero exactly when two nodes are equal
A determinant made of powers looks hard to predict. It equals the product of all the differences $x_j - x_i$ with $i < j$, and a product is zero exactly when one of its factors is zero. So the determinant vanishes when two nodes coincide, and only then.
---
builton: Determinant | /linear-algebra/definitions#determinant
summary: The Vandermonde determinant is nonzero precisely when all nodes are distinct.
===
Distinct nodes guarantee that a polynomial of degree at most $n - 1$ is uniquely determined by its values at $n$ distinct points — the theoretical foundation of [polynomial interpolation](https://calculatematrix.com/linear-systems/polynomial-interpolation#about). It also appears in the theory of symmetric polynomials and in the derivation of various discrete orthogonality relations.]@

Exchanging two nodes exchanges two rows of $V$, so the determinant changes sign. Its square does not change at all: $\\det(V)^2$ stays the same under every reordering of the nodes, which makes it a symmetric polynomial in them. When the nodes are the roots of a polynomial, any symmetric polynomial in the roots can be rewritten in terms of the coefficients, without solving for the roots.

## Other Structured Determinants

Several other matrix families have known determinant formulas. Circulant matrices, built from cyclic shifts of a single row, have determinants expressible through the discrete Fourier transform: if the first row is $(c_0, c_1, \\dots, c_{n-1})$, then $\\det(C) = \\prod_{k=0}^{n-1} p(\\omega^k)$ where $p(x) = c_0 + c_1 x + \\cdots + c_{n-1} x^{n-1}$ and $\\omega = e^{2\\pi i/n}$ is a primitive $n$-th root of unity.

Hilbert matrices, with entries $H_{ij} = \\frac{1}{i + j - 1}$, have a closed-form determinant involving products of factorials. These matrices are notoriously ill-conditioned — their condition numbers grow rapidly with $n$, reflecting extreme sensitivity to perturbation; their determinants also shrink rapidly, but a small determinant alone does not measure conditioning.

Tridiagonal matrices, with nonzero entries only on the main diagonal and the two adjacent diagonals, have determinants satisfying a three-term recurrence: if $D_n$ denotes the determinant of the $n \\times n$ tridiagonal matrix, then $D_n = a_n D_{n-1} - b_n c_n D_{n-2}$, where $a_n$ is the $n$-th diagonal entry and $b_n, c_n$ are the adjacent off-diagonal entries. This recurrence allows $O(n)$ computation, much faster than general methods.

Each of these families illustrates the same principle: when a matrix has special structure, its determinant often has a formula that exploits that structure directly, bypassing both cofactor expansion and row reduction.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Summary: Determinant Applications at a Glance`,
    content: `The six applications above span linear systems, inverses, vector geometry, eigenvalue analysis, function-space independence, and structured matrix families. The table below collects each one alongside what the determinant produces, the key formula that drives it, and the situation in which it is the right tool to reach for.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Four slips account for many wrong answers when determinants are put to work. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip puts a piece of a determinant formula in the wrong place. Cramer's rule replaces a column, the adjugate is the transposed cofactor matrix, the middle component of a cross product carries a minus sign, and $A - \\lambda I$ subtracts $\\lambda$ only on the diagonal. Substituting the answer back, or checking that a cross product is perpendicular to both vectors, catches each slip.`,
    link: ``,
  },
}


const introContent = {
  id: "intro",
  title: `Solving Problems with Determinants`,
  content: `Beyond characterizing invertibility, determinants provide explicit closed-form tools for solving systems, computing inverses, and testing function independence. Each formula trades computational efficiency for structural transparency — the expressions are exact, symbolic, and reveal how solutions depend on the entries of the matrix.

For step-by-step results on your own numbers, use the [Cramer's rule](https://calculatematrix.com/linear-systems/cramers-rule-calculator) and [matrix inverse](https://calculatematrix.com/matrix-calculators/matrix-inverse) calculators on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the cost of
// Cramer's rule (sentence under "Theoretical Significance"), determinant as
// the product of the eigenvalues (under "Two Identities") and the discriminant
// as a squared Vandermonde (fact box under "Why It Matters"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "In Cramer's rule, is $A_i$ a smaller matrix?",
    answer: "No, it is exactly the same size as $A$. The subscript marks a substitution rather than a deletion: column $i$ has been replaced by the constant vector, and everything else is untouched. That distinguishes it from a minor, where a row and a column really are removed and the result genuinely shrinks.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does a Wronskian of zero prove that functions are dependent?",
    answer: "No, and this is the usual overstatement. The implication runs one way only: a single nonzero value proves independence. Vanishing everywhere proves nothing on its own, and only becomes conclusive when the functions are already known to solve one linear differential equation. Testing one convenient point settles nothing either way.",
    sectionId: "notation"
  },
  obj3: {
    question: "How many factors does a Vandermonde determinant have?",
    answer: "One for every pair of nodes, so $\\binom{n}{2}$ rather than $n$. Four nodes give six factors, not four, and miscounting is the first thing to check when a hand computation disagrees. The ordering matters too: each difference is written with the larger index first, since swapping one factor flips the sign of the whole product.",
    sectionId: "notation"
  },
  obj4: {
    question: "Why is Cramer's rule not used to solve large systems?",
    answer: "Because it costs far more than elimination. Solving an $n \\times n$ system this way takes $n + 1$ separate determinants, and computing each one well is itself about as much work as one full elimination, so the total is roughly $n + 1$ times what Gaussian elimination needs for the whole system. The rule earns its place as a closed form instead: it writes each $x_i$ as an explicit ratio of the entries, which is what proofs and sensitivity analysis use.",
    sectionId: "1"
  },
  obj5: {
    question: "Is the determinant the product of the eigenvalues?",
    answer: "Yes, for every square matrix, as long as each eigenvalue is counted as often as its algebraic multiplicity and complex eigenvalues are included. Setting $\\lambda = 0$ in $p(\\lambda) = \\det(A - \\lambda I)$ gives $p(0) = \\det(A)$, and that constant term is the product of the roots. A companion identity says the eigenvalues add up to the trace: in the $2 \\times 2$ example the eigenvalues $2$ and $5$ multiply to $10 = \\det(A)$ and add to $7 = 4 + 3$.",
    sectionId: "4"
  },
  obj6: {
    question: "Why is the discriminant zero exactly when there is a repeated root?",
    answer: "Because the discriminant is a squared Vandermonde determinant of the roots. For $x^2 + bx + c$ with roots $r_1, r_2$, the coefficients are $b = -(r_1 + r_2)$ and $c = r_1 r_2$, so $b^2 - 4c = (r_1 + r_2)^2 - 4r_1 r_2 = (r_2 - r_1)^2$. A Vandermonde determinant vanishes exactly when two nodes coincide, so the discriminant is zero exactly when $r_1 = r_2$. The same holds for every polynomial with leading coefficient $1$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Applications of Determinants",
    "description": "Learn determinant applications: Cramer's rule for linear systems, adjugate inverse formula, cross product as determinant, characteristic polynomial for eigenvalues, Wronskian, and Vandermonde determinants.",
    "url": "https://www.learnmathclass.com/linear-algebra/determinants/applications",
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
      "name": "Determinant Applications"
    },
    "teaches": [
      "Cramer's rule for solving linear systems",
      "Matrix inverse via adjugate formula",
      "Cross product as symbolic determinant",
      "Characteristic polynomial and eigenvalues",
      "Wronskian for function independence",
      "Vandermonde and structured determinants"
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
        "name": "Applications of Determinants",
        "item": "https://www.learnmathclass.com/linear-algebra/determinants/applications"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    cramerTable: ciCramerTable,
  };

  const demoUnits = {
    cramer: demoUnitFrame({
      svg: cramerDiagrams.replace,
      caption: 'One column swapped for the right-hand side',
      text: 'The column belonging to the unknown being solved for has been replaced by the constants, and the determinant of that altered matrix divided by the original gives the value. Each unknown costs its own determinant, which is why the rule is elegant for two or three and unusable beyond. Solve a full system with it on the',
      href: '/linear-algebra/visual-tools/cramers-rule',
      linkText: 'Cramer\'s rule visualizer',
    }),
    adjugate: demoUnitFrame({
      svg: inverseDiagrams.cofactor,
      caption: 'The cofactor array, before transposing',
      text: 'Transposing this array and dividing by the determinant produces the inverse, which puts the invertibility condition in plain view: every step works until the division, and the division fails precisely when the determinant is zero. Follow it through to the finished inverse on the',
      href: '/linear-algebra/visual-tools/matrix-inverse',
      linkText: 'matrix inverse visualizer',
    }),
    cross: demoUnitFrame({
      svg: crossProductDiagrams.determinant,
      caption: 'The cross product written as a determinant',
      text: 'Basis vectors occupy the first row and the two operands fill the other two, so the cross product is a cofactor expansion wearing different clothes. The alternating sign board is what puts the minus on the middle component, and the whole thing vanishing means the two rows were proportional &#8212; that is, the vectors were parallel. Expand it yourself on the',
      href: '/linear-algebra/visual-tools/vector-cross-product',
      linkText: 'cross product visualizer',
    }),
  };

  // BeforeAfter (obj5): the section's Wronskian of e^x, e^2x, e^3x, one move at a time
  const wronskianSteps = {
    header: {
      kicker: 'The Wronskian',
      title: 'Testing eˣ, e²ˣ, e³ˣ for independence',
      lede: 'A Wronskian that is nonzero at some point proves the functions linearly independent; this one is nonzero everywhere.',
    },
    steps: [
      { id: 'matrix', label: 'Wronskian matrix', stamp: 'Before', expr: '$W = \\det\\begin{pmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{pmatrix}$',
        move: { label: 'Factor each column', note: 'eˣ from column 1, e²ˣ from column 2, e³ˣ from column 3' } },
      { id: 'vandermonde', label: 'Vandermonde matrix, nodes 1, 2, 3', expr: '$W = e^{6x} \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$',
        move: { label: 'Vandermonde determinant', note: '(2 − 1)(3 − 1)(3 − 2) = 2' } },
      { id: 'result', label: 'Never zero', stamp: 'After', expr: '$W = 2e^{6x} \\neq 0$',
        detailsLabel: 'A zero would not prove dependence',
        detailsTitle: '',
        details: 'The test runs one way. A Wronskian that vanishes everywhere does not imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation; without that, counterexamples exist.' },
    ],
  };

  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'replacing-a-row-instead-of-a-column', name: `Replacing a row instead of a column`, errorAt: 0,
        what: `In Cramer's rule, $A_i$ is $A$ with column $i$ replaced by $\\mathbf{b}$. The vector $\\mathbf{b}$ is written into row $i$ instead, the way the equations are read off one line at a time.`,
        wrong: [`For the $2 \\times 2$ example, with $\\mathbf{b} = (8, 7)$ in row $1$ and then in row $2$,
$$\\det\\begin{pmatrix} 8 & 7 \\\\ 1 & 5 \\end{pmatrix} = 40 - 7 = 33,$$
$$\\det\\begin{pmatrix} 3 & 2 \\\\ 8 & 7 \\end{pmatrix} = 21 - 16 = 5$$`, `So $x_1 = 33/13$ and $x_2 = 5/13$.`],
        right: [`With $\\mathbf{b}$ in column $1$ and then in column $2$,
$$\\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 26, \\quad \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 13$$`, `So $x_1 = 2$ and $x_2 = 1$.`],
        why: `Each equation is a row of $A$, and since $\\det(A^T) = \\det(A)$, rows and columns feel interchangeable. They are not here: replacing rows of $A$ is replacing columns of $A^T$, so the wrong working solves the different system $A^T \\mathbf{x} = \\mathbf{b}$.`,
        check: `Substitute into the first equation. $3 \\cdot \\frac{33}{13} + 2 \\cdot \\frac{5}{13} = \\frac{109}{13}$, not $8$, while $3 \\cdot 2 + 2 \\cdot 1 = 8$.` },
      { id: 'forgetting-to-transpose-the-cofactor-matrix', name: `Forgetting to transpose the cofactor matrix`, errorAt: 0,
        what: `The cofactors are arranged with $C_{ij}$ in row $i$ and column $j$, and this cofactor matrix is divided by $\\det(A)$ directly. The adjugate is its transpose: $C_{ij}$ belongs in row $j$ and column $i$.`,
        wrong: [`For the $3 \\times 3$ example, the candidate
$$\\frac{1}{13}\\begin{pmatrix} 1 & 6 & -2 \\\\ -2 & 1 & 4 \\\\ 6 & -3 & 1 \\end{pmatrix}$$`, `Multiplied by $A$ gives
$$\\frac{1}{13}\\begin{pmatrix} -3 & 8 & 6 \\\\ 16 & -8 & 7 \\\\ 8 & 9 & -3 \\end{pmatrix}$$`, `Which is not $I$.`],
        right: [`Transpose first.`, `$$\\operatorname{adj}(A) = \\begin{pmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{pmatrix},$$
$$A \\operatorname{adj}(A) = 13I$$`, `So $A^{-1} = \\frac{1}{13}\\operatorname{adj}(A)$.`],
        why: `Each cofactor is computed in its natural position, and the transpose is a separate step that is easy to skip. For a symmetric matrix the cofactor matrix is symmetric too, so the slip goes unnoticed in many small examples.`,
        check: `Compute one off-diagonal entry of $A$ times the candidate. Row $1$ of $A$ times column $2$ of the untransposed candidate is $\\frac{1}{13}(1 \\cdot 6 + 2 \\cdot 1 + 0 \\cdot (-3)) = \\frac{8}{13}$, where $0$ is needed.` },
      { id: 'dropping-the-minus-sign-on-the-middle-component', name: `Dropping the minus sign on the middle component`, errorAt: 1,
        what: `The first-row expansion of the cross product determinant carries the signs $+, -, +$. The middle $2 \\times 2$ minor is written down as the $\\hat{\\mathbf{j}}$ component without its minus sign.`,
        wrong: [`For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$,`, `The three minors are $2$, $-16$ and $4$, and they are copied straight into $(2, -16, 4)$.`],
        right: [`For $\\mathbf{a} = (2, -1, 3)$ and $\\mathbf{b} = (4, 0, -2)$,`, `The middle minor is subtracted, $-(-16) = 16$, so $\\mathbf{a} \\times \\mathbf{b} = (2, 16, 4)$.`],
        why: `The other two components keep their minors unchanged, and nothing in the middle minor itself shows the sign. The minus belongs to the position in the expansion, not to the entries.`,
        check: `$\\mathbf{a} \\times \\mathbf{b}$ is perpendicular to both vectors. For $(2, 16, 4)$, the dot products are $4 - 16 + 12 = 0$ with $\\mathbf{a}$ and $8 + 0 - 8 = 0$ with $\\mathbf{b}$. For $(2, -16, 4)$, the dot product with $\\mathbf{a}$ is $4 + 16 + 12 = 32$.` },
      { id: 'subtracting-lambda-from-every-entry', name: `Subtracting lambda from every entry`, errorAt: 1,
        what: `$A - \\lambda I$ is formed by subtracting $\\lambda$ from every entry of $A$. But $\\lambda I$ has $\\lambda$ only on the diagonal and zeros elsewhere, so only the diagonal entries change.`,
        wrong: [`For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$,`, `$$\\det\\begin{pmatrix} 4 - \\lambda & 1 - \\lambda \\\\ 2 - \\lambda & 3 - \\lambda \\end{pmatrix}$$
$$= (\\lambda^2 - 7\\lambda + 12)$$
$$- (\\lambda^2 - 3\\lambda + 2)$$
$$= 10 - 4\\lambda$$`, `A polynomial of degree $1$ with the single root $\\lambda = \\frac{5}{2}$.`],
        right: [`For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$,`, `$$\\det\\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix}$$
$$= \\lambda^2 - 7\\lambda + 10$$
$$= (\\lambda - 2)(\\lambda - 5)$$`, `With the eigenvalues $2$ and $5$.`],
        why: `$A - \\lambda$ looks like a number subtracted from a matrix, which is not defined, and it is read as subtraction from every entry. The $I$ is what places $\\lambda$ on the diagonal only.`,
        check: `The characteristic polynomial of an $n \\times n$ matrix has degree $n$, here $2$. The eigenvalues must also add up to the trace, $4 + 3 = 7$, and multiply to $\\det(A) = 10$; the single value $\\frac{5}{2}$ fails both.` },
    ],
  };

   return {
  props: {
    pageTheorems,
    pitfallData,
    wronskianSteps,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj1Table,
    obj6Table,
    determinantApplications,
    faqQuestions,
    schemas,
    seoData: {
      title: "Determinant Applications: Cramer's Rule, Inverse & More | Learn Math Class",
      description: "Learn determinant applications: Cramer's rule for linear systems, adjugate inverse formula, cross product as determinant, characteristic polynomial for eigenvalues, Wronskian, and Vandermonde determinants.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/determinants/applications",
      name: "Applications of Determinants"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps }

   export default function DeterminantApplicationsPage({ pageTheorems, pitfallData,
     seoData,
     sectionsContent,
     introContent,
     obj1Table,
     obj6Table,
     determinantApplications,
     faqQuestions,
     schemas, demoUnits, wronskianSteps, conceptIntroFigures
   }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Elimination solves a system step by step. Could each unknown instead be written down directly, in one formula?`,
        content: [
          `Take $2x + y = 5$ and $x + 3y = 5$ and compute three determinants.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each unknown is a ratio of two determinants: x = 10 ÷ 5 = 2 and y = 5 ÷ 5 = 1.`,
        content: [
          ciTable('cramerTable'),
          `Check: $2 \\cdot 2 + 1 = 5$ and $2 + 3 \\cdot 1 = 5$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Replace the column of the unknown by the right-hand side, take the determinant, and divide by det A.`,
        content: [
          `## 2×2 Example

For the system

@academic[formula_callout:Cramer's Rule
$$\\begin{pmatrix} 3 & 2 \\\\ 1 & 5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$$]@

the coefficient determinant is $\\det(A) = 3 \\cdot 5 - 2 \\cdot 1 = 13$. Replacing column $1$ with $\\mathbf{b}$:

@academic[formula_callout:Cramer's Rule
$$\\det(A_1) = \\det\\begin{pmatrix} 8 & 2 \\\\ 7 & 5 \\end{pmatrix} = 40 - 14 = 26$$]@

Replacing column $2$ with $\\mathbf{b}$:

@academic[formula_callout:Cramer's Rule
$$\\det(A_2) = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 7 \\end{pmatrix} = 21 - 8 = 13$$]@

So $x_1 = 26/13 = 2$ and $x_2 = 13/13 = 1$.

@academic[pitfall,aside:true,width:35%:Replacing a row instead of a column
Putting $\\mathbf{b}$ into row $1$ instead of column $1$ gives $\\det\\begin{pmatrix} 8 & 7 \\\\ 1 & 5 \\end{pmatrix} = 33$ and $x_1 = 33/13$. With column $1$ replaced, $\\det(A_1) = 26$ and $x_1 = 2$.
[Read more](!#pitfall-replacing-a-row-instead-of-a-column)]@

Both values can be checked in the original equations: $3 \\cdot 2 + 2 \\cdot 1 = 8$ and $1 \\cdot 2 + 5 \\cdot 1 = 7$. The denominator $\\det(A) = 13$ is shared by both components, while each numerator comes from its own modified matrix, in which $\\mathbf{b}$ stands where the coefficients of that unknown stood.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `[Cramer's rule](!/linear-algebra/definitions#cramers_rule): for an $n \\times n$ system $A\\mathbf{x} = \\mathbf{b}$ with $\\det(A) \\neq 0$, each unknown is $x_i = \\frac{\\det(A_i)}{\\det(A)}$, where $A_i$ is $A$ with column $i$ replaced by $\\mathbf{b}$.`,
        formula: [
          `Given a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ where $A$ is $n \\times n$ with $\\det(A) \\neq 0$, Cramer's rule expresses each component of the solution directly as a ratio of determinants:

@academic[formula_callout:cramers_rule|Cramers Rule|$$x_i = \\frac{\\det(A_i)}{\\det(A)}$$]@
@academic[formulas_link:/linear-algebra/formulas#cramers_rule]@

where $A_i$ is the matrix formed by replacing column $i$ of $A$ with the right-hand side vector $\\mathbf{b}$. Every other column stays in place.`,
        ],
        footer: `So for the system above, $x = \\frac{10}{5} = 2$ and $y = \\frac{5}{5} = 1$.`,
      },
      {
        id: 'kind',
        lead: `The rule works for any size of system, and its real value is theoretical.`,
        content: [
          `## 3×3 Example

@academic[formula_callout:Cramer's Rule
$$\\begin{pmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 2 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$$]@

The coefficient determinant is $\\det(A) = 1(0 - 1) - 0 + 2(-1 - 6) = -1 - 14 = -15$. The three modified determinants are:

@academic[formula_callout:Cramer's Rule
$$\\det(A_1) = \\det\\begin{pmatrix} 5 & 0 & 2 \\\\ 0 & 3 & 1 \\\\ 3 & 1 & 0 \\end{pmatrix} = 5(0 - 1) - 0 + 2(0 - 9) = -5 - 18 = -23$$]@

@academic[formula_callout:Cramer's Rule
$$\\det(A_2) = \\det\\begin{pmatrix} 1 & 5 & 2 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 0 \\end{pmatrix} = 1(0 - 3) - 5(0 - 2) + 2(-3 - 0) = -3 + 10 - 6 = 1$$]@

@academic[formula_callout:Cramer's Rule
$$\\det(A_3) = \\det\\begin{pmatrix} 1 & 0 & 5 \\\\ -1 & 3 & 0 \\\\ 2 & 1 & 3 \\end{pmatrix} = 1(9 - 0) - 0 + 5(-1 - 6) = 9 - 35 = -26$$]@

The solution is $x_1 = -23/(-15) = 23/15$, $x_2 = 1/(-15) = -1/15$, $x_3 = -26/(-15) = 26/15$.`,
          `## Theoretical Significance

@academic[fact,id:cramer-rational:Each solution component is a rational function of the data
Solving a system looks like a process, not a formula. By Cramer's rule each $x_k$ is one determinant divided by another, and a determinant is built from the entries by additions and multiplications alone. So the solution is reached with the four operations of arithmetic: no roots and no limits can appear.
---
builton: Cramer's rule | /linear-algebra/definitions#cramers_rule
builton: Determinant | /linear-algebra/definitions#determinant
summary: By Cramer's rule each unknown is a quotient of two determinants of the data.
===
The formula has consequences in pure algebra and in sensitivity analysis, where it shows how solutions respond to perturbations in the data. As a computational method, however, it requires $n + 1$ determinant evaluations, making it far more expensive than [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) for large systems.]@

The ratios in the rule were written down before determinants had a name or a notation. Early statements spelled out each numerator and each denominator as a sum of signed products of coefficients, six products for three unknowns, and left the reader to follow the pattern of signs to larger systems. The theory of determinants later grew out of exactly these sums.`,
          <DiagramFrame
            key={'feature-matrix-applications-summary-determinant-applications-at-matrix'}
            id="applications-summary-determinant-applications-at-matrix"
            title="Summary: Determinant Applications at a Glance"
            source="/linear-algebra/determinants/applications"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
          <div key={'unit-cramer'} dangerouslySetInnerHTML={{ __html: demoUnits.cramer }} />,
          `The rule is a statement about structure rather than a practical method; elimination beats it for anything you would actually solve.`,
        ],
      },
      {
        id: 'caveat',
        lead: `When det A = 0, the rule gives no answer.`,
        content: [
          `Every formula divides by $\\det(A)$. For a singular matrix the system has either no solution or infinitely many, and elimination is needed to tell which.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the inverse via the adjugate, the cross product as a determinant, the characteristic polynomial, the Wronskian, Vandermonde and structured determinants, a summary and common pitfalls.`,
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
          <Theorem key={'thm-cramers-rule'} id="cramers-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a system with Cramer's rule](!/linear-algebra/linear-systems/methods/cramers-rule) →@`,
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
            current={'/linear-algebra/determinants/applications'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-inverse-columns-solve'} id="inverse-columns-solve" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-adjugate'} dangerouslySetInnerHTML={{ __html: demoUnits.adjugate }} />,
          `The same warning applies here: exact, illuminating, and far too expensive to use beyond small matrices.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-cross'} dangerouslySetInnerHTML={{ __html: demoUnits.cross }} />,
          `Seen this way the cross product is not a new operation at all but a determinant with a basis row bolted on.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          `@academic[punchline:A determinant turns the search for eigenvalues into finding the roots of one polynomial.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-wronskian-test'} id="wronskian-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'obj5-diagram'}
            id="wronskian-steps"
            title="The Wronskian of three exponentials"
            source="/linear-algebra/determinants/applications"
            before={"The section's worked example, one move at a time: factor the columns, then read off a Vandermonde determinant."}
            after={"Since 2e⁶ˣ is never zero, the Wronskian test confirms that eˣ, e²ˣ and e³ˣ are linearly independent."}
          >
            <BeforeAfter
              data={wronskianSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-applications-vandermonde-structured-determinants-matrix'}
            id="applications-vandermonde-structured-determinants-matrix"
            title="Vandermonde and Structured Determinants"
            source="/linear-algebra/determinants/applications"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          `The six uses below divide along a line that is easy to miss when they are listed together. In the first group the determinant produces a number that something else could have produced faster; in the second it produces a decision that nothing else produces at all. Reading them as one undifferentiated list of applications tends to leave the impression that determinants are a computational tool, which is close to the opposite of the truth.`,
          <DiagramFrame
            key={'obj7-diagram'}
            id="determinant-applications"
            title="Six places a determinant does the work"
            source="/linear-algebra/determinants/applications"
          >
            <IdentitySheet data={determinantApplications} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Cramer's rule and the adjugate inverse are the clearest cases. Both are correct, both are taught, and both are slower than elimination by a margin that grows with $n$ — Cramer's rule needs $n{+}1$ determinants where elimination needs one pass. What they offer instead is a closed form: the solution written as an explicit function of the matrix entries, which is what makes them useful for symbolic work and for asking how the answer responds when an entry changes.`,
          `The second group has no such competitor. The characteristic polynomial exists because the determinant turns a statement about nontrivial solutions into a polynomial equation, and without that step there is nothing to solve for. The Wronskian tests something no elimination can reach, since its entries are functions rather than numbers. These are the applications that justify the determinant rather than merely using it.`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-mistakes'}
            id="determinant-application-pitfalls"
            title="Common pitfalls in applying determinants"
            source="/linear-algebra/determinants/applications"
            after={sectionsContent.obj8.after}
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
        title:`Determinant Applications FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Applications of Determinants</h1>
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