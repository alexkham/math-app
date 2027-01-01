// // // // tables-optimized: v4 | 2026-05-20 | 4 tables (obj6 aggregation, obj7 comparison, obj11 aggregation, obj12 summary capstone)

// // // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // // import Sections from '@/app/components/page-components/section/Sections'
// // // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // // import '../../../pages.css'
// // // import Head from 'next/head'
// // // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // // import { tableHeaders } from '@/app/styles/theme'


// // // export async function getStaticProps(){
// // // const keyWords = [
// // //   'matrix operations',
// // //   'matrix addition',
// // //   'matrix multiplication',
// // //   'matrix transpose',
// // //   'scalar multiplication matrix',
// // //   'matrix multiplication rules',
// // //   'matrix multiplication not commutative',
// // //   'matrix powers',
// // //   'elementary matrices',
// // //   'matrix decomposition',
// // //   'matrix product dimensions',
// // //   'transpose properties',
// // //   'linear combination matrices',
// // //   'LU decomposition',
// // //   'matrix arithmetic linear algebra'
// // // ]

// // //   const linkStyle = 'color: inherit; text-decoration: underline;'

// // //   // ---------- TABLES ----------

// // //   // obj6 — aggregation: matrix multiplication properties (with failures)
// // //   const obj6Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Property</th>
// // //       <th style="${tableHeaders.aggregation}" >Status</th>
// // //       <th style="${tableHeaders.aggregation}">Identity / note</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Associativity</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">holds</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)C = A(BC)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Left distribution</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">holds</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A(B + C) = AB + AC</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right distribution</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">holds</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A + B)C = AC + BC</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar passage</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">holds</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(AB) = (cA)B = A(cB)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold;">holds</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">AI = IA = A</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutativity</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">fails</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">AB ≠ BA in general</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero-product law</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold;">fails</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">AB = O can occur with A ≠ O and B ≠ O</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Cancellation</td>
// // //       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold;">fails</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">AB = AC ⇏ B = C unless A is <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">invertible</a></td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj7 — comparison: four interpretations of matrix multiplication
// // //   const obj7Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.comparison}">Interpretation</th>
// // //       <th style="${tableHeaders.comparison}">Building block</th>
// // //       <th style="${tableHeaders.comparison}">Formula for AB</th>
// // //       <th style="${tableHeaders.comparison}">When it shines</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Entry-by-entry</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar (i, j) entries</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hand computation, definition</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column view</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns of B</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column j of AB = A · bⱼ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">link to <a href="/linear-algebra/transformations" style="${linkStyle}">linear transformations</a></td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row view</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rows of A</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row i of AB = aᵢ · B</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>, row reduction</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Outer product sum</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">rank-1 matrices</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">AB = Σₖ (col k of A)(row k of B)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">low-rank approximation, SVD</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj11 — aggregation: matrix decompositions catalog
// // //   const obj11Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Decomposition</th>
// // //       <th style="${tableHeaders.aggregation}">Form</th>
// // //       <th style="${tableHeaders.aggregation}">Requires</th>
// // //       <th style="${tableHeaders.aggregation}">Primary use</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LU</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LU (L lower, U upper triangular)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any square matrix (with pivoting)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solving Ax = b for many right-hand sides</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">QR</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = QR (Q orthogonal, R upper triangular)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any matrix</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">least squares, eigenvalue algorithms</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cholesky</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LLᵀ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">symmetric</a> positive definite</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-cost LU for SPD systems</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigendecomposition</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = PDP⁻¹ (D diagonal)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalizable square matrix</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers, spectral analysis</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SVD</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">A = UΣVᵀ (U, V orthogonal; Σ diagonal ≥ 0)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">any matrix of any shape</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">rank, fundamental subspaces, best low-rank approximation</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // obj12 — summary capstone: all operations + dimension and structure
// // //   const summaryTable = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.summary}">Operation</th>
// // //       <th style="${tableHeaders.summary}">Input requirement</th>
// // //       <th style="${tableHeaders.summary}">Result size</th>
// // //       <th style="${tableHeaders.summary}">Key property</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition / subtraction</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both m × n</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; additive identity O</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiplication</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n; c any scalar</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributes over both matrix and scalar sum</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear combination</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all Aᵢ same m × n shape</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turns m × n matrices into a <a href="/linear-algebra/vector-spaces" style="${linkStyle}">vector space</a> of dimension mn</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n, B is n × p &nbsp;(inner dims match)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × p</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">associative, NOT commutative; inner dim consumed</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n (no other restriction)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × m</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ (order reverses)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power Aᵏ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">A square (n × n), k ≥ 0 (or k ∈ ℤ if invertible)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">n × n</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">Aʲ Aᵏ = Aʲ⁺ᵏ; (AB)ᵏ ≠ Aᵏ Bᵏ in general</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // //   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // // //  const sectionsContent = {
// // // //   obj1: {
// // // //     title: `Matrix Addition`,
// // // //     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// // // // $$(A + B)_{ij} = a_{ij} + b_{ij}$$

// // // // For example,

// // // // $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// // // // If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// // // // Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj2: {
// // // //     title: `Matrix Subtraction`,
// // // //     content: `Subtraction is defined as addition of the negative:

// // // // $$A - B = A + (-B)$$

// // // // Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj3: {
// // // //     title: `Scalar Multiplication`,
// // // //     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// // // // $$(cA)_{ij} = c \\cdot a_{ij}$$

// // // // For example,

// // // // $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// // // // Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj4: {
// // // //     title: `Linear Combinations of Matrices`,
// // // //     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// // // // $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// // // // is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj5: {
// // // //     title: `Matrix Multiplication — Definition`,
// // // //     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// // // // $$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$

// // // // The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// // // // ## Worked Example

// // // // $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// // // // The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// // // // $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// // // // $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// // // // $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// // // // Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj6: {
// // // //     title: `Matrix Multiplication — Properties`,
// // // //     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// // // // Associativity holds: $(AB)C = A(BC)$ whenever all products are defined. Distribution holds on both sides: $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$. Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// // // // Commutativity, however, fails. In general, $AB \\neq BA$, even when both products happen to be defined. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// // // // Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj7: {
// // // //     title: `Matrix Multiplication — Column and Row Interpretations`,
// // // //     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// // // // The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// // // // $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// // // // Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// // // // The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// // // // A third perspective writes the product as a sum of rank-one outer products:

// // // // $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// // // // Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj8: {
// // // //     title: `The Transpose`,
// // // //     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// // // // $$(A^T)_{ij} = a_{ji}$$

// // // // For example,

// // // // $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// // // // The transpose satisfies $(A^T)^T = A$, distributes over addition ($(A + B)^T = A^T + B^T$), and commutes with scalar multiplication ($(cA)^T = cA^T$). The product rule reverses the order:

// // // // $$(AB)^T = B^T A^T$$

// // // // This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// // // // A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj9: {
// // // //     title: `Matrix Powers`,
// // // //     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// // // // $$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$

// // // // The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// // // // One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// // // // Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj10: {
// // // //     title: `Elementary Matrices`,
// // // //     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// // // // The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// // // // Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// // // // This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj11: {
// // // //     title: `Matrix Decompositions`,
// // // //     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// // // // The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// // // // The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// // // // The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// // // // The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// // // // The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// // // // Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj12: {
// // // //     title: `Dimension Summary`,
// // // //     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// // // // A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The "inner" dimensions must match and are consumed; the "outer" dimensions survive into the result.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // // }



// // // // formulas-injected: v1 | 2026-06-16 | 13 callouts (obj1 matrix_addition direct, obj2 matrix_subtraction direct, obj3 scalar_multiplication_of_matrices direct, obj5 matrix_multiplication direct, obj6 matrix_multiplication_associativity + matrix_multiplication_distributivity + matrix_multiplication_non_commutativity inline-promote, obj8 transpose_definition direct + transpose_involution + transpose_of_sum + transpose_of_scalar_multiple inline-promote + transpose_of_product direct, obj9 matrix_power direct)

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Matrix Addition`,
// // //     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// // // @academic[formula_callout:matrix_addition|Matrix Addition|$$(A + B)_{ij} = a_{ij} + b_{ij}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_addition]@

// // // For example,

// // // $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// // // If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// // // Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Matrix Subtraction`,
// // //     content: `Subtraction is defined as addition of the negative:

// // // @academic[formula_callout:matrix_subtraction|Matrix Subtraction|$$A - B = A + (-B)$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_subtraction]@

// // // Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Scalar Multiplication`,
// // //     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// // // @academic[formula_callout:scalar_multiplication_of_matrices|Scalar Multiplication of Matrices|$$(cA)_{ij} = c \\cdot a_{ij}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#scalar_multiplication_of_matrices]@

// // // For example,

// // // $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// // // Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Linear Combinations of Matrices`,
// // //     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// // // $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// // // is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Matrix Multiplication — Definition`,
// // //     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// // // @academic[formula_callout:matrix_multiplication|Matrix Multiplication|$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication]@

// // // The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// // // ## Worked Example

// // // $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// // // The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// // // $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// // // $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// // // $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// // // Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Matrix Multiplication — Properties`,
// // //     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// // // Associativity holds whenever all products are defined:

// // // @academic[formula_callout:matrix_multiplication_associativity|Matrix Multiplication Associativity|$$(AB)C = A(BC)$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_associativity]@

// // // Distribution holds on both sides:

// // // @academic[formula_callout:matrix_multiplication_distributivity|Matrix Multiplication Distributivity|$$A(B + C) = AB + AC, \\quad (A + B)C = AC + BC$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_distributivity]@

// // // Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// // // Commutativity, however, fails:

// // // @academic[formula_callout:matrix_multiplication_non_commutativity|Matrix Multiplication Non-Commutativity|$$AB \\neq BA \\text{ in general}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_non_commutativity]@

// // // Even when both products happen to be defined, they generally produce different results. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// // // Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Matrix Multiplication — Column and Row Interpretations`,
// // //     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// // // The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// // // $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// // // Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// // // The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// // // A third perspective writes the product as a sum of rank-one outer products:

// // // $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// // // Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `The Transpose`,
// // //     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// // // @academic[formula_callout:transpose_definition|Transpose Definition|$$(A^T)_{ij} = a_{ji}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#transpose_definition]@

// // // For example,

// // // $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// // // Applying the transpose twice recovers the original matrix:

// // // @academic[formula_callout:transpose_involution|Transpose Involution|$$(A^T)^T = A$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#transpose_involution]@

// // // The transpose distributes over addition:

// // // @academic[formula_callout:transpose_of_sum|Transpose of Sum|$$(A + B)^T = A^T + B^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#transpose_of_sum]@

// // // and commutes with scalar multiplication:

// // // @academic[formula_callout:transpose_of_scalar_multiple|Transpose of Scalar Multiple|$$(cA)^T = c\\, A^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#transpose_of_scalar_multiple]@

// // // The product rule reverses the order:

// // // @academic[formula_callout:transpose_of_product|Transpose of Product|$$(AB)^T = B^T A^T$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#transpose_of_product]@

// // // This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// // // A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Matrix Powers`,
// // //     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// // // @academic[formula_callout:matrix_power|Matrix Power|$$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$]@
// // // @academic[formulas_link:/linear-algebra/formulas#matrix_power]@

// // // The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// // // One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// // // Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Elementary Matrices`,
// // //     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// // // The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// // // Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// // // This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Matrix Decompositions`,
// // //     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// // // The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// // // The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// // // The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// // // The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// // // The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// // // Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj12: {
// // //     title: `Dimension Summary`,
// // //     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// // // A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The &quot;inner&quot; dimensions must match and are consumed; the &quot;outer&quot; dimensions survive into the result.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }



// // // const introContent = {

// // //     id: "intro",
// // //   title: `Manipulating Matrices`,
// // //   content: `Matrices support a family of operations — addition, scalar multiplication, matrix multiplication, transposition, and exponentiation — each with its own rules and dimension requirements. Matrix multiplication stands apart from the rest: it is not commutative, it demands compatible dimensions, and it admits several geometric and algebraic interpretations that make it one of the richest operations in all of mathematics.`,
// // // }


// // // const faqQuestions = {
// // //   obj1: {
// // //     question: "How do you add two matrices?",
// // //     answer: "Two matrices can be added only if they share the same dimensions. The sum is computed entry by entry: the (i,j) entry of A + B equals the sum of the (i,j) entries of A and B. Matrix addition is commutative and associative, with the zero matrix serving as the additive identity.",
// // //     sectionId: "1"
// // //   },
// // //   obj2: {
// // //     question: "How does matrix multiplication work?",
// // //     answer: "To multiply an m × n matrix A by an n × p matrix B, the number of columns of A must equal the number of rows of B. Each entry of the product AB is the dot product of a row of A with a column of B, producing an m × p result. Matrix multiplication is associative and distributive but not commutative.",
// // //     sectionId: "5"
// // //   },
// // //   obj3: {
// // //     question: "Why is matrix multiplication not commutative?",
// // //     answer: "Matrix multiplication is not commutative because each entry depends on the order of row-column pairings. Even for two square matrices of the same size, AB and BA generally produce different results. Additionally, the product of nonzero matrices can be zero, and cancellation does not hold unless the left factor is invertible.",
// // //     sectionId: "6"
// // //   },
// // //   obj4: {
// // //     question: "What does transposing a matrix do?",
// // //     answer: "Transposing a matrix converts its rows into columns and vice versa, turning an m × n matrix into an n × m matrix. The transpose reverses the order of products: (AB)ᵀ = BᵀAᵀ. A matrix equal to its own transpose is called symmetric.",
// // //     sectionId: "8"
// // //   },
// // //   obj5: {
// // //     question: "What are elementary matrices used for?",
// // //     answer: "An elementary matrix results from performing a single row operation on the identity matrix. Left-multiplying any matrix by an elementary matrix performs that same row operation. Every invertible matrix can be expressed as a product of elementary matrices, connecting row reduction to matrix factorization.",
// // //     sectionId: "10"
// // //   }
// // // }


// // // const schemas = {
// // //   learningResource: {
// // //     "@context": "https://schema.org",
// // //     "@type": "LearningResource",
// // //     "name": "Matrix Operations",
// // //     "description": "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
// // //     "url": "https://www.learnmathclass.com/linear-algebra/matrix/operations",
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
// // //       "name": "Matrix Operations"
// // //     },
// // //     "teaches": [
// // //       "Matrix addition, subtraction, and scalar multiplication",
// // //       "Matrix multiplication definition and dimension requirements",
// // //       "Non-commutativity of matrix products",
// // //       "Transpose operation and its properties",
// // //       "Matrix powers and diagonalization for efficient computation",
// // //       "Elementary matrices and matrix decompositions"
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
// // //         "name": "Matrices",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 4,
// // //         "name": "Matrix Operations",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/matrix/operations"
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
// // //     obj6Table,
// // //     obj7Table,
// // //     obj11Table,
// // //     summaryTable,
// // //     faqQuestions,
// // //     schemas,
// // //     seoData: {
// // //       title: "Matrix Operations: Rules & Properties | Learn Math Class",
// // //       description: "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
// // //       keywords: keyWords.join(", "),
// // //       url: "/linear-algebra/matrix/operations",
// // //       name: "Matrix Operations"
// // //     },
// // //   }
// // // }
// // //    }


// // //    export default function MatrixOperationsPage({seoData, sectionsContent, introContent, obj6Table, obj7Table, obj11Table, summaryTable, faqQuestions, schemas}) {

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
// // //           <div key={'obj6-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj6Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'7',
// // //         title:sectionsContent.obj7.title,
// // //         link:sectionsContent.obj7.link,
// // //         content:[
// // //           sectionsContent.obj7.content,
// // //           <div key={'obj7-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj7Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'8',
// // //         title:sectionsContent.obj8.title,
// // //         link:sectionsContent.obj8.link,
// // //         content:[
// // //           sectionsContent.obj8.content,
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
// // //         ]
// // //     },
// // //     {
// // //         id:'11',
// // //         title:sectionsContent.obj11.title,
// // //         link:sectionsContent.obj11.link,
// // //         content:[
// // //           sectionsContent.obj11.content,
// // //           <div key={'obj11-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: obj11Table }} />,
// // //         ]
// // //     },
// // //     {
// // //         id:'12',
// // //         title:sectionsContent.obj12.title,
// // //         link:sectionsContent.obj12.link,
// // //         content:[
// // //           sectionsContent.obj12.content,
// // //           <div key={'summary-table'} style={tableWrapStyle}
// // //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// // //         ]
// // //     },
// // //     // {
// // //     //     id:'13',
// // //     //     title:sectionsContent.obj13.title,
// // //     //     link:sectionsContent.obj13.link,
// // //     //     content:[
// // //     //       sectionsContent.obj13.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'14',
// // //     //     title:sectionsContent.obj14.title,
// // //     //     link:sectionsContent.obj14.link,
// // //     //     content:[
// // //     //       sectionsContent.obj14.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'15',
// // //     //     title:sectionsContent.obj15.title,
// // //     //     link:sectionsContent.obj15.link,
// // //     //     content:[
// // //     //       sectionsContent.obj15.content,
// // //     //     ]
// // //     // },

// // // ]

// // //   return (
// // //    <>
// // // <Head>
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
// // //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Matrices</h1>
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



