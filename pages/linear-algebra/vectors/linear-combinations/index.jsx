// // tables-optimized: v4 | 2026-05-22 | 2 tables (obj5 comparison, obj8 summary capstone)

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
// const keyWords = [
//   "linear combination",
//   "linear combination of vectors",
//   "span of vectors",
//   "spanning set",
//   "vector span",
//   "linear combination formula",
//   "linear combination definition",
//   "trivial combination",
//   "non-trivial combination",
//   "span linear algebra",
//   "spanning vectors",
//   "linear combination examples",
//   "coefficient vector",
//   "linear independence preview"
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

// // obj5 — comparison: trivial vs non-trivial combinations and what each reveals
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Combination</th>
//       <th style="${tableHeaders.comparison}">Coefficient pattern</th>
//       <th style="${tableHeaders.comparison}">What it produces</th>
//       <th style="${tableHeaders.comparison}">What it tells you about the vectors</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trivial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every c<sub>i</sub> = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always the zero vector <b>0</b>, regardless of the <b>v</b><sub>i</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nothing &mdash; it exists for every set and reveals no structure</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Non-trivial</td>
//       <td style="padding: 12px 15px; color: #34495e;">at least one c<sub>i</sub> ≠ 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">depends on the vectors and the specific coefficients chosen</td>
//       <td style="padding: 12px 15px; color: #34495e;">if a non-trivial combination produces <b>0</b>, the vectors are linearly <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">dependent</a> &mdash; at least one is a combination of the others</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — summary capstone: every earlier operation written as a linear combination
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Written as a linear combination</th>
//       <th style="${tableHeaders.summary}">Coefficient pattern</th>
//       <th style="${tableHeaders.summary} text-align: center;"># vectors k</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/basic-operations" style="${linkStyle}">Scalar multiplication</a> c<b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single coefficient c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector addition <b>u</b> + <b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1·<b>u</b> + 1·<b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both coefficients equal to 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vector subtraction <b>u</b> − <b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1·<b>u</b> + (−1)·<b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficients 1 and −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trivial combination</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0·<b>v</b>₁ + 0·<b>v</b>₂ + ⋯ + 0·<b>v</b>ₖ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every coefficient zero &mdash; always produces <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">any</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General linear combination</td>
//       <td style="padding: 12px 15px; color: #34495e;">c₁<b>v</b>₁ + c₂<b>v</b>₂ + ⋯ + cₖ<b>v</b>ₖ</td>
//       <td style="padding: 12px 15px; color: #34495e;">arbitrary scalars c₁, …, cₖ</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">any</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ and scalars $c_1, c_2, \\ldots, c_k$ in $\\mathbb{R}$, the expression

// // $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$

// // is a linear combination of those vectors. The scalars $c_i$ are called the coefficients or weights of the combination. Each term $c_i\\mathbf{v}_i$ is a [scaled](!/linear-algebra/vectors/basic-operations) copy of $\\mathbf{v}_i$, and the full expression adds all the scaled copies together.

// // The definition imposes no restrictions on the coefficients — they can be positive, negative, or zero. Setting all coefficients to $1$ reduces the linear combination to ordinary vector addition. Using a single vector with one coefficient gives scalar multiplication. Setting all coefficients to zero produces the zero vector. These familiar operations are not separate concepts; they are boundary cases of the same construction.

// // A linear combination always produces a vector in the same $\\mathbb{R}^n$ as the inputs. Both scalar multiplication and addition preserve the dimension, so no matter how many vectors are combined or what coefficients are chosen, the result remains in the original space.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Geometric Interpretation`,
// //     content: `The geometric meaning of a linear combination depends on how many vectors are involved and how they relate to one another.

// // A single nonzero vector $\\mathbf{v}$ generates all its scalar multiples: $c\\mathbf{v}$ for every real number $c$. These fill a line through the origin in the direction of $\\mathbf{v}$. Moving $c$ from $-\\infty$ to $\\infty$ sweeps the entire line, passing through the origin at $c = 0$.

// // Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ that are not [parallel](!/linear-algebra/vectors/properties) generate all combinations $c_1\\mathbf{u} + c_2\\mathbf{v}$. Varying both coefficients independently fills a plane through the origin — the plane that contains both $\\mathbf{u}$ and $\\mathbf{v}$. In $\\mathbb{R}^2$, two non-parallel vectors already span the entire space. In $\\mathbb{R}^3$, they span a flat sheet passing through the origin, leaving one dimension unreached.

// // Three vectors in $\\mathbb{R}^3$ that do not all lie in the same plane span the full space: every point in $\\mathbb{R}^3$ is reachable as $c_1\\mathbf{u} + c_2\\mathbf{v} + c_3\\mathbf{w}$ for some choice of coefficients. If the three vectors are coplanar, however, the third contributes nothing new — the span remains a plane rather than expanding to fill three dimensions.

// // The coefficients act as continuous dials. Adjusting one coefficient while holding the others fixed slides the result along the direction of the corresponding vector. Adjusting all of them simultaneously moves the result anywhere within the span.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Span`,
// //     content: `The span of a set of vectors is the collection of every vector that can be formed as a linear combination of the set. For vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$:

// // $$\\text{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{R}\\}$$

// // The span is a subset of $\\mathbb{R}^n$ that contains all vectors reachable through linear combinations — and no others. It always contains the zero vector, since setting every coefficient to zero produces $\\mathbf{0}$.

// // The geometric shape of the span reflects the structure of the input vectors. A single nonzero vector spans a line. Two non-parallel vectors span a plane. In general, the span of $k$ vectors that are "sufficiently independent" is a $k$-dimensional flat subspace passing through the origin. What "sufficiently independent" means precisely is the subject of linear independence, but the intuition is clear: each new vector expands the span by one dimension only if it points in a direction not already covered.

// // The span of the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ is all of $\\mathbb{R}^n$, since any vector $(v_1, v_2, \\ldots, v_n)$ equals $v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$. The span of a proper subset of the standard basis is a coordinate subspace — a lower-dimensional slice of $\\mathbb{R}^n$ aligned with the coordinate axes.

// // The formal theory of span, including its relationship to [subspaces](!/linear-algebra/vector-spaces/subspaces), is developed in the [vector spaces](!/linear-algebra/vector-spaces/span) section.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Spanning Sets`,
// //     content: `A set of vectors spans a space if every vector in that space belongs to the span of the set. Equivalently, the set spans $\\mathbb{R}^n$ if for every vector $\\mathbf{b}$ in $\\mathbb{R}^n$, there exist coefficients $c_1, c_2, \\ldots, c_k$ such that $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$.

// // The standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with exactly $n$ vectors and no redundancy. But spanning sets need not be this efficient. The set $\\{(1, 0),\\ (0, 1),\\ (1, 1)\\}$ also spans $\\mathbb{R}^2$, because any vector $(a, b)$ can be written as $a(1, 0) + b(0, 1) + 0(1, 1)$. The third vector is unnecessary — it is already a linear combination of the first two — yet its presence does not prevent the set from spanning. A spanning set with redundant vectors is larger than it needs to be but still reaches every point in the space.

// // The question of which vectors in a spanning set are genuinely needed and which are superfluous is answered by the concept of linear independence. A spanning set with no redundancy is called a basis — the smallest possible spanning set for a given space. Both ideas are formalized in the [vector spaces](!/linear-algebra/vector-spaces) section.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Trivial and Non-Trivial Combinations`,
// //     content: `Among all possible linear combinations of a set of vectors, one always exists regardless of the vectors involved: the trivial combination. Setting every coefficient to zero gives:

// // $$0\\mathbf{v}_1 + 0\\mathbf{v}_2 + \\cdots + 0\\mathbf{v}_k = \\mathbf{0}$$

// // This produces the zero vector for any choice of $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$. It is called trivial because it carries no information about the vectors themselves — it works automatically, without engaging with the actual components.

// // A non-trivial combination is one in which at least one coefficient is nonzero. The distinction between trivial and non-trivial combinations is the key to defining linear independence. A set of vectors is linearly independent if the only combination that produces $\\mathbf{0}$ is the trivial one — there is no way to combine the vectors with nonzero coefficients and arrive back at the origin. If a non-trivial combination does produce $\\mathbf{0}$, then at least one vector in the set can be written as a linear combination of the others, revealing redundancy.

// // This characterization is developed formally in the [linear independence](!/linear-algebra/vector-spaces/linear-independence) section, but the computational meaning is accessible now: if the equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ has only the solution $c_1 = c_2 = \\cdots = c_k = 0$, the vectors are independent. If it has other solutions, they are dependent.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Linear Combinations and Systems of Equations`,
// //     content: `The question "Is $\\mathbf{b}$ a linear combination of $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$?" is an algebraic question about the existence of coefficients. Writing it out component by component produces a system of linear equations:

// // $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$$

// // Arranging the vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ as columns of a [matrix](!/linear-algebra/matrix) $A$ and the coefficients as an unknown vector $\\mathbf{x}$, the equation becomes:

// // $$A\\mathbf{x} = \\mathbf{b}$$

// // The linear combination question and the system-of-equations question are identical — they are two descriptions of the same problem. The combination exists if and only if the system has a solution. Solving the system finds the coefficients; the coefficients reconstruct the combination.

