
// // // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)
// // // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // // import Sections from '@/app/components/page-components/section/Sections'
// // // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // // import React from 'react'
// // // import '../../../pages.css'
// // // import Head from 'next/head'
// // // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // // import { tableHeaders } from '@/app/styles/theme'


// // // export async function getStaticProps(){
// // // const keyWords = [
// // //   "matrix diagonalization",
// // //   "diagonalizable matrix",
// // //   "PDP inverse",
// // //   "eigenvector basis",
// // //   "diagonalization condition",
// // //   "matrix powers formula",
// // //   "spectral theorem symmetric",
// // //   "matrix exponential",
// // //   "Jordan normal form",
// // //   "geometric algebraic multiplicity",
// // //   "diagonalization procedure",
// // //   "Fibonacci matrix",
// // //   "differential equations eigenvalues",
// // //   "defective matrix"
// // // ]

// // // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // // ---------- TABLES ----------

// // // // obj7 — comparison: ordinary diagonalization vs the spectral (orthogonal) diagonalization for real symmetric matrices
// // // const obj7Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.comparison}">Aspect</th>
// // //       <th style="${tableHeaders.comparison}">Ordinary diagonalization A = PDP<sup>−1</sup></th>
// // //       <th style="${tableHeaders.comparison}">Spectral (symmetric) A = QDQ<sup>T</sup></th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonalizing matrix</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P invertible</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q orthogonal: Q<sup>−1</sup> = Q<sup>T</sup></td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvector columns</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearly independent</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthonormal</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalues in D</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real or complex</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When it exists</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires m<sub>g</sub>(λ) = m<sub>a</sub>(λ) for every eigenvalue</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always exists when A is real symmetric (guaranteed)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Extra structure</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">— </td>
// // //       <td style="padding: 12px 15px; color: #34495e;">spectral decomposition A = Σ λ<sub>i</sub> q<sub>i</sub>q<sub>i</sub><sup>T</sup> as a sum of rank-one projections</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // // // obj8 — aggregation: how PDP⁻¹ simplifies four standard problems
// // // const obj8Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Problem</th>
// // //       <th style="${tableHeaders.aggregation}">Diagonalized form</th>
// // //       <th style="${tableHeaders.aggregation}">Closed-form solution</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix power A<sup>k</sup></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P · diag(λ<sub>1</sub><sup>k</sup>, …, λ<sub>n</sub><sup>k</sup>) · P<sup>−1</sup></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inversion + two multiplications, independent of k</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System x′ = Ax</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decouples into n scalar equations y<sub>i</sub>′ = λ<sub>i</sub> y<sub>i</sub></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x(t) = c<sub>1</sub> e<sup>λ<sub>1</sub>t</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> e<sup>λ<sub>n</sub>t</sup> v<sub>n</sub></td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recurrence x<sub>n+1</sub> = A x<sub>n</sub></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = P D<sup>n</sup> P<sup>−1</sup> x<sub>0</sub></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = c<sub>1</sub> λ<sub>1</sub><sup>n</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> λ<sub>n</sub><sup>n</sup> v<sub>n</sub>; dominant |λ| drives long-term growth</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Matrix exponential e<sup>At</sup></td>
// // //       <td style="padding: 12px 15px; color: #34495e;">P · diag(e<sup>λ<sub>1</sub>t</sup>, …, e<sup>λ<sub>n</sub>t</sup>) · P<sup>−1</sup></td>
// // //       <td style="padding: 12px 15px; color: #34495e;">x(t) = e<sup>At</sup> x<sub>0</sub> for x′ = Ax with x(0) = x<sub>0</sub></td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // // // obj10 — summary capstone: diagonalizability at a glance
// // // const summaryTable = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.summary}">Condition on A</th>
// // //       <th style="${tableHeaders.summary}">Verdict</th>
// // //       <th style="${tableHeaders.summary}">Reasoning</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n distinct eigenvalues</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; font-weight: bold;">diagonalizable</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinctness ⟹ eigenvectors are linearly independent (sufficient, not necessary)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real symmetric (A = A<sup>T</sup>)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; font-weight: bold;">diagonalizable (orthogonally)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spectral theorem; eigenvectors can be chosen orthonormal</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m<sub>g</sub>(λ) = m<sub>a</sub>(λ) for every λ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; font-weight: bold;">diagonalizable</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the definitive necessary-and-sufficient condition</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m<sub>g</sub>(λ) &lt; m<sub>a</sub>(λ) for some λ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; font-weight: bold;">defective (not diagonalizable)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not enough independent eigenvectors to form a basis; use Jordan form instead</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Already diagonal (I, cI, any D)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; font-weight: bold;">trivially diagonalizable</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">take P = I; A is its own diagonal form</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Nilpotent and nonzero (A<sup>k</sup> = 0, A ≠ 0)</td>
// // //       <td style="padding: 12px 15px; color: #e74c3c; font-weight: bold;">defective</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">all eigenvalues are 0 but the eigenspace is smaller than n; zero matrix is the only diagonalizable nilpotent</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `


// // // //  const sectionsContent = {
// // // //   obj1: {
// // // //     title: `What Diagonalization Means`,
// // // //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// // // // $$A = PDP^{-1}$$

// // // // The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// // // // Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj2: {
// // // //     title: `Constructing the Diagonalization`,
// // // //     content: `The procedure has three steps.

// // // // Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// // // // For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // // // Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// // // // ## Worked Example

// // // // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // // // For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// // // // $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// // // // Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj3: {
// // // //     title: `When Is a Matrix Diagonalizable?`,
// // // //     content: `The definitive condition is: $A$ is diagonalizable if and only if for every eigenvalue, the geometric multiplicity equals the algebraic multiplicity ($m_g(\\lambda) = m_a(\\lambda)$).

// // // // A sufficient condition that is easier to check: if $A$ has $n$ distinct eigenvalues, it is automatically diagonalizable. Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// // // // When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// // // // ## Example of Failure

// // // // $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj4: {
// // // //     title: `Matrix Powers`,
// // // //     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// // // // $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// // // // Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// // // // ## Worked Example

// // // // Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// // // // $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// // // // $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// // // // Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj5: {
// // // //     title: `Systems of Differential Equations`,
// // // //     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// // // // Converting back to the original basis, the general solution is

// // // // $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// // // // Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// // // // The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj6: {
// // // //     title: `Recurrence Relations`,
// // // //     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// // // // $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// // // // The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// // // // The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj7: {
// // // //     title: `The Spectral Theorem for Symmetric Matrices`,
// // // //     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// // // // The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), giving

// // // // $$A = QDQ^T$$

// // // // where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// // // // This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// // // // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // // // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// // // // The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj8: {
// // // //     title: `Matrix Exponential`,
// // // //     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// // // // $$e^{At} = Pe^{Dt}P^{-1} = P\\,\\text{diag}(e^{\\lambda_1 t}, e^{\\lambda_2 t}, \\dots, e^{\\lambda_n t})\\,P^{-1}$$

// // // // The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// // // // The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// // // // When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj9: {
// // // //     title: `When Diagonalization Fails`,
// // // //     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// // // // The Jordan form is block diagonal, with each block a Jordan block:

// // // // $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// // // // A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// // // // The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj10: {
// // // //     title: `Diagonalizability at a Glance`,
// // // //     content: `Several quick tests determine or suggest diagonalizability.

// // // // A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// // // // A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// // // // A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// // // // A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// // // // Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// // // // The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // // }


// // // //   const introContent = {
// // // //   id: "intro",
// // // //   title: "",
// // // //   content: ``
// // // // }






// // // // formulas-injected: v1 | 2026-06-16 | 5 callouts (obj3 diagonalizability_condition inline-promote + distinct_eigenvalues_imply_diagonalizable prose-insert, obj7 spectral_theorem direct + spectral_decomposition direct, obj8 matrix_exponential direct)

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `What Diagonalization Means`,
// // //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// // // $$A = PDP^{-1}$$

// // // The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// // // Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Constructing the Diagonalization`,
// // //     content: `The procedure has three steps.

// // // Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// // // For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // // Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// // // ## Worked Example

// // // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // // For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// // // $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// // // Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `When Is a Matrix Diagonalizable?`,
// // //     content: `The definitive necessary and sufficient condition:

// // // @academic[formula_callout:diagonalizability_condition|Diagonalizability Condition|$$A \\text{ diagonalizable} \\iff m_g(\\lambda) = m_a(\\lambda) \\text{ for every eigenvalue } \\lambda$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#diagonalizability_condition]@

// // // A sufficient condition that is easier to check:

// // // @academic[formula_callout:distinct_eigenvalues_imply_diagonalizable|Distinct Eigenvalues Imply Diagonalizable|$$A \\text{ has } n \\text{ distinct eigenvalues} \\Rightarrow A \\text{ is diagonalizable}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#distinct_eigenvalues_imply_diagonalizable]@

// // // Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// // // When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// // // ## Example of Failure

// // // $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Matrix Powers`,
// // //     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// // // $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// // // Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// // // ## Worked Example

// // // Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// // // $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// // // $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// // // Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Systems of Differential Equations`,
// // //     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// // // Converting back to the original basis, the general solution is

// // // $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// // // Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// // // The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Recurrence Relations`,
// // //     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// // // $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// // // The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// // // The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `The Spectral Theorem for Symmetric Matrices`,
// // //     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// // // The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$):

// // // @academic[formula_callout:spectral_theorem|Spectral Theorem|$$A = A^T \\Rightarrow A = Q D Q^T, \\quad Q^T Q = I, \\quad D = \\text{diag}(\\lambda_1, \\ldots, \\lambda_n) \\in \\mathbb{R}^{n \\times n}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#spectral_theorem]@

// // // where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// // // This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// // // @academic[formula_callout:spectral_decomposition|Spectral Decomposition|$$A = \\sum_{i=1}^{n} \\lambda_i \\, \\mathbf{q}_i \\mathbf{q}_i^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#spectral_decomposition]@

// // // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// // // The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Matrix Exponential`,
// // //     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// // // @academic[formula_callout:matrix_exponential|Matrix Exponential|$$e^{At} = P\\, e^{Dt}\\, P^{-1} = P \\,\\text{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t})\\, P^{-1}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_exponential]@

// // // The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// // // The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// // // When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `When Diagonalization Fails`,
// // //     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// // // The Jordan form is block diagonal, with each block a Jordan block:

// // // $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// // // A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// // // The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Diagonalizability at a Glance`,
// // //     content: `Several quick tests determine or suggest diagonalizability.

// // // A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// // // A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// // // A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// // // A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// // // Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// // // The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }



// // // const introContent = {
// // //   id: "intro",
// // //   title: `Reducing a Matrix to Its Eigenvalue Skeleton`,
// // //   content: `A diagonalizable matrix can be factored as PDP⁻¹, where D is the diagonal matrix of eigenvalues and P is the matrix of eigenvectors. This factorization strips away the complexity of the original matrix, reducing powers, exponentials, and differential equations to operations on individual eigenvalues. Diagonalization is possible when and only when the eigenvectors form a basis — and for symmetric matrices, this is always the case.`,
// // // }



// // // const faqQuestions = {
// // //   obj1: {
// // //     question: "What does it mean for a matrix to be diagonalizable?",
// // //     answer: "A matrix A is diagonalizable if A = PDP⁻¹ where D is diagonal (eigenvalues on diagonal) and P has eigenvectors as columns. This means there exists a basis of eigenvectors, and in that basis the transformation acts by pure scaling along each axis.",
// // //     sectionId: "1"
// // //   },
// // //   obj2: {
// // //     question: "How do you diagonalize a matrix?",
// // //     answer: "Find all eigenvalues from det(A - λI) = 0. For each eigenvalue, find eigenvectors by solving (A - λI)v = 0. Place eigenvectors as columns of P and corresponding eigenvalues on diagonal of D. Verify AP = PD.",
// // //     sectionId: "2"
// // //   },
// // //   obj3: {
// // //     question: "When is a matrix diagonalizable?",
// // //     answer: "A matrix is diagonalizable iff geometric multiplicity equals algebraic multiplicity for every eigenvalue. A sufficient (not necessary) condition: n distinct eigenvalues guarantees diagonalizability. Symmetric matrices are always diagonalizable.",
// // //     sectionId: "3"
// // //   },
// // //   obj4: {
// // //     question: "How does diagonalization simplify matrix powers?",
// // //     answer: "A^k = PD^kP⁻¹ = P·diag(λ₁^k, λ₂^k, ..., λₙ^k)·P⁻¹. Raising D to any power just raises each diagonal entry. Computing A^1000 costs the same as A² — one inversion and two multiplications.",
// // //     sectionId: "4"
// // //   },
// // //   obj5: {
// // //     question: "How does diagonalization solve differential equations?",
// // //     answer: "For x' = Ax, diagonalization decouples the system into n independent equations yᵢ' = λᵢyᵢ with solutions e^(λᵢt). The general solution is x(t) = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂ + ... + cₙe^(λₙt)vₙ.",
// // //     sectionId: "5"
// // //   },
// // //   obj6: {
// // //     question: "How does diagonalization solve recurrence relations?",
// // //     answer: "For xₙ₊₁ = Axₙ, diagonalization gives xₙ = c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂ + ... The Fibonacci sequence uses this: the matrix [[1,1],[1,0]] diagonalizes to give Binet's formula Fₙ = (φⁿ - φ̂ⁿ)/√5.",
// // //     sectionId: "6"
// // //   },
// // //   obj7: {
// // //     question: "What is the spectral theorem for symmetric matrices?",
// // //     answer: "Every real symmetric matrix is diagonalizable with an orthogonal matrix: A = QDQᵀ where Q is orthogonal (Q⁻¹ = Qᵀ) with orthonormal eigenvector columns. All eigenvalues are real. This is the most powerful diagonalization result.",
// // //     sectionId: "7"
// // //   },
// // //   obj8: {
// // //     question: "What is the matrix exponential for diagonalizable matrices?",
// // //     answer: "e^(At) = Pe^(Dt)P⁻¹ = P·diag(e^(λ₁t), e^(λ₂t), ..., e^(λₙt))·P⁻¹. The exponential of a diagonal matrix is the diagonal matrix of exponentials. This solves x' = Ax via x(t) = e^(At)x₀.",
// // //     sectionId: "8"
// // //   },
// // //   obj9: {
// // //     question: "What happens when a matrix is not diagonalizable?",
// // //     answer: "Non-diagonalizable (defective) matrices have Jordan normal form instead — block diagonal with Jordan blocks containing 1s on the superdiagonal. Powers and exponentials still compute but with polynomial correction terms (t^k·e^(λt) instead of just e^(λt)).",
// // //     sectionId: "9"
// // //   },
// // //   obj10: {
// // //     question: "What are quick tests for diagonalizability?",
// // //     answer: "n distinct eigenvalues → always diagonalizable. Real symmetric → always diagonalizable (orthogonally). For each eigenvalue: geometric = algebraic multiplicity → diagonalizable. Any eigenvalue with geometric < algebraic → not diagonalizable.",
// // //     sectionId: "10"
// // //   }
// // // }


// // // const schemas = {
// // //   learningResource: {
// // //     "@context": "https://schema.org",
// // //     "@type": "LearningResource",
// // //     "name": "Matrix Diagonalization",
// // //     "description": "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
// // //     "url": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization",
// // //     "inLanguage": "en-US",
// // //     "learningResourceType": "Explanation",
// // //     "educationalLevel": "High School, College",
// // //     "educationalUse": "Learning",
// // //     "audience": {
// // //       "@type": "EducationalAudience",
// // //       "educationalRole": "student"
// // //     },
// // //     "about": {
// // //       "@type": "Thing",
// // //       "name": "Matrix Diagonalization"
// // //     },
// // //     "teaches": [
// // //       "PDP⁻¹ factorization meaning",
// // //       "Diagonalization procedure",
// // //       "Conditions for diagonalizability",
// // //       "Matrix powers via diagonalization",
// // //       "Solving systems of differential equations",
// // //       "Recurrence relations and Fibonacci",
// // //       "Spectral theorem for symmetric matrices",
// // //       "Matrix exponential computation"
// // //     ],
// // //     "keywords": keyWords.join(", "),
// // //     "author": {
// // //       "@type": "Organization",
// // //       "name": "Learn Math Class"
// // //     },
// // //     "publisher": {
// // //       "@type": "Organization",
// // //       "name": "Learn Math Class"
// // //     },
// // //     "datePublished": "2024-01-15",
// // //     "dateModified": new Date().toISOString()
// // //   },