// // // tables-optimized: v4 | 2026-05-20 | 4 tables (obj6 aggregation, obj7 comparison, obj11 aggregation, obj12 summary capstone)

// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import '../../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import { tableHeaders } from '@/app/styles/theme'
// // import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'


// // export async function getStaticProps(){
// // const keyWords = [
// //   'matrix operations',
// //   'matrix addition',
// //   'matrix multiplication',
// //   'matrix transpose',
// //   'scalar multiplication matrix',
// //   'matrix multiplication rules',
// //   'matrix multiplication not commutative',
// //   'matrix powers',
// //   'elementary matrices',
// //   'matrix decomposition',
// //   'matrix product dimensions',
// //   'transpose properties',
// //   'linear combination matrices',
// //   'LU decomposition',
// //   'matrix arithmetic linear algebra'
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj6 — which algebraic laws survive the matrix product
// //   const multiplicationLaws = {
// //     kicker: 'Matrix · multiplication',
// //     title: 'Which laws survive the product',
// //     tallyLabel: 'laws',
// //     intro: 'Matrix multiplication inherits most of scalar arithmetic and breaks four rules that are deeply ingrained from it. Every entry states its condition; every failure exhibits the pair that breaks it.',
// //     footnote: 'Four of eight fail. Each failure traces back to the same root — a matrix can collapse directions, and a collapsed direction cannot be recovered. That is what [invertibility](!/linear-algebra/matrix/inverse) restores, and why every &quot;holds when&quot; below names it.',
// //     laws: [
// //       {
// //         name: 'Associativity',
// //         statement: '$(AB)C = A(BC)$',
// //         verdict: 'holds',
// //         requires: 'all products defined',
// //         note: 'Lets you drop parentheses entirely in a chain of products — the reason [matrix powers](!/linear-algebra/matrix/operations) are well defined without bracketing.',
// //       },
// //       {
// //         name: 'Left distribution',
// //         statement: '$A(B + C) = AB + AC$',
// //         verdict: 'holds',
// //         requires: '$B, C$ same shape',
// //       },
// //       {
// //         name: 'Right distribution',
// //         statement: '$(A + B)C = AC + BC$',
// //         verdict: 'holds',
// //         requires: '$A, B$ same shape',
// //         note: 'Left and right distribution are separate statements and each must be checked, precisely because the product does not commute.',
// //       },
// //       {
// //         name: 'Scalar passage',
// //         statement: '$c(AB) = (cA)B = A(cB)$',
// //         verdict: 'holds',
// //         requires: 'any scalar $c$',
// //       },
// //       {
// //         name: 'Identity',
// //         statement: '$AI = IA = A$',
// //         verdict: 'holds',
// //         requires: 'conformable dimensions',
// //         note: 'The one place commutativity is guaranteed — $I$ commutes with everything its shape allows.',
// //       },
// //       {
// //         name: 'Commutativity',
// //         statement: '$AB \\neq BA$ in general',
// //         verdict: 'fails',
// //         holdsWhen: 'both diagonal, or $B = A^{-1}$, or $B = I$',
// //         note: 'The most consequential failure in the subject. It is why the transpose reverses order and why [similarity](!/linear-algebra/transformations/basis-change) rather than equality is the working notion of &quot;same transformation&quot;.',
// //         witness: {
// //           label: 'Witness',
// //           lines: [
// //             'A = [[1, 2], [0, 0]],  B = [[0, 0], [3, 4]]',
// //             'AB = [[6, 8], [0, 0]]',
// //             'BA = [[0, 0], [3, 6]]',
// //           ],
// //         },
// //       },
// //       {
// //         name: 'Zero-product law',
// //         statement: '$AB = O \\nRightarrow A = O$ or $B = O$',
// //         verdict: 'fails',
// //         holdsWhen: 'either factor invertible',
// //         note: 'Matrices are not an integral domain. Two nonzero matrices can annihilate each other — which is what a nontrivial [null space](!/linear-algebra/vector-spaces/fundamental-spaces) means at the level of the whole product.',
// //         witness: {
// //           label: 'Witness',
// //           lines: [
// //             'A = [[1, 2], [2, 4]],  B = [[2, −4], [−1, 2]]',
// //             'AB = O, with neither factor zero',
// //           ],
// //         },
// //       },
// //       {
// //         name: 'Cancellation',
// //         statement: '$AB = AC \\nRightarrow B = C$',
// //         verdict: 'fails',
// //         holdsWhen: '$A$ [invertible](!/linear-algebra/matrix/inverse)',
// //         failsWhen: '$A$ singular',
// //         witness: {
// //           label: 'Witness',
// //           lines: [
// //             'A = [[1, 0], [0, 0]]',
// //             'B = [[1, 1], [1, 1]],  C = [[1, 1], [2, 2]]',
// //             'AB = AC = [[1, 1], [0, 0]] but B ≠ C',
// //           ],
// //         },
// //       },
// //     ],
// //   }

// //   // obj7 — comparison: four interpretations of matrix multiplication
// //   const obj7Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Interpretation</th>
// //       <th style="${tableHeaders.comparison}">Building block</th>
// //       <th style="${tableHeaders.comparison}">Formula for AB</th>
// //       <th style="${tableHeaders.comparison}">When it shines</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Entry-by-entry</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar (i, j) entries</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hand computation, definition</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column view</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns of B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column j of AB = A · bⱼ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">link to <a href="/linear-algebra/transformations" style="${linkStyle}">linear transformations</a></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row view</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rows of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row i of AB = aᵢ · B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>, row reduction</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Outer product sum</td>
// //       <td style="padding: 12px 15px; color: #34495e;">rank-1 matrices</td>
// //       <td style="padding: 12px 15px; color: #34495e;">AB = Σₖ (col k of A)(row k of B)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">low-rank approximation, SVD</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj11 — aggregation: matrix decompositions catalog
// //   const obj11Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Decomposition</th>
// //       <th style="${tableHeaders.aggregation}">Form</th>
// //       <th style="${tableHeaders.aggregation}">Requires</th>
// //       <th style="${tableHeaders.aggregation}">Primary use</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LU</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LU (L lower, U upper triangular)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any square matrix (with pivoting)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solving Ax = b for many right-hand sides</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">QR</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = QR (Q orthogonal, R upper triangular)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any matrix</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">least squares, eigenvalue algorithms</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cholesky</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LLᵀ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">symmetric</a> positive definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-cost LU for SPD systems</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigendecomposition</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = PDP⁻¹ (D diagonal)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalizable square matrix</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers, spectral analysis</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SVD</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A = UΣVᵀ (U, V orthogonal; Σ diagonal ≥ 0)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">any matrix of any shape</td>
// //       <td style="padding: 12px 15px; color: #34495e;">rank, fundamental subspaces, best low-rank approximation</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj12 — summary capstone: all operations + dimension and structure
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Operation</th>
// //       <th style="${tableHeaders.summary}">Input requirement</th>
// //       <th style="${tableHeaders.summary}">Result size</th>
// //       <th style="${tableHeaders.summary}">Key property</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition / subtraction</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both m × n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; additive identity O</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiplication</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n; c any scalar</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributes over both matrix and scalar sum</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear combination</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all Aᵢ same m × n shape</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turns m × n matrices into a <a href="/linear-algebra/vector-spaces" style="${linkStyle}">vector space</a> of dimension mn</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n, B is n × p &nbsp;(inner dims match)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × p</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">associative, NOT commutative; inner dim consumed</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n (no other restriction)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × m</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ (order reverses)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power Aᵏ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A square (n × n), k ≥ 0 (or k ∈ ℤ if invertible)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">n × n</td>
// //       <td style="padding: 12px 15px; color: #34495e;">Aʲ Aᵏ = Aʲ⁺ᵏ; (AB)ᵏ ≠ Aᵏ Bᵏ in general</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // //  const sectionsContent = {
// // //   obj1: {
// // //     title: `Matrix Addition`,
// // //     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// // // $$(A + B)_{ij} = a_{ij} + b_{ij}$$

// // // For example,

// // // $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// // // If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// // // Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Matrix Subtraction`,
// // //     content: `Subtraction is defined as addition of the negative:

// // // $$A - B = A + (-B)$$

// // // Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Scalar Multiplication`,
// // //     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// // // $$(cA)_{ij} = c \\cdot a_{ij}$$

// // // For example,

// // // $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// // // Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Linear Combinations of Matrices`,
// // //     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// // // $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// // // is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Matrix Multiplication — Definition`,
// // //     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// // // $$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$

// // // The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// // // ## Worked Example

// // // $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// // // The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// // // $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// // // $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// // // $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// // // Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Matrix Multiplication — Properties`,
// // //     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// // // Associativity holds: $(AB)C = A(BC)$ whenever all products are defined. Distribution holds on both sides: $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$. Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// // // Commutativity, however, fails. In general, $AB \\neq BA$, even when both products happen to be defined. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// // // Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Matrix Multiplication — Column and Row Interpretations`,
// // //     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// // // The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// // // $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// // // Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// // // The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// // // A third perspective writes the product as a sum of rank-one outer products:

// // // $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// // // Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `The Transpose`,
// // //     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// // // $$(A^T)_{ij} = a_{ji}$$

// // // For example,

// // // $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// // // The transpose satisfies $(A^T)^T = A$, distributes over addition ($(A + B)^T = A^T + B^T$), and commutes with scalar multiplication ($(cA)^T = cA^T$). The product rule reverses the order:

// // // $$(AB)^T = B^T A^T$$

// // // This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// // // A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Matrix Powers`,
// // //     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// // // $$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$

// // // The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// // // One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// // // Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Elementary Matrices`,
// // //     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// // // The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// // // Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// // // This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Matrix Decompositions`,
// // //     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// // // The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// // // The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// // // The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// // // The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// // // The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// // // Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj12: {
// // //     title: `Dimension Summary`,
// // //     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// // // A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The "inner" dimensions must match and are consumed; the "outer" dimensions survive into the result.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }



// // // formulas-injected: v1 | 2026-06-16 | 13 callouts (obj1 matrix_addition direct, obj2 matrix_subtraction direct, obj3 scalar_multiplication_of_matrices direct, obj5 matrix_multiplication direct, obj6 matrix_multiplication_associativity + matrix_multiplication_distributivity + matrix_multiplication_non_commutativity inline-promote, obj8 transpose_definition direct + transpose_involution + transpose_of_sum + transpose_of_scalar_multiple inline-promote + transpose_of_product direct, obj9 matrix_power direct)

// // const sectionsContent = {
// //   obj1: {
// //     title: `Matrix Addition`,
// //     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// // @academic[formula_callout:matrix_addition|Matrix Addition|$$(A + B)_{ij} = a_{ij} + b_{ij}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_addition]@

// // For example,

// // $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// // If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// // Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Matrix Subtraction`,
// //     content: `Subtraction is defined as addition of the negative:

// // @academic[formula_callout:matrix_subtraction|Matrix Subtraction|$$A - B = A + (-B)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_subtraction]@

// // Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Scalar Multiplication`,
// //     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// // @academic[formula_callout:scalar_multiplication_of_matrices|Scalar Multiplication of Matrices|$$(cA)_{ij} = c \\cdot a_{ij}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#scalar_multiplication_of_matrices]@

// // For example,

// // $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// // Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Linear Combinations of Matrices`,
// //     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// // $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// // is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Matrix Multiplication — Definition`,
// //     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// // @academic[formula_callout:matrix_multiplication|Matrix Multiplication|$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication]@

// // The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// // ## Worked Example

// // $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// // The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// // $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// // $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// // $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// // Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Matrix Multiplication — Properties`,
// //     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// // Associativity holds whenever all products are defined:

// // @academic[formula_callout:matrix_multiplication_associativity|Matrix Multiplication Associativity|$$(AB)C = A(BC)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_associativity]@

// // Distribution holds on both sides:

// // @academic[formula_callout:matrix_multiplication_distributivity|Matrix Multiplication Distributivity|$$A(B + C) = AB + AC, \\quad (A + B)C = AC + BC$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_distributivity]@

// // Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// // Commutativity, however, fails:

// // @academic[formula_callout:matrix_multiplication_non_commutativity|Matrix Multiplication Non-Commutativity|$$AB \\neq BA \\text{ in general}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_non_commutativity]@

// // Even when both products happen to be defined, they generally produce different results. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// // Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Matrix Multiplication — Column and Row Interpretations`,
// //     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// // The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// // $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// // Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// // The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// // A third perspective writes the product as a sum of rank-one outer products:

// // $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// // Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Transpose`,
// //     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// // @academic[formula_callout:transpose_definition|Transpose Definition|$$(A^T)_{ij} = a_{ji}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#transpose_definition]@

// // For example,

// // $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// // Applying the transpose twice recovers the original matrix:

// // @academic[formula_callout:transpose_involution|Transpose Involution|$$(A^T)^T = A$$]@
// // @academic[formulas_link:/linear-algebra/formulas#transpose_involution]@

// // The transpose distributes over addition:

// // @academic[formula_callout:transpose_of_sum|Transpose of Sum|$$(A + B)^T = A^T + B^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#transpose_of_sum]@

// // and commutes with scalar multiplication:

// // @academic[formula_callout:transpose_of_scalar_multiple|Transpose of Scalar Multiple|$$(cA)^T = c\\, A^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#transpose_of_scalar_multiple]@

// // The product rule reverses the order:

// // @academic[formula_callout:transpose_of_product|Transpose of Product|$$(AB)^T = B^T A^T$$]@
// // @academic[formulas_link:/linear-algebra/formulas#transpose_of_product]@

// // This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// // A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Matrix Powers`,
// //     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// // @academic[formula_callout:matrix_power|Matrix Power|$$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$]@
// // @academic[formulas_link:/linear-algebra/formulas#matrix_power]@

// // The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// // One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// // Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Elementary Matrices`,
// //     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// // The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// // Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// // This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Matrix Decompositions`,
// //     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// // The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// // The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// // The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// // The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// // The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// // Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj12: {
// //     title: `Dimension Summary`,
// //     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// // A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The &quot;inner&quot; dimensions must match and are consumed; the &quot;outer&quot; dimensions survive into the result.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // const introContent = {

// //     id: "intro",
// //   title: `Manipulating Matrices`,
// //   content: `Matrices support a family of operations — addition, scalar multiplication, matrix multiplication, transposition, and exponentiation — each with its own rules and dimension requirements. Matrix multiplication stands apart from the rest: it is not commutative, it demands compatible dimensions, and it admits several geometric and algebraic interpretations that make it one of the richest operations in all of mathematics.`,
// // }


// // const faqQuestions = {
// //   obj1: {
// //     question: "How do you add two matrices?",
// //     answer: "Two matrices can be added only if they share the same dimensions. The sum is computed entry by entry: the (i,j) entry of A + B equals the sum of the (i,j) entries of A and B. Matrix addition is commutative and associative, with the zero matrix serving as the additive identity.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How does matrix multiplication work?",
// //     answer: "To multiply an m × n matrix A by an n × p matrix B, the number of columns of A must equal the number of rows of B. Each entry of the product AB is the dot product of a row of A with a column of B, producing an m × p result. Matrix multiplication is associative and distributive but not commutative.",
// //     sectionId: "5"
// //   },
// //   obj3: {
// //     question: "Why is matrix multiplication not commutative?",
// //     answer: "Matrix multiplication is not commutative because each entry depends on the order of row-column pairings. Even for two square matrices of the same size, AB and BA generally produce different results. Additionally, the product of nonzero matrices can be zero, and cancellation does not hold unless the left factor is invertible.",
// //     sectionId: "6"
// //   },
// //   obj4: {
// //     question: "What does transposing a matrix do?",
// //     answer: "Transposing a matrix converts its rows into columns and vice versa, turning an m × n matrix into an n × m matrix. The transpose reverses the order of products: (AB)ᵀ = BᵀAᵀ. A matrix equal to its own transpose is called symmetric.",
// //     sectionId: "8"
// //   },
// //   obj5: {
// //     question: "What are elementary matrices used for?",
// //     answer: "An elementary matrix results from performing a single row operation on the identity matrix. Left-multiplying any matrix by an elementary matrix performs that same row operation. Every invertible matrix can be expressed as a product of elementary matrices, connecting row reduction to matrix factorization.",
// //     sectionId: "10"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Matrix Operations",
// //     "description": "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/matrix/operations",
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
// //       "name": "Matrix Operations"
// //     },
// //     "teaches": [
// //       "Matrix addition, subtraction, and scalar multiplication",
// //       "Matrix multiplication definition and dimension requirements",
// //       "Non-commutativity of matrix products",
// //       "Transpose operation and its properties",
// //       "Matrix powers and diagonalization for efficient computation",
// //       "Elementary matrices and matrix decompositions"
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
// //         "name": "Matrices",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Matrix Operations",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix/operations"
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
// //     multiplicationLaws,
// //     obj7Table,
// //     obj11Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Matrix Operations: Rules & Properties | Learn Math Class",
// //       description: "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/matrix/operations",
// //       name: "Matrix Operations"
// //     },
// //   }
// // }
// //    }


