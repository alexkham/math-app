// // tables-optimized: v4 | 2026-05-20 | 3 tables (obj2 comparison, obj3 aggregation, obj11 summary capstone)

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

//  const keyWords = [
//   'trace of a matrix',
//   'matrix trace',
//   'trace definition linear algebra',
//   'trace eigenvalues sum',
//   'cyclic property trace',
//   'trace similarity invariant',
//   'Frobenius inner product',
//   'trace properties',
//   'trace commutator',
//   'trace special matrices',
//   'trace matrix differentiation',
//   'Frobenius norm',
//   'trace determinant difference',
//   'trace idempotent matrix',
//   'matrix trace formula'
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — comparison: trace vs determinant
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Property</th>
//       <th style="${tableHeaders.comparison}">Trace</th>
//       <th style="${tableHeaders.comparison}"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a></th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additivity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(A + B) = tr(A) + tr(B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplicativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(AB) has no simple relation to tr(A)·tr(B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(Aᵀ) = tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Aᵀ) = det(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalue link</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum: λ₁ + λ₂ + ⋯ + λₙ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product: λ₁ · λ₂ · ⋯ · λₙ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Similarity invariance</td>
//       <td style="padding: 12px 15px; color: #34495e;">tr(P⁻¹AP) = tr(A)</td>
//       <td style="padding: 12px 15px; color: #34495e;">det(P⁻¹AP) = det(A)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — aggregation: trace of special matrices
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Matrix type</th>
//       <th style="${tableHeaders.aggregation}">Defining condition</th>
//       <th style="${tableHeaders.aggregation}">Trace</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> D = diag(d₁,…,dₙ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero entries only on the diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d₁ + d₂ + ⋯ + dₙ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar cI</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry equals c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cn</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity Iₙ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal with every diagonal entry equal to 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Skew-symmetric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵀ = −A (forces zero diagonal)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A² = A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Nilpotent</td>
//       <td style="padding: 12px 15px; color: #34495e;">Aᵏ = O for some k ≥ 1</td>
//       <td style="padding: 12px 15px; color: #34495e;">0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: trace properties at a glance
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Property</th>
//       <th style="${tableHeaders.summary}">Identity</th>
//       <th style="${tableHeaders.summary}">Why it matters</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linearity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(cA + dB) = c · tr(A) + d · tr(B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trace is a linear functional on n × n matrices</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose invariance</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(Aᵀ) = tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">transposition leaves the diagonal entries in place</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cyclic property</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(AB) = tr(BA); &nbsp;tr(ABC) = tr(BCA) = tr(CAB)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">foundation of similarity invariance and the zero-commutator-trace</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Similarity invariance</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(P⁻¹AP) = tr(A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trace is a property of the transformation, not the chosen basis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalue sum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(A) = λ₁ + λ₂ + ⋯ + λₙ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reads spectral information off the diagonal</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutator trace</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(AB − BA) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the identity matrix is never a commutator</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Frobenius inner product</td>
//       <td style="padding: 12px 15px; color: #34495e;">⟨A, B⟩_F = tr(AᵀB)</td>
//       <td style="padding: 12px 15px; color: #34495e;">gives n × n matrices a geometry — angles, lengths, projections</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose preserved verbatim) ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `For an $n \\times n$ matrix $A$, the trace is the sum of the entries on the main diagonal:

// // $$\\text{tr}(A) = \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\cdots + a_{nn}$$

// // The trace is defined only for square matrices — a rectangular matrix has no trace.

// // For example, if $A = \\begin{pmatrix} 3 & 1 & 4 \\\\ 1 & 5 & 9 \\\\ 2 & 6 & 5 \\end{pmatrix}$, then $\\text{tr}(A) = 3 + 5 + 5 = 13$. The off-diagonal entries play no role.

// // The trace of the $n \\times n$ [identity matrix](!/linear-algebra/matrix/types) is $\\text{tr}(I_n) = n$, since there are $n$ ones on the diagonal. The trace of the zero matrix is $0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Linearity`,
// //     content: `The trace is a linear function from the space of $n \\times n$ matrices to the real numbers. It satisfies additivity:

// // $$\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$$

// // and scalar homogeneity:

// // $$\\text{tr}(cA) = c \\cdot \\text{tr}(A)$$

// // Combined, these say that $\\text{tr}(cA + dB) = c \\cdot \\text{tr}(A) + d \\cdot \\text{tr}(B)$ for any scalars $c, d$ and any $n \\times n$ matrices $A, B$. Both properties follow immediately from the definition — the sum of the diagonals of $A + B$ is the sum of the individual diagonal sums, and scaling every entry by $c$ scales each diagonal entry by $c$.

// // The transpose does not affect the trace: $\\text{tr}(A^T) = \\text{tr}(A)$, since transposition does not move the diagonal entries.

// // It is worth contrasting the trace with the [determinant](!/linear-algebra/determinants). The determinant is multiplicative ($\\det(AB) = \\det(A)\\det(B)$) but not additive ($\\det(A + B) \\neq \\det(A) + \\det(B)$ in general). The trace is additive but not multiplicative — $\\text{tr}(AB)$ generally has no relation to $\\text{tr}(A) \\cdot \\text{tr}(B)$. Each captures different structural information about the matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Trace of Special Matrices`,
// //     content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the trace is simply $d_1 + d_2 + \\cdots + d_n$ — the entire matrix reduces to its diagonal, and the trace reads off everything. A scalar matrix $cI$ has trace $cn$.

// // A [skew-symmetric](!/linear-algebra/matrix/types) matrix has all diagonal entries equal to zero (since $a_{ii} = -a_{ii}$ forces $a_{ii} = 0$), so $\\text{tr}(A) = 0$ for every real skew-symmetric matrix.

// // An [idempotent](!/linear-algebra/matrix/types) matrix — one satisfying $A^2 = A$ — has a striking property: $\\text{tr}(A) = \\text{rank}(A)$. The eigenvalues of an idempotent matrix are restricted to $0$ and $1$, the trace counts the number of eigenvalues equal to $1$, and this count equals the dimension of the column space.

// // A [nilpotent](!/linear-algebra/matrix/types) matrix has all eigenvalues equal to zero, so $\\text{tr}(A) = 0$. More generally, $\\text{tr}(A^k) = 0$ for every positive integer $k$, since the eigenvalues of $A^k$ are the $k$-th powers of the eigenvalues of $A$, and $0^k = 0$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Cyclic Property`,
// //     content: `The most distinctive algebraic property of the trace is its invariance under cyclic permutations of a product. For any two matrices $A$ and $B$ where both products $AB$ and $BA$ are defined:

// // $$\\text{tr}(AB) = \\text{tr}(BA)$$

// // Note that $AB$ and $BA$ need not even have the same dimensions — if $A$ is $m \\times n$ and $B$ is $n \\times m$, then $AB$ is $m \\times m$ and $BA$ is $n \\times n$. The traces of these differently-sized matrices are nevertheless equal.

// // The proof is a direct computation. The $(i,i)$ entry of $AB$ is $\\sum_k a_{ik} b_{ki}$, so $\\text{tr}(AB) = \\sum_i \\sum_k a_{ik} b_{ki}$. The $(k,k)$ entry of $BA$ is $\\sum_i b_{ki} a_{ik}$, so $\\text{tr}(BA) = \\sum_k \\sum_i b_{ki} a_{ik}$. Both double sums range over the same index pairs and contain the same terms.

// // For three matrices, the cyclic property extends to

// // $$\\text{tr}(ABC) = \\text{tr}(BCA) = \\text{tr}(CAB)$$

// // Only cyclic reorderings are permitted. The rearrangement $\\text{tr}(ABC) = \\text{tr}(ACB)$ is false in general — swapping two adjacent factors is not a cyclic permutation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Trace and Eigenvalues`,
// //     content: `The trace of a matrix equals the sum of its [eigenvalues](!/linear-algebra/eigen), counted with algebraic multiplicity:

// // $$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$

// // This identity connects a trivially computable quantity (add the diagonal entries) to eigenvalue information that ordinarily requires solving a degree-$n$ polynomial.

// // The proof comes from the characteristic polynomial $p(\\lambda) = \\det(A - \\lambda I)$. Expanding this determinant produces a polynomial of degree $n$ whose leading term is $(-\\lambda)^n$ and whose $\\lambda^{n-1}$ coefficient is $(-1)^{n-1} \\text{tr}(A)$. By Vieta's formulas, the sum of the roots of $p$ equals $\\text{tr}(A)$.

// // A companion identity links the determinant to the product of eigenvalues: $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. Together, the trace and the determinant capture the two simplest symmetric functions of the eigenvalue spectrum — their sum and their product.

// // For a $3 \\times 3$ matrix with eigenvalues $2, -1, 4$, the trace is $5$ and the determinant is $-8$. Neither the trace nor the determinant individually determines the eigenvalues, but together they constrain them heavily. For a $2 \\times 2$ matrix, the trace and determinant determine the eigenvalues completely via the quadratic formula.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Trace and Similarity`,
// //     content: `Two matrices $A$ and $B$ are similar if $B = P^{-1}AP$ for some invertible matrix $P$. Similar matrices represent the same [linear transformation](!/linear-algebra/transformations) in different coordinate systems — $P$ encodes the [change of basis](!/linear-algebra/transformations/basis-change).

// // The trace is invariant under similarity:

// // $$\\text{tr}(P^{-1}AP) = \\text{tr}(A)$$

// // This follows in one step from the cyclic property: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$.

// // Invariance under similarity means the trace is a property of the transformation itself, not of any particular matrix representation. No matter which basis is chosen, the trace comes out the same. The eigenvalues share this invariance (similar matrices have the same eigenvalues), and indeed $\\text{tr}(A) = \\sum \\lambda_i$ is an eigenvalue identity, so trace invariance and eigenvalue invariance are two sides of the same coin.

// // The determinant is also a similarity invariant: $\\det(P^{-1}AP) = \\det(A)$. Together with the trace, it forms the beginning of a sequence of similarity invariants — the coefficients of the characteristic polynomial — that collectively determine the eigenvalue structure of the transformation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Frobenius Inner Product`,
// //     content: `The trace provides a natural inner product on the space of $n \\times n$ matrices. For two matrices $A$ and $B$, the Frobenius inner product is

// // $$\\langle A, B \\rangle_F = \\text{tr}(A^T B) = \\sum_{i=1}^{n} \\sum_{j=1}^{n} a_{ij} b_{ij}$$

// // This is the [dot product](!/linear-algebra/vectors/dot-product) of $A$ and $B$ viewed as vectors of $n^2$ entries. It is symmetric ($\\langle A, B \\rangle_F = \\langle B, A \\rangle_F$), linear in each argument, and positive definite ($\\langle A, A \\rangle_F > 0$ whenever $A \\neq O$).

// // The associated norm is the Frobenius norm:

// // $$\\|A\\|_F = \\sqrt{\\text{tr}(A^T A)} = \\sqrt{\\sum_{i,j} a_{ij}^2}$$

// // This measures the "total size" of a matrix as the square root of the sum of squares of all entries — the matrix analogue of the Euclidean length of a vector.

// // The Frobenius inner product turns the space of $n \\times n$ matrices into an inner product space, bringing geometric concepts — angles, orthogonality, [projections](!/linear-algebra/orthogonality/projections), distances — to bear on matrices themselves, not just on the vectors they act upon.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Trace of Commutators`,
// //     content: `The commutator of two $n \\times n$ matrices is the matrix

// // $$[A, B] = AB - BA$$

// // The commutator measures how far $A$ and $B$ are from commuting — it is zero if and only if $AB = BA$.

// // Regardless of what $A$ and $B$ are, the commutator always has trace zero:

// // $$\\text{tr}([A, B]) = \\text{tr}(AB - BA) = \\text{tr}(AB) - \\text{tr}(BA) = 0$$

// // The cancellation is a direct consequence of the cyclic property. This means the identity matrix $I$ can never be a commutator, since $\\text{tr}(I) = n \\neq 0$. In particular, there exist no $n \\times n$ matrices $A, B$ satisfying $AB - BA = I$ when working over the real or complex numbers with finite-dimensional matrices.

// // The converse does not hold in general: a traceless matrix is not necessarily a commutator, though in the space of $n \\times n$ matrices over a field, every traceless matrix can in fact be written as a commutator — a result that requires proof beyond the trace identity itself.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Trace Identities`,
// //     content: `Several identities involving the trace appear frequently enough to be worth collecting.

