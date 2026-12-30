
// // tables-optimized: v4 | 2026-05-22 | 2 tables (obj3 aggregation, obj7 summary capstone)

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
//   "vector magnitude",
//   "magnitude of a vector",
//   "vector norm",
//   "Euclidean norm",
//   "vector length formula",
//   "unit vector",
//   "normalize vector",
//   "distance between vectors",
//   "magnitude formula",
//   "vector normalization",
//   "triangle inequality vectors",
//   "L2 norm",
//   "vector distance formula",
//   "standard basis vectors"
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

// // obj3 — aggregation: the three structural properties of the Euclidean norm
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Formal statement</th>
//       <th style="${tableHeaders.aggregation}">What it means geometrically</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-negativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>v</b>‖ ≥ 0, with equality if and only if <b>v</b> = <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">length is never negative; only the zero vector has zero length</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖c<b>v</b>‖ = |c|&middot;‖<b>v</b>‖</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar multiplication by c multiplies length by |c|; direction is preserved when c &gt; 0 and reversed when c &lt; 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Triangle inequality</td>
//       <td style="padding: 12px 15px; color: #34495e;">‖<b>a</b> + <b>b</b>‖ ≤ ‖<b>a</b>‖ + ‖<b>b</b>‖</td>
//       <td style="padding: 12px 15px; color: #34495e;">the direct path from start to finish is never longer than the tip-to-tail path; equality only when <b>a</b> and <b>b</b> point the same way</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — summary capstone: the four norm-derived concepts and how each builds on ‖v‖
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Concept</th>
//       <th style="${tableHeaders.summary}">Definition</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//       <th style="${tableHeaders.summary}">Built from the norm by</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Norm ‖<b>v</b>‖</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">length of <b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(v₁² + v₂² + ⋯ + vₙ²)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(the base concept &mdash; everything below is derived from this)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distance d(<b>a</b>, <b>b</b>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight-line distance between two vectors viewed as points</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>a</b> − <b>b</b>‖ = √(Σ(aᵢ − bᵢ)²)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying the norm to the difference <b>a</b> − <b>b</b></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unit vector <b>û</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a vector that carries pure direction with no scale</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>û</b>‖ = 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requiring the norm to equal exactly 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Normalization</td>
//       <td style="padding: 12px 15px; color: #34495e;">turn any nonzero vector into the unit vector pointing the same way</td>
//       <td style="padding: 12px 15px; color: #34495e;"><b>v̂</b> = <b>v</b> / ‖<b>v</b>‖</td>
//       <td style="padding: 12px 15px; color: #34495e;">dividing <b>v</b> by its own norm (undefined for <b>v</b> = <b>0</b>)</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {
// //   obj1: {
// //     title: `Magnitude in Two and Three Dimensions`,
// //     content: `In $\\mathbb{R}^2$, the magnitude of a vector $\\mathbf{v} = (v_1, v_2)$ is the length of the hypotenuse of the right triangle formed by its components:

// // $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}$$

// // This is a direct application of the Pythagorean theorem — the horizontal component $v_1$ and the vertical component $v_2$ form the two legs, and the vector itself is the hypotenuse.

// // In $\\mathbb{R}^3$, the same reasoning applies in two stages. A vector $\\mathbf{v} = (v_1, v_2, v_3)$ can be decomposed into a component in the $xy$-plane with length $\\sqrt{v_1^2 + v_2^2}$ and a vertical component $v_3$. Applying the Pythagorean theorem a second time gives:

// // $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$

// // The geometric intuition is the same in both cases: the magnitude is the straight-line distance from the tail of the vector to its tip. The only difference is the number of perpendicular components being combined.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `The General Norm`,
// //     content: `The pattern from $\\mathbb{R}^2$ and $\\mathbb{R}^3$ extends without modification to any $\\mathbb{R}^n$. For a vector $\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$:

// // $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2} = \\sqrt{\\sum_{i=1}^{n} v_i^2}$$

// // This quantity is called the Euclidean norm, or equivalently the $\\ell^2$ norm. The subscript distinguishes it from other ways of measuring vector size — the $\\ell^1$ norm sums absolute values, the $\\ell^\\infty$ norm takes the largest absolute component — but when "norm" appears without qualification in this section, it always refers to the Euclidean norm.

// // The double-bar notation $\\|\\mathbf{v}\\|$ is standard for the norm. Single bars $|x|$ are reserved for the absolute value of a scalar. The distinction matters: magnitude is a property of vectors, absolute value is a property of numbers, and the notational separation keeps the two from being confused.

// // In dimensions beyond three, the formula cannot be visualized as a geometric length, but it retains the same algebraic role. It measures how far $\\mathbf{v}$ sits from the origin in the coordinate system of $\\mathbb{R}^n$, generalizing the concept of length purely through algebra.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Properties of the Norm`,
// //     content: `The Euclidean norm satisfies three properties that any reasonable notion of length should obey. Together, they are what make the norm a reliable measure of vector size.

// // ## Non-Negativity

// // $$\\|\\mathbf{v}\\| \\geq 0, \\quad \\text{with equality if and only if } \\mathbf{v} = \\mathbf{0}$$

// // The sum of squared components is never negative, and its square root is zero only when every component is zero. Length is always non-negative, and the only vector with zero length is the zero vector itself.

// // ## Scaling

// // $$\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$$

// // Multiplying a vector by a scalar $c$ multiplies its length by $|c|$. The absolute value is necessary because a negative scalar reverses the direction without producing a negative length. This property connects the norm directly to [scalar multiplication](!/linear-algebra/vectors/basic-operations): scaling a vector by $c$ does exactly what the geometric picture suggests — it stretches or compresses by $|c|$ and possibly flips.

// // ## Triangle Inequality

// // $$\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$$

// // The length of a sum never exceeds the sum of the individual lengths. Geometrically, in the tip-to-tail picture of vector addition, the direct path from start to finish (the sum) is never longer than the path that follows both vectors end to end. Equality holds only when $\\mathbf{a}$ and $\\mathbf{b}$ point in the same direction — when the path is already straight. The triangle inequality is proved using the Cauchy–Schwarz inequality, which is developed on the [dot product](!/linear-algebra/vectors/dot-product) page.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Distance Between Vectors`,
// //     content: `The norm provides a natural way to measure how far apart two vectors are. The distance between $\\mathbf{a}$ and $\\mathbf{b}$ is defined as the norm of their difference:

// // $$d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\| = \\sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2 + \\cdots + (a_n - b_n)^2}$$

// // When $\\mathbf{a}$ and $\\mathbf{b}$ are interpreted as position vectors — arrows from the origin to points in space — this formula gives the straight-line distance between those points. In $\\mathbb{R}^2$, it reduces to the familiar distance formula from coordinate geometry. In $\\mathbb{R}^3$, it extends to three-dimensional Euclidean distance. In higher dimensions, the algebraic expression remains identical even though the geometry can no longer be drawn.

// // Distance inherits its behavior from the norm. It is always non-negative, equals zero only when the two vectors are identical, is symmetric ($d(\\mathbf{a}, \\mathbf{b}) = d(\\mathbf{b}, \\mathbf{a})$, since $\\|\\mathbf{a} - \\mathbf{b}\\| = \\|\\mathbf{b} - \\mathbf{a}\\|$), and satisfies its own triangle inequality: $d(\\mathbf{a}, \\mathbf{c}) \\leq d(\\mathbf{a}, \\mathbf{b}) + d(\\mathbf{b}, \\mathbf{c})$. These properties make the Euclidean distance a metric — a formal measure of separation on $\\mathbb{R}^n$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Unit Vectors`,
// //     content: `A unit vector is a vector whose norm equals exactly $1$:

// // $$\\|\\hat{\\mathbf{u}}\\| = 1$$

// // A unit vector retains all the directional information of the original vector while discarding any notion of scale. It answers the question "which way?" without saying "how far."

// // The standard basis vectors are the most immediate examples. In $\\mathbb{R}^3$:

// // $$\\mathbf{e}_1 = (1, 0, 0), \\quad \\mathbf{e}_2 = (0, 1, 0), \\quad \\mathbf{e}_3 = (0, 0, 1)$$

// // Each has exactly one component equal to $1$ and the rest equal to $0$, giving a norm of $1$. These unit vectors point along the coordinate axes, and any vector can be decomposed as a [linear combination](!/linear-algebra/vectors/linear-combinations) of them: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + v_3\\mathbf{e}_3$.

// // But unit vectors are not confined to the coordinate directions. Any direction in $\\mathbb{R}^n$ has a corresponding unit vector. The vector $\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$ is a unit vector in $\\mathbb{R}^2$ pointing at $45°$ to both axes. The set of all unit vectors in $\\mathbb{R}^2$ traces the unit circle; in $\\mathbb{R}^3$, the unit sphere.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Normalization`,
// //     content: `Normalization is the process of converting any nonzero vector into the unit vector that shares its direction. Given $\\mathbf{v} \\neq \\mathbf{0}$, the normalized form is:

// // $$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\frac{1}{\\|\\mathbf{v}\\|}(v_1, v_2, \\ldots, v_n)$$

// // This divides every component by the same positive scalar $\\|\\mathbf{v}\\|$, which is a special case of scalar multiplication by $\\frac{1}{\\|\\mathbf{v}\\|}$. The scaling property of the norm guarantees that the result has magnitude $1$:

// // $$\\left\\|\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}\\right\\| = \\frac{\\|\\mathbf{v}\\|}{\\|\\mathbf{v}\\|} = 1$$

// // Because the scalar $\\frac{1}{\\|\\mathbf{v}\\|}$ is positive, the direction of $\\mathbf{v}$ is preserved — the normalized vector $\\hat{\\mathbf{v}}$ points exactly the same way as $\\mathbf{v}$, just with unit length.

// // The zero vector cannot be normalized. It has $\\|\\mathbf{0}\\| = 0$, and dividing by zero is undefined. This is consistent with the geometric fact that the zero vector carries no directional information — there is no "way" it points, so extracting a direction from it is impossible.