// //    export default function MatrixOperationsPage({seoData, sectionsContent, introContent, multiplicationLaws, obj7Table, obj11Table, summaryTable, faqQuestions, schemas}) {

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
// //           <PropertyLawCard key={'obj6-laws'} data={multiplicationLaws} theme="navy" variant="plate" />,
// //         ]
// //     },
// //     {
// //         id:'7',
// //         title:sectionsContent.obj7.title,
// //         link:sectionsContent.obj7.link,
// //         content:[
// //           sectionsContent.obj7.content,
// //           <div key={'obj7-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj7Table }} />,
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
// //         ]
// //     },
// //     {
// //         id:'11',
// //         title:sectionsContent.obj11.title,
// //         link:sectionsContent.obj11.link,
// //         content:[
// //           sectionsContent.obj11.content,
// //           <div key={'obj11-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj11Table }} />,
// //         ]
// //     },
// //     {
// //         id:'12',
// //         title:sectionsContent.obj12.title,
// //         link:sectionsContent.obj12.link,
// //         content:[
// //           sectionsContent.obj12.content,
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// //         ]
// //     },
// //     // {
// //     //     id:'13',
// //     //     title:sectionsContent.obj13.title,
// //     //     link:sectionsContent.obj13.link,
// //     //     content:[
// //     //       sectionsContent.obj13.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'14',
// //     //     title:sectionsContent.obj14.title,
// //     //     link:sectionsContent.obj14.link,
// //     //     content:[
// //     //       sectionsContent.obj14.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'15',
// //     //     title:sectionsContent.obj15.title,
// //     //     link:sectionsContent.obj15.link,
// //     //     content:[
// //     //       sectionsContent.obj15.content,
// //     //     ]
// //     // },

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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Matrices</h1>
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



// // tables-optimized: v4 | 2026-05-20 | 4 tables (obj6 aggregation, obj7 comparison, obj11 aggregation, obj12 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'
// import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
// import DiagramFrame from '@/app/components/infographics/DiagramsFrame'


// export async function getStaticProps(){
// const keyWords = [
//   'matrix operations',
//   'matrix addition',
//   'matrix multiplication',
//   'matrix transpose',
//   'scalar multiplication matrix',
//   'matrix multiplication rules',
//   'matrix multiplication not commutative',
//   'matrix powers',
//   'elementary matrices',
//   'matrix decomposition',
//   'matrix product dimensions',
//   'transpose properties',
//   'linear combination matrices',
//   'LU decomposition',
//   'matrix arithmetic linear algebra'
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — which algebraic laws survive the matrix product
//   const multiplicationLaws = {
//     kicker: 'Matrix · multiplication',
//     title: 'Which laws survive the product',
//     tallyLabel: 'laws',
//     intro: 'Matrix multiplication inherits most of scalar arithmetic and breaks four rules that are deeply ingrained from it. Every entry states its condition; every failure exhibits the pair that breaks it.',
//     footnote: 'Four of eight fail. Each failure traces back to the same root — a matrix can collapse directions, and a collapsed direction cannot be recovered. That is what [invertibility](!/linear-algebra/matrix/inverse) restores, and why every &quot;holds when&quot; below names it.',
//     laws: [
//       {
//         name: 'Associativity',
//         statement: '$(AB)C = A(BC)$',
//         verdict: 'holds',
//         requires: 'all products defined',
//         note: 'Lets you drop parentheses entirely in a chain of products — the reason [matrix powers](!/linear-algebra/matrix/operations) are well defined without bracketing.',
//       },
//       {
//         name: 'Left distribution',
//         statement: '$A(B + C) = AB + AC$',
//         verdict: 'holds',
//         requires: '$B, C$ same shape',
//       },
//       {
//         name: 'Right distribution',
//         statement: '$(A + B)C = AC + BC$',
//         verdict: 'holds',
//         requires: '$A, B$ same shape',
//         note: 'Left and right distribution are separate statements and each must be checked, precisely because the product does not commute.',
//       },
//       {
//         name: 'Scalar passage',
//         statement: '$c(AB) = (cA)B = A(cB)$',
//         verdict: 'holds',
//         requires: 'any scalar $c$',
//       },
//       {
//         name: 'Identity',
//         statement: '$AI = IA = A$',
//         verdict: 'holds',
//         requires: 'conformable dimensions',
//         note: 'The one place commutativity is guaranteed — $I$ commutes with everything its shape allows.',
//       },
//       {
//         name: 'Commutativity',
//         statement: '$AB \\neq BA$ in general',
//         verdict: 'fails',
//         holdsWhen: 'both diagonal, or $B = A^{-1}$, or $B = I$',
//         note: 'The most consequential failure in the subject. It is why the transpose reverses order and why [similarity](!/linear-algebra/transformations/basis-change) rather than equality is the working notion of &quot;same transformation&quot;.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'A = [[1, 2], [0, 0]],  B = [[0, 0], [3, 4]]',
//             'AB = [[6, 8], [0, 0]]',
//             'BA = [[0, 0], [3, 6]]',
//           ],
//         },
//       },
//       {
//         name: 'Zero-product law',
//         statement: '$AB = O \\nRightarrow A = O$ or $B = O$',
//         verdict: 'fails',
//         holdsWhen: 'either factor invertible',
//         note: 'Matrices are not an integral domain. Two nonzero matrices can annihilate each other — which is what a nontrivial [null space](!/linear-algebra/vector-spaces/fundamental-spaces) means at the level of the whole product.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'A = [[1, 2], [2, 4]],  B = [[2, −4], [−1, 2]]',
//             'AB = O, with neither factor zero',
//           ],
//         },
//       },
//       {
//         name: 'Cancellation',
//         statement: '$AB = AC \\nRightarrow B = C$',
//         verdict: 'fails',
//         holdsWhen: '$A$ [invertible](!/linear-algebra/matrix/inverse)',
//         failsWhen: '$A$ singular',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'A = [[1, 0], [0, 0]]',
//             'B = [[1, 1], [1, 1]],  C = [[1, 1], [2, 2]]',
//             'AB = AC = [[1, 1], [0, 0]] but B ≠ C',
//           ],
//         },
//       },
//     ],
//   }

//   // obj7 — comparison: four interpretations of matrix multiplication
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Interpretation</th>
//       <th style="${tableHeaders.comparison}">Building block</th>
//       <th style="${tableHeaders.comparison}">Formula for AB</th>
//       <th style="${tableHeaders.comparison}">When it shines</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Entry-by-entry</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar (i, j) entries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hand computation, definition</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column view</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns of B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column j of AB = A · bⱼ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">link to <a href="/linear-algebra/transformations" style="${linkStyle}">linear transformations</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row view</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rows of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row i of AB = aᵢ · B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>, row reduction</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Outer product sum</td>
//       <td style="padding: 12px 15px; color: #34495e;">rank-1 matrices</td>
//       <td style="padding: 12px 15px; color: #34495e;">AB = Σₖ (col k of A)(row k of B)</td>
//       <td style="padding: 12px 15px; color: #34495e;">low-rank approximation, SVD</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — aggregation: matrix decompositions catalog
//   const obj11Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Decomposition</th>
//       <th style="${tableHeaders.aggregation}">Form</th>
//       <th style="${tableHeaders.aggregation}">Requires</th>
//       <th style="${tableHeaders.aggregation}">Primary use</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LU</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LU (L lower, U upper triangular)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any square matrix (with pivoting)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solving Ax = b for many right-hand sides</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">QR</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = QR (Q orthogonal, R upper triangular)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">least squares, eigenvalue algorithms</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cholesky</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LLᵀ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">symmetric</a> positive definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-cost LU for SPD systems</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigendecomposition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = PDP⁻¹ (D diagonal)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalizable square matrix</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers, spectral analysis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SVD</td>
//       <td style="padding: 12px 15px; color: #34495e;">A = UΣVᵀ (U, V orthogonal; Σ diagonal ≥ 0)</td>
//       <td style="padding: 12px 15px; color: #34495e;">any matrix of any shape</td>
//       <td style="padding: 12px 15px; color: #34495e;">rank, fundamental subspaces, best low-rank approximation</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj12 — summary capstone: all operations + dimension and structure
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Input requirement</th>
//       <th style="${tableHeaders.summary}">Result size</th>
//       <th style="${tableHeaders.summary}">Key property</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition / subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both m × n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; additive identity O</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiplication</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n; c any scalar</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributes over both matrix and scalar sum</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear combination</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all Aᵢ same m × n shape</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turns m × n matrices into a <a href="/linear-algebra/vector-spaces" style="${linkStyle}">vector space</a> of dimension mn</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n, B is n × p &nbsp;(inner dims match)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × p</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">associative, NOT commutative; inner dim consumed</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n (no other restriction)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × m</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ (order reverses)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power Aᵏ</td>
//       <td style="padding: 12px 15px; color: #34495e;">A square (n × n), k ≥ 0 (or k ∈ ℤ if invertible)</td>
//       <td style="padding: 12px 15px; color: #34495e;">n × n</td>
//       <td style="padding: 12px 15px; color: #34495e;">Aʲ Aᵏ = Aʲ⁺ᵏ; (AB)ᵏ ≠ Aᵏ Bᵏ in general</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose preserved verbatim) ----------

// //  const sectionsContent = {
// //   obj1: {
// //     title: `Matrix Addition`,
// //     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// // $$(A + B)_{ij} = a_{ij} + b_{ij}$$

// // For example,

// // $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// // If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// // Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Matrix Subtraction`,
// //     content: `Subtraction is defined as addition of the negative:

// // $$A - B = A + (-B)$$

// // Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Scalar Multiplication`,
// //     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// // $$(cA)_{ij} = c \\cdot a_{ij}$$

// // For example,

// // $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// // Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Linear Combinations of Matrices`,
// //     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// // $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// // is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Matrix Multiplication — Definition`,
// //     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// // $$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$

// // The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// // ## Worked Example

// // $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// // The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// // $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// // $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// // $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// // Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Matrix Multiplication — Properties`,
// //     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// // Associativity holds: $(AB)C = A(BC)$ whenever all products are defined. Distribution holds on both sides: $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$. Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// // Commutativity, however, fails. In general, $AB \\neq BA$, even when both products happen to be defined. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// // Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Matrix Multiplication — Column and Row Interpretations`,
// //     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// // The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// // $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// // Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// // The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// // A third perspective writes the product as a sum of rank-one outer products:

// // $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// // Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Transpose`,
// //     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// // $$(A^T)_{ij} = a_{ji}$$

// // For example,

// // $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// // The transpose satisfies $(A^T)^T = A$, distributes over addition ($(A + B)^T = A^T + B^T$), and commutes with scalar multiplication ($(cA)^T = cA^T$). The product rule reverses the order:

// // $$(AB)^T = B^T A^T$$

// // This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// // A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Matrix Powers`,
// //     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// // $$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$

// // The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// // One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// // Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Elementary Matrices`,
// //     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// // The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// // Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// // This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Matrix Decompositions`,
// //     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// // The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// // The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// // The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// // The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// // The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// // Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj12: {
// //     title: `Dimension Summary`,
// //     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// // A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The "inner" dimensions must match and are consumed; the "outer" dimensions survive into the result.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }



// // formulas-injected: v1 | 2026-06-16 | 13 callouts (obj1 matrix_addition direct, obj2 matrix_subtraction direct, obj3 scalar_multiplication_of_matrices direct, obj5 matrix_multiplication direct, obj6 matrix_multiplication_associativity + matrix_multiplication_distributivity + matrix_multiplication_non_commutativity inline-promote, obj8 transpose_definition direct + transpose_involution + transpose_of_sum + transpose_of_scalar_multiple inline-promote + transpose_of_product direct, obj9 matrix_power direct)

// const sectionsContent = {
//   obj1: {
//     title: `Matrix Addition`,
//     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// @academic[formula_callout:matrix_addition|Matrix Addition|$$(A + B)_{ij} = a_{ij} + b_{ij}$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_addition]@

// For example,

// $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Matrix Subtraction`,
//     content: `Subtraction is defined as addition of the negative:

// @academic[formula_callout:matrix_subtraction|Matrix Subtraction|$$A - B = A + (-B)$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_subtraction]@

// Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Scalar Multiplication`,
//     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// @academic[formula_callout:scalar_multiplication_of_matrices|Scalar Multiplication of Matrices|$$(cA)_{ij} = c \\cdot a_{ij}$$]@
// @academic[formulas_link:/linear-algebra/formulas#scalar_multiplication_of_matrices]@

// For example,

// $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Linear Combinations of Matrices`,
//     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Matrix Multiplication — Definition`,
//     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// @academic[formula_callout:matrix_multiplication|Matrix Multiplication|$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication]@

// The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// ## Worked Example

// $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Matrix Multiplication — Properties`,
//     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// Associativity holds whenever all products are defined:

// @academic[formula_callout:matrix_multiplication_associativity|Matrix Multiplication Associativity|$$(AB)C = A(BC)$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_associativity]@

// Distribution holds on both sides:

// @academic[formula_callout:matrix_multiplication_distributivity|Matrix Multiplication Distributivity|$$A(B + C) = AB + AC, \\quad (A + B)C = AC + BC$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_distributivity]@

// Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// Commutativity, however, fails:

// @academic[formula_callout:matrix_multiplication_non_commutativity|Matrix Multiplication Non-Commutativity|$$AB \\neq BA \\text{ in general}$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_non_commutativity]@

// Even when both products happen to be defined, they generally produce different results. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Matrix Multiplication — Column and Row Interpretations`,
//     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// A third perspective writes the product as a sum of rank-one outer products:

// $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Transpose`,
//     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// @academic[formula_callout:transpose_definition|Transpose Definition|$$(A^T)_{ij} = a_{ji}$$]@
// @academic[formulas_link:/linear-algebra/formulas#transpose_definition]@

// For example,

// $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// Applying the transpose twice recovers the original matrix:

// @academic[formula_callout:transpose_involution|Transpose Involution|$$(A^T)^T = A$$]@
// @academic[formulas_link:/linear-algebra/formulas#transpose_involution]@

// The transpose distributes over addition:

// @academic[formula_callout:transpose_of_sum|Transpose of Sum|$$(A + B)^T = A^T + B^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#transpose_of_sum]@

// and commutes with scalar multiplication:

// @academic[formula_callout:transpose_of_scalar_multiple|Transpose of Scalar Multiple|$$(cA)^T = c\\, A^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#transpose_of_scalar_multiple]@

// The product rule reverses the order:

// @academic[formula_callout:transpose_of_product|Transpose of Product|$$(AB)^T = B^T A^T$$]@
// @academic[formulas_link:/linear-algebra/formulas#transpose_of_product]@

// This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Matrix Powers`,
//     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// @academic[formula_callout:matrix_power|Matrix Power|$$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$]@
// @academic[formulas_link:/linear-algebra/formulas#matrix_power]@

// The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Elementary Matrices`,
//     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Matrix Decompositions`,
//     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Dimension Summary`,
//     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The &quot;inner&quot; dimensions must match and are consumed; the &quot;outer&quot; dimensions survive into the result.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// const introContent = {

//     id: "intro",
//   title: `Manipulating Matrices`,
//   content: `Matrices support a family of operations — addition, scalar multiplication, matrix multiplication, transposition, and exponentiation — each with its own rules and dimension requirements. Matrix multiplication stands apart from the rest: it is not commutative, it demands compatible dimensions, and it admits several geometric and algebraic interpretations that make it one of the richest operations in all of mathematics.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "How do you add two matrices?",
//     answer: "Two matrices can be added only if they share the same dimensions. The sum is computed entry by entry: the (i,j) entry of A + B equals the sum of the (i,j) entries of A and B. Matrix addition is commutative and associative, with the zero matrix serving as the additive identity.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How does matrix multiplication work?",
//     answer: "To multiply an m × n matrix A by an n × p matrix B, the number of columns of A must equal the number of rows of B. Each entry of the product AB is the dot product of a row of A with a column of B, producing an m × p result. Matrix multiplication is associative and distributive but not commutative.",
//     sectionId: "5"
//   },
//   obj3: {
//     question: "Why is matrix multiplication not commutative?",
//     answer: "Matrix multiplication is not commutative because each entry depends on the order of row-column pairings. Even for two square matrices of the same size, AB and BA generally produce different results. Additionally, the product of nonzero matrices can be zero, and cancellation does not hold unless the left factor is invertible.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "What does transposing a matrix do?",
//     answer: "Transposing a matrix converts its rows into columns and vice versa, turning an m × n matrix into an n × m matrix. The transpose reverses the order of products: (AB)ᵀ = BᵀAᵀ. A matrix equal to its own transpose is called symmetric.",
//     sectionId: "8"
//   },
//   obj5: {
//     question: "What are elementary matrices used for?",
//     answer: "An elementary matrix results from performing a single row operation on the identity matrix. Left-multiplying any matrix by an elementary matrix performs that same row operation. Every invertible matrix can be expressed as a product of elementary matrices, connecting row reduction to matrix factorization.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Matrix Operations",
//     "description": "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix/operations",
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
//       "name": "Matrix Operations"
//     },
//     "teaches": [
//       "Matrix addition, subtraction, and scalar multiplication",
//       "Matrix multiplication definition and dimension requirements",
//       "Non-commutativity of matrix products",
//       "Transpose operation and its properties",
//       "Matrix powers and diagonalization for efficient computation",
//       "Elementary matrices and matrix decompositions"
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
//         "name": "Matrix Operations",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix/operations"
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
//     multiplicationLaws,
//     obj7Table,
//     obj11Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Matrix Operations: Rules & Properties | Learn Math Class",
//       description: "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix/operations",
//       name: "Matrix Operations"
//     },
//   }
// }
//    }