// // If $S$ is [symmetric](!/linear-algebra/matrix/types) and $K$ is [skew-symmetric](!/linear-algebra/matrix/types), then $\\text{tr}(SK) = 0$. The proof: $\\text{tr}(SK) = \\text{tr}((SK)^T) = \\text{tr}(K^T S^T) = \\text{tr}(-KS) = -\\text{tr}(KS) = -\\text{tr}(SK)$, where the last step uses the cyclic property. The only number equal to its own negative is zero.

// // The trace can be written as a sum of quadratic forms against the standard basis: $\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{e}_i^T A \\mathbf{e}_i$. Each term $\\mathbf{e}_i^T A \\mathbf{e}_i = a_{ii}$ extracts one diagonal entry. This formula generalizes: for any [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$,

// // $$\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{q}_i^T A \\mathbf{q}_i$$

// // The result is independent of which orthonormal basis is used — another manifestation of the trace's invariance under orthogonal change of coordinates.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Trace in Differentiation`,
// //     content: `Many objective functions in optimization and statistics are expressed as traces of matrix products, and computing their gradients requires differentiating with respect to a matrix variable.

// // The simplest case is the linear function $f(X) = \\text{tr}(AX)$, where $A$ is a fixed matrix and $X$ is the variable. The derivative with respect to $X$ is

// // $$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A^T$$

// // For the quadratic form $f(X) = \\text{tr}(X^T A X)$, the derivative is

// // $$\\frac{\\partial}{\\partial X} \\text{tr}(X^T A X) = (A + A^T)X$$

// // When $A$ is symmetric, this simplifies to $2AX$.

// // These formulas are the matrix analogues of the scalar rules $\\frac{d}{dx}(ax) = a$ and $\\frac{d}{dx}(ax^2) = 2ax$. They appear in deriving the normal equations for [least squares](!/linear-algebra/orthogonality/least-squares), in the gradient descent updates for matrix factorization problems, and in the analysis of covariance estimators. The trace's linearity and cyclic property make these derivatives clean and systematic — full matrix calculus extends these patterns to products of arbitrary length and composition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Trace Properties at a Glance`,
// //     content: `The properties developed across the preceding sections can be collected for quick reference. Each row pairs the defining identity with the structural fact it carries — the trace owes its usefulness to this short list of algebraic guarantees.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }
  

// // formulas-injected: v1 | 2026-06-16 | 11 callouts (obj1 trace_definition direct, obj2 trace_linearity + trace_of_transpose inline-promote, obj4 trace_cyclic_property direct, obj5 trace_sum_of_eigenvalues direct, obj6 trace_similarity_invariance direct, obj7 frobenius_inner_product + frobenius_norm direct, obj8 trace_of_commutator direct, obj9 trace_symmetric_skew_zero inline-promote + trace_orthonormal_basis direct)

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `For an $n \\times n$ matrix $A$, the trace is the sum of the entries on the main diagonal:

// @academic[formula_callout:trace_definition|Trace Definition|$$\\text{tr}(A) = \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\cdots + a_{nn}$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_definition]@

// The trace is defined only for square matrices — a rectangular matrix has no trace.

// For example, if $A = \\begin{pmatrix} 3 & 1 & 4 \\\\ 1 & 5 & 9 \\\\ 2 & 6 & 5 \\end{pmatrix}$, then $\\text{tr}(A) = 3 + 5 + 5 = 13$. The off-diagonal entries play no role.

// The trace of the $n \\times n$ [identity matrix](!/linear-algebra/matrix/types) is $\\text{tr}(I_n) = n$, since there are $n$ ones on the diagonal. The trace of the zero matrix is $0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Linearity`,
//     content: `The trace is a linear function from the space of $n \\times n$ matrices to the real numbers. It satisfies additivity:

// $$\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$$

// and scalar homogeneity:

// $$\\text{tr}(cA) = c \\cdot \\text{tr}(A)$$

// Combined, these give the linearity identity:

// @academic[formula_callout:trace_linearity|Trace Linearity|$$\\text{tr}(cA + dB) = c \\cdot \\text{tr}(A) + d \\cdot \\text{tr}(B)$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_linearity]@

// for any scalars $c, d$ and any $n \\times n$ matrices $A, B$. Both component properties follow immediately from the definition — the sum of the diagonals of $A + B$ is the sum of the individual diagonal sums, and scaling every entry by $c$ scales each diagonal entry by $c$.

// The transpose does not affect the trace, since transposition does not move the diagonal entries:

// @academic[formula_callout:trace_of_transpose|Trace of Transpose|$$\\text{tr}(A^T) = \\text{tr}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_of_transpose]@

// It is worth contrasting the trace with the [determinant](!/linear-algebra/determinants). The determinant is multiplicative ($\\det(AB) = \\det(A)\\det(B)$) but not additive ($\\det(A + B) \\neq \\det(A) + \\det(B)$ in general). The trace is additive but not multiplicative — $\\text{tr}(AB)$ generally has no relation to $\\text{tr}(A) \\cdot \\text{tr}(B)$. Each captures different structural information about the matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Trace of Special Matrices`,
//     content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the trace is simply $d_1 + d_2 + \\cdots + d_n$ — the entire matrix reduces to its diagonal, and the trace reads off everything. A scalar matrix $cI$ has trace $cn$.

// A [skew-symmetric](!/linear-algebra/matrix/types) matrix has all diagonal entries equal to zero (since $a_{ii} = -a_{ii}$ forces $a_{ii} = 0$), so $\\text{tr}(A) = 0$ for every real skew-symmetric matrix.

// An [idempotent](!/linear-algebra/matrix/types) matrix — one satisfying $A^2 = A$ — has a striking property: $\\text{tr}(A) = \\text{rank}(A)$. The eigenvalues of an idempotent matrix are restricted to $0$ and $1$, the trace counts the number of eigenvalues equal to $1$, and this count equals the dimension of the column space.

// A [nilpotent](!/linear-algebra/matrix/types) matrix has all eigenvalues equal to zero, so $\\text{tr}(A) = 0$. More generally, $\\text{tr}(A^k) = 0$ for every positive integer $k$, since the eigenvalues of $A^k$ are the $k$-th powers of the eigenvalues of $A$, and $0^k = 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Cyclic Property`,
//     content: `The most distinctive algebraic property of the trace is its invariance under cyclic permutations of a product. For any two matrices $A$ and $B$ where both products $AB$ and $BA$ are defined:

// @academic[formula_callout:trace_cyclic_property|Trace Cyclic Property|$$\\text{tr}(AB) = \\text{tr}(BA)$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_cyclic_property]@

// Note that $AB$ and $BA$ need not even have the same dimensions — if $A$ is $m \\times n$ and $B$ is $n \\times m$, then $AB$ is $m \\times m$ and $BA$ is $n \\times n$. The traces of these differently-sized matrices are nevertheless equal.

// The proof is a direct computation. The $(i,i)$ entry of $AB$ is $\\sum_k a_{ik} b_{ki}$, so $\\text{tr}(AB) = \\sum_i \\sum_k a_{ik} b_{ki}$. The $(k,k)$ entry of $BA$ is $\\sum_i b_{ki} a_{ik}$, so $\\text{tr}(BA) = \\sum_k \\sum_i b_{ki} a_{ik}$. Both double sums range over the same index pairs and contain the same terms.

// For three matrices, the cyclic property extends to

// $$\\text{tr}(ABC) = \\text{tr}(BCA) = \\text{tr}(CAB)$$

// Only cyclic reorderings are permitted. The rearrangement $\\text{tr}(ABC) = \\text{tr}(ACB)$ is false in general — swapping two adjacent factors is not a cyclic permutation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Trace and Eigenvalues`,
//     content: `The trace of a matrix equals the sum of its [eigenvalues](!/linear-algebra/eigen), counted with algebraic multiplicity:

// @academic[formula_callout:trace_sum_of_eigenvalues|Trace Sum of Eigenvalues|$$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_sum_of_eigenvalues]@

// This identity connects a trivially computable quantity (add the diagonal entries) to eigenvalue information that ordinarily requires solving a degree-$n$ polynomial.

// The proof comes from the characteristic polynomial $p(\\lambda) = \\det(A - \\lambda I)$. Expanding this determinant produces a polynomial of degree $n$ whose leading term is $(-\\lambda)^n$ and whose $\\lambda^{n-1}$ coefficient is $(-1)^{n-1} \\text{tr}(A)$. By Vieta's formulas, the sum of the roots of $p$ equals $\\text{tr}(A)$.

// A companion identity links the determinant to the product of eigenvalues: $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. Together, the trace and the determinant capture the two simplest symmetric functions of the eigenvalue spectrum — their sum and their product.

// For a $3 \\times 3$ matrix with eigenvalues $2, -1, 4$, the trace is $5$ and the determinant is $-8$. Neither the trace nor the determinant individually determines the eigenvalues, but together they constrain them heavily. For a $2 \\times 2$ matrix, the trace and determinant determine the eigenvalues completely via the quadratic formula.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Trace and Similarity`,
//     content: `Two matrices $A$ and $B$ are similar if $B = P^{-1}AP$ for some invertible matrix $P$. Similar matrices represent the same [linear transformation](!/linear-algebra/transformations) in different coordinate systems — $P$ encodes the [change of basis](!/linear-algebra/transformations/basis-change).

// The trace is invariant under similarity:

// @academic[formula_callout:trace_similarity_invariance|Trace Similarity Invariance|$$\\text{tr}(P^{-1}AP) = \\text{tr}(A)$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_similarity_invariance]@

// This follows in one step from the cyclic property: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$.

// Invariance under similarity means the trace is a property of the transformation itself, not of any particular matrix representation. No matter which basis is chosen, the trace comes out the same. The eigenvalues share this invariance (similar matrices have the same eigenvalues), and indeed $\\text{tr}(A) = \\sum \\lambda_i$ is an eigenvalue identity, so trace invariance and eigenvalue invariance are two sides of the same coin.

// The determinant is also a similarity invariant: $\\det(P^{-1}AP) = \\det(A)$. Together with the trace, it forms the beginning of a sequence of similarity invariants — the coefficients of the characteristic polynomial — that collectively determine the eigenvalue structure of the transformation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Frobenius Inner Product`,
//     content: `The trace provides a natural inner product on the space of $n \\times n$ matrices. For two matrices $A$ and $B$, the Frobenius inner product is

// @academic[formula_callout:frobenius_inner_product|Frobenius Inner Product|$$\\langle A, B \\rangle_F = \\text{tr}(A^T B) = \\sum_{i=1}^{n} \\sum_{j=1}^{n} a_{ij} b_{ij}$$]@
// @academic[formulas_link:/linear-algebra/formulas#frobenius_inner_product]@

// This is the [dot product](!/linear-algebra/vectors/dot-product) of $A$ and $B$ viewed as vectors of $n^2$ entries. It is symmetric ($\\langle A, B \\rangle_F = \\langle B, A \\rangle_F$), linear in each argument, and positive definite ($\\langle A, A \\rangle_F > 0$ whenever $A \\neq O$).

// The associated norm is the Frobenius norm:

// @academic[formula_callout:frobenius_norm|Frobenius Norm|$$\\|A\\|_F = \\sqrt{\\text{tr}(A^T A)} = \\sqrt{\\sum_{i,j} a_{ij}^2}$$]@
// @academic[formulas_link:/linear-algebra/formulas#frobenius_norm]@

// This measures the &quot;total size&quot; of a matrix as the square root of the sum of squares of all entries — the matrix analogue of the Euclidean length of a vector.

// The Frobenius inner product turns the space of $n \\times n$ matrices into an inner product space, bringing geometric concepts — angles, orthogonality, [projections](!/linear-algebra/orthogonality/projections), distances — to bear on matrices themselves, not just on the vectors they act upon.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Trace of Commutators`,
//     content: `The commutator of two $n \\times n$ matrices is the matrix

// $$[A, B] = AB - BA$$

// The commutator measures how far $A$ and $B$ are from commuting — it is zero if and only if $AB = BA$.

// Regardless of what $A$ and $B$ are, the commutator always has trace zero:

// @academic[formula_callout:trace_of_commutator|Trace of Commutator|$$\\text{tr}(AB - BA) = 0$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_of_commutator]@

// The cancellation follows from the cyclic property: $\\text{tr}(AB - BA) = \\text{tr}(AB) - \\text{tr}(BA) = 0$. This means the identity matrix $I$ can never be a commutator, since $\\text{tr}(I) = n \\neq 0$. In particular, there exist no $n \\times n$ matrices $A, B$ satisfying $AB - BA = I$ when working over the real or complex numbers with finite-dimensional matrices.

