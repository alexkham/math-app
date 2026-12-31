
// // // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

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
// // //   "four fundamental subspaces",
// // //   "column space",
// // //   "row space",
// // //   "null space",
// // //   "left null space",
// // //   "rank-nullity theorem",
// // //   "orthogonal complements subspaces",
// // //   "column space basis",
// // //   "null space basis",
// // //   "fundamental subspaces rank",
// // //   "row space null space perpendicular",
// // //   "dimension accounting matrix",
// // //   "fundamental subspaces diagram",
// // //   "matrix subspace structure"
// // // ]
// // //   // •

// // // //   \u2022 First item
// // // // \u2022 Second item

  
// // // // <hr style="border-width:1px;"></hr>

// // // // <hr style="color:blue;" />

// // // // <hr style="border-color:#3498db; border-width:1px;" />



// // // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // // // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
// // //         //     {processContent(sectionsContent.normal.notation)}
// // //         // </div>,


// // // //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// // // //     {processContent(sectionsContent.normal.parameters)}
// // // // </div>,
        
// // // //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// // // //                   {processContent(sectionsContent.obj4.content)}
// // // //                   </div>,


// // // //  <div key={'dist'} style={{
// // // //                     textAlign: 'center',
// // // //                     transform: 'scale(0.98)',
// // // //                     transformOrigin: 'center',
// // // //                     marginTop:'50px',
// // // //                     marginLeft:'-150px'
// // // //                   }} dangerouslySetInnerHTML={{ 
// // // //                     __html:   sectionContent.distributions.svg,
// // // //                   }} />



// // // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // // ---------- TABLES ----------

// // // // obj7 — comparison: ambient-space accounting (dimension sum + orthogonality, merged)
// // // const obj7Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.comparison}">Ambient space</th>
// // //       <th style="${tableHeaders.comparison}">Complementary pair</th>
// // //       <th style="${tableHeaders.comparison}">Dimensions sum</th>
// // //       <th style="${tableHeaders.comparison}">Orthogonality</th>
// // //       <th style="${tableHeaders.comparison} text-align: center;">Running 3×4 example (r = 2)</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ (domain)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) &amp; Null(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r + (n − r) = n<br/><span style="font-size: 13px;">(rank-nullity theorem)</span></td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) ⊥ Null(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 + 2 = 4</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝᵐ (codomain)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">Col(A) &amp; Null(Aᵀ)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">r + (m − r) = m<br/><span style="font-size: 13px;">(transpose analogue)</span></td>
// // //       <td style="padding: 12px 15px; color: #34495e;">Col(A) ⊥ Null(Aᵀ)</td>
// // //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">2 + 1 = 3</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // // // obj9 — aggregation: matrix types × four subspaces
// // // const obj9Table = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.aggregation}">Matrix type</th>
// // //       <th style="${tableHeaders.aggregation}">Col(A)</th>
// // //       <th style="${tableHeaders.aggregation}">Row(A)</th>
// // //       <th style="${tableHeaders.aggregation}">Null(A)</th>
// // //       <th style="${tableHeaders.aggregation}">Null(Aᵀ)</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Full-rank square, <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">invertible</a> (r = n = m)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all of ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all of ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>0</b>}</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>0</b>}</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank-1 m × n (r = 1)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a line in ℝᵐ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a line in ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperplane in ℝⁿ (dim n − 1)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperplane in ℝᵐ (dim m − 1)</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> (A² = A, A = Aᵀ)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a subspace S of ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as Col(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthogonal complement of S</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as Null(A)</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Zero matrix m × n (r = 0)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} ⊂ ℝᵐ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} ⊂ ℝⁿ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">all of ℝⁿ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">all of ℝᵐ</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // // // obj10 — summary capstone: the four-subspace structural reference card
// // // const summaryTable = `
// // // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// // //   <thead>
// // //     <tr>
// // //       <th style="${tableHeaders.summary}">Subspace</th>
// // //       <th style="${tableHeaders.summary}">Lives in</th>
// // //       <th style="${tableHeaders.summary} text-align: center;">Dimension</th>
// // //       <th style="${tableHeaders.summary}">Definition</th>
// // //       <th style="${tableHeaders.summary}">How to find a basis</th>
// // //     </tr>
// // //   </thead>
// // //   <tbody>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Column space Col(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝᵐ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">r</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/vector-spaces/span" style="${linkStyle}">span</a> of the columns; {A<b>x</b> : <b>x</b> ∈ ℝⁿ}</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row-reduce A; take the pivot columns of the original A</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Row space Row(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">r</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">span of the rows; equivalently Col(Aᵀ)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row-reduce A; take the nonzero rows of the echelon form</td>
// // //     </tr>
// // //     <tr style="background: #f8f9fa;">
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Null space Null(A)</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">n − r</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>x</b> ∈ ℝⁿ : A<b>x</b> = <b>0</b>}</td>
// // //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduce A to RREF; set each free variable to 1 in turn</td>
// // //     </tr>
// // //     <tr>
// // //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Left null space Null(Aᵀ)</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">ℝᵐ</td>
// // //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">m − r</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">{<b>y</b> ∈ ℝᵐ : Aᵀ<b>y</b> = <b>0</b>}, equivalently <b>y</b>ᵀA = <b>0</b>ᵀ</td>
// // //       <td style="padding: 12px 15px; color: #34495e;">row-reduce Aᵀ (or [Aᵀ | Iₘ])</td>
// // //     </tr>
// // //   </tbody>
// // // </table>
// // // `

// // // // ---------- SECTIONS ----------

// // // // const sectionsContent = {
// // // //   obj1: {
// // // //     title: `Overview`,
// // // //     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// // // // The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// // // // The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// // // // A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$. The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// // // // The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj2: {
// // // //     title: `The Column Space`,
// // // //     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// // // // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // // // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// // // // The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// // // // To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// // // // ## Worked Example

// // // // $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// // // // Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// // // // $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// // // // The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj3: {
// // // //     title: `The Row Space`,
// // // //     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// // // // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // // // It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// // // // To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// // // // ## Continuing the Example

// // // // The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// // // // A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj4: {
// // // //     title: `The Null Space`,
// // // //     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// // // // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // // // It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// // // // The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// // // // To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// // // // ## Continuing the Example

// // // // The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj5: {
// // // //     title: `The Left Null Space`,
// // // //     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// // // // $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// // // // Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// // // // It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// // // // The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// // // // To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// // // // ## Continuing the Example

// // // // The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj6: {
// // // //     title: `Dimension Accounting`,
// // // //     content: `The four dimensions are not independent — they are locked together by the rank.

// // // // In the domain $\\mathbb{R}^n$:

// // // // $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// // // // In the codomain $\\mathbb{R}^m$:

// // // // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// // // // The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// // // // For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj7: {
// // // //     title: `Orthogonal Complements`,
// // // //     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// // // // In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// // // // In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// // // // These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj8: {
// // // //     title: `The Big Picture`,
// // // //     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// // // // The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// // // // The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// // // // Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// // // // On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// // // // This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj9: {
// // // //     title: `Examples Across Matrix Types`,
// // // //     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// // // // For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// // // // For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// // // // For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// // // // For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // //   obj10: {
// // // //     title: `Summary: The Four-Subspace Reference Card`,
// // // //     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
// // // //     before: ``,
// // // //     after: ``,
// // // //     link: ``,
// // // //   },
// // // // }

// // // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

// // // // ---------- SECTIONS ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Overview`,
// // //     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// // // The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// // // The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// // // A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$:

// // // @academic[formula_callout:Row Rank Equals Column Rank
// // // $$\\dim(\\text{Row}\\,A) = \\dim(\\text{Col}\\,A) = \\text{rank}(A)$$
// // // /linear-algebra/formulas#row_rank_equals_column_rank]@

// // // @academic[formulas_link:Browse all linear algebra formulas
// // // /linear-algebra/formulas]@

// // // The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// // // The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Column Space`,
// // //     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// // // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// // // The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// // // To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// // // Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// // // $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// // // The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Row Space`,
// // //     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// // // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // // It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// // // To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// // // ## Continuing the Example

// // // The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// // // A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `The Null Space`,
// // //     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// // // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // // It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// // // The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// // // To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// // // ## Continuing the Example

// // // The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `The Left Null Space`,
// // //     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// // // $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// // // Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// // // It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// // // The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// // // To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// // // ## Continuing the Example

// // // The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Dimension Accounting`,
// // //     content: `The four dimensions are not independent — they are locked together by the rank:

// // // @academic[formula_callout:Four Fundamental Subspaces Dimensions
// // // $$\\begin{aligned} \\dim(\\text{Col}\\,A) &= r & \\dim(\\text{Row}\\,A) &= r \\\\ \\dim(\\text{Null}\\,A) &= n - r & \\dim(\\text{Null}\\,A^T) &= m - r \\end{aligned}$$
// // // /linear-algebra/formulas#four_fundamental_subspaces_dimensions]@

// // // @academic[formulas_link:Browse all linear algebra formulas
// // // /linear-algebra/formulas]@

// // // In the domain $\\mathbb{R}^n$:

// // // $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// // // In the codomain $\\mathbb{R}^m$:

// // // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// // // The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// // // For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Orthogonal Complements`,
// // //     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// // // In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// // // In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// // // These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `The Big Picture`,
// // //     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// // // The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// // // The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// // // Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// // // On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// // // This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Examples Across Matrix Types`,
// // //     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// // // For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// // // For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// // // For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// // // For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Summary: The Four-Subspace Reference Card`,
// // //     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // //   const introContent = {
// // //   title: `The Complete Structural Portrait of a Matrix`,
// // //   content: `Every matrix defines four subspaces — two in the domain and two in the codomain — whose dimensions and orthogonality relationships form a complete picture of the linear map. The rank governs all four dimensions, and the four subspaces together account for every vector in both spaces.`,
// // // }

// // // const faqQuestions = {
// // //   obj1: {
// // //     question: "What are the four fundamental subspaces of a matrix?",
// // //     answer: "Every m×n matrix A defines four subspaces: the column space (dimension r, in Rᵐ), the row space (dimension r, in Rⁿ), the null space (dimension n−r, in Rⁿ), and the left null space (dimension m−r, in Rᵐ). The rank r controls all four dimensions.",
// // //     sectionId: "1"
// // //   },
// // //   obj2: {
// // //     question: "How do you find a basis for the column space?",
// // //     answer: "Row reduce A and identify the pivot columns. The corresponding columns of the original matrix A (not the echelon form) form a basis for the column space. The number of pivot columns equals the rank.",
// // //     sectionId: "2"
// // //   },
// // //   obj3: {
// // //     question: "How do you find a basis for the null space?",
// // //     answer: "Reduce A to RREF and identify the free variables. Set each free variable to 1 (others to 0) and solve for the pivot variables. Each free variable produces one basis vector for the null space. The null space dimension is n minus the rank.",
// // //     sectionId: "4"
// // //   },
// // //   obj4: {
// // //     question: "How are the four subspaces related by orthogonality?",
// // //     answer: "The row space and null space are orthogonal complements in Rⁿ — every null space vector is perpendicular to every row. The column space and left null space are orthogonal complements in Rᵐ. Every vector in either ambient space decomposes uniquely into components from each complementary pair.",
// // //     sectionId: "7"
// // //   },
// // //   obj5: {
// // //     question: "What is the big picture of the four fundamental subspaces?",
// // //     answer: "The matrix maps the row space bijectively onto the column space (the useful part) and sends the entire null space to zero (the destroyed part). On the codomain side, the column space is reachable and the left null space is unreachable. This decomposition completely describes the geometry of any linear map.",
// // //     sectionId: "8"
// // //   }
// // // }


// // // const schemas = {
// // //   learningResource: {
// // //     "@context": "https://schema.org",
// // //     "@type": "LearningResource",
// // //     "name": "Four Fundamental Subspaces",
// // //     "description": "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
// // //     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces",
// // //     "inLanguage": "en-US",
// // //     "learningResourceType": "Explanation",
// // //     "educationalLevel": "College",
// // //     "educationalUse": "Learning",
// // //     "audience": {
// // //       "@type": "EducationalAudience",
// // //       "educationalRole": "student"
// // //     },
// // //     "about": {
// // //       "@type": "Thing",
// // //       "name": "Four Fundamental Subspaces"
// // //     },
// // //     "teaches": [
// // //       "Column space as the set of reachable outputs",
// // //       "Row space and its preservation under row reduction",
// // //       "Null space and the failure of injectivity",
// // //       "Left null space and the failure of surjectivity",
// // //       "Dimension accounting: rank controls all four",
// // //       "Orthogonal complement pairing",
// // //       "Row space maps bijectively onto column space",
// // //       "Examples across invertible, rank-1, and projection matrices",
// // //       "Unified four-subspace reference card by ambient space, dimension, and basis method"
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
// // //         "name": "Vector Spaces",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
// // //       },
// // //       {
// // //         "@type": "ListItem",
// // //         "position": 4,
// // //         "name": "Fundamental Subspaces",
// // //         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces"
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


