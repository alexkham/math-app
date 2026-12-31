
// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj4 aggregation, obj5 aggregation, obj7 summary capstone)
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
//   "vector addition",
//   "vector subtraction",
//   "scalar multiplication",
//   "add vectors",
//   "vector operations",
//   "tip to tail method",
//   "parallelogram method",
//   "vector properties",
//   "commutative vector addition",
//   "distributive property vectors",
//   "zero vector",
//   "additive inverse vector",
//   "scale a vector",
//   "vector algebra"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation: 4 properties of vector addition
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + b = b + a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order does not affect the sum</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Associativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b) + c = a + (b + c)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grouping does not matter; parentheses become optional</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additive identity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + 0 = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero vector leaves any vector unchanged</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Additive inverse</td>
//       <td style="padding: 12px 15px; color: #34495e;">a + (&minus;a) = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">every vector has a unique negation, same length, opposite direction</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj4 — aggregation (lookup): scalar sign cases
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Case</th>
//       <th style="${tableHeaders.aggregation}">Effect on length</th>
//       <th style="${tableHeaders.aggregation}">Effect on direction</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">c &gt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretches by factor |c|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as a</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; c &lt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compresses by factor |c|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as a</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">c &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales by factor |c|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed (opposite to a)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">c = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">collapses to zero</td>
//       <td style="padding: 12px 15px; color: #34495e;">undefined &mdash; result is the zero vector</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: 4 properties of scalar multiplication
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Associativity with scalars</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(da) = (cd)a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">repeated scalings collapse to a single multiplication</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributivity over vector addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(a + b) = ca + cb</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a scalar spreads across each term of a vector sum</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributivity over scalar addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(c + d)a = ca + da</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a sum of scalars splits into two separate scalings of the same vector</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiplicative identity</td>
//       <td style="padding: 12px 15px; color: #34495e;">1a = a</td>
//       <td style="padding: 12px 15px; color: #34495e;">scaling by 1 leaves any vector unchanged</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — summary capstone: 3 operations × 3 modes
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Component formula</th>
//       <th style="${tableHeaders.summary}">Geometric picture</th>
//       <th style="${tableHeaders.summary}">Algebraic rules</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + b = (a&#8321; + b&#8321;, &hellip;, a&#8345; + b&#8345;)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tip-to-tail chain or parallelogram diagonal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; identity 0; inverse &minus;a</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &minus; b = (a&#8321; &minus; b&#8321;, &hellip;, a&#8345; &minus; b&#8345;)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arrow from tip of b to tip of a (common tail)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">defined as a + (&minus;b); inherits all addition rules</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Scalar multiplication</td>
//       <td style="padding: 12px 15px; color: #34495e;">ca = (ca&#8321;, &hellip;, ca&#8345;)</td>
//       <td style="padding: 12px 15px; color: #34495e;">scales length by |c|; reverses direction if c &lt; 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">associative with scalars; distributive (both ways); identity 1</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS ----------

// //  const sectionsContent = {
// //   obj1: {
// //     title: `Vector Addition`,
// //     content: `Adding two vectors means pairing up their components and summing each pair independently. For $\\mathbf{a} = (a_1, a_2, \\ldots, a_n)$ and $\\mathbf{b} = (b_1, b_2, \\ldots, b_n)$ in the same $\\mathbb{R}^n$:

// // $$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$$

// // The result is again a vector in $\\mathbb{R}^n$ — addition does not change the dimension. Both inputs must belong to the same space; adding a vector in $\\mathbb{R}^2$ to a vector in $\\mathbb{R}^3$ is undefined because there is no way to match up the components.

// // Geometrically, vector addition has two equivalent visualizations. In the tip-to-tail method, the tail of $\\mathbf{b}$ is placed at the head of $\\mathbf{a}$, and the sum $\\mathbf{a} + \\mathbf{b}$ is the vector running from the tail of $\\mathbf{a}$ to the head of $\\mathbf{b}$. In the parallelogram method, both vectors share a common tail, and the sum is the diagonal of the parallelogram they form. The two constructions always yield the same result, and each highlights a different aspect of addition: tip-to-tail emphasizes sequential displacement, while the parallelogram makes the symmetry between $\\mathbf{a}$ and $\\mathbf{b}$ visually explicit.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Properties of Addition`,
// //     content: `Vector addition obeys four algebraic rules that govern how sums behave. Each has a geometric counterpart that can be verified by drawing the vectors involved.

// // ## Commutativity

// // $$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$$

// // The order in which two vectors are added does not affect the result. Geometrically, the parallelogram has the same diagonal regardless of which vector is placed first. At the component level, this follows directly from commutativity of real number addition: $a_i + b_i = b_i + a_i$ for every component.

// // ## Associativity

// // $$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$$

// // When adding three or more vectors, grouping does not matter. The tip-to-tail construction confirms this: chaining $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$ end to end produces the same resultant vector no matter which pair is summed first. This property allows sums of multiple vectors to be written without parentheses.

// // ## Additive Identity

// // $$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$$

// // The zero vector $\\mathbf{0} = (0, 0, \\ldots, 0)$ leaves any vector unchanged under addition. It functions as the neutral element: adding it contributes nothing to any component. Geometrically, the zero vector is a point with no length and no direction — appending it tip-to-tail adds no displacement.

// // ## Additive Inverse

// // $$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$$

// // Every vector $\\mathbf{a}$ has a corresponding vector $-\\mathbf{a} = (-a_1, -a_2, \\ldots, -a_n)$ that cancels it exactly. The inverse has the same [magnitude](!/linear-algebra/vectors/magnitude) as $\\mathbf{a}$ but points in the opposite direction. Adding a vector to its inverse returns to the origin — the displacements undo each other completely.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Vector Subtraction`,
// //     content: `Subtraction is not an independent operation — it is addition combined with negation. The difference $\\mathbf{a} - \\mathbf{b}$ is defined as:

// // $$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b}) = (a_1 - b_1,\\ a_2 - b_2,\\ \\ldots,\\ a_n - b_n)$$

// // Reducing subtraction to addition and negation means that all four properties of addition — commutativity, associativity, identity, and inverse — carry over automatically. No separate set of rules is needed.

// // The geometric picture of subtraction is particularly useful. When $\\mathbf{a}$ and $\\mathbf{b}$ are drawn from a common tail, the difference $\\mathbf{a} - \\mathbf{b}$ is the vector pointing from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$. This interpretation connects subtraction directly to distance: the length of $\\mathbf{a} - \\mathbf{b}$ is the Euclidean distance between the heads of the two vectors, formalized as $d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\|$ on the [magnitude](!/linear-algebra/vectors/magnitude) page.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Scalar Multiplication`,
// //     content: `Scalar multiplication takes a real number $c$ and a vector $\\mathbf{a}$ and scales every component by $c$:

// // $$c\\mathbf{a} = (ca_1,\\ ca_2,\\ \\ldots,\\ ca_n)$$

// // The result is always a vector in the same $\\mathbb{R}^n$. Geometrically, scalar multiplication changes the length of the vector by a factor of $|c|$ while preserving or reversing its direction depending on the sign of $c$.

// // When $c > 0$, the scaled vector $c\\mathbf{a}$ points in the same direction as $\\mathbf{a}$. If $c > 1$, the vector stretches; if $0 < c < 1$, it compresses. When $c < 0$, the direction flips — the scaled vector points opposite to $\\mathbf{a}$, with its length multiplied by $|c|$. The boundary case $c = 0$ collapses any vector to the zero vector: $0\\mathbf{a} = \\mathbf{0}$.

// // Because scalar multiplication only ever stretches, compresses, or reverses a vector along its own line, the result $c\\mathbf{a}$ is always [parallel](!/linear-algebra/vectors/properties) to $\\mathbf{a}$ (provided $\\mathbf{a} \\neq \\mathbf{0}$). This observation becomes important later: two vectors are parallel precisely when one is a scalar multiple of the other.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Properties of Scalar Multiplication`,
// //     content: `Scalar multiplication satisfies its own set of algebraic rules that describe how scalars and vectors interact. Combined with the properties of addition, these rules form the complete algebraic framework for working with vectors.

// // ## Associativity with Scalars

// // $$c(d\\mathbf{a}) = (cd)\\mathbf{a}$$

// // Scaling a vector by $d$ and then by $c$ produces the same result as scaling once by the product $cd$. The operations collapse into a single multiplication on the scalar side.

// // ## Distributivity over Vector Addition

// // $$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$$

// // A scalar applied to a sum distributes across both terms. Geometrically, scaling the diagonal of a parallelogram by $c$ yields the same vector as scaling both sides by $c$ and then forming the new parallelogram.

// // ## Distributivity over Scalar Addition

// // $$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$$

// // Two scalars summed before multiplication produce the same result as two separate scalings added afterward. This rule links the arithmetic of real numbers to the algebra of vectors.

// // ## Multiplicative Identity

// // $$1\\mathbf{a} = \\mathbf{a}$$

// // Scaling by $1$ leaves a vector unchanged. This ensures that the scalar $1$ acts neutrally, just as the zero vector acts neutrally under addition.

// // ## Consequences

// // Two special cases follow immediately from these rules. Setting $c = 0$ gives $0\\mathbf{a} = \\mathbf{0}$: scaling any vector by zero produces the zero vector. Setting $c = -1$ gives $(-1)\\mathbf{a} = -\\mathbf{a}$: scaling by $-1$ produces the additive inverse. Neither fact requires a separate axiom — both are consequences of the properties above.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `The Algebraic Foundation`,
// //     content: `Addition and scalar multiplication are not just two operations among many — they are the two operations on which the entire algebraic theory of vectors rests. Every other construction in this section is built from them. The [dot product](!/linear-algebra/vectors/dot-product) multiplies corresponding components and sums the results — a sequence of scalar multiplications followed by real-number addition. The [cross product](!/linear-algebra/vectors/cross-product) combines components through differences of pairwise products — again, scalar multiplication and addition in a specific pattern. A [linear combination](!/linear-algebra/vectors/linear-combinations) $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$ is nothing more than repeated scalar multiplication followed by repeated addition.

