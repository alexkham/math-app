


// // // tables-optimized: v4 | 2026-05-20 | 4 tables (obj5 comparison, obj8 aggregation, obj9 aggregation, obj10 summary capstone)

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
// //   'matrix rank',
// //   'rank of a matrix',
// //   'how to find matrix rank',
// //   'column rank row rank',
// //   'rank nullity theorem',
// //   'full rank matrix',
// //   'rank deficient matrix',
// //   'rank and linear systems',
// //   'rank row reduction',
// //   'matrix rank properties',
// //   'four fundamental subspaces',
// //   'rank and invertibility',
// //   'Sylvester rank inequality',
// //   'rank special matrices',
// //   'column space dimension'
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj5 — comparison/decision: three outcomes of Ax = b
// //   const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Outcome</th>
// //       <th style="${tableHeaders.comparison}">Rank condition</th>
// //       <th style="${tableHeaders.comparison}">Number of solutions</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inconsistent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; rank([A | b])</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 (no solution)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unique solution</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = rank([A | b]) = n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly 1</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Infinite solutions</td>
// //       <td style="padding: 12px 15px; color: #34495e;">rank(A) = rank([A | b]) &lt; n; &nbsp;n − rank(A) free variables</td>
// //       <td style="padding: 12px 15px; color: #34495e;">∞ (parametrized family)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj8 — aggregation: rank of special matrices
// //   const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Matrix</th>
// //       <th style="${tableHeaders.aggregation}">Structure</th>
// //       <th style="${tableHeaders.aggregation}">Rank</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity Iₙ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are the standard basis of ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (full rank)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> diag(d₁,…,dₙ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero entries only on the main diagonal</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank-1 outer product</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = uvᵀ with u, v nonzero</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric positive definite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xᵀAx &gt; 0 for every nonzero x</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (full rank)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nilpotent (n &gt; 1)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵏ = O for some k ≥ 1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly less than n</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Gram matrix AᵀA</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A is any m × n matrix</td>
// //       <td style="padding: 12px 15px; color: #34495e;">rank(A)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj9 — aggregation: four fundamental subspaces
// //   const obj9Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Subspace</th>
// //       <th style="${tableHeaders.aggregation}">Lives in</th>
// //       <th style="${tableHeaders.aggregation}">Description</th>
// //       <th style="${tableHeaders.aggregation}">Dimension</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column space of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the columns of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row space of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the rows of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space of A</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{x : Ax = 0}; <a href="/linear-algebra/orthogonality" style="${linkStyle}">orthogonal</a> complement of the row space</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n − rank(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Left null space of A</td>
// //       <td style="padding: 12px 15px; color: #34495e;">ℝᵐ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">{y : Aᵀy = 0}; orthogonal complement of the column space</td>
// //       <td style="padding: 12px 15px; color: #34495e;">m − rank(A)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj10 — summary capstone: what rank governs
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Aspect of A</th>
// //       <th style="${tableHeaders.summary}">What rank(A) = r determines</th>
// //       <th style="${tableHeaders.summary}">Reference</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Effective dimensionality</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r truly independent rows (= r independent columns); min(m, n) − r redundant directions</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column rank = row rank</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column &amp; row space dimension</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim(col(A)) = dim(row(A)) = r</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">four fundamental subspaces</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space dimension</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) = n − r</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank-nullity theorem</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solvability of Ax = b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">consistent iff rank(A) = rank([A | b]); unique iff r = n; infinite iff r &lt; n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three outcomes</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/inverse" style="${linkStyle}">Invertibility</a> (square A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A invertible iff r = n; equivalently <a href="/linear-algebra/determinants" style="${linkStyle}">det</a>(A) ≠ 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">full rank condition</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/transformations" style="${linkStyle}">Linear transformation</a> T(x) = Ax</td>
// //       <td style="padding: 12px 15px; color: #34495e;">dim(image(T)) = r; dim(kernel(T)) = n − r</td>
// //       <td style="padding: 12px 15px; color: #34495e;">dimension theorem</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `What Rank Measures`,
// // //     content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

// // // $$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$

// // // When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

// // // A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Column Rank and Row Rank`,
// // //     content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

// // // The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

// // // A fundamental theorem states that these two numbers are always equal:

// // // $$\\text{column rank of } A = \\text{row rank of } A$$

// // // This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.

// // // The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The proof goes through row reduction: elementary row operations do not change the row space, and in [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form), the number of nonzero rows (row rank) equals the number of pivot columns (column rank). Since row operations preserve both counts, the equality holds for the original matrix.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Computing Rank via Row Reduction`,
// // //     content: `The standard method for finding the rank of a matrix is to reduce it to row echelon form and count the pivot positions.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // // Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // // Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // // Subtract $3$ times row $4$ from row $3$:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // // Swap rows $3$ and $4$ to place the pivot:

// // // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$

// // // There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Rank and Dimension`,
// // //     content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

// // // Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

// // // Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, because the column space is all of $\\mathbb{R}^m$.

// // // When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Rank and Linear Systems`,
// // //     content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by comparing the rank of the coefficient matrix $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

// // // A solution exists if and only if $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$. This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

// // // When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

// // // The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

// // // There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `The Rank-Nullity Theorem`,
// // //     content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

// // // $$\\text{rank}(A) + \\text{nullity}(A) = n$$

// // // The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. Every column does exactly one of these things.

// // // For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

// // // For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

// // // The rank-nullity theorem is sometimes called the dimension theorem for linear maps. If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Properties of Rank`,
// // //     content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

// // // The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

// // // Transposition preserves rank: $\\text{rank}(A^T) = \\text{rank}(A)$. This is a restatement of the equality of row rank and column rank.

// // // The rank of a product can only decrease:

// // // $$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$

// // // Multiplying by a matrix can collapse dimensions but cannot create new independent directions. There is also a lower bound due to Sylvester's inequality:

// // // $$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$

// // // for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

// // // The rank of a sum satisfies $\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$. Equality holds when the column spaces of $A$ and $B$ are disjoint (intersect only at $\\mathbf{0}$).

// // // Multiplying by an invertible matrix preserves rank exactly: if $P$ and $Q$ are invertible, then $\\text{rank}(PAQ) = \\text{rank}(A)$. This is because invertible matrices neither collapse nor create dimensions.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Rank of Special Matrices`,
// // //     content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

// // // The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank by definition.

// // // A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

// // // A rank-$1$ matrix has the form $A = \\mathbf{u}\\mathbf{v}^T$, an outer product of two nonzero vectors. Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

// // // A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

// // // The rank of $A^T A$ equals the rank of $A$. This follows from the fact that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Rank and the Four Fundamental Subspaces`,
// // //     content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and the rank governs all of their dimensions.

// // // The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

// // // These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements. In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements: every vector in $\\mathbb{R}^n$ can be uniquely decomposed into a row-space component and a null-space component, and the two are perpendicular. In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

// // // The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `What Rank Governs`,
// // //     content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // formulas-injected: v1 | 2026-06-16 | 8 callouts (obj1 rank_bounds direct, obj7 rank_of_transpose inline-promote + rank_product_inequality direct + sylvester_rank_inequality direct + rank_sum_inequality inline-promote + rank_invariance_invertible inline-promote, obj8 gram_rank_identity prose-insert + rank_one_outer_product inline-promote)

// // const sectionsContent = {
// //   obj1: {
// //     title: `What Rank Measures`,
// //     content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

// // @academic[formula_callout:rank_bounds|Rank Bounds|$$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_bounds]@

// // When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

// // A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Column Rank and Row Rank`,
// //     content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

// // The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

// // A fundamental theorem states that these two numbers are always equal:

// // $$\\text{column rank of } A = \\text{row rank of } A$$

// // This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.

// // The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The proof goes through row reduction: elementary row operations do not change the row space, and in [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form), the number of nonzero rows (row rank) equals the number of pivot columns (column rank). Since row operations preserve both counts, the equality holds for the original matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Computing Rank via Row Reduction`,
// //     content: `The standard method for finding the rank of a matrix is to reduce it to row echelon form and count the pivot positions.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // Subtract $3$ times row $4$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // Swap rows $3$ and $4$ to place the pivot:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$

// // There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Rank and Dimension`,
// //     content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

// // Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

// // Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, because the column space is all of $\\mathbb{R}^m$.

// // When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Rank and Linear Systems`,
// //     content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by comparing the rank of the coefficient matrix $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

// // A solution exists if and only if $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$. This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

// // When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

// // The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

// // There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Rank-Nullity Theorem`,
// //     content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

// // $$\\text{rank}(A) + \\text{nullity}(A) = n$$

// // The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. Every column does exactly one of these things.

// // For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

// // For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

// // The rank-nullity theorem is sometimes called the dimension theorem for linear maps. If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Properties of Rank`,
// //     content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

// // The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

// // Transposition preserves rank:

// // @academic[formula_callout:rank_of_transpose|Rank of Transpose|$$\\text{rank}(A^T) = \\text{rank}(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_of_transpose]@

// // This is a restatement of the equality of row rank and column rank.

// // The rank of a product can only decrease:

// // @academic[formula_callout:rank_product_inequality|Rank Product Inequality|$$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_product_inequality]@

// // Multiplying by a matrix can collapse dimensions but cannot create new independent directions. There is also a lower bound due to Sylvester's inequality:

// // @academic[formula_callout:sylvester_rank_inequality|Sylvester Rank Inequality|$$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#sylvester_rank_inequality]@

// // for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

// // The rank of a sum is bounded by the sum of the ranks:

// // @academic[formula_callout:rank_sum_inequality|Rank Sum Inequality|$$\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_sum_inequality]@

// // Equality holds when the column spaces of $A$ and $B$ are disjoint (intersect only at $\\mathbf{0}$).

// // Multiplying by an invertible matrix preserves rank exactly:

// // @academic[formula_callout:rank_invariance_invertible|Rank Invariance Invertible|$$\\text{rank}(PAQ) = \\text{rank}(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_invariance_invertible]@

// // for invertible $P$ and $Q$. This is because invertible matrices neither collapse nor create dimensions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Rank of Special Matrices`,
// //     content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

// // The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank by definition.

// // A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

// // A rank-$1$ matrix has the form of an outer product of two nonzero vectors:

// // @academic[formula_callout:rank_one_outer_product|Rank-One Outer Product|$$A = \\mathbf{u}\\mathbf{v}^T, \\quad \\text{rank}(A) = 1$$]@
// // @academic[formulas_link:/linear-algebra/formulas#rank_one_outer_product]@

// // Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

// // A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

// // The rank of $A^T A$ equals the rank of $A$:

// // @academic[formula_callout:gram_rank_identity|Gram Rank Identity|$$\\text{rank}(A^T A) = \\text{rank}(A)$$]@
// // @academic[formulas_link:/linear-algebra/formulas#gram_rank_identity]@

// // This follows from the fact that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Rank and the Four Fundamental Subspaces`,
// //     content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and the rank governs all of their dimensions.

// // The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

// // These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements. In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements: every vector in $\\mathbb{R}^n$ can be uniquely decomposed into a row-space component and a null-space component, and the two are perpendicular. In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

// // The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `What Rank Governs`,
// //     content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // const introContent = {
// //     id: "intro",
// //   title: `Measuring the Effective Size of a Matrix`,
// //   content: `A matrix may have many rows and columns, but some of them may carry redundant information — expressible as combinations of others. The rank strips away this redundancy and counts the number of truly independent directions the matrix uses, revealing its effective dimensionality and governing the solvability of every linear system it defines.`,
// // }



// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the rank of a matrix?",
// //     answer: "The rank of a matrix is the number of linearly independent rows, which always equals the number of linearly independent columns. It measures the effective dimensionality of the matrix and satisfies 0 ≤ rank(A) ≤ min(m, n) for an m × n matrix. A matrix with rank equal to min(m, n) is said to have full rank.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How do you find the rank of a matrix?",
// //     answer: "Reduce the matrix to row echelon form using elementary row operations and count the number of pivot positions. Each pivot corresponds to one independent row and one independent column. The number of pivots is the rank.",
// //     sectionId: "3"
// //   },
// //   obj3: {
// //     question: "What is the rank-nullity theorem?",
// //     answer: "For an m × n matrix A, the rank plus the nullity equals n, the number of columns. The rank counts the pivot columns (dimensions in the column space) and the nullity counts the free columns (dimensions in the null space). Every column contributes to exactly one of these two counts.",
// //     sectionId: "6"
// //   },
// //   obj4: {
// //     question: "How does rank determine the solutions of a linear system?",
// //     answer: "A system Ax = b has a solution if and only if rank(A) equals rank([A|b]). When solutions exist, the system has a unique solution if rank(A) equals the number of unknowns, and infinitely many solutions if the rank is less. A linear system can never have exactly two or any other finite number greater than one.",
// //     sectionId: "5"
// //   },
// //   obj5: {
// //     question: "What are the four fundamental subspaces of a matrix?",
// //     answer: "Every m × n matrix defines four subspaces: the column space and left null space in Rᵐ, and the row space and null space in Rⁿ. The rank determines all four dimensions — the column space and row space both have dimension equal to the rank, while the null space has dimension n − rank and the left null space has dimension m − rank.",
// //     sectionId: "9"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Rank of a Matrix",
// //     "description": "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/matrix/rank",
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
// //       "name": "Matrix Rank"
// //     },
// //     "teaches": [
// //       "Definition of rank and the equality of column rank and row rank",
// //       "Computing rank via row reduction and pivot counting",
// //       "Full rank, rank deficiency, and their implications",
// //       "The rank-nullity theorem and dimension counting",
// //       "Rank conditions for solvability of linear systems",
// //       "The four fundamental subspaces and their dimensions"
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
// //         "name": "Rank of a Matrix",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix/rank"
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
// //     obj8Table,
// //     obj9Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Matrix Rank: Definition & Computation | Learn Math Class",
// //       description: "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/matrix/rank",
// //       name: "Rank of a Matrix"
// //     },
// //   }
// // }
// //    }

