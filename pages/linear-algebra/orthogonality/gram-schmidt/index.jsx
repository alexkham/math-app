// // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 aggregation, obj9 comparison, obj11 summary capstone)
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

// //  const keyWords = [
// //   "Gram-Schmidt process",
// //   "Gram-Schmidt orthogonalization",
// //   "QR decomposition",
// //   "orthogonal basis construction",
// //   "orthonormalization",
// //   "Gram-Schmidt algorithm",
// //   "QR factorization",
// //   "modified Gram-Schmidt",
// //   "orthogonalize vectors",
// //   "QR least squares",
// //   "Legendre polynomials Gram-Schmidt",
// //   "Householder reflections",
// //   "orthonormal basis from basis",
// //   "Gram-Schmidt example"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj7 — aggregation: what the Q and R factors of A = QR contain
// // const obj7Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Component of A = Q R</th>
// //       <th style="${tableHeaders.aggregation}">Description</th>
// //       <th style="${tableHeaders.aggregation}">Properties / formula</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Q &nbsp;(m × n)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are the normalized Gram–Schmidt outputs q<sub>j</sub> = u<sub>j</sub> / ‖u<sub>j</sub>‖</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Qᵀ Q = I<sub>n</sub>; Q Qᵀ is the <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> matrix onto Col(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">R &nbsp;(n × n)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper triangular matrix of coefficients tying the original columns back to the q<sub>i</sub>&apos;s</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>ij</sub> = q<sub>i</sub> · a<sub>j</sub> for i ≤ j; R<sub>ij</sub> = 0 for i &gt; j</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal entry R<sub>jj</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the length of the j-th Gram–Schmidt output</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>jj</sub> = ‖u<sub>j</sub>‖ &gt; 0; positivity gives uniqueness of QR</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Off-diagonal entry R<sub>ij</sub>&nbsp; (i &lt; j)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dot products computed during Gram–Schmidt</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>ij</sub> = q<sub>i</sub> · a<sub>j</sub> — coefficient of q<sub>i</sub> in the expansion of a<sub>j</sub></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Column-recovery formula</td>
// //       <td style="padding: 12px 15px; color: #34495e;">how each original column a<sub>j</sub> is recovered from Q and R</td>
// //       <td style="padding: 12px 15px; color: #34495e;">a<sub>j</sub> = R<sub>1j</sub> q<sub>1</sub> + R<sub>2j</sub> q<sub>2</sub> + … + R<sub>jj</sub> q<sub>j</sub></td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj9 — comparison: orthogonalization methods by stability and use case
// // const obj9Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Method</th>
// //       <th style="${tableHeaders.comparison}">How it computes the orthogonal set / QR</th>
// //       <th style="${tableHeaders.comparison}">Numerical stability</th>
// //       <th style="${tableHeaders.comparison}">Typical use</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Classical Gram–Schmidt</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at step j, all projections of the original v<sub>j</sub> onto u<sub>1</sub>, …, u<sub>j−1</sub> are computed and subtracted at once</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">poor — orthogonality can be lost when input vectors are nearly dependent; errors accumulate</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">textbook / illustrative use; abstract inner product spaces where exact arithmetic is available</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modified Gram–Schmidt</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>j</sub> is updated in place after each individual projection is subtracted</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">significantly better than classical; identical result in exact arithmetic</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">educational software, moderate-precision floating-point work</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Householder reflections</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a sequence of orthogonal reflections is applied to A to zero out below-diagonal entries column by column</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">backward stable — the gold standard in numerical linear algebra</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">default QR routine in LAPACK, NumPy, MATLAB, and most numerical libraries</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Givens rotations</td>
// //       <td style="padding: 12px 15px; color: #34495e;">a sequence of 2 × 2 plane rotations zeros out individual entries one at a time</td>
// //       <td style="padding: 12px 15px; color: #34495e;">backward stable; lets the algorithm target nonzero entries only</td>
// //       <td style="padding: 12px 15px; color: #34495e;">sparse matrices with structured zeros; updating an existing QR factorization</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj11 — summary capstone: Gram–Schmidt across settings (input → IP → output)
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Input</th>
// //       <th style="${tableHeaders.summary}">Inner product / setting</th>
// //       <th style="${tableHeaders.summary}">Output of Gram–Schmidt</th>
// //       <th style="${tableHeaders.summary}">What is obtained</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Independent vectors v<sub>1</sub>, …, v<sub>k</sub> in ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard dot product u · v</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthogonal set {u<sub>1</sub>, …, u<sub>k</sub>} with same span at every step</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthogonal basis for Span{v<sub>1</sub>, …, v<sub>k</sub>}</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Same input, plus normalization step q<sub>j</sub> = u<sub>j</sub> / ‖u<sub>j</sub>‖</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard dot product</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/orthogonality/orthogonal-sets" style="${linkStyle}">orthonormal</a> set {q<sub>1</sub>, …, q<sub>k</sub>} with q<sub>i</sub> · q<sub>j</sub> = δ<sub>ij</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthonormal basis for the same subspace</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Columns of a full-column-rank matrix A (m × n)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard dot product on column vectors</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q (m × n, orthonormal columns) and R (n × n, upper triangular, positive diagonal)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">thin <a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a> A = Q R</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">{1, x, x²} in 𝒫<sub>2</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⟨p, q⟩ = ∫<sub>−1</sub><sup>1</sup> p(x) q(x) dx</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P<sub>0</sub>(x) = 1, P<sub>1</sub>(x) = x, P<sub>2</sub>(x) = ½(3x² − 1) (up to normalization)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the first three <strong>Legendre polynomials</strong></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Selected functions in C[0, 2π]</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⟨f, g⟩ = ∫<sub>0</sub><sup>2π</sup> f(x) g(x) dx</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sines and cosines remain orthogonal across the chosen frequencies</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthogonal basis underlying <strong>Fourier analysis</strong></td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Independent v<sub>1</sub>, …, v<sub>k</sub> in any inner product space V</td>
// //       <td style="padding: 12px 15px; color: #34495e;">general ⟨·, ·⟩</td>
// //       <td style="padding: 12px 15px; color: #34495e;">orthonormal {q<sub>1</sub>, …, q<sub>k</sub>} with same span</td>
// //       <td style="padding: 12px 15px; color: #34495e;">constructive proof that every finite-dimensional <a href="/linear-algebra/orthogonality/inner-product" style="${linkStyle}">inner product space</a> has an orthonormal basis</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `


// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `The Goal`,
// // //     content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

// // // Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

// // // The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces). Given any basis, Gram-Schmidt produces an orthonormal one for the same space.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Algorithm: Two Vectors`,
// // //     content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

// // // Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

// // // Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

// // // $$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$

// // // The subtracted term is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. Removing it leaves only the component perpendicular to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // // ## Worked Example

// // // $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

// // // $\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

// // // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Algorithm: General Case`,
// // //     content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// // // $$\\mathbf{u}_1 = \\mathbf{v}_1$$

// // // $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\qquad \\text{for } j = 2, 3, \\dots, k$$

// // // At each step, $\\mathbf{v}_j$ has its projections onto all previously computed orthogonal vectors subtracted. What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

// // // Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and the process never breaks down.

// // // At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$'s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Normalization`,
// // //     content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

// // // $$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$

// // // Each vector is divided by its length, making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // // Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Worked Example: Three Vectors in R³`,
// // //     content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

// // // $\\mathbf{u}_1 = (1, 1, 1)$.

// // // For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

// // // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

// // // For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

// // // $\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

// // // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

// // // Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Why It Works`,
// // //     content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, the projection formula decomposes cleanly into independent terms — one projection per basis vector.

// // // What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

// // // The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$'s.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `The QR Decomposition`,
// // //     content: `Applying Gram-Schmidt to the columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

// // // $$A = QR$$

// // // $Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$'s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

// // // The entries of $R$ are the dot products computed during Gram-Schmidt: $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{a}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{a}_j$'s projection onto $\\mathbf{q}_i$ is zero when $i > j$ — that direction hasn't been subtracted yet).

// // // The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{a}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `QR and Least Squares`,
// // //     content: `The QR decomposition provides a numerically superior method for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

// // // The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

// // // $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// // // This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

// // // The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Numerical Stability`,
// // //     content: `Classical Gram-Schmidt (as presented above) can lose orthogonality in floating-point arithmetic. When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$'s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

// // // Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

// // // Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Gram-Schmidt on Abstract Inner Product Spaces`,
// // //     content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

// // // $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$

// // // Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

// // // On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Summary: Gram-Schmidt Across Settings`,
// // //     content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }

// // // formulas-injected: v1 | 2026-06-16 | 1 callout (obj3 gram_schmidt_process direct)

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Goal`,
// //     content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

// // Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

// // The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces). Given any basis, Gram-Schmidt produces an orthonormal one for the same space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Algorithm: Two Vectors`,
// //     content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

// // Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

// // Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

// // $$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$

// // The subtracted term is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. Removing it leaves only the component perpendicular to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // ## Worked Example

// // $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

// // $\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Algorithm: General Case`,
// //     content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// // $$\\mathbf{u}_1 = \\mathbf{v}_1$$

// // @academic[formula_callout:gram_schmidt_process|Gram-Schmidt Process|$$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\quad \\text{for } j = 2, 3, \\dots, k$$]@
// // @academic[formulas_link:/linear-algebra/formulas#gram_schmidt_process]@

// // At each step, $\\mathbf{v}_j$ has its projections onto all previously computed orthogonal vectors subtracted. What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

// // Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and the process never breaks down.

// // At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$&apos;s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Normalization`,
// //     content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

// // $$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$

// // Each vector is divided by its length, making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Worked Example: Three Vectors in R³`,
// //     content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

// // $\\mathbf{u}_1 = (1, 1, 1)$.

// // For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

// // For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

// // $\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

// // Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Why It Works`,
// //     content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, the projection formula decomposes cleanly into independent terms — one projection per basis vector.

// // What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

// // The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$&apos;s.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The QR Decomposition`,
// //     content: `Applying Gram-Schmidt to the columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

// // $$A = QR$$

// // $Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$&apos;s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

// // The entries of $R$ are the dot products computed during Gram-Schmidt: $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{a}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{a}_j$&apos;s projection onto $\\mathbf{q}_i$ is zero when $i > j$ — that direction hasn&apos;t been subtracted yet).

// // The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{a}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `QR and Least Squares`,
// //     content: `The QR decomposition provides a numerically superior method for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

// // The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

// // $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// // This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

// // The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Numerical Stability`,
// //     content: `Classical Gram-Schmidt (as presented above) can lose orthogonality in floating-point arithmetic. When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$&apos;s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

// // Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

// // Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Gram-Schmidt on Abstract Inner Product Spaces`,
// //     content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

// // $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$

// // Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