// // Normalization appears throughout the rest of this section. The angle formula on the [dot product](!/linear-algebra/vectors/dot-product) page involves the quantity $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|}$, which is the dot product of the two normalized vectors $\\hat{\\mathbf{a}} \\cdot \\hat{\\mathbf{b}}$. Orthogonal projection decomposes a vector relative to a direction, and that direction is specified most cleanly through a unit vector. Whenever a formula isolates the directional component of a vector, normalization is doing the work underneath.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `Summary: Norm and the Concepts Built from It`,
// //     content: `The norm is the foundation of three related concepts this page has developed: distance (the norm of a difference), unit vector (a vector with norm exactly 1), and normalization (rescaling any nonzero vector to unit length). The table below collects each alongside its definition, formula, and direct relationship to the norm ‖<b>v</b>‖ &mdash; showing the family tree of ideas that grow out of a single length measurement.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };

// // tables-optimized: v4 | 2026-05-22 | 2 tables (obj3 aggregation, obj7 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Magnitude in Two and Three Dimensions`,
//     content: `In $\\mathbb{R}^2$, the magnitude of a vector $\\mathbf{v} = (v_1, v_2)$ is the length of the hypotenuse of the right triangle formed by its components:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}$$

// This is a direct application of the Pythagorean theorem — the horizontal component $v_1$ and the vertical component $v_2$ form the two legs, and the vector itself is the hypotenuse.

// In $\\mathbb{R}^3$, the same reasoning applies in two stages. A vector $\\mathbf{v} = (v_1, v_2, v_3)$ can be decomposed into a component in the $xy$-plane with length $\\sqrt{v_1^2 + v_2^2}$ and a vertical component $v_3$. Applying the Pythagorean theorem a second time gives:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$

// The geometric intuition is the same in both cases: the magnitude is the straight-line distance from the tail of the vector to its tip. The only difference is the number of perpendicular components being combined.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `The General Norm`,
//     content: `The pattern from $\\mathbb{R}^2$ and $\\mathbb{R}^3$ extends without modification to any $\\mathbb{R}^n$. For a vector $\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$:

// @academic[formula_callout:Vector Norm
// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2} = \\sqrt{\\sum_{i=1}^{n} v_i^2}$$
// /linear-algebra/formulas#vector_norm]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This quantity is called the Euclidean norm, or equivalently the $\\ell^2$ norm. The subscript distinguishes it from other ways of measuring vector size — the $\\ell^1$ norm sums absolute values, the $\\ell^\\infty$ norm takes the largest absolute component — but when "norm" appears without qualification in this section, it always refers to the Euclidean norm.

// The double-bar notation $\\|\\mathbf{v}\\|$ is standard for the norm. Single bars $|x|$ are reserved for the absolute value of a scalar. The distinction matters: magnitude is a property of vectors, absolute value is a property of numbers, and the notational separation keeps the two from being confused.

// In dimensions beyond three, the formula cannot be visualized as a geometric length, but it retains the same algebraic role. It measures how far $\\mathbf{v}$ sits from the origin in the coordinate system of $\\mathbb{R}^n$, generalizing the concept of length purely through algebra.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Properties of the Norm`,
//     content: `The Euclidean norm satisfies three properties that any reasonable notion of length should obey. Together, they are what make the norm a reliable measure of vector size.

// ## Non-Negativity

// $$\\|\\mathbf{v}\\| \\geq 0, \\quad \\text{with equality if and only if } \\mathbf{v} = \\mathbf{0}$$

// The sum of squared components is never negative, and its square root is zero only when every component is zero. Length is always non-negative, and the only vector with zero length is the zero vector itself.

// ## Scaling

// $$\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$$

// Multiplying a vector by a scalar $c$ multiplies its length by $|c|$. The absolute value is necessary because a negative scalar reverses the direction without producing a negative length. This property connects the norm directly to [scalar multiplication](!/linear-algebra/vectors/basic-operations): scaling a vector by $c$ does exactly what the geometric picture suggests — it stretches or compresses by $|c|$ and possibly flips.

// ## Triangle Inequality

// $$\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$$

// The length of a sum never exceeds the sum of the individual lengths. Geometrically, in the tip-to-tail picture of vector addition, the direct path from start to finish (the sum) is never longer than the path that follows both vectors end to end. Equality holds only when $\\mathbf{a}$ and $\\mathbf{b}$ point in the same direction — when the path is already straight. The triangle inequality is proved using the Cauchy–Schwarz inequality, which is developed on the [dot product](!/linear-algebra/vectors/dot-product) page.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Distance Between Vectors`,
//     content: `The norm provides a natural way to measure how far apart two vectors are. The distance between $\\mathbf{a}$ and $\\mathbf{b}$ is defined as the norm of their difference:

// @academic[formula_callout:Distance Between Vectors
// $$d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\| = \\sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2 + \\cdots + (a_n - b_n)^2}$$
// /linear-algebra/formulas#distance_between_vectors]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// When $\\mathbf{a}$ and $\\mathbf{b}$ are interpreted as position vectors — arrows from the origin to points in space — this formula gives the straight-line distance between those points. In $\\mathbb{R}^2$, it reduces to the familiar distance formula from coordinate geometry. In $\\mathbb{R}^3$, it extends to three-dimensional Euclidean distance. In higher dimensions, the algebraic expression remains identical even though the geometry can no longer be drawn.

// Distance inherits its behavior from the norm. It is always non-negative, equals zero only when the two vectors are identical, is symmetric ($d(\\mathbf{a}, \\mathbf{b}) = d(\\mathbf{b}, \\mathbf{a})$, since $\\|\\mathbf{a} - \\mathbf{b}\\| = \\|\\mathbf{b} - \\mathbf{a}\\|$), and satisfies its own triangle inequality: $d(\\mathbf{a}, \\mathbf{c}) \\leq d(\\mathbf{a}, \\mathbf{b}) + d(\\mathbf{b}, \\mathbf{c})$. These properties make the Euclidean distance a metric — a formal measure of separation on $\\mathbb{R}^n$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Unit Vectors`,
//     content: `A unit vector is a vector whose norm equals exactly $1$:

// $$\\|\\hat{\\mathbf{u}}\\| = 1$$

// A unit vector retains all the directional information of the original vector while discarding any notion of scale. It answers the question "which way?" without saying "how far."

// The standard basis vectors are the most immediate examples. In $\\mathbb{R}^3$:

// $$\\mathbf{e}_1 = (1, 0, 0), \\quad \\mathbf{e}_2 = (0, 1, 0), \\quad \\mathbf{e}_3 = (0, 0, 1)$$

// Each has exactly one component equal to $1$ and the rest equal to $0$, giving a norm of $1$. These unit vectors point along the coordinate axes, and any vector can be decomposed as a [linear combination](!/linear-algebra/vectors/linear-combinations) of them: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + v_3\\mathbf{e}_3$.

// But unit vectors are not confined to the coordinate directions. Any direction in $\\mathbb{R}^n$ has a corresponding unit vector. The vector $\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$ is a unit vector in $\\mathbb{R}^2$ pointing at $45°$ to both axes. The set of all unit vectors in $\\mathbb{R}^2$ traces the unit circle; in $\\mathbb{R}^3$, the unit sphere.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Normalization`,
//     content: `Normalization is the process of converting any nonzero vector into the unit vector that shares its direction. Given $\\mathbf{v} \\neq \\mathbf{0}$, the normalized form is:

// @academic[formula_callout:Normalization
// $$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\frac{1}{\\|\\mathbf{v}\\|}(v_1, v_2, \\ldots, v_n)$$
// /linear-algebra/formulas#normalization]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This divides every component by the same positive scalar $\\|\\mathbf{v}\\|$, which is a special case of scalar multiplication by $\\frac{1}{\\|\\mathbf{v}\\|}$. The scaling property of the norm guarantees that the result has magnitude $1$:

// $$\\left\\|\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}\\right\\| = \\frac{\\|\\mathbf{v}\\|}{\\|\\mathbf{v}\\|} = 1$$

// Because the scalar $\\frac{1}{\\|\\mathbf{v}\\|}$ is positive, the direction of $\\mathbf{v}$ is preserved — the normalized vector $\\hat{\\mathbf{v}}$ points exactly the same way as $\\mathbf{v}$, just with unit length.

// The zero vector cannot be normalized. It has $\\|\\mathbf{0}\\| = 0$, and dividing by zero is undefined. This is consistent with the geometric fact that the zero vector carries no directional information — there is no "way" it points, so extracting a direction from it is impossible.

// Normalization appears throughout the rest of this section. The angle formula on the [dot product](!/linear-algebra/vectors/dot-product) page involves the quantity $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|}$, which is the dot product of the two normalized vectors $\\hat{\\mathbf{a}} \\cdot \\hat{\\mathbf{b}}$. Orthogonal projection decomposes a vector relative to a direction, and that direction is specified most cleanly through a unit vector. Whenever a formula isolates the directional component of a vector, normalization is doing the work underneath.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Summary: Norm and the Concepts Built from It`,
//     content: `The norm is the foundation of three related concepts this page has developed: distance (the norm of a difference), unit vector (a vector with norm exactly 1), and normalization (rescaling any nonzero vector to unit length). The table below collects each alongside its definition, formula, and direct relationship to the norm ‖<b>v</b>‖ &mdash; showing the family tree of ideas that grow out of a single length measurement.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };




// const introContent = {
//      id: `intro`,
//   title: `Measuring Length and Extracting Direction`,
//   content: `Every nonzero vector carries two pieces of information: how long it is and which way it points. The norm isolates the first piece — it assigns a single non-negative number to each vector, measuring its length in a way that is consistent across any dimension. Once the norm is defined, distance between vectors follows immediately, and normalization provides a way to strip away length entirely, leaving behind a unit vector that encodes pure direction. The concepts on this page underpin nearly everything that follows in the section, from the angle formula in the [dot product](!/linear-algebra/vectors/dot-product) to the area interpretation of the [cross product](!/linear-algebra/vectors/cross-product).`,
// };