// // export default function MatrixRankPage({seoData, sectionsContent, introContent, obj5Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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
// //           <div key={'obj8-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
// //         ]
// //     },
// //     {
// //         id:'9',
// //         title:sectionsContent.obj9.title,
// //         link:sectionsContent.obj9.link,
// //         content:[
// //           sectionsContent.obj9.content,
// //           <div key={'obj9-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
// //         ]
// //     },
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// //         ]
// //     },
// //     // {
// //     //     id:'11',
// //     //     title:sectionsContent.obj11.title,
// //     //     link:sectionsContent.obj11.link,
// //     //     content:[
// //     //       sectionsContent.obj11.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'12',
// //     //     title:sectionsContent.obj12.title,
// //     //     link:sectionsContent.obj12.link,
// //     //     content:[
// //     //       sectionsContent.obj12.content,
// //     //     ]
// //     // },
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rank of a Matrix</h1>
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



// // tables-optimized: v4 | 2026-05-20 | 4 tables (obj5 comparison, obj8 aggregation, obj9 aggregation, obj10 summary capstone)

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
//   'matrix rank',
//   'rank of a matrix',
//   'how to find matrix rank',
//   'column rank row rank',
//   'rank nullity theorem',
//   'full rank matrix',
//   'rank deficient matrix',
//   'rank and linear systems',
//   'rank row reduction',
//   'matrix rank properties',
//   'four fundamental subspaces',
//   'rank and invertibility',
//   'Sylvester rank inequality',
//   'rank special matrices',
//   'column space dimension'
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj5 — comparison/decision: three outcomes of Ax = b
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Outcome</th>
//       <th style="${tableHeaders.comparison}">Rank condition</th>
//       <th style="${tableHeaders.comparison}">Number of solutions</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inconsistent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; rank([A | b])</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 (no solution)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unique solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = rank([A | b]) = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Infinite solutions</td>
//       <td style="padding: 12px 15px; color: #34495e;">rank(A) = rank([A | b]) &lt; n; &nbsp;n − rank(A) free variables</td>
//       <td style="padding: 12px 15px; color: #34495e;">∞ (parametrized family)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: rank of special matrices
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix</th>
//       <th style="${tableHeaders.aggregation}">Structure</th>
//       <th style="${tableHeaders.aggregation}">Rank</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity Iₙ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">columns are the standard basis of ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (full rank)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> diag(d₁,…,dₙ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero entries only on the main diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of nonzero diagonal entries</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank-1 outer product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = uvᵀ with u, v nonzero</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric positive definite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xᵀAx &gt; 0 for every nonzero x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (full rank)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nilpotent (n &gt; 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵏ = O for some k ≥ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly less than n</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Gram matrix AᵀA</td>
//       <td style="padding: 12px 15px; color: #34495e;">A is any m × n matrix</td>
//       <td style="padding: 12px 15px; color: #34495e;">rank(A)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: four fundamental subspaces
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Subspace</th>
//       <th style="${tableHeaders.aggregation}">Lives in</th>
//       <th style="${tableHeaders.aggregation}">Description</th>
//       <th style="${tableHeaders.aggregation}">Dimension</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column space of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the columns of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row space of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the rows of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{x : Ax = 0}; <a href="/linear-algebra/orthogonality" style="${linkStyle}">orthogonal</a> complement of the row space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n − rank(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Left null space of A</td>
//       <td style="padding: 12px 15px; color: #34495e;">ℝᵐ</td>
//       <td style="padding: 12px 15px; color: #34495e;">{y : Aᵀy = 0}; orthogonal complement of the column space</td>
//       <td style="padding: 12px 15px; color: #34495e;">m − rank(A)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — summary capstone: what rank governs
//   // obj7 — the inequalities and identities rank obeys
//   const rankProperties = {
//     kicker: 'Matrix · rank',
//     title: 'Properties of rank',
//     tallyLabel: 'properties',
//     intro: 'Rank is constrained rather than computed by these rules — most are inequalities, not identities. That asymmetry is the point: operations can destroy independence but never create it.',
//     footnote: 'The one-directional pattern runs through every entry. Multiplication can only lose rank, addition can only be bounded above, and the sole exact identities are the ones where nothing is lost at all \u2014 transposition, scaling, and multiplication by an [invertible](!/linear-algebra/matrix/inverse) matrix.',
//     laws: [
//       {
//         name: 'Rank bounds',
//         anchor: '#1',
//         statement: '$0 \\leq \\operatorname{rank}(A) \\leq \\min(m, n)$',
//         verdict: 'holds',
//         requires: '$A$ is $m \\times n$',
//         note: 'Rank cannot exceed either dimension, because it counts independent rows and independent columns simultaneously and those counts agree. A matrix reaching this bound has full rank; anything less is rank-deficient, meaning some row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.',
//       },
//       {
//         name: 'Zero matrix',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(A) = 0 \\iff A = O$',
//         verdict: 'holds',
//         note: 'The only matrix of rank zero. Any nonzero entry gives at least one independent row, so rank zero and the zero matrix are the same condition stated two ways.',
//       },
//       {
//         name: 'Scalar multiple',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(cA) = \\operatorname{rank}(A)$',
//         verdict: 'conditional',
//         holdsWhen: '$c \\neq 0$',
//         note: 'Scaling neither creates nor destroys independence. At $c = 0$ the statement collapses \u2014 every rank drops to zero at once \u2014 which is why the condition is not decoration.',
//       },
//       {
//         name: 'Transpose invariance',
//         anchor: '#2',
//         statement: '$\\operatorname{rank}(A^{\\mathsf{T}}) = \\operatorname{rank}(A)$',
//         verdict: 'holds',
//         requires: 'any $A$',
//         note: 'A restatement of row rank equalling column rank. It is the reason rank can be defined without saying which of the two is meant, and why a wide matrix and its tall transpose describe the same amount of structure.',
//       },
//       {
//         name: 'Rank of a product',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(AB) \\leq \\min\\bigl(\\operatorname{rank}(A), \\operatorname{rank}(B)\\bigr)$',
//         verdict: 'conditional',
//         verdictLabel: 'Upper bound only',
//         holdsWhen: 'product defined',
//         note: 'Multiplication can collapse directions but never create independent ones \u2014 the image of $AB$ sits inside the image of $A$, and its rank is capped by whatever $B$ passes through first. Equality is common but not guaranteed, so this bounds rather than determines.',
//         witness: {
//           label: 'Strict inequality',
//           lines: [
//             'A = [[1, 0], [0, 0]],  B = [[0, 0], [0, 1]]',
//             'rank(A) = rank(B) = 1,  but AB = O with rank 0',
//           ],
//         },
//       },
//       {
//         name: 'Sylvester\u2019s inequality',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(A) + \\operatorname{rank}(B) - n \\leq \\operatorname{rank}(AB)$',
//         verdict: 'conditional',
//         verdictLabel: 'Lower bound',
//         holdsWhen: '$A$ is $m \\times n$ and $B$ is $n \\times p$',
//         note: 'The companion to the bound above: rank cannot drop arbitrarily far. If both factors have full rank $n$, the inequality forces $\\operatorname{rank}(AB) \\geq n$, so the product has full rank too \u2014 which is how the invertibility of a product of invertible matrices follows.',
//       },
//       {
//         name: 'Rank of a sum',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(A + B) \\leq \\operatorname{rank}(A) + \\operatorname{rank}(B)$',
//         verdict: 'conditional',
//         verdictLabel: 'Upper bound only',
//         holdsWhen: '$A, B$ same shape',
//         commonError: 'reading it as an equality \u2014 the sum can have lower rank than either factor',
//         note: 'Adding matrices cannot produce more independent directions than the two contribute between them, but it can produce fewer. Unlike the determinant, which has no sum rule at all, rank has a bound \u2014 just not an identity.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'A = I\u2082,  B = \u2212I\u2082,  both rank 2',
//             'A + B = O with rank 0, far below either',
//           ],
//         },
//       },
//       {
//         name: 'Multiplication by an invertible matrix',
//         anchor: '#7',
//         statement: '$\\operatorname{rank}(PAQ) = \\operatorname{rank}(A)$',
//         verdict: 'conditional',
//         holdsWhen: '$P$ and $Q$ [invertible](!/linear-algebra/matrix/inverse)',
//         note: 'An invertible matrix loses nothing, so it cannot change the rank of what it multiplies. This is why [row reduction](#3) computes rank correctly \u2014 every elementary operation is multiplication by an invertible matrix, and the echelon form has the same rank as the original.',
//       },
//     ],
//   }


//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Aspect of A</th>
//       <th style="${tableHeaders.summary}">What rank(A) = r determines</th>
//       <th style="${tableHeaders.summary}">Reference</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Effective dimensionality</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r truly independent rows (= r independent columns); min(m, n) − r redundant directions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column rank = row rank</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column &amp; row space dimension</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim(col(A)) = dim(row(A)) = r</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">four fundamental subspaces</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space dimension</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) = n − r</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank-nullity theorem</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solvability of Ax = b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">consistent iff rank(A) = rank([A | b]); unique iff r = n; infinite iff r &lt; n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three outcomes</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/inverse" style="${linkStyle}">Invertibility</a> (square A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A invertible iff r = n; equivalently <a href="/linear-algebra/determinants" style="${linkStyle}">det</a>(A) ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">full rank condition</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/transformations" style="${linkStyle}">Linear transformation</a> T(x) = Ax</td>
//       <td style="padding: 12px 15px; color: #34495e;">dim(image(T)) = r; dim(kernel(T)) = n − r</td>
//       <td style="padding: 12px 15px; color: #34495e;">dimension theorem</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `What Rank Measures`,
// //     content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

// // $$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$

// // When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

// // A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Column Rank and Row Rank`,
// //     content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

// // The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

// // A fundamental theorem states that these two numbers are always equal:

// // $$\\text{column rank of } A = \\text{row rank of } A$$

// // This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.

// // The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The proof goes through row reduction: elementary row operations do not change the row space, and in [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form), the number of nonzero rows (row rank) equals the number of pivot columns (column rank). Since row operations preserve both counts, the equality holds for the original matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Computing Rank via Row Reduction`,
// //     content: `The standard method for finding the rank of a matrix is to reduce it to row echelon form and count the pivot positions.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// // Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // Subtract $3$ times row $4$ from row $3$:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// // Swap rows $3$ and $4$ to place the pivot:

// // $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$

// // There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Rank and Dimension`,
// //     content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

// // Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

// // Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, because the column space is all of $\\mathbb{R}^m$.

// // When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Rank and Linear Systems`,
// //     content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by comparing the rank of the coefficient matrix $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

// // A solution exists if and only if $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$. This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

// // When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

// // The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

// // There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Rank-Nullity Theorem`,
// //     content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

// // $$\\text{rank}(A) + \\text{nullity}(A) = n$$

// // The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. Every column does exactly one of these things.

// // For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

// // For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

// // The rank-nullity theorem is sometimes called the dimension theorem for linear maps. If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Properties of Rank`,
// //     content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

// // The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

// // Transposition preserves rank: $\\text{rank}(A^T) = \\text{rank}(A)$. This is a restatement of the equality of row rank and column rank.

// // The rank of a product can only decrease:

// // $$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$

// // Multiplying by a matrix can collapse dimensions but cannot create new independent directions. There is also a lower bound due to Sylvester's inequality:

// // $$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$

// // for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

// // The rank of a sum satisfies $\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$. Equality holds when the column spaces of $A$ and $B$ are disjoint (intersect only at $\\mathbf{0}$).

// // Multiplying by an invertible matrix preserves rank exactly: if $P$ and $Q$ are invertible, then $\\text{rank}(PAQ) = \\text{rank}(A)$. This is because invertible matrices neither collapse nor create dimensions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Rank of Special Matrices`,
// //     content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

// // The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank by definition.

// // A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

// // A rank-$1$ matrix has the form $A = \\mathbf{u}\\mathbf{v}^T$, an outer product of two nonzero vectors. Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

// // A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

// // The rank of $A^T A$ equals the rank of $A$. This follows from the fact that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Rank and the Four Fundamental Subspaces`,
// //     content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and the rank governs all of their dimensions.

// // The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

// // These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements. In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements: every vector in $\\mathbb{R}^n$ can be uniquely decomposed into a row-space component and a null-space component, and the two are perpendicular. In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

