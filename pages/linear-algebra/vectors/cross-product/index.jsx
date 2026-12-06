

// // // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)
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

// //   const keyWords = [
// //   "cross product",
// //   "vector cross product",
// //   "cross product formula",
// //   "cross product calculator",
// //   "right hand rule",
// //   "cross product determinant",
// //   "vector product",
// //   "cross product properties",
// //   "anti-commutative",
// //   "scalar triple product",
// //   "parallelogram area vector",
// //   "perpendicular vector",
// //   "cross product vs dot product",
// //   "i j k cross product"
// // ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj2 — aggregation (lookup): i, j, k cross product table (3×3 multiplication grid)
// //   const obj2Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation} text-align: center;">a &times; b</th>
// //       <th style="${tableHeaders.aggregation} text-align: center;">b = i</th>
// //       <th style="${tableHeaders.aggregation} text-align: center;">b = j</th>
// //       <th style="${tableHeaders.aggregation} text-align: center;">b = k</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = i</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">k</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;j</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = j</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;k</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">i</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">a = k</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">j</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">&minus;i</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj5 — aggregation: 5 algebraic properties
// //   const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Property</th>
// //       <th style="${tableHeaders.aggregation}">Formula</th>
// //       <th style="${tableHeaders.aggregation}">Note</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Anti-commutativity</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b = &minus;(b &times; a)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">swapping inputs flips the output vector</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributivity</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; (b + c) = a &times; b + a &times; c</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spreads over sums on either side</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar factoring</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(ca) &times; b = c(a &times; b) = a &times; (cb)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalars migrate freely; linear in each slot</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-associativity</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; (b &times; c) &ne; (a &times; b) &times; c</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parenthesization changes the result; triple product expansion gives a workaround</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Self-cross product</td>
// //       <td style="padding: 12px 15px; color: #34495e;">a &times; a = 0</td>
// //       <td style="padding: 12px 15px; color: #34495e;">forced by anti-commutativity; no area, no unique perpendicular</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj8 — comparison: dot product vs cross product across 6 attributes
// //   const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Attribute</th>
// //       <th style="${tableHeaders.comparison}"><a href="/linear-algebra/vectors/dot-product" style="color: white; text-decoration: underline;">Dot product</a></th>
// //       <th style="${tableHeaders.comparison}">Cross product</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Output type</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar (number)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any &reals;<sup>n</sup></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only &reals;<sup>3</sup></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order sensitivity</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative: a &middot; b = b &middot; a</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">anti-commutative: a &times; b = &minus;(b &times; a)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero means</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular (&theta; = &pi;/2)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parallel (&theta; = 0 or &pi;)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Angular factor extracted</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos &theta;</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin &theta;</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Geometric reading</td>
// //       <td style="padding: 12px 15px; color: #34495e;">projection of one vector onto the other</td>
// //       <td style="padding: 12px 15px; color: #34495e;">area of the parallelogram they span</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj9 — summary capstone: 7 uses of the cross product
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Result</th>
// //       <th style="${tableHeaders.summary}">Formula</th>
// //       <th style="${tableHeaders.summary}">What it captures</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Area of a parallelogram</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Vert;a &times; b&Vert; = &Vert;a&Vert; &Vert;b&Vert; sin &theta;</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">size of the region spanned by a and b</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Perpendicular direction</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b &perp; a&nbsp;&nbsp;and&nbsp;&nbsp;a &times; b &perp; b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a vector normal to the plane of a and b</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/properties" style="${linkStyle}">Test for parallelism</a></td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b = 0 &hArr; a &parallel; b</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when two vectors are collinear</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-handed orientation</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i &times; j = k (by convention)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">resolves the two-normal ambiguity</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Volume of a parallelepiped</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a &middot; (b &times; c)|</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signed volume of the box with edges a, b, c</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test for coplanarity</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &middot; (b &times; c) = 0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when three vectors lie in one plane</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Vector triple product</td>
// //       <td style="padding: 12px 15px; color: #34495e;">a &times; (b &times; c) = (a &middot; c)b &minus; (a &middot; b)c</td>
// //       <td style="padding: 12px 15px; color: #34495e;">reduces a nested cross product to a sum of scaled vectors</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // ---------- SECTIONS ----------

// // //  const sectionsContent = {
// // //   obj1: {
// // //     title: `Algebraic Definition`,
// // //     content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

// // // $$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1)$$

// // // The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

// // // A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

// // // $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$

// // // Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj2: {
// // //     title: `Standard Basis Cross Products`,
// // //     content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

// // // $$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$

// // // Swapping the two factors in any of these pairs flips the sign:

// // // $$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$

// // // The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

// // // Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and distributing the cross product over the resulting sums reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

// // // The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj3: {
// // //     title: `Geometric Interpretation`,
// // //     content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

// // // The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

// // // $$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$

// // // where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is the area enclosed by the parallelogram whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$. At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

// // // The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously. An algebraic confirmation is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj4: {
// // //     title: `Direction and the Right-Hand Rule`,
// // //     content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

// // // The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

// // // Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

// // // Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product or in any operation on $\\mathbb{R}^2$, making orientation a phenomenon particular to three-dimensional vector multiplication.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj5: {
// // //     title: `Properties of the Cross Product`,
// // //     content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

// // // ## Anti-Commutativity

// // // $$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$

// // // Exchanging the two inputs flips the output vector. In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

// // // ## Distributivity

// // // $$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$

// // // The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

// // // ## Scalar Factoring

// // // $$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$

// // // A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

// // // ## Non-Associativity

// // // $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$

// // // Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion $\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\mathbf{c}$ provides a workaround for simplifying nested cross products, but it does not make associativity valid.

// // // ## Self-Cross Product

// // // $$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$

// // // Crossing a vector with itself always returns the zero vector. Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj6: {
// // //     title: `Parallel Vectors and the Cross Product`,
// // //     content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

// // // $$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\quad \\Longleftrightarrow \\quad \\mathbf{a} \\text{ and } \\mathbf{b} \\text{ are parallel (or one is } \\mathbf{0}\\text{)}$$

// // // Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$.

// // // This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj7: {
// // //     title: `The Scalar Triple Product`,
// // //     content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

// // // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// // // The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is the signed volume of the parallelepiped whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

// // // Taking the absolute value strips the sign and gives the true geometric volume. The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

// // // An equivalent computation arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

// // // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$

// // // A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj8: {
// // //     title: `Dot Product vs Cross Product`,
// // //     content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.

// // // At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

// // // Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

// // // The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

// // // Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj9: {
// // //     title: `Summary of Cross Product Uses`,
// // //     content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // // };


// // // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)

// // // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Algebraic Definition`,
// //     content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

// // @academic[formula_callout:Cross Product (Component Form)
// // $$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$$
// // /linear-algebra/formulas#cross_product_component_form]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

// // A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

// // @academic[formula_callout:Cross Product (Determinant Form)
// // $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$
// // /linear-algebra/formulas#cross_product_determinant_form]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Standard Basis Cross Products`,
// //     content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

// // @academic[formula_callout:Standard Basis Cross Products
// // $$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$
// // /linear-algebra/formulas#standard_basis_cross_products]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Swapping the two factors in any of these pairs flips the sign:

// // $$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$

// // The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

// // Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and distributing the cross product over the resulting sums reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

// // The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Geometric Interpretation`,
// //     content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

// // The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

// // @academic[formula_callout:Cross Product Magnitude
// // $$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$
// // /linear-algebra/formulas#cross_product_magnitude]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is the area enclosed by the parallelogram whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$:

// // @academic[formula_callout:Parallelogram Area
// // $$\\text{Area} = \\|\\mathbf{a} \\times \\mathbf{b}\\|$$
// // /linear-algebra/formulas#parallelogram_area]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

// // The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously. An algebraic confirmation is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Direction and the Right-Hand Rule`,
// //     content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

// // The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

// // Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

// // Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product or in any operation on $\\mathbb{R}^2$, making orientation a phenomenon particular to three-dimensional vector multiplication.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Properties of the Cross Product`,
// //     content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

// // ## Anti-Commutativity

// // @academic[formula_callout:Cross Product Anti-Commutativity
// // $$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$
// // /linear-algebra/formulas#cross_product_anti_commutativity]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Exchanging the two inputs flips the output vector. In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

// // ## Distributivity

// // $$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$

// // The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

// // ## Scalar Factoring

// // $$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$

// // A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

// // ## Non-Associativity

// // $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$

// // Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion provides a workaround for simplifying nested cross products:

// // @academic[formula_callout:Vector Triple Product
// // $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\,\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\,\\mathbf{c}$$
// // /linear-algebra/formulas#vector_triple_product]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // A related identity, due to Lagrange, expresses the dot product of two cross products as a determinant of pairwise dot products:

// // @academic[formula_callout:Lagrange Identity
// // $$(\\mathbf{a} \\times \\mathbf{b}) \\cdot (\\mathbf{c} \\times \\mathbf{d}) = (\\mathbf{a} \\cdot \\mathbf{c})(\\mathbf{b} \\cdot \\mathbf{d}) - (\\mathbf{a} \\cdot \\mathbf{d})(\\mathbf{b} \\cdot \\mathbf{c})$$
// // /linear-algebra/formulas#lagrange_identity]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Setting $\\mathbf{c} = \\mathbf{a}$ and $\\mathbf{d} = \\mathbf{b}$ recovers the magnitude identity $\\|\\mathbf{a} \\times \\mathbf{b}\\|^2 = \\|\\mathbf{a}\\|^2\\|\\mathbf{b}\\|^2 - (\\mathbf{a} \\cdot \\mathbf{b})^2$, which is equivalent to $\\sin^2\\theta = 1 - \\cos^2\\theta$.

// // ## Self-Cross Product

// // $$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$

// // Crossing a vector with itself always returns the zero vector. Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Parallel Vectors and the Cross Product`,
// //     content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

// // @academic[formula_callout:Parallelism Test (Cross Product)
// // $$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\iff \\mathbf{a} \\parallel \\mathbf{b}$$
// // /linear-algebra/formulas#parallelism_test_cross_product]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$. The zero vector is parallel to every vector by convention, so the test absorbs the edge cases naturally.

// // This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `The Scalar Triple Product`,
// //     content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

// // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// // The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is the signed volume of the parallelepiped whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

// // Taking the absolute value strips the sign and gives the true geometric volume of the parallelepiped:

// // @academic[formula_callout:Parallelepiped Volume
// // $$V = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
// // /linear-algebra/formulas#parallelepiped_volume]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

// // The tetrahedron (triangular pyramid) with edges $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ from a common vertex occupies exactly one-sixth of this parallelepiped:

// // @academic[formula_callout:Pyramid Volume
// // $$V = \\tfrac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
// // /linear-algebra/formulas#pyramid_volume]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // The factor $\\tfrac{1}{6}$ arises as $\\tfrac{1}{3}$ (the general pyramid factor $V = \\tfrac{1}{3} \\cdot \\text{base} \\cdot \\text{height}$) times $\\tfrac{1}{2}$ (the triangular base is half the parallelogram base).

// // An equivalent computation arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

// // @academic[formula_callout:Scalar Triple Product
// // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$
// // /linear-algebra/formulas#scalar_triple_product]@

// // @academic[formulas_link:Browse all linear algebra formulas
// // /linear-algebra/formulas]@