// const faqQuestions = {
//   obj1: {
//     question: "How do you find the magnitude of a vector in 2D and 3D?",
//     answer: "In ℝ²: ‖v‖ = √(v₁² + v₂²). In ℝ³: ‖v‖ = √(v₁² + v₂² + v₃²). Both come from the Pythagorean theorem—the magnitude is the straight-line distance from the tail to the tip of the vector.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the Euclidean norm formula?",
//     answer: "For v = (v₁, v₂, ..., vₙ) in ℝⁿ: ‖v‖ = √(v₁² + v₂² + ... + vₙ²). This is the Euclidean or ℓ² norm. The double-bar notation ‖v‖ distinguishes it from absolute value |x| used for scalars.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What are the properties of the vector norm?",
//     answer: "Non-negativity: ‖v‖ ≥ 0 with equality iff v = 0. Scaling: ‖cv‖ = |c|‖v‖. Triangle inequality: ‖a + b‖ ≤ ‖a‖ + ‖b‖. These properties make the norm a reliable measure of vector size.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How do you find the distance between two vectors?",
//     answer: "d(a, b) = ‖a - b‖ = √((a₁-b₁)² + (a₂-b₂)² + ... + (aₙ-bₙ)²). This is the Euclidean distance—the straight-line distance between the endpoints when vectors represent positions.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is a unit vector?",
//     answer: "A unit vector has magnitude exactly 1: ‖û‖ = 1. It carries direction without scale. The standard basis vectors e₁, e₂, e₃ are unit vectors along coordinate axes. All unit vectors in ℝ² form the unit circle; in ℝ³, the unit sphere.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "How do you normalize a vector?",
//     answer: "Divide by its magnitude: v̂ = v/‖v‖. This scales every component by 1/‖v‖, producing a unit vector pointing in the same direction. The zero vector cannot be normalized since ‖0‖ = 0 and division by zero is undefined.",
//     sectionId: "6"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Magnitude of a Vector",
//     "description": "Learn vector magnitude: Euclidean norm formula, properties (scaling, triangle inequality), distance between vectors, unit vectors, and normalization with examples.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vectors/magnitude",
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
//       "name": "Vector Magnitude"
//     },
//     "teaches": [
//       "Magnitude formula in 2D and 3D",
//       "Euclidean norm in ℝⁿ",
//       "Norm properties and triangle inequality",
//       "Distance between vectors",
//       "Unit vectors and standard basis",
//       "Vector normalization",
//       "Family tree of concepts derived from the norm"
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
//         "name": "Magnitude of a Vector",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors/magnitude"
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
//     obj3Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Vector Magnitude: Norm, Distance & Unit Vectors | Learn Math Class",
//       description: "Learn vector magnitude: Euclidean norm formula, properties (scaling, triangle inequality), distance between vectors, unit vectors, and normalization with examples.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vectors/magnitude",
//       name: "Magnitude of a Vector"
//     },
//   }
// }
//    }
// export default function VectorMagnitudePage({seoData, sectionsContent, introContent, obj3Table, summaryTable, faqQuestions, schemas}) {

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
//           <div
//             key={'obj3-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj3Table }}
//           />,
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
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
//     // {
//     //     id:'8',
//     //     title:sectionsContent.obj8.title,
//     //     link:sectionsContent.obj8.link,
//     //     content:[
//     //       sectionsContent.obj8.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Magnitude of a Vector</h1>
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


// tables-optimized: v4 | 2026-05-22 | 2 tables (obj3 aggregation, obj7 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'
import '../../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import magnitudeDiagrams from '@/app/components/linear-algebra copy/matrix/magnitudeDiagrams'
import renderVectorArrowsV3 from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows.v3'
import renderVectorArrows from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laVectorsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vectors'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The magnitude (norm) of a vector measures its length. The page gives the formula in two, three and n dimensions, the properties of the norm including the triangle inequality, the distance between vectors, unit vectors and how to normalize a vector.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="52" x2="56.76065898578868" y2="22.845005236962265" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="58.0,22.0 55.9,25.6 53.8,22.6" fill="#185FA5"/><line x1="14" y1="52" x2="58" y2="52" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="58" y1="22" x2="58" y2="52" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="30" y="32" font-family="Georgia,serif" font-size="8" fill="#854F0B" text-anchor="middle" font-style="italic">|v|</text><text x="40" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">|v| = &#8730;(x&#178; + y&#178;)</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Vector methods", items: [
      { skill: "Find the magnitude of a vector", href: "/linear-algebra/vectors/methods#magnitude", desc: "The length of a vector is asked for: $\\|(2, -3, 6)\\|$, $\\|(3, 4)\\|$, the distance $\\|\\mathbf{u} - \\mathbf{v}\\|$.", level: "atomic" },
      { skill: "Find a unit vector in a given direction", href: "/linear-algebra/vectors/methods#unit-vector", desc: "A vector of length $1$ pointing the same way as $\\mathbf{v}$: normalize $(3, 4)$, the direction of $(1, -2, 2)$.", level: "atomic" },
    ] },
  ],
  hub: { href: "/linear-algebra/vectors/methods", label: "All vector methods" },
};