// // The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `What Rank Governs`,
// //     content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // formulas-injected: v1 | 2026-06-16 | 8 callouts (obj1 rank_bounds direct, obj7 rank_of_transpose inline-promote + rank_product_inequality direct + sylvester_rank_inequality direct + rank_sum_inequality inline-promote + rank_invariance_invertible inline-promote, obj8 gram_rank_identity prose-insert + rank_one_outer_product inline-promote)

// const sectionsContent = {
//   obj1: {
//     title: `What Rank Measures`,
//     content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

// @academic[formula_callout:rank_bounds|Rank Bounds|$$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_bounds]@

// When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

// A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Column Rank and Row Rank`,
//     content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

// The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

// A fundamental theorem states that these two numbers are always equal:

// $$\\text{column rank of } A = \\text{row rank of } A$$

// This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.

// The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The proof goes through row reduction: elementary row operations do not change the row space, and in [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form), the number of nonzero rows (row rank) equals the number of pivot columns (column rank). Since row operations preserve both counts, the equality holds for the original matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Computing Rank via Row Reduction`,
//     content: `The standard method for finding the rank of a matrix is to reduce it to row echelon form and count the pivot positions.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// Subtract $3$ times row $4$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// Swap rows $3$ and $4$ to place the pivot:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$

// There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Rank and Dimension`,
//     content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

// Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

// Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, because the column space is all of $\\mathbb{R}^m$.

// When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Rank and Linear Systems`,
//     content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by comparing the rank of the coefficient matrix $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

// A solution exists if and only if $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$. This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

// When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

// The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

// There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Rank-Nullity Theorem`,
//     content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

// $$\\text{rank}(A) + \\text{nullity}(A) = n$$

// The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. Every column does exactly one of these things.

// For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

// For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

// The rank-nullity theorem is sometimes called the dimension theorem for linear maps. If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Properties of Rank`,
//     content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

// The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

// Transposition preserves rank:

// @academic[formula_callout:rank_of_transpose|Rank of Transpose|$$\\text{rank}(A^T) = \\text{rank}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_of_transpose]@

// This is a restatement of the equality of row rank and column rank.

// The rank of a product can only decrease:

// @academic[formula_callout:rank_product_inequality|Rank Product Inequality|$$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_product_inequality]@

// Multiplying by a matrix can collapse dimensions but cannot create new independent directions. There is also a lower bound due to Sylvester's inequality:

// @academic[formula_callout:sylvester_rank_inequality|Sylvester Rank Inequality|$$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$]@
// @academic[formulas_link:/linear-algebra/formulas#sylvester_rank_inequality]@

// for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

// The rank of a sum is bounded by the sum of the ranks:

// @academic[formula_callout:rank_sum_inequality|Rank Sum Inequality|$$\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_sum_inequality]@

// Equality holds when the column spaces of $A$ and $B$ are disjoint (intersect only at $\\mathbf{0}$).

// Multiplying by an invertible matrix preserves rank exactly:

// @academic[formula_callout:rank_invariance_invertible|Rank Invariance Invertible|$$\\text{rank}(PAQ) = \\text{rank}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_invariance_invertible]@

// for invertible $P$ and $Q$. This is because invertible matrices neither collapse nor create dimensions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Rank of Special Matrices`,
//     content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

// The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank by definition.

// A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

// A rank-$1$ matrix has the form of an outer product of two nonzero vectors:

// @academic[formula_callout:rank_one_outer_product|Rank-One Outer Product|$$A = \\mathbf{u}\\mathbf{v}^T, \\quad \\text{rank}(A) = 1$$]@
// @academic[formulas_link:/linear-algebra/formulas#rank_one_outer_product]@

// Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

// A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

// The rank of $A^T A$ equals the rank of $A$:

// @academic[formula_callout:gram_rank_identity|Gram Rank Identity|$$\\text{rank}(A^T A) = \\text{rank}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#gram_rank_identity]@

// This follows from the fact that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Rank and the Four Fundamental Subspaces`,
//     content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and the rank governs all of their dimensions.

// The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

// These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements. In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements: every vector in $\\mathbb{R}^n$ can be uniquely decomposed into a row-space component and a null-space component, and the two are perpendicular. In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

// The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `What Rank Governs`,
//     content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//     id: "intro",
//   title: `Measuring the Effective Size of a Matrix`,
//   content: `A matrix may have many rows and columns, but some of them may carry redundant information — expressible as combinations of others. The rank strips away this redundancy and counts the number of truly independent directions the matrix uses, revealing its effective dimensionality and governing the solvability of every linear system it defines.`,
// }



// const faqQuestions = {
//   obj1: {
//     question: "What is the rank of a matrix?",
//     answer: "The rank of a matrix is the number of linearly independent rows, which always equals the number of linearly independent columns. It measures the effective dimensionality of the matrix and satisfies 0 ≤ rank(A) ≤ min(m, n) for an m × n matrix. A matrix with rank equal to min(m, n) is said to have full rank.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you find the rank of a matrix?",
//     answer: "Reduce the matrix to row echelon form using elementary row operations and count the number of pivot positions. Each pivot corresponds to one independent row and one independent column. The number of pivots is the rank.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "What is the rank-nullity theorem?",
//     answer: "For an m × n matrix A, the rank plus the nullity equals n, the number of columns. The rank counts the pivot columns (dimensions in the column space) and the nullity counts the free columns (dimensions in the null space). Every column contributes to exactly one of these two counts.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "How does rank determine the solutions of a linear system?",
//     answer: "A system Ax = b has a solution if and only if rank(A) equals rank([A|b]). When solutions exist, the system has a unique solution if rank(A) equals the number of unknowns, and infinitely many solutions if the rank is less. A linear system can never have exactly two or any other finite number greater than one.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "What are the four fundamental subspaces of a matrix?",
//     answer: "Every m × n matrix defines four subspaces: the column space and left null space in Rᵐ, and the row space and null space in Rⁿ. The rank determines all four dimensions — the column space and row space both have dimension equal to the rank, while the null space has dimension n − rank and the left null space has dimension m − rank.",
//     sectionId: "9"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Rank of a Matrix",
//     "description": "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix/rank",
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
//       "name": "Matrix Rank"
//     },
//     "teaches": [
//       "Definition of rank and the equality of column rank and row rank",
//       "Computing rank via row reduction and pivot counting",
//       "Full rank, rank deficiency, and their implications",
//       "The rank-nullity theorem and dimension counting",
//       "Rank conditions for solvability of linear systems",
//       "The four fundamental subspaces and their dimensions"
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
//         "name": "Rank of a Matrix",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix/rank"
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
//     obj8Table,
//     obj9Table,
//     summaryTable,
//       rankProperties,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Matrix Rank: Definition & Computation | Learn Math Class",
//       description: "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix/rank",
//       name: "Rank of a Matrix"
//     },
//   }
// }
//    }

// export default function MatrixRankPage({seoData, sectionsContent, introContent, obj5Table, obj8Table, obj9Table, summaryTable, rankProperties, faqQuestions, schemas}) {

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
//           <DiagramFrame
//             key={'obj7-diagram'}
//             id="rank-properties"
//             title="Properties of rank"
//             source="/linear-algebra/matrix/rank"
//           >
//             <PropertyLawCard data={rankProperties} theme="navy" />
//           </DiagramFrame>,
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
//           <div key={'obj9-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
//         ]
//     },
//     // {
//     //     id:'11',
//     //     title:sectionsContent.obj11.title,
//     //     link:sectionsContent.obj11.link,
//     //     content:[
//     //       sectionsContent.obj11.content,
//     //     ]
//     // },
//     // {
//     //     id:'12',
//     //     title:sectionsContent.obj12.title,
//     //     link:sectionsContent.obj12.link,
//     //     content:[
//     //       sectionsContent.obj12.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rank of a Matrix</h1>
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



