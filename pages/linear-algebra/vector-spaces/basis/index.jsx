// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){
// const keyWords = [
//   "basis of vector space",
//   "vector space basis",
//   "basis definition linear algebra",
//   "linear independence and span",
//   "coordinates relative to basis",
//   "standard basis Rn",
//   "change of basis",
//   "change of basis matrix",
//   "unique representation vectors",
//   "coordinate vector",
//   "basis for column space",
//   "basis for null space",
//   "finding a basis",
//   "vector space dimension",
//   "isomorphism finite dimensional",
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

  
// // URL: /linear-algebra/vector-spaces/
// // (The hub itself functions as the basis page — there is no separate /basis child page)


// // const sectionsContent = {
// //   obj1: {
// //     title: `What a Vector Space Is`,
// //     content: `Vectors in $\\mathbb{R}^n$ can be added and scaled. So can polynomials, [matrices](!/linear-algebra/matrix), and continuous functions. A vector space is the formal name for any collection of objects where these two operations — addition and scalar multiplication — satisfy ten algebraic [axioms](!/linear-algebra/vector-spaces/axioms): closure, commutativity, associativity, the existence of a zero element, additive inverses, and the expected distributive and identity laws for scalars.

// // The objects in a vector space are called vectors regardless of whether they look like arrows, columns of numbers, polynomials, or functions. The power of the abstraction is that every theorem proved from the axioms alone applies to every vector space simultaneously. [Linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), basis, [dimension](!/linear-algebra/vector-spaces/dimension), and [subspaces](!/linear-algebra/vector-spaces/subspaces) are all defined from the axioms, and their properties carry over to any setting where the axioms hold.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Basis: Definition`,
// //     content: `A basis for a vector space $V$ is a set of vectors $\\mathcal{B} = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ that satisfies two conditions simultaneously.

// // The set is [linearly independent](!/linear-algebra/vector-spaces/linear-independence): no vector in the set can be written as a linear combination of the others. Equivalently, the only combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{0}$ is the trivial one with all scalars equal to zero.

// // The set [spans](!/linear-algebra/vector-spaces/span) $V$: every vector in $V$ can be expressed as some linear combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$.

// // Independence means no vector in the basis is wasted. Spanning means no vector in $V$ is out of reach. A basis is a minimal spanning set — remove any element and the span shrinks. It is also a maximal independent set — add any vector from $V$ and independence breaks. These two characterizations are equivalent and place the basis at the exact boundary between "too few" and "too many."`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Unique Representation`,
// //     content: `If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$, then every vector $\\mathbf{v} \\in V$ can be written as

// // $$\\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$

// // in exactly one way. Existence is guaranteed by the spanning condition — every vector is reachable. Uniqueness is guaranteed by independence: if two different sets of scalars both produced $\\mathbf{v}$, subtracting one from the other would give a nontrivial combination equal to $\\mathbf{0}$, contradicting independence.

// // This uniqueness is what separates a basis from an arbitrary spanning set. A spanning set that is not independent can represent some vectors in multiple ways — the representation is ambiguous. A basis eliminates all ambiguity: every vector has exactly one set of coefficients.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Coordinates`,
// //     content: `The scalars $c_1, c_2, \\dots, c_n$ in the unique representation $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$ are called the coordinates of $\\mathbf{v}$ relative to the basis $\\mathcal{B}$. They are collected into a coordinate vector:

// // $$[\\mathbf{v}]_\\mathcal{B} = \\begin{pmatrix} c_1 \\\\ c_2 \\\\ \\vdots \\\\ c_n \\end{pmatrix}$$

// // Coordinates depend entirely on the choice of basis. The same vector $\\mathbf{v}$ has different coordinates in different bases — the vector does not change, but its numerical description does.

// // To find the coordinates of $\\mathbf{v}$ relative to $\\mathcal{B}$, solve the [linear system](!/linear-algebra/linear-systems) $c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$. If the basis vectors are columns of a [matrix](!/linear-algebra/matrix) $B$, this is the system $B\\mathbf{c} = \\mathbf{v}$, and the coordinate vector is $\\mathbf{c} = B^{-1}\\mathbf{v}$ when $B$ is invertible. For the standard basis, $B = I$, so the coordinates are simply the components of $\\mathbf{v}$ itself.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Standard Basis for Rⁿ`,
// //     content: `The most familiar basis for $\\mathbb{R}^n$ is the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$, where $\\mathbf{e}_i$ has a $1$ in position $i$ and zeros elsewhere:

// // $$\\mathbf{e}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{pmatrix}, \\quad \\mathbf{e}_2 = \\begin{pmatrix} 0 \\\\ 1 \\\\ \\vdots \\\\ 0 \\end{pmatrix}, \\quad \\dots, \\quad \\mathbf{e}_n = \\begin{pmatrix} 0 \\\\ 0 \\\\ \\vdots \\\\ 1 \\end{pmatrix}$$

// // Independence is immediate — each vector has a $1$ in a position where all others have $0$, so no vector is a combination of the rest. Spanning follows from the fact that any vector $(v_1, \\dots, v_n) = v_1\\mathbf{e}_1 + \\cdots + v_n\\mathbf{e}_n$.

// // The standard basis has a special property: coordinates relative to it are just the components of the vector. For any other basis, finding coordinates requires solving a system. This is why the standard basis is the default — but it is one choice among infinitely many, and other bases are often better suited to particular problems.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Other Standard Bases`,
// //     content: `Every vector space encountered in practice comes with a natural default basis.

// // The polynomial space $\\mathcal{P}_n$ of polynomials with degree at most $n$ has the monomial basis $\\{1, x, x^2, \\dots, x^n\\}$, consisting of $n + 1$ elements. Every polynomial $a_0 + a_1 x + \\cdots + a_n x^n$ is a linear combination of these monomials, and the coefficients are unique (a polynomial is determined by its coefficients). The coordinates of a polynomial relative to the monomial basis are its coefficients.

// // The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has the matrix unit basis $\\{E_{ij}\\}$, where $E_{ij}$ has a $1$ in position $(i,j)$ and zeros elsewhere. There are $mn$ such matrices, and every $m \\times n$ matrix is a unique linear combination of them. The coordinates of a matrix are its entries.

// // These are all "standard" bases in the sense that they are the most natural first choice. But many problems benefit from non-standard bases: [eigenvector](!/linear-algebra/eigen) bases simplify matrix powers and differential equations, [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) bases simplify projections and least squares, and Fourier bases decompose periodic signals into frequency components. Choosing the right basis is often the key step in solving a problem.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Finding a Basis for a Subspace`,
// //     content: `The three [subspaces](!/linear-algebra/vector-spaces/subspaces) associated with a matrix each have a basis that can be extracted from row reduction.

// // For the column space of an $m \\times n$ matrix $A$: row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — are a basis for $\\text{Col}(A)$. The echelon form reveals which columns are independent, but the original columns are the actual vectors spanning the column space.

// // For the null space: solve $A\\mathbf{x} = \\mathbf{0}$ by reducing to [RREF](!/linear-algebra/linear-systems/echelon-form) and expressing the general solution in terms of free variables. Each free variable contributes one basis vector.

// // For the row space: the nonzero rows of the echelon form are a basis. Unlike the column space, the echelon form's rows — not the original rows — are used, because row operations change individual rows but preserve their span.

// // ## Worked Example

// // For $A = \\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$. Pivots are in columns $1$ and $3$. The column space basis is $\\{(1, 2, 3), (0, 1, 1)\\}$ — the first and third columns of the original $A$. The row space basis is $\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$. The null space has two free variables (columns $2$ and $4$), and solving yields a two-dimensional null space.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Extending and Reducing to a Basis`,
// //     content: `Two fundamental operations guarantee that bases always exist in finite-dimensional spaces.

// // Extension: any linearly independent set can be grown into a basis by adding vectors one at a time. At each step, pick any vector not in the current [span](!/linear-algebra/vector-spaces/span) and adjoin it. Independence is preserved because the new vector is not a combination of the existing ones. The process stops when the span reaches all of $V$.

// // Reduction: any spanning set can be trimmed into a basis by removing redundant vectors. A vector is redundant if it lies in the span of the remaining vectors. Remove redundant vectors one at a time until what remains is independent. The span does not shrink, because each removed vector was already expressible in terms of the others.

// // Both processes terminate because [dimension](!/linear-algebra/vector-spaces/dimension) is finite — the independent set cannot grow past $n$ vectors, and the spanning set cannot shrink below $n$ vectors, where $n = \\dim(V)$. This means every finite-dimensional vector space has a basis, and the choice of basis is highly flexible.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Change of Basis`,
// //     content: `Different bases assign different coordinates to the same vector. The change-of-basis matrix converts between them.

// // If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ satisfies

// // $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$

// // for every vector $\\mathbf{v} \\in V$. The columns of $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ are the $\\mathcal{C}$-coordinate vectors of each $\\mathcal{B}$-basis vector. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}^{-1}$.

// // ## Worked Example

// // In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of $(1, 1)$ are just $(1, 1)$, and the $\\mathcal{C}$-coordinates of $(1, -1)$ are $(1, -1)$. So $P_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (3, 1)$: solve $P\\mathbf{c} = (3, 1)$, giving $\\mathbf{c} = P^{-1}(3, 1) = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = (2, 1)$. So $[\\mathbf{v}]_\\mathcal{B} = (2, 1)$, meaning $\\mathbf{v} = 2(1, 1) + 1(1, -1)$.

// // Change of basis connects to [similarity](!/linear-algebra/transformations/basis-change): if a [linear transformation](!/linear-algebra/transformations) has matrix $A$ in basis $\\mathcal{B}$, its matrix in basis $\\mathcal{C}$ is $P^{-1}AP$. Choosing a good basis — one that simplifies $A$ into diagonal or triangular form — is the central idea behind [diagonalization](!/linear-algebra/eigen/diagonalization).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Coordinates and Isomorphism`,
// //     content: `Choosing a basis for an $n$-dimensional vector space $V$ creates a one-to-one correspondence between $V$ and $\\mathbb{R}^n$. Each vector $\\mathbf{v} \\in V$ maps to its coordinate vector $[\\mathbf{v}]_\\mathcal{B} \\in \\mathbb{R}^n$, and this mapping preserves addition and scalar multiplication:

// // $$[\\mathbf{u} + \\mathbf{v}]_\\mathcal{B} = [\\mathbf{u}]_\\mathcal{B} + [\\mathbf{v}]_\\mathcal{B}, \\qquad [c\\mathbf{v}]_\\mathcal{B} = c[\\mathbf{v}]_\\mathcal{B}$$

// // Such a structure-preserving bijection is called an isomorphism. Its existence means that every $n$-dimensional real vector space — $\\mathbb{R}^n$, $\\mathcal{P}_{n-1}$, $\\mathbb{R}^{m \\times k}$ with $mk = n$, solution spaces of ODEs — behaves identically to $\\mathbb{R}^n$ in all algebraic respects. The objects differ, but the linear algebra is the same.

// // [Dimension](!/linear-algebra/vector-spaces/dimension) is the single invariant that classifies finite-dimensional vector spaces up to isomorphism. Two spaces over the same field are isomorphic if and only if they have the same dimension. This is why dimension occupies such a central place in the theory.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Independence and Span`,
// //     content: `The two concepts that a basis unifies — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [span](!/linear-algebra/vector-spaces/span) — each have their own rich theory.

// // Independence is tested by checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A$ is the matrix whose columns are the vectors. For $n$ vectors in $\\mathbb{R}^n$, this reduces to checking whether the [determinant](!/linear-algebra/determinants) is nonzero. In $\\mathbb{R}^n$, at most $n$ vectors can be independent — any set of $n + 1$ or more is automatically dependent.

