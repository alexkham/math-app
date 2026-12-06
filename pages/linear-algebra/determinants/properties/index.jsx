
// // // tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj9 aggregation, obj10 summary capstone)
// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import '../../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import { tableHeaders } from '@/app/styles/theme'


// // export async function getStaticProps(){
// // const keyWords = [
// //   "determinant properties",
// //   "row operations determinant",
// //   "det AB equals det A det B",
// //   "determinant row swap",
// //   "determinant row scaling",
// //   "determinant transpose",
// //   "triangular matrix determinant",
// //   "block triangular determinant",
// //   "determinant invertibility",
// //   "multiplicative property determinant",
// //   "row reduction determinant",
// //   "det A inverse",
// //   "determinant row addition",
// //   "singular matrix determinant"
// // ]

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj5 — aggregation: multiplicative-rule corollaries
// // const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Identity</th>
// //       <th style="${tableHeaders.aggregation}">Formula</th>
// //       <th style="${tableHeaders.aggregation}">Note</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the central multiplicative rule</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A⁻¹) = 1 / det(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires A invertible (det(A) ≠ 0)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A<sup>k</sup>) = (det A)<sup>k</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k a positive integer; extends to all integers if A invertible</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AB vs BA</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(BA)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">holds even when AB ≠ BA as matrices</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sum (NOT additive)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
// //       <td style="padding: 12px 15px; color: #34495e;">e.g., A = B = I₂ gives det(2I₂) = 4, not 1 + 1 = 2</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj9 — aggregation: invertibility equivalences grouped by perspective
// // const obj9Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Perspective</th>
// //       <th style="${tableHeaders.aggregation}">Equivalent condition(s) for an n × n matrix A</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Determinant</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) ≠ 0</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is invertible; A can be written as a product of elementary matrices</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">Rank</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = n</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">Linear independence</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns of A are linearly independent; rows of A are linearly independent</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/span" style="${linkStyle}">Span</a> / <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns of A span ℝⁿ; columns of A form a basis for ℝⁿ</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear systems</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Ax = b has a unique solution for every b; Ax = 0 has only the trivial solution; the <a href="/linear-algebra/vector-spaces/fundamental-spaces" style="${linkStyle}">null space</a> of A is {0}</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/linear-systems/echelon-form" style="${linkStyle}">Echelon form</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">RREF of A is the identity matrix Iₙ</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Spectrum</td>
// //       <td style="padding: 12px 15px; color: #34495e;">all <a href="/linear-algebra/eigen" style="${linkStyle}">eigenvalues</a> of A are nonzero</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj10 — summary capstone: every property in one card
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Operation / Setting</th>
// //       <th style="${tableHeaders.summary}">Effect on det</th>
// //       <th style="${tableHeaders.summary}">Identity</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row swap (Rᵢ ↔ Rₖ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× (−1)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = −det(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row scaling (k · Rᵢ → Rᵢ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× k</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = k · det(A)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scale entire matrix (kA)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× k<sup>n</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(kA) = k<sup>n</sup> · det(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row addition (Rᵢ + c · Rₖ → Rᵢ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = det(A)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Aᵀ) = det(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix product</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplicative</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A⁻¹) = 1 / det(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integer power</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A<sup>k</sup>) = (det A)<sup>k</sup></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular / diagonal</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of diagonal entries</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = a₁₁ · a₂₂ ⋯ aₙₙ</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity matrix</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Iₙ) = 1</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Block triangular</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of diagonal blocks&apos; dets</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = det(A₁₁) · det(A₂₂) ⋯ det(Aₖₖ)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Invertibility test</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero ⟺ invertible</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A invertible ⟺ det(A) ≠ 0</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sum (NOT a rule)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">no general identity</td>
// //       <td style="padding: 12px 15px; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `


// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Effect of Row Swaps`,
// // //     content: `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

// // // $$\\det(B) = -\\det(A)$$

// // // An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

// // // The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

// // // Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Effect of Row Scaling`,
// // //     content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

// // // $$\\det(B) = k \\cdot \\det(A)$$

// // // This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

// // // $$\\det(kA) = k^n \\det(A)$$

// // // for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.

// // // Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

// // // A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Effect of Row Addition`,
// // //     content: `Adding a scalar multiple of one row to a different row leaves the determinant completely unchanged. If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

// // // $$\\det(B) = \\det(A)$$

// // // This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

// // // Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Computing Determinants via Row Reduction`,
// // //     content: `The three row-operation rules convert Gaussian elimination into a determinant algorithm. The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$

// // // Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

// // // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$

// // // Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

// // // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$

// // // Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

// // // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$

// // // No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

// // // $$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 116$$

// // // ## Complexity

// // // The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `The Multiplicative Property`,
// // //     content: `For any two $n \\times n$ matrices $A$ and $B$,

// // // $$\\det(AB) = \\det(A) \\cdot \\det(B)$$

// // // This is one of the most powerful structural facts about determinants. The proof splits into two cases. If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

// // // ## Corollaries

// // // The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$:

// // // $$\\det(A) \\cdot \\det(A^{-1}) = 1 \\quad \\Longrightarrow \\quad \\det(A^{-1}) = \\frac{1}{\\det(A)}$$

// // // For any positive integer $k$:

// // // $$\\det(A^k) = (\\det(A))^k$$

// // // And since multiplication of determinants is commutative even when matrix multiplication is not:

// // // $$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$

// // // Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

// // // ## A Non-Property

// // // The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Transpose Invariance`,
// // //     id: `transpose`,
// // //     content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

// // // $$\\det(A^T) = \\det(A)$$

// // // This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

// // // One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Triangular and Diagonal Matrices`,
// // //     content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply the product of the diagonal entries:

// // // $$\\det(A) = a_{11} \\cdot a_{22} \\cdots a_{nn}$$

// // // This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

// // // As a special case, $\\det(I) = 1$, since the identity matrix is diagonal with every diagonal entry equal to $1$.

// // // This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Block Triangular Matrices`,
// // //     content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

// // // $$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$

// // // For such matrices, the determinant factors as

// // // $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$$

// // // and this extends to any number of diagonal blocks:

// // // $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$

// // // The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

// // // ## Example

// // // $$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$

// // // This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.

// // // This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `The Invertibility Equivalence`,
// // //     content: `The determinant condenses the most fundamental structural question about a square matrix into a single test:

// // // $$A \\text{ is invertible} \\quad \\Longleftrightarrow \\quad \\det(A) \\neq 0$$

// // // This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$. The following statements are either all true or all false:

// // // $\\det(A) \\neq 0$. The matrix $A$ is invertible. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The system $Ax = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The matrix $A$ can be written as a product of elementary matrices. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is the identity matrix $I_n$. All [eigenvalues](!/linear-algebra/eigen) of $A$ are nonzero.

// // // Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Summary of Determinant Properties`,
// // //     content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // formulas-injected: v1 | 2026-06-16 | 12 callouts (obj1 determinant_row_swap direct, obj2 determinant_row_scaling direct + determinant_of_scalar_multiple direct, obj3 determinant_row_addition direct, obj5 determinant_of_product direct + determinant_of_inverse direct + determinant_of_power direct, obj6 determinant_of_transpose direct, obj7 determinant_of_triangular direct + determinant_of_identity inline-promote, obj8 block_triangular_determinant direct, obj9 determinant_invertibility_criterion direct)

// // const sectionsContent = {
// //   obj1: {
// //     title: `Effect of Row Swaps`,
// //     content: `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

// // @academic[formula_callout:determinant_row_swap|Determinant Row Swap|$$\\det(B) = -\\det(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_row_swap]@

// // An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

// // The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

// // Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Effect of Row Scaling`,
// //     content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

// // @academic[formula_callout:determinant_row_scaling|Determinant Row Scaling|$$\\det(B) = k \\cdot \\det(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_row_scaling]@

// // This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

// // @academic[formula_callout:determinant_of_scalar_multiple|Determinant of Scalar Multiple|$$\\det(kA) = k^n \\det(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_scalar_multiple]@

// // for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.

// // Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

// // A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Effect of Row Addition`,
// //     content: `Adding a scalar multiple of one row to a different row leaves the determinant completely unchanged. If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

// // @academic[formula_callout:determinant_row_addition|Determinant Row Addition|$$\\det(B) = \\det(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_row_addition]@

// // This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

// // Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing Determinants via Row Reduction`,
// //     content: `The three row-operation rules convert Gaussian elimination into a determinant algorithm. The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$

// // Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$

// // Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$

// // Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$

// // No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

// // $$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 116$$

// // ## Complexity

// // The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Multiplicative Property`,
// //     content: `For any two $n \\times n$ matrices $A$ and $B$,

// // @academic[formula_callout:determinant_of_product|Determinant of Product|$$\\det(AB) = \\det(A) \\cdot \\det(B)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_product]@

// // This is one of the most powerful structural facts about determinants. The proof splits into two cases. If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

// // ## Corollaries

// // The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$, the product rule gives $\\det(A) \\cdot \\det(A^{-1}) = 1$, hence

// // @academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

// // For any positive integer $k$:

// // @academic[formula_callout:determinant_of_power|Determinant of Power|$$\\det(A^k) = (\\det(A))^k$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_power]@

// // And since multiplication of determinants is commutative even when matrix multiplication is not:

// // $$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$

// // Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

// // ## A Non-Property

// // The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Transpose Invariance`,
// //     id: `transpose`,
// //     content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

// // @academic[formula_callout:determinant_of_transpose|Determinant of Transpose|$$\\det(A^T) = \\det(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_transpose]@

// // This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

// // One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Triangular and Diagonal Matrices`,
// //     content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply the product of the diagonal entries:

// // @academic[formula_callout:determinant_of_triangular|Determinant of Triangular|$$\\det(A) = a_{11} \\, a_{22} \\cdots a_{nn}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_triangular]@

// // This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

// // As a special case, the identity matrix has determinant one:

// // @academic[formula_callout:determinant_of_identity|Determinant of Identity|$$\\det(I_n) = 1$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_of_identity]@

// // This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Block Triangular Matrices`,
// //     content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

// // $$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$

// // For such matrices, the determinant factors as $\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$, and this extends to any number of diagonal blocks:

// // @academic[formula_callout:block_triangular_determinant|Block Triangular Determinant|$$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$]@
// // @academic[formulas_link:/linear-algebra/formulas#block_triangular_determinant]@

// // The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

// // ## Example

// // $$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$

// // This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.

// // This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Invertibility Equivalence`,
// //     content: `The determinant condenses the most fundamental structural question about a square matrix into a single test:

// // @academic[formula_callout:determinant_invertibility_criterion|Determinant Invertibility Criterion|$$A \\text{ invertible} \\iff \\det(A) \\neq 0$$]@
// // @academic[formulas_link:/linear-algebra/formulas#determinant_invertibility_criterion]@

// // This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$. The following statements are either all true or all false:

// // $\\det(A) \\neq 0$. The matrix $A$ is invertible. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The system $Ax = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The matrix $A$ can be written as a product of elementary matrices. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is the identity matrix $I_n$. All [eigenvalues](!/linear-algebra/eigen) of $A$ are nonzero.

// // Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary of Determinant Properties`,
// //     content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // const introContent = {
// //     id: "intro",
// //   title: `How Row Operations and Algebra Shape the Determinant`,
// //   content: `The determinant obeys a small set of algebraic rules that govern how it responds to matrix operations. These rules make the determinant computable without cofactor expansion, connect it to Gaussian elimination, and establish the multiplicative structure that links determinants to matrix products, inverses, and transposes.`,
// // }


// // const faqQuestions = {
// //   obj1: {
// //     question: "How does swapping rows affect the determinant?",
// //     answer: "Swapping two rows multiplies the determinant by -1. If a matrix has two identical rows, its determinant is zero (swapping them changes the sign but leaves the matrix unchanged, so det = -det implies det = 0).",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How does scaling a row affect the determinant?",
// //     answer: "Multiplying one row by scalar k multiplies det by k. For the entire matrix: det(kA) = k^n·det(A) for n×n. A row of zeros makes det = 0. Common factors can be extracted from rows to simplify computation.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "Does row addition change the determinant?",
// //     answer: "No. Adding a scalar multiple of one row to a different row leaves the determinant unchanged. This is the most-used operation in Gaussian elimination and costs nothing in terms of the determinant.",
// //     sectionId: "3"
// //   },
// //   obj4: {
// //     question: "How do you compute a determinant using row reduction?",
// //     answer: "Reduce to upper triangular form, tracking swaps and scalings. The determinant equals the product of diagonal entries times (-1)^(number of swaps) divided by any scaling factors used. This is O(n³) vs O(n!) for cofactor expansion.",
// //     sectionId: "4"
// //   },
// //   obj5: {
// //     question: "What is the multiplicative property of determinants?",
// //     answer: "det(AB) = det(A)·det(B) for any n×n matrices. Consequences: det(A⁻¹) = 1/det(A), det(A^k) = det(A)^k, and det(AB) = det(BA) even though AB ≠ BA generally. Note: det is NOT additive.",
// //     sectionId: "5"
// //   },
// //   obj6: {
// //     question: "Does transposing a matrix change its determinant?",
// //     answer: "No. det(Aᵀ) = det(A). This means every row property automatically applies to columns: swapping columns flips sign, scaling a column scales det, adding column multiples preserves det. Column expansion works for this reason.",
// //     sectionId: "6"
// //   },
// //   obj7: {
// //     question: "What is the determinant of a triangular matrix?",
// //     answer: "For upper triangular, lower triangular, or diagonal matrices: det = product of diagonal entries. det(I) = 1 as a special case. This is why row reduction works: reduce to triangular, multiply the diagonal.",
// //     sectionId: "7"
// //   },
// //   obj8: {
// //     question: "What is the determinant of a block triangular matrix?",
// //     answer: "For block triangular matrices: det(A) = det(A₁₁)·det(A₂₂)·...·det(A_kk), the product of determinants of diagonal blocks. Off-diagonal blocks can be anything; only the triangular placement of zero blocks matters.",
// //     sectionId: "8"
// //   },
// //   obj9: {
// //     question: "How does the determinant test invertibility?",
// //     answer: "A is invertible iff det(A) ≠ 0. This is equivalent to: rank = n, columns independent, columns span ℝⁿ, Ax = b has unique solution for all b, null space = {0}, all eigenvalues nonzero, RREF is identity.",
// //     sectionId: "9"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Properties of Determinants",
// //     "description": "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/determinants/properties",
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
// //       "name": "Determinant Properties"
// //     },
// //     "teaches": [
// //       "Effect of row swap, scaling, addition on determinant",
// //       "Computing determinants via row reduction",
// //       "Multiplicative property det(AB) = det(A)det(B)",
// //       "Transpose invariance",
// //       "Triangular and diagonal matrix determinants",
// //       "Block triangular matrix determinants",
// //       "Invertibility equivalence"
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
// //         "name": "Determinants",
// //         "item": "https://www.learnmathclass.com/linear-algebra/determinants"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Properties of Determinants",
// //         "item": "https://www.learnmathclass.com/linear-algebra/determinants/properties"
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
// //     obj5Table,
// //     obj9Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Determinant Properties: Row Operations & Multiplicative Rule | Learn Math Class",
// //       description: "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/determinants/properties",
// //       name: "Properties of Determinants"
// //     },
// //   }
// // }
// //    }

// //    export default function DeterminantPropertiesPage({
// //      seoData,
// //      sectionsContent,
// //      introContent,
// //      obj5Table,
// //      obj9Table,
// //      summaryTable,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Determinants</h1>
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



// // tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj9 aggregation, obj10 summary capstone)
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'
// import EquivalenceRing from '@/app/components/infographics/linear-algebra/EquivalenceRing'


// export async function getStaticProps(){
// const keyWords = [
//   "determinant properties",
//   "row operations determinant",
//   "det AB equals det A det B",
//   "determinant row swap",
//   "determinant row scaling",
//   "determinant transpose",
//   "triangular matrix determinant",
//   "block triangular determinant",
//   "determinant invertibility",
//   "multiplicative property determinant",
//   "row reduction determinant",
//   "det A inverse",
//   "determinant row addition",
//   "singular matrix determinant"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj5 — aggregation: multiplicative-rule corollaries
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Identity</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the central multiplicative rule</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A⁻¹) = 1 / det(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires A invertible (det(A) ≠ 0)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A<sup>k</sup>) = (det A)<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k a positive integer; extends to all integers if A invertible</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AB vs BA</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(BA)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">holds even when AB ≠ BA as matrices</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sum (NOT additive)</td>
//       <td style="padding: 12px 15px; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
//       <td style="padding: 12px 15px; color: #34495e;">e.g., A = B = I₂ gives det(2I₂) = 4, not 1 + 1 = 2</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — the invertibility equivalence, rendered as a ring
// const invertibilityRing = {
//   kicker: 'Determinants · TFAE',
//   title: 'One question, twelve answers',
//   subject: 'A is invertible',
//   tallyLabel: 'statements',
//   intro: 'The determinant is one entry in this ring, not its centre. Every statement below implies every other, so any of them could have been the definition and the determinant chosen for convenience rather than priority.',
//   statements: [
//     { text: '$\\det(A) \\neq 0$', domain: 'det' },
//     { text: 'A is a product of [elementary matrices](!/linear-algebra/matrix/operations)', domain: 'det' },
//     { text: 'All [eigenvalues](!/linear-algebra/eigen) of A are nonzero', domain: 'det' },
//     { text: '$\\operatorname{rank}(A) = n$', domain: 'rank' },
//     { text: 'The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of A is $I_n$', domain: 'rank' },
//     { text: 'The columns of A are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)', domain: 'space' },
//     { text: 'The rows of A are linearly independent', domain: 'space' },
//     { text: 'The columns of A [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$', domain: 'space' },
//     { text: 'The columns of A form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$', domain: 'space' },
//     { text: 'The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of A is $\\{\\mathbf{0}\\}$', domain: 'space' },
//     { text: '$A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$', domain: 'system' },
//     { text: '$A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution', domain: 'system' },
//   ],
//   balance: 'Only three of the twelve mention the determinant at all. The other nine settle invertibility through rank, subspace structure, or solvability — none of which requires computing a determinant. That is worth holding onto, because for large $n$ the determinant is among the [most expensive routes](!/linear-algebra/matrix/inverse) to an answer the row reduction already gave you on the way.',
// }

// // obj10 — summary capstone: every property in one card
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation / Setting</th>
//       <th style="${tableHeaders.summary}">Effect on det</th>
//       <th style="${tableHeaders.summary}">Identity</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row swap (Rᵢ ↔ Rₖ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× (−1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = −det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row scaling (k · Rᵢ → Rᵢ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = k · det(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scale entire matrix (kA)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">× k<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(kA) = k<sup>n</sup> · det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row addition (Rᵢ + c · Rₖ → Rᵢ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(B) = det(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Aᵀ) = det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplicative</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A⁻¹) = 1 / det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integer power</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A<sup>k</sup>) = (det A)<sup>k</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular / diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of diagonal entries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = a₁₁ · a₂₂ ⋯ aₙₙ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Iₙ) = 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Block triangular</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of diagonal blocks&apos; dets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A) = det(A₁₁) · det(A₂₂) ⋯ det(Aₖₖ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Invertibility test</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero ⟺ invertible</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A invertible ⟺ det(A) ≠ 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sum (NOT a rule)</td>
//       <td style="padding: 12px 15px; color: #34495e;">no general identity</td>
//       <td style="padding: 12px 15px; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {
// //   obj1: {
// //     title: `Effect of Row Swaps`,
// //     content: `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

// // $$\\det(B) = -\\det(A)$$

// // An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

// // The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

// // Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Effect of Row Scaling`,
// //     content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

// // $$\\det(B) = k \\cdot \\det(A)$$

// // This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

// // $$\\det(kA) = k^n \\det(A)$$

// // for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.

// // Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

// // A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Effect of Row Addition`,
// //     content: `Adding a scalar multiple of one row to a different row leaves the determinant completely unchanged. If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

// // $$\\det(B) = \\det(A)$$

// // This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

// // Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Computing Determinants via Row Reduction`,
// //     content: `The three row-operation rules convert Gaussian elimination into a determinant algorithm. The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$

// // Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$

// // Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$

// // Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

// // $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$

// // No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

// // $$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 116$$

// // ## Complexity

// // The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Multiplicative Property`,
// //     content: `For any two $n \\times n$ matrices $A$ and $B$,

// // $$\\det(AB) = \\det(A) \\cdot \\det(B)$$

// // This is one of the most powerful structural facts about determinants. The proof splits into two cases. If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

// // ## Corollaries

// // The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$:

// // $$\\det(A) \\cdot \\det(A^{-1}) = 1 \\quad \\Longrightarrow \\quad \\det(A^{-1}) = \\frac{1}{\\det(A)}$$

// // For any positive integer $k$:

// // $$\\det(A^k) = (\\det(A))^k$$