// // This connection transforms a geometric question (does $\\mathbf{b}$ lie in the span of the columns?) into a computational one (does the augmented matrix $[A \\mid \\mathbf{b}]$ reduce to a consistent system?). The tools for answering the computational question — row reduction, echelon forms, pivot analysis — belong to the [linear systems](!/linear-algebra/linear-systems) section, but the conceptual link originates here, in the definition of a linear combination.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `Toward Independence and Basis`,
// //     content: `Linear combinations open two questions that this page has raised but not resolved. The first: given a set of vectors, can any of them be removed without shrinking the span? A vector that is a linear combination of the others in the set contributes nothing new — every point it helps reach is already reachable without it. A set where no vector is redundant in this sense is called linearly independent. Independence is a property of the set as a whole, not of any individual vector, and it is characterized by the trivial-combination criterion: the only way to combine the vectors into $\\mathbf{0}$ is with all-zero coefficients.

// // The second question: what is the smallest set of vectors whose span equals the entire space? Such a set must span $\\mathbb{R}^n$ (reaching every vector) and be linearly independent (containing no excess). A set with both properties is a basis for $\\mathbb{R}^n$, and every basis of $\\mathbb{R}^n$ contains exactly $n$ vectors — a fact that defines the dimension of the space.

// // Both concepts — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [basis](!/linear-algebra/vector-spaces) — are developed rigorously in the vector spaces section. The machinery of linear combinations built on this page provides the raw material from which those definitions are constructed.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj8: {
// //     title: `Summary: Linear Combinations as the Unifying Construction`,
// //     content: `Every operation introduced earlier in the section can be written as a linear combination with a particular pattern of coefficients. Scalar multiplication is a one-vector combination; ordinary addition is a two-vector combination with both coefficients equal to 1; the trivial combination uses all-zero coefficients. The table below recovers each familiar operation as a special case of the general formula c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ &mdash; showing that the construction on this page is not a new tool, but a unifying lens through which every operation earlier in the section can be viewed.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };


// // tables-optimized: v4 | 2026-05-22 | 2 tables (obj5 comparison, obj8 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ and scalars $c_1, c_2, \\ldots, c_k$ in $\\mathbb{R}$, the expression

// @academic[formula_callout:Linear Combination
// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$
// /linear-algebra/formulas#linear_combination]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// is a linear combination of those vectors. The scalars $c_i$ are called the coefficients or weights of the combination. Each term $c_i\\mathbf{v}_i$ is a [scaled](!/linear-algebra/vectors/basic-operations) copy of $\\mathbf{v}_i$, and the full expression adds all the scaled copies together.

// The definition imposes no restrictions on the coefficients — they can be positive, negative, or zero. Setting all coefficients to $1$ reduces the linear combination to ordinary vector addition. Using a single vector with one coefficient gives scalar multiplication. Setting all coefficients to zero produces the zero vector. These familiar operations are not separate concepts; they are boundary cases of the same construction.

// A linear combination always produces a vector in the same $\\mathbb{R}^n$ as the inputs. Both scalar multiplication and addition preserve the dimension, so no matter how many vectors are combined or what coefficients are chosen, the result remains in the original space.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Geometric Interpretation`,
//     content: `The geometric meaning of a linear combination depends on how many vectors are involved and how they relate to one another.

// A single nonzero vector $\\mathbf{v}$ generates all its scalar multiples: $c\\mathbf{v}$ for every real number $c$. These fill a line through the origin in the direction of $\\mathbf{v}$. Moving $c$ from $-\\infty$ to $\\infty$ sweeps the entire line, passing through the origin at $c = 0$.

// Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ that are not [parallel](!/linear-algebra/vectors/properties) generate all combinations $c_1\\mathbf{u} + c_2\\mathbf{v}$. Varying both coefficients independently fills a plane through the origin — the plane that contains both $\\mathbf{u}$ and $\\mathbf{v}$. In $\\mathbb{R}^2$, two non-parallel vectors already span the entire space. In $\\mathbb{R}^3$, they span a flat sheet passing through the origin, leaving one dimension unreached.

// Three vectors in $\\mathbb{R}^3$ that do not all lie in the same plane span the full space: every point in $\\mathbb{R}^3$ is reachable as $c_1\\mathbf{u} + c_2\\mathbf{v} + c_3\\mathbf{w}$ for some choice of coefficients. If the three vectors are coplanar, however, the third contributes nothing new — the span remains a plane rather than expanding to fill three dimensions.

// The coefficients act as continuous dials. Adjusting one coefficient while holding the others fixed slides the result along the direction of the corresponding vector. Adjusting all of them simultaneously moves the result anywhere within the span.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Span`,
//     content: `The span of a set of vectors is the collection of every vector that can be formed as a linear combination of the set. For vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$:

// @academic[formula_callout:Span
// $$\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{R}\\}$$
// /linear-algebra/formulas#span]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The span is a subset of $\\mathbb{R}^n$ that contains all vectors reachable through linear combinations — and no others. It always contains the zero vector, since setting every coefficient to zero produces $\\mathbf{0}$.

// The geometric shape of the span reflects the structure of the input vectors. A single nonzero vector spans a line. Two non-parallel vectors span a plane. In general, the span of $k$ vectors that are "sufficiently independent" is a $k$-dimensional flat subspace passing through the origin. What "sufficiently independent" means precisely is the subject of linear independence, but the intuition is clear: each new vector expands the span by one dimension only if it points in a direction not already covered.

// The span of the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ is all of $\\mathbb{R}^n$, since any vector $(v_1, v_2, \\ldots, v_n)$ equals $v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$. The span of a proper subset of the standard basis is a coordinate subspace — a lower-dimensional slice of $\\mathbb{R}^n$ aligned with the coordinate axes.

// The formal theory of span, including its relationship to [subspaces](!/linear-algebra/vector-spaces/subspaces), is developed in the [vector spaces](!/linear-algebra/vector-spaces/span) section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Spanning Sets`,
//     content: `A set of vectors spans a space if every vector in that space belongs to the span of the set. Equivalently, the set spans $\\mathbb{R}^n$ if for every vector $\\mathbf{b}$ in $\\mathbb{R}^n$, there exist coefficients $c_1, c_2, \\ldots, c_k$ such that $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$.

// The standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with exactly $n$ vectors and no redundancy. But spanning sets need not be this efficient. The set $\\{(1, 0),\\ (0, 1),\\ (1, 1)\\}$ also spans $\\mathbb{R}^2$, because any vector $(a, b)$ can be written as $a(1, 0) + b(0, 1) + 0(1, 1)$. The third vector is unnecessary — it is already a linear combination of the first two — yet its presence does not prevent the set from spanning. A spanning set with redundant vectors is larger than it needs to be but still reaches every point in the space.

// The question of which vectors in a spanning set are genuinely needed and which are superfluous is answered by the concept of linear independence. A spanning set with no redundancy is called a basis — the smallest possible spanning set for a given space. Both ideas are formalized in the [vector spaces](!/linear-algebra/vector-spaces) section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Trivial and Non-Trivial Combinations`,
//     content: `Among all possible linear combinations of a set of vectors, one always exists regardless of the vectors involved: the trivial combination. Setting every coefficient to zero gives:

// $$0\\mathbf{v}_1 + 0\\mathbf{v}_2 + \\cdots + 0\\mathbf{v}_k = \\mathbf{0}$$

// This produces the zero vector for any choice of $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$. It is called trivial because it carries no information about the vectors themselves — it works automatically, without engaging with the actual components.

// A non-trivial combination is one in which at least one coefficient is nonzero. The distinction between trivial and non-trivial combinations is the key to defining linear independence. A set of vectors is linearly independent if the only combination that produces $\\mathbf{0}$ is the trivial one — there is no way to combine the vectors with nonzero coefficients and arrive back at the origin. If a non-trivial combination does produce $\\mathbf{0}$, then at least one vector in the set can be written as a linear combination of the others, revealing redundancy.

// This characterization is developed formally in the [linear independence](!/linear-algebra/vector-spaces/linear-independence) section, but the computational meaning is accessible now: if the equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ has only the solution $c_1 = c_2 = \\cdots = c_k = 0$, the vectors are independent. If it has other solutions, they are dependent.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Linear Combinations and Systems of Equations`,
//     content: `The question "Is $\\mathbf{b}$ a linear combination of $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$?" is an algebraic question about the existence of coefficients. Writing it out component by component produces a system of linear equations:

// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$$

// Arranging the vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ as columns of a [matrix](!/linear-algebra/matrix) $A$ and the coefficients as an unknown vector $\\mathbf{x}$, the equation becomes:

// $$A\\mathbf{x} = \\mathbf{b}$$

// The linear combination question and the system-of-equations question are identical — they are two descriptions of the same problem. The combination exists if and only if the system has a solution. Solving the system finds the coefficients; the coefficients reconstruct the combination.

// This connection transforms a geometric question (does $\\mathbf{b}$ lie in the span of the columns?) into a computational one (does the augmented matrix $[A \\mid \\mathbf{b}]$ reduce to a consistent system?). The tools for answering the computational question — row reduction, echelon forms, pivot analysis — belong to the [linear systems](!/linear-algebra/linear-systems) section, but the conceptual link originates here, in the definition of a linear combination.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Toward Independence and Basis`,
//     content: `Linear combinations open two questions that this page has raised but not resolved. The first: given a set of vectors, can any of them be removed without shrinking the span? A vector that is a linear combination of the others in the set contributes nothing new — every point it helps reach is already reachable without it. A set where no vector is redundant in this sense is called linearly independent. Independence is a property of the set as a whole, not of any individual vector, and it is characterized by the trivial-combination criterion: the only way to combine the vectors into $\\mathbf{0}$ is with all-zero coefficients.