export async function getStaticProps(){
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('linear-algebra', ['vector-length-short'])
const keyWords = [
  "vector magnitude",
  "magnitude of a vector",
  "vector norm",
  "Euclidean norm",
  "vector length formula",
  "unit vector",
  "normalize vector",
  "distance between vectors",
  "magnitude formula",
  "vector normalization",
  "triangle inequality vectors",
  "L2 norm",
  "vector distance formula",
  "standard basis vectors"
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

// obj3 — aggregation: the three structural properties of the Euclidean norm
// obj3 — the three norm axioms plus the identities that follow from them
const normProperties = {
  kicker: 'Vectors \u00B7 magnitude',
  title: 'Properties of the norm',
  tallyLabel: 'properties',
  intro: 'Three axioms define a norm; everything below them is derived. Watch the equality cases \u2014 each one identifies a geometric configuration, not just an edge case in the algebra.',
  footnote: 'Any function satisfying the first three is a norm, and the Euclidean length is only one of them. The [taxicab and maximum norms](!/linear-algebra/orthogonality/inner-product) satisfy all three while measuring distance differently \u2014 which is why the axioms are stated separately from the square-root formula that happens to satisfy them.',
  laws: [
    {
      name: 'Non-negativity',
      anchor: '#3',
      statement: '$\\|\\mathbf{v}\\| \\geq 0$',
      verdict: 'conditional',
      holdsWhen: 'equality iff $\\mathbf{v} = \\mathbf{0}$',
      note: 'Length is never negative, and only the zero vector has zero length. The second half is the load-bearing part \u2014 without it a nonzero vector could have length zero and [normalization](#6) would break, since dividing by the magnitude assumes it is nonzero.',
    },
    {
      name: 'Absolute homogeneity',
      anchor: '#3',
      statement: '$\\|c\\mathbf{v}\\| = |c| \\, \\|\\mathbf{v}\\|$',
      verdict: 'holds',
      requires: 'any scalar $c$',
      commonError: 'dropping the absolute value \u2014 $\\|{-2}\\mathbf{v}\\| = 2\\|\\mathbf{v}\\|$, not $-2\\|\\mathbf{v}\\|$',
      note: 'Scaling by $c$ multiplies the length by $|c|$, not by $c$. The absolute value is doing real work: for $c > 0$ the direction is preserved, for $c < 0$ it reverses, and in both cases the length grows by the same factor. A negative length would violate the axiom above.',
    },
    {
      name: 'Triangle inequality',
      anchor: '#3',
      statement: '$\\|\\mathbf{u} + \\mathbf{v}\\| \\leq \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$',
      verdict: 'holds',
      requires: 'any $\\mathbf{u}, \\mathbf{v}$; equality iff one is $\\mathbf{0}$ or $\\mathbf{u}$ and $\\mathbf{v}$ point the same way',
      note: 'The direct path is never longer than the tip-to-tail path. Equality holds exactly when one vector is a non-negative multiple of the other \u2014 the triangle degenerates to a line. This is the axiom that makes [distance](#4) a metric, and it follows from the [Cauchy\u2013Schwarz inequality](!/linear-algebra/orthogonality/inner-product).',
      witness: {
        label: 'Both extremes',
        lines: [
          'u = (3, 0), v = (4, 0):   \u20167\u2016 = 7 = 3 + 4    equality',
          'u = (3, 0), v = (0, 4):   \u20165\u2016 = 5 < 3 + 4    strict',
        ],
      },
    },
    {
      name: 'Reverse triangle inequality',
      anchor: '#pitfalls',
      statement: '$\\bigl|\\, \\|\\mathbf{u}\\| - \\|\\mathbf{v}\\| \\,\\bigr| \\leq \\|\\mathbf{u} - \\mathbf{v}\\|$',
      verdict: 'holds',
      requires: 'derived, not assumed',
      note: 'A lower bound to go with the upper one. It says two vectors of very different lengths cannot be close together \u2014 which is what makes the norm a continuous function, and is used constantly in analysis.',
    },
    {
      name: 'Norm and the dot product',
      anchor: '#2',
      statement: '$\\|\\mathbf{v}\\|^2 = \\mathbf{v} \\cdot \\mathbf{v}$',
      verdict: 'holds',
      requires: 'the Euclidean norm specifically',
      note: 'Length is the square root of the self-[dot product](!/linear-algebra/vectors/dot-product). This is the bridge between the two: positive definiteness of the dot product is the same statement as non-negativity of the norm, seen from the other side.',
    },
    {
      name: 'Unit vector',
      anchor: '#5',
      statement: '$\\|\\hat{\\mathbf{v}}\\| = 1$ where $\\hat{\\mathbf{v}} = \\mathbf{v} / \\|\\mathbf{v}\\|$',
      verdict: 'conditional',
      holdsWhen: '$\\mathbf{v} \\neq \\mathbf{0}$',
      failsWhen: '$\\mathbf{v} = \\mathbf{0}$ \u2014 division by zero',
      note: 'Immediate from absolute homogeneity with $c = 1/\\|\\mathbf{v}\\|$. The zero vector cannot be normalised, which is the same fact as it having no [direction](!/linear-algebra/vectors/properties).',
    },
  ],
}

// obj7 — summary capstone: the four norm-derived concepts and how each builds on ‖v‖
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">Definition</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Built from the norm by</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Norm ‖<b>v</b>‖</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">length of <b>v</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(v₁² + v₂² + ⋯ + vₙ²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(the base concept &mdash; everything below is derived from this)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distance d(<b>a</b>, <b>b</b>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight-line distance between two vectors viewed as points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>a</b> − <b>b</b>‖ = √(Σ(aᵢ − bᵢ)²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying the norm to the difference <b>a</b> − <b>b</b></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unit vector <b>û</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a vector that carries pure direction with no scale</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>û</b>‖ = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requiring the norm to equal exactly 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Normalization</td>
      <td style="padding: 12px 15px; color: #34495e;">turn any nonzero vector into the unit vector pointing the same way</td>
      <td style="padding: 12px 15px; color: #34495e;"><b>v̂</b> = <b>v</b> / ‖<b>v</b>‖</td>
      <td style="padding: 12px 15px; color: #34495e;">dividing <b>v</b> by its own norm (undefined for <b>v</b> = <b>0</b>)</td>
    </tr>
  </tbody>
</table>
`

//   const sectionsContent = {
//   obj1: {
//     title: `Magnitude in Two and Three Dimensions`,
//     content: `In $\\mathbb{R}^2$, the magnitude of a vector $\\mathbf{v} = (v_1, v_2)$ is the length of the hypotenuse of the right triangle formed by its components:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}$$

// This is a direct application of the Pythagorean theorem — the horizontal component $v_1$ and the vertical component $v_2$ form the two legs, and the vector itself is the hypotenuse.

// In $\\mathbb{R}^3$, the same reasoning applies in two stages. A vector $\\mathbf{v} = (v_1, v_2, v_3)$ can be decomposed into a component in the $xy$-plane with length $\\sqrt{v_1^2 + v_2^2}$ and a vertical component $v_3$. Applying the Pythagorean theorem a second time gives:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$

// The geometric intuition is the same in both cases: the magnitude is the straight-line distance from the tail of the vector to its tip. The only difference is the number of perpendicular components being combined.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `The General Norm`,
//     content: `The pattern from $\\mathbb{R}^2$ and $\\mathbb{R}^3$ extends without modification to any $\\mathbb{R}^n$. For a vector $\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2} = \\sqrt{\\sum_{i=1}^{n} v_i^2}$$

// This quantity is called the Euclidean norm, or equivalently the $\\ell^2$ norm. The subscript distinguishes it from other ways of measuring vector size — the $\\ell^1$ norm sums absolute values, the $\\ell^\\infty$ norm takes the largest absolute component — but when "norm" appears without qualification in this section, it always refers to the Euclidean norm.

// The double-bar notation $\\|\\mathbf{v}\\|$ is standard for the norm. Single bars $|x|$ are reserved for the absolute value of a scalar. The distinction matters: magnitude is a property of vectors, absolute value is a property of numbers, and the notational separation keeps the two from being confused.

// In dimensions beyond three, the formula cannot be visualized as a geometric length, but it retains the same algebraic role. It measures how far $\\mathbf{v}$ sits from the origin in the coordinate system of $\\mathbb{R}^n$, generalizing the concept of length purely through algebra.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Properties of the Norm`,
//     content: `The Euclidean norm satisfies three properties that any reasonable notion of length should obey. Together, they are what make the norm a reliable measure of vector size.

// ## Non-Negativity

// $$\\|\\mathbf{v}\\| \\geq 0, \\quad \\text{with equality if and only if } \\mathbf{v} = \\mathbf{0}$$

// The sum of squared components is never negative, and its square root is zero only when every component is zero. Length is always non-negative, and the only vector with zero length is the zero vector itself.

// ## Scaling

// $$\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$$

// Multiplying a vector by a scalar $c$ multiplies its length by $|c|$. The absolute value is necessary because a negative scalar reverses the direction without producing a negative length. This property connects the norm directly to [scalar multiplication](!/linear-algebra/vectors/basic-operations): scaling a vector by $c$ does exactly what the geometric picture suggests — it stretches or compresses by $|c|$ and possibly flips.

// ## Triangle Inequality

// $$\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$$

// The length of a sum never exceeds the sum of the individual lengths. Geometrically, in the tip-to-tail picture of vector addition, the direct path from start to finish (the sum) is never longer than the path that follows both vectors end to end. Equality holds only when $\\mathbf{a}$ and $\\mathbf{b}$ point in the same direction — when the path is already straight. The triangle inequality is proved using the Cauchy–Schwarz inequality, which is developed on the [dot product](!/linear-algebra/vectors/dot-product) page.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Distance Between Vectors`,
//     content: `The norm provides a natural way to measure how far apart two vectors are. The distance between $\\mathbf{a}$ and $\\mathbf{b}$ is defined as the norm of their difference:

// $$d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\| = \\sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2 + \\cdots + (a_n - b_n)^2}$$

// When $\\mathbf{a}$ and $\\mathbf{b}$ are interpreted as position vectors — arrows from the origin to points in space — this formula gives the straight-line distance between those points. In $\\mathbb{R}^2$, it reduces to the familiar distance formula from coordinate geometry. In $\\mathbb{R}^3$, it extends to three-dimensional Euclidean distance. In higher dimensions, the algebraic expression remains identical even though the geometry can no longer be drawn.

// Distance inherits its behavior from the norm. It is always non-negative, equals zero only when the two vectors are identical, is symmetric ($d(\\mathbf{a}, \\mathbf{b}) = d(\\mathbf{b}, \\mathbf{a})$, since $\\|\\mathbf{a} - \\mathbf{b}\\| = \\|\\mathbf{b} - \\mathbf{a}\\|$), and satisfies its own triangle inequality: $d(\\mathbf{a}, \\mathbf{c}) \\leq d(\\mathbf{a}, \\mathbf{b}) + d(\\mathbf{b}, \\mathbf{c})$. These properties make the Euclidean distance a metric — a formal measure of separation on $\\mathbb{R}^n$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Unit Vectors`,
//     content: `A unit vector is a vector whose norm equals exactly $1$:

// $$\\|\\hat{\\mathbf{u}}\\| = 1$$

// A unit vector retains all the directional information of the original vector while discarding any notion of scale. It answers the question "which way?" without saying "how far."

// The standard basis vectors are the most immediate examples. In $\\mathbb{R}^3$:

// $$\\mathbf{e}_1 = (1, 0, 0), \\quad \\mathbf{e}_2 = (0, 1, 0), \\quad \\mathbf{e}_3 = (0, 0, 1)$$

// Each has exactly one component equal to $1$ and the rest equal to $0$, giving a norm of $1$. These unit vectors point along the coordinate axes, and any vector can be decomposed as a [linear combination](!/linear-algebra/vectors/linear-combinations) of them: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + v_3\\mathbf{e}_3$.

// But unit vectors are not confined to the coordinate directions. Any direction in $\\mathbb{R}^n$ has a corresponding unit vector. The vector $\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$ is a unit vector in $\\mathbb{R}^2$ pointing at $45°$ to both axes. The set of all unit vectors in $\\mathbb{R}^2$ traces the unit circle; in $\\mathbb{R}^3$, the unit sphere.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Normalization`,
//     content: `Normalization is the process of converting any nonzero vector into the unit vector that shares its direction. Given $\\mathbf{v} \\neq \\mathbf{0}$, the normalized form is:

// $$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\frac{1}{\\|\\mathbf{v}\\|}(v_1, v_2, \\ldots, v_n)$$

// This divides every component by the same positive scalar $\\|\\mathbf{v}\\|$, which is a special case of scalar multiplication by $\\frac{1}{\\|\\mathbf{v}\\|}$. The scaling property of the norm guarantees that the result has magnitude $1$:

// $$\\left\\|\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}\\right\\| = \\frac{\\|\\mathbf{v}\\|}{\\|\\mathbf{v}\\|} = 1$$

// Because the scalar $\\frac{1}{\\|\\mathbf{v}\\|}$ is positive, the direction of $\\mathbf{v}$ is preserved — the normalized vector $\\hat{\\mathbf{v}}$ points exactly the same way as $\\mathbf{v}$, just with unit length.

// The zero vector cannot be normalized. It has $\\|\\mathbf{0}\\| = 0$, and dividing by zero is undefined. This is consistent with the geometric fact that the zero vector carries no directional information — there is no "way" it points, so extracting a direction from it is impossible.

// Normalization appears throughout the rest of this section. The angle formula on the [dot product](!/linear-algebra/vectors/dot-product) page involves the quantity $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|}$, which is the dot product of the two normalized vectors $\\hat{\\mathbf{a}} \\cdot \\hat{\\mathbf{b}}$. Orthogonal projection decomposes a vector relative to a direction, and that direction is specified most cleanly through a unit vector. Whenever a formula isolates the directional component of a vector, normalization is doing the work underneath.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Summary: Norm and the Concepts Built from It`,
//     content: `The norm is the foundation of three related concepts this page has developed: distance (the norm of a difference), unit vector (a vector with norm exactly 1), and normalization (rescaling any nonzero vector to unit length). The table below collects each alongside its definition, formula, and direct relationship to the norm ‖<b>v</b>‖ &mdash; showing the family tree of ideas that grow out of a single length measurement.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

// tables-optimized: v4 | 2026-05-22 | 2 tables (obj3 aggregation, obj7 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Magnitude in Two and Three Dimensions") —
// template A, definition last. Running instance: v = (4, 3), length 5. Old
// obj1 text is kept in sectionsContent.obj1, unused; its two formula boxes,
// pitfall aside, six passages and the norm demo frame with its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciLegsTable = ciTableOpen(['vector', 'legs', 'legs squared and added', 'length']) +
  ciRow(['(4, 3)', '4 and 3', '16 + 9 = 25', '5'], { color: '#2563EB', cols: [3] }) +
  ciRow(['(1, 1)', '1 and 1', '1 + 1 = 2', '√2 ≈ 1.414'], { shade: true }) +
  ciRow(['(0, −2)', '0 and 2', '0 + 4 = 4', '2']) +
  ciRow(['(5, 12)', '5 and 12', '25 + 144 = 169', '13'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Magnitude in Two and Three Dimensions`,
    content: `In $\\mathbb{R}^2$, the magnitude of a vector $\\mathbf{v} = (v_1, v_2)$ is the length of the hypotenuse of the right triangle formed by its components:

@academic[formula_callout:Magnitude in Two and Three Dimensions
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}$$]@

This is a direct application of the Pythagorean theorem — the horizontal component $v_1$ and the vertical component $v_2$ form the two legs, and the vector itself is the hypotenuse.

In $\\mathbb{R}^3$, the same reasoning applies in two stages. A vector $\\mathbf{v} = (v_1, v_2, v_3)$ can be decomposed into a component in the $xy$-plane with length $\\sqrt{v_1^2 + v_2^2}$ and a vertical component $v_3$. Applying the Pythagorean theorem a second time gives:

@academic[formula_callout:Magnitude in Two and Three Dimensions
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$]@

@academic[pitfall,aside:true,width:35%:Taking the root term by term
Taking the root of each square separately, $\\sqrt{3^2} + \\sqrt{(-4)^2} = 3 + 4 = 7$, gives the wrong length for $(3, -4)$. The root applies to the whole sum: $\\|(3, -4)\\| = \\sqrt{9 + 16} = \\sqrt{25} = 5$.
[Read more](!#pitfall-taking-the-root-term-by-term)]@

For a concrete case in three dimensions, the vector $\\mathbf{v} = (2, -1, 2)$ has magnitude $\\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{4 + 1 + 4} = \\sqrt{9} = 3$. Every component enters the sum as a square, so the sign of the middle entry plays no part in the length.

The geometric intuition is the same in both cases: the magnitude is the straight-line distance from the tail of the vector to its tip. The only difference is the number of perpendicular components being combined.

To compute the magnitude of a specific vector, use the [vector calculator](!/linear-algebra/calculators/vectors).`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Norm Notation`,
    lead: `Why the bars come in pairs, the subscripts that name a whole family of lengths, and the hat that promises length one.`,
    inherited: `Bold marking and $\\mathbb{R}^n$ — [vector notation](!/linear-algebra/vectors/basic-operations#notation); single bars on scalars — [absolute value](!/algebra/equations/absolute-value#notation).`,
    entries: [
      {
        id: 'bar-count',
        tex: `$\\|\\mathbf{v}\\|$`,
        read: `The norm of v; the magnitude of v`,
        means: `Double bars for vector length — the bar count is doing real work: one pair for a scalar's [absolute value](!/algebra/equations/absolute-value#notation), two for a vector's norm, and the scalar-vector split is spelled out in **The General Norm** below. The [mathematical keyboard](!/keyboard) carries the double pair as its own key, so the count is never a typing accident.`,
        cases: `The scaling law mixes both in one line: $\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$ — single bars on the scalar, double on the vector, each pair applying its own operation.`,
        alsoWritten: `$|\\mathbf{v}|$ — single bars for magnitude, standard in physics and engineering texts; unambiguous there because bold already marks the vector, but it collides with the [determinant's](!/linear-algebra/determinants) bars once matrices arrive.`,
        confusedWith: `Parallel lines or “evaluated at” bars. The paired-delimiter reading is the only one — and nothing here is a fraction: $\\|\\mathbf{v}\\|$ wraps, it never divides.`,
      },
      {
        id: 'norm-family',
        tex: `$\\|\\mathbf{v}\\|_1 \\; \\|\\mathbf{v}\\|_2 \\; \\|\\mathbf{v}\\|_{\\infty}$`,
        read: `The one-norm, two-norm, and infinity-norm of v`,
        means: `The subscript selects a member of the norm family that **The General Norm** below names in words: $1$ sums absolute values, $2$ is the Euclidean default, $\\infty$ takes the largest component. An unsubscripted $\\|\\mathbf{v}\\|$ means the $2$-norm.`,
        cases: `The same family carries the script-ell names $\\ell^1, \\ell^2, \\ell^{\\infty}$ — the letter honours Lebesgue, and the script form exists because a plain $l$ drowns among $1$ and $I$ in print.`,
        alsoWritten: `$\\|\\mathbf{v}\\|_p$ — the general member, exponent $p$ inside the sum, $p$-th root outside.`,
        confusedWith: `A component index. $\\|\\mathbf{v}\\|_2$ is not “the norm of the second component” — on a norm, the subscript picks the **measuring rule**, not a slot.`,
      },
      {
        id: 'unit-hat',
        tex: `$\\hat{\\mathbf{u}}$`,
        read: `u hat`,
        means: `The hat is a promise: whatever wears it has norm exactly $1$. Writing $\\hat{\\mathbf{u}}$ asserts $\\|\\hat{\\mathbf{u}}\\| = 1$ with no further words — the convention behind **Unit Vectors** below.`,
        cases: `The coordinate directions carry two naming traditions: mathematics writes $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$; physics writes $\\hat{\\imath}, \\hat{\\jmath}, \\hat{k}$ — dotless letters under the hats, same three vectors.`,
        alsoWritten: `$\\mathbf{u}/\\|\\mathbf{u}\\|$ — the normalization recipe spelled out, as in **Normalization** below; the hat names its result.`,
        confusedWith: `An estimator. In statistics the same hat means “estimate of” — $\\hat{p}$ has nothing to do with unit length; the glyph changes fields and changes jobs.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vectors`,
    parentLabel: `Vectors`,
  },
  obj2: {
    title: `The General Norm`,
    content: `The pattern from $\\mathbb{R}^2$ and $\\mathbb{R}^3$ extends without modification to any $\\mathbb{R}^n$. For a vector $\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$:

@academic[formula_callout:Vector Norm
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2} = \\sqrt{\\sum_{i=1}^{n} v_i^2}$$
/linear-algebra/formulas#euclidean_norm]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This quantity is called [the Euclidean norm](https://linearalgebranotes.com/vectors/norm#definition), or equivalently the $\\ell^2$ norm. The superscript distinguishes it from other ways of measuring vector size — the $\\ell^1$ norm sums absolute values, the $\\ell^\\infty$ norm takes the largest absolute component — but when "norm" appears without qualification in this section, it always refers to the Euclidean norm.

The double-bar notation $\\|\\mathbf{v}\\|$ is standard for the norm. Single bars $|x|$ are reserved for the absolute value of a scalar. The distinction matters: magnitude is a property of vectors, absolute value is a property of numbers, and the notational separation keeps the two from being confused.

In dimensions beyond three, the formula cannot be visualized as a geometric length, but it retains the same algebraic role. It measures how far $\\mathbf{v}$ sits from the origin in the coordinate system of $\\mathbb{R}^n$, generalizing the concept of length purely through algebra.



The vector whose components all equal $1$ makes a convenient test case. In $\\mathbb{R}^2$ it runs from the origin to the far corner of the unit square, and in $\\mathbb{R}^3$ to the far corner of the unit cube. In $\\mathbb{R}^n$ it joins two opposite corners of the $n$-dimensional unit cube, every edge of which still has length $1$, and its norm comes from the same formula: one squared $1$ for each of the $n$ components.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Properties of the Norm`,
    content: `The Euclidean norm satisfies three properties that any reasonable notion of length should obey. Together, they are what make the norm a reliable measure of vector size.

## Non-Negativity

@academic[formula_callout:Properties of the Norm
$$\\|\\mathbf{v}\\| \\geq 0, \\quad \\text{with equality if and only if } \\mathbf{v} = \\mathbf{0}$$]@

The sum of squared components is never negative, and its square root is zero only when every component is zero. Length is always non-negative, and the only vector with zero length is the zero vector itself.

## Scaling

@academic[formula_callout:Norm Scaling Property
$$\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$$
/linear-algebra/formulas#norm_scaling_property]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Multiplying a vector by a scalar $c$ multiplies its length by $|c|$. The absolute value is necessary because a negative scalar reverses the direction without producing a negative length. This property connects the norm directly to [scalar multiplication](!/linear-algebra/vectors/basic-operations): scaling a vector by $c$ does exactly what the geometric picture suggests — it stretches or compresses by $|c|$ and possibly flips.

## Triangle Inequality

@academic[formula_callout:Triangle Inequality
$$\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$$
/linear-algebra/formulas#triangle_inequality]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Adding the lengths
Taking $\\|\\mathbf{a} + \\mathbf{b}\\| = \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$ for $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (-3, 4)$ gives $5 + 5 = 10$. The sum is $(0, 8)$, so $\\|\\mathbf{a} + \\mathbf{b}\\| = 8$.
[Read more](!#pitfall-adding-the-lengths)]@

[The length of a sum never exceeds the sum of the individual lengths](https://linearalgebranotes.com/vectors/norm#rule-triangle). Geometrically, in the tip-to-tail picture of vector addition, the direct path from start to finish (the sum) is never longer than the path that follows both vectors end to end. Equality holds only when one of $\\mathbf{a}$, $\\mathbf{b}$ is $\\mathbf{0}$ or they point in the same direction — when the path is already straight. The triangle inequality is [proved using the Cauchy–Schwarz inequality](https://linearalgebranotes.com/vectors/cauchy-schwarz-inequality#purpose), which is developed on the [dot product](!/linear-algebra/vectors/dot-product) page.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Distance Between Vectors`,
    content: `The norm provides a natural way to measure how far apart two vectors are. The distance between $\\mathbf{a}$ and $\\mathbf{b}$ is defined as the norm of their difference:

@academic[formula_callout:Distance Between Vectors
$$d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\| = \\sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2 + \\cdots + (a_n - b_n)^2}$$
/linear-algebra/formulas#distance_formula]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

When $\\mathbf{a}$ and $\\mathbf{b}$ are interpreted as position vectors — arrows from the origin to points in space — this formula gives [the straight-line distance between those points](https://calculatematrix.com/vector-calculators/vector-magnitude#uses). In $\\mathbb{R}^2$, it reduces to the familiar distance formula from coordinate geometry. In $\\mathbb{R}^3$, it extends to three-dimensional Euclidean distance. In higher dimensions, the algebraic expression remains identical even though the geometry can no longer be drawn.

@academic[pitfall,aside:true,width:35%:Subtracting the lengths
Computing $\\|\\mathbf{a}\\| - \\|\\mathbf{b}\\|$ for $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (4, 3)$ gives $5 - 5 = 0$, as if the two points coincided. The distance is the length of the difference: $\\|(-1, 1)\\| = \\sqrt{2}$.
[Read more](!#pitfall-subtracting-the-lengths)]@

Distance inherits its behavior from the norm. It is always non-negative, equals zero only when the two vectors are identical, is symmetric ($d(\\mathbf{a}, \\mathbf{b}) = d(\\mathbf{b}, \\mathbf{a})$, since $\\|\\mathbf{a} - \\mathbf{b}\\| = \\|\\mathbf{b} - \\mathbf{a}\\|$), and satisfies its own triangle inequality: $d(\\mathbf{a}, \\mathbf{c}) \\leq d(\\mathbf{a}, \\mathbf{b}) + d(\\mathbf{b}, \\mathbf{c})$. These properties make the Euclidean distance a metric — a formal measure of separation on $\\mathbb{R}^n$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Unit Vectors`,
    content: `A unit vector is a vector whose norm equals exactly $1$:

@academic[formula_callout:Unit Vectors
$$\\|\\hat{\\mathbf{u}}\\| = 1$$]@

A unit vector retains all the directional information of the original vector while discarding any notion of scale. It answers the question "which way?" without saying "how far."

The standard basis vectors are the most immediate examples. In $\\mathbb{R}^3$:

@academic[formula_callout:Unit Vectors
$$\\mathbf{e}_1 = (1, 0, 0), \\quad \\mathbf{e}_2 = (0, 1, 0), \\quad \\mathbf{e}_3 = (0, 0, 1)$$]@



Each has exactly one component equal to $1$ and the rest equal to $0$, giving a norm of $1$. These unit vectors point along the coordinate axes, and any vector can be decomposed as a [linear combination](!/linear-algebra/vectors/linear-combinations) of them: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + v_3\\mathbf{e}_3$.

But unit vectors are not confined to the coordinate directions. Any direction in $\\mathbb{R}^n$ has a corresponding unit vector. The vector $\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$ is a unit vector in $\\mathbb{R}^2$ pointing at $45°$ to both axes. [The set of all unit vectors](https://linearalgebranotes.com/vectors/unit-vector#rule-plane) in $\\mathbb{R}^2$ traces the unit circle; in $\\mathbb{R}^3$, the unit sphere.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Normalization`,
    content: `Normalization is the process of converting any nonzero vector into the unit vector that shares its direction. Given $\\mathbf{v} \\neq \\mathbf{0}$, the normalized form is:

@academic[formula_callout:Normalization
$$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\frac{1}{\\|\\mathbf{v}\\|}(v_1, v_2, \\ldots, v_n)$$
/linear-algebra/formulas#vector_normalization]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This divides every component by the same positive scalar $\\|\\mathbf{v}\\|$, which is a special case of scalar multiplication by $\\frac{1}{\\|\\mathbf{v}\\|}$. [The scaling property of the norm guarantees that the result has magnitude](https://linearalgebranotes.com/vectors/unit-vector#rule-normalise) $1$:

@academic[formula_callout:Normalization
$$\\left\\|\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}\\right\\| = \\frac{\\|\\mathbf{v}\\|}{\\|\\mathbf{v}\\|} = 1$$]@

@academic[pitfall,aside:true,width:35%:Dividing by the squared length
Dividing $\\mathbf{v} = (1, 2, 2)$ by $1 + 4 + 4 = 9$ gives $\\left(\\frac{1}{9}, \\frac{2}{9}, \\frac{2}{9}\\right)$, whose length is $\\frac{1}{3}$, not $1$. Dividing by $\\|\\mathbf{v}\\| = \\sqrt{9} = 3$ gives $\\hat{\\mathbf{v}} = \\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$.
[Read more](!#pitfall-dividing-by-the-squared-length)]@

Because the scalar $\\frac{1}{\\|\\mathbf{v}\\|}$ is positive, the direction of $\\mathbf{v}$ is preserved — the normalized vector $\\hat{\\mathbf{v}}$ points exactly the same way as $\\mathbf{v}$, just with unit length.

@academic[fact,id:zero-vector-no-normalization:The zero vector cannot be normalized
Normalizing looks like an operation that works for every vector. The zero vector has $\\|\\mathbf{0}\\| = 0$, and dividing by zero is undefined. This agrees with the geometry: the zero vector carries no directional information, so there is no direction to extract from it.
---
builton: Zero vector | /linear-algebra/definitions#zero_vector
builton: Unit vector | /linear-algebra/definitions#unit_vector
builton: Magnitude | /linear-algebra/definitions#magnitude
summary: Normalizing divides by the length, and the zero vector has length $0$.
===
In a computation, [normalization comes down to two steps](https://calculatematrix.com/vector-calculators/unit-vector#algorithm). The length is found first, from the components of $\\mathbf{v}$, and then every component is divided by that one number. The identity above doubles as a check on the result: the squares of the new components must add up to exactly $1$.]@

Normalization appears throughout the rest of this section. The angle formula on the [dot product](!/linear-algebra/vectors/dot-product) page involves the quantity $\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|}$, which is the dot product of the two normalized vectors $\\hat{\\mathbf{a}} \\cdot \\hat{\\mathbf{b}}$. Orthogonal projection decomposes a vector relative to a direction, and that direction is specified most cleanly through a unit vector. Whenever a formula isolates the directional component of a vector, normalization is doing the work underneath.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Summary: Norm and the Concepts Built from It`,
    content: `This summary gathers the norm and everything the page builds from it on one set of cards. Each card gives a name and a formula, with a sentence on what it measures, how it comes from the norm, and a link to the section that explains it. A badge marks the two cards that come with a condition.

The first card is the norm itself, the length of a vector. Three cards follow with its properties: a length is never negative, scaling a vector scales its length, and the triangle inequality bounds the length of a sum. The last three hold the ideas built on the norm: the distance between two vectors, the unit vector, and normalization.`,
    formulaSheetAfter: `Distance, unit vectors and normalization all come down to one length computation, the square root of a sum of squares. Working out that length first and reusing it keeps the work short, and checking that a normalized vector has length 1 catches most slips.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for most wrong answers in computations with the norm. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip treats the length as if it split over a sum. The square root is taken of the whole sum of squares, lengths do not add, the distance between two vectors is the length of their difference, and a unit vector divides by $\\|\\mathbf{v}\\|$, not by $\\|\\mathbf{v}\\|^2$. Squaring the answer, or squaring and adding the components of a unit vector, catches each slip.`,
    link: '',
  },
};




const introContent = {
     id: `intro`,
  title: `Measuring Length and Extracting Direction`,
  content: `Every nonzero vector carries two pieces of information: how long it is and which way it points. The norm isolates the first piece — it assigns a single non-negative number to each vector, measuring its length in a way that is consistent across any dimension. Once the norm is defined, distance between vectors follows immediately, and normalization provides a way to strip away length entirely, leaving behind a unit vector that encodes pure direction. The concepts on this page underpin nearly everything that follows in the section, from the angle formula in the [dot product](!/linear-algebra/vectors/dot-product) to the area interpretation of the [cross product](!/linear-algebra/vectors/cross-product).

For step-by-step results on your own numbers, use the [vector magnitude](https://calculatematrix.com/vector-calculators/vector-magnitude) and [unit vector](https://calculatematrix.com/vector-calculators/unit-vector) calculators on CalculateMatrix.`,
};

// FAQ pass 2026-10-31: kept the three notation questions. Added distance
// versus difference of lengths (pitfall under "Distance Between Vectors"),
// the equality case of the triangle inequality (properties card and section
// text), the n-dimensional cube diagonal (fact box under "The General Norm")
// and the taxicab unit circle (fact box under "Unit Vectors"). No heading
// asks any of them.
const faqQuestions = {
  obj1: {
    question: "Why does the norm use double bars instead of single ones?",
    answer: "The bar count marks what is being measured. One pair takes the absolute value of a scalar, two pairs take the length of a vector. The scaling law puts both in a single line: $\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$. Physics texts often write single bars for magnitude, which is fine until determinants arrive and claim the same glyph.",
    sectionId: "notation"
  },
  obj2: {
    question: "What does the subscript in $\\|\\mathbf{v}\\|_2$ refer to?",
    answer: "The measuring rule, not a component. The $1$-norm sums absolute values, the $2$-norm is the familiar Euclidean length, and the $\\infty$-norm takes the largest component. An unsubscripted $\\|\\mathbf{v}\\|$ means the $2$-norm by default. Reading it as the norm of the second component is a common misparse.",
    sectionId: "notation"
  },
  obj3: {
    question: "What does the hat in $\\hat{\\mathbf{u}}$ promise?",
    answer: "That the vector has length exactly $1$. Writing $\\hat{\\mathbf{u}}$ asserts $\\|\\hat{\\mathbf{u}}\\| = 1$ without further comment, which is why normalizing a vector is described as putting a hat on it. Watch the field, though: in statistics the same hat means \"estimate of\" and says nothing about length.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is the distance between two vectors the difference of their lengths?",
    answer: "No, it is the length of their difference, $\\|\\mathbf{a} - \\mathbf{b}\\|$. For $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (4, 3)$ both lengths are $5$, so $\\|\\mathbf{a}\\| - \\|\\mathbf{b}\\| = 0$, as if the points coincided, yet $\\mathbf{a} - \\mathbf{b} = (-1, 1)$ gives a distance of $\\sqrt{2}$. The difference of the lengths is only a lower bound, $\\bigl|\\, \\|\\mathbf{a}\\| - \\|\\mathbf{b}\\| \\,\\bigr| \\leq \\|\\mathbf{a} - \\mathbf{b}\\|$, [the reverse triangle inequality](https://linearalgebranotes.com/vectors/norm#rule-reverse-triangle).",
    sectionId: "4"
  },
  obj5: {
    question: "When does the triangle inequality become an equality?",
    answer: "Exactly when one vector is a non-negative multiple of the other, which includes the case where either is $\\mathbf{0}$. Then the tip-to-tail path is already straight: $(3, 0)$ and $(4, 0)$ give a sum of length $7 = 3 + 4$. Any bend makes the sum shorter: $(3, 0)$ and $(0, 4)$ give $5 < 7$, and $(3, 4)$ with $(-3, 4)$ gives $\\|(0, 8)\\| = 8 < 10$.",
    sectionId: "3"
  },
  obj6: {
    question: "How long is the diagonal of a cube in $n$ dimensions?",
    answer: "$\\sqrt{n}$ for a unit cube. The diagonal runs from the origin to the corner $(1, 1, \\ldots, 1)$, and the norm adds one squared $1$ per component, giving $\\sqrt{1 + 1 + \\cdots + 1} = \\sqrt{n}$. That is $\\sqrt{2}$ across the unit square and $\\sqrt{3}$ through the unit cube, and it keeps growing: in $\\mathbb{R}^{100}$ a cube whose edges all have length $1$ has a diagonal of length $10$.",
    sectionId: "2"
  },
  obj7: {
    question: "What does a circle look like in the taxicab norm?",
    answer: "A square standing on a corner. Measured by $\\|\\mathbf{v}\\|_1 = |v_1| + |v_2|$, the points at distance $1$ from the origin form the square with corners $(\\pm 1, 0)$ and $(0, \\pm 1)$. In the same norm each side has length $1 + 1 = 2$, so the circumference is $8$ against a diameter of $2$: in the taxicab plane the ratio that plays the part of $\\pi$ is $4$.",
    sectionId: "5"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Magnitude of a Vector",
    "description": "Learn vector magnitude: Euclidean norm formula, properties (scaling, triangle inequality), distance between vectors, unit vectors, and normalization with examples.",
    "url": "https://www.learnmathclass.com/linear-algebra/vectors/magnitude",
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
      "name": "Vector Magnitude"
    },
    "teaches": [
      "Magnitude formula in 2D and 3D",
      "Euclidean norm in ℝⁿ",
      "Norm properties and triangle inequality",
      "Distance between vectors",
      "Unit vectors and standard basis",
      "Vector normalization",
      "Family tree of concepts derived from the norm"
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
        "name": "Magnitude of a Vector",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors/magnitude"
      }
    ]
  },
}

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const vaUnitCircle = {
    kind: 'units',
    svgTitle: 'Every unit vector ends on the unit circle',
    vectors: [
      { at: [1, 0], label: 'e\u2081 = (1, 0)', dx: 8, dy: -10 },
      { at: [0, 1], label: 'e\u2082 = (0, 1)', dx: 10, dy: -8 },
      { at: [Math.SQRT1_2, Math.SQRT1_2], label: '(1/\u221a2, 1/\u221a2)', dx: 10, dy: -6 },
      { at: [-0.6, 0.8], label: '(\u22120.6, 0.8)', dx: -10, dy: -8, anchor: 'end' },
      { at: [0.28, -0.96], label: '(0.28, \u22120.96)', dx: 12, dy: 14 },
    ],
    shapeLabel: { text: 'the unit circle', at: [-0.72 - 8 / 120, -0.72 - 22 / 120] },
    note: 'each: sum of squared components = 1',
    caption: 'every unit vector ends on the unit circle',
  };

  const vaCiLegs = {
    kind: 'copies', vector: [4, 3], nx: 6, ny: 5,
    style: { vector: '#2563EB', negation: '#C0392B', text: '#1E3A5F' },
    svgTitle: 'The vector (4, 3) with its legs 4 and 3: the arrow is the hypotenuse, length 5',
    tails: [[1, 1]],
    labels: [['v = (4, 3), length 5', 1.6, 3.4]],
    note: 'legs 4 across and 3 up; the arrow is the hypotenuse',
    caption: 'a vector and the right triangle its components make',
  };
  const conceptIntroFigures = {
    legs: renderVectorArrows(vaCiLegs),
    legsTable: ciLegsTable,
  };

  const demoUnits = {
    norm: demoUnitFrame({
      svg: magnitudeDiagrams.root,
      caption: 'Squares summed, root about to be taken',
      text: 'The squares of the components have been accumulated into a single number and the square root is the last step left. Every component contributes its square and nothing else, which is why the sign of a component cannot affect the length, and why the formula reads the same in two dimensions as in twenty. Run it on your own vector on the',
      href: '/linear-algebra/visual-tools/vector-magnitude',
      linkText: 'magnitude visualizer',
    }),
    normalize: demoUnitFrame({
      svg: magnitudeDiagrams.normalize,
      caption: 'Dividing through by the norm',
      text: 'Each component is being divided by the length just computed, so the direction survives untouched while the size collapses to exactly one. This is why normalisation fails for the zero vector alone &#8212; it is the single case with no length to divide by and no direction to preserve. Normalise a vector of your choosing on the',
      href: '/linear-algebra/visual-tools/vector-magnitude',
      linkText: 'magnitude visualizer',
    }),
    unitCircle: demoUnitFrame({
      svg: renderVectorArrowsV3(vaUnitCircle),
      caption: 'Unit vectors in every direction',
      text: 'Five unit vectors, each drawn from the origin. Two lie along the axes, one at 45&#176;, two in less obvious directions &#8212; for (&#8722;0.6, 0.8), the squares add as 0.36 + 0.64 = 1. Whatever the direction, a length of exactly 1 puts the tip on the circle of radius 1, so the unit vectors of the plane and the points of the unit circle are the same thing.',
    }),
  };


  // MistakeFix batch 24, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-root-term-by-term', name: `Taking the root term by term`, errorAt: 0,
        what: `The magnitude is computed by taking the square root of each squared component on its own and adding the results, as if the root could be split across the sum.`,
        wrong: [`$$\\|(3, -4)\\| = \\sqrt{3^2} + \\sqrt{(-4)^2}$$
$$= 3 + 4 = 7$$`],
        right: [`Add the squares first, then take one square root of the total.`, `$$\\|(3, -4)\\| = \\sqrt{3^2 + (-4)^2}$$
$$= \\sqrt{9 + 16} = \\sqrt{25} = 5$$`],
        why: `For non-negative numbers the root does split over a product, $\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}$, and the same move is carried over to a sum, where it fails.`,
        check: `Square the answer; it must equal the sum of the squared components. The wrong answer gives $7^2 = 49$, but $3^2 + (-4)^2 = 25$. The right answer gives $5^2 = 25$.` },
      { id: 'adding-the-lengths', name: `Adding the lengths`, errorAt: 1,
        what: `The norm is treated as if it passed through addition: the length of a sum is taken to be the sum of the two lengths.`,
        wrong: [`For $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (-3, 4)$,`, `$$\\|\\mathbf{a} + \\mathbf{b}\\| = \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$$
$$= 5 + 5 = 10$$`],
        right: [`For $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (-3, 4)$,`, `Add the vectors first, then measure the sum.`, `$$\\mathbf{a} + \\mathbf{b} = (0, 8),$$
$$\\|\\mathbf{a} + \\mathbf{b}\\| = \\sqrt{0^2 + 8^2} = 8$$`, `As the triangle inequality requires, $8 \\leq 10$.`],
        why: `A scalar does come out of the norm, $\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$, and addition is expected to behave the same way. It does only in the equality case of the triangle inequality.`,
        check: `The sum of lengths is exact only when one vector is a non-negative multiple of the other. Here $(-3, 4)$ is not a multiple of $(3, 4)$, so $10$ can only be an upper bound, and the length of the sum must be computed directly.` },
      { id: 'subtracting-the-lengths', name: `Subtracting the lengths`, errorAt: 1,
        what: `The distance between two vectors is computed as the difference of their lengths, $\\|\\mathbf{a}\\| - \\|\\mathbf{b}\\|$, instead of the length of their difference, $\\|\\mathbf{a} - \\mathbf{b}\\|$.`,
        wrong: [`For $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (4, 3)$,`, `$$d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a}\\| - \\|\\mathbf{b}\\| = 5 - 5 = 0$$`],
        right: [`For $\\mathbf{a} = (3, 4)$ and $\\mathbf{b} = (4, 3)$,`, `Subtract the vectors first, then take the norm.`, `$$\\mathbf{a} - \\mathbf{b} = (-1, 1),$$
$$d(\\mathbf{a}, \\mathbf{b}) = \\sqrt{(-1)^2 + 1^2} = \\sqrt{2}$$`],
        why: `The two expressions differ only in where the bars close, and the word "difference" suggests subtracting the two lengths that are already known.`,
        check: `A distance of $0$ means the two vectors are identical, and $(3, 4) \\neq (4, 3)$, so $0$ cannot be right. In general the difference of the lengths is only a lower bound for the distance, by the reverse triangle inequality.` },
      { id: 'dividing-by-the-squared-length', name: `Dividing by the squared length`, errorAt: 1,
        what: `When a vector is normalized, its components are divided by the sum of their squares, $\\|\\mathbf{v}\\|^2$, because the square root was never taken.`,
        wrong: [`For $\\mathbf{v} = (1, 2, 2)$,`, `The sum of squares is $1 + 4 + 4 = 9$, and
$$\\frac{\\mathbf{v}}{9} = \\left(\\frac{1}{9}, \\frac{2}{9}, \\frac{2}{9}\\right)$$`],
        right: [`For $\\mathbf{v} = (1, 2, 2)$,`, `The length is $\\|\\mathbf{v}\\| = \\sqrt{9} = 3$, so
$$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{3} = \\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$$`],
        why: `The sum of squares is the first number the computation produces, and it is easy to stop there. The squared norm also appears on its own in formulas such as $\\|\\mathbf{v}\\|^2 = \\mathbf{v} \\cdot \\mathbf{v}$, so it looks like a finished quantity.`,
        check: `Square and add the components of the result. The wrong answer gives $\\frac{1}{81} + \\frac{4}{81} + \\frac{4}{81} = \\frac{1}{9}$, a length of $\\frac{1}{3}$. The right answer gives $\\frac{1}{9} + \\frac{4}{9} + \\frac{4}{9} = 1$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Norm', formula: '$\\displaystyle \\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2} = \\sqrt{\\sum_{i=1}^{n} v_i^2}$',
        text: 'The length of $\\mathbf{v}$ and the base concept every other card is built from; [the general norm](!#2) extends the formulas for two and three dimensions.' },
      { name: 'Non-negativity', formula: '$\\|\\mathbf{v}\\| \\geq 0$', restriction: 'zero only for $\\mathbf{v} = \\mathbf{0}$',
        text: 'A length is never negative, and only the zero vector has length zero, as [properties of the norm](!#3) shows.' },
      { name: 'Scaling', formula: '$\\|c\\mathbf{v}\\| = |c|\\,\\|\\mathbf{v}\\|$',
        text: 'Multiplying a vector by $c$ multiplies its length by the absolute value of $c$, from [properties of the norm](!#3).' },
      { name: 'Triangle inequality', formula: '$\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$',
        text: 'The length of a sum never exceeds the sum of the lengths, as [properties of the norm](!#3) explains.' },
      { name: 'Distance', formula: '$\\displaystyle d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\| = \\sqrt{\\sum (a_i - b_i)^2}$',
        text: 'The straight-line distance between two vectors viewed as points, found by applying the norm to the difference $\\mathbf{a} - \\mathbf{b}$; see [distance between vectors](!#4).' },
      { name: 'Unit vector', formula: '$\\|\\hat{\\mathbf{u}}\\| = 1$',
        text: 'A vector that carries pure direction with no scale, defined by requiring the norm to equal exactly 1, as [unit vectors](!#5) shows.' },
      { name: 'Normalization', formula: '$\\displaystyle \\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$', restriction: 'undefined for $\\mathbf{v} = \\mathbf{0}$',
        text: 'Turns any nonzero vector into the unit vector pointing the same way by dividing it by its own norm, from [normalization](!#6).' },
    ],
  };

  // Procedure rollout 2026-11-14: Normalizing a vector, step by step (obj6).
  const normalizationSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\mathbf{v} = (1, 2, 2)$',
      rows: [
        { step: 'Find the length from the components', example: '$\\|\\mathbf{v}\\| = \\sqrt{1 + 4 + 4} = 3$' },
        { step: 'Divide every component by that number', example: '$\\hat{\\mathbf{v}} = \\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$' },
        { check: true, step: 'Check that the squares of the new components add up to $1$', example: '$\\frac{1}{9} + \\frac{4}{9} + \\frac{4}{9} = 1$' },
      ],
    },
  };

   return {
  props: {
    pageVideos,
    normalizationSteps,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    normProperties,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Vector Magnitude: Norm, Distance & Unit Vectors | Learn Math Class",
      description: "Learn vector magnitude: Euclidean norm formula, properties (scaling, triangle inequality), distance between vectors, unit vectors, and normalization with examples.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vectors/magnitude",
      name: "Magnitude of a Vector"
    },
  }
}
   }
export default function VectorMagnitudePage({ pageVideos, normalizationSteps, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, normProperties, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Every arrow has a length — but a vector is given by its components, not by a length.`,
        content: [
          `$\\mathbf{v} = (4, 3)$ says "4 across, 3 up". How long is the arrow from its tail to its tip? The components do not say so directly.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For v = (4, 3) the components are the legs of a right triangle, and the arrow is its hypotenuse: length 5.`,
        content: [
          `Going 4 across and then 3 up traces two sides of a right triangle; the arrow cuts straight across. With legs 4 and 3 the long side is $\\sqrt{16 + 9} = 5$. The same works for any vector in the plane.`,
          ciTable('legsTable'),
        ],
        visual: ciSvg('legs'),
      },
      {
        id: 'forcing',
        lead: `The length is forced by the Pythagorean theorem, because the two components are always perpendicular.`,
        content: [
          `This is a direct application of the Pythagorean theorem — the horizontal component $v_1$ and the vertical component $v_2$ form the two legs, and the vector itself is the hypotenuse.`,
          `In $\\mathbb{R}^3$, the same reasoning applies in two stages. A vector $\\mathbf{v} = (v_1, v_2, v_3)$ can be decomposed into a component in the $xy$-plane with length $\\sqrt{v_1^2 + v_2^2}$ and a vertical component $v_3$. Applying the Pythagorean theorem a second time gives:`,
          `@academic[formula_callout:Magnitude in Two and Three Dimensions
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [magnitude](!/linear-algebra/definitions#magnitude) (or norm) of a vector $\\mathbf{v}$, written $\\|\\mathbf{v}\\|$, is its length: the square root of the sum of the squares of its components.`,
        formula: [
          `In $\\mathbb{R}^2$, the magnitude of a vector $\\mathbf{v} = (v_1, v_2)$ is the length of the hypotenuse of the right triangle formed by its components:`,
          `@academic[formula_callout:Magnitude in Two and Three Dimensions
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}$$]@`,
        ],
        footer: `So $\\|(4, 3)\\| = 5$.`,
      },
      {
        id: 'kind',
        lead: `The magnitude is a single number, never negative, that ignores direction.`,
        content: [
          `For [a concrete case in three dimensions](https://calculatematrix.com/vector-calculators/vector-magnitude#example), the vector $\\mathbf{v} = (2, -1, 2)$ has magnitude $\\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{4 + 1 + 4} = \\sqrt{9} = 3$. Every component enters the sum as a square, so the sign of the middle entry plays no part in the length.`,
          `The geometric intuition is the same in both cases: the magnitude is the straight-line distance from the tail of the vector to its tip. The only difference is the number of perpendicular components being combined.`,
          <div key={'unit-norm'} dangerouslySetInnerHTML={{ __html: demoUnits.norm }} />,
          `The same sum-of-squares pattern is what the next section generalises to any number of dimensions.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The square root goes over the whole sum, not over each term.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Taking the root term by term
Taking the root of each square separately, $\\sqrt{3^2} + \\sqrt{(-4)^2} = 3 + 4 = 7$, gives the wrong length for $(3, -4)$. The root applies to the whole sum: $\\|(3, -4)\\| = \\sqrt{9 + 16} = \\sqrt{25} = 5$.
[Read more](!#pitfall-taking-the-root-term-by-term)]@`,
          `Taking roots term by term just adds up the absolute values of the components, which is a different measure of size. The [general norm](!/linear-algebra/vectors/magnitude#2) carries the correct formula to $\\mathbb{R}^n$.`,
          `To compute the magnitude of a specific vector, use the [vector calculator](!/linear-algebra/calculators/vectors).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers norm notation, the general norm in $n$ dimensions, its properties, distance between vectors, unit vectors and normalization.`,
      },
    ],
  }

  // Landing block for the vector length post (app/api/db/post-landings/linear-algebra.landings.json).
  const vectorLengthWidget = (
    <MediaWidget
      key={'vector-length'}
      id="vector-length"
      layout="compact"
      title="How long is a vector?"
      media={pageVideos['vector-length-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'Comparing lengths needs no root', content: 'Which is longer, $(4, 7)$ or $(1, 8)$? Compare the squares: $16 + 49 = 65$ and $1 + 64 = 65$. They are equal, so both vectors have the same length, and no root was needed. Computer games use the same shortcut. To check whether a target is within $9$ units, they check whether $x^2 + y^2 \\leq 81$.' },
        { style: 'try', content: 'How many vectors $(x, y)$ with whole-number entries have length $5$? Entries can be negative or zero.', answer: 'Twelve. We need $x^2 + y^2 = 25$. The numbers $3$ and $4$, in both orders and with all signs, give $8$ vectors: $(\\pm 3, \\pm 4)$ and $(\\pm 4, \\pm 3)$. The numbers $5$ and $0$ give $4$ more: $(\\pm 5, 0)$ and $(0, \\pm 5)$.' },
      ]}
      links={{ related: [
        { url: '#4', label: 'Distance between two vectors', kicker: 'On this page' },
        { url: '/linear-algebra/visual-tools/vector-magnitude', label: 'See how the formula is built in the tool', kicker: 'Tool' },
      ] }}
    />
  )

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          vectorLengthWidget,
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
            sheet={laVectorsNotationSheet}
            current={'/linear-algebra/vectors/magnitude'}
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
          <DiagramFrame
            key={'obj3-diagram'}
            id="norm-properties"
            title="Properties of the norm"
            source="/linear-algebra/vectors/magnitude"
          >
            <PropertyLawCard data={normProperties} theme="navy" />
          </DiagramFrame>,
          `@academic[punchline:Three rules make a measure a length: zero only at the zero vector, scaling by $|c|$, and no straight path longer than a detour.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-unitCircle'} dangerouslySetInnerHTML={{ __html: demoUnits.unitCircle }} />,
          `Choosing a unit vector is choosing a direction and nothing else, which is exactly what normalization below extracts.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-procedure'}
            id="normalization-steps"
            title="Normalizing a vector, step by step"
            source="/linear-algebra/vectors/magnitude"
            before={"The two steps and the check, on the vector from the note beside the text. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={normalizationSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-normalize'} dangerouslySetInnerHTML={{ __html: demoUnits.normalize }} />,
          `A normalised vector is therefore a pure direction, which is what makes it the natural building block for bases and projections later on.`,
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
            id="vector-norm-formula-summary"
            title="The norm and what it builds"
            source="/linear-algebra/vectors/magnitude"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.obj7.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            id="magnitude-pitfalls"
            title="Common pitfalls with magnitude"
            source="/linear-algebra/vectors/magnitude"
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
        title:`Vector Magnitude FAQ`,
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
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Magnitude of a Vector</h1>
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