// // And since multiplication of determinants is commutative even when matrix multiplication is not:

// // $$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$

// // Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

// // ## A Non-Property

// // The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Transpose Invariance`,
// //     id: `transpose`,
// //     content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

// // $$\\det(A^T) = \\det(A)$$

// // This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

// // One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Triangular and Diagonal Matrices`,
// //     content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply the product of the diagonal entries:

// // $$\\det(A) = a_{11} \\cdot a_{22} \\cdots a_{nn}$$

// // This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

// // As a special case, $\\det(I) = 1$, since the identity matrix is diagonal with every diagonal entry equal to $1$.

// // This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Block Triangular Matrices`,
// //     content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

// // $$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$

// // For such matrices, the determinant factors as

// // $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$$

// // and this extends to any number of diagonal blocks:

// // $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$

// // The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

// // ## Example

// // $$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$

// // This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.

// // This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Invertibility Equivalence`,
// //     content: `The determinant condenses the most fundamental structural question about a square matrix into a single test:

// // $$A \\text{ is invertible} \\quad \\Longleftrightarrow \\quad \\det(A) \\neq 0$$

// // This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$. The following statements are either all true or all false:

// // $\\det(A) \\neq 0$. The matrix $A$ is invertible. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The system $Ax = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The matrix $A$ can be written as a product of elementary matrices. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is the identity matrix $I_n$. All [eigenvalues](!/linear-algebra/eigen) of $A$ are nonzero.

// // Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary of Determinant Properties`,
// //     content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 12 callouts (obj1 determinant_row_swap direct, obj2 determinant_row_scaling direct + determinant_of_scalar_multiple direct, obj3 determinant_row_addition direct, obj5 determinant_of_product direct + determinant_of_inverse direct + determinant_of_power direct, obj6 determinant_of_transpose direct, obj7 determinant_of_triangular direct + determinant_of_identity inline-promote, obj8 block_triangular_determinant direct, obj9 determinant_invertibility_criterion direct)

// const sectionsContent = {
//   obj1: {
//     title: `Effect of Row Swaps`,
//     content: `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

// @academic[formula_callout:determinant_row_swap|Determinant Row Swap|$$\\det(B) = -\\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_row_swap]@

// An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

// The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

// Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Effect of Row Scaling`,
//     content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

// @academic[formula_callout:determinant_row_scaling|Determinant Row Scaling|$$\\det(B) = k \\cdot \\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_row_scaling]@

// This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

// @academic[formula_callout:determinant_of_scalar_multiple|Determinant of Scalar Multiple|$$\\det(kA) = k^n \\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_scalar_multiple]@

// for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.

// Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

// A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Effect of Row Addition`,
//     content: `Adding a scalar multiple of one row to a different row leaves the determinant completely unchanged. If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

// @academic[formula_callout:determinant_row_addition|Determinant Row Addition|$$\\det(B) = \\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_row_addition]@

// This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

// Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing Determinants via Row Reduction`,
//     content: `The three row-operation rules convert Gaussian elimination into a determinant algorithm. The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

// ## Worked Example

// $$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$

// Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$

// Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$

// Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$

// No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

// $$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 116$$

// ## Complexity

// The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Multiplicative Property`,
//     content: `For any two $n \\times n$ matrices $A$ and $B$,

// @academic[formula_callout:determinant_of_product|Determinant of Product|$$\\det(AB) = \\det(A) \\cdot \\det(B)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_product]@

// This is one of the most powerful structural facts about determinants. The proof splits into two cases. If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

// ## Corollaries

// The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$, the product rule gives $\\det(A) \\cdot \\det(A^{-1}) = 1$, hence

// @academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

// For any positive integer $k$:

// @academic[formula_callout:determinant_of_power|Determinant of Power|$$\\det(A^k) = (\\det(A))^k$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_power]@

// And since multiplication of determinants is commutative even when matrix multiplication is not:

// $$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$

// Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

// ## A Non-Property

// The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Transpose Invariance`,
//     id: `transpose`,
//     content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

// @academic[formula_callout:determinant_of_transpose|Determinant of Transpose|$$\\det(A^T) = \\det(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_transpose]@

// This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

// One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Triangular and Diagonal Matrices`,
//     content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply the product of the diagonal entries:

// @academic[formula_callout:determinant_of_triangular|Determinant of Triangular|$$\\det(A) = a_{11} \\, a_{22} \\cdots a_{nn}$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_triangular]@

// This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

// As a special case, the identity matrix has determinant one:

// @academic[formula_callout:determinant_of_identity|Determinant of Identity|$$\\det(I_n) = 1$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_of_identity]@

// This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Block Triangular Matrices`,
//     content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

// $$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$

// For such matrices, the determinant factors as $\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$, and this extends to any number of diagonal blocks:

// @academic[formula_callout:block_triangular_determinant|Block Triangular Determinant|$$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$]@
// @academic[formulas_link:/linear-algebra/formulas#block_triangular_determinant]@

// The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

// ## Example

// $$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$

// This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.

// This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Invertibility Equivalence`,
//     content: `The determinant condenses the most fundamental structural question about a square matrix into a single test:

// @academic[formula_callout:determinant_invertibility_criterion|Determinant Invertibility Criterion|$$A \\text{ invertible} \\iff \\det(A) \\neq 0$$]@
// @academic[formulas_link:/linear-algebra/formulas#determinant_invertibility_criterion]@

// This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$ — the twelve below are either all true or all false.

// Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary of Determinant Properties`,
//     content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// const introContent = {
//     id: "intro",
//   title: `How Row Operations and Algebra Shape the Determinant`,
//   content: `The determinant obeys a small set of algebraic rules that govern how it responds to matrix operations. These rules make the determinant computable without cofactor expansion, connect it to Gaussian elimination, and establish the multiplicative structure that links determinants to matrix products, inverses, and transposes.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "How does swapping rows affect the determinant?",
//     answer: "Swapping two rows multiplies the determinant by -1. If a matrix has two identical rows, its determinant is zero (swapping them changes the sign but leaves the matrix unchanged, so det = -det implies det = 0).",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How does scaling a row affect the determinant?",
//     answer: "Multiplying one row by scalar k multiplies det by k. For the entire matrix: det(kA) = k^n·det(A) for n×n. A row of zeros makes det = 0. Common factors can be extracted from rows to simplify computation.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "Does row addition change the determinant?",
//     answer: "No. Adding a scalar multiple of one row to a different row leaves the determinant unchanged. This is the most-used operation in Gaussian elimination and costs nothing in terms of the determinant.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How do you compute a determinant using row reduction?",
//     answer: "Reduce to upper triangular form, tracking swaps and scalings. The determinant equals the product of diagonal entries times (-1)^(number of swaps) divided by any scaling factors used. This is O(n³) vs O(n!) for cofactor expansion.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is the multiplicative property of determinants?",
//     answer: "det(AB) = det(A)·det(B) for any n×n matrices. Consequences: det(A⁻¹) = 1/det(A), det(A^k) = det(A)^k, and det(AB) = det(BA) even though AB ≠ BA generally. Note: det is NOT additive.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "Does transposing a matrix change its determinant?",
//     answer: "No. det(Aᵀ) = det(A). This means every row property automatically applies to columns: swapping columns flips sign, scaling a column scales det, adding column multiples preserves det. Column expansion works for this reason.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "What is the determinant of a triangular matrix?",
//     answer: "For upper triangular, lower triangular, or diagonal matrices: det = product of diagonal entries. det(I) = 1 as a special case. This is why row reduction works: reduce to triangular, multiply the diagonal.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What is the determinant of a block triangular matrix?",
//     answer: "For block triangular matrices: det(A) = det(A₁₁)·det(A₂₂)·...·det(A_kk), the product of determinants of diagonal blocks. Off-diagonal blocks can be anything; only the triangular placement of zero blocks matters.",
//     sectionId: "8"
//   },
//   obj9: {
//     question: "How does the determinant test invertibility?",
//     answer: "A is invertible iff det(A) ≠ 0. This is equivalent to: rank = n, columns independent, columns span ℝⁿ, Ax = b has unique solution for all b, null space = {0}, all eigenvalues nonzero, RREF is identity.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Properties of Determinants",
//     "description": "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
//     "url": "https://www.learnmathclass.com/linear-algebra/determinants/properties",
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
//       "name": "Determinant Properties"
//     },
//     "teaches": [
//       "Effect of row swap, scaling, addition on determinant",
//       "Computing determinants via row reduction",
//       "Multiplicative property det(AB) = det(A)det(B)",
//       "Transpose invariance",
//       "Triangular and diagonal matrix determinants",
//       "Block triangular matrix determinants",
//       "Invertibility equivalence"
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
//         "name": "Properties of Determinants",
//         "item": "https://www.learnmathclass.com/linear-algebra/determinants/properties"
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
//     obj5Table,
//     invertibilityRing,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Determinant Properties: Row Operations & Multiplicative Rule | Learn Math Class",
//       description: "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/determinants/properties",
//       name: "Properties of Determinants"
//     },
//   }
// }
//    }

//    export default function DeterminantPropertiesPage({
//      seoData,
//      sectionsContent,
//      introContent,
//      obj5Table,
//      invertibilityRing,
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
//           <EquivalenceRing key={'obj9-ring'} data={invertibilityRing} theme="navy" variant="ring" />,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Determinants</h1>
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




// tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj9 aggregation, obj10 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import EquivalenceRing from '@/app/components/infographics/linear-algebra/EquivalenceRing'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import determinantDiagrams from '@/app/components/linear-algebra copy/determinants/determinantDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laDeterminantsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-determinants'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "What each row operation does to the determinant and the properties that follow. The page covers row swaps, scaling and row addition, computing determinants by row reduction, the multiplicative property det(AB) = det(A)det(B), transpose invariance, and triangular, diagonal and block matrices.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="24" rx="3" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="40" y="18" font-family="Georgia,serif" font-size="6.2" fill="#042C53" text-anchor="middle">swap rows: sign flips</text><text x="40" y="27" font-family="Georgia,serif" font-size="6.2" fill="#042C53" text-anchor="middle">scale a row: det scales</text><text x="40" y="48" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">det(AB) = det A det B</text><text x="40" y="60" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">det A&#7488; = det A</text><text x="40" y="74" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">how det reacts</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("The Multiplicative Property"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Identity","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"Product","values":{"c1":"det(AB) = det(A) · det(B)","c2":"the central multiplicative rule"}},{"id":"r2","name":"Inverse","values":{"c1":"det(A⁻¹) = 1 / det(A)","c2":"requires A invertible (det(A) ≠ 0)"}},{"id":"r3","name":"Power","values":{"c1":"det(Aᵏ) = (det A)ᵏ","c2":"k a positive integer; extends to all integers if A invertible"}},{"id":"r4","name":"AB vs BA","values":{"c1":"det(AB) = det(BA)","c2":"holds even when AB ≠ BA as matrices"}},{"id":"r5","name":"Sum (NOT additive)","values":{"c1":"det(A + B) ≠ det(A) + det(B) in general","c2":"e.g., A = B = I₂ gives det(2I₂) = 4, not 1 + 1 = 2"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a determinant by row reduction", href: "/linear-algebra/determinants/methods/determinant-row-reduction", desc: "Reduce to triangular form, multiply the diagonal, and correct for row swaps and scalings.", level: "composite", here: "#4" },
      { skill: "Use determinant properties", href: "/linear-algebra/determinants/methods/determinant-properties", desc: "Evaluate $\\det(2AB^TA^{-1})$ or the effect of row changes from known determinants, without entries.", level: "composite", here: "#5" },
      { skill: "Find the determinant of a triangular matrix", href: "/linear-algebra/determinants/methods/triangular-determinant", desc: "Multiply the diagonal entries; for block triangular matrices, multiply the block determinants.", level: "composite", here: "#7" },
    ] },
    { title: "More determinant methods", items: [
      { skill: "Choose the right determinant method", href: "/linear-algebra/determinants/methods/which-determinant-method", desc: "A decision tree: what you are given, whether the matrix is triangular, then its size and zeros.", level: "strategy" },
      { skill: "Find a determinant by cofactor expansion", href: "/linear-algebra/determinants/methods/cofactor-expansion", desc: "Expand along the row or column with the most zeros: entry times sign times minor, added up.", level: "composite" },
      { skill: "Find area and volume with determinants", href: "/linear-algebra/determinants/methods/area-volume-determinant", desc: "Put edge vectors into a matrix; the absolute value of its determinant is the area or volume.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/determinants/methods", label: "All determinant methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/determinants/properties')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/determinants/properties')

const keyWords = [
  "determinant properties",
  "row operations determinant",
  "det AB equals det A det B",
  "determinant row swap",
  "determinant row scaling",
  "determinant transpose",
  "triangular matrix determinant",
  "block triangular determinant",
  "determinant invertibility",
  "multiplicative property determinant",
  "row reduction determinant",
  "det A inverse",
  "determinant row addition",
  "singular matrix determinant"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj5 — aggregation: multiplicative-rule corollaries
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Identity</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the central multiplicative rule</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A⁻¹) = 1 / det(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires A invertible (det(A) ≠ 0)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A<sup>k</sup>) = (det A)<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k a positive integer; extends to all integers if A invertible</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AB vs BA</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(BA)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">holds even when AB ≠ BA as matrices</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sum (NOT additive)</td>
      <td style="padding: 12px 15px; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
      <td style="padding: 12px 15px; color: #34495e;">e.g., A = B = I₂ gives det(2I₂) = 4, not 1 + 1 = 2</td>
    </tr>
  </tbody>
</table>
`

// obj9 — the invertibility equivalence, rendered as a ring
const invertibilityRing = {
  kicker: 'Determinants · TFAE',
  title: 'One question, twelve answers',
  subject: 'A is invertible',
  tallyLabel: 'statements',
  intro: 'The determinant is one entry in this ring, not its centre. Every statement below implies every other, so any of them could have been the definition and the determinant chosen for convenience rather than priority.',
  statements: [
    { text: '$\\det(A) \\neq 0$', domain: 'det' },
    { text: 'A is a product of [elementary matrices](!/linear-algebra/matrix/operations)', domain: 'det' },
    { text: 'All [eigenvalues](!/linear-algebra/eigen) of A are nonzero', domain: 'det' },
    { text: '$\\operatorname{rank}(A) = n$', domain: 'rank' },
    { text: 'The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of A is $I_n$', domain: 'rank' },
    { text: 'The columns of A are [linearly independent](!/linear-algebra/vector-spaces/linear-independence)', domain: 'space' },
    { text: 'The rows of A are linearly independent', domain: 'space' },
    { text: 'The columns of A [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$', domain: 'space' },
    { text: 'The columns of A form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$', domain: 'space' },
    { text: 'The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of A is $\\{\\mathbf{0}\\}$', domain: 'space' },
    { text: '$A\\mathbf{x} = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b}$', domain: 'system' },
    { text: '$A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution', domain: 'system' },
  ],
  balance: 'Only three of the twelve mention the determinant at all. The other nine settle invertibility through rank, subspace structure, or solvability — none of which requires computing a determinant. That is worth holding onto, because for large $n$ the determinant is among the [most expensive routes](!/linear-algebra/matrix/inverse) to an answer the row reduction already gave you on the way.',
}

// obj10 — summary capstone: every property in one card
// obj10 — every determinant property, indexed against the sections above
const determinantProperties = {
  kicker: 'Determinants · summary',
  title: 'What each operation does to the determinant',
  tallyLabel: 'properties',
  intro: 'Eight properties, each linked to the section that establishes it. The three row operations at the top are the ones that make computation by reduction possible — everything below follows from them.',
  footnote: 'The pattern worth carrying away: operations that preserve the row space leave the determinant alone or scale it predictably, and only a swap changes its sign. That is why [row reduction](#4) can compute a determinant at all — every step\u2019s effect is known in advance.',
  laws: [
    {
      name: 'Row swap',
      anchor: '#1',
      statement: '$R_i \\leftrightarrow R_k \\;\\Rightarrow\\; \\det(B) = -\\det(A)$',
      verdict: 'conditional',
      verdictLabel: 'Sign flips',
      holdsWhen: 'any two distinct rows exchanged',
      note: 'The only operation that changes the sign. An even number of swaps restores it, which is why the sign of a permutation is well defined and why the determinant can be built from permutations at all. Swapping a row with itself changes nothing, consistent with the rule.',
    },
    {
      name: 'Row scaling',
      anchor: '#2',
      statement: '$kR_i \\to R_i \\;\\Rightarrow\\; \\det(B) = k\\det(A)$',
      verdict: 'conditional',
      holdsWhen: 'one row scaled by $k$',
      commonError: 'applying this to the whole matrix — see the next entry',
      note: 'The determinant is linear in each row separately. Scaling a single row by $k$ scales the determinant by $k$; scaling by $k = 0$ produces a zero row and a zero determinant, which is the same fact as a dependent row set.',
    },
    {
      name: 'Scaling the whole matrix',
      anchor: '#2',
      statement: '$\\det(kA) = k^n\\det(A)$',
      verdict: 'conditional',
      holdsWhen: '$A$ is $n \\times n$',
      commonError: 'writing $\\det(kA) = k\\det(A)$',
      note: 'Scaling every entry means scaling all $n$ rows, so the factor applies $n$ times. This is the single most common determinant error, and it comes from reading the row-scaling rule one line too broadly.',
      witness: {
        label: 'Witness',
        lines: [
          'A = I\u2082,  det(A) = 1',
          'det(2A) = det([[2,0],[0,2]]) = 4 = 2\u00B2 \u00B7 1,  not 2',
        ],
      },
    },
    {
      name: 'Row addition',
      anchor: '#3',
      statement: '$R_i + cR_k \\to R_i \\;\\Rightarrow\\; \\det(B) = \\det(A)$',
      verdict: 'holds',
      requires: '$i \\neq k$',
      note: 'The determinant is untouched. This is the operation [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) leans on hardest — it can be applied freely without bookkeeping, which is what makes reduction a practical route to the determinant.',
    },
    {
      name: 'Transpose invariance',
      anchor: '#6',
      statement: '$\\det(A^{\\mathsf{T}}) = \\det(A)$',
      verdict: 'holds',
      requires: '$A$ square',
      note: 'Every statement about rows has a column counterpart, and neither is primary. Cofactor expansion may be taken along any row or any column for the same reason.',
    },
    {
      name: 'Multiplicative property',
      anchor: '#5',
      statement: '$\\det(AB) = \\det(A)\\det(B)$',
      verdict: 'conditional',
      holdsWhen: '$A$ and $B$ both $n \\times n$',
      note: 'The determinant is a homomorphism from matrix multiplication to real multiplication. Geometrically the volume scaling factors compose, which is the whole content of the identity. Note there is deliberately no corresponding rule for sums.',
    },
    {
      name: 'Determinant of the inverse',
      anchor: '#9',
      statement: '$\\det(A^{-1}) = \\dfrac{1}{\\det(A)}$',
      verdict: 'conditional',
      holdsWhen: '$\\det(A) \\neq 0$',
      note: 'Falls straight out of the multiplicative property applied to $AA^{-1} = I$. It also proves a singular matrix has no [inverse](!/linear-algebra/matrix/inverse) \u2014 no real number multiplied by zero gives one.',
    },
    {
      name: 'Sum of matrices',
      anchor: '#5',
      statement: '$\\det(A + B) \\neq \\det(A) + \\det(B)$',
      verdict: 'fails',
      failsWhen: 'in general \u2014 no rule exists',
      note: 'Listed because its absence is otherwise inferred from silence. The determinant is linear in each row separately, which is a much weaker statement than being linear in the matrix, and the two are easy to conflate.',
      witness: {
        label: 'Witness',
        lines: [
          'A = [[1,0],[0,0]],  B = [[0,0],[0,1]]',
          'det(A) + det(B) = 0,  but det(A + B) = det(I\u2082) = 1',
        ],
      },
    },
  ],
}


// const sectionsContent = {
//   obj1: {
//     title: `Effect of Row Swaps`,
//     content: `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

// $$\\det(B) = -\\det(A)$$

// An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

// The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

// Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Effect of Row Scaling`,
//     content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

// $$\\det(B) = k \\cdot \\det(A)$$

// This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

// $$\\det(kA) = k^n \\det(A)$$

// for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.

// Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

// A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Effect of Row Addition`,
//     content: `Adding a scalar multiple of one row to a different row leaves the determinant completely unchanged. If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

// $$\\det(B) = \\det(A)$$

// This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

// Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Computing Determinants via Row Reduction`,
//     content: `The three row-operation rules convert Gaussian elimination into a determinant algorithm. The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

// ## Worked Example

// $$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$

// Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$

// Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$

// Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

// $$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$

// No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

// $$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 116$$

// ## Complexity

// The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Multiplicative Property`,
//     content: `For any two $n \\times n$ matrices $A$ and $B$,

// $$\\det(AB) = \\det(A) \\cdot \\det(B)$$

// This is one of the most powerful structural facts about determinants. The proof splits into two cases. If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

// ## Corollaries

// The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$:

// $$\\det(A) \\cdot \\det(A^{-1}) = 1 \\quad \\Longrightarrow \\quad \\det(A^{-1}) = \\frac{1}{\\det(A)}$$

// For any positive integer $k$:

// $$\\det(A^k) = (\\det(A))^k$$

// And since multiplication of determinants is commutative even when matrix multiplication is not:

// $$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$

// Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

// ## A Non-Property

// The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Transpose Invariance`,
//     id: `transpose`,
//     content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

// $$\\det(A^T) = \\det(A)$$

// This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

// One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Triangular and Diagonal Matrices`,
//     content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply the product of the diagonal entries:

// $$\\det(A) = a_{11} \\cdot a_{22} \\cdots a_{nn}$$

// This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

// As a special case, $\\det(I) = 1$, since the identity matrix is diagonal with every diagonal entry equal to $1$.

// This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Block Triangular Matrices`,
//     content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

// $$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$

// For such matrices, the determinant factors as

// $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$$

// and this extends to any number of diagonal blocks:

// $$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$

// The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

// ## Example

// $$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$

// This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.

// This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Invertibility Equivalence`,
//     content: `The determinant condenses the most fundamental structural question about a square matrix into a single test:

// $$A \\text{ is invertible} \\quad \\Longleftrightarrow \\quad \\det(A) \\neq 0$$

// This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$. The following statements are either all true or all false:

// $\\det(A) \\neq 0$. The matrix $A$ is invertible. The [rank](!/linear-algebra/matrix/rank) of $A$ equals $n$. The columns of $A$ are [linearly independent](!/linear-algebra/vector-spaces/linear-independence). The rows of $A$ are linearly independent. The columns of $A$ [span](!/linear-algebra/vector-spaces/span) $\\mathbb{R}^n$. The columns of $A$ form a [basis](!/linear-algebra/vector-spaces/basis) for $\\mathbb{R}^n$. The system $Ax = \\mathbf{b}$ has exactly one solution for every $\\mathbf{b} \\in \\mathbb{R}^n$. The homogeneous system $Ax = \\mathbf{0}$ has only the trivial solution. The [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ is $\\{\\mathbf{0}\\}$. The matrix $A$ can be written as a product of elementary matrices. The [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form) of $A$ is the identity matrix $I_n$. All [eigenvalues](!/linear-algebra/eigen) of $A$ are nonzero.

// Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary of Determinant Properties`,
//     content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 12 callouts (obj1 determinant_row_swap direct, obj2 determinant_row_scaling direct + determinant_of_scalar_multiple direct, obj3 determinant_row_addition direct, obj5 determinant_of_product direct + determinant_of_inverse direct + determinant_of_power direct, obj6 determinant_of_transpose direct, obj7 determinant_of_triangular direct + determinant_of_identity inline-promote, obj8 block_triangular_determinant direct, obj9 determinant_invertibility_criterion direct)

// Concept introduction (section 1, "Effect of Row Swaps") — template A,
// definition last. Running instance: (1 2; 3 4) with its rows swapped, its
// columns swapped, and a matrix with two equal rows. Old obj1 text is kept in
// sectionsContent.obj1, unused; its five passages, formula box and link,
// pitfall and punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSwapTable = ciTableOpen(['matrix', 'determinant']) +
  ciRow(['(1 2; 3 4), the original', '1 · 4 − 2 · 3 = −2']) +
  ciRow(['(3 4; 1 2), rows swapped', '3 · 2 − 4 · 1 = 2'], { shade: true, color: '#2563EB', cols: [1] }) +
  ciRow(['(2 1; 4 3), columns swapped', '2 · 3 − 1 · 4 = 2'], { color: '#2563EB', cols: [1] }) +
  ciRow(['(1 2; 1 2), two equal rows', '1 · 2 − 2 · 1 = 0'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Effect of Row Swaps`,
    content: `[Swapping two rows](https://linearalgebranotes.com/matrices/determinant#rule-row-swap) of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then

@academic[formula_callout:determinant_row_swap|Determinant Row Swap|$$\\det(B) = -\\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_row_swap]@

An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.

The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.

@academic[pitfall,aside:true,width:35%:Ignoring the sign of a row swap
Swapping the rows of $\\begin{pmatrix} 0 & 1 \\\\ 2 & 3 \\end{pmatrix}$ to reach the triangular $\\begin{pmatrix} 2 & 3 \\\\ 0 & 1 \\end{pmatrix}$ and keeping its diagonal product gives $2$. The swap flips the sign: the determinant is $0 \\cdot 3 - 1 \\cdot 2 = -2$.
[Read more](!#pitfall-ignoring-the-sign-of-a-row-swap)]@

Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.

Swaps enter elimination whenever a pivot position holds a zero. No multiple of that row can clear the entries below it, so a lower row with a nonzero entry in that column is moved up first. The swap only reorders the rows, and every row of the matrix is still present afterwards.

@academic[punchline:Every swap of two rows or two columns flips the sign, so two equal rows force the determinant to zero.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Determinant Notation`,
    lead: `An operator with three spellings — a function name, a pair of bars, and a letter borrowed by three different jobs.`,
    inherited: `$A$, $(a_{ij})$ and $A^{T}$ — [matrix notation](!/linear-algebra/matrix/operations#notation); the other bar species — [absolute value](!/algebra/equations/absolute-value#notation) and [norms](!/linear-algebra/vectors/magnitude#notation).`,
    entries: [
      {
        id: 'det-operator',
        tex: `$\\det(A)$`,
        read: `The determinant of A; det A`,
        means: `The operator spelling — parentheses optional, like $\\sin x$: $\\det A$ and $\\det(A)$ are the same statement. Defined for square matrices only; the output is one scalar, sign included.`,
        cases: `Parentheses turn mandatory on expressions: $\\det(AB)$, $\\det(A + B)$ — and the notation is where the algebra shows its asymmetry: $\\det(AB)$ splits into a product in **The Multiplicative Property** below, while $\\det(A+B)$ splits into nothing at all.`,
        alsoWritten: `$\\operatorname{det} A$ upright in careful typesetting — an operator name, never italic letters $d \\cdot e \\cdot t$.`,
        confusedWith: `A matrix-valued operation. $\\det$ collapses the whole array to one number — writing matrix brackets around a determinant's result is a species error in reverse.`,
      },
      {
        id: 'bars-form',
        tex: `$|A|$ · $\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}$`,
        read: `The determinant of A, written with bars`,
        means: `The delimiter spelling: single bars around a matrix name, or straight bars replacing the matrix's own brackets — the one operator in elementary mathematics written as a pure **delimiter**. Between the bars sits the array; the bars themselves say “take its determinant”.`,
        cases: `The bar family completes here: $|x|$ on a scalar, $\\|\\mathbf{v}\\|$ on a vector, $|A|$ on a matrix — and only this last one **can be negative**. The bars promise no non-negativity; a row swap above flips the sign inside them.`,
        alsoWritten: `$|A| = \\det(A)$, freely interchangeable; the bars win inside computations, $\\det$ wins in prose and wherever $|{\\cdot}|$ is already busy with absolute values.`,
        confusedWith: `Absolute value. $|\\det(A)|$ is a legitimate double-decker — the outer bars are the scalar [absolute value](!/algebra/equations/absolute-value#notation) of the possibly-negative number the inner operation produced; volume formulas use exactly this stack.`,
      },
      {
        id: 'delta-tradition',
        tex: `$\\Delta = \\det(A)$`,
        read: `Delta — the determinant, in the school tradition`,
        means: `Russian and European school texts reserve $\\Delta$ for the determinant of a system's coefficient matrix, with $\\Delta_1, \\Delta_2$ (or $\\Delta_x, \\Delta_y$) for the numerator determinants of Cramer's rule: $x = \\Delta_x / \\Delta$.`,
        cases: `The letter now holds three unrelated jobs across this site: the [increment](!/calculus/derivatives/differentials#notation) $\\Delta x$, the [discriminant](!/algebra/equations/quadratic#notation) $\\Delta = b^2 - 4ac$, and this determinant. Field and context are the only disambiguators.`,
        alsoWritten: `$D$ — the same tradition's other letter, colliding with the discriminant's $D$ in the same texts; context carries the load twice over.`,
        confusedWith: `“Change in”. A student meeting $\\Delta_x$ in Cramer's rule after calculus reads “change in $x$” — here it is a fixed determinant with $x$'s column replaced, no motion anywhere.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/determinants`,
    parentLabel: `Determinants`,
  },
  obj2: {
    title: `Effect of Row Scaling`,
    content: `Multiplying a single row of $A$ by a nonzero scalar $k$ multiplies the determinant by $k$. If $B$ is obtained from $A$ by replacing row $i$ with $k$ times row $i$, then

@academic[formula_callout:determinant_row_scaling|Determinant Row Scaling|$$\\det(B) = k \\cdot \\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_row_scaling]@

This is a single-row rule, not a whole-matrix rule. Scaling the entire matrix $A$ by $k$ means scaling every row, so

@academic[formula_callout:determinant_of_scalar_multiple|Determinant of Scalar Multiple|$$\\det(kA) = k^n \\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_scalar_multiple]@

for an $n \\times n$ matrix. A common error is to write $\\det(kA) = k \\det(A)$, forgetting that the scalar passes through each of the $n$ rows independently.


Factoring works in reverse as well: if every entry in some row shares a common factor, that factor can be pulled out in front of the determinant. For instance, if row $2$ of a $3 \\times 3$ matrix is $(6, 12, 18)$, then $6$ can be extracted to give a row of $(1, 2, 3)$ and a factor of $6$ multiplying the determinant. This often simplifies hand computations before beginning a cofactor or elimination approach.

@academic[fact,id:zero-row-det:A matrix with a zero row has determinant $0$
The other rows can hold any numbers. A second way to see it: expand the determinant along the zero row, and every term has the factor $0$.
---
builton: Determinant | /linear-algebra/definitions#determinant
builton: Cofactor expansion | /linear-algebra/definitions#cofactor_expansion
similar: A matrix with two equal rows is never invertible | #equal-rows-singular
summary: Every term of the cofactor expansion along the zero row has the factor $0$.
===
A row of all zeros makes the determinant zero, since scaling that row by $0$ gives $\\det(A) = 0 \\cdot \\det(A') = 0$ regardless of what $A'$ looks like.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Effect of Row Addition`,
    content: `Adding a scalar multiple of one row to a different row [leaves the determinant completely unchanged](https://linearalgebranotes.com/matrices/determinant#rule-row-addition). If $B$ is obtained from $A$ by replacing row $i$ with row $i$ plus $c$ times row $k$ (where $i \\neq k$), then

@academic[formula_callout:determinant_row_addition|Determinant Row Addition|$$\\det(B) = \\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_row_addition]@

This is the operation that does all the heavy lifting in Gaussian elimination, and it costs nothing in terms of the determinant. The reason traces back to the [cofactor](!/linear-algebra/determinants/cofactors) structure: the added row's contribution to the Laplace expansion along row $i$ amounts to pairing entries from row $k$ with cofactors from row $i$, which is a "wrong-row" expansion and always sums to zero.

Together, the three row-operation rules form a complete toolkit. Row addition is free, row scaling costs a known multiplicative factor, and row swapping costs a sign flip. Any sequence of these operations can be fully accounted for, which is what makes determinant computation via elimination both possible and efficient.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Computing Determinants via Row Reduction`,
    content: `The three row-operation rules [convert Gaussian elimination into a determinant algorithm](https://calculatematrix.com/matrix-calculators/determinant#methods). The procedure is: reduce $A$ to upper triangular form, record every row swap and every row scaling performed along the way, then compute the determinant of the triangular result as the product of its diagonal entries. Adjust by the accumulated sign flips and scale factors.

## Worked Example

@academic[formula_callout:Computing Determinants via Row Reduction
$$A = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 4 & 0 & 2 & 1 \\\\ -2 & 3 & 1 & 5 \\\\ 6 & 2 & 0 & -1 \\end{pmatrix}$$]@

Subtract $2$ times row $1$ from row $2$, add row $1$ to row $3$, and subtract $3$ times row $1$ from row $4$. All three are row-addition operations, so the determinant is unchanged:

@academic[formula_callout:Computing Determinants via Row Reduction
$$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 4 & 0 & 8 \\\\ 0 & -1 & 3 & -10 \\end{pmatrix}$$]@

Add $2$ times row $2$ to row $3$, and subtract $\\frac{1}{2}$ times row $2$ from row $4$:

@academic[formula_callout:Computing Determinants via Row Reduction
$$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 1 & -\\frac{15}{2} \\end{pmatrix}$$]@

Subtract $\\frac{1}{8}$ times row $3$ from row $4$:

@academic[formula_callout:Computing Determinants via Row Reduction
$$\\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 0 & -2 & 4 & -5 \\\\ 0 & 0 & 8 & -2 \\\\ 0 & 0 & 0 & -\\frac{29}{4} \\end{pmatrix}$$]@

No row swaps and no row scalings were used — only row additions. The determinant is the product of the diagonal:

@academic[formula_callout:Computing Determinants via Row Reduction
$$\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = (-32) \\cdot \\left(-\\frac{29}{4}\\right) = 232$$]@

@academic[pitfall,aside:true,width:35%:Doubling a row to avoid fractions
Clearing the fraction with $R_4 \\to 2R_4 - R_2$ in place of $R_4 - \\frac{1}{2}R_2$ also doubles row $4$. The diagonal then ends in $-\\frac{29}{2}$ and the product is $464$. Dividing by that factor $2$ gives $\\det(A) = 232$.
[Read more](!#pitfall-doubling-a-row-to-avoid-fractions)]@

Fractions appeared twice in this reduction, with the multipliers $\\frac{1}{2}$ and $\\frac{1}{8}$, and they are the price of using row additions alone. Each of those steps changes one row by a multiple of another row and leaves everything else in place, which is why the diagonal product could be read off at the end with no correction.

## Complexity

The reduction to triangular form requires roughly $\\frac{2}{3}n^3$ arithmetic operations. For a $10 \\times 10$ matrix this is about $670$ operations; cofactor expansion on the same matrix would require on the order of $3.6$ million. For anything beyond $4 \\times 4$, row reduction is the only practical hand-computation method, and it is the standard numerical algorithm used by software.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Multiplicative Property`,
    content: `For any two $n \\times n$ matrices $A$ and $B$,

@academic[formula_callout:determinant_of_product|Determinant of Product|$$\\det(AB) = \\det(A) \\cdot \\det(B)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_product]@

This is one of the most powerful structural facts about determinants. [The proof splits into two cases](https://linearalgebranotes.com/matrices/determinant#rule-product). If $A$ is singular, then $AB$ is also singular (it cannot map onto all of $\\mathbb{R}^n$ if $A$ already fails to), so both sides are zero. If $A$ is invertible, it can be written as a product of [elementary matrices](!/linear-algebra/matrix/operations), each corresponding to a single row operation. Since the determinant of each elementary matrix equals the factor by which that row operation multiplies the determinant, the result follows by chaining these factors together.

## Corollaries

The multiplicative property generates several important identities at once. Since $AA^{-1} = I$ and $\\det(I) = 1$, the product rule gives $\\det(A) \\cdot \\det(A^{-1}) = 1$, hence

@academic[formula_callout:determinant_of_inverse|Determinant of Inverse|$$\\det(A^{-1}) = \\frac{1}{\\det(A)}$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_inverse]@

For any positive integer $k$:

@academic[formula_callout:determinant_of_power|Determinant of Power|$$\\det(A^k) = (\\det(A))^k$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_power]@

And since multiplication of determinants is commutative even when matrix multiplication is not:

@academic[formula_callout:The Multiplicative Property
$$\\det(AB) = \\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$$]@`,
    afterProof: `Note that $AB$ and $BA$ generally differ as matrices, yet their determinants always agree.

## A Non-Property

The determinant is not additive. In general, $\\det(A + B) \\neq \\det(A) + \\det(B)$. A quick counterexample: take $A = B = I_2$, so $\\det(A) = \\det(B) = 1$ but $\\det(A + B) = \\det(2I_2) = 4$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Transpose Invariance`,
    id: `transpose`,
    content: `The determinant of a matrix equals the determinant of its [transpose](!/linear-algebra/matrix/operations):

@academic[formula_callout:determinant_of_transpose|Determinant of Transpose|$$\\det(A^T) = \\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_transpose]@

This single identity doubles the reach of every row-based property. Anything true about rows is automatically true about columns: swapping two columns flips the sign, scaling a column scales the determinant, and adding a multiple of one column to another leaves the determinant unchanged. Column expansion in the [Laplace formula](!/linear-algebra/determinants/cofactors) works precisely because the transpose identity converts it to a row expansion on $A^T$.

One way to see why the identity holds is through the permutation definition of the determinant. Transposing $A$ replaces the permutation $\\sigma$ with its inverse $\\sigma^{-1}$ in each term of the sum. Since a permutation and its inverse have the same sign (both are even or both are odd), every term in the expansion is unchanged, and the total is the same.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Triangular and Diagonal Matrices`,
    content: `For an upper triangular, lower triangular, or diagonal matrix, the determinant is simply [the product of the diagonal entries](https://linearalgebranotes.com/matrices/determinant#rule-triangular):

@academic[formula_callout:determinant_of_triangular|Determinant of Triangular|$$\\det(A) = a_{11} \\, a_{22} \\cdots a_{nn}$$]@
@academic[formulas_link:/linear-algebra/formulas#triangular_matrix_determinant]@

This follows directly from cofactor expansion. For a lower triangular matrix, expanding along the first row leaves only the $(1,1)$ entry (all others in the first row are zero), paired with the minor obtained by deleting row $1$ and column $1$ — which is again lower triangular. Repeating this reduction peels off one diagonal entry at a time until only the last entry remains.

As a special case, the identity matrix has determinant one:

@academic[formula_callout:determinant_of_identity|Determinant of Identity|$$\\det(I_n) = 1$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_of_identity]@

This property is what completes the row-reduction algorithm for computing determinants. Gaussian elimination produces an upper triangular matrix, and the determinant of that matrix is the product of its diagonal. Combined with the sign and scaling adjustments from the elimination steps, this gives $\\det(A)$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Block Triangular Matrices`,
    content: `A block triangular matrix is one that can be partitioned into square diagonal blocks with zero blocks either above or below:

@academic[formula_callout:Block Triangular Matrices
$$A = \\begin{pmatrix} A_{11} & A_{12} \\\\ 0 & A_{22} \\end{pmatrix} \\quad \\text{(block upper triangular)}$$]@

For such matrices, the determinant factors as $\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22})$, and this extends to any number of diagonal blocks:

@academic[formula_callout:block_triangular_determinant|Block Triangular Determinant|$$\\det(A) = \\det(A_{11}) \\cdot \\det(A_{22}) \\cdots \\det(A_{kk})$$]@
@academic[formulas_link:/linear-algebra/formulas#block_triangular_determinant]@

The off-diagonal blocks $A_{12}$, etc., can contain anything — only the triangular placement of the zero blocks matters.

## Example

@academic[formula_callout:Block Triangular Matrices
$$A = \\begin{pmatrix} 3 & 1 & 0 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 & -2 \\\\ 0 & 0 & 0 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 7 \\end{pmatrix}$$]@

This is block upper triangular with a $2 \\times 2$ block $A_{11} = \\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$ and a $3 \\times 3$ upper triangular block $A_{22} = \\begin{pmatrix} 1 & 4 & -2 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 7 \\end{pmatrix}$. The determinant is $\\det(A_{11}) \\cdot \\det(A_{22}) = (15 - 2)(1 \\cdot 3 \\cdot 7) = 13 \\cdot 21 = 273$.


This rule does not hold for general block matrices where the off-diagonal blocks are nonzero on both sides of the diagonal. The triangular structure is essential.

For a full block matrix $\\begin{pmatrix} P & Q \\\\ R & S \\end{pmatrix}$ made of four square blocks of the same size, it is tempting to treat the blocks as numbers and apply the $2 \\times 2$ formula, giving $\\det(PS - QR)$. Matrix products depend on the order of the factors, so there is no reason for this to work in general, and for most choices of blocks it gives the wrong value.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `The Invertibility Equivalence`,
    content: `The determinant condenses the most fundamental structural question about a square matrix into [a single test](https://linearalgebranotes.com/matrices/invertible-matrix-theorem):

@academic[formula_callout:determinant_invertibility_criterion|Determinant Invertibility Criterion|$$A \\text{ invertible} \\iff \\det(A) \\neq 0$$]@

This equivalence sits at the center of a web of conditions that are all mutually equivalent for an $n \\times n$ matrix $A$ — the twelve below are either all true or all false.

Each of these conditions approaches invertibility from a different angle — rank, dimension, solvability, spectral theory — yet they all collapse to the same yes-or-no answer. The determinant is one entry in this list, but it is often the most efficient single computation for settling the question.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary of Determinant Properties`,
    content: `Across the sections above, each operation, transformation, or matrix structure has its own effect on the determinant. The table below collects every rule covered on the page into a single reference card — a one-stop lookup whenever a calculation requires recalling the right identity.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Three slips come up again and again when [determinants are computed with row operations](https://calculatematrix.com/matrix-calculators/ref#about). Two are marked with a box where they happen in the sections above, and the third, pulling the scalar out of $kA$ only once, is flagged in the row-scaling section. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip loses track of how a row operation changes the determinant. A row swap changes its sign, a scalar on the whole matrix comes out as $k^n$, and replacing a row by a multiple of itself plus another row multiplies the determinant by that multiple. Writing down the factor of every step, or trying $A = I$, catches each slip.`,
    link: ``,
  },
}



const introContent = {
    id: "intro",
  title: `How Row Operations and Algebra Shape the Determinant`,
  content: `The determinant obeys a small set of algebraic rules that govern how it responds to matrix operations. These rules make the determinant computable without cofactor expansion, connect it to Gaussian elimination, and establish the multiplicative structure that links determinants to matrix products, inverses, and transposes.

For step-by-step results on your own numbers, use the [determinant](https://calculatematrix.com/matrix-calculators/determinant) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the tiny
// determinant that is not near singular (fact box under "Effect of Row
// Scaling"), det(AB) = det(BA) (under "Corollaries"), the block ad - bc trap
// (fact box and paragraph under "Block Triangular Matrices") and the doubled
// row (pitfall "Doubling a row to avoid fractions"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Why can $|A|$ be negative when $|x|$ and $\\|\\mathbf{v}\\|$ cannot?",
    answer: "Because the bars mean something different here. On a scalar they take absolute value and on a vector they take length, both non-negative by construction, but on a matrix the same glyph denotes the determinant, which carries a sign. A single row swap flips it. That is also why $|\\det(A)|$ is a legitimate stack of two bar pairs.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does $\\det(A + B)$ equal $\\det(A) + \\det(B)$?",
    answer: "No, and nothing simpler replaces it: a determinant of a sum does not decompose at all. The asymmetry is worth noticing, since $\\det(AB) = \\det(A)\\det(B)$ splits perfectly for products. The operator is multiplicative but not additive, so borrowing the additive habit from ordinary algebra fails here.",
    sectionId: "notation"
  },
  obj3: {
    question: "In Cramer's rule, does $\\Delta_x$ mean \"change in $x$\"?",
    answer: "No. Despite the shared letter, nothing is changing: $\\Delta_x$ is a fixed determinant of the matrix with the $x$ column replaced by the constants. The symbol holds three unrelated jobs across mathematics, as an increment in calculus, a discriminant in quadratics, and a determinant here. Only context separates them.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does a very small determinant mean a matrix is nearly singular?",
    answer: "No, the size of the determinant alone is misleading. The matrix $0.1 I_{100}$ has determinant $0.1^{100} = 10^{-100}$, one factor of $0.1$ from each of its $100$ rows, yet it only shrinks space evenly and its inverse $10 I_{100}$ is exact. Because $\\det(kA) = k^n \\det(A)$, simply rescaling a matrix moves its determinant by a huge factor without bringing it any closer to singular.",
    sectionId: "2"
  },
  obj5: {
    question: "Do $AB$ and $BA$ have the same determinant?",
    answer: "Yes, always, for square matrices of the same size, even when $AB \\neq BA$ as matrices. The product rule gives $\\det(AB) = \\det(A)\\det(B)$, and multiplying two numbers does not depend on their order, so $\\det(A)\\det(B) = \\det(B)\\det(A) = \\det(BA)$. The two products can have quite different entries, yet they scale volume by the same factor.",
    sectionId: "5"
  },
  obj6: {
    question: "Can the blocks of a block matrix be treated like numbers in $ad - bc$?",
    answer: "Not in general. For $\\begin{pmatrix} P & Q \\\\ R & S \\end{pmatrix}$ made of four square blocks of equal size, the copied formula $\\det(PS - QR)$ usually gives the wrong value, because matrix products depend on order. It does hold when $RS = SR$. The safe special case is block triangular: when $Q$ or $R$ is a zero block, the determinant is $\\det(P)\\det(S)$, whatever the other off-diagonal block contains.",
    sectionId: "8"
  },
  obj7: {
    question: "Does replacing a row with $2R_i - R_k$ change the determinant?",
    answer: "Yes, it doubles it. The step is a row scaling and a row addition at once: the multiple of $R_k$ is free, but the coefficient $2$ on the row being replaced multiplies the determinant by $2$. In general $R_i \\to aR_i + cR_k$ multiplies the determinant by $a$, whatever $c$ is. In the worked example this shortcut turns $232$ into $464$, so the final diagonal product has to be divided by every such coefficient.",
    sectionId: "pitfalls"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Properties of Determinants",
    "description": "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
    "url": "https://www.learnmathclass.com/linear-algebra/determinants/properties",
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
      "name": "Determinant Properties"
    },
    "teaches": [
      "Effect of row swap, scaling, addition on determinant",
      "Computing determinants via row reduction",
      "Multiplicative property det(AB) = det(A)det(B)",
      "Transpose invariance",
      "Triangular and diagonal matrix determinants",
      "Block triangular matrix determinants",
      "Invertibility equivalence"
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
        "name": "Properties of Determinants",
        "item": "https://www.learnmathclass.com/linear-algebra/determinants/properties"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    swapTable: ciSwapTable,
  };

  const demoUnits = {
    triangular: demoUnitFrame({
      svg: determinantDiagrams.diagonal,
      caption: 'Only the diagonal product survives',
      text: 'Every term in the full expansion that strays off the diagonal picks up a zero somewhere and dies, leaving a single surviving product. This is why reducing a matrix to triangular form before taking its determinant is worth the effort: the elimination is cheap and the answer is then one multiplication chain. See the same shortcut applied on the',
      href: '/linear-algebra/visual-tools/matrix-determinant',
      linkText: 'determinant visualizer',
    }),
  };

  // MistakeFix batch 20, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'ignoring-the-sign-of-a-row-swap', name: `Ignoring the sign of a row swap`, errorAt: 1,
        what: `Rows are exchanged to bring a nonzero entry into a pivot position, and the reduction carries on as if the determinant had not changed. The diagonal product of the final triangular matrix is then reported as $\\det(A)$, with the wrong sign whenever the number of swaps is odd.`,
        wrong: [`For $A = \\begin{pmatrix} 0 & 2 & 1 \\\\ 3 & 1 & 2 \\\\ 0 & 0 & 4 \\end{pmatrix}$ the first pivot is $0$, so rows $1$ and $2$ are swapped:`, `$$\\begin{pmatrix} 3 & 1 & 2 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 4 \\end{pmatrix}, \\qquad 3 \\cdot 2 \\cdot 4 = 24$$`],
        right: [`For $A = \\begin{pmatrix} 0 & 2 & 1 \\\\ 3 & 1 & 2 \\\\ 0 & 0 & 4 \\end{pmatrix}$ the first pivot is $0$, so rows $1$ and $2$ are swapped:`, `One swap was used, so the diagonal product is multiplied by $(-1)^1$, and $\\det(A) = -24$.`],
        why: `A swap changes no entry, so it hardly feels like an operation on the matrix, and in a long reduction the count is easy to lose.`,
        check: `Expand along a column with zeros. Column $1$ of $A$ has the single nonzero entry $3$, at position $(2,1)$, where the sign is $-$: $\\det(A) = -3 \\cdot \\det\\begin{pmatrix} 2 & 1 \\\\ 0 & 4 \\end{pmatrix} = -3 \\cdot 8 = -24$.` },
      { id: 'pulling-the-scalar-out-once', name: `Pulling the scalar out once`, errorAt: 1,
        what: `A scalar multiplying the whole matrix is taken out of the determinant as a single factor, $\\det(kA) = k \\det(A)$. But $kA$ scales every one of the $n$ rows, and each row gives its own factor $k$.`,
        wrong: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $\\det(A) = 4 - 6 = -2$,`, `And the single factor gives $\\det(3A) = 3 \\cdot (-2) = -6$.`],
        right: [`For $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $\\det(A) = 4 - 6 = -2$,`, `$3A = \\begin{pmatrix} 3 & 6 \\\\ 9 & 12 \\end{pmatrix}$, so $\\det(3A) = 36 - 54 = -18 = 3^2 \\cdot (-2)$.`],
        why: `The row-scaling rule takes out exactly one factor of $k$, and multiplying the whole matrix by $k$ is read as one scaling instead of $n$ of them.`,
        check: `Try $A = I_n$. The matrix $kI_n$ is diagonal with $n$ entries equal to $k$, so $\\det(kI_n) = k^n$. For $n = 2$ and $k = 2$ this is $4$, the value in the non-property example, not $2$.` },
      { id: 'doubling-a-row-to-avoid-fractions', name: `Doubling a row to avoid fractions`, errorAt: 1,
        what: `To keep the arithmetic in whole numbers, a row is replaced by a multiple of itself plus a multiple of another row, as in $R_4 \\to 2R_4 - R_2$. That step is a row scaling and a row addition at once. The addition is free, but the scaling multiplies the determinant by $2$.`,
        wrong: [`In the worked example, after the first round of eliminations, row $4$ is $(0, -1, 3, -10)$ and row $2$ is $(0, -2, 4, -5)$.`, `Replacing row $4$ by $2R_4 - R_2$ gives $(0, 0, 2, -15)$. Subtracting $\\frac{1}{4}$ of row $3$, which is $(0, 0, 8, -2)$, leaves $(0, 0, 0, -\\frac{29}{2})$, and the diagonal product is
$$2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{2}\\right) = 464$$`],
        right: [`In the worked example, after the first round of eliminations, row $4$ is $(0, -1, 3, -10)$ and row $2$ is $(0, -2, 4, -5)$.`, `The step $R_4 \\to 2R_4 - R_2$ doubled row $4$, so the product is $2 \\det(A)$ and $\\det(A) = \\frac{464}{2} = 232$. Using $R_4 \\to R_4 - \\frac{1}{2}R_2$, as the worked example does, gives $232$ directly.`],
        why: `The step still looks like adding a multiple of one row to another, and the coefficient on the row being replaced is easy to overlook. Only that coefficient matters: in $R_i \\to aR_i + cR_k$ the determinant is multiplied by $a$, whatever $c$ is.`,
        check: `For every step, look at the coefficient of the row being replaced. If it is not $1$, write it down, and divide the final diagonal product by the product of all such coefficients. The same bookkeeping covers dividing a pivot row by its pivot: halving row $1$ of the worked example leaves a diagonal product of $116$, which has to be multiplied by $2$.` },
    ],
  };

  // ProofSteps 2026-11-08: "The two products have the same determinant" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\det(AB) = \\det(BA)$' },
    steps: [
      { math: '$\\det(AB) = \\det(A)\\det(B)$', tag: 'product rule', why: 'The multiplicative property' },
      { math: '$= \\det(B)\\det(A)$', tag: 'key step', key: true, why: 'Multiplication of determinants is commutative even when matrix multiplication is not' },
      { math: '$= \\det(BA)$', tag: 'product rule', why: 'The multiplicative property, read backwards' },
    ],
  };

  // Procedure rollout 2026-11-14: The determinant by row reduction, step by step (obj4).
  const detRowReductionSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $4 \\times 4$ matrix $A$ of the worked example',
      rows: [
        { step: 'Reduce $A$ to upper triangular form', example: 'three rounds of row additions' },
        { step: 'Record every row swap and every row scaling', example: 'none were used' },
        { step: 'Multiply the diagonal entries of the triangular result', example: '$2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 232$' },
        { step: 'Adjust by the recorded sign flips and scale factors', example: 'nothing to adjust: $\\det(A) = 232$' },
      ],
    },
  };

  // RowOperationTrace 2026-11-14: The reduction, row operation by row operation (obj4).
  const detRowReductionTrace = {
    goal: 'Reduce $A$ to upper triangular form, keeping track of swaps and scalings.',
    reading: 'Only row additions were used, so nothing has to be adjusted: $\\det(A) = 2 \\cdot (-2) \\cdot 8 \\cdot \\left(-\\frac{29}{4}\\right) = 232$.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[2, 1, -1, 3], [4, 0, 2, 1], [-2, 3, 1, 5], [6, 2, 0, -1]], pivots: [[0, 0]],
        why: 'The matrix $A$.' },
      { id: 's1', label: 'Column 1', matrix: [[2, 1, -1, 3], [0, -2, 4, -5], [0, 4, 0, 8], [0, -1, 3, -10]], pivots: [[0, 0], [1, 1]],
        changed: [[1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3]],
        operation: ['R2 − 2·R1', 'R3 + R1', 'R4 − 3·R1'], why: 'Three row additions clear column $1$. The determinant is unchanged.' },
      { id: 's2', label: 'Column 2', matrix: [[2, 1, -1, 3], [0, -2, 4, -5], [0, 0, 8, -2], [0, 0, 1, '−15/2']], pivots: [[0, 0], [1, 1], [2, 2]],
        changed: [[2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]],
        operation: ['R3 + 2·R2', 'R4 − ½·R2'], why: 'Two more row additions clear column $2$.' },
      { id: 's3', label: 'Column 3', matrix: [[2, 1, -1, 3], [0, -2, 4, -5], [0, 0, 8, -2], [0, 0, 0, '−29/4']], pivots: [[0, 0], [1, 1], [2, 2], [3, 3]],
        changed: [[3, 2], [3, 3]],
        operation: 'R4 − ⅛·R3', why: 'The matrix is now upper triangular, with the determinant on its diagonal.', final: true },
    ],
  };

   return {
  props: {
    pageFacts,
    pageRules,
    pageTheorems,
    detRowReductionTrace,
    detRowReductionSteps,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    invertibilityRing,
    determinantProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Determinant Properties: Row Operations & Multiplicative Rule | Learn Math Class",
      description: "Learn determinant properties: row operations (swap, scale, add), multiplicative property det(AB)=det(A)det(B), transpose invariance, triangular matrices, block determinants, and the invertibility equivalence.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/determinants/properties",
      name: "Properties of Determinants"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps }

   export default function DeterminantPropertiesPage({ pageFacts, pageRules, pageTheorems, detRowReductionTrace, detRowReductionSteps, proofStepsData, pitfallData,
     seoData,
     sectionsContent,
     introContent,
     obj5Table,
     invertibilityRing,
     determinantProperties,
     faqQuestions,
     schemas, demoUnits, conceptIntroFigures
   }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Reordering the rows of a matrix looks like a cosmetic change. Does the determinant notice?`,
        content: [
          `Compute the determinant of $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ before and after a swap.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `A swap keeps the size of the determinant and flips its sign.`,
        content: [
          ciTable('swapTable'),
          `Swapping rows or swapping columns gives $2$ instead of $-2$. The last row has two equal rows, and its determinant is $0$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Each swap multiplies the determinant by −1, for rows and columns alike.`,
        content: [
          `The same rule holds for columns: swapping two columns also flips the sign. This follows from [transpose invariance](!/linear-algebra/determinants/properties#6), since swapping columns of $A$ is the same as swapping rows of $A^T$, and $\\det(A^T) = \\det(A)$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Row-swap rule:** exchanging two rows of a square matrix multiplies its determinant by $-1$, so $\\det(B) = -\\det(A)$.`,
        formula: [
          `Swapping two rows of a matrix multiplies its determinant by $-1$. If $B$ is obtained from $A$ by exchanging rows $i$ and $k$, then`,
          `@academic[formula_callout:determinant_row_swap|Determinant Row Swap|$$\\det(B) = -\\det(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#determinant_row_swap]@`,
        ],
        footer: `So swapping the rows of $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ turns its determinant $-2$ into $2$.`,
      },
      {
        id: 'kind',
        lead: `A matrix with two equal rows has determinant zero.`,
        content: [
          `@academic[fact,id:equal-rows-singular:A matrix with two equal rows is never invertible
Nothing in the matrix looks broken, yet it has no inverse. Row addition gives a second proof of $\\det(A) = 0$: subtracting one of the equal rows from the other leaves a zero row and does not change the determinant.
---
builton: Elementary row operation | /linear-algebra/definitions#elementary_row_operation
builton: Singular matrix | /linear-algebra/definitions#singular_matrix
similar: A matrix with a zero row has determinant $0$ | #zero-row-det
summary: Two equal rows force $\\det(A) = 0$, so the matrix is singular.
===
An immediate consequence is that any matrix with two identical rows has determinant zero. Swapping those two rows changes the sign of the determinant, yet the matrix itself is unchanged — the only number equal to its own negative is zero.]@`,
          `@academic[punchline:Every swap of two rows or two columns flips the sign, so two equal rows force the determinant to zero.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Swaps made during elimination have to be counted.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Ignoring the sign of a row swap
Swapping the rows of $\\begin{pmatrix} 0 & 1 \\\\ 2 & 3 \\end{pmatrix}$ to reach the triangular $\\begin{pmatrix} 2 & 3 \\\\ 0 & 1 \\end{pmatrix}$ and keeping its diagonal product gives $2$. The swap flips the sign: the determinant is $0 \\cdot 3 - 1 \\cdot 2 = -2$.
[Read more](!#pitfall-ignoring-the-sign-of-a-row-swap)]@`,
          `Each row swap during [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) must be tracked. If the reduction to triangular form uses $s$ row swaps, the sign correction is $(-1)^s$.`,
          `Swaps enter elimination whenever a pivot position holds a zero. No multiple of that row can clear the entries below it, so a lower row with a nonzero entry in that column is moved up first. The swap only reorders the rows, and every row of the matrix is still present afterwards.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, row scaling and row addition, computing determinants by row reduction, the multiplicative property, transpose invariance, triangular and block triangular matrices, the invertibility equivalence, a summary and common pitfalls.`,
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
          <Theorem key={'thm-det-row-swap'} id="det-row-swap" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-det-equal-rows-zero'} id="det-equal-rows-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            sheet={laDeterminantsNotationSheet}
            current={'/linear-algebra/determinants/properties'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-det-row-scaling'} id="det-row-scaling" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-det-zero-row'} id="det-zero-row" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-det-row-additivity'} id="det-row-additivity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-det-row-addition'} id="det-row-addition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-det-row-equivalent-zero'} id="det-row-equivalent-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj4-row-trace'}
            id="determinant-row-reduction-trace"
            title="The reduction, row operation by row operation"
            source="/linear-algebra/determinants/properties"
            before={"The worked example with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={detRowReductionTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-procedure'}
            id="determinant-row-reduction-steps"
            title="The determinant by row reduction, step by step"
            source="/linear-algebra/determinants/properties"
            before={"The procedure on the worked example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={detRowReductionSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a determinant by row reduction](!/linear-algebra/determinants/methods/determinant-row-reduction) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-det-of-product'} id="det-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-det-power-inverse'} id="det-power-inverse" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-one-sided-inverse'} id="one-sided-inverse" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-determinant-product-order-proof'}
            id="determinant-product-order-proof"
            title="The two products have the same determinant"
            source="/linear-algebra/determinants/properties"
            related={false}
            before={"The chain above, one equality per line."}
            after={"The swap happens between two numbers in the middle line, where order never matters."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <DiagramFrame
            key={'feature-matrix-properties-multiplicative-property-matrix'}
            id="properties-multiplicative-property-matrix"
            title="The Multiplicative Property"
            source="/linear-algebra/determinants/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:The determinant of a product is the product of the determinants, a rule with no counterpart for sums.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use determinant properties](!/linear-algebra/determinants/methods/determinant-properties) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-det-of-transpose'} id="det-of-transpose" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-det-triangular'} id="det-triangular" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-triangular'} dangerouslySetInnerHTML={{ __html: demoUnits.triangular }} />,
          `Row reduction and the determinant therefore work together rather than against each other, provided the swaps and scalings are tracked.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the determinant of a triangular matrix](!/linear-algebra/determinants/methods/triangular-determinant) →@`,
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
            key={'obj9-diagram'}
            id="determinant-invertibility-ring"
            title="One question, twelve answers"
            source="/linear-algebra/determinants/properties"
            formats={['png', 'pdf', 'svg']}
          >
            <EquivalenceRing data={invertibilityRing} theme="navy" variant="ring" />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-diagram'}
            id="determinant-properties"
            title="What each operation does to the determinant"
            source="/linear-algebra/determinants/properties"
          >
            <PropertyLawCard data={determinantProperties} theme="navy" />
          </DiagramFrame>,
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
            id="determinant-property-pitfalls"
            title="Common pitfalls with the properties of determinants"
            source="/linear-algebra/determinants/properties"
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
        title:`Determinant Properties FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Determinants</h1>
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
   {/* <ScrollUpButton/> */}
   </>
  )
}