// The converse does not hold in general: a traceless matrix is not necessarily a commutator, though in the space of $n \\times n$ matrices over a field, every traceless matrix can in fact be written as a commutator — a result that requires proof beyond the trace identity itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Trace Identities`,
//     content: `Several identities involving the trace appear frequently enough to be worth collecting.

// If $S$ is [symmetric](!/linear-algebra/matrix/types) and $K$ is [skew-symmetric](!/linear-algebra/matrix/types), then their product has trace zero:

// @academic[formula_callout:trace_symmetric_skew_zero|Trace Symmetric Skew Zero|$$S = S^T,\\ K = -K^T \\implies \\text{tr}(SK) = 0$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_symmetric_skew_zero]@

// The proof: $\\text{tr}(SK) = \\text{tr}((SK)^T) = \\text{tr}(K^T S^T) = \\text{tr}(-KS) = -\\text{tr}(KS) = -\\text{tr}(SK)$, where the last step uses the cyclic property. The only number equal to its own negative is zero.

// The trace can be written as a sum of quadratic forms against the standard basis: $\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{e}_i^T A \\mathbf{e}_i$. Each term $\\mathbf{e}_i^T A \\mathbf{e}_i = a_{ii}$ extracts one diagonal entry. This formula generalizes to any [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$:

// @academic[formula_callout:trace_orthonormal_basis|Trace Orthonormal Basis|$$\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{q}_i^T A \\mathbf{q}_i$$]@
// @academic[formulas_link:/linear-algebra/formulas#trace_orthonormal_basis]@

// The result is independent of which orthonormal basis is used — another manifestation of the trace's invariance under orthogonal change of coordinates.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Trace in Differentiation`,
//     content: `Many objective functions in optimization and statistics are expressed as traces of matrix products, and computing their gradients requires differentiating with respect to a matrix variable.

// The simplest case is the linear function $f(X) = \\text{tr}(AX)$, where $A$ is a fixed matrix and $X$ is the variable. The derivative with respect to $X$ is

// $$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A^T$$

// For the quadratic form $f(X) = \\text{tr}(X^T A X)$, the derivative is

// $$\\frac{\\partial}{\\partial X} \\text{tr}(X^T A X) = (A + A^T)X$$

// When $A$ is symmetric, this simplifies to $2AX$.

// These formulas are the matrix analogues of the scalar rules $\\frac{d}{dx}(ax) = a$ and $\\frac{d}{dx}(ax^2) = 2ax$. They appear in deriving the normal equations for [least squares](!/linear-algebra/orthogonality/least-squares), in the gradient descent updates for matrix factorization problems, and in the analysis of covariance estimators. The trace's linearity and cyclic property make these derivatives clean and systematic — full matrix calculus extends these patterns to products of arbitrary length and composition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Trace Properties at a Glance`,
//     content: `The properties developed across the preceding sections can be collected for quick reference. Each row pairs the defining identity with the structural fact it carries — the trace owes its usefulness to this short list of algebraic guarantees.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//      id: "intro",
//   title: `The Simplest Matrix Invariant`,
//   content: `The trace of a square matrix is the sum of its diagonal entries — an operation so simple it barely seems worth naming. Yet this single number equals the sum of the eigenvalues, remains unchanged under similarity transformations, and turns up in inner products, commutator identities, and optimization gradients. Its simplicity is precisely what makes it powerful.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is the trace of a matrix?",
//     answer: "The trace of an n × n matrix is the sum of its main diagonal entries: tr(A) = a₁₁ + a₂₂ + ⋯ + aₙₙ. It is defined only for square matrices. The trace of the identity matrix is n, and the trace of the zero matrix is 0.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How is the trace related to eigenvalues?",
//     answer: "The trace of a matrix equals the sum of all its eigenvalues, counted with algebraic multiplicity. This connects a trivially computable quantity — adding diagonal entries — to spectral information that normally requires solving the characteristic polynomial. The determinant similarly equals the product of the eigenvalues.",
//     sectionId: "5"
//   },
//   obj3: {
//     question: "What is the cyclic property of the trace?",
//     answer: "The trace is invariant under cyclic permutations of a matrix product: tr(AB) = tr(BA), and more generally tr(ABC) = tr(BCA) = tr(CAB). Only cyclic reorderings are valid — swapping two adjacent factors changes the trace in general. This property also implies the trace is unchanged by similarity transformations.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "What is the Frobenius inner product?",
//     answer: "The Frobenius inner product of two n × n matrices A and B is tr(AᵀB), which equals the sum of all entry-by-entry products. It is the dot product of the matrices viewed as vectors of n² entries. The associated Frobenius norm is the square root of tr(AᵀA).",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "Why is the trace a similarity invariant?",
//     answer: "For any invertible matrix P, tr(P⁻¹AP) = tr(A). This follows directly from the cyclic property. Since similar matrices represent the same linear transformation in different bases, the trace is a property of the transformation itself, independent of the chosen coordinate system.",
//     sectionId: "6"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Trace of a Matrix",
//     "description": "Learn the trace of a matrix — definition, cyclic property, connection to eigenvalues, similarity invariance, Frobenius inner product, commutator identities, and matrix differentiation.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix/trace",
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
//       "name": "Trace of a Matrix"
//     },
//     "teaches": [
//       "Definition of the trace as the sum of diagonal entries",
//       "Linearity of the trace and contrast with the determinant",
//       "The cyclic property and its consequences",
//       "Trace as the sum of eigenvalues",
//       "Similarity invariance of the trace",
//       "The Frobenius inner product and trace in matrix calculus"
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
//         "name": "Trace of a Matrix",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix/trace"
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
//     obj2Table,
//     obj3Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Trace of a Matrix: Properties & Identities | Learn Math Class",
//       description: "Learn the trace of a matrix — definition, cyclic property, connection to eigenvalues, similarity invariance, Frobenius inner product, commutator identities, and matrix differentiation.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix/trace",
//       name: "Trace of a Matrix"
//     },
//   }
// }
//    }


// export default function MatrixTracePage({seoData, sectionsContent, introContent, obj2Table, obj3Table, summaryTable, faqQuestions, schemas}) {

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
//           <div key={'obj2-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj2Table }} />,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//           <div key={'obj3-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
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
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trace of a Matrix</h1>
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