// // A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj8: {
// //     title: `Dot Product vs Cross Product`,
// //     content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.

// // At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

// // Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

// // The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

// // Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj9: {
// //     title: `Summary of Cross Product Uses`,
// //     content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };


// //  const introContent = {
// //      id: `intro`,
// //   title: `A Product That Builds Perpendicular Vectors`,
// //   content: `The cross product stands apart from every other operation in this section. It takes two vectors and returns a new vector — one that is perpendicular to both inputs. Its magnitude measures the area of the parallelogram the two vectors span, and its direction is determined by a handedness convention that introduces orientation into three-dimensional space. Unlike the [dot product](!/linear-algebra/vectors/dot-product), which works in any $\\mathbb{R}^n$ and produces a scalar, the cross product is defined exclusively in $\\mathbb{R}^3$ and produces a vector. It is anti-commutative, not associative, and zero precisely when the two inputs are parallel. These departures from familiar algebraic patterns are not defects — they reflect the geometric nature of perpendicularity and area in three dimensions.`,
// // };

// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the cross product formula?",
// //     answer: "For a = (a₁, a₂, a₃) and b = (b₁, b₂, b₃): a × b = (a₂b₃ - a₃b₂, a₃b₁ - a₁b₃, a₁b₂ - a₂b₁). This can be computed using a 3×3 determinant with i, j, k in the first row and the two vectors in the remaining rows.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "What are the cross products of i, j, and k?",
// //     answer: "Following cyclic order: i × j = k, j × k = i, k × i = j. Reversing order negates the result: j × i = -k, etc. Any basis vector crossed with itself gives zero. These nine cases form the foundation for all cross product computations.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "What is the geometric meaning of the cross product?",
// //     answer: "The magnitude ‖a × b‖ = ‖a‖‖b‖sinθ equals the area of the parallelogram spanned by a and b. The direction is perpendicular to both input vectors, exiting the plane they span. Both a·(a × b) and b·(a × b) equal zero.",
// //     sectionId: "3"
// //   },
// //   obj4: {
// //     question: "What is the right-hand rule?",
// //     answer: "Align right-hand fingers along a, curl them toward b through the shorter arc—the extended thumb points in the direction of a × b. Switching operands reverses the thumb direction. This convention defines orientation in 3D space.",
// //     sectionId: "4"
// //   },
// //   obj5: {
// //     question: "What are the properties of the cross product?",
// //     answer: "Anti-commutative: a × b = -(b × a). Distributive over addition. Scalars factor out freely. NOT associative: a × (b × c) ≠ (a × b) × c generally. Self-cross product is zero: a × a = 0.",
// //     sectionId: "5"
// //   },
// //   obj6: {
// //     question: "When is the cross product zero?",
// //     answer: "a × b = 0 if and only if a and b are parallel (or one is zero). Parallel vectors have angle 0 or π, so sinθ = 0 and the magnitude vanishes. This complements the dot product test: zero dot product means perpendicular, zero cross product means parallel.",
// //     sectionId: "6"
// //   },
// //   obj7: {
// //     question: "What is the scalar triple product?",
// //     answer: "a · (b × c) equals the signed volume of the parallelepiped with edges a, b, c. It can be computed as a 3×3 determinant. Zero means the three vectors are coplanar. The sign indicates handedness (positive = right-handed orientation).",
// //     sectionId: "7"
// //   },
// //   obj8: {
// //     question: "What is the difference between dot product and cross product?",
// //     answer: "Dot product: returns scalar, works in any ℝⁿ, commutative, zero means perpendicular, isolates cosθ. Cross product: returns vector, only in ℝ³, anti-commutative, zero means parallel, isolates sinθ. Together they capture all angular information.",
// //     sectionId: "8"
// //   }
// // }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Cross Product",
// //     "description": "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
// //     "url": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product",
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
// //       "name": "Cross Product"
// //     },
// //     "teaches": [
// //       "Cross product formula and determinant method",
// //       "Standard basis cross products i, j, k",
// //       "Geometric interpretation: area and perpendicularity",
// //       "Right-hand rule and orientation",
// //       "Cross product properties",
// //       "Scalar triple product and volume",
// //       "Dot product vs cross product comparison",
// //       "Applications of the cross product"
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
// //         "name": "Vectors",
// //         "item": "https://www.learnmathclass.com/linear-algebra/vectors"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 4,
// //         "name": "Cross Product",
// //         "item": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product"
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
// //     obj2Table,
// //     obj5Table,
// //     obj8Table,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     seoData: {
// //       title: "Cross Product: Formula, Right-Hand Rule & Properties | Learn Math Class",
// //       description: "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
// //       keywords: keyWords.join(", "),
// //       url: "/linear-algebra/vectors/cross-product",
// //       name: "Cross Product"
// //     },
// //   }
// // }
// //    }
// // export default function CrossProductPage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj2Table,
// //   obj5Table,
// //   obj8Table,
// //   summaryTable,
// //   faqQuestions,
// //   schemas,
// // }) {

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
// //           <div key={'obj2-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj2Table }} />,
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
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cross Product</h1>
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


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)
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

//   const keyWords = [
//   "cross product",
//   "vector cross product",
//   "cross product formula",
//   "cross product calculator",
//   "right hand rule",
//   "cross product determinant",
//   "vector product",
//   "cross product properties",
//   "anti-commutative",
//   "scalar triple product",
//   "parallelogram area vector",
//   "perpendicular vector",
//   "cross product vs dot product",
//   "i j k cross product"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation (lookup): i, j, k cross product table (3×3 multiplication grid)
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">a &times; b</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">b = i</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">b = j</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">b = k</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;j</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = j</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">a = k</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">j</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">&minus;i</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: 5 algebraic properties
//   const crossProductLaws = {
//     kicker: 'Vectors · cross product',
//     title: 'Properties of the cross product',
//     tallyLabel: 'entries',
//     intro: 'Linear in each slot and distributive, like the dot product — but anti-commutative rather than commutative, and not associative at all. The two failures are the ones worth holding onto.',
//     footnote: 'Both failures come from the same source: the output is a vector perpendicular to its inputs, so it depends on their order and on which pair you multiply first. The [dot product](!/linear-algebra/vectors/dot-product) returns a scalar and fails in the opposite direction — it commutes freely but leaves $\\mathbb{R}^3$ entirely.',
//     laws: [
//       {
//         name: 'Anti-commutativity',
//         statement: '$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$',
//         verdict: 'conditional',
//         verdictLabel: 'Order flips sign',
//         holdsWhen: 'always — the sign is the rule, not an exception',
//         note: 'Swapping the inputs reverses the output vector. The magnitude is unchanged, so the parallelogram area is the same; only the perpendicular direction flips, which is the right-hand rule reading itself backwards.',
//       },
//       {
//         name: 'Distributivity',
//         statement: '$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$',
//         verdict: 'holds',
//         requires: 'spreads over sums on either side',
//         note: 'Combined with scalar factoring this makes the cross product bilinear — linear in each slot separately, which is what lets it be computed by the [determinant formula](!/linear-algebra/determinants).',
//       },
//       {
//         name: 'Scalar factoring',
//         statement: '$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$',
//         verdict: 'holds',
//         requires: 'any scalar $c$',
//         note: 'Scalars migrate freely between slots and out front. A negative $c$ reverses the output, consistent with anti-commutativity.',
//       },
//       {
//         name: 'Self-cross product',
//         statement: '$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$',
//         verdict: 'conditional',
//         verdictLabel: 'Always zero',
//         holdsWhen: 'for every $\\mathbf{a}$, including $\\mathbf{0}$',
//         note: 'Forced by anti-commutativity: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$, and the only vector equal to its own negative is $\\mathbf{0}$. Geometrically a vector spans no parallelogram with itself, so there is no area and no unique perpendicular.',
//       },
//       {
//         name: 'Associativity',
//         statement: '$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c}$',
//         verdict: 'fails',
//         failsWhen: 'in general — parenthesisation changes the result',
//         note: 'The triple product expansion $\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = \\mathbf{b}(\\mathbf{a}\\cdot\\mathbf{c}) - \\mathbf{c}(\\mathbf{a}\\cdot\\mathbf{b})$ is the workaround: it rewrites a nested cross product without one.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'a = i,  b = i,  c = j',
//             'a × (b × c) = i × (i × j) = i × k = −j',
//             '(a × b) × c = (i × i) × j = 0 × j = 0',
//           ],
//         },
//       },
//       {
//         name: 'Cancellation',
//         statement: '$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{a} \\times \\mathbf{c} \\nRightarrow \\mathbf{b} = \\mathbf{c}$',
//         verdict: 'fails',
//         failsWhen: 'always, for $\\mathbf{a} \\neq \\mathbf{0}$',
//         note: 'The cross product discards whatever is parallel to $\\mathbf{a}$ — the mirror image of the [dot product](!/linear-algebra/vectors/dot-product), which discards whatever is perpendicular. Between them nothing is lost, which is why the two together determine a vector completely.',
//         witness: {
//           label: 'Witness',
//           lines: [
//             'a = (1, 0, 0),  b = (0, 1, 0),  c = (1, 1, 0)',
//             'a × b = a × c = (0, 0, 1),  yet b ≠ c',
//           ],
//         },
//       },
//     ],
//   }

//   // obj8 — comparison: dot product vs cross product across 6 attributes
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Attribute</th>
//       <th style="${tableHeaders.comparison}"><a href="/linear-algebra/vectors/dot-product" style="color: white; text-decoration: underline;">Dot product</a></th>
//       <th style="${tableHeaders.comparison}">Cross product</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Output type</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar (number)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any &reals;<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only &reals;<sup>3</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Order sensitivity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative: a &middot; b = b &middot; a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">anti-commutative: a &times; b = &minus;(b &times; a)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero means</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular (&theta; = &pi;/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parallel (&theta; = 0 or &pi;)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Angular factor extracted</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos &theta;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin &theta;</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Geometric reading</td>
//       <td style="padding: 12px 15px; color: #34495e;">projection of one vector onto the other</td>
//       <td style="padding: 12px 15px; color: #34495e;">area of the parallelogram they span</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — summary capstone: 7 uses of the cross product
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Result</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//       <th style="${tableHeaders.summary}">What it captures</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Area of a parallelogram</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Vert;a &times; b&Vert; = &Vert;a&Vert; &Vert;b&Vert; sin &theta;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">size of the region spanned by a and b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Perpendicular direction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b &perp; a&nbsp;&nbsp;and&nbsp;&nbsp;a &times; b &perp; b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a vector normal to the plane of a and b</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/properties" style="${linkStyle}">Test for parallelism</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b = 0 &hArr; a &parallel; b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when two vectors are collinear</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-handed orientation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i &times; j = k (by convention)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">resolves the two-normal ambiguity</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Volume of a parallelepiped</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a &middot; (b &times; c)|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signed volume of the box with edges a, b, c</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test for coplanarity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &middot; (b &times; c) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when three vectors lie in one plane</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Vector triple product</td>
//       <td style="padding: 12px 15px; color: #34495e;">a &times; (b &times; c) = (a &middot; c)b &minus; (a &middot; b)c</td>
//       <td style="padding: 12px 15px; color: #34495e;">reduces a nested cross product to a sum of scaled vectors</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS ----------

// //  const sectionsContent = {
// //   obj1: {
// //     title: `Algebraic Definition`,
// //     content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

