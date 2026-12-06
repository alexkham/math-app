
// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj9 aggregation, obj11 summary capstone)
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
//   "least squares",
//   "least squares solution",
//   "normal equations",
//   "least squares regression",
//   "ATA x = ATb",
//   "overdetermined system",
//   "least squares line fitting",
//   "projection least squares",
//   "pseudoinverse matrix",
//   "QR least squares",
//   "linear regression matrix",
//   "sum of squared residuals",
//   "best fit line",
//   "least squares approximation",
//   "hat matrix projection"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj5 — aggregation: linear models that all fit into the same least-squares framework
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Model</th>
//       <th style="${tableHeaders.aggregation}">Number of parameters</th>
//       <th style="${tableHeaders.aggregation}">Row of the design matrix A</th>
//       <th style="${tableHeaders.aggregation}">Typical use</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line: y = c<sub>0</sub> + c<sub>1</sub> x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub> ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear trends in one variable</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parabola: y = c<sub>0</sub> + c<sub>1</sub> x + c<sub>2</sub> x²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub>, x<sub>i</sub>² ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smooth one-variable curves with curvature</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial of degree k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k + 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub>, x<sub>i</sub>², …, x<sub>i</sub><sup>k</sup> ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">higher-order curve fitting; flexible but prone to overfit</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Generic linear model: y = Σ<sub>j</sub> c<sub>j</sub> f<sub>j</sub>(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k + 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ f<sub>0</sub>(x<sub>i</sub>), f<sub>1</sub>(x<sub>i</sub>), …, f<sub>k</sub>(x<sub>i</sub>) ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arbitrary basis functions (sinusoids, exponentials, splines)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiple linear regression: y = β<sub>0</sub> + Σ<sub>j</sub> β<sub>j</sub> x<sub>j</sub></td>
//       <td style="padding: 12px 15px; color: #34495e;">k + 1</td>
//       <td style="padding: 12px 15px; color: #34495e;">[ 1, x<sub>1,i</sub>, x<sub>2,i</sub>, …, x<sub>k,i</sub> ]</td>
//       <td style="padding: 12px 15px; color: #34495e;">several predictors per observation</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — aggregation / translation: linear algebra ↔ statistics terminology
// const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Linear-algebra object</th>
//       <th style="${tableHeaders.aggregation}">Statistics / regression name</th>
//       <th style="${tableHeaders.aggregation}">Symbol and role</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">design matrix / predictor matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X — rows = observations, columns = features (with an intercept column of 1s)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector of unknowns</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficient (parameter) vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">β — parameters to be estimated</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-hand side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">response vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y — observed outcomes</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Least-squares solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">estimated coefficients</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">β̂ = (XᵀX)⁻¹ Xᵀ y</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">Projection</a> matrix P</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hat matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P = X(XᵀX)⁻¹Xᵀ — puts the &quot;hat&quot; on y</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection of b onto Col(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fitted values</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ŷ = P y = X β̂</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Residual vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">residual (errors)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e = y − ŷ = (I − P) y</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squared residual length</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">residual sum of squares (RSS)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖e‖² = Σᵢ (y<sub>i</sub> − ŷ<sub>i</sub>)²</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Fraction of length captured by projection (centered)</td>
//       <td style="padding: 12px 15px; color: #34495e;">coefficient of determination</td>
//       <td style="padding: 12px 15px; color: #34495e;">R² — fraction of variation in y explained by the model</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: methods for computing the least-squares solution
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Method</th>
//       <th style="${tableHeaders.summary}">How the LS solution is obtained</th>
//       <th style="${tableHeaders.summary}">Cost (m × n, m ≫ n)</th>
//       <th style="${tableHeaders.summary}">Numerical stability</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Normal equations directly</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">form AᵀA and Aᵀb; solve AᵀA x̂ = Aᵀb (e.g. by Cholesky)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ m n² + n³ / 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">poor — forming AᵀA squares the condition number of A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/decompositions/qr" style="${linkStyle}">QR decomposition</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = Q R; solve the triangular system R x̂ = Qᵀ b by back substitution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">~ 2 m n² (Householder QR)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">good — preserves the original condition number; the workhorse in numerical libraries</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pseudoinverse via <a href="/linear-algebra/decompositions/svd" style="${linkStyle}">SVD</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = U Σ Vᵀ; x̂ = V Σ⁺ Uᵀ b (Moore–Penrose pseudoinverse)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dominated by SVD: roughly ~ m n² + n³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">best — handles rank-deficient A; returns the minimum-norm LS solution</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Iterative methods (e.g. CG on AᵀA)</td>
//       <td style="padding: 12px 15px; color: #34495e;">apply Krylov-subspace iteration to AᵀA x̂ = Aᵀb without forming AᵀA explicitly</td>
//       <td style="padding: 12px 15px; color: #34495e;">depends on iteration count; one matrix-vector product per iteration</td>
//       <td style="padding: 12px 15px; color: #34495e;">depends on preconditioning; preferred when A is huge and sparse</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `The Problem`,
// //     content: `The [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ may have no solution — $\\mathbf{b}$ may not lie in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$. This is typical when the system is overdetermined: more equations than unknowns, with the equations imposing contradictory constraints.

// // When no exact solution exists, the goal shifts from solving $A\\mathbf{x} = \\mathbf{b}$ to minimizing the error:

// // $$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|^2$$

// // The quantity $\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = \\sum_i (A\\mathbf{x} - \\mathbf{b})_i^2$ is the sum of squared residuals. The vector $\\hat{\\mathbf{x}}$ that minimizes this sum is the least-squares solution.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Geometric Interpretation`,
// //     content: `The set of all vectors $A\\mathbf{x}$ as $\\mathbf{x}$ ranges over $\\mathbb{R}^n$ is the column space of $A$. Minimizing $\\|A\\mathbf{x} - \\mathbf{b}\\|$ means finding the point in the column space closest to $\\mathbf{b}$. That closest point is the [orthogonal projection](!/linear-algebra/orthogonality/projections) $\\hat{\\mathbf{b}} = \\text{proj}_{\\text{Col}(A)}\\mathbf{b}$.

// // The least-squares solution $\\hat{\\mathbf{x}}$ satisfies $A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}}$ — it produces the projection, not the original $\\mathbf{b}$. The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the component of $\\mathbf{b}$ [orthogonal](!/linear-algebra/orthogonality) to the column space. It lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$.

// // The orthogonality condition $A^T\\mathbf{r} = \\mathbf{0}$ — the residual is perpendicular to every column of $A$ — is the geometric content of the least-squares solution. It is this condition that leads to the normal equations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Normal Equations`,
// //     content: `The orthogonality condition $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$ rearranges to

// // $$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$$

// // These are the normal equations. They form a square $n \\times n$ system regardless of the shape of $A$.

// // The [matrix](!/linear-algebra/matrix) $A^TA$ is always [symmetric](!/linear-algebra/matrix/types) and positive semi-definite. When $A$ has full column rank (the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)), $A^TA$ is positive definite and [invertible](!/linear-algebra/matrix/inverse), giving a unique least-squares solution:

// // $$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$$

// // When $A$ does not have full column rank, $A^TA$ is singular and the normal equations have infinitely many solutions. All produce the same projection $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$, but the $\\hat{\\mathbf{x}}$ vectors differ. The minimum-norm solution — the one with smallest $\\|\\hat{\\mathbf{x}}\\|$ — is selected by the pseudoinverse.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Worked Example: Fitting a Line`,
// //     content: `Fit a line $y = c_0 + c_1 x$ to the data points $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// // The model $y_i = c_0 + c_1 x_i$ for each data point gives the system $A\\mathbf{c} = \\mathbf{y}$ with

// // $$A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\\\ 1 & 4 \\end{pmatrix}, \\quad \\mathbf{y} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\\\ 7 \\end{pmatrix}$$

// // Four equations in two unknowns — overdetermined. The normal equations:

// // $$A^TA = \\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix}, \\quad A^T\\mathbf{y} = \\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix}$$

// // Solving: $\\det(A^TA) = 120 - 100 = 20$. $(A^TA)^{-1} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}$.

// // $$\\hat{\\mathbf{c}} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}\\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 540 - 530 \\\\ -180 + 212 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 10 \\\\ 32 \\end{pmatrix} = \\begin{pmatrix} 0.5 \\\\ 1.6 \\end{pmatrix}$$

// // The best-fit line is $y = 0.5 + 1.6x$. The residuals are $2 - 2.1 = -0.1$, $3 - 3.7 = -0.7$, $6 - 5.3 = 0.7$, $7 - 6.9 = 0.1$. Their sum of squares $0.01 + 0.49 + 0.49 + 0.01 = 1.0$ is the minimum achievable error for any line through these data.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Worked Example: Fitting a Parabola`,
// //     content: `Fit a parabola $y = c_0 + c_1 x + c_2 x^2$ to the same data $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// // The design matrix gains a third column:

// // $$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// // The normal equations $A^TA\\hat{\\mathbf{c}} = A^T\\mathbf{y}$ now form a $3 \\times 3$ system. The machinery is identical — only the model matrix changes. A higher-degree model provides a closer fit (the residual sum of squares cannot increase when the model gains flexibility), but it also risks fitting noise rather than signal.

// // The framework generalizes to any linear model: $y = c_0 f_0(x) + c_1 f_1(x) + \\cdots + c_k f_k(x)$ where the functions $f_i$ are chosen in advance. Each choice produces a different design matrix $A$, and the normal equations produce the best coefficients in the least-squares sense.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Projection Matrix`,
// //     content: `The [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space is $\\hat{\\mathbf{b}} = P\\mathbf{b}$ where

// // $$P = A(A^TA)^{-1}A^T$$

// // When the columns of $A$ are [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) ($A = Q$ with $Q^TQ = I$), this simplifies to $P = QQ^T$.

// // The projection matrix is [symmetric](!/linear-algebra/matrix/types) ($P^T = P$) and [idempotent](!/linear-algebra/matrix/types) ($P^2 = P$). The complementary matrix $I - P$ projects onto the orthogonal complement $\\text{Col}(A)^\\perp$ and extracts the residual: $\\mathbf{r} = (I - P)\\mathbf{b}$.

// // The minimum squared error is

// // $$\\|\\mathbf{r}\\|^2 = \\|(I - P)\\mathbf{b}\\|^2 = \\|\\mathbf{b}\\|^2 - \\|P\\mathbf{b}\\|^2$$

// // by the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product), since $P\\mathbf{b}$ and $(I - P)\\mathbf{b}$ are orthogonal.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Pseudoinverse`,
// //     content: `The matrix $A^+ = (A^TA)^{-1}A^T$ (when $A$ has full column rank) is called the left pseudoinverse of $A$. The least-squares solution is $\\hat{\\mathbf{x}} = A^+\\mathbf{b}$.

// // The pseudoinverse satisfies $A^+A = I_n$ (it is a left inverse of $A$), but $AA^+ \\neq I_m$ in general — the product $AA^+$ equals the projection matrix $P$.

// // When $A$ does not have full column rank, the Moore-Penrose pseudoinverse $A^+$ is defined through the [singular value decomposition](!/linear-algebra/decompositions/svd): if $A = U\\Sigma V^T$, then $A^+ = V\\Sigma^+ U^T$, where $\\Sigma^+$ inverts the nonzero singular values and transposes the shape. The Moore-Penrose pseudoinverse gives the minimum-norm least-squares solution — the $\\hat{\\mathbf{x}}$ of smallest length among all minimizers of $\\|A\\mathbf{x} - \\mathbf{b}\\|$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Least Squares via QR`,
// //     content: `The [QR decomposition](!/linear-algebra/orthogonality/gram-schmidt) $A = QR$ provides a numerically superior method for solving the normal equations.

// // Substituting $A = QR$ into $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ gives $R^TQ^TQR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Since $Q^TQ = I$, this simplifies to $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Multiplying both sides by $(R^T)^{-1}$:

// // $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// // The right-hand side $Q^T\\mathbf{b}$ is a vector of $n$ dot products. The left-hand side is an upper [triangular](!/linear-algebra/matrix/types) system, solved by back substitution.

// // The critical advantage is numerical. Forming $A^TA$ explicitly squares the [condition number](!/linear-algebra/matrix/rank) of $A$, amplifying rounding errors. The QR approach works with $Q$ and $R$ directly, preserving the original conditioning. This is why QR-based least squares is the standard algorithm in numerical software, from MATLAB to Python's NumPy.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Regression as Least Squares`,
// //     content: `The entire framework of linear regression is a least-squares problem in matrix form.

// // Simple linear regression fits $y = \\beta_0 + \\beta_1 x + \\epsilon$ to data $(x_i, y_i)$. The design matrix has a column of ones and a column of $x_i$ values. The normal equations produce the slope $\\hat{\\beta}_1$ and intercept $\\hat{\\beta}_0$ that minimize $\\sum(y_i - \\beta_0 - \\beta_1 x_i)^2$.

// // Multiple linear regression fits $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\epsilon}$ where $X$ is the design matrix with rows for observations and columns for predictors. The normal equations $X^TX\\hat{\\boldsymbol{\\beta}} = X^T\\mathbf{y}$ give the coefficient estimates.

// // The projection matrix $P = X(X^TX)^{-1}X^T$ is called the hat matrix in statistics because it puts the "hat" on $\\mathbf{y}$: $\\hat{\\mathbf{y}} = P\\mathbf{y}$. The residual vector $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (I - P)\\mathbf{y}$ is the component of $\\mathbf{y}$ orthogonal to the column space of $X$, and $\\|\\mathbf{e}\\|^2$ is the residual sum of squares.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `The Minimum Error`,
// //     content: `The least-squares error $\\|\\mathbf{r}\\| = \\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|$ is the distance from $\\mathbf{b}$ to the column space of $A$. It is the length of the [orthogonal](!/linear-algebra/orthogonality) component of $\\mathbf{b}$ with respect to $\\text{Col}(A)$.

// // By the Pythagorean theorem, since $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$ and $\\mathbf{r} = \\mathbf{b} - \\hat{\\mathbf{b}}$ are perpendicular:

// // $$\\|\\mathbf{b}\\|^2 = \\|\\hat{\\mathbf{b}}\\|^2 + \\|\\mathbf{r}\\|^2$$

// // The error is what remains after the projection accounts for as much of $\\mathbf{b}$ as possible. The ratio $\\|\\hat{\\mathbf{b}}\\|^2 / \\|\\mathbf{b}\\|^2$ (computed with centered data in regression) is the coefficient of determination $R^2$ — the fraction of the total variation explained by the model. An $R^2$ close to $1$ means the column space captures nearly all of $\\mathbf{b}$; close to $0$ means the model explains little.

// // The error is zero if and only if $\\mathbf{b} \\in \\text{Col}(A)$ — if and only if the original system $A\\mathbf{x} = \\mathbf{b}$ has an exact solution. In that case, the least-squares solution is the exact solution, and the two problems coincide.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Methods for Computing the Least-Squares Solution`,
// //     content: `The least-squares solution x̂ can be computed by several distinct routes, each with its own cost and numerical-stability profile. The table below collects the main methods alongside their formulas, operation counts, and stability characteristics, providing a single reference for choosing among them.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // formulas-injected: v1 | 2026-06-16 | 3 callouts (obj3 normal_equations + least_squares_solution direct, obj8 least_squares_via_qr direct)

// const sectionsContent = {
//   obj1: {
//     title: `The Problem`,
//     content: `The [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ may have no solution — $\\mathbf{b}$ may not lie in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$. This is typical when the system is overdetermined: more equations than unknowns, with the equations imposing contradictory constraints.

// When no exact solution exists, the goal shifts from solving $A\\mathbf{x} = \\mathbf{b}$ to minimizing the error:

// $$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|^2$$

// The quantity $\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = \\sum_i (A\\mathbf{x} - \\mathbf{b})_i^2$ is the sum of squared residuals. The vector $\\hat{\\mathbf{x}}$ that minimizes this sum is the least-squares solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Geometric Interpretation`,
//     content: `The set of all vectors $A\\mathbf{x}$ as $\\mathbf{x}$ ranges over $\\mathbb{R}^n$ is the column space of $A$. Minimizing $\\|A\\mathbf{x} - \\mathbf{b}\\|$ means finding the point in the column space closest to $\\mathbf{b}$. That closest point is the [orthogonal projection](!/linear-algebra/orthogonality/projections) $\\hat{\\mathbf{b}} = \\text{proj}_{\\text{Col}(A)}\\mathbf{b}$.

// The least-squares solution $\\hat{\\mathbf{x}}$ satisfies $A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}}$ — it produces the projection, not the original $\\mathbf{b}$. The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the component of $\\mathbf{b}$ [orthogonal](!/linear-algebra/orthogonality) to the column space. It lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$.

// The orthogonality condition $A^T\\mathbf{r} = \\mathbf{0}$ — the residual is perpendicular to every column of $A$ — is the geometric content of the least-squares solution. It is this condition that leads to the normal equations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Normal Equations`,
//     content: `The orthogonality condition $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$ rearranges to

// @academic[formula_callout:normal_equations|Normal Equations|$$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$$]@
// @academic[formulas_link:/linear-algebra/formulas#normal_equations]@

// These are the normal equations. They form a square $n \\times n$ system regardless of the shape of $A$.

// The [matrix](!/linear-algebra/matrix) $A^TA$ is always [symmetric](!/linear-algebra/matrix/types) and positive semi-definite. When $A$ has full column rank (the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)), $A^TA$ is positive definite and [invertible](!/linear-algebra/matrix/inverse), giving a unique least-squares solution:

// @academic[formula_callout:least_squares_solution|Least Squares Solution|$$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$$]@
// @academic[formulas_link:/linear-algebra/formulas#least_squares_solution]@

// When $A$ does not have full column rank, $A^TA$ is singular and the normal equations have infinitely many solutions. All produce the same projection $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$, but the $\\hat{\\mathbf{x}}$ vectors differ. The minimum-norm solution — the one with smallest $\\|\\hat{\\mathbf{x}}\\|$ — is selected by the pseudoinverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Worked Example: Fitting a Line`,
//     content: `Fit a line $y = c_0 + c_1 x$ to the data points $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// The model $y_i = c_0 + c_1 x_i$ for each data point gives the system $A\\mathbf{c} = \\mathbf{y}$ with

// $$A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\\\ 1 & 4 \\end{pmatrix}, \\quad \\mathbf{y} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\\\ 7 \\end{pmatrix}$$

// Four equations in two unknowns — overdetermined. The normal equations:

// $$A^TA = \\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix}, \\quad A^T\\mathbf{y} = \\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix}$$

// Solving: $\\det(A^TA) = 120 - 100 = 20$. $(A^TA)^{-1} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}$.

// $$\\hat{\\mathbf{c}} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}\\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 540 - 530 \\\\ -180 + 212 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 10 \\\\ 32 \\end{pmatrix} = \\begin{pmatrix} 0.5 \\\\ 1.6 \\end{pmatrix}$$

// The best-fit line is $y = 0.5 + 1.6x$. The residuals are $2 - 2.1 = -0.1$, $3 - 3.7 = -0.7$, $6 - 5.3 = 0.7$, $7 - 6.9 = 0.1$. Their sum of squares $0.01 + 0.49 + 0.49 + 0.01 = 1.0$ is the minimum achievable error for any line through these data.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Fitting a Parabola`,
//     content: `Fit a parabola $y = c_0 + c_1 x + c_2 x^2$ to the same data $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// The design matrix gains a third column:

// $$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// The normal equations $A^TA\\hat{\\mathbf{c}} = A^T\\mathbf{y}$ now form a $3 \\times 3$ system. The machinery is identical — only the model matrix changes. A higher-degree model provides a closer fit (the residual sum of squares cannot increase when the model gains flexibility), but it also risks fitting noise rather than signal.

// The framework generalizes to any linear model: $y = c_0 f_0(x) + c_1 f_1(x) + \\cdots + c_k f_k(x)$ where the functions $f_i$ are chosen in advance. Each choice produces a different design matrix $A$, and the normal equations produce the best coefficients in the least-squares sense.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Projection Matrix`,
//     content: `The [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space is $\\hat{\\mathbf{b}} = P\\mathbf{b}$ where

// $$P = A(A^TA)^{-1}A^T$$

// When the columns of $A$ are [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) ($A = Q$ with $Q^TQ = I$), this simplifies to $P = QQ^T$.

// The projection matrix is [symmetric](!/linear-algebra/matrix/types) ($P^T = P$) and [idempotent](!/linear-algebra/matrix/types) ($P^2 = P$). The complementary matrix $I - P$ projects onto the orthogonal complement $\\text{Col}(A)^\\perp$ and extracts the residual: $\\mathbf{r} = (I - P)\\mathbf{b}$.

// The minimum squared error is

// $$\\|\\mathbf{r}\\|^2 = \\|(I - P)\\mathbf{b}\\|^2 = \\|\\mathbf{b}\\|^2 - \\|P\\mathbf{b}\\|^2$$

// by the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product), since $P\\mathbf{b}$ and $(I - P)\\mathbf{b}$ are orthogonal.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Pseudoinverse`,
//     content: `The matrix $A^+ = (A^TA)^{-1}A^T$ (when $A$ has full column rank) is called the left pseudoinverse of $A$. The least-squares solution is $\\hat{\\mathbf{x}} = A^+\\mathbf{b}$.

// The pseudoinverse satisfies $A^+A = I_n$ (it is a left inverse of $A$), but $AA^+ \\neq I_m$ in general — the product $AA^+$ equals the projection matrix $P$.

// When $A$ does not have full column rank, the Moore-Penrose pseudoinverse $A^+$ is defined through the [singular value decomposition](!/linear-algebra/decompositions/svd): if $A = U\\Sigma V^T$, then $A^+ = V\\Sigma^+ U^T$, where $\\Sigma^+$ inverts the nonzero singular values and transposes the shape. The Moore-Penrose pseudoinverse gives the minimum-norm least-squares solution — the $\\hat{\\mathbf{x}}$ of smallest length among all minimizers of $\\|A\\mathbf{x} - \\mathbf{b}\\|$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Least Squares via QR`,
//     content: `The [QR decomposition](!/linear-algebra/orthogonality/gram-schmidt) $A = QR$ provides a numerically superior method for solving the normal equations.

// Substituting $A = QR$ into $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ gives $R^TQ^TQR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Since $Q^TQ = I$, this simplifies to $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Multiplying both sides by $(R^T)^{-1}$:

// @academic[formula_callout:least_squares_via_qr|Least Squares via QR|$$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$]@
// @academic[formulas_link:/linear-algebra/formulas#least_squares_via_qr]@

// The right-hand side $Q^T\\mathbf{b}$ is a vector of $n$ dot products. The left-hand side is an upper [triangular](!/linear-algebra/matrix/types) system, solved by back substitution.

// The critical advantage is numerical. Forming $A^TA$ explicitly squares the [condition number](!/linear-algebra/matrix/rank) of $A$, amplifying rounding errors. The QR approach works with $Q$ and $R$ directly, preserving the original conditioning. This is why QR-based least squares is the standard algorithm in numerical software, from MATLAB to Python&apos;s NumPy.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Regression as Least Squares`,
//     content: `The entire framework of linear regression is a least-squares problem in matrix form.

// Simple linear regression fits $y = \\beta_0 + \\beta_1 x + \\epsilon$ to data $(x_i, y_i)$. The design matrix has a column of ones and a column of $x_i$ values. The normal equations produce the slope $\\hat{\\beta}_1$ and intercept $\\hat{\\beta}_0$ that minimize $\\sum(y_i - \\beta_0 - \\beta_1 x_i)^2$.