// The second question: what is the smallest set of vectors whose span equals the entire space? Such a set must span $\\mathbb{R}^n$ (reaching every vector) and be linearly independent (containing no excess). A set with both properties is a basis for $\\mathbb{R}^n$, and every basis of $\\mathbb{R}^n$ contains exactly $n$ vectors — a fact that defines the dimension of the space.

// Both concepts — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [basis](!/linear-algebra/vector-spaces) — are developed rigorously in the vector spaces section. The machinery of linear combinations built on this page provides the raw material from which those definitions are constructed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary: Linear Combinations as the Unifying Construction`,
//     content: `Every operation introduced earlier in the section can be written as a linear combination with a particular pattern of coefficients. Scalar multiplication is a one-vector combination; ordinary addition is a two-vector combination with both coefficients equal to 1; the trivial combination uses all-zero coefficients. The table below recovers each familiar operation as a special case of the general formula c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ &mdash; showing that the construction on this page is not a new tool, but a unifying lens through which every operation earlier in the section can be viewed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


//  const introContent = {
//      id: `intro`,
//   title: `Building New Vectors from Old`,
//   content: `Every operation in this section — addition, subtraction, scalar multiplication — is a special case of one unifying construction: the linear combination. Scale a collection of vectors by chosen coefficients, then add the results. The output is a single vector assembled from the pieces. This idea is deceptively simple, but it reaches into every corner of linear algebra. Asking which vectors can be built from a given set leads to the concept of span. Asking whether a set contains redundant vectors leads to linear independence. Asking whether a particular vector can be expressed as a combination of others turns out to be equivalent to solving a [system of linear equations](!/linear-algebra/linear-systems). The definitions introduced here are developed formally in the [vector spaces](!/linear-algebra/vector-spaces) section, but their computational foundation belongs here, grounded in the concrete algebra of $\\mathbb{R}^n$.`,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is a linear combination of vectors?",
//     answer: "A linear combination is c₁v₁ + c₂v₂ + ... + cₖvₖ where v₁,...,vₖ are vectors and c₁,...,cₖ are scalar coefficients. Each term scales a vector, then all terms are added. Vector addition and scalar multiplication are special cases of this construction.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the geometric meaning of a linear combination?",
//     answer: "One vector spans a line through the origin. Two non-parallel vectors span a plane through the origin. Three non-coplanar vectors in ℝ³ span all of 3D space. The coefficients act as continuous dials moving the result anywhere within the span.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the span of a set of vectors?",
//     answer: "The span is the set of all vectors that can be formed as linear combinations of the given vectors. It always contains the zero vector (all coefficients zero) and forms a subspace through the origin—a line, plane, or higher-dimensional flat.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is a spanning set?",
//     answer: "A spanning set for a space is a collection of vectors whose span equals that entire space—every vector in the space can be written as a linear combination of the set. Spanning sets may contain redundant vectors; removing redundancy leads to a basis.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is a trivial linear combination?",
//     answer: "The trivial combination sets all coefficients to zero: 0v₁ + 0v₂ + ... + 0vₖ = 0. It always produces the zero vector regardless of the input vectors. A non-trivial combination has at least one nonzero coefficient—its existence reveals redundancy in the set.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "How do linear combinations relate to systems of equations?",
//     answer: "Asking 'Is b a linear combination of v₁,...,vₖ?' is equivalent to asking 'Does Ax = b have a solution?' where A has v₁,...,vₖ as columns. The combination exists if and only if the system is consistent. Solving finds the coefficients.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "What is the connection between linear combinations and linear independence?",
//     answer: "Vectors are linearly independent if the only combination producing zero is the trivial one (all coefficients zero). If a non-trivial combination yields zero, the vectors are dependent—at least one is redundant. An independent spanning set is called a basis.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Linear Combinations",
//     "description": "Learn linear combinations of vectors: definition, geometric interpretation, span, spanning sets, trivial vs non-trivial combinations, and connection to systems of equations.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vectors/linear-combinations",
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
//       "name": "Linear Combinations"
//     },
//     "teaches": [
//       "Linear combination definition and formula",
//       "Geometric interpretation of linear combinations",
//       "Span of a set of vectors",
//       "Spanning sets and redundancy",
//       "Trivial and non-trivial combinations",
//       "Connection to systems of linear equations",
//       "Preview of linear independence and basis",
//       "Linear combination as the unifying construction that subsumes addition, scaling, and the trivial case"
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
//         "name": "Vectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Linear Combinations",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors/linear-combinations"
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
//   props: {
//     sectionsContent,
//     introContent,
//     obj5Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Linear Combinations: Span & Spanning Sets | Learn Math Class",
//       description: "Learn linear combinations of vectors: definition, geometric interpretation, span, spanning sets, trivial vs non-trivial combinations, and connection to systems of equations.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vectors/linear-combinations",
//       name: "Linear Combinations"
//     },
//   }
// }
//    }
// export default function LinearCombinationsPage({seoData, sectionsContent, introContent, obj5Table, summaryTable, faqQuestions, schemas}) {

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
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
//     // {
//     //     id:'9',
//     //     title:sectionsContent.obj9.title,
//     //     link:sectionsContent.obj9.link,
//     //     content:[
//     //       sectionsContent.obj9.content,
//     //     ]
//     // },
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Combinations</h1>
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



// tables-optimized: v4 | 2026-05-22 | 2 tables (obj5 comparison, obj8 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A linear combination adds scaled vectors together, the construction behind all of linear algebra. The page covers the definition and geometric meaning, span and spanning sets, trivial and non-trivial combinations, the link to systems of equations, and how combinations lead to independence and bases.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="54" x2="32.563260572168275" y2="48.431021828349515" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="34.0,48.0 30.9,50.8 29.9,47.3" fill="#185FA5"/><line x1="14" y1="54" x2="21.442913985468845" y2="35.392715036327886" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="22.0,34.0 22.3,38.2 18.9,36.8" fill="#854F0B"/><line x1="34" y1="48" x2="41.44291398546884" y2="29.39271503632789" stroke="#854F0B" stroke-width="1" stroke-linecap="round"/><polygon points="42.0,28.0 42.3,32.2 38.9,30.8" fill="#854F0B"/><line x1="14" y1="54" x2="40.90080976256055" y2="29.020676649050916" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><polygon points="42.0,28.0 40.5,31.9 38.0,29.2" fill="#27500A"/><text x="40" y="70" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2u + 1v</text></svg>`,
}