// // On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Gram-Schmidt Across Settings`,
// //     content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// //  const introContent = {
// //   title: `Converting Any Basis into an Orthogonal One`,
// //   content: `The Gram-Schmidt process takes a set of linearly independent vectors and produces an orthogonal (or orthonormal) set spanning the same subspace. It works by sequentially stripping each vector of its components along previously computed directions, leaving only the perpendicular remainder. The result is a constructive proof that orthonormal bases always exist — and the matrix version of this process is the QR decomposition.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What does the Gram-Schmidt process do?",
// //     answer: "The Gram-Schmidt process converts a set of linearly independent vectors into an orthogonal (or orthonormal) set spanning the same subspace. It works by sequentially subtracting from each vector its projections onto all previously computed orthogonal directions, leaving only the perpendicular remainder.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "What is the Gram-Schmidt formula?",
// //     answer: "For each vector vⱼ, compute uⱼ = vⱼ − Σ(uᵢ·vⱼ / uᵢ·uᵢ)uᵢ, summing over all previously computed orthogonal vectors u₁ through uⱼ₋₁. Each term subtracts the projection of vⱼ onto one orthogonal direction. Optionally normalize each uⱼ to unit length.",
// //     sectionId: "3"
// //   },
// //   obj3: {
// //     question: "What is the QR decomposition?",
// //     answer: "The QR decomposition A = QR results from applying Gram-Schmidt to the columns of A. The matrix Q has orthonormal columns (the normalized output of Gram-Schmidt), and R is upper triangular with entries recording the dot products computed during the process.",
// //     sectionId: "7"
// //   },
// //   obj4: {
// //     question: "Why is QR better than normal equations for least squares?",
// //     answer: "Forming AᵀA squares the condition number of A, amplifying rounding errors. The QR decomposition reduces least squares to the triangular system Rx̂ = Qᵀb, which preserves the original conditioning. This makes QR the standard algorithm in numerical software.",
// //     sectionId: "8"
// //   },
// //   obj5: {
// //     question: "What is the difference between classical and modified Gram-Schmidt?",
// //     answer: "Classical Gram-Schmidt computes all projections using the original vector vⱼ. Modified Gram-Schmidt updates vⱼ in place after each projection subtraction. The results are identical in exact arithmetic, but modified Gram-Schmidt is significantly more stable in floating-point computation.",
// //     sectionId: "9"
// //   }
// // }

// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Gram-Schmidt Process",
// //     "description": "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt",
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
// //       "name": "Gram-Schmidt Process"
// //     },
// //     "teaches": [
// //       "Gram-Schmidt orthogonalization algorithm",
// //       "Step-by-step projection subtraction",
// //       "Normalization to orthonormal sets",
// //       "QR decomposition from Gram-Schmidt",
// //       "QR-based least-squares solution",
// //       "Classical vs modified Gram-Schmidt stability",
// //       "Gram-Schmidt on abstract inner product spaces"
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
// //         "name": "Gram-Schmidt Process",
// //         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt"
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

// //   //  return {
// //   //     props:{
// //   //        sectionsContent,
// //   //        introContent,
// //   //         seoData: {
// //   //       title: "Gram Schmidt | Learn Math Class",
// //   //       description: "Metadescription",
// //   //       keywords: keyWords.join(", "),
// //   //       url: "/linear-algebra/orthogonality/gram-schmidt",
// //   //        name: "name"
// //   //     },
        
// //   //      }
// //   //   }

// //   return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj7Table,
// //     obj9Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Gram-Schmidt Process & QR Decomposition | Learn Math Class",
// //       description: "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/orthogonality/gram-schmidt",
// //       name: "Gram-Schmidt Process"
// //     },
// //   }
// // }
// //    }

// // // export default function GramSchmidtPage({seoData,sectionsContent , introContent}) {
// // export default function GramSchmidtsPage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj7Table,
// //   obj9Table,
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
// //           <div
// //             key={'obj7-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj7Table }}
// //           />,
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
// //             key={'obj9-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj9Table }}
// //           />,
// //         ]
// //     },
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Gram Schmidt Process</h1>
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


// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 aggregation, obj9 comparison, obj11 summary capstone)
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

//  const keyWords = [
//   "Gram-Schmidt process",
//   "Gram-Schmidt orthogonalization",
//   "QR decomposition",
//   "orthogonal basis construction",
//   "orthonormalization",
//   "Gram-Schmidt algorithm",
//   "QR factorization",
//   "modified Gram-Schmidt",
//   "orthogonalize vectors",
//   "QR least squares",
//   "Legendre polynomials Gram-Schmidt",
//   "Householder reflections",
//   "orthonormal basis from basis",
//   "Gram-Schmidt example"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj7 — aggregation: what the Q and R factors of A = QR contain
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Component of A = Q R</th>
//       <th style="${tableHeaders.aggregation}">Description</th>
//       <th style="${tableHeaders.aggregation}">Properties / formula</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Q &nbsp;(m × n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are the normalized Gram–Schmidt outputs q<sub>j</sub> = u<sub>j</sub> / ‖u<sub>j</sub>‖</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Qᵀ Q = I<sub>n</sub>; Q Qᵀ is the <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> matrix onto Col(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">R &nbsp;(n × n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper triangular matrix of coefficients tying the original columns back to the q<sub>i</sub>&apos;s</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>ij</sub> = q<sub>i</sub> · a<sub>j</sub> for i ≤ j; R<sub>ij</sub> = 0 for i &gt; j</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal entry R<sub>jj</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the length of the j-th Gram–Schmidt output</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>jj</sub> = ‖u<sub>j</sub>‖ &gt; 0; positivity gives uniqueness of QR</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Off-diagonal entry R<sub>ij</sub>&nbsp; (i &lt; j)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dot products computed during Gram–Schmidt</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R<sub>ij</sub> = q<sub>i</sub> · a<sub>j</sub> — coefficient of q<sub>i</sub> in the expansion of a<sub>j</sub></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Column-recovery formula</td>
//       <td style="padding: 12px 15px; color: #34495e;">how each original column a<sub>j</sub> is recovered from Q and R</td>
//       <td style="padding: 12px 15px; color: #34495e;">a<sub>j</sub> = R<sub>1j</sub> q<sub>1</sub> + R<sub>2j</sub> q<sub>2</sub> + … + R<sub>jj</sub> q<sub>j</sub></td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — comparison: orthogonalization methods by stability and use case
// const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Method</th>
//       <th style="${tableHeaders.comparison}">How it computes the orthogonal set / QR</th>
//       <th style="${tableHeaders.comparison}">Numerical stability</th>
//       <th style="${tableHeaders.comparison}">Typical use</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Classical Gram–Schmidt</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at step j, all projections of the original v<sub>j</sub> onto u<sub>1</sub>, …, u<sub>j−1</sub> are computed and subtracted at once</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">poor — orthogonality can be lost when input vectors are nearly dependent; errors accumulate</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">textbook / illustrative use; abstract inner product spaces where exact arithmetic is available</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modified Gram–Schmidt</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>j</sub> is updated in place after each individual projection is subtracted</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">significantly better than classical; identical result in exact arithmetic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">educational software, moderate-precision floating-point work</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Householder reflections</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a sequence of orthogonal reflections is applied to A to zero out below-diagonal entries column by column</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">backward stable — the gold standard in numerical linear algebra</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">default QR routine in LAPACK, NumPy, MATLAB, and most numerical libraries</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Givens rotations</td>
//       <td style="padding: 12px 15px; color: #34495e;">a sequence of 2 × 2 plane rotations zeros out individual entries one at a time</td>
//       <td style="padding: 12px 15px; color: #34495e;">backward stable; lets the algorithm target nonzero entries only</td>
//       <td style="padding: 12px 15px; color: #34495e;">sparse matrices with structured zeros; updating an existing QR factorization</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: Gram–Schmidt across settings (input → IP → output)
// // obj11 — the same algorithm across settings, sorted by what the inner product is
// const gramSchmidtSettings = {
//   kicker: 'Orthogonality \u00B7 Gram\u2013Schmidt',
//   title: 'The same algorithm across settings',
//   tallyLabel: 'settings',
//   intro: 'The procedure never changes \u2014 subtract projections, optionally normalise. What changes from row to row is only the inner product being used, and with it what the word &quot;orthogonal&quot; turns out to mean.',
//   footnote: 'The algorithm only ever calls two things: the inner product and scalar multiplication. It never inspects what a vector is, which is why the same code orthogonalizes tuples, polynomials and functions without modification \u2014 and why it constitutes a constructive proof that every finite-dimensional [inner product space](!/linear-algebra/orthogonality/inner-product) has an orthonormal basis.',
//   groups: [
//     {
//       heading: 'The dot product on \u211D\u207F',
//       identities: [
//         {
//           name: 'Orthogonal basis',
//           anchor: '#3',
//           formula: '$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i<j} \\operatorname{proj}_{\\mathbf{u}_i}(\\mathbf{v}_j)$',
//           condition: 'input independent',
//           note: 'Each vector loses everything it shares with the ones already processed, leaving the perpendicular remainder. The span is preserved at every prefix, so the output describes the same subspace as the input \u2014 differently oriented, not differently sized.',
//         },
//         {
//           name: 'Orthonormal basis',
//           anchor: '#4',
//           formula: '$\\mathbf{q}_j = \\mathbf{u}_j / \\|\\mathbf{u}_j\\|$',
//           condition: 'one extra division per vector',
//           note: 'Normalisation is a separate step and strictly optional \u2014 orthogonality is already achieved. It is worth doing because projection onto an orthonormal set is a bare dot product, with no denominator to carry.',
//         },
//         {
//           name: 'QR decomposition',
//           anchor: '#7',
//           formula: '$A = QR$, $R$ upper triangular',
//           condition: '$A$ of full column rank',
//           key: true,
//           note: 'Run the algorithm on the columns of $A$ and the outputs are the columns of $Q$; the projection coefficients discarded along the way are exactly the entries of $R$. The factorization is the algorithm with its bookkeeping written down \u2014 see [QR](!/linear-algebra/decompositions/qr).',
//         },
//       ],
//     },
//     {
//       heading: 'Other inner products',
//       identities: [
//         {
//           name: 'Polynomials',
//           anchor: '#10',
//           formula: '$\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$',
//           condition: 'applied to $\\{1, x, x^2, \\ldots\\}$',
//           note: 'The monomials are independent but not orthogonal under this product. Orthogonalizing them produces the Legendre polynomials \u2014 which is to say Legendre polynomials are not a discovery so much as what Gram\u2013Schmidt returns when handed the obvious basis.',
//         },
//         {
//           name: 'Functions',
//           anchor: '#10',
//           formula: '$\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$',
//           condition: 'sines and cosines',
//           note: 'Here the algorithm has almost nothing to do: distinct frequencies are already orthogonal under this product, so it only normalises. That is the fact the Fourier basis rests on, and the reason a Fourier coefficient is a single integral rather than a linear system.',
//         },
//         {
//           name: 'Any inner product space',
//           anchor: '#10',
//           formula: 'orthonormal $\\{\\mathbf{q}_1, \\ldots, \\mathbf{q}_n\\}$',
//           condition: 'finite-dimensional, any $\\langle \\cdot, \\cdot \\rangle$',
//           key: true,
//           note: 'The general statement the rows above are instances of. Because the algorithm terminates and uses only the axioms, it proves the existence of an orthonormal basis rather than assuming it \u2014 a constructive proof, not an abstract one.',
//         },
//       ],
//     },
//   ],
// }