// Multiple linear regression fits $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\epsilon}$ where $X$ is the design matrix with rows for observations and columns for predictors. The normal equations $X^TX\\hat{\\boldsymbol{\\beta}} = X^T\\mathbf{y}$ give the coefficient estimates.

// The projection matrix $P = X(X^TX)^{-1}X^T$ is called the hat matrix in statistics because it puts the &quot;hat&quot; on $\\mathbf{y}$: $\\hat{\\mathbf{y}} = P\\mathbf{y}$. The residual vector $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (I - P)\\mathbf{y}$ is the component of $\\mathbf{y}$ orthogonal to the column space of $X$, and $\\|\\mathbf{e}\\|^2$ is the residual sum of squares.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `The Minimum Error`,
//     content: `The least-squares error $\\|\\mathbf{r}\\| = \\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|$ is the distance from $\\mathbf{b}$ to the column space of $A$. It is the length of the [orthogonal](!/linear-algebra/orthogonality) component of $\\mathbf{b}$ with respect to $\\text{Col}(A)$.

// By the Pythagorean theorem, since $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$ and $\\mathbf{r} = \\mathbf{b} - \\hat{\\mathbf{b}}$ are perpendicular:

// $$\\|\\mathbf{b}\\|^2 = \\|\\hat{\\mathbf{b}}\\|^2 + \\|\\mathbf{r}\\|^2$$

// The error is what remains after the projection accounts for as much of $\\mathbf{b}$ as possible. The ratio $\\|\\hat{\\mathbf{b}}\\|^2 / \\|\\mathbf{b}\\|^2$ (computed with centered data in regression) is the coefficient of determination $R^2$ — the fraction of the total variation explained by the model. An $R^2$ close to $1$ means the column space captures nearly all of $\\mathbf{b}$; close to $0$ means the model explains little.

// The error is zero if and only if $\\mathbf{b} \\in \\text{Col}(A)$ — if and only if the original system $A\\mathbf{x} = \\mathbf{b}$ has an exact solution. In that case, the least-squares solution is the exact solution, and the two problems coincide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Methods for Computing the Least-Squares Solution`,
//     content: `The least-squares solution x̂ can be computed by several distinct routes, each with its own cost and numerical-stability profile. The table below collects the main methods alongside their formulas, operation counts, and stability characteristics, providing a single reference for choosing among them.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//   title: `The Best Approximate Solution`,
//   content: `When a linear system has no solution, the least-squares method finds the vector that comes closest — the one minimizing the squared distance between Ax and b. The answer is a projection: the least-squares solution produces the point in the column space nearest to b, and the normal equations encode the orthogonality condition that defines "nearest."`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the least-squares solution?",
//     answer: "The least-squares solution x̂ minimizes the sum of squared residuals ‖Ax − b‖² when the system Ax = b has no exact solution. It produces the point in the column space of A closest to b, which is the orthogonal projection of b onto Col(A).",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What are the normal equations?",
//     answer: "The normal equations are AᵀAx̂ = Aᵀb. They arise from requiring the residual b − Ax̂ to be orthogonal to every column of A. When A has full column rank, AᵀA is invertible and the unique solution is x̂ = (AᵀA)⁻¹Aᵀb.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "How do you find the least-squares line through data points?",
//     answer: "Set up the design matrix A with a column of ones and a column of x-values. The vector b contains the y-values. Solve the normal equations AᵀAĉ = Aᵀb to get the intercept and slope that minimize the sum of squared vertical distances from the data to the line.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "Why is QR decomposition preferred for least squares?",
//     answer: "Forming AᵀA explicitly squares the condition number of A, amplifying rounding errors. The QR decomposition A = QR reduces least squares to the triangular system Rx̂ = Qᵀb, which preserves the original conditioning and is the standard algorithm in numerical software.",
//     sectionId: "8"
//   },
//   obj5: {
//     question: "What is the pseudoinverse?",
//     answer: "The pseudoinverse A⁺ = (AᵀA)⁻¹Aᵀ gives the least-squares solution as x̂ = A⁺b when A has full column rank. When A is rank-deficient, the Moore-Penrose pseudoinverse from the SVD selects the minimum-norm least-squares solution.",
//     sectionId: "7"
//   },
//   obj6: {
//     question: "How is least squares related to linear regression?",
//     answer: "Linear regression is least squares in matrix form. The design matrix X holds predictor values, and the normal equations XᵀXβ̂ = Xᵀy produce the regression coefficients. The hat matrix P = X(XᵀX)⁻¹Xᵀ projects y onto the column space of X, and R² measures how much of y the projection captures.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Least Squares",
//     "description": "Least-squares approximation in linear algebra: normal equations, projection interpretation, line and curve fitting, pseudoinverse, QR method, and connection to linear regression.",
//     "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/least-squares",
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
//       "name": "Least Squares"
//     },
//     "teaches": [
//       "Least-squares problem for overdetermined systems",
//       "Geometric interpretation as orthogonal projection",
//       "Normal equations AᵀAx̂ = Aᵀb",
//       "Line and curve fitting via least squares",
//       "Projection matrix and pseudoinverse",
//       "QR decomposition for numerical least squares",
//       "Connection to linear regression and R²"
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
//         "name": "Least Squares",
//         "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/least-squares"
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
//   //       title: "Least Squares | Learn Math Class",
//   //       description: "Metadescription",
//   //       keywords: keyWords.join(", "),
//   //       url: "/linear-algebra/orthogonality/least-squares",
//   //        name: "name"
//   //     },
        
//   //      }
//   //   }

//   return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj5Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Least Squares: Normal Equations & Regression | Learn Math Class",
//       description: "Least-squares approximation in linear algebra: normal equations, projection interpretation, line and curve fitting, pseudoinverse, QR method, and connection to linear regression.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/orthogonality/least-squares",
//       name: "Least Squares"
//     },
//   }
// }
//    }

// // export default function LeastSquaresPage({seoData,sectionsContent , introContent}) {
// export default function LeastSquaresPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj5Table,
//   obj9Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Least Squares</h1>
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


// tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj9 aggregation, obj11 summary capstone)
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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import leastSquaresDiagrams from '@/app/components/linear-algebra copy/matrix/leastSquaresDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laOrthoNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-orthogonality'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Least squares finds the best approximate solution when Ax = b has no exact one. The page explains the geometric picture as a projection, derives the normal equations, fits a line and a parabola, and computes the same answer with the projection matrix, the pseudoinverse and QR, ending with regression as least squares.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="12" y1="48" x2="70" y2="16" stroke="#854F0B" stroke-width="1.4" stroke-linecap="round"/><line x1="14.0" y1="53.28103153058742" x2="14.0" y2="46.89655172413793" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="14.0" cy="53.28103153058742" r="2" fill="#185FA5"/><line x1="20.5" y1="49.5799296464171" x2="20.5" y2="43.310344827586206" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="20.5" cy="49.5799296464171" r="2" fill="#185FA5"/><line x1="27.0" y1="33.51585707920981" x2="27.0" y2="39.724137931034484" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="27.0" cy="33.51585707920981" r="2" fill="#185FA5"/><line x1="33.5" y1="30.326138966707664" x2="33.5" y2="36.13793103448276" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="33.5" cy="30.326138966707664" r="2" fill="#185FA5"/><line x1="40.0" y1="37.248708431743324" x2="40.0" y2="32.55172413793103" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="40.0" cy="37.248708431743324" r="2" fill="#185FA5"/><line x1="46.5" y1="32.26909708833864" x2="46.5" y2="28.96551724137931" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="46.5" cy="32.26909708833864" r="2" fill="#185FA5"/><line x1="53.0" y1="27.755535964990678" x2="53.0" y2="25.379310344827587" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="53.0" cy="27.755535964990678" r="2" fill="#185FA5"/><line x1="59.5" y1="19.10701385452388" x2="59.5" y2="21.79310344827586" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="59.5" cy="19.10701385452388" r="2" fill="#185FA5"/><line x1="66.0" y1="19.69011487122261" x2="66.0" y2="18.20689655172414" stroke="#9DB8D6" stroke-width="0.8" stroke-linecap="round"/><circle cx="66.0" cy="19.69011487122261" r="2" fill="#185FA5"/><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle">best fit line</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Regression as Least Squares"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Linear-algebra object","features":[{"id":"c1","name":"Statistics / regression name","type":"text"},{"id":"c2","name":"Symbol and role","type":"text"}],"items":[{"id":"r1","name":"Coefficient matrix","values":{"c1":"design matrix / predictor matrix","c2":"X — rows = observations, columns = features (with an intercept column of 1s)"}},{"id":"r2","name":"Vector of unknowns","values":{"c1":"coefficient (parameter) vector","c2":"β — parameters to be estimated"}},{"id":"r3","name":"Right-hand side","values":{"c1":"response vector","c2":"y — observed outcomes"}},{"id":"r4","name":"Least-squares solution","values":{"c1":"estimated coefficients","c2":"β̂ = (XᵀX)⁻¹ Xᵀ y"}},{"id":"r5","name":"[Projection](!/linear-algebra/orthogonality/projections) matrix P","values":{"c1":"hat matrix","c2":"P = X(XᵀX)⁻¹Xᵀ — puts the \"hat\" on y"}},{"id":"r6","name":"Projection of b onto Col(A)","values":{"c1":"fitted values","c2":"ŷ = P y = X β̂"}},{"id":"r7","name":"Residual vector","values":{"c1":"residual (errors)","c2":"e = y − ŷ = (I − P) y"}},{"id":"r8","name":"Squared residual length","values":{"c1":"residual sum of squares (RSS)","c2":"‖e‖² = Σᵢ (yᵢ − ŷᵢ)²"}},{"id":"r9","name":"Fraction of length captured by projection (centered)","values":{"c1":"coefficient of determination","c2":"R² — fraction of variation in y explained by the model"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Worked Example: Fitting a Parabola"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Model","features":[{"id":"c1","name":"Number of parameters","type":"text"},{"id":"c2","name":"Row of the design matrix A","type":"text"},{"id":"c3","name":"Typical use","type":"text"}],"items":[{"id":"r1","name":"Line: y = c₀ + c₁ x","values":{"c1":"2","c2":"[ 1, xᵢ ]","c3":"linear trends in one variable"}},{"id":"r2","name":"Parabola: y = c₀ + c₁ x + c₂ x²","values":{"c1":"3","c2":"[ 1, xᵢ, xᵢ² ]","c3":"smooth one-variable curves with curvature"}},{"id":"r3","name":"Polynomial of degree k","values":{"c1":"k + 1","c2":"[ 1, xᵢ, xᵢ², …, xᵢᵏ ]","c3":"higher-order curve fitting; flexible but prone to overfit"}},{"id":"r4","name":"Generic linear model: y = Σⱼ cⱼ fⱼ(x)","values":{"c1":"k + 1","c2":"[ f₀(xᵢ), f₁(xᵢ), …, fₖ(xᵢ) ]","c3":"arbitrary basis functions (sinusoids, exponentials, splines)"}},{"id":"r5","name":"Multiple linear regression: y = β₀ + Σⱼ βⱼ xⱼ","values":{"c1":"k + 1","c2":"[ 1, x$_{1,i}$, x$_{2,i}$, …, x$_{k,i}$ ]","c3":"several predictors per observation"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a least-squares problem", href: "/linear-algebra/orthogonality/methods/least-squares", desc: "When $A\\mathbf{x} = \\mathbf{b}$ has no solution, solve the normal equations for the closest fit.", level: "composite", here: "#3" },
      { skill: "Fit a line or curve to data", href: "/linear-algebra/orthogonality/methods/least-squares-fitting", desc: "Turn data points into an overdetermined system, solve the normal equations, read off the best-fit model.", level: "applied", here: "#9" },
    ] },
    { title: "More orthogonality methods", items: [
      { skill: "Find an orthogonal projection", href: "/linear-algebra/orthogonality/methods/orthogonal-projection", desc: "Project a vector onto a line, a plane or a subspace; split it into a part inside and a part perpendicular.", level: "composite" },
      { skill: "Apply the Gram-Schmidt process", href: "/linear-algebra/orthogonality/methods/gram-schmidt", desc: "Turn any basis into an orthogonal one: subtract projections one vector at a time, then normalize.", level: "composite" },
    ] },
    { title: "Decomposition methods", items: [
      { skill: "Find the QR decomposition", href: "/linear-algebra/decompositions/methods/qr-decomposition", desc: "Run Gram-Schmidt on the columns: the orthonormal vectors form Q, the coefficients form R.", level: "composite" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/orthogonality/methods", label: "All orthogonality methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/orthogonality/least-squares')
const keyWords = [
  "least squares",
  "least squares solution",
  "normal equations",
  "least squares regression",
  "ATA x = ATb",
  "overdetermined system",
  "least squares line fitting",
  "projection least squares",
  "pseudoinverse matrix",
  "QR least squares",
  "linear regression matrix",
  "sum of squared residuals",
  "best fit line",
  "least squares approximation",
  "hat matrix projection"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj5 — aggregation: linear models that all fit into the same least-squares framework
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Model</th>
      <th style="${tableHeaders.aggregation}">Number of parameters</th>
      <th style="${tableHeaders.aggregation}">Row of the design matrix A</th>
      <th style="${tableHeaders.aggregation}">Typical use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line: y = c<sub>0</sub> + c<sub>1</sub> x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub> ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear trends in one variable</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parabola: y = c<sub>0</sub> + c<sub>1</sub> x + c<sub>2</sub> x²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub>, x<sub>i</sub>² ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smooth one-variable curves with curvature</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial of degree k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k + 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ 1, x<sub>i</sub>, x<sub>i</sub>², …, x<sub>i</sub><sup>k</sup> ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">higher-order curve fitting; flexible but prone to overfit</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Generic linear model: y = Σ<sub>j</sub> c<sub>j</sub> f<sub>j</sub>(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k + 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ f<sub>0</sub>(x<sub>i</sub>), f<sub>1</sub>(x<sub>i</sub>), …, f<sub>k</sub>(x<sub>i</sub>) ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arbitrary basis functions (sinusoids, exponentials, splines)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiple linear regression: y = β<sub>0</sub> + Σ<sub>j</sub> β<sub>j</sub> x<sub>j</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">k + 1</td>
      <td style="padding: 12px 15px; color: #34495e;">[ 1, x<sub>1,i</sub>, x<sub>2,i</sub>, …, x<sub>k,i</sub> ]</td>
      <td style="padding: 12px 15px; color: #34495e;">several predictors per observation</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation / translation: linear algebra ↔ statistics terminology
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Linear-algebra object</th>
      <th style="${tableHeaders.aggregation}">Statistics / regression name</th>
      <th style="${tableHeaders.aggregation}">Symbol and role</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">design matrix / predictor matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X — rows = observations, columns = features (with an intercept column of 1s)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector of unknowns</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficient (parameter) vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">β — parameters to be estimated</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-hand side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">response vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y — observed outcomes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Least-squares solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">estimated coefficients</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">β̂ = (XᵀX)⁻¹ Xᵀ y</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">Projection</a> matrix P</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hat matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P = X(XᵀX)⁻¹Xᵀ — puts the &quot;hat&quot; on y</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection of b onto Col(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fitted values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ŷ = P y = X β̂</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Residual vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">residual (errors)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e = y − ŷ = (I − P) y</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squared residual length</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">residual sum of squares (RSS)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖e‖² = Σᵢ (y<sub>i</sub> − ŷ<sub>i</sub>)²</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Fraction of length captured by projection (centered)</td>
      <td style="padding: 12px 15px; color: #34495e;">coefficient of determination</td>
      <td style="padding: 12px 15px; color: #34495e;">R² — fraction of variation in y explained by the model</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: methods for computing the least-squares solution
// obj11 — four routes to the same x̂, ordered by what they do to the conditioning
const leastSquaresMethods = {
  kicker: 'Orthogonality \u00B7 least squares',
  title: 'Four ways to compute the same solution',
  tallyLabel: 'methods',
  intro: 'All four minimise $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ and return the same $\\hat{\\mathbf{x}}$ in exact arithmetic. In floating point they do not, and the difference is entirely about whether the method forms $A^{\\mathsf{T}}A$ or avoids it.',
  footnote: 'Forming $A^{\\mathsf{T}}A$ squares the condition number \u2014 a matrix with $\\kappa = 10^4$ becomes $10^8$, and roughly half the available digits are lost before the solve begins. Every method below except the first is a way of not doing that, which is why the textbook derivation and the library implementation take different routes to the same answer.',
  groups: [
    {
      heading: 'Forms $A^{\\mathsf{T}}A$ \u2014 correct, fragile',
      identities: [
        {
          name: 'Normal equations',
          anchor: '#3',
          formula: '$A^{\\mathsf{T}}A\\hat{\\mathbf{x}} = A^{\\mathsf{T}}\\mathbf{b}$',
          condition: '$\\sim mn^2 + n^3/3$; needs full column rank',
          strict: true,
          note: 'The derivation everyone learns and the computation nobody should run. Setting the gradient to zero gives these equations directly, and $A^{\\mathsf{T}}A$ is symmetric positive definite so [Cholesky](!/linear-algebra/decompositions/cholesky) solves it \u2014 but the squared condition number means the answer can lose half its digits before Cholesky begins.',
        },
      ],
    },
    {
      heading: 'Avoids it \u2014 the practical routes',
      identities: [
        {
          name: 'QR factorization',
          anchor: '#8',
          formula: '$R\\hat{\\mathbf{x}} = Q^{\\mathsf{T}}\\mathbf{b}$',
          condition: '$\\sim 2mn^2$ via Householder',
          key: true,
          note: 'Factor $A = QR$, multiply through by $Q^{\\mathsf{T}}$, and back-substitute on the triangular system. $Q$ is orthogonal so it preserves lengths and therefore the condition number \u2014 the workhorse in every numerical library, and the reason [QR](!/linear-algebra/decompositions/qr) is taught alongside least squares.',
        },
        {
          name: 'Pseudoinverse via SVD',
          anchor: '#7',
          formula: '$\\hat{\\mathbf{x}} = V\\Sigma^{+}U^{\\mathsf{T}}\\mathbf{b}$',
          condition: 'no rank condition at all',
          key: true,
          note: 'The only method that works when $A$ is rank-deficient, where the others have no unique solution to find. Among the infinitely many minimisers it returns the one of smallest norm \u2014 a choice made deliberately rather than by accident of the algorithm. Costs more than QR and is worth it when the rank is in doubt.',
        },
        {
          name: 'Iterative methods',
          anchor: '#3',
          formula: 'Krylov iteration on $A^{\\mathsf{T}}A\\hat{\\mathbf{x}} = A^{\\mathsf{T}}\\mathbf{b}$',
          condition: 'one matrix\u2013vector product per step',
          note: 'Never forms $A^{\\mathsf{T}}A$ explicitly \u2014 only its action on a vector, which costs two multiplications by $A$. The right choice when $A$ is large and sparse and a factorization would destroy the sparsity. Convergence depends on conditioning, so preconditioning is part of the method rather than an optimisation.',
        },
      ],
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `The Problem`,
//     content: `The [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ may have no solution — $\\mathbf{b}$ may not lie in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$. This is typical when the system is overdetermined: more equations than unknowns, with the equations imposing contradictory constraints.

// When no exact solution exists, the goal shifts from solving $A\\mathbf{x} = \\mathbf{b}$ to minimizing the error:

// $$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|^2$$

// The quantity $\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = \\sum_i (A\\mathbf{x} - \\mathbf{b})_i^2$ is the sum of squared residuals. The vector $\\hat{\\mathbf{x}}$ that minimizes this sum is the least-squares solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Geometric Interpretation`,
//     content: `The set of all vectors $A\\mathbf{x}$ as $\\mathbf{x}$ ranges over $\\mathbb{R}^n$ is the column space of $A$. Minimizing $\\|A\\mathbf{x} - \\mathbf{b}\\|$ means finding the point in the column space closest to $\\mathbf{b}$. That closest point is the [orthogonal projection](!/linear-algebra/orthogonality/projections) $\\hat{\\mathbf{b}} = \\text{proj}_{\\text{Col}(A)}\\mathbf{b}$.

// The least-squares solution $\\hat{\\mathbf{x}}$ satisfies $A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}}$ — it produces the projection, not the original $\\mathbf{b}$. The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the component of $\\mathbf{b}$ [orthogonal](!/linear-algebra/orthogonality) to the column space. It lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$.

// The orthogonality condition $A^T\\mathbf{r} = \\mathbf{0}$ — the residual is perpendicular to every column of $A$ — is the geometric content of the least-squares solution. It is this condition that leads to the normal equations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Normal Equations`,
//     content: `The orthogonality condition $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$ rearranges to

// $$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$$

// These are the normal equations. They form a square $n \\times n$ system regardless of the shape of $A$.

// The [matrix](!/linear-algebra/matrix) $A^TA$ is always [symmetric](!/linear-algebra/matrix/types) and positive semi-definite. When $A$ has full column rank (the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)), $A^TA$ is positive definite and [invertible](!/linear-algebra/matrix/inverse), giving a unique least-squares solution:

// $$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$$

// When $A$ does not have full column rank, $A^TA$ is singular and the normal equations have infinitely many solutions. All produce the same projection $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$, but the $\\hat{\\mathbf{x}}$ vectors differ. The minimum-norm solution — the one with smallest $\\|\\hat{\\mathbf{x}}\\|$ — is selected by the pseudoinverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Worked Example: Fitting a Line`,
//     content: `Fit a line $y = c_0 + c_1 x$ to the data points $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// The model $y_i = c_0 + c_1 x_i$ for each data point gives the system $A\\mathbf{c} = \\mathbf{y}$ with

// $$A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\\\ 1 & 4 \\end{pmatrix}, \\quad \\mathbf{y} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\\\ 7 \\end{pmatrix}$$

// Four equations in two unknowns — overdetermined. The normal equations:

// $$A^TA = \\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix}, \\quad A^T\\mathbf{y} = \\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix}$$

// Solving: $\\det(A^TA) = 120 - 100 = 20$. $(A^TA)^{-1} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}$.

// $$\\hat{\\mathbf{c}} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}\\begin{pmatrix} 18 \\\\ 53 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 540 - 530 \\\\ -180 + 212 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 10 \\\\ 32 \\end{pmatrix} = \\begin{pmatrix} 0.5 \\\\ 1.6 \\end{pmatrix}$$

// The best-fit line is $y = 0.5 + 1.6x$. The residuals are $2 - 2.1 = -0.1$, $3 - 3.7 = -0.7$, $6 - 5.3 = 0.7$, $7 - 6.9 = 0.1$. Their sum of squares $0.01 + 0.49 + 0.49 + 0.01 = 1.0$ is the minimum achievable error for any line through these data.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Worked Example: Fitting a Parabola`,
//     content: `Fit a parabola $y = c_0 + c_1 x + c_2 x^2$ to the same data $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

// The design matrix gains a third column:

// $$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\\\ 1 & 4 & 16 \\end{pmatrix}$$

// The normal equations $A^TA\\hat{\\mathbf{c}} = A^T\\mathbf{y}$ now form a $3 \\times 3$ system. The machinery is identical — only the model matrix changes. A higher-degree model provides a closer fit (the residual sum of squares cannot increase when the model gains flexibility), but it also risks fitting noise rather than signal.

// The framework generalizes to any linear model: $y = c_0 f_0(x) + c_1 f_1(x) + \\cdots + c_k f_k(x)$ where the functions $f_i$ are chosen in advance. Each choice produces a different design matrix $A$, and the normal equations produce the best coefficients in the least-squares sense.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Projection Matrix`,
//     content: `The [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space is $\\hat{\\mathbf{b}} = P\\mathbf{b}$ where

// $$P = A(A^TA)^{-1}A^T$$

// When the columns of $A$ are [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) ($A = Q$ with $Q^TQ = I$), this simplifies to $P = QQ^T$.

// The projection matrix is [symmetric](!/linear-algebra/matrix/types) ($P^T = P$) and [idempotent](!/linear-algebra/matrix/types) ($P^2 = P$). The complementary matrix $I - P$ projects onto the orthogonal complement $\\text{Col}(A)^\\perp$ and extracts the residual: $\\mathbf{r} = (I - P)\\mathbf{b}$.

// The minimum squared error is

// $$\\|\\mathbf{r}\\|^2 = \\|(I - P)\\mathbf{b}\\|^2 = \\|\\mathbf{b}\\|^2 - \\|P\\mathbf{b}\\|^2$$

// by the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product), since $P\\mathbf{b}$ and $(I - P)\\mathbf{b}$ are orthogonal.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Pseudoinverse`,
//     content: `The matrix $A^+ = (A^TA)^{-1}A^T$ (when $A$ has full column rank) is called the left pseudoinverse of $A$. The least-squares solution is $\\hat{\\mathbf{x}} = A^+\\mathbf{b}$.

// The pseudoinverse satisfies $A^+A = I_n$ (it is a left inverse of $A$), but $AA^+ \\neq I_m$ in general — the product $AA^+$ equals the projection matrix $P$.

// When $A$ does not have full column rank, the Moore-Penrose pseudoinverse $A^+$ is defined through the [singular value decomposition](!/linear-algebra/decompositions/svd): if $A = U\\Sigma V^T$, then $A^+ = V\\Sigma^+ U^T$, where $\\Sigma^+$ inverts the nonzero singular values and transposes the shape. The Moore-Penrose pseudoinverse gives the minimum-norm least-squares solution — the $\\hat{\\mathbf{x}}$ of smallest length among all minimizers of $\\|A\\mathbf{x} - \\mathbf{b}\\|$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Least Squares via QR`,
//     content: `The [QR decomposition](!/linear-algebra/orthogonality/gram-schmidt) $A = QR$ provides a numerically superior method for solving the normal equations.

// Substituting $A = QR$ into $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ gives $R^TQ^TQR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Since $Q^TQ = I$, this simplifies to $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Multiplying both sides by $(R^T)^{-1}$:

// $$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$

// The right-hand side $Q^T\\mathbf{b}$ is a vector of $n$ dot products. The left-hand side is an upper [triangular](!/linear-algebra/matrix/types) system, solved by back substitution.

// The critical advantage is numerical. Forming $A^TA$ explicitly squares the [condition number](!/linear-algebra/matrix/rank) of $A$, amplifying rounding errors. The QR approach works with $Q$ and $R$ directly, preserving the original conditioning. This is why QR-based least squares is the standard algorithm in numerical software, from MATLAB to Python's NumPy.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Regression as Least Squares`,
//     content: `The entire framework of linear regression is a least-squares problem in matrix form.

// Simple linear regression fits $y = \\beta_0 + \\beta_1 x + \\epsilon$ to data $(x_i, y_i)$. The design matrix has a column of ones and a column of $x_i$ values. The normal equations produce the slope $\\hat{\\beta}_1$ and intercept $\\hat{\\beta}_0$ that minimize $\\sum(y_i - \\beta_0 - \\beta_1 x_i)^2$.

// Multiple linear regression fits $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\epsilon}$ where $X$ is the design matrix with rows for observations and columns for predictors. The normal equations $X^TX\\hat{\\boldsymbol{\\beta}} = X^T\\mathbf{y}$ give the coefficient estimates.

// The projection matrix $P = X(X^TX)^{-1}X^T$ is called the hat matrix in statistics because it puts the "hat" on $\\mathbf{y}$: $\\hat{\\mathbf{y}} = P\\mathbf{y}$. The residual vector $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (I - P)\\mathbf{y}$ is the component of $\\mathbf{y}$ orthogonal to the column space of $X$, and $\\|\\mathbf{e}\\|^2$ is the residual sum of squares.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `The Minimum Error`,
//     content: `The least-squares error $\\|\\mathbf{r}\\| = \\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|$ is the distance from $\\mathbf{b}$ to the column space of $A$. It is the length of the [orthogonal](!/linear-algebra/orthogonality) component of $\\mathbf{b}$ with respect to $\\text{Col}(A)$.

// By the Pythagorean theorem, since $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$ and $\\mathbf{r} = \\mathbf{b} - \\hat{\\mathbf{b}}$ are perpendicular:

// $$\\|\\mathbf{b}\\|^2 = \\|\\hat{\\mathbf{b}}\\|^2 + \\|\\mathbf{r}\\|^2$$

// The error is what remains after the projection accounts for as much of $\\mathbf{b}$ as possible. The ratio $\\|\\hat{\\mathbf{b}}\\|^2 / \\|\\mathbf{b}\\|^2$ (computed with centered data in regression) is the coefficient of determination $R^2$ — the fraction of the total variation explained by the model. An $R^2$ close to $1$ means the column space captures nearly all of $\\mathbf{b}$; close to $0$ means the model explains little.

// The error is zero if and only if $\\mathbf{b} \\in \\text{Col}(A)$ — if and only if the original system $A\\mathbf{x} = \\mathbf{b}$ has an exact solution. In that case, the least-squares solution is the exact solution, and the two problems coincide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Methods for Computing the Least-Squares Solution`,
//     content: `The least-squares solution x̂ can be computed by several distinct routes, each with its own cost and numerical-stability profile. The table below collects the main methods alongside their formulas, operation counts, and stability characteristics, providing a single reference for choosing among them.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// formulas-injected: v1 | 2026-06-16 | 3 callouts (obj3 normal_equations + least_squares_solution direct, obj8 least_squares_via_qr direct)

// Concept introduction (section 1, "The Problem") — template C, failure
// first. Running instance: the points (0, 1), (1, 2), (2, 2) and the line
// y = c + mx; no line fits all three, the least-squares line is
// y = 7/6 + x/2 with sum of squares 1/6. Old obj1 text is kept in
// sectionsContent.obj1, unused; its fact aside, formula box, four passages
// and the noExactSolution demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMissTable = ciTableOpen(['line', 'misses at x = 0, 1, 2', 'sum of squared misses']) +
  ciRow(['y = 1 + x (through the first two)', '0, 0, 1', '1']) +
  ciRow(['y = 2 (through the last two)', '1, 0, 0', '1'], { shade: true }) +
  ciRow(['y = 1 + x/2', '0, 1/2, 0', '1/4']) +
  ciRow(['y = 7/6 + x/2', '1/6, 1/3, 1/6', '1/6 — the smallest'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Problem`,
    content: `

The [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ may have no solution — $\\mathbf{b}$ may not lie in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$. This is typical when the system is overdetermined: more equations than unknowns, with the equations imposing contradictory constraints.

Overdetermined systems are the normal situation whenever something is measured. An orbit around the Sun is fixed by six numbers, but astronomers record far more than six positions, and each one carries a small measurement error. The equations then disagree slightly with one another, and no single orbit satisfies all of them exactly.

When no exact solution exists, the goal shifts from solving $A\\mathbf{x} = \\mathbf{b}$ to minimizing the error:

@academic[formula_callout:The Problem
$$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|^2$$]@

The quantity $\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = \\sum_i (A\\mathbf{x} - \\mathbf{b})_i^2$ is the sum of squared residuals. The vector $\\hat{\\mathbf{x}}$ that minimizes this sum is [the least-squares solution](https://calculatematrix.com/linear-systems/least-squares-solver#about).`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Least Squares Notation`,
    lead: `A hat that marks a best guess rather than a solution, a named equation whose name means "perpendicular" and not "usual", and a superscript plus that stands in for an inverse the matrix does not have. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The estimate hat $\\hat{\\mathbf{x}}$, $\\operatorname{proj}_W$ and the projection matrix $P$ come from [projection notation](!/linear-algebra/orthogonality/projections#notation); $\\|\\cdot\\|$ from [norm notation](!/linear-algebra/vectors/magnitude#notation); $A^{T}$ and $A^{-1}$ from [matrix operation](!/linear-algebra/matrix/operations#notation) and [inverse notation](!/linear-algebra/matrix/inverse#notation); $A = QR$ from [Gram-Schmidt notation](!/linear-algebra/orthogonality/gram-schmidt#notation); $\\operatorname{Col}$ from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation).`,
    entries: [
      {
        id: 'minimiser-not-solution',
        tex: `$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|$`,
        read: `x-hat is the x that minimises the residual length`,
        means: `The hat announces that this is a **best available** answer, not a solution: when $A\\mathbf{x} = \\mathbf{b}$ has no solution, $\\hat{\\mathbf{x}}$ is what replaces it. The [arg min](!/probability/mode#11) is doing the same job it does elsewhere — returning the input that minimises, not the minimum itself.`,
        cases: `Squaring is a notational convenience, not a change of problem: $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ has the same minimiser as $\\|A\\mathbf{x} - \\mathbf{b}\\|$ because squaring is increasing on non-negative numbers — and the square is what makes the derivative tractable, which is where the method's name comes from.`,
        confusedWith: `An exact solution. $A\\hat{\\mathbf{x}} = \\mathbf{b}$ is generally **false** — that is the entire premise — so writing $\\hat{\\mathbf{x}}$ without the hat quietly asserts something the setup denies.`,
      },
      {
        id: 'normal-equations',
        tex: `$A^{T}A\\hat{\\mathbf{x}} = A^{T}\\mathbf{b}$`,
        read: `the normal equations`,
        means: `A named system, and the name is geometric: **"normal" here means perpendicular**, recording that the residual is orthogonal to the column space — the condition **The Normal Equations** below derives. Multiplying through by $A^{T}$ is what converts an unsolvable system into a solvable one.`,
        cases: `When $A^{T}A$ is invertible the equations close into $\\hat{\\mathbf{x}} = (A^{T}A)^{-1}A^{T}\\mathbf{b}$; that inverse exists exactly when $A$ has independent columns, so the formula silently assumes full column [rank](!/linear-algebra/matrix/rank#notation) and should not be written otherwise.`,
        confusedWith: `"Normal" as ordinary, or as the normal distribution. Neither is meant — the word points at the right angle in the geometry, and the collision with the statistical sense is pure accident of vocabulary, not a shared idea.`,
      },
      {
        id: 'pseudoinverse',
        tex: `$A^{+}$`,
        read: `A-plus — the pseudoinverse of A`,
        means: `The plus superscript joins the corner census as a **stand-in for an inverse that does not exist**: $\\hat{\\mathbf{x}} = A^{+}\\mathbf{b}$ mirrors $\\mathbf{x} = A^{-1}\\mathbf{b}$ in shape, and the changed symbol is the only warning that $A$ may be non-square or singular. Its construction belongs to [SVD notation](!/linear-algebra/decompositions/svd#notation).`,
        alsoWritten: `$A^{\\dagger}$ — the dagger — is equally standard and dominant in physics and numerical texts; both spellings mean the Moore–Penrose pseudoinverse, and the choice is house style rather than a difference in object.`,
        confusedWith: `The superscript $+$ of set theory and elsewhere. Here it neither adds nor denotes a positive part; the corner is a **label**, the same grammar as $A^{T}$ and $A^{-1}$, and only its position identifies the job.`,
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

  obj2: {
    title: `The Geometric Interpretation`,
    content: `The set of all vectors $A\\mathbf{x}$ as $\\mathbf{x}$ ranges over $\\mathbb{R}^n$ is the column space of $A$. Minimizing $\\|A\\mathbf{x} - \\mathbf{b}\\|$ means [finding the point in the column space closest](https://linearalgebranotes.com/orthogonality/orthogonal-projection#rule-closest) to $\\mathbf{b}$. That closest point is the [orthogonal projection](!/linear-algebra/orthogonality/projections) $\\hat{\\mathbf{b}} = \\text{proj}_{\\text{Col}(A)}\\mathbf{b}$.

The least-squares solution $\\hat{\\mathbf{x}}$ satisfies $A\\hat{\\mathbf{x}} = \\hat{\\mathbf{b}}$ — it produces the projection, not the original $\\mathbf{b}$. The residual $\\mathbf{r} = \\mathbf{b} - A\\hat{\\mathbf{x}} = \\mathbf{b} - \\hat{\\mathbf{b}}$ is the component of $\\mathbf{b}$ [orthogonal](!/linear-algebra/orthogonality) to the column space. It lies in $\\text{Col}(A)^\\perp = \\text{Null}(A^T)$.

The orthogonality condition $A^T\\mathbf{r} = \\mathbf{0}$ — the residual is perpendicular to every column of $A$ — is the geometric content of the least-squares solution. It is this condition that [leads to the normal equations](https://linearalgebranotes.com/orthogonality/normal-equations#rule-normal).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Normal Equations`,
    content: `The orthogonality condition $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$ rearranges to

@academic[formula_callout:normal_equations|Normal Equations|$$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$$]@
@academic[formulas_link:/linear-algebra/formulas#normal_equations]@

These are the normal equations. They form a square $n \\times n$ system regardless of the shape of $A$.

The [matrix](!/linear-algebra/matrix) $A^TA$ is always [symmetric](!/linear-algebra/matrix/types) and positive semi-definite. See [why this product is symmetric](!/linear-algebra/matrix/types#ata-symmetric).

When $A$ has full column rank (the columns are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)), $A^TA$ is positive definite and [invertible](!/linear-algebra/matrix/inverse), giving [a unique least-squares solution](https://linearalgebranotes.com/orthogonality/least-squares#rule-unique):

@academic[formula_callout:least_squares_solution|Least Squares Solution|$$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$$]@
@academic[formulas_link:/linear-algebra/formulas#least-squares_solution]@

@academic[pitfall,aside:true,width:35%:Splitting the inverse into two factors
Writing $(A^TA)^{-1} = A^{-1}(A^T)^{-1}$ collapses the formula to $\\hat{\\mathbf{x}} = A^{-1}\\mathbf{b}$, but the $4 \\times 2$ matrix $A$ of the line fit below has no inverse. Only the square matrix $A^TA$, there $\\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix}$, is inverted, as one matrix.
[Read more](!#pitfall-splitting-the-inverse-into-two-factors)]@

The formula is read from right to left. The vector $A^T\\mathbf{b}$ collects the dot products of $\\mathbf{b}$ with the columns of $A$, the matrix $A^TA$ collects the dot products of the columns with each other, and the inverse of $A^TA$ turns the first into the coefficients. For the line fit below, $A$ is $4 \\times 2$, so both pieces are small: a $2 \\times 2$ matrix and a vector of length $2$.

When $A$ does not have full column rank, $A^TA$ is singular and [the normal equations have infinitely many solutions](https://linearalgebranotes.com/orthogonality/normal-equations#rule-solvable). All produce the same projection $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$, but the $\\hat{\\mathbf{x}}$ vectors differ. The minimum-norm solution — the one with smallest $\\|\\hat{\\mathbf{x}}\\|$ — is [selected by the pseudoinverse](https://calculatematrix.com/matrix-calculators/pseudo-inverse#about).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Worked Example: Fitting a Line`,
    content: `Fit a line $y = c_0 + c_1 x$ to the data points $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

The model $y_i = c_0 + c_1 x_i$ for each data point gives the system $A\\mathbf{c} = \\mathbf{y}$ with

@academic[formula_callout:Worked Example: Fitting a Line
$$A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\\\ 1 & 4 \\end{pmatrix}, \\quad \\mathbf{y} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\\\ 7 \\end{pmatrix}$$]@

Four equations in two unknowns — overdetermined. The normal equations:

@academic[formula_callout:Worked Example: Fitting a Line
$$A^TA = \\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix}, \\quad A^T\\mathbf{y} = \\begin{pmatrix} 18 \\\\ 54 \\end{pmatrix}$$]@

Solving: $\\det(A^TA) = 120 - 100 = 20$. $(A^TA)^{-1} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}$.

@academic[formula_callout:Worked Example: Fitting a Line
$$\\hat{\\mathbf{c}} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}\\begin{pmatrix} 18 \\\\ 54 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 540 - 540 \\\\ -180 + 216 \\end{pmatrix} = \\frac{1}{20}\\begin{pmatrix} 0 \\\\ 36 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 1.8 \\end{pmatrix}$$]@

The best-fit line is $y = 1.8x$ (the intercept comes out $0$). The residuals are $2 - 1.8 = 0.2$, $3 - 3.6 = -0.6$, $6 - 5.4 = 0.6$, $7 - 7.2 = -0.2$. Their sum of squares $0.04 + 0.36 + 0.36 + 0.04 = 0.8$ is the minimum achievable error for any line through these data.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Worked Example: Fitting a Parabola`,
    content: `Fit a parabola $y = c_0 + c_1 x + c_2 x^2$ to the same data $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$.

The design matrix gains a third column:

@academic[formula_callout:Worked Example: Fitting a Parabola
$$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\\\ 1 & 4 & 16 \\end{pmatrix}$$]@



The normal equations $A^TA\\hat{\\mathbf{c}} = A^T\\mathbf{y}$ now form a $3 \\times 3$ system. The machinery is identical — only the model matrix changes. A higher-degree model provides a fit at least as close (the residual sum of squares cannot increase when the model gains flexibility), but it also risks fitting noise rather than signal.

The framework generalizes to any linear model: $y = c_0 f_0(x) + c_1 f_1(x) + \\cdots + c_k f_k(x)$ where the functions $f_i$ are chosen in advance. Each choice produces a different design matrix $A$, and the normal equations produce the best coefficients in the least-squares sense.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Projection Matrix`,
    content: `The [projection](!/linear-algebra/orthogonality/projections) of $\\mathbf{b}$ onto the column space is $\\hat{\\mathbf{b}} = P\\mathbf{b}$ where

@academic[formula_callout:The Projection Matrix
$$P = A(A^TA)^{-1}A^T$$]@

When the columns of $A$ are [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) ($A = Q$ with $Q^TQ = I$), [this simplifies to](https://linearalgebranotes.com/maps/projection-matrix#rule-orthonormal) $P = QQ^T$.

@academic[pitfall,aside:true,width:35%:Swapping the order of the two factors
Writing $P = Q^TQ$ gives $I_n$, which is $n \\times n$ and for $m > n$ cannot even multiply $\\mathbf{b} \\in \\mathbb{R}^m$. For $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, $Q^TQ = 1$, while the projection is $P = QQ^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$.
[Read more](!#pitfall-swapping-the-order-of-the-two-factors)]@

With orthonormal columns the middle factor $A^TA = Q^TQ$ drops out of the formula, and no inverse is left to compute. The projection becomes $P\\mathbf{b} = Q(Q^T\\mathbf{b})$: the entries of $Q^T\\mathbf{b}$ are the dot products of $\\mathbf{b}$ with the columns of $Q$, and $Q$ uses them as weights on those same columns.

The projection matrix is [symmetric](!/linear-algebra/matrix/types) ($P^T = P$) and [idempotent](!/linear-algebra/matrix/types) ($P^2 = P$). See [properties of the projection matrix](!/linear-algebra/orthogonality/projections#projection-matrix-properties).

[The complementary matrix](https://linearalgebranotes.com/maps/projection-matrix#rule-complement) $I - P$ projects onto the orthogonal complement $\\text{Col}(A)^\\perp$ and extracts the residual: $\\mathbf{r} = (I - P)\\mathbf{b}$.

The minimum squared error is

@academic[formula_callout:The Projection Matrix
$$\\|\\mathbf{r}\\|^2 = \\|(I - P)\\mathbf{b}\\|^2 = \\|\\mathbf{b}\\|^2 - \\|P\\mathbf{b}\\|^2$$]@

by the [Pythagorean theorem](!/linear-algebra/orthogonality/inner-product), since $P\\mathbf{b}$ and $(I - P)\\mathbf{b}$ are orthogonal.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Pseudoinverse`,
    content: `The matrix $A^+ = (A^TA)^{-1}A^T$ (when $A$ has full column rank) is called the left pseudoinverse of $A$. The least-squares solution is $\\hat{\\mathbf{x}} = A^+\\mathbf{b}$.

The pseudoinverse satisfies $A^+A = I_n$ (it is a left inverse of $A$), but $AA^+ \\neq I_m$ in general — the product $AA^+$ equals the projection matrix $P$.

When $A$ does not have full column rank, the Moore-Penrose pseudoinverse $A^+$ is defined through the [singular value decomposition](!/linear-algebra/decompositions/svd): if $A = U\\Sigma V^T$, then $A^+ = V\\Sigma^+ U^T$, where $\\Sigma^+$ inverts the nonzero singular values and transposes the shape.

The Moore-Penrose pseudoinverse gives the minimum-norm least-squares solution — the $\\hat{\\mathbf{x}}$ of smallest length among all minimizers of $\\|A\\mathbf{x} - \\mathbf{b}\\|$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Least Squares via QR`,
    content: `The [QR decomposition](!/linear-algebra/orthogonality/gram-schmidt) $A = QR$ provides a numerically superior method for solving the normal equations.

Substituting $A = QR$ into $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ gives $R^TQ^TQR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Since $Q^TQ = I$, this simplifies to $R^TR\\hat{\\mathbf{x}} = R^TQ^T\\mathbf{b}$. Multiplying both sides by $(R^T)^{-1}$:

@academic[formula_callout:least_squares_via_qr|Least Squares via QR|$$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$$]@
@academic[formulas_link:/linear-algebra/formulas#least-squares_via_qr]@

The right-hand side $Q^T\\mathbf{b}$ is a vector of $n$ dot products. The left-hand side is an upper [triangular](!/linear-algebra/matrix/types) system, solved by back substitution.

[The critical advantage is numerical](https://linearalgebranotes.com/matrices/qr-decomposition#rule-least-squares). Forming $A^TA$ explicitly squares the [condition number](!/linear-algebra/matrix/rank) of $A$, amplifying rounding errors. The QR approach works with $Q$ and $R$ directly, preserving the original conditioning. This is why QR-based least squares is the standard algorithm in numerical software, from MATLAB to Python&apos;s NumPy.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Regression as Least Squares`,
    content: `The entire framework of linear regression is a least-squares problem in matrix form.

Simple linear regression fits $y = \\beta_0 + \\beta_1 x + \\epsilon$ to data $(x_i, y_i)$. The design matrix has a column of ones and a column of $x_i$ values. The normal equations produce the slope $\\hat{\\beta}_1$ and intercept $\\hat{\\beta}_0$ that minimize $\\sum(y_i - \\beta_0 - \\beta_1 x_i)^2$.

@academic[pitfall,aside:true,width:35%:Leaving out the column of ones
Without the column of ones the model is $y = c_1x$, a line forced through the origin. For $(0, 1)$, $(1, 3)$, $(2, 5)$ the single column $(0, 1, 2)$ gives $5c_1 = 13$ and $y = 2.6x$, although the line $y = 1 + 2x$ passes through all three points.
[Read more](!#pitfall-leaving-out-the-column-of-ones)]@

Multiple linear regression fits $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\epsilon}$ where $X$ is the design matrix with rows for observations and columns for predictors. The normal equations $X^TX\\hat{\\boldsymbol{\\beta}} = X^T\\mathbf{y}$ give the coefficient estimates.

The projection matrix $P = X(X^TX)^{-1}X^T$ is called the hat matrix in statistics because it puts the &quot;hat&quot; on $\\mathbf{y}$: $\\hat{\\mathbf{y}} = P\\mathbf{y}$. The residual vector $\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (I - P)\\mathbf{y}$ is the component of $\\mathbf{y}$ orthogonal to the column space of $X$, and $\\|\\mathbf{e}\\|^2$ is the residual sum of squares.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `The Minimum Error`,
    content: `@academic[fact,id:least-squares-error-distance:The least-squares error is the distance from $\\mathbf{b}$ to the column space
The error looks like a by-product of a computation. It is a distance. $A\\hat{\\mathbf{x}}$ is the orthogonal projection of $\\mathbf{b}$ on the column space of $A$, the point of that space closest to $\\mathbf{b}$. The error is the length of the [orthogonal](!/linear-algebra/orthogonality) component of $\\mathbf{b}$ with respect to $\\text{Col}(A)$.
---
builton: Orthogonal complement | /linear-algebra/definitions#orthogonal_complement
summary: $\\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|$ is the shortest distance from $\\mathbf{b}$ to $\\operatorname{Col}(A)$.]@

By the Pythagorean theorem, since $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$ and $\\mathbf{r} = \\mathbf{b} - \\hat{\\mathbf{b}}$ are perpendicular:

@academic[formula_callout:The Minimum Error
$$\\|\\mathbf{b}\\|^2 = \\|\\hat{\\mathbf{b}}\\|^2 + \\|\\mathbf{r}\\|^2$$]@

The error is what remains after the projection accounts for as much of $\\mathbf{b}$ as possible. The ratio $\\|\\hat{\\mathbf{b}}\\|^2 / \\|\\mathbf{b}\\|^2$ (computed with centered data in regression) is [the coefficient of determination](https://calculatematrix.com/linear-systems/linear-regression#r-squared) $R^2$ — the fraction of the total variation explained by the model. An $R^2$ close to $1$ means the column space captures nearly all of $\\mathbf{b}$; close to $0$ means the model explains little.

The error is zero if and only if $\\mathbf{b} \\in \\text{Col}(A)$ — if and only if the original system $A\\mathbf{x} = \\mathbf{b}$ has an exact solution. In that case, the least-squares solution is the exact solution, and the two problems coincide.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Methods for Computing the Least-Squares Solution`,
    content: `The least-squares solution x̂ can be computed by several distinct routes, each with its own cost and numerical-stability profile. The table below collects the main methods alongside their formulas, operation counts, and stability characteristics, providing a single reference for choosing among them.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again when the least-squares formulas are applied by hand. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip changes the size of something in the least-squares formula. $(A^TA)^{-1}$ cannot be split, since $A$ is not square; the projection with orthonormal columns is $QQ^T$, an $m \\times m$ matrix; and a model with an intercept needs a column of ones. Checking the sizes of the matrices catches each slip.`,
    link: ``,
  },
}


const introContent = {
  title: `The Best Approximate Solution`,
  content: `When a linear system has no solution, the least-squares method finds the vector that comes closest — the one minimizing the squared distance between Ax and b. The answer is a projection: the least-squares solution produces the point in the column space nearest to b, and the normal equations encode the orthogonality condition that defines "nearest."

For step-by-step results on your own numbers, use the [least squares](https://calculatematrix.com/linear-systems/least-squares-solver) calculator on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added outliers
// (one sentence under "The Problem"), whether an x^2 term can make the fit
// worse (fact box and paragraph under "Worked Example: Fitting a Parabola")
// and residuals summing to zero (the column-of-ones check in Common Pitfalls).
const faqQuestions = {
  obj1: {
    question: "Does $\\hat{\\mathbf{x}}$ satisfy $A\\hat{\\mathbf{x}} = \\mathbf{b}$?",
    answer: "Generally no, and that failure is the whole premise. Least squares exists precisely because the system has no exact solution, so $\\hat{\\mathbf{x}}$ is the vector making the residual as small as possible rather than zero. Dropping the hat and writing $A\\mathbf{x} = \\mathbf{b}$ quietly asserts the very thing the setup denies.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why minimise the squared norm instead of the norm itself?",
    answer: "Convenience, not a change of problem. Squaring is increasing on non-negative numbers, so $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ and $\\|A\\mathbf{x} - \\mathbf{b}\\|$ are minimised by the same $\\hat{\\mathbf{x}}$. What the square buys is a tractable derivative, since the square root would otherwise sit in the way. It also supplies the method's name.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why are they called the \"normal\" equations?",
    answer: "Because normal here means perpendicular, pointing at the right angle in the geometry: the residual is orthogonal to the column space at the minimiser. It has nothing to do with ordinary in the everyday sense, and nothing to do with the normal distribution. That second collision is pure accident of vocabulary.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is least squares sensitive to outliers?",
    answer: "Yes. Squaring weighs big misses heavily: a point that misses by $3$ adds $9$ to the sum, as much as nine points that each miss by $1$, so a single far-off point can pull the whole fit toward it. The squares are a choice, not a law of nature. They are used because they make the best fit computable by linear algebra, through the normal equations.",
    sectionId: "1"
  },
  obj5: {
    question: "Can adding an $x^2$ term make a least-squares fit worse?",
    answer: "No. The parabola model still contains every line, with $c_2 = 0$, so the residual sum of squares cannot increase. It may not drop either: for $(1, 2)$, $(2, 3)$, $(3, 6)$, $(4, 7)$ the best parabola is $y = 1.8x$ again, because the line's residuals $(0.2, -0.6, 0.6, -0.2)$ are already perpendicular to the new column $(1, 4, 9, 16)$. Extra terms can also start fitting noise rather than signal.",
    sectionId: "5"
  },
  obj6: {
    question: "Why do least-squares residuals add up to zero?",
    answer: "Because the model has an intercept. Its column of ones is one of the columns the residual must be perpendicular to, and the dot product of the residual with $(1, 1, \\ldots, 1)$ is exactly the sum of the residuals. The line fit's residuals $0.2 - 0.6 + 0.6 - 0.2$ add to $0$. Leave the column out and the rule fails: fitting $y = 2.6x$ to $(0, 1)$, $(1, 3)$, $(2, 5)$ leaves residuals adding to $1.2$.",
    sectionId: "pitfalls"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Least Squares",
    "description": "Least-squares approximation in linear algebra: normal equations, projection interpretation, line and curve fitting, pseudoinverse, QR method, and connection to linear regression.",
    "url": "https://www.learnmathclass.com/linear-algebra/orthogonality/least-squares",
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
      "name": "Least Squares"
    },
    "teaches": [
      "Least-squares problem for overdetermined systems",
      "Geometric interpretation as orthogonal projection",
      "Normal equations AᵀAx̂ = Aᵀb",
      "Line and curve fitting via least squares",
      "Projection matrix and pseudoinverse",
      "QR decomposition for numerical least squares",
      "Connection to linear regression and R²"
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
        "name": "Least Squares",
        "item": "https://www.learnmathclass.com/linear-algebra/orthogonality/least-squares"
      }
    ]
  },
}


  //  return {
  //     props:{
  //        sectionsContent,
  //        introContent,
  //         seoData: {
  //       title: "Least Squares | Learn Math Class",
  //       description: "Metadescription",
  //       keywords: keyWords.join(", "),
  //       url: "/linear-algebra/orthogonality/least-squares",
  //        name: "name"
  //     },
        
  //      }
  //   }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    missTable: ciMissTable,
  };

  const demoUnits = {
    geometry: demoUnitFrame({
      svg: leastSquaresDiagrams.residual,
      caption: 'The residual, perpendicular to the column space',
      text: 'The target lies off the column space, so no exact solution exists. The best available answer is its projection, and what is left over is the residual &#8212; which comes out perpendicular to the column space rather than merely small. Minimising the error and making it perpendicular are the same requirement. See it for an inconsistent system on the',
      href: '/linear-algebra/visual-tools/least-squares',
      linkText: 'least squares visualizer',
    }),
    normal: demoUnitFrame({
      svg: leastSquaresDiagrams.normal,
      caption: 'The normal equations assembled',
      text: 'Multiplying through by the transpose turns an unsolvable system into a solvable one, and the reason is the perpendicularity above: demanding that the residual be orthogonal to every column is exactly what these equations say. Form them for your own data on the',
      href: '/linear-algebra/visual-tools/least-squares',
      linkText: 'least squares visualizer',
    }),
    line: demoUnitFrame({
      svg: leastSquaresDiagrams.line,
      caption: 'A best-fit line through scattered points',
      text: 'The points do not lie on any line, so the system was never going to be consistent. What the fit returns is the line whose vertical errors have the smallest total square &#8212; and fitting a line is nothing more than least squares with two unknowns. Move the points and watch the fit respond on the',
      href: '/linear-algebra/visual-tools/least-squares',
      linkText: 'least squares visualizer',
    }),
    noExactSolution: demoUnitFrame({
      svg: leastSquaresDiagrams.consistency,
      caption: 'The system has no solution',
      text: 'Three data points and a line with two parameters give three equations in two unknowns. Reducing [A | b] leaves a pivot in the last column &#8212; a row that reads 0 = nonzero &#8212; so b is not in the column space of A and no x makes Ax equal b. Least squares starts exactly here: if no x is exact, find the x whose Ax comes closest. Follow the whole method on the',
      href: '/linear-algebra/visual-tools/least-squares',
      linkText: 'least squares visualizer',
    }),
    projectionMatrix: demoUnitFrame({
      svg: leastSquaresDiagrams.projmatrix,
      caption: 'P b = p',
      text: 'The projection matrix P = A(A<sup>T</sup>A)<sup>&#8722;1</sup>A<sup>T</sup> built from the same A, applied to b. The output p is the point of the column space nearest to b &#8212; the vector Ax&#770; that the least-squares solution produces. P depends only on A, so one matrix projects every right-hand side at once. See the same projection from the normal equations on the',
      href: '/linear-algebra/visual-tools/least-squares',
      linkText: 'least squares visualizer',
    }),
  };

  const normalEqCases = {
    prefaceTitle: 'One question about the columns',
    preface: 'The normal equations are always a square $n \\times n$ system, and $A^TA$ is always symmetric and positive semi-definite. Whether the least-squares solution is unique depends on the columns of $A$.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Every solution produces the same projection $\\hat{\\mathbf{b}} = A\\hat{\\mathbf{x}}$; only the $\\hat{\\mathbf{x}}$ vectors differ.',
    parent: {
      kicker: 'Normal equations',
      formula: '$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$',
      splitBy: 'whether $A$ has full column rank',
    },
    cases: [
      {
        id: 'full', condition: 'full column rank',
        count: { n: '1', label: 'least-squares solution' },
        headline: 'Unique',
        desc: '$A^TA$ is positive definite and invertible',
        formula: '$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$',
      },
      {
        id: 'deficient', condition: 'not full column rank',
        count: { n: '∞', label: 'solutions' },
        headline: 'Infinitely many',
        desc: '$A^TA$ is singular; the pseudoinverse selects the minimum-norm solution',
      },
    ],
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'splitting-the-inverse-into-two-factors', name: `Splitting the inverse into two factors`, errorAt: 0,
        what: `The formula $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$ is simplified with the rule for the inverse of a product, $(XY)^{-1} = Y^{-1}X^{-1}$, taking $X = A^T$ and $Y = A$. The factors cancel, and the least-squares problem seems to disappear.`,
        wrong: [`$$\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$$
$$= A^{-1}(A^T)^{-1}A^T\\mathbf{b} = A^{-1}\\mathbf{b}$$`, `For the line fit, $A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\\\ 1 & 4 \\end{pmatrix}$ is $4 \\times 2$, so $A^{-1}$ does not exist and the last expression means nothing.`],
        right: [`Form the $2 \\times 2$ matrix first and invert it as a whole,
$$A^TA = \\begin{pmatrix} 4 & 10 \\\\ 10 & 30 \\end{pmatrix},$$
$$(A^TA)^{-1} = \\frac{1}{20}\\begin{pmatrix} 30 & -10 \\\\ -10 & 4 \\end{pmatrix}$$`, `And then multiply by the vector $A^T\\mathbf{y}$.`],
        why: `The rule $(XY)^{-1} = Y^{-1}X^{-1}$ is learned for square invertible matrices and looks as if it applies to any product. Here neither $A$ nor $A^T$ is square; only their product is.`,
        check: `Check the sizes before writing an inverse, since only square matrices have one. If a simplification ends in $A^{-1}\\mathbf{b}$, then $A$ would have to be square and invertible, and in that case $A\\mathbf{x} = \\mathbf{b}$ has an exact solution and there was nothing to approximate.` },
      { id: 'swapping-the-order-of-the-two-factors', name: `Swapping the order of the two factors`, errorAt: 1,
        what: `With orthonormal columns, $A = Q$ and the projection matrix becomes $QQ^T$. The two factors are written in the other order, $Q^TQ$, which is the product that appears in the condition $Q^TQ = I$.`,
        wrong: [`For $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$,`, `$$Q^TQ = \\tfrac{1}{2}(1 \\cdot 1 + 1 \\cdot 1) = 1$$`, `A $1 \\times 1$ matrix. Read as the identity, it says $\\mathbf{b}$ is its own projection, $(2, 0)$, although $(2, 0)$ does not lie on the line spanned by $(1, 1)$.`],
        right: [`For $Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$,`, `$$P = QQ^T = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix},$$
$$P\\mathbf{b} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$$`, `The projection $(1, 1)$ lies on the line, and the residual $(2, 0) - (1, 1) = (1, -1)$ is perpendicular to it.`],
        why: `$Q^TQ = I$ is the identity that defines orthonormal columns, so $Q^TQ$ is the product written most often. For a square $Q$ both orders give $I$; for the tall matrices of least squares only $Q^TQ$ does.`,
        check: `Compare sizes. $P$ must be $m \\times m$ to multiply $\\mathbf{b} \\in \\mathbb{R}^m$; $Q^TQ$ is $n \\times n$ and $QQ^T$ is $m \\times m$. The result $P\\mathbf{b}$ must also lie in the column space of $Q$.` },
      { id: 'leaving-out-the-column-of-ones', name: `Leaving out the column of ones`, errorAt: 0,
        what: `The model $y = c_0 + c_1x$ is turned into a design matrix, but only the column of $x_i$ values is written down. The intercept $c_0$ gets no column, so the model actually fitted is $y = c_1x$, a line through the origin.`,
        wrong: [`For the points $(0, 1)$, $(1, 3)$, $(2, 5)$, with $A = \\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix}$ and $\\mathbf{y} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 5 \\end{pmatrix}$,
$$A^TA = 0 + 1 + 4 = 5,$$
$$A^T\\mathbf{y} = 0 + 3 + 10 = 13,$$
$$c_1 = \\frac{13}{5} = 2.6$$`, `The fitted line $y = 2.6x$ leaves the residuals $1$, $0.4$ and $-0.2$.`],
        right: [`One column per coefficient, the first one all ones.`, `$$A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{pmatrix},$$
$$A^TA = \\begin{pmatrix} 3 & 3 \\\\ 3 & 5 \\end{pmatrix},$$
$$A^T\\mathbf{y} = \\begin{pmatrix} 9 \\\\ 13 \\end{pmatrix}$$`, `Solving gives $c_0 = 1$ and $c_1 = 2$. The line $y = 1 + 2x$ passes through all three points, and every residual is $0$.`],
        why: `The intercept multiplies the constant $1$, which does not appear anywhere in the data. Every coefficient of the model needs its own column, including the one that multiplies no variable.`,
        check: `Count the columns, one per unknown coefficient. With a column of ones the residuals always add up to $0$, because that column is orthogonal to the residual; here $1 + 0.4 - 0.2 = 1.2$, so the column is missing.` },
    ],
  };

  // MatrixOperation 2026-11-14: The product of A transpose and A (obj4).
  const leastSquaresGramStrip = {
    operation: 'multiply',
    A: [[1, 1, 1, 1], [1, 2, 3, 4]],
    B: [[1, 1], [1, 2], [1, 3], [1, 4]],
    nameA: 'Aᵀ',
    nameB: 'A',
    nameC: 'AᵀA',
    intro: 'A $2 \\times 4$ matrix times a $4 \\times 2$ matrix gives the $2 \\times 2$ matrix $A^TA$ of the normal equations.',
  };

  return {
  props:{
    pageTheorems,
    leastSquaresGramStrip,
    pitfallData,
    normalEqCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    obj9Table,
    leastSquaresMethods,
    faqQuestions,
    schemas,
    seoData: {
      title: "Least Squares: Normal Equations & Regression | Learn Math Class",
      description: "Least-squares approximation in linear algebra: normal equations, projection interpretation, line and curve fitting, pseudoinverse, QR method, and connection to linear regression.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/orthogonality/least-squares",
      name: "Least Squares"
    },
  }
}
   }

// export default function LeastSquaresPage({seoData,sectionsContent , introContent}) {
const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function LeastSquaresPage({ pageTheorems, leastSquaresGramStrip, pitfallData,normalEqCases, 
  seoData,
  sectionsContent,
  introContent,
  obj5Table,
  obj9Table,
  leastSquaresMethods,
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
        lead: `Three measured points, (0, 1), (1, 2) and (2, 2), should lie on a line y = c + mx. Which line?`,
        content: [
          `Each point gives one equation in the unknowns $c$ and $m$: $c = 1$, $c + m = 2$ and $c + 2m = 2$. That is three equations for two unknowns.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `No line passes through all three: a line through any two of them misses the third.`,
        content: [
          ciTable('missTable'),
          `The first two equations force $c = 1$ and $m = 1$, and then the third fails: $1 + 2 = 3$, not $2$. Every line misses somewhere — but some miss by much less than others.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Since no line is exact, the sensible goal is the line that misses by the least overall.`,
        content: [
          `The [system](!/linear-algebra/linear-systems) $A\\mathbf{x} = \\mathbf{b}$ may have no solution — $\\mathbf{b}$ may not lie in the [column space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$. This is typical when the system is overdetermined: more equations than unknowns, with the equations imposing contradictory constraints.`,
          `Overdetermined systems are the normal situation whenever something is measured. An orbit around the Sun is fixed by six numbers, but astronomers record far more than six positions, and each one carries a small measurement error. The equations then disagree slightly with one another, and no single orbit satisfies all of them exactly.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [least-squares solution](!/linear-algebra/definitions#least_squares_solution) of $A\\mathbf{x} = \\mathbf{b}$ is the vector $\\hat{\\mathbf{x}}$ that makes the sum of squared residuals $\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ as small as possible.`,
        formula: [
          `When no exact solution exists, the goal shifts from solving $A\\mathbf{x} = \\mathbf{b}$ to minimizing the error:`,
          `@academic[formula_callout:The Problem
$$\\hat{\\mathbf{x}} = \\arg\\min_{\\mathbf{x}} \\|A\\mathbf{x} - \\mathbf{b}\\|^2$$]@`,
          `The quantity $\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = \\sum_i (A\\mathbf{x} - \\mathbf{b})_i^2$ is the sum of squared residuals. The vector $\\hat{\\mathbf{x}}$ that minimizes this sum is the least-squares solution.`,
        ],
        footer: `So for the three points the least-squares line is $y = \\frac{7}{6} + \\frac{x}{2}$, with sum of squared misses $\\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `It is an approximate solution that always exists — the best available when no exact one does.`,
        content: [
          <div key={'unit-noExactSolution'} dangerouslySetInnerHTML={{ __html: demoUnits.noExactSolution }} />,
          `An inconsistent system is not the end of the problem; it is the reason least squares exists.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Squaring weighs big misses heavily, so a single far-off point can pull the whole fit toward it.`,
        content: `Using squares is a choice, not a law of nature; it is the choice that makes the best fit computable by linear algebra, through [the normal equations](!/linear-algebra/orthogonality/least-squares#3).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the geometric picture, the normal equations, fitting a line and a parabola, the projection matrix, the pseudoinverse, least squares via QR, regression, and the minimum error.`,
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
            sheet={laOrthoNotationSheet}
            current={'/linear-algebra/orthogonality/least-squares'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `Everything algebraic that follows is a way of computing this projection without having to draw it.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrameV2
            key={'obj3-diagram'}
            id="normal-equations-rank-cases"
            title="Normal equations: unique or infinitely many"
            source="/linear-algebra/orthogonality/least-squares"
          >
            <CaseSplit data={normalEqCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
                  <div key={'unit-normal'} dangerouslySetInnerHTML={{ __html: demoUnits.normal }} />,
          `These equations are the classical route and the least numerically stable one, which is why QR is preferred in practice.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a least-squares problem](!/linear-algebra/orthogonality/methods/least-squares) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-matrix-operation'}
            id="least-squares-ata-strip"
            title="The product of A transpose and A"
            source="/linear-algebra/orthogonality/least-squares"
            before={"The matrix of the normal equations for the worked example, written out."}
          >
            <div style={{ overflowX: 'auto' }}>
              <MatrixOperation data={leastSquaresGramStrip} theme="navy" variant="strip" />
            </div>
          </DiagramFrame>,
                  <div key={'unit-line'} dangerouslySetInnerHTML={{ __html: demoUnits.line }} />,
          `Fitting a parabola in the next section changes only the columns, never the method.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-least-squares-worked-example-fitting-matrix'}
            id="least-squares-worked-example-fitting-matrix"
            title="Worked Example: Fitting a Parabola"
            source="/linear-algebra/orthogonality/least-squares"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-projectionMatrix'} dangerouslySetInnerHTML={{ __html: demoUnits.projectionMatrix }} />,
          `Whichever way it is computed, the least-squares fit is the projection of b onto the column space.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-pseudoinverse-min-norm'} id="pseudoinverse-min-norm" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            key={'feature-matrix-least-squares-regression-as-least-matrix'}
            id="least-squares-regression-as-least-matrix"
            title="Regression as Least Squares"
            source="/linear-algebra/orthogonality/least-squares"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:Linear regression is least squares under another name: the fitted values are the projection of the data onto the column space.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to fit a line or curve to data](!/linear-algebra/orthogonality/methods/least-squares-fitting) →@`,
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
          `The four methods below all return the same $\\hat{\\mathbf{x}}$ in exact arithmetic, so the choice between them is not about correctness. It is about a single decision: whether the method forms $A^{\\mathsf{T}}A$ or arranges never to see it. The grouping is that decision, and it is also the ranking.`,
          <DiagramFrame
            key={'obj11-diagram'}
            id="least-squares-methods"
            title="Four ways to compute the same solution"
            source="/linear-algebra/orthogonality/least-squares"
          >
            <IdentitySheet data={leastSquaresMethods} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Why forming $A^{\\mathsf{T}}A$ hurts is worth stating in numbers. The condition number of $A^{\\mathsf{T}}A$ is the square of the condition number of $A$, so a matrix with $\\kappa(A) = 10^4$ — unremarkable in a fitting problem — produces a system with $\\kappa = 10^8$. In double precision that consumes roughly half the available digits before the solve has started, and no amount of care in the solver recovers them.`,
          `QR avoids this because $Q$ is orthogonal: multiplying by it preserves lengths, so it cannot amplify error, and the triangular system inherits $A$'s conditioning rather than its square. The SVD goes further and drops the rank requirement entirely, which is the case where the other three have no unique answer to compute — among infinitely many minimisers it returns the one of least norm. That is a deliberate choice, not a default, and it is why the [pseudoinverse](#7) is the right tool when the rank is uncertain.`,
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
            id="least-squares-pitfalls"
            title="Common pitfalls with least squares"
            source="/linear-algebra/orthogonality/least-squares"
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
        title:`Least Squares FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Least Squares</h1>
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