// // The ten properties listed on this page — four for addition, four for scalar multiplication, plus two distributive laws — are not arbitrary. They are precisely the axioms that define a [vector space](!/linear-algebra/vector-spaces/axioms). Any collection of objects that satisfies these rules qualifies as a vector space, whether the objects are arrows in $\\mathbb{R}^3$, polynomials, matrices, or functions. The vectors in $\\mathbb{R}^n$ studied throughout this section are the most concrete example, but the algebraic structure they exhibit extends far beyond ordered tuples of numbers.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `Operations at a Glance`,
// //     content: `The page treated addition, subtraction, and scalar multiplication one at a time, presenting each through three lenses — a component formula, a geometric picture, and a list of algebraic rules that the operation satisfies. The table below collects all three operations across those three views in a single place, making explicit the parallel structure that runs through the page and showing where each operation borrows from or extends the others.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj4 aggregation, obj5 aggregation, obj7 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Vector Addition`,
//     content: `Adding two vectors means pairing up their components and summing each pair independently. For $\\mathbf{a} = (a_1, a_2, \\ldots, a_n)$ and $\\mathbf{b} = (b_1, b_2, \\ldots, b_n)$ in the same $\\mathbb{R}^n$:

// @academic[formula_callout:Vector Addition
// $$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$$
// /linear-algebra/formulas#vector_addition]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The result is again a vector in $\\mathbb{R}^n$ — addition does not change the dimension. Both inputs must belong to the same space; adding a vector in $\\mathbb{R}^2$ to a vector in $\\mathbb{R}^3$ is undefined because there is no way to match up the components.

// Geometrically, vector addition has two equivalent visualizations. In the tip-to-tail method, the tail of $\\mathbf{b}$ is placed at the head of $\\mathbf{a}$, and the sum $\\mathbf{a} + \\mathbf{b}$ is the vector running from the tail of $\\mathbf{a}$ to the head of $\\mathbf{b}$. In the parallelogram method, both vectors share a common tail, and the sum is the diagonal of the parallelogram they form. The two constructions always yield the same result, and each highlights a different aspect of addition: tip-to-tail emphasizes sequential displacement, while the parallelogram makes the symmetry between $\\mathbf{a}$ and $\\mathbf{b}$ visually explicit.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Properties of Addition`,
//     content: `Vector addition obeys four algebraic rules that govern how sums behave. Each has a geometric counterpart that can be verified by drawing the vectors involved.

// ## Commutativity

// $$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$$

// The order in which two vectors are added does not affect the result. Geometrically, the parallelogram has the same diagonal regardless of which vector is placed first. At the component level, this follows directly from commutativity of real number addition: $a_i + b_i = b_i + a_i$ for every component.

// ## Associativity

// $$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$$

// When adding three or more vectors, grouping does not matter. The tip-to-tail construction confirms this: chaining $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$ end to end produces the same resultant vector no matter which pair is summed first. This property allows sums of multiple vectors to be written without parentheses.

// ## Additive Identity

// $$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$$

// The zero vector $\\mathbf{0} = (0, 0, \\ldots, 0)$ leaves any vector unchanged under addition. It functions as the neutral element: adding it contributes nothing to any component. Geometrically, the zero vector is a point with no length and no direction — appending it tip-to-tail adds no displacement.

// ## Additive Inverse

// $$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$$

// Every vector $\\mathbf{a}$ has a corresponding vector $-\\mathbf{a} = (-a_1, -a_2, \\ldots, -a_n)$ that cancels it exactly. The inverse has the same [magnitude](!/linear-algebra/vectors/magnitude) as $\\mathbf{a}$ but points in the opposite direction. Adding a vector to its inverse returns to the origin — the displacements undo each other completely.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Vector Subtraction`,
//     content: `Subtraction is not an independent operation — it is addition combined with negation. The difference $\\mathbf{a} - \\mathbf{b}$ is defined as:

// @academic[formula_callout:Vector Subtraction
// $$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b}) = (a_1 - b_1,\\ a_2 - b_2,\\ \\ldots,\\ a_n - b_n)$$
// /linear-algebra/formulas#vector_subtraction]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Reducing subtraction to addition and negation means that all four properties of addition — commutativity, associativity, identity, and inverse — carry over automatically. No separate set of rules is needed.

// The geometric picture of subtraction is particularly useful. When $\\mathbf{a}$ and $\\mathbf{b}$ are drawn from a common tail, the difference $\\mathbf{a} - \\mathbf{b}$ is the vector pointing from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$. This interpretation connects subtraction directly to distance: the length of $\\mathbf{a} - \\mathbf{b}$ is the Euclidean distance between the heads of the two vectors, formalized as $d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\|$ on the [magnitude](!/linear-algebra/vectors/magnitude) page.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Scalar Multiplication`,
//     content: `Scalar multiplication takes a real number $c$ and a vector $\\mathbf{a}$ and scales every component by $c$:

// @academic[formula_callout:Scalar Multiplication of Vectors
// $$c\\mathbf{a} = (ca_1,\\ ca_2,\\ \\ldots,\\ ca_n)$$
// /linear-algebra/formulas#scalar_multiplication_of_vectors]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The result is always a vector in the same $\\mathbb{R}^n$. Geometrically, scalar multiplication changes the length of the vector by a factor of $|c|$ while preserving or reversing its direction depending on the sign of $c$.

// When $c > 0$, the scaled vector $c\\mathbf{a}$ points in the same direction as $\\mathbf{a}$. If $c > 1$, the vector stretches; if $0 < c < 1$, it compresses. When $c < 0$, the direction flips — the scaled vector points opposite to $\\mathbf{a}$, with its length multiplied by $|c|$. The boundary case $c = 0$ collapses any vector to the zero vector: $0\\mathbf{a} = \\mathbf{0}$.

// Because scalar multiplication only ever stretches, compresses, or reverses a vector along its own line, the result $c\\mathbf{a}$ is always [parallel](!/linear-algebra/vectors/properties) to $\\mathbf{a}$ (provided $\\mathbf{a} \\neq \\mathbf{0}$). This observation becomes important later: two vectors are parallel precisely when one is a scalar multiple of the other.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Properties of Scalar Multiplication`,
//     content: `Scalar multiplication satisfies its own set of algebraic rules that describe how scalars and vectors interact. Combined with the properties of addition, these rules form the complete algebraic framework for working with vectors.

// ## Associativity with Scalars

// $$c(d\\mathbf{a}) = (cd)\\mathbf{a}$$

// Scaling a vector by $d$ and then by $c$ produces the same result as scaling once by the product $cd$. The operations collapse into a single multiplication on the scalar side.

// ## Distributivity over Vector Addition

// $$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$$

// A scalar applied to a sum distributes across both terms. Geometrically, scaling the diagonal of a parallelogram by $c$ yields the same vector as scaling both sides by $c$ and then forming the new parallelogram.

// ## Distributivity over Scalar Addition

// $$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$$

// Two scalars summed before multiplication produce the same result as two separate scalings added afterward. This rule links the arithmetic of real numbers to the algebra of vectors.

// ## Multiplicative Identity

// $$1\\mathbf{a} = \\mathbf{a}$$

// Scaling by $1$ leaves a vector unchanged. This ensures that the scalar $1$ acts neutrally, just as the zero vector acts neutrally under addition.

// ## Consequences

// Two special cases follow immediately from these rules. Setting $c = 0$ gives $0\\mathbf{a} = \\mathbf{0}$: scaling any vector by zero produces the zero vector. Setting $c = -1$ gives $(-1)\\mathbf{a} = -\\mathbf{a}$: scaling by $-1$ produces the additive inverse. Neither fact requires a separate axiom — both are consequences of the properties above.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `The Algebraic Foundation`,
//     content: `Addition and scalar multiplication are not just two operations among many — they are the two operations on which the entire algebraic theory of vectors rests. Every other construction in this section is built from them. The [dot product](!/linear-algebra/vectors/dot-product) multiplies corresponding components and sums the results — a sequence of scalar multiplications followed by real-number addition. The [cross product](!/linear-algebra/vectors/cross-product) combines components through differences of pairwise products — again, scalar multiplication and addition in a specific pattern. A [linear combination](!/linear-algebra/vectors/linear-combinations) $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$ is nothing more than repeated scalar multiplication followed by repeated addition.

// The ten properties listed on this page — four for addition, four for scalar multiplication, plus two distributive laws — are not arbitrary. They are precisely the axioms that define a [vector space](!/linear-algebra/vector-spaces/axioms). Any collection of objects that satisfies these rules qualifies as a vector space, whether the objects are arrows in $\\mathbb{R}^3$, polynomials, matrices, or functions. The vectors in $\\mathbb{R}^n$ studied throughout this section are the most concrete example, but the algebraic structure they exhibit extends far beyond ordered tuples of numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Operations at a Glance`,
//     content: `The page treated addition, subtraction, and scalar multiplication one at a time, presenting each through three lenses — a component formula, a geometric picture, and a list of algebraic rules that the operation satisfies. The table below collects all three operations across those three views in a single place, making explicit the parallel structure that runs through the page and showing where each operation borrows from or extends the others.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

//  const introContent = {
//      id: `intro`,
//   title: `The Three Operations That Define Vector Algebra`,
//   content: `Addition, subtraction, and scalar multiplication are the operations that give vectors their algebraic structure. Each works component by component, each preserves the dimension of the input, and each carries a geometric interpretation that reinforces the computation. Together, they satisfy a precise set of rules — commutativity, associativity, distributivity — that make vector algebra predictable and consistent. Every other operation in this section, from the [dot product](!/linear-algebra/vectors/dot-product) to [linear combinations](!/linear-algebra/vectors/linear-combinations), is built on top of these three.`,
// };