// // //   breadcrumb: {
// // //     "@context": "https://schema.org",
// // //     "@type": "BreadcrumbList",
// // //     "itemListElement": [
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 1,
// // //         "name": "Home",
// // //         "item": "https://www.learnmathclass.com"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 2,
// // //         "name": "Linear Algebra",
// // //         "item": "https://www.learnmathclass.com/linear-algebra"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 3,
// // //         "name": "Eigenvalues & Eigenvectors",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/eigen"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 4,
// // //         "name": "Diagonalization",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization"
// // //       }
// // //     ]
// // //   },

// // //   faq: {
// // //     "@context": "https://schema.org",
// // //     "@type": "FAQPage",
// // //     "mainEntity": Object.keys(faqQuestions).map(key => ({
// // //       "@type": "Question",
// // //       "name": faqQuestions[key].question,
// // //       "acceptedAnswer": {
// // //         "@type": "Answer",
// // //         "text": faqQuestions[key].answer
// // //       }
// // //     }))
// // //   }
// // // }



// // //    return {
// // //   props: {
// // //     sectionsContent,
// // //     introContent,
// // //     obj7Table,
// // //     obj8Table,
// // //     summaryTable,
// // //     faqQuestions,
// // //     schemas,
// // //     seoData: {
// // //       title: "Matrix Diagonalization: PDP⁻¹ & Applications | Learn Math Class",
// // //       description: "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
// // //       keywords: keyWords.join(", "),
// // //       url: "/linear-algebra/eigen/diagonalization",
// // //       name: "Matrix Diagonalization"
// // //     },
// // //   }
// // // }
// // //    }


// // //    export default function DiagonalizationPage({
// // //      seoData,
// // //      sectionsContent,
// // //      introContent,
// // //      obj7Table,
// // //      obj8Table,
// // //      summaryTable,
// // //      faqQuestions,
// // //      schemas,
// // //    }) {

// // //   const tableWrapStyle = { margin: '20px auto', width: '100%' }

// // //   const genericSections=[
// // //     {
// // //         id:'1',
// // //         title:sectionsContent.obj1.title,
// // //         link:sectionsContent.obj1.link,
// // //         content:[
// // //           sectionsContent.obj1.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'2',
// // //         title:sectionsContent.obj2.title,
// // //         link:sectionsContent.obj2.link,
// // //         content:[
// // //           sectionsContent.obj2.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'3',
// // //         title:sectionsContent.obj3.title,
// // //         link:sectionsContent.obj3.link,
// // //         content:[
// // //           sectionsContent.obj3.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'4',
// // //         title:sectionsContent.obj4.title,
// // //         link:sectionsContent.obj4.link,
// // //         content:[
// // //           sectionsContent.obj4.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'5',
// // //         title:sectionsContent.obj5.title,
// // //         link:sectionsContent.obj5.link,
// // //         content:[
// // //           sectionsContent.obj5.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'6',
// // //         title:sectionsContent.obj6.title,
// // //         link:sectionsContent.obj6.link,
// // //         content:[
// // //           sectionsContent.obj6.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'7',
// // //         title:sectionsContent.obj7.title,
// // //         link:sectionsContent.obj7.link,
// // //         content:[
// // //           sectionsContent.obj7.content,
// // //           <div
// // //             key={'obj7-table'}
// // //             style={tableWrapStyle}
// // //             dangerouslySetInnerHTML={{ __html: obj7Table }}
// // //           />,
// // //         ]
// // //     },
// // //     {
// // //         id:'8',
// // //         title:sectionsContent.obj8.title,
// // //         link:sectionsContent.obj8.link,
// // //         content:[
// // //           sectionsContent.obj8.content,
// // //           <div
// // //             key={'obj8-table'}
// // //             style={tableWrapStyle}
// // //             dangerouslySetInnerHTML={{ __html: obj8Table }}
// // //           />,
// // //         ]
// // //     },
// // //     {
// // //         id:'9',
// // //         title:sectionsContent.obj9.title,
// // //         link:sectionsContent.obj9.link,
// // //         content:[
// // //           sectionsContent.obj9.content,
// // //         ]
// // //     },
// // //     {
// // //         id:'10',
// // //         title:sectionsContent.obj10.title,
// // //         link:sectionsContent.obj10.link,
// // //         content:[
// // //           sectionsContent.obj10.content,
// // //           <div
// // //             key={'summary-table'}
// // //             style={tableWrapStyle}
// // //             dangerouslySetInnerHTML={{ __html: summaryTable }}
// // //           />,
// // //         ]
// // //     },
// // // ]

// // //   return (
// // //    <>
// // //  <Head>
// // //   <title>{seoData.title}</title>
// // //   <meta name="description" content={seoData.description} />
// // //   <meta name="keywords" content={seoData.keywords} />
// // //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
// // //   <meta property="og:title" content={seoData.title} />
// // //   <meta property="og:description" content={seoData.description} />
// // //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// // //   <meta property="og:type" content="article" />
// // //   <meta property="og:site_name" content="Learn Math Class" />
  
// // //   <meta name="twitter:card" content="summary" />
// // //   <meta name="twitter:title" content={seoData.title} />
// // //   <meta name="twitter:description" content={seoData.description} />
  
// // //   <meta name="robots" content="index, follow" />
  