// // const sectionsContent = {
// //   obj1: {
// //     title: `The Goal`,
// //     content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

// // Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

// // The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces). Given any basis, Gram-Schmidt produces an orthonormal one for the same space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Algorithm: Two Vectors`,
// //     content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

// // Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

// // Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

// // $$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$

// // The subtracted term is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. Removing it leaves only the component perpendicular to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// // ## Worked Example

// // $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

// // $\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Algorithm: General Case`,
// //     content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// // $$\\mathbf{u}_1 = \\mathbf{v}_1$$

// // $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\qquad \\text{for } j = 2, 3, \\dots, k$$

// // At each step, $\\mathbf{v}_j$ has its projections onto all previously computed orthogonal vectors subtracted. What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

// // Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and the process never breaks down.

// // At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$'s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Normalization`,
// //     content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

// // $$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$

// // Each vector is divided by its length, making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// // Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Worked Example: Three Vectors in R³`,
// //     content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

// // $\\mathbf{u}_1 = (1, 1, 1)$.

// // For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

// // For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

// // $\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

// // Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

// // Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Why It Works`,
// //     content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, the projection formula decomposes cleanly into independent terms — one projection per basis vector.

// // What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

// // The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$'s.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The QR Decomposition`,
// //     content: `Applying Gram-Schmidt to the columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

// // $$A = QR$$

// // $Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$'s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

// // The entries of $R$ are the dot products computed during Gram-Schmidt: $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{a}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{a}_j$'s projection onto $\\mathbf{q}_i$ is zero when $i > j$ — that direction hasn't been subtracted yet).

// // The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{a}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `QR and Least Squares`,
// //     content: `The QR decomposition provides a numerically superior method for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

// // The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

// // $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// // This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

// // The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Numerical Stability`,
// //     content: `Classical Gram-Schmidt (as presented above) can lose orthogonality in floating-point arithmetic. When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$'s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

// // Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

// // Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Gram-Schmidt on Abstract Inner Product Spaces`,
// //     content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

// // $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$

// // Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

// // On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Gram-Schmidt Across Settings`,
// //     content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // formulas-injected: v1 | 2026-06-16 | 1 callout (obj3 gram_schmidt_process direct)

// const sectionsContent = {
//   obj1: {
//     title: `The Goal`,
//     content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

// Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

// The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces). Given any basis, Gram-Schmidt produces an orthonormal one for the same space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Algorithm: Two Vectors`,
//     content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

// Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

// Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

// $$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$

// The subtracted term is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. Removing it leaves only the component perpendicular to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// ## Worked Example

// $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

// $\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Algorithm: General Case`,
//     content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// $$\\mathbf{u}_1 = \\mathbf{v}_1$$

// @academic[formula_callout:gram_schmidt_process|Gram-Schmidt Process|$$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\quad \\text{for } j = 2, 3, \\dots, k$$]@
// @academic[formulas_link:/linear-algebra/formulas#gram_schmidt_process]@

// At each step, $\\mathbf{v}_j$ has its projections onto all previously computed orthogonal vectors subtracted. What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

// Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and the process never breaks down.

// At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$&apos;s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Normalization`,
//     content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

// $$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$

// Each vector is divided by its length, making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Three Vectors in R³`,
//     content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

// $\\mathbf{u}_1 = (1, 1, 1)$.

// For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

// For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

// $\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

// Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Why It Works`,
//     content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, the projection formula decomposes cleanly into independent terms — one projection per basis vector.

// What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

// The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$&apos;s.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The QR Decomposition`,
//     content: `Applying Gram-Schmidt to the columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

// $$A = QR$$

// $Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$&apos;s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

// The entries of $R$ are the dot products computed during Gram-Schmidt: $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{a}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{a}_j$&apos;s projection onto $\\mathbf{q}_i$ is zero when $i > j$ — that direction hasn&apos;t been subtracted yet).

// The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{a}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `QR and Least Squares`,
//     content: `The QR decomposition provides a numerically superior method for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

// The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

// $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

// The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Numerical Stability`,
//     content: `Classical Gram-Schmidt (as presented above) can lose orthogonality in floating-point arithmetic. When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$&apos;s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

// Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

// Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Gram-Schmidt on Abstract Inner Product Spaces`,
//     content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

// $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$

// Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

// On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Gram-Schmidt Across Settings`,
//     content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `Converting Any Basis into an Orthogonal One`,
//   content: `The Gram-Schmidt process takes a set of linearly independent vectors and produces an orthogonal (or orthonormal) set spanning the same subspace. It works by sequentially stripping each vector of its components along previously computed directions, leaving only the perpendicular remainder. The result is a constructive proof that orthonormal bases always exist — and the matrix version of this process is the QR decomposition.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What does the Gram-Schmidt process do?",
//     answer: "The Gram-Schmidt process converts a set of linearly independent vectors into an orthogonal (or orthonormal) set spanning the same subspace. It works by sequentially subtracting from each vector its projections onto all previously computed orthogonal directions, leaving only the perpendicular remainder.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the Gram-Schmidt formula?",
//     answer: "For each vector vⱼ, compute uⱼ = vⱼ − Σ(uᵢ·vⱼ / uᵢ·uᵢ)uᵢ, summing over all previously computed orthogonal vectors u₁ through uⱼ₋₁. Each term subtracts the projection of vⱼ onto one orthogonal direction. Optionally normalize each uⱼ to unit length.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "What is the QR decomposition?",
//     answer: "The QR decomposition A = QR results from applying Gram-Schmidt to the columns of A. The matrix Q has orthonormal columns (the normalized output of Gram-Schmidt), and R is upper triangular with entries recording the dot products computed during the process.",
//     sectionId: "7"
//   },
//   obj4: {
//     question: "Why is QR better than normal equations for least squares?",
//     answer: "Forming AᵀA squares the condition number of A, amplifying rounding errors. The QR decomposition reduces least squares to the triangular system Rx̂ = Qᵀb, which preserves the original conditioning. This makes QR the standard algorithm in numerical software.",
//     sectionId: "8"
//   },
//   obj5: {
//     question: "What is the difference between classical and modified Gram-Schmidt?",
//     answer: "Classical Gram-Schmidt computes all projections using the original vector vⱼ. Modified Gram-Schmidt updates vⱼ in place after each projection subtraction. The results are identical in exact arithmetic, but modified Gram-Schmidt is significantly more stable in floating-point computation.",
//     sectionId: "9"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Gram-Schmidt Process",
//     "description": "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt",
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
//       "name": "Gram-Schmidt Process"
//     },
//     "teaches": [
//       "Gram-Schmidt orthogonalization algorithm",
//       "Step-by-step projection subtraction",
//       "Normalization to orthonormal sets",
//       "QR decomposition from Gram-Schmidt",
//       "QR-based least-squares solution",
//       "Classical vs modified Gram-Schmidt stability",
//       "Gram-Schmidt on abstract inner product spaces"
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
//         "name": "Gram-Schmidt Process",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt"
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

//   //  return {
//   //     props:{
//   //        sectionsContent,
//   //        introContent,
//   //         seoData: {
//   //       title: "Gram Schmidt | Learn Math Class",
//   //       description: "Metadescription",
//   //       keywords: keyWords.join(", "),
//   //       url: "/linear-algebra/orthogonality/gram-schmidt",
//   //        name: "name"
//   //     },
        
//   //      }
//   //   }

//   return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj7Table,
//     obj9Table,
//     gramSchmidtSettings,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Gram-Schmidt Process & QR Decomposition | Learn Math Class",
//       description: "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/orthogonality/gram-schmidt",
//       name: "Gram-Schmidt Process"
//     },
//   }
// }
//    }