// const faqQuestions = {
//   obj1: {
//     question: "How do you add two vectors?",
//     answer: "Add corresponding components: a + b = (a₁ + b₁, a₂ + b₂, ..., aₙ + bₙ). Both vectors must be in the same ℝⁿ. Geometrically, use tip-to-tail (place b's tail at a's head) or parallelogram method (sum is the diagonal).",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What are the properties of vector addition?",
//     answer: "Vector addition is commutative (a + b = b + a), associative ((a + b) + c = a + (b + c)), has an identity (a + 0 = a), and every vector has an inverse (a + (-a) = 0). These mirror real number addition.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you subtract vectors?",
//     answer: "Subtraction is addition plus negation: a - b = a + (-b) = (a₁ - b₁, a₂ - b₂, ...). Geometrically, a - b points from the tip of b to the tip of a when both share a common tail. Its length gives the distance between the vectors.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is scalar multiplication of a vector?",
//     answer: "Multiply each component by the scalar c: ca = (ca₁, ca₂, ..., caₙ). When c > 0, the vector stretches or compresses in the same direction. When c < 0, it also reverses direction. When c = 0, the result is the zero vector.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What are the properties of scalar multiplication?",
//     answer: "Scalar multiplication is associative with scalars (c(da) = (cd)a), distributes over vector addition (c(a + b) = ca + cb) and scalar addition ((c + d)a = ca + da), and has identity 1a = a. Setting c = 0 gives 0a = 0; c = -1 gives the additive inverse.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "Why are addition and scalar multiplication fundamental?",
//     answer: "All other vector operations build from these two. The dot product uses component multiplication and addition. Linear combinations are repeated scalar multiplication and addition. The ten properties (4 for addition, 4 for scalar multiplication, 2 distributive) define vector spaces.",
//     sectionId: "6"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Basic Vector Operations",
//     "description": "Master vector addition, subtraction, and scalar multiplication. Learn component-wise formulas, geometric methods (tip-to-tail, parallelogram), and algebraic properties that define vector spaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vectors/basic-operations",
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
//       "name": "Basic Vector Operations"
//     },
//     "teaches": [
//       "Vector addition and its properties",
//       "Tip-to-tail and parallelogram methods",
//       "Vector subtraction as addition of inverse",
//       "Scalar multiplication",
//       "Distributive and associative properties",
//       "Foundation for vector space axioms"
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
//         "name": "Basic Vector Operations",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors/basic-operations"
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
//     obj4Table,
//     obj5Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Vector Operations: Addition, Subtraction & Scaling | Learn Math Class",
//       description: "Master vector addition, subtraction, and scalar multiplication. Learn component-wise formulas, geometric methods (tip-to-tail, parallelogram), and algebraic properties that define vector spaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vectors/basic-operations",
//       name: "Basic Vector Operations"
//     },
//   }
// }
//    }
// export default function BasicVectorOperationsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj4Table,
//   obj5Table,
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
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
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
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Basic Operations on Vectors</h1>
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


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj4 aggregation, obj5 aggregation, obj7 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import vectorAdditionDiagrams from '@/app/components/linear-algebra copy/matrix/vectorAdditionDiagrams'
import vectorScalarDiagrams from '@/app/components/linear-algebra copy/matrix/vectorScalarDiagrams'
import renderVectorArrowsV2 from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows.v2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laVectorsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vectors'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The three operations that define vector algebra: addition, subtraction and scalar multiplication. The page gives the component-wise formulas and the geometric methods (tip-to-tail and parallelogram), and lists the eight laws the operations obey, the foundation of every vector space.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="50" x2="32.65835921350013" y2="38.67082039324994" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="34.0,38.0 31.4,41.3 29.8,38.1" fill="#185FA5"/><line x1="34" y1="38" x2="56.576975052924226" y2="45.525658350974744" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="58.0,46.0 53.8,46.5 55.0,43.1" fill="#854F0B"/><line x1="10" y1="50" x2="56.50518136263268" y2="46.12456821978061" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><polygon points="58.0,46.0 54.4,48.1 54.1,44.5" fill="#27500A"/><text x="20" y="40" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">u</text><text x="48" y="38" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">v</text><text x="34" y="56" font-family="Georgia,serif" font-size="7" fill="#27500A" text-anchor="middle" font-style="italic">u + v</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">add, subtract, scale</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Properties of Addition"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"Commutativity","values":{"c1":"a + b = b + a","c2":"order does not affect the sum"}},{"id":"r2","name":"Associativity","values":{"c1":"(a + b) + c = a + (b + c)","c2":"grouping does not matter; parentheses become optional"}},{"id":"r3","name":"Additive identity","values":{"c1":"a + 0 = a","c2":"the zero vector leaves any vector unchanged"}},{"id":"r4","name":"Additive inverse","values":{"c1":"a + (−a) = 0","c2":"every vector has a unique negation, same length, opposite direction"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Properties of Scalar Multiplication"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"Associativity with scalars","values":{"c1":"c(da) = (cd)a","c2":"repeated scalings collapse to a single multiplication"}},{"id":"r2","name":"Distributivity over vector addition","values":{"c1":"c(a + b) = ca + cb","c2":"a scalar spreads across each term of a vector sum"}},{"id":"r3","name":"Distributivity over scalar addition","values":{"c1":"(c + d)a = ca + da","c2":"a sum of scalars splits into two separate scalings of the same vector"}},{"id":"r4","name":"Multiplicative identity","values":{"c1":"1a = a","c2":"scaling by 1 leaves any vector unchanged"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Scalar Multiplication"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Case","features":[{"id":"c1","name":"Effect on length","type":"text"},{"id":"c2","name":"Effect on direction","type":"text"}],"items":[{"id":"r1","name":"c > 1","values":{"c1":"stretches by factor |c|","c2":"same as a"}},{"id":"r2","name":"0 < c < 1","values":{"c1":"compresses by factor |c|","c2":"same as a"}},{"id":"r3","name":"c < 0","values":{"c1":"scales by factor |c|","c2":"reversed (opposite to a)"}},{"id":"r4","name":"c = 0","values":{"c1":"collapses to zero","c2":"undefined — result is the zero vector"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Vector methods", items: [
      { skill: "Add or subtract vectors", href: "/linear-algebra/vectors/methods#vector-addition", desc: "Two vectors of the same dimension joined by $+$ or $-$: $(3, -1, 2) + (1, 4, -5)$, $\\mathbf{u} - \\mathbf{v}$.", level: "atomic" },
      { skill: "Multiply a vector by a scalar", href: "/linear-algebra/vectors/methods#scalar-multiplication", desc: "A number in front of a vector: $-3(2, -1, 4)$, $\\tfrac{1}{2}\\mathbf{v}$, $5\\mathbf{u}$.", level: "atomic" },
    ] },
  ],
  hub: { href: "/linear-algebra/vectors/methods", label: "All vector methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vectors/basic-operations')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/linear-algebra/vectors/basic-operations')

 const keyWords = [
  "vector addition",
  "vector subtraction",
  "scalar multiplication",
  "add vectors",
  "vector operations",
  "tip to tail method",
  "parallelogram method",
  "vector properties",
  "commutative vector addition",
  "distributive property vectors",
  "zero vector",
  "additive inverse vector",
  "scale a vector",
  "vector algebra"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: 4 properties of vector addition
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + b = b + a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order does not affect the sum</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Associativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b) + c = a + (b + c)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grouping does not matter; parentheses become optional</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additive identity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + 0 = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero vector leaves any vector unchanged</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Additive inverse</td>
      <td style="padding: 12px 15px; color: #34495e;">a + (&minus;a) = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">every vector has a unique negation, same length, opposite direction</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — aggregation (lookup): scalar sign cases
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Case</th>
      <th style="${tableHeaders.aggregation}">Effect on length</th>
      <th style="${tableHeaders.aggregation}">Effect on direction</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">c &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretches by factor |c|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; c &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compresses by factor |c|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">c &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales by factor |c|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversed (opposite to a)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">c = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">collapses to zero</td>
      <td style="padding: 12px 15px; color: #34495e;">undefined &mdash; result is the zero vector</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: 4 properties of scalar multiplication
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Associativity with scalars</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(da) = (cd)a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">repeated scalings collapse to a single multiplication</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributivity over vector addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(a + b) = ca + cb</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a scalar spreads across each term of a vector sum</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributivity over scalar addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(c + d)a = ca + da</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a sum of scalars splits into two separate scalings of the same vector</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiplicative identity</td>
      <td style="padding: 12px 15px; color: #34495e;">1a = a</td>
      <td style="padding: 12px 15px; color: #34495e;">scaling by 1 leaves any vector unchanged</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — summary capstone: 3 operations × 3 modes
  // obj6 — the eight laws that make ℝⁿ a vector space, drawn from sections 2 and 5
  const operationLaws = {
    kicker: 'Vectors \u00B7 algebraic foundation',
    title: 'The eight laws the operations obey',
    tallyLabel: 'laws',
    intro: 'Four govern addition, four govern scalar multiplication. Together with closure they are exactly the [vector space axioms](!/linear-algebra/vector-spaces/axioms) \u2014 which is why anything proved from them holds for polynomials and matrices too, not just arrows.',
    footnote: 'Every law here is unconditional in $\\mathbb{R}^n$, which is what makes the space well behaved and also what makes it unremarkable. The interesting cases are elsewhere: [matrix multiplication](!/linear-algebra/matrix/operations) breaks commutativity and cancellation, and the [dot product](!/linear-algebra/vectors/dot-product) breaks closure. Seeing what a space looks like when nothing fails is what makes those failures legible.',
    laws: [
      {
        name: 'Commutativity of addition',
        anchor: '#2',
        statement: '$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$',
        verdict: 'holds',
        requires: 'component-wise, so it inherits from $\\mathbb{R}$',
        note: 'Order of addition does not matter. Geometrically, the parallelogram is the same figure traversed two ways \u2014 tip-to-tail in either order lands on the same diagonal.',
      },
      {
        name: 'Associativity of addition',
        anchor: '#2',
        statement: '$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$',
        verdict: 'holds',
        requires: 'any three vectors in the same $\\mathbb{R}^n$',
        note: 'Grouping does not matter, so a chain of additions needs no parentheses. This is what lets [linear combinations](!/linear-algebra/vectors/linear-combinations) be written as a single sum.',
      },
      {
        name: 'Additive identity',
        anchor: '#2',
        statement: '$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$',
        verdict: 'holds',
        requires: '$\\mathbf{0}$ the vector of all zeros',
        note: 'The zero vector leaves everything unchanged. It is the origin \u2014 the one point every [subspace](!/linear-algebra/vector-spaces/subspaces) must contain, since without it there is no identity to add.',
      },
      {
        name: 'Additive inverse',
        anchor: '#2',
        statement: '$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$',
        verdict: 'holds',
        requires: 'one inverse per vector',
        note: 'Every vector can be undone by the arrow pointing the opposite way. This is what makes subtraction definable at all \u2014 $\\mathbf{a} - \\mathbf{b}$ is shorthand for $\\mathbf{a} + (-\\mathbf{b})$, not a separate operation.',
      },
      {
        name: 'Associativity with scalars',
        anchor: '#5',
        statement: '$c(d\\mathbf{a}) = (cd)\\mathbf{a}$',
        verdict: 'holds',
        requires: 'any scalars $c, d$',
        note: 'Scaling twice equals scaling once by the product. Note the two multiplications are different operations \u2014 $cd$ happens between numbers, $c(d\\mathbf{a})$ between a number and a vector \u2014 and the law is the claim that they agree.',
      },
      {
        name: 'Distributivity over vector addition',
        anchor: '#5',
        statement: '$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$',
        verdict: 'holds',
        requires: 'any scalar $c$',
        note: 'Scaling spreads over a sum of vectors. Together with the next law this is precisely what [linearity](!/linear-algebra/transformations/properties) demands of a transformation \u2014 the definition is these two conditions and nothing more.',
      },
      {
        name: 'Distributivity over scalar addition',
        anchor: '#5',
        statement: '$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$',
        verdict: 'holds',
        requires: 'any scalars $c, d$',
        note: 'The mirror of the law above \u2014 spreading over a sum of scalars rather than of vectors. Both are needed, and neither follows from the other.',
      },
      {
        name: 'Multiplicative identity',
        anchor: '#5',
        statement: '$1\\mathbf{a} = \\mathbf{a}$',
        verdict: 'holds',
        requires: '$1$ the scalar identity',
        commonError: 'dismissing this as trivial \u2014 without it, defining $c\\mathbf{a} = \\mathbf{0}$ for every $c$ satisfies all seven laws above',
        note: 'The one that looks like it need not be stated. It is what ties the scalars to the vectors: drop it and scaling could collapse everything to $\\mathbf{0}$ while every other law still held.',
      },
    ],
  }


  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Component formula</th>
      <th style="${tableHeaders.summary}">Geometric picture</th>
      <th style="${tableHeaders.summary}">Algebraic rules</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + b = (a&#8321; + b&#8321;, &hellip;, a&#8345; + b&#8345;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tip-to-tail chain or parallelogram diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; identity 0; inverse &minus;a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &minus; b = (a&#8321; &minus; b&#8321;, &hellip;, a&#8345; &minus; b&#8345;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arrow from tip of b to tip of a (common tail)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">defined as a + (&minus;b); inherits all addition rules</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Scalar multiplication</td>
      <td style="padding: 12px 15px; color: #34495e;">ca = (ca&#8321;, &hellip;, ca&#8345;)</td>
      <td style="padding: 12px 15px; color: #34495e;">scales length by |c|; reverses direction if c &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">associative with scalars; distributive (both ways); identity 1</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS ----------

//  const sectionsContent = {
//   obj1: {
//     title: `Vector Addition`,
//     content: `Adding two vectors means pairing up their components and summing each pair independently. For $\\mathbf{a} = (a_1, a_2, \\ldots, a_n)$ and $\\mathbf{b} = (b_1, b_2, \\ldots, b_n)$ in the same $\\mathbb{R}^n$:

// $$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$$

// The result is again a vector in $\\mathbb{R}^n$ — addition does not change the dimension. Both inputs must belong to the same space; adding a vector in $\\mathbb{R}^2$ to a vector in $\\mathbb{R}^3$ is undefined because there is no way to match up the components.

// Geometrically, vector addition has two equivalent visualizations. In the tip-to-tail method, the tail of $\\mathbf{b}$ is placed at the head of $\\mathbf{a}$, and the sum $\\mathbf{a} + \\mathbf{b}$ is the vector running from the tail of $\\mathbf{a}$ to the head of $\\mathbf{b}$. In the parallelogram method, both vectors share a common tail, and the sum is the diagonal of the parallelogram they form. The two constructions always yield the same result, and each highlights a different aspect of addition: tip-to-tail emphasizes sequential displacement, while the parallelogram makes the symmetry between $\\mathbf{a}$ and $\\mathbf{b}$ visually explicit.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Properties of Addition`,
//     content: `Vector addition obeys four algebraic rules that govern how sums behave. Each has a geometric counterpart that can be verified by drawing the vectors involved.

// ## Commutativity

// $$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$$

// The order in which two vectors are added does not affect the result. Geometrically, the parallelogram has the same diagonal regardless of which vector is placed first. At the component level, this follows directly from commutativity of real number addition: $a_i + b_i = b_i + a_i$ for every component.

// ## Associativity

// $$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$$

// When adding three or more vectors, grouping does not matter. The tip-to-tail construction confirms this: chaining $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$ end to end produces the same resultant vector no matter which pair is summed first. This property allows sums of multiple vectors to be written without parentheses.

// ## Additive Identity

// $$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$$

// The zero vector $\\mathbf{0} = (0, 0, \\ldots, 0)$ leaves any vector unchanged under addition. It functions as the neutral element: adding it contributes nothing to any component. Geometrically, the zero vector is a point with no length and no direction — appending it tip-to-tail adds no displacement.

// ## Additive Inverse

// $$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$$

// Every vector $\\mathbf{a}$ has a corresponding vector $-\\mathbf{a} = (-a_1, -a_2, \\ldots, -a_n)$ that cancels it exactly. The inverse has the same [magnitude](!/linear-algebra/vectors/magnitude) as $\\mathbf{a}$ but points in the opposite direction. Adding a vector to its inverse returns to the origin — the displacements undo each other completely.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Vector Subtraction`,
//     content: `Subtraction is not an independent operation — it is addition combined with negation. The difference $\\mathbf{a} - \\mathbf{b}$ is defined as:

// $$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b}) = (a_1 - b_1,\\ a_2 - b_2,\\ \\ldots,\\ a_n - b_n)$$

// Reducing subtraction to addition and negation means that all four properties of addition — commutativity, associativity, identity, and inverse — carry over automatically. No separate set of rules is needed.

// The geometric picture of subtraction is particularly useful. When $\\mathbf{a}$ and $\\mathbf{b}$ are drawn from a common tail, the difference $\\mathbf{a} - \\mathbf{b}$ is the vector pointing from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$. This interpretation connects subtraction directly to distance: the length of $\\mathbf{a} - \\mathbf{b}$ is the Euclidean distance between the heads of the two vectors, formalized as $d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\|$ on the [magnitude](!/linear-algebra/vectors/magnitude) page.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Scalar Multiplication`,
//     content: `Scalar multiplication takes a real number $c$ and a vector $\\mathbf{a}$ and scales every component by $c$:

// $$c\\mathbf{a} = (ca_1,\\ ca_2,\\ \\ldots,\\ ca_n)$$

// The result is always a vector in the same $\\mathbb{R}^n$. Geometrically, scalar multiplication changes the length of the vector by a factor of $|c|$ while preserving or reversing its direction depending on the sign of $c$.

// When $c > 0$, the scaled vector $c\\mathbf{a}$ points in the same direction as $\\mathbf{a}$. If $c > 1$, the vector stretches; if $0 < c < 1$, it compresses. When $c < 0$, the direction flips — the scaled vector points opposite to $\\mathbf{a}$, with its length multiplied by $|c|$. The boundary case $c = 0$ collapses any vector to the zero vector: $0\\mathbf{a} = \\mathbf{0}$.

// Because scalar multiplication only ever stretches, compresses, or reverses a vector along its own line, the result $c\\mathbf{a}$ is always [parallel](!/linear-algebra/vectors/properties) to $\\mathbf{a}$ (provided $\\mathbf{a} \\neq \\mathbf{0}$). This observation becomes important later: two vectors are parallel precisely when one is a scalar multiple of the other.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Properties of Scalar Multiplication`,
//     content: `Scalar multiplication satisfies its own set of algebraic rules that describe how scalars and vectors interact. Combined with the properties of addition, these rules form the complete algebraic framework for working with vectors.

// ## Associativity with Scalars

// $$c(d\\mathbf{a}) = (cd)\\mathbf{a}$$

// Scaling a vector by $d$ and then by $c$ produces the same result as scaling once by the product $cd$. The operations collapse into a single multiplication on the scalar side.

// ## Distributivity over Vector Addition

// $$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$$

// A scalar applied to a sum distributes across both terms. Geometrically, scaling the diagonal of a parallelogram by $c$ yields the same vector as scaling both sides by $c$ and then forming the new parallelogram.

// ## Distributivity over Scalar Addition

// $$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$$

// Two scalars summed before multiplication produce the same result as two separate scalings added afterward. This rule links the arithmetic of real numbers to the algebra of vectors.

// ## Multiplicative Identity

// $$1\\mathbf{a} = \\mathbf{a}$$

// Scaling by $1$ leaves a vector unchanged. This ensures that the scalar $1$ acts neutrally, just as the zero vector acts neutrally under addition.

// ## Consequences

// Two special cases follow immediately from these rules. Setting $c = 0$ gives $0\\mathbf{a} = \\mathbf{0}$: scaling any vector by zero produces the zero vector. Setting $c = -1$ gives $(-1)\\mathbf{a} = -\\mathbf{a}$: scaling by $-1$ produces the additive inverse. Neither fact requires a separate axiom — both are consequences of the properties above.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `The Algebraic Foundation`,
//     content: `Addition and scalar multiplication are not just two operations among many — they are the two operations on which the entire algebraic theory of vectors rests. Every other construction in this section is built from them. The [dot product](!/linear-algebra/vectors/dot-product) multiplies corresponding components and sums the results — a sequence of scalar multiplications followed by real-number addition. The [cross product](!/linear-algebra/vectors/cross-product) combines components through differences of pairwise products — again, scalar multiplication and addition in a specific pattern. A [linear combination](!/linear-algebra/vectors/linear-combinations) $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$ is nothing more than repeated scalar multiplication followed by repeated addition.

// The ten properties listed on this page — four for addition, four for scalar multiplication, plus two distributive laws — are not arbitrary. They are precisely the axioms that define a [vector space](!/linear-algebra/vector-spaces/axioms). Any collection of objects that satisfies these rules qualifies as a vector space, whether the objects are arrows in $\\mathbb{R}^3$, polynomials, matrices, or functions. The vectors in $\\mathbb{R}^n$ studied throughout this section are the most concrete example, but the algebraic structure they exhibit extends far beyond ordered tuples of numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Operations at a Glance`,
//     content: `The page treated addition, subtraction, and scalar multiplication one at a time, presenting each through three lenses — a component formula, a geometric picture, and a list of algebraic rules that the operation satisfies. The table below collects all three operations across those three views in a single place, making explicit the parallel structure that runs through the page and showing where each operation borrows from or extends the others.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj4 aggregation, obj5 aggregation, obj7 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Vector Addition") — template F, two
// descriptions shown to agree. Running instance: two walks, (4, 1) then
// (1, 3), followed on a map and added by components. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages, the formula box and link,
// the pitfall, the addition demo frame and its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciWalkTable = ciTableOpen(['', 'east', 'north']) +
  ciRow(['first walk a', '4', '1']) +
  ciRow(['second walk b', '1', '3'], { shade: true }) +
  ciRow(['end point, arrows placed tip to tail', '5', '4']) +
  ciRow(['components added, a + b', '4 + 1 = 5', '1 + 3 = 4'], { shade: true, last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Vector Addition`,
    content: `Adding two vectors means [pairing up their components and summing each pair](https://calculatematrix.com/vector-calculators/vector-addition-subtraction#algorithm) independently. For $\\mathbf{a} = (a_1, a_2, \\ldots, a_n)$ and $\\mathbf{b} = (b_1, b_2, \\ldots, b_n)$ in the same $\\mathbb{R}^n$:

@academic[formula_callout:Vector Addition
$$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$$
/linear-algebra/formulas#vector_addition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The result is again a vector in $\\mathbb{R}^n$ — addition does not change the dimension. Both inputs must belong to the same space; adding a vector in $\\mathbb{R}^2$ to a vector in $\\mathbb{R}^3$ is undefined because there is no way to match up the components.

Geometrically, vector addition has two equivalent visualizations. In the tip-to-tail method, the tail of $\\mathbf{b}$ is placed at the head of $\\mathbf{a}$, and the sum $\\mathbf{a} + \\mathbf{b}$ is the vector running from the tail of $\\mathbf{a}$ to the head of $\\mathbf{b}$. In the parallelogram method, both vectors share a common tail, and the sum is the diagonal of the parallelogram they form. [The two constructions always yield the same result](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#intuition), and each highlights a different aspect of addition: tip-to-tail emphasizes sequential displacement, while the parallelogram makes the symmetry between $\\mathbf{a}$ and $\\mathbf{b}$ visually explicit.

@academic[pitfall,aside:true,width:35%:Taking the diagonal between the tips
Reading the arrow that joins the two tips as the sum gives, for $\\mathbf{a} = (4, 1)$ and $\\mathbf{b} = (1, 3)$, the vector $\\pm(3, -2)$, which is a difference. The sum is the diagonal from the shared tail: $\\mathbf{a} + \\mathbf{b} = (5, 4)$.
[Read more](!#pitfall-taking-the-diagonal-between-the-tips)]@

Both constructions start from the same two arrows. The parallelogram method in particular puts several segments on the page at once: the two sides drawn from the shared tail, their two translated copies, and two diagonals that cross in the middle. The component formula above is what ties the picture to the algebra, since every segment in the figure can be written in terms of the components of $\\mathbf{a}$ and $\\mathbf{b}$.`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Vector Notation`,
    lead: `How print and blackboard mark a vector differently, what the components and brackets are doing, and the superscript that names a whole space.`,
    entries: [
      {
        id: 'bold-vs-arrow',
        tex: `$\\mathbf{v}$ · $\\vec{v}$`,
        read: `The vector v`,
        means: `The marking exists to separate vectors from scalars at a glance. Print uses bold — this site's convention; handwriting cannot bold, so blackboards and physics texts draw the arrow. Same object, one glyph per medium.`,
        cases: `The zero vector inherits the mark: $\\mathbf{0}$ in **Properties of Addition** below is a vector, while plain $0$ is a number — one equation can legally hold both, and only the typeface tells them apart.`,
        alsoWritten: `Underlined $\\underline{v}$ — the older typescript convention, a typist's instruction to the printer to set bold; still seen in some European texts.`,
        confusedWith: `A scalar. Dropping the mark mid-computation is the commonest linear-algebra writing error — $v$ and $\\mathbf{v}$ answer to different algebra, and $\\frac{\\mathbf{a}}{\\mathbf{b}}$ is meaningless: vectors do not divide.`,
      },
      {
        id: 'components-and-columns',
        tex: `$\\mathbf{v} = (v_1, \\ldots, v_n)$`,
        read: `v with components v-one through v-n`,
        means: `The subscript names a **coordinate slot** — $v_2$ is the second component of one vector, a scalar. Another job for the subscript, alongside the [sequence position](!/algebra/sequences/arithmetic#notation) and [root enumeration](!/algebra/equations/quadratic#notation) uses.`,
        cases: `The tuple $(v_1, \\ldots, v_n)$ and the column $\\begin{bmatrix} v_1 \\\\ \\vdots \\\\ v_n \\end{bmatrix}$ carry the same data; the column form becomes obligatory once matrices enter, because matrix multiplication reads shapes. Row versus column is a real distinction there, not typography.`,
        alsoWritten: `$\\langle v_1, v_2 \\rangle$ — angle-bracket components in some American calculus texts; risky, since the same brackets later mean the inner product.`,
        confusedWith: `A point. $(3, 4)$ names both the point and the vector from the origin to it — same glyphs, and only context says whether it is a location or a displacement.`,
      },
      {
        id: 'rn-space',
        tex: `$\\mathbb{R}^n$`,
        read: `R n — real n-space`,
        means: `Blackboard-bold $\\mathbb{R}$ for the real numbers, superscript $n$ for how many coordinates: $\\mathbb{R}^n$ is the space of all $n$-component real vectors. The membership statement $\\mathbf{v} \\in \\mathbb{R}^3$ is the standard way to declare a vector's size.`,
        cases: `$\\mathbb{R}^2$ is the plane, $\\mathbb{R}^3$ ordinary space. Operations require matching spaces — the same-dimension rule in **Vector Addition** above is written as “both in $\\mathbb{R}^n$”.`,
        alsoWritten: `$\\mathbb{C}^n$ for complex components; the blackboard-bold letter family itself ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$) is catalogued with the [set-theory symbols](!/math-symbols/set-theory).`,
        confusedWith: `A power of a number. The superscript is a Cartesian power — $n$ copies of $\\mathbb{R}$ glued into tuples — not $\\mathbb{R}$ multiplied by itself; there is nothing to multiply.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vectors`,
    parentLabel: `Vectors`,
  },
  obj2: {
    title: `Properties of Addition`,
    content: `Vector addition obeys [four algebraic rules](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#rule-addition-rules) that govern how sums behave. Each has a geometric counterpart that can be verified by drawing the vectors involved.

## Commutativity

@academic[formula_callout:Properties of Addition
$$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$$]@

The order in which two vectors are added does not affect the result. Geometrically, the parallelogram has the same diagonal regardless of which vector is placed first. At the component level, this follows directly from commutativity of real number addition: $a_i + b_i = b_i + a_i$ for every component.

## Associativity

@academic[formula_callout:Properties of Addition
$$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$$]@

When adding three or more vectors, grouping does not matter. The tip-to-tail construction confirms this: chaining $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$ end to end produces the same resultant vector no matter which pair is summed first. This property allows sums of multiple vectors to be written without parentheses.

## Additive Identity

@academic[formula_callout:Properties of Addition
$$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$$]@

The zero vector $\\mathbf{0} = (0, 0, \\ldots, 0)$ leaves any vector unchanged under addition. It functions as the neutral element: adding it contributes nothing to any component. Geometrically, the zero vector is a point with no length and no direction — appending it tip-to-tail adds no displacement.

## Additive Inverse

@academic[formula_callout:Properties of Addition
$$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$$]@

Every vector $\\mathbf{a}$ has a corresponding vector $-\\mathbf{a} = (-a_1, -a_2, \\ldots, -a_n)$ that cancels it exactly. The inverse has the same [magnitude](!/linear-algebra/vectors/magnitude) as $\\mathbf{a}$ but points in the opposite direction. Adding a vector to its inverse returns to the origin — the displacements undo each other completely.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Vector Subtraction`,
    content: `@fact[vector-difference-ignores-origin]@

Subtraction is not an independent operation — it is addition combined with negation. The difference $\\mathbf{a} - \\mathbf{b}$ is defined as:

@academic[formula_callout:Vector Subtraction
$$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b}) = (a_1 - b_1,\\ a_2 - b_2,\\ \\ldots,\\ a_n - b_n)$$
/linear-algebra/formulas#vector_subtraction]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Reducing subtraction to addition and negation means that no separate set of rules is needed: differences are handled by the four properties of addition. Subtraction itself is neither commutative nor associative — $\\mathbf{a} - \\mathbf{b} = -(\\mathbf{b} - \\mathbf{a})$.

@academic[pitfall,aside:true,width:35%:Reversing the order of subtraction
Drawing $\\mathbf{a} - \\mathbf{b}$ from the tip of $\\mathbf{a}$ to the tip of $\\mathbf{b}$ gives, for $\\mathbf{a} = (5, 2)$ and $\\mathbf{b} = (2, 4)$, the vector $(-3, 2)$, which is $\\mathbf{b} - \\mathbf{a}$. The difference is $(5 - 2,\\ 2 - 4) = (3, -2)$.
[Read more](!#pitfall-reversing-the-order-of-subtraction)]@

The geometric picture of subtraction is particularly useful. When $\\mathbf{a}$ and $\\mathbf{b}$ are drawn from a common tail, the difference $\\mathbf{a} - \\mathbf{b}$ is the vector pointing from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$. This interpretation [connects subtraction directly to distance](https://calculatematrix.com/vector-calculators/vector-magnitude#uses): the length of $\\mathbf{a} - \\mathbf{b}$ is the Euclidean distance between the heads of the two vectors, formalized as $d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\|$ on the [magnitude](!/linear-algebra/vectors/magnitude) page.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Scalar Multiplication`,
    content: `@fact[midpoints-make-a-parallelogram]@

Scalar multiplication takes a real number $c$ and a vector $\\mathbf{a}$ and scales every component by $c$:

@academic[formula_callout:Scalar Multiplication of Vectors
$$c\\mathbf{a} = (ca_1,\\ ca_2,\\ \\ldots,\\ ca_n)$$
/linear-algebra/formulas#scalar_multiplication_of_vectors]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The result is always a vector in the same $\\mathbb{R}^n$.

Geometrically, scalar multiplication changes the length of the vector by a factor of $|c|$ while preserving or reversing its direction depending on the sign of $c$. See [a scalar multiple as a stretch](!#scalar-multiple-geometric).

@academic[pitfall,aside:true,width:35%:Giving a negative scalar a negative length
Writing $\\|-2\\mathbf{a}\\| = -2\\|\\mathbf{a}\\|$ for $\\mathbf{a} = (3, 4)$ gives a length of $-10$. But $-2\\mathbf{a} = (-6, -8)$ has length $\\sqrt{36 + 64} = 10 = |-2| \\cdot 5$; the sign only reverses the direction.
[Read more](!#pitfall-giving-a-negative-scalar-a-negative-length)]@

When $c > 0$, the scaled vector $c\\mathbf{a}$ points in the same direction as $\\mathbf{a}$. If $c > 1$, the vector stretches; if $0 < c < 1$, it compresses. When $c < 0$, [the direction flips](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#special-cases) — the scaled vector points opposite to $\\mathbf{a}$, with its length multiplied by $|c|$. The boundary case $c = 0$ collapses any vector to the zero vector: $0\\mathbf{a} = \\mathbf{0}$.

Because scalar multiplication only ever stretches, compresses, or reverses a vector along its own line, the result $c\\mathbf{a}$ is always [parallel](!/linear-algebra/vectors/properties) to $\\mathbf{a}$ (provided $\\mathbf{a} \\neq \\mathbf{0}$). This observation becomes important later: [two vectors are parallel precisely when one is a scalar multiple of the other](https://linearalgebranotes.com/vectors/linear-independence#rule-two-vectors).



Scaling by $\\frac{1}{2}$ also locates midpoints. The point halfway between the tips of $\\mathbf{a}$ and $\\mathbf{b}$ is $\\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a}) = \\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$, the average of the two vectors. The arrow from one midpoint to another is then a difference of two such averages, and comparing those arrows component by component shows whether two segments are parallel and equally long, with no angles or rulers involved.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Properties of Scalar Multiplication`,
    content: `Scalar multiplication satisfies [its own set of algebraic rules](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#rule-scalar-rules) that describe how scalars and vectors interact. Combined with the properties of addition, these rules form the complete algebraic framework for working with vectors.

## Associativity with Scalars

@academic[formula_callout:Properties of Scalar Multiplication
$$c(d\\mathbf{a}) = (cd)\\mathbf{a}$$]@

Scaling a vector by $d$ and then by $c$ produces the same result as scaling once by the product $cd$. The operations collapse into a single multiplication on the scalar side.

## Distributivity over Vector Addition

@academic[formula_callout:Properties of Scalar Multiplication
$$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$$]@

A scalar applied to a sum distributes across both terms. Geometrically, scaling the diagonal of a parallelogram by $c$ yields the same vector as scaling both sides by $c$ and then forming the new parallelogram.

## Distributivity over Scalar Addition

@academic[formula_callout:Properties of Scalar Multiplication
$$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$$]@

Two scalars summed before multiplication produce the same result as two separate scalings added afterward. This rule links the arithmetic of real numbers to the algebra of vectors.

## Multiplicative Identity

@academic[formula_callout:Properties of Scalar Multiplication
$$1\\mathbf{a} = \\mathbf{a}$$]@

Scaling by $1$ leaves a vector unchanged. This ensures that the scalar $1$ acts neutrally, just as the zero vector acts neutrally under addition.

## Consequences

Two special cases follow immediately from these rules. Setting $c = 0$ gives $0\\mathbf{a} = \\mathbf{0}$: scaling any vector by zero produces the zero vector. Setting $c = -1$ gives $(-1)\\mathbf{a} = -\\mathbf{a}$: scaling by $-1$ produces the additive inverse. [Neither fact requires a separate axiom](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#facts) — both are consequences of the properties above.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `The Algebraic Foundation`,
    content: `Addition and scalar multiplication are not just two operations among many — they are the two operations on which the entire algebraic theory of vectors rests. Every other construction in this section is built from them. The [dot product](!/linear-algebra/vectors/dot-product) multiplies corresponding components and sums the results — a sequence of scalar multiplications followed by real-number addition. The [cross product](!/linear-algebra/vectors/cross-product) combines components through differences of pairwise products — again, scalar multiplication and addition in a specific pattern. A [linear combination](!/linear-algebra/vectors/linear-combinations) $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$ is nothing more than repeated scalar multiplication followed by repeated addition.



The eight properties listed on this page — four for addition and four for scalar multiplication, two of them distributive laws — are not arbitrary. Together with closure, they are precisely the axioms that define a [vector space](!/linear-algebra/vector-spaces/axioms). Any collection of objects that satisfies these rules qualifies as a vector space, whether the objects are arrows in $\\mathbb{R}^3$, polynomials, matrices, or functions. The vectors in $\\mathbb{R}^n$ studied throughout this section are [the most concrete example](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#rule-rn-vector-space), but the algebraic structure they exhibit extends far beyond ordered tuples of numbers.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Operations at a Glance`,
    content: `This summary sorts the formulas of the page into the three operations: addition, subtraction and scalar multiplication. Each family opens with a line on its geometric picture and a link to its section, and each formula carries a sentence on what the rule says. The buttons above the cards show one operation at a time.

Addition comes with its component formula and four rules: order and grouping do not matter, the zero vector changes nothing, and every vector has an inverse. Subtraction is adding the inverse, written both ways, so it needs no rules of its own. Scalar multiplication brings its component formula and four rules, two of them distributive laws.`,
    formulaSheetAfter: `Every rule here can be checked one component at a time, because each operation acts on the components separately. When a step looks doubtful, writing out the first component on both sides settles it, and drawing the arrows tip to tail confirms the picture.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for most wrong answers with the basic operations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads the picture of vector arithmetic. The sum is the diagonal from the shared tail, not the arrow between the tips; $\\mathbf{a} - \\mathbf{b}$ subtracts the components of $\\mathbf{b}$ from those of $\\mathbf{a}$; and $\\|c\\mathbf{a}\\| = |c|\\,\\|\\mathbf{a}\\|$, never negative. Building the sum tip-to-tail, or adding $\\mathbf{b}$ back, catches each slip.`,
    link: '',
  },
};

 const introContent = {
     id: `intro`,
  title: `The Three Operations That Define Vector Algebra`,
  content: `Addition, subtraction, and scalar multiplication are the operations that give vectors their algebraic structure. Each works component by component, each preserves the dimension of the input, and each carries a geometric interpretation that reinforces the computation. Together, they satisfy a precise set of rules — commutativity, associativity, distributivity — that make vector algebra predictable and consistent. Every other operation in this section, from the [dot product](!/linear-algebra/vectors/dot-product) to [linear combinations](!/linear-algebra/vectors/linear-combinations), is built on top of these three.

For step-by-step results on your own numbers, use the [vector addition and subtraction](https://calculatematrix.com/vector-calculators/vector-addition-subtraction) calculator on CalculateMatrix.`,
};

// FAQ pass 2026-10-31: kept the three notation questions. Added which
// parallelogram diagonal is the sum (pitfall under "Vector Addition"), the
// midpoint as an average (paragraph and fact box under "Scalar
// Multiplication") and commutativity following from the other seven laws
// (fact box under "The Algebraic Foundation"). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Does $(3, 4)$ mean a point or a vector?",
    answer: "Both, and only context decides. The same pair of glyphs names the location $(3,4)$ in the plane and the displacement from the origin to it. Nothing in the notation distinguishes a position from an arrow, which is why the surrounding sentence has to say which reading is intended.",
    sectionId: "notation"
  },
  obj2: {
    question: "Can you divide one vector by another?",
    answer: "No. There is no such operation, so $\\frac{\\mathbf{a}}{\\mathbf{b}}$ is meaningless rather than merely difficult. This is also why the bold marking matters: $v$ and $\\mathbf{v}$ obey different algebra, and dropping the mark partway through a computation is the most common writing error in the subject.",
    sectionId: "notation"
  },
  obj3: {
    question: "Is $\\mathbb{R}^3$ the real numbers raised to a power?",
    answer: "No. The superscript counts coordinates rather than repeated multiplication: $\\mathbb{R}^3$ is the set of all triples of real numbers, formed by gluing three copies of $\\mathbb{R}$ together. Nothing is being multiplied, since there is no product of a number system by itself in the ordinary sense.",
    sectionId: "notation"
  },
  obj4: {
    question: "Which diagonal of the parallelogram is $\\mathbf{a} + \\mathbf{b}$?",
    answer: "The one that starts at the shared tail and runs to the opposite corner. The other diagonal, joining the two tips, is a difference: drawn from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$ it is $\\mathbf{a} - \\mathbf{b}$. For $\\mathbf{a} = (4, 1)$ and $\\mathbf{b} = (1, 3)$ the sum is $(5, 4)$, while the arrow between the tips is $\\pm(3, -2)$. A tip-to-tail walk settles it: $\\mathbf{a}$ and then $\\mathbf{b}$ ends at $(5, 4)$.",
    sectionId: "1"
  },
  obj5: {
    question: "How do you find the midpoint between the tips of two vectors?",
    answer: "Average them: the midpoint is $\\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$. Walk to the tip of $\\mathbf{a}$, then halfway along $\\mathbf{b} - \\mathbf{a}$, and $\\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a}) = \\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$. The same move proves geometry without angles: joining the midpoints of the four sides of any quadrilateral $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}, \\mathbf{d}$ gives a parallelogram, because two opposite sides of the inner figure both equal $\\frac{1}{2}(\\mathbf{c} - \\mathbf{a})$.",
    sectionId: "4"
  },
  obj6: {
    question: "Does commutativity of vector addition have to be assumed?",
    answer: "No, it follows from the other seven laws. Expand $(1 + 1)(\\mathbf{a} + \\mathbf{b})$ two ways: distributing the sum of scalars first gives $\\mathbf{a} + \\mathbf{b} + \\mathbf{a} + \\mathbf{b}$, distributing over the sum of vectors first gives $\\mathbf{a} + \\mathbf{a} + \\mathbf{b} + \\mathbf{b}$. Cancelling the first $\\mathbf{a}$ and the last $\\mathbf{b}$ on both sides, with inverses and associativity, leaves $\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Basic Vector Operations",
    "description": "Master vector addition, subtraction, and scalar multiplication. Learn component-wise formulas, geometric methods (tip-to-tail, parallelogram), and algebraic properties that define vector spaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/vectors/basic-operations",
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
      "name": "Basic Vector Operations"
    },
    "teaches": [
      "Vector addition and its properties",
      "Tip-to-tail and parallelogram methods",
      "Vector subtraction as addition of inverse",
      "Scalar multiplication",
      "Distributive and associative properties",
      "Foundation for vector space axioms"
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
        "name": "Basic Vector Operations",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors/basic-operations"
      }
    ]
  },
}

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Page-theme palette (owner, 2026-09-28): site blue / navy / amber, not the tools' orange-cyan-green.
  const vaPageStyle = { a: '#2563EB', b: '#06357A', result: '#B45309', negation: '#C0392B', text: '#1E3A5F' };
  const vaSumRoutes = {
    kind: 'sum', a: [4, 1], b: [1, 3], style: vaPageStyle,
    svgTitle: 'a + b and b + a: two routes to the same diagonal',
    labels: [['a', 2.1, 0.2, 'a'], ['b', 4.75, 2.3, 'b', 'start'], ['b', 0.42, 1.7, 'b', 'end'], ['a', 2.9, 3.75, 'a'], ['a + b = b + a', 5.2, 4.3, 'result', 'start']],
    notes: ['dashed: the same vector, moved to the other one\u2019s tip'],
    caption: 'a then b, or b then a: the same diagonal',
  };
  const vaDifferenceTips = {
    kind: 'difference', a: [5, 2], b: [2, 4], style: vaPageStyle,
    svgTitle: 'a \u2212 b runs from the tip of b to the tip of a',
    labels: [['a = (5, 2)', 3.2, 0.75, 'a', 'start'], ['b = (2, 4)', 1.45, 2.4, 'b', 'start'], ['a \u2212 b = (3, \u22122)', 3.75, 3.35, 'result', 'start']],
    notes: ['b followed by a \u2212 b lands on a, so b + (a \u2212 b) = a', 'its length, \u221a13, is the distance between the two tips'],
    caption: 'a \u2212 b runs from the tip of b to the tip of a',
  };

  const conceptIntroFigures = {
    walkTable: ciWalkTable,
  };

  const demoUnits = {
    // Section 1 defines addition componentwise, so the symbolic
    // tool is the match: it fills one slot at a time.
    addition: demoUnitFrame({
      svg: vectorAdditionDiagrams.done,
      caption: 'u + v, every component settled',
      text: 'Each slot of the result was filled from the matching pair above it and nothing else &#8212; the third entry never consulted the first. That independence is the whole reason addition needs both vectors to have the same length, and the reason it costs one addition per component. Step through it slot by slot, or switch to subtraction, on the',
      href: '/linear-algebra/visual-tools/vector-addition',
      linkText: 'vector addition visualizer',
    }),
    scalar: demoUnitFrame({
      svg: vectorScalarDiagrams.done,
      caption: 'cv, every component scaled',
      text: 'One number has reached every entry: each component of the result is the matching component multiplied by the same scalar. Nothing has been mixed between slots, which is why scaling changes a vector\'s length and possibly its direction but never tilts it off its own line. Try a negative scalar and watch the arrow flip on the',
      href: '/linear-algebra/visual-tools/vector-scalar-multiplication',
      linkText: 'scalar multiplication visualizer',
    }),
    sumRoutes: demoUnitFrame({
      svg: renderVectorArrowsV2(vaSumRoutes),
      caption: 'Commutativity, drawn',
      text: 'Walk a first and then b (lower route), or b first and then a (upper route): both walks end at the same point, the far corner of the parallelogram that a and b span. The amber diagonal from O to that corner is a + b, and it is also b + a. The dashed arrows are not new vectors &#8212; they are a and b moved so that each starts where the other ends.',
    }),
    differenceTips: demoUnitFrame({
      svg: renderVectorArrowsV2(vaDifferenceTips),
      caption: 'Subtraction as the arrow between two tips',
      text: 'With a and b drawn from the same point, a &#8722; b is the amber arrow from the tip of b to the tip of a. Check it tip-to-tail: walk b, then a &#8722; b, and you arrive at the tip of a, so b + (a &#8722; b) = a. Here a &#8722; b = (5 &#8722; 2, 2 &#8722; 4) = (3, &#8722;2), and its length &#8730;13 is exactly how far apart the two tips are.',
    }),
  };


  // MistakeFix batch 24, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-diagonal-between-the-tips', name: `Taking the diagonal between the tips`, errorAt: 1,
        what: `In the parallelogram method, $\\mathbf{a}$ and $\\mathbf{b}$ are drawn from a shared tail, and the arrow joining their two tips is read off as the sum. That arrow is a diagonal of the same parallelogram, but it is the wrong one.`,
        wrong: [`For $\\mathbf{a} = (4, 1)$ and $\\mathbf{b} = (1, 3)$,`, `The arrow from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$ is
$$(4 - 1,\\ 1 - 3) = (3, -2)$$`, `And this is taken as $\\mathbf{a} + \\mathbf{b}$.`],
        right: [`For $\\mathbf{a} = (4, 1)$ and $\\mathbf{b} = (1, 3)$,`, `The sum is the diagonal that starts at the shared tail and ends at the opposite corner.`, `$$\\mathbf{a} + \\mathbf{b} = (4 + 1,\\ 1 + 3) = (5, 4)$$`, `The arrow between the tips is $\\mathbf{a} - \\mathbf{b} = (3, -2)$, the difference.`],
        why: `Both diagonals are drawn from the same two arrows, and the one joining the tips looks like the natural link between $\\mathbf{a}$ and $\\mathbf{b}$.`,
        check: `[Build the sum tip-to-tail](https://calculatematrix.com/vector-calculators/vector-addition-subtraction#example). Walking $\\mathbf{a}$ from the origin ends at $(4, 1)$, and walking $\\mathbf{b}$ from there ends at $(5, 4)$, so the sum must reach $(5, 4)$. The lengths also disagree: $\\|(3, -2)\\| = \\sqrt{13} \\approx 3.61$, while $\\|(5, 4)\\| = \\sqrt{41} \\approx 6.40$.` },
      { id: 'reversing-the-order-of-subtraction', name: `Reversing the order of subtraction`, errorAt: 1,
        what: `The difference $\\mathbf{a} - \\mathbf{b}$ is drawn from the tip of $\\mathbf{a}$ to the tip of $\\mathbf{b}$, or computed by subtracting the components of $\\mathbf{a}$ from those of $\\mathbf{b}$. Both give $\\mathbf{b} - \\mathbf{a}$, the opposite vector.`,
        wrong: [`For $\\mathbf{a} = (5, 2)$ and $\\mathbf{b} = (2, 4)$,`, `$$\\mathbf{a} - \\mathbf{b} = (2 - 5,\\ 4 - 2) = (-3, 2)$$`],
        right: [`For $\\mathbf{a} = (5, 2)$ and $\\mathbf{b} = (2, 4)$,`, `Subtract the components of $\\mathbf{b}$ from those of $\\mathbf{a}$.`, `$$\\mathbf{a} - \\mathbf{b} = (5 - 2,\\ 2 - 4) = (3, -2)$$`, `Drawn from a common tail, this is the arrow from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$.`],
        why: `The expression is read left to right, "from $\\mathbf{a}$ to $\\mathbf{b}$", while the arrow for $\\mathbf{a} - \\mathbf{b}$ ends at $\\mathbf{a}$, the first vector written.`,
        check: `Add $\\mathbf{b}$ back. The result must be $\\mathbf{a}$: $(2, 4) + (3, -2) = (5, 2)$, as it should. The wrong answer gives $(2, 4) + (-3, 2) = (-1, 6)$, which is not $\\mathbf{a}$.` },
      { id: 'giving-a-negative-scalar-a-negative-length', name: `Giving a negative scalar a negative length`, errorAt: 1,
        what: `The length of $c\\mathbf{a}$ is found by multiplying the length of $\\mathbf{a}$ by $c$ itself, so a negative scalar produces a negative length.`,
        wrong: [`For $\\mathbf{a} = (3, 4)$, $\\|\\mathbf{a}\\| = 5$,`, `And
$$\\|-2\\mathbf{a}\\| = -2 \\cdot 5 = -10$$`],
        right: [`For $\\mathbf{a} = (3, 4)$, $\\|\\mathbf{a}\\| = 5$,`, `The length is multiplied by $|c|$.`, `$$-2\\mathbf{a} = (-6, -8),$$
$$\\|-2\\mathbf{a}\\| = \\sqrt{36 + 64} = 10$$
$$= |-2| \\cdot 5$$`, `The minus sign does not shrink anything; it turns $\\mathbf{a}$ around to point the opposite way.`],
        why: `The rule $\\|c\\mathbf{a}\\| = c\\|\\mathbf{a}\\|$ gives the right answer for every positive $c$, so the absolute value gets left out.`,
        check: `A length is never negative. Compute the components of $c\\mathbf{a}$ and take their length directly; the result must equal $|c|$ times $\\|\\mathbf{a}\\|$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'add', name: 'Addition', sub: 'Drawn as a tip-to-tail chain or as the diagonal of a parallelogram, from [vector addition](!#1).', pairs: [
        [{ formula: '$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$', text: 'Adds matching components, so both vectors must be in the same $\\mathbb{R}^n$, as [vector addition](!#1) shows.' },
         { formula: '$\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$', text: 'Commutative: the parallelogram has the same diagonal whichever vector comes first, from [properties of addition](!#2).' }],
        [{ formula: '$(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$', text: 'Associative: the grouping does not matter, so [properties of addition](!#2) lets longer sums drop the brackets.' },
         { formula: '$\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$', text: 'The zero vector is the identity and adds no displacement, as [properties of addition](!#2) explains.' }],
        [{ formula: '$\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$', text: 'Every vector has an inverse $-\\mathbf{a}$ of the same length pointing the opposite way, from [properties of addition](!#2).' }, ''],
      ] },
      { id: 'sub', name: 'Subtraction', sub: 'The arrow from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$ when both start at one tail, from [vector subtraction](!#3).', pairs: [
        [{ formula: '$\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b})$', text: 'Defined as adding the inverse, so it inherits all the addition rules; [vector subtraction](!#3) shows why no new rules are needed.' },
         { formula: '$\\mathbf{a} - \\mathbf{b} = (a_1 - b_1,\\ a_2 - b_2,\\ \\ldots,\\ a_n - b_n)$', text: 'In components, those of $\\mathbf{b}$ are taken away from those of $\\mathbf{a}$, as [vector subtraction](!#3) computes.' }],
      ] },
      { id: 'scale', name: 'Scalar multiplication', sub: 'Scales the length by $|c|$ and reverses the direction when $c < 0$, from [scalar multiplication](!#4).', pairs: [
        [{ formula: '$c\\mathbf{a} = (ca_1,\\ ca_2,\\ \\ldots,\\ ca_n)$', text: 'Multiplies every component by $c$, and the result stays in the same $\\mathbb{R}^n$, as [scalar multiplication](!#4) shows.' },
         { formula: '$c(d\\mathbf{a}) = (cd)\\mathbf{a}$', text: 'Associative with scalars: two scalings collapse into one by the product $cd$, from [properties of scalar multiplication](!#5).' }],
        [{ formula: '$c(\\mathbf{a} + \\mathbf{b}) = c\\mathbf{a} + c\\mathbf{b}$', text: 'Distributive over vector addition: scaling the diagonal of a parallelogram matches scaling both sides, as [properties of scalar multiplication](!#5) explains.' },
         { formula: '$(c + d)\\mathbf{a} = c\\mathbf{a} + d\\mathbf{a}$', text: 'Distributive over scalar addition: adding the scalars first or the scaled vectors afterwards gives the same vector, from [properties of scalar multiplication](!#5).' }],
        [{ formula: '$1\\mathbf{a} = \\mathbf{a}$', text: 'The scalar 1 is the identity and leaves every vector unchanged, as [properties of scalar multiplication](!#5) notes.' }, ''],
      ] },
    ],
  };

  // SpecialCases 2026-11-09: "Two special scalars" (substitute), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    cases: [
      { when: '$c = 0$', result: '$0\\mathbf{a} = \\mathbf{0}$', name: 'Zero vector',
        text: 'Scaling any vector by zero produces the zero vector.' },
      { when: '$c = -1$', result: '$(-1)\\mathbf{a} = -\\mathbf{a}$', name: 'Additive inverse',
        text: 'Scaling by $-1$ produces the additive inverse.' },
    ],
  };

   return {
  props: {
    pageFactData,
    pageTheorems,
    specialCasesData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj4Table,
    obj5Table,
    summaryTable,
    operationLaws,
    faqQuestions,
    schemas,
    seoData: {
      title: "Vector Operations: Addition, Subtraction & Scaling | Learn Math Class",
      description: "Master vector addition, subtraction, and scalar multiplication. Learn component-wise formulas, geometric methods (tip-to-tail, parallelogram), and algebraic properties that define vector spaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vectors/basic-operations",
      name: "Basic Vector Operations"
    },
  }
}
   }
const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function BasicVectorOperationsPage({ pageFactData, pageTheorems, specialCasesData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj4Table,
  obj5Table,
  summaryTable,
  operationLaws,
  faqQuestions,
  schemas,
demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Walk 4 east and 1 north, then 1 east and 3 north. Where do you end up?`,
        content: [
          `Two ways of answering offer themselves: follow the arrows on a map, or add the numbers.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Following the arrows and adding the components give the same point, (5, 4).`,
        content: [
          ciTable('walkTable'),
          `Each component of the end point depends only on the same component of the two walks: the east parts add, and the north parts add.`,
        ],
      },
      {
        id: 'agree',
        lead: `Adding vectors means adding them component by component; the picture is placing the arrows tip to tail.`,
        content: [
          `Geometrically, vector addition has two equivalent visualizations. In the tip-to-tail method, the tail of $\\mathbf{b}$ is placed at the head of $\\mathbf{a}$, and the sum $\\mathbf{a} + \\mathbf{b}$ is the vector running from the tail of $\\mathbf{a}$ to the head of $\\mathbf{b}$. In the parallelogram method, both vectors share a common tail, and the sum is the diagonal of the parallelogram they form. The two constructions always yield the same result, and each highlights a different aspect of addition: tip-to-tail emphasizes sequential displacement, while the parallelogram makes the symmetry between $\\mathbf{a}$ and $\\mathbf{b}$ visually explicit.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **sum** of two vectors $\\mathbf{a}$ and $\\mathbf{b}$ in $\\mathbb{R}^n$ is the vector whose components are the sums of their components: $\\mathbf{a} + \\mathbf{b} = (a_1 + b_1, \\ldots, a_n + b_n)$.`,
        formula: [
          `Adding two vectors means pairing up their components and summing each pair independently. For $\\mathbf{a} = (a_1, a_2, \\ldots, a_n)$ and $\\mathbf{b} = (b_1, b_2, \\ldots, b_n)$ in the same $\\mathbb{R}^n$:`,
          `@academic[formula_callout:Vector Addition
$$\\mathbf{a} + \\mathbf{b} = (a_1 + b_1,\\ a_2 + b_2,\\ \\ldots,\\ a_n + b_n)$$
/linear-algebra/formulas#vector_addition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So $(4, 1) + (1, 3) = (5, 4)$, the end point of the two walks.`,
      },
      {
        id: 'kind',
        lead: `Addition stays inside one space and never mixes the components.`,
        content: [
          `The result is again a vector in $\\mathbb{R}^n$ — addition does not change the dimension. Both inputs must belong to the same space; adding a vector in $\\mathbb{R}^2$ to a vector in $\\mathbb{R}^3$ is undefined because there is no way to match up the components.`,
          <div key={'unit-addition'} dangerouslySetInnerHTML={{ __html: demoUnits.addition }} />,
          `Because the components never interact, everything else about addition — its commutativity, its associativity, the zero vector — follows from the arithmetic of a single slot.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The sum is the diagonal from the shared tail, not the line joining the tips.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Taking the diagonal between the tips
Reading the arrow that joins the two tips as the sum gives, for $\\mathbf{a} = (4, 1)$ and $\\mathbf{b} = (1, 3)$, the vector $\\pm(3, -2)$, which is a difference. The sum is the diagonal from the shared tail: $\\mathbf{a} + \\mathbf{b} = (5, 4)$.
[Read more](!#pitfall-taking-the-diagonal-between-the-tips)]@`,
          `Both constructions start from the same two arrows. The parallelogram method in particular puts several segments on the page at once: the two sides drawn from the shared tail, their two translated copies, and two diagonals that cross in the middle. The component formula above is what ties the picture to the algebra, since every segment in the figure can be written in terms of the components of $\\mathbf{a}$ and $\\mathbf{b}$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the properties of addition, subtraction, scalar multiplication and its properties, the algebraic foundation, an overview of the operations and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          `@fact[clock-vectors-add-to-zero,layout:compact]@`,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          <Theorem key={'thm-vector-sum-geometric'} id="vector-sum-geometric" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={laVectorsNotationSheet}
            current={'/linear-algebra/vectors/basic-operations'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-vector-addition-properties'} id="vector-addition-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-sumRoutes'} dangerouslySetInnerHTML={{ __html: demoUnits.sumRoutes }} />,
          `Because the two routes always meet at the same corner, a sum of vectors can be taken in any order.`,
          <DiagramFrame
            key={'feature-matrix-basic-operations-properties-addition-matrix'}
            id="basic-operations-properties-addition-matrix"
            title="Properties of Addition"
            source="/linear-algebra/vectors/basic-operations"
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
          <div key={'unit-differenceTips'} dangerouslySetInnerHTML={{ __html: demoUnits.differenceTips }} />,
          `Reading a − b as the arrow between two tips is what turns subtraction into a way of measuring distance.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-scalar-multiple-geometric'} id="scalar-multiple-geometric" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-basic-operations-scalar-multiplication-matrix'}
            id="basic-operations-scalar-multiplication-matrix"
            title="Scalar Multiplication"
            source="/linear-algebra/vectors/basic-operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-scalar'} dangerouslySetInnerHTML={{ __html: demoUnits.scalar }} />,
          `Scaling and adding are the only two operations in play here, and the rest of this page is a catalogue of how they behave together.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-vector-scalar-properties'} id="vector-scalar-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'special-cases-scalar-multiplication-special-cases'}
            id="scalar-multiplication-special-cases"
            title="Two special scalars"
            source="/linear-algebra/vectors/basic-operations"
            related={false}
            before={"Each card sets the scalar $c$ to one special value and shows what scaling any vector $\\mathbf{a}$ by it gives."}
            after={"Both results hold for every vector $\\mathbf{a}$ and come from the four scaling rules alone."}
          >
            <SpecialCases data={specialCasesData} variant="substitute" />
          </DiagramFrame>,
          <DiagramFrame
            key={'feature-matrix-basic-operations-properties-scalar-multiplication-matrix'}
            id="basic-operations-properties-scalar-multiplication-matrix"
            title="Properties of Scalar Multiplication"
            source="/linear-algebra/vectors/basic-operations"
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
          <DiagramFrame
            key={'obj6-diagram'}
            id="vector-operation-laws"
            title="The eight laws the operations obey"
            source="/linear-algebra/vectors/basic-operations"
          >
            <PropertyLawCard data={operationLaws} theme="navy" />
          </DiagramFrame>,
          `@academic[punchline:Anything that can be added and scaled under these eight laws is a vector, whether an arrow, a polynomial or a function.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'formula-summary'}
            id="basic-vector-operation-formula-summary"
            title="Basic vector operations"
            source="/linear-algebra/vectors/basic-operations"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.obj7.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-mistakes'}
            id="vector-operation-pitfalls"
            title="Common pitfalls with vector operations"
            source="/linear-algebra/vectors/basic-operations"
            after={sectionsContent.obj8.after}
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
        title:`Vector Operations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Basic Operations on Vectors</h1>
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
   <br/>
   <Sections sections={factSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}