

// // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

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
// // const keyWords = [
// //   "dimension vector space",
// //   "dimension linear algebra",
// //   "basis size theorem",
// //   "dimension Rn",
// //   "finite dimensional vector space",
// //   "infinite dimensional",
// //   "dimension subspace",
// //   "rank-nullity theorem dimension",
// //   "dimension formula subspace sum",
// //   "isomorphism dimension",
// //   "dimension polynomial space",
// //   "dimension matrix space",
// //   "basis same number elements",
// //   "dimension and independence"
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

// // //     const sectionsContent={

// // //     obj1:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
  
// // //     },
// // //     obj2:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
  
// // //     obj3:{
  
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj4:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj5:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj6:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj7:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj8:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj9:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj10:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj11:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj12:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     },
// // //     obj13:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
// // //       link:'',
  
// // //     },
// // //     obj14:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
// // //       link:'',
  
// // //     },


// // //     obj15:{
  
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
  
// // //     }
  
// // //   }

// // const linkStyle = 'color: inherit; text-decoration: underline;'

// // // ---------- TABLES ----------

// // // obj3 — aggregation: dimensions of standard vector spaces
// // const obj3Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Vector space</th>
// //       <th style="${tableHeaders.aggregation} text-align: center;">Dimension</th>
// //       <th style="${tableHeaders.aggregation}">Standard basis</th>
// //       <th style="${tableHeaders.aggregation}">Note</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">n</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{<b>e</b>₁, …, <b>e</b>ₙ}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one standard basis vector per coordinate axis</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝᵐˣⁿ (real m × n <a href="/linear-algebra/matrix" style="${linkStyle}">matrices</a>)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">mn</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{Eᵢⱼ : 1 ≤ i ≤ m, 1 ≤ j ≤ n}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one matrix unit per entry position</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫ₙ (polynomials of degree ≤ n)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">n + 1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, x, x², …, xⁿ}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant term counts as a basis direction; degree ≤ 2 means dim 3, not 2</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫 (all polynomials)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">∞</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no finite basis</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">for any finite set of max degree N, x^(N+1) escapes the span</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">C[a, b] (continuous functions on [a, b])</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">∞</td>
// //       <td style="padding: 12px 15px; color: #34495e;">no finite basis</td>
// //       <td style="padding: 12px 15px; color: #34495e;">no finite set generates all continuous functions via linear combinations</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj8 — comparison: general subspace sum vs direct sum
// // const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Case</th>
// //       <th style="${tableHeaders.comparison}">Intersection W₁ ∩ W₂</th>
// //       <th style="${tableHeaders.comparison}">Dimension formula</th>
// //       <th style="${tableHeaders.comparison}">Decomposition <b>x</b> = <b>w</b>₁ + <b>w</b>₂</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General sum W₁ + W₂</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may be nontrivial</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exists, but not unique when the intersection is nontrivial</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Direct sum W₁ ⊕ W₂</td>
// //       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} (trivial)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">dim(W₁ ⊕ W₂) = dim(W₁) + dim(W₂)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">exists and is unique for every vector in the sum</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // obj11 — summary capstone: count k vs dimension n
// // const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">k vectors in an n-dimensional space</th>
// //       <th style="${tableHeaders.summary}">Can be independent?</th>
// //       <th style="${tableHeaders.summary}">Can span?</th>
// //       <th style="${tableHeaders.summary}">Can be a basis?</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k &lt; n (too few)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">possible &mdash; the set can always be extended to a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a> by adding n − k vectors</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; the span is a proper subspace of dimension ≤ k</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; cannot span</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k = n (the boundary)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set is independent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set spans</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence and spanning collapse &mdash; either condition alone implies the other, and the set is a basis</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">k &gt; n (too many)</td>
// //       <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; the set is automatically <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">dependent</a></td>
// //       <td style="padding: 12px 15px; color: #34495e;">possible if the set contains n independent vectors</td>
// //       <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; always has redundancy; k − n vectors can be removed</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // // ---------- SECTIONS ----------

// // // const sectionsContent = {
// // //   obj1: {
// // //     title: `Definition`,
// // //     content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

// // // This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

// // // By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `The Basis Size Theorem`,
// // //     content: `If a vector space $V$ has a basis with $n$ elements, then every basis for $V$ has exactly $n$ elements.

// // // The proof rests on two supporting facts. First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

// // // Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

// // // This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `Dimensions of Standard Spaces`,
// // //     content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

// // // The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

// // // The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

// // // The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

// // // The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Finite vs. Infinite Dimension`,
// // //     content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

// // // In finite-dimensional spaces, the theory is clean and complete. Every independent set can be extended to a basis. Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.

// // // In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

// // // On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Dimension and Independence`,
// // //     content: `Dimension places hard constraints on how large an independent set can be.

// // // In an $n$-dimensional space, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always dependent. In $\\mathcal{P}_2$, four or more polynomials are always dependent.

// // // An independent set of exactly $n$ vectors is automatically a basis. Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

// // // An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `Dimension and Spanning`,
// // //     content: `Dimension also constrains spanning sets from the other direction.

// // // In an $n$-dimensional space, any set of fewer than $n$ vectors cannot [span](!/linear-algebra/vector-spaces/span) the space. The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

// // // A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

// // // A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. Removing all redundant vectors produces a basis.

// // // These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `Dimension of Subspaces`,
// // //     content: `If $W$ is a subspace of a finite-dimensional space $V$, then

// // // $$\\dim(W) \\leq \\dim(V)$$

// // // The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. This follows because any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

// // // In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

// // // For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `The Dimension Formula for Subspace Sums`,
// // //     content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, the dimension of their sum satisfies

// // // $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// // // This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

// // // When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the formula simplifies to $\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2)$. In this case the sum is called a direct sum, written $W_1 \\oplus W_2$. Every vector in a direct sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_1 \\in W_1$ and $\\mathbf{w}_2 \\in W_2$.

// // // For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `The Rank-Nullity Theorem as a Dimension Statement`,
// // //     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

// // // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A)) = n$$

// // // The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$.

// // // Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

// // // The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space reduces to row reduction and pivot counting.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Dimension and Isomorphism`,
// // //     content: `Two finite-dimensional vector spaces over the same field are isomorphic — structurally identical as vector spaces — if and only if they have the same dimension.

// // // The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

// // // This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

// // // $\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj11: {
// // //     title: `Summary: Count vs. Dimension`,
// // //     content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // // }


// // // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

// // // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

// // @academic[formula_callout:Dimension Definition
// // $$\\dim(V) = |\\mathcal{B}| \\quad \\text{for any basis } \\mathcal{B} \\text{ of } V$$
// // /linear-algebra/formulas#dimension_definition]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

// // By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Basis Size Theorem`,
// //     content: `If a vector space $V$ has a basis with $n$ elements, then every basis for $V$ has exactly $n$ elements.

// // The proof rests on two supporting facts. First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

// // Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

// // This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Dimensions of Standard Spaces`,
// //     content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

// // The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

// // The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

// // The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

// // The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Finite vs. Infinite Dimension`,
// //     content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

// // In finite-dimensional spaces, the theory is clean and complete. Every independent set can be extended to a basis. Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.

// // In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

// // On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Dimension and Independence`,
// //     content: `Dimension places hard constraints on how large an independent set can be:

// // @academic[formula_callout:Max Independent Set Size
// // $$|S| > \\dim V \\Rightarrow S \\text{ is dependent}$$
// // /linear-algebra/formulas#max_independent_set_size]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always [dependent](!/linear-algebra/vector-spaces/linear-independence). In $\\mathcal{P}_2$, four or more polynomials are always dependent.

// // An independent set of exactly $n$ vectors is automatically a basis. Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

// // An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Dimension and Spanning`,
// //     content: `Dimension also constrains spanning sets from the other direction.

// // In an $n$-dimensional space, any set of fewer than $n$ vectors cannot [span](!/linear-algebra/vector-spaces/span) the space. The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

// // A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

// // A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. Removing all redundant vectors produces a basis.

// // These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Dimension of Subspaces`,
// //     content: `If $W$ is a subspace of a finite-dimensional space $V$, then

// // @academic[formula_callout:Subspace Dimension Inequality
// // $$W \\subseteq V \\Rightarrow \\dim(W) \\leq \\dim(V), \\quad \\text{with equality} \\iff W = V$$
// // /linear-algebra/formulas#subspace_dimension_inequality]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. This follows because any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

// // In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

// // For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Dimension Formula for Subspace Sums`,
// //     content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, the dimension of their sum satisfies

// // @academic[formula_callout:Dimension Sum Formula
// // $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$
// // /linear-algebra/formulas#dimension_sum_formula]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

// // A sum is called a direct sum, written $W_1 \\oplus W_2$, precisely when the two subspaces meet only at the origin:

// // @academic[formula_callout:Direct Sum Criterion
// // $$V = W_1 \\oplus W_2 \\iff V = W_1 + W_2 \\text{ and } W_1 \\cap W_2 = \\{\\mathbf{0}\\}$$
// // /linear-algebra/formulas#direct_sum_criterion]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Every vector in a direct sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_1 \\in W_1$ and $\\mathbf{w}_2 \\in W_2$. For direct sums, the dimension formula collapses to plain addition:

// // @academic[formula_callout:Direct Sum Dimension
// // $$V = W_1 \\oplus W_2 \\Rightarrow \\dim(V) = \\dim(W_1) + \\dim(W_2)$$
// // /linear-algebra/formulas#direct_sum_dimension]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Rank-Nullity Theorem as a Dimension Statement`,
// //     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

// // @academic[formula_callout:Rank-Nullity Theorem (Matrix Form)
// // $$\\dim(\\text{Col}\\,A) + \\dim(\\text{Null}\\,A) = n$$
// // /linear-algebra/formulas#rank_nullity_theorem_matrix_form]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$.

// // Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

// // The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space reduces to row reduction and pivot counting.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Dimension and Isomorphism`,
// //     content: `Two finite-dimensional vector spaces over the same field are isomorphic — structurally identical as vector spaces — if and only if they have the same dimension.

// // The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

// // This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

// // $\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Count vs. Dimension`,
// //     content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }

// // const introContent = {
// //   title: `The Number That Classifies a Vector Space`,
// //   content: `Every basis for a given vector space has the same number of elements. This number — the dimension — is the single most important invariant of the space. It governs how many vectors can be independent, how large a spanning set must be, how subspaces nest inside one another, and whether two spaces are structurally identical.`,
// // }

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the dimension of a vector space?",
// //     answer: "The dimension is the number of vectors in any basis. The basis size theorem guarantees all bases have the same number of elements, making dimension well-defined. The zero space has dimension 0. Rⁿ has dimension n, P_n has dimension n+1, and R^(m×n) has dimension mn.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "Why do all bases have the same size?",
// //     answer: "If basis B has n elements and basis C has m elements, then since B spans and C is independent, m ≤ n. Since C spans and B is independent, n ≤ m. Therefore m = n. This is the basis size theorem, and it is what makes dimension a property of the space rather than a property of a particular basis.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "How does dimension constrain independence and spanning?",
// //     answer: "In an n-dimensional space, more than n vectors are always dependent, and fewer than n vectors cannot span. Exactly n independent vectors automatically form a basis (spanning is free), and exactly n spanning vectors automatically form a basis (independence is free).",
// //     sectionId: "5"
// //   },
// //   obj4: {
// //     question: "What is the dimension of a subspace?",
// //     answer: "A subspace W of an n-dimensional space V satisfies dim(W) ≤ n, with equality only when W = V. For two subspaces, dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂). When their intersection is trivial, the sum is direct and dimensions simply add.",
// //     sectionId: "7"
// //   },
// //   obj5: {
// //     question: "When are two vector spaces isomorphic?",
// //     answer: "Two finite-dimensional vector spaces over the same field are isomorphic if and only if they have the same dimension. Dimension is the single complete invariant: R³, P₂, and the solution space of a third-order linear ODE are all three-dimensional and therefore structurally identical as vector spaces.",
// //     sectionId: "10"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Dimension of a Vector Space",
// //     "description": "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension",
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
// //       "name": "Dimension of a Vector Space"
// //     },
// //     "teaches": [
// //       "Dimension as basis size",
// //       "The basis size theorem",
// //       "Dimensions of Rⁿ, polynomial, and matrix spaces",
// //       "Finite vs infinite dimensional spaces",
// //       "Dimension constraints on independence and spanning",
// //       "Subspace dimension inequality and sum formula",
// //       "Rank-nullity as a dimension statement",
// //       "Dimension as the complete isomorphism invariant",
// //       "Count-versus-dimension regime card unifying independence, spanning, and basis"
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
// //         "name": "Dimension",
// //         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension"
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

// // //    return {
// // //       props:{
// // //          sectionsContent,
// // //          introContent,
// // //           seoData: {
// // //         title: "Title | Learn Math Class",
// // //         description: "Metadescription",
// // //         keywords: keyWords.join(", "),
// // //         url: "/linear-algebra/vector-spaces/dimension",
// // //          name: "name"
// // //       },
        
// // //        }
// // //     }

// // return {
// //   props:{
// //     sectionsContent,
// //     introContent,
// //     obj3Table,
// //     obj8Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Dimension: Basis Size & Invariant | Learn Math Class",
// //       description: "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/vector-spaces/dimension",
// //       name: "Dimension of a Vector Space"
// //     },
// //   }
// // }
// //    }

// // // export default function PageTemplate({seoData,sectionsContent , introContent}) {


// // export default function DimensionPage({seoData, sectionsContent, introContent, obj3Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
// //           <div
// //             key={'obj3-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: obj3Table }}
// //           />,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Dimension of Vector Space</h1>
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


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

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
// const keyWords = [
//   "dimension vector space",
//   "dimension linear algebra",
//   "basis size theorem",
//   "dimension Rn",
//   "finite dimensional vector space",
//   "infinite dimensional",
//   "dimension subspace",
//   "rank-nullity theorem dimension",
//   "dimension formula subspace sum",
//   "isomorphism dimension",
//   "dimension polynomial space",
//   "dimension matrix space",
//   "basis same number elements",
//   "dimension and independence"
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

// //     const sectionsContent={

// //     obj1:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
  
// //     },
// //     obj2:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
  
// //     obj3:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj4:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj5:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj6:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj7:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj8:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj9:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj10:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj11:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj12:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj13:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },
// //     obj14:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },


// //     obj15:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     }
  
// //   }

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj3 — aggregation: dimensions of standard vector spaces
// // obj3 — dimension of the standard spaces, split by whether the count is finite
// const standardDimensions = {
//   kicker: 'Vector spaces \u00B7 dimension',
//   title: 'Dimensions of the standard spaces',
//   tallyLabel: 'spaces',
//   intro: 'Each entry is a space, its dimension, and the basis that produces the count. The split is the point \u2014 the same definition gives a number for the first five and no number at all for the last two.',
//   footnote: 'Dimension is a property of the space, not of any basis for it \u2014 that is the [basis size theorem](#2), and it is what makes the counts below well defined rather than an artefact of the basis chosen. The infinite-dimensional entries are not a failure of the definition; they are what the definition says when no finite set spans.',
//   groups: [
//     {
//       heading: 'Finite dimensional',
//       identities: [
//         {
//           name: 'Coordinate space',
//           formula: '$\\dim(\\mathbb{R}^n) = n$',
//           condition: 'basis $\\{\\mathbf{e}_1, \\ldots, \\mathbf{e}_n\\}$',
//           note: 'One standard basis vector per coordinate axis. The count is the number of independent directions, which for $\\mathbb{R}^n$ is exactly the number of components \u2014 the case every other entry is measured against.',
//         },
//         {
//           name: 'Matrix space',
//           formula: '$\\dim(\\mathbb{R}^{m \\times n}) = mn$',
//           condition: 'basis $\\{E_{ij}\\}$, one per entry position',
//           note: 'Each matrix unit $E_{ij}$ has a single $1$ and zeros elsewhere, so there is one basis element per slot. A $3 \\times 3$ matrix space has dimension $9$, not $3$ \u2014 the shape does not reduce the count.',
//         },
//         {
//           name: 'Polynomials of bounded degree',
//           formula: '$\\dim(\\mathcal{P}_n) = n + 1$',
//           condition: 'basis $\\{1, x, x^2, \\ldots, x^n\\}$',
//           strict: true,
//           note: 'The constant term counts as a basis direction, so degree $\\leq 2$ gives dimension $3$, not $2$. This off-by-one is the most common dimension error, and it comes from reading &quot;degree $n$&quot; as the count rather than the top index.',
//         },
//         {
//           name: 'Symmetric matrices',
//           formula: '$\\dim = \\dfrac{n(n+1)}{2}$',
//           condition: '$n \\times n$, real, $A = A^{\\mathsf{T}}$',
//           note: 'A [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^{n \\times n}$: the symmetry condition ties each below-diagonal entry to its mirror, so only the diagonal and one triangle are free. Strictly smaller than $n^2$ for every $n > 1$.',
//         },
//         {
//           name: 'The zero space',
//           formula: '$\\dim(\\{\\mathbf{0}\\}) = 0$',
//           condition: 'basis is the empty set',
//           strict: true,
//           note: 'Not dimension one. The zero vector is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence) on its own, so it cannot belong to a basis \u2014 the empty set spans the zero space vacuously and is independent vacuously.',
//         },
//       ],
//     },
//     {
//       heading: 'Infinite dimensional',
//       identities: [
//         {
//           name: 'All polynomials',
//           anchor: '#4',
//           anchorLabel: 'Finite vs infinite',
//           formula: '$\\dim(\\mathcal{P}) = \\infty$',
//           condition: 'no finite basis exists',
//           key: true,
//           note: 'For any finite set with maximum degree $N$, the polynomial $x^{N+1}$ escapes its span \u2014 so no finite set can span, and the argument works whatever finite set is proposed.',
//         },
//         {
//           name: 'Continuous functions',
//           anchor: '#4',
//           anchorLabel: 'Finite vs infinite',
//           formula: '$\\dim(C[a,b]) = \\infty$',
//           condition: 'no finite basis exists',
//           key: true,
//           note: 'No finite set of functions generates every continuous function by linear combination. Most of analysis lives here, which is why the finite-dimensional theory has to be stated as such rather than as the general case.',
//         },
//       ],
//     },
//   ],
// }

// // obj8 — comparison: general subspace sum vs direct sum
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Case</th>
//       <th style="${tableHeaders.comparison}">Intersection W₁ ∩ W₂</th>
//       <th style="${tableHeaders.comparison}">Dimension formula</th>
//       <th style="${tableHeaders.comparison}">Decomposition <b>x</b> = <b>w</b>₁ + <b>w</b>₂</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General sum W₁ + W₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may be nontrivial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exists, but not unique when the intersection is nontrivial</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Direct sum W₁ ⊕ W₂</td>
//       <td style="padding: 12px 15px; color: #34495e;">{<b>0</b>} (trivial)</td>
//       <td style="padding: 12px 15px; color: #34495e;">dim(W₁ ⊕ W₂) = dim(W₁) + dim(W₂)</td>
//       <td style="padding: 12px 15px; color: #34495e;">exists and is unique for every vector in the sum</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: count k vs dimension n
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">k vectors in an n-dimensional space</th>
//       <th style="${tableHeaders.summary}">Can be independent?</th>
//       <th style="${tableHeaders.summary}">Can span?</th>
//       <th style="${tableHeaders.summary}">Can be a basis?</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k &lt; n (too few)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">possible &mdash; the set can always be extended to a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a> by adding n − k vectors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; the span is a proper subspace of dimension ≤ k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; cannot span</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k = n (the boundary)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set is independent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set spans</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence and spanning collapse &mdash; either condition alone implies the other, and the set is a basis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">k &gt; n (too many)</td>
//       <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; the set is automatically <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">dependent</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">possible if the set contains n independent vectors</td>
//       <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; always has redundancy; k − n vectors can be removed</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

// // This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

// // By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Basis Size Theorem`,
// //     content: `If a vector space $V$ has a basis with $n$ elements, then every basis for $V$ has exactly $n$ elements.

// // The proof rests on two supporting facts. First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

// // Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

// // This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Dimensions of Standard Spaces`,
// //     content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

// // The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

// // The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

// // The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

// // The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Finite vs. Infinite Dimension`,
// //     content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

// // In finite-dimensional spaces, the theory is clean and complete. Every independent set can be extended to a basis. Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.

// // In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

// // On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Dimension and Independence`,
// //     content: `Dimension places hard constraints on how large an independent set can be.

// // In an $n$-dimensional space, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always dependent. In $\\mathcal{P}_2$, four or more polynomials are always dependent.

// // An independent set of exactly $n$ vectors is automatically a basis. Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

// // An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Dimension and Spanning`,
// //     content: `Dimension also constrains spanning sets from the other direction.

// // In an $n$-dimensional space, any set of fewer than $n$ vectors cannot [span](!/linear-algebra/vector-spaces/span) the space. The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

// // A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

// // A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. Removing all redundant vectors produces a basis.

// // These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Dimension of Subspaces`,
// //     content: `If $W$ is a subspace of a finite-dimensional space $V$, then

// // $$\\dim(W) \\leq \\dim(V)$$

// // The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. This follows because any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

// // In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

// // For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `The Dimension Formula for Subspace Sums`,
// //     content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, the dimension of their sum satisfies

// // $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// // This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

// // When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the formula simplifies to $\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2)$. In this case the sum is called a direct sum, written $W_1 \\oplus W_2$. Every vector in a direct sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_1 \\in W_1$ and $\\mathbf{w}_2 \\in W_2$.

// // For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `The Rank-Nullity Theorem as a Dimension Statement`,
// //     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

// // $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A)) = n$$

// // The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$.

// // Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

// // The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space reduces to row reduction and pivot counting.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Dimension and Isomorphism`,
// //     content: `Two finite-dimensional vector spaces over the same field are isomorphic — structurally identical as vector spaces — if and only if they have the same dimension.

// // The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

// // This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

// // $\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: Count vs. Dimension`,
// //     content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

// @academic[formula_callout:Dimension Definition
// $$\\dim(V) = |\\mathcal{B}| \\quad \\text{for any basis } \\mathcal{B} \\text{ of } V$$
// /linear-algebra/formulas#dimension_definition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

// By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Basis Size Theorem`,
//     content: `If a vector space $V$ has a basis with $n$ elements, then every basis for $V$ has exactly $n$ elements.