const tx_combinationsFill = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  scale: {
    axisLabel: 'vectors',
    initial: 1,
    steps: [
      { key: '1', name: 'A line through the origin', form: '$c\\mathbf{v}$', short: 'one nonzero vector',
        text: 'A single nonzero vector $\\mathbf{v}$ generates all its scalar multiples. Moving $c$ from $-\\infty$ to $\\infty$ sweeps the entire line, passing through the origin at $c = 0$.' },
      { key: '2', name: 'A plane through the origin', form: '$c_1\\mathbf{u} + c_2\\mathbf{v}$', short: 'two vectors that are not parallel',
        text: 'Varying both coefficients independently fills the plane that contains $\\mathbf{u}$ and $\\mathbf{v}$. In $\\mathbb{R}^2$ that is already the entire space; in $\\mathbb{R}^3$ it leaves one dimension unreached.' },
      { key: '3', name: 'The full space $\\mathbb{R}^3$', form: '$c_1\\mathbf{u} + c_2\\mathbf{v} + c_3\\mathbf{w}$', short: 'three vectors not in the same plane',
        text: 'Every point in $\\mathbb{R}^3$ is reachable. If the three vectors are coplanar, the third contributes nothing new and the span remains a plane.' }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import vectorLinCombDiagrams from '@/app/components/linear-algebra copy/matrix/vectorLinCombDiagrams'
import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import vectorPictureDiagrams from '@/app/components/linear-algebra/multiplication/vectorPictureDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Trivial and Non-Trivial Combinations"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Combination","features":[{"id":"c1","name":"Coefficient pattern","type":"text"},{"id":"c2","name":"What it produces","type":"text"},{"id":"c3","name":"What it tells you about the vectors","type":"text"}],"items":[{"id":"r1","name":"Trivial","values":{"c1":"every cᵢ = 0","c2":"always the zero vector **0**, regardless of the **v**ᵢ","c3":"nothing — it exists for every set and reveals no structure"}},{"id":"r2","name":"Non-trivial","values":{"c1":"at least one cᵢ ≠ 0","c2":"depends on the vectors and the specific coefficients chosen","c3":"if a non-trivial combination produces **0**, the vectors are linearly [dependent](!/linear-algebra/vector-spaces/linear-independence) — at least one is a combination of the others"}}]};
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
      { skill: "Write a vector as a linear combination", href: "/linear-algebra/vectors/methods/linear-combinations", desc: "Find the weights c₁, c₂, … by solving one linear equation per component.", level: "composite", here: "#1" },
    ] },
    { title: "More vector methods", items: [
      { skill: "Multiply a vector by a scalar", href: "/linear-algebra/vectors/methods#scalar-multiplication", desc: "A number in front of a vector: $-3(2, -1, 4)$, $\\tfrac{1}{2}\\mathbf{v}$, $5\\mathbf{u}$.", level: "atomic" },
      { skill: "Add or subtract vectors", href: "/linear-algebra/vectors/methods#vector-addition", desc: "Two vectors of the same dimension joined by $+$ or $-$: $(3, -1, 2) + (1, 4, -5)$, $\\mathbf{u} - \\mathbf{v}$.", level: "atomic" },
      { skill: "Project one vector onto another", href: "/linear-algebra/vectors/methods/vector-projection", desc: "Scale the target vector by the dot product over its squared length; the rest is perpendicular.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
    { title: "Vector space methods", items: [
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vectors/methods", label: "All vector methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vectors/linear-combinations')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/linear-algebra/vectors/linear-combinations')
const keyWords = [
  "linear combination",
  "linear combination of vectors",
  "span of vectors",
  "spanning set",
  "vector span",
  "linear combination formula",
  "linear combination definition",
  "trivial combination",
  "non-trivial combination",
  "span linear algebra",
  "spanning vectors",
  "linear combination examples",
  "coefficient vector",
  "linear independence preview"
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

// obj5 — comparison: trivial vs non-trivial combinations and what each reveals
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Combination</th>
      <th style="${tableHeaders.comparison}">Coefficient pattern</th>
      <th style="${tableHeaders.comparison}">What it produces</th>
      <th style="${tableHeaders.comparison}">What it tells you about the vectors</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trivial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every c<sub>i</sub> = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always the zero vector <b>0</b>, regardless of the <b>v</b><sub>i</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nothing &mdash; it exists for every set and reveals no structure</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Non-trivial</td>
      <td style="padding: 12px 15px; color: #34495e;">at least one c<sub>i</sub> ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">depends on the vectors and the specific coefficients chosen</td>
      <td style="padding: 12px 15px; color: #34495e;">if a non-trivial combination produces <b>0</b>, the vectors are linearly <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">dependent</a> &mdash; at least one is a combination of the others</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary capstone: every earlier operation written as a linear combination
// obj8 — every operation and every later concept, as a choice of coefficients
const combinationForms = {
  kicker: 'Vectors \u00B7 the unifying construction',
  title: 'One construction, chosen coefficients',
  tallyLabel: 'forms',
  intro: 'Every vector operation is $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k$ with the coefficients fixed in advance. What separates the entries below is only which coefficients are allowed \u2014 pinned to specific values, or left free.',
  footnote: 'The progression is one of freedom. Fix every coefficient and you get a single operation; free them and you get the span; ask whether a particular combination can reach $\\mathbf{0}$ and you get independence. Nothing new is introduced at any stage \u2014 only the question asked about the same expression.',
  groups: [
    {
      heading: 'Coefficients pinned \u2014 the basic operations',
      identities: [
        {
          name: 'Scalar multiplication',
          anchor: '#1',
          formula: '$c\\mathbf{v}$',
          condition: 'one vector, one coefficient',
          note: 'The shortest combination there is. Its span is the line through $\\mathbf{v}$, which is the $k = 1$ case of everything below \u2014 see [basic operations](!/linear-algebra/vectors/basic-operations).',
        },
        {
          name: 'Addition',
          anchor: '#1',
          formula: '$1 \\cdot \\mathbf{u} + 1 \\cdot \\mathbf{v}$',
          condition: 'both coefficients $1$',
          note: 'Addition is not a separate operation that combinations generalise \u2014 it is the combination with both coefficients set to one. The tip-to-tail picture is the geometric reading of exactly this.',
        },
        {
          name: 'Subtraction',
          anchor: '#1',
          formula: '$1 \\cdot \\mathbf{u} + (-1) \\cdot \\mathbf{v}$',
          condition: 'coefficients $1$ and $-1$',
          note: 'Likewise, with one coefficient negated. This is why subtraction needs no rules of its own: everything true of combinations applies to it directly.',
        },
        {
          name: 'Trivial combination',
          anchor: '#5',
          formula: '$0\\mathbf{v}_1 + \\cdots + 0\\mathbf{v}_k = \\mathbf{0}$',
          condition: 'always available, always gives $\\mathbf{0}$',
          strict: true,
          note: 'Available for any set whatsoever, which is why finding **a** combination equal to $\\mathbf{0}$ proves nothing. [Independence](!/linear-algebra/vector-spaces/linear-independence) asks whether it is the **only** one \u2014 the whole subject turns on that word.',
        },
      ],
    },
    {
      heading: 'Coefficients free \u2014 what the construction generates',
      identities: [
        {
          name: 'General combination',
          anchor: '#1',
          formula: '$c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k$',
          condition: 'arbitrary scalars',
          key: true,
          note: 'The definition the rest are instances of. Note it is a finite sum with arbitrary real coefficients \u2014 no convergence question arises, which is what separates this from an infinite series.',
        },
        {
          name: 'Span',
          anchor: '#3',
          formula: '$\\operatorname{Span}\\{\\mathbf{v}_i\\} = \\{$ all combinations $\\}$',
          condition: 'the set of every reachable vector',
          key: true,
          note: 'Let the coefficients range over everything and collect the results. The span is automatically a [subspace](!/linear-algebra/vector-spaces/subspaces) \u2014 a combination of combinations is a combination \u2014 which is the cheapest subspace proof available.',
        },
        {
          name: 'Membership as a system',
          anchor: '#6',
          formula: '$\\mathbf{b} \\in \\operatorname{Span} \\iff A\\mathbf{c} = \\mathbf{b}$ solvable',
          condition: 'columns of $A$ are the $\\mathbf{v}_i$',
          key: true,
          note: 'The bridge to computation. Asking whether $\\mathbf{b}$ is a combination is asking whether a [linear system](!/linear-algebra/linear-systems/solvability) is consistent, and the coefficients are its solution \u2014 which is why row reduction answers questions about spans.',
        },
      ],
    },
  ],
}

//   const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ and scalars $c_1, c_2, \\ldots, c_k$ in $\\mathbb{R}$, the expression

// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$

// is a linear combination of those vectors. The scalars $c_i$ are called the coefficients or weights of the combination. Each term $c_i\\mathbf{v}_i$ is a [scaled](!/linear-algebra/vectors/basic-operations) copy of $\\mathbf{v}_i$, and the full expression adds all the scaled copies together.

// The definition imposes no restrictions on the coefficients — they can be positive, negative, or zero. Setting all coefficients to $1$ reduces the linear combination to ordinary vector addition. Using a single vector with one coefficient gives scalar multiplication. Setting all coefficients to zero produces the zero vector. These familiar operations are not separate concepts; they are boundary cases of the same construction.

// A linear combination always produces a vector in the same $\\mathbb{R}^n$ as the inputs. Both scalar multiplication and addition preserve the dimension, so no matter how many vectors are combined or what coefficients are chosen, the result remains in the original space.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Geometric Interpretation`,
//     content: `The geometric meaning of a linear combination depends on how many vectors are involved and how they relate to one another.

// A single nonzero vector $\\mathbf{v}$ generates all its scalar multiples: $c\\mathbf{v}$ for every real number $c$. These fill a line through the origin in the direction of $\\mathbf{v}$. Moving $c$ from $-\\infty$ to $\\infty$ sweeps the entire line, passing through the origin at $c = 0$.

// Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ that are not [parallel](!/linear-algebra/vectors/properties) generate all combinations $c_1\\mathbf{u} + c_2\\mathbf{v}$. Varying both coefficients independently fills a plane through the origin — the plane that contains both $\\mathbf{u}$ and $\\mathbf{v}$. In $\\mathbb{R}^2$, two non-parallel vectors already span the entire space. In $\\mathbb{R}^3$, they span a flat sheet passing through the origin, leaving one dimension unreached.

// Three vectors in $\\mathbb{R}^3$ that do not all lie in the same plane span the full space: every point in $\\mathbb{R}^3$ is reachable as $c_1\\mathbf{u} + c_2\\mathbf{v} + c_3\\mathbf{w}$ for some choice of coefficients. If the three vectors are coplanar, however, the third contributes nothing new — the span remains a plane rather than expanding to fill three dimensions.

// The coefficients act as continuous dials. Adjusting one coefficient while holding the others fixed slides the result along the direction of the corresponding vector. Adjusting all of them simultaneously moves the result anywhere within the span.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Span`,
//     content: `The span of a set of vectors is the collection of every vector that can be formed as a linear combination of the set. For vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$:

// $$\\text{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{R}\\}$$

// The span is a subset of $\\mathbb{R}^n$ that contains all vectors reachable through linear combinations — and no others. It always contains the zero vector, since setting every coefficient to zero produces $\\mathbf{0}$.

// The geometric shape of the span reflects the structure of the input vectors. A single nonzero vector spans a line. Two non-parallel vectors span a plane. In general, the span of $k$ vectors that are "sufficiently independent" is a $k$-dimensional flat subspace passing through the origin. What "sufficiently independent" means precisely is the subject of linear independence, but the intuition is clear: each new vector expands the span by one dimension only if it points in a direction not already covered.

// The span of the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ is all of $\\mathbb{R}^n$, since any vector $(v_1, v_2, \\ldots, v_n)$ equals $v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$. The span of a proper subset of the standard basis is a coordinate subspace — a lower-dimensional slice of $\\mathbb{R}^n$ aligned with the coordinate axes.

// The formal theory of span, including its relationship to [subspaces](!/linear-algebra/vector-spaces/subspaces), is developed in the [vector spaces](!/linear-algebra/vector-spaces/span) section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Spanning Sets`,
//     content: `A set of vectors spans a space if every vector in that space belongs to the span of the set. Equivalently, the set spans $\\mathbb{R}^n$ if for every vector $\\mathbf{b}$ in $\\mathbb{R}^n$, there exist coefficients $c_1, c_2, \\ldots, c_k$ such that $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$.

// The standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with exactly $n$ vectors and no redundancy. But spanning sets need not be this efficient. The set $\\{(1, 0),\\ (0, 1),\\ (1, 1)\\}$ also spans $\\mathbb{R}^2$, because any vector $(a, b)$ can be written as $a(1, 0) + b(0, 1) + 0(1, 1)$. The third vector is unnecessary — it is already a linear combination of the first two — yet its presence does not prevent the set from spanning. A spanning set with redundant vectors is larger than it needs to be but still reaches every point in the space.

// The question of which vectors in a spanning set are genuinely needed and which are superfluous is answered by the concept of linear independence. A spanning set with no redundancy is called a basis — the smallest possible spanning set for a given space. Both ideas are formalized in the [vector spaces](!/linear-algebra/vector-spaces) section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Trivial and Non-Trivial Combinations`,
//     content: `Among all possible linear combinations of a set of vectors, one always exists regardless of the vectors involved: the trivial combination. Setting every coefficient to zero gives:

// $$0\\mathbf{v}_1 + 0\\mathbf{v}_2 + \\cdots + 0\\mathbf{v}_k = \\mathbf{0}$$

// This produces the zero vector for any choice of $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$. It is called trivial because it carries no information about the vectors themselves — it works automatically, without engaging with the actual components.

// A non-trivial combination is one in which at least one coefficient is nonzero. The distinction between trivial and non-trivial combinations is the key to defining linear independence. A set of vectors is linearly independent if the only combination that produces $\\mathbf{0}$ is the trivial one — there is no way to combine the vectors with nonzero coefficients and arrive back at the origin. If a non-trivial combination does produce $\\mathbf{0}$, then at least one vector in the set can be written as a linear combination of the others, revealing redundancy.

// This characterization is developed formally in the [linear independence](!/linear-algebra/vector-spaces/linear-independence) section, but the computational meaning is accessible now: if the equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ has only the solution $c_1 = c_2 = \\cdots = c_k = 0$, the vectors are independent. If it has other solutions, they are dependent.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Linear Combinations and Systems of Equations`,
//     content: `The question "Is $\\mathbf{b}$ a linear combination of $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$?" is an algebraic question about the existence of coefficients. Writing it out component by component produces a system of linear equations:

// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$$

// Arranging the vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ as columns of a [matrix](!/linear-algebra/matrix) $A$ and the coefficients as an unknown vector $\\mathbf{x}$, the equation becomes:

// $$A\\mathbf{x} = \\mathbf{b}$$

// The linear combination question and the system-of-equations question are identical — they are two descriptions of the same problem. The combination exists if and only if the system has a solution. Solving the system finds the coefficients; the coefficients reconstruct the combination.

// This connection transforms a geometric question (does $\\mathbf{b}$ lie in the span of the columns?) into a computational one (does the augmented matrix $[A \\mid \\mathbf{b}]$ reduce to a consistent system?). The tools for answering the computational question — row reduction, echelon forms, pivot analysis — belong to the [linear systems](!/linear-algebra/linear-systems) section, but the conceptual link originates here, in the definition of a linear combination.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Toward Independence and Basis`,
//     content: `Linear combinations open two questions that this page has raised but not resolved. The first: given a set of vectors, can any of them be removed without shrinking the span? A vector that is a linear combination of the others in the set contributes nothing new — every point it helps reach is already reachable without it. A set where no vector is redundant in this sense is called linearly independent. Independence is a property of the set as a whole, not of any individual vector, and it is characterized by the trivial-combination criterion: the only way to combine the vectors into $\\mathbf{0}$ is with all-zero coefficients.

// The second question: what is the smallest set of vectors whose span equals the entire space? Such a set must span $\\mathbb{R}^n$ (reaching every vector) and be linearly independent (containing no excess). A set with both properties is a basis for $\\mathbb{R}^n$, and every basis of $\\mathbb{R}^n$ contains exactly $n$ vectors — a fact that defines the dimension of the space.

// Both concepts — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [basis](!/linear-algebra/vector-spaces) — are developed rigorously in the vector spaces section. The machinery of linear combinations built on this page provides the raw material from which those definitions are constructed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary: Linear Combinations as the Unifying Construction`,
//     content: `Every operation introduced earlier in the section can be written as a linear combination with a particular pattern of coefficients. Scalar multiplication is a one-vector combination; ordinary addition is a two-vector combination with both coefficients equal to 1; the trivial combination uses all-zero coefficients. The table below recovers each familiar operation as a special case of the general formula c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ &mdash; showing that the construction on this page is not a new tool, but a unifying lens through which every operation earlier in the section can be viewed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// tables-optimized: v4 | 2026-05-22 | 2 tables (obj5 comparison, obj8 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1) — template I, naming. Running instance:
// 2u + 3v with u = (1, 2), v = (3, 1), which is (11, 7). Old obj1 text is kept
// in sectionsContent.obj1, unused; its formula box, formulas link, rule box,
// three passages and the definition demo frame with its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMixTable = ciTableOpen(['', 'oats (cups)', 'nuts (cups)']) +
  ciRow(['one bag of mix A', '1', '2']) +
  ciRow(['one bag of mix B', '3', '1'], { shade: true }) +
  ciRow(['2 bags of A', '2', '4']) +
  ciRow(['3 bags of B', '9', '3'], { shade: true }) +
  ciRow(['total', '11', '7'], { last: true, color: '#2563EB' }) +
  '</tbody></table>'
const ciEntryTable = ciTableOpen(['entry', '2 × u', '3 × v', 'sum']) +
  ciRow(['first', '2 × 1 = 2', '3 × 3 = 9', '11']) +
  ciRow(['second', '2 × 2 = 4', '3 × 1 = 3', '7'], { shade: true, last: true }) +
  '</tbody></table>'
const ciUsesTable = ciTableOpen(['question', 'asked as a linear combination']) +
  ciRow(['which vectors can these reach?', 'the span: all their linear combinations']) +
  ciRow(['is any vector redundant?', 'independence: only the all-zero combination gives 0'], { shade: true }) +
  ciRow(['does Ax = b have a solution?', 'is b a combination of the columns of A?']) +
  ciRow(['what is a basis?', 'a set that writes every vector as one combination'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ and scalars $c_1, c_2, \\ldots, c_k$ in $\\mathbb{R}$, the expression

@academic[formula_callout:Linear Combination
$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$
/linear-algebra/formulas#linear_combination]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

is a linear combination of those vectors. The scalars $c_i$ are called the coefficients or weights of the combination. Each term $c_i\\mathbf{v}_i$ is a [scaled](!/linear-algebra/vectors/basic-operations) copy of $\\mathbf{v}_i$, and the full expression adds all the scaled copies together.

The definition imposes no restrictions on the coefficients — they can be positive, negative, or zero. Setting all coefficients to $1$ reduces the linear combination to ordinary vector addition. Using a single vector with one coefficient gives scalar multiplication. Setting all coefficients to zero produces the zero vector. These familiar operations are not separate concepts; they are boundary cases of the same construction.

A linear combination always produces a vector in the same $\\mathbb{R}^n$ as the inputs. See [properties of vector addition](!/linear-algebra/vectors/basic-operations#vector-addition-properties).

Both scalar multiplication and addition preserve the dimension, so no matter how many vectors are combined or what coefficients are chosen, the result remains in the original space.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Geometric Interpretation`,
    content: `The geometric meaning of a linear combination depends on how many vectors are involved and how they relate to one another.

A single nonzero vector $\\mathbf{v}$ generates all its scalar multiples: $c\\mathbf{v}$ for every real number $c$. These fill a line through the origin in the direction of $\\mathbf{v}$. Moving $c$ from $-\\infty$ to $\\infty$ sweeps the entire line, passing through the origin at $c = 0$.



Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ that are not [parallel](!/linear-algebra/vectors/properties) generate all combinations $c_1\\mathbf{u} + c_2\\mathbf{v}$. Varying both coefficients independently [fills a plane through the origin](https://linearalgebranotes.com/vectors/span#intuition) — the plane that contains both $\\mathbf{u}$ and $\\mathbf{v}$. In $\\mathbb{R}^2$, two non-parallel vectors already span the entire space. In $\\mathbb{R}^3$, they span a flat sheet passing through the origin, leaving one dimension unreached.

Three vectors in $\\mathbb{R}^3$ that do not all lie in the same plane span the full space: every point in $\\mathbb{R}^3$ is reachable as $c_1\\mathbf{u} + c_2\\mathbf{v} + c_3\\mathbf{w}$ for some choice of coefficients. If the three vectors are coplanar, however, the third contributes nothing new — the span remains a plane rather than expanding to fill three dimensions.

The coefficients act as continuous dials. Adjusting one coefficient while holding the others fixed slides the result along the direction of the corresponding vector. Adjusting all of them simultaneously moves the result anywhere within the span.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Span`,
    content: `The span of a set of vectors is the collection of every vector that can be formed as a linear combination of the set. For vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$:

@academic[formula_callout:Span
$$\\text{Span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k\\} = \\{c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k \\mid c_i \\in \\mathbb{R}\\}$$
/linear-algebra/formulas#span]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Confusing the set with its span
Saying that $(3, -2)$ is not in $\\text{Span}\\{(1, 0), (0, 1)\\}$ because it is neither of the two vectors reads the span as the set itself. Since $(3, -2) = 3(1, 0) - 2(0, 1)$, it is in the span.
[Read more](!#pitfall-confusing-the-set-with-its-span)]@

The span is a subset of $\\mathbb{R}^n$ that contains all vectors reachable through linear combinations — and no others. It always contains the zero vector, since setting every coefficient to zero produces $\\mathbf{0}$.

The geometric shape of the span reflects the structure of the input vectors. A single nonzero vector spans a line. Two non-parallel vectors span a plane. In general, the span of $k$ vectors that are "sufficiently independent" is a $k$-dimensional [flat subspace passing through the origin](https://linearalgebranotes.com/vectors/span#rule-subspace). What "sufficiently independent" means precisely is the subject of linear independence, but the intuition is clear: [each new vector expands the span by one dimension only if it points in a direction not already covered](https://linearalgebranotes.com/vectors/linear-independence#rule-adding-vector).

The span of the standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ is all of $\\mathbb{R}^n$, since any vector $(v_1, v_2, \\ldots, v_n)$ equals $v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$. The span of a proper subset of the standard basis is a coordinate subspace — a lower-dimensional slice of $\\mathbb{R}^n$ aligned with the coordinate axes.

The formal theory of span, including its relationship to [subspaces](!/linear-algebra/vector-spaces/subspaces), is developed in the [vector spaces](!/linear-algebra/vector-spaces/span) section.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Spanning Sets`,
    content: `A set of vectors spans a space if every vector in that space belongs to the span of the set. Equivalently, the set spans $\\mathbb{R}^n$ if for every vector $\\mathbf{b}$ in $\\mathbb{R}^n$, there exist coefficients $c_1, c_2, \\ldots, c_k$ such that $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$.

The standard basis $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n\\}$ spans $\\mathbb{R}^n$ with exactly $n$ vectors and no redundancy. But spanning sets need not be this efficient. The set $\\{(1, 0),\\ (0, 1),\\ (1, 1)\\}$ also spans $\\mathbb{R}^2$, because any vector $(a, b)$ can be written as $a(1, 0) + b(0, 1) + 0(1, 1)$. [The third vector is unnecessary](https://linearalgebranotes.com/vectors/span#rule-redundant) — it is already a linear combination of the first two — yet its presence does not prevent the set from spanning. A spanning set with redundant vectors is larger than it needs to be but still reaches every point in the space.

The question of which vectors in a spanning set are genuinely needed and which are superfluous is answered by the concept of linear independence. A spanning set with no redundancy is called a basis — the smallest possible spanning set for a given space. Both ideas are formalized in the [vector spaces](!/linear-algebra/vector-spaces) section.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Trivial and Non-Trivial Combinations`,
    content: `Among all possible linear combinations of a set of vectors, one always exists regardless of the vectors involved: the trivial combination. Setting every coefficient to zero gives:

@academic[formula_callout:Trivial and Non-Trivial Combinations
$$0\\mathbf{v}_1 + 0\\mathbf{v}_2 + \\cdots + 0\\mathbf{v}_k = \\mathbf{0}$$]@

This produces the zero vector for any choice of $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$. It is called trivial because it carries no information about the vectors themselves — it works automatically, without engaging with the actual components.

A non-trivial combination is one in which at least one coefficient is nonzero. The distinction between trivial and non-trivial combinations is the key to defining linear independence. A set of vectors is linearly independent if the only combination that produces $\\mathbf{0}$ is the trivial one — there is no way to combine the vectors with nonzero coefficients and arrive back at the origin. If a non-trivial combination does produce $\\mathbf{0}$, then [at least one vector in the set can be written as a linear combination of the others](https://linearalgebranotes.com/vectors/linear-independence#rule-one-is-combination), revealing redundancy.

@academic[pitfall,aside:true,width:35%:Testing one combination only
Trying $c_1 = c_2 = 1$ on $(1, 2)$ and $(2, 4)$ gives $(3, 6) \\neq \\mathbf{0}$, which does not show independence. Other coefficients reach zero, $2(1, 2) - 1(2, 4) = \\mathbf{0}$, so the pair is dependent.
[Read more](!#pitfall-testing-one-combination-only)]@

This characterization is developed formally in the [linear independence](!/linear-algebra/vector-spaces/linear-independence) section, but [the computational meaning is accessible now](https://calculatematrix.com/vector-calculators/linear-independence#algorithm): if the equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ has only the solution $c_1 = c_2 = \\cdots = c_k = 0$, the vectors are independent. If it has other solutions, they are dependent.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Linear Combinations and Systems of Equations`,
    content: `The question "Is $\\mathbf{b}$ a linear combination of $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$?" is an algebraic question about the existence of coefficients. Writing it out component by component produces a system of linear equations:

@academic[formula_callout:Linear Combinations and Systems of Equations
$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{b}$$]@

Arranging the vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ as columns of a [matrix](!/linear-algebra/matrix) $A$ and the coefficients as an unknown vector $\\mathbf{x}$, the equation becomes:

@academic[formula_callout:Linear System Matrix Form
$$A\\mathbf{x} = \\mathbf{b}$$
/linear-algebra/formulas#linear_system_matrix_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Writing the vectors as rows
To reach $\\mathbf{b} = (3, 7)$ from $(1, 2)$ and $(0, 1)$, rows give $c_1 + 2c_2 = 3$ and $c_2 = 7$, so $c_1 = -11$, but $-11(1, 2) + 7(0, 1) = (-11, -15) \\neq \\mathbf{b}$. As columns, $c_1 = 3$ and $c_2 = 1$.
[Read more](!#pitfall-writing-the-vectors-as-rows)]@

The linear combination question and the system-of-equations question are identical — they are two descriptions of the same problem. The combination exists if and only if the system has a solution. [Solving the system finds the coefficients](https://calculatematrix.com/vector-calculators/linear-combination#algorithm); the coefficients reconstruct the combination.

This connection transforms a geometric question (does $\\mathbf{b}$ lie in the span of the columns?) into a computational one (does the augmented matrix $[A \\mid \\mathbf{b}]$ reduce to a consistent system?). The tools for answering the computational question — row reduction, echelon forms, pivot analysis — belong to the [linear systems](!/linear-algebra/linear-systems) section, but the conceptual link originates here, in the definition of a linear combination.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Toward Independence and Basis`,
    content: `Linear combinations open two questions that this page has raised but not resolved. The first: given a set of vectors, can any of them be removed without shrinking the span? A vector that is a linear combination of the others in the set contributes nothing new — every point it helps reach is already reachable without it. A set where no vector is redundant in this sense is called linearly independent. Independence is a property of the set as a whole, not of any individual vector, and it is characterized by the trivial-combination criterion: the only way to combine the vectors into $\\mathbf{0}$ is with all-zero coefficients.

The second question: what is the smallest set of vectors whose span equals the entire space? Such a set must span $\\mathbb{R}^n$ (reaching every vector) and be linearly independent (containing no excess). A set with both properties is a basis for $\\mathbb{R}^n$, and every basis of $\\mathbb{R}^n$ contains exactly $n$ vectors — a fact that [defines the dimension of the space](https://linearalgebranotes.com/spaces/dimension#definition).

Both concepts — [linear independence](!/linear-algebra/vector-spaces/linear-independence) and [basis](!/linear-algebra/vector-spaces) — are developed rigorously in the vector spaces section. The machinery of linear combinations built on this page provides the raw material from which those definitions are constructed.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Summary: Linear Combinations as the Unifying Construction`,
    content: `Every operation introduced earlier in the section can be written as a linear combination with a particular pattern of coefficients. Scalar multiplication is a one-vector combination; ordinary addition is a two-vector combination with both coefficients equal to 1; the trivial combination uses all-zero coefficients. The table below recovers each familiar operation as a special case of the general formula c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ &mdash; showing that the construction on this page is not a new tool, but a unifying lens through which every operation earlier in the section can be viewed.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for most wrong answers about linear combinations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reads too little into a set of vectors, or puts them in the wrong place. The span holds every combination of the vectors, not only the vectors themselves; independence needs every nonzero combination to miss $\\mathbf{0}$, not just one; and the vectors go into $A$ as columns. Looking for a scalar multiple, or substituting the coefficients back, catches each slip.`,
    link: '',
  },
};


 const introContent = {
     id: `intro`,
  title: `Building New Vectors from Old`,
  content: `Every operation in this section — addition, subtraction, scalar multiplication — is a special case of one unifying construction: the linear combination. Scale a collection of vectors by chosen coefficients, then add the results. The output is a single vector assembled from the pieces. This idea is deceptively simple, but it reaches into every corner of linear algebra. Asking which vectors can be built from a given set leads to the concept of span. Asking whether a set contains redundant vectors leads to linear independence. Asking whether a particular vector can be expressed as a combination of others turns out to be equivalent to solving a [system of linear equations](!/linear-algebra/linear-systems). The definitions introduced here are developed formally in the [vector spaces](!/linear-algebra/vector-spaces) section, but their computational foundation belongs here, grounded in the concrete algebra of $\\mathbb{R}^n$.

For step-by-step results on your own numbers, use the [linear combination](https://calculatematrix.com/vector-calculators/linear-combination) calculator on CalculateMatrix.`,
};

// FAQ pass 2026-10-31: kept the three span questions. Added negative
// coefficients (sentence and colour fact box under "Definition"), rows versus
// columns (pitfall under "Linear Combinations and Systems of Equations") and
// huge coefficients for nearly parallel vectors (fact box under "Geometric
// Interpretation"). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Does the span of a set always contain the zero vector?",
    answer: "Always, whatever the vectors are. Setting every coefficient to zero is a legal linear combination and it produces $\\mathbf{0}$, so the zero vector belongs to every span without exception. This is one reason a span is always a flat subspace passing through the origin rather than an arbitrary region of the space.",
    sectionId: "3"
  },
  obj2: {
    question: "Is the span of two vectors always a plane?",
    answer: "Only if they point in genuinely different directions. Two non-parallel vectors span a plane, but two parallel ones span merely a line, since the second contributes no direction the first did not already cover. A new vector enlarges the span by a dimension only when it reaches outside what the existing vectors can already build.",
    sectionId: "3"
  },
  obj3: {
    question: "Can a spanning set contain unnecessary vectors?",
    answer: "Yes, spanning and efficiency are separate questions. The set $\\{(1,0), (0,1), (1,1)\\}$ spans $\\mathbb{R}^2$ even though the third vector is already a combination of the first two: every point is still reachable, just with a redundant option. A spanning set carrying no redundancy at all is what gets called a basis.",
    sectionId: "4"
  },
  obj4: {
    question: "Can a linear combination have negative coefficients?",
    answer: "Yes, the coefficients may be any real numbers: positive, negative or zero. A negative weight takes a vector in reverse, which is why subtraction is simply the combination with weights $1$ and $-1$. Real recipes need it too: in the colour-matching experiments behind the 1931 CIE standard, blue-green light could be matched only by adding red to the target itself, so its recipe has a negative coefficient of red.",
    sectionId: "1"
  },
  obj5: {
    question: "When writing a linear combination as $A\\mathbf{x} = \\mathbf{b}$, do the vectors go in rows or columns?",
    answer: "In columns, because each equation must collect one component from every vector. To reach $\\mathbf{b} = (3, 7)$ from $(1, 2)$ and $(0, 1)$, the columns give $c_1 = 3$ and $2c_1 + c_2 = 7$, so $3(1, 2) + 1(0, 1) = (3, 7)$. Putting the vectors in rows still gives a solvable system, $c_1 = -11$ and $c_2 = 7$, but $-11(1, 2) + 7(0, 1) = (-11, -15)$, which is not $\\mathbf{b}$.",
    sectionId: "6"
  },
  obj6: {
    question: "Why do nearly parallel vectors need huge coefficients?",
    answer: "Because the only new direction they offer is their small difference, and that has to be scaled up. $(1, 0)$ and $(1, 0.001)$ are not parallel, so they span $\\mathbb{R}^2$, but reaching $(0, 1)$ takes $-1000(1, 0) + 1000(1, 0.001)$. The closer two vectors come to parallel, the larger the coefficients grow, until at exactly parallel the target cannot be reached at all.",
    sectionId: "2"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Linear Combinations",
    "description": "Learn linear combinations of vectors: definition, geometric interpretation, span, spanning sets, trivial vs non-trivial combinations, and connection to systems of equations.",
    "url": "https://www.learnmathclass.com/linear-algebra/vectors/linear-combinations",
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
      "name": "Linear Combinations"
    },
    "teaches": [
      "Linear combination definition and formula",
      "Geometric interpretation of linear combinations",
      "Span of a set of vectors",
      "Spanning sets and redundancy",
      "Trivial and non-trivial combinations",
      "Connection to systems of linear equations",
      "Preview of linear independence and basis",
      "Linear combination as the unifying construction that subsumes addition, scaling, and the trivial case"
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
        "name": "Vectors",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Linear Combinations",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors/linear-combinations"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation panel
  // reading that state, and the contextual link, in one frame. Built here and
  // rendered as content-array items - never interpolated into sectionsContent.
  // Concept introduction figures (section 1), one running instance: 2u + 3v.
  const fpCiWalk = { kind: 'pieces', svgTitle: 'Two steps of u = (1, 2) then three steps of v = (3, 1) end at (11, 7)', xRange: [0, 12], yRange: [0, 8],
    pieces: [
      { fn: (x) => 2 * x, from: 0, to: 2, ends: [null, null], color: 'g', label: { text: '2 steps of u', x: 2.3, y: 2.4, pos: 'e' } },
      { fn: (x) => 4 + (x - 2) / 3, from: 2, to: 11, ends: [null, null], color: 'f', label: { text: '3 steps of v', x: 6.5, y: 4.3, pos: 's' } },
    ],
    points: [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 5, y: 5 }, { x: 8, y: 6 }, { x: 11, y: 7, label: '(11, 7)', pos: 'nw' }],
    caption: 'Steps of u and v, laid end to end, land at (11, 7)' };

  const conceptIntroFigures = {
    walk: renderFunctionPlotV4(fpCiWalk),
    mixTable: ciMixTable,
    entryTable: ciEntryTable,
    usesTable: ciUsesTable,
  };

  const demoUnits = {
    columnPicture: demoUnitFrame({
      svg: vectorPictureDiagrams.columns.allPieces.replace(/url\(#vpd-c-/g, 'url(#vpd-c4-'),
      caption: 'Av assembled from the columns of A',
      text: 'Each column of A has been scaled by its entry of v and laid tail to head, and the last arrow lands on the answer. That walk is the picture behind the question this section asks: b is a linear combination of the columns exactly when some choice of weights ends the walk on b, and no choice of weights can leave the plane the columns span. Set your own weights and watch the walk change on the',
      href: '/linear-algebra/visual-tools/matrix-multiplication-columns',
      linkText: 'column picture visualizer',
    }),
  
    // Section 1 is the algebraic definition, so the symbolic tool is the right
    // one: it builds the combination entry by entry.
    definition: demoUnitFrame({
      svg: vectorLinCombDiagrams.add,
      caption: '&#945;u + &#946;v, third phase frozen',
      text: 'The two scaled copies have already been formed and are being added slot by slot &#8212; the filled entries are settled, the highlighted one is the component being written now, and the pale ones are still to come. Nothing here is a new rule: it is scalar multiplication and addition running in sequence, which is what the definition says a combination is. Choose your own coefficients and step through all three phases on the',
      href: '/linear-algebra/visual-tools/vector-linear-combination',
      linkText: 'vector linear combination visualizer',
    }),
    // Section 2 is about lines, planes and what the coefficients sweep out, so
    // the symbolic tool would be the wrong picture. The 2D span tool is the one
    // that actually draws the region.
    geometry: demoUnitFrame({
      svg: [spanIndependenceDiagrams.independent, spanIndependenceDiagrams.dependent],
      caption: 'Two vectors spanning a plane, then collapsing to a line',
      text: 'Above, the two arrows point in genuinely different directions and their combinations reach every point of the plane. Below, one is a multiple of the other, so every combination lands back on the same line no matter how the coefficients are dialled &#8212; the second vector adds nothing the first did not already reach. Drag the arrows and watch the shaded region fall from a plane to a line on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
  };

  // MistakeFix batch 24, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'confusing-the-set-with-its-span', name: `Confusing the set with its span`, errorAt: 0,
        what: `The span of a set is treated as if it were the set itself, a short list of the given vectors, rather than the collection of every combination of them. A vector that is not on the list is then wrongly left out.`,
        wrong: [`$(3, -2)$ is neither $(1, 0)$ nor $(0, 1)$, so $(3, -2) \\notin \\text{Span}\\{(1, 0), (0, 1)\\}$.`],
        right: [`Look for coefficients.`, `$$c_1(1, 0) + c_2(0, 1)$$
$$= (c_1, c_2) = (3, -2)$$`, `Gives $c_1 = 3$ and $c_2 = -2$, so $(3, -2) = 3(1, 0) - 2(0, 1)$ is in the span. In fact every vector of $\\mathbb{R}^2$ is.`],
        why: `The notation $\\text{Span}\\{\\ldots\\}$ puts braces around the same short list that names the set, and the infinite collection it stands for is never written out.`,
        check: `The span of a set that contains a nonzero vector is never finite; it holds every multiple of that vector, and $\\mathbf{0}$ as well. An answer that treats the span as a few listed vectors has read the braces as the set.` },
      { id: 'testing-one-combination-only', name: `Testing one combination only`, errorAt: 1,
        what: `To decide whether vectors are independent, one choice of nonzero coefficients is tried. When it does not give $\\mathbf{0}$, the vectors are declared independent.`,
        wrong: [`For $(1, 2)$ and $(2, 4)$,`, `$$1(1, 2) + 1(2, 4)$$
$$= (3, 6) \\neq \\mathbf{0},$$
$$\\text{so the vectors are independent}$$`],
        right: [`For $(1, 2)$ and $(2, 4)$,`, `Solve $c_1(1, 2) + c_2(2, 4) = \\mathbf{0}$ for all coefficients at once. The components give $c_1 + 2c_2 = 0$ and $2c_1 + 4c_2 = 0$; the second equation is twice the first, so every $c_1 = -2c_2$ works. With $c_2 = -1$ and $c_1 = 2$:
$$2(1, 2) - 1(2, 4) = (0, 0)$$`, `A non-trivial combination reaches $\\mathbf{0}$, so the pair is dependent.`],
        why: `One failed attempt feels like evidence, but independence is a statement about every possible choice of coefficients, and a single trial cannot cover them all.`,
        check: `For two vectors, look for a scalar multiple. Here $(2, 4) = 2(1, 2)$, so the vectors are parallel and therefore dependent. For more vectors, [solve the system instead of sampling it](https://calculatematrix.com/vector-calculators/linear-independence#example).` },
      { id: 'writing-the-vectors-as-rows', name: `Writing the vectors as rows`, errorAt: 0,
        what: `When the combination question is turned into $A\\mathbf{x} = \\mathbf{b}$, the given vectors are placed as the rows of $A$ instead of its columns. The resulting system may still have a solution, but its numbers are not the coefficients of the combination.`,
        wrong: [`To write $\\mathbf{b} = (3, 7)$ as a combination of $(1, 2)$ and $(0, 1)$, the rows $(1, 2)$ and $(0, 1)$ give the system
$$c_1 + 2c_2 = 3, \\qquad c_2 = 7$$`, `So $c_2 = 7$ and $c_1 = -11$.`],
        right: [`Each equation collects one component from every vector. The first components give $c_1 \\cdot 1 + c_2 \\cdot 0 = 3$, and the second components give $c_1 \\cdot 2 + c_2 \\cdot 1 = 7$, so
$$c_1 = 3, \\qquad c_2 = 7 - 6 = 1$$`, `And $3(1, 2) + 1(0, 1) = (3, 7) = \\mathbf{b}$.`],
        why: `Vectors are usually written across the page, as $(1, 2)$, so they are copied into the matrix the way they are written, as rows.`,
        check: `Substitute the coefficients back into the combination; the result must be $\\mathbf{b}$. The wrong answer gives $-11(1, 2) + 7(0, 1) = (-11, -15)$, which is not $(3, 7)$.` },
    ],
  };

  return {
  props: {
    pageTheorems,
    pageFactData,
    pitfallData,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    combinationForms,
    faqQuestions,
    schemas,
    demoUnits,
    seoData: {
      title: "Linear Combinations: Span & Spanning Sets | Learn Math Class",
      description: "Learn linear combinations of vectors: definition, geometric interpretation, span, spanning sets, trivial vs non-trivial combinations, and connection to systems of equations.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vectors/linear-combinations",
      name: "Linear Combinations"
    },
  }
}
   }
const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function LinearCombinationsPage({ pageTheorems, pageFactData, pitfallData,seoData, sectionsContent, introContent, obj5Table, combinationForms, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'already',
        lead: `You already make combinations like this: so much of one thing plus so much of another.`,
        content: [
          `A trail mix comes in two bags. Mix A holds $1$ cup of oats and $2$ cups of nuts; mix B holds $3$ cups of oats and $1$ cup of nuts. Buy $2$ bags of A and $3$ bags of B and you can work out what you have without a formula: scale each bag's contents, then add.`,
          ciTable('mixTable'),
        ],
      },
      {
        id: 'places',
        kind: 'instance',
        lead: `The same calculation turns up in moves on a grid and in columns of numbers.`,
        content: [
          `On a grid. One kind of step, $\\mathbf{u}$, goes $1$ right and $2$ up; another, $\\mathbf{v}$, goes $3$ right and $1$ up. Take two $\\mathbf{u}$-steps, then three $\\mathbf{v}$-steps, and you end up $11$ right and $7$ up.`,
          `In columns of numbers. Write the bags, or the steps, as vectors $\\mathbf{u} = (1, 2)$ and $\\mathbf{v} = (3, 1)$ and compute $2\\mathbf{u} + 3\\mathbf{v}$ entry by entry.`,
          ciTable('entryTable'),
        ],
        visual: ciSvg('walk'),
        caption: `Two $\\mathbf{u}$-steps from the origin reach $(2, 4)$; three $\\mathbf{v}$-steps from there reach $(11, 7)$ — the same pair of numbers as the trail mix and the table.`,
      },
      {
        id: 'shared',
        lead: `What they share: scale each vector by its own number, then add the results.`,
        content: `Bags, steps, columns: in each case there are a few fixed vectors, each one is multiplied by a number saying how much of it to take, and the scaled copies are added. The objects differ; the structure — $2\\mathbf{u} + 3\\mathbf{v} = (11, 7)$ — is the same every time.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Given vectors $\\mathbf{v}_1, \\ldots, \\mathbf{v}_k$ in $\\mathbb{R}^n$ and scalars $c_1, \\ldots, c_k$, a [linear combination](!/linear-algebra/definitions#linear_combination) of the vectors is the vector`,
        formula: `@academic[formula_callout:Linear Combination
$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$
/linear-algebra/formulas#linear_combination]@`,
        footer: `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
      },
      {
        id: 'kind',
        lead: `A linear combination is a vector, in the same space as the vectors combined.`,
        content: [
          `The expression is a linear combination of those vectors. The scalars $c_i$ are called the coefficients or weights of the combination. Each term $c_i\\mathbf{v}_i$ is a [scaled](!/linear-algebra/vectors/basic-operations) copy of $\\mathbf{v}_i$, and the full expression adds all the scaled copies together.`,
          `The definition imposes no restrictions on the coefficients — they can be positive, negative, or zero. Setting all coefficients to $1$ reduces the linear combination to ordinary vector addition. Using a single vector with one coefficient gives scalar multiplication. Setting all coefficients to zero produces the zero vector. These familiar operations are not separate concepts; they are [boundary cases of the same construction](https://linearalgebranotes.com/vectors/linear-combination#special-cases).`,
          `A linear combination always produces a vector in the same $\\mathbb{R}^n$ as the inputs. See [properties of vector addition](!/linear-algebra/vectors/basic-operations#vector-addition-properties).`,
          `Both scalar multiplication and addition preserve the dimension, so no matter how many vectors are combined or what coefficients are chosen, the result remains in the original space.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What the name buys: many different questions become one question.`,
        content: [
          `Once "linear combination" has a name, a whole family of questions turns out to be the same question in different words.`,
          ciTable('usesTable'),
          <div key={'unit-definition'} dangerouslySetInnerHTML={{ __html: demoUnits.definition }} />,
          `Scaling and adding are the only two operations at work, which is why every rule that follows on this page is really a rule about those two.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page shows what linear combinations look like geometrically, how to tell whether a vector is one, how to find the coefficients, the link to matrix–vector multiplication, and the ideas built on them: span, independence and bases.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          `@fact[whole-coefficients-reach-half-the-grid,layout:compact]@`,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to write a vector as a linear combination](!/linear-algebra/vectors/methods/linear-combinations) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-parametric-line'} id="parametric-line" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-parametric-plane'} id="parametric-plane" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `Whether the coefficients sweep out a line or a plane is decided entirely by the directions of the vectors, not by how many of them there are — the idea the next section names as span.`,
          <DiagramFrame
            key={'taxonomy-linear-combinations-geometric-interpretation'}
            id="linear-combinations-geometric-interpretation"
            title="Geometric Interpretation"
            source="/linear-algebra/vectors/linear-combinations"
            related={false}
          >
            <Taxonomy data={tx_combinationsFill} variant="scale" />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          `@academic[punchline:A set spans a space when it reaches every vector, whether or not it carries vectors it does not need.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-linear-combinations-trivial-non-trivial-matrix'}
            id="linear-combinations-trivial-non-trivial-matrix"
            title="Trivial and Non-Trivial Combinations"
            source="/linear-algebra/vectors/linear-combinations"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:Any vectors reach zero with all-zero coefficients; only a second way of reaching it reveals a redundant vector.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-combination-as-system'} id="combination-as-system" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-columnPicture'} dangerouslySetInnerHTML={{ __html: demoUnits.columnPicture }} />,
          `Row reduction, echelon forms and pivots are the machinery for deciding whether such a walk exists; the question they answer is the one stated here.`,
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
          `The entries below are one expression with the coefficients set differently. Pin them to specific numbers and each of the basic operations appears; leave them free and the span appears; ask whether a particular choice reaches $\\mathbf{0}$ and independence appears. The grouping is that distinction — fixed coefficients above, free coefficients below.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="combination-forms"
            title="One construction, chosen coefficients"
            source="/linear-algebra/vectors/linear-combinations"
          >
            <IdentitySheet data={combinationForms} theme="navy" variant="ledger" />
          </DiagramFrame>,
          `Reading it this way changes what the basic operations are. Addition is not an operation that linear combinations later generalise — it is the combination with both coefficients equal to one, and subtraction is the same with one of them negated. Nothing is added to the vocabulary between the first row and the last; only the freedom in the coefficients changes.`,
          `The trivial combination is the row that matters most later, and it is easy to pass over. Every set of vectors admits it, so exhibiting **a** combination equal to $\\mathbf{0}$ establishes nothing at all. [Independence](!/linear-algebra/vector-spaces/linear-independence) is the statement that it is the only one, and that single word — only — is what the rest of the subject is built on.`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="linear-combination-pitfalls"
            title="Common pitfalls with linear combinations"
            source="/linear-algebra/vectors/linear-combinations"
            after={sectionsContent.obj9.after}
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
        title:`Linear Combinations FAQ`,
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
    //     id:'9',
    //     title:sectionsContent.obj9.title,
    //     link:sectionsContent.obj9.link,
    //     content:[
    //       sectionsContent.obj9.content,
    //     ]
    // },
    // {
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Combinations</h1>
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