// // $$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1)$$

// // The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

// // A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

// // $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$

// // Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Standard Basis Cross Products`,
// //     content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

// // $$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$

// // Swapping the two factors in any of these pairs flips the sign:

// // $$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$

// // The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

// // Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and distributing the cross product over the resulting sums reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

// // The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Geometric Interpretation`,
// //     content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

// // The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

// // $$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$

// // where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is the area enclosed by the parallelogram whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$. At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

// // The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously. An algebraic confirmation is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Direction and the Right-Hand Rule`,
// //     content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

// // The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

// // Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

// // Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product or in any operation on $\\mathbb{R}^2$, making orientation a phenomenon particular to three-dimensional vector multiplication.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Properties of the Cross Product`,
// //     content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

// // ## Anti-Commutativity

// // $$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$

// // Exchanging the two inputs flips the output vector. In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

// // ## Distributivity

// // $$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$

// // The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

// // ## Scalar Factoring

// // $$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$

// // A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

// // ## Non-Associativity

// // $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$

// // Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion $\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\mathbf{c}$ provides a workaround for simplifying nested cross products, but it does not make associativity valid.

// // ## Self-Cross Product

// // $$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$

// // Crossing a vector with itself always returns the zero vector. Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Parallel Vectors and the Cross Product`,
// //     content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

// // $$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\quad \\Longleftrightarrow \\quad \\mathbf{a} \\text{ and } \\mathbf{b} \\text{ are parallel (or one is } \\mathbf{0}\\text{)}$$

// // Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$.

// // This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `The Scalar Triple Product`,
// //     content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

// // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// // The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is the signed volume of the parallelepiped whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

// // Taking the absolute value strips the sign and gives the true geometric volume. The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

// // An equivalent computation arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

// // $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$

// // A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj8: {
// //     title: `Dot Product vs Cross Product`,
// //     content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.

// // At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

// // Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

// // The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

// // Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj9: {
// //     title: `Summary of Cross Product Uses`,
// //     content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Algebraic Definition`,
//     content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

// @academic[formula_callout:Cross Product (Component Form)
// $$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$$
// /linear-algebra/formulas#cross_product_component_form]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

// A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

// @academic[formula_callout:Cross Product (Determinant Form)
// $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$
// /linear-algebra/formulas#cross_product_determinant_form]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Standard Basis Cross Products`,
//     content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

// @academic[formula_callout:Standard Basis Cross Products
// $$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$
// /linear-algebra/formulas#standard_basis_cross_products]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Swapping the two factors in any of these pairs flips the sign:

// $$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$

// The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

// Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and distributing the cross product over the resulting sums reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

// The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Geometric Interpretation`,
//     content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

// The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

// @academic[formula_callout:Cross Product Magnitude
// $$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$
// /linear-algebra/formulas#cross_product_magnitude]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is the area enclosed by the parallelogram whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$:

// @academic[formula_callout:Parallelogram Area
// $$\\text{Area} = \\|\\mathbf{a} \\times \\mathbf{b}\\|$$
// /linear-algebra/formulas#parallelogram_area]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

// The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously. An algebraic confirmation is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Direction and the Right-Hand Rule`,
//     content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

// The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

// Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

// Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product or in any operation on $\\mathbb{R}^2$, making orientation a phenomenon particular to three-dimensional vector multiplication.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Properties of the Cross Product`,
//     content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

// ## Anti-Commutativity

// @academic[formula_callout:Cross Product Anti-Commutativity
// $$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$
// /linear-algebra/formulas#cross_product_anti_commutativity]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Exchanging the two inputs flips the output vector. In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

// ## Distributivity

// $$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$

// The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

// ## Scalar Factoring

// $$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$

// A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

// ## Non-Associativity

// $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$

// Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion provides a workaround for simplifying nested cross products:

// @academic[formula_callout:Vector Triple Product
// $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\,\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\,\\mathbf{c}$$
// /linear-algebra/formulas#vector_triple_product]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// A related identity, due to Lagrange, expresses the dot product of two cross products as a determinant of pairwise dot products:

// @academic[formula_callout:Lagrange Identity
// $$(\\mathbf{a} \\times \\mathbf{b}) \\cdot (\\mathbf{c} \\times \\mathbf{d}) = (\\mathbf{a} \\cdot \\mathbf{c})(\\mathbf{b} \\cdot \\mathbf{d}) - (\\mathbf{a} \\cdot \\mathbf{d})(\\mathbf{b} \\cdot \\mathbf{c})$$
// /linear-algebra/formulas#lagrange_identity]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Setting $\\mathbf{c} = \\mathbf{a}$ and $\\mathbf{d} = \\mathbf{b}$ recovers the magnitude identity $\\|\\mathbf{a} \\times \\mathbf{b}\\|^2 = \\|\\mathbf{a}\\|^2\\|\\mathbf{b}\\|^2 - (\\mathbf{a} \\cdot \\mathbf{b})^2$, which is equivalent to $\\sin^2\\theta = 1 - \\cos^2\\theta$.

// ## Self-Cross Product

// $$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$

// Crossing a vector with itself always returns the zero vector. Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Parallel Vectors and the Cross Product`,
//     content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

// @academic[formula_callout:Parallelism Test (Cross Product)
// $$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\iff \\mathbf{a} \\parallel \\mathbf{b}$$
// /linear-algebra/formulas#parallelism_test_cross_product]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$. The zero vector is parallel to every vector by convention, so the test absorbs the edge cases naturally.

// This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `The Scalar Triple Product`,
//     content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

// $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is the signed volume of the parallelepiped whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

// Taking the absolute value strips the sign and gives the true geometric volume of the parallelepiped:

// @academic[formula_callout:Parallelepiped Volume
// $$V = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
// /linear-algebra/formulas#parallelepiped_volume]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

// The tetrahedron (triangular pyramid) with edges $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ from a common vertex occupies exactly one-sixth of this parallelepiped:

// @academic[formula_callout:Pyramid Volume
// $$V = \\tfrac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
// /linear-algebra/formulas#pyramid_volume]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The factor $\\tfrac{1}{6}$ arises as $\\tfrac{1}{3}$ (the general pyramid factor $V = \\tfrac{1}{3} \\cdot \\text{base} \\cdot \\text{height}$) times $\\tfrac{1}{2}$ (the triangular base is half the parallelogram base).

// An equivalent computation arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

// @academic[formula_callout:Scalar Triple Product
// $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$
// /linear-algebra/formulas#scalar_triple_product]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Dot Product vs Cross Product`,
//     content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.

// At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

// Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

// The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

// Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj9: {
//     title: `Summary of Cross Product Uses`,
//     content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