// The proof rests on two supporting facts. First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

// Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

// This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Dimensions of Standard Spaces`,
//     content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

// The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

// The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

// The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

// The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Finite vs. Infinite Dimension`,
//     content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

// In finite-dimensional spaces, the theory is clean and complete. Every independent set can be extended to a basis. Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.

// In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

// On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Dimension and Independence`,
//     content: `Dimension places hard constraints on how large an independent set can be:

// @academic[formula_callout:Max Independent Set Size
// $$|S| > \\dim V \\Rightarrow S \\text{ is dependent}$$
// /linear-algebra/formulas#max_independent_set_size]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always [dependent](!/linear-algebra/vector-spaces/linear-independence). In $\\mathcal{P}_2$, four or more polynomials are always dependent.

// An independent set of exactly $n$ vectors is automatically a basis. Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

// An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dimension and Spanning`,
//     content: `Dimension also constrains spanning sets from the other direction.

// In an $n$-dimensional space, any set of fewer than $n$ vectors cannot [span](!/linear-algebra/vector-spaces/span) the space. The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

// A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

// A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. Removing all redundant vectors produces a basis.

// These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Dimension of Subspaces`,
//     content: `If $W$ is a subspace of a finite-dimensional space $V$, then

// @academic[formula_callout:Subspace Dimension Inequality
// $$W \\subseteq V \\Rightarrow \\dim(W) \\leq \\dim(V), \\quad \\text{with equality} \\iff W = V$$
// /linear-algebra/formulas#subspace_dimension_inequality]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. This follows because any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

// In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

// For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Dimension Formula for Subspace Sums`,
//     content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, the dimension of their sum satisfies

// @academic[formula_callout:Dimension Sum Formula
// $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$
// /linear-algebra/formulas#dimension_sum_formula]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

// A sum is called a direct sum, written $W_1 \\oplus W_2$, precisely when the two subspaces meet only at the origin:

// @academic[formula_callout:Direct Sum Criterion
// $$V = W_1 \\oplus W_2 \\iff V = W_1 + W_2 \\text{ and } W_1 \\cap W_2 = \\{\\mathbf{0}\\}$$
// /linear-algebra/formulas#direct_sum_criterion]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Every vector in a direct sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_1 \\in W_1$ and $\\mathbf{w}_2 \\in W_2$. For direct sums, the dimension formula collapses to plain addition:

// @academic[formula_callout:Direct Sum Dimension
// $$V = W_1 \\oplus W_2 \\Rightarrow \\dim(V) = \\dim(W_1) + \\dim(W_2)$$
// /linear-algebra/formulas#direct_sum_dimension]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Rank-Nullity Theorem as a Dimension Statement`,
//     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

// @academic[formula_callout:Rank-Nullity Theorem (Matrix Form)
// $$\\dim(\\text{Col}\\,A) + \\dim(\\text{Null}\\,A) = n$$
// /linear-algebra/formulas#rank_nullity_theorem_matrix_form]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$.

// Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

// The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space reduces to row reduction and pivot counting.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Dimension and Isomorphism`,
//     content: `Two finite-dimensional vector spaces over the same field are isomorphic — structurally identical as vector spaces — if and only if they have the same dimension.

// The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

// This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

// $\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Count vs. Dimension`,
//     content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//   title: `The Number That Classifies a Vector Space`,
//   content: `Every basis for a given vector space has the same number of elements. This number — the dimension — is the single most important invariant of the space. It governs how many vectors can be independent, how large a spanning set must be, how subspaces nest inside one another, and whether two spaces are structurally identical.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the dimension of a vector space?",
//     answer: "The dimension is the number of vectors in any basis. The basis size theorem guarantees all bases have the same number of elements, making dimension well-defined. The zero space has dimension 0. Rⁿ has dimension n, P_n has dimension n+1, and R^(m×n) has dimension mn.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "Why do all bases have the same size?",
//     answer: "If basis B has n elements and basis C has m elements, then since B spans and C is independent, m ≤ n. Since C spans and B is independent, n ≤ m. Therefore m = n. This is the basis size theorem, and it is what makes dimension a property of the space rather than a property of a particular basis.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How does dimension constrain independence and spanning?",
//     answer: "In an n-dimensional space, more than n vectors are always dependent, and fewer than n vectors cannot span. Exactly n independent vectors automatically form a basis (spanning is free), and exactly n spanning vectors automatically form a basis (independence is free).",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "What is the dimension of a subspace?",
//     answer: "A subspace W of an n-dimensional space V satisfies dim(W) ≤ n, with equality only when W = V. For two subspaces, dim(W₁ + W₂) = dim(W₁) + dim(W₂) − dim(W₁ ∩ W₂). When their intersection is trivial, the sum is direct and dimensions simply add.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "When are two vector spaces isomorphic?",
//     answer: "Two finite-dimensional vector spaces over the same field are isomorphic if and only if they have the same dimension. Dimension is the single complete invariant: R³, P₂, and the solution space of a third-order linear ODE are all three-dimensional and therefore structurally identical as vector spaces.",
//     sectionId: "10"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Dimension of a Vector Space",
//     "description": "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension",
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
//       "name": "Dimension of a Vector Space"
//     },
//     "teaches": [
//       "Dimension as basis size",
//       "The basis size theorem",
//       "Dimensions of Rⁿ, polynomial, and matrix spaces",
//       "Finite vs infinite dimensional spaces",
//       "Dimension constraints on independence and spanning",
//       "Subspace dimension inequality and sum formula",
//       "Rank-nullity as a dimension statement",
//       "Dimension as the complete isomorphism invariant",
//       "Count-versus-dimension regime card unifying independence, spanning, and basis"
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
//         "name": "Dimension",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension"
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

// //    return {
// //       props:{
// //          sectionsContent,
// //          introContent,
// //           seoData: {
// //         title: "Title | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/linear-algebra/vector-spaces/dimension",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     standardDimensions,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Dimension: Basis Size & Invariant | Learn Math Class",
//       description: "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/dimension",
//       name: "Dimension of a Vector Space"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {


// export default function DimensionPage({seoData, sectionsContent, introContent, standardDimensions, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//           <DiagramFrame
//             key={'obj3-diagram'}
//             id="standard-dimensions"
//             title="Dimensions of the standard spaces"
//             source="/linear-algebra/vector-spaces/dimension"
//           >
//             <IdentitySheet data={standardDimensions} theme="navy" variant="ledger" />
//           </DiagramFrame>,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Dimension of Vector Space</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import DimensionLedger from '@/app/components/infographics/linear-algebra/DimensionLedger'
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
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import subspacesDiagrams from '@/app/components/linear-algebra copy/matrix/subspacesDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import ComparisonTable2 from '@/app/components/infographics/comparison-table/ComparisonTable2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The dimension of a vector space is the number of vectors in any basis. The page proves that all bases have the same size, gives the dimensions of the standard spaces, contrasts finite and infinite dimension, and shows how dimension limits independent and spanning sets, subspaces and sums of subspaces.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">dim &#8477;&#179; = 3</text><line x1="20" y1="56" x2="46.5" y2="56.0" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="48.0,56.0 44.2,57.8 44.2,54.2" fill="#185FA5"/><line x1="20" y1="56" x2="20.0" y2="33.5" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="20.0,32.0 21.8,35.8 18.2,35.8" fill="#185FA5"/><line x1="20" y1="56" x2="34.8" y2="44.9" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="36.0,44.0 34.1,47.7 31.9,44.8" fill="#185FA5"/><text x="58" y="48" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">3 basis</text><text x="58" y="56" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">vectors</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Count vs. Dimension"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"k vectors in an n-dimensional space","features":[{"id":"c1","name":"Can be independent?","type":"text"},{"id":"c2","name":"Can span?","type":"text"},{"id":"c3","name":"Can be a basis?","type":"text"}],"items":[{"id":"r1","name":"k < n (too few)","values":{"c1":"possible — the set can always be extended to a [basis](!/linear-algebra/vector-spaces/basis) by adding n − k vectors","c2":"impossible — the span is a proper subspace of dimension ≤ k","c3":"impossible — cannot span"}},{"id":"r2","name":"k = n (the boundary)","values":{"c1":"iff the set is independent","c2":"iff the set spans","c3":"independence and spanning collapse — either condition alone implies the other, and the set is a basis"}},{"id":"r3","name":"k > n (too many)","values":{"c1":"impossible — the set is automatically [dependent](!/linear-algebra/vector-spaces/linear-independence)","c2":"possible if the set contains n independent vectors","c3":"impossible — always has redundancy; k − n vectors can be removed"}}]};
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
      { skill: "Find the dimension of a subspace", href: "/linear-algebra/vector-spaces/methods/dimension", desc: "Count the vectors in a basis: the rank for a span, n minus the rank for a solution set.", level: "composite", here: "#1" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite" },
      { skill: "Find the four fundamental subspaces", href: "/linear-algebra/vector-spaces/methods/fundamental-subspaces", desc: "One row reduction gives bases for the column space, row space, null space and left null space.", level: "composite" },
      { skill: "Test vectors for linear independence", href: "/linear-algebra/vector-spaces/methods/linear-independence-test", desc: "Put the vectors in the columns of a matrix and count pivots, or use the determinant.", level: "composite" },
    ] },
    { title: "Matrix methods", items: [
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/dimension')
const keyWords = [
  "dimension vector space",
  "dimension linear algebra",
  "basis size theorem",
  "dimension Rn",
  "finite dimensional vector space",
  "infinite dimensional",
  "dimension subspace",
  "rank-nullity theorem dimension",
  "dimension formula subspace sum",
  "isomorphism dimension",
  "dimension polynomial space",
  "dimension matrix space",
  "basis same number elements",
  "dimension and independence"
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

//     const sectionsContent={

//     obj1:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj13:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     }
  
//   }

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — aggregation: dimensions of standard vector spaces
// obj3 — dimension of the standard spaces, split by whether the count is finite
const standardDimensions = {
  kicker: 'Vector spaces \u00B7 dimension',
  title: 'Dimensions of the standard spaces',
  tallyLabel: 'spaces',
  intro: 'Each entry is a space, its dimension, and the basis that produces the count. The split is the point \u2014 the same definition gives a number for the first five and no number at all for the last two.',
  footnote: 'Dimension is a property of the space, not of any basis for it \u2014 that is the [basis size theorem](#2), and it is what makes the counts below well defined rather than an artefact of the basis chosen. The infinite-dimensional entries are not a failure of the definition; they are what the definition says when no finite set spans.',
  groups: [
    {
      heading: 'Finite dimensional',
      identities: [
        {
          name: 'Coordinate space',
          formula: '$\\dim(\\mathbb{R}^n) = n$',
          condition: 'basis $\\{\\mathbf{e}_1, \\ldots, \\mathbf{e}_n\\}$',
          note: 'One standard basis vector per coordinate axis. The count is the number of independent directions, which for $\\mathbb{R}^n$ is exactly the number of components \u2014 the case every other entry is measured against.',
        },
        {
          name: 'Matrix space',
          formula: '$\\dim(\\mathbb{R}^{m \\times n}) = mn$',
          condition: 'basis $\\{E_{ij}\\}$, one per entry position',
          note: 'Each matrix unit $E_{ij}$ has a single $1$ and zeros elsewhere, so there is one basis element per slot. A $3 \\times 3$ matrix space has dimension $9$, not $3$ \u2014 the shape does not reduce the count.',
        },
        {
          name: 'Polynomials of bounded degree',
          formula: '$\\dim(\\mathcal{P}_n) = n + 1$',
          condition: 'basis $\\{1, x, x^2, \\ldots, x^n\\}$',
          strict: true,
          note: 'The constant term counts as a basis direction, so degree $\\leq 2$ gives dimension $3$, not $2$. This off-by-one is the most common dimension error, and it comes from reading &quot;degree $n$&quot; as the count rather than the top index.',
        },
        {
          name: 'Symmetric matrices',
          formula: '$\\dim = \\dfrac{n(n+1)}{2}$',
          condition: '$n \\times n$, real, $A = A^{\\mathsf{T}}$',
          note: 'A [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^{n \\times n}$: the symmetry condition ties each below-diagonal entry to its mirror, so only the diagonal and one triangle are free. Strictly smaller than $n^2$ for every $n > 1$.',
        },
        {
          name: 'The zero space',
          formula: '$\\dim(\\{\\mathbf{0}\\}) = 0$',
          condition: 'basis is the empty set',
          strict: true,
          note: 'Not dimension one. The zero vector is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence) on its own, so it cannot belong to a basis \u2014 the empty set spans the zero space vacuously and is independent vacuously.',
        },
      ],
    },
    {
      heading: 'Infinite dimensional',
      identities: [
        {
          name: 'All polynomials',
          anchor: '#4',
          anchorLabel: 'Finite vs infinite',
          formula: '$\\dim(\\mathcal{P}) = \\infty$',
          condition: 'no finite basis exists',
          key: true,
          note: 'For any finite set with maximum degree $N$, the polynomial $x^{N+1}$ escapes its span \u2014 so no finite set can span, and the argument works whatever finite set is proposed.',
        },
        {
          name: 'Continuous functions',
          anchor: '#4',
          anchorLabel: 'Finite vs infinite',
          formula: '$\\dim(C[a,b]) = \\infty$',
          condition: 'no finite basis exists',
          key: true,
          note: 'No finite set of functions generates every continuous function by linear combination. Most of analysis lives here, which is why the finite-dimensional theory has to be stated as such rather than as the general case.',
        },
      ],
    },
  ],
}

// obj8 — comparison: general subspace sum vs direct sum
const subspaceSums = {
  kicker: 'Vector spaces \u00B7 subspace sums',
  title: 'Sum and direct sum',
  tallyLabel: 'cases',
  intro: 'One construction with one condition attached. Whether the intersection is trivial decides the dimension formula, the uniqueness of decompositions, and whether the notation $\\oplus$ is permitted at all.',
  footnote: 'The direct sum is not a different operation \u2014 it is the general sum with $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, at which point the correction term vanishes and every decomposition becomes unique. The two rows differ in one hypothesis and everything else follows from it.',
  slots: [
    { key: 'formula',    label: 'dimension' },
    { key: 'condition',  label: 'intersection' },
    { key: 'uniqueness', label: 'decomposition' },
  ],
  groups: [
    {
      heading: 'The general case',
      types: [
        {
          name: 'Sum',
          anchor: '#8',
          shape: 'dense',
          condition: '$W_1 + W_2 = \\{\\mathbf{w}_1 + \\mathbf{w}_2\\}$',
          properties: {
            formula: '$\\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)$',
            condition: 'may be nontrivial',
            uniqueness: 'exists, but not unique',
          },
          note: 'The correction term is a double count: anything in both subspaces is added twice and must be removed once. Two planes through the origin in $\\mathbb{R}^3$ have dimensions summing to four in a three-dimensional space \u2014 the intersection line is the missing one.',
        },
      ],
    },
    {
      heading: 'When the intersection is trivial',
      types: [
        {
          name: 'Direct sum',
          anchor: '#8',
          shape: 'block',
          condition: '$W_1 \\cap W_2 = \\{\\mathbf{0}\\}$',
          properties: {
            formula: '$\\dim W_1 + \\dim W_2$',
            condition: 'trivial \u2014 the origin only',
            uniqueness: 'exists and is unique',
          },
          note: 'With nothing shared there is nothing to subtract, and each vector splits in exactly one way. This is the structure behind [orthogonal complements](!/linear-algebra/vector-spaces/fundamental-spaces) and behind every basis: $V$ is the direct sum of the lines spanned by its basis vectors.',
        },
      ],
    },
  ],
}

// obj11 — summary capstone: count k vs dimension n
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">k vectors in an n-dimensional space</th>
      <th style="${tableHeaders.summary}">Can be independent?</th>
      <th style="${tableHeaders.summary}">Can span?</th>
      <th style="${tableHeaders.summary}">Can be a basis?</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k &lt; n (too few)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">possible &mdash; the set can always be extended to a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a> by adding n − k vectors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; the span is a proper subspace of dimension ≤ k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; cannot span</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k = n (the boundary)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set is independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iff the set spans</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence and spanning collapse &mdash; either condition alone implies the other, and the set is a basis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">k &gt; n (too many)</td>
      <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; the set is automatically <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">dependent</a></td>
      <td style="padding: 12px 15px; color: #34495e;">possible if the set contains n independent vectors</td>
      <td style="padding: 12px 15px; color: #34495e;">impossible &mdash; always has redundancy; k − n vectors can be removed</td>
    </tr>
  </tbody>
</table>
`

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

// This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

// By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Basis Size Theorem`,
//     content: `If a vector space $V$ has a basis with $n$ elements, then every basis for $V$ has exactly $n$ elements.

// The proof rests on two supporting facts. First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

// Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

// This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Dimensions of Standard Spaces`,
//     content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

// The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

// The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

// The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

// The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Finite vs. Infinite Dimension`,
//     content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

// In finite-dimensional spaces, the theory is clean and complete. Every independent set can be extended to a basis. Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.

// In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

// On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Dimension and Independence`,
//     content: `Dimension places hard constraints on how large an independent set can be.

// In an $n$-dimensional space, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always dependent. In $\\mathcal{P}_2$, four or more polynomials are always dependent.

// An independent set of exactly $n$ vectors is automatically a basis. Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

// An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dimension and Spanning`,
//     content: `Dimension also constrains spanning sets from the other direction.

// In an $n$-dimensional space, any set of fewer than $n$ vectors cannot [span](!/linear-algebra/vector-spaces/span) the space. The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

// A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

// A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. Removing all redundant vectors produces a basis.

// These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Dimension of Subspaces`,
//     content: `If $W$ is a subspace of a finite-dimensional space $V$, then

// $$\\dim(W) \\leq \\dim(V)$$

// The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. This follows because any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

// In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

// For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `The Dimension Formula for Subspace Sums`,
//     content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, the dimension of their sum satisfies

// $$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$

// This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

// When $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$, the formula simplifies to $\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2)$. In this case the sum is called a direct sum, written $W_1 \\oplus W_2$. Every vector in a direct sum has a unique decomposition as $\\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_1 \\in W_1$ and $\\mathbf{w}_2 \\in W_2$.

// For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `The Rank-Nullity Theorem as a Dimension Statement`,
//     content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

// $$\\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A)) = n$$

// The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$.

// Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

// The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space reduces to row reduction and pivot counting.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Dimension and Isomorphism`,
//     content: `Two finite-dimensional vector spaces over the same field are isomorphic — structurally identical as vector spaces — if and only if they have the same dimension.

// The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

// This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

// $\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: Count vs. Dimension`,
//     content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj3 aggregation, obj8 comparison, obj11 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: three different bases of the plane, all of size 2,
// against sets that are too small or too large. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box with link, three passages and
// the definition demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBasesTable = ciTableOpen(['set of vectors in the plane', 'reaches every point?', 'no spare vector?', 'basis?', 'size']) +
  ciRow(['(1, 0), (0, 1)', 'yes', 'yes', 'yes', '2'], { color: '#2563EB', cols: [4] }) +
  ciRow(['(1, 2), (3, 1)', 'yes', 'yes', 'yes', '2'], { shade: true, color: '#2563EB', cols: [4] }) +
  ciRow(['(1, 1), (1, −1)', 'yes', 'yes', 'yes', '2'], { color: '#2563EB', cols: [4] }) +
  ciRow(['(1, 2)', 'no — only a line', 'yes', 'no', '1'], { shade: true }) +
  ciRow(['(1, 0), (0, 1), (1, 1)', 'yes', 'no — (1, 1) is spare', 'no', '3'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.

@academic[formula_callout:Dimension Definition
$$\\dim(V) = |\\mathcal{B}| \\quad \\text{for any basis } \\mathcal{B} \\text{ of } V$$
/linear-algebra/formulas#dimension_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This definition relies on [a nontrivial fact](https://linearalgebranotes.com/spaces/dimension#rule-invariance): all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.

By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Dimension Notation`,
    lead: `An operator whose value depends on something the notation usually hides — the field you are counting over — plus a symbol for "no finite count" that is a label rather than a number, and the relation that lets one integer stand in for an entire space. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\mathcal{B}$ and the basis letters come from [basis notation](!/linear-algebra/vector-spaces/basis#notation); $|\\mathcal{B}|$ counting bars from [cardinality notation](!/set-theory/cardinality#notation); $\\operatorname{Col}$, $\\operatorname{Nul}$ and the rank–nullity dictionary from [fundamental-space notation](!/linear-algebra/vector-spaces/fundamental-spaces#notation) and [image and kernel notation](!/linear-algebra/transformations/image-kernel#notation); $\\mathbb{F}$ from [span notation](!/linear-algebra/vector-spaces/span#notation).`,
    entries: [
      {
        id: 'dim-operator',
        tex: `$\\dim(V)$, $\\dim_{\\mathbb{F}}(V)$`,
        read: `the dimension of V — over the field F, when it matters`,
        means: `An upright operator taking a space and returning a count, defined as $|\\mathcal{B}|$ for any basis, per **Definition** above. The parentheses are optional — $\\dim V$ is equally standard — and the subscript names the field of scalars, which most writing omits because it is fixed by context.`,
        cases: `Omitting the subscript is safe until two fields are in play, and then it is essential: $\\mathbb{C}$ has dimension $1$ over $\\mathbb{C}$ and dimension $2$ over $\\mathbb{R}$, so $\\dim_{\\mathbb{C}}(\\mathbb{C}) = 1$ while $\\dim_{\\mathbb{R}}(\\mathbb{C}) = 2$. The space has not changed — only what counts as a scalar.`,
        confusedWith: `A property of the set. Dimension belongs to the space **together with its field**, not to the underlying collection of vectors; a bare $\\dim$ carries an unstated field, and two authors can write the same symbol for different numbers without either being wrong.`,
      },
      {
        id: 'infinite-dimension',
        tex: `$\\dim(V) = \\infty$`,
        read: `V is infinite-dimensional`,
        means: `A label, not an arithmetic value: it records that **no finite basis exists**, which is the distinction **Finite vs. Infinite Dimension** below draws. The prose form "infinite-dimensional" is the more common spelling precisely because the equation invites reading $\\infty$ as a number.`,
        cases: `Where the size genuinely matters, the count is replaced by a cardinal — the dimension of a space with a countably infinite basis is written $\\aleph_0$ rather than $\\infty$, borrowing [cardinality notation](!/set-theory/cardinality#notation); function spaces and polynomial spaces of unbounded degree are the usual inhabitants.`,
        confusedWith: `Arithmetic. $\\dim(V) = \\infty$ cannot be added or subtracted the way finite dimensions can — the subspace and rank–nullity formulas below all carry a silent finiteness assumption, and applying them across an infinite-dimensional space is where they quietly fail.`,
      },
      {
        id: 'isomorphism-relation',
        tex: `$V \\cong W$`,
        read: `V is isomorphic to W`,
        means: `The wavy equals sign claims structural sameness rather than equality — the spaces may consist of entirely different objects. **Dimension and Isomorphism** below gives the classification it enables: over one field, $V \\cong W$ exactly when $\\dim(V) = \\dim(W)$, so a single integer determines the space up to $\\cong$.`,
        cases: `Every $n$-dimensional space over $\\mathbb{F}$ satisfies $V \\cong \\mathbb{F}^{n}$, which is what licenses treating abstract spaces as coordinate space once a basis is chosen — the [coordinate brackets](!/linear-algebra/vector-spaces/basis#notation) are that isomorphism written down.`,
        sameGlyphElsewhere: `$\\cong$ marks congruence in geometry — same shape and size — and the two uses share only the idea of "the same in the ways that matter here"; a third relative, $\\equiv$, means congruence [modulo](!/arithmetic/modulo#2) an integer.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `The Basis Size Theorem`,
    content: ``,
    contentAfterRule1: `

[The proof rests on two supporting facts](https://linearalgebranotes.com/spaces/dimension#rule-exchange). First, in a space spanned by $n$ vectors, any set of more than $n$ vectors is [dependent](!/linear-algebra/vector-spaces/linear-independence). Second, any [spanning](!/linear-algebra/vector-spaces/span) set contains at least as many vectors as any independent set.

Suppose $\\mathcal{B}$ has $n$ elements and $\\mathcal{C}$ has $m$ elements, and both are bases. Since $\\mathcal{B}$ spans $V$ and $\\mathcal{C}$ is independent, we get $m \\leq n$. Since $\\mathcal{C}$ spans $V$ and $\\mathcal{B}$ is independent, we get $n \\leq m$. Together, $m = n$.

This theorem is what makes dimension well-defined. It converts a property of a particular basis (its size) into a property of the space itself.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Dimensions of Standard Spaces`,
    content: `The dimension of $\\mathbb{R}^n$ is $n$. The standard basis $\\{\\mathbf{e}_1, \\dots, \\mathbf{e}_n\\}$ has $n$ elements, and any other basis for $\\mathbb{R}^n$ also has exactly $n$ elements.

The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, one for each entry position.

The polynomial space $\\mathcal{P}_n$ has dimension $n + 1$. The monomial basis $\\{1, x, x^2, \\dots, x^n\\}$ contains $n + 1$ elements. Note the offset: the space of polynomials of degree at most $2$ is three-dimensional, not two-dimensional, because the constant term counts as a basis direction.

The space $\\mathcal{P}$ of all polynomials (no degree bound) is infinite-dimensional. For any proposed finite basis $\\{p_1, \\dots, p_k\\}$, let $N$ be the maximum degree among them. Then $x^{N+1}$ cannot be written as a combination of $p_1, \\dots, p_k$, so the set does not span $\\mathcal{P}$.

The space $C[a, b]$ of continuous functions on $[a, b]$ is also infinite-dimensional, for similar reasons — no finite set of continuous functions can generate all others through linear combinations.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Finite vs. Infinite Dimension`,
    content: `A vector space is finite-dimensional if it has a finite basis, and infinite-dimensional otherwise.

In finite-dimensional spaces, the theory is clean and complete. [Every independent set can be extended to a basis](https://linearalgebranotes.com/spaces/basis-extension#rule-extension). Every spanning set can be reduced to one. The dimension is a finite integer that governs the entire structure of the space.


In infinite-dimensional spaces, the situation is more delicate. Bases still exist (assuming the axiom of choice), but they are called Hamel bases and are often unwieldy — a Hamel basis for $C[0, 1]$ is uncountable and cannot be written down explicitly. In practice, infinite-dimensional spaces are handled with topological tools: Schauder bases (which allow infinite convergent sums), Hilbert space theory, and functional analysis.

On this site, all vector spaces are finite-dimensional unless explicitly stated otherwise. The finite-dimensional theory covers $\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, and solution spaces of linear ODEs with constant coefficients — the spaces that appear in a standard linear algebra course.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Dimension and Independence`,
    content: `Dimension places hard constraints on how large an independent set can be:

@academic[formula_callout:Max Independent Set Size
$$|S| > \\dim V \\Rightarrow S \\text{ is dependent}$$
/linear-algebra/formulas#max_independent_set_size]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This is the absolute ceiling: independence cannot survive past $n$ vectors, no matter how cleverly they are chosen. In $\\mathbb{R}^3$, four or more vectors are always [dependent](!/linear-algebra/vector-spaces/linear-independence). In $\\mathcal{P}_2$, four or more polynomials are always dependent.

An independent set of exactly $n$ vectors [is automatically a basis](https://linearalgebranotes.com/spaces/dimension#rule-right-count). Spanning comes for free once the count reaches the dimension. This is one of the most useful shortcuts in practice: to verify that $n$ vectors in an $n$-dimensional space form a basis, it suffices to check independence alone.

@academic[pitfall,aside:true,width:35%:Counting without checking independence
Calling $(1, 2, 3)$, $(2, 4, 6)$, $(0, 0, 1)$ a basis of $\\mathbb{R}^3$ because there are three of them overlooks $(2, 4, 6) = 2(1, 2, 3)$. Their matrix has only $2$ pivots, so they span a plane and are not a basis.
[Read more](!#pitfall-counting-without-checking-independence)]@

In a typical exercise the vectors are written as the columns of a matrix, and the question is whether they form a basis. The count is compared with the dimension first. When the two agree, one further test settles the question, for example [row reducing that matrix and counting its pivots](https://calculatematrix.com/matrix-calculators/matrix-rank#about): in $\\mathbb{R}^3$, three vectors whose matrix has three pivots, or equivalently a nonzero determinant, are a basis.

An independent set of fewer than $n$ vectors can always be extended to a basis by adding $n - k$ more vectors, where $k$ is the current count. The extension is not unique — there are many ways to complete the set — but the final count is always $n$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Dimension and Spanning`,
    content: `Dimension also constrains spanning sets from the other direction.

`,
    contentAfterRule1: `

The span has dimension at most $k < n$, so it is a proper [subspace](!/linear-algebra/vector-spaces/subspaces) — some vectors in $V$ are unreachable. In $\\mathbb{R}^3$, two vectors can span at most a plane, never all of $\\mathbb{R}^3$.

A spanning set of exactly $n$ vectors is automatically a basis. Independence comes for free once the count hits the dimension. This is the mirror image of the independence shortcut: to verify that $n$ vectors span an $n$-dimensional space, it suffices to check spanning alone, and independence follows.

A spanning set of more than $n$ vectors contains redundancies. At least $k - n$ vectors can be removed without shrinking the span. [Removing all redundant vectors produces a basis](https://linearalgebranotes.com/spaces/basis#rule-shrink-to-basis).

These two shortcuts — "$n$ independent vectors in an $n$-dimensional space form a basis" and "$n$ spanning vectors in an $n$-dimensional space form a basis" — are the workhorses of basis verification.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Dimension of Subspaces`,
    content: `If $W$ is a subspace of a finite-dimensional space $V$, then

@academic[formula_callout:Subspace Dimension Inequality
$$W \\subseteq V \\Rightarrow \\dim(W) \\leq \\dim(V), \\quad \\text{with equality} \\iff W = V$$
/linear-algebra/formulas#subspace_dimension_inequality]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The inequality is strict ($\\dim(W) < \\dim(V)$) for every proper subspace — a subspace that is not all of $V$. The only subspace with $\\dim(W) = \\dim(V)$ is $W = V$ itself. [This follows because](https://linearalgebranotes.com/spaces/dimension#rule-subspace-dimension) any basis for $W$ is an independent set in $V$ with $\\dim(W)$ elements, and extending it to a basis for $V$ adds $\\dim(V) - \\dim(W)$ vectors. If no vectors need adding, $W$ already has a basis for all of $V$.

@academic[pitfall,aside:true,width:35%:Counting components instead of directions
Calling the plane $x + y + z = 0$ three-dimensional because its vectors have three entries gives $\\dim = 3$. It has the basis $(-1, 1, 0)$, $(-1, 0, 1)$, so its dimension is $2$.
[Read more](!#pitfall-counting-components-instead-of-directions)]@

In $\\mathbb{R}^3$, the possible subspace dimensions are $0$ (the zero vector), $1$ (a line through the origin), $2$ (a plane through the origin), and $3$ ($\\mathbb{R}^3$ itself). There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$ — dimension is always a non-negative integer.

For a [matrix](!/linear-algebra/matrix) $A$, the column space is a subspace of $\\mathbb{R}^m$ with dimension equal to the rank, and the null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Both dimensions are bounded by the dimensions of their ambient spaces.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `The Dimension Formula for Subspace Sums`,
    content: `For two [subspaces](!/linear-algebra/vector-spaces/subspaces) $W_1$ and $W_2$ of a finite-dimensional space $V$, [the dimension of their sum](https://calculatematrix.com/matrix-calculators/subspace-intersection#algorithm) satisfies

@academic[formula_callout:Dimension Sum Formula
$$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$$
/linear-algebra/formulas#dimension_sum_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Leaving out the intersection
Adding the dimensions of the $xy$-plane and the $yz$-plane gives $2 + 2 = 4$, more than $\\dim(\\mathbb{R}^3) = 3$. The planes share the $y$-axis, so $\\dim(W_1 + W_2) = 2 + 2 - 1 = 3$.
[Read more](!#pitfall-leaving-out-the-intersection)]@

This is the linear algebra analogue of the inclusion-exclusion formula for counting elements in the union of two sets. The intersection is subtracted because vectors in $W_1 \\cap W_2$ are counted once in $\\dim(W_1)$ and once in $\\dim(W_2)$, but should only contribute once to the dimension of the sum.

A sum is called a direct sum, written $W_1 \\oplus W_2$, precisely when the two subspaces meet only at the origin:

@academic[formula_callout:Direct Sum Criterion
$$V = W_1 \\oplus W_2 \\iff V = W_1 + W_2 \\text{ and } W_1 \\cap W_2 = \\{\\mathbf{0}\\}$$
/linear-algebra/formulas#direct_sum_criterion]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[fact,id:direct-sum-unique-split:A vector of a direct sum splits in one way only
A direct sum looks like any other sum of subspaces. The difference is in the parts: every vector of $W_1 \\oplus W_2$ splits as $\\mathbf{w}_1 + \\mathbf{w}_2$ in one way only, because $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$ leaves no room for a second split.
---
builton: Direct sum | /linear-algebra/definitions#direct_sum
builton: Subspace | /linear-algebra/definitions#subspace
summary: In $W_1 \\oplus W_2$ every vector has exactly one split $\\mathbf{w}_1 + \\mathbf{w}_2$.]@

For direct sums, [the dimension formula collapses to plain addition](https://linearalgebranotes.com/spaces/dimension-formula-for-sums#rule-direct-iff-dimensions-add):

@academic[formula_callout:Direct Sum Dimension
$$V = W_1 \\oplus W_2 \\Rightarrow \\dim(V) = \\dim(W_1) + \\dim(W_2)$$
/linear-algebra/formulas#direct_sum_dimension]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@


@academic[example:Example
For example, in $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane (dimension $2$) and $W_2$ be the $z$-axis (dimension $1$). Their intersection is $\\{\\mathbf{0}\\}$, so $\\dim(W_1 + W_2) = 2 + 1 - 0 = 3$. The sum is all of $\\mathbb{R}^3$, and the decomposition $\\mathbb{R}^3 = W_1 \\oplus W_2$ splits every vector into its $xy$-component and its $z$-component.]@

For finite sets, inclusion-exclusion continues to three sets: add the three sizes, subtract the three pairwise overlaps, then add back the part shared by all three. The same pattern can be tried on three subspaces, with dimensions in place of sizes and intersections in place of overlaps. The simplest test case is three different lines through the origin in $\\mathbb{R}^2$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `The Rank-Nullity Theorem as a Dimension Statement`,
    content: `For an $m \\times n$ [matrix](!/linear-algebra/matrix) $A$, the [rank-nullity theorem](!/linear-algebra/matrix/rank) states

@academic[formula_callout:Rank-Nullity Theorem (Matrix Form)
$$\\dim(\\text{Col}\\,A) + \\dim(\\text{Null}\\,A) = n$$
/linear-algebra/formulas#rank-nullity_theorem_matrix_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The column space is a subspace of $\\mathbb{R}^m$ with dimension $\\text{rank}(A)$. The null space is a subspace of $\\mathbb{R}^n$ with dimension $n - \\text{rank}(A)$. Their dimensions add up to $n$, the dimension of the domain $\\mathbb{R}^n$. The [matrix rank visualizer](!/linear-algebra/visual-tools/matrix-rank) row reduces a matrix and counts the pivot columns step by step.

Interpreted through the lens of [linear transformations](!/linear-algebra/transformations), this says that the $n$ dimensions of the domain split between the image (what the map hits) and the kernel (what the map kills). No dimensions are lost or created — they are redistributed.

@academic[pitfall,aside:true,width:35%:Subtracting the rank from the row count
For a $3 \\times 5$ matrix of rank $2$, taking $3 - 2$ gives nullity $1$. The null space lies in $\\mathbb{R}^5$, so the nullity is $5 - 2 = 3$.
[Read more](!#pitfall-subtracting-the-rank-from-the-row-count)]@

The rank-nullity theorem is the fundamental bridge between abstract dimension theory and concrete matrix computation. It connects the number of pivot columns (rank) to the number of free variables (nullity), and it guarantees that every question about the dimension of a null space or column space [reduces to row reduction and pivot counting](https://calculatematrix.com/matrix-calculators/nullspace#rank-nullity).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Dimension and Isomorphism`,
    content: ``,
    contentAfterRule1: `

The forward direction is straightforward: an isomorphism maps a [basis](!/linear-algebra/vector-spaces) to a basis, preserving the count. The reverse direction is the deeper fact: given any two $n$-dimensional spaces $V$ and $W$, choosing a basis for each creates coordinate maps $V \\to \\mathbb{R}^n$ and $W \\to \\mathbb{R}^n$. Composing one with the inverse of the other gives a direct isomorphism $V \\to W$.

This means dimension is the single complete invariant for finite-dimensional vector spaces. It captures everything about the linear-algebraic structure — independence, span, basis size, subspace behavior — in a single integer. Two spaces with the same dimension may contain very different objects (polynomials vs. matrices vs. functions), but from the perspective of linear algebra, they are indistinguishable.

$\\mathbb{R}^3$, $\\mathcal{P}_2$, and the solution space of a third-order homogeneous linear ODE are all three-dimensional. They are isomorphic as vector spaces. Every theorem that holds in one holds in all three — that is the payoff of the axiomatic approach.

@academic[punchline:Over one field, the dimension alone decides whether two finite-dimensional spaces are the same space with renamed vectors.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: Count vs. Dimension`,
    content: `In an $n$-dimensional space, the relationship between a set's size $k$ and the dimension $n$ controls what the set can be. Sets smaller than $n$ can be independent but never span; sets larger than $n$ can span but are never independent; and at exactly $n$, the two notions collapse — either independence or spanning alone implies the other, making the set a basis. The table below collects these three regimes side by side, organizing the entire interaction of count and dimension into a single reference card.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the dimension formulas of the page in six rows. Each row names the formula, states it and says what it gives, with a line under the name on when it holds and a link to the section that explains it.

It starts from the definition of dimension as the size of any basis and the bound that keeps a subspace no larger than the whole space. Three rows treat sums of subspaces: the dimension of a sum, the test for a direct sum, and how dimensions add in one. The rank-nullity theorem closes the list, while the limits on how many vectors can be independent or spanning sit in the section before.`,
    before: ``,
    after: `Most dimension questions come down to counting basis vectors. Once a basis of each subspace is known, the sum formula, the direct sum test and rank-nullity follow by arithmetic, and the count shows at once whether a subspace can be the whole space.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong dimension counts. Four are marked with a box where they happen in the sections above, and the first, the offset for polynomial spaces, is pointed out in the section on standard spaces. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip counts the wrong thing. $\\mathcal{P}_n$ has dimension $n + 1$, $n$ vectors form a basis only when they are independent, the dimension of a subspace counts directions and not entries, $\\dim(W_1 + W_2)$ subtracts $\\dim(W_1 \\cap W_2)$, and the nullity is $n - \\text{rank}(A)$. Testing a constant polynomial, computing a determinant, or remembering that no subspace exceeds the dimension of its space catches each slip.`,
    link: ``,
  },
}

const introContent = {
  title: `The Number That Classifies a Vector Space`,
  content: `Every basis for a given vector space has the same number of elements. This number — the dimension — is the single most important invariant of the space. It governs how many vectors can be independent, how large a spanning set must be, how subspaces nest inside one another, and whether two spaces are structurally identical.

For step-by-step results on your own numbers, use the [matrix rank](https://calculatematrix.com/matrix-calculators/matrix-rank) and [null space](https://calculatematrix.com/matrix-calculators/nullspace) calculators on CalculateMatrix.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added the zero
// space (one paragraph under "Definition"), the P_n offset and symmetric
// matrices (figure cards under "Dimensions of Standard Spaces"), n vectors
// in R^n (pitfall box under "Dimension and Independence") and three
// subspaces breaking inclusion-exclusion (fact box under "The Dimension
// Formula for Subspace Sums"). Rank-nullity left to the rank and
// image-kernel pages.
const faqQuestions = {
  obj1: {
    question: "Does $\\mathbb{C}$ have dimension $1$ or $2$?",
    answer: "Both, depending on the field of scalars, and neither answer is wrong. Over $\\mathbb{C}$ a single basis vector suffices, so the dimension is $1$; over $\\mathbb{R}$ you need two, giving $\\dim_{\\mathbb{R}}(\\mathbb{C}) = 2$. The space has not changed, only what counts as a scalar. Dimension belongs to a space together with its field.",
    sectionId: "notation"
  },
  obj2: {
    question: "Can you do arithmetic with $\\dim(V) = \\infty$?",
    answer: "No, and this is where the standard formulas quietly fail. Results like the subspace dimension formula and rank-nullity all carry an unstated finiteness assumption, so subtracting infinities produces nonsense. Where the size genuinely matters, a cardinal replaces the symbol: a countably infinite basis gives dimension $\\aleph_0$, not $\\infty$.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why can any $n$-dimensional space be treated as $\\mathbb{R}^n$?",
    answer: "Because every $n$-dimensional space over $\\mathbb{F}$ is isomorphic to $\\mathbb{F}^n$, so once a basis is fixed the two are interchangeable for computation. Choosing the basis is what supplies the translation, and coordinate vectors are that isomorphism written down. Without a chosen basis the correspondence exists but has no concrete form.",
    sectionId: "notation"
  },
  obj4: {
    question: "What is the dimension of the zero vector space?",
    answer: "Zero. The zero vector cannot belong to a basis, because $\\{\\mathbf{0}\\}$ is dependent on its own: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. The basis of $\\{\\mathbf{0}\\}$ is therefore the empty set, which is independent vacuously and spans $\\{\\mathbf{0}\\}$ because the empty linear combination is $\\mathbf{0}$. A basis with no vectors gives $\\dim(\\{\\mathbf{0}\\}) = 0$, not $1$.",
    sectionId: "1"
  },
  obj5: {
    question: "Why does $\\mathcal{P}_2$ have dimension $3$ and not $2$?",
    answer: "Because the constant term is a basis direction too. A general element $a_0 + a_1 x + a_2 x^2$ has three free coefficients, and the basis $\\{1, x, x^2\\}$ has three elements. Reading the subscript as the count leaves out $1$: no combination $ax + bx^2$ equals the constant $5$, since every such combination is $0$ at $x = 0$. In general $\\dim(\\mathcal{P}_n) = n + 1$.",
    sectionId: "3"
  },
  obj6: {
    question: "What is the dimension of the space of symmetric matrices?",
    answer: "For real $n \\times n$ symmetric matrices it is $\\frac{n(n+1)}{2}$. The condition $A = A^{T}$ ties each entry below the diagonal to its mirror above it, so only the diagonal and one triangle can be chosen freely: $n$ diagonal entries plus $\\frac{n(n-1)}{2}$ above them. For $n = 3$ that gives $6$, against $9$ for the space of all $3 \\times 3$ matrices.",
    sectionId: "3"
  },
  obj7: {
    question: "Are any $n$ vectors in $\\mathbb{R}^n$ a basis?",
    answer: "No, the count alone settles nothing. The vectors $(1, 2, 3)$, $(2, 4, 6)$ and $(0, 0, 1)$ are three vectors in $\\mathbb{R}^3$, but $(2, 4, 6) = 2(1, 2, 3)$, their matrix has only $2$ pivots, and they span a plane. What the right count buys is that one check is enough: $n$ independent vectors span automatically and $n$ spanning vectors are independent, so a nonzero determinant decides it.",
    sectionId: "5"
  },
  obj8: {
    question: "Does inclusion-exclusion work for three subspaces?",
    answer: "No, the three-set pattern breaks. Three different lines through the origin of $\\mathbb{R}^2$ meet pairwise, and all together, only at $\\mathbf{0}$, so the pattern predicts $1 + 1 + 1 - 0 - 0 - 0 + 0 = 3$. Their sum is the plane, of dimension $2$, since any two of the lines already span it. The three coordinate axes of $\\mathbb{R}^3$ have the same dimensions and intersections but a sum of dimension $3$, so no formula built from those numbers can work.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Dimension of a Vector Space",
    "description": "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension",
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
      "name": "Dimension of a Vector Space"
    },
    "teaches": [
      "Dimension as basis size",
      "The basis size theorem",
      "Dimensions of Rⁿ, polynomial, and matrix spaces",
      "Finite vs infinite dimensional spaces",
      "Dimension constraints on independence and spanning",
      "Subspace dimension inequality and sum formula",
      "Rank-nullity as a dimension statement",
      "Dimension as the complete isomorphism invariant",
      "Count-versus-dimension regime card unifying independence, spanning, and basis"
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
        "name": "Dimension",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/dimension"
      }
    ]
  },
}

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//           seoData: {
//         title: "Title | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/linear-algebra/vector-spaces/dimension",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    basesTable: ciBasesTable,
  };

  const demoUnits = {
    definition: demoUnitFrame({
      svg: [spanIndependenceDiagrams.independent, spanIndependenceDiagrams.dependent],
      caption: 'Dimension two, then dimension one',
      text: 'The count of vectors is the same in both pictures; the dimension is not. Above, two independent directions give a two-dimensional span. Below, the second vector repeats the first, the span is a line, and the dimension has dropped to one. Dimension counts directions that survive independence, which is why it cannot be read off the size of a list. Collapse and restore it on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
    ranknullity: demoUnitFrame({
      svg: [subspacesDiagrams.colspace, subspacesDiagrams.nullspace],
      caption: 'Pivot columns above, free-column solutions below',
      text: 'Every column of the matrix is either a pivot column, contributing a dimension to the column space, or a free column, contributing a dimension to the null space. No column can be both and none is left out, which is the whole content of the rank-nullity theorem: the two dimensions are partitioning the same finite supply. See the accounting for all four spaces on the',
      href: '/linear-algebra/visual-tools/four-fundamental-subspaces',
      linkText: 'four fundamental subspaces visualizer',
    }),
  };

  const subspaceDimLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Subspaces of $\\mathbb{R}^3$ by dimension',
    preface: 'If $W$ is a subspace of $V$, then $\\dim(W) \\leq \\dim(V)$, with equality only when $W = V$. In $\\mathbb{R}^3$ that leaves exactly four possible dimensions.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Always a whole number',
    conclusion: 'There is no subspace of dimension $\\frac{3}{2}$ or $\\pi$: dimension is always a non-negative integer. See [subspaces](!/linear-algebra/vector-spaces/subspaces) for these four kinds.',
    axis: { top: 'smallest', label: 'dimension', bottom: 'largest' },
    levels: [
      { id: 'zero', name: 'The zero vector', sub: '$\\dim = 0$' },
      { id: 'line', name: 'Line through the origin', sub: '$\\dim = 1$' },
      { id: 'plane', name: 'Plane through the origin', sub: '$\\dim = 2$' },
      { id: 'space', name: '$\\mathbb{R}^3$ itself', sub: '$\\dim = 3$' },
    ],
  };

  const setSizeLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Dimension fixes the counts',
    preface: 'In an $n$-dimensional space, dimension caps independent sets from above and spanning sets from below. A basis sits exactly at $n$.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The two shortcuts',
    conclusion: '$n$ independent vectors in an $n$-dimensional space form a basis, and so do $n$ spanning vectors: once the count reaches the dimension, the other property comes for free.',
    axis: { top: 'most vectors', label: 'size of the set', bottom: 'fewest vectors' },
    levels: [
      { id: 'spanning', name: '[Spanning set](!/linear-algebra/vector-spaces/span)', sub: 'at least $n$ vectors; extras are redundant' },
      { id: 'basis', name: '[Basis](!/linear-algebra/vector-spaces/basis)', sub: 'exactly $n = \\dim V$ vectors' },
      { id: 'indep', name: '[Independent set](!/linear-algebra/vector-spaces/linear-independence)', sub: 'at most $n$ vectors; can be extended' },
    ],
  };

  // ComparisonTable2 (obj4): finite-infinite-dimension
  const finiteInfiniteDimension = {
    kicker: 'dimension',
    title: 'Finite and infinite dimension, side by side',
    intro: 'The finite case is clean and complete; the infinite case needs other tools.',
    tallyLabel: 'compared',
    subjects: [
      { name: 'Finite-dimensional' },
      { name: 'Infinite-dimensional' },
    ],
    features: [
      { label: 'Definition', values: ['has a finite basis', 'has no finite basis'] },
      { label: 'Bases', values: ['every independent set extends to a basis; every spanning set reduces to one', 'exist (with the axiom of choice) as Hamel bases, often unwieldy'] },
      { label: 'Dimension', values: ['a finite integer that governs the whole structure', 'not a finite number: a Hamel basis for $C[0, 1]$ is uncountable'] },
      { label: 'Working tools', values: ['the theory on this site', 'Schauder bases, Hilbert spaces, functional analysis'] },
      { label: 'Examples', values: ['$\\mathbb{R}^n$, $\\mathcal{P}_n$, $\\mathbb{R}^{m \\times n}$, solution spaces of linear ODEs with constant coefficients', '$C[0, 1]$; the space of all real sequences'] },
    ],
    footnote: 'On this site every vector space is finite-dimensional unless stated otherwise.',
  };
  // TheoremCard data (basis-size-chain); every fact is from the section text
  const basisSizeChain = {
    header: { kicker: 'Dimension', title: 'The Basis Size Theorem', lede: 'Every basis of $V$ has the same number of elements.' },
    chain: [
      { name: 'Two bases', text: '$\\mathcal{B}$ with $n$ elements, $\\mathcal{C}$ with $m$', items: ['In a space spanned by $n$ vectors, more than $n$ vectors are dependent', 'A spanning set has at least as many vectors as an independent set'], edge: '$\\mathcal{B}$ spans, $\\mathcal{C}$ is independent' },
      { name: 'First inequality', text: '$m \\leq n$', edge: 'swap the roles' },
      { name: 'Second inequality', text: '$n \\leq m$, so $m = n$', items: ['Dimension is well-defined'] },
    ],
  };



  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-degree-as-the-dimension', name: `Taking the degree as the dimension`, errorAt: 0,
        what: `The dimension of $\\mathcal{P}_n$ is read off its subscript, so the polynomials of degree at most $2$ are said to form a two-dimensional space. The constant term is left out of the count.`,
        wrong: [`Every polynomial of degree at most $2$ is built from $x$ and $x^2$, so $\\dim(\\mathcal{P}_2) = 2$.`],
        right: [`A general element is $a_0 + a_1 x + a_2 x^2$, with three free coefficients. The basis is $\\{1, x, x^2\\}$, which has three elements, so $\\dim(\\mathcal{P}_2) = 3$. In general $\\dim(\\mathcal{P}_n) = n + 1$.`],
        why: `The degree $n$ names the highest power, the last index in the list $x^0, x^1, \\dots, x^n$, and that list has $n + 1$ entries.`,
        check: `Test a constant. The polynomial $p(x) = 5$ belongs to $\\mathcal{P}_2$, but no combination $a x + b x^2$ equals it, because every such combination is $0$ at $x = 0$. A set that misses a constant cannot be a basis.` },
      { id: 'counting-without-checking-independence', name: `Counting without checking independence`, errorAt: 0,
        what: `A set of exactly $n$ vectors in an $n$-dimensional space is declared a basis because the count matches the dimension. The shortcut needs independence, or spanning, as well; the count alone settles nothing.`,
        wrong: [`$(1, 2, 3)$, $(2, 4, 6)$ and $(0, 0, 1)$ are three vectors in $\\mathbb{R}^3$, and $\\dim(\\mathbb{R}^3) = 3$, so they form a basis.`],
        right: [`Put the vectors in the columns of a matrix and row reduce.`, `$$\\begin{pmatrix} 1 & 2 & 0 \\\\ 2 & 4 & 0 \\\\ 3 & 6 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$$`, `There are only $2$ pivots. The set is dependent, since $(2, 4, 6) = 2(1, 2, 3)$, and its span is the plane of all vectors $(a, 2a, 3a + c)$. The vector $(1, 0, 0)$ is not in it, so the set does not span $\\mathbb{R}^3$ and is not a basis.`],
        why: `The shortcut "$n$ independent vectors in an $n$-dimensional space form a basis" is remembered as "$n$ vectors form a basis", and the condition drops out.`,
        check: `For $n$ vectors in $\\mathbb{R}^n$, compute the determinant of their matrix. Here the first two columns are proportional, so the determinant is $0$ and the vectors are not a basis.` },
      { id: 'counting-components-instead-of-directions', name: `Counting components instead of directions`, errorAt: 0,
        what: `The dimension of a subspace of $\\mathbb{R}^3$ is taken to be $3$ because its vectors have three entries. The number of entries describes the space the vectors live in; the dimension of the subspace counts the independent directions inside it.`,
        wrong: [`$W = \\{(x, y, z) : x + y + z = 0\\}$ consists of vectors with three components, so $\\dim(W) = 3$.`],
        right: [`Solve the equation for $x$, so $x = -y - z$ with $y$ and $z$ free.`, `$$(x, y, z) = y(-1, 1, 0) + z(-1, 0, 1)$$`, `The two vectors are independent and span $W$, so $\\dim(W) = 2$: $W$ is a plane through the origin.`],
        why: `For $\\mathbb{R}^n$ itself the number of components and the dimension agree, and the coincidence is carried over to every subspace.`,
        check: `Use the subspace inequality. If $\\dim(W) = 3$, then $W$ would be all of $\\mathbb{R}^3$. But $(1, 0, 0)$ is not in $W$, because $1 + 0 + 0 \\neq 0$, so $\\dim(W) < 3$.` },
      { id: 'leaving-out-the-intersection', name: `Leaving out the intersection`, errorAt: 1,
        what: `The dimension of a sum of subspaces is found by adding the two dimensions, and the correction term $\\dim(W_1 \\cap W_2)$ is dropped. Plain addition is correct only for a direct sum.`,
        wrong: [`In $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane, spanned by $\\mathbf{e}_1$ and $\\mathbf{e}_2$, and $W_2$ the $yz$-plane, spanned by $\\mathbf{e}_2$ and $\\mathbf{e}_3$.`, `Then $\\dim(W_1 + W_2) = 2 + 2 = 4$.`],
        right: [`In $\\mathbb{R}^3$, let $W_1$ be the $xy$-plane, spanned by $\\mathbf{e}_1$ and $\\mathbf{e}_2$, and $W_2$ the $yz$-plane, spanned by $\\mathbf{e}_2$ and $\\mathbf{e}_3$.`, `The two planes meet in the $y$-axis, spanned by $\\mathbf{e}_2$, so $\\dim(W_1 \\cap W_2) = 1$.`, `$$\\dim(W_1 + W_2) = 2 + 2 - 1 = 3$$`, `The sum is all of $\\mathbb{R}^3$.`],
        why: `In the direct-sum example of the $xy$-plane and the $z$-axis the dimensions really do add, and the same step is repeated for subspaces that overlap.`,
        check: `The dimension of a sum can never exceed the dimension of the whole space. A result of $4$ inside $\\mathbb{R}^3$ is impossible, so something was counted twice. Listing the spanning vectors shows what: $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_2, \\mathbf{e}_3$ contains $\\mathbf{e}_2$ twice.` },
      { id: 'subtracting-the-rank-from-the-row-count', name: `Subtracting the rank from the row count`, errorAt: 0,
        what: `The nullity is computed as $m - \\text{rank}(A)$, the number of rows minus the rank. The null space lives in the domain $\\mathbb{R}^n$, so the rank is subtracted from the number of columns.`,
        wrong: [`Take
$$A = \\begin{pmatrix} 1 & 0 & 2 & 0 & 1 \\\\ 0 & 1 & 3 & 1 & 0 \\\\ 1 & 1 & 5 & 1 & 1 \\end{pmatrix}$$`, `The third row is the sum of the first two, so $\\text{rank}(A) = 2$, and $\\dim(\\text{Null}\\,A) = 3 - 2 = 1$.`],
        right: [`$A$ is $3 \\times 5$, so $n = 5$ and $\\dim(\\text{Null}\\,A) = 5 - 2 = 3$. The pivots are in columns $1$ and $2$, the variables $x_3, x_4, x_5$ are free, and the three null-space vectors $(-2, -3, 1, 0, 0)$, $(0, -1, 0, 1, 0)$ and $(-1, 0, 0, 0, 1)$ form a basis.`],
        why: `$m$ comes first in "$m \\times n$", and the rank is often read from the nonzero rows of the echelon form, so the row count looks like the natural number to subtract from.`,
        check: `Count free variables. Every column without a pivot gives one free variable, so the nullity is the number of columns minus the number of pivots, here $5 - 2 = 3$. The number $m - r = 1$ is the dimension of a different space, the null space of $A^T$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it gives' },
    ],
    rows: [
      { name: 'Dimension', formula: '$\\dim(V) = |\\mathcal{B}|$', says: 'the number of vectors in any basis $\\mathcal{B}$ of $V$',
        sub: 'Well defined because all bases have the same size, from [the definition](!#1).' },
      { name: 'Subspace dimension', formula: '$W \\subseteq V \\Rightarrow \\dim(W) \\leq \\dim(V)$', says: 'a subspace is never larger than the space, with equality only when $W = V$',
        sub: 'Holds in a finite-dimensional space, as [dimension of subspaces](!#7) shows.' },
      { name: 'Dimension of a sum', formula: '$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$', says: 'the dimension of the sum of two subspaces',
        sub: 'Like inclusion-exclusion, it subtracts the overlap counted twice; see [the dimension formula for subspace sums](!#8).' },
      { name: 'Direct sum test', formula: '$V = W_1 \\oplus W_2 \\iff V = W_1 + W_2$ and $W_1 \\cap W_2 = \\{\\mathbf{0}\\}$', says: 'when a sum is direct',
        sub: 'A direct sum is one whose two subspaces meet only at the origin, as [the dimension formula for subspace sums](!#8) explains.' },
      { name: 'Direct sum dimension', formula: '$V = W_1 \\oplus W_2 \\Rightarrow \\dim(V) = \\dim(W_1) + \\dim(W_2)$', says: 'the dimensions simply add',
        sub: 'The sum formula with nothing to subtract for the overlap, from [the dimension formula for subspace sums](!#8).' },
      { name: 'Rank-nullity theorem', formula: '$\\dim(\\text{Col}\\,A) + \\dim(\\text{Null}\\,A) = n$', says: 'for an $m \\times n$ matrix, the column space and null space dimensions add up to $n$',
        sub: 'The $n$ dimensions of the domain split between image and kernel, as [the rank-nullity theorem](!#9) explains.' },
    ],
  };

  // DimensionLedger 2026-11-14: The domain split for a three by five matrix (obj9).
  const rankNullityDimensionBar = {
    intro: 'A $3 \\times 5$ matrix of rank $2$. The null space lies in $\\mathbb{R}^5$, so its dimension is $5 - 2 = 3$.',
    identity: '$\\dim(\\text{Col}\\,A) + \\dim(\\text{Null}\\,A) = n$',
    bars: [
      { label: 'Domain', space: 'R⁵', total: 5,
        segments: [
          { label: 'Rank', size: 2, hot: true },
          { label: 'Nullity', size: 3 },
        ] },
    ],
  };

return {
  props:{
    pageTheorems,
    rankNullityDimensionBar,
    formulaSummaryData,
    pitfallData,
      basisSizeChain,
    finiteInfiniteDimension,
    setSizeLevels,
    subspaceDimLevels,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    standardDimensions,
    subspaceSums,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Dimension: Basis Size & Invariant | Learn Math Class",
      description: "Dimension of vector spaces: basis size theorem, standard space dimensions, finite vs infinite dimension, constraints on independence and spanning, subspace dimensions, and isomorphism.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/dimension",
      name: "Dimension of a Vector Space"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {


const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function DimensionPage({ pageTheorems, rankNullityDimensionBar, formulaSummaryData, pitfallData,basisSizeChain, finiteInfiniteDimension, setSizeLevels, subspaceDimLevels, seoData, sectionsContent, introContent, standardDimensions, subspaceSums, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A line needs one number to locate a point, a plane two, space three — that count feels like the "size" of the space.`,
        content: [
          `A point on a road is fixed by one distance, a spot on a map by two coordinates, a position in a room by three. Linear algebra makes that count precise using bases: sets of vectors that reach everything with nothing spare.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `In the plane, every basis that turns up has exactly two vectors.`,
        content: [
          `Three quite different pairs all reach every point without redundancy. A single vector reaches only a line; three vectors always carry a spare one.`,
          ciTable('basesTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `The number 2 is not an accident of the bases tried: every basis of the plane must have two vectors.`,
        content: [
          `This definition relies on a nontrivial fact: all bases for $V$ have the same size. Without this guarantee, "the number of vectors in a basis" would depend on which basis was chosen, and the definition would be meaningless. The basis size theorem, proved in the next section, ensures that the count is intrinsic to the space itself.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [dimension](!/linear-algebra/definitions#dimension) of a vector space $V$, written $\\dim(V)$, is the number of vectors in any basis of $V$.`,
        formula: [
          `The dimension of a vector space $V$, written $\\dim(V)$, is the number of vectors in any [basis](!/linear-algebra/vector-spaces) for $V$.`,
          `@academic[formula_callout:Dimension Definition
$$\\dim(V) = |\\mathcal{B}| \\quad \\text{for any basis } \\mathcal{B} \\text{ of } V$$
/linear-algebra/formulas#dimension_definition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So $\\dim(\\mathbb{R}^2) = 2$, whichever basis is used to count.`,
      },
      {
        id: 'kind',
        lead: `Dimension is a single whole number belonging to the space itself, not to any one basis.`,
        content: [
          `By convention, the zero space $\\{\\mathbf{0}\\}$ has dimension $0$. Its only "basis" is the empty set, which contains no vectors, is vacuously independent, and spans $\\{\\mathbf{0}\\}$ since the empty linear combination produces $\\mathbf{0}$.`,
          <div key={'unit-definition'} dangerouslySetInnerHTML={{ __html: demoUnits.definition }} />,
          `Every result later on this page is a consequence of that one distinction between counting vectors and counting directions.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes and what does not: count independent directions, not vectors.`,
        content: `Three vectors in the plane still give dimension $2$, because one is spare; two vectors on the same line give dimension $1$. Only a basis gives the right count, and the fact that every basis gives the same count is the [basis size theorem](!/linear-algebra/vector-spaces/dimension#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the basis size theorem, the dimensions of standard spaces, finite and infinite dimension, and how dimension relates to independence, spanning and subspaces.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the dimension of a subspace](!/linear-algebra/vector-spaces/methods/dimension) →@`,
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
            sheet={laSpacesNotationSheet}
            current={'/linear-algebra/vector-spaces/dimension'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-basis-size-theorem'} id="basis-size-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'obj2-theorem'}
            id="basis-size-chain"
            title="The Basis Size Theorem: the two inequalities"
            source="/linear-algebra/vector-spaces/dimension"
            before={`The proof is two uses of one fact, with the roles of the bases swapped.`}
            after={`That is what makes dimension well-defined: the size of a basis is a property of the space, not of the basis chosen.`}
          >
            <TheoremCard data={basisSizeChain} variant="chain" theme={theoremTheme} />
          </DiagramFrame>,

        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'obj3-diagram'}
            id="standard-dimensions"
            title="Dimensions of the standard spaces"
            source="/linear-algebra/vector-spaces/dimension"
          >
            <IdentitySheet data={standardDimensions} theme="navy" variant="ledger" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-finite-field-size'} id="finite-field-size" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-complex-space-as-real'} id="complex-space-as-real" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `The two cases side by side, as this section describes them.`,
          <DiagramFrame
            key={'obj4-comparison'}
            id="finite-infinite-dimension"
            title="Finite and infinite dimension, side by side"
            source="/linear-algebra/vector-spaces/dimension"
          >
            <ComparisonTable2 data={finiteInfiniteDimension} />
          </DiagramFrame>,
          `Everything in the left-hand column is what the rest of this page relies on: a finite basis, a dimension that is a whole number, sets that extend or reduce to bases. The right-hand column marks where that stops working and other tools take over.`,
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
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrameV2
            key={'obj6-diagram'}
            id="set-size-dimension-pyramid"
            title="Independent, basis, spanning: sizes fixed by dimension"
            source="/linear-algebra/vector-spaces/dimension"
          >
            <Hierarchy data={setSizeLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-dimension-of-subspace'} id="dimension-of-subspace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'obj7-diagram'}
            id="subspace-dimension-ladder"
            title="Subspaces of R³ by dimension"
            source="/linear-algebra/vector-spaces/dimension"
          >
            <Hierarchy data={subspaceDimLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrameV2>,
          `@academic[punchline:A subspace can only be smaller by whole dimensions, and one with the full dimension is the whole space.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-dimension-formula'} id="dimension-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-direct-sum-dimension'} id="direct-sum-dimension" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj8-diagram'}
            id="subspace-sums"
            title="Sum and direct sum"
            source="/linear-algebra/vector-spaces/dimension"
          >
            <ObjectTypeProfile data={subspaceSums} theme="navy" variant="stack" />
          </DiagramFrame>,
          `The uniqueness column is the one that matters, and it is easy to read past. In a general sum a vector can usually be written as $\\mathbf{w}_1 + \\mathbf{w}_2$ in many ways — shift any element of the intersection from one part to the other and the sum is unchanged. A trivial intersection removes that freedom entirely, which is why the direct sum is the condition under which a decomposition can be spoken of as **the** decomposition.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-dimension-ledger'}
            id="rank-nullity-dimension-bar"
            title="The domain split for a three by five matrix"
            source="/linear-algebra/vector-spaces/dimension"
            before={"The matrix from the note beside the text: the five dimensions of the domain, split between the image and the kernel."}
          >
            <div style={{ overflowX: 'auto' }}>
              <DimensionLedger data={rankNullityDimensionBar} theme="navy" variant="bars" />
            </div>
          </DiagramFrame>,
                  <div key={'unit-ranknullity'} dangerouslySetInnerHTML={{ __html: demoUnits.ranknullity }} />,
          `Read this way the theorem is bookkeeping rather than a surprise: the columns were always going to be divided between the two spaces.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-isomorphic-iff-same-dimension'} id="isomorphic-iff-same-dimension" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule1,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-dimension-summary-count-vs-dimension-matrix'}
            id="dimension-summary-count-vs-dimension-matrix"
            title="Summary: Count vs. Dimension"
            source="/linear-algebra/vector-spaces/dimension"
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
            id="dimension-formula-summary"
            title="Dimension formulas"
            source="/linear-algebra/vector-spaces/dimension"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="dimension-pitfalls"
            title="Common pitfalls with dimension"
            source="/linear-algebra/vector-spaces/dimension"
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
        title:`Dimension FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Dimension of Vector Space</h1>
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