// // Span is tested by checking whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$, or for a specific $\\mathbf{b}$ if the question is about membership. The span of a set is always a subspace, and its dimension equals the number of independent vectors in the set.

// // A set of exactly $n$ vectors in an $n$-dimensional space is a basis if and only if it is independent (spanning follows automatically), and if and only if it spans the space (independence follows automatically). At the magic count $n = \\dim(V)$, the two conditions become equivalent.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj12: {
// //     title: `Subspaces and the Fundamental Subspaces`,
// //     content: `A [subspace](!/linear-algebra/vector-spaces/subspaces) is a subset of a vector space that is itself a vector space under the same operations. The subspace test requires only two checks: closure under addition and closure under scalar multiplication. Lines and planes through the origin, null spaces, column spaces, and row spaces are all subspaces.

// // Every $m \\times n$ matrix $A$ defines four [fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces): the column space in $\\mathbb{R}^m$ (dimension $r$), the row space in $\\mathbb{R}^n$ (dimension $r$), the null space in $\\mathbb{R}^n$ (dimension $n - r$), and the left null space in $\\mathbb{R}^m$ (dimension $m - r$), where $r = \\text{rank}(A)$.

// // These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements: the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. The [rank](!/linear-algebra/matrix/rank) governs all four dimensions and completely determines the geometry of the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // };


// // URL: /linear-algebra/vector-spaces/
// // (The hub itself functions as the basis page — there is no separate /basis child page)


// const sectionsContent = {
//   obj1: {
//     title: `What a Vector Space Is`,
//     content: `Vectors in $\\mathbb{R}^n$ can be added and scaled. So can polynomials, [matrices](!/linear-algebra/matrix), and continuous functions. A vector space is the formal name for any collection of objects where these two operations — addition and scalar multiplication — satisfy ten algebraic [axioms](!/linear-algebra/vector-spaces/axioms): closure, commutativity, associativity, the existence of a zero element, additive inverses, and the expected distributive and identity laws for scalars.

// The objects in a vector space are called vectors regardless of whether they look like arrows, columns of numbers, polynomials, or functions. The power of the abstraction is that every theorem proved from the axioms alone applies to every vector space simultaneously. [Linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), basis, [dimension](!/linear-algebra/vector-spaces/dimension), and [subspaces](!/linear-algebra/vector-spaces/subspaces) are all defined from the axioms, and their properties carry over to any setting where the axioms hold.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Basis: Definition`,
//     content: `A basis for a vector space $V$ is a set of vectors $\\mathcal{B} = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ that satisfies two conditions simultaneously:

// @academic[formula_callout:Basis Definition
// $$\\mathcal{B} = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\text{ is a basis for } V \\iff \\begin{cases} \\mathcal{B} \\text{ is linearly independent} \\\\ \\text{Span}(\\mathcal{B}) = V \\end{cases}$$
// /linear-algebra/formulas#basis_definition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The set is [linearly independent](!/linear-algebra/vector-spaces/linear-independence): no vector in the set can be written as a linear combination of the others. Equivalently, the only combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{0}$ is the trivial one with all scalars equal to zero.

// The set [spans](!/linear-algebra/vector-spaces/span) $V$: every vector in $V$ can be expressed as some linear combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$.

// Independence means no vector in the basis is wasted. Spanning means no vector in $V$ is out of reach. A basis is a minimal spanning set — remove any element and the span shrinks. It is also a maximal independent set — add any vector from $V$ and independence breaks. These two characterizations are equivalent and place the basis at the exact boundary between "too few" and "too many."`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Unique Representation`,
//     content: `If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$, every vector $\\mathbf{v} \\in V$ has a unique representation as a linear combination of basis vectors:

// @academic[formula_callout:Unique Basis Representation
// $$\\forall\\, \\mathbf{v} \\in V,\\ \\exists!\\, (c_1, \\ldots, c_n): \\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$
// /linear-algebra/formulas#unique_basis_representation]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Existence is guaranteed by the spanning condition — every vector is reachable. Uniqueness is guaranteed by independence: if two different sets of scalars both produced $\\mathbf{v}$, subtracting one from the other would give a nontrivial combination equal to $\\mathbf{0}$, contradicting independence.

// This uniqueness is what separates a basis from an arbitrary spanning set. A spanning set that is not independent can represent some vectors in multiple ways — the representation is ambiguous. A basis eliminates all ambiguity: every vector has exactly one set of coefficients.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Coordinates`,
//     content: `The scalars $c_1, c_2, \\dots, c_n$ in the unique representation $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$ are called the coordinates of $\\mathbf{v}$ relative to the basis $\\mathcal{B}$. They are collected into a coordinate vector:

// @academic[formula_callout:Coordinate Vector
// $$[\\mathbf{v}]_\\mathcal{B} = \\begin{pmatrix} c_1 \\\\ c_2 \\\\ \\vdots \\\\ c_n \\end{pmatrix} \\quad \\text{where } \\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$$
// /linear-algebra/formulas#coordinate_vector]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Coordinates depend entirely on the choice of basis. The same vector $\\mathbf{v}$ has different coordinates in different bases — the vector does not change, but its numerical description does.

// To find the coordinates of $\\mathbf{v}$ relative to $\\mathcal{B}$, solve the [linear system](!/linear-algebra/linear-systems) $c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$. If the basis vectors are columns of a [matrix](!/linear-algebra/matrix) $B$, this is the system $B\\mathbf{c} = \\mathbf{v}$, and the coordinate vector is $\\mathbf{c} = B^{-1}\\mathbf{v}$ when $B$ is invertible. For the standard basis, $B = I$, so the coordinates are simply the components of $\\mathbf{v}$ itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Standard Basis for Rⁿ`,
//     content: `The most familiar basis for $\\mathbb{R}^n$ is the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$, where $\\mathbf{e}_i$ has a $1$ in position $i$ and zeros elsewhere:

// @academic[formula_callout:Standard Basis (Rn)
// $$\\mathbf{e}_i = (0, \\ldots, 0, \\underset{i\\text{-th}}{1}, 0, \\ldots, 0), \\quad i = 1, \\ldots, n$$
// /linear-algebra/formulas#standard_basis_rn]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Independence is immediate — each vector has a $1$ in a position where all others have $0$, so no vector is a combination of the rest. Spanning follows from the fact that any vector $(v_1, \\dots, v_n) = v_1\\mathbf{e}_1 + \\cdots + v_n\\mathbf{e}_n$.

// The standard basis has a special property: coordinates relative to it are just the components of the vector. For any other basis, finding coordinates requires solving a system. This is why the standard basis is the default — but it is one choice among infinitely many, and other bases are often better suited to particular problems.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Other Standard Bases`,
//     content: `Every vector space encountered in practice comes with a natural default basis.

// The polynomial space $\\mathcal{P}_n$ of polynomials with degree at most $n$ has the monomial basis $\\{1, x, x^2, \\dots, x^n\\}$, consisting of $n + 1$ elements. Every polynomial $a_0 + a_1 x + \\cdots + a_n x^n$ is a linear combination of these monomials, and the coefficients are unique (a polynomial is determined by its coefficients). The coordinates of a polynomial relative to the monomial basis are its coefficients.

// The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has the matrix unit basis $\\{E_{ij}\\}$, where $E_{ij}$ has a $1$ in position $(i,j)$ and zeros elsewhere. There are $mn$ such matrices, and every $m \\times n$ matrix is a unique linear combination of them. The coordinates of a matrix are its entries.

// These are all "standard" bases in the sense that they are the most natural first choice. But many problems benefit from non-standard bases: [eigenvector](!/linear-algebra/eigen) bases simplify matrix powers and differential equations, [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) bases simplify projections and least squares, and Fourier bases decompose periodic signals into frequency components. Choosing the right basis is often the key step in solving a problem.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Finding a Basis for a Subspace`,
//     content: `The three [subspaces](!/linear-algebra/vector-spaces/subspaces) associated with a matrix each have a basis that can be extracted from row reduction.

// For the column space of an $m \\times n$ matrix $A$: row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — are a basis for $\\text{Col}(A)$. The echelon form reveals which columns are independent, but the original columns are the actual vectors spanning the column space.

// For the null space: solve $A\\mathbf{x} = \\mathbf{0}$ by reducing to [RREF](!/linear-algebra/linear-systems/echelon-form) and expressing the general solution in terms of free variables. Each free variable contributes one basis vector.

// For the row space: the nonzero rows of the echelon form are a basis. Unlike the column space, the echelon form's rows — not the original rows — are used, because row operations change individual rows but preserve their span.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$. Pivots are in columns $1$ and $3$. The column space basis is $\\{(1, 2, 3), (0, 1, 1)\\}$ — the first and third columns of the original $A$. The row space basis is $\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$. The null space has two free variables (columns $2$ and $4$), and solving yields a two-dimensional null space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Extending and Reducing to a Basis`,
//     content: `Two fundamental operations guarantee that bases always exist in finite-dimensional spaces.

// Extension: any linearly independent set can be grown into a basis by adding vectors one at a time. At each step, pick any vector not in the current [span](!/linear-algebra/vector-spaces/span) and adjoin it. Independence is preserved because the new vector is not a combination of the existing ones. The process stops when the span reaches all of $V$.

// Reduction: any spanning set can be trimmed into a basis by removing redundant vectors. A vector is redundant if it lies in the span of the remaining vectors. Remove redundant vectors one at a time until what remains is independent. The span does not shrink, because each removed vector was already expressible in terms of the others.

// Both processes terminate because [dimension](!/linear-algebra/vector-spaces/dimension) is finite — the independent set cannot grow past $n$ vectors, and the spanning set cannot shrink below $n$ vectors, where $n = \\dim(V)$. This means every finite-dimensional vector space has a basis, and the choice of basis is highly flexible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Change of Basis`,
//     content: `Different bases assign different coordinates to the same vector. The change-of-basis matrix converts between them.

// If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ satisfies

// @academic[formula_callout:Change of Basis Formula
// $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\, [\\mathbf{v}]_\\mathcal{B}$$
// /linear-algebra/formulas#change_of_basis_formula]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// for every vector $\\mathbf{v} \\in V$. The columns of $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ are the $\\mathcal{C}$-coordinate vectors of each $\\mathcal{B}$-basis vector. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse):

// @academic[formula_callout:Change of Basis Inverse
// $$P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = \\bigl(P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\bigr)^{-1}$$
// /linear-algebra/formulas#change_of_basis_inverse]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// ## Worked Example

// In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of $(1, 1)$ are just $(1, 1)$, and the $\\mathcal{C}$-coordinates of $(1, -1)$ are $(1, -1)$. So $P_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (3, 1)$: solve $P\\mathbf{c} = (3, 1)$, giving $\\mathbf{c} = P^{-1}(3, 1) = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = (2, 1)$. So $[\\mathbf{v}]_\\mathcal{B} = (2, 1)$, meaning $\\mathbf{v} = 2(1, 1) + 1(1, -1)$.

// Change of basis connects to [similarity](!/linear-algebra/transformations/basis-change): if a [linear transformation](!/linear-algebra/transformations) has matrix $A$ in basis $\\mathcal{B}$, its matrix in basis $\\mathcal{C}$ is $P^{-1}AP$. Choosing a good basis — one that simplifies $A$ into diagonal or triangular form — is the central idea behind [diagonalization](!/linear-algebra/eigen/diagonalization).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Coordinates and Isomorphism`,
//     content: `Choosing a basis for an $n$-dimensional vector space $V$ creates a one-to-one correspondence between $V$ and $\\mathbb{R}^n$. Each vector $\\mathbf{v} \\in V$ maps to its coordinate vector $[\\mathbf{v}]_\\mathcal{B} \\in \\mathbb{R}^n$, and this mapping preserves addition and scalar multiplication:

// @academic[formula_callout:Coordinate Map Linearity
// $$[\\mathbf{u} + \\mathbf{v}]_\\mathcal{B} = [\\mathbf{u}]_\\mathcal{B} + [\\mathbf{v}]_\\mathcal{B}, \\qquad [c\\mathbf{v}]_\\mathcal{B} = c\\,[\\mathbf{v}]_\\mathcal{B}$$
// /linear-algebra/formulas#coordinate_map_linearity]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Such a structure-preserving bijection is called an isomorphism. Its existence means that every $n$-dimensional real vector space — $\\mathbb{R}^n$, $\\mathcal{P}_{n-1}$, $\\mathbb{R}^{m \\times k}$ with $mk = n$, solution spaces of ODEs — behaves identically to $\\mathbb{R}^n$ in all algebraic respects. The objects differ, but the linear algebra is the same.

// [Dimension](!/linear-algebra/vector-spaces/dimension) is the single invariant that classifies finite-dimensional vector spaces up to isomorphism. Two spaces over the same field are isomorphic if and only if they have the same dimension. This is why dimension occupies such a central place in the theory.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Independence and Span`,
//     content: `The two concepts that a basis unifies — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [span](!/linear-algebra/vector-spaces/span) — each have their own rich theory.

// Independence is tested by checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A$ is the matrix whose columns are the vectors. For $n$ vectors in $\\mathbb{R}^n$, this reduces to checking whether the [determinant](!/linear-algebra/determinants) is nonzero. In $\\mathbb{R}^n$, at most $n$ vectors can be independent — any set of $n + 1$ or more is automatically dependent.

// Span is tested by checking whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$, or for a specific $\\mathbf{b}$ if the question is about membership. The span of a set is always a subspace, and its dimension equals the number of independent vectors in the set.

// A set of exactly $n$ vectors in an $n$-dimensional space is a basis if and only if it is independent (spanning follows automatically), and if and only if it spans the space (independence follows automatically). At the magic count $n = \\dim(V)$, the two conditions become equivalent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Subspaces and the Fundamental Subspaces`,
//     content: `A [subspace](!/linear-algebra/vector-spaces/subspaces) is a subset of a vector space that is itself a vector space under the same operations. The subspace test requires only two checks: closure under addition and closure under scalar multiplication. Lines and planes through the origin, null spaces, column spaces, and row spaces are all subspaces.

// Every $m \\times n$ matrix $A$ defines four [fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces): the column space in $\\mathbb{R}^m$ (dimension $r$), the row space in $\\mathbb{R}^n$ (dimension $r$), the null space in $\\mathbb{R}^n$ (dimension $n - r$), and the left null space in $\\mathbb{R}^m$ (dimension $m - r$), where $r = \\text{rank}(A)$.

// These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements: the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. The [rank](!/linear-algebra/matrix/rank) governs all four dimensions and completely determines the geometry of the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// };

// const introContent = {
//   title: `The Abstract Structure Behind Linear Algebra`,
//   content: `A vector space is any collection of objects where addition and scalar multiplication obey a consistent set of rules. The concept of a basis — a minimal set of vectors from which every other vector can be built uniquely — is the central organizing idea. Choosing a basis assigns coordinates to every vector, connects abstract spaces to concrete computation in Rⁿ, and determines the dimension that classifies the space up to isomorphism.`,
// };



// const faqQuestions = {
//   obj1: {
//     question: "What is a basis of a vector space?",
//     answer: "A basis of a vector space V is a set of vectors that is both linearly independent and spans V. Independence means no vector in the set is a linear combination of the others; spanning means every vector in V is expressible as a linear combination of the basis vectors. A basis is simultaneously a minimal spanning set and a maximal independent set."
//   },
//   obj2: {
//     question: "Why are coordinates relative to a basis unique?",
//     answer: "If a basis B = {v_1, ..., v_n} spans V, every vector in V can be written as a linear combination of the basis vectors. Independence guarantees that this combination is unique: if two different sets of scalars produced the same vector, their difference would give a nontrivial combination equal to zero, contradicting linear independence."
//   },
//   obj3: {
//     question: "What is the standard basis for R^n?",
//     answer: "The standard basis for R^n is the set {e_1, e_2, ..., e_n}, where e_i has a 1 in position i and zeros elsewhere. Its key property is that the coordinates of any vector relative to the standard basis are simply the components of the vector itself, so no system of equations needs to be solved."
//   },
//   obj4: {
//     question: "How do you find a basis for the column space, row space, and null space of a matrix?",
//     answer: "Row reduce the matrix A. The original columns of A corresponding to pivot positions form a basis for the column space. The nonzero rows of the echelon form give a basis for the row space. Solving Ax = 0 with free variables produces basis vectors for the null space, one per free variable."
//   },
//   obj5: {
//     question: "What is a change-of-basis matrix?",
//     answer: "If B and C are two bases for V, the change-of-basis matrix P from B to C converts B-coordinates into C-coordinates: [v]_C = P times [v]_B. Its columns are the C-coordinate vectors of each B-basis vector. The reverse conversion uses the inverse of P. Change of basis is the foundation of similarity transforms and diagonalization."
//   },
// }



// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Basis of a Vector Space",
//     "description": "Learn the basis of a vector space: definition, unique representation, coordinates, standard basis, finding bases, change of basis, and isomorphism with R^n.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/",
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
//       "name": "Basis of a Vector Space"
//     },
//     "teaches": [
//       "Definition of a basis as a linearly independent spanning set",
//       "Unique representation of vectors as linear combinations of basis vectors",
//       "Coordinates relative to a basis and the coordinate vector",
//       "Standard bases for R^n, polynomial spaces, and matrix spaces",
//       "Finding bases for the column space, row space, and null space of a matrix",
//       "Change of basis, change-of-basis matrix, and isomorphism of finite-dimensional vector spaces"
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
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/"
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



//   return {
//   props:{
//      sectionsContent,
//      introContent,
//      faqQuestions,
//      schemas,
//      seoData: {
//        title: "Basis of a Vector Space and Coordinates | Learn Math Class",
//        description: "Learn the basis of a vector space: definition, unique representation, coordinates, standard basis, finding bases, change of basis, and isomorphism with R^n.",
//        keywords: keyWords.join(", "),
//        url: "/linear-algebra/vector-spaces/basis",
//        name: "Basis of a Vector Space"
//      },
//    }
// }
//    }