// tables-optimized: v4 | 2026-05-20 | 4 tables (obj5 comparison, obj8 aggregation, obj9 aggregation, obj10 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import ColumnCombination from '@/app/components/page-components/rules/pictures/ColumnCombination'
import EchelonRows from '@/app/components/page-components/rules/pictures/EchelonRows'
import RankByPivots from '@/app/components/page-components/rules/pictures/RankByPivots'
import PivotFreeColumns from '@/app/components/page-components/rules/pictures/PivotFreeColumns'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import rankDiagrams from '@/app/components/linear-algebra copy/matrix/rankDiagrams'
import subspacesDiagrams from '@/app/components/linear-algebra copy/matrix/subspacesDiagrams'
import kernelImageDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/kernel-image/kernelImageDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laMatrixNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-matrix'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The rank of a matrix counts its independent rows or columns. The page explains what rank measures, column rank versus row rank, computing rank by row reduction, rank and the solvability of linear systems, the rank-nullity theorem, the properties of rank, the rank of special matrices and the four fundamental subspaces.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="16.0" y="10.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="25.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="34.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="43.0" y="10.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="25.0" y="19.0" width="9.0" height="9.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="34.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="43.0" y="19.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="16.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="25.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="34.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="43.0" y="28.0" width="9.0" height="9.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><text x="20.5" y="34.5" font-family="Georgia,serif" font-size="5.5" fill="#9DB8D6" text-anchor="middle">0</text><text x="29.5" y="34.5" font-family="Georgia,serif" font-size="5.5" fill="#9DB8D6" text-anchor="middle">0</text><text x="38.5" y="34.5" font-family="Georgia,serif" font-size="5.5" fill="#9DB8D6" text-anchor="middle">0</text><text x="47.5" y="34.5" font-family="Georgia,serif" font-size="5.5" fill="#9DB8D6" text-anchor="middle">0</text><text x="40" y="56" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">rank A = 2</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">independent rows</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Rank and Linear Systems"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Outcome","features":[{"id":"c1","name":"Rank condition","type":"text"},{"id":"c2","name":"Number of solutions","type":"text"}],"items":[{"id":"r1","name":"Inconsistent","values":{"c1":"rank(A) < rank([A | b])","c2":"0 (no solution)"}},{"id":"r2","name":"Unique solution","values":{"c1":"rank(A) = rank([A | b]) = n","c2":"exactly 1"}},{"id":"r3","name":"Infinite solutions","values":{"c1":"rank(A) = rank([A | b]) < n; n − rank(A) free variables","c2":"∞ (parametrized family)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("What Rank Governs"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect of A","features":[{"id":"c1","name":"What rank(A) = r determines","type":"text"},{"id":"c2","name":"Reference","type":"text"}],"items":[{"id":"r1","name":"Effective dimensionality","values":{"c1":"r truly independent rows (= r independent columns); min(m, n) − r redundant directions","c2":"column rank = row rank"}},{"id":"r2","name":"Column & row space dimension","values":{"c1":"dim(col(A)) = dim(row(A)) = r","c2":"four fundamental subspaces"}},{"id":"r3","name":"Null space dimension","values":{"c1":"nullity(A) = n − r","c2":"rank-nullity theorem"}},{"id":"r4","name":"Solvability of Ax = b","values":{"c1":"consistent iff rank(A) = rank([A | b]); unique iff r = n; infinite iff r < n","c2":"three outcomes"}},{"id":"r5","name":"[Invertibility](!/linear-algebra/matrix/inverse) (square A)","values":{"c1":"A invertible iff r = n; equivalently [det](!/linear-algebra/determinants)(A) ≠ 0","c2":"full rank condition"}},{"id":"r6","name":"[Linear transformation](!/linear-algebra/transformations) T(x) = Ax","values":{"c1":"dim(image(T)) = r; dim(kernel(T)) = n − r","c2":"dimension theorem"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Rank and the Four Fundamental Subspaces"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Subspace","features":[{"id":"c1","name":"Lives in","type":"text"},{"id":"c2","name":"Description","type":"text"},{"id":"c3","name":"Dimension","type":"text"}],"items":[{"id":"r1","name":"Column space of A","values":{"c1":"ℝᵐ","c2":"span of the columns of A","c3":"rank(A)"}},{"id":"r2","name":"Row space of A","values":{"c1":"ℝⁿ","c2":"span of the rows of A","c3":"rank(A)"}},{"id":"r3","name":"Null space of A","values":{"c1":"ℝⁿ","c2":"{x : Ax = 0}; [orthogonal](!/linear-algebra/orthogonality) complement of the row space","c3":"n − rank(A)"}},{"id":"r4","name":"Left null space of A","values":{"c1":"ℝᵐ","c2":"{y : Aᵀy = 0}; orthogonal complement of the column space","c3":"m − rank(A)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite", here: "#3" },
    ] },
    { title: "More matrix methods", items: [
      { skill: "Find an inverse by Gauss-Jordan elimination", href: "/linear-algebra/matrix/methods/inverse-gauss-jordan", desc: "Row reduce $[A \\mid I]$ until the left half is $I$; the right half is then $A^{-1}$.", level: "composite" },
      { skill: "Find the trace of a matrix", href: "/linear-algebra/matrix/methods/trace", desc: "Add the diagonal entries; use linearity and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ to skip products.", level: "composite" },
      { skill: "Identify the type of a matrix", href: "/linear-algebra/matrix/methods/identify-matrix-type", desc: "Check the shape, the zero pattern, the transpose and a few products to name the type.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Reduce a matrix to row echelon form", href: "/linear-algebra/linear-systems/methods/row-echelon-form", desc: "Build the staircase: find each pivot, clear below it, move down and right, zero rows last.", level: "composite" },
      { skill: "Tell how many solutions a system has", href: "/linear-algebra/linear-systems/methods/solvability-check", desc: "One, none or infinitely many: reduce, look for a contradictory row, count the pivots.", level: "composite" },
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/matrix/rank')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/rank')

const keyWords = [
  'matrix rank',
  'rank of a matrix',
  'how to find matrix rank',
  'column rank row rank',
  'rank nullity theorem',
  'full rank matrix',
  'rank deficient matrix',
  'rank and linear systems',
  'rank row reduction',
  'matrix rank properties',
  'four fundamental subspaces',
  'rank and invertibility',
  'Sylvester rank inequality',
  'rank special matrices',
  'column space dimension'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj5 — comparison/decision: three outcomes of Ax = b
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Outcome</th>
      <th style="${tableHeaders.comparison}">Rank condition</th>
      <th style="${tableHeaders.comparison}">Number of solutions</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inconsistent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) &lt; rank([A | b])</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 (no solution)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unique solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A) = rank([A | b]) = n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Infinite solutions</td>
      <td style="padding: 12px 15px; color: #34495e;">rank(A) = rank([A | b]) &lt; n; &nbsp;n − rank(A) free variables</td>
      <td style="padding: 12px 15px; color: #34495e;">∞ (parametrized family)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: rank of special matrices
  // obj8 — types whose structure fixes the rank without any reduction
  const specialRanks = {
    kicker: 'Matrix \u00B7 rank',
    title: 'Ranks readable from structure',
    tallyLabel: 'types',
    intro: 'For these types the rank follows from the defining condition, so no reduction is needed. Grouped by whether the structure pins the rank exactly or only bounds it.',
    footnote: 'What the reducible cases have in common is a definition that already says how many independent directions there are. A [rank-one outer product](!/linear-algebra/decompositions/svd) has one because every column is a multiple of $\\mathbf{u}$; a diagonal matrix has as many as it has nonzero entries. Where the definition is silent about independence \u2014 as with nilpotence \u2014 only a bound survives.',
    slots: [
      { key: 'rank',   label: 'rank' },
      { key: 'why',    label: 'why' },
      { key: 'nullity',label: 'nullity' },
    ],
    groups: [
      {
        heading: 'Full rank, guaranteed',
        types: [
          {
            name: 'Identity',
            anchor: '#8',
            shape: 'identity',
            condition: '$I_n$',
            properties: {
              rank: '$n$',
              why: 'columns are the standard basis',
              nullity: '$0$',
            },
            note: 'The columns are independent by construction. Trivially the maximum, and the case every other row is measured against.',
          },
          {
            name: 'Symmetric positive definite',
            anchor: '#8',
            shape: 'symmetric',
            condition: '$\\mathbf{x}^{\\mathsf{T}}A\\mathbf{x} > 0$ for $\\mathbf{x} \\neq \\mathbf{0}$',
            properties: {
              rank: '$n$',
              why: 'no nonzero vector maps to zero',
              nullity: '$0$',
            },
            note: 'If $A\\mathbf{x} = \\mathbf{0}$ then $\\mathbf{x}^{\\mathsf{T}}A\\mathbf{x} = 0$, which the condition forbids unless $\\mathbf{x} = \\mathbf{0}$. So the null space is trivial and the rank is full \u2014 an argument that never mentions rows or columns.',
          },
        ],
      },
      {
        heading: 'Rank fixed by a count',
        types: [
          {
            name: 'Diagonal',
            anchor: '#8',
            shape: 'diagonal',
            condition: '$\\operatorname{diag}(d_1, \\ldots, d_n)$',
            properties: {
              rank: 'count of $d_i \\neq 0$',
              why: 'each nonzero entry is one pivot',
              nullity: 'count of $d_i = 0$',
            },
            note: 'Already in echelon form, so the pivots are the nonzero diagonal entries and no reduction happens. Rank and nullity are read off the same list.',
          },
          {
            name: 'Rank-one outer product',
            anchor: '#8',
            shape: 'dense',
            condition: '$A = \\mathbf{u}\\mathbf{v}^{\\mathsf{T}}$, both nonzero',
            properties: {
              rank: '$1$',
              why: 'every column is a multiple of $\\mathbf{u}$',
              nullity: '$n - 1$',
            },
            note: 'Column $j$ is $v_j\\mathbf{u}$, so the column space is the single line through $\\mathbf{u}$ however large the matrix is. These are the building blocks the [SVD](!/linear-algebra/decompositions/svd) sums, and truncating that sum is low-rank approximation.',
          },
        ],
      },
      {
        heading: 'Only a bound',
        types: [
          {
            name: 'Nilpotent',
            anchor: '#8',
            shape: 'strictUpper',
            condition: '$A^k = O$, $A \\neq O$',
            properties: {
              rank: '$< n$ \u2014 strictly deficient',
              why: 'a full-rank matrix has a full-rank power',
              nullity: '$\\geq 1$',
            },
            note: 'The condition forces deficiency but does not say by how much: a $3 \\times 3$ nilpotent matrix may have rank $1$ or $2$. This is the row where structure narrows the answer without determining it, and the reduction still has to be done.',
          },
        ],
      },
    ],
  }

  // obj9 — aggregation: four fundamental subspaces
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Subspace</th>
      <th style="${tableHeaders.aggregation}">Lives in</th>
      <th style="${tableHeaders.aggregation}">Description</th>
      <th style="${tableHeaders.aggregation}">Dimension</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column space of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the columns of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row space of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the rows of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank(A)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{x : Ax = 0}; <a href="/linear-algebra/orthogonality" style="${linkStyle}">orthogonal</a> complement of the row space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n − rank(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Left null space of A</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝᵐ</td>
      <td style="padding: 12px 15px; color: #34495e;">{y : Aᵀy = 0}; orthogonal complement of the column space</td>
      <td style="padding: 12px 15px; color: #34495e;">m − rank(A)</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — summary capstone: what rank governs
  // obj7 — the inequalities and identities rank obeys
  const rankProperties = {
    kicker: 'Matrix · rank',
    title: 'Properties of rank',
    tallyLabel: 'properties',
    intro: 'Rank is constrained rather than computed by these rules — most are inequalities, not identities. That asymmetry is the point: operations can destroy independence but never create it.',
    footnote: 'The one-directional pattern runs through every entry. Multiplication can only lose rank, addition can only be bounded above, and the sole exact identities are the ones where nothing is lost at all \u2014 transposition, scaling, and multiplication by an [invertible](!/linear-algebra/matrix/inverse) matrix.',
    laws: [
      {
        name: 'Rank bounds',
        anchor: '#1',
        statement: '$0 \\leq \\operatorname{rank}(A) \\leq \\min(m, n)$',
        verdict: 'holds',
        requires: '$A$ is $m \\times n$',
        note: 'Rank cannot exceed either dimension, because it counts independent rows and independent columns simultaneously and those counts agree. A matrix reaching this bound has full rank; anything less is rank-deficient, meaning some row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.',
      },
      {
        name: 'Zero matrix',
        anchor: '#7',
        statement: '$\\operatorname{rank}(A) = 0 \\iff A = O$',
        verdict: 'holds',
        note: 'The only matrix of rank zero. Any nonzero entry gives at least one independent row, so rank zero and the zero matrix are the same condition stated two ways.',
      },
      {
        name: 'Scalar multiple',
        anchor: '#7',
        statement: '$\\operatorname{rank}(cA) = \\operatorname{rank}(A)$',
        verdict: 'conditional',
        holdsWhen: '$c \\neq 0$',
        note: 'Scaling neither creates nor destroys independence. At $c = 0$ the statement collapses \u2014 every rank drops to zero at once \u2014 which is why the condition is not decoration.',
      },
      {
        name: 'Transpose invariance',
        anchor: '#2',
        statement: '$\\operatorname{rank}(A^{\\mathsf{T}}) = \\operatorname{rank}(A)$',
        verdict: 'holds',
        requires: 'any $A$',
        note: 'A restatement of row rank equalling column rank. It is the reason rank can be defined without saying which of the two is meant, and why a wide matrix and its tall transpose describe the same amount of structure.',
      },
      {
        name: 'Rank of a product',
        anchor: '#7',
        statement: '$\\operatorname{rank}(AB) \\leq \\min\\bigl(\\operatorname{rank}(A), \\operatorname{rank}(B)\\bigr)$',
        verdict: 'conditional',
        verdictLabel: 'Upper bound only',
        holdsWhen: 'product defined',
        note: 'Multiplication can collapse directions but never create independent ones \u2014 the image of $AB$ sits inside the image of $A$, and its rank is capped by whatever $B$ passes through first. Equality is common but not guaranteed, so this bounds rather than determines.',
        witness: {
          label: 'Strict inequality',
          lines: [
            'A = [[1, 0], [0, 0]],  B = [[0, 0], [0, 1]]',
            'rank(A) = rank(B) = 1,  but AB = O with rank 0',
          ],
        },
      },
      {
        name: 'Sylvester\u2019s inequality',
        anchor: '#7',
        statement: '$\\operatorname{rank}(A) + \\operatorname{rank}(B) - n \\leq \\operatorname{rank}(AB)$',
        verdict: 'conditional',
        verdictLabel: 'Lower bound',
        holdsWhen: '$A$ is $m \\times n$ and $B$ is $n \\times p$',
        note: 'The companion to the bound above: rank cannot drop arbitrarily far. If both factors have full rank $n$, the inequality forces $\\operatorname{rank}(AB) \\geq n$, so the product has full rank too \u2014 which is how the invertibility of a product of invertible matrices follows.',
      },
      {
        name: 'Rank of a sum',
        anchor: '#7',
        statement: '$\\operatorname{rank}(A + B) \\leq \\operatorname{rank}(A) + \\operatorname{rank}(B)$',
        verdict: 'conditional',
        verdictLabel: 'Upper bound only',
        holdsWhen: '$A, B$ same shape',
        commonError: 'reading it as an equality \u2014 the sum can have lower rank than either factor',
        note: 'Adding matrices cannot produce more independent directions than the two contribute between them, but it can produce fewer. Unlike the determinant, which has no sum rule at all, rank has a bound \u2014 just not an identity.',
        witness: {
          label: 'Witness',
          lines: [
            'A = I\u2082,  B = \u2212I\u2082,  both rank 2',
            'A + B = O with rank 0, far below either',
          ],
        },
      },
      {
        name: 'Multiplication by an invertible matrix',
        anchor: '#7',
        statement: '$\\operatorname{rank}(PAQ) = \\operatorname{rank}(A)$',
        verdict: 'conditional',
        holdsWhen: '$P$ and $Q$ [invertible](!/linear-algebra/matrix/inverse)',
        note: 'An invertible matrix loses nothing, so it cannot change the rank of what it multiplies. This is why [row reduction](#3) computes rank correctly \u2014 every elementary operation is multiplication by an invertible matrix, and the echelon form has the same rank as the original.',
      },
    ],
  }


  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect of A</th>
      <th style="${tableHeaders.summary}">What rank(A) = r determines</th>
      <th style="${tableHeaders.summary}">Reference</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Effective dimensionality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r truly independent rows (= r independent columns); min(m, n) − r redundant directions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">column rank = row rank</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column &amp; row space dimension</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim(col(A)) = dim(row(A)) = r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">four fundamental subspaces</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space dimension</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nullity(A) = n − r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rank-nullity theorem</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solvability of Ax = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">consistent iff rank(A) = rank([A | b]); unique iff r = n; infinite iff r &lt; n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three outcomes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/inverse" style="${linkStyle}">Invertibility</a> (square A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A invertible iff r = n; equivalently <a href="/linear-algebra/determinants" style="${linkStyle}">det</a>(A) ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">full rank condition</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/transformations" style="${linkStyle}">Linear transformation</a> T(x) = Ax</td>
      <td style="padding: 12px 15px; color: #34495e;">dim(image(T)) = r; dim(kernel(T)) = n − r</td>
      <td style="padding: 12px 15px; color: #34495e;">dimension theorem</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose preserved verbatim) ----------

// const sectionsContent = {
//   obj1: {
//     title: `What Rank Measures`,
//     content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

// $$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$

// When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

// A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Column Rank and Row Rank`,
//     content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

// The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

// A fundamental theorem states that these two numbers are always equal:

// $$\\text{column rank of } A = \\text{row rank of } A$$

// This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.

// The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The proof goes through row reduction: elementary row operations do not change the row space, and in [reduced row echelon form](!/linear-algebra/linear-systems/echelon-form), the number of nonzero rows (row rank) equals the number of pivot columns (column rank). Since row operations preserve both counts, the equality holds for the original matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Computing Rank via Row Reduction`,
//     content: `The standard method for finding the rank of a matrix is to reduce it to row echelon form and count the pivot positions.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$

// Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// Subtract $3$ times row $4$ from row $3$:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$

// Swap rows $3$ and $4$ to place the pivot:

// $$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$

// There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Rank and Dimension`,
//     content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

// Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

// Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, because the column space is all of $\\mathbb{R}^m$.

// When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Rank and Linear Systems`,
//     content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by comparing the rank of the coefficient matrix $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

// A solution exists if and only if $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$. This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

// When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

// The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

// There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Rank-Nullity Theorem`,
//     content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

// $$\\text{rank}(A) + \\text{nullity}(A) = n$$

// The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. Every column does exactly one of these things.

// For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

// For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

// The rank-nullity theorem is sometimes called the dimension theorem for linear maps. If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Properties of Rank`,
//     content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

// The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

// Transposition preserves rank: $\\text{rank}(A^T) = \\text{rank}(A)$. This is a restatement of the equality of row rank and column rank.

// The rank of a product can only decrease:

// $$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$

// Multiplying by a matrix can collapse dimensions but cannot create new independent directions. There is also a lower bound due to Sylvester's inequality:

// $$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$

// for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

// The rank of a sum satisfies $\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$. Equality holds when the column spaces of $A$ and $B$ are disjoint (intersect only at $\\mathbf{0}$).

// Multiplying by an invertible matrix preserves rank exactly: if $P$ and $Q$ are invertible, then $\\text{rank}(PAQ) = \\text{rank}(A)$. This is because invertible matrices neither collapse nor create dimensions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Rank of Special Matrices`,
//     content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

// The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank by definition.

// A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

// A rank-$1$ matrix has the form $A = \\mathbf{u}\\mathbf{v}^T$, an outer product of two nonzero vectors. Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

// A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

// The rank of $A^T A$ equals the rank of $A$. This follows from the fact that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Rank and the Four Fundamental Subspaces`,
//     content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and the rank governs all of their dimensions.

// The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

// These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements. In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements: every vector in $\\mathbb{R}^n$ can be uniquely decomposed into a row-space component and a null-space component, and the two are perpendicular. In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

// The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `What Rank Governs`,
//     content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// formulas-injected: v1 | 2026-06-16 | 8 callouts (obj1 rank_bounds direct, obj7 rank_of_transpose inline-promote + rank_product_inequality direct + sylvester_rank_inequality direct + rank_sum_inequality inline-promote + rank_invariance_invertible inline-promote, obj8 gram_rank_identity prose-insert + rank_one_outer_product inline-promote)

// Concept introduction (section 1, "What Rank Measures") — template A,
// definition last. Running instance: the matrix with rows (1, 2, 3),
// (4, 5, 6), (7, 8, 9) from the section's pitfall, beside two other 3 × 3
// matrices. Old obj1 text is kept in sectionsContent.obj1, unused; its formula
// box with link, pitfall aside, three passages, the CaseSplit diagram and the
// punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRowsTable = ciTableOpen(['rows of the 3 × 3 matrix', 'rows that repeat information', 'independent rows']) +
  ciRow(['(1, 0, 0), (0, 1, 0), (0, 0, 1)', 'none', '3']) +
  ciRow(['(1, 2, 3), (4, 5, 6), (7, 8, 9)', 'row 3 = 2 · row 2 − row 1', '2'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['(1, 2, 3), (2, 4, 6), (3, 6, 9)', 'rows 2 and 3 are multiples of row 1', '1'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What Rank Measures`,
    content: `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies

@academic[formula_callout:rank_bounds|Rank Bounds|$$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_bounds]@

When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.

@academic[pitfall,aside:true,width:35%:Checking rows only in pairs
Concluding rank $3$ because no row of $\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}$ is a multiple of another misses combinations of several rows. Row $3$ is $2 \\cdot$ row $2 -$ row $1$, so the rank is $2$.
[Read more](!#pitfall-checking-rows-only-in-pairs)]@

A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Rank Notation`,
    lead: `One unqualified word standing for two quantities that are only equal because a theorem says so, an operator with four spellings, and a bound whose ceiling names the two conditions a matrix can be in. All of them are catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The $m \\times n$ shape and the entry brackets come from [matrix operation notation](!/linear-algebra/matrix/operations#notation); $\\dim$, $\\operatorname{Col}$ and $\\operatorname{Nul}$ from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation); $\\ker$, $\\operatorname{Im}$ and the rank–nullity dictionary from [image and kernel notation](!/linear-algebra/transformations/image-kernel#notation).`,
    entries: [
      {
        id: 'rank-operator',
        tex: `$\\operatorname{rank}(A)$`,
        read: `the rank of A`,
        means: `An operator name set upright, like $\\det$ and $\\operatorname{tr}$ — it takes a matrix of any shape and returns a single non-negative integer, as **What Rank Measures** above defines. Unlike the [trace](!/linear-algebra/matrix/trace#notation) and the determinant it does **not** require a square matrix, which is why the bound below has to mention both dimensions.`,
        alsoWritten: `$\\operatorname{rk}(A)$ is the common short form and appears on this page alongside the long one; $\\operatorname{rg}(A)$ in German and French texts (from **Rang**); and $\\rho(A)$ in older and some engineering sources — a spelling worth knowing but not imitating, since $\\rho$ is heavily booked elsewhere.`,
        confusedWith: `The Greek $\\rho$ at its other posts — spectral radius in numerical analysis, correlation in [statistics](!/probability/covariance#7), density in physics. When a source writes $\\rho(A)$ for a matrix, the surrounding claim decides whether it means rank or spectral radius, and the two are unrelated numbers.`,
      },
      {
        id: 'rank-bound',
        tex: `$0 \\le \\operatorname{rank}(A) \\le \\min(m, n)$`,
        read: `rank runs from zero up to the smaller dimension`,
        means: `The ceiling is $\\min(m, n)$, not $m$ or $n$ — the shorter side of the matrix caps how many independent directions there can be. Hitting the ceiling is **full rank**; falling short is **rank-deficient**. Those two words are the notation's whole vocabulary for a matrix's condition.`,
        cases: `Only the zero matrix reaches the floor: $\\operatorname{rank}(A) = 0$ means every entry vanishes. For a square $n \\times n$ matrix, full rank $= n$ is exactly invertibility, which is why $\\operatorname{rank}(A) = n$, $\\det(A) \\neq 0$ and "$A^{-1}$ exists" are three spellings of one condition — the [determinant](!/linear-algebra/determinants/properties#notation) and [inverse](!/linear-algebra/matrix/inverse#notation) pages state the same fact in their own marks.`,
        confusedWith: `Reading "full rank" as "square". A $5 \\times 3$ matrix of rank $3$ is at full rank while being nowhere near square — the term measures attainment of the $\\min(m,n)$ ceiling, not the shape of the array.`,
      },
      {
        id: 'unqualified-rank',
        tex: `column rank $=$ row rank $= \\operatorname{rank}(A)$`,
        read: `the two rank counts coincide, so the bare word is unambiguous`,
        means: `The single unqualified word is licensed by a theorem, not by convention: the columns live in $\\mathbb{R}^m$ and the rows in $\\mathbb{R}^n$ — different spaces — yet the two counts always agree, as **Column Rank and Row Rank** below proves. Only that equality makes it safe to write $\\operatorname{rank}(A)$ with no qualifier at all.`,
        cases: `The qualified forms survive where the distinction is being argued rather than used — a proof will say "row rank" while establishing the equality, then drop the adjective forever after. In the [four fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces#notation) the same number appears as $\\dim(\\operatorname{Col} A)$ and $\\dim(\\operatorname{Row} A)$, which is the dimension dialect of the same claim.`,
        confusedWith: `Treating the equality as a definition. It is a result — the notation quietly depends on it, and a reader who assumes the bare word was simply **defined** to be unambiguous misses that something had to be proved before the word could exist.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/matrix`,
    parentLabel: `Matrices`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Column Rank and Row Rank`,
    content: `The column rank of $A$ is the dimension of its column space — the subspace of $\\mathbb{R}^m$ spanned by the columns of $A$. It counts the maximum number of [linearly independent](!/linear-algebra/vector-spaces/linear-independence) columns.

The row rank is the dimension of the row space — the subspace of $\\mathbb{R}^n$ spanned by the rows. It counts the maximum number of linearly independent rows.

[A fundamental theorem](https://linearalgebranotes.com/matrices/rank#rule-row-column) states that these two numbers are always equal:

`,
    contentCommon: `

This common value is called the rank of $A$, written $\\text{rank}(A)$ or $\\text{rk}(A)$.


The equality is not obvious. The columns live in $\\mathbb{R}^m$ and the rows live in $\\mathbb{R}^n$ — two different spaces, potentially of different dimensions. The reason is that both quantities are unchanged by row reduction and that, for a matrix in echelon form, both equal the number of pivots.

@academic[punchline:Rows and columns live in different spaces, yet they always hold the same number of independent directions.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Computing Rank via Row Reduction`,
    content: `The standard method for finding the rank of a matrix is to [reduce it to row echelon form and count the pivot positions](https://calculatematrix.com/matrix-calculators/matrix-rank#formula). Row operations do not change the row space, and once the matrix is in echelon form, the count is justified by the lemma below.

`,
    contentWorked: `

## Worked Example

@academic[formula_callout:Computing Rank via Row Reduction
$$A = \\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 2 & 4 & 1 & 0 & 5 \\\\ -1 & -2 & 3 & 4 & 1 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$]@

Subtract $2$ times row $1$ from row $2$, and add row $1$ to row $3$:

@academic[formula_callout:Computing Rank via Row Reduction
$$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 3 & 3 & 4 \\\\ 0 & 0 & 2 & 3 & -1 \\end{pmatrix}$$]@

Subtract $3$ times row $2$ from row $3$, and subtract $2$ times row $2$ from row $4$:

@academic[formula_callout:Computing Rank via Row Reduction
$$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -3 & 7 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$]@

Subtract $3$ times row $4$ from row $3$:

@academic[formula_callout:Computing Rank via Row Reduction
$$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & 0 & 4 \\\\ 0 & 0 & 0 & -1 & 1 \\end{pmatrix}$$]@

Swap rows $3$ and $4$ to place the pivot:

@academic[formula_callout:Computing Rank via Row Reduction
$$\\begin{pmatrix} 1 & 2 & 0 & -1 & 3 \\\\ 0 & 0 & 1 & 2 & -1 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 4 \\end{pmatrix}$$]@

@academic[pitfall,aside:true,width:35%:Counting rows too early
Counting the nonzero rows of $\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix}$ gives $3$, but rows $2$ and $3$ both start in column $2$, so it is not in echelon form yet. Subtracting $2$ times row $2$ from row $3$ leaves a zero row: the rank is $2$.
[Read more](!#pitfall-counting-rows-too-early)]@

There are four pivots, in columns $1$, $3$, $4$, and $5$. So $\\text{rank}(A) = 4$. Column $2$ is the only non-pivot column, corresponding to the single free variable if this matrix were the coefficient matrix of a system.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Rank and Dimension`,
    content: `For an $m \\times n$ matrix $A$, the rank can be at most $\\min(m, n)$. Whether it reaches this maximum depends on the matrix's entries, not just its shape.

Full column rank means $\\text{rank}(A) = n$ — all $n$ columns are independent. When $A$ has full column rank, the system $Ax = \\mathbf{b}$ has at most one solution for any $\\mathbf{b}$, because no free variables exist. The null space is $\\{\\mathbf{0}\\}$.

Full row rank means $\\text{rank}(A) = m$ — all $m$ rows are independent. When $A$ has full row rank, the system $Ax = \\mathbf{b}$ has at least one solution for every $\\mathbf{b}$, [because the column space is all of](https://linearalgebranotes.com/spaces/column-space#rule-full-row-rank) $\\mathbb{R}^m$.

When $A$ is square ($m = n$) and has full rank $n$, both conditions hold simultaneously: the system has exactly one solution for every right-hand side, and $A$ is [invertible](!/linear-algebra/matrix/inverse).`,
    afterCases: `@academic[punchline:Full column rank allows at most one solution, full row rank at least one; only a square matrix can have both.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Rank and Linear Systems`,
    content: `The solvability of a [linear system](!/linear-algebra/linear-systems) $Ax = \\mathbf{b}$ is determined entirely by [comparing the rank of the coefficient matrix](https://calculatematrix.com/linear-systems/consistency-checker#algorithm) $A$ with the rank of the augmented matrix $[A \\mid \\mathbf{b}]$.

`,
    contentColumnSpace: `

This condition means that $\\mathbf{b}$ lies in the column space of $A$ — it can be expressed as a linear combination of the columns.

When solutions exist, uniqueness depends on whether the rank equals the number of unknowns $n$. If $\\text{rank}(A) = n$, there are no free variables and the solution is unique. If $\\text{rank}(A) < n$, there are $n - \\text{rank}(A)$ free variables, and the solution set is an infinite family parametrized by those free variables.

@academic[pitfall,aside:true,width:35%:Skipping the consistency check
Seeing $\\text{rank}(A) = 1 < 2$ for $x + y = 1$, $x + y = 2$ and concluding infinitely many solutions ignores $\\mathbf{b}$. Here $\\text{rank}([A \\mid \\mathbf{b}]) = 2$, so the system has no solution.
[Read more](!#pitfall-skipping-the-consistency-check)]@

The three possible outcomes are: $\\text{rank}(A) < \\text{rank}([A \\mid \\mathbf{b}])$ means the system is inconsistent and has no solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) = n$ means there is exactly one solution. $\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}]) < n$ means there are infinitely many solutions.

There is no scenario with a finite number of solutions greater than one. A linear system either has zero, one, or infinitely many solutions.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The Rank-Nullity Theorem`,
    content: `For an $m \\times n$ matrix $A$, the rank and the nullity — the dimension of the null space $\\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$ — satisfy

@academic[formula_callout:The Rank-Nullity Theorem
$$\\text{rank}(A) + \\text{nullity}(A) = n$$]@

`,
    contentColumns: `

@academic[pitfall,aside:true,width:35%:Subtracting the rank from the rows
Using the number of rows gives a $2 \\times 4$ matrix of rank $2$ a nullity of $2 - 2 = 0$. But $A\\mathbf{x} = \\mathbf{0}$ has $4$ unknowns, so the nullity is $4 - 2 = 2$.
[Read more](!#pitfall-subtracting-the-rank-from-the-rows)]@

The $n$ columns of $A$ partition into two groups: the pivot columns, which contribute to the column space and drive the rank, and the free columns, which contribute to the null space and drive the nullity. [Every column does exactly one of these things](https://calculatematrix.com/matrix-calculators/nullspace#rank-nullity).

For a $3 \\times 5$ matrix with rank $2$, the nullity is $3$. The column space is a two-dimensional subspace of $\\mathbb{R}^3$ (a plane through the origin), and the null space is a three-dimensional subspace of $\\mathbb{R}^5$.

For a square $n \\times n$ matrix, the theorem says $\\text{rank}(A) + \\text{nullity}(A) = n$. If the rank is $n$ (full rank), the nullity is $0$ — the null space contains only $\\mathbf{0}$, and $A$ is invertible. If the rank is less than $n$, the null space is nontrivial, the [determinant](!/linear-algebra/determinants) is zero, and $A$ is singular.

The rank-nullity theorem is sometimes called [the dimension theorem for linear maps](https://linearalgebranotes.com/spaces/rank-nullity-theorem#rule-linear-maps). If $A$ defines a [linear transformation](!/linear-algebra/transformations) $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, then the rank is the dimension of the image (range) of $T$, and the nullity is the dimension of the kernel. Their sum equals the dimension of the domain.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Properties of Rank`,
    content: `The rank function obeys several inequalities and identities that constrain how matrix operations affect it.

The rank of the zero matrix is $0$, and this is the only matrix with rank zero. For any nonzero scalar $c$, $\\text{rank}(cA) = \\text{rank}(A)$ — scaling does not create or destroy independence.

Transposition preserves rank:

@academic[formula_callout:rank_of_transpose|Rank of Transpose|$$\\text{rank}(A^T) = \\text{rank}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_of_transpose]@

This is a restatement of the equality of row rank and column rank.

[The rank of a product can only decrease](https://linearalgebranotes.com/matrices/rank#rule-product):

@academic[formula_callout:rank_product_inequality|Rank Product Inequality|$$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_product_inequality]@

Multiplying by a matrix can collapse dimensions but cannot create new independent directions. The precise reason is a statement about columns.

`,
    contentSylvester: `

There is also a lower bound due to Sylvester's inequality:

@academic[formula_callout:sylvester_rank_inequality|Sylvester Rank Inequality|$$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$$]@
@academic[formulas_link:/linear-algebra/formulas#sylvester_rank_inequality]@

for $A$ of size $m \\times n$ and $B$ of size $n \\times p$. This says the rank of the product cannot drop too far below the ranks of the factors.

The rank of a sum is bounded by the sum of the ranks:

@academic[formula_callout:rank_sum_inequality|Rank Sum Inequality|$$\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_sum_inequality]@

Equality holds when the column spaces of $A$ and $B$ intersect only at $\\mathbf{0}$ and their row spaces also intersect only at $\\mathbf{0}$.

Multiplying by an invertible matrix preserves rank exactly:

@academic[formula_callout:rank_invariance_invertible|Rank Invariance Invertible|$$\\text{rank}(PAQ) = \\text{rank}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_invariance_invertible]@

for invertible $P$ and $Q$. This is because invertible matrices neither collapse nor create dimensions.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Rank of Special Matrices`,
    content: `Several [matrix types](!/linear-algebra/matrix/types) have rank that can be read off directly from their structure.

The identity matrix $I_n$ has rank $n$ — all columns are standard basis vectors, which are linearly independent. Every invertible matrix has full rank — an $n \\times n$ matrix is invertible exactly when its rank is $n$.

A [diagonal](!/linear-algebra/matrix/types) matrix has rank equal to the number of nonzero diagonal entries. The zero entries correspond to collapsed coordinate directions.

A rank-$1$ matrix has [the form of an outer product of two nonzero vectors](https://linearalgebranotes.com/matrices/rank#rule-rank-one):

@academic[formula_callout:rank_one_outer_product|Rank-One Outer Product|$$A = \\mathbf{u}\\mathbf{v}^T, \\quad \\text{rank}(A) = 1$$]@
@academic[formulas_link:/linear-algebra/formulas#rank-one_outer_product]@

Every column of $A$ is a scalar multiple of $\\mathbf{u}$, so the column space is the one-dimensional line through $\\mathbf{u}$. Equivalently, every row is a scalar multiple of $\\mathbf{v}^T$. Rank-$1$ matrices are the building blocks of the outer product decomposition of matrix multiplication.

A [symmetric](!/linear-algebra/matrix/types) positive definite matrix always has full rank — all its eigenvalues are strictly positive, so no dimension is collapsed. A [nilpotent](!/linear-algebra/matrix/types) matrix of order $n > 1$ always has rank strictly less than $n$, since its determinant is zero.

The rank of $A^T A$ equals the rank of $A$:

@academic[formula_callout:gram_rank_identity|Gram Rank Identity|$$\\text{rank}(A^T A) = \\text{rank}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#gram_rank_identity]@


[This follows from the fact](https://linearalgebranotes.com/matrices/rank#rule-gram) that the null spaces of $A$ and $A^T A$ are identical: $A\\mathbf{x} = \\mathbf{0}$ implies $A^T A \\mathbf{x} = \\mathbf{0}$, and conversely $A^T A \\mathbf{x} = \\mathbf{0}$ implies $\\mathbf{x}^T A^T A \\mathbf{x} = \\|A\\mathbf{x}\\|^2 = 0$, so $A\\mathbf{x} = \\mathbf{0}$. By the rank-nullity theorem, equal nullities with the same $n$ give equal ranks.

The identity is what makes the [least squares](!/linear-algebra/orthogonality/least-squares) normal equations $A^T A \\mathbf{x} = A^T \\mathbf{b}$ dependable. When the columns of $A$ are independent, $A^T A$ is an invertible $n \\times n$ matrix, so the best-fit $\\mathbf{x}$ exists and is unique, even when the original system $A\\mathbf{x} = \\mathbf{b}$ has no solution at all.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Rank and the Four Fundamental Subspaces`,
    content: `Every $m \\times n$ matrix $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/fundamental-spaces), and [the rank governs all of their dimensions](https://linearalgebranotes.com/spaces/rank-nullity-theorem#rule-four-subspaces).

The column space of $A$ is the span of the columns, a subspace of $\\mathbb{R}^m$ with dimension equal to $\\text{rank}(A)$. The row space of $A$ is the span of the rows, a subspace of $\\mathbb{R}^n$ also with dimension $\\text{rank}(A)$. The null space of $A$ consists of all solutions to $A\\mathbf{x} = \\mathbf{0}$, a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. The left null space consists of all solutions to $A^T\\mathbf{y} = \\mathbf{0}$, a subspace of $\\mathbb{R}^m$ with dimension $m - \\text{rank}(A)$.

These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements.

`,
    contentPairs: `

In $\\mathbb{R}^m$, the column space and the left null space form the analogous pair.

The four dimensions add up correctly on both sides: $\\text{rank}(A) + (n - \\text{rank}(A)) = n$ in $\\mathbb{R}^n$, and $\\text{rank}(A) + (m - \\text{rank}(A)) = m$ in $\\mathbb{R}^m$. The rank is the single number that controls the entire structural decomposition.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `What Rank Governs`,
    content: `The rank shows up in nearly every structural fact about a matrix — solvability of systems, invertibility, the dimensions of the four fundamental subspaces, the image of the associated linear transformation. The table below collects these roles in one place: each row pairs an aspect of the matrix with what the single integer $r = \\text{rank}(A)$ pins down.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the rank formulas of the page in four families, and the buttons above the cards show one family at a time. Each card gives a formula, a sentence on what it says or when it holds, and a link to the section that explains it.

The first family bounds the rank by the smaller dimension and states that rows and columns give the same count, so a transpose keeps the rank. The second ties the rank to solutions: rank and nullity add up to the number of columns, and a system can be solved exactly when the right-hand side leaves the rank unchanged. The third bounds the rank of products and sums, and the last gives the rank of an outer product and of a transpose times the matrix.`,
    before: ``,
    after: `Most of these are inequalities, so they narrow the rank down rather than give it. When the exact value is needed, row reduction and a count of the pivots remain the dependable route, with these rules as a quick check on the answer.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers about rank. Four are marked with a box where they happen in the sections above, and the fifth, reading the bound on the rank of a sum as an equality, is flagged in the properties card. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip counts independence too quickly. Rows can be dependent without any two being multiples, rows are counted only in a true echelon form, a deficient rank gives infinitely many solutions only for a consistent system, the nullity is $n - \\text{rank}(A)$, and $\\text{rank}(A + B) \\le \\text{rank}(A) + \\text{rank}(B)$ is only a bound. Computing a determinant, comparing $\\text{rank}(A)$ with $\\text{rank}([A \\mid \\mathbf{b}])$, or remembering that the rank never exceeds $\\min(m, n)$ catches each slip.`,
    link: ``,
  },
}


const introContent = {
    id: "intro",
  title: `Measuring the Effective Size of a Matrix`,
  content: `A matrix may have many rows and columns, but some of them may carry redundant information — expressible as combinations of others. The rank strips away this redundancy and counts the number of truly independent directions the matrix uses, revealing its effective dimensionality and governing the solvability of every linear system it defines.

For step-by-step results on your own numbers, use the [matrix rank](https://calculatematrix.com/matrix-calculators/matrix-rank) calculator on CalculateMatrix.`,
}



// FAQ pass 2026-10-31: kept the three notation questions. Added the 1000 x 1000
// rank-2 fact box (section 2), the rank of a sum (Common Pitfalls) and rank(A^T A) for
// complex matrices (fact box in section 8); no heading asks any of them.
// The pairwise row test is left to vector-spaces/linear-independence.
const faqQuestions = {
  obj1: {
    question: "Does \"full rank\" mean the matrix is square?",
    answer: "No. Full rank means the rank has reached its ceiling of $\\min(m, n)$, the shorter side of the matrix, so a $5 \\times 3$ matrix of rank $3$ is at full rank while being nowhere near square. Falling short of that ceiling is called rank-deficient. The term measures attainment, not shape.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why can you say \"the rank\" without specifying row or column rank?",
    answer: "Because a theorem licenses it. The columns live in $\\mathbb{R}^m$ and the rows in $\\mathbb{R}^n$, genuinely different spaces, yet the two counts always coincide. Only that equality makes the unqualified word safe. It is a result rather than a definition, and something had to be proved before the bare term could exist.",
    sectionId: "notation"
  },
  obj3: {
    question: "What does $\\rho(A)$ mean when you meet it?",
    answer: "It depends entirely on the source, so read the surrounding claim. Older and some engineering texts use $\\rho(A)$ for rank, but numerical analysis uses it for the spectral radius and statistics for correlation, and those are unrelated numbers. The unambiguous spellings are $\\operatorname{rank}(A)$ and its short form $\\operatorname{rk}(A)$.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a very large matrix have a small rank?",
    answer: "Yes, and its size says nothing about it. The $1000 \\times 1000$ matrix holding $1, 2, \\ldots, 1{,}000{,}000$ in reading order has rank $2$: every row is the first row plus a multiple of the all-ones row, so a million entries are spanned by just two independent rows. Rank counts independent directions, never rows or entries.",
    sectionId: "2"
  },
  obj5: {
    question: "Is $\\operatorname{rank}(A + B)$ equal to $\\operatorname{rank}(A) + \\operatorname{rank}(B)$?",
    answer: "No, the sum of the ranks is only an upper bound: $\\operatorname{rank}(A + B) \\le \\operatorname{rank}(A) + \\operatorname{rank}(B)$. With $A = I_2$ and $B$ the swap matrix with rows $(0, 1)$ and $(1, 0)$, both of rank $2$, the sum has two equal rows $(1, 1)$ and rank $1$. The directions of $A$ and $B$ can overlap or cancel; $A = I$ and $B = -I$ even give $A + B = O$, of rank $0$.",
    sectionId: "pitfalls"
  },
  obj6: {
    question: "Does $\\operatorname{rank}(A^{T}A) = \\operatorname{rank}(A)$ hold for complex matrices?",
    answer: "Not with the plain transpose. For the column $A$ with entries $1$ and $i$, $A^{T}A = 1 + i^2 = 0$, so the rank drops from $1$ to $0$. The proof for real matrices uses $\\mathbf{x}^{T}A^{T}A\\mathbf{x} = \\|A\\mathbf{x}\\|^2$, which needs real entries. Complex matrices use the conjugate transpose instead, and $\\operatorname{rank}(A^{*}A) = \\operatorname{rank}(A)$ holds for every complex $A$.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Rank of a Matrix",
    "description": "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix/rank",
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
      "name": "Matrix Rank"
    },
    "teaches": [
      "Definition of rank and the equality of column rank and row rank",
      "Computing rank via row reduction and pivot counting",
      "Full rank, rank deficiency, and their implications",
      "The rank-nullity theorem and dimension counting",
      "Rank conditions for solvability of linear systems",
      "The four fundamental subspaces and their dimensions"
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
        "name": "Rank of a Matrix",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix/rank"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    rowsTable: ciRowsTable,
  };

  const demoUnits = {
    reduction: demoUnitFrame({
      svg: rankDiagrams.done,
      caption: 'Elimination finished, pivots counted',
      text: 'The pivots have been marked and counted, and that count is the rank. Row operations were applied throughout without changing the answer, because none of them can create or destroy an independent direction &#8212; they only make the existing ones easy to see. Run the elimination on a matrix of your own on the',
      href: '/linear-algebra/visual-tools/matrix-rank',
      linkText: 'rank visualizer',
    }),
    foursubspaces: demoUnitFrame({
      svg: subspacesDiagrams.rref,
      caption: 'The reduced form all four spaces are read from',
      text: 'Pivot columns and free columns are both visible here, and between them they fix every one of the four spaces: the pivots give the dimensions of the row and column spaces, the free columns give the dimensions of the null spaces. One number, the rank, is doing all of that work at once. See each space extracted in turn on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    rankNullity: demoUnitFrame({
      svg: kernelImageDiagrams.rankOne,
      caption: 'rank 1 + nullity 1 = 2',
      text: 'A 2 &#215; 2 matrix of rank 1, drawn as what it does. On the left, the domain: a whole line of vectors &#8212; the kernel &#8212; is sent to zero, so the nullity is 1. On the right, the codomain: every output lands on a single line &#8212; the image &#8212; so the rank is 1. The two dimensions add up to the 2 input dimensions, exactly as rank + nullity = n says. Change the matrix and watch the two lines trade dimension on the',
      href: '/linear-algebra/visual-tools/kernel-image-2d',
      linkText: 'kernel and image visualizer',
    }),
  };

  const rankCases = {
    prefaceTitle: 'How much dimensionality is used',
    preface: 'The rank of an $m \\times n$ matrix is a single non-negative integer that can never exceed $\\min(m, n)$. Whether it reaches that ceiling splits matrices into two conditions.',
    conclusionTitle: 'Takeaway',
    conclusion: 'The rank does not say which row or column is redundant, often more than one subset works; it only gives the effective count.',
    parent: {
      kicker: 'Rank bounds',
      formula: '$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$',
      splitBy: '$\\text{rank}(A)$ compared with $\\min(m, n)$',
    },
    cases: [
      {
        id: 'full', condition: '$\\text{rank}(A) = \\min(m, n)$',
        count: { n: '✓' },
        headline: 'Full rank',
        desc: 'every row and every column contributes something that no combination of the others can reproduce',
        example: 'a $5 \\times 3$ matrix with rank $3$ uses all three column directions',
      },
      {
        id: 'deficient', condition: '$\\text{rank}(A) < \\min(m, n)$',
        count: { n: '−' },
        headline: 'Rank-deficient',
        desc: 'at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others',
        example: 'a $5 \\times 3$ matrix with rank $2$ has one redundant column, in the span of the other two',
      },
    ],
  };
  // TheoremCard data (rank-nullity-apply); every fact is from the section text
  const rankNullityApply = {
    header: { kicker: 'Rank', title: 'The Rank–Nullity Theorem', lede: 'Pivot columns and free columns share the $n$ columns of $A$.' },
    theorem: {
      statement: 'For an $m \\times n$ matrix $A$: $\\text{rank}(A) + \\text{nullity}(A) = n$.',
      steps: [
        { label: 'Count the columns', text: 'A $3 \\times 5$ matrix: $n = 5$ unknowns in $A\\mathbf{x} = \\mathbf{0}$.' },
        { label: 'Rank', text: 'Rank $2$: two pivot columns, a column space that is a plane in $\\mathbb{R}^3$.' },
        { label: 'Nullity', hit: true, text: '$5 - 2 = 3$: three free columns, a three-dimensional null space in $\\mathbb{R}^5$.' },
        { label: 'Square case', text: 'For $n \\times n$: rank $n$ gives nullity $0$ and $A$ invertible; rank below $n$ gives a nontrivial null space, determinant $0$, $A$ singular.' },
      ],
      misuse: { label: 'Subtracting the rank from the rows',
        text: 'Using the number of rows gives a $2 \\times 4$ matrix of rank $2$ a nullity of $2 - 2 = 0$. But $A\\mathbf{x} = \\mathbf{0}$ has $4$ unknowns, so the nullity is $4 - 2 = 2$.' },
    },
  };



  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'checking-rows-only-in-pairs', name: `Checking rows only in pairs`, errorAt: 0,
        what: `To decide whether the rows of a matrix are independent, they are compared two at a time. If no row is a multiple of another, the matrix is declared to have full rank.`,
        wrong: [`In
$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}$$`, `No row is a multiple of another row, so $\\text{rank}(A) = 3$.`],
        right: [`Reduce. Subtract $4$ times row $1$ from row $2$ and $7$ times row $1$ from row $3$, then subtract $2$ times the new row $2$ from the new row $3$:
$$\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & -3 & -6 \\\\ 0 & -6 & -12 \\end{pmatrix}$$
$$\\to \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & -3 & -6 \\\\ 0 & 0 & 0 \\end{pmatrix}$$`, `There are two pivots, so $\\text{rank}(A) = 2$. The dependence involves all three rows: $(7, 8, 9) = 2(4, 5, 6) - (1, 2, 3)$.`],
        why: `For two vectors, dependence does mean that one is a multiple of the other. The pairwise test is carried over to three or more rows, where a row can be a combination of several others without being a multiple of any one of them.`,
        check: `For a square matrix, compute the determinant. Here $\\det(A) = 0$, so the rank is below $3$. In general, reduce to echelon form and count the pivots.` },
      { id: 'counting-rows-too-early', name: `Counting rows too early`, errorAt: 0,
        what: `Elimination is stopped while two rows still start in the same column, and the nonzero rows are counted as if the matrix were already in echelon form.`,
        wrong: [`$$\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 2 & 6 \\end{pmatrix}$$`, `Has three nonzero rows, so its rank is $3$.`],
        right: [`Rows $2$ and $3$ both have their first nonzero entry in column $2$. Subtracting $2$ times row $2$ from row $3$ gives
$$\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$`, `With pivots in columns $1$ and $2$ only, so the rank is $2$.`],
        why: `The zeros at the start of the lower rows look like a finished staircase, and counting nonzero rows is the correct rule once the matrix really is in echelon form.`,
        check: `Before counting, confirm that each nonzero row starts strictly to the right of the row above it. If two rows start in the same column, the reduction is not finished.` },
      { id: 'skipping-the-consistency-check', name: `Skipping the consistency check`, errorAt: 1,
        what: `A system with fewer pivots than unknowns is declared to have infinitely many solutions, judging from $\\text{rank}(A)$ alone.`,
        wrong: [`For the system $x + y = 1$, $x + y = 2$, the coefficient matrix $A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$ has rank $1 < 2$.`, `That leaves one free variable, so the system has infinitely many solutions.`],
        right: [`For the system $x + y = 1$, $x + y = 2$, the coefficient matrix $A = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$ has rank $1 < 2$.`, `Subtracting row $1$ from row $2$ of the augmented matrix $[A \\mid \\mathbf{b}]$ gives the row $(0, 0, 1)$, which reads $0 = 1$. So $\\text{rank}([A \\mid \\mathbf{b}]) = 2 > \\text{rank}(A) = 1$, and the system has no solution at all.`],
        why: `The count of free variables, $n - \\text{rank}(A)$, decides between one solution and infinitely many, and it is applied before the test that decides whether there is any solution.`,
        check: `Compare $\\text{rank}(A)$ with $\\text{rank}([A \\mid \\mathbf{b}])$ first. A reduced row with zeros in every coefficient position and a nonzero last entry means there is no solution.` },
      { id: 'subtracting-the-rank-from-the-rows', name: `Subtracting the rank from the rows`, errorAt: 0,
        what: `In the rank-nullity theorem, the rank is subtracted from the number of rows $m$ instead of the number of columns $n$.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 0 & 2 & 1 \\\\ 0 & 1 & 1 & 3 \\end{pmatrix}$ is $2 \\times 4$ with rank $2$, so $\\text{nullity}(A) = 2 - 2 = 0$, and only $\\mathbf{x} = \\mathbf{0}$ solves $A\\mathbf{x} = \\mathbf{0}$.`],
        right: [`$A\\mathbf{x} = \\mathbf{0}$ has $4$ unknowns, so $\\text{nullity}(A) = 4 - 2 = 2$. The free variables $x_3$ and $x_4$ give the null space basis $(-2, -1, 1, 0)$ and $(-1, -3, 0, 1)$, and both vectors satisfy $A\\mathbf{x} = \\mathbf{0}$.`],
        why: `$m$ comes first in "$m \\times n$", and the left null space really does have dimension $m - \\text{rank}(A)$, so the two counts get swapped.`,
        check: `The null space lives in $\\mathbb{R}^n$, the space of inputs $\\mathbf{x}$. A matrix with more columns than rows always has nullity at least $n - m > 0$, so a nullity of $0$ for a wide matrix is impossible.` },
      { id: 'treating-the-sum-bound-as-an-equality', name: `Treating the sum bound as an equality`, errorAt: 1,
        what: `The inequality $\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$ is used as if its two sides were equal.`,
        wrong: [`With $A = I_2$ and $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$,`, `Both of rank $2$, $\\text{rank}(A + B) = 2 + 2 = 4$.`],
        right: [`With $A = I_2$ and $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$,`, `$A + B = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$, whose two rows are equal, so $\\text{rank}(A + B) = 1$.`],
        why: `Many matrix quantities, such as the trace, add over sums, and rank is expected to behave the same way. Rank counts independent directions, and the directions of $A$ and $B$ can overlap or cancel when the matrices are added.`,
        check: `The rank can never exceed $\\min(m, n)$. A rank of $4$ for a $2 \\times 2$ matrix is impossible on its face.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'size', name: 'How large the rank can be', sub: 'The rank is one whole number, the same whether rows or columns are counted.', pairs: [
        [{ formula: '$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$', text: 'An $m \\times n$ matrix has full rank when it reaches the upper bound, as [what rank measures](!#1) explains.' }, ''],
        [{ formula: '$\\text{column rank of } A = \\text{row rank of } A$', text: 'Independent columns and independent rows always come in equal numbers, proved through row reduction in [column rank and row rank](!#2).' },
         { formula: '$\\text{rank}(A^T) = \\text{rank}(A)$', text: 'Transposing swaps rows and columns, so the rank stays the same ([properties of rank](!#7)).' }],
      ] },
      { id: 'solve', name: 'Rank and solutions', sub: 'What the rank says about the equations a matrix encodes.', pairs: [
        [{ formula: '$\\text{rank}(A) + \\text{nullity}(A) = n$', text: 'Each of the $n$ columns is either a pivot column or a free one, from [the rank-nullity theorem](!#6).' },
         { formula: '$\\text{rank}(A) = \\text{rank}([A \\mid \\mathbf{b}])$', text: 'The condition for $A\\mathbf{x} = \\mathbf{b}$ to have a solution; the solution is unique when the rank equals $n$, as [rank and linear systems](!#5) shows.' }],
      ] },
      { id: 'ops', name: 'Products and sums', sub: 'Bounds on the rank after matrices are multiplied or added.', pairs: [
        [{ formula: '$\\text{rank}(AB) \\leq \\min(\\text{rank}(A), \\text{rank}(B))$', text: 'Multiplying can collapse directions but never creates new ones ([properties of rank](!#7)).' },
         { formula: '$\\text{rank}(A) + \\text{rank}(B) - n \\leq \\text{rank}(AB)$', text: "Sylvester's lower bound, for $A$ of size $m \\times n$ and $B$ of size $n \\times p$, from [the same section](!#7)." }],
        [{ formula: '$\\text{rank}(A + B) \\leq \\text{rank}(A) + \\text{rank}(B)$', text: 'Only a bound; equality needs column spaces and row spaces that meet only at $\\mathbf{0}$, as [properties of rank](!#7) states.' },
         { formula: '$\\text{rank}(PAQ) = \\text{rank}(A)$', text: 'Multiplying by invertible $P$ and $Q$ keeps the rank exactly, from [properties of rank](!#7).' }],
      ] },
      { id: 'special', name: 'Special matrices', sub: 'Ranks that can be read off the structure of the matrix.', pairs: [
        [{ formula: '$A = \\mathbf{u}\\mathbf{v}^T, \\quad \\text{rank}(A) = 1$', text: 'Two nonzero vectors give a matrix whose columns are all multiples of $\\mathbf{u}$, from [rank of special matrices](!#8).' },
         { formula: '$\\text{rank}(A^T A) = \\text{rank}(A)$', text: 'Holds for real matrices because $A$ and $A^T A$ have the same null space, as the end of [rank of special matrices](!#8) shows.' }],
      ] },
    ],
  };

  // SpecialCases 2026-11-09: "When the rank is full" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$\\text{rank}(A) \\leq \\min(m, n)$', say: 'for an $m \\times n$ matrix $A$' },
    cases: [
      { when: '$\\text{rank}(A) = n$', tag: 'full column rank', rule: 'at most one solution',
        why: 'No free variables exist.',
        more: 'All $n$ columns are independent, and the null space is $\\{\\mathbf{0}\\}$.' },
      { when: '$\\text{rank}(A) = m$', tag: 'full row rank', rule: 'at least one solution',
        why: 'The column space is all of $\\mathbb{R}^m$.',
        more: 'All $m$ rows are independent, so $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$.' },
      { when: '$m = n = \\text{rank}(A)$', tag: 'square, full rank', rule: 'exactly one solution',
        why: 'Both conditions hold simultaneously.',
        more: 'The system has exactly one solution for every right-hand side, and $A$ is invertible.' },
    ],
  };

  // RowOperationTrace 2026-11-14: The reduction, row operation by row operation (obj3).
  const rankTrace = {
    goal: 'Reduce $A$ to row echelon form and count the pivots.',
    reading: 'There are four pivots, in columns $1$, $3$, $4$ and $5$, so $\\text{rank}(A) = 4$.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 2, 0, -1, 3], [2, 4, 1, 0, 5], [-1, -2, 3, 4, 1], [0, 0, 2, 3, -1]], pivots: [[0, 0]],
        why: 'The matrix $A$.', note: 'The matrix A' },
      { id: 's1', label: 'Column 1', matrix: [[1, 2, 0, -1, 3], [0, 0, 1, 2, -1], [0, 0, 3, 3, 4], [0, 0, 2, 3, -1]], pivots: [[0, 0], [1, 2]],
        changed: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
        operation: ['R2 − 2·R1', 'R3 + R1'], why: 'Clears the entries below the first pivot. Column $2$ empties too, so the next pivot is in column $3$.', note: 'Column 1 cleared' },
      { id: 's2', label: 'Column 3', matrix: [[1, 2, 0, -1, 3], [0, 0, 1, 2, -1], [0, 0, 0, -3, 7], [0, 0, 0, -1, 1]], pivots: [[0, 0], [1, 2]],
        changed: [[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [3, 4]],
        operation: ['R3 − 3·R2', 'R4 − 2·R2'], why: 'Clears the entries below the second pivot.', note: 'Column 3 cleared' },
      { id: 's3', label: 'Column 4', matrix: [[1, 2, 0, -1, 3], [0, 0, 1, 2, -1], [0, 0, 0, 0, 4], [0, 0, 0, -1, 1]], pivots: [[0, 0], [1, 2]],
        changed: [[2, 3], [2, 4]],
        operation: 'R3 − 3·R4', why: 'Clears the entry in column $4$ of row $3$, using row $4$.', note: 'Row 3 cleared in column 4' },
      { id: 's4', label: 'Swap', matrix: [[1, 2, 0, -1, 3], [0, 0, 1, 2, -1], [0, 0, 0, -1, 1], [0, 0, 0, 0, 4]], pivots: [[0, 0], [1, 2], [2, 3], [3, 4]],
        changed: [[2, 3], [2, 4], [3, 3], [3, 4]],
        operation: 'R3 ↔ R4', why: 'Puts the pivots in staircase order. The matrix is now in echelon form.', note: 'Echelon form', final: true },
    ],
  };

   return {
  props: {
    pageFacts,
    pageRules,
    pageTheorems,
    rankTrace,
    specialCasesData,
    formulaSummaryData,
    pitfallData,
      rankNullityApply,
    rankCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    specialRanks,
    obj9Table,
    summaryTable,
      rankProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Matrix Rank: Definition & Computation | Learn Math Class",
      description: "Learn matrix rank — how to compute it by row reduction, the rank-nullity theorem, rank conditions for linear systems, properties of rank, and the four fundamental subspaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix/rank",
      name: "Rank of a Matrix"
    },
  }
}
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

// Picture components the theorem tabs of this page may use.
const THEOREM_COMPONENTS = { ColumnCombination, EchelonRows, RankByPivots, PivotFreeColumns, MatrixSteps }

export default function MatrixRankPage({ pageFacts, pageRules, pageTheorems, rankTrace, specialCasesData, formulaSummaryData, pitfallData,rankNullityApply, rankCases, seoData, sectionsContent, introContent, obj5Table, specialRanks, obj9Table, summaryTable, rankProperties, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Three rows do not always carry three rows' worth of information.`,
        content: [
          `If one row of a matrix can be built from the others, it adds nothing new — like a list of three facts where the third follows from the first two. Counting rows overstates how much the matrix really says.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Three 3 × 3 matrices, each with three rows, carry 3, 2 and 1 independent rows.`,
        content: [
          `The middle one looks harmless — no row is a multiple of another — yet its third row is $2 \\cdot (4, 5, 6) - (1, 2, 3)$.`,
          ciTable('rowsTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `The count is forced by what can be rebuilt: a row that is a combination of the others can be dropped without losing anything.`,
        content: [
          `Drop row 3 from the middle matrix and every combination of its rows can still be made from rows 1 and 2. Rows 1 and 2 cannot be cut further — neither is a multiple of the other — so $2$ is the true count.`,
          `When $\\text{rank}(A) = \\min(m, n)$, the matrix has full rank — every row and every column contributes something that no combination of the others can reproduce. When $\\text{rank}(A) < \\min(m, n)$, the matrix is rank-deficient, meaning at least one row or column is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the others.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [rank](!/linear-algebra/definitions#rank) of a matrix is the number of independent rows it has — equivalently, the number of independent columns: the number of genuinely different directions the matrix uses.`,
        formula: [
          `The rank of an $m \\times n$ matrix $A$ is a single non-negative integer $r$ that captures how much of the matrix's potential dimensionality is actually used. It satisfies`,
          `@academic[formula_callout:rank_bounds|Rank Bounds|$$0 \\leq \\text{rank}(A) \\leq \\min(m, n)$$]@
@academic[formulas_link:/linear-algebra/formulas#rank_bounds]@`,
        ],
        footer: `So the matrix with rows $(1, 2, 3)$, $(4, 5, 6)$, $(7, 8, 9)$ has rank $2$.`,
      },
      {
        id: 'kind',
        lead: `Rank is a single whole number per matrix, sitting between 0 and the shorter side.`,
        content: [
          `@academic[fact,id:rank-at-most-min:An $m \\times n$ matrix has rank at most $\\min(m, n)$
A wide matrix has many columns, so its rank looks like it could be large. But rank counts independent columns and also independent rows: the two numbers are always equal. There are only $n$ columns and only $m$ rows, so the rank cannot pass either number.
---
builton: Rank | /linear-algebra/definitions#rank
builton: Row space | /linear-algebra/definitions#row_space
builton: Column space | /linear-algebra/definitions#column_space
summary: Rank counts both independent rows and independent columns, so it cannot pass $m$ or $n$.]@`,
          `@academic[pitfall,aside:true,width:35%:Checking rows only in pairs
Concluding rank $3$ because no row of $\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{pmatrix}$ is a multiple of another misses combinations of several rows. Row $3$ is $2 \\cdot$ row $2 -$ row $1$, so the rank is $2$.
[Read more](!#pitfall-checking-rows-only-in-pairs)]@`,
          `A $5 \\times 3$ matrix with rank $3$ uses all three of its column directions. A $5 \\times 3$ matrix with rank $2$ has one column that is redundant — it lies in the [span](!/linear-algebra/vector-spaces/span) of the other two. The rank does not say which column is redundant (often more than one subset works), only that the effective column count is $2$.`,
          <DiagramFrameV2 key={'obj1-diagram'} id="rank-full-deficient-cases" title="Full rank or rank-deficient" source="/linear-algebra/matrix/rank">
            <CaseSplit data={rankCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrameV2>,
          `@academic[punchline:Rank counts the independent directions a matrix actually uses, not the rows or columns it happens to have.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes: rows or columns give the same count — a fact that needs proof.`,
        content: `Counting independent rows and counting independent columns could have given two different numbers; they never do, which is why one word, rank, covers both. The section on [column rank and row rank](!/linear-algebra/matrix/rank#2) explains why.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers rank notation, row and column rank, computing rank by row reduction, and how rank connects to dimension, linear systems, the rank-nullity theorem and the properties of rank.`,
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
            sheet={laMatrixNotationSheet}
            current={'/linear-algebra/matrix/rank'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-row-rank-equals-column-rank'} id="row-rank-equals-column-rank" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentCommon,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-echelon-nonzero-rows-basis'} id="echelon-nonzero-rows-basis" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentWorked,
          <DiagramFrame
            key={'obj3-row-trace'}
            id="rank-row-reduction-trace"
            title="The reduction, row operation by row operation"
            source="/linear-algebra/matrix/rank"
            before={"The same reduction with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={rankTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
                  <div key={'unit-reduction'} dangerouslySetInnerHTML={{ __html: demoUnits.reduction }} />,
          `Counting pivots is therefore not an approximation to the rank but a direct measurement of it.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the rank of a matrix](!/linear-algebra/matrix/methods/rank) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'special-cases-full-rank-special-cases'}
            id="full-rank-special-cases"
            title="When the rank is full"
            source="/linear-algebra/matrix/rank"
            related={false}
            before={"One row per way the rank can reach its maximum. Click a row for what it means for $A\\mathbf{x} = \\mathbf{b}$."}
            after={"Which row applies depends on the entries of $A$, not only on its shape; the shape only caps the rank at $\\min(m, n)$."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj4.afterCases,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-solution-exists-iff-ranks-equal'} id="solution-exists-iff-ranks-equal" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentColumnSpace,
          <DiagramFrame
            key={'feature-matrix-rank-rank-linear-systems-matrix'}
            id="rank-rank-linear-systems-matrix"
            title="Rank and Linear Systems"
            source="/linear-algebra/matrix/rank"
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
          <Theorem key={'thm-rank-nullity-theorem'} id="rank-nullity-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentColumns,
          <div key={'unit-rankNullity'} dangerouslySetInnerHTML={{ __html: demoUnits.rankNullity }} />,
          `Every input dimension is accounted for exactly once: it either survives into the image or collapses into the kernel.`,
          <DiagramFrame
            key={'obj6-theorem'}
            id="rank-nullity-apply"
            title="Rank–nullity, applied"
            source="/linear-algebra/matrix/rank"
            before={`The theorem on the page’s $3 \\times 5$ example, with the one count that must not be swapped.`}
            after={`Every column is either a pivot column, feeding the rank, or a free column, feeding the nullity. The count runs over columns, never rows.`}
          >
            <TheoremCard data={rankNullityApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,

        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-columns-of-product-combinations'} id="columns-of-product-combinations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentSylvester,
          <DiagramFrame
            key={'obj7-diagram'}
            id="rank-properties"
            title="Properties of rank"
            source="/linear-algebra/matrix/rank"
          >
            <PropertyLawCard data={rankProperties} theme="navy" />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="special-ranks"
            title="Ranks readable from structure"
            source="/linear-algebra/matrix/rank"
          >
            <ObjectTypeProfile data={specialRanks} theme="navy" variant="stack" />
          </DiagramFrame>,
          `The last row is the instructive one because it does not behave like the others. Nilpotence forces the rank below $n$ and stops there — a $3 \\times 3$ nilpotent matrix may have rank one or rank two, and nothing in the definition distinguishes them. Every other row here has a definition that already counts the independent directions; nilpotence only says that some direction collapses, which is a bound rather than a value.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-null-space-orthogonal-to-row-space'} id="null-space-orthogonal-to-row-space" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentPairs,
          <DiagramFrame
            key={'feature-matrix-rank-rank-four-fundamental-subspaces-matrix'}
            id="rank-rank-four-fundamental-subspaces-matrix"
            title="Rank and the Four Fundamental Subspaces"
            source="/linear-algebra/matrix/rank"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
                  <div key={'unit-foursubspaces'} dangerouslySetInnerHTML={{ __html: demoUnits.foursubspaces }} />,
          `Rank is best thought of as the single number the four spaces are all sized against.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-rank-what-rank-governs-matrix'}
            id="rank-what-rank-governs-matrix"
            title="What Rank Governs"
            source="/linear-algebra/matrix/rank"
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
            id="matrix-rank-formula-summary"
            title="Matrix rank formulas"
            source="/linear-algebra/matrix/rank"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="rank-pitfalls"
            title="Common pitfalls with rank"
            source="/linear-algebra/matrix/rank"
            after={sectionsContent.pitfalls.after}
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
        title:`Matrix Rank FAQ`,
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
    //     id:'11',
    //     title:sectionsContent.obj11.title,
    //     link:sectionsContent.obj11.link,
    //     content:[
    //       sectionsContent.obj11.content,
    //     ]
    // },
    // {
    //     id:'12',
    //     title:sectionsContent.obj12.title,
    //     link:sectionsContent.obj12.link,
    //     content:[
    //       sectionsContent.obj12.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rank of a Matrix</h1>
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