// // //   <script 
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{ 
// // //       __html: JSON.stringify(schemas.learningResource)
// // //     }}
// // //   />

// // //   <script 
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{ 
// // //       __html: JSON.stringify(schemas.breadcrumb)
// // //     }}
// // //   />

// // //   <script 
// // //     type="application/ld+json"
// // //     dangerouslySetInnerHTML={{ 
// // //       __html: JSON.stringify(schemas.faq)
// // //     }}
// // //   />
// // // </Head>
// // //    {/* <GenericNavbar/> */}
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //     <OperaSidebar 
// // //            side='right'
// // //            // topOffset='65px' 
// // //            sidebarWidth='45px'
// // //            panelWidth='200px'
// // //            iconColor='white'
// // //            panelBackgroundColor='#f2f2f2'
// // //          /> 
// // //    <Breadcrumb/>
// // //    <br/>
// // //    <br/>
// // //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Diagonalization</h1>
// // //    <br/>
// // //    <br/>
// // //    <SectionTableOfContents sections={genericSections}
// // //     showSecondaryNav={true}
// // //          secondaryNavMode="siblings"  // or "children"
// // //          secondaryNavTitle="More in this Section"
   
// // //    />
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //     <IntroSection 
// // //           id={introContent.id}
// // //           title={introContent.title}
// // //           content={introContent.content}
// // //            backgroundColor='#f9fafb'
// // //           //  "#f2f2f2"
// // //           textColor="#06357a"
// // //         />
// // //    <br/>
// // //    <br/>
// // //    <Sections sections={genericSections}/>
// // //    <br/>
// // //    <br/>
// // //    <br/>
// // //    {/* <ScrollUpButton/> */}
// // //    </>
// // //   )
// // // }


// // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)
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
// // import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
// // import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// // export async function getStaticProps(){
// // const keyWords = [
// //   "matrix diagonalization",
// //   "diagonalizable matrix",
// //   "PDP inverse",
// //   "eigenvector basis",
// //   "diagonalization condition",
// //   "matrix powers formula",
// //   "spectral theorem symmetric",
// //   "matrix exponential",
// //   "Jordan normal form",
// //   "geometric algebraic multiplicity",
// //   "diagonalization procedure",
// //   "Fibonacci matrix",
// //   "differential equations eigenvalues",
// //   "defective matrix"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj7 — comparison: ordinary diagonalization vs the spectral (orthogonal) diagonalization for real symmetric matrices
// // const obj7Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Aspect</th>
// //       <th style="${tableHeaders.comparison}">Ordinary diagonalization A = PDP<sup>−1</sup></th>
// //       <th style="${tableHeaders.comparison}">Spectral (symmetric) A = QDQ<sup>T</sup></th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonalizing matrix</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P invertible</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q orthogonal: Q<sup>−1</sup> = Q<sup>T</sup></td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvector columns</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearly independent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthonormal</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalues in D</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real or complex</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When it exists</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires m<sub>g</sub>(λ) = m<sub>a</sub>(λ) for every eigenvalue</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always exists when A is real symmetric (guaranteed)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Extra structure</td>
// //       <td style="padding: 12px 15px; color: #34495e;">— </td>
// //       <td style="padding: 12px 15px; color: #34495e;">spectral decomposition A = Σ λ<sub>i</sub> q<sub>i</sub>q<sub>i</sub><sup>T</sup> as a sum of rank-one projections</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj8 — aggregation: how PDP⁻¹ simplifies four standard problems
// // const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Problem</th>
// //       <th style="${tableHeaders.aggregation}">Diagonalized form</th>
// //       <th style="${tableHeaders.aggregation}">Closed-form solution</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix power A<sup>k</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P · diag(λ<sub>1</sub><sup>k</sup>, …, λ<sub>n</sub><sup>k</sup>) · P<sup>−1</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inversion + two multiplications, independent of k</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System x′ = Ax</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decouples into n scalar equations y<sub>i</sub>′ = λ<sub>i</sub> y<sub>i</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x(t) = c<sub>1</sub> e<sup>λ<sub>1</sub>t</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> e<sup>λ<sub>n</sub>t</sup> v<sub>n</sub></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recurrence x<sub>n+1</sub> = A x<sub>n</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = P D<sup>n</sup> P<sup>−1</sup> x<sub>0</sub></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = c<sub>1</sub> λ<sub>1</sub><sup>n</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> λ<sub>n</sub><sup>n</sup> v<sub>n</sub>; dominant |λ| drives long-term growth</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Matrix exponential e<sup>At</sup></td>
// //       <td style="padding: 12px 15px; color: #34495e;">P · diag(e<sup>λ<sub>1</sub>t</sup>, …, e<sup>λ<sub>n</sub>t</sup>) · P<sup>−1</sup></td>
// //       <td style="padding: 12px 15px; color: #34495e;">x(t) = e<sup>At</sup> x<sub>0</sub> for x′ = Ax with x(0) = x<sub>0</sub></td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj10 — summary capstone: diagonalizability at a glance
// // // obj10 — one test, several shortcuts, and the cases that fail
// // const diagonalizabilityCases = {
// //   kicker: 'Eigen \u00B7 diagonalization',
// //   title: 'Which matrices diagonalize',
// //   tallyLabel: 'cases',
// //   intro: 'One condition decides it and everything else is a shortcut to checking that condition. The multiplicity test is necessary and sufficient; the rows above it are sufficient only, and the rows below are what failure looks like.',
// //   footnote: 'Everything reduces to counting eigenvectors. A matrix diagonalizes exactly when it has $n$ independent ones, and the multiplicity comparison is that count performed eigenvalue by eigenvalue. The shortcuts are worth knowing because they settle the common cases without computing a single eigenvector.',
// //   groups: [
// //     {
// //       heading: 'Sufficient \u2014 settles it without computing eigenvectors',
// //       identities: [
// //         {
// //           name: 'Distinct eigenvalues',
// //           anchor: '#3',
// //           formula: '$n$ distinct $\\lambda_i$',
// //           condition: 'sufficient, **not** necessary',
// //           strict: true,
// //           note: 'Eigenvectors for distinct eigenvalues are automatically independent, so $n$ of them form a basis. The converse fails and the failure is common \u2014 the identity matrix has one eigenvalue repeated $n$ times and diagonalizes trivially.',
// //         },
// //         {
// //           name: 'Real symmetric',
// //           anchor: '#7',
// //           formula: '$A = A^{\\mathsf{T}} \\Rightarrow A = QDQ^{\\mathsf{T}}$',
// //           condition: 'always, and orthogonally',
// //           key: true,
// //           note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral). Symmetry guarantees not only diagonalizability but an orthonormal eigenvector basis, so $P^{-1}$ is $P^{\\mathsf{T}}$ and nothing needs inverting. No computation required to know it applies.',
// //         },
// //         {
// //           name: 'Already diagonal',
// //           anchor: '#1',
// //           formula: '$P = I$',
// //           condition: '$A$ diagonal, including $I$ and $cI$',
// //           note: 'Degenerate but worth stating, because it is the counterexample to distinctness being necessary. A scalar matrix $cI$ has one eigenvalue of multiplicity $n$ and every vector is an eigenvector.',
// //         },
// //       ],
// //     },
// //     {
// //       heading: 'The definitive test',
// //       identities: [
// //         {
// //           name: 'Multiplicity comparison',
// //           anchor: '#3',
// //           formula: '$m_g(\\lambda_i) = m_a(\\lambda_i)$ for every $i$',
// //           condition: 'necessary **and** sufficient',
// //           key: true,
// //           note: 'Geometric multiplicity is $\\dim\\operatorname{Null}(A - \\lambda I)$, algebraic is the root multiplicity in the characteristic polynomial. Geometric never exceeds algebraic, so the test is whether any eigenvalue falls short \u2014 and one shortfall is enough to fail.',
// //         },
// //       ],
// //     },
// //     {
// //       heading: 'Fails \u2014 too few eigenvectors',
// //       identities: [
// //         {
// //           name: 'Defective matrix',
// //           anchor: '#9',
// //           formula: '$m_g(\\lambda) < m_a(\\lambda)$',
// //           condition: 'some eigenvalue is short',
// //           note: 'Not enough independent eigenvectors to form a basis, so no $P$ exists. The Jordan form is the substitute \u2014 as close to diagonal as the matrix permits, with ones on the superdiagonal recording exactly how many eigenvectors are missing.',
// //         },
// //         {
// //           name: 'Nonzero nilpotent',
// //           anchor: '#9',
// //           formula: '$A^k = O$, $A \\neq O$',
// //           condition: 'never diagonalizable',
// //           strict: true,
// //           note: 'Every eigenvalue is zero, so a diagonalization would force $D = O$ and hence $A = PDP^{-1} = O$. The zero matrix is the only diagonalizable nilpotent \u2014 which makes shears and other nilpotent-plus-identity matrices the standard examples of defectiveness.',
// //         },
// //       ],
// //     },
// //   ],
// // }


// // //  const sectionsContent = {
// // //   obj1: {
// // //     title: `What Diagonalization Means`,
// // //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// // // $$A = PDP^{-1}$$

// // // The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// // // Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Constructing the Diagonalization`,
// // //     content: `The procedure has three steps.

// // // Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// // // For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // // Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// // // ## Worked Example

// // // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // // For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// // // $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// // // Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `When Is a Matrix Diagonalizable?`,
// // //     content: `The definitive condition is: $A$ is diagonalizable if and only if for every eigenvalue, the geometric multiplicity equals the algebraic multiplicity ($m_g(\\lambda) = m_a(\\lambda)$).

// // // A sufficient condition that is easier to check: if $A$ has $n$ distinct eigenvalues, it is automatically diagonalizable. Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// // // When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// // // ## Example of Failure

// // // $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Matrix Powers`,
// // //     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// // // $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// // // Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// // // ## Worked Example

// // // Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// // // $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// // // $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// // // Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Systems of Differential Equations`,
// // //     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// // // Converting back to the original basis, the general solution is

// // // $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// // // Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// // // The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Recurrence Relations`,
// // //     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// // // $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// // // The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// // // The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `The Spectral Theorem for Symmetric Matrices`,
// // //     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// // // The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), giving

// // // $$A = QDQ^T$$

// // // where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// // // This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// // // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// // // The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Matrix Exponential`,
// // //     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// // // $$e^{At} = Pe^{Dt}P^{-1} = P\\,\\text{diag}(e^{\\lambda_1 t}, e^{\\lambda_2 t}, \\dots, e^{\\lambda_n t})\\,P^{-1}$$

// // // The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// // // The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// // // When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `When Diagonalization Fails`,
// // //     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// // // The Jordan form is block diagonal, with each block a Jordan block:

// // // $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// // // A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// // // The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Diagonalizability at a Glance`,
// // //     content: `Several quick tests determine or suggest diagonalizability.

// // // A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// // // A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// // // A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// // // A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// // // Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// // // The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // //   const introContent = {
// // //   id: "intro",
// // //   title: "",
// // //   content: ``
// // // }






// // // formulas-injected: v1 | 2026-06-16 | 5 callouts (obj3 diagonalizability_condition inline-promote + distinct_eigenvalues_imply_diagonalizable prose-insert, obj7 spectral_theorem direct + spectral_decomposition direct, obj8 matrix_exponential direct)

// // const sectionsContent = {
// //   obj1: {
// //     title: `What Diagonalization Means`,
// //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// // $$A = PDP^{-1}$$

// // The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// // Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Constructing the Diagonalization`,
// //     content: `The procedure has three steps.

// // Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// // For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// // $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// // Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `When Is a Matrix Diagonalizable?`,
// //     content: `The definitive necessary and sufficient condition:

// // @academic[formula_callout:diagonalizability_condition|Diagonalizability Condition|$$A \\text{ diagonalizable} \\iff m_g(\\lambda) = m_a(\\lambda) \\text{ for every eigenvalue } \\lambda$$]@
// // @academic[formulas_link:/linear-algebra/formulas#diagonalizability_condition]@

// // A sufficient condition that is easier to check:

// // @academic[formula_callout:distinct_eigenvalues_imply_diagonalizable|Distinct Eigenvalues Imply Diagonalizable|$$A \\text{ has } n \\text{ distinct eigenvalues} \\Rightarrow A \\text{ is diagonalizable}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#distinct_eigenvalues_imply_diagonalizable]@

// // Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// // When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// // ## Example of Failure

// // $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Matrix Powers`,
// //     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// // $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// // Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// // ## Worked Example

// // Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// // $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// // $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// // Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Systems of Differential Equations`,
// //     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// // Converting back to the original basis, the general solution is

// // $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// // Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// // The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Recurrence Relations`,
// //     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// // $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// // The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// // The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Spectral Theorem for Symmetric Matrices`,
// //     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// // The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$):

// // @academic[formula_callout:spectral_theorem|Spectral Theorem|$$A = A^T \\Rightarrow A = Q D Q^T, \\quad Q^T Q = I, \\quad D = \\text{diag}(\\lambda_1, \\ldots, \\lambda_n) \\in \\mathbb{R}^{n \\times n}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#spectral_theorem]@

// // where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// // This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// // @academic[formula_callout:spectral_decomposition|Spectral Decomposition|$$A = \\sum_{i=1}^{n} \\lambda_i \\, \\mathbf{q}_i \\mathbf{q}_i^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#spectral_decomposition]@

// // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// // The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Matrix Exponential`,
// //     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// // @academic[formula_callout:matrix_exponential|Matrix Exponential|$$e^{At} = P\\, e^{Dt}\\, P^{-1} = P \\,\\text{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t})\\, P^{-1}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_exponential]@

// // The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// // The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// // When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `When Diagonalization Fails`,
// //     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// // The Jordan form is block diagonal, with each block a Jordan block:

// // $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// // A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// // The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Diagonalizability at a Glance`,
// //     content: `Several quick tests determine or suggest diagonalizability.

// // A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// // A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// // A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// // A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// // Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// // The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // const introContent = {
// //   id: "intro",
// //   title: `Reducing a Matrix to Its Eigenvalue Skeleton`,
// //   content: `A diagonalizable matrix can be factored as PDP⁻¹, where D is the diagonal matrix of eigenvalues and P is the matrix of eigenvectors. This factorization strips away the complexity of the original matrix, reducing powers, exponentials, and differential equations to operations on individual eigenvalues. Diagonalization is possible when and only when the eigenvectors form a basis — and for symmetric matrices, this is always the case.`,
// // }



// // const faqQuestions = {
// //   obj1: {
// //     question: "What does it mean for a matrix to be diagonalizable?",
// //     answer: "A matrix A is diagonalizable if A = PDP⁻¹ where D is diagonal (eigenvalues on diagonal) and P has eigenvectors as columns. This means there exists a basis of eigenvectors, and in that basis the transformation acts by pure scaling along each axis.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How do you diagonalize a matrix?",
// //     answer: "Find all eigenvalues from det(A - λI) = 0. For each eigenvalue, find eigenvectors by solving (A - λI)v = 0. Place eigenvectors as columns of P and corresponding eigenvalues on diagonal of D. Verify AP = PD.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "When is a matrix diagonalizable?",
// //     answer: "A matrix is diagonalizable iff geometric multiplicity equals algebraic multiplicity for every eigenvalue. A sufficient (not necessary) condition: n distinct eigenvalues guarantees diagonalizability. Symmetric matrices are always diagonalizable.",
// //     sectionId: "3"
// //   },
// //   obj4: {
// //     question: "How does diagonalization simplify matrix powers?",
// //     answer: "A^k = PD^kP⁻¹ = P·diag(λ₁^k, λ₂^k, ..., λₙ^k)·P⁻¹. Raising D to any power just raises each diagonal entry. Computing A^1000 costs the same as A² — one inversion and two multiplications.",
// //     sectionId: "4"
// //   },
// //   obj5: {
// //     question: "How does diagonalization solve differential equations?",
// //     answer: "For x' = Ax, diagonalization decouples the system into n independent equations yᵢ' = λᵢyᵢ with solutions e^(λᵢt). The general solution is x(t) = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂ + ... + cₙe^(λₙt)vₙ.",
// //     sectionId: "5"
// //   },
// //   obj6: {
// //     question: "How does diagonalization solve recurrence relations?",
// //     answer: "For xₙ₊₁ = Axₙ, diagonalization gives xₙ = c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂ + ... The Fibonacci sequence uses this: the matrix [[1,1],[1,0]] diagonalizes to give Binet's formula Fₙ = (φⁿ - φ̂ⁿ)/√5.",
// //     sectionId: "6"
// //   },
// //   obj7: {
// //     question: "What is the spectral theorem for symmetric matrices?",
// //     answer: "Every real symmetric matrix is diagonalizable with an orthogonal matrix: A = QDQᵀ where Q is orthogonal (Q⁻¹ = Qᵀ) with orthonormal eigenvector columns. All eigenvalues are real. This is the most powerful diagonalization result.",
// //     sectionId: "7"
// //   },
// //   obj8: {
// //     question: "What is the matrix exponential for diagonalizable matrices?",
// //     answer: "e^(At) = Pe^(Dt)P⁻¹ = P·diag(e^(λ₁t), e^(λ₂t), ..., e^(λₙt))·P⁻¹. The exponential of a diagonal matrix is the diagonal matrix of exponentials. This solves x' = Ax via x(t) = e^(At)x₀.",
// //     sectionId: "8"
// //   },
// //   obj9: {
// //     question: "What happens when a matrix is not diagonalizable?",
// //     answer: "Non-diagonalizable (defective) matrices have Jordan normal form instead — block diagonal with Jordan blocks containing 1s on the superdiagonal. Powers and exponentials still compute but with polynomial correction terms (t^k·e^(λt) instead of just e^(λt)).",
// //     sectionId: "9"
// //   },
// //   obj10: {
// //     question: "What are quick tests for diagonalizability?",
// //     answer: "n distinct eigenvalues → always diagonalizable. Real symmetric → always diagonalizable (orthogonally). For each eigenvalue: geometric = algebraic multiplicity → diagonalizable. Any eigenvalue with geometric < algebraic → not diagonalizable.",
// //     sectionId: "10"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Matrix Diagonalization",
// //     "description": "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization",
// //     "inLanguage": "en-US",
// //     "learningResourceType": "Explanation",
// //     "educationalLevel": "High School, College",
// //     "educationalUse": "Learning",
// //     "audience": {
// //       "@type": "EducationalAudience",
// //       "educationalRole": "student"
// //     },
// //     "about": {
// //       "@type": "Thing",
// //       "name": "Matrix Diagonalization"
// //     },
// //     "teaches": [
// //       "PDP⁻¹ factorization meaning",
// //       "Diagonalization procedure",
// //       "Conditions for diagonalizability",
// //       "Matrix powers via diagonalization",
// //       "Solving systems of differential equations",
// //       "Recurrence relations and Fibonacci",
// //       "Spectral theorem for symmetric matrices",
// //       "Matrix exponential computation"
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
// //         "name": "Eigenvalues & Eigenvectors",
// //         "item": "https://www.learnmathclass.com/linear-algebra/eigen"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Diagonalization",
// //         "item": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization"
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



// //    return {
// //   props: {
// //     sectionsContent,
// //     introContent,
// //     obj7Table,
// //     obj8Table,
// //     diagonalizabilityCases,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Matrix Diagonalization: PDP⁻¹ & Applications | Learn Math Class",
// //       description: "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/eigen/diagonalization",
// //       name: "Matrix Diagonalization"
// //     },
// //   }
// // }
// //    }


// //    export default function DiagonalizationPage({
// //      seoData,
// //      sectionsContent,
// //      introContent,
// //      obj7Table,
// //      obj8Table,
// //      diagonalizabilityCases,
// //      faqQuestions,
// //      schemas,
// //    }) {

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
// //           `The rows below are not six independent facts. One of them — the multiplicity comparison — decides the question completely, and the group above it collects the cases where the answer can be seen without doing that work. Reading the middle group as the definition and the others as shortcuts is what keeps the sufficient conditions from being mistaken for necessary ones.`,
// //           <DiagramFrame
// //             key={'obj10-diagram'}
// //             id="diagonalizability-cases"
// //             title="Which matrices diagonalize"
// //             source="/linear-algebra/eigen/diagonalization"
// //           >
// //             <IdentitySheet data={diagonalizabilityCases} theme="navy" variant="ledger" />
// //           </DiagramFrame>,
// //           `That distinction is where the usual error lives. Distinct eigenvalues guarantee diagonalizability, and it is tempting to read the guarantee backwards — but the identity matrix has a single eigenvalue repeated $n$ times and diagonalizes trivially, since every vector is an eigenvector. Repetition is not the problem; a repeated eigenvalue whose eigenspace is smaller than its multiplicity is.`,
// //           `When the test fails there is nothing to compute a way around, because the eigenvectors genuinely are not there. The Jordan form is what replaces diagonalization in that case: block diagonal rather than diagonal, with ones on the superdiagonal counting precisely how many eigenvectors each eigenvalue is missing. A nonzero [nilpotent matrix](#9) is the extreme case — every eigenvalue is zero, so diagonalizing it would force the matrix itself to be zero.`,
// //         ]
// //     },
// // ]

// //   return (
// //    <>
// //  <Head>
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Diagonalization</h1>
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


// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj7 comparison, obj8 aggregation, obj10 summary capstone)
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
// import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// export async function getStaticProps(){
// const keyWords = [
//   "matrix diagonalization",
//   "diagonalizable matrix",
//   "PDP inverse",
//   "eigenvector basis",
//   "diagonalization condition",
//   "matrix powers formula",
//   "spectral theorem symmetric",
//   "matrix exponential",
//   "Jordan normal form",
//   "geometric algebraic multiplicity",
//   "diagonalization procedure",
//   "Fibonacci matrix",
//   "differential equations eigenvalues",
//   "defective matrix"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj7 — comparison: ordinary diagonalization vs the spectral (orthogonal) diagonalization for real symmetric matrices
// const diagonalizationKinds = {
//   kicker: 'Eigen \u00B7 two diagonalizations',
//   title: 'Ordinary and spectral, compared',
//   tallyLabel: 'kinds',
//   intro: 'Both write $A$ as a diagonal matrix conjugated by an eigenvector matrix. Symmetry upgrades every line of the comparison \u2014 the eigenvectors, the eigenvalues, the guarantee, and the cost of inverting.',
//   footnote: 'Every improvement traces to one hypothesis. Symmetry forces real eigenvalues, forces eigenvectors for distinct eigenvalues to be orthogonal, and forces enough of them to exist \u2014 so the [spectral theorem](!/linear-algebra/decompositions/spectral) is not a special case so much as the case where nothing can go wrong.',
//   slots: [
//     { key: 'matrix',   label: 'diagonalizing matrix' },
//     { key: 'columns',  label: 'eigenvector columns' },
//     { key: 'diagonal', label: 'entries of D' },
//     { key: 'exists',   label: 'when it exists' },
//   ],
//   groups: [
//     {
//       heading: 'Any diagonalizable matrix',
//       types: [
//         {
//           name: 'Ordinary',
//           anchor: '#2',
//           shape: 'dense',
//           condition: '$A = PDP^{-1}$',
//           properties: {
//             matrix: '$P$ invertible \u2014 nothing more',
//             columns: 'linearly independent',
//             diagonal: 'real or complex',
//             exists: 'iff $m_g(\\lambda) = m_a(\\lambda)$ for every $\\lambda$',
//           },
//           note: 'The general statement, and the one that can fail. $P^{-1}$ must be computed \u2014 there is no shortcut \u2014 and a single eigenvalue short of eigenvectors makes the whole factorization impossible.',
//         },
//       ],
//     },
//     {
//       heading: 'Real symmetric matrices',
//       types: [
//         {
//           name: 'Spectral',
//           anchor: '#7',
//           shape: 'symmetric',
//           condition: '$A = QDQ^{\\mathsf{T}}$',
//           properties: {
//             matrix: '$Q$ orthogonal \u2014 $Q^{-1} = Q^{\\mathsf{T}}$',
//             columns: 'orthonormal',
//             diagonal: 'all real',
//             exists: 'always, for every real symmetric $A$',
//           },
//           note: 'Every column of the comparison improves at once, and the inverse becomes a transpose. It also yields $A = \\sum \\lambda_i \\mathbf{q}_i\\mathbf{q}_i^{\\mathsf{T}}$ \u2014 a sum of rank-one [projections](!/linear-algebra/orthogonality/projections), which the ordinary case has no analogue for.',
//         },
//       ],
//     },
//   ],
// }

// // obj8 — aggregation: how PDP⁻¹ simplifies four standard problems
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Problem</th>
//       <th style="${tableHeaders.aggregation}">Diagonalized form</th>
//       <th style="${tableHeaders.aggregation}">Closed-form solution</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix power A<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P · diag(λ<sub>1</sub><sup>k</sup>, …, λ<sub>n</sub><sup>k</sup>) · P<sup>−1</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inversion + two multiplications, independent of k</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System x′ = Ax</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decouples into n scalar equations y<sub>i</sub>′ = λ<sub>i</sub> y<sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x(t) = c<sub>1</sub> e<sup>λ<sub>1</sub>t</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> e<sup>λ<sub>n</sub>t</sup> v<sub>n</sub></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recurrence x<sub>n+1</sub> = A x<sub>n</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = P D<sup>n</sup> P<sup>−1</sup> x<sub>0</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = c<sub>1</sub> λ<sub>1</sub><sup>n</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> λ<sub>n</sub><sup>n</sup> v<sub>n</sub>; dominant |λ| drives long-term growth</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Matrix exponential e<sup>At</sup></td>
//       <td style="padding: 12px 15px; color: #34495e;">P · diag(e<sup>λ<sub>1</sub>t</sup>, …, e<sup>λ<sub>n</sub>t</sup>) · P<sup>−1</sup></td>
//       <td style="padding: 12px 15px; color: #34495e;">x(t) = e<sup>At</sup> x<sub>0</sub> for x′ = Ax with x(0) = x<sub>0</sub></td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: diagonalizability at a glance
// // obj10 — one test, several shortcuts, and the cases that fail
// const diagonalizabilityCases = {
//   kicker: 'Eigen \u00B7 diagonalization',
//   title: 'Which matrices diagonalize',
//   tallyLabel: 'cases',
//   intro: 'One condition decides it and everything else is a shortcut to checking that condition. The multiplicity test is necessary and sufficient; the rows above it are sufficient only, and the rows below are what failure looks like.',
//   footnote: 'Everything reduces to counting eigenvectors. A matrix diagonalizes exactly when it has $n$ independent ones, and the multiplicity comparison is that count performed eigenvalue by eigenvalue. The shortcuts are worth knowing because they settle the common cases without computing a single eigenvector.',
//   groups: [
//     {
//       heading: 'Sufficient \u2014 settles it without computing eigenvectors',
//       identities: [
//         {
//           name: 'Distinct eigenvalues',
//           anchor: '#3',
//           formula: '$n$ distinct $\\lambda_i$',
//           condition: 'sufficient, **not** necessary',
//           strict: true,
//           note: 'Eigenvectors for distinct eigenvalues are automatically independent, so $n$ of them form a basis. The converse fails and the failure is common \u2014 the identity matrix has one eigenvalue repeated $n$ times and diagonalizes trivially.',
//         },
//         {
//           name: 'Real symmetric',
//           anchor: '#7',
//           formula: '$A = A^{\\mathsf{T}} \\Rightarrow A = QDQ^{\\mathsf{T}}$',
//           condition: 'always, and orthogonally',
//           key: true,
//           note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral). Symmetry guarantees not only diagonalizability but an orthonormal eigenvector basis, so $P^{-1}$ is $P^{\\mathsf{T}}$ and nothing needs inverting. No computation required to know it applies.',
//         },
//         {
//           name: 'Already diagonal',
//           anchor: '#1',
//           formula: '$P = I$',
//           condition: '$A$ diagonal, including $I$ and $cI$',
//           note: 'Degenerate but worth stating, because it is the counterexample to distinctness being necessary. A scalar matrix $cI$ has one eigenvalue of multiplicity $n$ and every vector is an eigenvector.',
//         },
//       ],
//     },
//     {
//       heading: 'The definitive test',
//       identities: [
//         {
//           name: 'Multiplicity comparison',
//           anchor: '#3',
//           formula: '$m_g(\\lambda_i) = m_a(\\lambda_i)$ for every $i$',
//           condition: 'necessary **and** sufficient',
//           key: true,
//           note: 'Geometric multiplicity is $\\dim\\operatorname{Null}(A - \\lambda I)$, algebraic is the root multiplicity in the characteristic polynomial. Geometric never exceeds algebraic, so the test is whether any eigenvalue falls short \u2014 and one shortfall is enough to fail.',
//         },
//       ],
//     },
//     {
//       heading: 'Fails \u2014 too few eigenvectors',
//       identities: [
//         {
//           name: 'Defective matrix',
//           anchor: '#9',
//           formula: '$m_g(\\lambda) < m_a(\\lambda)$',
//           condition: 'some eigenvalue is short',
//           note: 'Not enough independent eigenvectors to form a basis, so no $P$ exists. The Jordan form is the substitute \u2014 as close to diagonal as the matrix permits, with ones on the superdiagonal recording exactly how many eigenvectors are missing.',
//         },
//         {
//           name: 'Nonzero nilpotent',
//           anchor: '#9',
//           formula: '$A^k = O$, $A \\neq O$',
//           condition: 'never diagonalizable',
//           strict: true,
//           note: 'Every eigenvalue is zero, so a diagonalization would force $D = O$ and hence $A = PDP^{-1} = O$. The zero matrix is the only diagonalizable nilpotent \u2014 which makes shears and other nilpotent-plus-identity matrices the standard examples of defectiveness.',
//         },
//       ],
//     },
//   ],
// }


// //  const sectionsContent = {
// //   obj1: {
// //     title: `What Diagonalization Means`,
// //     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// // $$A = PDP^{-1}$$

// // The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// // Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Constructing the Diagonalization`,
// //     content: `The procedure has three steps.

// // Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// // For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// // Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// // For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// // $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// // Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `When Is a Matrix Diagonalizable?`,
// //     content: `The definitive condition is: $A$ is diagonalizable if and only if for every eigenvalue, the geometric multiplicity equals the algebraic multiplicity ($m_g(\\lambda) = m_a(\\lambda)$).

// // A sufficient condition that is easier to check: if $A$ has $n$ distinct eigenvalues, it is automatically diagonalizable. Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// // When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// // ## Example of Failure

// // $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Matrix Powers`,
// //     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// // $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// // Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// // ## Worked Example

// // Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// // $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// // $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// // Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Systems of Differential Equations`,
// //     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// // Converting back to the original basis, the general solution is

// // $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// // Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// // The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Recurrence Relations`,
// //     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// // $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// // The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// // The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Spectral Theorem for Symmetric Matrices`,
// //     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// // The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$), giving

// // $$A = QDQ^T$$

// // where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// // This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// // $$A = \\lambda_1 \\mathbf{q}_1\\mathbf{q}_1^T + \\lambda_2 \\mathbf{q}_2\\mathbf{q}_2^T + \\cdots + \\lambda_n \\mathbf{q}_n\\mathbf{q}_n^T$$

// // Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// // The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Matrix Exponential`,
// //     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// // $$e^{At} = Pe^{Dt}P^{-1} = P\\,\\text{diag}(e^{\\lambda_1 t}, e^{\\lambda_2 t}, \\dots, e^{\\lambda_n t})\\,P^{-1}$$

// // The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// // The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// // When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `When Diagonalization Fails`,
// //     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// // The Jordan form is block diagonal, with each block a Jordan block:

// // $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// // A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// // The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Diagonalizability at a Glance`,
// //     content: `Several quick tests determine or suggest diagonalizability.

// // A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// // A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// // A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// // A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// // Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// // The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// //   const introContent = {
// //   id: "intro",
// //   title: "",
// //   content: ``
// // }






// // formulas-injected: v1 | 2026-06-16 | 5 callouts (obj3 diagonalizability_condition inline-promote + distinct_eigenvalues_imply_diagonalizable prose-insert, obj7 spectral_theorem direct + spectral_decomposition direct, obj8 matrix_exponential direct)

// const sectionsContent = {
//   obj1: {
//     title: `What Diagonalization Means`,
//     content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

// $$A = PDP^{-1}$$

// The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

// Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Constructing the Diagonalization`,
//     content: `The procedure has three steps.

// Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

// For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

// Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

// For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

// $$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

// Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `When Is a Matrix Diagonalizable?`,
//     content: `The definitive necessary and sufficient condition:

// @academic[formula_callout:diagonalizability_condition|Diagonalizability Condition|$$A \\text{ diagonalizable} \\iff m_g(\\lambda) = m_a(\\lambda) \\text{ for every eigenvalue } \\lambda$$]@
// @academic[formulas_link:/linear-algebra/formulas#diagonalizability_condition]@

// A sufficient condition that is easier to check:

// @academic[formula_callout:distinct_eigenvalues_imply_diagonalizable|Distinct Eigenvalues Imply Diagonalizable|$$A \\text{ has } n \\text{ distinct eigenvalues} \\Rightarrow A \\text{ is diagonalizable}$$]@
// @academic[formulas_link:/linear-algebra/formulas#distinct_eigenvalues_imply_diagonalizable]@

// Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — exactly enough for a basis.

// When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

// ## Example of Failure

// $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Matrix Powers`,
//     content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

// $$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$

// Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

// ## Worked Example

// Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

// $$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$

// $$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$

// Without diagonalization, computing $A^4$ requires three sequential matrix multiplications.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Systems of Differential Equations`,
//     content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

// Converting back to the original basis, the general solution is

// $$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$

// Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

// The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and read off the coefficients.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Recurrence Relations`,
//     content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

// $$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$

// The dominant eigenvalue — the eigenvalue with the largest absolute value — determines the long-term growth rate. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ dominates all others.

// The Fibonacci sequence provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Spectral Theorem for Symmetric Matrices`,
//     content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

// The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$):

// @academic[formula_callout:spectral_theorem|Spectral Theorem|$$A = A^T \\Rightarrow A = Q D Q^T, \\quad Q^T Q = I, \\quad D = \\text{diag}(\\lambda_1, \\ldots, \\lambda_n) \\in \\mathbb{R}^{n \\times n}$$]@
// @academic[formulas_link:/linear-algebra/formulas#spectral_theorem]@

// where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

// This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

// @academic[formula_callout:spectral_decomposition|Spectral Decomposition|$$A = \\sum_{i=1}^{n} \\lambda_i \\, \\mathbf{q}_i \\mathbf{q}_i^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#spectral_decomposition]@

// Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the eigenspace. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

// The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, orthogonal eigenvectors, and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Matrix Exponential`,
//     content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

// @academic[formula_callout:matrix_exponential|Matrix Exponential|$$e^{At} = P\\, e^{Dt}\\, P^{-1} = P \\,\\text{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t})\\, P^{-1}$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_exponential]@

// The exponential of a diagonal matrix is the diagonal matrix of exponentials. The full matrix exponential is computed from $n$ scalar exponentials, one per eigenvalue.

// The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

// When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `When Diagonalization Fails`,
//     content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is the Jordan normal form.

// The Jordan form is block diagonal, with each block a Jordan block:

// $$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$

// A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

// The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class. Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Diagonalizability at a Glance`,
//     content: `Several quick tests determine or suggest diagonalizability.

// A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

// A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

// A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

// A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

// Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

// The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// const introContent = {
//   id: "intro",
//   title: `Reducing a Matrix to Its Eigenvalue Skeleton`,
//   content: `A diagonalizable matrix can be factored as PDP⁻¹, where D is the diagonal matrix of eigenvalues and P is the matrix of eigenvectors. This factorization strips away the complexity of the original matrix, reducing powers, exponentials, and differential equations to operations on individual eigenvalues. Diagonalization is possible when and only when the eigenvectors form a basis — and for symmetric matrices, this is always the case.`,
// }



// const faqQuestions = {
//   obj1: {
//     question: "What does it mean for a matrix to be diagonalizable?",
//     answer: "A matrix A is diagonalizable if A = PDP⁻¹ where D is diagonal (eigenvalues on diagonal) and P has eigenvectors as columns. This means there exists a basis of eigenvectors, and in that basis the transformation acts by pure scaling along each axis.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you diagonalize a matrix?",
//     answer: "Find all eigenvalues from det(A - λI) = 0. For each eigenvalue, find eigenvectors by solving (A - λI)v = 0. Place eigenvectors as columns of P and corresponding eigenvalues on diagonal of D. Verify AP = PD.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "When is a matrix diagonalizable?",
//     answer: "A matrix is diagonalizable iff geometric multiplicity equals algebraic multiplicity for every eigenvalue. A sufficient (not necessary) condition: n distinct eigenvalues guarantees diagonalizability. Symmetric matrices are always diagonalizable.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How does diagonalization simplify matrix powers?",
//     answer: "A^k = PD^kP⁻¹ = P·diag(λ₁^k, λ₂^k, ..., λₙ^k)·P⁻¹. Raising D to any power just raises each diagonal entry. Computing A^1000 costs the same as A² — one inversion and two multiplications.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How does diagonalization solve differential equations?",
//     answer: "For x' = Ax, diagonalization decouples the system into n independent equations yᵢ' = λᵢyᵢ with solutions e^(λᵢt). The general solution is x(t) = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂ + ... + cₙe^(λₙt)vₙ.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "How does diagonalization solve recurrence relations?",
//     answer: "For xₙ₊₁ = Axₙ, diagonalization gives xₙ = c₁λ₁ⁿv₁ + c₂λ₂ⁿv₂ + ... The Fibonacci sequence uses this: the matrix [[1,1],[1,0]] diagonalizes to give Binet's formula Fₙ = (φⁿ - φ̂ⁿ)/√5.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "What is the spectral theorem for symmetric matrices?",
//     answer: "Every real symmetric matrix is diagonalizable with an orthogonal matrix: A = QDQᵀ where Q is orthogonal (Q⁻¹ = Qᵀ) with orthonormal eigenvector columns. All eigenvalues are real. This is the most powerful diagonalization result.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What is the matrix exponential for diagonalizable matrices?",
//     answer: "e^(At) = Pe^(Dt)P⁻¹ = P·diag(e^(λ₁t), e^(λ₂t), ..., e^(λₙt))·P⁻¹. The exponential of a diagonal matrix is the diagonal matrix of exponentials. This solves x' = Ax via x(t) = e^(At)x₀.",
//     sectionId: "8"
//   },
//   obj9: {
//     question: "What happens when a matrix is not diagonalizable?",
//     answer: "Non-diagonalizable (defective) matrices have Jordan normal form instead — block diagonal with Jordan blocks containing 1s on the superdiagonal. Powers and exponentials still compute but with polynomial correction terms (t^k·e^(λt) instead of just e^(λt)).",
//     sectionId: "9"
//   },
//   obj10: {
//     question: "What are quick tests for diagonalizability?",
//     answer: "n distinct eigenvalues → always diagonalizable. Real symmetric → always diagonalizable (orthogonally). For each eigenvalue: geometric = algebraic multiplicity → diagonalizable. Any eigenvalue with geometric < algebraic → not diagonalizable.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Matrix Diagonalization",
//     "description": "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
//     "url": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization",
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
//       "name": "Matrix Diagonalization"
//     },
//     "teaches": [
//       "PDP⁻¹ factorization meaning",
//       "Diagonalization procedure",
//       "Conditions for diagonalizability",
//       "Matrix powers via diagonalization",
//       "Solving systems of differential equations",
//       "Recurrence relations and Fibonacci",
//       "Spectral theorem for symmetric matrices",
//       "Matrix exponential computation"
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
//         "name": "Eigenvalues & Eigenvectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Diagonalization",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization"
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
//     diagonalizationKinds,
//     obj8Table,
//     diagonalizabilityCases,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Matrix Diagonalization: PDP⁻¹ & Applications | Learn Math Class",
//       description: "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/eigen/diagonalization",
//       name: "Matrix Diagonalization"
//     },
//   }
// }
//    }


//    export default function DiagonalizationPage({
//      seoData,
//      sectionsContent,
//      introContent,
//      diagonalizationKinds,
//      obj8Table,
//      diagonalizabilityCases,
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
//           <DiagramFrame
//             key={'obj7-diagram'}
//             id="diagonalization-kinds"
//             title="Ordinary and spectral, compared"
//             source="/linear-algebra/eigen/diagonalization"
//           >
//             <ObjectTypeProfile data={diagonalizationKinds} theme="navy" variant="grid" />
//           </DiagramFrame>,
//           `Read across and every row improves in the same direction, which is unusual — most comparisons trade one advantage for another. Here symmetry costs nothing: the eigenvalues become real, the eigenvectors orthonormal, the inverse a transpose, and the existence question disappears entirely. That is why the symmetric case is worth recognising before any computation begins, and why so many algorithms go out of their way to produce symmetric matrices.`,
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
//           `The rows below are not six independent facts. One of them — the multiplicity comparison — decides the question completely, and the group above it collects the cases where the answer can be seen without doing that work. Reading the middle group as the definition and the others as shortcuts is what keeps the sufficient conditions from being mistaken for necessary ones.`,
//           <DiagramFrame
//             key={'obj10-diagram'}
//             id="diagonalizability-cases"
//             title="Which matrices diagonalize"
//             source="/linear-algebra/eigen/diagonalization"
//           >
//             <IdentitySheet data={diagonalizabilityCases} theme="navy" variant="ledger" />
//           </DiagramFrame>,
//           `That distinction is where the usual error lives. Distinct eigenvalues guarantee diagonalizability, and it is tempting to read the guarantee backwards — but the identity matrix has a single eigenvalue repeated $n$ times and diagonalizes trivially, since every vector is an eigenvector. Repetition is not the problem; a repeated eigenvalue whose eigenspace is smaller than its multiplicity is.`,
//           `When the test fails there is nothing to compute a way around, because the eigenvectors genuinely are not there. The Jordan form is what replaces diagonalization in that case: block diagonal rather than diagonal, with ones on the superdiagonal counting precisely how many eigenvectors each eigenvalue is missing. A nonzero [nilpotent matrix](#9) is the extreme case — every eigenvalue is zero, so diagonalizing it would force the matrix itself to be zero.`,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Diagonalization</h1>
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



import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import FactorizationAnatomy from '@/app/components/infographics/linear-algebra/FactorizationAnatomy'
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
import MatrixOperation from '@/app/components/infographics/linear-algebra/MatrixOperation'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import diagonalizationDiagrams from '@/app/components/linear-algebra copy/matrix/diagonalizationDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laEigenNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-eigen'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Matrix Exponential"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Problem","features":[{"id":"c1","name":"Diagonalized form","type":"text"},{"id":"c2","name":"Closed-form solution","type":"text"}],"items":[{"id":"r1","name":"Matrix power Aᵏ","values":{"c1":"P · diag(λ₁ᵏ, …, λₙᵏ) · P⁻¹","c2":"one inversion + two multiplications, independent of k"}},{"id":"r2","name":"System x′ = Ax","values":{"c1":"decouples into n scalar equations yᵢ′ = λᵢ yᵢ","c2":"x(t) = c₁ e$^{λ₁t}$ v₁ + ⋯ + cₙ e$^{λₙt}$ vₙ"}},{"id":"r3","name":"Recurrence xₙ₊₁ = A xₙ","values":{"c1":"xₙ = P Dⁿ P⁻¹ x₀","c2":"xₙ = c₁ λ₁ⁿ v₁ + ⋯ + cₙ λₙⁿ vₙ; dominant |λ| drives long-term growth"}},{"id":"r4","name":"Matrix exponential e$^{At}$","values":{"c1":"P · diag(e$^{λ₁t}$, …, e$^{λₙt}$) · P⁻¹","c2":"x(t) = e$^{At}$ x₀ for x′ = Ax with x(0) = x₀"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Diagonalize a matrix", href: "/linear-algebra/eigen/methods/diagonalization", desc: "Put eigenvectors in the columns of $P$ and eigenvalues on the diagonal of $D$, then check $AP = PD$.", level: "composite", here: "#2" },
      { skill: "Check if a matrix is diagonalizable", href: "/linear-algebra/eigen/methods/diagonalizability-check", desc: "Compare algebraic and geometric multiplicity for every eigenvalue; $n$ distinct eigenvalues settle it at once.", level: "composite", here: "#3" },
      { skill: "Compute matrix powers by diagonalization", href: "/linear-algebra/eigen/methods/matrix-powers-diagonalization", desc: "Write $A = PDP^{-1}$, raise only the diagonal entries of $D$ to the power and multiply back.", level: "composite", here: "#4" },
    ] },
    { title: "More eigenvalue methods", items: [
      { skill: "Find eigenvalues", href: "/linear-algebra/eigen/methods/eigenvalues", desc: "Solve the characteristic equation $\\det(A - \\lambda I) = 0$ and check the roots against the trace and determinant.", level: "composite" },
      { skill: "Find eigenvectors", href: "/linear-algebra/eigen/methods/eigenvectors", desc: "For each eigenvalue, row reduce $A - \\lambda I$ and solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$.", level: "composite" },
      { skill: "Find complex eigenvalues and eigenvectors", href: "/linear-algebra/eigen/methods/complex-eigenvalues", desc: "A negative discriminant gives $\\lambda = a \\pm bi$; one complex eigenvector gives the real rotation-scaling form.", level: "composite" },
      { skill: "Find a basis for an eigenspace", href: "/linear-algebra/eigen/methods/eigenspace-basis", desc: "Row reduce $A - \\lambda I$, write the null space in parametric form and take one vector per free variable.", level: "composite" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite" },
      { skill: "Find an inverse by Gauss-Jordan elimination", href: "/linear-algebra/matrix/methods/inverse-gauss-jordan", desc: "Row reduce $[A \\mid I]$ until the left half is $I$; the right half is then $A^{-1}$.", level: "composite" },
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite" },
    ] },
    { title: "Decomposition methods", items: [
      { skill: "Find the spectral decomposition", href: "/linear-algebra/decompositions/methods/spectral-decomposition", desc: "Symmetric matrix: orthonormal eigenvectors and eigenvalues give $A = QDQ^T$, a sum of projections.", level: "composite" },
    ] },
    { title: "Linear transformation methods", items: [
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/eigen/methods", label: "All eigenvalue methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/eigen/diagonalization')
const keyWords = [
  "matrix diagonalization",
  "diagonalizable matrix",
  "PDP inverse",
  "eigenvector basis",
  "diagonalization condition",
  "matrix powers formula",
  "spectral theorem symmetric",
  "matrix exponential",
  "Jordan normal form",
  "geometric algebraic multiplicity",
  "diagonalization procedure",
  "Fibonacci matrix",
  "differential equations eigenvalues",
  "defective matrix"
]

const linkStyle = 'color: inherit; text-decoration: underline;'


const diagonalizationKinds = {
  kicker: 'Eigen \u00B7 two diagonalizations',
  title: 'Ordinary and spectral, compared',
  tallyLabel: 'kinds',
  intro: 'Both write $A$ as a diagonal matrix conjugated by an eigenvector matrix. Symmetry upgrades every line of the comparison \u2014 the eigenvectors, the eigenvalues, the guarantee, and the cost of inverting.',
  footnote: 'Every improvement traces to one hypothesis. Symmetry forces real eigenvalues, forces eigenvectors for distinct eigenvalues to be orthogonal, and forces enough of them to exist \u2014 so the [spectral theorem](!/linear-algebra/decompositions/spectral) is not a special case so much as the case where nothing can go wrong.',
  slots: [
    { key: 'matrix',   label: 'diagonalizing matrix' },
    { key: 'columns',  label: 'eigenvector columns' },
    { key: 'diagonal', label: 'entries of D' },
    { key: 'exists',   label: 'when it exists' },
  ],
  groups: [
    {
      heading: 'Any diagonalizable matrix',
      types: [
        {
          name: 'Ordinary',
          anchor: '#2',
          shape: 'dense',
          condition: '$A = PDP^{-1}$',
          properties: {
            matrix: '$P$ invertible \u2014 nothing more',
            columns: 'linearly independent',
            diagonal: 'real or complex',
            exists: 'iff $m_g(\\lambda) = m_a(\\lambda)$ for every $\\lambda$',
          },
          note: 'The general statement, and the one that can fail. $P^{-1}$ must be computed \u2014 there is no shortcut \u2014 and a single eigenvalue short of eigenvectors makes the whole factorization impossible.',
        },
      ],
    },
    {
      heading: 'Real symmetric matrices',
      types: [
        {
          name: 'Spectral',
          anchor: '#7',
          shape: 'symmetric',
          condition: '$A = QDQ^{\\mathsf{T}}$',
          properties: {
            matrix: '$Q$ orthogonal \u2014 $Q^{-1} = Q^{\\mathsf{T}}$',
            columns: 'orthonormal',
            diagonal: 'all real',
            exists: 'always, for every real symmetric $A$',
          },
          note: 'Every column of the comparison improves at once, and the inverse becomes a transpose. It also yields $A = \\sum \\lambda_i \\mathbf{q}_i\\mathbf{q}_i^{\\mathsf{T}}$ \u2014 a sum of rank-one [projections](!/linear-algebra/orthogonality/projections), which the ordinary case has no analogue for.',
        },
      ],
    },
  ],
}

const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Problem</th>
      <th style="${tableHeaders.aggregation}">Diagonalized form</th>
      <th style="${tableHeaders.aggregation}">Closed-form solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix power A<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P · diag(λ<sub>1</sub><sup>k</sup>, …, λ<sub>n</sub><sup>k</sup>) · P<sup>−1</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inversion + two multiplications, independent of k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">System x′ = Ax</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decouples into n scalar equations y<sub>i</sub>′ = λ<sub>i</sub> y<sub>i</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x(t) = c<sub>1</sub> e<sup>λ<sub>1</sub>t</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> e<sup>λ<sub>n</sub>t</sup> v<sub>n</sub></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recurrence x<sub>n+1</sub> = A x<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = P D<sup>n</sup> P<sup>−1</sup> x<sub>0</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>n</sub> = c<sub>1</sub> λ<sub>1</sub><sup>n</sup> v<sub>1</sub> + ⋯ + c<sub>n</sub> λ<sub>n</sub><sup>n</sup> v<sub>n</sub>; dominant |λ| drives long-term growth</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Matrix exponential e<sup>At</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">P · diag(e<sup>λ<sub>1</sub>t</sup>, …, e<sup>λ<sub>n</sub>t</sup>) · P<sup>−1</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">x(t) = e<sup>At</sup> x<sub>0</sub> for x′ = Ax with x(0) = x<sub>0</sub></td>
    </tr>
  </tbody>
</table>
`

const diagonalizabilityCases = {
  kicker: 'Eigen \u00B7 diagonalization',
  title: 'Which matrices diagonalize',
  tallyLabel: 'cases',
  intro: 'One condition decides it and everything else is a shortcut to checking that condition. The multiplicity test is necessary and sufficient; the rows above it are sufficient only, and the rows below are what failure looks like.',
  footnote: 'Everything reduces to counting eigenvectors. A matrix diagonalizes exactly when it has $n$ independent ones, and the multiplicity comparison is that count performed eigenvalue by eigenvalue. The shortcuts are worth knowing because they settle the common cases without computing a single eigenvector.',
  groups: [
    {
      heading: 'Sufficient \u2014 settles it without computing eigenvectors',
      identities: [
        {
          name: 'Distinct eigenvalues',
          anchor: '#3',
          formula: '$n$ distinct $\\lambda_i$',
          condition: 'sufficient, **not** necessary',
          strict: true,
          note: 'Eigenvectors for distinct eigenvalues are automatically independent, so $n$ of them form a basis. The converse fails and the failure is common \u2014 the identity matrix has one eigenvalue repeated $n$ times and diagonalizes trivially.',
        },
        {
          name: 'Real symmetric',
          anchor: '#7',
          formula: '$A = A^{\\mathsf{T}} \\Rightarrow A = QDQ^{\\mathsf{T}}$',
          condition: 'always, and orthogonally',
          key: true,
          note: 'The [spectral theorem](!/linear-algebra/decompositions/spectral). Symmetry guarantees not only diagonalizability but an orthonormal eigenvector basis, so $P^{-1}$ is $P^{\\mathsf{T}}$ and nothing needs inverting. No computation required to know it applies.',
        },
        {
          name: 'Already diagonal',
          anchor: '#1',
          formula: '$P = I$',
          condition: '$A$ diagonal, including $I$ and $cI$',
          note: 'Degenerate but worth stating, because it is the counterexample to distinctness being necessary. A scalar matrix $cI$ has one eigenvalue of multiplicity $n$ and every vector is an eigenvector.',
        },
      ],
    },
    {
      heading: 'The definitive test',
      identities: [
        {
          name: 'Multiplicity comparison',
          anchor: '#3',
          formula: '$m_g(\\lambda_i) = m_a(\\lambda_i)$ for every $i$',
          condition: 'necessary **and** sufficient',
          key: true,
          note: 'Geometric multiplicity is $\\dim\\operatorname{Null}(A - \\lambda I)$, algebraic is the root multiplicity in the characteristic polynomial. Geometric never exceeds algebraic, so the test is whether any eigenvalue falls short \u2014 and one shortfall is enough to fail.',
        },
      ],
    },
    {
      heading: 'Fails \u2014 too few eigenvectors',
      identities: [
        {
          name: 'Defective matrix',
          anchor: '#9',
          formula: '$m_g(\\lambda) < m_a(\\lambda)$',
          condition: 'some eigenvalue is short',
          note: 'Not enough independent eigenvectors to form a basis, so no $P$ exists. The Jordan form is the substitute \u2014 as close to diagonal as the matrix permits, with ones on the superdiagonal recording exactly how many eigenvectors are missing.',
        },
        {
          name: 'Nonzero nilpotent',
          anchor: '#9',
          formula: '$A^k = O$, $A \\neq O$',
          condition: 'never diagonalizable',
          strict: true,
          note: 'Every eigenvalue is zero, so a diagonalization would force $D = O$ and hence $A = PDP^{-1} = O$. The zero matrix is the only diagonalizable nilpotent \u2014 which makes shears and other nilpotent-plus-identity matrices the standard examples of defectiveness.',
        },
      ],
    },
  ],
}





























































// obj4 - the naive route the closed form replaces: A^k by repeated multiplication
const matrixPowersByHand = {
  kicker: 'Eigen \u00B7 matrix powers',
  title: 'Four powers, computed the long way',
  intro: 'Each state is the previous one multiplied by $A$ again. Three multiplications to reach $A^4$, and every one of them depends on the one before it.',
  operation: 'power',
  A: [[1, 2], [4, 3]],
  powers: 4,
  nameA: 'A',
  anchor: '#2',
  noteLabel: 'What the invariant columns show',
  note: 'The determinant runs $(-5)^k$ and the trace runs $5^k + (-1)^k$ \u2014 the eigenvalues of $A$ raised to the power, and nothing else. Neither reads the entries. That is why a closed form exists at all: the growth was never a property of the sixteen numbers on display, only of the two hiding behind them.',
}

// Concept introduction (section 1, "What Diagonalization Means") — template
// H, open question. Running instance: A with rows (4, 1), (2, 3), eigenvalues
// 5 and 2 with eigenvectors (1, 1) and (1, −2); computing A¹⁰. Old obj1 text
// is kept in sectionsContent.obj1, unused; its formula box, three passages
// and the punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPowerTable = ciTableOpen(['', 'A = rows (4, 1), (2, 3)', 'D = diag(5, 2)']) +
  ciRow(['the matrix', '(4, 1), (2, 3)', '(5, 0), (0, 2)']) +
  ciRow(['squared', '(18, 7), (14, 11) — a full multiplication', '(25, 0), (0, 4) — square each entry'], { shade: true }) +
  ciRow(['10th power', 'nine more full multiplications', '(5¹⁰, 0), (0, 2¹⁰) — at once'], { last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What Diagonalization Means`,
    content: `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that

@academic[formula_callout:What Diagonalization Means
$$A = PDP^{-1}$$]@

The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.

Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has [a basis consisting entirely of eigenvectors](https://linearalgebranotes.com/eigen/diagonalization#rule-diagonalizable-iff) of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Diagonalization Notation`,
    lead: `Three letters in a fixed arrangement, where the two outer factors are inverses of each other and the middle one holds everything the matrix really does — plus a silent pairing requirement between them, and a one-word name for the matrices that refuse. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\lambda$, eigenvectors, the spectrum and the algebraic/geometric multiplicity pair come from [eigenvalue notation](!/linear-algebra/eigen/characteristic-equation#notation); $P^{-1}$ from [inverse notation](!/linear-algebra/matrix/inverse#notation); $D$ and $\\operatorname{diag}$ from [SVD notation](!/linear-algebra/decompositions/svd#notation); the decomposition letter-contract family from the same page; $P^{-1}AP$ similarity from [matrix representation notation](!/linear-algebra/transformations/matrix-representation#notation).`,
    entries: [
      {
        id: 'pdp-contract',
        tex: `$A = PDP^{-1}$`,
        read: `A factors as P, times a diagonal D, times P inverse`,
        means: `A letter contract in the [decomposition family](!/linear-algebra/decompositions/svd#notation): $P$ holds the eigenvectors as columns, $D$ the eigenvalues on its diagonal, and the outer factors are inverses so the product is a **change of coordinates and back** — the same matrix seen in a basis where it merely scales.`,
        cases: `The arrangement is also written $P^{-1}AP = D$, which reads as an instruction rather than a factorisation: conjugating $A$ **diagonalises** it. Both say one thing, and which appears depends on whether the author is building $A$ or simplifying it.`,
        confusedWith: `$PDP^{-1}$ with $P^{-1}DP$. The two are different matrices — swapping them inverts the change of basis — and since both are "$P$ and its inverse around a diagonal", the error survives a casual look at the shape.`,
      },
      {
        id: 'column-order-pairing',
        tex: `column $j$ of $P$ $\\leftrightarrow$ entry $j$ of $D$`,
        read: `the j-th eigenvector must sit above the j-th eigenvalue`,
        means: `A requirement the notation states nowhere: **Constructing the Diagonalization** below says to place them "in matching order", and nothing in $A = PDP^{-1}$ records that the pairing has been respected. The letters look correct whether or not the columns line up.`,
        cases: `The order itself is otherwise free — permuting the pairs consistently gives a different but equally valid $P$ and $D$, which is why the factorisation is not unique and why "the" diagonalisation is a loose phrase.`,
        confusedWith: `Treating $D$ as sorted. There is no convention forcing eigenvalues into increasing order here — unlike the [singular values](!/linear-algebra/decompositions/svd#notation) of an SVD, which carry a built-in ordering — so a $D$ that looks unsorted is not thereby wrong.`,
      },
      {
        id: 'defective',
        tex: `$defective$`,
        read: `a matrix with too few independent eigenvectors to diagonalise`,
        means: `The one-word name for failure, and it is a statement about **counts**: a matrix is defective when some eigenvalue's geometric multiplicity falls short of its algebraic one, so the eigenvectors cannot fill a basis — **When Diagonalization Fails** below.`,
        cases: `The word is unusually specific: it never means singular, ill-conditioned, or wrong. A defective matrix can be invertible and perfectly well behaved; it simply has no $P$, and the [Jordan form](!/linear-algebra/eigen/characteristic-equation#notation) is what replaces $D$ when it does not exist.`,
        confusedWith: `Having a repeated eigenvalue. Repetition is necessary for defectiveness but not sufficient — the identity matrix repeats an eigenvalue $n$ times and is already diagonal; it is the multiplicity **gap**, not the repetition, that defeats the construction.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/eigen`,
    parentLabel: `Eigenvalues and Eigenvectors`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Constructing the Diagonalization`,
    content: `[The procedure has three steps](https://calculatematrix.com/matrix-calculators/diagonalization#walkthrough).

Find all eigenvalues by solving the [characteristic equation](!/linear-algebra/eigen/characteristic-equation) $\\det(A - \\lambda I) = 0$.

For each eigenvalue $\\lambda_i$, find a basis for the eigenspace by solving $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ via [row reduction](!/linear-algebra/linear-systems/gaussian-elimination).

Assemble $P$ and $D$. Place the eigenvectors as columns of $P$ and the corresponding eigenvalues on the diagonal of $D$ in matching order.

## Worked Example

For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$, the characteristic polynomial is $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$. Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = -1$.

For $\\lambda_1 = 5$: eigenvector $\\mathbf{v}_1 = (1, 2)^T$. For $\\lambda_2 = -1$: eigenvector $\\mathbf{v}_2 = (-1, 1)^T$.

@academic[formula_callout:Constructing the Diagonalization
$$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$$]@

Verification: $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix} = PD = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `When Is a Matrix Diagonalizable?`,
    content: `The definitive necessary and sufficient condition:

@academic[formula_callout:diagonalizability_condition|Diagonalizability Condition|$$A \\text{ diagonalizable} \\iff m_g(\\lambda) = m_a(\\lambda) \\text{ for every eigenvalue } \\lambda$$]@
@academic[formulas_link:/linear-algebra/formulas#diagonalizability_condition]@

A sufficient condition that is easier to check:

@academic[formula_callout:distinct_eigenvalues_imply_diagonalizable|Distinct Eigenvalues Imply Diagonalizable|$$A \\text{ has } n \\text{ distinct eigenvalues} \\Rightarrow A \\text{ is diagonalizable}$$]@
@academic[formulas_link:/linear-algebra/formulas#distinct_eigenvalues_imply_diagonalizable]@

Eigenvectors for distinct eigenvalues are [linearly independent](!/linear-algebra/vector-spaces/linear-independence), so $n$ distinct eigenvalues produce $n$ independent eigenvectors — [exactly enough for a basis](https://linearalgebranotes.com/eigen/diagonalization#rule-distinct-diagonalizable).

When eigenvalues repeat, diagonalizability depends on the eigenspaces. A repeated eigenvalue $\\lambda$ with algebraic multiplicity $k$ must have a $k$-dimensional eigenspace. If the eigenspace falls short — dimension less than $k$ — there are not enough eigenvectors, and the matrix cannot be diagonalized.

@academic[example:Example of Failure

$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ has eigenvalue $\\lambda = 2$ with $m_a = 2$, but $A - 2I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ has null space of dimension $1$. Only one independent eigenvector exists, so $P$ cannot be built. The matrix is defective.]@

@academic[pitfall,aside:true,width:35%:Treating a repeated eigenvalue as failure
Calling $A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 3 \\end{pmatrix}$ defective because its eigenvalues $5, 2, 2$ repeat skips the eigenspace check. Here $A - 2I$ has rank $1$, so $m_g(2) = 2 = m_a(2)$ and $A$ is diagonalizable.
[Read more](!#pitfall-treating-a-repeated-eigenvalue-as-failure)]@

The test therefore runs one eigenvalue at a time. For each repeated eigenvalue $\\lambda$, [the dimension of its eigenspace](https://linearalgebranotes.com/eigen/algebraic-and-geometric-multiplicity#rule-gm-rank) is $n - \\text{rank}(A - \\lambda I)$, and this number is compared with the multiplicity of $\\lambda$ as a root of the characteristic polynomial. An eigenvalue that occurs only once needs no check, since its eigenspace always has dimension exactly $1$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Matrix Powers`,
    content: `The primary computational payoff of diagonalization is the simplification of matrix powers:

@academic[formula_callout:Matrix Powers
$$A^k = PD^kP^{-1} = P\\,\\text{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)\\,P^{-1}$$]@

Raising a diagonal matrix to a power means raising each diagonal entry independently. The entire cost of $A^k$, for any $k$, is one [matrix inversion](!/linear-algebra/matrix/inverse) and two matrix multiplications — the same cost regardless of whether $k$ is $2$ or $2$ million.

## Worked Example

Using the diagonalization from section $2$: $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$.

@academic[formula_callout:Matrix Powers
$$A^4 = P\\begin{pmatrix} 5^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}\\frac{1}{3}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix}$$]@

@academic[formula_callout:Matrix Powers
$$= \\frac{1}{3}\\begin{pmatrix} 625 & -1 \\\\ 1250 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -2 & 1 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 627 & 624 \\\\ 1248 & 1251 \\end{pmatrix} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Powering the entries of A
Raising each entry of $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ to the fourth power gives $\\begin{pmatrix} 1 & 16 \\\\ 256 & 81 \\end{pmatrix}$, which is not $A^4$. Only the diagonal factor $D$ is powered entry by entry, and $PD^4P^{-1} = \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$.
[Read more](!#pitfall-powering-the-entries-of-a)]@

Without diagonalization, computing $A^4$ requires [three sequential matrix multiplications](https://calculatematrix.com/matrix-calculators/matrix-power#algorithm).

Those multiplications are still the quickest check on the result. Squaring $A$ gives $A^2 = \\begin{pmatrix} 9 & 8 \\\\ 16 & 17 \\end{pmatrix}$, and squaring $A^2$ lands on the same $A^4$ as the diagonal route. Each entry of these products combines a whole row with a whole column, so every entry of $A$ has a share in every entry of $A^4$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Systems of Differential Equations`,
    content: `The linear system $\\mathbf{x}' = A\\mathbf{x}$ has a clean solution when $A$ is diagonalizable. In the eigenvector [basis](!/linear-algebra/vector-spaces), the system decouples into $n$ independent scalar equations $y_i' = \\lambda_i y_i$, each with solution $y_i(t) = c_i e^{\\lambda_i t}$.

Converting back to the original basis, the general solution is

@academic[formula_callout:Systems of Differential Equations
$$\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2 + \\cdots + c_n e^{\\lambda_n t}\\mathbf{v}_n$$]@

Each eigenvalue determines the behavior along its eigenvector direction. Positive eigenvalues produce exponential growth, negative eigenvalues produce decay, and zero eigenvalues produce constant components. [Complex](!/linear-algebra/eigen/complex) eigenvalues produce oscillatory terms involving sines and cosines modulated by exponential envelopes.

@academic[pitfall,aside:true,width:35%:Reading the constants off the initial vector
With $A$ from section $2$ and $\\mathbf{x}(0) = (1, 0)^T$, taking $c_1 = 1$, $c_2 = 0$ from the entries gives a solution that starts at $(1, 2)^T$. Solving $c_1(1, 2)^T + c_2(-1, 1)^T = (1, 0)^T$ gives $c_1 = \\frac{1}{3}$, $c_2 = -\\frac{2}{3}$.
[Read more](!#pitfall-reading-the-constants-off-the-initial-vector)]@

The constants $c_1, \\dots, c_n$ are determined by the initial condition $\\mathbf{x}(0)$: express $\\mathbf{x}(0)$ as a linear combination of the eigenvectors and [read off the coefficients](https://calculatematrix.com/vector-calculators/linear-combination#algorithm).

In matrix form, finding the constants is a single linear system. Collecting them in a vector $\\mathbf{c} = (c_1, \\dots, c_n)^T$, the solution at $t = 0$ reads $P\\mathbf{c} = \\mathbf{x}(0)$, so $\\mathbf{c} = P^{-1}\\mathbf{x}(0)$ holds the coordinates of the starting point in the eigenvector basis. This is the same change of basis that the factorization $A = PDP^{-1}$ performs, applied to one vector.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Recurrence Relations`,
    content: `The discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ has solution $\\mathbf{x}_n = A^n\\mathbf{x}_0$. When $A$ is diagonalizable, this becomes

@academic[formula_callout:Recurrence Relations
$$\\mathbf{x}_n = PD^nP^{-1}\\mathbf{x}_0 = c_1 \\lambda_1^n \\mathbf{v}_1 + c_2 \\lambda_2^n \\mathbf{v}_2 + \\cdots + c_n \\lambda_n^n \\mathbf{v}_n$$]@

@academic[fact,id:dominant-eigenvalue-growth:The largest eigenvalue decides the long-term growth
Every eigenvalue takes part in the powers of a matrix, so all of them seem to matter in the long run. The term of $\\lambda_i$ grows like $|\\lambda_i|^n$. As $n \\to \\infty$, the term $c_i \\lambda_i^n \\mathbf{v}_i$ with the largest $|\\lambda_i|$ [dominates all others](https://linearalgebranotes.com/eigen/power-method#rule-convergence).
---
builton: Dominant eigenvalue | /linear-algebra/definitions#dominant_eigenvalue
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
summary: The eigenvalue with the largest absolute value sets the long-term growth rate.]@



@academic[example:Example
The [Fibonacci sequence](!/algebra/sequences/fibonacci) provides a classic application. The recurrence $F_{n+1} = F_n + F_{n-1}$ translates to $\\begin{pmatrix} F_{n+1} \\\\ F_n \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. The matrix has eigenvalues $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\hat{\\phi} = \\frac{1 - \\sqrt{5}}{2}$. Diagonalization gives the Binet formula: $F_n = \\frac{\\phi^n - \\hat{\\phi}^n}{\\sqrt{5}}$, a closed-form expression for the $n$-th Fibonacci number.]@

The second eigenvalue is $\\hat{\\phi} \\approx -0.618$, smaller than $1$ in size, so $\\hat{\\phi}^n$ shrinks toward zero with alternating sign while $\\phi^n$ grows. The dominant eigenvalue takes over within a few steps: already $F_{11}/F_{10} = 89/55 \\approx 1.618$ agrees with $\\phi$ to three decimals.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Spectral Theorem for Symmetric Matrices`,
    content: `Every real [symmetric](!/linear-algebra/matrix/types) matrix is diagonalizable. This is guaranteed — no conditions need to be checked.

The result is stronger than ordinary diagonalizability. The diagonalizing matrix $P$ can be chosen [orthogonal](!/linear-algebra/matrix/types) ($P^{-1} = P^T$):

@academic[formula_callout:spectral_theorem|Spectral Theorem|$$A = A^T \\Rightarrow A = Q D Q^T, \\quad Q^T Q = I, \\quad D = \\text{diag}(\\lambda_1, \\ldots, \\lambda_n) \\in \\mathbb{R}^{n \\times n}$$]@
@academic[formulas_link:/linear-algebra/formulas#spectral_theorem]@

where $Q$ is orthogonal with columns forming an [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis of eigenvectors, and $D$ is diagonal with real eigenvalues.

This can be rewritten as the [spectral decomposition](!/linear-algebra/decompositions/spectral):

@academic[formula_callout:spectral_decomposition|Spectral Decomposition|$$A = \\sum_{i=1}^{n} \\lambda_i \\, \\mathbf{q}_i \\mathbf{q}_i^T$$]@
@academic[formulas_link:/linear-algebra/formulas#spectral_decomposition]@

@academic[pitfall,aside:true,width:35%:Skipping the normalization
Putting the eigenvectors $(1, 1)$ and $(1, -1)$ of $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ into $Q$ without dividing by $\\sqrt{2}$ makes $Q^TQ = 2I$, so $QDQ^T = \\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix} = 2A$. With unit columns, $QDQ^T = A$.
[Read more](!#pitfall-skipping-the-normalization)]@

Each term $\\lambda_i \\mathbf{q}_i\\mathbf{q}_i^T$ is the eigenvalue times the [projection](!/linear-algebra/orthogonality/projections) matrix onto the line spanned by $\\mathbf{q}_i$, which is the whole eigenspace only when $\\lambda_i$ is a simple eigenvalue. The matrix $A$ is decomposed into a sum of rank-one projections, weighted by eigenvalues.

The spectral theorem is the most powerful diagonalization result in real linear algebra. It guarantees real eigenvalues, [orthogonal eigenvectors](https://linearalgebranotes.com/eigen/spectral-theorem#rule-orthogonal-eigenvectors), and a decomposition that simultaneously diagonalizes and orthogonalizes.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Matrix Exponential`,
    content: `For a diagonalizable matrix, the matrix exponential $e^{At}$ — central to solving $\\mathbf{x}' = A\\mathbf{x}$ — has an explicit form:

@academic[formula_callout:matrix_exponential|Matrix Exponential|$$e^{At} = P\\, e^{Dt}\\, P^{-1} = P \\,\\text{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t})\\, P^{-1}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_exponential]@

The exponential of a diagonal matrix is the diagonal matrix of exponentials. [The full matrix exponential is computed](https://calculatematrix.com/matrix-calculators/matrix-exponential#algorithm) from $n$ scalar exponentials, one per eigenvalue.

The solution to $\\mathbf{x}' = A\\mathbf{x}$ with initial condition $\\mathbf{x}(0) = \\mathbf{x}_0$ is then $\\mathbf{x}(t) = e^{At}\\mathbf{x}_0$. This is the matrix-level analogue of the scalar solution $x(t) = e^{at}x_0$ to $x' = ax$.

When $A$ has [complex](!/linear-algebra/eigen/complex) eigenvalues $a \\pm bi$, the exponentials $e^{(a \\pm bi)t} = e^{at}(\\cos bt \\pm i \\sin bt)$ combine in conjugate pairs to produce real oscillatory terms $e^{at}\\cos bt$ and $e^{at}\\sin bt$ in the final solution.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `When Diagonalization Fails`,
    content: `When a matrix is not diagonalizable — when some eigenvalue has geometric multiplicity strictly less than its algebraic multiplicity — the best achievable form under [similarity](!/linear-algebra/transformations/basis-change) is [the Jordan normal form](https://linearalgebranotes.com/eigen/jordan-normal-form#definition).

The Jordan form is block diagonal, with each block a Jordan block:

@academic[formula_callout:When Diagonalization Fails
$$J_k(\\lambda) = \\begin{pmatrix} \\lambda & 1 & 0 & \\cdots & 0 \\\\ 0 & \\lambda & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\ddots & \\vdots \\\\ 0 & & & \\lambda & 1 \\\\ 0 & & & & \\lambda \\end{pmatrix}$$]@



A $k \\times k$ Jordan block has the eigenvalue $\\lambda$ on the diagonal and ones on the superdiagonal. A diagonalizable eigenvalue contributes $1 \\times 1$ Jordan blocks. A defective eigenvalue contributes blocks larger than $1 \\times 1$.

The smallest defective matrix is the single block $J_2(1) = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, the horizontal shear. It slides each point sideways by its height, so the horizontal axis is the only line that keeps its direction, and the repeated eigenvalue $1$ has just one eigenvector, $(1, 0)$.

The Jordan form is unique up to the ordering of blocks and is the canonical representative of the similarity class.

Powers and exponentials of Jordan blocks can still be computed explicitly, but the formulas involve polynomial correction terms ($t^k e^{\\lambda t}$ instead of just $e^{\\lambda t}$) reflecting the defective structure. The full Jordan theory belongs to advanced linear algebra.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Diagonalizability at a Glance`,
    content: `Several quick tests determine or suggest diagonalizability.

A matrix with $n$ distinct eigenvalues is always diagonalizable — distinctness forces independence of eigenvectors.

A real [symmetric](!/linear-algebra/matrix/types) matrix is always diagonalizable, and orthogonally so. This is the spectral theorem.

A matrix satisfying $m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue is diagonalizable. This is the definitive necessary and sufficient condition.

A matrix with any eigenvalue where $m_g < m_a$ is not diagonalizable. The shortfall means there are not enough eigenvectors to form a basis.

Matrices that are already diagonal are trivially diagonalizable ($P = I$). The identity matrix, all scalar matrices $cI$, and all [diagonal](!/linear-algebra/matrix/types) matrices fall here.

The zero matrix is diagonalizable (it is already diagonal with all eigenvalues zero). A [nilpotent](!/linear-algebra/matrix/types) matrix is diagonalizable if and only if it is the zero matrix — any other nilpotent matrix is defective.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers when a matrix is diagonalized and the factorization is put to use. Four are marked with a box where they happen in the sections above, and the first, the order of the columns, is flagged in the construction section. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks the pairing in $A = PDP^{-1}$. Column $j$ of $P$ belongs to the $j$-th entry of $D$; a repeated eigenvalue needs its geometric multiplicity checked, not a verdict of failure; $A^k = PD^kP^{-1}$, not the entries of $A$ raised to $k$; the constants come from writing $\\mathbf{x}(0)$ in the eigenvector basis; and $Q^T$ is the inverse only after normalization. Comparing $AP$ with $PD$, putting $t = 0$ into the solution, or computing $Q^TQ$ catches each slip.`,
    link: ``,
  },
}



const introContent = {
  id: "intro",
  title: `Reducing a Matrix to Its Eigenvalue Skeleton`,
  content: `A diagonalizable matrix can be factored as PDP⁻¹, where D is the diagonal matrix of eigenvalues and P is the matrix of eigenvectors. This factorization strips away the complexity of the original matrix, reducing powers, exponentials, and differential equations to operations on individual eigenvalues. Diagonalization is possible when and only when the eigenvectors form a basis — and for symmetric matrices, this is always the case.

For step-by-step results on your own numbers, use the [diagonalization](https://calculatematrix.com/matrix-calculators/diagonalization) calculator on CalculateMatrix.`,
}



// FAQ pass 2026-10-31: kept the three notation questions. Added the nonzero
// nilpotent case (only in the "Which matrices diagonalize" card), the
// near-shear that diagonalizes (fact box under "When Diagonalization Fails"),
// eigenvector length in P versus Q (the normalization pitfall) and Fibonacci
// rounding (fact box under "Recurrence Relations").
const faqQuestions = {
  obj1: {
    question: "Is $PDP^{-1}$ the same as $P^{-1}DP$?",
    answer: "No, they are different matrices, and swapping them inverts the change of basis. The error is easy to miss because both read as \"$P$ and its inverse wrapped around a diagonal\", so the shape looks right at a glance. Keep the roles straight: $A = PDP^{-1}$ builds $A$, while $P^{-1}AP = D$ simplifies it.",
    sectionId: "notation"
  },
  obj2: {
    question: "Do the eigenvalues in $D$ have to be in order?",
    answer: "No convention forces any ordering. Permuting the eigenvalues along the diagonal is fine so long as the columns of $P$ are permuted to match, which is why the factorisation is not unique and \"the\" diagonalisation is a loose phrase. Singular values in an SVD do carry a built-in ordering, but eigenvalues here do not.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does a repeated eigenvalue make a matrix defective?",
    answer: "Not by itself. Repetition is necessary but nowhere near sufficient: the identity matrix repeats an eigenvalue $n$ times and is already diagonal. What defeats the construction is a gap between algebraic and geometric multiplicity, meaning too few independent eigenvectors. Note that defective never means singular or ill-conditioned; such a matrix can be perfectly invertible.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a nilpotent matrix be diagonalized?",
    answer: "Only if it is the zero matrix. Every eigenvalue of a nilpotent matrix is $0$, so a diagonalization would force $D = O$ and then $A = PDP^{-1} = O$. A nonzero nilpotent matrix such as $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ is therefore always defective: its eigenvalue $0$ has algebraic multiplicity $2$ but only the one eigenvector direction $(1, 0)$.",
    sectionId: "10"
  },
  obj5: {
    question: "Can a tiny change make a defective matrix diagonalizable?",
    answer: "Yes, but the result is fragile. Changing the corner entry of the shear $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ to $1.000001$ splits the repeated eigenvalue into $1$ and $1.000001$, and distinct eigenvalues guarantee a diagonalization. The eigenvectors $(1, 0)$ and $(1, 0.000001)$ are almost parallel, so $P$ is barely invertible and $P^{-1}$ has entries of size a million: the missing eigenvector returns only as a near copy of the first.",
    sectionId: "9"
  },
  obj6: {
    question: "Do the eigenvectors in $P$ have to be unit vectors?",
    answer: "No, not for $A = PDP^{-1}$: scaling a column of $P$ is undone by $P^{-1}$, so any nonzero multiple of each eigenvector works. Unit length matters only when $Q^{T}$ stands in for the inverse in the symmetric form $QDQ^{T}$. For $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, the unnormalized columns $(1, 1)$ and $(1, -1)$ give $Q^{T}Q = 2I$ and $QDQ^{T} = 2A$; dividing each by $\\sqrt{2}$ restores $A$.",
    sectionId: "pitfalls"
  },
  obj7: {
    question: "Why does rounding $\\phi^n/\\sqrt{5}$ give the Fibonacci numbers?",
    answer: "Because the second term of the Binet formula $F_n = (\\phi^n - \\hat{\\phi}^n)/\\sqrt{5}$ is always too small to matter. The second eigenvalue $\\hat{\\phi} \\approx -0.618$ is smaller than $1$ in size, so $|\\hat{\\phi}^n| \\leq 1$, and since $\\sqrt{5} > 2$ the term $\\hat{\\phi}^n/\\sqrt{5}$ stays below $\\frac{1}{2}$ in size. For example, $\\phi^{10}/\\sqrt{5} \\approx 55.004$, and $F_{10} = 55$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Matrix Diagonalization",
    "description": "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
    "url": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization",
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
      "name": "Matrix Diagonalization"
    },
    "teaches": [
      "PDP⁻¹ factorization meaning",
      "Diagonalization procedure",
      "Conditions for diagonalizability",
      "Matrix powers via diagonalization",
      "Solving systems of differential equations",
      "Recurrence relations and Fibonacci",
      "Spectral theorem for symmetric matrices",
      "Matrix exponential computation"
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
        "name": "Eigenvalues & Eigenvectors",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Diagonalization",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen/diagonalization"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    powerTable: ciPowerTable,
  };

  const demoUnits = {
    assemble: demoUnitFrame({
      svg: diagonalizationDiagrams.assemble,
      caption: 'Eigenvectors into P, eigenvalues into D',
      text: 'The eigenvectors are being loaded in as the columns of P and their eigenvalues placed on the diagonal of D in the matching order. The order is a free choice, but it must be the same choice in both &#8212; column three of P has to belong to the third diagonal entry of D. Assemble it yourself on the',
      href: '/linear-algebra/visual-tools/matrix-diagonalization',
      linkText: 'diagonalization visualizer',
    }),
    power: demoUnitFrame({
      svg: diagonalizationDiagrams.power,
      caption: 'A power collapsing to a diagonal power',
      text: 'Every interior pair of P and its inverse has cancelled, leaving one P, the diagonal raised to the power, and one inverse. Raising a diagonal matrix to a power is entrywise, so an expensive repeated multiplication has become a handful of scalar powers. Push the exponent higher and watch the cost stay flat on the',
      href: '/linear-algebra/visual-tools/matrix-diagonalization',
      linkText: 'diagonalization visualizer',
    }),
    fails: demoUnitFrame({
      svg: diagonalizationDiagrams.defective,
      caption: 'Too few independent eigenvectors to fill P',
      text: 'There are not enough independent eigenvectors to make up the columns of P, so P cannot be inverted and the factorisation never forms. Diagonalisation fails for this reason alone &#8212; never because the eigenvalues were awkward, only because the directions ran out. See which matrices hit this wall on the',
      href: '/linear-algebra/visual-tools/matrix-diagonalization',
      linkText: 'diagonalization visualizer',
    }),
    markovSteady: demoUnitFrame({
      svg: diagonalizationDiagrams.markov,
      caption: 'A Markov matrix after eight steps',
      text: 'The recurrence x<sub>n+1</sub> = Ax<sub>n</sub> with a Markov matrix A. Written through the diagonalization, A<sup>8</sup> = PD<sup>8</sup>P<sup>&#8722;1</sup>: the eigenvalue 1 stays 1 at every power while the other eigenvalue, smaller than 1 in size, dies away. After eight steps A<sup>8</sup> is already close to its limit &#8212; every column near the steady state, the eigenvector for &#955; = 1. Change the power on the',
      href: '/linear-algebra/visual-tools/matrix-diagonalization',
      linkText: 'matrix diagonalization visualizer',
    }),
  };

  const odeEigenCases = {
    prefaceTitle: 'One direction at a time',
    preface: 'When $A$ is diagonalizable, $\\mathbf{x}\' = A\\mathbf{x}$ decouples into independent equations $y_i\' = \\lambda_i y_i$ with solutions $c_i e^{\\lambda_i t}$. Each eigenvalue decides the behavior along its own eigenvector.',
    conclusionTitle: 'Takeaway',
    conclusion: 'The constants $c_1, \\dots, c_n$ come from the initial condition: write $\\mathbf{x}(0)$ as a combination of the eigenvectors and read off the coefficients.',
    parent: {
      kicker: 'Along eigenvector $\\mathbf{v}_i$',
      formula: '$c_i e^{\\lambda_i t}\\mathbf{v}_i$',
      splitBy: 'the eigenvalue $\\lambda_i$',
    },
    cases: [
      {
        id: 'pos', condition: '$\\lambda_i > 0$',
        count: { n: '↑' },
        headline: 'Exponential growth',
      },
      {
        id: 'neg', condition: '$\\lambda_i < 0$',
        count: { n: '↓' },
        headline: 'Decay',
      },
      {
        id: 'zero', condition: '$\\lambda_i = 0$',
        count: { n: '=' },
        headline: 'Constant component',
      },
      {
        id: 'complex', condition: '$\\lambda_i$ complex',
        count: { n: '~' },
        headline: 'Oscillation',
        desc: 'sines and cosines modulated by exponential envelopes; see [complex eigenvalues](!/linear-algebra/eigen/complex)',
      },
    ],
  };  // ScopeCard data (diagonalization-fails-scope); every fact is from the section text
  const diagonalizationScope = {
    header: { kicker: 'Diagonalization', title: 'Diagonalizable or defective', lede: 'The best form under similarity depends on whether every eigenvalue has enough eigenvectors.' },
    rule: { name: 'Diagonalizable', expr: '$A = PDP^{-1}$', condition: 'every eigenvalue has geometric multiplicity equal to its algebraic multiplicity' },
    inside: { title: 'Diagonalizable', items: [
      { id: 'blocks', expr: 'Each eigenvalue contributes $1 \\times 1$ Jordan blocks', why: 'Geometric multiplicity matches algebraic multiplicity: a full set of eigenvectors.' },
    ] },
    outside: { title: 'Defective: Jordan form', items: [
      { id: 'jordan', expr: '$J_k(\\lambda)$: $\\lambda$ on the diagonal, ones on the superdiagonal', why: 'A defective eigenvalue contributes blocks larger than $1 \\times 1$.' },
      { id: 'shear', expr: '$J_2(1) = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, the horizontal shear', why: 'The repeated eigenvalue $1$ has just one eigenvector, $(1, 0)$.' },
    ] },
    edgeCases: { badge: 'A millionth away', items: [
      { id: 'perturb', marker: '$1.000001$', body: 'Change the corner entry of the shear to $1.000001$: the eigenvalues become distinct and the matrix diagonalizes, with eigenvectors $(1, 0)$ and $(1, 0.000001)$ almost parallel.' },
    ] },
  };



  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'mismatching-the-order-of-p-and-d', name: `Mismatching the order of P and D`, errorAt: 0,
        what: `The eigenvectors are placed in $P$ in one order and the eigenvalues in $D$ in another, so column $j$ of $P$ no longer belongs to the $j$-th diagonal entry of $D$. The product $PDP^{-1}$ is still defined, but it is a different matrix.`,
        wrong: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$ from section $2$, keep $P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, whose first column belongs to $\\lambda = 5$, but write the eigenvalues in the other order:
$$P\\begin{pmatrix} -1 & 0 \\\\ 0 & 5 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -4 & 1 \\end{pmatrix} \\neq A$$`],
        right: [`The first diagonal entry is the eigenvalue of the first column.`, `$$P\\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}P^{-1} = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix} = A$$`],
        why: `The order of the eigenvalues is a free choice, so it feels as if any order will do. The freedom is real, but the same order has to be used in $P$ and in $D$, and nothing in the letters $PDP^{-1}$ shows whether it was.`,
        check: `Compare $AP$ with $PD$ column by column. Here $AP = \\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$, while the mismatched $PD = \\begin{pmatrix} -1 & -5 \\\\ -2 & 5 \\end{pmatrix}$. The trace and the determinant do not catch this slip: the wrong product still has trace $4$ and determinant $-5$, the same as $A$.` },
      { id: 'treating-a-repeated-eigenvalue-as-failure', name: `Treating a repeated eigenvalue as failure`, errorAt: 1,
        what: `The characteristic polynomial has a repeated root, so the distinct-eigenvalue test does not apply, and the matrix is declared not diagonalizable without the eigenspace being computed.`,
        wrong: [`$A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 3 \\end{pmatrix}$ has eigenvalues $5, 2, 2$.`, `Since $2$ is a double root, $A$ has only two distinct eigenvalues for a $3 \\times 3$ matrix, and the conclusion drawn is that $A$ is defective.`],
        right: [`$A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 3 \\end{pmatrix}$ has eigenvalues $5, 2, 2$.`, `$A - 2I$ is the matrix with every entry $1$, of rank $1$, so the eigenspace of $\\lambda = 2$ has dimension $3 - 1 = 2$, spanned by $(1, -1, 0)^T$ and $(1, 0, -1)^T$. With $(1, 1, 1)^T$ for $\\lambda = 5$,
$$P = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & -1 & 0 \\\\ 1 & 0 & -1 \\end{pmatrix},$$
$$D = \\begin{pmatrix} 5 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$`, `And $AP = PD = \\begin{pmatrix} 5 & 2 & 2 \\\\ 5 & -2 & 0 \\\\ 5 & 0 & -2 \\end{pmatrix}$, with $\\det(P) = 3 \\neq 0$. The matrix is diagonalizable.`],
        why: `The sufficient condition, distinct eigenvalues, is read as if it were also necessary, and the standard example of failure, $\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$, happens to have a repeated eigenvalue.`,
        check: `For every repeated eigenvalue, compute $n - \\text{rank}(A - \\lambda I)$ and compare it with the multiplicity. A real symmetric matrix, like this $A$, never needs the check: by the spectral theorem it is always diagonalizable.` },
      { id: 'powering-the-entries-of-a', name: `Powering the entries of A`, errorAt: 0,
        what: `Once $D^k$ has been found by raising each diagonal entry to the $k$-th power, the same shortcut is applied to $A$ itself, and every entry of $A$ is raised to the $k$-th power.`,
        wrong: [`$$A^4 = \\begin{pmatrix} 1^4 & 2^4 \\\\ 4^4 & 3^4 \\end{pmatrix} = \\begin{pmatrix} 1 & 16 \\\\ 256 & 81 \\end{pmatrix}$$`],
        right: [`Power only the diagonal factor.`, `$$A^4 = P\\begin{pmatrix} 625 & 0 \\\\ 0 & 1 \\end{pmatrix}P^{-1}$$
$$= \\begin{pmatrix} 209 & 208 \\\\ 416 & 417 \\end{pmatrix}$$`],
        why: `For a diagonal matrix the entrywise power and the matrix power are the same thing, and the examples used to introduce powers are often diagonal. For any other matrix, the off-diagonal entries mix in every product.`,
        check: `The trace of $A^k$ is $5^k + (-1)^k$ and the determinant is $(-5)^k$. For $k = 4$ these are $626$ and $625$. The entrywise answer has trace $82$ and determinant $81 - 4096 = -4015$.` },
      { id: 'reading-the-constants-off-the-initial-vector', name: `Reading the constants off the initial vector`, errorAt: 0,
        what: `In the solution of $\\mathbf{x}' = A\\mathbf{x}$, the constants $c_1, \\dots, c_n$ are taken to be the entries of $\\mathbf{x}(0)$, instead of the coefficients of $\\mathbf{x}(0)$ in the eigenvector basis.`,
        wrong: [`With $A$ from section $2$ and $\\mathbf{x}(0) = (1, 0)^T$, take $c_1 = 1$ and $c_2 = 0$:
$$\\mathbf{x}(t) = e^{5t}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix},$$
$$\\mathbf{x}(0) = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} \\neq \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$$`],
        right: [`Solve $c_1(1, 2)^T + c_2(-1, 1)^T = (1, 0)^T$, that is $c_1 - c_2 = 1$ and $2c_1 + c_2 = 0$. Adding the equations gives $3c_1 = 1$, so $c_1 = \\frac{1}{3}$ and $c_2 = -\\frac{2}{3}$:
$$\\mathbf{x}(t) = \\frac{1}{3}e^{5t}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} - \\frac{2}{3}e^{-t}\\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}$$`],
        why: `In the standard basis the coordinates of a vector are its entries, so reading them off is a habit. In the eigenvector basis the coordinates have to be computed, as $\\mathbf{c} = P^{-1}\\mathbf{x}(0)$.`,
        check: `Put $t = 0$ into the solution. The right one gives $\\frac{1}{3}(1, 2)^T - \\frac{2}{3}(-1, 1)^T = (1, 0)^T$; the wrong one gives $(1, 2)^T$.` },
      { id: 'skipping-the-normalization', name: `Skipping the normalization`, errorAt: 1,
        what: `For a symmetric matrix, the eigenvectors are placed in $Q$ as they come out of row reduction, and $Q^T$ is then used as the inverse. The transpose is the inverse only when the columns are unit vectors.`,
        wrong: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ has eigenvalues $3$ and $1$ with eigenvectors $(1, 1)^T$ and $(1, -1)^T$.`, `With these as columns,
$$Q = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix},$$
$$QDQ^T$$
$$= \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 4 & 2 \\\\ 2 & 4 \\end{pmatrix} = 2A$$`],
        right: [`$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ has eigenvalues $3$ and $1$ with eigenvectors $(1, 1)^T$ and $(1, -1)^T$.`, `Divide each eigenvector by its length $\\sqrt{2}$. Then $\\mathbf{q}_1\\mathbf{q}_1^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$, $\\mathbf{q}_2\\mathbf{q}_2^T = \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix}$, and
$$3\\,\\mathbf{q}_1\\mathbf{q}_1^T + 1\\,\\mathbf{q}_2\\mathbf{q}_2^T = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix} = A$$`],
        why: `With $P^{-1}$, the length of each eigenvector does not matter, because scaling a column of $P$ is undone by $P^{-1}$. Using $Q^T$ in place of the inverse removes that protection.`,
        check: `Compute $Q^TQ$ before using $Q^T$. It must be $I$; here the unnormalized $Q$ gives $2I$, which is why the result came out as $2A$.` },
    ],
  };

  // Procedure rollout 2026-11-14: Constructing the diagonalization, step by step (obj2).
  const diagonalizationSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$A = \\begin{pmatrix} 1 & 2 \\\\ 4 & 3 \\end{pmatrix}$',
      rows: [
        { step: 'Find all eigenvalues from $\\det(A - \\lambda I) = 0$', stepSub: '$\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1)$', example: '$\\lambda_1 = 5$, $\\lambda_2 = -1$' },
        { step: 'Find an eigenvector for each eigenvalue', stepSub: 'Solve $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$', example: '$\\mathbf{v}_1 = (1, 2)^T$, $\\mathbf{v}_2 = (-1, 1)^T$' },
        { step: 'Assemble $P$ and $D$ in matching order', example: '$P = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}$, $D = \\begin{pmatrix} 5 & 0 \\\\ 0 & -1 \\end{pmatrix}$' },
        { check: true, step: 'Check that $AP = PD$', example: 'both equal $\\begin{pmatrix} 5 & 1 \\\\ 10 & -1 \\end{pmatrix}$' },
      ],
    },
  };

  // FactorizationAnatomy 2026-11-14: What each factor of a diagonalization holds (obj3).
  const diagonalizationAnatomy = {
    factors: [
      { symbol: 'A', name: 'Square matrix', dim: 'n × n', fill: 'dense', width: 110, height: 110,
        requires: 'Enough independent eigenvectors' },
      { symbol: 'P', name: 'Invertible', dim: 'n × n', fill: 'dense', width: 110, height: 110,
        contains: '$n$ independent eigenvectors as columns' },
      { symbol: 'D', name: 'Diagonal', dim: 'n × n', fill: 'diag', width: 110, height: 110,
        contains: 'The eigenvalues, in the same order as the columns of $P$' },
      { symbol: 'P⁻¹', name: 'Inverse of P', dim: 'n × n', fill: 'dense', width: 110, height: 110,
        property: 'Exists because the columns of $P$ form a basis' },
    ],
    existsWhen: '$m_g(\\lambda) = m_a(\\lambda)$ for every eigenvalue. Having $n$ distinct eigenvalues is enough.',
    uniqueWhen: 'Never fully: the eigenvectors can be rescaled and reordered, with $D$ reordered to match.',
    cost: 'one eigenvalue problem, one null space per eigenvalue',
    preferredWhen: 'Matrix powers, systems of differential equations, recurrence relations.',
  };

   return {
  props: {
    pageTheorems,
    diagonalizationAnatomy,
    diagonalizationSteps,
    pitfallData,
      diagonalizationScope,
    odeEigenCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    diagonalizationKinds,
    obj8Table,
    diagonalizabilityCases,
    matrixPowersByHand,
    faqQuestions,
    schemas,
    seoData: {
      title: "Matrix Diagonalization: PDP⁻¹ & Applications | Learn Math Class",
      description: "Learn matrix diagonalization: PDP⁻¹ factorization, conditions for diagonalizability, computing matrix powers, solving differential equations and recurrences, spectral theorem, matrix exponential, and Jordan form.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/eigen/diagonalization",
      name: "Matrix Diagonalization"
    },
  }
}
   }


   const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function DiagonalizationPage({ pageTheorems, diagonalizationAnatomy, diagonalizationSteps, pitfallData,diagonalizationScope, odeEigenCases, 
     seoData,
     sectionsContent,
     introContent,
     diagonalizationKinds,
     obj8Table,
     diagonalizabilityCases,
     matrixPowersByHand,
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
        lead: `What is A¹⁰ for the matrix A with rows (4, 1), (2, 3)?`,
        content: [
          `By brute force that is ten matrix multiplications, each one a page of arithmetic. For a diagonal matrix, the same question takes a moment.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Powers of A take full multiplications; powers of a diagonal matrix just raise each diagonal entry.`,
        content: [
          ciTable('powerTable'),
          `If $A$ could somehow be traded for a diagonal matrix, its powers would be just as easy.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Looked at along the right two directions, A is exactly the diagonal matrix diag(5, 2).`,
        content: [
          `Along $(1, 1)$, $A$ multiplies by $5$: $A(1, 1) = (5, 5)$. Along $(1, -2)$, it multiplies by $2$: $A(1, -2) = (2, -4)$. In the frame made of these two eigenvectors, $A$ does nothing but stretch by $5$ and by $2$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A square matrix is [diagonalizable](!/linear-algebra/definitions#diagonalizable_matrix) when $A = PDP^{-1}$ for an invertible $P$, whose columns are eigenvectors, and a diagonal $D$, whose entries are the eigenvalues.`,
        formula: [
          `An $n \\times n$ [matrix](!/linear-algebra/matrix) $A$ is diagonalizable if there exists an [invertible](!/linear-algebra/matrix/inverse) matrix $P$ and a [diagonal](!/linear-algebra/matrix/types) matrix $D$ such that`,
          `@academic[formula_callout:What Diagonalization Means
$$A = PDP^{-1}$$]@`,
          `The columns of $P$ are eigenvectors of $A$. The diagonal entries of $D$ are the corresponding eigenvalues, in the same order. The factorization says that in the [basis](!/linear-algebra/vector-spaces) of eigenvectors, the [transformation](!/linear-algebra/transformations) acts by pure scaling along each axis — the most transparent possible description.`,
        ],
        footer: `So $A$ with rows $(4, 1)$, $(2, 3)$ is $PDP^{-1}$ with $P$ columns $(1, 1)$, $(1, -2)$ and $D = \\text{diag}(5, 2)$ — and then $A^{10} = PD^{10}P^{-1}$.`,
      },
      {
        id: 'kind',
        lead: `A diagonalization is the same transformation, described in a basis made of its own eigenvectors.`,
        content: [
          `Equivalently, $A$ is diagonalizable if and only if $\\mathbb{R}^n$ has a basis consisting entirely of eigenvectors of $A$. The matrix $P$ converts between the standard basis and this eigenvector basis, and $D$ is the matrix of the transformation in the eigenvector basis.`,
          `@academic[punchline:Diagonalizing does not change the map, only the point of view: in the eigenvector basis it is pure stretching.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Not every matrix can be diagonalized: it needs enough independent eigenvectors.`,
        content: `The matrix with rows $(1, 1)$, $(0, 1)$ has only one eigenvector direction, $(1, 0)$, so no basis of eigenvectors exists and no diagonal $D$ works. The test is set out in [when is a matrix diagonalizable](!/linear-algebra/eigen/diagonalization#3).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, constructing the diagonalization, when a matrix is diagonalizable, matrix powers, differential equations, recurrence relations, the spectral theorem, the matrix exponential, and what happens when diagonalization fails.`,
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
          <Theorem key={'thm-map-diagonal-representation'} id="map-diagonal-representation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-diagonalizable-iff-eigenbasis'} id="map-diagonalizable-iff-eigenbasis" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            sheet={laEigenNotationSheet}
            current={'/linear-algebra/eigen/diagonalization'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-diagonalizing-matrix'} id="diagonalizing-matrix" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj2-procedure'}
            id="diagonalization-steps"
            title="Constructing the diagonalization, step by step"
            source="/linear-algebra/eigen/diagonalization"
            before={"The three steps on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={diagonalizationSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-assemble'} dangerouslySetInnerHTML={{ __html: demoUnits.assemble }} />,
          `Mismatching the order is the most common error here, and it produces a factorisation that silently fails to reconstruct the original.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to diagonalize a matrix](!/linear-algebra/eigen/methods/diagonalization) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-distinct-eigenvalues-diagonalizable'} id="distinct-eigenvalues-diagonalizable" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-diagonalizable-splits'} id="diagonalizable-splits" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-diagonalizability-criterion'} id="diagonalizability-criterion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-distinct-eigenvalues-diagonalizable'} id="map-distinct-eigenvalues-diagonalizable" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-diagonalizable-iff-matrix'} id="map-diagonalizable-iff-matrix" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-diagonalizable-splits'} id="map-diagonalizable-splits" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj3-factor-anatomy'}
            id="diagonalization-factor-anatomy"
            title="What each factor of a diagonalization holds"
            source="/linear-algebra/eigen/diagonalization"
            before={"The factorization taken apart: the shading shows where the nonzero entries of each factor sit."}
          >
            <div style={{ overflowX: 'auto' }}>
              <FactorizationAnatomy data={diagonalizationAnatomy} theme="navy" variant="anatomy" />
            </div>
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to check if a matrix is diagonalizable](!/linear-algebra/eigen/methods/diagonalizability-check) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrameV2
            key={'obj4-diagram'}
            id="matrix-powers-by-hand"
            title="Four powers, computed the long way"
            source="/linear-algebra/eigen/diagonalization"
          >
            <MatrixOperation data={matrixPowersByHand} theme="navy" variant="iterate" />
          </DiagramFrameV2>,
          `The diagram is the route the formula replaces, and it is worth seeing once because the cost is invisible in the formula. Each state above costs a full matrix multiplication and each depends on the one before it, so reaching $A^{20}$ means nineteen of them, while $PD^{20}P^{-1}$ costs exactly what $A^4$ did \u2014 one inversion and two products, whatever the exponent.`,
          `The invariant columns are the sharper point. The determinant runs $-5, 25, -125, 625$ and the trace runs $4, 26, 124, 626$ \u2014 these are $(-5)^k$ and $5^k + (-1)^k$, computed from the eigenvalues alone. The entries of $A^k$ grow unpredictably; the two numbers that describe the matrix do not. Diagonalization is what moves that regularity out of the invariants and into the matrix itself.`,
                  <div key={'unit-power'} dangerouslySetInnerHTML={{ __html: demoUnits.power }} />,
          `This is the reason diagonalisation is worth the trouble: it turns repeated matrix multiplication into arithmetic on a diagonal.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to compute matrix powers by diagonalization](!/linear-algebra/eigen/methods/matrix-powers-diagonalization) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrameV2
            key={'obj5-diagram'}
            id="ode-eigenvalue-direction-cases"
            title="x' = Ax: behavior along each eigenvector"
            source="/linear-algebra/eigen/diagonalization"
          >
            <CaseSplit data={odeEigenCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-markovSteady'} dangerouslySetInnerHTML={{ __html: demoUnits.markovSteady }} />,
          `In a recurrence, the eigenvalues decide the long run: those below 1 in size fade, and what is left is the eigenvector of the largest.`,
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
            id="diagonalization-kinds"
            title="Ordinary and spectral, compared"
            source="/linear-algebra/eigen/diagonalization"
          >
            <ObjectTypeProfile data={diagonalizationKinds} theme="navy" variant="grid" />
          </DiagramFrame>,
          `Read across and every row improves in the same direction, which is unusual — most comparisons trade one advantage for another. Here symmetry costs nothing: the eigenvalues become real, the eigenvectors orthonormal, the inverse a transpose, and the existence question disappears entirely. That is why the symmetric case is worth recognising before any computation begins, and why so many algorithms go out of their way to produce symmetric matrices.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-diagonalization-matrix-exponential-matrix'}
            id="diagonalization-matrix-exponential-matrix"
            title="Matrix Exponential"
            source="/linear-algebra/eigen/diagonalization"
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
          <Theorem key={'thm-jordan-form-unique'} id="jordan-form-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-fails'} dangerouslySetInnerHTML={{ __html: demoUnits.fails }} />,
          `The Jordan form exists precisely to give these matrices a canonical shape when a diagonal one is out of reach.`,
          <DiagramFrame
            key={'obj9-scope'}
            id="diagonalization-fails-scope"
            title="When diagonalization fails"
            source="/linear-algebra/eigen/diagonalization"
            before={`The card marks the line between a diagonalizable eigenvalue and a defective one, with the smallest matrix that crosses it.`}
            after={`A defective eigenvalue is missing eigenvectors, and the Jordan block records exactly how many.`}
          >
            <ScopeCard data={diagonalizationScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `The rows below are not six independent facts. One of them — the multiplicity comparison — decides the question completely, and the group above it collects the cases where the answer can be seen without doing that work. Reading the middle group as the definition and the others as shortcuts is what keeps the sufficient conditions from being mistaken for necessary ones.`,
          <DiagramFrame
            key={'obj10-diagram'}
            id="diagonalizability-cases"
            title="Which matrices diagonalize"
            source="/linear-algebra/eigen/diagonalization"
          >
            <IdentitySheet data={diagonalizabilityCases} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `That distinction is where the usual error lives. Distinct eigenvalues guarantee diagonalizability, and it is tempting to read the guarantee backwards — but the identity matrix has a single eigenvalue repeated $n$ times and diagonalizes trivially, since every vector is an eigenvector. Repetition is not the problem; a repeated eigenvalue whose eigenspace is smaller than its multiplicity is.`,
          `When the test fails there is nothing to compute a way around, because the eigenvectors genuinely are not there. The Jordan form is what replaces diagonalization in that case: block diagonal rather than diagonal, with ones on the superdiagonal counting precisely how many eigenvectors each eigenvalue is missing. A nonzero [nilpotent matrix](#9) is the extreme case — every eigenvalue is zero, so diagonalizing it would force the matrix itself to be zero.`,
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
            id="diagonalization-pitfalls"
            title="Common pitfalls with diagonalization"
            source="/linear-algebra/eigen/diagonalization"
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
        title:`Diagonalization FAQ`,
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
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Diagonalization</h1>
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