// export default function BasisVectorSpacePage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {
    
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
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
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
//  <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <meta name="viewport" content="width=device-width, initial-scale=1" />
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Basis of Vector Space</h1>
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
import DimensionLedger from '@/app/components/infographics/linear-algebra/DimensionLedger'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import changeBasisDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/change-basis/changeBasisDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A basis is an independent set that spans the space, so every vector has exactly one representation in it. The page covers coordinates, the standard bases, how to find a basis for a subspace, how to extend or reduce a set to a basis, change of basis, and why coordinates make every space look like Rⁿ.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="50" x2="72" y2="50" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="24" y1="8" x2="24" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="24" y1="50" x2="46.5" y2="50.0" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="48.0,50.0 44.2,51.8 44.2,48.2" fill="#185FA5"/><line x1="24" y1="50" x2="24.0" y2="27.5" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="24.0,26.0 25.8,29.8 22.2,29.8" fill="#185FA5"/><line x1="24" y1="50" x2="58.84766808060394" y2="20.96027659949672" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round"/><polygon points="60.0,20.0 58.3,23.8 55.9,21.0" fill="#854F0B"/><line x1="60" y1="20" x2="60" y2="50" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="24" y1="20" x2="60" y2="20" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="36" y="56" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">e&#8321;</text><text x="18" y="38" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">e&#8322;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">unique coordinates</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite", here: "#7" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Find the dimension of a subspace", href: "/linear-algebra/vector-spaces/methods/dimension", desc: "Count the vectors in a basis: the rank for a span, n minus the rank for a solution set.", level: "composite" },
      { skill: "Test vectors for linear independence", href: "/linear-algebra/vector-spaces/methods/linear-independence-test", desc: "Put the vectors in the columns of a matrix and count pivots, or use the determinant.", level: "composite" },
      { skill: "Find the four fundamental subspaces", href: "/linear-algebra/vector-spaces/methods/fundamental-subspaces", desc: "One row reduction gives bases for the column space, row space, null space and left null space.", level: "composite" },
    ] },
    { title: "Linear transformation methods", items: [
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/basis')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/linear-algebra/vector-spaces/basis')
const keyWords = [
  "basis of vector space",
  "vector space basis",
  "basis definition linear algebra",
  "linear independence and span",
  "coordinates relative to basis",
  "standard basis Rn",
  "change of basis",
  "change of basis matrix",
  "unique representation vectors",
  "coordinate vector",
  "basis for column space",
  "basis for null space",
  "finding a basis",
  "vector space dimension",
  "isomorphism finite dimensional",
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

  
// URL: /linear-algebra/vector-spaces/
// (The hub itself functions as the basis page — there is no separate /basis child page)


// const sectionsContent = {
//   obj1: {
//     title: `What a Vector Space Is`,
//     content: `Vectors in $\\mathbb{R}^n$ can be added and scaled. So can polynomials, [matrices](!/linear-algebra/matrix), and continuous functions. A vector space is the formal name for any collection of objects where these two operations — addition and scalar multiplication — satisfy ten algebraic [axioms](!/linear-algebra/vector-spaces/axioms): closure, commutativity, associativity, the existence of a zero element, additive inverses, and the expected distributive and identity laws for scalars.

// The objects in a vector space are called vectors regardless of whether they look like arrows, columns of numbers, polynomials, or functions. The power of the abstraction is that every theorem proved from the axioms alone applies to every vector space simultaneously. [Linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), basis, [dimension](!/linear-algebra/vector-spaces/dimension), and [subspaces](!/linear-algebra/vector-spaces/subspaces) are all defined from the axioms, and their properties carry over to any setting where the axioms hold.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Basis: Definition`,
//     content: `A basis for a vector space $V$ is a set of vectors $\\mathcal{B} = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ that satisfies two conditions simultaneously.

// The set is [linearly independent](!/linear-algebra/vector-spaces/linear-independence): no vector in the set can be written as a linear combination of the others. Equivalently, the only combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{0}$ is the trivial one with all scalars equal to zero.

// The set [spans](!/linear-algebra/vector-spaces/span) $V$: every vector in $V$ can be expressed as some linear combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$.

// Independence means no vector in the basis is wasted. Spanning means no vector in $V$ is out of reach. A basis is a minimal spanning set — remove any element and the span shrinks. It is also a maximal independent set — add any vector from $V$ and independence breaks. These two characterizations are equivalent and place the basis at the exact boundary between "too few" and "too many."`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Unique Representation`,
//     content: `If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$, then every vector $\\mathbf{v} \\in V$ can be written as

// $$\\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$

// in exactly one way. Existence is guaranteed by the spanning condition — every vector is reachable. Uniqueness is guaranteed by independence: if two different sets of scalars both produced $\\mathbf{v}$, subtracting one from the other would give a nontrivial combination equal to $\\mathbf{0}$, contradicting independence.

// This uniqueness is what separates a basis from an arbitrary spanning set. A spanning set that is not independent can represent some vectors in multiple ways — the representation is ambiguous. A basis eliminates all ambiguity: every vector has exactly one set of coefficients.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Coordinates`,
//     content: `The scalars $c_1, c_2, \\dots, c_n$ in the unique representation $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$ are called the coordinates of $\\mathbf{v}$ relative to the basis $\\mathcal{B}$. They are collected into a coordinate vector:

// $$[\\mathbf{v}]_\\mathcal{B} = \\begin{pmatrix} c_1 \\\\ c_2 \\\\ \\vdots \\\\ c_n \\end{pmatrix}$$

// Coordinates depend entirely on the choice of basis. The same vector $\\mathbf{v}$ has different coordinates in different bases — the vector does not change, but its numerical description does.

// To find the coordinates of $\\mathbf{v}$ relative to $\\mathcal{B}$, solve the [linear system](!/linear-algebra/linear-systems) $c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$. If the basis vectors are columns of a [matrix](!/linear-algebra/matrix) $B$, this is the system $B\\mathbf{c} = \\mathbf{v}$, and the coordinate vector is $\\mathbf{c} = B^{-1}\\mathbf{v}$ when $B$ is invertible. For the standard basis, $B = I$, so the coordinates are simply the components of $\\mathbf{v}$ itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Standard Basis for Rⁿ`,
//     content: `The most familiar basis for $\\mathbb{R}^n$ is the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$, where $\\mathbf{e}_i$ has a $1$ in position $i$ and zeros elsewhere:

// $$\\mathbf{e}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{pmatrix}, \\quad \\mathbf{e}_2 = \\begin{pmatrix} 0 \\\\ 1 \\\\ \\vdots \\\\ 0 \\end{pmatrix}, \\quad \\dots, \\quad \\mathbf{e}_n = \\begin{pmatrix} 0 \\\\ 0 \\\\ \\vdots \\\\ 1 \\end{pmatrix}$$

// Independence is immediate — each vector has a $1$ in a position where all others have $0$, so no vector is a combination of the rest. Spanning follows from the fact that any vector $(v_1, \\dots, v_n) = v_1\\mathbf{e}_1 + \\cdots + v_n\\mathbf{e}_n$.

// The standard basis has a special property: coordinates relative to it are just the components of the vector. For any other basis, finding coordinates requires solving a system. This is why the standard basis is the default — but it is one choice among infinitely many, and other bases are often better suited to particular problems.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Other Standard Bases`,
//     content: `Every vector space encountered in practice comes with a natural default basis.

// The polynomial space $\\mathcal{P}_n$ of polynomials with degree at most $n$ has the monomial basis $\\{1, x, x^2, \\dots, x^n\\}$, consisting of $n + 1$ elements. Every polynomial $a_0 + a_1 x + \\cdots + a_n x^n$ is a linear combination of these monomials, and the coefficients are unique (a polynomial is determined by its coefficients). The coordinates of a polynomial relative to the monomial basis are its coefficients.

// The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has the matrix unit basis $\\{E_{ij}\\}$, where $E_{ij}$ has a $1$ in position $(i,j)$ and zeros elsewhere. There are $mn$ such matrices, and every $m \\times n$ matrix is a unique linear combination of them. The coordinates of a matrix are its entries.

// These are all "standard" bases in the sense that they are the most natural first choice. But many problems benefit from non-standard bases: [eigenvector](!/linear-algebra/eigen) bases simplify matrix powers and differential equations, [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) bases simplify projections and least squares, and Fourier bases decompose periodic signals into frequency components. Choosing the right basis is often the key step in solving a problem.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Finding a Basis for a Subspace`,
//     content: `The three [subspaces](!/linear-algebra/vector-spaces/subspaces) associated with a matrix each have a basis that can be extracted from row reduction.

// For the column space of an $m \\times n$ matrix $A$: row reduce $A$ and identify the pivot columns. The corresponding columns of the original matrix $A$ — not the echelon form — are a basis for $\\text{Col}(A)$. The echelon form reveals which columns are independent, but the original columns are the actual vectors spanning the column space.

// For the null space: solve $A\\mathbf{x} = \\mathbf{0}$ by reducing to [RREF](!/linear-algebra/linear-systems/echelon-form) and expressing the general solution in terms of free variables. Each free variable contributes one basis vector.

// For the row space: the nonzero rows of the echelon form are a basis. Unlike the column space, the echelon form's rows — not the original rows — are used, because row operations change individual rows but preserve their span.

// ## Worked Example

// For $A = \\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$. Pivots are in columns $1$ and $3$. The column space basis is $\\{(1, 2, 3), (0, 1, 1)\\}$ — the first and third columns of the original $A$. The row space basis is $\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$. The null space has two free variables (columns $2$ and $4$), and solving yields a two-dimensional null space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Extending and Reducing to a Basis`,
//     content: `Two fundamental operations guarantee that bases always exist in finite-dimensional spaces.

// Extension: any linearly independent set can be grown into a basis by adding vectors one at a time. At each step, pick any vector not in the current [span](!/linear-algebra/vector-spaces/span) and adjoin it. Independence is preserved because the new vector is not a combination of the existing ones. The process stops when the span reaches all of $V$.

// Reduction: any spanning set can be trimmed into a basis by removing redundant vectors. A vector is redundant if it lies in the span of the remaining vectors. Remove redundant vectors one at a time until what remains is independent. The span does not shrink, because each removed vector was already expressible in terms of the others.

// Both processes terminate because [dimension](!/linear-algebra/vector-spaces/dimension) is finite — the independent set cannot grow past $n$ vectors, and the spanning set cannot shrink below $n$ vectors, where $n = \\dim(V)$. This means every finite-dimensional vector space has a basis, and the choice of basis is highly flexible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Change of Basis`,
//     content: `Different bases assign different coordinates to the same vector. The change-of-basis matrix converts between them.

// If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ satisfies

// $$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}} \\, [\\mathbf{v}]_\\mathcal{B}$$

// for every vector $\\mathbf{v} \\in V$. The columns of $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ are the $\\mathcal{C}$-coordinate vectors of each $\\mathcal{B}$-basis vector. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}^{-1}$.

// ## Worked Example

// In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of $(1, 1)$ are just $(1, 1)$, and the $\\mathcal{C}$-coordinates of $(1, -1)$ are $(1, -1)$. So $P_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (3, 1)$: solve $P\\mathbf{c} = (3, 1)$, giving $\\mathbf{c} = P^{-1}(3, 1) = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = (2, 1)$. So $[\\mathbf{v}]_\\mathcal{B} = (2, 1)$, meaning $\\mathbf{v} = 2(1, 1) + 1(1, -1)$.

// Change of basis connects to [similarity](!/linear-algebra/transformations/basis-change): if a [linear transformation](!/linear-algebra/transformations) has matrix $A$ in basis $\\mathcal{B}$, its matrix in basis $\\mathcal{C}$ is $P^{-1}AP$. Choosing a good basis — one that simplifies $A$ into diagonal or triangular form — is the central idea behind [diagonalization](!/linear-algebra/eigen/diagonalization).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Coordinates and Isomorphism`,
//     content: `Choosing a basis for an $n$-dimensional vector space $V$ creates a one-to-one correspondence between $V$ and $\\mathbb{R}^n$. Each vector $\\mathbf{v} \\in V$ maps to its coordinate vector $[\\mathbf{v}]_\\mathcal{B} \\in \\mathbb{R}^n$, and this mapping preserves addition and scalar multiplication:

// $$[\\mathbf{u} + \\mathbf{v}]_\\mathcal{B} = [\\mathbf{u}]_\\mathcal{B} + [\\mathbf{v}]_\\mathcal{B}, \\qquad [c\\mathbf{v}]_\\mathcal{B} = c[\\mathbf{v}]_\\mathcal{B}$$

// Such a structure-preserving bijection is called an isomorphism. Its existence means that every $n$-dimensional real vector space — $\\mathbb{R}^n$, $\\mathcal{P}_{n-1}$, $\\mathbb{R}^{m \\times k}$ with $mk = n$, solution spaces of ODEs — behaves identically to $\\mathbb{R}^n$ in all algebraic respects. The objects differ, but the linear algebra is the same.

// [Dimension](!/linear-algebra/vector-spaces/dimension) is the single invariant that classifies finite-dimensional vector spaces up to isomorphism. Two spaces over the same field are isomorphic if and only if they have the same dimension. This is why dimension occupies such a central place in the theory.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Independence and Span`,
//     content: `The two concepts that a basis unifies — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [span](!/linear-algebra/vector-spaces/span) — each have their own rich theory.

// Independence is tested by checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A$ is the matrix whose columns are the vectors. For $n$ vectors in $\\mathbb{R}^n$, this reduces to checking whether the [determinant](!/linear-algebra/determinants) is nonzero. In $\\mathbb{R}^n$, at most $n$ vectors can be independent — any set of $n + 1$ or more is automatically dependent.

// Span is tested by checking whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$, or for a specific $\\mathbf{b}$ if the question is about membership. The span of a set is always a subspace, and its dimension equals the number of independent vectors in the set.

// A set of exactly $n$ vectors in an $n$-dimensional space is a basis if and only if it is independent (spanning follows automatically), and if and only if it spans the space (independence follows automatically). At the magic count $n = \\dim(V)$, the two conditions become equivalent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj12: {
//     title: `Subspaces and the Fundamental Subspaces`,
//     content: `A [subspace](!/linear-algebra/vector-spaces/subspaces) is a subset of a vector space that is itself a vector space under the same operations. The subspace test requires only two checks: closure under addition and closure under scalar multiplication. Lines and planes through the origin, null spaces, column spaces, and row spaces are all subspaces.

// Every $m \\times n$ matrix $A$ defines four [fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces): the column space in $\\mathbb{R}^m$ (dimension $r$), the row space in $\\mathbb{R}^n$ (dimension $r$), the null space in $\\mathbb{R}^n$ (dimension $n - r$), and the left null space in $\\mathbb{R}^m$ (dimension $m - r$), where $r = \\text{rank}(A)$.

// These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements: the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. The [rank](!/linear-algebra/matrix/rank) governs all four dimensions and completely determines the geometry of the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// };


// URL: /linear-algebra/vector-spaces/
// (The hub itself functions as the basis page — there is no separate /basis child page)


// Concept introduction (section 2, "Basis: Definition") — template G,
// exclusion. Running instance: six sets of plane vectors A–F, three of them
// bases for R². Old obj2 text is kept in sectionsContent.obj2, unused; its
// formula box, formulas link, theorem box, five passages and the definition
// demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['set', 'reaches every vector of the plane?', 'no spare vector?', 'basis?']) +
  ciRow(['A', 'yes', 'yes', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B', 'no — only the x-axis', 'yes', 'no'], { shade: true }) +
  ciRow(['C', 'yes', 'no — (1, 1) = (1, 0) + (0, 1)', 'no']) +
  ciRow(['D', 'no — only one line', 'no — (2, 4) = 2·(1, 2)', 'no'], { shade: true }) +
  ciRow(['E', 'yes', 'yes', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F', 'yes', 'yes', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What a Vector Space Is`,
    content: `Vectors in $\\mathbb{R}^n$ can be added and scaled. So can polynomials, [matrices](!/linear-algebra/matrix), and continuous functions. A vector space is the formal name for any collection of objects where these two operations — addition and scalar multiplication — satisfy ten algebraic [axioms](!/linear-algebra/vector-spaces/axioms): closure, commutativity, associativity, the existence of a zero element, additive inverses, and the expected distributive and identity laws for scalars.

The objects in a vector space are called vectors regardless of whether they look like arrows, columns of numbers, polynomials, or functions. The power of the abstraction is that every theorem proved from the axioms alone applies to every vector space simultaneously. [Linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), basis, [dimension](!/linear-algebra/vector-spaces/dimension), and [subspaces](!/linear-algebra/vector-spaces/subspaces) are all defined from the axioms, and their properties carry over to any setting where the axioms hold.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Basis: Definition`,
    content: `A basis for a vector space $V$ is a set of vectors $\\mathcal{B} = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ that satisfies two conditions simultaneously:

@academic[formula_callout:Basis Definition
$$\\mathcal{B} = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\text{ is a basis for } V \\iff \\begin{cases} \\mathcal{B} \\text{ is linearly independent} \\\\ \\text{Span}(\\mathcal{B}) = V \\end{cases}$$
/linear-algebra/formulas#basis_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The set is [linearly independent](!/linear-algebra/vector-spaces/linear-independence): no vector in the set can be written as a linear combination of the others. Equivalently, the only combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{0}$ is the trivial one with all scalars equal to zero.

The set [spans](!/linear-algebra/vector-spaces/span) $V$: every vector in $V$ can be expressed as some linear combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$.

Independence means no vector in the basis is wasted. Spanning means no vector in $V$ is out of reach.



It is also a maximal independent set — add any vector from $V$ and independence breaks. These two characterizations are equivalent and place the basis at the exact boundary between "too few" and "too many."`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Basis and Coordinate Notation`,
    lead: `A script letter for the collection, brackets that ask “in which coordinates?”, and a subscript arrow engineered to cancel like dominoes.`,
    inherited: `$\\text{Span}$ and $\\{\\ldots\\}$ — [span notation](!/linear-algebra/vector-spaces/span#notation); $\\mathbf{e}_i$ — [norm notation](!/linear-algebra/vectors/magnitude#notation); matrices and $B^{-1}$ — [matrix](!/linear-algebra/matrix/operations#notation) and [inverse notation](!/linear-algebra/matrix/inverse#notation).`,
    entries: [
      {
        id: 'script-basis',
        tex: `$\\mathcal{B}$ vs $B$`,
        read: `Script B, the basis; roman B, the matrix`,
        means: `Calligraphic letters name **collections**: $\\mathcal{B}$ is the set of basis vectors, while roman $B$ is the matrix whose columns they become — and the **Coordinates** section below legitimately uses both in one computation ($\\mathbf{c} = B^{-1}\\mathbf{v}$ for coordinates relative to $\\mathcal{B}$).`,
        cases: `The script convention extends across the subject: $\\mathcal{P}_n$ for the polynomial space, $\\mathcal{C}$ for a second basis — collections and spaces get the fancy typeface, their matrix incarnations the plain one.`,
        alsoWritten: `Plain $B = \\{\\mathbf{v}_1, \\ldots\\}$ in texts without calligraphic fonts — workable until a basis and its matrix share a page, which is exactly when the distinction earns its ink.`,
        confusedWith: `One object. The set and the matrix carry the same data but different species — a set has members, a matrix has products; conflating them writes $\\mathcal{B}\\mathbf{c}$, which multiplies nothing.`,
      },
      {
        id: 'coordinate-brackets',
        tex: `$[\\mathbf{v}]_{\\mathcal{B}}$`,
        read: `The coordinate vector of v, relative to B`,
        means: `The brackets ask “in which coordinates?” and the subscript answers. Defined in **Coordinates** below: the column of scalars expressing $\\mathbf{v}$ in the basis $\\mathcal{B}$. Same vector, different subscript, different numbers — the notation makes basis-dependence impossible to forget.`,
        cases: `In the standard basis the machinery collapses: $[\\mathbf{v}]_{\\mathcal{E}} = \\mathbf{v}$ — the coordinates **are** the components, which is why the subscript is usually dropped there and only there.`,
        alsoWritten: `$(\\mathbf{v})_{\\mathcal{B}}$ with parentheses, or $\\mathbf{v}_{\\mathcal{B}}$ bare in terse texts — the bracket form dominates because it survives expressions: $[T(\\mathbf{v})]_{\\mathcal{B}}$ parses cleanly.`,
        confusedWith: `The vector itself. $\\mathbf{v}$ lives in $V$; $[\\mathbf{v}]_{\\mathcal{B}}$ lives in $\\mathbb{R}^n$ — a **description** of $\\mathbf{v}$, not $\\mathbf{v}$. The gap between object and description is the entire content of coordinate isomorphism.`,
      },
      {
        id: 'backward-arrow-subscript',
        tex: `$P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$`,
        read: `The change-of-basis matrix, from B to C`,
        means: `The subscript reads right to left — **from** $\\mathcal{B}$, **toward** $\\mathcal{C}$ — because the notation is engineered for the equation it lives in: in $[\\mathbf{v}]_{\\mathcal{C}} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}[\\mathbf{v}]_{\\mathcal{B}}$ of **Change of Basis** below, adjacent basis letters touch and match.`,
        cases: `The design pays off in chains: $P_{\\mathcal{D} \\leftarrow \\mathcal{C}}\\,P_{\\mathcal{C} \\leftarrow \\mathcal{B}} = P_{\\mathcal{D} \\leftarrow \\mathcal{B}}$ — inner letters cancel like dominoes — and reversal is the [inverse](!/linear-algebra/matrix/inverse#notation): $P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}^{-1}$.`,
        alsoWritten: `$P_{\\mathcal{B} \\to \\mathcal{C}}$ with a forward arrow in some texts — same matrix, arrow flipped; check each book's convention before trusting the direction.`,
        confusedWith: `Reading left to right. The arrow's tail names the **input** coordinates — reading it as “from $\\mathcal{C}$” applies the matrix backwards, and the mistake is self-concealing because the product still computes.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
  },
  obj3: {
    title: `Unique Representation`,
    content: `If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$, every vector $\\mathbf{v} \\in V$ has a unique representation as a linear combination of basis vectors:

@academic[formula_callout:Unique Basis Representation
$$\\forall\\, \\mathbf{v} \\in V,\\ \\exists!\\, (c_1, \\ldots, c_n): \\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$
/linear-algebra/formulas#unique_basis_representation]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Existence is guaranteed by the spanning condition — every vector is reachable. [Uniqueness is guaranteed by independence](https://linearalgebranotes.com/spaces/basis#rule-unique-representation): if two different sets of scalars both produced $\\mathbf{v}$, subtracting one from the other would give a nontrivial combination equal to $\\mathbf{0}$, contradicting independence.

This uniqueness is what separates a basis from an arbitrary spanning set. A spanning set that is not independent can represent some vectors in multiple ways — the representation is ambiguous. A basis eliminates all ambiguity: every vector has exactly one set of coefficients.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Coordinates`,
    content: `The scalars $c_1, c_2, \\dots, c_n$ in the unique representation $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$ are called the coordinates of $\\mathbf{v}$ relative to the basis $\\mathcal{B}$. They are collected into a coordinate vector:

@academic[formula_callout:Coordinate Vector
$$[\\mathbf{v}]_\\mathcal{B} = \\begin{pmatrix} c_1 \\\\ c_2 \\\\ \\vdots \\\\ c_n \\end{pmatrix} \\quad \\text{where } \\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$$
/linear-algebra/formulas#coordinate_vector]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Coordinates depend entirely on the choice of basis. The same vector $\\mathbf{v}$ generally has different coordinates in different bases — the vector does not change, but its numerical description does.

@academic[pitfall,aside:true,width:35%:Reading components as coordinates
Taking $[\\mathbf{v}]_\\mathcal{B} = (3, 5)$ for $\\mathbf{v} = (3, 5)$ and $\\mathcal{B} = \\{(1, 2), (0, 1)\\}$ rebuilds $3(1, 2) + 5(0, 1) = (3, 11)$, not $\\mathbf{v}$. Solving the system gives $[\\mathbf{v}]_\\mathcal{B} = (3, -1)$, since $3(1, 2) - 1(0, 1) = (3, 5)$.
[Read more](!#pitfall-reading-components-as-coordinates)]@

[To find the coordinates of](https://calculatematrix.com/matrix-calculators/change-of-basis#standard-basis) $\\mathbf{v}$ relative to $\\mathcal{B}$, solve the [linear system](!/linear-algebra/linear-systems) $c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$. If the basis vectors are columns of a [matrix](!/linear-algebra/matrix) $B$, this is the system $B\\mathbf{c} = \\mathbf{v}$, and the coordinate vector is $\\mathbf{c} = B^{-1}\\mathbf{v}$ when $B$ is invertible. For the standard basis, $B = I$, so the coordinates are simply the components of $\\mathbf{v}$ itself.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Standard Basis for Rⁿ`,
    content: `@fact[two-vectors-decide-a-rotation]@

The most familiar basis for $\\mathbb{R}^n$ is the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$, where $\\mathbf{e}_i$ has a $1$ in position $i$ and zeros elsewhere:

@academic[formula_callout:Standard Basis (Rn)
$$\\mathbf{e}_i = (0, \\ldots, 0, \\underset{i\\text{-th}}{1}, 0, \\ldots, 0), \\quad i = 1, \\ldots, n$$
/linear-algebra/formulas#standard_basis_rn]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@


Independence is immediate — each vector has a $1$ in a position where all others have $0$, so no vector is a combination of the rest. Spanning follows from the fact that any vector $(v_1, \\dots, v_n) = v_1\\mathbf{e}_1 + \\cdots + v_n\\mathbf{e}_n$.

The standard basis has a special property: coordinates relative to it are just the components of the vector. For any other basis, finding coordinates requires solving a system. This is why the standard basis is the default — but it is one choice among infinitely many, and other bases are often better suited to particular problems.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Other Standard Bases`,
    content: `Every vector space encountered in practice comes with a natural default basis.


The polynomial space $\\mathcal{P}_n$ of polynomials with degree at most $n$ has the monomial basis $\\{1, x, x^2, \\dots, x^n\\}$, consisting of $n + 1$ elements. Every polynomial $a_0 + a_1 x + \\cdots + a_n x^n$ is a linear combination of these monomials, and the coefficients are unique (a polynomial is determined by its coefficients). The coordinates of a polynomial relative to the monomial basis are its coefficients.

The [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{m \\times n}$ has the matrix unit basis $\\{E_{ij}\\}$, where $E_{ij}$ has a $1$ in position $(i,j)$ and zeros elsewhere. There are $mn$ such matrices, and every $m \\times n$ matrix is a unique linear combination of them. The coordinates of a matrix are its entries.

These are all "standard" bases in the sense that they are the most natural first choice. But many problems benefit from non-standard bases: [eigenvector](!/linear-algebra/eigen) bases simplify matrix powers and differential equations, [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) bases simplify projections and least squares, and Fourier bases decompose periodic signals into frequency components. Choosing the right basis is often the key step in solving a problem.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Finding a Basis for a Subspace`,
    content: `The three [subspaces](!/linear-algebra/vector-spaces/subspaces) associated with a matrix each have a basis that can be extracted from row reduction.

For the column space of an $m \\times n$ matrix $A$: row reduce $A$ and [identify the pivot columns](https://calculatematrix.com/matrix-calculators/column-space#method). The corresponding columns of the original matrix $A$ — not the echelon form — are a basis for $\\text{Col}(A)$. The echelon form reveals which columns are independent, but the original columns are the actual vectors spanning the column space.

For the null space: solve $A\\mathbf{x} = \\mathbf{0}$ by reducing to [RREF](!/linear-algebra/linear-systems/echelon-form) and expressing the general solution in terms of free variables. [Each free variable contributes one basis vector](https://linearalgebranotes.com/spaces/null-space#rule-special-solutions-basis).

For the row space: [the nonzero rows of the echelon form are a basis](https://linearalgebranotes.com/spaces/row-space#rule-rows-of-r-basis). Unlike the column space, the echelon form's rows — not the original rows — are used, because row operations change individual rows but preserve their span.

@academic[example:Worked Example

For $A = \\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{pmatrix}$, row reduction gives $\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$. Pivots are in columns $1$ and $3$. The column space basis is $\\{(1, 2, 3), (0, 1, 1)\\}$ — the first and third columns of the original $A$. The row space basis is $\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$. The null space has two free variables (columns $2$ and $4$), and solving yields a two-dimensional null space.]@

@academic[punchline:One row reduction gives all three bases: original pivot columns, nonzero echelon rows, and one null-space vector per free variable.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Extending and Reducing to a Basis`,
    content: `Two fundamental operations guarantee that bases always exist in finite-dimensional spaces.

Extension: [any linearly independent set can be grown into a basis](https://calculatematrix.com/vector-calculators/extend-to-basis#algorithm) by adding vectors one at a time. At each step, pick any vector not in the current [span](!/linear-algebra/vector-spaces/span) and adjoin it. Independence is preserved because the new vector is not a combination of the existing ones. The process stops when the span reaches all of $V$.

Reduction: [any spanning set can be trimmed into a basis](https://linearalgebranotes.com/spaces/basis#rule-shrink-to-basis) by removing redundant vectors. A vector is redundant if it lies in the span of the remaining vectors. Remove redundant vectors one at a time until what remains is independent. The span does not shrink, because each removed vector was already expressible in terms of the others.

Both processes terminate because [dimension](!/linear-algebra/vector-spaces/dimension) is finite — the independent set cannot grow past $n$ vectors, and the spanning set cannot shrink below $n$ vectors, where $n = \\dim(V)$. This means every finite-dimensional vector space has a basis, and the choice of basis is highly flexible.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Change of Basis`,
    content: `Different bases generally assign different coordinates to the same vector. [The change-of-basis matrix converts between them](https://linearalgebranotes.com/spaces/change-of-basis#rule-change-matrix).

If $\\mathcal{B}$ and $\\mathcal{C}$ are two bases for $V$, the change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ satisfies

@academic[formula_callout:Change of Basis Formula
$$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\, [\\mathbf{v}]_\\mathcal{B}$$
/linear-algebra/formulas#change_of_basis_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

for every vector $\\mathbf{v} \\in V$. The columns of $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ are the $\\mathcal{C}$-coordinate vectors of each $\\mathcal{B}$-basis vector. The reverse conversion uses the [inverse](!/linear-algebra/matrix/inverse):

@academic[formula_callout:Change of Basis Inverse
$$P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = \\bigl(P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\bigr)^{-1}$$
/linear-algebra/formulas#change_of_basis_inverse]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[example:Worked Example

In $\\mathbb{R}^2$, let $\\mathcal{B} = \\{(1, 1), (1, -1)\\}$ and let $\\mathcal{C}$ be the standard basis. The $\\mathcal{C}$-coordinates of $(1, 1)$ are just $(1, 1)$, and the $\\mathcal{C}$-coordinates of $(1, -1)$ are $(1, -1)$. So $P_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. To find the $\\mathcal{B}$-coordinates of $\\mathbf{v} = (3, 1)$: solve $P\\mathbf{c} = (3, 1)$, giving $\\mathbf{c} = P^{-1}(3, 1) = \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = (2, 1)$. So $[\\mathbf{v}]_\\mathcal{B} = (2, 1)$, meaning $\\mathbf{v} = 2(1, 1) + 1(1, -1)$.

Change of basis connects to [similarity](!/linear-algebra/transformations/basis-change): if a [linear transformation](!/linear-algebra/transformations) has matrix $A$ in basis $\\mathcal{B}$, its matrix in basis $\\mathcal{C}$ is $PAP^{-1}$ with $P = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$. Choosing a good basis — one that simplifies $A$ into diagonal or triangular form — is the central idea behind [diagonalization](!/linear-algebra/eigen/diagonalization).]@

@academic[pitfall,aside:true,width:35%:Applying the matrix in the wrong direction
Multiplying $\\mathbf{v} = (3, 1)$ by $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ instead of solving gives $(4, 2)$, but $4(1, 1) + 2(1, -1) = (6, 2)$, not $\\mathbf{v}$. The input of $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is $\\mathcal{B}$-coordinates, so $[\\mathbf{v}]_\\mathcal{B} = P^{-1}\\mathbf{v} = (2, 1)$.
[Read more](!#pitfall-applying-the-matrix-in-the-wrong-direction)]@

In the example, the known coordinates were the standard ones, $(3, 1)$, and the unknown ones were the $\\mathcal{B}$-coordinates. The matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is built directly from the $\\mathcal{B}$-vectors, so it is the easy matrix to write down, while the conversion that was needed ran from $\\mathcal{C}$ back to $\\mathcal{B}$. Which coordinates are given and which are wanted decides whether $P$ or its inverse is applied.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Coordinates and Isomorphism`,
    content: `Choosing a basis for an $n$-dimensional vector space $V$ creates a one-to-one correspondence between $V$ and $\\mathbb{R}^n$. Each vector $\\mathbf{v} \\in V$ maps to its coordinate vector $[\\mathbf{v}]_\\mathcal{B} \\in \\mathbb{R}^n$, and this mapping preserves addition and scalar multiplication:

@academic[formula_callout:Coordinate Map Linearity
$$[\\mathbf{u} + \\mathbf{v}]_\\mathcal{B} = [\\mathbf{u}]_\\mathcal{B} + [\\mathbf{v}]_\\mathcal{B}, \\qquad [c\\mathbf{v}]_\\mathcal{B} = c\\,[\\mathbf{v}]_\\mathcal{B}$$
/linear-algebra/formulas#coordinate_map_linearity]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[Such a structure-preserving bijection](https://linearalgebranotes.com/spaces/coordinates-in-a-basis#rule-coordinate-map) is called an isomorphism. Its existence means that every $n$-dimensional real vector space — $\\mathbb{R}^n$, $\\mathcal{P}_{n-1}$, $\\mathbb{R}^{m \\times k}$ with $mk = n$, solution spaces of ODEs — behaves identically to $\\mathbb{R}^n$ in all algebraic respects. The objects differ, but the linear algebra is the same.

[Dimension](!/linear-algebra/vector-spaces/dimension) is the single invariant that classifies finite-dimensional vector spaces up to isomorphism.

`,
    contentAfterRule1: `

This is why dimension occupies such a central place in the theory.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Independence and Span`,
    content: `The two concepts that a basis unifies — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [span](!/linear-algebra/vector-spaces/span) — each have their own rich theory.

Independence is tested by checking whether the homogeneous system $A\\mathbf{c} = \\mathbf{0}$ has only the trivial solution, where $A$ is the matrix whose columns are the vectors. For $n$ vectors in $\\mathbb{R}^n$, this reduces to checking whether the [determinant](!/linear-algebra/determinants) is nonzero. In $\\mathbb{R}^n$, at most $n$ vectors can be independent — any set of $n + 1$ or more is automatically dependent.

Span is tested by checking whether $A\\mathbf{c} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$, or for a specific $\\mathbf{b}$ if the question is about membership. The span of a set is always a subspace, and its dimension equals the largest number of independent vectors in the set.

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Checking one condition with the wrong count
Calling $\\{(1, 0, 0), (0, 1, 0)\\}$ a basis of $\\mathbb{R}^3$ because it is independent misses that every combination $(a, b, 0)$ has third entry $0$, so $(0, 0, 1)$ is out of reach. The shortcut needs exactly $3$ vectors; this set is a basis only of the $xy$-plane.
[Read more](!#pitfall-checking-one-condition-with-the-wrong-count)]@

[At the magic count](https://linearalgebranotes.com/spaces/dimension#rule-right-count) $n = \\dim(V)$, the two conditions become equivalent.

In practice the theorem halves the work. For $n$ vectors in $\\mathbb{R}^n$, a single determinant settles both conditions at once: a nonzero value shows that the vectors are independent, and with the count equal to the dimension they span the space as well.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Subspaces and the Fundamental Subspaces`,
    content: `A [subspace](!/linear-algebra/vector-spaces/subspaces) is a subset of a vector space that is itself a vector space under the same operations. The subspace test requires only three checks: the subset contains the zero vector, and it is closed under addition and under scalar multiplication. Lines and planes through the origin, null spaces, column spaces, and row spaces are all subspaces.

Every $m \\times n$ matrix $A$ defines four [fundamental subspaces](!/linear-algebra/vector-spaces/fundamental-spaces): the column space in $\\mathbb{R}^m$ (dimension $r$), the row space in $\\mathbb{R}^n$ (dimension $r$), the null space in $\\mathbb{R}^n$ (dimension $n - r$), and the left null space in $\\mathbb{R}^m$ (dimension $m - r$), where $r = \\text{rank}(A)$.

These four subspaces split into two pairs of [orthogonal](!/linear-algebra/orthogonality) complements: the row space and null space are perpendicular in $\\mathbb{R}^n$, while the column space and left null space are perpendicular in $\\mathbb{R}^m$. The [rank](!/linear-algebra/matrix/rank) governs all four dimensions and completely determines the geometry of the linear map $\\mathbf{x} \\mapsto A\\mathbf{x}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the basis formulas of the page in seven rows, in the order the page develops them. Each row names the formula, states it and says what it gives, with a line under the name on where it comes from and a link to its section.

It begins with the two conditions that make a set a basis and the single way every vector is written in it. The coordinate vector collects those scalars, and the standard basis is the case where they are just the components. The change-of-basis matrix converts coordinates between two bases, its inverse converts them back, and the last row shows that taking coordinates keeps addition and scaling.`,
    before: ``,
    after: `Coordinates always belong to a basis, so name the basis before writing any coordinate vector. With two bases in play, the subscripts of the change-of-basis matrix show the direction: it takes coordinates in the right-hand basis to the left-hand one.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers when working with bases and coordinates. Three are marked with a box where they happen in the sections above, and the fourth, taking the echelon columns as a basis for the column space, is flagged in the section on finding a basis. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip mixes a vector with its coordinates, or uses a theorem outside its conditions. Coordinates relative to $\\mathcal{B}$ are the weights that rebuild $\\mathbf{v}$, a basis of the column space comes from the original columns, $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ takes $\\mathcal{B}$-coordinates in, and the one-condition theorem needs exactly $\\dim(V)$ vectors. Rebuilding the vector from its coordinates, or counting the vectors first, catches each slip.`,
    link: ``,
  },
};

const introContent = {
  title: `The Abstract Structure Behind Linear Algebra`,
  content: `A vector space is any collection of objects where addition and scalar multiplication obey a consistent set of rules. The concept of a basis — a minimal set of vectors from which every other vector can be built uniquely — is the central organizing idea. Choosing a basis assigns coordinates to every vector, connects abstract spaces to concrete computation in Rⁿ, and determines the dimension that classifies the space up to isomorphism.

For step-by-step results on your own numbers, use the [extend to a basis](https://calculatematrix.com/vector-calculators/extend-to-basis) and [coordinate vector](https://calculatematrix.com/vector-calculators/coordinate-vector) calculators on CalculateMatrix.`,
};



// FAQ pass 2026-10-31: kept the three notation questions. Added that a space
// has many bases (one sentence under "Basis: Definition"), JPEG (fact box
// under "The Standard Basis") and Bezier curves (fact box under "Other
// Standard Bases"). Echelon columns vs original columns is left to
// fundamental-spaces, n vectors in an n-dimensional space to dimension.
const faqQuestions = {
  obj1: {
    question: "Is $[\\mathbf{v}]_{\\mathcal{B}}$ the same thing as $\\mathbf{v}$?",
    answer: "No, they live in different places. The vector $\\mathbf{v}$ belongs to the space $V$, while its coordinate vector belongs to $\\mathbb{R}^n$ and is a description of $\\mathbf{v}$ relative to one chosen basis. The two coincide only in the standard basis, which is exactly why the subscript is usually dropped there and nowhere else.",
    sectionId: "notation"
  },
  obj2: {
    question: "Which way does $P_{\\mathcal{D} \\leftarrow \\mathcal{C}}$ convert?",
    answer: "It takes coordinates in $\\mathcal{C}$ and returns coordinates in $\\mathcal{D}$, so the arrow's tail names the input. Reading it left to right applies the matrix backwards, and the error hides itself because the product still has compatible shapes and computes without complaint. The payoff is that chains cancel like dominoes.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why is a basis written in script as $\\mathcal{B}$?",
    answer: "The typeface separates the set from the matrix built out of it. Script $\\mathcal{B}$ is a collection with members, while a plain $B$ is an array with columns, and the two carry the same data in different species. Conflating them produces expressions like $\\mathcal{B}\\mathbf{c}$, which multiplies a set by a vector and means nothing.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does a vector space have only one basis?",
    answer: "No. A nonzero real space has infinitely many bases: $\\{(1, 0), (0, 1)\\}$, $\\{(1, 1), (1, -1)\\}$ and $\\{(2, 1), (1, 3)\\}$ are three different bases of $\\mathbb{R}^2$. What every basis of a space shares is its size, here two vectors, and that common count is the dimension. Each basis gives a vector exactly one set of coordinates, but different bases give it different numbers.",
    sectionId: "2"
  },
  obj5: {
    question: "How does JPEG use a change of basis?",
    answer: "It stores coordinates in a better basis instead of pixel values. An $8 \\times 8$ block of a grayscale photo is a vector in $\\mathbb{R}^{64}$, and its pixel values are its coordinates in the standard basis. JPEG rewrites the block in a basis of $64$ cosine patterns, where most of the coordinates are close to zero and can be rounded away, so far fewer numbers need to be kept.",
    sectionId: "5"
  },
  obj6: {
    question: "What basis is a Bézier curve written in?",
    answer: "A cubic Bézier curve is a polynomial in $\\mathcal{P}_3$ written in the basis $(1 - t)^3$, $3t(1 - t)^2$, $3t^2(1 - t)$, $t^3$ instead of the monomials $1, t, t^2, t^3$. Its coordinates in that basis are the control points a designer drags in a font or drawing tool. Both lists are bases of the same four-dimensional space, so moving between them is an ordinary change of basis.",
    sectionId: "6"
  }
}



const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Basis of a Vector Space",
    "description": "Learn the basis of a vector space: definition, unique representation, coordinates, standard basis, finding bases, change of basis, and isomorphism with R^n.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/",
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
      "name": "Basis of a Vector Space"
    },
    "teaches": [
      "Definition of a basis as a linearly independent spanning set",
      "Unique representation of vectors as linear combinations of basis vectors",
      "Coordinates relative to a basis and the coordinate vector",
      "Standard bases for R^n, polynomial spaces, and matrix spaces",
      "Finding bases for the column space, row space, and null space of a matrix",
      "Change of basis, change-of-basis matrix, and isomorphism of finite-dimensional vector spaces"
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
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    definition: demoUnitFrame({
      svg: spanIndependenceDiagrams.independent,
      caption: 'Two independent vectors spanning R&#178;',
      text: 'These two arrows do both jobs a basis has to do at once: they are independent, so neither is wasted, and they span, so nothing is missing. Adding a third vector would keep the spanning but destroy the independence; removing one would keep the independence but lose the spanning. A basis is exactly the balance point. Test that by adding and removing directions on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
    // Coordinates relative to a chosen basis is the change-of-basis
    // tool's subject; the span tool cannot show the grid re-drawn.
    coordinates: demoUnitFrame({
      svg: changeBasisDiagrams.nonorth,
      caption: 'The same point, read against a skewed basis',
      text: 'The grid has been redrawn along the two basis vectors, and the point\'s coordinates are read by counting steps along that grid rather than along the axes. The point never moved; only the ruler changed. This is why coordinates belong to a basis and not to a vector, and why the same arrow carries different numbers in different bases. Swap bases and watch the numbers change on the',
      href: '/linear-algebra/visual-tools/change-basis-2d',
      linkText: 'change of basis explorer',
    }),
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-components-as-coordinates', name: `Reading components as coordinates`, errorAt: 1,
        what: `The coordinates of $\\mathbf{v}$ relative to a basis $\\mathcal{B}$ are written down as the components of $\\mathbf{v}$, as they would be in the standard basis. For any other basis, the components and the coordinates are usually different numbers.`,
        wrong: [`For $\\mathcal{B} = \\{(1, 2), (0, 1)\\}$ and $\\mathbf{v} = (3, 5)$,`, `Take $[\\mathbf{v}]_\\mathcal{B} = (3, 5)$.`],
        right: [`For $\\mathcal{B} = \\{(1, 2), (0, 1)\\}$ and $\\mathbf{v} = (3, 5)$,`, `Solve $c_1(1, 2) + c_2(0, 1) = (3, 5)$. The first entries give $c_1 = 3$, and the second entries give $2 \\cdot 3 + c_2 = 5$, so $c_2 = -1$ and $[\\mathbf{v}]_\\mathcal{B} = (3, -1)$.`],
        why: `In $\\mathbb{R}^n$ almost all work is done in the standard basis, where coordinates and components coincide, so the difference never shows.`,
        check: `Rebuild the vector from its coordinates. With $(3, 5)$, $3(1, 2) + 5(0, 1) = (3, 11) \\neq \\mathbf{v}$; with $(3, -1)$, $3(1, 2) - 1(0, 1) = (3, 5) = \\mathbf{v}$.` },
      { id: 'using-echelon-columns-for-the-column-space', name: `Using echelon columns for the column space`, errorAt: 0,
        what: `After row reduction, the pivot columns of the echelon form are taken as the basis of $\\text{Col}(A)$, instead of the matching columns of $A$. Row operations change the columns, so the echelon columns usually span a different subspace.`,
        wrong: [`For the matrix $A$ of the worked example in the section on finding a basis, the pivot columns of the echelon form are $(1, 0, 0)$ and $(0, 1, 0)$, and $\\{(1, 0, 0), (0, 1, 0)\\}$ is given as a basis of $\\text{Col}(A)$.`],
        right: [`The pivots are in columns $1$ and $3$, so the basis is made of columns $1$ and $3$ of the original $A$: $\\{(1, 2, 3), (0, 1, 1)\\}$.`],
        why: `The echelon form is the matrix on the page at the end of the computation, and its pivot columns are the simplest vectors in sight.`,
        check: `Every original column must be a combination of the proposed basis. Column $1$ of $A$, $(1, 2, 3)$, has third entry $3$, while every combination of $(1, 0, 0)$ and $(0, 1, 0)$ has third entry $0$. With the right basis, column $2$ is $2(1, 2, 3)$ and column $4$ is $(1, 3, 4) = (1, 2, 3) + (0, 1, 1)$.` },
      { id: 'applying-the-matrix-in-the-wrong-direction', name: `Applying the matrix in the wrong direction`, errorAt: 1,
        what: `The change-of-basis matrix $P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ takes $\\mathcal{B}$-coordinates as input and returns $\\mathcal{C}$-coordinates. When the $\\mathcal{C}$-coordinates are known and the $\\mathcal{B}$-coordinates are wanted, $P$ is applied anyway instead of its inverse.`,
        wrong: [`In the change-of-basis example, $\\mathcal{C}$ is the standard basis and $\\mathbf{v} = (3, 1)$.`, `Multiplying,
$$P\\mathbf{v} = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$$`, `And $(4, 2)$ is given as $[\\mathbf{v}]_\\mathcal{B}$.`],
        right: [`In the change-of-basis example, $\\mathcal{C}$ is the standard basis and $\\mathbf{v} = (3, 1)$.`, `Solve $P\\mathbf{c} = \\mathbf{v}$, or apply the inverse:
$$\\mathbf{c} = P^{-1}\\mathbf{v}$$
$$= \\frac{1}{-2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$$
$$= \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$$`],
        why: `$P_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ is the matrix that is easy to write, with the $\\mathcal{B}$-vectors as its columns, and its subscript is easily read left to right, as if it started at $\\mathcal{C}$. The wrong product still computes, so nothing signals the error.`,
        check: `Rebuild $\\mathbf{v}$ from the answer. $4(1, 1) + 2(1, -1) = (6, 2) \\neq (3, 1)$, while $2(1, 1) + 1(1, -1) = (3, 1)$.` },
      { id: 'checking-one-condition-with-the-wrong-count', name: `Checking one condition with the wrong count`, errorAt: 0,
        what: `The theorem that one condition implies the other applies only to sets of exactly $n = \\dim(V)$ vectors. Applied to a smaller set, independence is taken to imply spanning; applied to a larger set, spanning is taken to imply independence.`,
        wrong: [`$\\{(1, 0, 0), (0, 1, 0)\\}$ is independent, since neither vector is a multiple of the other, so it is declared a basis of $\\mathbb{R}^3$.`],
        right: [`The set has $2$ vectors and $\\dim(\\mathbb{R}^3) = 3$, so spanning has to be checked separately. Every combination $a(1, 0, 0) + b(0, 1, 0) = (a, b, 0)$ has third entry $0$, so $(0, 0, 1)$ is not in the span and the set is not a basis. Adding $(0, 0, 1)$ gives the standard basis.`],
        why: `The shortcut saves a whole check and is used so often for $n$ vectors in $\\mathbb{R}^n$ that the condition on the count is forgotten.`,
        check: `Count first. Fewer than $n$ vectors can never span an $n$-dimensional space and more than $n$ can never be independent, so only a set of exactly $n$ vectors can be a basis.` },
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
      { name: 'Basis', formula: '$\\mathcal{B}$ linearly independent and $\\text{Span}(\\mathcal{B}) = V$', says: 'no redundant vector, and every vector of $V$ within reach',
        sub: 'The two conditions a basis must meet at once, from [the definition of a basis](!#2).' },
      { name: 'Unique representation', formula: '$\\forall\\, \\mathbf{v} \\in V,\\ \\exists!\\, (c_1, \\ldots, c_n): \\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$', says: 'exactly one list of scalars for every vector',
        sub: 'Spanning gives existence and independence gives uniqueness, as [unique representation](!#3) shows.' },
      { name: 'Coordinate vector', formula: '$[\\mathbf{v}]_\\mathcal{B} = \\begin{pmatrix} c_1 \\\\ c_2 \\\\ \\vdots \\\\ c_n \\end{pmatrix}$', says: 'the coordinates of $\\mathbf{v}$ relative to $\\mathcal{B}$',
        sub: 'The scalars of $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$ stacked in a column, as [coordinates](!#4) explains.' },
      { name: 'Standard basis', formula: '$\\mathbf{e}_i = (0, \\ldots, 0, \\underset{i\\text{-th}}{1}, 0, \\ldots, 0)$', says: 'the default basis of $\\mathbb{R}^n$, where coordinates are just the components',
        sub: 'One vector for each $i = 1, \\ldots, n$, from [the standard basis](!#5).' },
      { name: 'Change of basis', formula: '$[\\mathbf{v}]_\\mathcal{C} = P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\, [\\mathbf{v}]_\\mathcal{B}$', says: 'coordinates in $\\mathcal{C}$ from coordinates in $\\mathcal{B}$',
        sub: 'The columns of the matrix are the $\\mathcal{C}$-coordinates of the $\\mathcal{B}$ vectors, as [change of basis](!#9) explains.' },
      { name: 'Reverse change of basis', formula: '$P_{\\mathcal{B} \\leftarrow \\mathcal{C}} = \\bigl(P_{\\mathcal{C} \\leftarrow \\mathcal{B}}\\bigr)^{-1}$', says: 'the conversion back to $\\mathcal{B}$',
        sub: 'Going back uses the inverse of the change-of-basis matrix, from [change of basis](!#9).' },
      { name: 'Coordinate map', formula: '$[\\mathbf{u} + \\mathbf{v}]_\\mathcal{B} = [\\mathbf{u}]_\\mathcal{B} + [\\mathbf{v}]_\\mathcal{B}, \\qquad [c\\mathbf{v}]_\\mathcal{B} = c\\,[\\mathbf{v}]_\\mathcal{B}$', says: 'taking coordinates keeps addition and scaling',
        sub: 'This makes every $n$-dimensional space behave like $\\mathbb{R}^n$, as [coordinates and isomorphism](!#10) explains.' },
    ],
  };

  // Procedure rollout 2026-11-14: Three bases from one row reduction (obj7).
  const subspaceBasesSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'The $3 \\times 4$ matrix $A$ of the worked example',
      rows: [
        { step: 'Row reduce $A$ and find the pivot columns', example: 'pivots in columns $1$ and $3$' },
        { step: 'Column space: the pivot columns of the original $A$', example: '$\\{(1, 2, 3), (0, 1, 1)\\}$' },
        { step: 'Row space: the nonzero rows of the echelon form', example: '$\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$' },
        { step: 'Null space: one basis vector for each free variable', example: 'free columns $2$ and $4$: two basis vectors' },
      ],
    },
  };

  // DimensionLedger 2026-11-14: Four subspaces, two counts (obj12).
  const subspaceDimensionBars = {
    intro: 'With $m = 3$, $n = 4$ and $r = 2$: the row space and null space fill $\\mathbb{R}^4$, the column space and left null space fill $\\mathbb{R}^3$.',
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

  return {
  props:{
    pageFactData,
    pageTheorems,
    subspaceDimensionBars,
    subspaceBasesSteps,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
     sectionsContent,
     introContent,
     faqQuestions,
     schemas,
     seoData: {
       title: "Basis of a Vector Space and Coordinates | Learn Math Class",
       description: "Learn the basis of a vector space: definition, unique representation, coordinates, standard basis, finding bases, change of basis, and isomorphism with R^n.",
       keywords: keyWords.join(", "),
       url: "/linear-algebra/vector-spaces/basis",
       name: "Basis of a Vector Space"
     },
   }
}
   }

// obj6 — the default basis of each standard space, and what coordinates mean there
const standardBases = {
  kicker: 'Vector spaces \u00B7 standard bases',
  title: 'The default basis of each space',
  tallyLabel: 'spaces',
  intro: 'Every space met in practice comes with a natural first choice. The column worth reading is the last one \u2014 what a coordinate vector actually contains changes from space to space, even though the definition never does.',
  footnote: 'These are standard only in the sense of being the obvious first choice. Many problems are easier in a different basis: an [eigenvector basis](!/linear-algebra/eigen/diagonalization) makes matrix powers trivial, an [orthonormal basis](!/linear-algebra/orthogonality/orthogonal-sets) makes projection a dot product, and a Fourier basis turns a signal into frequencies. Choosing the basis is often the whole of solving the problem.',
  groups: [
    {
      heading: 'Coordinate spaces',
      identities: [
        {
          name: 'Real n-space',
          anchor: '#5',
          anchorLabel: 'Standard basis',
          formula: '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$',
          condition: '$\\dim = n$ \u2014 coordinates are the components',
          note: 'Each $\\mathbf{e}_i$ has a single $1$ in position $i$. This is the basis where the distinction between a vector and its coordinate vector collapses \u2014 they are the same tuple \u2014 which is exactly why it hides what coordinates are and why the spaces below are worth stating separately.',
        },
      ],
    },
    {
      heading: 'Function and matrix spaces',
      identities: [
        {
          name: 'Polynomials of degree \u2264 n',
          formula: '$\\{1, x, x^2, \\ldots, x^n\\}$',
          condition: '$\\dim = n + 1$ \u2014 coordinates are the coefficients',
          strict: true,
          note: 'The monomial basis. A polynomial is determined by its coefficients, so $a_0 + a_1x + \\cdots + a_nx^n$ has coordinate vector $(a_0, \\ldots, a_n)$. Note the count: the constant term is a basis direction, so degree $\\leq 2$ gives dimension $3$.',
        },
        {
          name: 'Real m \u00D7 n matrices',
          formula: '$\\{E_{ij}\\}$, one per entry position',
          condition: '$\\dim = mn$ \u2014 coordinates are the entries',
          note: 'Each $E_{ij}$ carries a single $1$ at $(i,j)$. Every matrix is a unique combination of them, so the coordinate vector is the matrix read out entry by entry \u2014 the shape is a presentation choice, not extra structure.',
        },
      ],
    },
    {
      heading: 'What makes any of them work',
      identities: [
        {
          name: 'Unique representation',
          anchor: '#3',
          formula: '$\\mathbf{v} = c_1\\mathbf{b}_1 + \\cdots + c_n\\mathbf{b}_n$',
          condition: 'the $c_i$ are unique',
          key: true,
          note: 'Independence gives uniqueness and spanning gives existence, so every vector has exactly one coordinate vector. Without both halves the coordinate map is not a function \u2014 which is what a basis buys and a mere spanning set does not.',
        },
      ],
    },
  ],
}


const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function BasisVectorSpacePage({ pageTheorems, pageFactData, subspaceDimensionBars, subspaceBasesSteps, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six sets of vectors in the plane. Which of them can serve as a coordinate system for R² — reaching every vector, with nothing extra?`,
        content: [
          `A: $\\{(1, 0), (0, 1)\\}$ $\\quad$ B: $\\{(1, 0)\\}$ $\\quad$ C: $\\{(1, 0), (0, 1), (1, 1)\\}$`,
          `D: $\\{(1, 2), (2, 4)\\}$ $\\quad$ E: $\\{(1, 1), (1, -1)\\}$ $\\quad$ F: $\\{(2, 1), (1, 3)\\}$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Checking both demands settles it: A, E and F pass; B, C and D each fail one way or another.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `B has too few vectors, C has one too many, and D's two vectors point along the same line.`,
        content: [
          `B reaches only the multiples of $(1, 0)$. In C, $(1, 1)$ adds nothing that $(1, 0)$ and $(0, 1)$ cannot already make. In D, $(2, 4)$ is twice $(1, 2)$, so the pair still reaches only one line.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: enough vectors to reach everything, and none that the others already produce.`,
        content: [
          `The set is [linearly independent](!/linear-algebra/vector-spaces/linear-independence): no vector in the set can be written as a linear combination of the others. Equivalently, the only combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{0}$ is the trivial one with all scalars equal to zero.`,
          `The set [spans](!/linear-algebra/vector-spaces/span) $V$: every vector in $V$ can be expressed as some linear combination of $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$.`,
          `Independence means no vector in the basis is wasted. Spanning means no vector in $V$ is out of reach.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [basis](!/linear-algebra/definitions#basis) for a vector space $V$ is a set of vectors that is [linearly independent](!/linear-algebra/definitions#linear_independence) and [spans](!/linear-algebra/definitions#span) $V$.`,
        formula: [
          `A basis for a vector space $V$ is a set of vectors $\\mathcal{B} = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ that satisfies two conditions simultaneously:`,
          `@academic[formula_callout:Basis Definition
$$\\mathcal{B} = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\text{ is a basis for } V \\iff \\begin{cases} \\mathcal{B} \\text{ is linearly independent} \\\\ \\text{Span}(\\mathcal{B}) = V \\end{cases}$$
/linear-algebra/formulas#basis_definition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So A, E and F are bases for $\\mathbb{R}^2$; B, C and D are not.`,
      },
      {
        id: 'kind',
        lead: `A basis sits exactly on the boundary between too few vectors and too many.`,
        content: [
          <Theorem key={'thm-basis-maximal-minimal'} id="basis-maximal-minimal" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `It is also a maximal independent set — add any vector from $V$ and independence breaks. These two characterizations are equivalent and place the basis at the exact boundary between "too few" and "too many."`,
          <div key={'unit-definition'} dangerouslySetInnerHTML={{ __html: demoUnits.definition }} />,
          `Independence and spanning are therefore not two separate requirements to check but two ways the same set can fail.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A space has many bases, but every one of them has the same number of vectors.`,
        content: `A, E and F are three different bases of $\\mathbb{R}^2$, each with two vectors; that common count is the [dimension](!/linear-algebra/vector-spaces/dimension). What a basis gives in return is one and only one way to write each vector, as [unique representation](!/linear-algebra/vector-spaces/basis#3) shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, unique representation, coordinates, the standard bases, finding, extending and reducing bases, change of basis, coordinates and isomorphism, and the fundamental subspaces.`,
      },
    ],
  }
    
  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
          <Theorem key={'thm-independent-spanning-sequence-n'} id="independent-spanning-sequence-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-independent-spanning-set-n'} id="independent-spanning-set-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-basis-of-fn-has-n'} id="basis-of-fn-has-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-n-vectors-span-iff-independent'} id="n-vectors-span-iff-independent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-n-vectors-basis-test'} id="n-vectors-basis-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-trivial-solution-unique-solutions'} id="trivial-solution-unique-solutions" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-basis-by-proper-sets'} id="basis-by-proper-sets" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            current={'/linear-algebra/vector-spaces/basis'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-unique-representation-fn'} id="unique-representation-fn" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-unique-representation'} id="unique-representation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-coordinate-map'} id="coordinate-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-coordinates-of-combination'} id="coordinates-of-combination" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-basis-by-invertible-matrix'} id="basis-by-invertible-matrix" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-coordinates'} dangerouslySetInnerHTML={{ __html: demoUnits.coordinates }} />,
          `Because the representation is unique, these coordinates are a genuine address for the vector rather than one description among many.`,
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
          `The three spaces below are the ones worth having memorised, but the reason to compare them side by side is not the bases themselves — it is what a coordinate vector turns out to contain in each case. In $\\mathbb{R}^n$ the coordinates are the components, so nothing seems to have happened. In the polynomial and matrix spaces the coordinates are the coefficients and the entries, and the coordinate vector is visibly a different object from the thing it describes.`,
          <DiagramFrame
            key={'obj6-diagram'}
            id="standard-bases"
            title="The default basis of each space"
            source="/linear-algebra/vector-spaces/basis"
          >
            <IdentitySheet data={standardBases} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `That difference is the whole content of [coordinates](#4). A basis does not describe a space so much as supply a dictionary between it and $\\mathbb{R}^n$, and the standard basis for $\\mathbb{R}^n$ is the degenerate case where the dictionary is the identity. Working in $\\mathcal{P}_3$ or $\\mathbb{R}^{2 \\times 2}$ makes the translation visible, and both are four-dimensional — so both have the same coordinate space, despite one being polynomials and the other matrices.`,
          `Two spaces sharing a dimension share a coordinate space, and that is what [isomorphism](#10) means: a polynomial of degree at most three and a $2 \\times 2$ matrix carry the same information, differently arranged. Anything provable from the axioms alone holds for both, which is why the finite-dimensional theory is stated once rather than once per kind of object.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-procedure'}
            id="subspace-bases-steps"
            title="Three bases from one row reduction"
            source="/linear-algebra/vector-spaces/basis"
            before={"The worked example of this section, one subspace at a time. Press Next to carry out each step."}
          >
            <ProcedureV2 data={subspaceBasesSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a basis](!/linear-algebra/vector-spaces/methods/find-basis) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-basis-exists'} id="basis-exists" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-extend-to-basis'} id="extend-to-basis" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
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
          <Theorem key={'thm-basis-size-theorem'} id="basis-size-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule1,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-dimension-ledger'}
            id="fundamental-subspace-dimension-bars"
            title="Four subspaces, two counts"
            source="/linear-algebra/vector-spaces/basis"
            before={"The four dimensions for the matrix of the worked example above, which is 3 by 4 with rank 2."}
          >
            <div style={{ overflowX: 'auto' }}>
              <DimensionLedger data={subspaceDimensionBars} theme="navy" variant="pair" />
            </div>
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
            id="basis-coordinate-formula-summary"
            title="Basis and coordinate formulas"
            source="/linear-algebra/vector-spaces/basis"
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
            id="basis-pitfalls"
            title="Common pitfalls with bases"
            source="/linear-algebra/vector-spaces/basis"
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
        title:`Basis and Coordinates FAQ`,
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

  return (
   <>
 <Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Basis of Vector Space</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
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
   <Sections sections={factSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}