// // // return {
// // //   props:{
// // //     sectionsContent,
// // //     introContent,
// // //     obj7Table,
// // //     obj9Table,
// // //     summaryTable,
// // //     faqQuestions,
// // //     schemas,
// // //     seoData: {
// // //       title: "Four Fundamental Subspaces of a Matrix | Learn Math Class",
// // //       description: "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
// // //       keywords: keyWords.join(", "),
// // //       url: "/linear-algebra/vector-spaces/fundamental-spaces",
// // //       name: "Four Fundamental Subspaces"
// // //     },
// // //   }
// // // }
// // //    }

// // // export default function FundamentalSubspacesPage({seoData, sectionsContent, introContent, obj7Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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
// // //         ]
// // //     },
// // //     {
// // //         id:'9',
// // //         title:sectionsContent.obj9.title,
// // //         link:sectionsContent.obj9.link,
// // //         content:[
// // //           sectionsContent.obj9.content,
// // //           <div
// // //             key={'obj9-table'}
// // //             style={tableWrapStyle}
// // //             dangerouslySetInnerHTML={{ __html: obj9Table }}
// // //           />,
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
// // //     // {
// // //     //     id:'11',
// // //     //     title:sectionsContent.obj11.title,
// // //     //     link:sectionsContent.obj11.link,
// // //     //     content:[
// // //     //       sectionsContent.obj11.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'12',
// // //     //     title:sectionsContent.obj12.title,
// // //     //     link:sectionsContent.obj12.link,
// // //     //     content:[
// // //     //       sectionsContent.obj12.content,
// // //     //     ]
// // //     // },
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
// // //     // {
// // //     //     id:'1',
// // //     //     title:sectionsContent.obj1.title,
// // //     //     link:sectionsContent.obj1.link,
// // //     //     content:[
// // //     //       sectionsContent.obj1.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'1',
// // //     //     title:sectionsContent.obj1.title,
// // //     //     link:sectionsContent.obj1.link,
// // //     //     content:[
// // //     //       sectionsContent.obj1.content,
// // //     //     ]
// // //     // },
// // //     // {
// // //     //     id:'1',
// // //     //     title:sectionsContent.obj1.title,
// // //     //     link:sectionsContent.obj1.link,
// // //     //     content:[
// // //     //       sectionsContent.obj1.content,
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
// // //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Fundamental Subspaces</h1>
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


// // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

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
// //   "four fundamental subspaces",
// //   "column space",
// //   "row space",
// //   "null space",
// //   "left null space",
// //   "rank-nullity theorem",
// //   "orthogonal complements subspaces",
// //   "column space basis",
// //   "null space basis",
// //   "fundamental subspaces rank",
// //   "row space null space perpendicular",
// //   "dimension accounting matrix",
// //   "fundamental subspaces diagram",
// //   "matrix subspace structure"
// // ]
// //   // •

// // //   \u2022 First item
// // // \u2022 Second item

  
// // // <hr style="border-width:1px;"></hr>

// // // <hr style="color:blue;" />

// // // <hr style="border-color:#3498db; border-width:1px;" />



// // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
// //         //     {processContent(sectionsContent.normal.notation)}
// //         // </div>,


// // //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// // //     {processContent(sectionsContent.normal.parameters)}
// // // </div>,
        
// // //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// // //                   {processContent(sectionsContent.obj4.content)}
// // //                   </div>,


// // //  <div key={'dist'} style={{
// // //                     textAlign: 'center',
// // //                     transform: 'scale(0.98)',
// // //                     transformOrigin: 'center',
// // //                     marginTop:'50px',
// // //                     marginLeft:'-150px'
// // //                   }} dangerouslySetInnerHTML={{ 
// // //                     __html:   sectionContent.distributions.svg,
// // //                   }} />



// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj7 — comparison: ambient-space accounting (dimension sum + orthogonality, merged)
// // const obj7Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Ambient space</th>
// //       <th style="${tableHeaders.comparison}">Complementary pair</th>
// //       <th style="${tableHeaders.comparison}">Dimensions sum</th>
// //       <th style="${tableHeaders.comparison}">Orthogonality</th>
// //       <th style="${tableHeaders.comparison} text-align: center;">Running 3×4 example (r = 2)</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ (domain)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) &amp; Null(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r + (n − r) = n<br/><span style="font-size: 13px;">(rank-nullity theorem)</span></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) ⊥ Null(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 + 2 = 4</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝᵐ (codomain)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">Col(A) &amp; Null(Aᵀ)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">r + (m − r) = m<br/><span style="font-size: 13px;">(transpose analogue)</span></td>
// //       <td style="padding: 12px 15px; color: #34495e;">Col(A) ⊥ Null(Aᵀ)</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">2 + 1 = 3</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj9 — aggregation: matrix types × four subspaces
// // const obj9Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Matrix type</th>
// //       <th style="${tableHeaders.aggregation}">Col(A)</th>
// //       <th style="${tableHeaders.aggregation}">Row(A)</th>
// //       <th style="${tableHeaders.aggregation}">Null(A)</th>
// //       <th style="${tableHeaders.aggregation}">Null(Aᵀ)</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Full-rank square, <a href="/linear-algebra/matrix/inverse" style="${linkStyle}">invertible</a> (r = n = m)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all of ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all of ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>0</b>}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>0</b>}</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rank-1 m × n (r = 1)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a line in ℝᵐ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a line in ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperplane in ℝⁿ (dim n − 1)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperplane in ℝᵐ (dim m − 1)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric <a href="/linear-algebra/orthogonality/projections" style="${linkStyle}">projection</a> (A² = A, A = Aᵀ)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a subspace S of ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as Col(A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">orthogonal complement of S</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as Null(A)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Zero matrix m × n (r = 0)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} ⊂ ℝᵐ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} ⊂ ℝⁿ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">all of ℝⁿ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">all of ℝᵐ</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj10 — summary capstone: the four-subspace structural reference card
// // // obj10 — the four subspaces, paired by the space they live in
// // const fourSubspaceCard = {
// //   kicker: 'Vector spaces \u00B7 reference card',
// //   title: 'The four fundamental subspaces',
// //   tallyLabel: 'subspaces',
// //   intro: 'Two live in $\\mathbb{R}^n$ and two in $\\mathbb{R}^m$, and within each pair they are orthogonal complements. Every entry gives its dimension and how to compute a basis \u2014 all four come out of the same row reduction.',
// //   footnote: 'One reduction of $A$ yields all four bases. The pairing is what makes the picture close: $\\operatorname{Row}(A)$ and $\\operatorname{Null}(A)$ split the domain, $\\operatorname{Col}(A)$ and $\\operatorname{Null}(A^{\\mathsf{T}})$ split the codomain, and the two dimensions they share is the [rank](!/linear-algebra/matrix/rank) \u2014 which is why row rank equals column rank.',
// //   groups: [
// //     {
// //       heading: 'In the domain \u2014 \u211D\u207F',
// //       identities: [
// //         {
// //           name: 'Row space',
// //           anchor: '#3',
// //           formula: '$\\operatorname{Row}(A) = \\operatorname{Col}(A^{\\mathsf{T}})$',
// //           condition: 'dimension $r$ \u2014 the rank',
// //           note: 'Span of the rows. Row-reduce $A$ and take the **nonzero rows of the echelon form** \u2014 row operations preserve the row space exactly, which is why the reduced rows still span it. Note the contrast with the column space, where the echelon form must not be used.',
// //         },
// //         {
// //           name: 'Null space',
// //           anchor: '#4',
// //           formula: '$\\operatorname{Null}(A) = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$',
// //           condition: 'dimension $n - r$ \u2014 the nullity',
// //           note: 'Everything the matrix sends to zero. Reduce to RREF and set each free variable to $1$ in turn, the others to $0$ \u2014 one basis vector per free variable, which is where the count $n - r$ comes from.',
// //         },
// //       ],
// //     },
// //     {
// //       heading: 'In the codomain \u2014 \u211D\u1D50',
// //       identities: [
// //         {
// //           name: 'Column space',
// //           anchor: '#2',
// //           formula: '$\\operatorname{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\}$',
// //           condition: 'dimension $r$ \u2014 the rank',
// //           strict: true,
// //           note: 'The reachable outputs. Row-reduce to find which columns hold pivots, then take **those columns of the original matrix** $A$ \u2014 not of the echelon form. Row operations change the column space, so the reduced columns span something else entirely. This is the single most common error on the page.',
// //         },
// //         {
// //           name: 'Left null space',
// //           anchor: '#5',
// //           formula: '$\\operatorname{Null}(A^{\\mathsf{T}}) = \\{\\mathbf{y} : A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}\\}$',
// //           condition: 'dimension $m - r$',
// //           note: 'The directions no output ever reaches. Row-reduce $A^{\\mathsf{T}}$, or augment as $[A^{\\mathsf{T}} \\mid I_m]$ to get the combining coefficients as well. Named &quot;left&quot; because $A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}$ is the same as $\\mathbf{y}^{\\mathsf{T}}A = \\mathbf{0}^{\\mathsf{T}}$.',
// //         },
// //       ],
// //     },
// //     {
// //       heading: 'What ties the pairs together',
// //       identities: [
// //         {
// //           name: 'Domain split',
// //           anchor: '#6',
// //           anchorLabel: 'Dimension accounting',
// //           formula: '$r + (n - r) = n$',
// //           condition: 'rank\u2013nullity',
// //           key: true,
// //           note: 'The row space and null space are orthogonal complements in $\\mathbb{R}^n$, so their dimensions sum to $n$ and they meet only at the origin. Every vector in the domain splits uniquely into a part each.',
// //         },
// //         {
// //           name: 'Codomain split',
// //           anchor: '#7',
// //           anchorLabel: 'Orthogonal complements',
// //           formula: '$r + (m - r) = m$',
// //           condition: 'the transpose statement',
// //           key: true,
// //           note: 'The same accounting on the other side: column space and left null space are orthogonal complements in $\\mathbb{R}^m$. The shared $r$ is what makes the two splits one theorem rather than two.',
// //         },
// //       ],
// //     },
// //   ],
// // }

// // // ---------- SECTIONS ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Overview`,
// // //     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// // // The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// // // The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// // // A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$. The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// // // The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Column Space`,
// // //     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// // // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// // // The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// // // To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// // // ## Worked Example

// // // $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// // // Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// // // $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// // // The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Row Space`,
// // //     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// // // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // // It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// // // To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// // // ## Continuing the Example

// // // The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// // // A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `The Null Space`,
// // //     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// // // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // // It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// // // The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// // // To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// // // ## Continuing the Example

// // // The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `The Left Null Space`,
// // //     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// // // $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// // // Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// // // It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// // // The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// // // To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// // // ## Continuing the Example

// // // The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Dimension Accounting`,
// // //     content: `The four dimensions are not independent — they are locked together by the rank.

// // // In the domain $\\mathbb{R}^n$:

// // // $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// // // In the codomain $\\mathbb{R}^m$:

// // // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// // // The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// // // For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Orthogonal Complements`,
// // //     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// // // In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// // // In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// // // These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `The Big Picture`,
// // //     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// // // The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// // // The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// // // Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// // // On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// // // This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Examples Across Matrix Types`,
// // //     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// // // For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// // // For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// // // For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// // // For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Summary: The Four-Subspace Reference Card`,
// // //     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }

// // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

// // // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Overview`,
// //     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// // The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// // The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// // A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$:

// // @academic[formula_callout:Row Rank Equals Column Rank
// // $$\\dim(\\text{Row}\\,A) = \\dim(\\text{Col}\\,A) = \\text{rank}(A)$$
// // /linear-algebra/formulas#row_rank_equals_column_rank]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// // The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Column Space`,
// //     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// // The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// // To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// // Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// // $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// // The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Row Space`,
// //     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// // To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// // ## Continuing the Example

// // The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// // A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Null Space`,
// //     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// // The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// // To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// // ## Continuing the Example

// // The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Left Null Space`,
// //     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// // $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// // Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// // It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// // The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// // To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// // ## Continuing the Example

// // The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Dimension Accounting`,
// //     content: `The four dimensions are not independent — they are locked together by the rank:

// // @academic[formula_callout:Four Fundamental Subspaces Dimensions
// // $$\\begin{aligned} \\dim(\\text{Col}\\,A) &= r & \\dim(\\text{Row}\\,A) &= r \\\\ \\dim(\\text{Null}\\,A) &= n - r & \\dim(\\text{Null}\\,A^T) &= m - r \\end{aligned}$$
// // /linear-algebra/formulas#four_fundamental_subspaces_dimensions]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // In the domain $\\mathbb{R}^n$:

// // $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// // In the codomain $\\mathbb{R}^m$:

// // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// // The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// // For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Orthogonal Complements`,
// //     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// // In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// // In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// // These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Big Picture`,
// //     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// // The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// // The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// // Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// // On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// // This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Examples Across Matrix Types`,
// //     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// // For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// // For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// // For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// // For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: The Four-Subspace Reference Card`,
// //     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// //   const introContent = {
// //   title: `The Complete Structural Portrait of a Matrix`,
// //   content: `Every matrix defines four subspaces — two in the domain and two in the codomain — whose dimensions and orthogonality relationships form a complete picture of the linear map. The rank governs all four dimensions, and the four subspaces together account for every vector in both spaces.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What are the four fundamental subspaces of a matrix?",
// //     answer: "Every m×n matrix A defines four subspaces: the column space (dimension r, in Rᵐ), the row space (dimension r, in Rⁿ), the null space (dimension n−r, in Rⁿ), and the left null space (dimension m−r, in Rᵐ). The rank r controls all four dimensions.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "How do you find a basis for the column space?",
// //     answer: "Row reduce A and identify the pivot columns. The corresponding columns of the original matrix A (not the echelon form) form a basis for the column space. The number of pivot columns equals the rank.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How do you find a basis for the null space?",
// //     answer: "Reduce A to RREF and identify the free variables. Set each free variable to 1 (others to 0) and solve for the pivot variables. Each free variable produces one basis vector for the null space. The null space dimension is n minus the rank.",
// //     sectionId: "4"
// //   },
// //   obj4: {
// //     question: "How are the four subspaces related by orthogonality?",
// //     answer: "The row space and null space are orthogonal complements in Rⁿ — every null space vector is perpendicular to every row. The column space and left null space are orthogonal complements in Rᵐ. Every vector in either ambient space decomposes uniquely into components from each complementary pair.",
// //     sectionId: "7"
// //   },
// //   obj5: {
// //     question: "What is the big picture of the four fundamental subspaces?",
// //     answer: "The matrix maps the row space bijectively onto the column space (the useful part) and sends the entire null space to zero (the destroyed part). On the codomain side, the column space is reachable and the left null space is unreachable. This decomposition completely describes the geometry of any linear map.",
// //     sectionId: "8"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Four Fundamental Subspaces",
// //     "description": "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces",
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
// //       "name": "Four Fundamental Subspaces"
// //     },
// //     "teaches": [
// //       "Column space as the set of reachable outputs",
// //       "Row space and its preservation under row reduction",
// //       "Null space and the failure of injectivity",
// //       "Left null space and the failure of surjectivity",
// //       "Dimension accounting: rank controls all four",
// //       "Orthogonal complement pairing",
// //       "Row space maps bijectively onto column space",
// //       "Examples across invertible, rank-1, and projection matrices",
// //       "Unified four-subspace reference card by ambient space, dimension, and basis method"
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
// //         "name": "Vector Spaces",
// //         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Fundamental Subspaces",
// //         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces"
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
// //     obj7Table,
// //     obj9Table,
// //     fourSubspaceCard,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Four Fundamental Subspaces of a Matrix | Learn Math Class",
// //       description: "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/vector-spaces/fundamental-spaces",
// //       name: "Four Fundamental Subspaces"
// //     },
// //   }
// // }
// //    }

// // export default function FundamentalSubspacesPage({seoData, sectionsContent, introContent, obj7Table, obj9Table, fourSubspaceCard, faqQuestions, schemas}) {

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
// //           <DiagramFrame
// //             key={'obj10-diagram'}
// //             id="four-subspace-card"
// //             title="The four fundamental subspaces"
// //             source="/linear-algebra/vector-spaces/fundamental-spaces"
// //           >
// //             <IdentitySheet data={fourSubspaceCard} theme="navy" variant="ledger" />
// //           </DiagramFrame>,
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
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Fundamental Subspaces</h1>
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




// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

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
//   "four fundamental subspaces",
//   "column space",
//   "row space",
//   "null space",
//   "left null space",
//   "rank-nullity theorem",
//   "orthogonal complements subspaces",
//   "column space basis",
//   "null space basis",
//   "fundamental subspaces rank",
//   "row space null space perpendicular",
//   "dimension accounting matrix",
//   "fundamental subspaces diagram",
//   "matrix subspace structure"
// ]
//   // •

// //   \u2022 First item
// // \u2022 Second item

  
// // <hr style="border-width:1px;"></hr>

// // <hr style="color:blue;" />

// // <hr style="border-color:#3498db; border-width:1px;" />



// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//         //     {processContent(sectionsContent.normal.notation)}
//         // </div>,


// //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// //     {processContent(sectionsContent.normal.parameters)}
// // </div>,
        
// //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// //                   {processContent(sectionsContent.obj4.content)}
// //                   </div>,


// //  <div key={'dist'} style={{
// //                     textAlign: 'center',
// //                     transform: 'scale(0.98)',
// //                     transformOrigin: 'center',
// //                     marginTop:'50px',
// //                     marginLeft:'-150px'
// //                   }} dangerouslySetInnerHTML={{ 
// //                     __html:   sectionContent.distributions.svg,
// //                   }} />



// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj7 — comparison: ambient-space accounting (dimension sum + orthogonality, merged)
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Ambient space</th>
//       <th style="${tableHeaders.comparison}">Complementary pair</th>
//       <th style="${tableHeaders.comparison}">Dimensions sum</th>
//       <th style="${tableHeaders.comparison}">Orthogonality</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Running 3×4 example (r = 2)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ (domain)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) &amp; Null(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r + (n − r) = n<br/><span style="font-size: 13px;">(rank-nullity theorem)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) ⊥ Null(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 + 2 = 4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝᵐ (codomain)</td>
//       <td style="padding: 12px 15px; color: #34495e;">Col(A) &amp; Null(Aᵀ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">r + (m − r) = m<br/><span style="font-size: 13px;">(transpose analogue)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">Col(A) ⊥ Null(Aᵀ)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">2 + 1 = 3</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — aggregation: matrix types × four subspaces
// const subspacesByType = {
//   kicker: 'Vector spaces \u00B7 worked cases',
//   title: 'The four subspaces, by matrix type',
//   tallyLabel: 'cases',
//   intro: 'Three matrices with the same four subspaces computed for each. The point is the pattern across them \u2014 how much of each space collapses as the rank falls.',
//   footnote: 'Rank is the only variable. At $r = n$ nothing is lost and both null spaces are trivial; at $r = 1$ almost everything is lost and the null spaces are hyperplanes. Every row obeys $r + \\text{nullity} = n$ on the domain side and $r + \\text{left nullity} = m$ on the codomain side \u2014 the [dimension accounting](#6) with three sets of numbers substituted in.',
//   slots: [
//     { key: 'col',     label: 'Col(A)' },
//     { key: 'row',     label: 'Row(A)' },
//     { key: 'nul',     label: 'Null(A)' },
//     { key: 'leftNul', label: 'Null(A\u1D40)' },
//   ],
//   groups: [
//     {
//       heading: 'Nothing collapses',
//       types: [
//         {
//           name: 'Invertible square',
//           anchor: '#9',
//           shape: 'identity',
//           condition: '$r = n = m$',
//           properties: {
//             col: 'all of $\\mathbb{R}^n$',
//             row: 'all of $\\mathbb{R}^n$',
//             nul: '$\\{\\mathbf{0}\\}$',
//             leftNul: '$\\{\\mathbf{0}\\}$',
//           },
//           note: 'Both null spaces are trivial, which is the same statement as invertibility \u2014 see the [equivalence](!/linear-algebra/matrix/inverse). The map reaches everything and destroys nothing, so the four-subspace picture degenerates to two full spaces.',
//         },
//       ],
//     },
//     {
//       heading: 'Almost everything collapses',
//       types: [
//         {
//           name: 'Rank one',
//           anchor: '#9',
//           shape: 'dense',
//           condition: '$A = \\mathbf{u}\\mathbf{v}^{\\mathsf{T}}$, $r = 1$',
//           properties: {
//             col: 'the line through $\\mathbf{u}$',
//             row: 'the line through $\\mathbf{v}$',
//             nul: 'hyperplane, $\\dim = n - 1$',
//             leftNul: 'hyperplane, $\\dim = m - 1$',
//           },
//           note: 'The opposite extreme. One direction survives in each space and everything else collapses \u2014 the null space is the entire hyperplane orthogonal to $\\mathbf{v}$, which is as much as a nonzero matrix can destroy.',
//         },
//       ],
//     },
//     {
//       heading: 'Collapse split evenly',
//       types: [
//         {
//           name: 'Symmetric projection',
//           anchor: '#9',
//           shape: 'block',
//           condition: '$A^2 = A$, $A = A^{\\mathsf{T}}$',
//           properties: {
//             col: 'the target subspace $S$',
//             row: 'the same as $\\operatorname{Col}(A)$',
//             nul: '$S^{\\perp}$',
//             leftNul: 'the same as $\\operatorname{Null}(A)$',
//           },
//           note: 'Symmetry collapses the four spaces into two: row space equals column space, and left null equals null. This is the only row where that happens, and it is what makes a [projection](!/linear-algebra/orthogonality/projections) decompose $\\mathbb{R}^n$ into $S \\oplus S^{\\perp}$ so cleanly.',
//         },
//       ],
//     },
//   ],
// }

// // obj10 — summary capstone: the four-subspace structural reference card
// // obj10 — the four subspaces, paired by the space they live in
// const fourSubspaceCard = {
//   kicker: 'Vector spaces \u00B7 reference card',
//   title: 'The four fundamental subspaces',
//   tallyLabel: 'subspaces',
//   intro: 'Two live in $\\mathbb{R}^n$ and two in $\\mathbb{R}^m$, and within each pair they are orthogonal complements. Every entry gives its dimension and how to compute a basis \u2014 all four come out of the same row reduction.',
//   footnote: 'One reduction of $A$ yields all four bases. The pairing is what makes the picture close: $\\operatorname{Row}(A)$ and $\\operatorname{Null}(A)$ split the domain, $\\operatorname{Col}(A)$ and $\\operatorname{Null}(A^{\\mathsf{T}})$ split the codomain, and the two dimensions they share is the [rank](!/linear-algebra/matrix/rank) \u2014 which is why row rank equals column rank.',
//   groups: [
//     {
//       heading: 'In the domain \u2014 \u211D\u207F',
//       identities: [
//         {
//           name: 'Row space',
//           anchor: '#3',
//           formula: '$\\operatorname{Row}(A) = \\operatorname{Col}(A^{\\mathsf{T}})$',
//           condition: 'dimension $r$ \u2014 the rank',
//           note: 'Span of the rows. Row-reduce $A$ and take the **nonzero rows of the echelon form** \u2014 row operations preserve the row space exactly, which is why the reduced rows still span it. Note the contrast with the column space, where the echelon form must not be used.',
//         },
//         {
//           name: 'Null space',
//           anchor: '#4',
//           formula: '$\\operatorname{Null}(A) = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$',
//           condition: 'dimension $n - r$ \u2014 the nullity',
//           note: 'Everything the matrix sends to zero. Reduce to RREF and set each free variable to $1$ in turn, the others to $0$ \u2014 one basis vector per free variable, which is where the count $n - r$ comes from.',
//         },
//       ],
//     },
//     {
//       heading: 'In the codomain \u2014 \u211D\u1D50',
//       identities: [
//         {
//           name: 'Column space',
//           anchor: '#2',
//           formula: '$\\operatorname{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\}$',
//           condition: 'dimension $r$ \u2014 the rank',
//           strict: true,
//           note: 'The reachable outputs. Row-reduce to find which columns hold pivots, then take **those columns of the original matrix** $A$ \u2014 not of the echelon form. Row operations change the column space, so the reduced columns span something else entirely. This is the single most common error on the page.',
//         },
//         {
//           name: 'Left null space',
//           anchor: '#5',
//           formula: '$\\operatorname{Null}(A^{\\mathsf{T}}) = \\{\\mathbf{y} : A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}\\}$',
//           condition: 'dimension $m - r$',
//           note: 'The directions no output ever reaches. Row-reduce $A^{\\mathsf{T}}$, or augment as $[A^{\\mathsf{T}} \\mid I_m]$ to get the combining coefficients as well. Named &quot;left&quot; because $A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}$ is the same as $\\mathbf{y}^{\\mathsf{T}}A = \\mathbf{0}^{\\mathsf{T}}$.',
//         },
//       ],
//     },
//     {
//       heading: 'What ties the pairs together',
//       identities: [
//         {
//           name: 'Domain split',
//           anchor: '#6',
//           anchorLabel: 'Dimension accounting',
//           formula: '$r + (n - r) = n$',
//           condition: 'rank\u2013nullity',
//           key: true,
//           note: 'The row space and null space are orthogonal complements in $\\mathbb{R}^n$, so their dimensions sum to $n$ and they meet only at the origin. Every vector in the domain splits uniquely into a part each.',
//         },
//         {
//           name: 'Codomain split',
//           anchor: '#7',
//           anchorLabel: 'Orthogonal complements',
//           formula: '$r + (m - r) = m$',
//           condition: 'the transpose statement',
//           key: true,
//           note: 'The same accounting on the other side: column space and left null space are orthogonal complements in $\\mathbb{R}^m$. The shared $r$ is what makes the two splits one theorem rather than two.',
//         },
//       ],
//     },
//   ],
// }

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Overview`,
// //     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// // The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// // The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// // A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$. The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// // The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Column Space`,
// //     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// // $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// // It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// // The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// // To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// // ## Worked Example

// // $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// // Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// // $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// // The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Row Space`,
// //     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// // $$\\text{Row}(A) = \\text{Col}(A^T)$$

// // It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// // To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// // ## Continuing the Example

// // The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// // A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Null Space`,
// //     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// // $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// // It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// // The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// // To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// // ## Continuing the Example

// // The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Left Null Space`,
// //     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// // $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// // Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// // It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// // The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// // To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// // ## Continuing the Example

// // The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Dimension Accounting`,
// //     content: `The four dimensions are not independent — they are locked together by the rank.

// // In the domain $\\mathbb{R}^n$:

// // $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// // In the codomain $\\mathbb{R}^m$:

// // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// // The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// // For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Orthogonal Complements`,
// //     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// // In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// // In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// // These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Big Picture`,
// //     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// // The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// // The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// // Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// // On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// // This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Examples Across Matrix Types`,
// //     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// // For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// // For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// // For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// // For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: The Four-Subspace Reference Card`,
// //     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Overview`,
//     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$:

// @academic[formula_callout:Row Rank Equals Column Rank
// $$\\dim(\\text{Row}\\,A) = \\dim(\\text{Col}\\,A) = \\text{rank}(A)$$
// /linear-algebra/formulas#row_rank_equals_column_rank]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Column Space`,
//     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Row Space`,
//     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// $$\\text{Row}(A) = \\text{Col}(A^T)$$

// It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// ## Continuing the Example

// The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Null Space`,
//     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// ## Continuing the Example

// The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Left Null Space`,
//     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// ## Continuing the Example

// The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dimension Accounting`,
//     content: `The four dimensions are not independent — they are locked together by the rank:

// @academic[formula_callout:Four Fundamental Subspaces Dimensions
// $$\\begin{aligned} \\dim(\\text{Col}\\,A) &= r & \\dim(\\text{Row}\\,A) &= r \\\\ \\dim(\\text{Null}\\,A) &= n - r & \\dim(\\text{Null}\\,A^T) &= m - r \\end{aligned}$$
// /linear-algebra/formulas#four_fundamental_subspaces_dimensions]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// In the domain $\\mathbb{R}^n$:

// $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// In the codomain $\\mathbb{R}^m$:

// $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Orthogonal Complements`,
//     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Big Picture`,
//     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Examples Across Matrix Types`,
//     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: The Four-Subspace Reference Card`,
//     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


//   const introContent = {
//   title: `The Complete Structural Portrait of a Matrix`,
//   content: `Every matrix defines four subspaces — two in the domain and two in the codomain — whose dimensions and orthogonality relationships form a complete picture of the linear map. The rank governs all four dimensions, and the four subspaces together account for every vector in both spaces.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What are the four fundamental subspaces of a matrix?",
//     answer: "Every m×n matrix A defines four subspaces: the column space (dimension r, in Rᵐ), the row space (dimension r, in Rⁿ), the null space (dimension n−r, in Rⁿ), and the left null space (dimension m−r, in Rᵐ). The rank r controls all four dimensions.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you find a basis for the column space?",
//     answer: "Row reduce A and identify the pivot columns. The corresponding columns of the original matrix A (not the echelon form) form a basis for the column space. The number of pivot columns equals the rank.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you find a basis for the null space?",
//     answer: "Reduce A to RREF and identify the free variables. Set each free variable to 1 (others to 0) and solve for the pivot variables. Each free variable produces one basis vector for the null space. The null space dimension is n minus the rank.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "How are the four subspaces related by orthogonality?",
//     answer: "The row space and null space are orthogonal complements in Rⁿ — every null space vector is perpendicular to every row. The column space and left null space are orthogonal complements in Rᵐ. Every vector in either ambient space decomposes uniquely into components from each complementary pair.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "What is the big picture of the four fundamental subspaces?",
//     answer: "The matrix maps the row space bijectively onto the column space (the useful part) and sends the entire null space to zero (the destroyed part). On the codomain side, the column space is reachable and the left null space is unreachable. This decomposition completely describes the geometry of any linear map.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Four Fundamental Subspaces",
//     "description": "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces",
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
//       "name": "Four Fundamental Subspaces"
//     },
//     "teaches": [
//       "Column space as the set of reachable outputs",
//       "Row space and its preservation under row reduction",
//       "Null space and the failure of injectivity",
//       "Left null space and the failure of surjectivity",
//       "Dimension accounting: rank controls all four",
//       "Orthogonal complement pairing",
//       "Row space maps bijectively onto column space",
//       "Examples across invertible, rank-1, and projection matrices",
//       "Unified four-subspace reference card by ambient space, dimension, and basis method"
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
//         "name": "Vector Spaces",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Fundamental Subspaces",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces"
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
//     obj7Table,
//     subspacesByType,
//     fourSubspaceCard,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Four Fundamental Subspaces of a Matrix | Learn Math Class",
//       description: "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/fundamental-spaces",
//       name: "Four Fundamental Subspaces"
//     },
//   }
// }
//    }

// export default function FundamentalSubspacesPage({seoData, sectionsContent, introContent, obj7Table, subspacesByType, fourSubspaceCard, faqQuestions, schemas}) {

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
//           <DiagramFrame
//             key={'obj9-diagram'}
//             id="subspaces-by-type"
//             title="The four subspaces, by matrix type"
//             source="/linear-algebra/vector-spaces/fundamental-spaces"
//           >
//             <ObjectTypeProfile data={subspacesByType} theme="navy" variant="grid" />
//           </DiagramFrame>,
//           `The third row is the one that does something the others do not. Symmetry makes $\\operatorname{Row}(A) = \\operatorname{Col}(A)$ and $\\operatorname{Null}(A^{\\mathsf{T}}) = \\operatorname{Null}(A)$, so the four subspaces become two — and the two that remain are orthogonal complements of each other. That is exactly the decomposition $\\mathbb{R}^n = S \\oplus S^{\\perp}$ a projection performs, read off the subspace structure rather than from the projection formula.`,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           <DiagramFrame
//             key={'obj10-diagram'}
//             id="four-subspace-card"
//             title="The four fundamental subspaces"
//             source="/linear-algebra/vector-spaces/fundamental-spaces"
//           >
//             <IdentitySheet data={fourSubspaceCard} theme="navy" variant="ledger" />
//           </DiagramFrame>,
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
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Fundamental Subspaces</h1>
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



// tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import DimensionLedger from '@/app/components/infographics/linear-algebra/DimensionLedger'
import FourSubspaceMap from '@/app/components/infographics/linear-algebra/FourSubspaceMap'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import subspacesDiagrams from '@/app/components/linear-algebra copy/matrix/subspacesDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The four fundamental subspaces of a matrix: the column space, row space, null space and left null space. The page shows how to find a basis for each, accounts for their dimensions through rank, pairs them as orthogonal complements, and draws the big picture across different matrix types.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="30" height="22" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="23" y="22" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">C(A)</text><rect x="42" y="8" width="30" height="22" rx="3" fill="#E9F3DD" stroke="#27500A" stroke-width="0.9"/><text x="57" y="22" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">R(A)</text><rect x="8" y="36" width="30" height="22" rx="3" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="23" y="50" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">N(A)</text><rect x="42" y="36" width="30" height="22" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="0.9"/><text x="57" y="50" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">N(A&#7488;)</text><text x="40" y="72" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">four fundamental subspaces</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Orthogonal Complements"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Ambient space","features":[{"id":"c1","name":"Complementary pair","type":"text"},{"id":"c2","name":"Dimensions sum","type":"text"},{"id":"c3","name":"Orthogonality","type":"text"},{"id":"c4","name":"Running 3×4 example (r = 2)","type":"text"}],"items":[{"id":"r1","name":"ℝⁿ (domain)","values":{"c1":"Row(A) & Null(A)","c2":"r + (n − r) = n (rank-nullity theorem)","c3":"Row(A) ⊥ Null(A)","c4":"2 + 2 = 4"}},{"id":"r2","name":"ℝᵐ (codomain)","values":{"c1":"Col(A) & Null(Aᵀ)","c2":"r + (m − r) = m (transpose analogue)","c3":"Col(A) ⊥ Null(Aᵀ)","c4":"2 + 1 = 3"}}]};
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
      { skill: "Find the four fundamental subspaces", href: "/linear-algebra/vector-spaces/methods/fundamental-subspaces", desc: "One row reduction gives bases for the column space, row space, null space and left null space.", level: "composite", here: "#1" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite" },
      { skill: "Find the dimension of a subspace", href: "/linear-algebra/vector-spaces/methods/dimension", desc: "Count the vectors in a basis: the rank for a span, n minus the rank for a solution set.", level: "composite" },
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite" },
      { skill: "Solve a homogeneous system", href: "/linear-algebra/linear-systems/methods/homogeneous-systems", desc: "Ax = 0 always has the zero solution; reduce A and write the null space with one vector per free variable.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/fundamental-spaces')
const keyWords = [
  "four fundamental subspaces",
  "column space",
  "row space",
  "null space",
  "left null space",
  "rank-nullity theorem",
  "orthogonal complements subspaces",
  "column space basis",
  "null space basis",
  "fundamental subspaces rank",
  "row space null space perpendicular",
  "dimension accounting matrix",
  "fundamental subspaces diagram",
  "matrix subspace structure"
]
  // •

//   \u2022 First item
// \u2022 Second item

  
// <hr style="border-width:1px;"></hr>

// <hr style="color:blue;" />

// <hr style="border-color:#3498db; border-width:1px;" />



// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,


//   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,
        
//  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,


//  <div key={'dist'} style={{
//                     textAlign: 'center',
//                     transform: 'scale(0.98)',
//                     transformOrigin: 'center',
//                     marginTop:'50px',
//                     marginLeft:'-150px'
//                   }} dangerouslySetInnerHTML={{ 
//                     __html:   sectionContent.distributions.svg,
//                   }} />



const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj7 — comparison: ambient-space accounting (dimension sum + orthogonality, merged)
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Ambient space</th>
      <th style="${tableHeaders.comparison}">Complementary pair</th>
      <th style="${tableHeaders.comparison}">Dimensions sum</th>
      <th style="${tableHeaders.comparison}">Orthogonality</th>
      <th style="${tableHeaders.comparison} text-align: center;">Running 3×4 example (r = 2)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ (domain)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) &amp; Null(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r + (n − r) = n<br/><span style="font-size: 13px;">(rank-nullity theorem)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Row(A) ⊥ Null(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 + 2 = 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝᵐ (codomain)</td>
      <td style="padding: 12px 15px; color: #34495e;">Col(A) &amp; Null(Aᵀ)</td>
      <td style="padding: 12px 15px; color: #34495e;">r + (m − r) = m<br/><span style="font-size: 13px;">(transpose analogue)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">Col(A) ⊥ Null(Aᵀ)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">2 + 1 = 3</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation: matrix types × four subspaces
const subspacesByType = {
  kicker: 'Vector spaces \u00B7 worked cases',
  title: 'The four subspaces, by matrix type',
  tallyLabel: 'cases',
  intro: 'Three matrices with the same four subspaces computed for each. The point is the pattern across them \u2014 how much of each space collapses as the rank falls.',
  footnote: 'Rank is the only variable. At $r = n$ nothing is lost and both null spaces are trivial; at $r = 1$ almost everything is lost and the null spaces are hyperplanes. Every row obeys $r + \\text{nullity} = n$ on the domain side and $r + \\text{left nullity} = m$ on the codomain side \u2014 the [dimension accounting](#6) with three sets of numbers substituted in.',
  slots: [
    { key: 'col',     label: 'Col(A)' },
    { key: 'row',     label: 'Row(A)' },
    { key: 'nul',     label: 'Null(A)' },
    { key: 'leftNul', label: 'Null(A\u1D40)' },
  ],
  groups: [
    {
      heading: 'Nothing collapses',
      types: [
        {
          name: 'Invertible square',
          anchor: '#9',
          shape: 'identity',
          condition: '$r = n = m$',
          properties: {
            col: 'all of $\\mathbb{R}^n$',
            row: 'all of $\\mathbb{R}^n$',
            nul: '$\\{\\mathbf{0}\\}$',
            leftNul: '$\\{\\mathbf{0}\\}$',
          },
          note: 'Both null spaces are trivial, which is the same statement as invertibility \u2014 see the [equivalence](!/linear-algebra/matrix/inverse). The map reaches everything and destroys nothing, so the four-subspace picture degenerates to two full spaces.',
        },
      ],
    },
    {
      heading: 'Almost everything collapses',
      types: [
        {
          name: 'Rank one',
          anchor: '#9',
          shape: 'dense',
          condition: '$A = \\mathbf{u}\\mathbf{v}^{\\mathsf{T}}$, $r = 1$',
          properties: {
            col: 'the line through $\\mathbf{u}$',
            row: 'the line through $\\mathbf{v}$',
            nul: 'hyperplane, $\\dim = n - 1$',
            leftNul: 'hyperplane, $\\dim = m - 1$',
          },
          note: 'The opposite extreme. One direction survives in each space and everything else collapses \u2014 the null space is the entire hyperplane orthogonal to $\\mathbf{v}$, which is as much as a nonzero matrix can destroy.',
        },
      ],
    },
    {
      heading: 'Collapse split evenly',
      types: [
        {
          name: 'Symmetric projection',
          anchor: '#9',
          shape: 'block',
          condition: '$A^2 = A$, $A = A^{\\mathsf{T}}$',
          properties: {
            col: 'the target subspace $S$',
            row: 'the same as $\\operatorname{Col}(A)$',
            nul: '$S^{\\perp}$',
            leftNul: 'the same as $\\operatorname{Null}(A)$',
          },
          note: 'Symmetry collapses the four spaces into two: row space equals column space, and left null equals null. This is the only row where that happens, and it is what makes a [projection](!/linear-algebra/orthogonality/projections) decompose $\\mathbb{R}^n$ into $S \\oplus S^{\\perp}$ so cleanly.',
        },
      ],
    },
  ],
}

// obj10 — summary capstone: the four-subspace structural reference card
// obj10 — the four subspaces, paired by the space they live in
const fourSubspaceCard = {
  kicker: 'Vector spaces \u00B7 reference card',
  title: 'The four fundamental subspaces',
  tallyLabel: 'subspaces',
  intro: 'Two live in $\\mathbb{R}^n$ and two in $\\mathbb{R}^m$, and within each pair they are orthogonal complements. Every entry gives its dimension and how to compute a basis \u2014 all four come out of the same row reduction.',
  footnote: 'One reduction of $A$ yields all four bases. The pairing is what makes the picture close: $\\operatorname{Row}(A)$ and $\\operatorname{Null}(A)$ split the domain, $\\operatorname{Col}(A)$ and $\\operatorname{Null}(A^{\\mathsf{T}})$ split the codomain, and the two dimensions they share is the [rank](!/linear-algebra/matrix/rank) \u2014 which is why row rank equals column rank.',
  groups: [
    {
      heading: 'In the domain \u2014 \u211D\u207F',
      identities: [
        {
          name: 'Row space',
          anchor: '#3',
          formula: '$\\operatorname{Row}(A) = \\operatorname{Col}(A^{\\mathsf{T}})$',
          condition: 'dimension $r$ \u2014 the rank',
          note: 'Span of the rows. Row-reduce $A$ and take the **nonzero rows of the echelon form** \u2014 row operations preserve the row space exactly, which is why the reduced rows still span it. Note the contrast with the column space, where the echelon form must not be used.',
        },
        {
          name: 'Null space',
          anchor: '#4',
          formula: '$\\operatorname{Null}(A) = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$',
          condition: 'dimension $n - r$ \u2014 the nullity',
          note: 'Everything the matrix sends to zero. Reduce to RREF and set each free variable to $1$ in turn, the others to $0$ \u2014 one basis vector per free variable, which is where the count $n - r$ comes from.',
        },
      ],
    },
    {
      heading: 'In the codomain \u2014 \u211D\u1D50',
      identities: [
        {
          name: 'Column space',
          anchor: '#2',
          formula: '$\\operatorname{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\}$',
          condition: 'dimension $r$ \u2014 the rank',
          strict: true,
          note: 'The reachable outputs. Row-reduce to find which columns hold pivots, then take **those columns of the original matrix** $A$ \u2014 not of the echelon form. Row operations change the column space, so the reduced columns span something else entirely. This is the single most common error on the page.',
        },
        {
          name: 'Left null space',
          anchor: '#5',
          formula: '$\\operatorname{Null}(A^{\\mathsf{T}}) = \\{\\mathbf{y} : A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}\\}$',
          condition: 'dimension $m - r$',
          note: 'The directions no output ever reaches. Row-reduce $A^{\\mathsf{T}}$, or augment as $[A \\mid I_m]$ to get the combining coefficients as well. Named &quot;left&quot; because $A^{\\mathsf{T}}\\mathbf{y} = \\mathbf{0}$ is the same as $\\mathbf{y}^{\\mathsf{T}}A = \\mathbf{0}^{\\mathsf{T}}$.',
        },
      ],
    },
    {
      heading: 'What ties the pairs together',
      identities: [
        {
          name: 'Domain split',
          anchor: '#6',
          anchorLabel: 'Dimension accounting',
          formula: '$r + (n - r) = n$',
          condition: 'rank\u2013nullity',
          key: true,
          note: 'The row space and null space are orthogonal complements in $\\mathbb{R}^n$, so their dimensions sum to $n$ and they meet only at the origin. Every vector in the domain splits uniquely into a part each.',
        },
        {
          name: 'Codomain split',
          anchor: '#7',
          anchorLabel: 'Orthogonal complements',
          formula: '$r + (m - r) = m$',
          condition: 'the transpose statement',
          key: true,
          note: 'The same accounting on the other side: column space and left null space are orthogonal complements in $\\mathbb{R}^m$. The shared $r$ is what makes the two splits one theorem rather than two.',
        },
      ],
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Overview`,
//     content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

// The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

// The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

// A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$. The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

// The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Column Space`,
//     content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

// $$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$

// It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

// The column space answers the solvability question: $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b} \\in \\text{Col}(A)$. Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

// To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but the original columns are the actual vectors in $\\mathbb{R}^m$ that span the column space.

// ## Worked Example

// $$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & 0 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$

// Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

// $$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$

// The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Row Space`,
//     content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

// $$\\text{Row}(A) = \\text{Col}(A^T)$$

// It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

// To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, preserving the row space. The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

// ## Continuing the Example

// The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

// A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Null Space`,
//     content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

// $$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$

// It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

// The null space measures the failure of injectivity. If $\\text{Null}(A) = \\{\\mathbf{0}\\}$, the map is injective — different inputs produce different outputs. If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

// To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and identify the free variables. Each free variable is set to $1$ (with the others at $0$), and the corresponding solution is one basis vector for the null space.

// ## Continuing the Example

// The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Left Null Space`,
//     content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

// $$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$

// Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

// It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

// The left null space measures the failure of surjectivity. If $\\text{Null}(A^T) = \\{\\mathbf{0}\\}$, the column space is all of $\\mathbb{R}^m$ and $A\\mathbf{x} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$. If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.

// To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by row reducing $A^T$. Alternatively, row reduce $[A^T \\mid I_m]$ — the identity block tracks the row operations, and the bottom portion of the result reveals the left null space.

// ## Continuing the Example

// The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dimension Accounting`,
//     content: `The four dimensions are not independent — they are locked together by the rank.

// In the domain $\\mathbb{R}^n$:

// $$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$

// In the codomain $\\mathbb{R}^m$:

// $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$

// The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that the four subspaces account for every dimension of both the domain and the codomain — nothing is missing and nothing is double-counted.

// For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Orthogonal Complements`,
//     content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

// In $\\mathbb{R}^n$, the row space and the null space are orthogonal complements. Every vector in the null space is perpendicular to every row of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

// In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

// These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Big Picture`,
//     content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

// The matrix $A$ maps the row space onto the column space. This restriction is a bijection — every vector in the row space has a unique image in the column space, and every vector in the column space comes from exactly one row-space vector. The rank $r$ is the dimension of both spaces, and this bijection is the "useful part" of the map.

// The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

// Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

// On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

// This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Examples Across Matrix Types`,
//     content: `The four-subspace structure varies dramatically with the properties of the matrix.

// For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

// For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

// For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

// For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: The Four-Subspace Reference Card`,
//     content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj9 aggregation, obj10 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Overview") — template A, definition
// last. Running instance: the 3 × 2 rank-1 matrix with rows (1, 2), (2, 4),
// (3, 6) and its four subspaces. Old obj1 text is kept in sectionsContent.obj1,
// unused; its seven passages, the formula box and link and the subspace tree
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciFourTable = ciTableOpen(['subspace', 'lives in', 'for this A', 'dimension']) +
  ciRow(['column space', 'R³', 'multiples of (1, 2, 3)', '1']) +
  ciRow(['left null space', 'R³', 'the plane y₁ + 2y₂ + 3y₃ = 0', '2'], { shade: true }) +
  ciRow(['row space', 'R²', 'multiples of (1, 2)', '1']) +
  ciRow(['null space', 'R²', 'multiples of (−2, 1)', '1'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Overview`,
    content: `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):

The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.

The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.

A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$:

@academic[formula_callout:Row Rank Equals Column Rank
$$\\dim(\\text{Row}\\,A) = \\dim(\\text{Col}\\,A) = \\text{rank}(A)$$
/linear-algebra/formulas#row_rank_equals_column_rank]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.

The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Notation for the Four Subspaces`,
    lead: `Operator names that vary by author, one subspace that never got a mark of its own, and the barred arrow that points at elements instead of spaces.`,
    inherited: `$\\text{Span}$ and its braces — [span notation](!/linear-algebra/vector-spaces/span#notation); $A^{T}$ and $(a_{ij})$ — [matrix notation](!/linear-algebra/matrix/operations#notation); $\\dim$ — the [dimension](!/linear-algebra/vector-spaces/dimension) page.`,
    entries: [
      {
        id: 'subspace-operator-names',
        tex: `$\\text{Col}(A)$ · $\\text{Row}(A)$ · $\\text{Null}(A)$`,
        read: `The column space, row space, and null space of A`,
        means: `Word-fragment operators, each defined in its own section below. The names vary by author more than almost any notation on this site: Strang writes $C(A)$, $N(A)$; others $\\operatorname{col} A$, $\\operatorname{null} A$; the transformations tribe says $\\operatorname{im}$ and $\\ker$ for the same two spaces.`,
        cases: `$\\ker A = \\text{Null}(A)$ and $\\operatorname{im} A = \\text{Col}(A)$ exactly — the [kernel and image](!/linear-algebra/transformations/image-kernel) vocabulary, one concept wearing map-clothing instead of matrix-clothing. The [kernel and image 2D visualizer](!/linear-algebra/visual-tools/kernel-image-2d) draws both for a 2 by 2 matrix.`,
        alsoWritten: `$R(A)$ — and here the naming wars draw blood: some texts mean the **range** (column space), others the **row** space. Same letter, two of the four subspaces; only the surrounding text decides.`,
        confusedWith: `Functions of $A$. $\\text{Col}(A)$ returns a subspace, not a number or matrix — these operators change species, like $\\det$ but landing on sets.`,
      },
      {
        id: 'markless-left-null',
        tex: `$\\text{Null}(A^{T})$`,
        read: `The left null space — written through the transpose`,
        means: `The one fundamental subspace that never received a mark of its own: it is always spelled via another space's notation. The name “left” comes from its other spelling — solutions of $\\mathbf{y}^{T}A = \\mathbf{0}^{T}$, where $\\mathbf{y}$ multiplies $A$ from the **left**.`,
        cases: `Both spellings appear in **The Left Null Space** below; the transpose form wins in computations (reuse the null-space algorithm on $A^{T}$), the left-multiplication form explains the name.`,
        alsoWritten: `$\\operatorname{coker} A$ — the cokernel, in advanced texts; the everyday literature simply lives with the compound notation.`,
        confusedWith: `A new operation. Nothing new is happening — it is the ordinary null space of the ordinary transpose; the compound name is bookkeeping, not machinery.`,
      },
      {
        id: 'mapsto-arrow',
        tex: `$\\mathbf{x} \\mapsto A\\mathbf{x}$`,
        read: `x maps to A x`,
        means: `The barred arrow acts on **elements**: it shows what happens to one input. Its bare cousin acts on **spaces**: $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ declares domain and codomain. One sentence can legally use both — $T: \\mathbb{R}^n \\to \\mathbb{R}^m$, $\\mathbf{x} \\mapsto A\\mathbf{x}$ — and the bar is the entire difference.`,
        cases: `The device defines a map without naming it — the **Overview** above uses exactly this to describe what $A$ does. Standard throughout [function notation](!/functions/basics), where $x \\mapsto x^2$ builds a function with no letter spent.`,
        alsoWritten: `$T(\\mathbf{x}) = A\\mathbf{x}$ — the named, equation-style spelling; bulkier, but survives being referenced later.`,
        confusedWith: `The plain arrow. Writing $\\mathbf{x} \\to A\\mathbf{x}$ misuses the space-level arrow on elements — and collides with the [limit arrow](!/calculus/limits/two-sided#notation) on top; the bar exists to keep all three apart.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
  },
  obj2: {
    title: `The Column Space`,
    content: `The column space of $A$ is the [span](!/linear-algebra/vector-spaces/span) of the columns of $A$:

@academic[formula_callout:The Column Space
$$\\text{Col}(A) = \\{A\\mathbf{x} : \\mathbf{x} \\in \\mathbb{R}^n\\} = \\text{Span}\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n\\}$$]@

It is the set of all possible outputs of the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$, and it lives in $\\mathbb{R}^m$. Its dimension is $r = \\text{rank}(A)$.

`,
    contentAfterRule2: `

Vectors outside the column space are unreachable — no input $\\mathbf{x}$ can produce them.

To find a [basis](!/linear-algebra/vector-spaces) for the column space, row reduce $A$ and [identify the pivot columns](https://calculatematrix.com/matrix-calculators/column-space#method). The corresponding columns of the original matrix $A$ form the basis. The echelon form identifies which columns are [independent](!/linear-algebra/vector-spaces/linear-independence), but [the original columns are the actual vectors](https://linearalgebranotes.com/spaces/column-space#rule-pivot-basis) in $\\mathbb{R}^m$ that span the column space.

## Worked Example

@academic[formula_callout:The Column Space
$$A = \\begin{pmatrix} 1 & 3 & 2 & -1 \\\\ 2 & 6 & 5 & -1 \\\\ -1 & -3 & 0 & 3 \\end{pmatrix}$$]@

Row reduction gives pivots in columns $1$ and $3$. The column space basis consists of the first and third columns of the original $A$:

@academic[formula_callout:The Column Space
$$\\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 5 \\\\ 0 \\end{pmatrix}\\right\\}$$]@

The column space is a two-dimensional subspace (a plane through the origin) in $\\mathbb{R}^3$. The rank is $2$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Row Space`,
    content: `The row space of $A$ is the span of the rows, viewed as vectors in $\\mathbb{R}^n$:

@academic[formula_callout:The Row Space
$$\\text{Row}(A) = \\text{Col}(A^T)$$]@

It lives in $\\mathbb{R}^n$ and has dimension $r$ — the same as the column space, despite the two subspaces living in different ambient spaces.

To find a basis for the row space, row reduce $A$ and take the nonzero rows of the echelon form. Unlike the column space, the echelon form's rows are used directly — not the original rows. This is valid because elementary row operations replace rows with linear combinations of existing rows, [preserving the row space](https://linearalgebranotes.com/spaces/row-space#rule-elimination-keeps). The nonzero rows of the echelon form are [independent](!/linear-algebra/vector-spaces/linear-independence) (the staircase pattern of pivots guarantees this) and span the same space as the original rows.

## Continuing the Example

The echelon form of the matrix above has two nonzero rows. These rows (as vectors in $\\mathbb{R}^4$) form a basis for the row space. The row space is a two-dimensional subspace of $\\mathbb{R}^4$.

A key fact that distinguishes the row space from the column space: row reduction preserves the row space but changes the column space. The pivot columns of the echelon form are not a basis for the column space of the original matrix — only the corresponding columns of $A$ are.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Null Space`,
    content: `The null space of $A$ is the set of all vectors that $A$ maps to zero:

@academic[formula_callout:The Null Space
$$\\text{Null}(A) = \\{\\mathbf{x} \\in \\mathbb{R}^n : A\\mathbf{x} = \\mathbf{0}\\}$$]@

It lives in $\\mathbb{R}^n$ and has dimension $n - r$, where $r$ is the rank. This dimension is the nullity, and the identity $r + (n - r) = n$ is the [rank-nullity theorem](!/linear-algebra/matrix/rank).

[The null space measures the failure of injectivity](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-kernel-test).

`,
    contentAfterRule1: `

If the null space is nontrivial, the map collapses some directions to zero, and distinct inputs can produce the same output: if $A\\mathbf{x}_1 = A\\mathbf{x}_2$, then $\\mathbf{x}_1 - \\mathbf{x}_2 \\in \\text{Null}(A)$.

To find a basis, reduce $A$ to [RREF](!/linear-algebra/linear-systems/echelon-form) and [identify the free variables](https://calculatematrix.com/matrix-calculators/nullspace#method). Each free variable is set to $1$ (with the others at $0$), and [the corresponding solution is one basis vector for the null space](https://linearalgebranotes.com/spaces/null-space#rule-special-solutions-basis).

## Continuing the Example

The $3 \\times 4$ matrix has rank $2$, so the null space has dimension $4 - 2 = 2$. Two free variables produce two basis vectors. The null space is a two-dimensional subspace of $\\mathbb{R}^4$ — a plane through the origin in four-dimensional space.

@academic[pitfall,aside:true,width:35%:Keeping the signs from the reduced form
Reading $x_1 = 3x_2 - 3x_4$ off the row $x_1 + 3x_2 - 3x_4 = 0$ gives $(3, 1, 0, 0)$, and $A$ sends it to $(6, 12, -6)$, not $\\mathbf{0}$. Moving the terms across flips the signs, $x_1 = -3x_2 + 3x_4$, which gives $(-3, 1, 0, 0)$.
[Read more](!#pitfall-keeping-the-signs-from-the-reduced-form)]@

In the example, the reduced form of $A$ has the nonzero rows $(1, 3, 0, -3)$ and $(0, 0, 1, 1)$, with pivots in columns $1$ and $3$, so $x_2$ and $x_4$ are the free variables. Each nonzero row is an equation linking one pivot variable to the free ones, and it is solved for that pivot variable before any values are chosen. The two choices $x_2 = 1, x_4 = 0$ and $x_2 = 0, x_4 = 1$ then produce the two basis vectors.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Left Null Space`,
    content: `The left null space is the null space of the [transpose](!/linear-algebra/matrix/operations):

@academic[formula_callout:The Left Null Space
$$\\text{Null}(A^T) = \\{\\mathbf{y} \\in \\mathbb{R}^m : A^T\\mathbf{y} = \\mathbf{0}\\}$$]@

Equivalently, it consists of all vectors $\\mathbf{y}$ satisfying $\\mathbf{y}^T A = \\mathbf{0}^T$ — hence the name "left" null space, since $\\mathbf{y}$ multiplies $A$ from the left.

It lives in $\\mathbb{R}^m$ and has dimension $m - r$.

The left null space measures the failure of surjectivity.

`,
    contentAfterRule2: `

If the left null space is nontrivial, there are directions in $\\mathbb{R}^m$ that the column space misses.



A vector $\\mathbf{y}$ in the left null space can also be read as a list of weights for the $m$ equations of $A\\mathbf{x} = \\mathbf{b}$. Multiplying the $i$-th equation by $y_i$ and adding all of them gives the combined equation $\\mathbf{y}^T A\\mathbf{x} = \\mathbf{y}^T \\mathbf{b}$. Because $\\mathbf{y}^T A = \\mathbf{0}^T$, every unknown cancels on the left, and only the right-hand side is left to decide whether the combined equation can hold.

To find a basis, solve $A^T\\mathbf{y} = \\mathbf{0}$ by [row reducing](https://calculatematrix.com/matrix-calculators/left-nullspace#algorithm) $A^T$. Alternatively, row reduce $[A \\mid I_m]$ — the identity block tracks the row operations, and its rows beside the zero rows of the reduced $A$ reveal the left null space.

## Continuing the Example

The matrix is $3 \\times 4$ with rank $2$, so the left null space has dimension $3 - 2 = 1$. It is a line through the origin in $\\mathbb{R}^3$ — a single vector (up to scaling) that is orthogonal to every column of $A$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Dimension Accounting`,
    content: `The four dimensions are not independent — they are locked together by the rank:

@academic[formula_callout:Four Fundamental Subspaces Dimensions
$$\\begin{aligned} \\dim(\\text{Col}\\,A) &= r & \\dim(\\text{Row}\\,A) &= r \\\\ \\dim(\\text{Null}\\,A) &= n - r & \\dim(\\text{Null}\\,A^T) &= m - r \\end{aligned}$$
/linear-algebra/formulas#four_fundamental_subspaces_dimensions]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

In the domain $\\mathbb{R}^n$:

@academic[formula_callout:Dimension Accounting
$$\\dim(\\text{Row}(A)) + \\dim(\\text{Null}(A)) = r + (n - r) = n$$]@

In the codomain $\\mathbb{R}^m$:

@academic[formula_callout:Dimension Accounting
$$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A^T)) = r + (m - r) = m$$]@

@academic[pitfall,aside:true,width:35%:Swapping the row and column counts
For a $2 \\times 5$ matrix of rank $2$, swapping the sizes gives $\\dim(\\text{Null}\\,A) = 2 - 2 = 0$, as if $A$ were one-to-one. The null space lies in $\\mathbb{R}^5$, so $\\dim(\\text{Null}\\,A) = 5 - 2 = 3$, and $\\dim(\\text{Null}\\,A^T) = 2 - 2 = 0$.
[Read more](!#pitfall-swapping-the-row-and-column-counts)]@

The first equation is the rank-nullity theorem. The second is its transpose analogue. Together they say that [the four subspaces account for every dimension](https://linearalgebranotes.com/spaces/rank-nullity-theorem#rule-four-subspaces) of both the domain and the codomain — nothing is missing and nothing is double-counted.

For the running example ($3 \\times 4$ matrix, rank $2$): the row space and null space have dimensions $2$ and $2$, summing to $4 = n$. The column space and left null space have dimensions $2$ and $1$, summing to $3 = m$.

@academic[punchline:Row space and null space split the domain, column space and left null space split the codomain, with nothing left over.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Orthogonal Complements`,
    content: `The four subspaces pair off into [orthogonal](!/linear-algebra/orthogonality) complements.

`,
    contentAfterRule1: `

[Every vector in the null space is perpendicular to every row](https://linearalgebranotes.com/orthogonality/orthogonal-complement#rule-fundamental) of $A$, because $A\\mathbf{x} = \\mathbf{0}$ means the [dot product](!/linear-algebra/vectors/dot-product) of $\\mathbf{x}$ with each row is zero. Every vector in $\\mathbb{R}^n$ decomposes uniquely as the sum of a row-space component and a null-space component, and these two components are perpendicular.

@academic[pitfall,aside:true,width:35%:Pairing the null space with the column space
Taking $\\text{Col}(A)$ as the partner of $\\text{Null}(A)$ fails for $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, where both are the line through $(1, 0)$ and are not perpendicular. The partner of $\\text{Null}(A)$ is $\\text{Row}(A)$, the line through $(0, 1)$.
[Read more](!#pitfall-pairing-the-null-space-with-the-column-space)]@

In $\\mathbb{R}^m$, the column space and the left null space are orthogonal complements. Every vector in $\\text{Null}(A^T)$ is perpendicular to every column of $A$ (since $A^T\\mathbf{y} = \\mathbf{0}$ means $\\mathbf{y}$ dots to zero with each column). Every vector in $\\mathbb{R}^m$ decomposes uniquely as a column-space component plus a left-null-space component.

These orthogonality relationships are not incidental — they are the structural backbone of [projection](!/linear-algebra/orthogonality/projections), [least squares](!/linear-algebra/orthogonality/least-squares), and the singular value decomposition. Projecting $\\mathbf{b}$ onto the column space means splitting $\\mathbf{b}$ into its column-space component (the best approximation $A\\hat{\\mathbf{x}}$) and its left-null-space component (the residual $\\mathbf{b} - A\\hat{\\mathbf{x}}$).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `The Big Picture`,
    content: `The four fundamental subspaces can be arranged in a single diagram with the domain $\\mathbb{R}^n$ on one side and the codomain $\\mathbb{R}^m$ on the other.

`,
    contentAfterRule3: `

The rank $r$ is the dimension of both spaces, and [this bijection](https://linearalgebranotes.com/spaces/row-space#rule-one-to-one) is the "useful part" of the map.

The matrix $A$ sends the entire null space to $\\mathbf{0}$. These are the directions that the map annihilates — the information that is lost.

Combining these two facts: every vector $\\mathbf{x} \\in \\mathbb{R}^n$ decomposes as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ where $\\mathbf{x}_r$ is in the row space and $\\mathbf{x}_n$ is in the null space. Then $A\\mathbf{x} = A\\mathbf{x}_r + A\\mathbf{x}_n = A\\mathbf{x}_r$. The null-space component is destroyed, and the row-space component maps bijectively to the column space.

On the codomain side, the column space is what the map can reach, and the left null space is what remains unreachable. Every vector $\\mathbf{b} \\in \\mathbb{R}^m$ decomposes as $\\mathbf{b} = \\mathbf{b}_c + \\mathbf{b}_\\ell$ where $\\mathbf{b}_c \\in \\text{Col}(A)$ and $\\mathbf{b}_\\ell \\in \\text{Null}(A^T)$. The system $A\\mathbf{x} = \\mathbf{b}$ is solvable if and only if $\\mathbf{b}_\\ell = \\mathbf{0}$.

This four-subspace decomposition summarizes the entire geometry of the linear map in one picture: what gets mapped where, what gets collapsed, and what is left unreachable.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Examples Across Matrix Types`,
    content: `The four-subspace structure varies dramatically with the properties of the matrix.

For a full-rank square [matrix](!/linear-algebra/matrix) ($r = n = m$): the column space and row space are both all of $\\mathbb{R}^n$. The null space and left null space are both $\\{\\mathbf{0}\\}$. The map is a bijection — nothing is lost and nothing is missed. This is the case where $A$ is [invertible](!/linear-algebra/matrix/inverse).

For a rank-$1$ matrix ($r = 1$): the column space is a line in $\\mathbb{R}^m$, and the row space is a line in $\\mathbb{R}^n$. Every input maps to a scalar multiple of a single vector. The null space has dimension $n - 1$ — an entire hyperplane is collapsed to zero. The left null space has dimension $m - 1$. Almost everything on both sides belongs to the null spaces; only one direction survives the map.

For a [projection](!/linear-algebra/orthogonality/projections) matrix ($A^2 = A$, $A = A^T$): the column space and the row space coincide. The null space is the orthogonal complement of the column space. The map fixes every vector in the column space and kills every vector in the null space — it projects $\\mathbb{R}^n$ onto a subspace.

For the zero matrix ($r = 0$): the column space and row space are both $\\{\\mathbf{0}\\}$. The null space is all of $\\mathbb{R}^n$ and the left null space is all of $\\mathbb{R}^m$. Every vector is sent to zero.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Summary: The Four-Subspace Reference Card`,
    content: `The four subspaces are the structural fingerprint of a matrix — two living in the domain, two in the codomain, with all four dimensions controlled by the single rank $r$. Together with the dimension accounting and orthogonality structure above, this card describes everything about what the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does. The table below collects each subspace alongside its ambient space, its dimension in terms of $r$, $n$, and $m$, its defining set notation, and the row-reduction recipe for finding a basis.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers about the four subspaces. Three are marked with a box where they happen in the sections above, and the first, taking the pivot columns from the reduced matrix, is pointed out in the column-space section. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip mixes up the four fundamental subspaces. The column space takes the pivot columns of $A$ itself, a null-space basis changes the signs of the free-variable coefficients, the nullity is $n - r$ and the left nullity $m - r$, and the null space is the orthogonal complement of the row space, not of the column space. Multiplying each basis vector by $A$, or checking that partners live in the same space, catches each slip.`,
    link: ``,
  },
}


  const introContent = {
  title: `The Complete Structural Portrait of a Matrix`,
  content: `Every matrix defines four subspaces — two in the domain and two in the codomain — whose dimensions and orthogonality relationships form a complete picture of the linear map. The rank governs all four dimensions, and the four subspaces together account for every vector in both spaces.

For step-by-step results on your own numbers, use the [column space](https://calculatematrix.com/matrix-calculators/column-space), [row space](https://calculatematrix.com/matrix-calculators/row-space), [null space](https://calculatematrix.com/matrix-calculators/nullspace) and [left null space](https://calculatematrix.com/matrix-calculators/left-nullspace) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the
// no-solution certificate (fact box under "The Left Null Space"), the wrong
// complement pairing (pitfall box under "Orthogonal Complements"), echelon
// rows vs original columns (paragraph under "Continuing the Example" in the
// row-space section) and A one-to-one on the row space (theorem box under
// "The Big Picture"). Rank and rank-nullity left to the rank and
// image-kernel pages.
const faqQuestions = {
  obj1: {
    question: "Is $\\ker A$ different from the null space?",
    answer: "They are the same subspace under two names. Kernel and image belong to the vocabulary of maps, null space and column space to the vocabulary of matrices, and $\\ker A = \\text{Null}(A)$ exactly, as does $\\operatorname{im} A = \\text{Col}(A)$. Which pair you meet depends on whether the author is thinking of $A$ as a transformation or as an array.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the left null space a new kind of operation?",
    answer: "No, nothing new happens. It is the ordinary null space of the ordinary transpose, and the compound name is bookkeeping rather than machinery. In practice the transpose spelling wins, since it lets you reuse the null-space algorithm unchanged on $A^{T}$, while the left-multiplication spelling is what explains where the name came from.",
    sectionId: "notation"
  },
  obj3: {
    question: "What is the difference between $\\mapsto$ and $\\to$?",
    answer: "The barred arrow acts on elements and the plain arrow on spaces, so $A : \\mathbb{R}^n \\to \\mathbb{R}^m$ declares the map while $\\mathbf{x} \\mapsto A\\mathbf{x}$ says what it does to each vector. Writing $\\mathbf{x} \\to A\\mathbf{x}$ misuses the space-level arrow, and also collides with the arrow used for limits.",
    sectionId: "notation"
  },
  obj4: {
    question: "How can you prove a linear system has no solution?",
    answer: "Exhibit a vector $\\mathbf{y}$ in the left null space with $\\mathbf{y}^T\\mathbf{b} \\neq 0$. Weighting the $i$-th equation of $A\\mathbf{x} = \\mathbf{b}$ by $y_i$ and adding gives $\\mathbf{y}^T A\\mathbf{x} = \\mathbf{y}^T\\mathbf{b}$, and since $\\mathbf{y}^T A = \\mathbf{0}^T$ every unknown cancels, leaving the false statement $0 = \\mathbf{y}^T\\mathbf{b}$. Every unsolvable system has such a $\\mathbf{y}$, for example the left-null-space part of $\\mathbf{b}$, so the claim can be checked by multiplication alone.",
    sectionId: "5"
  },
  obj5: {
    question: "Is the null space the orthogonal complement of the column space?",
    answer: "No. The null space pairs with the row space, both in $\\mathbb{R}^n$, and the column space pairs with the left null space, both in $\\mathbb{R}^m$. For a non-square matrix, $\\text{Null}(A)$ and $\\text{Col}(A)$ do not even live in the same space. Even for a square one the pairing fails: for $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ both are the line through $(1, 0)$.",
    sectionId: "7"
  },
  obj6: {
    question: "Why is the row space read from the echelon form but the column space from the original matrix?",
    answer: "Because row operations preserve one and not the other. Each row operation replaces a row by a combination of rows, so the row space never changes and the nonzero echelon rows are a basis for it. The same operations change the columns themselves, keeping only the relations among them, so the pivot positions only say which columns of $A$ to take. In the running example these are $(1, 2, -1)$ and $(2, 5, 0)$; the echelon pivot columns $(1, 0, 0)$ and $(0, 1, 0)$ span a different plane.",
    sectionId: "3"
  },
  obj7: {
    question: "Is a matrix one-to-one on its row space?",
    answer: "Yes. Restricted to $\\text{Row}(A)$, the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ is a bijection onto $\\text{Col}(A)$, and both spaces have dimension $r$. Any input splits as $\\mathbf{x} = \\mathbf{x}_r + \\mathbf{x}_n$ with $\\mathbf{x}_r$ in the row space and $\\mathbf{x}_n$ in the null space, and $A\\mathbf{x} = A\\mathbf{x}_r$ because the null-space part is sent to $\\mathbf{0}$. Everything the map loses lies in the null space.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Four Fundamental Subspaces",
    "description": "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces",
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
      "name": "Four Fundamental Subspaces"
    },
    "teaches": [
      "Column space as the set of reachable outputs",
      "Row space and its preservation under row reduction",
      "Null space and the failure of injectivity",
      "Left null space and the failure of surjectivity",
      "Dimension accounting: rank controls all four",
      "Orthogonal complement pairing",
      "Row space maps bijectively onto column space",
      "Examples across invertible, rank-1, and projection matrices",
      "Unified four-subspace reference card by ambient space, dimension, and basis method"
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
        "name": "Vector Spaces",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Fundamental Subspaces",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/fundamental-spaces"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    fourTable: ciFourTable,
  };

  const demoUnits = {
    colspace: demoUnitFrame({
      svg: subspacesDiagrams.colspace,
      caption: 'Pivot columns marked as a basis for the column space',
      text: 'The pivot columns have been picked out of the original matrix &#8212; the original, not the reduced one, since elimination changes the columns while preserving which of them are independent. Those columns are a basis for everything the matrix can output. Cycle through the other three spaces on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    nullspace: demoUnitFrame({
      svg: subspacesDiagrams.nullspace,
      caption: 'One special solution per free column',
      text: 'Each free variable has been set to one in turn, with the others at zero, and the pivot variables solved to match. The resulting vectors are independent by construction and span everything the matrix sends to zero. Generate them for your own matrix on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    orth: demoUnitFrame({
      svg: subspacesDiagrams.orth,
      caption: 'The two orthogonality pairings, side by side',
      text: 'Row space against null space, column space against left null space &#8212; each pair meets at right angles and each pair accounts for a whole space between them. Every vector splits uniquely into a part in one and a part in the other, which is what makes these complements rather than merely perpendicular. Check the dot products yourself on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    rowSpace: demoUnitFrame({
      svg: subspacesDiagrams.rowspace,
      caption: 'The row space from R',
      text: 'The same rank-2 matrix as the column-space frame, now read by rows. Row reduction does not change the row space, so the nonzero rows of the reduced form R are a basis for it &#8212; two of them, because the rank is 2. The row space lives in the domain, R<sup>3</sup>, alongside the null space. See all four subspaces of this matrix on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
    leftNull: demoUnitFrame({
      svg: subspacesDiagrams.leftnull,
      caption: 'The left null space from A&#7488;',
      text: 'Transpose A and reduce: the free column of rref(A<sup>T</sup>) gives the special solution L, and A<sup>T</sup>L = 0 confirms it. With rank 2 in a 3-row matrix the left null space has dimension 3 &#8722; 2 = 1. It lives in the codomain, beside the column space, and every vector in it is perpendicular to every column. Compare the four subspaces on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
  };

  const fundamentalSpacesTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four subspaces from one matrix',
    preface: 'Every $m \\times n$ matrix $A$ of rank $r$ carries four subspaces: two live in $\\mathbb{R}^n$, two in $\\mathbb{R}^m$.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'They come in complementary pairs',
    conclusion: 'The row space and the null space of $A$ complete each other in $\\mathbb{R}^n$; the column space and the null space of $A^T$ complete each other in $\\mathbb{R}^m$.',
    root: { name: 'The four fundamental subspaces', sub: 'of an m × n matrix of rank r' },
    children: [
      { id: 'col', name: 'Column space', symbol: '$\\operatorname{Col}(A)$', items: [
        { label: 'Lives in', text: '$\\mathbb{R}^m$' }, { label: 'Dimension', text: '$r$' } ] },
      { id: 'row', name: 'Row space', symbol: '$\\operatorname{Row}(A)$', items: [
        { label: 'Lives in', text: '$\\mathbb{R}^n$' }, { label: 'Dimension', text: '$r$' } ] },
      { id: 'null', name: 'Null space', symbol: '$\\operatorname{Null}(A)$', items: [
        { label: 'Lives in', text: '$\\mathbb{R}^n$' }, { label: 'Dimension', text: '$n - r$' } ] },
      { id: 'lnull', name: 'Left null space', symbol: '$\\operatorname{Null}(A^T)$', items: [
        { label: 'Lives in', text: '$\\mathbb{R}^m$' }, { label: 'Dimension', text: '$m - r$' } ] },
    ],
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-pivot-columns-from-the-reduced-matrix', name: `Taking the pivot columns from the reduced matrix`, errorAt: 0,
        what: `A basis for the column space is read from the columns of the reduced form instead of the original matrix. Row operations change the column space, so the reduced columns usually span a different subspace, even though there are the right number of them.`,
        wrong: [`For the running example, the reduced form is
$$R = \\begin{pmatrix} 1 & 3 & 0 & -3 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$`, `With pivots in columns $1$ and $3$. Its pivot columns are $(1, 0, 0)$ and $(0, 1, 0)$, so $\\text{Col}(A)$ is taken to be the plane of vectors whose third entry is $0$.`],
        right: [`The pivot positions say which columns to keep, and the vectors are taken from $A$ itself: $(1, 2, -1)$ and $(2, 5, 0)$, columns $1$ and $3$ of $A$. The other two columns are combinations of these: column $2$ is $3(1, 2, -1) = (3, 6, -3)$, and column $4$ is $-3(1, 2, -1) + (2, 5, 0) = (-1, -1, 3)$.`],
        why: `For the row space the reduced form is used directly, and the same habit is carried over to the columns. The dimension comes out right either way, so the count gives no warning.`,
        check: `Every column of $A$ must lie in the proposed space. Column $1$ of $A$ is $(1, 2, -1)$, whose third entry is $-1$, so it is not in the plane spanned by $(1, 0, 0)$ and $(0, 1, 0)$.` },
      { id: 'keeping-the-signs-from-the-reduced-form', name: `Keeping the signs from the reduced form`, errorAt: 0,
        what: `When the null-space basis is built, the coefficients of the free variables are copied from the reduced form as they stand. Each row of $R$ is an equation with $0$ on the right, and moving the free terms to the other side changes their signs.`,
        wrong: [`From the rows $x_1 + 3x_2 - 3x_4 = 0$ and $x_3 + x_4 = 0$, write $x_1 = 3x_2 - 3x_4$ and $x_3 = x_4$. Setting $x_2 = 1, x_4 = 0$ and then $x_2 = 0, x_4 = 1$ gives $(3, 1, 0, 0)$ and $(-3, 0, 1, 1)$.`],
        right: [`Solving for the pivot variables gives $x_1 = -3x_2 + 3x_4$ and $x_3 = -x_4$. The same two choices give
$$(-3, 1, 0, 0) \\quad \\text{and} \\quad (3, 0, -1, 1)$$`],
        why: `The row $(1, 3, 0, -3)$ lists the coefficients on the left-hand side, and reading them off as the solution skips the step of moving terms across the equals sign.`,
        check: `Multiply each basis vector by $A$; every product must be the zero vector. Here $A(3, 1, 0, 0) = (6, 12, -6)$ and $A(-3, 0, 1, 1) = (-2, -2, 6)$, while $A(-3, 1, 0, 0)$ and $A(3, 0, -1, 1)$ are both $\\mathbf{0}$.` },
      { id: 'swapping-the-row-and-column-counts', name: `Swapping the row and column counts`, errorAt: 0,
        what: `The nullity is computed as $m - r$ and the left nullity as $n - r$. The null space lives in the domain $\\mathbb{R}^n$, whose dimension is the number of columns, and the left null space lives in $\\mathbb{R}^m$, whose dimension is the number of rows.`,
        wrong: [`Take the $2 \\times 5$ matrix
$$A = \\begin{pmatrix} 1 & 0 & 1 & 2 & 0 \\\\ 0 & 1 & 1 & 0 & 3 \\end{pmatrix}$$`, `Of rank $2$. Then $\\dim(\\text{Null}\\,A) = 2 - 2 = 0$ and $\\dim(\\text{Null}\\,A^T) = 5 - 2 = 3$, which would make the map one-to-one.`],
        right: [`$\\dim(\\text{Null}\\,A) = 5 - 2 = 3$ and $\\dim(\\text{Null}\\,A^T) = 2 - 2 = 0$. The free variables are $x_3, x_4, x_5$, and they give the null-space basis $(-1, -1, 1, 0, 0)$, $(-2, 0, 0, 1, 0)$, $(0, -3, 0, 0, 1)$.`],
        why: `$m$ comes first in "$m \\times n$", and the two formulas $n - r$ and $m - r$ look alike, so they are easy to exchange.`,
        check: `Count the entries of the vectors. A solution of $A\\mathbf{x} = \\mathbf{0}$ has one entry per column, here five, and a matrix with $2$ rows has at most $2$ pivots among its $5$ columns, which leaves at least $3$ free variables. The two sums $r + (n - r) = n$ and $r + (m - r) = m$ must also come out right.` },
      { id: 'pairing-the-null-space-with-the-column-space', name: `Pairing the null space with the column space`, errorAt: 1,
        what: `$\\text{Null}(A)$ is taken to be the orthogonal complement of $\\text{Col}(A)$. The true pairs are the row space with the null space in $\\mathbb{R}^n$, and the column space with the left null space in $\\mathbb{R}^m$.`,
        wrong: [`For $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$,`, `The equation $A\\mathbf{x} = \\mathbf{0}$ says $x_2 = 0$, so $\\text{Null}(A)$ is the line through $(1, 0)$. The columns are $(0, 0)$ and $(1, 0)$, so $\\text{Col}(A)$ is the same line. Calling them orthogonal complements fails at once: $(1, 0) \\cdot (1, 0) = 1$, not $0$.`],
        right: [`For $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$,`, `The rows of $A$ are $(0, 1)$ and $(0, 0)$, so $\\text{Row}(A)$ is the line through $(0, 1)$, and $(0, 1) \\cdot (1, 0) = 0$. Its dimension and that of the null space add to $1 + 1 = 2$. On the other side, $A^T\\mathbf{y} = (0, y_1)$, so $\\text{Null}(A^T)$ is the line through $(0, 1)$, perpendicular to $\\text{Col}(A)$.`],
        why: `The column space and the null space are the two subspaces met first and used most, and both are named after $A$ itself rather than $A^T$, so they are remembered as a pair.`,
        check: `Partners must live in the same space. For the $3 \\times 4$ running example, $\\text{Null}(A)$ lies in $\\mathbb{R}^4$ and $\\text{Col}(A)$ in $\\mathbb{R}^3$, so they cannot be complements at all. A second test is the dot product: a null-space vector dotted with any row of $A$ gives $0$, because that is what $A\\mathbf{x} = \\mathbf{0}$ says.` },
    ],
  };

  // FourSubspaceMap 2026-11-14: The four subspaces of the running example (obj8).
  const runningExampleSubspaces = {
    intro: 'For the $3 \\times 4$ matrix of rank $2$ used in the worked examples of this page.',
    mapName: 'A',
    domainLabel: 'R⁴',
    codomainLabel: 'R³',
    facts: [
      { label: 'Shape', value: '3 × 4' },
      { label: 'Rank', value: '2' },
    ],
    spaces: {
      row: { name: 'Row space', dim: 2, basis: ['(1, 3, 2, −1)', '(0, 0, 1, 1)'] },
      null: { name: 'Null space', dim: 2, basis: ['(−3, 1, 0, 0)', '(3, 0, −1, 1)'] },
      column: { name: 'Column space', dim: 2, basis: ['(1, 2, −1)', '(2, 5, 0)'] },
      leftNull: { name: 'Left null space', dim: 1, basis: ['(5, −2, 1)'] },
    },
    readingLabel: 'How to read it',
    reading: 'Every $\\mathbf{x}$ in the domain splits into a row-space part, which $A$ carries onto the column space, and a null-space part, which $A$ sends to $\\mathbf{0}$. A right-hand side $\\mathbf{b}$ can be reached only if it has no left-null-space part.',
  };

  // DimensionLedger 2026-11-14: Where the dimensions go in the running example (obj6).
  const dimensionAccountingBars = {
    intro: 'The $3 \\times 4$ matrix of rank $2$: four dimensions in the domain, three in the codomain.',
    identity: '$r + (n - r) = n$ and $r + (m - r) = m$',
    bars: [
      { label: 'Domain', space: 'R⁴', total: 4,
        segments: [
          { label: 'Row space', size: 2, hot: true },
          { label: 'Null space', size: 2 },
        ] },
      { label: 'Codomain', space: 'R³', total: 3,
        segments: [
          { label: 'Column space', size: 2, hot: true },
          { label: 'Left null space', size: 1 },
        ] },
    ],
  };

  const nullBasisSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $3 \\times 4$ example, rank $2$',
      rows: [
        { step: 'Reduce $A$ to RREF', example: 'Nonzero rows $(1, 3, 0, -3)$ and $(0, 0, 1, 1)$' },
        { step: 'Identify the free variables', stepSub: 'The pivots are in columns $1$ and $3$', example: '$x_2$ and $x_4$' },
        { step: 'Solve each row for its pivot variable', example: '$x_1 = -3x_2 + 3x_4$ and $x_3 = -x_4$' },
        { step: 'Set $x_2 = 1$, $x_4 = 0$', example: '$(-3, 1, 0, 0)$' },
        { step: 'Set $x_2 = 0$, $x_4 = 1$', example: '$(3, 0, -1, 1)$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    nullBasisSteps,
    dimensionAccountingBars,
    runningExampleSubspaces,
    pitfallData,
    fundamentalSpacesTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj7Table,
    subspacesByType,
    fourSubspaceCard,
    faqQuestions,
    schemas,
    seoData: {
      title: "Four Fundamental Subspaces of a Matrix | Learn Math Class",
      description: "The four fundamental subspaces of a matrix: column space, row space, null space, left null space. Dimension accounting, orthogonal complement pairs, bases, and the complete structural portrait.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/fundamental-spaces",
      name: "Four Fundamental Subspaces"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function FundamentalSubspacesPage({ pageTheorems, nullBasisSteps, dimensionAccountingBars, runningExampleSubspaces, pitfallData,fundamentalSpacesTree, seoData, sectionsContent, introContent, obj7Table, subspacesByType, fourSubspaceCard, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `To understand a matrix, ask which outputs Ax can reach and which inputs x it sends to zero — then ask the same of its transpose.`,
        content: [
          `Take $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\\\ 3 & 6 \\end{pmatrix}$. Every column is a multiple of $(1, 2, 3)$, and every row is a multiple of $(1, 2)$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For this 3 × 2 matrix of rank 1, the four answers are three lines and a plane.`,
        content: [
          ciTable('fourTable'),
          `In $\\mathbb{R}^2$ the row space and the null space are perpendicular: $(1, 2) \\cdot (-2, 1) = 0$. In $\\mathbb{R}^3$ the line through $(1, 2, 3)$ is perpendicular to the plane $y_1 + 2y_2 + 3y_3 = 0$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `One number, the rank, sets all four dimensions.`,
        content: [
          `A single integer — the [rank](!/linear-algebra/matrix/rank) $r$ — controls the [dimension](!/linear-algebra/vector-spaces/dimension) of all four. The column space and row space each have dimension $r$:`,
          `@academic[formula_callout:Row Rank Equals Column Rank
$$\\dim(\\text{Row}\\,A) = \\dim(\\text{Col}\\,A) = \\text{rank}(A)$$
/linear-algebra/formulas#row_rank_equals_column_rank]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
          `The null space has dimension $n - r$. The left null space has dimension $m - r$. These four numbers add up correctly: $r + (n - r) = n$ in the domain, and $r + (m - r) = m$ in the codomain.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **four fundamental subspaces** of an $m \\times n$ matrix $A$ are its [column space](!/linear-algebra/definitions#column_space) and [left null space](!/linear-algebra/definitions#left_null_space) in $\\mathbb{R}^m$, and its [row space](!/linear-algebra/definitions#row_space) and [null space](!/linear-algebra/definitions#null_space) in $\\mathbb{R}^n$.`,
        formula: [
          `An $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ gives rise to four [subspaces](!/linear-algebra/vector-spaces/subspaces):`,
          `The column space $\\text{Col}(A)$ and the left null space $\\text{Null}(A^T)$ live in $\\mathbb{R}^m$.`,
          `The row space $\\text{Row}(A)$ and the null space $\\text{Null}(A)$ live in $\\mathbb{R}^n$.`,
        ],
        footer: `So for the matrix above, with $r = 1$, $m = 3$ and $n = 2$, the dimensions are $1$, $3 - 1 = 2$, $1$ and $2 - 1 = 1$.`,
      },
      {
        id: 'kind',
        lead: `Together the four subspaces describe the map x ↦ Ax completely.`,
        content: [
          `The four subspaces are not independent of each other. They pair off into [orthogonal](!/linear-algebra/orthogonality) complements — the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. This structure is the definitive description of what the map $\\mathbf{x} \\mapsto A\\mathbf{x}$ does.`,
          <DiagramFrameV2
            key={'obj1-diagram'}
            id="fundamental-subspaces-tree"
            title="The four fundamental subspaces"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
          >
            <TopDownTree data={fundamentalSpacesTree} />
          </DiagramFrameV2>,
        ],
      },
      {
        id: 'caveat',
        lead: `Equal dimensions do not make two subspaces the same.`,
        content: [
          `The column space and the row space both have dimension $r$, but here one is a line in $\\mathbb{R}^3$ and the other a line in $\\mathbb{R}^2$. Each subspace is treated on its own, starting with [the column space](!/linear-algebra/vector-spaces/fundamental-spaces#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the column, row, null and left null spaces, dimension accounting, orthogonal complements, the big picture, examples across matrix types and a reference card.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the four fundamental subspaces](!/linear-algebra/vector-spaces/methods/fundamental-subspaces) →@`,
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
            sheet={laSpacesNotationSheet}
            current={'/linear-algebra/vector-spaces/fundamental-spaces'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-combination-as-system'} id="combination-as-system" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
                  <div key={'unit-colspace'} dangerouslySetInnerHTML={{ __html: demoUnits.colspace }} />,
          `Taking the pivot columns from the reduced matrix instead is the single most common error here, and it produces the right count with the wrong vectors.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-rowSpace'} dangerouslySetInnerHTML={{ __html: demoUnits.rowSpace }} />,
          `Row operations change the columns but never the row space, which is why R can be read for it directly.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          <Theorem key={'thm-trivial-null-space-injective'} id="trivial-null-space-injective" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          sectionsContent.obj4.content,
                  <div key={'unit-nullspace'} dangerouslySetInnerHTML={{ __html: demoUnits.nullspace }} />,
          `A matrix with no free columns has only the zero vector in its null space, which for a square matrix is the invertible case seen from this side.`,
          <DiagramFrame key={'obj4-procedure'} id="null-space-basis-steps" title="A null space basis, step by step"
            source="/linear-algebra/vector-spaces/fundamental-spaces" related={false}
            before={"The running example of this page, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={nullBasisSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          <Theorem key={'thm-trivial-left-null-space-onto'} id="trivial-left-null-space-onto" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          sectionsContent.obj5.content,
          <div key={'unit-leftNull'} dangerouslySetInnerHTML={{ __html: demoUnits.leftNull }} />,
          `The left null space is the null space of Aᵀ, so every tool used for the null space applies to it unchanged.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-dimension-ledger'}
            id="dimension-accounting-bars"
            title="Where the dimensions go in the running example"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
            before={"Both counts for the running example: each bar is one side of the map, cut into its two subspaces."}
          >
            <div style={{ overflowX: 'auto' }}>
              <DimensionLedger data={dimensionAccountingBars} theme="navy" variant="pair" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-null-space-orthogonal-to-row-space'} id="null-space-orthogonal-to-row-space" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-fundamental-spaces-orthogonal-complements-matrix'}
            id="fundamental-spaces-orthogonal-complements-matrix"
            title="Orthogonal Complements"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-orth'} dangerouslySetInnerHTML={{ __html: demoUnits.orth }} />,
          `These two right angles are what later let any vector be decomposed into a solvable part and an unreachable one.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          <Theorem key={'thm-row-space-to-column-space'} id="row-space-to-column-space" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule3,
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-subspace-map'}
            id="four-subspace-map"
            title="The four subspaces of the running example"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
            before={"The picture described above, drawn for the running example: the domain on the left, the codomain on the right, each split into its two subspaces."}
          >
            <div style={{ overflowX: 'auto' }}>
              <FourSubspaceMap data={runningExampleSubspaces} theme="navy" variant="strang" />
            </div>
          </DiagramFrame>,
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
            id="subspaces-by-type"
            title="The four subspaces, by matrix type"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
          >
            <ObjectTypeProfile data={subspacesByType} theme="navy" variant="grid" />
          </DiagramFrame>,
          `The third row is the one that does something the others do not. Symmetry makes $\\operatorname{Row}(A) = \\operatorname{Col}(A)$ and $\\operatorname{Null}(A^{\\mathsf{T}}) = \\operatorname{Null}(A)$, so the four subspaces become two — and the two that remain are orthogonal complements of each other. That is exactly the decomposition $\\mathbb{R}^n = S \\oplus S^{\\perp}$ a projection performs, read off the subspace structure rather than from the projection formula.`,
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
            id="four-subspace-card"
            title="The four fundamental subspaces"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
          >
            <IdentitySheet data={fourSubspaceCard} theme="navy" variant="ledger" />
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
            id="fundamental-space-pitfalls"
            title="Common pitfalls with the four fundamental subspaces"
            source="/linear-algebra/vector-spaces/fundamental-spaces"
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
        title:`Four Fundamental Subspaces FAQ`,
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
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Fundamental Subspaces</h1>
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