//  const introContent = {
//      id: `intro`,
//   title: `A Product That Builds Perpendicular Vectors`,
//   content: `The cross product stands apart from every other operation in this section. It takes two vectors and returns a new vector — one that is perpendicular to both inputs. Its magnitude measures the area of the parallelogram the two vectors span, and its direction is determined by a handedness convention that introduces orientation into three-dimensional space. Unlike the [dot product](!/linear-algebra/vectors/dot-product), which works in any $\\mathbb{R}^n$ and produces a scalar, the cross product is defined exclusively in $\\mathbb{R}^3$ and produces a vector. It is anti-commutative, not associative, and zero precisely when the two inputs are parallel. These departures from familiar algebraic patterns are not defects — they reflect the geometric nature of perpendicularity and area in three dimensions.`,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is the cross product formula?",
//     answer: "For a = (a₁, a₂, a₃) and b = (b₁, b₂, b₃): a × b = (a₂b₃ - a₃b₂, a₃b₁ - a₁b₃, a₁b₂ - a₂b₁). This can be computed using a 3×3 determinant with i, j, k in the first row and the two vectors in the remaining rows.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What are the cross products of i, j, and k?",
//     answer: "Following cyclic order: i × j = k, j × k = i, k × i = j. Reversing order negates the result: j × i = -k, etc. Any basis vector crossed with itself gives zero. These nine cases form the foundation for all cross product computations.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the geometric meaning of the cross product?",
//     answer: "The magnitude ‖a × b‖ = ‖a‖‖b‖sinθ equals the area of the parallelogram spanned by a and b. The direction is perpendicular to both input vectors, exiting the plane they span. Both a·(a × b) and b·(a × b) equal zero.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is the right-hand rule?",
//     answer: "Align right-hand fingers along a, curl them toward b through the shorter arc—the extended thumb points in the direction of a × b. Switching operands reverses the thumb direction. This convention defines orientation in 3D space.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What are the properties of the cross product?",
//     answer: "Anti-commutative: a × b = -(b × a). Distributive over addition. Scalars factor out freely. NOT associative: a × (b × c) ≠ (a × b) × c generally. Self-cross product is zero: a × a = 0.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "When is the cross product zero?",
//     answer: "a × b = 0 if and only if a and b are parallel (or one is zero). Parallel vectors have angle 0 or π, so sinθ = 0 and the magnitude vanishes. This complements the dot product test: zero dot product means perpendicular, zero cross product means parallel.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "What is the scalar triple product?",
//     answer: "a · (b × c) equals the signed volume of the parallelepiped with edges a, b, c. It can be computed as a 3×3 determinant. Zero means the three vectors are coplanar. The sign indicates handedness (positive = right-handed orientation).",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What is the difference between dot product and cross product?",
//     answer: "Dot product: returns scalar, works in any ℝⁿ, commutative, zero means perpendicular, isolates cosθ. Cross product: returns vector, only in ℝ³, anti-commutative, zero means parallel, isolates sinθ. Together they capture all angular information.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Cross Product",
//     "description": "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product",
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
//       "name": "Cross Product"
//     },
//     "teaches": [
//       "Cross product formula and determinant method",
//       "Standard basis cross products i, j, k",
//       "Geometric interpretation: area and perpendicularity",
//       "Right-hand rule and orientation",
//       "Cross product properties",
//       "Scalar triple product and volume",
//       "Dot product vs cross product comparison",
//       "Applications of the cross product"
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
//         "name": "Cross Product",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product"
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
//     crossProductLaws,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Cross Product: Formula, Right-Hand Rule & Properties | Learn Math Class",
//       description: "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vectors/cross-product",
//       name: "Cross Product"
//     },
//   }
// }
//    }
// export default function CrossProductPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   crossProductLaws,
//   obj8Table,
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
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <DiagramFrame
//             key={'obj5-diagram'}
//             id="cross-product-laws"
//             title="Properties of the cross product"
//             source="/linear-algebra/vectors/cross-product"
//           >
//             <PropertyLawCard data={crossProductLaws} theme="navy" variant="docket" />
//           </DiagramFrame>,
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
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cross Product</h1>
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


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)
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
import ObjectTypeProfile from '@/app/components/infographics/linear-algebra/ObjectTypeProfile'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import crossProductDiagrams from '@/app/components/linear-algebra copy/matrix/crossProductDiagrams'
import renderVectorArrowsV5 from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows.v5'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laVectorsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vectors'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The cross product of two vectors in R³ gives a vector perpendicular to both. The page covers the formula and the determinant method, the standard basis products, the right-hand rule, the geometric meaning as an area, the properties, parallel vectors, the scalar triple product, and a comparison with the dot product.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="16,54 46,54 60,40 30,40" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><line x1="16" y1="54" x2="44.5" y2="54.0" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="46.0,54.0 42.2,55.8 42.2,52.2" fill="#185FA5"/><line x1="16" y1="54" x2="28.939339828220177" y2="41.06066017177982" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="30.0,40.0 28.6,44.0 26.0,41.4" fill="#854F0B"/><line x1="16" y1="54" x2="16.0" y2="15.5" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><polygon points="16.0,14.0 17.8,17.8 14.2,17.8" fill="#27500A"/><text x="24" y="22" font-family="Georgia,serif" font-size="7" fill="#27500A" text-anchor="start" font-style="italic">u &#215; v</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">perpendicular to both</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Cross Product Uses"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Result","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"What it captures","type":"text"}],"items":[{"id":"r1","name":"Area of a parallelogram","values":{"c1":"&Vert;a × b&Vert; = &Vert;a&Vert; &Vert;b&Vert; sin θ","c2":"size of the region spanned by a and b"}},{"id":"r2","name":"Perpendicular direction","values":{"c1":"a × b &perp; a and a × b &perp; b","c2":"a vector normal to the plane of a and b"}},{"id":"r3","name":"[Test for parallelism](!/linear-algebra/vectors/properties)","values":{"c1":"a × b = 0 ⇔ a &parallel; b","c2":"detects when two vectors are collinear"}},{"id":"r4","name":"Right-handed orientation","values":{"c1":"i × j = k (by convention)","c2":"resolves the two-normal ambiguity"}},{"id":"r5","name":"Volume of a parallelepiped","values":{"c1":"|a · (b × c)|","c2":"volume of the box with edges a, b, c (without the absolute value, the signed volume)"}},{"id":"r6","name":"Test for coplanarity","values":{"c1":"a · (b × c) = 0","c2":"detects when three vectors lie in one plane"}},{"id":"r7","name":"Vector triple product","values":{"c1":"a × (b × c) = (a · c)b − (a · b)c","c2":"reduces a nested cross product to a sum of scaled vectors"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Standard Basis Cross Products"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"a × b","features":[{"id":"c1","name":"b = i","type":"text"},{"id":"c2","name":"b = j","type":"text"},{"id":"c3","name":"b = k","type":"text"}],"items":[{"id":"r1","name":"a = i","values":{"c1":"0","c2":"k","c3":"−j"}},{"id":"r2","name":"a = j","values":{"c1":"−k","c2":"0","c3":"i"}},{"id":"r3","name":"a = k","values":{"c1":"j","c2":"−i","c3":"0"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Compute the cross product", href: "/linear-algebra/vectors/methods/cross-product", desc: "Expand a 3×3 determinant with i, j, k in the top row; mind the minus sign on the middle term.", level: "composite", here: "#1" },
    ] },
    { title: "More vector methods", items: [
      { skill: "Compute the dot product", href: "/linear-algebra/vectors/methods/dot-product", desc: "Multiply matching components and add; or use the two lengths and the angle between them.", level: "composite" },
      { skill: "Find the angle between two vectors", href: "/linear-algebra/vectors/methods/angle-between-vectors", desc: "Divide the dot product by the product of the lengths, then take the inverse cosine.", level: "composite" },
      { skill: "Project one vector onto another", href: "/linear-algebra/vectors/methods/vector-projection", desc: "Scale the target vector by the dot product over its squared length; the rest is perpendicular.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vectors/methods", label: "All vector methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vectors/cross-product')

  const keyWords = [
  "cross product",
  "vector cross product",
  "cross product formula",
  "cross product calculator",
  "right hand rule",
  "cross product determinant",
  "vector product",
  "cross product properties",
  "anti-commutative",
  "scalar triple product",
  "parallelogram area vector",
  "perpendicular vector",
  "cross product vs dot product",
  "i j k cross product"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation (lookup): i, j, k cross product table (3×3 multiplication grid)
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">a &times; b</th>
      <th style="${tableHeaders.aggregation} text-align: center;">b = i</th>
      <th style="${tableHeaders.aggregation} text-align: center;">b = j</th>
      <th style="${tableHeaders.aggregation} text-align: center;">b = k</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;j</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">a = j</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&minus;k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">a = k</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">j</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">&minus;i</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: 5 algebraic properties
  const crossProductLaws = {
    kicker: 'Vectors · cross product',
    title: 'Properties of the cross product',
    tallyLabel: 'entries',
    intro: 'Linear in each slot and distributive, like the dot product — but anti-commutative rather than commutative, and not associative at all. The two failures are the ones worth holding onto.',
    footnote: 'Both failures come from the same source: the output is a vector perpendicular to its inputs, so it depends on their order and on which pair you multiply first. The [dot product](!/linear-algebra/vectors/dot-product) returns a scalar and fails in the opposite direction — it commutes freely but leaves $\\mathbb{R}^3$ entirely.',
    laws: [
      {
        name: 'Anti-commutativity',
        statement: '$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$',
        verdict: 'conditional',
        verdictLabel: 'Order flips sign',
        holdsWhen: 'always — the sign is the rule, not an exception',
        note: 'Swapping the inputs reverses the output vector. The magnitude is unchanged, so the parallelogram area is the same; only the perpendicular direction flips, which is the right-hand rule reading itself backwards.',
      },
      {
        name: 'Distributivity',
        statement: '$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$',
        verdict: 'holds',
        requires: 'spreads over sums on either side',
        note: 'Combined with scalar factoring this makes the cross product bilinear — linear in each slot separately, which is what lets it be computed by the [determinant formula](!/linear-algebra/determinants).',
      },
      {
        name: 'Scalar factoring',
        statement: '$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$',
        verdict: 'holds',
        requires: 'any scalar $c$',
        note: 'Scalars migrate freely between slots and out front. A negative $c$ reverses the output, consistent with anti-commutativity.',
      },
      {
        name: 'Self-cross product',
        statement: '$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$',
        verdict: 'conditional',
        verdictLabel: 'Always zero',
        holdsWhen: 'for every $\\mathbf{a}$, including $\\mathbf{0}$',
        note: 'Forced by anti-commutativity: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$, and the only vector equal to its own negative is $\\mathbf{0}$. Geometrically a vector spans no parallelogram with itself, so there is no area and no unique perpendicular.',
      },
      {
        name: 'Associativity',
        statement: '$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c}$',
        verdict: 'fails',
        failsWhen: 'in general — parenthesisation changes the result',
        note: 'The triple product expansion $\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = \\mathbf{b}(\\mathbf{a}\\cdot\\mathbf{c}) - \\mathbf{c}(\\mathbf{a}\\cdot\\mathbf{b})$ is the workaround: it rewrites a nested cross product without one.',
        witness: {
          label: 'Witness',
          lines: [
            'a = i,  b = i,  c = j',
            'a × (b × c) = i × (i × j) = i × k = −j',
            '(a × b) × c = (i × i) × j = 0 × j = 0',
          ],
        },
      },
      {
        name: 'Cancellation',
        statement: '$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{a} \\times \\mathbf{c} \\nRightarrow \\mathbf{b} = \\mathbf{c}$',
        verdict: 'fails',
        failsWhen: 'always, for $\\mathbf{a} \\neq \\mathbf{0}$',
        note: 'The cross product discards whatever is parallel to $\\mathbf{a}$ — the mirror image of the [dot product](!/linear-algebra/vectors/dot-product), which discards whatever is perpendicular. Between them nothing is lost, which is why the two together determine a vector completely.',
        witness: {
          label: 'Witness',
          lines: [
            'a = (1, 0, 0),  b = (0, 1, 0),  c = (1, 1, 0)',
            'a × b = a × c = (0, 0, 1),  yet b ≠ c',
          ],
        },
      },
    ],
  }

  // obj8 — comparison: dot product vs cross product across 6 attributes
  // obj8 — the two products, opposed attribute by attribute
  const productComparison = {
    kicker: 'Vectors \u00B7 two products',
    title: 'Dot against cross',
    tallyLabel: 'products',
    intro: 'Two ways of multiplying vectors that disagree on almost every attribute. Where one is zero the other is largest, and between them they measure the two things a pair of vectors has: how much they agree, and how much they span.',
    footnote: 'The opposition is systematic rather than coincidental. One extracts $\\cos\\theta$ and one extracts $\\sin\\theta$, and every difference below follows: zero at opposite angles, scalar against vector, commutative against sign-reversing. Given both products, $\\theta$ is determined completely \u2014 neither alone suffices.',
    slots: [
      { key: 'output',   label: 'output' },
      { key: 'domain',   label: 'defined in' },
      { key: 'order',    label: 'swapping the arguments' },
      { key: 'zeroWhen', label: 'zero when' },
      { key: 'reading',  label: 'geometric reading' },
    ],
    groups: [
      {
        heading: 'Measures agreement',
        types: [
          {
            name: 'Dot product',
            anchor: '#8',
            shape: 'diagonal',
            condition: '$\\mathbf{a} \\cdot \\mathbf{b} = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta$',
            properties: {
              output: 'a scalar',
              domain: 'any $\\mathbb{R}^n$',
              order: 'unchanged \u2014 commutative',
              zeroWhen: 'perpendicular, $\\theta = \\pi/2$',
              reading: 'projection of one onto the other',
            },
            note: 'Extracts $\\cos\\theta$, so it is largest when the vectors align and vanishes when they are perpendicular. Leaves $\\mathbb{R}^n$ entirely \u2014 see [dot product properties](!/linear-algebra/vectors/dot-product).',
          },
        ],
      },
      {
        heading: 'Measures spread',
        types: [
          {
            name: 'Cross product',
            anchor: '#8',
            shape: 'skew',
            condition: '$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\sin\\theta$',
            properties: {
              output: 'a vector',
              domain: 'only $\\mathbb{R}^3$',
              order: 'sign reverses \u2014 anti-commutative',
              zeroWhen: 'parallel, $\\theta = 0$ or $\\pi$',
              reading: 'area of the parallelogram spanned',
            },
            note: 'Extracts $\\sin\\theta$, so it is largest when the vectors are perpendicular and vanishes when they are parallel \u2014 the exact opposite of the row above. Stays inside $\\mathbb{R}^3$, and only exists there.',
          },
        ],
      },
    ],
  }

  // obj9 — summary capstone: 7 uses of the cross product
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Result</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">What it captures</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Area of a parallelogram</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Vert;a &times; b&Vert; = &Vert;a&Vert; &Vert;b&Vert; sin &theta;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">size of the region spanned by a and b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Perpendicular direction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b &perp; a&nbsp;&nbsp;and&nbsp;&nbsp;a &times; b &perp; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a vector normal to the plane of a and b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/properties" style="${linkStyle}">Test for parallelism</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &times; b = 0 &hArr; a &parallel; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when two vectors are collinear</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-handed orientation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i &times; j = k (by convention)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">resolves the two-normal ambiguity</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Volume of a parallelepiped</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a &middot; (b &times; c)|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">volume of the box with edges a, b, c (without the absolute value, the signed volume)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test for coplanarity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &middot; (b &times; c) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detects when three vectors lie in one plane</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Vector triple product</td>
      <td style="padding: 12px 15px; color: #34495e;">a &times; (b &times; c) = (a &middot; c)b &minus; (a &middot; b)c</td>
      <td style="padding: 12px 15px; color: #34495e;">reduces a nested cross product to a sum of scaled vectors</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS ----------

//  const sectionsContent = {
//   obj1: {
//     title: `Algebraic Definition`,
//     content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

// $$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1)$$

// The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

// A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

// $$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$

// Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Standard Basis Cross Products`,
//     content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

// $$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$

// Swapping the two factors in any of these pairs flips the sign:

// $$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$

// The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

// Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and distributing the cross product over the resulting sums reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

// The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Geometric Interpretation`,
//     content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

// The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

// $$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$

// where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is the area enclosed by the parallelogram whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$. At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

// The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously. An algebraic confirmation is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Direction and the Right-Hand Rule`,
//     content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

// The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

// Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

// Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product or in any operation on $\\mathbb{R}^2$, making orientation a phenomenon particular to three-dimensional vector multiplication.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Properties of the Cross Product`,
//     content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

// ## Anti-Commutativity

// $$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$

// Exchanging the two inputs flips the output vector. In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

// ## Distributivity

// $$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$

// The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

// ## Scalar Factoring

// $$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$

// A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

// ## Non-Associativity

// $$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$

// Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion $\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\mathbf{c}$ provides a workaround for simplifying nested cross products, but it does not make associativity valid.

// ## Self-Cross Product

// $$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$

// Crossing a vector with itself always returns the zero vector. Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Parallel Vectors and the Cross Product`,
//     content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

// $$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\quad \\Longleftrightarrow \\quad \\mathbf{a} \\text{ and } \\mathbf{b} \\text{ are parallel (or one is } \\mathbf{0}\\text{)}$$

// Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$.

// This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `The Scalar Triple Product`,
//     content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

// $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$

// The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is the signed volume of the parallelepiped whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

// Taking the absolute value strips the sign and gives the true geometric volume. The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

// An equivalent computation arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

// $$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$

// A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Dot Product vs Cross Product`,
//     content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.

// At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

// Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

// The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

// Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj9: {
//     title: `Summary of Cross Product Uses`,
//     content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj5 aggregation, obj8 comparison, obj9 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Algebraic Definition") — template B,
// definition first. Running instance: (1, 2, 3) × (4, 5, 6) = (−3, 6, −3),
// the pair in the section's pitfall aside. Old obj1 text is kept in
// sectionsContent.obj1, unused; its two formula boxes with links, the pitfall
// aside, five passages and the determinant demo frame with its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCompTable = ciTableOpen(['component', 'formula', 'with a = (1, 2, 3), b = (4, 5, 6)', 'value']) +
  ciRow(['first', 'a₂b₃ − a₃b₂', '2·6 − 3·5', '−3']) +
  ciRow(['second', 'a₃b₁ − a₁b₃', '3·4 − 1·6', '6'], { shade: true }) +
  ciRow(['third', 'a₁b₂ − a₂b₁', '1·5 − 2·4', '−3'], { last: true }) +
  '</tbody></table>'
const ciCheckTable = ciTableOpen(['dot product with (−3, 6, −3)', 'work', 'result']) +
  ciRow(['a = (1, 2, 3)', '−3 + 12 − 9', '0']) +
  ciRow(['b = (4, 5, 6)', '−12 + 30 − 18', '0'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Algebraic Definition`,
    content: `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:

@academic[formula_callout:Cross Product (Component Form)
$$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$$
/linear-algebra/formulas#cross_product_component_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.

A convenient way to package the computation uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:

@academic[formula_callout:Cross Product (Determinant Form)
$$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$
/linear-algebra/formulas#cross_product_determinant_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the minus on the middle component
Expanding with $+$ on the $\\mathbf{j}$ term gives $(1, 2, 3) \\times (4, 5, 6) = (-3, -6, -3)$. The cofactor signs are $+, -, +$, so the $\\mathbf{j}$ term is $-(1 \\cdot 6 - 3 \\cdot 4)\\,\\mathbf{j} = 6\\mathbf{j}$, and the result is $(-3, 6, -3)$.
[Read more](!#pitfall-dropping-the-minus-on-the-middle-component)]@

Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.

To compute the cross product of two specific vectors, use the [vector calculator](!/linear-algebra/calculators/vectors).`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Cross Product Notation`,
    lead: `The multiplication sign that finally became order-sensitive, the triple product with only one legal parse, and the three ways to spell one basis.`,
    inherited: `Bold vectors — [vector notation](!/linear-algebra/vectors/basic-operations#notation); the dot — [dot product notation](!/linear-algebra/vectors/dot-product#notation); the symbolic-determinant device is the body's own **Algebraic Definition** above.`,
    entries: [
      {
        id: 'cross-mark',
        tex: `$\\mathbf{a} \\times \\mathbf{b}$`,
        read: `a cross b`,
        means: `The arithmetic $\\times$ recycled for a new operation — vector in, vector out, and **only** in $\\mathbb{R}^3$. For the first time in a student's notation, order changes the answer: $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$, as **Properties of the Cross Product** below develops.`,
        cases: `$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$ — the bold zero, a vector. Against the [dot](!/linear-algebra/vectors/dot-product#notation): same inputs, different species out — scalar from the dot, vector from the cross.`,
        alsoWritten: `$\\mathbf{a} \\wedge \\mathbf{b}$ — the wedge, standard in French texts for this very operation; in differential geometry the wedge is a related but distinct exterior product, so the symbol does not travel safely between fields.`,
        confusedWith: `Scalar multiplication written with $\\times$. Between numbers, $\\times$ and $\\cdot$ are interchangeable; between vectors they are two different operations — carrying the arithmetic habit across is a species error.`,
      },
      {
        id: 'triple-product-parse',
        tex: `$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$`,
        read: `a dot, b cross c`,
        means: `The scalar triple product — and its parentheses are a courtesy, not a necessity: the other grouping $(\\mathbf{a} \\cdot \\mathbf{b}) \\times \\mathbf{c}$ is a species error, a scalar crossed with a vector. Only one parse exists; the volume it computes is **The Scalar Triple Product** below.`,
        cases: `The cyclic shuffle preserves it — $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\mathbf{b} \\cdot (\\mathbf{c} \\times \\mathbf{a})$ — while any swap of two letters flips the sign, mirroring the cross product's own antisymmetry.`,
        alsoWritten: `$[\\mathbf{a}, \\mathbf{b}, \\mathbf{c}]$ — the box-product bracket, common in Russian and European texts, where the operation is called the mixed product; some write plain $(\\mathbf{a}, \\mathbf{b}, \\mathbf{c})$, colliding with tuples.`,
        confusedWith: `A vector result. The nesting reads inside-out: the cross builds a vector, the dot collapses it — the triple product is a **number**, single bars only when its absolute value is taken.`,
      },
      {
        id: 'basis-spellings',
        tex: `$\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$`,
        read: `The standard basis of R-three`,
        means: `This page's spelling of the three coordinate directions — bold letters, as in **Standard Basis Cross Products** below. Two rival spellings coexist: the hatted $\\hat{\\imath}, \\hat{\\jmath}, \\hat{k}$ of physics, per [norm notation](!/linear-algebra/vectors/magnitude#notation), and the subscripted $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ that survives beyond three dimensions.`,
        cases: `The $\\mathbf{e}_i$ form is the only one that scales — $\\mathbb{R}^7$ has an $\\mathbf{e}_5$ but no letter for it; $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ are a three-dimensional luxury.`,
        alsoWritten: `$\\mathbf{u}_x, \\mathbf{u}_y, \\mathbf{u}_z$ — axis-subscripted, in engineering texts.`,
        confusedWith: `The [imaginary unit](!/complex-numbers/basics). Unbolded $i$ is $\\sqrt{-1}$ — and the collision is historical, not accidental: Hamilton's quaternions $i, j, k$ are the ancestors of both this basis and the cross product itself.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vectors`,
    parentLabel: `Vectors`,
  },
  obj2: {
    title: `Standard Basis Cross Products`,
    content: `Crossing pairs of the standard basis vectors $\\mathbf{i} = (1,0,0)$, $\\mathbf{j} = (0,1,0)$, $\\mathbf{k} = (0,0,1)$ produces a pattern governed by cyclic order:

@academic[formula_callout:Standard Basis Cross Products
$$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$$
/linear-algebra/formulas#standard_basis_cross_products]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Swapping the two factors in any of these pairs flips the sign:

@academic[formula_callout:Standard Basis Cross Products
$$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$$]@



The organizing principle is a directed loop $\\mathbf{i} \\to \\mathbf{j} \\to \\mathbf{k} \\to \\mathbf{i}$. Traversing it in the forward direction yields a positive basis vector; going against the loop negates the outcome. Any basis vector crossed with a copy of itself gives $\\mathbf{0}$: $\\mathbf{i} \\times \\mathbf{i} = \\mathbf{j} \\times \\mathbf{j} = \\mathbf{k} \\times \\mathbf{k} = \\mathbf{0}$.

Every cross product in $\\mathbb{R}^3$ can be traced back to these nine cases. Expressing both input vectors as [linear combinations](!/linear-algebra/vectors/linear-combinations) of $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ and [distributing the cross product over the resulting sums](https://linearalgebranotes.com/vectors/cross-product#rule-linear) reduces the computation to a collection of basis-pair cross products. Gathering terms afterward recovers the component formula.

The nine pairings sit in one lookup grid below, with the left input vector indexing the rows and the right input indexing the columns.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Geometric Interpretation`,
    content: `The cross product carries geometric content on two distinct levels — one captured by its length, the other by its orientation in space.

The [magnitude](!/linear-algebra/vectors/magnitude) satisfies:

@academic[formula_callout:Cross Product Magnitude
$$\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$$
/linear-algebra/formulas#cross_product_magnitude]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

where $\\theta$ is the angle separating $\\mathbf{a}$ and $\\mathbf{b}$. The product $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ has a clean geometric reading: it is [the area enclosed by the parallelogram](https://linearalgebranotes.com/vectors/cross-product#rule-length) whose adjacent sides are $\\mathbf{a}$ and $\\mathbf{b}$:

@academic[formula_callout:Parallelogram Area
$$\\text{Area} = \\|\\mathbf{a} \\times \\mathbf{b}\\|$$
/linear-algebra/formulas#parallelogram_area]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

At $\\theta = \\frac{\\pi}{2}$ the sine reaches $1$ and the parallelogram attains its largest possible area for those two lengths — a rectangle. At $\\theta = 0$ or $\\theta = \\pi$ the sine vanishes, the two sides collapse onto the same line, and the enclosed area drops to zero.

The direction of $\\mathbf{a} \\times \\mathbf{b}$ sits at a right angle to both $\\mathbf{a}$ and $\\mathbf{b}$ simultaneously.

[An algebraic confirmation](https://linearalgebranotes.com/vectors/cross-product#rule-perpendicular) is straightforward: evaluate $\\mathbf{a} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ and $\\mathbf{b} \\cdot (\\mathbf{a} \\times \\mathbf{b})$ component by component, and both [dot products](!/linear-algebra/vectors/dot-product) reduce to zero. The cross product therefore solves a problem that no other operation in the section addresses — it constructs a direction that exits the plane spanned by two given vectors.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Direction and the Right-Hand Rule`,
    content: `A plane in $\\mathbb{R}^3$ has two unit normals — they point in opposite directions, and the magnitude formula alone cannot choose between them. Resolving this ambiguity requires an external convention: the right-hand rule.

The procedure is physical: align the fingers of the right hand along $\\mathbf{a}$ and curl them toward $\\mathbf{b}$ through the shorter arc. The extended thumb then indicates which of the two perpendicular directions $\\mathbf{a} \\times \\mathbf{b}$ adopts.

Switching the operands — computing $\\mathbf{b} \\times \\mathbf{a}$ instead — reverses the curl direction, sending the thumb the opposite way. This is the geometric engine behind anti-commutativity: the two cross products share the same length but face in opposite directions.

Embedded in the right-hand rule is the concept of orientation. A coordinate system is called right-handed when $\\mathbf{i} \\times \\mathbf{j}$ points along $\\mathbf{k}$; a left-handed system would have it pointing along $-\\mathbf{k}$. The cross product is sensitive to this distinction — adopting the opposite handedness convention would reverse every cross product in $\\mathbb{R}^3$. No such sensitivity appears in the dot product; in $\\mathbb{R}^2$ the same orientation question is answered by the sign of the $2 \\times 2$ determinant $a_1b_2 - a_2b_1$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Properties of the Cross Product`,
    content: `Several algebraic rules govern the cross product, some mirroring the [basic operations](!/linear-algebra/vectors/basic-operations) and others breaking from them sharply.

## Anti-Commutativity

@academic[formula_callout:Cross Product Anti-Commutativity
$$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$$
/linear-algebra/formulas#cross_product_anti-commutativity]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[Exchanging the two inputs flips the output vector](https://linearalgebranotes.com/vectors/cross-product#rule-anticommutative). In the language of the right-hand rule, reversing which vector the fingers follow and which they curl toward sends the thumb the other way.

## Distributivity

@academic[formula_callout:Properties of the Cross Product
$$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$$]@

@academic[pitfall,aside:true,width:35%:Expanding as if the order did not matter
Multiplying out $(\\mathbf{i} + \\mathbf{j}) \\times (\\mathbf{i} - \\mathbf{j})$ like $(x + y)(x - y) = x^2 - y^2$ cancels the middle terms and gives $\\mathbf{0}$. But $-\\mathbf{i} \\times \\mathbf{j} = -\\mathbf{k}$ and $\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}$ add up, so the result is $-2\\mathbf{k}$.
[Read more](!#pitfall-expanding-as-if-the-order-did-not-matter)]@

The cross product spreads across sums on either side. Because of anti-commutativity, distributing from the right introduces a sign change relative to distributing from the left.

Expanding a product of two sums, such as $(\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{c} + \\mathbf{d})$, applies this rule on both sides and produces four cross products: $\\mathbf{a} \\times \\mathbf{c} + \\mathbf{a} \\times \\mathbf{d} + \\mathbf{b} \\times \\mathbf{c} + \\mathbf{b} \\times \\mathbf{d}$. Each term keeps a factor of the first sum on the left and a factor of the second sum on the right. The layout is the same as multiplying out two binomials in algebra; what differs is which of the resulting terms may be combined.

## Scalar Factoring

@academic[formula_callout:Properties of the Cross Product
$$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$$]@

A scalar coefficient can migrate freely between the inputs and the output. This makes the cross product linear in each slot independently.

## Non-Associativity

@academic[formula_callout:Properties of the Cross Product
$$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} \\quad \\text{in general}$$]@

Regrouping the factors produces a different vector. This stands in stark contrast to addition and scalar multiplication, where parentheses can be shifted without consequence. The vector triple product expansion provides a workaround for simplifying nested cross products:

@academic[formula_callout:Vector Triple Product
$$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a} \\cdot \\mathbf{c})\\,\\mathbf{b} - (\\mathbf{a} \\cdot \\mathbf{b})\\,\\mathbf{c}$$
/linear-algebra/formulas#vector_triple_product]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

A related identity, [due to Lagrange](https://linearalgebranotes.com/vectors/cross-product#rule-lagrange), expresses the dot product of two cross products as a determinant of pairwise dot products:

@academic[formula_callout:Lagrange Identity
$$(\\mathbf{a} \\times \\mathbf{b}) \\cdot (\\mathbf{c} \\times \\mathbf{d}) = (\\mathbf{a} \\cdot \\mathbf{c})(\\mathbf{b} \\cdot \\mathbf{d}) - (\\mathbf{a} \\cdot \\mathbf{d})(\\mathbf{b} \\cdot \\mathbf{c})$$
/linear-algebra/formulas#lagrange_identity]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Setting $\\mathbf{c} = \\mathbf{a}$ and $\\mathbf{d} = \\mathbf{b}$ recovers the magnitude identity $\\|\\mathbf{a} \\times \\mathbf{b}\\|^2 = \\|\\mathbf{a}\\|^2\\|\\mathbf{b}\\|^2 - (\\mathbf{a} \\cdot \\mathbf{b})^2$, which is equivalent to $\\sin^2\\theta = 1 - \\cos^2\\theta$.

## Self-Cross Product

@academic[formula_callout:Properties of the Cross Product
$$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$$]@

[Crossing a vector with itself always returns the zero vector](https://linearalgebranotes.com/vectors/cross-product#rule-self). Anti-commutativity forces this: $\\mathbf{a} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{a})$ has the unique solution $\\mathbf{0}$. From the geometric side, a single vector does not span any area — the parallelogram degenerates to a segment — and no unique perpendicular direction can be extracted.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Parallel Vectors and the Cross Product`,
    content: `The cross product furnishes a clean test for [parallelism](!/linear-algebra/vectors/properties):

@academic[formula_callout:Parallelism Test (Cross Product)
$$\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0} \\iff \\mathbf{a} \\parallel \\mathbf{b}$$
/linear-algebra/formulas#parallelism_test_cross_product]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Reading a zero cross product as perpendicular
Taking $\\mathbf{a} \\times \\mathbf{b} = \\mathbf{0}$ to mean a right angle mixes up the two tests. $(1, 2, 3) \\times (2, 4, 6) = \\mathbf{0}$ because $(2, 4, 6) = 2(1, 2, 3)$: the vectors are parallel, and their dot product is $28$, not $0$.
[Read more](!#pitfall-reading-a-zero-cross-product-as-perpendicular)]@

Parallel vectors sit along the same line, so the angle between them is $0$ or $\\pi$. In either case $\\sin\\theta$ vanishes, collapsing the magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ to zero. A zero magnitude forces the cross product itself to be $\\mathbf{0}$. The zero vector is parallel to every vector by convention, so the test absorbs the edge cases naturally.

This criterion pairs naturally with the dot product's test for orthogonality. A vanishing dot product signals perpendicularity; a vanishing cross product signals collinearity. The two tests cover opposite ends of the angular spectrum — maximum separation versus no separation at all — and between them, any angular configuration of two vectors in $\\mathbb{R}^3$ can be diagnosed.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `The Scalar Triple Product`,
    content: `Three vectors in $\\mathbb{R}^3$ can be combined into a single scalar by nesting the cross product inside a dot product:

@academic[formula_callout:The Scalar Triple Product
$$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$$]@

The inner operation $\\mathbf{b} \\times \\mathbf{c}$ yields a vector orthogonal to both $\\mathbf{b}$ and $\\mathbf{c}$, whose length equals the area of the parallelogram they outline. The outer dot product then projects $\\mathbf{a}$ onto that orthogonal direction, effectively extracting the component of $\\mathbf{a}$ that rises out of the $\\mathbf{b}$-$\\mathbf{c}$ plane. Multiplying base area by height produces a volume: the result is [the signed volume of the parallelepiped](https://linearalgebranotes.com/vectors/scalar-triple-product#rule-volume) whose edges are $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$.

Taking the absolute value strips the sign and gives the true geometric volume of the parallelepiped:

@academic[formula_callout:Parallelepiped Volume
$$V = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
/linear-algebra/formulas#parallelepiped_volume]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The sign itself records handedness — it is positive when the triple $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ follows the right-hand convention and negative when it does not.

The tetrahedron (triangular pyramid) with edges $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ from a common vertex occupies exactly one-sixth of this parallelepiped:

@academic[formula_callout:Pyramid Volume
$$V = \\tfrac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$$
/linear-algebra/formulas#pyramid_volume]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The factor $\\tfrac{1}{6}$ arises as $\\tfrac{1}{3}$ (the general pyramid factor $V = \\tfrac{1}{3} \\cdot \\text{base} \\cdot \\text{height}$) times $\\tfrac{1}{2}$ (the triangular base is half the parallelogram base).

[An equivalent computation](https://calculatematrix.com/vector-calculators/scalar-triple-product#algorithm) arranges the nine components into a $3 \\times 3$ [determinant](!/linear-algebra/determinants):

@academic[formula_callout:Scalar Triple Product
$$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$
/linear-algebra/formulas#scalar_triple_product]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

A zero determinant means the parallelepiped has been flattened — the three vectors are coplanar, all confined to a single plane with no volume between them.

@academic[punchline:The scalar triple product is a $3 \\times 3$ determinant read as a volume: its size is the space three vectors span, its sign their handedness.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Dot Product vs Cross Product`,
    content: `The two multiplication operations available for vectors occupy complementary niches, and contrasting them sharpens the purpose of each.



At the most basic level, they differ in what comes out: the dot product delivers a number, while the cross product delivers a vector. They also differ in scope — the component-wise sum of products behind the dot product generalizes to any $\\mathbb{R}^n$, whereas the cross product's reliance on three-component determinants confines it to $\\mathbb{R}^3$.

Order sensitivity separates them further. Swapping the operands in a dot product changes nothing; swapping them in a cross product reverses the resulting vector entirely. This distinction — commutativity versus anti-commutativity — reflects a deeper geometric divide. The dot product is insensitive to handedness; the cross product is built on it.

The conditions under which each product vanishes tell opposite stories. A zero dot product flags perpendicularity: the vectors share no directional overlap. A zero cross product flags collinearity: the vectors lie along the same line and enclose no area. One detects maximum angular separation; the other detects none at all.

Taken together, the two products partition the angular information between a pair of vectors in $\\mathbb{R}^3$ without overlap. The dot product isolates the $\\cos\\theta$ factor — the projection of one vector onto the other. The cross product isolates the $\\sin\\theta$ factor — the extent to which the vectors diverge from each other's direction, packaged as a perpendicular vector whose length records the enclosed area. Every geometric relationship between two vectors in three dimensions can be read from these two numbers.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Summary of Cross Product Uses`,
    content: `The preceding sections put the cross product to a small set of distinct uses — measuring the area of a parallelogram, constructing a vector perpendicular to a given plane, testing whether two vectors are parallel, computing the volume of a parallelepiped through the scalar triple product, and reducing nested cross products through the vector triple product expansion. The table below collects these uses in one place: each row pairs a geometric or algebraic result with the formula that delivers it and a one-line statement of what that result captures.`,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the cross product formulas that the uses in the section before do not list, in four families. Each family opens with a line linking to its section, and each formula carries a sentence on what it says. The buttons above the cards show one family at a time.

The first family computes the product in components and as a determinant, and the second gives the products of the standard basis vectors. The third holds the algebra rules: swapping flips the sign, a vector crossed with itself vanishes, sums and scalars split out, regrouping fails, and the Lagrange identity. The last covers the scalar triple product and a pyramid volume.`,
    before: ``,
    after: `The cross product breaks two habits from ordinary multiplication: the order of the factors matters and so does the grouping. Checking that the result is perpendicular to both inputs, with two dot products, catches most slips in the components.`,
    link: '',
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong cross products. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip forgets a property of the cross product. The middle component carries a minus sign, the order of the factors matters, since $\\mathbf{b} \\times \\mathbf{a} = -\\mathbf{a} \\times \\mathbf{b}$, and a zero cross product means parallel vectors, not perpendicular ones. Checking that the result is perpendicular to both inputs, or going back to $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$, catches each slip.`,
    link: '',
  },
};


 const introContent = {
     id: `intro`,
  title: `A Product That Builds Perpendicular Vectors`,
  content: `The cross product stands apart from every other operation in this section. It takes two vectors and returns a new vector — one that is perpendicular to both inputs. Its magnitude measures the area of the parallelogram the two vectors span, and its direction is determined by a handedness convention that introduces orientation into three-dimensional space. Unlike the [dot product](!/linear-algebra/vectors/dot-product), which works in any $\\mathbb{R}^n$ and produces a scalar, the cross product is defined exclusively in $\\mathbb{R}^3$ and produces a vector. It is anti-commutative, not associative, and zero precisely when the two inputs are parallel. These departures from familiar algebraic patterns are not defects — they reflect the geometric nature of perpendicularity and area in three dimensions.

For step-by-step results on your own numbers, use the [cross product](https://calculatematrix.com/vector-calculators/cross-product) calculator on CalculateMatrix.`,
};

// FAQ pass 2026-10-31: kept the three notation questions. Added other
// dimensions (fact box under "Dot Product vs Cross Product"), tetrahedron
// volume and the coplanarity test (both inside "The Scalar Triple Product",
// coplanarity also a row of the uses table). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Is $\\times$ between vectors the same as $\\times$ between numbers?",
    answer: "No, and carrying the arithmetic habit across is a genuine error. Between numbers $\\times$ and $\\cdot$ are interchangeable, but between vectors they name two different operations returning different kinds of object: the dot gives a scalar, the cross gives a vector. The cross product also exists only in three dimensions.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})$ really need its parentheses?",
    answer: "They are a courtesy rather than a necessity, because only one grouping makes sense. The alternative reading would cross a scalar with a vector, which is not a defined operation. So the expression parses uniquely: the cross builds a vector, then the dot collapses it, and the result is a number.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why do $i$, $j$, $k$ mean basis vectors here but $\\sqrt{-1}$ elsewhere?",
    answer: "The collision is historical rather than coincidental: Hamilton's quaternions $i, j, k$ are the common ancestor of both this basis and the cross product itself. Boldface separates them in print. Note also that $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ scales to any dimension, while $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ runs out of letters past three.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is there a cross product in dimensions other than three?",
    answer: "Beyond three, only in seven. The component formula on this page needs exactly three entries, but a product that distributes over sums, stands perpendicular to both factors and has length $\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ is also possible in $\\mathbb{R}^7$, and in no other higher dimension. By a theorem of Hurwitz, such products come from the quaternions and octonions. The plane has none; there the number $a_1b_2 - a_2b_1$ records orientation instead.",
    sectionId: "8"
  },
  obj5: {
    question: "How do you find the volume of a tetrahedron from three vectors?",
    answer: "Take one sixth of the absolute scalar triple product, $V = \\tfrac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$, with $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ the three edges leaving one vertex. The triple product gives the parallelepiped on those edges; the factor is $\\tfrac{1}{3}$ from the pyramid formula times $\\tfrac{1}{2}$, since the triangular base is half the parallelogram. For $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$ the triple product is $1$, so the corner tetrahedron of the unit cube has volume $\\tfrac{1}{6}$.",
    sectionId: "7"
  },
  obj6: {
    question: "How do you test whether three vectors are coplanar?",
    answer: "Compute the scalar triple product: $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 0$ exactly when the three vectors lie in one plane. It equals the $3 \\times 3$ determinant with $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ as its rows, and a zero value means the parallelepiped they span has been flattened to no volume. For example, $(1, 2, 3)$, $(4, 5, 6)$ and $(7, 8, 9)$ give a determinant of $0$, and indeed $(7, 8, 9) = 2(4, 5, 6) - (1, 2, 3)$.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Cross Product",
    "description": "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
    "url": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product",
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
      "name": "Cross Product"
    },
    "teaches": [
      "Cross product formula and determinant method",
      "Standard basis cross products i, j, k",
      "Geometric interpretation: area and perpendicularity",
      "Right-hand rule and orientation",
      "Cross product properties",
      "Scalar triple product and volume",
      "Dot product vs cross product comparison",
      "Applications of the cross product"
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
        "name": "Cross Product",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors/cross-product"
      }
    ]
  },
}

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const vaCrossArea = {
    kind: 'area', a: [4, 0], b: [1, 3],
    svgTitle: 'The length of a \u00d7 b is the area of the parallelogram on a and b',
    labels: { a: ['a = (4, 0)', 2.6, -20 / 44], b: ['b = (1, 3)', 1 + 8 / 44, 3.25], height: ['height \u2016b\u2016 sin \u03b8 = 3', 1 + 6.6 / 44, 1.5], area: [3.3, 2.1] },
    notes: ['area = base \u00d7 height = \u2016a\u2016 \u00b7 \u2016b\u2016 sin \u03b8 = 4 \u00b7 3 = 12', 'in \u211d\u00b3: (4, 0, 0) \u00d7 (1, 3, 0) = (0, 0, 12), a vector of length 12'],
    caption: 'the length of a \u00d7 b is the parallelogram\u2019s area',
  };
  const vaCrossOrientation = {
    kind: 'orientation', a: [3.6, 0], b: [3.2 * Math.cos(1.2), 3.2 * Math.sin(1.2)], height: 300,
    svgTitle: 'Swapping the order of a cross product reverses its direction',
    notes: ['right-hand rule: fingers curl first \u2192 second, the thumb gives the cross product'],
    caption: 'swap the order and the cross product turns around',
  };

  const conceptIntroFigures = {
    compTable: ciCompTable,
    checkTable: ciCheckTable,
  };

  const demoUnits = {
    determinant: demoUnitFrame({
      svg: crossProductDiagrams.determinant,
      caption: 'The symbolic determinant laid out',
      text: 'The three components of the result are being read off a determinant whose first row carries the basis vectors and whose other two rows are the operands. The middle component picks up its minus sign from the checkerboard pattern, not from anything geometric &#8212; a detail far easier to trust once seen laid out. Expand it row by row on the',
      href: '/linear-algebra/visual-tools/vector-cross-product',
      linkText: 'cross product visualizer',
    }),
    crossArea: demoUnitFrame({
      svg: renderVectorArrowsV5(vaCrossArea),
      caption: 'Length as area',
      text: 'With a along the x-axis, the height of the parallelogram is the dashed drop from the tip of b, and it equals &#8214;b&#8214; sin &#952;. Base times height is &#8214;a&#8214; &#8214;b&#8214; sin &#952; &#8212; exactly the formula for &#8214;a &#215; b&#8214;. Here the base is 4 and the height 3, so the area is 12; computing (4, 0, 0) &#215; (1, 3, 0) in components gives (0, 0, 12), a vector of that same length, pointing straight out of the plane.',
    }),
    crossOrientation: demoUnitFrame({
      svg: renderVectorArrowsV5(vaCrossOrientation),
      caption: 'Order decides direction',
      text: 'Both panels use the same a and b. Curling the fingers of the right hand from a toward b turns counter-clockwise on the page, and the thumb points out of the page (&#8857;): that is a &#215; b. Starting from b and curling toward a turns clockwise, and the thumb points into the page (&#8855;): b &#215; a. Same length, opposite direction &#8212; anti-commutativity, a &#215; b = &#8722;(b &#215; a).',
    }),
  };



  // MistakeFix batch 24, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-minus-on-the-middle-component', name: `Dropping the minus on the middle component`, errorAt: 1,
        what: `The symbolic determinant is expanded along its top row, but all three cofactors are taken with a plus sign. The $\\mathbf{j}$ component comes out with the wrong sign.`,
        wrong: [`For $\\mathbf{a} = (1, 2, 3)$ and $\\mathbf{b} = (4, 5, 6)$:`, `$$\\mathbf{a} \\times \\mathbf{b}$$
$$= (2 \\cdot 6 - 3 \\cdot 5)\\,\\mathbf{i}$$
$$+ (1 \\cdot 6 - 3 \\cdot 4)\\,\\mathbf{j}$$
$$+ (1 \\cdot 5 - 2 \\cdot 4)\\,\\mathbf{k}$$
$$= (-3, -6, -3)$$`],
        right: [`For $\\mathbf{a} = (1, 2, 3)$ and $\\mathbf{b} = (4, 5, 6)$:`, `The cofactor signs along the top row are $+, -, +$.`, `$$\\mathbf{a} \\times \\mathbf{b}$$
$$= (2 \\cdot 6 - 3 \\cdot 5)\\,\\mathbf{i}$$
$$- (1 \\cdot 6 - 3 \\cdot 4)\\,\\mathbf{j}$$
$$+ (1 \\cdot 5 - 2 \\cdot 4)\\,\\mathbf{k}$$
$$= (-3, 6, -3)$$`, `This matches the component formula, whose middle entry is $a_3b_1 - a_1b_3 = 3 \\cdot 4 - 1 \\cdot 6 = 6$.`],
        why: `The minus sign on the middle term is not visible in the determinant itself; it comes from the checkerboard of cofactor signs, which is easy to forget when the expansion is done quickly.`,
        check: `The result must be perpendicular to both inputs. $(-3, -6, -3) \\cdot (1, 2, 3) = -24$, so the wrong answer fails. $(-3, 6, -3) \\cdot (1, 2, 3) = 0$ and $(-3, 6, -3) \\cdot (4, 5, 6) = 0$.` },
      { id: 'expanding-as-if-the-order-did-not-matter', name: `Expanding as if the order did not matter`, errorAt: 0,
        what: `A product of two sums is multiplied out with distributivity, and the terms are then collected as in ordinary algebra, where $xy$ and $yx$ are the same.`,
        wrong: [`$$(\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{a} - \\mathbf{b})$$
$$= \\mathbf{a} \\times \\mathbf{a} - \\mathbf{b} \\times \\mathbf{b} = \\mathbf{0}$$`, `The middle terms $-\\mathbf{a} \\times \\mathbf{b}$ and $\\mathbf{b} \\times \\mathbf{a}$ are taken to cancel.`],
        right: [`Keep all four terms in order and use $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$.`, `$$(\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{a} - \\mathbf{b})$$
$$= \\mathbf{a} \\times \\mathbf{a} - \\mathbf{a} \\times \\mathbf{b} + \\mathbf{b} \\times \\mathbf{a}$$
$$- \\mathbf{b} \\times \\mathbf{b}$$
$$= -2(\\mathbf{a} \\times \\mathbf{b})$$`, `With $\\mathbf{a} = \\mathbf{i}$ and $\\mathbf{b} = \\mathbf{j}$, the result is $-2\\mathbf{k}$, not $\\mathbf{0}$.`],
        why: `The pattern $(x + y)(x - y) = x^2 - y^2$ is so familiar that the middle terms are cancelled without being written down. That cancellation needs $xy = yx$, which the cross product does not have.`,
        check: `[Compute one case in components](https://calculatematrix.com/vector-calculators/cross-product#example). $(1, 1, 0) \\times (1, -1, 0) = (0, 0, -2)$, which is $-2\\mathbf{k}$.` },
      { id: 'reading-a-zero-cross-product-as-perpendicular', name: `Reading a zero cross product as perpendicular`, errorAt: 1,
        what: `The two zero tests are swapped: a zero cross product is read as a right angle, the meaning that belongs to a zero dot product.`,
        wrong: [`$$(1, 2, 3) \\times (2, 4, 6) = \\mathbf{0}$$`, `$$\\implies (1, 2, 3) \\perp (2, 4, 6)$$`],
        right: [`$$(1, 2, 3) \\times (2, 4, 6) = \\mathbf{0}$$`, `A zero cross product means the vectors are parallel. Here $(2, 4, 6) = 2(1, 2, 3)$, so the angle between them is $0$. The test for a right angle is the dot product, and $(1, 2, 3) \\cdot (2, 4, 6) = 2 + 8 + 18 = 28 \\neq 0$.`],
        why: `Both tests end in "equals zero", and the dot product test for perpendicular vectors is usually learned first, so a zero result gets the familiar reading.`,
        check: `Go back to the magnitude formula. $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta$ is zero only when $\\sin\\theta = 0$, at $\\theta = 0$ or $\\theta = \\pi$. Perpendicular vectors give the longest cross product their lengths allow, as in $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'compute', name: 'Computing it', sub: 'Two ways to write the product of $\\mathbf{a}$ and $\\mathbf{b}$ in $\\mathbb{R}^3$, from [the algebraic definition](!#1).', pairs: [
        [{ formula: '$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$', text: 'The indices rotate cyclically, and the middle entry is $a_3b_1 - a_1b_3$, as [the algebraic definition](!#1) shows.' },
         { formula: '$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$', text: 'Expanding this symbolic determinant along its top row gives the component formula, as [the algebraic definition](!#1) explains.' }],
      ] },
      { id: 'basis', name: 'Standard basis vectors', sub: 'The nine basis pairings behind every cross product, from [standard basis cross products](!#2).', pairs: [
        [{ formula: '$\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}, \\quad \\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}, \\quad \\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$', text: 'Following the loop from i to j to k and back to i gives a positive basis vector, as [standard basis cross products](!#2) shows.' },
         { formula: '$\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}, \\quad \\mathbf{k} \\times \\mathbf{j} = -\\mathbf{i}, \\quad \\mathbf{i} \\times \\mathbf{k} = -\\mathbf{j}$', text: 'Going against the loop flips the sign, from [standard basis cross products](!#2).' }],
      ] },
      { id: 'rules', name: 'Algebra rules', sub: 'Some rules match the basic operations and some break from them, from [properties of the cross product](!#5).', pairs: [
        [{ formula: '$\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})$', text: 'Swapping the two inputs reverses the output vector, as [properties of the cross product](!#5) shows.' },
         { formula: '$\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}$', text: 'A vector crossed with itself gives the zero vector, which anti-commutativity forces; see [properties of the cross product](!#5).' }],
        [{ formula: '$\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}$', text: 'The product spreads across sums on either side, as the rules in [properties of the cross product](!#5) state.' },
         { formula: '$(c\\mathbf{a}) \\times \\mathbf{b} = c(\\mathbf{a} \\times \\mathbf{b}) = \\mathbf{a} \\times (c\\mathbf{b})$', text: 'A scalar moves freely between the inputs and the output, from [properties of the cross product](!#5).' }],
        [{ formula: '$\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) \\neq (\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c}$', text: 'In general regrouping gives a different vector, unlike with addition, as [properties of the cross product](!#5) warns.' },
         { formula: '$(\\mathbf{a} \\times \\mathbf{b}) \\cdot (\\mathbf{c} \\times \\mathbf{d}) = (\\mathbf{a} \\cdot \\mathbf{c})(\\mathbf{b} \\cdot \\mathbf{d}) - (\\mathbf{a} \\cdot \\mathbf{d})(\\mathbf{b} \\cdot \\mathbf{c})$', text: 'The Lagrange identity writes the dot product of two cross products through dot products, from [properties of the cross product](!#5).' }],
      ] },
      { id: 'triple', name: 'Scalar triple product', sub: 'Three vectors combined into one number, from [the scalar triple product](!#7).', pairs: [
        [{ formula: '$\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$', text: 'The nine components arranged in a determinant; a zero value means the three vectors lie in one plane, as [the scalar triple product](!#7) shows.' },
         { formula: '$\\displaystyle V = \\tfrac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$', text: 'The tetrahedron with edges $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ fills one sixth of the parallelepiped, from [the scalar triple product](!#7).' }],
      ] },
    ],
  };

   return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    crossProductLaws,
    productComparison,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Cross Product: Formula, Right-Hand Rule & Properties | Learn Math Class",
      description: "Learn the cross product: formula, determinant method, right-hand rule, geometric meaning (area and perpendicularity), properties, scalar triple product, and comparison with dot product.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vectors/cross-product",
      name: "Cross Product"
    },
  }
}
   }
const THEOREM_COMPONENTS = { MatrixSteps }

export default function CrossProductPage({ pageTheorems, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  crossProductLaws,
  productComparison,
  summaryTable,
  faqQuestions,
  schemas,
demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template B (definition first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `In three dimensions you often need a direction perpendicular to two given vectors — and nothing so far produces one.`,
        content: [
          `Two vectors in space lie in a plane, and many problems need the direction that stands straight out of it, the way a nail stands up from a table top: the normal of a surface, the axis of a turn. The dot product of the two vectors gives a number, not a direction, so a new operation is needed.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [cross product](!/linear-algebra/definitions#cross_product) of two vectors in $\\mathbb{R}^3$, written $\\mathbf{a} \\times \\mathbf{b}$, is the vector whose components are the three mixed differences below.`,
        formula: [
          `Given $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$ in $\\mathbb{R}^3$, their cross product is a new three-component vector built from pairwise differences of mixed products:`,
          `@academic[formula_callout:Cross Product (Component Form)
$$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$$
/linear-algebra/formulas#cross_product_component_form]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `The result is a vector in $\\mathbb{R}^3$, perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$, as the check below confirms.`,
      },
      {
        id: 'kind',
        lead: `The cross product takes two vectors and returns a vector — unlike the dot product, which returns a number.`,
        content: [
          `The indices rotate cyclically. To obtain the first component, cover the first entries of both vectors and cross-multiply the remaining pairs: $a_2b_3 - a_3b_2$. For the second component, cover the second entries and cross-multiply with a sign reversal: $a_3b_1 - a_1b_3$. The third component follows the same logic with the third entries hidden: $a_1b_2 - a_2b_1$.`,
          `A convenient way to [package the computation](https://calculatematrix.com/vector-calculators/cross-product#algorithm) uses a symbolic $3 \\times 3$ [determinant](!/linear-algebra/determinants) whose first row holds the standard basis vectors:`,
          `@academic[formula_callout:Cross Product (Determinant Form)
$$\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$
/linear-algebra/formulas#cross_product_determinant_form]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
          `Placing vectors rather than numbers in the top row makes this a notational device rather than a genuine determinant. Still, applying cofactor expansion along that top row reproduces the component formula term by term. The determinant layout keeps the six constituent products and their signs organized in a form that is easy to remember and hard to scramble.`,
          <div key={'unit-determinant'} dangerouslySetInnerHTML={{ __html: demoUnits.determinant }} />,
          `That determinant layout is also the quickest way to see why swapping the two vectors flips the sign of the whole product.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For a = (1, 2, 3) and b = (4, 5, 6), the three components come out −3, 6 and −3.`,
        content: [
          ciTable('compTable'),
          `@academic[pitfall,aside:true,width:35%:Dropping the minus on the middle component
Expanding with $+$ on the $\\mathbf{j}$ term gives $(1, 2, 3) \\times (4, 5, 6) = (-3, -6, -3)$. The cofactor signs are $+, -, +$, so the $\\mathbf{j}$ term is $-(1 \\cdot 6 - 3 \\cdot 4)\\,\\mathbf{j} = 6\\mathbf{j}$, and the result is $(-3, 6, -3)$.
[Read more](!#pitfall-dropping-the-minus-on-the-middle-component)]@`,
        ],
      },
      {
        id: 'verify',
        lead: `The definition promised a perpendicular vector, and it delivers: both dot products are zero.`,
        content: [
          `A dot product of $0$ means two vectors meet at a right angle. Dotting $(-3, 6, -3)$ with each of the original vectors gives exactly that.`,
          ciTable('checkTable'),
        ],
      },
      {
        id: 'caveat',
        lead: `Scope: three dimensions only, and the order matters.`,
        content: [
          `The formula needs exactly three components, so there is no cross product of two plane vectors in the same sense. Swapping the factors reverses the result, $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$, and parallel vectors give the zero vector. The sections on the [geometric interpretation](!/linear-algebra/vectors/cross-product#3) and the [properties of the cross product](!/linear-algebra/vectors/cross-product#5) work these out.`,
          `To compute the cross product of two specific vectors, use the [vector calculator](!/linear-algebra/calculators/vectors).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the basis-vector products, the geometric meaning of length and direction, the right-hand rule, the properties, parallel vectors and the scalar triple product.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to compute the cross product](!/linear-algebra/vectors/methods/cross-product) →@`,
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
            current={'/linear-algebra/vectors/cross-product'}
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
            key={'feature-matrix-cross-product-standard-basis-cross-matrix'}
            id="cross-product-standard-basis-cross-matrix"
            title="Standard Basis Cross Products"
            source="/linear-algebra/vectors/cross-product"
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
          <div key={'unit-crossArea'} dangerouslySetInnerHTML={{ __html: demoUnits.crossArea }} />,
          `The parallelogram collapses to a segment when a and b are parallel, which is why their cross product is zero.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-cross-product-orthogonal'} id="cross-product-orthogonal" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-crossOrientation'} dangerouslySetInnerHTML={{ __html: demoUnits.crossOrientation }} />,
          `The magnitude formula fixes how long a × b is; the right-hand rule is the only thing that fixes which way it points.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="cross-product-laws"
            title="Properties of the cross product"
            source="/linear-algebra/vectors/cross-product"
          >
            <PropertyLawCard data={crossProductLaws} theme="navy" variant="docket" />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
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
          <DiagramFrame
            key={'obj8-diagram'}
            id="product-comparison"
            title="Dot against cross"
            source="/linear-algebra/vectors/cross-product"
          >
            <ObjectTypeProfile data={productComparison} theme="navy" variant="grid" />
          </DiagramFrame>,
          `Every row opposes because the two products extract different halves of the same angle. The dot product carries $\\cos\\theta$ and the cross product $\\sin\\theta$, so one peaks exactly where the other vanishes — and together they pin $\\theta$ down completely, which neither can do alone. The remaining differences follow from the outputs: a scalar has no orientation to reverse, while a vector does, which is why one commutes and the other flips sign.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-cross-product-summary-cross-product-matrix'}
            id="cross-product-summary-cross-product-matrix"
            title="Summary of Cross Product Uses"
            source="/linear-algebra/vectors/cross-product"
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
            id="cross-product-formula-summary"
            title="Cross product formulas"
            source="/linear-algebra/vectors/cross-product"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="cross-product-pitfalls"
            title="Common pitfalls with the cross product"
            source="/linear-algebra/vectors/cross-product"
            after={sectionsContent.obj10.after}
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
        title:`Cross Product FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cross Product</h1>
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