// // export default function GramSchmidtPage({seoData,sectionsContent , introContent}) {
// export default function GramSchmidtsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj7Table,
//   obj9Table,
//   gramSchmidtSettings,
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
//           `What follows is one algorithm listed six times. The steps are identical in every row — subtract the projections onto what has already been processed, then optionally divide by the length. The only thing that varies is which inner product those projections are computed with, and the grouping below separates the familiar dot product from the integrals that replace it elsewhere.`,
//           <DiagramFrame
//             key={'obj11-diagram'}
//             id="gram-schmidt-settings"
//             title="The same algorithm across settings"
//             source="/linear-algebra/orthogonality/gram-schmidt"
//           >
//             <IdentitySheet data={gramSchmidtSettings} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `The second group is where the generality earns its keep. Under the integral inner product on $[-1, 1]$ the monomials $1, x, x^2$ are independent but not orthogonal, and orthogonalizing them yields the Legendre polynomials — so those are not a separate construction but simply what this algorithm returns when handed the obvious basis. Under the inner product on $[0, 2\\pi]$, sines and cosines of distinct frequencies are already orthogonal, and the algorithm finds nothing to subtract.`,
//           `That last observation is why a Fourier coefficient is a single integral rather than the solution of a linear system: the basis was orthogonal before anyone asked. The algorithm never inspects what a vector is — it calls the inner product and scalar multiplication and nothing else — which is what lets the same procedure serve tuples, polynomials and functions, and what makes it a constructive proof that every finite-dimensional inner product space has an orthonormal basis.`,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Gram Schmidt Process</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 aggregation, obj9 comparison, obj11 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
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
import gramSchmidtDiagrams from '@/app/components/linear-algebra copy/matrix/gramSchmidtDiagrams'
import qrDiagrams from '@/app/components/linear-algebra copy/matrix/qrDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laOrthoNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-orthogonality'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The Gram-Schmidt process turns any basis into an orthogonal or orthonormal one. The page runs the algorithm for two vectors and in general, normalizes the result, works a full example in R³, explains why it works, and connects it to the QR decomposition, least squares and numerical stability.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="8" x2="16" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="52" x2="42.62128245497291" y2="40.59087894786875" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="44.0,40.0 41.2,43.2 39.8,39.8" fill="#185FA5"/><line x1="16" y1="52" x2="33.29816841937145" y2="19.325681874520594" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="34.0,18.0 33.8,22.2 30.6,20.5" fill="#854F0B"/><line x1="16" y1="52" x2="33.29816841937145" y2="19.325681874520594" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="34.0,18.0 33.8,22.2 30.6,20.5" fill="#854F0B"/><line x1="16" y1="52" x2="28.621282454972913" y2="46.59087894786875" stroke="#27500A" stroke-width="1.3" stroke-linecap="round"/><polygon points="30.0,46.0 27.2,49.2 25.8,45.8" fill="#27500A"/><line x1="30" y1="46" x2="34" y2="18" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">v&#8321; &#8594; u&#8321;, u&#8322; &#8230;</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Numerical Stability"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"How it computes the orthogonal set / QR","type":"text"},{"id":"c2","name":"Numerical stability","type":"text"},{"id":"c3","name":"Typical use","type":"text"}],"items":[{"id":"r1","name":"Classical Gram–Schmidt","values":{"c1":"at step j, all projections of the original vⱼ onto u₁, …, uⱼ₋₁ are computed and subtracted at once","c2":"poor — orthogonality can be lost when input vectors are nearly dependent; errors accumulate","c3":"textbook / illustrative use; abstract inner product spaces where exact arithmetic is available"}},{"id":"r2","name":"Modified Gram–Schmidt","values":{"c1":"vⱼ is updated in place after each individual projection is subtracted","c2":"significantly better than classical; identical result in exact arithmetic","c3":"educational software, moderate-precision floating-point work"}},{"id":"r3","name":"Householder reflections","values":{"c1":"a sequence of orthogonal reflections is applied to A to zero out below-diagonal entries column by column","c2":"backward stable — the gold standard in numerical linear algebra","c3":"default QR routine in LAPACK, NumPy, MATLAB, and most numerical libraries"}},{"id":"r4","name":"Givens rotations","values":{"c1":"a sequence of 2 × 2 plane rotations zeros out individual entries one at a time","c2":"backward stable; lets the algorithm target nonzero entries only","c3":"sparse matrices with structured zeros; updating an existing QR factorization"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Apply the Gram-Schmidt process", href: "/linear-algebra/orthogonality/methods/gram-schmidt", desc: "Turn any basis into an orthogonal one: subtract projections one vector at a time, then normalize.", level: "composite", here: "#3" },
    ] },
    { title: "More orthogonality methods", items: [
      { skill: "Find an orthogonal projection", href: "/linear-algebra/orthogonality/methods/orthogonal-projection", desc: "Project a vector onto a line, a plane or a subspace; split it into a part inside and a part perpendicular.", level: "composite" },
      { skill: "Check if a set is orthogonal or orthonormal", href: "/linear-algebra/orthogonality/methods/orthogonal-set-check", desc: "Dot every pair: all zero means orthogonal; unit lengths as well means orthonormal.", level: "composite" },
      { skill: "Solve a least-squares problem", href: "/linear-algebra/orthogonality/methods/least-squares", desc: "When $A\\mathbf{x} = \\mathbf{b}$ has no solution, solve the normal equations for the closest fit.", level: "composite" },
    ] },
    { title: "Decomposition methods", items: [
      { skill: "Find the QR decomposition", href: "/linear-algebra/decompositions/methods/qr-decomposition", desc: "Run Gram-Schmidt on the columns: the orthonormal vectors form Q, the coefficients form R.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/orthogonality/methods", label: "All orthogonality methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/orthogonality/gram-schmidt')

 const keyWords = [
  "Gram-Schmidt process",
  "Gram-Schmidt orthogonalization",
  "QR decomposition",
  "orthogonal basis construction",
  "orthonormalization",
  "Gram-Schmidt algorithm",
  "QR factorization",
  "modified Gram-Schmidt",
  "orthogonalize vectors",
  "QR least squares",
  "Legendre polynomials Gram-Schmidt",
  "Householder reflections",
  "orthonormal basis from basis",
  "Gram-Schmidt example"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj7 — aggregation: what the Q and R factors of A = QR contain
const qrFromGramSchmidt = {
  kicker: 'Orthogonality \u00B7 QR',
  title: 'Where each factor comes from',
  tallyLabel: 'factors',
  intro: 'Running Gram\u2013Schmidt on the columns of $A$ produces both factors at once. $Q$ is the output and $R$ is the bookkeeping \u2014 the coefficients that were subtracted along the way, kept rather than discarded.',
  footnote: 'This is why [QR](!/linear-algebra/decompositions/qr) is not a separate algorithm from Gram\u2013Schmidt so much as its record. Every projection coefficient computed during orthogonalization is an entry of $R$, and $R$ is triangular precisely because $\\mathbf{v}_j$ is only ever projected onto vectors that came before it.',
  slots: [
    { key: 'entries',    label: 'entries' },
    { key: 'properties', label: 'properties' },
    { key: 'meaning',    label: 'what it records' },
  ],
  groups: [
    {
      heading: 'The output',
      types: [
        {
          name: 'Q \u2014 orthonormal columns',
          anchor: '#7',
          shape: 'orthogonal',
          condition: '$m \\times n$',
          properties: {
            entries: '$\\mathbf{q}_j = \\mathbf{u}_j / \\|\\mathbf{u}_j\\|$',
            properties: '$Q^{\\mathsf{T}}Q = I_n$',
            meaning: 'an orthonormal basis for $\\operatorname{Col}(A)$',
          },
          note: 'The normalized Gram\u2013Schmidt outputs, in the order they were produced. Note $QQ^{\\mathsf{T}}$ is not the identity but the [projection](!/linear-algebra/orthogonality/projections) matrix onto the column space \u2014 a different object entirely, and a useful one.',
        },
      ],
    },
    {
      heading: 'The bookkeeping',
      types: [
        {
          name: 'R \u2014 upper triangular',
          anchor: '#7',
          shape: 'upper',
          condition: '$n \\times n$',
          properties: {
            entries: '$r_{ij} = \\mathbf{q}_i \\cdot \\mathbf{v}_j$',
            properties: 'diagonal $r_{jj} = \\|\\mathbf{u}_j\\|>0$',
            meaning: 'the coefficients discarded during orthogonalization',
          },
          note: 'Each entry is a projection coefficient computed on the way to $\\mathbf{q}_j$. Triangular because $\\mathbf{v}_j$ is projected only onto earlier vectors, so $r_{ij} = 0$ whenever $i > j$ \u2014 the shape is a consequence of the order, not an extra requirement.',
        },
      ],
    },
  ],
}

// obj9 — comparison: orthogonalization methods by stability and use case
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Method</th>
      <th style="${tableHeaders.comparison}">How it computes the orthogonal set / QR</th>
      <th style="${tableHeaders.comparison}">Numerical stability</th>
      <th style="${tableHeaders.comparison}">Typical use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Classical Gram–Schmidt</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at step j, all projections of the original v<sub>j</sub> onto u<sub>1</sub>, …, u<sub>j−1</sub> are computed and subtracted at once</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">poor — orthogonality can be lost when input vectors are nearly dependent; errors accumulate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">textbook / illustrative use; abstract inner product spaces where exact arithmetic is available</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modified Gram–Schmidt</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">v<sub>j</sub> is updated in place after each individual projection is subtracted</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">significantly better than classical; identical result in exact arithmetic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">educational software, moderate-precision floating-point work</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Householder reflections</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a sequence of orthogonal reflections is applied to A to zero out below-diagonal entries column by column</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">backward stable — the gold standard in numerical linear algebra</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">default QR routine in LAPACK, NumPy, MATLAB, and most numerical libraries</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Givens rotations</td>
      <td style="padding: 12px 15px; color: #34495e;">a sequence of 2 × 2 plane rotations zeros out individual entries one at a time</td>
      <td style="padding: 12px 15px; color: #34495e;">backward stable; lets the algorithm target nonzero entries only</td>
      <td style="padding: 12px 15px; color: #34495e;">sparse matrices with structured zeros; updating an existing QR factorization</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: Gram–Schmidt across settings (input → IP → output)
// obj11 — the same algorithm across settings, sorted by what the inner product is
const gramSchmidtSettings = {
  kicker: 'Orthogonality \u00B7 Gram\u2013Schmidt',
  title: 'The same algorithm across settings',
  tallyLabel: 'settings',
  intro: 'The procedure never changes \u2014 subtract projections, optionally normalise. What changes from row to row is only the inner product being used, and with it what the word &quot;orthogonal&quot; turns out to mean.',
  footnote: 'The algorithm only ever calls two things: the inner product and scalar multiplication. It never inspects what a vector is, which is why the same code orthogonalizes tuples, polynomials and functions without modification \u2014 and why it constitutes a constructive proof that every finite-dimensional [inner product space](!/linear-algebra/orthogonality/inner-product) has an orthonormal basis.',
  groups: [
    {
      heading: 'The dot product on \u211D\u207F',
      identities: [
        {
          name: 'Orthogonal basis',
          anchor: '#3',
          formula: '$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i<j} \\operatorname{proj}_{\\mathbf{u}_i}(\\mathbf{v}_j)$',
          condition: 'input independent',
          note: 'Each vector loses everything it shares with the ones already processed, leaving the perpendicular remainder. The span is preserved at every prefix, so the output describes the same subspace as the input \u2014 differently oriented, not differently sized.',
        },
        {
          name: 'Orthonormal basis',
          anchor: '#4',
          formula: '$\\mathbf{q}_j = \\mathbf{u}_j / \\|\\mathbf{u}_j\\|$',
          condition: 'one extra division per vector',
          note: 'Normalisation is a separate step and strictly optional \u2014 orthogonality is already achieved. It is worth doing because projection onto an orthonormal set is a bare dot product, with no denominator to carry.',
        },
        {
          name: 'QR decomposition',
          anchor: '#7',
          formula: '$A = QR$, $R$ upper triangular',
          condition: '$A$ of full column rank',
          key: true,
          note: 'Run the algorithm on the columns of $A$ and the outputs are the columns of $Q$; the projection coefficients discarded along the way are exactly the entries of $R$. The factorization is the algorithm with its bookkeeping written down \u2014 see [QR](!/linear-algebra/decompositions/qr).',
        },
      ],
    },
    {
      heading: 'Other inner products',
      identities: [
        {
          name: 'Polynomials',
          anchor: '#10',
          formula: '$\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$',
          condition: 'applied to $\\{1, x, x^2, \\ldots\\}$',
          note: 'The monomials are independent but not orthogonal under this product. Orthogonalizing them produces the Legendre polynomials \u2014 which is to say Legendre polynomials are not a discovery so much as what Gram\u2013Schmidt returns when handed the obvious basis.',
        },
        {
          name: 'Functions',
          anchor: '#10',
          formula: '$\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$',
          condition: 'sines and cosines',
          note: 'Here the algorithm has almost nothing to do: distinct frequencies are already orthogonal under this product, so it only normalises. That is the fact the Fourier basis rests on, and the reason a Fourier coefficient is a single integral rather than a linear system.',
        },
        {
          name: 'Any inner product space',
          anchor: '#10',
          formula: 'orthonormal $\\{\\mathbf{q}_1, \\ldots, \\mathbf{q}_n\\}$',
          condition: 'finite-dimensional, any $\\langle \\cdot, \\cdot \\rangle$',
          key: true,
          note: 'The general statement the rows above are instances of. Because the algorithm terminates and uses only the axioms, it proves the existence of an orthonormal basis rather than assuming it \u2014 a constructive proof, not an abstract one.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `The Goal`,
//     content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

// Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

// The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces). Given any basis, Gram-Schmidt produces an orthonormal one for the same space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Algorithm: Two Vectors`,
//     content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

// Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

// Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

// $$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$

// The subtracted term is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. Removing it leaves only the component perpendicular to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

// ## Worked Example

// $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

// $\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Algorithm: General Case`,
//     content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

// $$\\mathbf{u}_1 = \\mathbf{v}_1$$

// $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\qquad \\text{for } j = 2, 3, \\dots, k$$

// At each step, $\\mathbf{v}_j$ has its projections onto all previously computed orthogonal vectors subtracted. What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

// Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and the process never breaks down.

// At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$'s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Normalization`,
//     content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

// $$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$

// Each vector is divided by its length, making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

// Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Three Vectors in R³`,
//     content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

// $\\mathbf{u}_1 = (1, 1, 1)$.

// For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

// For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

// $\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

// Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

// Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Why It Works`,
//     content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, the projection formula decomposes cleanly into independent terms — one projection per basis vector.

// What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

// The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$'s.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The QR Decomposition`,
//     content: `Applying Gram-Schmidt to the columns $\\mathbf{a}_1, \\dots, \\mathbf{a}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

// $$A = QR$$

// $Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$'s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

// The entries of $R$ are the dot products computed during Gram-Schmidt: $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{a}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{a}_j$'s projection onto $\\mathbf{q}_i$ is zero when $i > j$ — that direction hasn't been subtracted yet).

// The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{a}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `QR and Least Squares`,
//     content: `The QR decomposition provides a numerically superior method for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

// The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

// $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

// The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Numerical Stability`,
//     content: `Classical Gram-Schmidt (as presented above) can lose orthogonality in floating-point arithmetic. When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$'s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

// Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

// Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Gram-Schmidt on Abstract Inner Product Spaces`,
//     content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

// $$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$

// Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

// On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Gram-Schmidt Across Settings`,
//     content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// formulas-injected: v1 | 2026-06-16 | 1 callout (obj3 gram_schmidt_process direct)

// Concept introduction (section 1, "The Goal") — template C, failure first.
// Running instance: v1 = (1, 1, 0) and v2 = (1, 0, 1) from the section 2
// worked example, which meet at 60°, straightened to u2 = (1/2, −1/2, 1).
// Old obj1 text is kept in sectionsContent.obj1, unused; its theorem box and
// three passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciAngleTable = ciTableOpen(['pair', 'dot product', 'angle between them', 'same plane as v₁, v₂?']) +
  ciRow(['v₁ = (1, 1, 0), v₂ = (1, 0, 1)', '1', '60°', 'yes — they define it'], { color: '#a4243b', cols: [2] }) +
  ciRow(['v₁ = (1, 1, 0), u₂ = (1/2, −1/2, 1)', '0', '90°', 'yes — u₂ = v₂ − ½v₁'], { shade: true, last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Goal`,
    content: `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).

Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.

The process is [the constructive proof](https://linearalgebranotes.com/orthogonality/gram-schmidt#rule-existence) that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces).

Given any basis, Gram-Schmidt produces an orthonormal one for the same space. See [existence of an orthogonal basis](!#orthogonal-basis-exists).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Algorithm: Two Vectors`,
    content: `Start with two independent vectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$.

Set $\\mathbf{u}_1 = \\mathbf{v}_1$.

Subtract the [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$:

@academic[formula_callout:The Algorithm: Two Vectors
$$\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}\\,\\mathbf{u}_1$$]@

[The subtracted term](https://calculatematrix.com/vector-calculators/vector-projection#algorithm) is the component of $\\mathbf{v}_2$ along $\\mathbf{u}_1$. [Removing it leaves only the component perpendicular](https://linearalgebranotes.com/vectors/vector-projection#rule-perpendicular-error) to $\\mathbf{u}_1$, so $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$.

@academic[example:Worked Example

$\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$.

$\\mathbf{u}_1 = (1, 1, 0)$. $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1}{2}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.

Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.]@

@academic[pitfall,aside:true,width:35%:Dropping the denominator
Subtracting $(\\mathbf{u}_1 \\cdot \\mathbf{v}_2)\\,\\mathbf{u}_1 = 1 \\cdot (1, 1, 0)$ gives $(0, -1, 1)$, whose dot product with $\\mathbf{u}_1$ is $-1$, not $0$. Dividing by $\\mathbf{u}_1 \\cdot \\mathbf{u}_1 = 2$ gives $\\mathbf{u}_2 = (\\frac{1}{2}, -\\frac{1}{2}, 1)$.
[Read more](!#pitfall-dropping-the-denominator)]@

The coefficient in front of $\\mathbf{u}_1$ is a ratio of two dot products. The numerator $\\mathbf{u}_1 \\cdot \\mathbf{v}_2$ measures how far $\\mathbf{v}_2$ reaches along $\\mathbf{u}_1$, and the denominator $\\mathbf{u}_1 \\cdot \\mathbf{u}_1 = \\|\\mathbf{u}_1\\|^2$ accounts for the length of $\\mathbf{u}_1$ itself, so rescaling $\\mathbf{u}_1$ leaves the subtracted vector unchanged. When $\\mathbf{u}_1$ is a unit vector the denominator equals $1$, which is why the formula becomes shorter once the vectors are normalized.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Algorithm: General Case`,
    content: `For $k$ independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$:

@academic[formula_callout:The Algorithm: General Case
$$\\mathbf{u}_1 = \\mathbf{v}_1$$]@

@academic[formula_callout:gram_schmidt_process|Gram-Schmidt Process|$$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\mathbf{u}_i \\cdot \\mathbf{v}_j}{\\mathbf{u}_i \\cdot \\mathbf{u}_i}\\,\\mathbf{u}_i \\quad \\text{for } j = 2, 3, \\dots, k$$]@
@academic[formulas_link:/linear-algebra/formulas#gram-schmidt_process]@

@academic[pitfall,aside:true,width:35%:Projecting onto the original vectors
Projecting $\\mathbf{v}_3 = (0, 1, 1)$ onto $\\mathbf{v}_1 = (1, 1, 0)$ and $\\mathbf{v}_2 = (1, 0, 1)$ instead of onto $\\mathbf{u}_1, \\mathbf{u}_2$ gives $(-1, \\frac{1}{2}, \\frac{1}{2})$, whose dot product with $\\mathbf{u}_1$ is $-\\frac{1}{2}$. Projecting onto the $\\mathbf{u}_i$ gives $\\mathbf{u}_3 = (-\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3})$.
[Read more](!#pitfall-projecting-onto-the-original-vectors)]@

At each step, $\\mathbf{v}_j$ [has its projections onto all previously computed orthogonal vectors subtracted](https://linearalgebranotes.com/orthogonality/gram-schmidt#rule-process). What remains is the component of $\\mathbf{v}_j$ perpendicular to $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$.

Because $\\mathbf{v}_j$ is independent of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}\\}$ — and therefore not in $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ — this perpendicular component is nonzero. So each $\\mathbf{u}_j \\neq \\mathbf{0}$, and [the process never breaks down](https://linearalgebranotes.com/orthogonality/gram-schmidt#rule-zero-remainder).

At every stage, $\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$. The span is preserved because each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and the earlier $\\mathbf{u}_i$&apos;s (which are themselves combinations of $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$).`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Gram-Schmidt Notation`,
    lead: `An algorithm's notation has to record not just what the objects are but the order they were built in — so this page runs three letters for three stages of the same vector, and a sum whose upper limit moves with the step it appears in. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\operatorname{proj}$ and its subscript come from [projection notation](!/linear-algebra/orthogonality/projections#notation); the dot from [dot product notation](!/linear-algebra/vectors/dot-product#notation); $\\|\\mathbf{v}\\|$ and the unit hat from [norm notation](!/linear-algebra/vectors/magnitude#notation); $\\operatorname{Span}$ from [span notation](!/linear-algebra/vector-spaces/span#notation); $\\delta_{ij}$ and $Q$ from [orthogonal set notation](!/linear-algebra/orthogonality/orthogonal-sets#notation).`,
    entries: [
      {
        id: 'letter-pipeline',
        tex: `$\\mathbf{v}_j \\to \\mathbf{u}_j \\to \\mathbf{e}_j$`,
        read: `input, orthogonalised, normalised`,
        means: `Three letters for three stages of the same vector: $\\mathbf{v}_j$ is what you started with, $\\mathbf{u}_j$ what survives after the projections are removed, and $\\mathbf{e}_j$ the unit version — **Normalization** below performs that last step. The subscript stays fixed across all three; only the letter records how far the vector has been processed.`,
        cases: `Sources that skip the orthogonal stage write $\\mathbf{q}_j$ directly for the normalised output, matching the $Q$ of the decomposition below; others reuse $\\mathbf{v}_j$ throughout and overwrite in place, which is how the algorithm is actually implemented but loses the ability to refer to an earlier stage.`,
        confusedWith: `$\\mathbf{e}_j$ as a standard basis vector. Here it is the $j$-th vector **this process produced**, not the $j$-th axis — the letter is borrowed for "unit vector", and only the surrounding construction says which unit vector is meant.`,
      },
      {
        id: 'moving-upper-limit',
        tex: `$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\operatorname{proj}_{\\mathbf{u}_i}(\\mathbf{v}_j)$`,
        read: `subtract the projections onto everything built so far`,
        means: `The upper limit is the notational content: $j-1$ means **everything already constructed**, so the sum's length grows as the algorithm proceeds and the formula refers to its own earlier outputs. This is a recursive definition written as a formula, not a closed expression.`,
        cases: `The first step is the empty case — at $j = 1$ the sum has no terms, which is why $\\mathbf{u}_1 = \\mathbf{v}_1$ needs no separate rule; and the projections are onto the $\\mathbf{u}_i$, never the $\\mathbf{v}_i$, which is the one substitution that silently breaks the algorithm.`,
        confusedWith: `A fixed sum over all $k$ vectors. Reading the limit as $k$ rather than $j-1$ asks the formula to use vectors that do not exist yet — the range is the whole reason the construction terminates.`,
      },
      {
        id: 'qr-contract',
        tex: `$A = QR$`,
        read: `A factors into an orthonormal Q and an upper-triangular R`,
        means: `Letters as a contract, in the family pattern [decomposition notation](!/linear-algebra/decompositions/svd#notation) describes: $Q$ carries the orthonormal columns this process produces, $R$ collects the coefficients it discarded along the way — **The QR Decomposition** below reads them off directly.`,
        cases: `$R$ comes out upper triangular for a reason the notation encodes: $\\mathbf{v}_j$ is built only from $\\mathbf{u}_1, \\dots, \\mathbf{u}_j$, so every entry below the diagonal is a coefficient that was never used.`,
        confusedWith: `$R$ as the real numbers. Blackboard $\\mathbb{R}$ is the field; italic $R$ here is one specific triangular matrix, and the two sit close together in exactly the equations where both appear.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/orthogonality`,
    parentLabel: `Orthogonality`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj4: {
    title: `Normalization`,
    content: `After computing the orthogonal set $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_k\\}$, normalization produces an orthonormal set:

@academic[formula_callout:Normalization
$$\\mathbf{q}_i = \\frac{\\mathbf{u}_i}{\\|\\mathbf{u}_i\\|}$$]@

[Each vector is divided by its length](https://calculatematrix.com/vector-calculators/unit-vector#about), making $\\|\\mathbf{q}_i\\| = 1$ while preserving direction. The resulting set satisfies $\\mathbf{q}_i \\cdot \\mathbf{q}_j = \\delta_{ij}$.

@academic[pitfall,aside:true,width:35%:Normalizing the inputs first
Scaling $\\mathbf{v}_1, \\mathbf{v}_2$ to $\\frac{1}{\\sqrt{2}}(1, 1, 0)$ and $\\frac{1}{\\sqrt{2}}(1, 0, 1)$ before orthogonalizing gives $\\frac{1}{\\sqrt{2}}(\\frac{1}{2}, -\\frac{1}{2}, 1)$, of length $\\frac{\\sqrt{3}}{2}$, not $1$. Normalizing after the subtraction gives $\\mathbf{q}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$.
[Read more](!#pitfall-normalizing-the-inputs-first)]@

Normalization can be done at each step (normalize $\\mathbf{u}_j$ immediately before moving to $\\mathbf{v}_{j+1}$) or all at the end. The result is the same in exact arithmetic. In practice, normalizing at each step is slightly preferable for numerical stability, as it keeps the vectors well-scaled throughout the computation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Worked Example: Three Vectors in R³`,
    content: `Orthogonalize $\\mathbf{v}_1 = (1, 1, 1)$, $\\mathbf{v}_2 = (1, 0, 1)$, $\\mathbf{v}_3 = (0, 1, 1)$.

$\\mathbf{u}_1 = (1, 1, 1)$.

For $\\mathbf{u}_2$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{1 + 0 + 1}{3} = \\frac{2}{3}$. $\\mathbf{u}_2 = (1, 0, 1) - \\frac{2}{3}(1, 1, 1) = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$.

Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{3} - \\frac{2}{3} + \\frac{1}{3} = 0$.

For $\\mathbf{u}_3$: $\\frac{\\mathbf{u}_1 \\cdot \\mathbf{v}_3}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} = \\frac{0 + 1 + 1}{3} = \\frac{2}{3}$ and $\\frac{\\mathbf{u}_2 \\cdot \\mathbf{v}_3}{\\mathbf{u}_2 \\cdot \\mathbf{u}_2} = \\frac{0 - \\frac{2}{3} + \\frac{1}{3}}{\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}} = \\frac{-\\frac{1}{3}}{\\frac{6}{9}} = \\frac{-1}{2}$.

$\\mathbf{u}_3 = (0, 1, 1) - \\frac{2}{3}(1, 1, 1) - (-\\frac{1}{2})(\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3}) = (0, 1, 1) - (\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}) + (\\frac{1}{6}, -\\frac{1}{3}, \\frac{1}{6}) = (-\\frac{1}{2}, 0, \\frac{1}{2})$.

Check: $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{1}{2} + 0 + \\frac{1}{2} = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{6} + 0 + \\frac{1}{6} = 0$.

Normalizing: $\\|\\mathbf{u}_1\\| = \\sqrt{3}$, $\\|\\mathbf{u}_2\\| = \\sqrt{6}/3$, $\\|\\mathbf{u}_3\\| = 1/\\sqrt{2}$. The orthonormal basis is $\\{\\mathbf{u}_1/\\sqrt{3}, \\; 3\\mathbf{u}_2/\\sqrt{6}, \\; \\sqrt{2}\\,\\mathbf{u}_3\\}$.

To run Gram-Schmidt on your own set of vectors, use the [vector calculator](!/linear-algebra/calculators/vectors).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Why It Works`,
    content: `At each step, $\\mathbf{u}_j$ is constructed as $\\mathbf{v}_j$ minus everything in $\\mathbf{v}_j$ that lies in the subspace $W_{j-1} = \\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$. Since $\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}\\}$ is orthogonal, [the projection formula decomposes cleanly into independent terms](https://linearalgebranotes.com/orthogonality/orthogonal-projection#rule-orthogonal-sum) — one projection per basis vector.

What remains after subtraction is the component of $\\mathbf{v}_j$ [orthogonal](!/linear-algebra/orthogonality) to $W_{j-1}$. This component is nonzero because $\\mathbf{v}_j \\notin W_{j-1}$ — guaranteed by the independence of the original set.

The span is preserved at each step. Each $\\mathbf{u}_j$ is a linear combination of $\\mathbf{v}_j$ and $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$, and each earlier $\\mathbf{u}_i$ is a combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_i$. So $\\mathbf{u}_j \\in \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$, and the reverse inclusion follows because $\\mathbf{v}_j$ can be recovered from $\\mathbf{u}_j$ and the earlier $\\mathbf{u}_i$&apos;s.

@academic[punchline:Independence guarantees that something survives each subtraction, and the subtraction guarantees that what survives is perpendicular.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The QR Decomposition`,
    content: `Applying Gram-Schmidt to the columns $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ of an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ (with independent columns) produces the [QR decomposition](!/linear-algebra/decompositions/qr):

@academic[formula_callout:QR Decomposition
$$A = QR$$
/linear-algebra/formulas#qr_decomposition]@

@academic[formulas_link:/linear-algebra/formulas#gram-schmidt_process]@

$Q$ is $m \\times n$ with [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) columns (the normalized $\\mathbf{q}_i$&apos;s). $R$ is $n \\times n$ upper [triangular](!/linear-algebra/matrix/types) with positive diagonal entries.

The entries of $R$ are [the dot products computed during Gram-Schmidt](https://calculatematrix.com/matrix-calculators/qr-decomposition#algorithm): $R_{ij} = \\mathbf{q}_i \\cdot \\mathbf{v}_j$ for $i \\leq j$, and $R_{ij} = 0$ for $i > j$ (because $\\mathbf{v}_j$ lies in the span of $\\mathbf{q}_1, \\ldots, \\mathbf{q}_j$, so it is perpendicular to $\\mathbf{q}_i$ when $i > j$).

The factorization captures two complementary pieces of information. $Q$ stores the orthonormal directions. $R$ stores the coefficients that express the original columns in terms of those directions: $\\mathbf{v}_j = R_{1j}\\mathbf{q}_1 + R_{2j}\\mathbf{q}_2 + \\cdots + R_{jj}\\mathbf{q}_j$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `QR and Least Squares`,
    content: `[The QR decomposition provides a numerically superior method](https://linearalgebranotes.com/matrices/qr-decomposition#rule-least-squares) for solving [least-squares](!/linear-algebra/orthogonality/least-squares) problems.

The normal equations $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ can be rewritten using $A = QR$. Since $A^TA = R^TQ^TQR = R^TR$ and $A^T\\mathbf{b} = R^TQ^T\\mathbf{b}$, the normal equations become $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Canceling $R^T$ (which is invertible since $R$ has positive diagonal):

@academic[formula_callout:QR and Least Squares
$$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$]@

This is an upper triangular system, solved by back substitution. The computation $Q^T\\mathbf{b}$ is just $n$ dot products (one per column of $Q$).

The QR approach avoids forming $A^TA$ explicitly. This matters because the condition number of $A^TA$ is the square of the condition number of $A$ — squaring amplifies rounding errors. Working with $Q$ and $R$ directly preserves the original conditioning and is the standard method for least squares in numerical software.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Numerical Stability`,
    content: `

Classical Gram-Schmidt (as presented above) [can lose orthogonality in floating-point arithmetic](https://linearalgebranotes.com/orthogonality/gram-schmidt#failure-modes). When the input vectors are nearly dependent, the computed $\\mathbf{u}_j$&apos;s may fail to be perpendicular to machine precision, and the errors accumulate with each step.

Modified Gram-Schmidt addresses this by reorganizing the computation. Instead of computing all projections using the original $\\mathbf{v}_j$, modified Gram-Schmidt updates $\\mathbf{v}_j$ in place after each projection is subtracted. At step $j$, first subtract the projection onto $\\mathbf{u}_1$ from $\\mathbf{v}_j$, then subtract the projection onto $\\mathbf{u}_2$ from the updated $\\mathbf{v}_j$, and so on. The mathematical result is identical in exact arithmetic, but the modified version is significantly more stable numerically.

Householder reflections provide an even more robust alternative for computing the QR factorization. Householder-based QR achieves backward stability — the gold standard in numerical linear algebra — and is the default algorithm in most software libraries.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Gram-Schmidt on Abstract Inner Product Spaces`,
    content: `The algorithm works in any [inner product](!/linear-algebra/orthogonality/inner-product) space — the dot product is replaced by the general inner product $\\langle \\cdot, \\cdot \\rangle$, and the formulas are otherwise identical:

@academic[formula_callout:Gram-Schmidt on Abstract Inner Product Spaces
$$\\mathbf{u}_j = \\mathbf{v}_j - \\sum_{i=1}^{j-1} \\frac{\\langle \\mathbf{u}_i, \\mathbf{v}_j \\rangle}{\\langle \\mathbf{u}_i, \\mathbf{u}_i \\rangle}\\,\\mathbf{u}_i$$]@

@academic[pitfall,aside:true,width:35%:Using the dot product of coefficients
Treating $1$ and $x^2$ as coefficient lists $(1, 0, 0)$ and $(0, 0, 1)$ gives dot product $0$, so $x^2$ is kept unchanged, although $\\int_{-1}^{1} 1 \\cdot x^2\\,dx = \\frac{2}{3} \\neq 0$. With the integral inner product the third vector is $x^2 - \\frac{1}{3}$.
[Read more](!#pitfall-using-the-dot-product-of-coefficients)]@

Orthogonalizing $\\{1, x, x^2\\}$ in the polynomial space $\\mathcal{P}_2$ with the inner product $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$ produces the Legendre polynomials (up to normalization): $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \\frac{1}{2}(3x^2 - 1)$. The polynomial $x$ is already orthogonal to $1$ under this inner product (the integral of an odd function over a symmetric interval is zero), so the first subtraction has no effect.

On the function space $C[0, 2\\pi]$ with $\\langle f, g \\rangle = \\int_0^{2\\pi} f(x)g(x)\\,dx$, orthogonalizing appropriate function sets produces Fourier bases. The algorithm is identical in structure to the $\\mathbb{R}^n$ version — only the inner product changes.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Gram-Schmidt Across Settings`,
    content: `Gram-Schmidt operates uniformly across many settings — ℝⁿ with the standard dot product, polynomial spaces with integral inner products, function spaces in Fourier analysis, and abstract inner product spaces in general. The table below collects the main contexts in which the process is applied, alongside the input, the inner product used, and what the algorithm produces in each case.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Four slips account for many wrong Gram-Schmidt computations. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks the orthogonality that Gram-Schmidt builds. Each projection divides by $\\mathbf{u}_i \\cdot \\mathbf{u}_i$, projections are taken onto the new orthogonal vectors rather than the inputs, normalizing comes after the subtractions, and the inner product of the space is used throughout, such as an integral for polynomials. Taking the inner product of each new vector with every earlier one catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `Converting Any Basis into an Orthogonal One`,
  content: `The Gram-Schmidt process takes a set of linearly independent vectors and produces an orthogonal (or orthonormal) set spanning the same subspace. It works by sequentially stripping each vector of its components along previously computed directions, leaving only the perpendicular remainder. The result is a constructive proof that orthonormal bases always exist — and the matrix version of this process is the QR decomposition.

For step-by-step results on your own numbers, use the [Gram–Schmidt](https://calculatematrix.com/matrix-calculators/gram-schmidt) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added dependent
// inputs (the (2, 1, 1) example under "The Goal"), the 60-degree floating-point
// failure (fact box under "Numerical Stability") and the Legendre polynomials
// (worked example under "Gram-Schmidt on Abstract Inner Product Spaces").
const faqQuestions = {
  obj1: {
    question: "Why does the sum stop at $j-1$ rather than running over all the vectors?",
    answer: "Because the later vectors have not been produced yet. At step $j$ only $\\mathbf{u}_1$ through $\\mathbf{u}_{j-1}$ exist, so a fixed upper limit would ask the formula to use things that do not exist. The moving limit is also why the construction terminates, and at $j = 1$ the empty sum makes $\\mathbf{u}_1 = \\mathbf{v}_1$ automatic.",
    sectionId: "notation"
  },
  obj2: {
    question: "Are the $\\mathbf{e}_j$ here the standard basis vectors?",
    answer: "No, they are the unit vectors this process produced, not the coordinate axes. The letter is borrowed for its association with unit length, and only the surrounding construction says which unit vector is meant. Watch the projections too: they must be onto the $\\mathbf{u}_i$, never the original $\\mathbf{v}_i$, which is the substitution that silently breaks the algorithm.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why does $R$ come out upper triangular?",
    answer: "Because of what the algorithm builds. Each $\\mathbf{v}_j$ is assembled from only the first $j$ orthogonal vectors, so any coefficient below the diagonal would refer to a vector that never contributed. Those entries are zero not by construction but by absence. Note that italic $R$ here is one triangular matrix, unrelated to blackboard $\\mathbb{R}$.",
    sectionId: "notation"
  },
  obj4: {
    question: "What happens in Gram-Schmidt if the vectors are linearly dependent?",
    answer: "The step for the dependent vector returns the zero vector. With $(1, 1, 0)$, $(1, 0, 1)$ and $(2, 1, 1)$, the third is the sum of the first two, so removing its parts along $\\mathbf{u}_1$ and $\\mathbf{u}_2$ leaves $\\mathbf{0}$. The zero vector cannot belong to an orthogonal basis and cannot be normalised, since its length is $0$. The usual remedy is to discard it and carry on, because it added nothing to the span.",
    sectionId: "1"
  },
  obj5: {
    question: "Can Gram-Schmidt give vectors that are not perpendicular?",
    answer: "Yes, on a computer, when the inputs are nearly dependent. Classical Gram-Schmidt in double precision on $(1, \\varepsilon, 0, 0)$, $(1, 0, \\varepsilon, 0)$, $(1, 0, 0, \\varepsilon)$ with $\\varepsilon = 10^{-8}$ returns $\\mathbf{q}_2 \\cdot \\mathbf{q}_3 = \\frac{1}{2}$, an angle of $60^\\circ$, because $1 + \\varepsilon^2$ rounds to $1$. Modified Gram-Schmidt gives about $10^{-16}$ on the same input, and the default QR routines in LAPACK, NumPy and MATLAB use Householder reflections instead.",
    sectionId: "9"
  },
  obj6: {
    question: "How are the Legendre polynomials related to Gram-Schmidt?",
    answer: "They are what Gram-Schmidt returns for $1, x, x^2, \\ldots$ under $\\langle p, q \\rangle = \\int_{-1}^{1} p(x)q(x)\\,dx$, up to scaling. The $1$ is kept, and $x$ is already orthogonal to it because $x$ is odd. From $x^2$ the process removes $\\frac{2/3}{2} = \\frac{1}{3}$ times the constant $1$, leaving $x^2 - \\frac{1}{3}$, which is $\\frac{2}{3}P_2(x)$ with $P_2(x) = \\frac{1}{2}(3x^2 - 1)$.",
    sectionId: "10"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Gram-Schmidt Process",
    "description": "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt",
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
      "name": "Gram-Schmidt Process"
    },
    "teaches": [
      "Gram-Schmidt orthogonalization algorithm",
      "Step-by-step projection subtraction",
      "Normalization to orthonormal sets",
      "QR decomposition from Gram-Schmidt",
      "QR-based least-squares solution",
      "Classical vs modified Gram-Schmidt stability",
      "Gram-Schmidt on abstract inner product spaces"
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
        "name": "Gram-Schmidt Process",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/gram-schmidt"
      }
    ]
  },
}

  //  return {
  //     props:{
  //        sectionsContent,
  //        introContent,
  //         seoData: {
  //       title: "Gram Schmidt | Learn Math Class",
  //       description: "Metadescription",
  //       keywords: keyWords.join(", "),
  //       url: "/linear-algebra/orthogonality/gram-schmidt",
  //        name: "name"
  //     },
        
  //      }
  //   }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    angleTable: ciAngleTable,
  };

  const demoUnits = {
    subtract: demoUnitFrame({
      svg: gramSchmidtDiagrams.subtract,
      caption: 'The overlap removed from the second vector',
      text: 'The projection of this vector onto the direction already fixed is being subtracted away. What survives is orthogonal to that direction by construction, not by luck &#8212; the subtraction removes precisely the component that would have made the dot product non-zero. Watch the next vector go through the same treatment on the',
      href: '/linear-algebra/visual-tools/gram-schmidt',
      linkText: 'Gram-Schmidt visualizer',
    }),
    normalize: demoUnitFrame({
      svg: gramSchmidtDiagrams.normalize,
      caption: 'Scaling the survivor to unit length',
      text: 'Orthogonality was settled by the subtraction; this step only fixes the length. Splitting the two concerns is why the algorithm can be stated for an orthogonal basis and then upgraded to an orthonormal one without changing its structure. Toggle normalisation on and off on the',
      href: '/linear-algebra/visual-tools/gram-schmidt',
      linkText: 'Gram-Schmidt visualizer',
    }),
    qr: demoUnitFrame({
      svg: qrDiagrams.done,
      caption: 'The same run, recorded as two factors',
      text: 'The orthonormal vectors produced have become the columns of Q, and the coefficients subtracted along the way have become the entries of R. The triangularity of R is not imposed: it reflects the fact that each vector was only ever corrected against the ones before it. Compare the two views on the',
      href: '/linear-algebra/visual-tools/qr-decomposition',
      linkText: 'QR decomposition visualizer',
    }),
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-denominator', name: `Dropping the denominator`, errorAt: 1,
        what: `The coefficient of $\\mathbf{u}_1$ is taken as the dot product $\\mathbf{u}_1 \\cdot \\mathbf{v}_2$ alone, as if $\\mathbf{u}_1$ had length $1$. The subtracted vector then has the wrong length, and what remains is not perpendicular to $\\mathbf{u}_1$.`,
        wrong: [`With $\\mathbf{v}_1 = (1, 1, 0)$ and $\\mathbf{v}_2 = (1, 0, 1)$,`, `$$\\mathbf{u}_2 = \\mathbf{v}_2 - (\\mathbf{u}_1 \\cdot \\mathbf{v}_2)\\,\\mathbf{u}_1$$
$$= (1, 0, 1) - 1 \\cdot (1, 1, 0)$$
$$= (0, -1, 1)$$`, `And $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0 - 1 + 0 = -1$.`],
        right: [`With $\\mathbf{v}_1 = (1, 1, 0)$ and $\\mathbf{v}_2 = (1, 0, 1)$,`, `$\\mathbf{u}_1 \\cdot \\mathbf{u}_1 = 2$, so
$$\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$$`, `And $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.`],
        why: `The orthonormal version of the formula, $(\\mathbf{q}_i \\cdot \\mathbf{v}_j)\\,\\mathbf{q}_i$, has no denominator, and it is used for vectors that have not been normalized.`,
        check: `Take the dot product of the new vector with every earlier one. Each product must be $0$.` },
      { id: 'projecting-onto-the-original-vectors', name: `Projecting onto the original vectors`, errorAt: 1,
        what: `At step $j$, the projections are taken onto the inputs $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$ instead of onto the orthogonal vectors $\\mathbf{u}_1, \\dots, \\mathbf{u}_{j-1}$ already built. At $j = 2$ nothing changes, because $\\mathbf{u}_1 = \\mathbf{v}_1$, so the error first shows at $j = 3$.`,
        wrong: [`With $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$ and $\\mathbf{v}_3 = (0, 1, 1)$,`, `$$\\mathbf{v}_3 - \\frac{\\mathbf{v}_1 \\cdot \\mathbf{v}_3}{\\mathbf{v}_1 \\cdot \\mathbf{v}_1}\\,\\mathbf{v}_1$$
$$- \\frac{\\mathbf{v}_2 \\cdot \\mathbf{v}_3}{\\mathbf{v}_2 \\cdot \\mathbf{v}_2}\\,\\mathbf{v}_2 = (0, 1, 1)$$
$$- \\frac{1}{2}(1, 1, 0) - \\frac{1}{2}(1, 0, 1)$$
$$= \\left(-1, \\frac{1}{2}, \\frac{1}{2}\\right)$$`, `Its dot product with $\\mathbf{u}_1 = (1, 1, 0)$ is $-1 + \\frac{1}{2} = -\\frac{1}{2}$, so it is not perpendicular to $\\mathbf{u}_1$.`],
        right: [`With $\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$ and $\\mathbf{v}_3 = (0, 1, 1)$,`, `With $\\mathbf{u}_2 = (\\frac{1}{2}, -\\frac{1}{2}, 1)$, the dot products are $\\mathbf{u}_2 \\cdot \\mathbf{v}_3 = \\frac{1}{2}$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_2 = \\frac{3}{2}$, so
$$\\mathbf{u}_3$$
$$= (0, 1, 1) - \\frac{1}{2}(1, 1, 0)$$
$$- \\frac{1}{3}\\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$$
$$= \\left(-\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$$`, `Then $\\mathbf{u}_1 \\cdot \\mathbf{u}_3 = -\\frac{2}{3} + \\frac{2}{3} + 0 = 0$ and $\\mathbf{u}_2 \\cdot \\mathbf{u}_3 = -\\frac{1}{3} - \\frac{1}{3} + \\frac{2}{3} = 0$.`],
        why: `The inputs are the vectors the problem states, so they are the ones at hand. But a sum of projections onto single vectors gives the projection onto their span only when those vectors are orthogonal, and $\\mathbf{v}_1 \\cdot \\mathbf{v}_2 = 1 \\neq 0$.`,
        check: `Test the new vector against all earlier $\\mathbf{u}_i$, not only the last one. The wrong vector above fails against $\\mathbf{u}_1$.` },
      { id: 'normalizing-the-inputs-first', name: `Normalizing the inputs first`, errorAt: 0,
        what: `The inputs are scaled to unit length before the process runs, in the hope that the output will then be orthonormal. The subtractions change the lengths again: each $\\mathbf{u}_j$ with $j \\geq 2$ is shorter than the vector it came from, unless that vector was already perpendicular to the earlier ones.`,
        wrong: [`Scale to $\\mathbf{q}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$ and $\\frac{1}{\\sqrt{2}}(1, 0, 1)$. The dot product of the two is $\\frac{1}{2}$, so the second output is
$$\\frac{1}{\\sqrt{2}}(1, 0, 1)$$
$$- \\frac{1}{2} \\cdot \\frac{1}{\\sqrt{2}}(1, 1, 0) = \\frac{1}{\\sqrt{2}}\\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$$`, `Of length $\\frac{1}{\\sqrt{2}} \\cdot \\sqrt{\\frac{3}{2}} = \\frac{\\sqrt{3}}{2}$, not $1$.`],
        right: [`Orthogonalize first, $\\mathbf{u}_2 = (\\frac{1}{2}, -\\frac{1}{2}, 1)$ with $\\|\\mathbf{u}_2\\| = \\sqrt{\\frac{3}{2}}$, then divide:
$$\\mathbf{q}_2 = \\frac{\\mathbf{u}_2}{\\|\\mathbf{u}_2\\|} = \\frac{1}{\\sqrt{6}}(1, -1, 2)$$`, `Which has length $\\frac{\\sqrt{1 + 1 + 4}}{\\sqrt{6}} = 1$.`],
        why: `Normalization looks like a preparation step that can be done at any point, but subtracting a projection shortens a vector.`,
        check: `Compute the length of every output vector. In an orthonormal set each length is exactly $1$, and here the second one is about $0.87$.` },
      { id: 'using-the-dot-product-of-coefficients', name: `Using the dot product of coefficients`, errorAt: 0,
        what: `In a polynomial space with an integral inner product, the polynomials are written as lists of coefficients and the ordinary dot product is used. Under that dot product $1, x, x^2$ are already orthonormal, so the process changes nothing.`,
        wrong: [`$1 \\to (1, 0, 0)$, $x \\to (0, 1, 0)$ and $x^2 \\to (0, 0, 1)$. All dot products are $0$, so the output is $1, x, x^2$ unchanged. But
$$\\langle 1, x^2 \\rangle = \\int_{-1}^{1} x^2\\,dx = \\frac{2}{3} \\neq 0$$`, `So $1$ and $x^2$ are not orthogonal under the inner product of the problem.`],
        right: [`$\\langle 1, 1 \\rangle = 2$, $\\langle 1, x^2 \\rangle = \\frac{2}{3}$ and $\\langle x, x^2 \\rangle = \\int_{-1}^{1} x^3\\,dx = 0$, so the third vector is
$$x^2 - \\frac{2/3}{2} \\cdot 1 - 0 \\cdot x = x^2 - \\frac{1}{3}$$`, `Which is $\\frac{2}{3}P_2(x)$.`],
        why: `In $\\mathbb{R}^n$ the dot product is the only inner product in use, and a coefficient list looks exactly like a vector in $\\mathbb{R}^3$.`,
        check: `Compute one inner product of the result with an earlier vector, using the integral. Here $\\int_{-1}^{1} \\left(x^2 - \\frac{1}{3}\\right) dx = \\frac{2}{3} - \\frac{2}{3} = 0$.` },
    ],
  };

  // Procedure rollout 2026-11-14: Gram-Schmidt on two vectors, step by step (obj2).
  const gramSchmidtTwoSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\mathbf{v}_1 = (1, 1, 0)$, $\\mathbf{v}_2 = (1, 0, 1)$',
      rows: [
        { step: 'Set $\\mathbf{u}_1 = \\mathbf{v}_1$', example: '$\\mathbf{u}_1 = (1, 1, 0)$' },
        { step: 'Compute the coefficient $\\dfrac{\\mathbf{u}_1 \\cdot \\mathbf{v}_2}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1}$', example: '$\\dfrac{1}{2}$' },
        { step: 'Subtract the projection of $\\mathbf{v}_2$ onto $\\mathbf{u}_1$', example: '$\\mathbf{u}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = (\\frac{1}{2}, -\\frac{1}{2}, 1)$' },
        { check: true, step: 'Check that $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 0$', example: '$\\frac{1}{2} - \\frac{1}{2} + 0 = 0$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    gramSchmidtTwoSteps,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    qrFromGramSchmidt,
    obj9Table,
    gramSchmidtSettings,
    faqQuestions,
    schemas,
    seoData: {
      title: "Gram-Schmidt Process & QR Decomposition | Learn Math Class",
      description: "The Gram-Schmidt orthogonalization process: algorithm, worked examples, normalization, QR decomposition, least-squares connection, numerical stability, and abstract inner product spaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/orthogonality/gram-schmidt",
      name: "Gram-Schmidt Process"
    },
  }
}
   }

// export default function GramSchmidtPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function GramSchmidtsPage({ pageTheorems, gramSchmidtTwoSteps, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  qrFromGramSchmidt,
  obj9Table,
  gramSchmidtSettings,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Perpendicular directions are the easiest to work with: coordinates come straight from dot products, and lengths from Pythagoras.`,
        content: [
          `The standard axes $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$ are like that. The vectors a problem actually hands over usually are not.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `The vectors (1, 1, 0) and (1, 0, 1) span a plane, but they meet at 60°, not 90°.`,
        content: [
          ciTable('angleTable'),
          `With a $60°$ angle, the easy formulas for coordinates and lengths no longer apply. The second row shows the same plane described by two perpendicular vectors instead.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Keep the first vector, and remove from the second the part that points along the first.`,
        content: [
          `Taking half of $(1, 1, 0)$ away from $(1, 0, 1)$ leaves $(\\frac{1}{2}, -\\frac{1}{2}, 1)$, which is perpendicular to $(1, 1, 0)$ and, being built from $\\mathbf{v}_1$ and $\\mathbf{v}_2$, still lies in their plane. Repeating this step for each further vector straightens out a whole basis.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [Gram-Schmidt process](!/linear-algebra/definitions#gram_schmidt_process) turns linearly independent vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ into an orthogonal set $\\mathbf{u}_1, \\dots, \\mathbf{u}_k$ that spans the same subspace at every step.`,
        formula: [
          `The input is a set of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in an [inner product](!/linear-algebra/orthogonality/inner-product) space. The output is an [orthogonal](!/linear-algebra/orthogonality/orthogonal-sets) set $\\{\\mathbf{u}_1, \\mathbf{u}_2, \\dots, \\mathbf{u}_k\\}$ satisfying two conditions: the vectors are pairwise perpendicular ($\\mathbf{u}_i \\cdot \\mathbf{u}_j = 0$ for $i \\neq j$), and they [span](!/linear-algebra/vector-spaces/span) the same subspace ($\\text{Span}\\{\\mathbf{u}_1, \\dots, \\mathbf{u}_j\\} = \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_j\\}$ at every step $j$).`,
          `Optionally, each $\\mathbf{u}_i$ is normalized to unit length, producing an orthonormal set $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$.`,
        ],
        footer: `So from $(1, 1, 0)$ and $(1, 0, 1)$ it produces $(1, 1, 0)$ and $(\\frac{1}{2}, -\\frac{1}{2}, 1)$.`,
      },
      {
        id: 'kind',
        lead: `Gram-Schmidt is a procedure, and the fact that it always works is a theorem: every basis can be straightened.`,
        content: [
          `The process is the constructive proof that every finite-dimensional inner product space has an orthonormal [basis](!/linear-algebra/vector-spaces).`,
          `Given any basis, Gram-Schmidt produces an orthonormal one for the same space. See [existence of an orthogonal basis](!#orthogonal-basis-exists).`,
        ],
      },
      {
        id: 'caveat',
        lead: `The input must be independent: a vector already in the span of the earlier ones leaves nothing over.`,
        content: `With $(1, 1, 0)$, $(1, 0, 1)$ and $(2, 1, 1)$, the third is the sum of the first two, so removing its parts along them leaves the zero vector — which cannot belong to an orthogonal basis. The single step is spelled out in [the algorithm: two vectors](!/linear-algebra/orthogonality/gram-schmidt#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the algorithm for two vectors and in general, notation, normalization, a worked example in three dimensions, why it works, the QR decomposition and least squares, numerical stability, and abstract inner product spaces.`,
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
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'obj2-procedure'}
            id="gram-schmidt-two-vectors-steps"
            title="Gram-Schmidt on two vectors, step by step"
            source="/linear-algebra/orthogonality/gram-schmidt"
            before={"The worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={gramSchmidtTwoSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-subtract'} dangerouslySetInnerHTML={{ __html: demoUnits.subtract }} />,
          `The general case below repeats this step once per vector already fixed, which is the only way the algorithm grows.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-orthogonal-basis-exists'} id="orthogonal-basis-exists" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to apply the Gram-Schmidt process](!/linear-algebra/orthogonality/methods/gram-schmidt) →@`,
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
            sheet={laOrthoNotationSheet}
            current={'/linear-algebra/orthogonality/gram-schmidt'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-normalize'} dangerouslySetInnerHTML={{ __html: demoUnits.normalize }} />,
          `Dividing by a very small length is where the classical algorithm loses accuracy, which is the subject of the stability section later.`,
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
          <Theorem key={'thm-projection-residual'} id="projection-residual" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            id="qr-from-gram-schmidt"
            title="Where each factor comes from"
            source="/linear-algebra/orthogonality/gram-schmidt"
          >
            <ObjectTypeProfile data={qrFromGramSchmidt} theme="navy" variant="grid" />
          </DiagramFrame>,
          `The triangularity of $R$ is worth seeing as a consequence rather than a condition. At step $j$ the algorithm projects $\\mathbf{v}_j$ onto $\\mathbf{q}_1, \\ldots, \\mathbf{q}_{j-1}$ and no others, so every coefficient with $i > j$ is zero because that projection was never computed. Nothing was imposed on the shape — it fell out of processing the columns in order.`,
                  <div key={'unit-qr'} dangerouslySetInnerHTML={{ __html: demoUnits.qr }} />,
          `Gram-Schmidt and QR are therefore one computation with two names, depending on whether the vectors or the factors are what you are after.`,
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
          <DiagramFrame
            key={'feature-matrix-gram-schmidt-numerical-stability-matrix'}
            id="gram-schmidt-numerical-stability-matrix"
            title="Numerical Stability"
            source="/linear-algebra/orthogonality/gram-schmidt"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:Formulas that agree in exact arithmetic can behave very differently on a computer: the order of the subtractions matters.]@`,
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
          `What follows is one algorithm listed six times. The steps are identical in every row — subtract the projections onto what has already been processed, then optionally divide by the length. The only thing that varies is which inner product those projections are computed with, and the grouping below separates the familiar dot product from the integrals that replace it elsewhere.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="gram-schmidt-settings"
            title="The same algorithm across settings"
            source="/linear-algebra/orthogonality/gram-schmidt"
          >
            <IdentitySheet data={gramSchmidtSettings} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `The second group is where the generality earns its keep. Under the integral inner product on $[-1, 1]$ the monomials $1, x, x^2$ are independent but not orthogonal, and orthogonalizing them yields the Legendre polynomials — so those are not a separate construction but simply what this algorithm returns when handed the obvious basis. Under the inner product on $[0, 2\\pi]$, sines and cosines of distinct frequencies are already orthogonal, and the algorithm finds nothing to subtract.`,
          `That last observation is why a Fourier coefficient is a single integral rather than the solution of a linear system: the basis was orthogonal before anyone asked. The algorithm never inspects what a vector is — it calls the inner product and scalar multiplication and nothing else — which is what lets the same procedure serve tuples, polynomials and functions, and what makes it a constructive proof that every finite-dimensional inner product space has an orthonormal basis.`,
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
            id="gram-schmidt-pitfalls"
            title="Common pitfalls with the Gram-Schmidt process"
            source="/linear-algebra/orthogonality/gram-schmidt"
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
        title:`Gram-Schmidt FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Gram Schmidt Process</h1>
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