// tables-optimized: v4 | 2026-05-20 | 3 tables (obj2 comparison, obj3 aggregation, obj11 summary capstone)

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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import traceDiagrams from '@/app/components/linear-algebra copy/matrix/traceDiagrams'
import renderMatrixGridV3 from '@/app/utils/illustrations/linear-algebra/matrix/matrixGrid.v3'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laMatrixNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-matrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The trace of a square matrix is the sum of its diagonal entries. The page covers the definition, linearity, the trace of special matrices, the cyclic property, why the trace equals the sum of the eigenvalues and is unchanged by similarity, the Frobenius inner product, commutators and the trace in matrix calculus.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="22.0" y="8.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="33.0" y="8.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="44.0" y="8.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="22.0" y="19.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="33.0" y="19.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="44.0" y="19.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="22.0" y="30.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="33.0" y="30.0" width="11.0" height="11.0" fill="#ffffff" stroke="#185FA5" stroke-width="0.8"/><rect x="44.0" y="30.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><text x="27.5" y="15.5" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle" font-style="italic">a</text><text x="38.5" y="26.5" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle" font-style="italic">e</text><text x="49.5" y="37.5" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle" font-style="italic">i</text><text x="40" y="58" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">tr A = a + e + i</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">sum of the diagonal</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Linearity"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Trace","type":"text"},{"id":"c2","name":"[Determinant](!/linear-algebra/determinants)","type":"text"}],"items":[{"id":"r1","name":"Additivity","values":{"c1":"tr(A + B) = tr(A) + tr(B)","c2":"det(A + B) ≠ det(A) + det(B) in general"}},{"id":"r2","name":"Multiplicativity","values":{"c1":"tr(AB) has no simple relation to tr(A)·tr(B)","c2":"det(AB) = det(A) · det(B)"}},{"id":"r3","name":"Transpose","values":{"c1":"tr(Aᵀ) = tr(A)","c2":"det(Aᵀ) = det(A)"}},{"id":"r4","name":"Eigenvalue link","values":{"c1":"sum: λ₁ + λ₂ + ⋯ + λₙ","c2":"product: λ₁ · λ₂ · ⋯ · λₙ"}},{"id":"r5","name":"Similarity invariance","values":{"c1":"tr(P⁻¹AP) = tr(A)","c2":"det(P⁻¹AP) = det(A)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Trace of Special Matrices"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix type","features":[{"id":"c1","name":"Defining condition","type":"text"},{"id":"c2","name":"Trace","type":"text"}],"items":[{"id":"r1","name":"[Diagonal](!/linear-algebra/matrix/types) D = diag(d₁,…,dₙ)","values":{"c1":"nonzero entries only on the diagonal","c2":"d₁ + d₂ + ⋯ + dₙ"}},{"id":"r2","name":"Scalar cI","values":{"c1":"every diagonal entry equals c","c2":"cn"}},{"id":"r3","name":"Identity Iₙ","values":{"c1":"diagonal with every diagonal entry equal to 1","c2":"n"}},{"id":"r4","name":"Skew-symmetric","values":{"c1":"Aᵀ = −A (forces zero diagonal)","c2":"0"}},{"id":"r5","name":"Idempotent","values":{"c1":"A² = A","c2":"[rank](!/linear-algebra/matrix/rank)(A)"}},{"id":"r6","name":"Nilpotent","values":{"c1":"Aᵏ = O for some k ≥ 1","c2":"0"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the trace of a matrix", href: "/linear-algebra/matrix/methods/trace", desc: "Add the diagonal entries; use linearity and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ to skip products.", level: "composite", here: "#1" },
    ] },
    { title: "More matrix methods", items: [
      { skill: "Multiply matrices", href: "/linear-algebra/matrix/methods/matrix-multiplication", desc: "Check the inner sizes, then fill each entry with a row of the first times a column of the second.", level: "composite" },
      { skill: "Compute powers of a matrix", href: "/linear-algebra/matrix/methods/matrix-powers", desc: "Multiply the matrix by itself, square repeatedly for high powers, or use a diagonal or repeating pattern.", level: "composite" },
      { skill: "Identify the type of a matrix", href: "/linear-algebra/matrix/methods/identify-matrix-type", desc: "Check the shape, the zero pattern, the transpose and a few products to name the type.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFacts, pageFactData } = await getPageFactData('/linear-algebra/matrix/trace')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix/trace')


 const keyWords = [
  'trace of a matrix',
  'matrix trace',
  'trace definition linear algebra',
  'trace eigenvalues sum',
  'cyclic property trace',
  'trace similarity invariant',
  'Frobenius inner product',
  'trace properties',
  'trace commutator',
  'trace special matrices',
  'trace matrix differentiation',
  'Frobenius norm',
  'trace determinant difference',
  'trace idempotent matrix',
  'matrix trace formula'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — comparison: trace vs determinant
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Property</th>
      <th style="${tableHeaders.comparison}">Trace</th>
      <th style="${tableHeaders.comparison}"><a href="/linear-algebra/determinants" style="${linkStyle}">Determinant</a></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(A + B) = tr(A) + tr(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(A + B) ≠ det(A) + det(B) in general</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplicativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(AB) has no simple relation to tr(A)·tr(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(AB) = det(A) · det(B)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tr(Aᵀ) = tr(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det(Aᵀ) = det(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalue link</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum: λ₁ + λ₂ + ⋯ + λₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product: λ₁ · λ₂ · ⋯ · λₙ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Similarity invariance</td>
      <td style="padding: 12px 15px; color: #34495e;">tr(P⁻¹AP) = tr(A)</td>
      <td style="padding: 12px 15px; color: #34495e;">det(P⁻¹AP) = det(A)</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: trace of special matrices
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix type</th>
      <th style="${tableHeaders.aggregation}">Defining condition</th>
      <th style="${tableHeaders.aggregation}">Trace</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/types" style="${linkStyle}">Diagonal</a> D = diag(d₁,…,dₙ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero entries only on the diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d₁ + d₂ + ⋯ + dₙ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar cI</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every diagonal entry equals c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cn</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity Iₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal with every diagonal entry equal to 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Skew-symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Aᵀ = −A (forces zero diagonal)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Idempotent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A² = A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Nilpotent</td>
      <td style="padding: 12px 15px; color: #34495e;">Aᵏ = O for some k ≥ 1</td>
      <td style="padding: 12px 15px; color: #34495e;">0</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: trace properties at a glance
  const traceProperties = {
    kicker: 'Matrix · trace',
    title: 'Trace properties at a glance',
    tallyLabel: 'properties',
    intro: 'Seven identities, each linked to the section that proves it. What holds them together is that the trace sees only the diagonal — every entry below either exploits that or is limited by it.',
    footnote: 'Two of these are load-bearing for the rest. Linearity makes the trace a functional rather than merely a formula, and the cyclic property is what similarity invariance, the eigenvalue sum and the commutator identity are all derived from.',
    laws: [
      {
        name: 'Linearity',
        anchor: '#2',
        statement: '$\\operatorname{tr}(cA + dB) = c\\operatorname{tr}(A) + d\\operatorname{tr}(B)$',
        verdict: 'holds',
        requires: '$A, B$ both $n \\times n$',
        note: 'The trace is a linear functional on the space of $n \\times n$ matrices — it maps matrices to scalars while respecting addition and scaling. That is a stronger statement than the formula alone: it means the trace lives in the dual space, which is what makes the [Frobenius inner product](!/linear-algebra/matrix/trace) possible.',
      },
      {
        name: 'Transpose invariance',
        anchor: '#2',
        statement: '$\\operatorname{tr}(A^{\\mathsf{T}}) = \\operatorname{tr}(A)$',
        verdict: 'holds',
        requires: '$A$ square',
        note: 'Transposition reflects entries across the main diagonal, and the diagonal entries are exactly the ones fixed by that reflection. Since the trace reads only those, it cannot notice.',
      },
      {
        name: 'Cyclic property',
        anchor: '#4',
        statement: '$\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$',
        verdict: 'conditional',
        holdsWhen: 'both products defined — $A$ and $B$ need not be square',
        commonError: 'reading it as full commutativity: $\\operatorname{tr}(ABC) = \\operatorname{tr}(BCA)$ but **not** $\\operatorname{tr}(BAC)$',
        note: 'Rotating the factors is allowed; permuting them arbitrarily is not. For three matrices the cyclic rotations $ABC \\to BCA \\to CAB$ all share a trace, while $BAC$ generally does not. This is the identity everything below is derived from — it is the reason the trace survives a change of basis at all.',
        witness: {
          label: 'Where it breaks',
          lines: [
            'A = [[1, 0], [0, 0]],  B = [[0, 1], [0, 0]],  C = [[0, 0], [1, 0]]',
            'tr(ABC) = 1   but   tr(BAC) = 0',
          ],
        },
      },
      {
        name: 'Similarity invariance',
        anchor: '#6',
        statement: '$\\operatorname{tr}(P^{-1}AP) = \\operatorname{tr}(A)$',
        verdict: 'conditional',
        holdsWhen: '$P$ [invertible](!/linear-algebra/matrix/inverse)',
        note: 'A direct consequence of the cyclic property: rotate $P^{-1}$ to the back and it meets $P$. The consequence is what matters — the trace is a property of the underlying [linear transformation](!/linear-algebra/transformations), not of the basis chosen to write it down. Two matrices with different traces cannot represent the same map.',
      },
      {
        name: 'Eigenvalue sum',
        anchor: '#5',
        statement: '$\\operatorname{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$',
        verdict: 'conditional',
        holdsWhen: '[eigenvalues](!/linear-algebra/eigen) counted with algebraic multiplicity, over $\\mathbb{C}$',
        note: 'Spectral information read straight off the diagonal, with no characteristic polynomial to solve. Over $\\mathbb{R}$ the statement can fail because some eigenvalues may not exist there — a rotation matrix with $\\theta \\neq 0, \\pi$ has trace $2\\cos\\theta$ and no real eigenvalues at all. The sum is still correct once the complex pair is counted.',
      },
      {
        name: 'Commutator trace',
        anchor: '#8',
        statement: '$\\operatorname{tr}(AB - BA) = 0$',
        verdict: 'holds',
        requires: '$A, B$ both $n \\times n$',
        note: 'Immediate from the cyclic property and linearity. The consequence is sharper than it looks: since $\\operatorname{tr}(I_n) = n \\neq 0$ over $\\mathbb{R}$ or $\\mathbb{C}$, the identity matrix is **never** a commutator. No pair of matrices satisfies $AB - BA = I$ in finite dimensions — which is exactly why the canonical commutation relation of quantum mechanics needs infinite-dimensional operators.',
      },
      {
        name: 'Frobenius inner product',
        anchor: '#7',
        statement: '$\\langle A, B \\rangle_F = \\operatorname{tr}(A^{\\mathsf{T}}B)$',
        verdict: 'conditional',
        holdsWhen: 'real entries; use $A^*$ for the complex case',
        note: 'Gives the space of matrices a geometry — angles, lengths and projections, exactly as the [dot product](!/linear-algebra/vectors/dot-product) does for vectors. Positive definiteness holds because $\\langle A, A \\rangle_F$ is the sum of every entry squared, so the induced norm is the Frobenius norm.',
      },
    ],
  }

  // ---------- SECTIONS (original prose preserved verbatim) ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `For an $n \\times n$ matrix $A$, the trace is the sum of the entries on the main diagonal:

// $$\\text{tr}(A) = \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\cdots + a_{nn}$$

// The trace is defined only for square matrices — a rectangular matrix has no trace.

// For example, if $A = \\begin{pmatrix} 3 & 1 & 4 \\\\ 1 & 5 & 9 \\\\ 2 & 6 & 5 \\end{pmatrix}$, then $\\text{tr}(A) = 3 + 5 + 5 = 13$. The off-diagonal entries play no role.

// The trace of the $n \\times n$ [identity matrix](!/linear-algebra/matrix/types) is $\\text{tr}(I_n) = n$, since there are $n$ ones on the diagonal. The trace of the zero matrix is $0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Linearity`,
//     content: `The trace is a linear function from the space of $n \\times n$ matrices to the real numbers. It satisfies additivity:

// $$\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$$

// and scalar homogeneity:

// $$\\text{tr}(cA) = c \\cdot \\text{tr}(A)$$

// Combined, these say that $\\text{tr}(cA + dB) = c \\cdot \\text{tr}(A) + d \\cdot \\text{tr}(B)$ for any scalars $c, d$ and any $n \\times n$ matrices $A, B$. Both properties follow immediately from the definition — the sum of the diagonals of $A + B$ is the sum of the individual diagonal sums, and scaling every entry by $c$ scales each diagonal entry by $c$.

// The transpose does not affect the trace: $\\text{tr}(A^T) = \\text{tr}(A)$, since transposition does not move the diagonal entries.

// It is worth contrasting the trace with the [determinant](!/linear-algebra/determinants). The determinant is multiplicative ($\\det(AB) = \\det(A)\\det(B)$) but not additive ($\\det(A + B) \\neq \\det(A) + \\det(B)$ in general). The trace is additive but not multiplicative — $\\text{tr}(AB)$ generally has no relation to $\\text{tr}(A) \\cdot \\text{tr}(B)$. Each captures different structural information about the matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Trace of Special Matrices`,
//     content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the trace is simply $d_1 + d_2 + \\cdots + d_n$ — the entire matrix reduces to its diagonal, and the trace reads off everything. A scalar matrix $cI$ has trace $cn$.

// A [skew-symmetric](!/linear-algebra/matrix/types) matrix has all diagonal entries equal to zero (since $a_{ii} = -a_{ii}$ forces $a_{ii} = 0$), so $\\text{tr}(A) = 0$ for every real skew-symmetric matrix.

// An [idempotent](!/linear-algebra/matrix/types) matrix — one satisfying $A^2 = A$ — has a striking property: $\\text{tr}(A) = \\text{rank}(A)$. The eigenvalues of an idempotent matrix are restricted to $0$ and $1$, the trace counts the number of eigenvalues equal to $1$, and this count equals the dimension of the column space.

// A [nilpotent](!/linear-algebra/matrix/types) matrix has all eigenvalues equal to zero, so $\\text{tr}(A) = 0$. More generally, $\\text{tr}(A^k) = 0$ for every positive integer $k$, since the eigenvalues of $A^k$ are the $k$-th powers of the eigenvalues of $A$, and $0^k = 0$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Cyclic Property`,
//     content: `The most distinctive algebraic property of the trace is its invariance under cyclic permutations of a product. For any two matrices $A$ and $B$ where both products $AB$ and $BA$ are defined:

// $$\\text{tr}(AB) = \\text{tr}(BA)$$

// Note that $AB$ and $BA$ need not even have the same dimensions — if $A$ is $m \\times n$ and $B$ is $n \\times m$, then $AB$ is $m \\times m$ and $BA$ is $n \\times n$. The traces of these differently-sized matrices are nevertheless equal.

// The proof is a direct computation. The $(i,i)$ entry of $AB$ is $\\sum_k a_{ik} b_{ki}$, so $\\text{tr}(AB) = \\sum_i \\sum_k a_{ik} b_{ki}$. The $(k,k)$ entry of $BA$ is $\\sum_i b_{ki} a_{ik}$, so $\\text{tr}(BA) = \\sum_k \\sum_i b_{ki} a_{ik}$. Both double sums range over the same index pairs and contain the same terms.

// For three matrices, the cyclic property extends to

// $$\\text{tr}(ABC) = \\text{tr}(BCA) = \\text{tr}(CAB)$$

// Only cyclic reorderings are permitted. The rearrangement $\\text{tr}(ABC) = \\text{tr}(ACB)$ is false in general — swapping two adjacent factors is not a cyclic permutation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Trace and Eigenvalues`,
//     content: `The trace of a matrix equals the sum of its [eigenvalues](!/linear-algebra/eigen), counted with algebraic multiplicity:

// $$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$

// This identity connects a trivially computable quantity (add the diagonal entries) to eigenvalue information that ordinarily requires solving a degree-$n$ polynomial.

// The proof comes from the characteristic polynomial $p(\\lambda) = \\det(A - \\lambda I)$. Expanding this determinant produces a polynomial of degree $n$ whose leading term is $(-\\lambda)^n$ and whose $\\lambda^{n-1}$ coefficient is $(-1)^{n-1} \\text{tr}(A)$. By Vieta's formulas, the sum of the roots of $p$ equals $\\text{tr}(A)$.

// A companion identity links the determinant to the product of eigenvalues: $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. Together, the trace and the determinant capture the two simplest symmetric functions of the eigenvalue spectrum — their sum and their product.

// For a $3 \\times 3$ matrix with eigenvalues $2, -1, 4$, the trace is $5$ and the determinant is $-8$. Neither the trace nor the determinant individually determines the eigenvalues, but together they constrain them heavily. For a $2 \\times 2$ matrix, the trace and determinant determine the eigenvalues completely via the quadratic formula.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Trace and Similarity`,
//     content: `Two matrices $A$ and $B$ are similar if $B = P^{-1}AP$ for some invertible matrix $P$. Similar matrices represent the same [linear transformation](!/linear-algebra/transformations) in different coordinate systems — $P$ encodes the [change of basis](!/linear-algebra/transformations/basis-change).

// The trace is invariant under similarity:

// $$\\text{tr}(P^{-1}AP) = \\text{tr}(A)$$

// This follows in one step from the cyclic property: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$.

// Invariance under similarity means the trace is a property of the transformation itself, not of any particular matrix representation. No matter which basis is chosen, the trace comes out the same. The eigenvalues share this invariance (similar matrices have the same eigenvalues), and indeed $\\text{tr}(A) = \\sum \\lambda_i$ is an eigenvalue identity, so trace invariance and eigenvalue invariance are two sides of the same coin.

// The determinant is also a similarity invariant: $\\det(P^{-1}AP) = \\det(A)$. Together with the trace, it forms the beginning of a sequence of similarity invariants — the coefficients of the characteristic polynomial — that collectively determine the eigenvalue structure of the transformation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Frobenius Inner Product`,
//     content: `The trace provides a natural inner product on the space of $n \\times n$ matrices. For two matrices $A$ and $B$, the Frobenius inner product is

// $$\\langle A, B \\rangle_F = \\text{tr}(A^T B) = \\sum_{i=1}^{n} \\sum_{j=1}^{n} a_{ij} b_{ij}$$

// This is the [dot product](!/linear-algebra/vectors/dot-product) of $A$ and $B$ viewed as vectors of $n^2$ entries. It is symmetric ($\\langle A, B \\rangle_F = \\langle B, A \\rangle_F$), linear in each argument, and positive definite ($\\langle A, A \\rangle_F > 0$ whenever $A \\neq O$).

// The associated norm is the Frobenius norm:

// $$\\|A\\|_F = \\sqrt{\\text{tr}(A^T A)} = \\sqrt{\\sum_{i,j} a_{ij}^2}$$

// This measures the "total size" of a matrix as the square root of the sum of squares of all entries — the matrix analogue of the Euclidean length of a vector.

// The Frobenius inner product turns the space of $n \\times n$ matrices into an inner product space, bringing geometric concepts — angles, orthogonality, [projections](!/linear-algebra/orthogonality/projections), distances — to bear on matrices themselves, not just on the vectors they act upon.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Trace of Commutators`,
//     content: `The commutator of two $n \\times n$ matrices is the matrix

// $$[A, B] = AB - BA$$

// The commutator measures how far $A$ and $B$ are from commuting — it is zero if and only if $AB = BA$.

// Regardless of what $A$ and $B$ are, the commutator always has trace zero:

// $$\\text{tr}([A, B]) = \\text{tr}(AB - BA) = \\text{tr}(AB) - \\text{tr}(BA) = 0$$

// The cancellation is a direct consequence of the cyclic property. This means the identity matrix $I$ can never be a commutator, since $\\text{tr}(I) = n \\neq 0$. In particular, there exist no $n \\times n$ matrices $A, B$ satisfying $AB - BA = I$ when working over the real or complex numbers with finite-dimensional matrices.

// The converse does not hold in general: a traceless matrix is not necessarily a commutator, though in the space of $n \\times n$ matrices over a field, every traceless matrix can in fact be written as a commutator — a result that requires proof beyond the trace identity itself.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Trace Identities`,
//     content: `Several identities involving the trace appear frequently enough to be worth collecting.

// If $S$ is [symmetric](!/linear-algebra/matrix/types) and $K$ is [skew-symmetric](!/linear-algebra/matrix/types), then $\\text{tr}(SK) = 0$. The proof: $\\text{tr}(SK) = \\text{tr}((SK)^T) = \\text{tr}(K^T S^T) = \\text{tr}(-KS) = -\\text{tr}(KS) = -\\text{tr}(SK)$, where the last step uses the cyclic property. The only number equal to its own negative is zero.

// The trace can be written as a sum of quadratic forms against the standard basis: $\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{e}_i^T A \\mathbf{e}_i$. Each term $\\mathbf{e}_i^T A \\mathbf{e}_i = a_{ii}$ extracts one diagonal entry. This formula generalizes: for any [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$,

// $$\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{q}_i^T A \\mathbf{q}_i$$

// The result is independent of which orthonormal basis is used — another manifestation of the trace's invariance under orthogonal change of coordinates.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Trace in Differentiation`,
//     content: `Many objective functions in optimization and statistics are expressed as traces of matrix products, and computing their gradients requires differentiating with respect to a matrix variable.

// The simplest case is the linear function $f(X) = \\text{tr}(AX)$, where $A$ is a fixed matrix and $X$ is the variable. The derivative with respect to $X$ is

// $$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A^T$$

// For the quadratic form $f(X) = \\text{tr}(X^T A X)$, the derivative is

// $$\\frac{\\partial}{\\partial X} \\text{tr}(X^T A X) = (A + A^T)X$$

// When $A$ is symmetric, this simplifies to $2AX$.

// These formulas are the matrix analogues of the scalar rules $\\frac{d}{dx}(ax) = a$ and $\\frac{d}{dx}(ax^2) = 2ax$. They appear in deriving the normal equations for [least squares](!/linear-algebra/orthogonality/least-squares), in the gradient descent updates for matrix factorization problems, and in the analysis of covariance estimators. The trace's linearity and cyclic property make these derivatives clean and systematic — full matrix calculus extends these patterns to products of arbitrary length and composition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Trace Properties at a Glance`,
//     content: `The properties developed across the preceding sections can be collected for quick reference. Each row pairs the defining identity with the structural fact it carries — the trace owes its usefulness to this short list of algebraic guarantees.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }
  

// formulas-injected: v1 | 2026-06-16 | 11 callouts (obj1 trace_definition direct, obj2 trace_linearity + trace_of_transpose inline-promote, obj4 trace_cyclic_property direct, obj5 trace_sum_of_eigenvalues direct, obj6 trace_similarity_invariance direct, obj7 frobenius_inner_product + frobenius_norm direct, obj8 trace_of_commutator direct, obj9 trace_symmetric_skew_zero inline-promote + trace_orthonormal_basis direct)

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: the section's 3 × 3 matrix with diagonal 3, 5, 5,
// then a 2 × 2 pair whose products differ but share a diagonal sum. Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box with link,
// four passages and the definition demo frame with its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciDiagTable = ciTableOpen(['matrix (rows)', 'main diagonal', 'sum']) +
  ciRow(['(3, 1, 4), (1, 5, 9), (2, 6, 5)', '3, 5, 5', '13'], { color: '#2563EB', cols: [2] }) +
  ciRow(['(3, 0, 0), (7, 5, 0), (−8, 1, 5)', '3, 5, 5', '13'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['(1, 0, 0), (0, 1, 0), (0, 0, 1)', '1, 1, 1', '3'], { last: true }) +
  '</tbody></table>'
const ciSwapTable = ciTableOpen(['product', 'rows', 'diagonal sum']) +
  ciRow(['AB', '(2, 1), (4, 3)', '2 + 3 = 5']) +
  ciRow(['BA', '(3, 4), (1, 2)', '3 + 2 = 5'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `For an $n \\times n$ matrix $A$, the trace is the sum of the entries on the main diagonal:

@academic[formula_callout:trace_definition|Trace Definition|$$\\text{tr}(A) = \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\cdots + a_{nn}$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_definition]@

The trace is defined only for square matrices — a rectangular matrix has no trace.

For example, if $A = \\begin{pmatrix} 3 & 1 & 4 \\\\ 1 & 5 & 9 \\\\ 2 & 6 & 5 \\end{pmatrix}$, then $\\text{tr}(A) = 3 + 5 + 5 = 13$. The off-diagonal entries play no role.

The trace of the $n \\times n$ [identity matrix](!/linear-algebra/matrix/types) is $\\text{tr}(I_n) = n$, since there are $n$ ones on the diagonal. The trace of the zero matrix is $0$.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Trace Notation`,
    lead: `A three-letter operator that looks like a function and behaves like one, wrapped around a matrix and returning a scalar. The marks worth fixing are its competing spellings, the repeated subscript that picks out the diagonal, and the rearrangement rule that permits exactly one kind of reordering. All of them are catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `The bracket-and-subscript anatomy $[a_{ij}]$ and the transpose $A^{T}$ come from [matrix operation notation](!/linear-algebra/matrix/operations#notation); $\\det$ and its bars from [determinant notation](!/linear-algebra/determinants/properties#notation); $\\lambda$ from [eigenvalue notation](!/linear-algebra/eigen/characteristic-equation#notation); $\\Sigma$ and its running index from [sequence notation](!/algebra/sequences/arithmetic#notation).`,
    entries: [
      {
        id: 'tr-operator',
        tex: `$\\operatorname{tr}(A)$`,
        read: `the trace of A`,
        means: `An operator name, set upright like $\\det$ and $\\operatorname{rank}$ — the roman type is what marks it as a name rather than a product of three variables $t\\cdot r$. It consumes a matrix and returns a scalar, and it is defined **only for square matrices**, as **Definition** above states: a rectangular matrix has no diagonal to sum.`,
        alsoWritten: `Capitalised $\\operatorname{Tr}(A)$ throughout physics — in quantum mechanics the partial trace $\\operatorname{Tr}_B$ carries a subscript naming the subsystem traced out. German and older Russian texts write $\\operatorname{sp}(A)$ or $\\operatorname{Sp}(A)$, from **Spur**, the same word English borrowed as "trace". Brackets $\\operatorname{tr} A$ without parentheses are common once the argument is a single letter.`,
        confusedWith: `The [determinant](!/linear-algebra/determinants/properties#notation). Both wrap a square matrix and return one number, and both appear in the characteristic polynomial — but $\\operatorname{tr}$ is additive and not multiplicative while $\\det$ is multiplicative and not additive, the contrast **Linearity** below draws out. Neither has a bar notation in common with the other: $|A|$ always means the determinant.`,
      },
      {
        id: 'repeated-index',
        tex: `$\\operatorname{tr}(A) = \\sum_{i=1}^{n} a_{ii}$`,
        read: `sum of a-sub-i-i — the entries whose two indices agree`,
        means: `The repeated subscript is the whole definition: in $[a_{ij}]$ the first index is the row and the second the column, so forcing $i = j$ selects exactly the main diagonal. One running letter appears twice in a single symbol, which is a different job from the usual row-and-column pair of [matrix notation](!/linear-algebra/matrix/operations#notation).`,
        cases: `The same doubled-index device names diagonal entries wherever they matter — $a_{ii}$ for the diagonal of a product, $\\delta_{ij}$ for the identity's entries — and physics compresses the summation sign away entirely under the Einstein convention, where a twice-repeated index is summed by default and $a_{ii}$ alone means the trace.`,
        confusedWith: `$a_{i}$ or $a_{i1}$. A single subscript indexes a vector's component, not a matrix entry; the diagonal needs both slots filled with the same letter, and dropping one silently changes which object is being summed.`,
      },
      {
        id: 'cyclic-rule',
        tex: `$\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$`,
        read: `the trace is unchanged when the factors are rotated, not merely swapped`,
        means: `The permission this notation grants is narrower than it looks. Factors may be **rotated** — $\\operatorname{tr}(ABC) = \\operatorname{tr}(BCA) = \\operatorname{tr}(CAB)$ — because each rotation moves the front factor to the back. **The Cyclic Property** below works through why.`,
        cases: `The rule is what makes the trace blind to similarity: $\\operatorname{tr}(P^{-1}AP) = \\operatorname{tr}(APP^{-1}) = \\operatorname{tr}(A)$, one rotation and the change of basis cancels — which is why the trace can equal the sum of the [eigenvalues](!/linear-algebra/eigen/characteristic-equation#notation) at all, a basis-independent quantity read off a basis-dependent array.`,
        confusedWith: `Full commutativity. $\\operatorname{tr}(ABC) = \\operatorname{tr}(BAC)$ is **false** in general — that is a swap of two adjacent factors, not a rotation. The two look almost identical on the page, and the cyclic rule is routinely over-applied into the wrong one.`,
      },
      {
        id: 'frobenius-form',
        tex: `$\\langle A, B\\rangle_F = \\operatorname{tr}(A^{T}B)$`,
        read: `the Frobenius inner product of A and B`,
        means: `The trace borrows the [inner-product brackets](!/linear-algebra/orthogonality/inner-product#notation) and the subscript $F$ names which one: $\\operatorname{tr}(A^{T}B)$ multiplies the two matrices entry by entry and adds, exactly as if each were flattened into a vector of $n^2$ components — **Frobenius Inner Product** below.`,
        cases: `Its norm follows the same pattern one bar-count up, $\\|A\\|_F = \\sqrt{\\operatorname{tr}(A^{T}A)}$ — the [double-bar norm](!/linear-algebra/vectors/magnitude#notation) with a subscript, since a matrix here is being measured as a long vector rather than as a transformation.`,
        confusedWith: `The matrix product itself. $\\operatorname{tr}(A^{T}B)$ is a single number; $A^{T}B$ is a matrix — the trace is what collapses it, and dropping the operator turns a scalar quantity into an array without any visible error.`,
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
    title: `Linearity`,
    content: `The trace is [a linear function](https://linearalgebranotes.com/matrices/trace#rule-linear) from the space of $n \\times n$ matrices to the real numbers. It satisfies additivity:

@academic[formula_callout:Linearity
$$\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$$]@

and scalar homogeneity:

@academic[formula_callout:Linearity
$$\\text{tr}(cA) = c \\cdot \\text{tr}(A)$$]@

Combined, these give the linearity identity:

@academic[formula_callout:trace_linearity|Trace Linearity|$$\\text{tr}(cA + dB) = c \\cdot \\text{tr}(A) + d \\cdot \\text{tr}(B)$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_linearity]@

for any scalars $c, d$ and any $n \\times n$ matrices $A, B$. Both component properties follow immediately from the definition — the sum of the diagonals of $A + B$ is the sum of the individual diagonal sums, and scaling every entry by $c$ scales each diagonal entry by $c$.

The transpose does not affect the trace, since transposition does not move the diagonal entries:

@academic[formula_callout:trace_of_transpose|Trace of Transpose|$$\\text{tr}(A^T) = \\text{tr}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_of_transpose]@

It is worth contrasting the trace with the [determinant](!/linear-algebra/determinants). The determinant is multiplicative ($\\det(AB) = \\det(A)\\det(B)$) but not additive ($\\det(A + B) \\neq \\det(A) + \\det(B)$ in general). The trace is additive but not multiplicative — $\\text{tr}(AB)$ generally has no relation to $\\text{tr}(A) \\cdot \\text{tr}(B)$. Each captures different structural information about the matrix.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Trace of Special Matrices`,
    content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the trace is simply $d_1 + d_2 + \\cdots + d_n$ — the entire matrix reduces to its diagonal, and the trace reads off everything. A scalar matrix $cI$ has trace $cn$.

A [skew-symmetric](!/linear-algebra/matrix/types) matrix has all diagonal entries equal to zero (since $a_{ii} = -a_{ii}$ forces $a_{ii} = 0$), so $\\text{tr}(A) = 0$ for every real skew-symmetric matrix.

An [idempotent](!/linear-algebra/matrix/types) matrix — one satisfying $A^2 = A$ — has a striking property: $\\text{tr}(A) = \\text{rank}(A)$. The eigenvalues of an idempotent matrix are restricted to $0$ and $1$, the trace counts the number of eigenvalues equal to $1$, and this count equals the dimension of the column space.

A [nilpotent](!/linear-algebra/matrix/types) matrix has all eigenvalues equal to zero, so $\\text{tr}(A) = 0$. More generally, $\\text{tr}(A^k) = 0$ for every positive integer $k$, since the eigenvalues of $A^k$ are the $k$-th powers of the eigenvalues of $A$, and $0^k = 0$.

@academic[pitfall,aside:true,width:35%:Reading zero trace as singular
Taking $\\text{tr}(A) = 0$ to mean that $A$ is singular or nilpotent fails for $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$. Its trace is $1 + (-1) = 0$, yet $\\det(A) = -1$ and $A^2 = I$. A zero trace says only that the eigenvalues add up to $0$.
[Read more](!#pitfall-reading-zero-trace-as-singular)]@

Two of these classes land on the same number. Skew-symmetric and nilpotent matrices both have trace $0$, the first because its diagonal is forced to vanish entry by entry, the second because its eigenvalues are. In each case the zero is read off from a structural condition that the matrix already satisfies.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Cyclic Property`,
    content: `The most distinctive algebraic property of the trace is its invariance under cyclic permutations of a product. For any two matrices $A$ and $B$ where both products $AB$ and $BA$ are defined:

@academic[formula_callout:trace_cyclic_property|Trace Cyclic Property|$$\\text{tr}(AB) = \\text{tr}(BA)$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_cyclic_property]@

`,
    contentNote: `

Note that $AB$ and $BA$ need not even have the same dimensions — if $A$ is $m \\times n$ and $B$ is $n \\times m$, then $AB$ is $m \\times m$ and $BA$ is $n \\times n$. The traces of these differently-sized matrices are nevertheless equal.

[The proof is a direct computation](https://linearalgebranotes.com/matrices/trace#rule-cyclic). The $(i,i)$ entry of $AB$ is $\\sum_k a_{ik} b_{ki}$, so $\\text{tr}(AB) = \\sum_i \\sum_k a_{ik} b_{ki}$. The $(k,k)$ entry of $BA$ is $\\sum_i b_{ki} a_{ik}$, so $\\text{tr}(BA) = \\sum_k \\sum_i b_{ki} a_{ik}$. Both double sums range over the same index pairs and contain the same terms.`,
    afterProof: `For three matrices, [the cyclic property extends](https://linearalgebranotes.com/matrices/trace#rule-cyclic-three) to

@academic[formula_callout:The Cyclic Property
$$\\text{tr}(ABC) = \\text{tr}(BCA) = \\text{tr}(CAB)$$]@

Only cyclic reorderings are permitted. The rearrangement $\\text{tr}(ABC) = \\text{tr}(ACB)$ is false in general — swapping two adjacent factors is not a cyclic permutation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Trace and Eigenvalues`,
    content: `The trace of a matrix equals the sum of its [eigenvalues](!/linear-algebra/eigen), counted with algebraic multiplicity:

@academic[formula_callout:trace_sum_of_eigenvalues|Trace Sum of Eigenvalues|$$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_sum_of_eigenvalues]@

[This identity](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-trace-sum) connects a trivially computable quantity (add the diagonal entries) to [eigenvalue information that ordinarily requires solving](https://calculatematrix.com/matrix-calculators/eigenvalues#algorithm) a degree-$n$ polynomial.

[The proof comes from the characteristic polynomial](https://linearalgebranotes.com/eigen/characteristic-polynomial#rule-trace-coefficient) $p(\\lambda) = \\det(A - \\lambda I)$. Expanding this determinant produces a polynomial of degree $n$ whose leading term is $(-\\lambda)^n$ and whose $\\lambda^{n-1}$ coefficient is $(-1)^{n-1} \\text{tr}(A)$. By Vieta's formulas, the sum of the roots of $p$ equals $\\text{tr}(A)$.`,
    afterProof: `A companion identity links the determinant to the product of eigenvalues: $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. Together, the trace and the determinant capture the two simplest symmetric functions of the eigenvalue spectrum — their sum and their product.

@academic[pitfall,aside:true,width:35%:Taking diagonal entries as eigenvalues
Reading the eigenvalues of $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ off its diagonal gives $1$ and $1$. Only the sums agree: the eigenvalues are $3$ and $-1$, and $3 + (-1) = 2 = 1 + 1$.
[Read more](!#pitfall-taking-diagonal-entries-as-eigenvalues)]@

For a $3 \\times 3$ matrix with eigenvalues $2, -1, 4$, the trace is $5$ and the determinant is $-8$. Neither the trace nor the determinant individually determines the eigenvalues, but together they constrain them heavily. For a $2 \\times 2$ matrix, [the trace and determinant determine the eigenvalues completely](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-two-by-two) via the quadratic formula.

@academic[punchline:Adding the diagonal gives the sum of the eigenvalues without finding a single one of them.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Trace and Similarity`,
    content: `Two matrices $A$ and $B$ are similar if $B = P^{-1}AP$ for some invertible matrix $P$. Similar matrices represent the same [linear transformation](!/linear-algebra/transformations) in different coordinate systems — $P$ encodes the [change of basis](!/linear-algebra/transformations/basis-change).

[The trace is invariant under similarity](https://linearalgebranotes.com/maps/similar-matrices#rule-det-trace):

@academic[formula_callout:trace_similarity_invariance|Trace Similarity Invariance|$$\\text{tr}(P^{-1}AP) = \\text{tr}(A)$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_similarity_invariance]@

`,
    contentStep: `

This follows in one step from the cyclic property: $\\text{tr}(P^{-1}AP) = \\text{tr}(APP^{-1}) = \\text{tr}(A)$.

@academic[pitfall,aside:true,width:35%:Treating equal traces as similarity
Concluding that matrices with equal traces are similar fails for $\\text{diag}(1, 3)$ and $\\text{diag}(2, 2)$. Both have trace $4$, but their eigenvalues $1, 3$ and $2, 2$ differ, so they are not similar. Equal trace is necessary, not sufficient.
[Read more](!#pitfall-treating-equal-traces-as-similarity)]@

Invariance under similarity means the trace is a property of the transformation itself, not of any particular matrix representation. No matter which basis is chosen, the trace comes out the same. The eigenvalues share this invariance (similar matrices have the same eigenvalues), and indeed $\\text{tr}(A) = \\sum \\lambda_i$ is an eigenvalue identity, so trace invariance and eigenvalue invariance are two sides of the same coin.

The determinant is also a similarity invariant: $\\det(P^{-1}AP) = \\det(A)$. Together with the trace, it forms the beginning of a sequence of similarity invariants — the coefficients of the characteristic polynomial — that collectively determine the eigenvalue structure of the transformation.

@academic[punchline:The trace belongs to the linear map, not to its matrix: every choice of basis gives the same number.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Frobenius Inner Product`,
    content: `The trace provides [a natural inner product](https://linearalgebranotes.com/matrices/trace#rule-inner-product) on the space of $n \\times n$ matrices. For two matrices $A$ and $B$, the Frobenius inner product is

@academic[formula_callout:frobenius_inner_product|Frobenius Inner Product|$$\\langle A, B \\rangle_F = \\text{tr}(A^T B) = \\sum_{i=1}^{n} \\sum_{j=1}^{n} a_{ij} b_{ij}$$]@
@academic[formulas_link:/linear-algebra/formulas#frobenius_inner_product]@

This is the [dot product](!/linear-algebra/vectors/dot-product) of $A$ and $B$ viewed as vectors of $n^2$ entries. It is symmetric ($\\langle A, B \\rangle_F = \\langle B, A \\rangle_F$), linear in each argument, and positive definite ($\\langle A, A \\rangle_F > 0$ whenever $A \\neq O$).

The associated norm is [the Frobenius norm](https://calculatematrix.com/matrix-calculators/matrix-norm#algorithm):

@academic[formula_callout:frobenius_norm|Frobenius Norm|$$\\|A\\|_F = \\sqrt{\\text{tr}(A^T A)} = \\sqrt{\\sum_{i,j} a_{ij}^2}$$]@
@academic[formulas_link:/linear-algebra/formulas#frobenius_norm]@

This measures the &quot;total size&quot; of a matrix as the square root of the sum of squares of all entries — the matrix analogue of the Euclidean length of a vector.

The Frobenius inner product turns the space of $n \\times n$ matrices into an inner product space, bringing geometric concepts — angles, orthogonality, [projections](!/linear-algebra/orthogonality/projections), distances — to bear on matrices themselves, not just on the vectors they act upon.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Trace of Commutators`,
    content: `The commutator of two $n \\times n$ matrices is the matrix

@academic[formula_callout:Trace of Commutators
$$[A, B] = AB - BA$$]@

The commutator measures how far $A$ and $B$ are from commuting — it is zero if and only if $AB = BA$.

Regardless of what $A$ and $B$ are, the commutator always has trace zero:

@academic[formula_callout:trace_of_commutator|Trace of Commutator|$$\\text{tr}(AB - BA) = 0$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_of_commutator]@


The cancellation follows from the cyclic property: $\\text{tr}(AB - BA) = \\text{tr}(AB) - \\text{tr}(BA) = 0$. This means the identity matrix $I$ can never be a commutator, since $\\text{tr}(I) = n \\neq 0$. In particular, there exist no $n \\times n$ matrices $A, B$ satisfying $AB - BA = I$ when working over the real or complex numbers with finite-dimensional matrices.

The converse also holds, though it is harder: in the space of $n \\times n$ matrices over a field, every traceless matrix can in fact be written as a commutator — a result that requires proof beyond the trace identity itself.

@academic[punchline:The commutators are exactly the matrices with trace zero, so the identity can never be one.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Trace Identities`,
    content: `Several identities involving the trace appear frequently enough to be worth collecting.

If $S$ is [symmetric](!/linear-algebra/matrix/types) and $K$ is [skew-symmetric](!/linear-algebra/matrix/types), then their product has trace zero:

@academic[formula_callout:trace_symmetric_skew_zero|Trace Symmetric Skew Zero|$$S = S^T,\\ K = -K^T \\implies \\text{tr}(SK) = 0$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_symmetric_skew_product]@

The proof: $\\text{tr}(SK) = \\text{tr}((SK)^T) = \\text{tr}(K^T S^T) = \\text{tr}(-KS) = -\\text{tr}(KS) = -\\text{tr}(SK)$, where the last step uses the cyclic property. The only number equal to its own negative is zero.`,
    afterProof: `The trace can be written as a sum of quadratic forms against the standard basis: $\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{e}_i^T A \\mathbf{e}_i$. Each term $\\mathbf{e}_i^T A \\mathbf{e}_i = a_{ii}$ extracts one diagonal entry. This formula generalizes to any [orthonormal](!/linear-algebra/orthogonality/orthogonal-sets) basis $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_n\\}$:

@academic[formula_callout:trace_orthonormal_basis|Trace Orthonormal Basis|$$\\text{tr}(A) = \\sum_{i=1}^{n} \\mathbf{q}_i^T A \\mathbf{q}_i$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_orthonormal_basis]@

The result is independent of which orthonormal basis is used — another manifestation of the trace's invariance under orthogonal change of coordinates.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Trace in Differentiation`,
    content: `Many objective functions in optimization and statistics are expressed as traces of matrix products, and computing their gradients requires differentiating with respect to a matrix variable.

The simplest case is the linear function $f(X) = \\text{tr}(AX)$, where $A$ is a fixed matrix and $X$ is the variable. The derivative with respect to $X$ is

@academic[formula_callout:Trace in Differentiation
$$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A^T$$]@

For the quadratic form $f(X) = \\text{tr}(X^T A X)$, the derivative is

@academic[formula_callout:Trace in Differentiation
$$\\frac{\\partial}{\\partial X} \\text{tr}(X^T A X) = (A + A^T)X$$]@

When $A$ is symmetric, this simplifies to $2AX$.

@academic[pitfall,aside:true,width:35%:Forgetting the transpose in the gradient
Writing $\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A$ puts entries in the wrong place. With $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $\\text{tr}(AX) = x_{11} + 2x_{21} + 3x_{12} + 4x_{22}$, so the derivative in $x_{12}$ is $3$, the $(1,2)$ entry of $A^T$, not of $A$.
[Read more](!#pitfall-forgetting-the-transpose-in-the-gradient)]@

These formulas are the matrix analogues of the scalar rules $\\frac{d}{dx}(ax) = a$ and $\\frac{d}{dx}(ax^2) = 2ax$. They appear in deriving the normal equations for [least squares](!/linear-algebra/orthogonality/least-squares), in the gradient descent updates for matrix factorization problems, and in the analysis of covariance estimators. The trace's linearity and cyclic property make these derivatives clean and systematic — full matrix calculus extends these patterns to products of arbitrary length and composition.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Trace Properties at a Glance`,
    content: `The properties developed across the preceding sections can be collected for quick reference. Each row pairs the defining identity with the structural fact it carries — the trace owes its usefulness to this short list of algebraic guarantees.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Six mistakes account for many wrong answers about the trace. Four are marked with a box where they happen in the sections above. The other two, multiplying traces and swapping factors inside a trace, are flagged in the text of the linearity and cyclic property sections. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip carries over a property that the trace does not have. $\\text{tr}(AB) \\neq \\text{tr}(A)\\,\\text{tr}(B)$ in general; a zero trace says nothing about singularity; the trace allows only cyclic reorderings; the diagonal entries add up to the same sum as the eigenvalues without being the eigenvalues; equal traces do not make matrices similar; and the derivative of $\\text{tr}(AX)$ with respect to $X$ is $A^T$. Comparing determinants, writing the factors around a circle, or expanding a $2 \\times 2$ case catches each slip.`,
    link: ``,
  },
}

const introContent = {
     id: "intro",
  title: `The Simplest Matrix Invariant`,
  content: `The trace of a square matrix is the sum of its diagonal entries — an operation so simple it barely seems worth naming. Yet this single number equals the sum of the eigenvalues, remains unchanged under similarity transformations, and turns up in inner products, commutator identities, and optimization gradients. Its simplicity is precisely what makes it powerful.

For step-by-step results on your own numbers, use the [matrix trace](https://calculatematrix.com/matrix-calculators/matrix-trace) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the trace of
// a product (Common Pitfalls), zero trace read as singular (pitfall box in
// section 3), AB - BA = I (fact box and paragraph in section 8) and the
// transpose in the gradient of tr(AX) (pitfall box in section 10); no
// heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Is $\\operatorname{tr}(ABC)$ the same as $\\operatorname{tr}(BAC)$?",
    answer: "No, and this is the most over-applied rule on the topic. The cyclic property permits rotation only, moving the front factor to the back: $\\operatorname{tr}(ABC) = \\operatorname{tr}(BCA) = \\operatorname{tr}(CAB)$. Swapping two adjacent factors, as $BAC$ does, is a different move and generally changes the value. The two forms look almost identical written down.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $\\operatorname{tr}(A^{T}B)$ a number or a matrix?",
    answer: "A number. The product $A^{T}B$ is itself a matrix, and the trace is exactly what collapses it to a single scalar by summing the diagonal. Dropping the operator turns a scalar quantity into an array with nothing visibly wrong on the page, which makes it an easy error to carry through a derivation unnoticed.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why is $\\operatorname{tr}$ set in upright type rather than italics?",
    answer: "The roman type marks it as an operator name rather than a product of two variables $t$ and $r$, the same convention that sets $\\det$ and $\\operatorname{rank}$ upright. Spellings vary by field: physics capitalises it as $\\operatorname{Tr}$, while German and older Russian texts write $\\operatorname{sp}$, from the word Spur.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is $\\operatorname{tr}(AB)$ equal to $\\operatorname{tr}(A)\\operatorname{tr}(B)$?",
    answer: "No. The trace is additive but not multiplicative; the product rule belongs to the determinant. With $A$ rows $(1, 2), (0, 1)$ and $B$ rows $(1, 0), (3, 1)$, both traces are $2$, yet $AB$ has rows $(7, 2), (3, 1)$ and trace $8$, not $4$. The diagonal of $AB$ uses the off-diagonal entries of $A$ and $B$, which their traces never see.",
    sectionId: "pitfalls"
  },
  obj5: {
    question: "Does a trace of zero mean the matrix is singular?",
    answer: "No. A zero trace says only that the eigenvalues add up to $0$. The matrix $\\text{diag}(1, -1)$ has trace $1 + (-1) = 0$, yet its determinant is $-1$ and it is its own inverse, since its square is $I$. Nilpotent and skew-symmetric matrices do have trace $0$, but the statement does not run backwards; singularity is tested with the determinant.",
    sectionId: "3"
  },
  obj6: {
    question: "Can $AB - BA$ equal the identity matrix?",
    answer: "Not for $n \\times n$ matrices over the real or complex numbers. The commutator always has trace $0$, because $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$, while $\\operatorname{tr}(I) = n$. In infinite dimensions it becomes possible: on polynomials, differentiation $D$ and multiplication by $x$, called $M$, satisfy $DM - MD = I$, since $(xf)' - xf' = f$. That is why quantum position and momentum cannot be finite matrices.",
    sectionId: "8"
  },
  obj7: {
    question: "Why is the derivative of $\\operatorname{tr}(AX)$ equal to $A^{T}$ rather than $A$?",
    answer: "Because $\\operatorname{tr}(AX) = \\sum_i \\sum_j a_{ij}x_{ji}$ pairs each $a_{ij}$ with the entry of $X$ in the transposed position. The derivative with respect to $x_{ji}$ is $a_{ij}$, so the gradient holds $a_{ij}$ at position $(j, i)$, which is $A^{T}$. With $A$ rows $(1, 2), (3, 4)$, the coefficient of $x_{12}$ is $3$. For a symmetric $A$ the two answers agree, so the slip often goes unnoticed.",
    sectionId: "10"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Trace of a Matrix",
    "description": "Learn the trace of a matrix — definition, cyclic property, connection to eigenvalues, similarity invariance, Frobenius inner product, commutator identities, and matrix differentiation.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix/trace",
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
      "name": "Trace of a Matrix"
    },
    "teaches": [
      "Definition of the trace as the sum of diagonal entries",
      "Linearity of the trace and contrast with the determinant",
      "The cyclic property and its consequences",
      "Trace as the sum of eigenvalues",
      "Similarity invariance of the trace",
      "The Frobenius inner product and trace in matrix calculus"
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
        "name": "Trace of a Matrix",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix/trace"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mgCyclicTrace = {
    kind: 'products', A: [[1, 2, 0], [0, 1, 3]], B: [[1, 0], [2, 1], [0, 1]],
    svgTitle: 'tr(AB) = tr(BA) even when AB and BA have different sizes',
    caption: 'different sizes, different entries, the same trace',
  };

  const conceptIntroFigures = {
    diagTable: ciDiagTable,
    swapTable: ciSwapTable,
  };

  const demoUnits = {
    definition: demoUnitFrame({
      svg: traceDiagrams.sweep,
      caption: 'Sweeping the main diagonal',
      text: 'Only the entries on the main diagonal are picked up; everything off it is passed over untouched. That is the entire definition, and it is why the trace is defined for square matrices alone &#8212; a non-square matrix has no full diagonal to sweep. Run the sweep on your own matrix on the',
      href: '/linear-algebra/visual-tools/matrix-trace',
      linkText: 'trace visualizer',
    }),
    cyclicTrace: demoUnitFrame({
      svg: renderMatrixGridV3(mgCyclicTrace),
      caption: 'Two products, one trace',
      text: 'A is 2 &#215; 3 and B is 3 &#215; 2, so both products exist &#8212; but AB is a 2 &#215; 2 matrix and BA is a 3 &#215; 3 matrix, with nothing in common entry by entry. Add up each diagonal anyway: 5 + 4 = 9 and 1 + 5 + 3 = 9. Both sums are the same double sum of a<sub>ij</sub>b<sub>ji</sub>, taken in a different order, which is why the trace cannot tell the two products apart.',
    }),
  };

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-traces', name: `Multiplying traces`, errorAt: 1,
        what: `The trace of a product is computed as the product of the traces, the way the determinant of a product is.`,
        wrong: [`With $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}$,`, `$$\\text{tr}(AB) = \\text{tr}(A) \\cdot \\text{tr}(B) = 2 \\cdot 2 = 4$$`],
        right: [`With $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 0 \\\\ 3 & 1 \\end{pmatrix}$,`, `Multiply first, then add the diagonal.`, `$$AB = \\begin{pmatrix} 7 & 2 \\\\ 3 & 1 \\end{pmatrix},$$
$$\\text{tr}(AB) = 7 + 1 = 8$$`],
        why: `$\\det(AB) = \\det(A)\\det(B)$ holds, and the trace and the determinant are learned side by side as the two numbers attached to a square matrix.`,
        check: `The diagonal entries of $AB$ use the off-diagonal entries of $A$ and $B$, which $\\text{tr}(A)$ and $\\text{tr}(B)$ never see. With $A = B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, both traces are $0$, yet $AB = I$ has trace $2$.` },
      { id: 'reading-zero-trace-as-singular', name: `Reading zero trace as singular`, errorAt: 0,
        what: `A matrix with trace $0$ is taken to be singular or nilpotent. The statements of the special-matrices section are read backwards, or the trace is confused with the determinant.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ has $\\text{tr}(A) = 1 + (-1) = 0$, so $A$ is singular, and some power of $A$ is the zero matrix.`],
        right: [`$\\det(A) = (1)(-1) - 0 = -1 \\neq 0$, so $A$ is invertible; in fact $A^{-1} = A$. Its square is $A^2 = I$, so no power of $A$ is zero. The eigenvalues are $1$ and $-1$, and the only thing the zero trace records is that they add up to $0$.`],
        why: `A nilpotent matrix does have trace $0$, and a single zero number is how singularity is usually detected, through the determinant.`,
        check: `Compute the determinant to test singularity. For nilpotence of a $2 \\times 2$ matrix, compute $A^2$, which must be the zero matrix.` },
      { id: 'swapping-factors-inside-a-trace', name: `Swapping factors inside a trace`, errorAt: 1,
        what: `The cyclic property is applied as if the trace let the factors of a product be reordered in any way.`,
        wrong: [`With $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ and $C = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$,`, `$\\text{tr}(ACB) = \\text{tr}(ABC)$.`],
        right: [`With $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ and $C = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$,`, `Compute both.`, `$$ABC = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix},$$
$$ACB = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$$`, `So $\\text{tr}(ABC) = 1$ and $\\text{tr}(ACB) = 0$. The rotations do agree: $BCA = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ and $CAB = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$ both have trace $1$.`],
        why: `With two factors, $\\text{tr}(AB) = \\text{tr}(BA)$, and every reordering of two factors is a rotation. The rule looks like commutativity and is carried over to three factors.`,
        check: `Write the factors around a circle. A permitted reordering reads the same circle from a different starting point; $ACB$ reads $ABC$ in the opposite direction.` },
      { id: 'taking-diagonal-entries-as-eigenvalues', name: `Taking diagonal entries as eigenvalues`, errorAt: 0,
        what: `Because the trace is both the sum of the diagonal entries and the sum of the eigenvalues, the diagonal entries are taken to be the eigenvalues.`,
        wrong: [`$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ has diagonal entries $1$ and $1$, so its eigenvalues are $1$ and $1$.`],
        right: [`Solve the characteristic equation.`, `$$\\det(A - \\lambda I) = (1 - \\lambda)^2 - 4 = 0$$`, `$$\\implies \\lambda = 3 \\text{ or } \\lambda = -1$$`, `The sums agree, $3 + (-1) = 2 = 1 + 1$, but the individual values do not.`],
        why: `For diagonal and triangular matrices the diagonal entries really are the eigenvalues, and the trace identity looks like the same statement for every matrix.`,
        check: `The product of the eigenvalues must equal the determinant. Here $\\det(A) = 1 - 4 = -3$, which matches $3 \\cdot (-1)$ but not $1 \\cdot 1$.` },
      { id: 'treating-equal-traces-as-similarity', name: `Treating equal traces as similarity`, errorAt: 0,
        what: `Two matrices with the same trace are declared similar, by reading the similarity invariance of the trace in reverse.`,
        wrong: [`$\\text{diag}(1, 3)$ and $\\text{diag}(2, 2)$ both have trace $4$, so they are similar.`],
        right: [`$\\text{diag}(2, 2) = 2I$, and $P^{-1}(2I)P = 2I$ for every invertible $P$, so $2I$ is similar only to itself. It is not similar to $\\text{diag}(1, 3)$; their eigenvalues $2, 2$ and $1, 3$ differ.`],
        why: `The invariance statement says that similar matrices have equal traces. The reverse direction sounds equally natural but does not follow.`,
        check: `Compare other similarity invariants. Here the determinants are $3$ and $4$, so the matrices cannot be similar. Even equal trace and equal determinant are not enough: $I$ and $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ share trace $2$ and determinant $1$, and are not similar.` },
      { id: 'forgetting-the-transpose-in-the-gradient', name: `Forgetting the transpose in the gradient`, errorAt: 0,
        what: `The derivative of $\\text{tr}(AX)$ with respect to $X$ is taken to be $A$, by direct analogy with $\\frac{d}{dx}(ax) = a$.`,
        wrong: [`$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = A$.`],
        right: [`$\\text{tr}(AX) = \\sum_{i} \\sum_{j} a_{ij} x_{ji}$, so the derivative with respect to $x_{ji}$ is $a_{ij}$. The entry in position $(j, i)$ of the gradient is $a_{ij}$, which makes the gradient $A^T$. With $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$,
$$\\text{tr}(AX)$$
$$= x_{11} + 2x_{21} + 3x_{12} + 4x_{22},$$
$$\\frac{\\partial}{\\partial X} \\text{tr}(AX) = \\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$$
$$= A^T$$`],
        why: `The scalar rule has no transpose to forget, and for a symmetric $A$ the two answers coincide, so the slip often goes unnoticed.`,
        check: `Expand $\\text{tr}(AX)$ for a $2 \\times 2$ case and place the coefficient of each $x_{ij}$ in position $(i, j)$ of the gradient.` },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the cyclic property" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\text{tr}(AB) = \\text{tr}(BA)$' },
    steps: [
      { math: '$\\sum_k a_{ik} b_{ki}$', tag: 'entry', why: 'The $(i,i)$ entry of $AB$' },
      { math: '$\\text{tr}(AB) = \\sum_i \\sum_k a_{ik} b_{ki}$', tag: 'add', why: 'Add the diagonal entries of $AB$' },
      { math: '$\\sum_i b_{ki} a_{ik}$', tag: 'entry', why: 'The $(k,k)$ entry of $BA$' },
      { math: '$\\text{tr}(BA) = \\sum_k \\sum_i b_{ki} a_{ik}$', tag: 'key step', key: true, why: 'Add the diagonal entries of $BA$: the same index pairs as in $\\text{tr}(AB)$' },
    ],
    conclusion: { text: '$\\text{tr}(AB) = \\text{tr}(BA)$', say: 'Both double sums range over the same index pairs and contain the same terms.' },
  };

  // ProofSteps 2026-11-08: "Trace as the sum of the eigenvalues" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$' },
    steps: [
      { action: 'Start from the characteristic polynomial', math: '$p(\\lambda) = \\det(A - \\lambda I)$', why: 'Expanding this determinant produces a polynomial of degree $n$.' },
      { action: 'Read off the top two coefficients', math: '$p(\\lambda) = (-\\lambda)^n + (-1)^{n-1} \\text{tr}(A)\\,\\lambda^{n-1} + \\cdots$', why: 'The leading term is $(-\\lambda)^n$ and the $\\lambda^{n-1}$ coefficient is $(-1)^{n-1} \\text{tr}(A)$.' },
      { action: "Apply Vieta's formulas", math: '$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\text{tr}(A)$', why: 'The sum of the roots of $p$ equals $\\text{tr}(A)$.' },
    ],
    conclusion: { text: '$\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$', say: 'The eigenvalues are counted with algebraic multiplicity.' },
  };

  // ProofSteps 2026-11-08: "Trace of a symmetric times a skew-symmetric matrix" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$S = S^T,\\ K = -K^T \\implies \\text{tr}(SK) = 0$' },
    steps: [
      { math: '$\\text{tr}(SK) = \\text{tr}((SK)^T)$', tag: 'transpose', why: 'Transposing does not change the trace' },
      { math: '$= \\text{tr}(K^T S^T)$', tag: 'reverse', why: 'The transpose of a product reverses the order' },
      { math: '$= \\text{tr}(-KS)$', tag: 'substitute', why: '$S^T = S$ and $K^T = -K$' },
      { math: '$= -\\text{tr}(KS)$', tag: 'linearity', why: 'The minus sign comes out of the trace' },
      { math: '$= -\\text{tr}(SK)$', tag: 'key step', key: true, why: 'The cyclic property' },
    ],
    conclusion: { text: '$\\text{tr}(SK) = 0$', say: 'The only number equal to its own negative is zero.' },
  };

   return {
  props: {
    pageFactData,
    pageFacts,
    pageRules,
    pageTheorems,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj3Table,
    traceProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Trace of a Matrix: Properties & Identities | Learn Math Class",
      description: "Learn the trace of a matrix — definition, cyclic property, connection to eigenvalues, similarity invariance, Frobenius inner product, commutator identities, and matrix differentiation.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix/trace",
      name: "Trace of a Matrix"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps }
const FACT_COMPONENTS = {}

export default function MatrixTracePage({ pageFacts, pageFactData, pageRules, pageTheorems, proofStepsData3, proofStepsData2, proofStepsData, pitfallData,seoData, sectionsContent, introContent, obj2Table, obj3Table, traceProperties, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A square matrix has one special line of entries: the main diagonal, running from top left to bottom right.`,
        content: [
          `The entry $a_{ii}$ on that diagonal is where row $i$ meets column $i$ — the part of the matrix that sends each coordinate back to itself. Adding those entries gives a single number.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For the matrix with rows (3, 1, 4), (1, 5, 9), (2, 6, 5), the diagonal is 3, 5, 5 and its sum is 13.`,
        content: [
          `The off-diagonal entries can be anything: a second matrix with the same diagonal and different entries elsewhere gives the same sum.`,
          ciTable('diagTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `The sum earns a name because it survives where the matrix itself does not.`,
        content: [
          `Take $A$ with rows $(1, 2), (3, 4)$ and $B$ with rows $(0, 1), (1, 0)$. The products $AB$ and $BA$ are different matrices, yet their diagonal sums are equal. Facts like this — and the link to eigenvalues — make the diagonal sum one of the few numbers that describe a matrix rather than one particular way of writing it.`,
          ciTable('swapTable'),
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [trace](!/linear-algebra/definitions#trace) of a square matrix $A$, written $\\text{tr}(A)$, is the sum of the entries on its main diagonal.`,
        formula: [
          `For an $n \\times n$ matrix $A$, the trace is the sum of the entries on the main diagonal:`,
          `@academic[formula_callout:trace_definition|Trace Definition|$$\\text{tr}(A) = \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\cdots + a_{nn}$$]@
@academic[formulas_link:/linear-algebra/formulas#trace_definition]@`,
        ],
        footer: `So the trace of the first matrix above is $3 + 5 + 5 = 13$.`,
      },
      {
        id: 'kind',
        lead: `The trace is a single number, and only square matrices have one.`,
        content: [
          `@academic[fact,id:trace-square-only:Trace is defined only for square matrices
A $2 \\times 3$ matrix still has entries $a_{11}$ and $a_{22}$, but their sum means nothing. The trace is kept for square matrices because there it equals the sum of the eigenvalues and does not change under a change of basis.
---
builton: Trace | /linear-algebra/definitions#trace
builton: Main diagonal | /linear-algebra/definitions#main_diagonal
summary: A rectangular matrix has diagonal entries, but their sum means nothing.]@`,
          `For example, if $A = \\begin{pmatrix} 3 & 1 & 4 \\\\ 1 & 5 & 9 \\\\ 2 & 6 & 5 \\end{pmatrix}$, then $\\text{tr}(A) = 3 + 5 + 5 = 13$. [The off-diagonal entries play no role](https://calculatematrix.com/matrix-calculators/matrix-trace#example).`,
          `The trace of the $n \\times n$ [identity matrix](!/linear-algebra/matrix/types) is $\\text{tr}(I_n) = n$, since there are $n$ ones on the diagonal. The trace of the zero matrix is $0$.`,
          <div key={'unit-definition'} dangerouslySetInnerHTML={{ __html: demoUnits.definition }} />,
          `Everything that follows — linearity, the cyclic property, the link to eigenvalues — is a consequence of the trace being this simple a sum.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What the trace keeps is very little: many different matrices share one.`,
        content: `The first two matrices in the table have trace $13$ and almost nothing else in common, and every matrix with zeros on the diagonal has trace $0$. The trace cannot tell matrices apart; its value lies in what it keeps when matrices are multiplied or rewritten, as the sections on the [cyclic property](!/linear-algebra/matrix/trace#4) and [trace and eigenvalues](!/linear-algebra/matrix/trace#5) show.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers trace notation, linearity, the trace of special matrices, the cyclic property, the links to eigenvalues and similarity, and the Frobenius inner product.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          `@fact[trace-counts-what-stayed-in-place,layout:compact]@`,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the trace of a matrix](!/linear-algebra/matrix/methods/trace) →@`,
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
            current={'/linear-algebra/matrix/trace'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-trace-linearity-matrix'}
            id="trace-linearity-matrix"
            title="Linearity"
            source="/linear-algebra/matrix/trace"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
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
            key={'feature-matrix-trace-trace-special-matrices-matrix'}
            id="trace-trace-special-matrices-matrix"
            title="Trace of Special Matrices"
            source="/linear-algebra/matrix/trace"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-trace-of-product'} id="trace-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentNote,
          <DiagramFrame
            key={'proof-steps-trace-cyclic-property-proof'}
            id="trace-cyclic-property-proof"
            title="Proving the cyclic property"
            source="/linear-algebra/matrix/trace"
            related={false}
            before={"The direct computation above, one line at a time for each of the two traces."}
            after={"Nothing about $AB$ and $BA$ as matrices is needed; the proof only reorders one finite double sum."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
          <div key={'unit-cyclicTrace'} dangerouslySetInnerHTML={{ __html: demoUnits.cyclicTrace }} />,
          `The same numbers are being added in both traces; only the grouping into diagonal entries differs.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'proof-steps-trace-sum-of-eigenvalues-steps'}
            id="trace-sum-of-eigenvalues-steps"
            title="Trace as the sum of the eigenvalues"
            source="/linear-algebra/matrix/trace"
            related={false}
            before={"The proof above in three steps; use Next and Back to move through them."}
            after={"The trace sits in the $\\lambda^{n-1}$ coefficient of $\\det(A - \\lambda I)$, and Vieta's formulas turn that coefficient into the sum of the roots."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-similar-matrices-same-trace'} id="similar-matrices-same-trace" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentStep,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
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
            key={'proof-steps-trace-symmetric-skew-product-proof'}
            id="trace-symmetric-skew-product-proof"
            title="Trace of a symmetric times a skew-symmetric matrix"
            source="/linear-algebra/matrix/trace"
            related={false}
            before={"The chain above, one equality per line with the rule each one uses."}
            after={"The chain comes back to $\\text{tr}(SK)$ with a minus sign, and the cyclic property in the last line is what closes the loop."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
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
          <DiagramFrame
            key={'obj11-diagram'}
            id="trace-properties"
            title="Trace properties at a glance"
            source="/linear-algebra/matrix/trace"
          >
            <PropertyLawCard data={traceProperties} theme="navy" />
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
            id="trace-pitfalls"
            title="Common pitfalls with the trace"
            source="/linear-algebra/matrix/trace"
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
        title:`Matrix Trace FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trace of a Matrix</h1>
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