//    export default function MatrixOperationsPage({seoData, sectionsContent, introContent, multiplicationLaws, obj7Table, obj11Table, summaryTable, faqQuestions, schemas}) {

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
//           <DiagramFrame
//             key={'obj6-diagram'}
//             id="matrix-product-laws"
//             title="Which laws survive the product"
//             source="/linear-algebra/matrix/operations"
//           >
//             <PropertyLawCard data={multiplicationLaws} theme="navy" variant="plate" />
//           </DiagramFrame>,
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
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div key={'obj11-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj11Table }} />,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
//         ]
//     },
//     // {
//     //     id:'13',
//     //     title:sectionsContent.obj13.title,
//     //     link:sectionsContent.obj13.link,
//     //     content:[
//     //       sectionsContent.obj13.content,
//     //     ]
//     // },
//     // {
//     //     id:'14',
//     //     title:sectionsContent.obj14.title,
//     //     link:sectionsContent.obj14.link,
//     //     content:[
//     //       sectionsContent.obj14.content,
//     //     ]
//     // },
//     // {
//     //     id:'15',
//     //     title:sectionsContent.obj15.title,
//     //     link:sectionsContent.obj15.link,
//     //     content:[
//     //       sectionsContent.obj15.content,
//     //     ]
//     // },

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Matrices</h1>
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


// tables-optimized: v4 | 2026-05-20 | 4 tables (obj6 aggregation, obj7 comparison, obj11 aggregation, obj12 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The operations of matrix algebra and the rules they follow. The page covers addition and subtraction, scalar multiplication and linear combinations, matrix multiplication with its size rule, its properties and four ways to read the product, the transpose, powers and elementary matrices, with worked examples.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4.0" y="16.0" width="7.0" height="7.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="11.0" y="16.0" width="7.0" height="7.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="16.0" width="7.0" height="7.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="4.0" y="23.0" width="7.0" height="7.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="11.0" y="23.0" width="7.0" height="7.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="23.0" width="7.0" height="7.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="28" y="24" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#215;</text><rect x="33.0" y="12.0" width="7.0" height="7.0" fill="#97C459" stroke="#854F0B" stroke-width="0.8"/><rect x="40.0" y="12.0" width="7.0" height="7.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><rect x="33.0" y="19.0" width="7.0" height="7.0" fill="#97C459" stroke="#854F0B" stroke-width="0.8"/><rect x="40.0" y="19.0" width="7.0" height="7.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><rect x="33.0" y="26.0" width="7.0" height="7.0" fill="#97C459" stroke="#854F0B" stroke-width="0.8"/><rect x="40.0" y="26.0" width="7.0" height="7.0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.8"/><text x="52" y="24" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">=</text><rect x="57.0" y="16.0" width="7.0" height="7.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="64.0" y="16.0" width="7.0" height="7.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="57.0" y="23.0" width="7.0" height="7.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="64.0" y="23.0" width="7.0" height="7.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="40" y="56" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle">row times column</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">+, scalar, &#215;, transpose</text></svg>`,
}

const tx_elementaryMatrixTypes = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'Elementary matrices', sub: 'one row operation performed on the identity matrix' },
    branches: [
      { leaves: [
        { name: 'Swapping two rows', condition: 'Its inverse is the same row swap.', example: 'if $E$ swaps rows $2$ and $3$ of the identity, $EA$ swaps rows $2$ and $3$ of $A$' },
        { name: 'Multiplying a row by a nonzero scalar', condition: 'Its inverse is scaling by $1/k$.', example: 'if $E$ scales row $1$ of the identity by $5$, $EA$ scales row $1$ of $A$ by $5$' },
        { name: 'Adding a multiple of one row to another', condition: 'Its inverse is subtracting $c$ times row $i$ from row $j$.' }
      ] }
    ]
  },
  note: { label: 'Why they matter', text: 'Every invertible matrix can be written as a product of elementary matrices.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import matrixAdditionDiagrams from '@/app/components/linear-algebra copy/matrix/matrixAdditionDiagrams'
import multiplicationDiagrams from '@/app/components/linear-algebra copy/matrix/multiplicationDiagrams'
import transposeDiagrams from '@/app/components/linear-algebra copy/matrix/transposeDiagrams'
import vectorPictureDiagrams from '@/app/components/linear-algebra/multiplication/vectorPictureDiagrams'
import matrixScalarDiagrams from '@/app/components/linear-algebra copy/matrix/matrixScalarDiagrams'
import matrixLinCombDiagrams from '@/app/components/linear-algebra copy/matrix/matrixLinCombDiagrams'
import powerDiagrams from '@/app/components/linear-algebra copy/matrix/powerDiagrams'
import MatrixOperation from '@/app/components/infographics/linear-algebra/MatrixOperation'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixShapes from '@/app/components/page-components/rules/theorem/MatrixShapes'
import ProductRoutes from '@/app/components/page-components/rules/pictures/ProductRoutes'
import TransposeTwice from '@/app/components/page-components/rules/pictures/TransposeTwice'
import SumRoutes from '@/app/components/page-components/rules/pictures/SumRoutes'
import SumShape from '@/app/components/page-components/rules/pictures/SumShape'
import PowerGrouping from '@/app/components/page-components/rules/pictures/PowerGrouping'
import ElementaryFactors from '@/app/components/page-components/rules/pictures/ElementaryFactors'
import SquareProduct from '@/app/components/page-components/rules/pictures/SquareProduct'
import ScalarTransposeRoutes from '@/app/components/page-components/rules/pictures/ScalarTransposeRoutes'
import ProductLine from '@/app/components/page-components/rules/pictures/ProductLine'
import IdentitySides from '@/app/components/page-components/rules/pictures/IdentitySides'
import AssociativeRoutes from '@/app/components/page-components/rules/pictures/AssociativeRoutes'
import RowOperationRoutes from '@/app/components/page-components/rules/pictures/RowOperationRoutes'
import DistributiveRoutes from '@/app/components/page-components/rules/pictures/DistributiveRoutes'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

const THEOREM_COMPONENTS = { MatrixShapes, ProductRoutes, TransposeTwice, SumRoutes, SumShape, PowerGrouping, ElementaryFactors, SquareProduct, ScalarTransposeRoutes, ProductLine, IdentitySides, AssociativeRoutes, RowOperationRoutes, DistributiveRoutes, MatrixSteps }

import MatrixMultiplicationOrderVisualizer from '@/app/components/matrix-multiplication/order-visualiser/MatrixMultiplicationVisualizer'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laMatrixNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-matrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Dimension Summary"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Input requirement","type":"text"},{"id":"c2","name":"Result size","type":"text"},{"id":"c3","name":"Key property","type":"text"}],"items":[{"id":"r1","name":"Addition / subtraction","values":{"c1":"A and B both m × n","c2":"m × n","c3":"commutative; additive identity O"}},{"id":"r2","name":"Scalar multiplication","values":{"c1":"A is m × n; c any scalar","c2":"m × n","c3":"distributes over both matrix and scalar sum"}},{"id":"r3","name":"Linear combination","values":{"c1":"all Aᵢ same m × n shape","c2":"m × n","c3":"turns m × n matrices into a [vector space](!/linear-algebra/vector-spaces) of dimension mn"}},{"id":"r4","name":"Matrix multiplication","values":{"c1":"A is m × n, B is n × p (inner dims match)","c2":"m × p","c3":"associative, NOT commutative; inner dim consumed"}},{"id":"r5","name":"Transpose","values":{"c1":"A is m × n (no other restriction)","c2":"n × m","c3":"(Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ (order reverses)"}},{"id":"r6","name":"Power Aᵏ","values":{"c1":"A square (n × n), k ≥ 0 (or k ∈ ℤ if invertible)","c2":"n × n","c3":"Aʲ Aᵏ = Aʲ⁺ᵏ; (AB)ᵏ ≠ Aᵏ Bᵏ in general"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Matrix Decompositions"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Decomposition","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Requires","type":"text"},{"id":"c3","name":"Primary use","type":"text"}],"items":[{"id":"r1","name":"LU","values":{"c1":"A = LU (L lower, U upper triangular)","c2":"any square matrix (with pivoting)","c3":"solving Ax = b for many right-hand sides"}},{"id":"r2","name":"QR","values":{"c1":"A = QR (Q orthogonal, R upper triangular)","c2":"any matrix","c3":"least squares, eigenvalue algorithms"}},{"id":"r3","name":"Cholesky","values":{"c1":"A = LLᵀ","c2":"[symmetric](!/linear-algebra/matrix/types) positive definite","c3":"half-cost LU for SPD systems"}},{"id":"r4","name":"Eigendecomposition","values":{"c1":"A = PDP⁻¹ (D diagonal)","c2":"diagonalizable square matrix","c3":"matrix powers, spectral analysis"}},{"id":"r5","name":"SVD","values":{"c1":"A = UΣVᵀ (U, V orthogonal; Σ diagonal ≥ 0)","c2":"any matrix of any shape","c3":"rank, fundamental subspaces, best low-rank approximation"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Multiply matrices", href: "/linear-algebra/matrix/methods/matrix-multiplication", desc: "Check the inner sizes, then fill each entry with a row of the first times a column of the second.", level: "composite", here: "#5" },
      { skill: "Compute powers of a matrix", href: "/linear-algebra/matrix/methods/matrix-powers", desc: "Multiply the matrix by itself, square repeatedly for high powers, or use a diagonal or repeating pattern.", level: "composite", here: "#9" },
    ] },
    { title: "More matrix methods", items: [
      { skill: "Add or subtract matrices", href: "/linear-algebra/matrix/methods#matrix-addition", desc: "Two matrices of the same size joined by $+$ or $-$: $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & -1 \\\\ 0 & 2 \\end{pmatrix}$, or $A - B$ for two $2 \\times 3$ matrices.", level: "atomic" },
      { skill: "Multiply a matrix by a scalar", href: "/linear-algebra/matrix/methods#matrix-scalar-multiplication", desc: "A number in front of a matrix: $3A$, $-\\tfrac{1}{2}B$, $\\frac{1}{\\det(A)}\\operatorname{adj}(A)$.", level: "atomic" },
      { skill: "Transpose a matrix", href: "/linear-algebra/matrix/methods#transpose", desc: "A matrix with a superscript $T$: $A^T$, $(AB)^T$, or a step that turns rows into columns (the adjugate, a symmetry test, $A^TA$).", level: "atomic" },
      { skill: "Find the trace of a matrix", href: "/linear-algebra/matrix/methods/trace", desc: "Add the diagonal entries; use linearity and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ to skip products.", level: "composite" },
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite" },
      { skill: "Identify the type of a matrix", href: "/linear-algebra/matrix/methods/identify-matrix-type", desc: "Check the shape, the zero pattern, the transpose and a few products to name the type.", level: "composite" },
    ] },
    { title: "Eigenvalue methods", items: [
      { skill: "Compute matrix powers by diagonalization", href: "/linear-algebra/eigen/methods/matrix-powers-diagonalization", desc: "Write $A = PDP^{-1}$, raise only the diagonal entries of $D$ to the power and multiply back.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFacts, pageFactData } = await getPageFactData('/linear-algebra/matrix/operations')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/operations')

const keyWords = [
  'matrix operations',
  'matrix addition',
  'matrix multiplication',
  'matrix transpose',
  'scalar multiplication matrix',
  'matrix multiplication rules',
  'matrix multiplication not commutative',
  'matrix powers',
  'elementary matrices',
  'matrix decomposition',
  'matrix product dimensions',
  'transpose properties',
  'linear combination matrices',
  'LU decomposition',
  'matrix arithmetic linear algebra'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — which algebraic laws survive the matrix product
  const multiplicationLaws = {
    kicker: 'Matrix · multiplication',
    title: 'Which laws survive the product',
    tallyLabel: 'laws',
    intro: 'Matrix multiplication inherits most of scalar arithmetic and breaks three rules that are deeply ingrained from it. Every entry states its condition; every failure exhibits the pair that breaks it.',
    footnote: 'Three of eight fail. Each failure traces back to the same root — a matrix can collapse directions, and a collapsed direction cannot be recovered. That is what [invertibility](!/linear-algebra/matrix/inverse) restores, and why every &quot;holds when&quot; below names it.',
    laws: [
      {
        name: 'Associativity',
        statement: '$(AB)C = A(BC)$',
        verdict: 'holds',
        requires: 'all products defined',
        note: 'Lets you drop parentheses entirely in a chain of products — the reason [matrix powers](!/linear-algebra/matrix/operations) are well defined without bracketing.',
      },
      {
        name: 'Left distribution',
        statement: '$A(B + C) = AB + AC$',
        verdict: 'holds',
        requires: '$B, C$ same shape',
      },
      {
        name: 'Right distribution',
        statement: '$(A + B)C = AC + BC$',
        verdict: 'holds',
        requires: '$A, B$ same shape',
        note: 'Left and right distribution are separate statements and each must be checked, precisely because the product does not commute.',
      },
      {
        name: 'Scalar passage',
        statement: '$c(AB) = (cA)B = A(cB)$',
        verdict: 'holds',
        requires: 'any scalar $c$',
      },
      {
        name: 'Identity',
        statement: '$AI = IA = A$',
        verdict: 'holds',
        requires: 'conformable dimensions',
        note: 'The one place commutativity is guaranteed — $I$ commutes with everything its shape allows.',
      },
      {
        name: 'Commutativity',
        statement: '$AB \\neq BA$ in general',
        verdict: 'fails',
        holdsWhen: 'both diagonal, or $B = A^{-1}$, or $B = I$',
        note: 'The most consequential failure in the subject. It is why the transpose reverses order and why [similarity](!/linear-algebra/transformations/basis-change) rather than equality is the working notion of &quot;same transformation&quot;.',
        witness: {
          label: 'Witness',
          lines: [
            'A = [[1, 2], [0, 0]],  B = [[0, 0], [3, 4]]',
            'AB = [[6, 8], [0, 0]]',
            'BA = [[0, 0], [3, 6]]',
          ],
        },
      },
      {
        name: 'Zero-product law',
        statement: '$AB = O \\nRightarrow A = O$ or $B = O$',
        verdict: 'fails',
        holdsWhen: 'either factor invertible',
        note: 'Matrices are not an integral domain. Two nonzero matrices can annihilate each other — which is what a nontrivial [null space](!/linear-algebra/vector-spaces/fundamental-spaces) means at the level of the whole product.',
        witness: {
          label: 'Witness',
          lines: [
            'A = [[1, 2], [2, 4]],  B = [[2, −4], [−1, 2]]',
            'AB = O, with neither factor zero',
          ],
        },
      },
      {
        name: 'Cancellation',
        statement: '$AB = AC \\nRightarrow B = C$',
        verdict: 'fails',
        holdsWhen: '$A$ [invertible](!/linear-algebra/matrix/inverse)',
        failsWhen: '$A$ singular',
        witness: {
          label: 'Witness',
          lines: [
            'A = [[1, 0], [0, 0]]',
            'B = [[1, 1], [1, 1]],  C = [[1, 1], [2, 2]]',
            'AB = AC = [[1, 1], [0, 0]] but B ≠ C',
          ],
        },
      },
    ],
  }

  // obj7 — comparison: four interpretations of matrix multiplication
  // obj7 — four readings of one product, by what the answer is assembled from
  const productInterpretations = {
    kicker: 'Matrix \u00B7 multiplication',
    title: 'Four ways to read the same product',
    tallyLabel: 'readings',
    intro: 'Every row computes $AB$ and every row gives the same answer. What differs is the unit being assembled \u2014 a scalar, a column, a row, or a whole rank-one matrix \u2014 and each unit makes a different fact obvious.',
    footnote: 'The definition is the entry view, but it is the one that explains least. Each of the other three is the same sum regrouped, and each is the natural reading somewhere else in the subject \u2014 the column view for [linear combinations](!/linear-algebra/vectors/linear-combinations), the outer product for [low-rank approximation](!/linear-algebra/decompositions/svd).',
    slots: [
      { key: 'unit',    label: 'assembled from' },
      { key: 'formula', label: 'formula' },
      { key: 'usedFor', label: 'natural where' },
    ],
    groups: [
      {
        heading: 'One number at a time',
        types: [
          {
            name: 'Entry view',
            anchor: '#5',
            shape: 'identity',
            condition: 'the definition',
            properties: {
              unit: 'a single scalar $(AB)_{ij}$',
              formula: '$(AB)_{ij} = \\sum_k a_{ik}b_{kj}$',
              usedFor: 'hand computation, proofs',
            },
            note: 'Row $i$ of $A$ dotted with column $j$ of $B$. Correct and unilluminating \u2014 it says how to get a number out but not what the product **is**, which is why the three readings below exist.',
          },
        ],
      },
      {
        heading: 'One vector at a time',
        types: [
          {
            name: 'Column view',
            anchor: '#7',
            shape: 'lower',
            condition: 'read $B$ column by column',
            properties: {
              unit: 'a column of $AB$',
              formula: 'column $j$ of $AB = A\\mathbf{b}_j$',
              usedFor: 'column space, transformations',
            },
            note: 'Each column of the product is $A$ applied to the corresponding column of $B$ \u2014 so every column of $AB$ is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the columns of $A$. This is why $\\operatorname{Col}(AB) \\subseteq \\operatorname{Col}(A)$, and hence why the rank of a product is bounded.',
          },
          {
            name: 'Row view',
            anchor: '#7',
            shape: 'upper',
            condition: 'read $A$ row by row',
            properties: {
              unit: 'a row of $AB$',
              formula: 'row $i$ of $AB = \\mathbf{a}_i B$',
              usedFor: 'row space, elimination',
            },
            note: 'The mirror statement: every row of $AB$ is a combination of the rows of $B$. This is the reading that explains why row operations \u2014 which are left multiplications \u2014 preserve the row space.',
          },
        ],
      },
      {
        heading: 'One matrix at a time',
        types: [
          {
            name: 'Outer product sum',
            anchor: '#7',
            shape: 'dense',
            condition: 'pair column $k$ of $A$ with row $k$ of $B$',
            properties: {
              unit: 'a rank-one matrix',
              formula: '$AB = \\sum_k \\mathbf{a}_k \\mathbf{b}_k^{\\mathsf{T}}$',
              usedFor: 'SVD, low-rank approximation',
            },
            note: 'The product as a sum of rank-one pieces. Truncating that sum is exactly what [low-rank approximation](!/linear-algebra/decompositions/svd) does, which makes this the reading that matters most in practice and the one taught last.',
          },
        ],
      },
    ],
  }

  // obj11 — aggregation: matrix decompositions catalog
  const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Decomposition</th>
      <th style="${tableHeaders.aggregation}">Form</th>
      <th style="${tableHeaders.aggregation}">Requires</th>
      <th style="${tableHeaders.aggregation}">Primary use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LU</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LU (L lower, U upper triangular)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any square matrix (with pivoting)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solving Ax = b for many right-hand sides</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">QR</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = QR (Q orthogonal, R upper triangular)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">least squares, eigenvalue algorithms</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cholesky</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = LLᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">symmetric</a> positive definite</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-cost LU for SPD systems</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigendecomposition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = PDP⁻¹ (D diagonal)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonalizable square matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix powers, spectral analysis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SVD</td>
      <td style="padding: 12px 15px; color: #34495e;">A = UΣVᵀ (U, V orthogonal; Σ diagonal ≥ 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">any matrix of any shape</td>
      <td style="padding: 12px 15px; color: #34495e;">rank, fundamental subspaces, best low-rank approximation</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — summary capstone: all operations + dimension and structure
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Input requirement</th>
      <th style="${tableHeaders.summary}">Result size</th>
      <th style="${tableHeaders.summary}">Key property</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition / subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both m × n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; additive identity O</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n; c any scalar</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributes over both matrix and scalar sum</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear combination</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all Aᵢ same m × n shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turns m × n matrices into a <a href="/linear-algebra/vector-spaces" style="${linkStyle}">vector space</a> of dimension mn</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n, B is n × p &nbsp;(inner dims match)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">associative, NOT commutative; inner dim consumed</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A is m × n (no other restriction)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n × m</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ (order reverses)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power Aᵏ</td>
      <td style="padding: 12px 15px; color: #34495e;">A square (n × n), k ≥ 0 (or k ∈ ℤ if invertible)</td>
      <td style="padding: 12px 15px; color: #34495e;">n × n</td>
      <td style="padding: 12px 15px; color: #34495e;">Aʲ Aᵏ = Aʲ⁺ᵏ; (AB)ᵏ ≠ Aᵏ Bᵏ in general</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose preserved verbatim) ----------

//  const sectionsContent = {
//   obj1: {
//     title: `Matrix Addition`,
//     content: `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

// $$(A + B)_{ij} = a_{ij} + b_{ij}$$

// For example,

// $$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$

// If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

// Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$). The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Matrix Subtraction`,
//     content: `Subtraction is defined as addition of the negative:

// $$A - B = A + (-B)$$

// Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Scalar Multiplication`,
//     content: `Multiplying a matrix by a scalar $c$ scales every entry:

// $$(cA)_{ij} = c \\cdot a_{ij}$$

// For example,

// $$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$

// Scalar multiplication distributes over matrix addition ($c(A + B) = cA + cB$), distributes over scalar addition ($(c + d)A = cA + dA$), associates with itself ($c(dA) = (cd)A$), and has $1$ as its identity ($1 \\cdot A = A$). Multiplying by $0$ produces the zero matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Linear Combinations of Matrices`,
//     content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

// $$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$

// is a linear combination of matrices. Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). The dimension of this space is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Matrix Multiplication — Definition`,
//     content: `For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

// $$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$

// The number of columns of $A$ must equal the number of rows of $B$. If this compatibility condition fails, the product is undefined.

// ## Worked Example

// $$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$

// The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. Computing each entry:

// $$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$

// $$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$

// $$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$

// Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Matrix Multiplication — Properties`,
//     content: `Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

// Associativity holds: $(AB)C = A(BC)$ whenever all products are defined. Distribution holds on both sides: $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$. Scalars pass through freely: $c(AB) = (cA)B = A(cB)$. The identity matrix satisfies $AI = IA = A$ whenever the dimensions are compatible.

// Commutativity, however, fails. In general, $AB \\neq BA$, even when both products happen to be defined. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.

// Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Matrix Multiplication — Column and Row Interpretations`,
//     content: `The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

// The column interpretation says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

// $$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$

// Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

// The row interpretation says that row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$.

// A third perspective writes the product as a sum of rank-one outer products:

// $$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$

// Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Transpose`,
//     content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

// $$(A^T)_{ij} = a_{ji}$$

// For example,

// $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$

// The transpose satisfies $(A^T)^T = A$, distributes over addition ($(A + B)^T = A^T + B^T$), and commutes with scalar multiplication ($(cA)^T = cA^T$). The product rule reverses the order:

// $$(AB)^T = B^T A^T$$

// This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

// A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types). For any matrix $A$ of any shape, the products $A^T A$ and $AA^T$ are both symmetric — this is immediate from the product rule, since $(A^T A)^T = A^T (A^T)^T = A^T A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Matrix Powers`,
//     content: `For a square matrix $A$, powers are defined by repeated multiplication:

// $$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$

// The usual exponent laws hold: $A^j A^k = A^{j+k}$ and $(A^j)^k = A^{jk}$. When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending the exponent laws to all integers.

// One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

// Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, reducing an expensive matrix power to a cheap diagonal power.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Elementary Matrices`,
//     content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

// The key property is that left-multiplying a matrix $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

// Every elementary matrix is invertible, and its inverse is another elementary matrix of the same type: the inverse of a row swap is the same row swap, the inverse of scaling by $k$ is scaling by $1/k$, and the inverse of adding $c$ times row $i$ to row $j$ is subtracting $c$ times row $i$ from row $j$.

// This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Matrix Decompositions`,
//     content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

// The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It captures the essence of Gaussian elimination in matrix form and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

// The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

// The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

// The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

// The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

// Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Dimension Summary`,
//     content: `The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

// A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The "inner" dimensions must match and are consumed; the "outer" dimensions survive into the result.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



// formulas-injected: v1 | 2026-06-16 | 13 callouts (obj1 matrix_addition direct, obj2 matrix_subtraction direct, obj3 scalar_multiplication_of_matrices direct, obj5 matrix_multiplication direct, obj6 matrix_multiplication_associativity + matrix_multiplication_distributivity + matrix_multiplication_non_commutativity inline-promote, obj8 transpose_definition direct + transpose_involution + transpose_of_sum + transpose_of_scalar_multiple inline-promote + transpose_of_product direct, obj9 matrix_power direct)

// Concept introduction (section 1, "Matrix Addition") — template F, two
// descriptions shown to agree. Running instance: two shops' sales tables
// combined position by position. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages, the two formula boxes and
// link, the rule box, the addition demo frame, its line and the addition strip
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciShopsTable = ciTableOpen(['product, day', 'shop 1', 'shop 2', 'combined']) +
  ciRow(['pens, Monday', '4', '3', '7']) +
  ciRow(['pens, Tuesday', '1', '5', '6'], { shade: true }) +
  ciRow(['books, Monday', '2', '0', '2']) +
  ciRow(['books, Tuesday', '6', '2', '8'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Matrix Addition`,
    content: `Two matrices of the same size can be [added entry by entry](https://calculatematrix.com/matrix-calculators/matrix-addition#algorithm). If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries

@academic[formula_callout:matrix_addition|Matrix Addition|$$(A + B)_{ij} = a_{ij} + b_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_addition]@

For example,

@academic[formula_callout:Matrix Addition
$$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$]@

If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.

@academic[rule_plain:Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$).]@

The zero matrix $O$ of the same size serves as the additive identity ($A + O = A$), and the additive inverse of $A$ is $-A = (-a_{ij})$, so $A + (-A) = O$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Matrix Notation`,
    lead: `Capital letters, double subscripts in a fixed order, multiplication with no symbol at all — and the two reserved letters every matrix equation leans on.`,
    inherited: `Bold vectors and their components — [vector notation](!/linear-algebra/vectors/basic-operations#notation); $A^{T}$ in row-times-column form — [dot product notation](!/linear-algebra/vectors/dot-product#notation).`,
    entries: [
      {
        id: 'matrix-anatomy',
        tex: `$A = (a_{ij})$, an $m \\times n$ matrix`,
        read: `The matrix A with entries a-i-j; m by n`,
        means: `Capital letter for the whole array, lowercase with a **double subscript** for one entry — row first, column second, always: $a_{23}$ sits in row $2$, column $3$. The size $m \\times n$ reads “$m$ by $n$” and obeys the same order: rows, then columns.`,
        cases: `Subscripts extract from any matrix expression: $(A + B)_{ij}$ names one entry of the sum, the device the definitions on this page are written in. The $\\times$ in $m \\times n$ is a dimension separator — a third job for the glyph, after arithmetic and the [cross product](!/linear-algebra/vectors/cross-product#notation), and this one multiplies nothing.`,
        alsoWritten: `$[a_{ij}]$ with square brackets — many American texts; this site sets matrices in parentheses. The two bracket styles are pure typography.`,
        confusedWith: `Reversed subscripts. $a_{ij}$ and $a_{ji}$ name different entries unless the matrix is symmetric — and the transpose is exactly the operation that swaps them.`,
      },
      {
        id: 'juxtaposition-product',
        tex: `$AB$`,
        read: `A times B — written with no symbol`,
        means: `Matrix multiplication is written by juxtaposition — no dot, no cross. The bare notation hides a shape contract: $(m \\times n)(n \\times p)$ works only because the inner dimensions agree, and delivers $m \\times p$.`,
        cases: `Order is load-bearing: $AB \\neq BA$ in general, so the language splits into **pre**multiplying and **post**multiplying. Powers stack the juxtaposition: $A^n$ for square $A$, with $A^0 = I$ by convention — the identity $I$ (subscripted $I_n$ when size matters) is the matrix world's $1$, and $O$ its $0$, as in **Matrix Addition** above.`,
        alsoWritten: `$A \\cdot B$ with an explicit dot, in some European school texts — never with $\\times$, which would collide with dimensions and cross products.`,
        confusedWith: `Scalar habits. From $AB = AC$ nothing cancels; $(A+B)^2$ is $A^2 + AB + BA + B^2$, four terms — the notation looks like ordinary algebra and refuses to behave like it.`,
      },
      {
        id: 'transpose-mark',
        tex: `$A^{T}$`,
        read: `A transpose`,
        means: `The superscript $T$ is a label, not an exponent: flip rows and columns, so $(A^{T})_{ij} = a_{ji}$. The operation itself is **The Transpose** below.`,
        cases: `It reverses products — $(AB)^{T} = B^{T}A^{T}$, order flipped — and characterizes whole [matrix types](!/linear-algebra/matrix/types) in one equation: $A = A^{T}$ is symmetry, $A^{T} = -A$ skew-symmetry, $Q^{T}Q = I$ orthogonality.`,
        alsoWritten: `$A^{\\top}$ with the sans-serif glyph; $A'$ in econometrics and older texts — the prime again, moonlighting far from [derivatives](!/calculus/derivatives/function#notation).`,
        confusedWith: `A power. $A^{T}$ multiplies nothing $T$ times; the same corner of the symbol carries $A^{n}$ (a genuine power), $A^{-1}$ (the [inverse](!/linear-algebra/matrix/inverse)) and $A^{T}$ (a flip) — three superscripts, three unrelated jobs.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/matrix`,
    parentLabel: `Matrices`,
  },
  obj2: {
    title: `Matrix Subtraction`,
    content: `@fact[subtracting-photos-shows-motion]@

Subtraction is defined as addition of the negative:

@academic[formula_callout:matrix_subtraction|Matrix Subtraction|$$A - B = A + (-B)$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_subtraction]@

Entry by entry, $(A - B)_{ij} = a_{ij} - b_{ij}$. The same dimension requirement applies — both matrices must have identical shapes. There is nothing deeper here than combining addition and negation, but it appears often enough to warrant its own notation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Scalar Multiplication`,
    content: `@fact[tripling-matrix-determinant-ninefold]@

Multiplying a matrix by a scalar $c$ scales every entry:

@academic[formula_callout:scalar_multiplication_of_matrices|Scalar Multiplication of Matrices|$$(cA)_{ij} = c \\cdot a_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#scalar_multiplication_of_matrices]@

For example,

@academic[formula_callout:Scalar Multiplication
$$-2 \\begin{pmatrix} 1 & 3 & -4 \\\\ 0 & 5 & 2 \\end{pmatrix} = \\begin{pmatrix} -2 & -6 & 8 \\\\ 0 & -10 & -4 \\end{pmatrix}$$]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Linear Combinations of Matrices`,
    content: `Given matrices $A_1, A_2, \\dots, A_k$ of the same size and scalars $c_1, c_2, \\dots, c_k$, the expression

@academic[formula_callout:Linear Combinations of Matrices
$$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$$]@

is a linear combination of matrices.

@academic[fact,id:matrices-form-vector-space:The $m \\times n$ matrices form a vector space
A vector space sounds like a place for arrows and columns of numbers. Its rules ask only for an addition and a multiplication by scalars that behave as usual, and the $m \\times n$ matrices have both. So a matrix is a vector too, in this wider sense.
---
builton: Vector space | /linear-algebra/definitions#vector_space
builton: Matrix | /linear-algebra/definitions#matrix
summary: Matrices of one size can be added and scaled, so they are the vectors of a vector space.
===
Addition and scalar multiplication together give the set of all $m \\times n$ matrices the structure of a [vector space](!/linear-algebra/vector-spaces). [The dimension of this space](https://linearalgebranotes.com/matrices/matrix#rule-matrix-space) is $mn$ — one degree of freedom for each entry. The standard basis consists of the $mn$ matrices that have a single $1$ in one position and zeros everywhere else.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Matrix Multiplication — Definition`,
    content: `@fact[matrix-product-counts-routes]@

For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ is an $m \\times p$ matrix whose $(i,j)$ entry is the [dot product](!/linear-algebra/vectors/dot-product) of row $i$ of $A$ with column $j$ of $B$:

@academic[formula_callout:matrix_multiplication|Matrix Multiplication|$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_multiplication]@

The number of columns of $A$ must equal the number of rows of $B$. If this [compatibility condition](!#which-sizes-fit) fails, the product is undefined.

## Worked Example

@academic[formula_callout:Matrix Multiplication — Definition
$$\\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$$]@

The left matrix is $2 \\times 3$ and the right is $3 \\times 2$, so the product is $2 \\times 2$. [Computing each entry](https://calculatematrix.com/matrix-calculators/matrix-multiplication#algorithm):

@academic[formula_callout:Matrix Multiplication — Definition
$$(1)(5) + (0)(2) + (3)(0) = 5, \\quad (1)(1) + (0)(-3) + (3)(6) = 19$$]@

@academic[formula_callout:Matrix Multiplication — Definition
$$(2)(5) + (-1)(2) + (4)(0) = 8, \\quad (2)(1) + (-1)(-3) + (4)(6) = 29$$]@

@academic[formula_callout:Matrix Multiplication — Definition
$$AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$$]@


Each entry required $n = 3$ multiplications and $n - 1 = 2$ additions. The full product required $m \\times p = 4$ such computations.

The same count works for any sizes. Each of the $mp$ entries of the product needs $n$ multiplications, so multiplying an $m \\times n$ matrix by an $n \\times p$ matrix straight from the definition takes $mnp$ multiplications in all. For two square $n \\times n$ matrices that is $n^3$: $8$ for $2 \\times 2$ matrices, $1000$ for $10 \\times 10$ matrices, and a million for $100 \\times 100$ matrices.

@academic[pitfall,aside:true,width:35%:Multiplying entry by entry
Multiplying matching positions turns $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$ into $\\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$, the Hadamard product, not $AB$. The row-by-column rule gives $\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$.
[Read more](!#pitfall-multiplying-entry-by-entry)]@

Every entry of the product draws on a whole row of the left factor and a whole column of the right factor. The entry $29$, in row $2$ and column $2$, combines the second row $(2, -1, 4)$ of the left matrix with the second column $(1, -3, 6)$ of the right one: three products, added together. The same pattern produces the other three entries, and it works the same way whatever the sizes of the two factors.`,
    before: ``,
    after: ``,
    link: ``,
  },
  objSizes: {
    title: `Matrix Multiplication — Which Sizes Fit`,
    content: `Before any entry is computed, the two sizes decide whether the product exists at all. Write them side by side: an $m \\times n$ matrix times a $p \\times q$ matrix. The two inner numbers, $n$ and $p$, must be equal. Every entry of the product pairs a row of $A$ with a column of $B$, entry by entry. A row of $A$ has $n$ entries and a column of $B$ has $p$, so if the two counts differ, some entry is left without a partner and the product is undefined.

Set the sizes below and watch the rule decide.`,
    before: ``,
    after: `When the inner numbers match, the two outer numbers give the size of the result: $m$ rows from $A$ and $q$ columns from $B$. A $3 \\times 2$ matrix times a $2 \\times 6$ matrix is $3 \\times 6$. The shared inner size, $2$, does not appear in the answer.

@academic[fact,id:ab-without-ba:$AB$ can exist while $BA$ does not
With numbers, $ab$ and $ba$ are the same thing. With matrices, the order can decide whether the product exists at all: the inner sizes must match, and swapping the factors swaps which sizes are inner.
---
builton: Conformability | /linear-algebra/definitions#conformability
similar: $AB$ and $BA$ can both exist and have different sizes | #ab-ba-sizes
===
The rule is checked separately for each order. With $A$ of size $3 \\times 2$ and $B$ of size $2 \\times 6$, the product $AB$ exists, but $BA$ would have to pair the $6$ columns of $B$ with the $3$ rows of $A$, so it does not.]@

@academic[fact,id:ab-ba-sizes:$AB$ and $BA$ can both exist and have different sizes
Both orders exist only when $A$ is $m \\times n$ and $B$ is $n \\times m$. Even then $AB$ is $m \\times m$ and $BA$ is $n \\times n$: for $A$ of size $3 \\times 2$ and $B$ of size $2 \\times 3$, one product is $3 \\times 3$ and the other $2 \\times 2$. When $m \\neq n$ they cannot be equal, so the question of commuting does not even come up.
---
builton: Conformability | /linear-algebra/definitions#conformability
similar: $AB \\neq BA$ in general, even for square matrices of the same size | /linear-algebra/matrix/operations#ab-ne-ba
summary: For $A$ of size $3 \\times 2$ and $B$ of size $2 \\times 3$, $AB$ is $3 \\times 3$ and $BA$ is $2 \\times 2$.]@

@academic[fact,id:add-vs-multiply-sizes:Addition needs equal sizes, multiplication does not
Multiplication looks like the harder operation, so it should be the pickier one. It is the other way round. Addition pairs entries in the same position, so every position must exist in both matrices. Multiplication pairs rows of $A$ with columns of $B$, so only the inner sizes must match.
---
builton: Element-wise operation | /linear-algebra/definitions#element_wise_operation
builton: Conformability | /linear-algebra/definitions#conformability
summary: Addition pairs entries position by position; multiplication only needs the inner sizes to match.]@

Once the sizes fit, the [matrix multiplication visualizer](!/visual-tools/matrix-multiplication) shows how each entry is built, step by step.`,
    link: ``,
  },
  obj6: {
    title: `Matrix Multiplication — Properties`,
    content: `@fact[ab-zero-while-ba-is-not]@

Matrix multiplication obeys several familiar algebraic rules and violates one that is deeply ingrained from scalar arithmetic.

[Associativity holds](https://linearalgebranotes.com/matrices/matrix-multiplication#rule-associative) whenever all products are defined:

`,
    contentDistributive: `
@academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_associativity]@

Distribution holds on both sides:

`,
    contentScalars: `
@academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_distributivity]@

Scalar multiples and the identity matrix interact with the product as follows.

`,
    contentNonCommutative: `

[Commutativity, however, fails](https://linearalgebranotes.com/matrices/matrix-multiplication#rule-noncommutative):

@academic[formula_callout:matrix_multiplication_non_commutativity|Matrix Multiplication Non-Commutativity|$$AB \\neq BA \\text{ in general}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_multiplication_non-commutativity]@

@academic[fact,id:ab-ne-ba:$AB \\neq BA$ in general, even for square matrices of the same size
Entry $(i, j)$ of $AB$ pairs row $i$ of $A$ with column $j$ of $B$; in $BA$ the roles swap, so nothing forces the two to agree. One consequence: when both sides of an equation are multiplied by a matrix, it must be on the same side, both on the left or both on the right.
---
builton: Conformability | /linear-algebra/definitions#conformability
builton: Transpose | /linear-algebra/definitions#transpose
similar: $AB$ can exist while $BA$ does not | #ab-without-ba
summary: Even for two $2 \\times 2$ matrices, $AB$ and $BA$ usually differ.
===
Even when both products happen to be defined, they generally produce different results. For a concrete counterexample, take $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$. Then $AB = \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$ while $BA = \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$.]@

Two further properties distinguish matrix multiplication from scalar multiplication. The product of two nonzero matrices can be zero: if $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -4 \\\\ -1 & 2 \\end{pmatrix}$, then $AB = O$ even though neither $A$ nor $B$ is zero. Cancellation also fails: $AB = AC$ does not imply $B = C$ unless $A$ is [invertible](!/linear-algebra/matrix/inverse#cancellation-invertible).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Matrix Multiplication — Column and Row Interpretations`,
    content: `@fact[one-vector-reveals-hidden-matrix]@

The entry-by-entry formula is the most common way to define matrix multiplication, but two alternative viewpoints often provide sharper insight.

[The column interpretation](https://linearalgebranotes.com/matrices/matrix-multiplication#rule-columns) says that column $j$ of $AB$ is obtained by multiplying $A$ times column $j$ of $B$:

@academic[formula_callout:Matrix Multiplication — Column and Row Interpretations
$$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$$]@

Each column of the product is a linear combination of the columns of $A$, with weights given by the corresponding column of $B$. This is the view that connects matrix multiplication to [linear transformations](!/linear-algebra/transformations): the product $AB$ applies the transformation $A$ to each column of $B$ independently.

The row interpretation is the mirror image of the column one: row $i$ of $AB$ equals row $i$ of $A$ times the entire matrix $B$. Each row of the product is a linear combination of the rows of $B$, weighted by the entries in the corresponding row of $A$. Both readings follow directly from the entry formula.

`,
    contentZero: `

An immediate consequence concerns zero rows and zero columns.

`,
    contentOuter: `

A third perspective writes the product as [a sum of rank-one outer products](https://linearalgebranotes.com/matrices/matrix-multiplication#rule-outer):

@academic[formula_callout:Matrix Multiplication — Column and Row Interpretations
$$AB = \\sum_{k=1}^{n} (\\text{column } k \\text{ of } A)(\\text{row } k \\text{ of } B)$$]@

Each term is an $m \\times p$ matrix of [rank](!/linear-algebra/matrix/rank) at most one, and their sum is the full product. This decomposition appears in low-rank approximation theory and in the analysis of the singular value decomposition.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `The Transpose`,
    content: `The transpose of an $m \\times n$ matrix $A$ is the $n \\times m$ matrix $A^T$ obtained by converting rows into columns:

@academic[formula_callout:transpose_definition|Transpose Definition|$$(A^T)_{ij} = a_{ji}$$]@
@academic[formulas_link:/linear-algebra/formulas#transpose_definition]@

For example,

@academic[formula_callout:The Transpose
$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\quad \\Longrightarrow \\quad A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$]@

The transpose has the following basic properties.

`,
    contentProperties: `
@academic[formulas_link:/linear-algebra/formulas#transpose_involution]@
@academic[formulas_link:/linear-algebra/formulas#transpose_of_sum]@
@academic[formulas_link:/linear-algebra/formulas#transpose_of_scalar_multiple]@

[The product rule reverses the order](https://linearalgebranotes.com/matrices/transpose#rule-product):

`,
    contentAfter: `
@academic[formulas_link:/linear-algebra/formulas#transpose_of_product]@

This reversal is a frequent source of errors and is worth memorizing as a pattern: transposing a product is like reading it backward.

A matrix satisfying $A = A^T$ is called [symmetric](!/linear-algebra/matrix/types).

For any matrix $A$ of any shape, [the products $A^T A$ and $AA^T$ are both symmetric](!/linear-algebra/matrix/types#ata-symmetric).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Matrix Powers`,
    content: `For a square matrix $A$, powers are defined by repeated multiplication:

@academic[formula_callout:matrix_power|Matrix Power|$$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_power]@

@academic[fact,id:power-square-only:$A^2$ makes sense only if $A$ is square
Any number can be squared, but $AA$ needs the number of columns of $A$ to equal its number of rows. For an $m \\times n$ matrix that means $m = n$, which is why every power on this page is of a square matrix.
---
builton: Conformability | /linear-algebra/definitions#conformability
builton: Square matrix | /linear-algebra/definitions#square_matrix
similar: $AB$ can exist while $BA$ does not | #ab-without-ba
summary: $AA$ needs as many columns as rows, so $A$ must be square.]@

Although matrix multiplication is not commutative in general, any two powers of the same matrix commute.

`,
    contentNegative: `

When $A$ is invertible, negative powers are defined as $A^{-k} = (A^{-1})^k$, extending [the exponent laws](https://linearalgebranotes.com/matrices/matrix-powers#rule-exponent-laws) to all integers.

One rule from scalar arithmetic does not carry over. Since matrix multiplication is not commutative, the identity $(AB)^k = A^k B^k$ is false in general. Expanding $(AB)^2 = ABAB$, there is no way to rearrange this into $A^2 B^2 = AABB$ without commutativity.

@academic[pitfall,aside:true,width:35%:Squaring a sum as with numbers
Writing $(A + B)^2 = A^2 + 2AB + B^2$ merges $AB$ and $BA$. With $A$ and $B$ from the commutativity counterexample, it gives $\\begin{pmatrix} 13 & 18 \\\\ 12 & 16 \\end{pmatrix}$, but $(A + B)^2 = A^2 + AB + BA + B^2 = \\begin{pmatrix} 7 & 10 \\\\ 15 & 22 \\end{pmatrix}$.
[Read more](!#pitfall-squaring-a-sum-as-with-numbers)]@

Squaring a sum is where this matters most often. The square $(A + B)^2$ is the product $(A + B)(A + B)$, and it is expanded with the two distributive laws from the properties section, exactly as a product of two different sums would be. Only after the expansion is it clear which of the resulting terms can be combined.

Powers of specific matrix types are particularly well-behaved. For a diagonal matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the $k$-th power is $D^k = \\text{diag}(d_1^k, \\dots, d_n^k)$ — each diagonal entry is raised to the $k$-th power independently. This simplicity is one of the main reasons [diagonalization](!/linear-algebra/eigen/diagonalization) is so useful: writing $A = PDP^{-1}$ gives $A^k = PD^kP^{-1}$, [reducing an expensive matrix power to a cheap diagonal power](https://calculatematrix.com/matrix-calculators/matrix-power#algorithm).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Elementary Matrices`,
    content: `An elementary matrix is the result of performing a single row operation on the identity matrix. There are three types, corresponding to the three row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.

The key property is that [left-multiplying a matrix](https://linearalgebranotes.com/matrices/elementary-matrix#rule-left-multiplication) $A$ by an elementary matrix $E$ performs the corresponding row operation on $A$. If $E$ swaps rows $2$ and $3$ of the identity, then $EA$ swaps rows $2$ and $3$ of $A$. If $E$ scales row $1$ of the identity by $5$, then $EA$ scales row $1$ of $A$ by $5$.

`,
    contentInverses: `

@academic[pitfall,aside:true,width:35%:Multiplying on the wrong side
Writing $AE$ instead of $EA$ for the row swap $E = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ and $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ gives $\\begin{pmatrix} 2 & 1 \\\\ 4 & 3 \\end{pmatrix}$, with the columns swapped. The row swap is $EA = \\begin{pmatrix} 3 & 4 \\\\ 1 & 2 \\end{pmatrix}$.
[Read more](!#pitfall-multiplying-on-the-wrong-side)]@

This leads to a structural result: every invertible matrix can be written as a product of elementary matrices. Since [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination) reduces an invertible matrix to the identity through a sequence of row operations, each operation corresponds to an elementary matrix, and reversing the sequence expresses the original matrix as their product. This factorization is more conceptual than computational, but it underpins the theoretical foundations of the [determinant](!/linear-algebra/determinants) and the inverse.

`,
    contentPunchline: `

@academic[punchline:Every row operation is a left multiplication by an elementary matrix, so Gaussian elimination is a chain of matrix products.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Matrix Decompositions`,
    content: `A matrix decomposition (or factorization) expresses a matrix as a product of simpler matrices with known structure. Decompositions are among the most powerful tools in computational linear algebra, converting hard problems into sequences of easy ones.

The LU decomposition writes $A = LU$ where $L$ is lower triangular and $U$ is upper triangular. It [captures the essence of Gaussian elimination in matrix form](https://calculatematrix.com/matrix-calculators/lu-decomposition#algorithm) and makes solving [linear systems](!/linear-algebra/linear-systems) with multiple right-hand sides efficient: once $L$ and $U$ are known, each system reduces to two triangular solves.

The QR decomposition writes $A = QR$ where $Q$ is [orthogonal](!/linear-algebra/matrix/types) and $R$ is upper triangular. It is the foundation of least-squares computation and several eigenvalue algorithms.

The Cholesky decomposition writes $A = LL^T$ for symmetric positive definite matrices, achieving the work of LU in roughly half the computation by exploiting symmetry.

The eigendecomposition writes $A = PDP^{-1}$ where $D$ is diagonal, placing the [eigenvalues](!/linear-algebra/eigen) on the diagonal and the eigenvectors in the columns of $P$. It applies only to diagonalizable matrices.

The singular value decomposition writes $A = U\\Sigma V^T$ where $U$ and $V$ are orthogonal and $\\Sigma$ is diagonal with nonnegative entries. Unlike the eigendecomposition, the SVD exists for every matrix of every shape. It reveals the rank, the fundamental subspaces, and the best low-rank approximation to $A$, making it one of the most broadly applicable tools in the subject.

Each of these [decompositions](!/linear-algebra/decompositions) has its own page with full derivations and worked examples.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Dimension Summary`,
    content: `
The dimension requirements for each operation are worth collecting in one place. Addition and subtraction require both matrices to share the same $m \\times n$ dimensions, and the result is $m \\times n$. Scalar multiplication imposes no restriction and preserves the original dimensions. The product $AB$ requires the column count of $A$ to match the row count of $B$ — if $A$ is $m \\times n$ and $B$ is $n \\times p$, the result is $m \\times p$. The transpose of an $m \\times n$ matrix is $n \\times m$. Powers $A^k$ require $A$ to be square and produce a matrix of the same size.

A common source of confusion is the product rule. The product of two $n \\times n$ matrices is $n \\times n$, but the product of a $2 \\times 3$ matrix with a $3 \\times 5$ matrix is $2 \\times 5$. The &quot;inner&quot; dimensions must match and are consumed; the &quot;outer&quot; dimensions survive into the result.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj13: {
    title: `Two More Products: Hadamard and Outer`,
    content: `Two products sit outside the main family but appear often enough to deserve their own rules.

The [Hadamard product](!/linear-algebra/definitions#hadamard_product) $A \\circ B$, also written $A \\odot B$, multiplies entry by entry: $(A \\circ B)_{ij} = a_{ij}\\,b_{ij}$. Both matrices must share the same $m \\times n$ shape, and the result has that shape too. Because positions never mix, it inherits the arithmetic of ordinary numbers: it is commutative, associative, and distributes over addition. It has nothing to do with $AB$. For a $2 \\times 2$ matrix, $A \\circ I$ keeps only the diagonal of $A$, while $AI = A$.

The [outer product](!/linear-algebra/definitions#outer_product) $\\mathbf{u}\\mathbf{v}^T$ is ordinary matrix multiplication applied to a column with $m$ entries and a row with $n$ entries. The [inner dimensions](!#which-sizes-fit) are both $1$, so the product exists for any two lengths and gives an $m \\times n$ matrix with entries $u_i v_j$:

@academic[formula_callout:Two More Products: Hadamard and Outer
$$\\mathbf{u}\\mathbf{v}^T = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} \\begin{pmatrix} 3 & 4 & 5 \\end{pmatrix} = \\begin{pmatrix} 3 & 4 & 5 \\\\ 6 & 8 & 10 \\end{pmatrix}$$]@

Every column is a multiple of $\\mathbf{u}$ and every row a multiple of $\\mathbf{v}^T$, so the result has [rank](!/linear-algebra/matrix/rank) one whenever both vectors are non-zero. The [dot product](!/linear-algebra/vectors/dot-product) is the same two vectors multiplied in the other order, $\\mathbf{v}^T\\mathbf{u}$, which collapses to a single number; the outer product spreads them into a table instead.

Both products have their own visual tools: the [Hadamard product](!/linear-algebra/visual-tools/hadamard-product) and the [outer product](!/linear-algebra/visual-tools/vector-outer-product).`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page in four families, and the buttons above the cards show one family at a time. Each card gives a formula, a sentence on what it computes or which sizes it needs, and a link to the section that explains it.

The first family works entry by entry: addition, subtraction, scalar multiplication, linear combinations and the Hadamard product. The second covers matrix multiplication, from the row-by-column definition and the failure of commutativity through associativity and distribution to the column and outer-product views. The third gives the transpose and its rules for sums, scalars and products, and the last defines powers of a square matrix.`,
    before: ``,
    after: `Most mistakes with these formulas are about size or order. Checking that the inner sizes match before multiplying, and remembering that a product and its transpose both depend on order, settles which expressions exist and what they equal.`,
    link: '',
  },
  obj14: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers in matrix arithmetic. Three are marked with a box where they happen in the sections above, and the fourth, the order of a transposed product, is flagged in the transpose section. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip treats matrices like numbers. A product combines rows with columns, $(AB)^T = B^TA^T$, $(A + B)^2 = A^2 + AB + BA + B^2$ because $AB \\neq BA$ in general, and an elementary matrix acts on rows only from the left. Multiplying by the identity, comparing sizes, or adding before squaring catches each slip.`,
    link: ``,
  },
}



const introContent = {

    id: "intro",
  title: `Manipulating Matrices`,
  content: `Matrices support a family of operations — addition, scalar multiplication, matrix multiplication, transposition, and exponentiation — each with its own rules and dimension requirements. Matrix multiplication stands apart from the rest: it is not commutative, it demands compatible dimensions, and it admits several geometric and algebraic interpretations that make it one of the richest operations in all of mathematics.

For step-by-step results on your own numbers, use the [matrix multiplication](https://calculatematrix.com/matrix-calculators/matrix-multiplication), [matrix addition](https://calculatematrix.com/matrix-calculators/matrix-addition) and [transpose](https://calculatematrix.com/matrix-calculators/matrix-transpose) calculators on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions; in the (A + B)^2
// answer, "from AB = AC nothing follows" became "cannot cancel A unless A is
// invertible", as section 6 states it. Added the zero product of nonzero
// matrices (section 6 text and laws card), the cost of the bracketing in a
// triple product (fact box in section 12), Strassen's seven products (fact
// box in section 5) and the Hadamard product versus AB (section 13 and the
// pitfall box in section 5); no heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Does $a_{23}$ mean row 2 column 3, or row 3 column 2?",
    answer: "Row first, column second, always: $a_{23}$ sits in row $2$, column $3$. The size $m \\times n$ follows the same order, rows then columns. Reversing the pair names a different entry, since $a_{ij}$ and $a_{ji}$ agree only when the matrix is symmetric, and swapping them is precisely what the transpose does.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $(A + B)^2$ equal to $A^2 + 2AB + B^2$?",
    answer: "No. Expanding gives four terms, $A^2 + AB + BA + B^2$, and they cannot be merged because $AB$ and $BA$ are generally different matrices. The same warning applies to cancellation: from $AB = AC$ you cannot cancel $A$ to get $B = C$ unless $A$ is invertible. The notation borrows the look of ordinary algebra without the behaviour.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why is matrix multiplication written with no symbol at all?",
    answer: "Juxtaposition is the convention: $AB$, with no dot and no cross. The bare notation hides a shape contract, since an $m \\times n$ times an $n \\times p$ works only because the inner dimensions agree, producing $m \\times p$. Note that the $\\times$ in $m \\times n$ is a dimension separator and multiplies nothing.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can the product of two nonzero matrices be the zero matrix?",
    answer: "Yes. With $A$ rows $(1, 2), (2, 4)$ and $B$ rows $(2, -4), (-1, 2)$, every entry of $AB$ is $0$, although neither factor is zero. Each column of $B$ is a vector that $A$ sends to $\\mathbf{0}$, so the whole product collapses. This cannot happen when either factor is invertible; it is the zero-product rule of ordinary numbers that fails here.",
    sectionId: "6"
  },
  obj5: {
    question: "Does the order of multiplying three matrices change the amount of work?",
    answer: "Yes, often by a lot, even though $(AB)C = A(BC)$ always gives the same matrix. For $A$ of size $10 \\times 100$, $B$ of $100 \\times 5$ and $C$ of $5 \\times 50$, the route $(AB)C$ passes through a small $10 \\times 5$ matrix and costs $5{,}000 + 2{,}500 = 7{,}500$ multiplications. The route $A(BC)$ builds a $100 \\times 50$ matrix first and costs $25{,}000 + 50{,}000 = 75{,}000$, ten times as many.",
    sectionId: "12"
  },
  obj6: {
    question: "Can two matrices be multiplied with fewer than $n^3$ multiplications?",
    answer: "Yes. Straight from the definition, two $n \\times n$ matrices take $n^3$ multiplications, $8$ for $2 \\times 2$. In 1969 Volker Strassen did the $2 \\times 2$ case with $7$, at the cost of extra additions, and his formulas never use $ab = ba$, so they also work on blocks of a large matrix. Applied again and again, they cut a $1024 \\times 1024$ product from about 1.07 billion multiplications to about 282 million.",
    sectionId: "5"
  },
  obj7: {
    question: "What is the difference between the Hadamard product and ordinary matrix multiplication?",
    answer: "The Hadamard product $A \\circ B$ multiplies entries in matching positions, so it needs two matrices of the same shape and is commutative. The ordinary product $AB$ combines rows of $A$ with columns of $B$. For $A$ rows $(1, 2), (3, 4)$ and $B$ rows $(5, 6), (7, 8)$, $A \\circ B$ has rows $(5, 12), (21, 32)$, while $AB$ has rows $(19, 22), (43, 50)$.",
    sectionId: "13"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Matrix Operations",
    "description": "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix/operations",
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
      "name": "Matrix Operations"
    },
    "teaches": [
      "Matrix addition, subtraction, and scalar multiplication",
      "Matrix multiplication definition and dimension requirements",
      "Non-commutativity of matrix products",
      "Transpose operation and its properties",
      "Matrix powers and diagonalization for efficient computation",
      "Elementary matrices and matrix decompositions"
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
        "name": "Matrix Operations",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix/operations"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    shopsTable: ciShopsTable,
  };

  const demoUnits = {
    rowPicture: demoUnitFrame({
      svg: vectorPictureDiagrams.rows.allPieces.replace(/url\(#vpd-r-/g, 'url(#vpd-r4-'),
      caption: 'The product assembled from the rows',
      text: 'Every piece drawn here is a row of the right-hand factor scaled by an entry of the left-hand row, laid tail to head until the row of the product is reached. Read this way the product never mentions a single entry: one whole row is consumed per step, which is what the row interpretation above claims and what makes the count of steps equal to the number of rows rather than to the number of entries. Follow one row at a time on the',
      href: '/linear-algebra/visual-tools/matrix-multiplication-rows',
      linkText: 'row picture visualizer',
    }),
  
    addition: demoUnitFrame({
      svg: matrixAdditionDiagrams.done,
      caption: 'A + B, every entry settled',
      text: 'Each entry of the result came from the one pair sitting in the same position, and from nothing else. That is why the two matrices must have identical shapes and why the sum keeps that shape &#8212; there is no mechanism here for a row to reach a different row. Run it entry by entry, or switch to subtraction, on the',
      href: '/linear-algebra/visual-tools/matrix-addition',
      linkText: 'matrix addition visualizer',
    }),
    multiplication: demoUnitFrame({
      svg: multiplicationDiagrams["row-column"],
      caption: 'One entry of AB, from a row and a column',
      text: 'The highlighted entry is being built by pairing the marked row of A with the marked column of B, multiplying term by term and summing. Every entry of the product costs one such pass, which is where the shape rule comes from: the row and the column have to be the same length or the pairing runs out. Switch between the row-column, column, and outer-product readings on the',
      href: '/visual-tools/matrix-multiplication',
      linkText: 'matrix multiplication visualizer',
    }),
    transpose: demoUnitFrame({
      svg: transposeDiagrams["diagonal-reflection"],
      caption: 'Reflection across the main diagonal',
      text: 'Every entry has swapped places with its mirror image across the diagonal, and the entries sitting on the diagonal have not moved at all. Read that way the transpose is one reflection rather than a rule about indices, and it explains at a glance why transposing twice returns the original. Watch it run cell by cell instead on the',
      href: '/linear-algebra/visual-tools/matrix-transpose',
      linkText: 'transpose visualizer',
    }),
    scalarDone: demoUnitFrame({
      svg: matrixScalarDiagrams.done,
      caption: 'kA, entry by entry',
      text: 'Every entry of the result is the scalar times the entry in the same position: k&#183;a<sub>11</sub>, k&#183;a<sub>12</sub>, and so on across all six cells. Nothing moves and nothing mixes &#8212; the shape of A is kept exactly. Watch the cells fill one at a time on the',
      href: '/linear-algebra/visual-tools/matrix-scalar-multiplication',
      linkText: 'matrix scalar multiplication visualizer',
    }),
    linCombAdd: demoUnitFrame({
      svg: matrixLinCombDiagrams.add,
      caption: '&#945;A + &#946;B, the final sweep',
      text: 'A linear combination of matrices runs in two moves: scale each matrix, then add position by position. This frame is the adding sweep &#8212; the already-scaled &#945;A and &#946;B are combined cell by cell, some cells finished, one in progress, the rest still waiting. It is the same pattern as a linear combination of vectors, with a grid in place of a list. Run all three sweeps on the',
      href: '/linear-algebra/visual-tools/matrix-linear-combination',
      linkText: 'matrix linear combination visualizer',
    }),
    powerSquare: demoUnitFrame({
      svg: powerDiagrams.square,
      caption: 'A&#8308; one product at a time',
      text: 'A&#8308; is four copies of A multiplied together. The first product has already been carried out here: A&#178; is written out cell by cell, and it still has to be multiplied by A twice more. Each step is an ordinary matrix product, which is why a power needs a square matrix &#8212; every factor must fit the next. Collapse the chain step by step on the',
      href: '/linear-algebra/visual-tools/matrix-power',
      linkText: 'matrix power visualizer',
    }),
  };

  const matrixAdditionStrip = {
    operation: 'add',
    A: [[1, 4], [-2, 3], [0, 5]],
    B: [[3, -1], [6, 0], [2, -4]],
    intro: 'Same shape in, same shape out: each entry of the sum is the two entries in that position added, one position at a time.',
  };

  const scalarMultipleStrip = {
    operation: 'scalar',
    scalar: -2,
    A: [[1, 3, -4], [0, 5, 2]],
    intro: 'The scalar reaches every entry alike: each one is multiplied by −2, and the shape and the zero stay where they were.',
  };

  const matrixProductAnatomy = {
    kicker: 'Matrix operations · the product',
    title: 'One entry, formed in full',
    intro: 'Row 1 of $A$ meets column 2 of $B$: three products, added, give the entry 19. Each of the other three entries is the same operation on a different row and column.',
    operation: 'multiply',
    A: [[1, 0, 3], [2, -1, 4]],
    B: [[5, 1], [2, -3], [0, 6]],
    feature: [0, 1],
    noteLabel: 'What it costs',
    note: 'Each entry takes $n = 3$ multiplications and $2$ additions, and there are $m \\times p = 4$ entries. Straight from the definition an $m \\times n$ by $n \\times p$ product takes $mnp$ multiplications: $12$ here.',
    anchor: '#5',
  };

  const matrixProductOrder = {
    kicker: 'Matrix operations · order',
    title: 'AB and BA are not the same object',
    intro: 'A 2×3 matrix and a 3×2 matrix can be multiplied in either order, but $AB$ is 2×2 and $BA$ is 3×3. The two products cannot even be compared entry by entry.',
    operation: 'multiply',
    A: [[1, 0, 3], [2, -1, 4]],
    B: [[5, 1], [2, -3], [0, 6]],
    noteLabel: 'Why commutativity fails',
    note: 'For square matrices both orders have the same size and the failure shows only in the entries, as in the example above. With different shapes it shows before a single entry is computed.',
    anchor: '#6',
  };

  const transposeStrip = {
    operation: 'transpose',
    A: [[1, 2, 3], [4, 5, 6]],
    intro: 'Rows become columns: the 2×3 matrix turns into a 3×2, and the diagonal entries 1 and 5 stay in place.',
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj14 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-entry-by-entry', name: `Multiplying entry by entry`, errorAt: 0,
        what: `The product $AB$ is computed by multiplying the entries that sit in the same position, the way matrices are added. Rows and columns are never combined.`,
        wrong: [`$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 1 \\cdot 5 & 2 \\cdot 6 \\\\ 3 \\cdot 7 & 4 \\cdot 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$$`],
        right: [`Each entry is a row of the left matrix times a column of the right matrix.`, `$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 1 \\cdot 5 + 2 \\cdot 7 & 1 \\cdot 6 + 2 \\cdot 8 \\\\ 3 \\cdot 5 + 4 \\cdot 7 & 3 \\cdot 6 + 4 \\cdot 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$$`],
        why: `Addition, subtraction and scalar multiplication really do work position by position, and the entry-by-entry product exists as an operation of its own, the Hadamard product. The pattern is carried over to $AB$.`,
        check: `Multiply by the identity matrix, which must return the matrix unchanged. With the row-times-column rule, $AI = A$. Entry by entry, $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $I$ give $\\begin{pmatrix} 1 & 0 \\\\ 0 & 4 \\end{pmatrix}$, only the diagonal.` },
      { id: 'keeping-the-order-when-transposing-a-product', name: `Keeping the order when transposing a product`, errorAt: 1,
        what: `The transpose is applied to each factor of a product, but the factors are left in their original order: $(AB)^T$ is written as $A^T B^T$.`,
        wrong: [`Take the matrices of the worked example, $A = \\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$.`, `Then $A^T$ is $3 \\times 2$, $B^T$ is $2 \\times 3$, and
$$A^T B^T = \\begin{pmatrix} 7 & -4 & 12 \\\\ -1 & 3 & -6 \\\\ 19 & -6 & 24 \\end{pmatrix}$$`, `A $3 \\times 3$ matrix, although $AB$ is $2 \\times 2$.`],
        right: [`Take the matrices of the worked example, $A = \\begin{pmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 1 \\\\ 2 & -3 \\\\ 0 & 6 \\end{pmatrix}$.`, `The order reverses.`, `$$(AB)^T = B^T A^T = \\begin{pmatrix} 5 & 8 \\\\ 19 & 29 \\end{pmatrix}$$`, `Which is exactly $AB = \\begin{pmatrix} 5 & 19 \\\\ 8 & 29 \\end{pmatrix}$ with its rows and columns exchanged.`],
        why: `The transpose distributes over a sum, $(A + B)^T = A^T + B^T$, with no change of order, and the same pattern is carried over to products.`,
        check: `Compare sizes. If $A$ is $m \\times n$ and $B$ is $n \\times p$, then $(AB)^T$ is $p \\times m$. The product $B^T A^T$ has that size, while $A^T B^T$ is defined only when $m = p$, and even then it is $n \\times n$.` },
      { id: 'squaring-a-sum-as-with-numbers', name: `Squaring a sum as with numbers`, errorAt: 0,
        what: `$(A + B)^2$ is expanded with the formula from ordinary algebra, and the two middle terms $AB$ and $BA$ are merged into $2AB$.`,
        wrong: [`With $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & 0 \\\\ 3 & 4 \\end{pmatrix}$ from the commutativity counterexample,
$$A^2 + 2AB + B^2$$
$$= \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix}$$
$$+ \\begin{pmatrix} 12 & 16 \\\\ 0 & 0 \\end{pmatrix}$$
$$+ \\begin{pmatrix} 0 & 0 \\\\ 12 & 16 \\end{pmatrix}$$
$$= \\begin{pmatrix} 13 & 18 \\\\ 12 & 16 \\end{pmatrix}$$`],
        right: [`Distribute without reordering, so both $AB$ and $BA$ appear.`, `$$(A + B)^2 = A^2 + AB + BA + B^2$$`, `$$= \\begin{pmatrix} 1 & 2 \\\\ 0 & 0 \\end{pmatrix} + \\begin{pmatrix} 6 & 8 \\\\ 0 & 0 \\end{pmatrix}$$
$$+ \\begin{pmatrix} 0 & 0 \\\\ 3 & 6 \\end{pmatrix}$$
$$+ \\begin{pmatrix} 0 & 0 \\\\ 12 & 16 \\end{pmatrix} = \\begin{pmatrix} 7 & 10 \\\\ 15 & 22 \\end{pmatrix}$$`],
        why: `The formula $(a + b)^2 = a^2 + 2ab + b^2$ is so familiar that the step $ba = ab$ hidden inside it goes unnoticed.`,
        check: `Add first, then square. $A + B = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, and its square is $\\begin{pmatrix} 7 & 10 \\\\ 15 & 22 \\end{pmatrix}$, the same as the four-term expansion. The two-term middle $2AB$ is correct only when $AB = BA$.` },
      { id: 'multiplying-on-the-wrong-side', name: `Multiplying on the wrong side`, errorAt: 1,
        what: `To perform a row operation, the elementary matrix is placed to the right of $A$. Multiplying on the right acts on the columns, so the operation lands on the columns instead of the rows.`,
        wrong: [`With $E = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$,`, `The identity with its two rows swapped, and $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$,
$$AE = \\begin{pmatrix} 2 & 1 \\\\ 4 & 3 \\end{pmatrix}$$`, `The two columns of $A$ have traded places; the rows have not.`],
        right: [`With $E = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$,`, `$$EA = \\begin{pmatrix} 3 & 4 \\\\ 1 & 2 \\end{pmatrix}$$`, `Which is $A$ with rows $1$ and $2$ swapped.`],
        why: `The operation is done to $A$, so $A$ is written first and $E$ is attached after it. For a row swap the slip is hard to see, because the same $E$ is also the identity with two columns swapped.`,
        check: `Every row of a row-swapped matrix must be a row of $A$. The first row of $AE$ is $(2, 1)$, which is not a row of $A$; the rows of $EA$ are $(3, 4)$ and $(1, 2)$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'entry', name: 'Entry by entry', sub: 'Operations that act on matching positions and keep the size of the matrix.', pairs: [
        [{ formula: '$(A + B)_{ij} = a_{ij} + b_{ij}$', text: 'Matching entries add, and both matrices must be $m \\times n$, as [matrix addition](!#1) requires.' },
         { formula: '$A - B = A + (-B)$', text: 'Subtraction adds the negative, with the same size rule, from [matrix subtraction](!#2).' }],
        [{ formula: '$(cA)_{ij} = c \\cdot a_{ij}$', text: 'A scalar multiplies every entry and the size stays the same ([scalar multiplication](!#3)).' },
         { formula: '$c_1 A_1 + c_2 A_2 + \\cdots + c_k A_k$', text: 'Scaling and adding matrices of one size; these make the $m \\times n$ matrices a vector space of dimension $mn$, as [linear combinations](!#4) shows.' }],
        [{ formula: '$(A \\circ B)_{ij} = a_{ij}\\,b_{ij}$', text: 'The Hadamard product multiplies matching entries of two $m \\times n$ matrices and has nothing to do with $AB$ ([two more products](!#13)).' }, ''],
      ] },
      { id: 'product', name: 'Matrix multiplication', sub: 'Rows of the left factor meet columns of the right one.', pairs: [
        [{ formula: '$\\displaystyle (AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$', text: 'Row $i$ of $A$ times column $j$ of $B$; $A$ is $m \\times n$, $B$ is $n \\times p$ and $AB$ is $m \\times p$, from [the definition](!#5).' },
         { formula: '$AB \\neq BA$', text: 'In general the order matters, even when both products exist; [the properties](!#6) give a counterexample.' }],
        [{ formula: '$(AB)C = A(BC)$', text: 'Grouping does not change a product whenever all the products are defined ([multiplication properties](!#6)).' },
         { formula: '$A(B + C) = AB + AC, \\quad (A + B)C = AC + BC$', text: 'Multiplication distributes over addition on both sides, from [the same section](!#6).' }],
        [{ formula: '$AB = \\begin{pmatrix} A\\mathbf{b}_1 & A\\mathbf{b}_2 & \\cdots & A\\mathbf{b}_p \\end{pmatrix}$', text: 'Column $j$ of the product is $A$ times column $j$ of $B$, the [column view](!#7) of the product.' },
         { formula: '$\\displaystyle AB = \\sum_{k=1}^{n} \\mathbf{a}_k \\mathbf{b}_k^{\\mathsf{T}}$', text: 'Column $k$ of $A$ times row $k$ of $B$, summed: the product as a sum of rank-one pieces, the third view in [column and row interpretations](!#7).' }],
      ] },
      { id: 'transpose', name: 'Transpose', sub: 'Rows become columns, and products come back in reverse order.', pairs: [
        [{ formula: '$(A^T)_{ij} = a_{ji}$', text: 'An $m \\times n$ matrix turns into an $n \\times m$ one, as [the transpose](!#8) defines.' },
         { formula: '$(A^T)^T = A$', text: 'Transposing twice gives back the original matrix ([the transpose](!#8)).' }],
        [{ formula: '$(A + B)^T = A^T + B^T$', text: 'The transpose of a sum is the sum of the transposes, from [the same section](!#8).' },
         { formula: '$(cA)^T = c\\, A^T$', text: 'A scalar passes straight through the transpose, as [the transpose](!#8) shows.' }],
        [{ formula: '$(AB)^T = B^T A^T$', text: 'The order reverses, so transposing a product reads it backward; this is why $A^T A$ is always symmetric ([the transpose](!#8)).' }, ''],
      ] },
      { id: 'powers', name: 'Powers', sub: 'Repeated multiplication of a square matrix.', pairs: [
        [{ formula: '$A^0 = I, \\quad A^1 = A, \\quad A^k = \\underbrace{A \\cdot A \\cdots A}_{k \\text{ factors}}$', text: 'Defined only for square matrices, from [matrix powers](!#9).' },
         { formula: '$A^j A^k = A^{j+k}$', text: 'Exponents add as with numbers, but $(AB)^k = A^k B^k$ fails in general, as [matrix powers](!#9) explains.' }],
      ] },
    ],
  };

  // MatrixOperation 2026-11-14: The outer product as a matrix product (obj13).
  const outerProductStrip = {
    operation: 'multiply',
    A: [[1], [2]],
    B: [[3, 4, 5]],
    nameA: 'u',
    nameB: 'vᵀ',
    nameC: 'uvᵀ',
    intro: 'A $2 \\times 1$ column times a $1 \\times 3$ row gives a $2 \\times 3$ matrix. Every entry is a single product, one entry of $\\mathbf{u}$ times one entry of $\\mathbf{v}$.',
  };

   return {
  props: {
    pageFacts,
    pageFactData,
    pageRules,
    pageTheorems,
    outerProductStrip,
    formulaSummaryData,
    pitfallData,
    transposeStrip,
    matrixProductOrder,
    matrixProductAnatomy,
    scalarMultipleStrip,
    matrixAdditionStrip,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    multiplicationLaws,
    productInterpretations,
    obj11Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Matrix Operations: Rules & Properties | Learn Math Class",
      description: "Master matrix operations — addition, scalar multiplication, matrix multiplication, transpose, powers, and decompositions. Includes dimension rules and worked examples.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix/operations",
      name: "Matrix Operations"
    },
  }
}
   }


const FACT_COMPONENTS = {}

   export default function MatrixOperationsPage({ pageFacts, pageFactData, pageRules, pageTheorems, outerProductStrip, formulaSummaryData, pitfallData,transposeStrip, matrixProductOrder, matrixProductAnatomy, scalarMultipleStrip, matrixAdditionStrip, seoData, sectionsContent, introContent, multiplicationLaws, productInterpretations, obj11Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two shops record their sales in tables of the same shape. What are the combined sales?`,
        content: [
          `Each table has a row for each product and a column for each day.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The combined table comes from adding the two tables position by position.`,
        content: [
          ciTable('shopsTable'),
          `Each combined entry uses only the matching entries of the two shop tables: pens on Monday never mix with books on Tuesday.`,
        ],
      },
      {
        id: 'agree',
        lead: `Adding matrices means adding matching entries.`,
        content: [
          `For example,`,
          `@academic[formula_callout:Matrix Addition
$$\\begin{pmatrix} 1 & 4 \\\\ -2 & 3 \\\\ 0 & 5 \\end{pmatrix} + \\begin{pmatrix} 3 & -1 \\\\ 6 & 0 \\\\ 2 & -4 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$$]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **sum** of two $m \\times n$ matrices $A$ and $B$ is the $m \\times n$ matrix $A + B$ whose entries are $a_{ij} + b_{ij}$.`,
        formula: [
          `Two matrices of the same size can be added entry by entry. If $A$ and $B$ are both $m \\times n$, their sum is the $m \\times n$ matrix with entries`,
          `@academic[formula_callout:matrix_addition|Matrix Addition|$$(A + B)_{ij} = a_{ij} + b_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#matrix_addition]@`,
        ],
        footer: `So the two shop tables, written as matrices, add to the combined table: $\\begin{pmatrix} 4 & 1 \\\\ 2 & 6 \\end{pmatrix} + \\begin{pmatrix} 3 & 5 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 7 & 6 \\\\ 2 & 8 \\end{pmatrix}$.`,
      },
      {
        id: 'kind',
        lead: `Matrix addition inherits the rules of ordinary addition.`,
        content: [
          <Theorem key={'thm-matrix-addition-properties'} id="matrix-addition-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-addition'} dangerouslySetInnerHTML={{ __html: demoUnits.addition }} />,
          `Subtraction and scaling in the next two sections work the same way, one position at a time, which is why they share addition's shape rules.`,
          <DiagramFrameV2
            key={'obj1-diagram'}
            id="matrix-addition-strip"
            title="Matrix addition, entry by entry"
            source="/linear-algebra/matrix/operations"
          >
            <MatrixOperation data={matrixAdditionStrip} theme="navy" variant="strip" />
          </DiagramFrameV2>,
        ],
      },
      {
        id: 'caveat',
        lead: `Only matrices of the same size can be added.`,
        content: [
          `If the dimensions do not match, the sum is undefined — there is no way to add a $2 \\times 3$ matrix to a $3 \\times 2$ matrix.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, subtraction, scalar multiplication, linear combinations, matrix multiplication and its properties and interpretations, the transpose, powers, elementary matrices, decompositions, a dimension summary, the Hadamard and outer products, and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          `@fact[number-plus-matrix-undefined,layout:compact]@`,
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
            sheet={laMatrixNotationSheet}
            current={'/linear-algebra/matrix/operations'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-scalar-multiplication-properties'} id="scalar-multiplication-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-scalarDone'} dangerouslySetInnerHTML={{ __html: demoUnits.scalarDone }} />,
          `Because the scalar reaches every entry alike, scaling never changes a matrix's shape or the pattern of its zeros.`,
          <DiagramFrameV2
            key={'obj3-diagram'}
            id="scalar-multiple-strip"
            title="Scalar multiplication, entry by entry"
            source="/linear-algebra/matrix/operations"
          >
            <MatrixOperation data={scalarMultipleStrip} theme="navy" variant="strip" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-linCombAdd'} dangerouslySetInnerHTML={{ __html: demoUnits.linCombAdd }} />,
          `That is why the m × n matrices behave as a vector space: every linear combination stays inside the same size.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-multiplication'} dangerouslySetInnerHTML={{ __html: demoUnits.multiplication }} />,
          `This single-entry view is the definition; the column and row readings later on the page are the same arithmetic grouped differently.`,
          <DiagramFrameV2
            key={'obj5-diagram'}
            id="matrix-product-anatomy"
            title="One entry, formed in full"
            source="/linear-algebra/matrix/operations"
          >
            <MatrixOperation data={matrixProductAnatomy} theme="navy" variant="anatomy" />
          </DiagramFrameV2>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to multiply matrices](!/linear-algebra/matrix/methods/matrix-multiplication) →@`,
        ]
    },
    {
        id:'which-sizes-fit',
        title:sectionsContent.objSizes.title,
        link:sectionsContent.objSizes.link,
        content:[
          `@fact[parentheses-change-the-work,layout:compact]@`,
          sectionsContent.objSizes.content,
          <div key={'sizes-tool'} style={{ margin: '18px 0' }}>
            <MatrixMultiplicationOrderVisualizer showHeader={false} />
          </div>,
          sectionsContent.objSizes.after,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-matrix-multiplication-associative'} id="matrix-multiplication-associative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentDistributive,
          <Theorem key={'thm-matrix-multiplication-distributive'} id="matrix-multiplication-distributive" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentScalars,
          <Theorem key={'thm-scalars-through-product'} id="scalars-through-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-identity-matrix-neutral'} id="identity-matrix-neutral" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-square-matrices-multiplication'} id="square-matrices-multiplication" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentNonCommutative,
          <DiagramFrame
            key={'obj6-diagram'}
            id="matrix-product-laws"
            title="Which laws survive the product"
            source="/linear-algebra/matrix/operations"
          >
            <PropertyLawCard data={multiplicationLaws} theme="navy" variant="plate" />
          </DiagramFrame>,
          <DiagramFrameV2
            key={'obj6-diagram'}
            id="matrix-product-order"
            title="AB and BA are not the same object"
            source="/linear-algebra/matrix/operations"
          >
            <MatrixOperation data={matrixProductOrder} theme="navy" variant="pair" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-rows-and-columns-of-product'} id="rows-and-columns-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentZero,
          <Theorem key={'thm-zero-row-or-column-of-product'} id="zero-row-or-column-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentOuter,
          <DiagramFrame
            key={'obj7-diagram'}
            id="product-interpretations"
            title="Four ways to read the same product"
            source="/linear-algebra/matrix/operations"
          >
            <ObjectTypeProfile data={productInterpretations} theme="navy" variant="stack" />
          </DiagramFrame>,
          `The two vector readings are worth holding together, because between them they explain the rank bound. Every column of $AB$ is a combination of the columns of $A$, so the column space of the product sits inside that of $A$; every row is a combination of the rows of $B$, so the row space sits inside that of $B$. Rank is the dimension of either, so $\\operatorname{rank}(AB)$ cannot exceed the smaller of the two — which is the inequality stated without proof on the [rank](!/linear-algebra/matrix/rank) page.`,
                  <div key={'unit-rowPicture'} dangerouslySetInnerHTML={{ __html: demoUnits.rowPicture }} />,
          `The outer-product form below is the third reading of the same product, assembling it from whole columns and rows at once rather than one at a time.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-transpose-properties'} id="transpose-of-sum-and-scalar-multiple" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentProperties,
          <Theorem key={'thm-transpose-of-product'} id="transpose-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfter,
                  <div key={'unit-transpose'} dangerouslySetInnerHTML={{ __html: demoUnits.transpose }} />,
          `Because the diagonal is fixed, a matrix equal to its own transpose is exactly one that is symmetric about that line.`,
          <DiagramFrameV2
            key={'obj8-diagram'}
            id="transpose-strip"
            title="The transpose, rows into columns"
            source="/linear-algebra/matrix/operations"
          >
            <MatrixOperation data={transposeStrip} theme="navy" variant="strip" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-powers-commute'} id="powers-commute" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentNegative,
          <div key={'unit-powerSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.powerSquare }} />,
          `Associativity is what lets the chain be collapsed in any grouping and still give the same A⁴.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to compute powers of a matrix](!/linear-algebra/matrix/methods/matrix-powers) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-row-operation-elementary-matrix'} id="row-operation-elementary-matrix" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-elementary-matrices-invertible'} id="elementary-matrices-invertible" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentInverses,
          <Theorem key={'thm-invertible-iff-product-of-elementary'} id="invertible-iff-product-of-elementary" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentPunchline,
          <DiagramFrame
            key={'taxonomy-elementary-matrix-types'}
            id="elementary-matrix-types"
            title="Elementary Matrices"
            source="/linear-algebra/matrix/operations"
            related={false}
          >
            <Taxonomy data={tx_elementaryMatrixTypes} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-operations-matrix-decompositions-matrix'}
            id="operations-matrix-decompositions-matrix"
            title="Matrix Decompositions"
            source="/linear-algebra/matrix/operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'obj13-matrix-operation'}
            id="outer-product-strip"
            title="The outer product as a matrix product"
            source="/linear-algebra/matrix/operations"
            before={"The example of this section: a column times a row."}
          >
            <div style={{ overflowX: 'auto' }}>
              <MatrixOperation data={outerProductStrip} theme="navy" variant="strip" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-operations-dimension-summary-matrix'}
            id="operations-dimension-summary-matrix"
            title="Dimension Summary"
            source="/linear-algebra/matrix/operations"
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
            id="matrix-operation-formula-summary"
            title="Matrix operation formulas"
            source="/linear-algebra/matrix/operations"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrame
            key={'obj14-mistakes'}
            id="matrix-operation-pitfalls"
            title="Common pitfalls with matrix operations"
            source="/linear-algebra/matrix/operations"
            after={sectionsContent.obj14.after}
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
        title:`Matrix Operations FAQ`,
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
    // {
    //     id:'13',
    //     title:sectionsContent.obj13.title,
    //     link:sectionsContent.obj13.link,
    //     content:[
    //       sectionsContent.obj13.content,
    //     ]
    // },
    // {
    //     id:'14',
    //     title:sectionsContent.obj14.title,
    //     link:sectionsContent.obj14.link,
    //     content:[
    //       sectionsContent.obj14.content,
    //     ]
    // },
    // {
    //     id:'15',
    //     title:sectionsContent.obj15.title,
    //     link:sectionsContent.obj15.link,
    //     content:[
    //       sectionsContent.obj15.content,
    //     ]
    // },

]

  // Facts section goes right before the FAQ, in the side menu too.
  const pageSections = withFactsSection(withRulesSection(withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS), pageRules), pageFacts)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Matrices</h1>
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