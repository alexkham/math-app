


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords = [
//   "additive inverse complex number",
//   "negative complex number",
//   "opposite complex number",
//   "negate complex number",
//   "complex number minus z",
//   "additive inverse definition",
//   "complex subtraction",
//   "reflection through origin",
//   "additive inverse vs conjugate",
//   "complex number negation",
//   "additive inverse formula",
//   "z plus negative z equals zero",
//   "complex additive identity",
//   "inverse properties complex",
//   "negate real imaginary parts"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj5 — aggregation: properties of additive inverse
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Meaning</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining property</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z + (−z) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number plus its inverse sums to zero</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Double negation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(−z) = z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying inversion twice returns the original</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distribution over sum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(z₁ + z₂) = −z₁ − z₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of a sum = sum of inverses</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutes with conjugation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z̄ = <span style="text-decoration: overline;">−z</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order of negation and conjugation doesn&apos;t matter</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus preservation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|−z| = |z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same distance from the origin</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Argument shift</td>
//       <td style="padding: 12px 15px; color: #34495e;">arg(−z) = arg(z) + π</td>
//       <td style="padding: 12px 15px; color: #34495e;">direction reverses — a 180° rotation about the origin</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj6 — comparison: additive inverse vs complex conjugate
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Feature</th>
//       <th style="${tableHeaders.comparison}">Additive inverse&nbsp;&nbsp;−z</th>
//       <th style="${tableHeaders.comparison}">Complex conjugate&nbsp;&nbsp;z̄</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic action on a + bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negates both parts: −a − bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negates only the imaginary part: a − bi</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric action</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection through the origin (180° rotation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection across the real axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|−z| = |z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z̄| = |z|</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arg(z) + π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−arg(z)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining property</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the number w with z + w = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the reflection a − bi of a + bi</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−z and z̄ coincide when…</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;" colspan="2"><div style="text-align: center;">z is pure imaginary (or z = 0)</div></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Most common confusion</td>
//       <td style="padding: 12px 15px; color: #34495e;">writing −(a + bi) = −a + bi (flipping only one sign)</td>
//       <td style="padding: 12px 15px; color: #34495e;">writing z̄ = −z (which is true only for pure imaginary z)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — aggregation: common mistakes
//   const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Mistake</th>
//       <th style="${tableHeaders.aggregation}">Wrong result</th>
//       <th style="${tableHeaders.aggregation}">Correct result</th>
//       <th style="${tableHeaders.aggregation}">Why</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negating only the real part</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(3 + 2i) = −3 + 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this gives −z̄ , not −z; the additive inverse flips both signs</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negating only the imaginary part</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(3 + 2i) = 3 − 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this gives z̄ , not −z; same root cause — both parts must change sign</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Dropping a sign in subtraction</td>
//       <td style="padding: 12px 15px; color: #34495e;">(5 + 2i) − (3 − 4i) = 2 − 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">2 + 6i</td>
//       <td style="padding: 12px 15px; color: #34495e;">subtracting −4i means adding +4i; the negative must distribute to both parts of the subtrahend</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: side-by-side examples of −z and z̄
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">z</th>
//       <th style="${tableHeaders.summary}">−z&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(both signs flip)</span></th>
//       <th style="${tableHeaders.summary}">z̄&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(only imag flips)</span></th>
//       <th style="${tableHeaders.summary} text-align: center;">−z = z̄ ?</th>
//       <th style="${tableHeaders.summary}">Geometric note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q1)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q3)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z opposite quadrant; z̄ mirrored across real axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 + 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q2)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 − 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 − 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q3)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z and z̄ are themselves conjugates of each other</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5&nbsp;&nbsp;<span style="font-size: 13px;">(real)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only −z reflects; z̄ = z since the point lies on the real axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4i&nbsp;&nbsp;<span style="font-size: 13px;">(pure imag)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both operations land at (0, −4); the only nonzero case where they agree</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero is the unique fixed point of both reflections</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">2 − 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">−2 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q2)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">2 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q1)</span></td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//       <td style="padding: 12px 15px; color: #34495e;">again −z and z̄ are conjugates of each other</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj11 added) ----------

// //     const sectionsContent={

// //     obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ satisfying $z + (-z) = 0$
// // - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — a different operation that negates only the imaginary part
// // - [Complex Plane](!/complex-numbers/definitions#complex_plane) — additive inverse reflects through the origin`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
// //   link: '',
// // },

// //     obj1: {
// //   title: `Additive Inverse in Real Numbers`,
// //   content: `Before examining complex numbers, consider how additive inverses work in the familiar real number system.

// // For any real number $a$, the additive inverse is $-a$. The defining property is:

// // $$a + (-a) = 0$$

// // The sum of a number and its additive inverse always equals zero.

// // ## Examples

// // - The additive inverse of $5$ is $-5$, since $5 + (-5) = 0$

// // - The additive inverse of $-3$ is $3$, since $-3 + 3 = 0$

// // - The additive inverse of $\\frac{7}{2}$ is $-\\frac{7}{2}$, since $\\frac{7}{2} + \\left(-\\frac{7}{2}\\right) = 0$

// // ## Geometric Interpretation

// // On the number line, a number and its additive inverse lie at equal distances from the origin but on opposite sides. The number $5$ sits five units to the right of zero; its inverse $-5$ sits five units to the left. They are mirror images across the origin.

// // ## Uniqueness

// // Every real number has exactly one additive inverse. If $a + x = 0$ and $a + y = 0$, then $x = y$. No real number has two different additive inverses, and no real number lacks one.

// // This structure carries over completely to complex numbers.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// // obj2: {
// //   title: `Additive Inverse of a Complex Number`,
// //   content: `The additive inverse of a complex number follows the same principle as real numbers: find the number that sums to zero. For a complex number $z = a + bi$, the additive inverse is:

// // $$-z = -a - bi$$

// // Both the real part and the imaginary part are negated. The defining property remains unchanged:

// // $$z + (-z) = 0$$

// // Verification is straightforward. Adding $z = a + bi$ to $-z = -a - bi$ gives:

// // $$(a + bi) + (-a - bi) = (a + (-a)) + (b + (-b))i = 0 + 0i = 0$$

// // The real components cancel and the imaginary components cancel, leaving zero.

// // Consider $z = 3 + 2i$. The additive inverse is $-z = -3 - 2i$. Adding them: $(3 + 2i) + (-3 - 2i) = 0$. For $z = -4 + 5i$, the inverse is $-z = 4 - 5i$. The signs of both components flip. For $z = -1 - 7i$, the inverse is $-z = 1 + 7i$. A number in the third quadrant has its inverse in the first quadrant, and vice versa.

// // The pattern is consistent: whatever signs the real and imaginary parts carry, the additive inverse reverses both.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// // obj3: {
// //   title: `Notation`,
// //   content: `The additive inverse of $z$ is written $-z$. This notation mirrors the real number convention and means exactly what it suggests: the number that, when added to $z$, yields zero.

// // When $z$ is given explicitly, the inverse can be written in multiple equivalent forms. For $z = a + bi$, the additive inverse may appear as $-z$, as $-(a + bi)$, or as $-a - bi$. All three expressions denote the same complex number.

// // Parentheses matter when expressions become nested. The additive inverse of $-3 + 2i$ is $-(-3 + 2i) = 3 - 2i$. Without parentheses, $--3 + 2i$ becomes ambiguous or malformed. Writing $-(-3 + 2i)$ makes the double negation explicit and the result clear.

// // In equations, the statement $z + w = 0$ implies $w = -z$. If two complex numbers sum to zero, each is the additive inverse of the other. This relationship is symmetric: if $w = -z$, then equally $z = -w$.

// // When working with the [algebraic form](!/complex-numbers/algebraic-form), writing the inverse as $-a - bi$ often proves clearest. When working abstractly or with named variables, $-z$ is more compact. Context determines which notation communicates most effectively.


// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Symbols and Notations](!/math-symbols/complex-numbers) →@

// // `,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// // obj4: {
// //   title: `Geometric Interpretation`,
// //   content: `In the [complex plane](!/complex-numbers/geometric-representation), a complex number $z = a + bi$ corresponds to the point $(a, b)$. Its additive inverse $-z = -a - bi$ corresponds to the point $(-a, -b)$. The relationship between these two points reveals a clean geometric picture.

// // The additive inverse is the reflection of $z$ through the origin. Not across the real axis, not across the imaginary axis, but through the origin itself — the single point where both axes intersect. If $z$ lies in the first quadrant, $-z$ lies in the third. If $z$ lies in the second quadrant, $-z$ lies in the fourth. The origin sits exactly midway between any number and its additive inverse.

// // The [modulus](!/complex-numbers/absolute-value) remains unchanged under this reflection:

// // $$|-z| = |z|$$

// // Both $z$ and $-z$ lie at the same distance from the origin. They occupy opposite ends of a diameter of the circle centered at the origin with radius $|z|$.

// // The [argument](!/complex-numbers/trigonometric-form) shifts by exactly $\\pi$ radians:

// // $$\\arg(-z) = \\arg(z) + \\pi$$

// // If $z$ points in direction $\\theta$, then $-z$ points in direction $\\theta + \\pi$ — the exact opposite direction. A rotation of $180°$ about the origin carries $z$ to $-z$.

// // This geometric understanding unifies the algebraic definition. Negating both coordinates, preserving distance, reversing direction, and reflecting through the origin are all descriptions of the same transformation.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// // obj5: {
// //   title: `Properties of Additive Inverse`,
// //   content: `The additive inverse interacts predictably with other operations on complex numbers. These properties follow from the definitions and mirror the corresponding rules for real numbers.

// // Double negation returns the original number:

// // $$-(-z) = z$$

// // Taking the additive inverse twice leaves $z$ unchanged. Reflecting through the origin twice brings you back to where you started.

// // Negation distributes over addition:

// // $$-(z_1 + z_2) = -z_1 - z_2$$

// // The inverse of a sum equals the sum of the inverses. This property underlies the familiar rule for expanding expressions like $-(3 + 2i + 4 - i)$.

// // Negation and [conjugation](!/complex-numbers/complex-conjugate) commute:

// // $$-\\overline{z} = \\overline{-z}$$

// // It does not matter whether you conjugate first and then negate, or negate first and then conjugate. For $z = 3 + 2i$, we have $\\overline{z} = 3 - 2i$ and $-\\overline{z} = -3 + 2i$. Alternatively, $-z = -3 - 2i$ and $\\overline{-z} = -3 + 2i$. Both paths arrive at the same destination.

// // The [modulus](!/complex-numbers/absolute-value) is unchanged:

// // $$|-z| = |z|$$

// // Distance from the origin depends only on position, not direction.

// // The [argument](!/complex-numbers/trigonometric-form) shifts by $\\pi$:

// // $$\\arg(-z) = \\arg(z) + \\pi$$

// // Direction reverses completely, adding half a full rotation.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },

// // obj6: {
// //   title: `Additive Inverse vs. Complex Conjugate`,
// //   content: `Students frequently confuse the additive inverse with the [complex conjugate](!/complex-numbers/complex-conjugate). Both operations involve changing signs, but they change different signs and produce different geometric effects.

// // The conjugate of $z = a + bi$ is $\\overline{z} = a - bi$. Only the imaginary part changes sign. The real part remains untouched.

// // The additive inverse of $z = a + bi$ is $-z = -a - bi$. Both parts change sign. Nothing remains untouched.

// // Consider $z = 3 + 2i$. The conjugate is $\\overline{z} = 3 - 2i$ — same real part, opposite imaginary part. The additive inverse is $-z = -3 - 2i$ — both parts negated. These are different numbers occupying different locations in the complex plane.

// // Geometrically, conjugation reflects across the real axis. A point above the axis moves to the corresponding point below, and vice versa. The horizontal position stays fixed. Additive inversion reflects through the origin. A point moves to the diametrically opposite position, with both coordinates reversed.

// // For $z = 4 + 3i$: the conjugate $\\overline{z} = 4 - 3i$ lies directly below $z$, reflected across the horizontal axis. The additive inverse $-z = -4 - 3i$ lies diagonally opposite, reflected through the origin.

// // When are they equal? Only for pure imaginary numbers. If $z = bi$ with $b \\neq 0$, then $\\overline{z} = -bi$ and $-z = -bi$. Both operations produce the same result. For any number with a nonzero real part, conjugate and additive inverse differ.

// // The most common mistake is writing $-(3 + 2i) = -3 + 2i$, negating only the real part. This produces the negation of the conjugate, not the additive inverse. The correct result is $-(3 + 2i) = -3 - 2i$, with both signs flipped.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },


// // obj7: {
// //   title: `The Zero Case`,
// //   content: `The complex number zero occupies a unique position in the additive structure. It is the only complex number that equals its own additive inverse.

// // For $z = 0 = 0 + 0i$, the additive inverse is:

// // $$-0 = -0 - 0i = 0 + 0i = 0$$

// // Negating zero returns zero. The equation $0 + 0 = 0$ confirms the defining property: zero added to its inverse yields zero.

// // No other complex number shares this property. For any $z \\neq 0$, the additive inverse $-z$ differs from $z$. If $z = a + bi$ with at least one of $a$ or $b$ nonzero, then $-z = -a - bi$ cannot equal $z$ because either $-a \\neq a$ or $-b \\neq b$ (or both).

// // Zero also serves as the additive identity — the unique complex number satisfying $z + 0 = z$ for every $z$. These two roles are connected. The additive identity must be its own inverse: if $0 + 0 = 0$ follows from the identity property, and $0 + (-0) = 0$ follows from the inverse property, then $0 = -0$.

// // Geometrically, zero sits at the origin of the complex plane. Reflection through the origin maps the origin to itself. Every other point moves to a different location; the origin alone stays fixed.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },

// // obj8: {
// //   title: `Connection to Subtraction`,
// //   content: `Subtraction of complex numbers is not a separate operation but rather addition in disguise. To subtract one complex number from another, add the additive inverse:

// // $$z_1 - z_2 = z_1 + (-z_2)$$

// // This definition reduces subtraction to addition, which is already well understood. All properties of subtraction follow from properties of addition combined with properties of the additive inverse.

// // Consider $(5 + 3i) - (2 + 7i)$. The additive inverse of $2 + 7i$ is $-2 - 7i$. Adding:

// // $$(5 + 3i) + (-2 - 7i) = (5 + (-2)) + (3 + (-7))i = 3 - 4i$$

// // This matches the component-wise subtraction rule: subtract real parts and subtract imaginary parts. The rule works precisely because subtraction means adding the inverse, and the inverse negates both components.

// // The connection explains why subtraction inherits certain behaviors. Subtraction is not commutative: $z_1 - z_2 \\neq z_2 - z_1$ in general, because $z_1 + (-z_2) \\neq z_2 + (-z_1)$ unless $z_1 = z_2$. Subtraction is not associative in the usual sense, but the expression $z_1 - z_2 - z_3$ is unambiguous when read left to right as $(z_1 - z_2) - z_3 = z_1 + (-z_2) + (-z_3)$.

// // For detailed coverage of subtraction and other arithmetic, see [operations](!/complex-numbers/operations).`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },


// // obj9: {
// //   title: `Uniqueness`,
// //   content: `Every complex number has exactly one additive inverse. Not zero inverses, not two inverses — precisely one.

// // The existence is clear: for any $z = a + bi$, the number $-z = -a - bi$ satisfies the defining property $z + (-z) = 0$. An additive inverse always exists.

// // Uniqueness requires a short argument. Suppose $w_1$ and $w_2$ are both additive inverses of $z$, meaning $z + w_1 = 0$ and $z + w_2 = 0$. Then:

// // $$w_1 = w_1 + 0 = w_1 + (z + w_2) = (w_1 + z) + w_2 = 0 + w_2 = w_2$$

// // The two supposed inverses must be the same. No complex number admits two different additive inverses.

// // This uniqueness is not an accident but a consequence of the [field axioms](!/complex-numbers/properties) that govern complex arithmetic. In any field, additive inverses are unique. The argument above uses only associativity of addition and the properties of zero as the additive identity — both guaranteed by the field structure.

// // Uniqueness justifies the notation $-z$. If multiple inverses existed, writing $-z$ would be ambiguous — which inverse do we mean? Because exactly one inverse exists, the notation refers unambiguously to that single number.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },



// // obj10: {
// //   title: `Common Mistakes`,
// //   content: `Several errors appear repeatedly when students work with additive inverses of complex numbers. Recognizing these patterns helps avoid them.

// // The most frequent mistake is negating only the real part. Given $z = 3 + 2i$, a student writes $-z = -3 + 2i$ instead of the correct $-z = -3 - 2i$. This error produces the negative of the [conjugate](!/complex-numbers/complex-conjugate), not the additive inverse. Both components must change sign.

// // The reverse error also occurs: negating only the imaginary part. Writing $-z = 3 - 2i$ instead of $-z = -3 - 2i$ produces the conjugate, not the additive inverse. Again, both components must change sign.

// // Confusion between $-z$ and $\overline{z}$ underlies both mistakes. The conjugate flips one sign; the additive inverse flips both. Keeping this distinction clear prevents the errors.

// // Sign mistakes compound in subtraction. Computing $(5 + 2i) - (3 - 4i)$ requires the additive inverse of $3 - 4i$, which is $-3 + 4i$. The full calculation:

// // $$(5 + 2i) + (-3 + 4i) = 2 + 6i$$

// // A common error is writing $(5 + 2i) - (3 - 4i) = 5 + 2i - 3 - 4i = 2 - 2i$, forgetting that subtracting $-4i$ means adding $+4i$. Distributing the negative sign completely — to both the real and imaginary parts of the subtracted number — eliminates this mistake.

// // When in doubt, write out the additive inverse explicitly before combining terms. Converting $z_1 - z_2$ to $z_1 + (-z_2)$ and computing $-z_2$ as a separate step reduces errors.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },


// //     obj11:{
// //       title:`Summary: Side-by-Side Examples of −z and z̄`,
// //       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
// //       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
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


// // formulas-optimized: v1 | 2026-06-11 | 1 callout (obj2)
// const sectionsContent={

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ satisfying $z + (-z) = 0$
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — a different operation that negates only the imaginary part
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — additive inverse reflects through the origin`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Additive Inverse in Real Numbers`,
//   content: `Before examining complex numbers, consider how additive inverses work in the familiar real number system.

// For any real number $a$, the additive inverse is $-a$. The defining property is:

// $$a + (-a) = 0$$

// The sum of a number and its additive inverse always equals zero.

// ## Examples

// - The additive inverse of $5$ is $-5$, since $5 + (-5) = 0$

// - The additive inverse of $-3$ is $3$, since $-3 + 3 = 0$

// - The additive inverse of $\\frac{7}{2}$ is $-\\frac{7}{2}$, since $\\frac{7}{2} + \\left(-\\frac{7}{2}\\right) = 0$

// ## Geometric Interpretation

// On the number line, a number and its additive inverse lie at equal distances from the origin but on opposite sides. The number $5$ sits five units to the right of zero; its inverse $-5$ sits five units to the left. They are mirror images across the origin.

// ## Uniqueness

// Every real number has exactly one additive inverse. If $a + x = 0$ and $a + y = 0$, then $x = y$. No real number has two different additive inverses, and no real number lacks one.

// This structure carries over completely to complex numbers.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj2: {
//   title: `Additive Inverse of a Complex Number`,
//   content: `The additive inverse of a complex number follows the same principle as real numbers: find the number that sums to zero. For a complex number $z = a + bi$, the additive inverse is:

// @academic[formula_callout:Additive Inverse
// $$-z = -a - bi \\quad \\text{for} \\;\\; z = a + bi$$
// /complex-numbers/formulas#additive_inverse]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Both the real part and the imaginary part are negated. The defining property remains unchanged:

// $$z + (-z) = 0$$

// Verification is straightforward. Adding $z = a + bi$ to $-z = -a - bi$ gives:

// $$(a + bi) + (-a - bi) = (a + (-a)) + (b + (-b))i = 0 + 0i = 0$$

// The real components cancel and the imaginary components cancel, leaving zero.

// Consider $z = 3 + 2i$. The additive inverse is $-z = -3 - 2i$. Adding them: $(3 + 2i) + (-3 - 2i) = 0$. For $z = -4 + 5i$, the inverse is $-z = 4 - 5i$. The signs of both components flip. For $z = -1 - 7i$, the inverse is $-z = 1 + 7i$. A number in the third quadrant has its inverse in the first quadrant, and vice versa.

// The pattern is consistent: whatever signs the real and imaginary parts carry, the additive inverse reverses both.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// notation: {
//   title: `Additive Inverse Notation`,
//   lead: `One glyph carries this page: the minus. This section owns its unary job on a complex number, the three equivalent spellings it produces, and the boundary between minus-as-inverse and minus-as-subtraction.`,
//   inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the conjugate bar is owned by [its page](!/complex-numbers/complex-conjugate#notation), the modulus bars by [absolute value](!/complex-numbers/absolute-value#notation).`,
//   entries: [
//     {
//       id: 'neg-z',
//       tex: `$-z$`,
//       read: `negative z; minus z`,
//       means: `The unary minus as an operator: $-z$ names the number that cancels $z$, and for $z = a + bi$ it flips **both** signs — $-z = -a - bi$, per **Additive Inverse of a Complex Number** above. One mark, one point-reflection through the origin.`,
//       cases: `Modulus survives, direction reverses: $|-z| = |z|$ while $\\arg(-z) = \\arg(z) + \\pi$ — **Geometric Interpretation** below; on the polar side the sign is absorbed into the [exponent](!/complex-numbers/exponential-form#notation), $-z = re^{i(\\theta + \\pi)}$.`,
//       confusedWith: `The conjugate. [The bar](!/complex-numbers/complex-conjugate#notation) flips one sign, the minus flips two — reflection across the real axis versus through the origin; **Additive Inverse vs. Complex Conjugate** below draws both pictures.`,
//     },
//     {
//       id: 'neg-spellings',
//       tex: `$-(a + bi)$`,
//       read: `minus, quantity a plus b i`,
//       means: `Three equivalent spellings, one number: $-z$, $-(a + bi)$, $-a - bi$. Compact for abstract work, parenthesized before distributing, fully distributed when the components matter — context picks the form.`,
//       cases: `Nesting demands parentheses: the inverse of $-3 + 2i$ is $-(-3 + 2i) = 3 - 2i$, and a bare $--3 + 2i$ is malformed — double negation must be scoped.`,
//       confusedWith: `Half-distribution. $-(a + bi) = -a + bi$ is the standard slip — the minus must reach the $bi$ term too; **Common Mistakes** below collects the variants.`,
//     },
//     {
//       id: 'minus-two-jobs',
//       tex: `$z - w$`,
//       read: `z minus w`,
//       means: `The glyph's second job: between two numbers it subtracts, and the jobs meet in the definition $z - w = z + (-w)$ — **Connection to Subtraction** below. Same stroke, different arity.`,
//       cases: `Unary binds to one operand ($-w$, $-3i$); binary sits between two ($z - w$). Calculators give them separate keys and programming languages parse them by position — mathematics never marks the difference visually.`,
//       confusedWith: `A sign attached to $w$. In $z - w$ the minus belongs to the operation, not the number; rewriting as $z + (-w)$ moves it onto the number explicitly — which is exactly what makes the identity useful.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },
// obj4: {
//   title: `Geometric Interpretation`,
//   content: `In the [complex plane](!/complex-numbers/geometric-representation), a complex number $z = a + bi$ corresponds to the point $(a, b)$. Its additive inverse $-z = -a - bi$ corresponds to the point $(-a, -b)$. The relationship between these two points reveals a clean geometric picture.

// The additive inverse is the reflection of $z$ through the origin. Not across the real axis, not across the imaginary axis, but through the origin itself — the single point where both axes intersect. If $z$ lies in the first quadrant, $-z$ lies in the third. If $z$ lies in the second quadrant, $-z$ lies in the fourth. The origin sits exactly midway between any number and its additive inverse.

// The [modulus](!/complex-numbers/absolute-value) remains unchanged under this reflection:

// $$|-z| = |z|$$

// Both $z$ and $-z$ lie at the same distance from the origin. They occupy opposite ends of a diameter of the circle centered at the origin with radius $|z|$.

// The [argument](!/complex-numbers/trigonometric-form) shifts by exactly $\\pi$ radians:

// $$\\arg(-z) = \\arg(z) + \\pi$$

// If $z$ points in direction $\\theta$, then $-z$ points in direction $\\theta + \\pi$ — the exact opposite direction. A rotation of $180°$ about the origin carries $z$ to $-z$.

// This geometric understanding unifies the algebraic definition. Negating both coordinates, preserving distance, reversing direction, and reflecting through the origin are all descriptions of the same transformation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj5: {
//   title: `Properties of Additive Inverse`,
//   content: `The additive inverse interacts predictably with other operations on complex numbers. These properties follow from the definitions and mirror the corresponding rules for real numbers.

// Double negation returns the original number:

// $$-(-z) = z$$

// Taking the additive inverse twice leaves $z$ unchanged. Reflecting through the origin twice brings you back to where you started.

// Negation distributes over addition:

// $$-(z_1 + z_2) = -z_1 - z_2$$

// The inverse of a sum equals the sum of the inverses. This property underlies the familiar rule for expanding expressions like $-(3 + 2i + 4 - i)$.

// Negation and [conjugation](!/complex-numbers/complex-conjugate) commute:

// $$-\\overline{z} = \\overline{-z}$$

// It does not matter whether you conjugate first and then negate, or negate first and then conjugate. For $z = 3 + 2i$, we have $\\overline{z} = 3 - 2i$ and $-\\overline{z} = -3 + 2i$. Alternatively, $-z = -3 - 2i$ and $\\overline{-z} = -3 + 2i$. Both paths arrive at the same destination.

// The [modulus](!/complex-numbers/absolute-value) is unchanged:

// $$|-z| = |z|$$

// Distance from the origin depends only on position, not direction.

// The [argument](!/complex-numbers/trigonometric-form) shifts by $\\pi$:

// $$\\arg(-z) = \\arg(z) + \\pi$$

// Direction reverses completely, adding half a full rotation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj6: {
//   title: `Additive Inverse vs. Complex Conjugate`,
//   content: `Students frequently confuse the additive inverse with the [complex conjugate](!/complex-numbers/complex-conjugate). Both operations involve changing signs, but they change different signs and produce different geometric effects.

// The conjugate of $z = a + bi$ is $\\overline{z} = a - bi$. Only the imaginary part changes sign. The real part remains untouched.

// The additive inverse of $z = a + bi$ is $-z = -a - bi$. Both parts change sign. Nothing remains untouched.

// Consider $z = 3 + 2i$. The conjugate is $\\overline{z} = 3 - 2i$ — same real part, opposite imaginary part. The additive inverse is $-z = -3 - 2i$ — both parts negated. These are different numbers occupying different locations in the complex plane.

// Geometrically, conjugation reflects across the real axis. A point above the axis moves to the corresponding point below, and vice versa. The horizontal position stays fixed. Additive inversion reflects through the origin. A point moves to the diametrically opposite position, with both coordinates reversed.

// For $z = 4 + 3i$: the conjugate $\\overline{z} = 4 - 3i$ lies directly below $z$, reflected across the horizontal axis. The additive inverse $-z = -4 - 3i$ lies diagonally opposite, reflected through the origin.

// When are they equal? Only for pure imaginary numbers. If $z = bi$ with $b \\neq 0$, then $\\overline{z} = -bi$ and $-z = -bi$. Both operations produce the same result. For any number with a nonzero real part, conjugate and additive inverse differ.

// The most common mistake is writing $-(3 + 2i) = -3 + 2i$, negating only the real part. This produces the negation of the conjugate, not the additive inverse. The correct result is $-(3 + 2i) = -3 - 2i$, with both signs flipped.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj7: {
//   title: `The Zero Case`,
//   content: `The complex number zero occupies a unique position in the additive structure. It is the only complex number that equals its own additive inverse.

// For $z = 0 = 0 + 0i$, the additive inverse is:

// $$-0 = -0 - 0i = 0 + 0i = 0$$

// Negating zero returns zero. The equation $0 + 0 = 0$ confirms the defining property: zero added to its inverse yields zero.

// No other complex number shares this property. For any $z \\neq 0$, the additive inverse $-z$ differs from $z$. If $z = a + bi$ with at least one of $a$ or $b$ nonzero, then $-z = -a - bi$ cannot equal $z$ because either $-a \\neq a$ or $-b \\neq b$ (or both).

// Zero also serves as the additive identity — the unique complex number satisfying $z + 0 = z$ for every $z$. These two roles are connected. The additive identity must be its own inverse: if $0 + 0 = 0$ follows from the identity property, and $0 + (-0) = 0$ follows from the inverse property, then $0 = -0$.

// Geometrically, zero sits at the origin of the complex plane. Reflection through the origin maps the origin to itself. Every other point moves to a different location; the origin alone stays fixed.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj8: {
//   title: `Connection to Subtraction`,
//   content: `Subtraction of complex numbers is not a separate operation but rather addition in disguise. To subtract one complex number from another, add the additive inverse:

// $$z_1 - z_2 = z_1 + (-z_2)$$

// This definition reduces subtraction to addition, which is already well understood. All properties of subtraction follow from properties of addition combined with properties of the additive inverse.

// Consider $(5 + 3i) - (2 + 7i)$. The additive inverse of $2 + 7i$ is $-2 - 7i$. Adding:

// $$(5 + 3i) + (-2 - 7i) = (5 + (-2)) + (3 + (-7))i = 3 - 4i$$

// This matches the component-wise subtraction rule: subtract real parts and subtract imaginary parts. The rule works precisely because subtraction means adding the inverse, and the inverse negates both components.

// The connection explains why subtraction inherits certain behaviors. Subtraction is not commutative: $z_1 - z_2 \\neq z_2 - z_1$ in general, because $z_1 + (-z_2) \\neq z_2 + (-z_1)$ unless $z_1 = z_2$. Subtraction is not associative in the usual sense, but the expression $z_1 - z_2 - z_3$ is unambiguous when read left to right as $(z_1 - z_2) - z_3 = z_1 + (-z_2) + (-z_3)$.

// For detailed coverage of subtraction and other arithmetic, see [operations](!/complex-numbers/operations).`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj9: {
//   title: `Uniqueness`,
//   content: `Every complex number has exactly one additive inverse. Not zero inverses, not two inverses — precisely one.

// The existence is clear: for any $z = a + bi$, the number $-z = -a - bi$ satisfies the defining property $z + (-z) = 0$. An additive inverse always exists.

// Uniqueness requires a short argument. Suppose $w_1$ and $w_2$ are both additive inverses of $z$, meaning $z + w_1 = 0$ and $z + w_2 = 0$. Then:

// $$w_1 = w_1 + 0 = w_1 + (z + w_2) = (w_1 + z) + w_2 = 0 + w_2 = w_2$$

// The two supposed inverses must be the same. No complex number admits two different additive inverses.

// This uniqueness is not an accident but a consequence of the [field axioms](!/complex-numbers/properties) that govern complex arithmetic. In any field, additive inverses are unique. The argument above uses only associativity of addition and the properties of zero as the additive identity — both guaranteed by the field structure.

// Uniqueness justifies the notation $-z$. If multiple inverses existed, writing $-z$ would be ambiguous — which inverse do we mean? Because exactly one inverse exists, the notation refers unambiguously to that single number.`,
//   before: ``,
//   after: ``,
//   link: '',
// },



// obj10: {
//   title: `Common Mistakes`,
//   content: `Several errors appear repeatedly when students work with additive inverses of complex numbers. Recognizing these patterns helps avoid them.

// The most frequent mistake is negating only the real part. Given $z = 3 + 2i$, a student writes $-z = -3 + 2i$ instead of the correct $-z = -3 - 2i$. This error produces the negative of the [conjugate](!/complex-numbers/complex-conjugate), not the additive inverse. Both components must change sign.

// The reverse error also occurs: negating only the imaginary part. Writing $-z = 3 - 2i$ instead of $-z = -3 - 2i$ produces the conjugate, not the additive inverse. Again, both components must change sign.

// Confusion between $-z$ and $\\overline{z}$ underlies both mistakes. The conjugate flips one sign; the additive inverse flips both. Keeping this distinction clear prevents the errors.

// Sign mistakes compound in subtraction. Computing $(5 + 2i) - (3 - 4i)$ requires the additive inverse of $3 - 4i$, which is $-3 + 4i$. The full calculation:

// $$(5 + 2i) + (-3 + 4i) = 2 + 6i$$

// A common error is writing $(5 + 2i) - (3 - 4i) = 5 + 2i - 3 - 4i = 2 - 2i$, forgetting that subtracting $-4i$ means adding $+4i$. Distributing the negative sign completely — to both the real and imaginary parts of the subtracted number — eliminates this mistake.

// When in doubt, write out the additive inverse explicitly before combining terms. Converting $z_1 - z_2$ to $z_1 + (-z_2)$ and computing $-z_2$ as a separate step reduces errors.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


//     obj11:{
//       title:`Summary: Side-by-Side Examples of −z and z̄`,
//       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
//       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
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


//   const introContent = {
//   id: "intro",
//   title: "The Number That Cancels Through Addition",
//   content: `Every complex number has a counterpart that, when added to it, produces zero. This counterpart is called the additive inverse. The concept extends directly from real numbers, where $5$ and $-5$ cancel each other, to complex numbers, where both the real and imaginary parts must be negated. Understanding the additive inverse clarifies the nature of subtraction and reveals a fundamental symmetry in the [complex plane](!/complex-numbers/geometric-representation).`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the additive inverse of a complex number?",
//     answer: "The additive inverse of z = a + bi is -z = -a - bi. Both the real part and the imaginary part are negated. The defining property is z + (-z) = 0: a number plus its additive inverse always equals zero."
//   },
//   obj2: {
//     question: "How do you find the additive inverse of a complex number?",
//     answer: "Negate both components. For z = a + bi, the additive inverse is -z = -a - bi. For example, the additive inverse of 3 + 2i is -3 - 2i, and the additive inverse of -4 + 5i is 4 - 5i."
//   },
//   obj3: {
//     question: "What is the geometric meaning of the additive inverse?",
//     answer: "The additive inverse is the reflection of z through the origin in the complex plane. If z lies in the first quadrant, -z lies in the third. Both z and -z are equidistant from the origin but point in opposite directions, separated by exactly π radians."
//   },
//   obj4: {
//     question: "What is the difference between additive inverse and conjugate?",
//     answer: "The additive inverse -z negates both parts: for z = a + bi, -z = -a - bi. The conjugate z̄ negates only the imaginary part: z̄ = a - bi. Geometrically, -z reflects through the origin while z̄ reflects across the real axis."
//   },
//   obj5: {
//     question: "Does taking the additive inverse change the modulus?",
//     answer: "No. The modulus is preserved: |-z| = |z|. Both z and -z lie at the same distance from the origin. They occupy opposite ends of a diameter of the circle centered at the origin with radius |z|."
//   },
//   obj6: {
//     question: "What happens to the argument when taking the additive inverse?",
//     answer: "The argument shifts by π radians: arg(-z) = arg(z) + π. If z points in direction θ, then -z points in direction θ + π — the exact opposite direction. This corresponds to a 180° rotation about the origin."
//   },
//   obj7: {
//     question: "Is the additive inverse unique?",
//     answer: "Yes. Every complex number has exactly one additive inverse. If w₁ and w₂ both satisfy z + w = 0, then w₁ = w₂. This uniqueness justifies writing -z without ambiguity."
//   },
//   obj8: {
//     question: "How is subtraction related to additive inverse?",
//     answer: "Subtraction is defined as adding the additive inverse: z₁ - z₂ = z₁ + (-z₂). This reduces subtraction to addition. The component-wise rule works because -z₂ negates both parts of z₂."
//   },
//   obj9: {
//     question: "What is the additive inverse of zero?",
//     answer: "The additive inverse of 0 is 0 itself. Zero is the only complex number equal to its own additive inverse. Geometrically, the origin is the only point that maps to itself under reflection through the origin."
//   },
//   obj10: {
//     question: "What is double negation of a complex number?",
//     answer: "Double negation returns the original: -(-z) = z. Taking the additive inverse twice leaves the number unchanged. Reflecting through the origin twice brings you back to the starting point."
//   },
//   obj11: {
//     question: "Do negation and conjugation commute?",
//     answer: "Yes. The order does not matter: -z̄ = (-z)̄. For z = 3 + 2i, both paths give -3 + 2i. You can negate first then conjugate, or conjugate first then negate — the result is the same."
//   },
//   obj12: {
//     question: "What is a common mistake with additive inverses?",
//     answer: "The most common error is negating only one part. Writing -(3 + 2i) = -3 + 2i is wrong — this produces the negative of the conjugate. The correct result is -(3 + 2i) = -3 - 2i, with both signs flipped."
//   },
//   obj13: {
//     question: "When are the additive inverse and conjugate equal?",
//     answer: "Only for pure imaginary numbers. If z = bi with b ≠ 0, then -z = -bi and z̄ = -bi, so they match. For any number with a nonzero real part, the additive inverse and conjugate are different."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Additive Inverse of Complex Numbers",
//     "description": "Learn the additive inverse of complex numbers: definition -z = -a - bi, geometric meaning as reflection through origin, properties, comparison with conjugate, connection to subtraction, and common mistakes.",
//     "url": "https://www.learnmathclass.com/complex-numbers/additive-inverse",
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
//       "name": "Additive Inverse of Complex Numbers"
//     },
//     "teaches": [
//       "Definition of additive inverse: -z = -a - bi",
//       "Geometric interpretation as reflection through origin",
//       "Properties: double negation, distribution, modulus preservation",
//       "Difference between additive inverse and conjugate",
//       "Connection between subtraction and additive inverse",
//       "Uniqueness of additive inverse",
//       "Common mistakes when negating complex numbers",
//       "Side-by-side reference of −z and z̄ across categories, showing when they coincide"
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
//         "name": "Complex Numbers",
//         "item": "https://www.learnmathclass.com/complex-numbers"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Additive Inverse",
//         "item": "https://www.learnmathclass.com/complex-numbers/additive-inverse"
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
//     sectionsContent,
//     introContent,
//     obj5Table,
//     obj6Table,
//     obj10Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Additive Inverse: Negation of Complex Numbers | Learn Math Class",
//       description: "Learn the additive inverse of complex numbers: definition -z = -a - bi, geometric meaning as reflection through origin, properties, comparison with conjugate, connection to subtraction, and common mistakes.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/additive-inverse",
//       name: "Additive Inverse of Complex Numbers"
//     },
//   }
// }
//    }



// export default function AdditiveInversePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj5Table,
//   obj6Table,
//   obj10Table,
//   summaryTable,
//   faqQuestions,
//   schemas,
// }) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
//         ]
//     },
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
//         title:sectionsContent.notation.title,
//         link:``,
//         content:[
//           <NotationSection
//             key={'notation'}
//             title={sectionsContent.notation.title}
//             lead={sectionsContent.notation.lead}
//             inherited={sectionsContent.notation.inherited}
//             entries={sectionsContent.notation.entries}
//             symbolsHref={sectionsContent.notation.symbolsHref}
//             symbolsLabel={sectionsContent.notation.symbolsLabel}
//             parentHref={sectionsContent.notation.parentHref}
//             parentLabel={sectionsContent.notation.parentLabel}
//             theme={'navy'}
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
//           <div
//             key={'obj6-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj6Table }}
//           />,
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
//           <div
//             key={'obj10-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj10Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Additive Inverse of a Complex Number</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//    showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in Complex Numbers"
   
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
//     <KeyTermsCard
//            id="0"
//            title={sectionsContent.obj0.title}
//            content={sectionsContent.obj0.content}
//            after={sectionsContent.obj0.after}
//            variant="light"
//          />
//    <br/>
//    <Sections sections={genericSections.slice(1)}
   
   
//    />
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import complexAddSubDiagrams from '@/app/components/calculators/complex-numbers/complexAddSubDiagrams'
import conjugateModulusDiagrams from '@/app/components/calculators/complex-numbers/conjugateModulusDiagrams'
import renderComplexPoints from '@/app/utils/illustrations/complex-numbers/plane/complexPoints'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The additive inverse −z = −a − bi is the number that adds to z to give zero. The page covers the definition and notation, its geometric meaning as a reflection through the origin, its properties, how it differs from the conjugate, the zero case, its uniqueness and its role in subtraction.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="36.0" x2="72" y2="36.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="66" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="34.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><line x1="17.5" y1="52.2" x2="62.5" y2="19.8" stroke="#9DB8D6" stroke-width="1" stroke-dasharray="2,1.5" stroke-linecap="round"/><circle cx="62.5" cy="19.8" r="2.6" fill="#185FA5"/><circle cx="17.5" cy="52.2" r="2.6" fill="#854F0B"/><text x="64.5" y="17.8" font-family="Georgia,serif" font-size="8" fill="#185FA5" text-anchor="start" font-style="italic">z</text><text x="15.5" y="59.2" font-family="Georgia,serif" font-size="8" fill="#854F0B" text-anchor="end" font-style="italic">&#8722;z</text><text x="40" y="76" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">z + (&#8722;z) = 0</text></svg>`,
}

const sw_additiveInverseViews = {
  center: { name: 'From $z$ to $-z$', sub: 'four descriptions of the same transformation' },
  quadrants: [
    { title: 'Negating both coordinates', items: [
      '$z = a + bi$ corresponds to the point $(a, b)$.',
      '$-z = -a - bi$ corresponds to the point $(-a, -b)$.' ] },
    { title: 'Reflecting through the origin', items: [
      'Not across the real axis, not across the imaginary axis, but through the origin itself.',
      'From the first quadrant to the third, from the second to the fourth.',
      'The origin sits exactly midway between $z$ and $-z$.' ] },
    { title: 'Preserving distance', items: [
      { text: 'The modulus remains unchanged.', note: '$|-z| = |z|$' },
      'The two points occupy opposite ends of a diameter of the circle of radius $|z|$.' ] },
    { title: 'Reversing direction', items: [
      { text: 'The argument shifts by exactly $\\pi$ radians.', note: '$\\arg(-z) = \\arg(z) + \\pi$' },
      'A rotation of $180°$ about the origin carries $z$ to $-z$.' ] }
  ]
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Properties of Additive Inverse"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Meaning","type":"text"}],"items":[{"id":"r1","name":"Defining property","values":{"c1":"z + (−z) = 0","c2":"a number plus its inverse sums to zero"}},{"id":"r2","name":"Double negation","values":{"c1":"−(−z) = z","c2":"applying inversion twice returns the original"}},{"id":"r3","name":"Distribution over sum","values":{"c1":"−(z₁ + z₂) = −z₁ − z₂","c2":"inverse of a sum = sum of inverses"}},{"id":"r4","name":"Commutes with conjugation","values":{"c1":"−z̄ = −z","c2":"order of negation and conjugation doesn't matter"}},{"id":"r5","name":"Modulus preservation","values":{"c1":"|−z| = |z|","c2":"same distance from the origin"}},{"id":"r6","name":"Argument shift","values":{"c1":"arg(−z) = arg(z) + π","c2":"direction reverses — a 180° rotation about the origin"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptCompare from '@/app/components/infographics/ConceptCompare/ConceptCompare'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// ConceptCompare (versus) 2026-11-18: replaces the table obj6Table (additive inverse and complex conjugate, feature by feature); cells taken from the table.
const negativeVsConjugateTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }
const negativeVsConjugate = {
  concepts: [
    { id: 'neg', name: 'Additive inverse', symbol: '$-z$', values: {
      algebra: 'negates both parts: $-a - bi$',
      geometry: 'reflection through the origin ($180^\\circ$ rotation)',
      modulus: '$|{-z}| = |z|$',
      argument: '$\\arg(z) + \\pi$',
      defining: 'the number $w$ with $z + w = 0$',
      confusion: 'writing $-(a + bi) = -a + bi$ (flipping only one sign)',
    } },
    { id: 'conj', name: 'Complex conjugate', symbol: '$\\bar{z}$', values: {
      algebra: 'negates only the imaginary part: $a - bi$',
      geometry: 'reflection across the real axis',
      modulus: '$|\\bar{z}| = |z|$',
      argument: '$-\\arg(z)$',
      defining: 'the reflection $a - bi$ of $a + bi$',
      confusion: 'writing $\\bar{z} = -z$ (true only for pure imaginary $z$, zero included)',
    } },
  ],
  aspects: [
    { id: 'algebra', label: 'Algebraic action on $a + bi$' },
    { id: 'geometry', label: 'Geometric action' },
    { id: 'modulus', label: 'Modulus' },
    { id: 'argument', label: 'Argument' },
    { id: 'defining', label: 'Defining property' },
    { id: 'confusion', label: 'Most common confusion' },
  ],
  together: { label: 'When they coincide', text: '$-z$ and $\\bar{z}$ coincide when $z$ is pure imaginary (zero included).' },
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Side-by-Side Examples of −z and z̄"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"−z (both signs flip)","type":"text"},{"id":"c2","name":"z̄ (only imag flips)","type":"text"},{"id":"c3","name":"−z = z̄ ?","type":"verdict"},{"id":"c4","name":"Geometric note","type":"text"}],"items":[{"id":"r1","name":"3 + 2i (Q1)","values":{"c1":"−3 − 2i (Q3)","c2":"3 − 2i (Q4)","c3":"no","c4":"−z opposite quadrant; z̄ mirrored across real axis"}},{"id":"r2","name":"−1 + 4i (Q2)","values":{"c1":"1 − 4i (Q4)","c2":"−1 − 4i (Q3)","c3":"no","c4":"−z and z̄ are mirror images of each other across the imaginary axis"}},{"id":"r3","name":"5 (real)","values":{"c1":"−5","c2":"5","c3":"no","c4":"only −z reflects; z̄ = z since the point lies on the real axis"}},{"id":"r4","name":"4i (pure imag)","values":{"c1":"−4i","c2":"−4i","c3":"yes","c4":"both operations land at (0, −4); the only nonzero case where they agree"}},{"id":"r5","name":"0","values":{"c1":"0","c2":"0","c3":"yes","c4":"zero is the unique fixed point of both reflections"}},{"id":"r6","name":"2 − 3i (Q4)","values":{"c1":"−2 + 3i (Q2)","c2":"2 + 3i (Q1)","c3":"no","c4":"again −z and z̄ are mirror images across the imaginary axis"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Wrong result","type":"text"},{"id":"c2","name":"Correct result","type":"text"},{"id":"c3","name":"Why","type":"text"}],"items":[{"id":"r1","name":"Negating only the real part","values":{"c1":"−(3 + 2i) = −3 + 2i ✗","c2":"−3 − 2i","c3":"this gives −z̄ , not −z; the additive inverse flips both signs"}},{"id":"r2","name":"Negating only the imaginary part","values":{"c1":"−(3 + 2i) = 3 − 2i ✗","c2":"−3 − 2i","c3":"this gives z̄ , not −z; same root cause — both parts must change sign"}},{"id":"r3","name":"Dropping a sign in subtraction","values":{"c1":"(5 + 2i) − (3 − 4i) = 2 − 2i ✗","c2":"2 + 6i","c3":"subtracting −4i means adding +4i; the negative must distribute to both parts of the subtrahend"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Complex number methods", items: [
      { skill: "Add or subtract complex numbers", href: "/complex-numbers/methods#add-subtract-complex", desc: "Two complex numbers in the form $a + bi$ are joined by a plus or minus sign: $(2 + 3i) + (5 - i)$, $(4 - 3i) - (1 - 5i)$.", level: "atomic" },
      { skill: "Plot complex numbers on the Argand plane", href: "/complex-numbers/methods/plot-on-argand-plane", desc: "Plot $a + bi$ as the point $(a, b)$: real part across, imaginary part up; read off the modulus, the conjugate and sums from the picture.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/additive-inverse')

  const keyWords = [
  "additive inverse complex number",
  "negative complex number",
  "opposite complex number",
  "negate complex number",
  "complex number minus z",
  "additive inverse definition",
  "complex subtraction",
  "reflection through origin",
  "additive inverse vs conjugate",
  "complex number negation",
  "additive inverse formula",
  "z plus negative z equals zero",
  "complex additive identity",
  "inverse properties complex",
  "negate real imaginary parts"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj5 — aggregation: properties of additive inverse
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z + (−z) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number plus its inverse sums to zero</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Double negation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(−z) = z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying inversion twice returns the original</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distribution over sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(z₁ + z₂) = −z₁ − z₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of a sum = sum of inverses</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutes with conjugation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z̄ = <span style="text-decoration: overline;">−z</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order of negation and conjugation doesn&apos;t matter</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus preservation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|−z| = |z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same distance from the origin</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Argument shift</td>
      <td style="padding: 12px 15px; color: #34495e;">arg(−z) = arg(z) + π</td>
      <td style="padding: 12px 15px; color: #34495e;">direction reverses — a 180° rotation about the origin</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — comparison: additive inverse vs complex conjugate
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Feature</th>
      <th style="${tableHeaders.comparison}">Additive inverse&nbsp;&nbsp;−z</th>
      <th style="${tableHeaders.comparison}">Complex conjugate&nbsp;&nbsp;z̄</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic action on a + bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negates both parts: −a − bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negates only the imaginary part: a − bi</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric action</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection through the origin (180° rotation)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection across the real axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|−z| = |z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z̄| = |z|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arg(z) + π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−arg(z)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the number w with z + w = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the reflection a − bi of a + bi</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−z and z̄ coincide when…</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;" colspan="2"><div style="text-align: center;">z is pure imaginary (zero included)</div></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Most common confusion</td>
      <td style="padding: 12px 15px; color: #34495e;">writing −(a + bi) = −a + bi (flipping only one sign)</td>
      <td style="padding: 12px 15px; color: #34495e;">writing z̄ = −z (which is true only for pure imaginary z, zero included)</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — aggregation: common mistakes
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Wrong result</th>
      <th style="${tableHeaders.aggregation}">Correct result</th>
      <th style="${tableHeaders.aggregation}">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negating only the real part</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(3 + 2i) = −3 + 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this gives −z̄ , not −z; the additive inverse flips both signs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negating only the imaginary part</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(3 + 2i) = 3 − 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this gives z̄ , not −z; same root cause — both parts must change sign</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Dropping a sign in subtraction</td>
      <td style="padding: 12px 15px; color: #34495e;">(5 + 2i) − (3 − 4i) = 2 − 2i&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
      <td style="padding: 12px 15px; color: #34495e;">2 + 6i</td>
      <td style="padding: 12px 15px; color: #34495e;">subtracting −4i means adding +4i; the negative must distribute to both parts of the subtrahend</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: side-by-side examples of −z and z̄
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">z</th>
      <th style="${tableHeaders.summary}">−z&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(both signs flip)</span></th>
      <th style="${tableHeaders.summary}">z̄&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(only imag flips)</span></th>
      <th style="${tableHeaders.summary} text-align: center;">−z = z̄ ?</th>
      <th style="${tableHeaders.summary}">Geometric note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q1)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 − 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q3)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z opposite quadrant; z̄ mirrored across real axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 + 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q2)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 − 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 − 4i&nbsp;&nbsp;<span style="font-size: 13px;">(Q3)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−z and z̄ are mirror images of each other across the imaginary axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5&nbsp;&nbsp;<span style="font-size: 13px;">(real)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only −z reflects; z̄ = z since the point lies on the real axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4i&nbsp;&nbsp;<span style="font-size: 13px;">(pure imag)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both operations land at (0, −4); the only nonzero case where they agree</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero is the unique fixed point of both reflections</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">2 − 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q4)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">−2 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q2)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">2 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(Q1)</span></td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #34495e;">again −z and z̄ are mirror images across the imaginary axis</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj11 added) ----------

//     const sectionsContent={

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ satisfying $z + (-z) = 0$
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — a different operation that negates only the imaginary part
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — additive inverse reflects through the origin`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Additive Inverse in Real Numbers`,
//   content: `Before examining complex numbers, consider how additive inverses work in the familiar real number system.

// For any real number $a$, the additive inverse is $-a$. The defining property is:

// $$a + (-a) = 0$$

// The sum of a number and its additive inverse always equals zero.

// ## Examples

// - The additive inverse of $5$ is $-5$, since $5 + (-5) = 0$

// - The additive inverse of $-3$ is $3$, since $-3 + 3 = 0$

// - The additive inverse of $\\frac{7}{2}$ is $-\\frac{7}{2}$, since $\\frac{7}{2} + \\left(-\\frac{7}{2}\\right) = 0$

// ## Geometric Interpretation

// On the number line, a number and its additive inverse lie at equal distances from the origin but on opposite sides. The number $5$ sits five units to the right of zero; its inverse $-5$ sits five units to the left. They are mirror images across the origin.

// ## Uniqueness

// Every real number has exactly one additive inverse. If $a + x = 0$ and $a + y = 0$, then $x = y$. No real number has two different additive inverses, and no real number lacks one.

// This structure carries over completely to complex numbers.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj2: {
//   title: `Additive Inverse of a Complex Number`,
//   content: `The additive inverse of a complex number follows the same principle as real numbers: find the number that sums to zero. For a complex number $z = a + bi$, the additive inverse is:

// $$-z = -a - bi$$

// Both the real part and the imaginary part are negated. The defining property remains unchanged:

// $$z + (-z) = 0$$

// Verification is straightforward. Adding $z = a + bi$ to $-z = -a - bi$ gives:

// $$(a + bi) + (-a - bi) = (a + (-a)) + (b + (-b))i = 0 + 0i = 0$$

// The real components cancel and the imaginary components cancel, leaving zero.

// Consider $z = 3 + 2i$. The additive inverse is $-z = -3 - 2i$. Adding them: $(3 + 2i) + (-3 - 2i) = 0$. For $z = -4 + 5i$, the inverse is $-z = 4 - 5i$. The signs of both components flip. For $z = -1 - 7i$, the inverse is $-z = 1 + 7i$. A number in the third quadrant has its inverse in the first quadrant, and vice versa.

// The pattern is consistent: whatever signs the real and imaginary parts carry, the additive inverse reverses both.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj3: {
//   title: `Notation`,
//   content: `The additive inverse of $z$ is written $-z$. This notation mirrors the real number convention and means exactly what it suggests: the number that, when added to $z$, yields zero.

// When $z$ is given explicitly, the inverse can be written in multiple equivalent forms. For $z = a + bi$, the additive inverse may appear as $-z$, as $-(a + bi)$, or as $-a - bi$. All three expressions denote the same complex number.

// Parentheses matter when expressions become nested. The additive inverse of $-3 + 2i$ is $-(-3 + 2i) = 3 - 2i$. Without parentheses, $--3 + 2i$ becomes ambiguous or malformed. Writing $-(-3 + 2i)$ makes the double negation explicit and the result clear.

// In equations, the statement $z + w = 0$ implies $w = -z$. If two complex numbers sum to zero, each is the additive inverse of the other. This relationship is symmetric: if $w = -z$, then equally $z = -w$.

// When working with the [algebraic form](!/complex-numbers/algebraic-form), writing the inverse as $-a - bi$ often proves clearest. When working abstractly or with named variables, $-z$ is more compact. Context determines which notation communicates most effectively.


// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Symbols and Notations](!/math-symbols/complex-numbers) →@

// `,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj4: {
//   title: `Geometric Interpretation`,
//   content: `In the [complex plane](!/complex-numbers/geometric-representation), a complex number $z = a + bi$ corresponds to the point $(a, b)$. Its additive inverse $-z = -a - bi$ corresponds to the point $(-a, -b)$. The relationship between these two points reveals a clean geometric picture.

// The additive inverse is the reflection of $z$ through the origin. Not across the real axis, not across the imaginary axis, but through the origin itself — the single point where both axes intersect. If $z$ lies in the first quadrant, $-z$ lies in the third. If $z$ lies in the second quadrant, $-z$ lies in the fourth. The origin sits exactly midway between any number and its additive inverse.

// The [modulus](!/complex-numbers/absolute-value) remains unchanged under this reflection:

// $$|-z| = |z|$$

// Both $z$ and $-z$ lie at the same distance from the origin. They occupy opposite ends of a diameter of the circle centered at the origin with radius $|z|$.

// The [argument](!/complex-numbers/trigonometric-form) shifts by exactly $\\pi$ radians:

// $$\\arg(-z) = \\arg(z) + \\pi$$

// If $z$ points in direction $\\theta$, then $-z$ points in direction $\\theta + \\pi$ — the exact opposite direction. A rotation of $180°$ about the origin carries $z$ to $-z$.

// This geometric understanding unifies the algebraic definition. Negating both coordinates, preserving distance, reversing direction, and reflecting through the origin are all descriptions of the same transformation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
// obj5: {
//   title: `Properties of Additive Inverse`,
//   content: `The additive inverse interacts predictably with other operations on complex numbers. These properties follow from the definitions and mirror the corresponding rules for real numbers.

// Double negation returns the original number:

// $$-(-z) = z$$

// Taking the additive inverse twice leaves $z$ unchanged. Reflecting through the origin twice brings you back to where you started.

// Negation distributes over addition:

// $$-(z_1 + z_2) = -z_1 - z_2$$

// The inverse of a sum equals the sum of the inverses. This property underlies the familiar rule for expanding expressions like $-(3 + 2i + 4 - i)$.

// Negation and [conjugation](!/complex-numbers/complex-conjugate) commute:

// $$-\\overline{z} = \\overline{-z}$$

// It does not matter whether you conjugate first and then negate, or negate first and then conjugate. For $z = 3 + 2i$, we have $\\overline{z} = 3 - 2i$ and $-\\overline{z} = -3 + 2i$. Alternatively, $-z = -3 - 2i$ and $\\overline{-z} = -3 + 2i$. Both paths arrive at the same destination.

// The [modulus](!/complex-numbers/absolute-value) is unchanged:

// $$|-z| = |z|$$

// Distance from the origin depends only on position, not direction.

// The [argument](!/complex-numbers/trigonometric-form) shifts by $\\pi$:

// $$\\arg(-z) = \\arg(z) + \\pi$$

// Direction reverses completely, adding half a full rotation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj6: {
//   title: `Additive Inverse vs. Complex Conjugate`,
//   content: `Students frequently confuse the additive inverse with the [complex conjugate](!/complex-numbers/complex-conjugate). Both operations involve changing signs, but they change different signs and produce different geometric effects.

// The conjugate of $z = a + bi$ is $\\overline{z} = a - bi$. Only the imaginary part changes sign. The real part remains untouched.

// The additive inverse of $z = a + bi$ is $-z = -a - bi$. Both parts change sign. Nothing remains untouched.

// Consider $z = 3 + 2i$. The conjugate is $\\overline{z} = 3 - 2i$ — same real part, opposite imaginary part. The additive inverse is $-z = -3 - 2i$ — both parts negated. These are different numbers occupying different locations in the complex plane.

// Geometrically, conjugation reflects across the real axis. A point above the axis moves to the corresponding point below, and vice versa. The horizontal position stays fixed. Additive inversion reflects through the origin. A point moves to the diametrically opposite position, with both coordinates reversed.

// For $z = 4 + 3i$: the conjugate $\\overline{z} = 4 - 3i$ lies directly below $z$, reflected across the horizontal axis. The additive inverse $-z = -4 - 3i$ lies diagonally opposite, reflected through the origin.

// When are they equal? Only for pure imaginary numbers. If $z = bi$ with $b \\neq 0$, then $\\overline{z} = -bi$ and $-z = -bi$. Both operations produce the same result. For any number with a nonzero real part, conjugate and additive inverse differ.

// The most common mistake is writing $-(3 + 2i) = -3 + 2i$, negating only the real part. This produces the negation of the conjugate, not the additive inverse. The correct result is $-(3 + 2i) = -3 - 2i$, with both signs flipped.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj7: {
//   title: `The Zero Case`,
//   content: `The complex number zero occupies a unique position in the additive structure. It is the only complex number that equals its own additive inverse.

// For $z = 0 = 0 + 0i$, the additive inverse is:

// $$-0 = -0 - 0i = 0 + 0i = 0$$

// Negating zero returns zero. The equation $0 + 0 = 0$ confirms the defining property: zero added to its inverse yields zero.

// No other complex number shares this property. For any $z \\neq 0$, the additive inverse $-z$ differs from $z$. If $z = a + bi$ with at least one of $a$ or $b$ nonzero, then $-z = -a - bi$ cannot equal $z$ because either $-a \\neq a$ or $-b \\neq b$ (or both).

// Zero also serves as the additive identity — the unique complex number satisfying $z + 0 = z$ for every $z$. These two roles are connected. The additive identity must be its own inverse: if $0 + 0 = 0$ follows from the identity property, and $0 + (-0) = 0$ follows from the inverse property, then $0 = -0$.

// Geometrically, zero sits at the origin of the complex plane. Reflection through the origin maps the origin to itself. Every other point moves to a different location; the origin alone stays fixed.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj8: {
//   title: `Connection to Subtraction`,
//   content: `Subtraction of complex numbers is not a separate operation but rather addition in disguise. To subtract one complex number from another, add the additive inverse:

// $$z_1 - z_2 = z_1 + (-z_2)$$

// This definition reduces subtraction to addition, which is already well understood. All properties of subtraction follow from properties of addition combined with properties of the additive inverse.

// Consider $(5 + 3i) - (2 + 7i)$. The additive inverse of $2 + 7i$ is $-2 - 7i$. Adding:

// $$(5 + 3i) + (-2 - 7i) = (5 + (-2)) + (3 + (-7))i = 3 - 4i$$

// This matches the component-wise subtraction rule: subtract real parts and subtract imaginary parts. The rule works precisely because subtraction means adding the inverse, and the inverse negates both components.

// The connection explains why subtraction inherits certain behaviors. Subtraction is not commutative: $z_1 - z_2 \\neq z_2 - z_1$ in general, because $z_1 + (-z_2) \\neq z_2 + (-z_1)$ unless $z_1 = z_2$. Subtraction is not associative in the usual sense, but the expression $z_1 - z_2 - z_3$ is unambiguous when read left to right as $(z_1 - z_2) - z_3 = z_1 + (-z_2) + (-z_3)$.

// For detailed coverage of subtraction and other arithmetic, see [operations](!/complex-numbers/operations).`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj9: {
//   title: `Uniqueness`,
//   content: `Every complex number has exactly one additive inverse. Not zero inverses, not two inverses — precisely one.

// The existence is clear: for any $z = a + bi$, the number $-z = -a - bi$ satisfies the defining property $z + (-z) = 0$. An additive inverse always exists.

// Uniqueness requires a short argument. Suppose $w_1$ and $w_2$ are both additive inverses of $z$, meaning $z + w_1 = 0$ and $z + w_2 = 0$. Then:

// $$w_1 = w_1 + 0 = w_1 + (z + w_2) = (w_1 + z) + w_2 = 0 + w_2 = w_2$$

// The two supposed inverses must be the same. No complex number admits two different additive inverses.

// This uniqueness is not an accident but a consequence of the [field axioms](!/complex-numbers/properties) that govern complex arithmetic. In any field, additive inverses are unique. The argument above uses only associativity of addition and the properties of zero as the additive identity — both guaranteed by the field structure.

// Uniqueness justifies the notation $-z$. If multiple inverses existed, writing $-z$ would be ambiguous — which inverse do we mean? Because exactly one inverse exists, the notation refers unambiguously to that single number.`,
//   before: ``,
//   after: ``,
//   link: '',
// },



// obj10: {
//   title: `Common Mistakes`,
//   content: `Several errors appear repeatedly when students work with additive inverses of complex numbers. Recognizing these patterns helps avoid them.

// The most frequent mistake is negating only the real part. Given $z = 3 + 2i$, a student writes $-z = -3 + 2i$ instead of the correct $-z = -3 - 2i$. This error produces the negative of the [conjugate](!/complex-numbers/complex-conjugate), not the additive inverse. Both components must change sign.

// The reverse error also occurs: negating only the imaginary part. Writing $-z = 3 - 2i$ instead of $-z = -3 - 2i$ produces the conjugate, not the additive inverse. Again, both components must change sign.

// Confusion between $-z$ and $\overline{z}$ underlies both mistakes. The conjugate flips one sign; the additive inverse flips both. Keeping this distinction clear prevents the errors.

// Sign mistakes compound in subtraction. Computing $(5 + 2i) - (3 - 4i)$ requires the additive inverse of $3 - 4i$, which is $-3 + 4i$. The full calculation:

// $$(5 + 2i) + (-3 + 4i) = 2 + 6i$$

// A common error is writing $(5 + 2i) - (3 - 4i) = 5 + 2i - 3 - 4i = 2 - 2i$, forgetting that subtracting $-4i$ means adding $+4i$. Distributing the negative sign completely — to both the real and imaginary parts of the subtracted number — eliminates this mistake.

// When in doubt, write out the additive inverse explicitly before combining terms. Converting $z_1 - z_2$ to $z_1 + (-z_2)$ and computing $-z_2$ as a separate step reduces errors.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


//     obj11:{
//       title:`Summary: Side-by-Side Examples of −z and z̄`,
//       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
//       content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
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


// formulas-optimized: v1 | 2026-06-11 | 1 callout (obj2)
// Concept introduction (section 2, "Additive Inverse of a Complex Number") —
// template G, exclusion. Running instance: z = −2 − 5i, the number in the
// section's pitfall aside. Old obj2 text is kept in sectionsContent.obj2,
// unused; its four formula boxes and link, the pitfall aside and six passages
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandTable = ciTableOpen(['rule', 'partner for −2 − 5i']) +
  ciRow(['flip the sign of the imaginary part', '−2 + 5i']) +
  ciRow(['flip the sign of the real part', '2 − 5i'], { shade: true }) +
  ciRow(['make both parts negative', '−2 − 5i']) +
  ciRow(['flip the sign of both parts', '2 + 5i'], { shade: true, last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['partner', '(−2 − 5i) + partner', 'zero?']) +
  ciRow(['−2 + 5i', '−4', 'no']) +
  ciRow(['2 − 5i', '−10i', 'no'], { shade: true }) +
  ciRow(['−2 − 5i', '−4 − 10i', 'no']) +
  ciRow(['2 + 5i', '0', 'yes'], { shade: true, last: true, color: '#2563EB' }) +
  '</tbody></table>'

const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ satisfying $z + (-z) = 0$
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — a different operation that negates only the imaginary part
- [Complex Plane](!/complex-numbers/definitions#complex_plane) — additive inverse reflects through the origin`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Additive Inverse in Real Numbers`,
  content: `Before examining complex numbers, consider how additive inverses work in the familiar real number system.

For any real number $a$, the additive inverse is $-a$. The defining property is:

@academic[formula_callout:Additive Inverse in Real Numbers
$$a + (-a) = 0$$]@

The sum of a number and its additive inverse always equals zero.

## Examples

- The additive inverse of $5$ is $-5$, since $5 + (-5) = 0$

- The additive inverse of $-3$ is $3$, since $-3 + 3 = 0$

- The additive inverse of $\\frac{7}{2}$ is $-\\frac{7}{2}$, since $\\frac{7}{2} + \\left(-\\frac{7}{2}\\right) = 0$

## Geometric Interpretation

On the number line, a number and its additive inverse lie at equal distances from the origin but on opposite sides. The number $5$ sits five units to the right of zero; its inverse $-5$ sits five units to the left. They are mirror images across the origin.

## Uniqueness

Every real number has exactly one additive inverse. If $a + x = 0$ and $a + y = 0$, then $x = y$. No real number has two different additive inverses, and no real number lacks one.

This structure carries over completely to complex numbers.`,
  before: ``,
  after: ``,
  link: '',
},
obj2: {
  title: `Additive Inverse of a Complex Number`,
  content: `The additive inverse of a complex number follows the same principle as real numbers: find the number that sums to zero. For a complex number $z = a + bi$, the additive inverse is:

@academic[formula_callout:Additive Inverse
$$-z = -a - bi \\quad \\text{for} \\;\\; z = a + bi$$
/complex-numbers/formulas#additive_inverse]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Both the real part and the imaginary part are negated. The defining property remains unchanged:

@academic[formula_callout:Additive Inverse of a Complex Number
$$z + (-z) = 0$$]@

Verification is straightforward. Adding $z = a + bi$ to $-z = -a - bi$ gives:

@academic[formula_callout:Additive Inverse of a Complex Number
$$(a + bi) + (-a - bi) = (a + (-a)) + (b + (-b))i = 0 + 0i = 0$$]@

The real components cancel and the imaginary components cancel, leaving zero.

@academic[pitfall,aside:true,width:35%:Making both parts negative
Reading $-z$ as the number whose two parts are negative leaves $z = -2 - 5i$ unchanged, and $z + z = -4 - 10i \\neq 0$. Flipping each sign gives $-z = 2 + 5i$.
[Read more](!#pitfall-making-both-parts-negative)]@

Consider $z = 3 + 2i$. The additive inverse is $-z = -3 - 2i$. Adding them: $(3 + 2i) + (-3 - 2i) = 0$. For $z = -4 + 5i$, the inverse is $-z = 4 - 5i$. The signs of both components flip. For $z = -1 - 7i$, the inverse is $-z = 1 + 7i$. A number in the third quadrant has its inverse in the first quadrant, and vice versa.

The pattern is consistent: whatever signs the real and imaginary parts carry, the additive inverse reverses both.`,
  before: ``,
  after: ``,
  link: '',
},
notation: {
  title: `Additive Inverse Notation`,
  lead: `One glyph carries this page: the minus. This section owns its unary job on a complex number, the three equivalent spellings it produces, and the boundary between minus-as-inverse and minus-as-subtraction.`,
  inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the conjugate bar is owned by [its page](!/complex-numbers/complex-conjugate#notation), the modulus bars by [absolute value](!/complex-numbers/absolute-value#notation).`,
  entries: [
    {
      id: 'neg-z',
      tex: `$-z$`,
      read: `negative z; minus z`,
      means: `The unary minus as an operator: $-z$ names the number that cancels $z$, and for $z = a + bi$ it flips **both** signs — $-z = -a - bi$, per **Additive Inverse of a Complex Number** above. One mark, one point-reflection through the origin.`,
      cases: `Modulus survives, direction reverses: $|-z| = |z|$ while $\\arg(-z) = \\arg(z) + \\pi$ — **Geometric Interpretation** below; on the polar side the sign is absorbed into the [exponent](!/complex-numbers/exponential-form#notation), $-z = re^{i(\\theta + \\pi)}$.`,
      confusedWith: `The conjugate. [The bar](!/complex-numbers/complex-conjugate#notation) flips one sign, the minus flips two — reflection across the real axis versus through the origin; **Additive Inverse vs. Complex Conjugate** below draws both pictures.`,
    },
    {
      id: 'neg-spellings',
      tex: `$-(a + bi)$`,
      read: `minus, quantity a plus b i`,
      means: `Three equivalent spellings, one number: $-z$, $-(a + bi)$, $-a - bi$. Compact for abstract work, parenthesized before distributing, fully distributed when the components matter — context picks the form.`,
      cases: `Nesting demands parentheses: the inverse of $-3 + 2i$ is $-(-3 + 2i) = 3 - 2i$, and a bare $--3 + 2i$ is malformed — double negation must be scoped.`,
      confusedWith: `Half-distribution. $-(a + bi) = -a + bi$ is the standard slip — the minus must reach the $bi$ term too; **Common Mistakes** below collects the variants.`,
    },
    {
      id: 'minus-two-jobs',
      tex: `$z - w$`,
      read: `z minus w`,
      means: `The glyph's second job: between two numbers it subtracts, and the jobs meet in the definition $z - w = z + (-w)$ — **Connection to Subtraction** below. Same stroke, different arity.`,
      cases: `Unary binds to one operand ($-w$, $-3i$); binary sits between two ($z - w$). Calculators give them separate keys and programming languages parse them by position — mathematics never marks the difference visually.`,
      confusedWith: `A sign attached to $w$. In $z - w$ the minus belongs to the operation, not the number; rewriting as $z + (-w)$ moves it onto the number explicitly — which is exactly what makes the identity useful.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},
obj4: {
  title: `Geometric Interpretation`,
  content: `In the [complex plane](!/complex-numbers/geometric-representation), a complex number $z = a + bi$ corresponds to the point $(a, b)$. Its additive inverse $-z = -a - bi$ corresponds to the point $(-a, -b)$. The relationship between these two points reveals a clean geometric picture.

@academic[fact,id:additive-inverse-reflects-through-origin:The additive inverse is a reflection through the origin
Changing the sign of a complex number looks like an algebraic step only. In the plane it is a half turn: $-z$ lies on the other side of the origin, at the same distance as $z$.
---
builton: Additive inverse | /complex-numbers/definitions#additive_inverse
builton: Complex plane | /complex-numbers/definitions#complex_plane
summary: $-z$ is the reflection of $z$ through the origin.
===
Not across the real axis, not across the imaginary axis, but through the origin itself — the single point where both axes intersect. If $z$ lies in the first quadrant, $-z$ lies in the third. If $z$ lies in the second quadrant, $-z$ lies in the fourth. The origin sits exactly midway between any number and its additive inverse.]@

The [modulus](!/complex-numbers/absolute-value) remains unchanged under this reflection:

@academic[formula_callout:Geometric Interpretation
$$|-z| = |z|$$]@

Both $z$ and $-z$ lie at the same distance from the origin. They occupy opposite ends of a diameter of the circle centered at the origin with radius $|z|$.

@academic[pitfall,aside:true,width:35%:Pulling the minus out of the modulus
Writing $|-z| = -|z|$ for $z = 3 + 4i$ gives $|-3 - 4i| = -5$, a negative distance. The modulus ignores the signs: $|-3 - 4i| = \\sqrt{9 + 16} = 5$.
[Read more](!#pitfall-pulling-the-minus-out-of-the-modulus)]@

The modulus is computed from the squares $a^2$ and $b^2$, and squaring erases the sign of each part. Negating $z$ changes both signs at once, yet the two squares under the root, and with them the distance from the origin, stay exactly as they were.

The [argument](!/complex-numbers/trigonometric-form) shifts by exactly $\\pi$ radians:

@academic[formula_callout:Argument of Negative
$$\\arg(-z) = \\arg(z) + \\pi$$
/complex-numbers/formulas#argument_of_negative]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

If $z$ points in direction $\\theta$, then $-z$ points in direction $\\theta + \\pi$ — the exact opposite direction. A rotation of $180°$ about the origin carries $z$ to $-z$.

This geometric understanding unifies the algebraic definition. Negating both coordinates, preserving distance, reversing direction, and reflecting through the origin are all descriptions of the same transformation.`,
  before: ``,
  after: ``,
  link: '',
},
obj5: {
  title: `Properties of Additive Inverse`,
  content: `The additive inverse interacts predictably with other operations on complex numbers. These properties follow from the definitions and mirror the corresponding rules for real numbers.

Double negation returns the original number:

@academic[formula_callout:Properties of Additive Inverse
$$-(-z) = z$$]@

Taking the additive inverse twice leaves $z$ unchanged. Reflecting through the origin twice brings you back to where you started.

Negation distributes over addition:

@academic[formula_callout:Properties of Additive Inverse
$$-(z_1 + z_2) = -z_1 - z_2$$]@

The inverse of a sum equals the sum of the inverses. This property underlies the familiar rule for expanding expressions like $-(3 + 2i + 4 - i)$.

Negation and [conjugation](!/complex-numbers/complex-conjugate) commute:

@academic[formula_callout:Properties of Additive Inverse
$$-\\overline{z} = \\overline{-z}$$]@

It does not matter whether you conjugate first and then negate, or negate first and then conjugate.

@academic[example:Example
For $z = 3 + 2i$, we have $\\overline{z} = 3 - 2i$ and $-\\overline{z} = -3 + 2i$. Alternatively, $-z = -3 - 2i$ and $\\overline{-z} = -3 + 2i$. Both paths arrive at the same destination.]@

The [modulus](!/complex-numbers/absolute-value) is unchanged:

@academic[formula_callout:Properties of Additive Inverse
$$|-z| = |z|$$]@

Distance from the origin depends only on position, not direction.

The [argument](!/complex-numbers/trigonometric-form) shifts by $\\pi$:

@academic[formula_callout:Argument of Negative
$$\\arg(-z) = \\arg(z) + \\pi$$
/complex-numbers/formulas#argument_of_negative]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Direction reverses completely, adding half a full rotation.`,
  before: ``,
  after: ``,
  link: '',
},

obj6: {
  title: `Additive Inverse vs. Complex Conjugate`,
  content: `Students frequently confuse the additive inverse with the [complex conjugate](!/complex-numbers/complex-conjugate). Both operations involve changing signs, but they change different signs and produce different geometric effects.

The conjugate of $z = a + bi$ is $\\overline{z} = a - bi$. Only the imaginary part changes sign. The real part remains untouched.

The additive inverse of $z = a + bi$ is $-z = -a - bi$. Both parts change sign. Nothing remains untouched.

Consider $z = 3 + 2i$. The conjugate is $\\overline{z} = 3 - 2i$ — same real part, opposite imaginary part. The additive inverse is $-z = -3 - 2i$ — both parts negated. These are different numbers occupying different locations in the complex plane.

Geometrically, conjugation reflects across the real axis. A point above the axis moves to the corresponding point below, and vice versa. The horizontal position stays fixed. Additive inversion reflects through the origin. A point moves to the diametrically opposite position, with both coordinates reversed.

For $z = 4 + 3i$: the conjugate $\\overline{z} = 4 - 3i$ lies directly below $z$, reflected across the horizontal axis. The additive inverse $-z = -4 - 3i$ lies diagonally opposite, reflected through the origin.

When are they equal? Only for pure imaginary numbers (zero included). If $z = bi$, then $\\overline{z} = -bi$ and $-z = -bi$. Both operations produce the same result. For any number with a nonzero real part, conjugate and additive inverse differ.

The most common mistake is writing $-(3 + 2i) = -3 + 2i$, negating only the real part. This produces the negation of the conjugate, not the additive inverse. The correct result is $-(3 + 2i) = -3 - 2i$, with both signs flipped.`,
  before: ``,
  after: ``,
  link: '',
},


obj7: {
  title: `The Zero Case`,
  content: `The complex number zero occupies a unique position in the additive structure. It is the only complex number that equals its own additive inverse.

For $z = 0 = 0 + 0i$, the additive inverse is:

@academic[formula_callout:The Zero Case
$$-0 = -0 - 0i = 0 + 0i = 0$$]@


Negating zero returns zero. The equation $0 + 0 = 0$ confirms the defining property: zero added to its inverse yields zero.

No other complex number shares this property. For any $z \\neq 0$, the additive inverse $-z$ differs from $z$. If $z = a + bi$ with at least one of $a$ or $b$ nonzero, then $-z = -a - bi$ cannot equal $z$ because either $-a \\neq a$ or $-b \\neq b$ (or both).

Zero also serves as the additive identity — the unique complex number satisfying $z + 0 = z$ for every $z$. These two roles are connected. The additive identity must be its own inverse: if $0 + 0 = 0$ follows from the identity property, and $0 + (-0) = 0$ follows from the inverse property, then $0 = -0$.

Geometrically, zero sits at the origin of the complex plane. Reflection through the origin maps the origin to itself. Every other point moves to a different location; the origin alone stays fixed.

@academic[punchline:Zero is the only complex number that is its own opposite, the one point a half turn about the origin leaves in place.]@`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Connection to Subtraction`,
  content: `Subtraction of complex numbers is not a separate operation but rather addition in disguise. To subtract one complex number from another, add the additive inverse:

@academic[formula_callout:Connection to Subtraction
$$z_1 - z_2 = z_1 + (-z_2)$$]@

This definition reduces subtraction to addition, which is already well understood. All properties of subtraction follow from properties of addition combined with properties of the additive inverse.

Consider $(5 + 3i) - (2 + 7i)$. The additive inverse of $2 + 7i$ is $-2 - 7i$. Adding:

@academic[formula_callout:Connection to Subtraction
$$(5 + 3i) + (-2 - 7i) = (5 + (-2)) + (3 + (-7))i = 3 - 4i$$]@

@academic[pitfall,aside:true,width:35%:Dropping a sign in subtraction
Changing only the real sign of the subtracted number gives $(5 + 3i) - (2 + 7i) = 5 + 3i - 2 + 7i = 3 + 10i$. The inverse $-2 - 7i$ changes both signs, so the difference is $3 - 4i$.
[Read more](!#10)]@

This matches the component-wise subtraction rule: subtract real parts and subtract imaginary parts. The rule works precisely because subtraction means adding the inverse, and the inverse negates both components.

The connection explains why subtraction inherits certain behaviors. Subtraction is not commutative: $z_1 - z_2 \\neq z_2 - z_1$ in general, because $z_1 + (-z_2) \\neq z_2 + (-z_1)$ unless $z_1 = z_2$. Subtraction is not associative in the usual sense, but the expression $z_1 - z_2 - z_3$ is unambiguous when read left to right as $(z_1 - z_2) - z_3 = z_1 + (-z_2) + (-z_3)$.

For detailed coverage of subtraction and other arithmetic, see [operations](!/complex-numbers/operations).

@academic[punchline:Subtraction is never a new operation: subtracting a number means adding its opposite, and every rule for differences follows from that.]@`,
  before: ``,
  after: ``,
  link: '',
},


obj9: {
  title: `Uniqueness`,
  content: ``,
  contentAfterRule1: `

Not zero inverses, not two inverses — precisely one.

The existence is clear: for any $z = a + bi$, the number $-z = -a - bi$ satisfies the defining property $z + (-z) = 0$. An additive inverse always exists.

Uniqueness requires a short argument. Suppose $w_1$ and $w_2$ are both additive inverses of $z$, meaning $z + w_1 = 0$ and $z + w_2 = 0$. Then:

@academic[formula_callout:Uniqueness
$$w_1 = w_1 + 0 = w_1 + (z + w_2) = (w_1 + z) + w_2 = 0 + w_2 = w_2$$]@

The two supposed inverses must be the same. No complex number admits two different additive inverses.`,
  afterProof: `This uniqueness is not an accident but a consequence of the [field axioms](!/complex-numbers/properties) that govern complex arithmetic. In any field, additive inverses are unique. The argument above uses only associativity of addition and the properties of zero as the additive identity — both guaranteed by the field structure.

Uniqueness justifies the notation $-z$. If multiple inverses existed, writing $-z$ would be ambiguous — which inverse do we mean? Because exactly one inverse exists, the notation refers unambiguously to that single number.`,
  before: ``,
  after: ``,
  link: '',
},



formulaSummary: {
  title: `Formula Summary`,
  content: `This summary collects the formulas for the additive inverse of a complex number in three families, shown one at a time with the buttons above the cards. Each card gives a formula with a line on what it says and a link to the section that explains it.

The first family defines the negative, which flips the sign of both parts and adds to the number to give zero. The second places it in the plane, at the same distance from the origin and half a turn round. The last gathers the rules: a double negative, the negative of a sum, the swap with the conjugate, and subtraction as adding the negative.`,
  before: ``,
  after: `Every formula here comes from flipping both signs. When a result looks doubtful, check it against the picture: the negative sits exactly opposite the number, through the origin and at the same distance, while the conjugate flips only the imaginary part.`,
  link: '',
},
obj10: {
  title: `Common Mistakes`,
  content: `Several errors appear repeatedly when students work with additive inverses of complex numbers. Recognizing these patterns helps avoid them.

The most frequent mistake is negating only the real part. Given $z = 3 + 2i$, a student writes $-z = -3 + 2i$ instead of the correct $-z = -3 - 2i$. This error produces the negative of the [conjugate](!/complex-numbers/complex-conjugate), not the additive inverse. Both components must change sign.

The reverse error also occurs: negating only the imaginary part. Writing $-z = 3 - 2i$ instead of $-z = -3 - 2i$ produces the conjugate, not the additive inverse. Again, both components must change sign.

Confusion between $-z$ and $\\overline{z}$ underlies both mistakes. The conjugate flips one sign; the additive inverse flips both. Keeping this distinction clear prevents the errors.

Sign mistakes compound in subtraction. Computing $(5 + 2i) - (3 - 4i)$ requires the additive inverse of $3 - 4i$, which is $-3 + 4i$. The full calculation:

@academic[formula_callout:Common Mistakes
$$(5 + 2i) + (-3 + 4i) = 2 + 6i$$]@

A common error is writing $(5 + 2i) - (3 - 4i) = 5 + 2i - 3 - 4i = 2 - 2i$, forgetting that subtracting $-4i$ means adding $+4i$. Distributing the negative sign completely — to both the real and imaginary parts of the subtracted number — eliminates this mistake.

When in doubt, write out the additive inverse explicitly before combining terms. Converting $z_1 - z_2$ to $z_1 + (-z_2)$ and computing $-z_2$ as a separate step reduces errors.`,
  before: ``,
  after: `Both slips forget what $-z$ is: the number that adds to $z$ to give $0$. It flips the sign of both parts, whatever those signs are, and it lies at the same distance from the origin, so $|-z| = |z|$. Adding the answer to $z$, and remembering that a modulus is never negative, catches both.`,
  link: '',
},


    obj11:{
      title:`Summary: Side-by-Side Examples of −z and z̄`,
      content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
      content:`The additive inverse and the [conjugate](!/complex-numbers/complex-conjugate) both negate signs, but they negate different signs and produce different points on the [complex plane](!/complex-numbers/geometric-representation). The table below presents both operations side by side for a representative selection of complex numbers, highlighting when −z and z̄ coincide and when they diverge.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    obj15:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
  
    faq: {
      title: `Additive Inverse FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: "The Number That Cancels Through Addition",
  content: `Every complex number has a counterpart that, when added to it, produces zero. This counterpart is called the additive inverse. The concept extends directly from real numbers, where $5$ and $-5$ cancel each other, to complex numbers, where both the real and imaginary parts must be negated. Understanding the additive inverse clarifies the nature of subtraction and reveals a fundamental symmetry in the [complex plane](!/complex-numbers/geometric-representation).`
}

// FAQ pass 2026-10-31: cut the inverse-versus-conjugate question (h2
// "Additive Inverse vs. Complex Conjugate") and the subtraction question (h2
// "Connection to Subtraction"); keys renumbered. Kept the modulus and
// commuting questions (modulus answer: "needs" reducing became "may need",
// since the shifted argument is often already in range). Added negative zero
// (IEEE fact box in The Zero Case), inverses with positive parts (pitfall
// box in section 2) and the two jobs of the minus sign (notation card).
const faqQuestions = {
  obj1: {
    question: "Does negating a complex number change its modulus?",
    answer: "No. Rotating a point half a turn about the origin leaves its distance from the origin untouched, so a number and its negative always lie on the same circle. What does change is the argument, which shifts by half a turn and may then need reducing back into the principal range.",
    sectionId: "5"
  },
  obj2: {
    question: "Do negation and conjugation commute?",
    answer: "Yes. Negating then conjugating gives the same result as conjugating then negating, because the two operations act on different components independently. One flips both signs, the other flips only the imaginary sign, and applying them in either order flips the real part once and the imaginary part twice.",
    sectionId: "5"
  },
  obj3: {
    question: "Is negative zero different from zero?",
    answer: "Not as a number: $-0 = -0 - 0i = 0$, and zero is the only complex number that is its own additive inverse. Computers are the exception. The IEEE 754 floating-point standard stores $-0$ apart from $0$; the two compare equal, but the sign is kept. William Kahan designed it so that complex functions can tell which side of a cut a value came from: in Python the square root of $-4 + 0i$ is $2i$, but that of $-4 - 0i$ is $-2i$.",
    sectionId: "7"
  },
  obj4: {
    question: "Does the additive inverse always have negative parts?",
    answer: "No. The minus in $-z$ changes the sign of each part, whatever that sign was, so for $z = -2 - 5i$ the inverse is $-z = 2 + 5i$, with both parts positive. Reading $-z$ as the number whose parts are both negative would leave $-2 - 5i$ unchanged, and $z + z = -4 - 10i$ is not $0$. Adding the answer to $z$ is the quick check: the sum must be exactly $0$.",
    sectionId: "2"
  },
  obj5: {
    question: "Is the minus in $-z$ the same as the minus in $z - w$?",
    answer: "It is the same stroke doing two jobs. In $-z$ it acts on one number and gives its additive inverse; in $z - w$ it sits between two numbers and subtracts. The two jobs meet in the definition $z - w = z + (-w)$, which moves the minus onto $w$. Calculators give the two separate keys, and programming languages tell them apart by position.",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Additive Inverse of Complex Numbers",
    "description": "Learn the additive inverse of complex numbers: definition -z = -a - bi, geometric meaning as reflection through origin, properties, comparison with conjugate, connection to subtraction, and common mistakes.",
    "url": "https://www.learnmathclass.com/complex-numbers/additive-inverse",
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
      "name": "Additive Inverse of Complex Numbers"
    },
    "teaches": [
      "Definition of additive inverse: -z = -a - bi",
      "Geometric interpretation as reflection through origin",
      "Properties: double negation, distribution, modulus preservation",
      "Difference between additive inverse and conjugate",
      "Connection between subtraction and additive inverse",
      "Uniqueness of additive inverse",
      "Common mistakes when negating complex numbers",
      "Side-by-side reference of −z and z̄ across categories, showing when they coincide"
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
        "name": "Complex Numbers",
        "item": "https://www.learnmathclass.com/complex-numbers"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Additive Inverse",
        "item": "https://www.learnmathclass.com/complex-numbers/additive-inverse"
      }
    ]
  }

}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const cpNegation = {
    kind: 'negation', idPrefix: 'cp-neg', z: { re: 3, im: 2 },
    svgTitle: 'z = 3 + 2i and -z = -3 - 2i, a half turn apart about 0',
  };

  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    negation: demoUnitFrame({
      svg: complexAddSubDiagrams.sub,
      caption: '&#8722;z&#8322; is z&#8322; turned through 180&#176;',
      text: 'The additive inverse &#8722;z&#8322; is the arrow z&#8322; reversed: same length, opposite direction, the point reflected through the origin. Subtracting z&#8322; is then adding this reversed arrow, which is the diagonal z&#8321; &#8722; z&#8322; drawn in the picture. Flip the sign of any number and watch it pass through the origin on the',
      href: '/complex-numbers/visual-tools/addition-subtraction',
      linkText: 'complex addition and subtraction tool',
    }),
    vsConj: demoUnitFrame({
      svg: conjugateModulusDiagrams.start,
      caption: 'z&#772; reflects in the real axis; &#8722;z would reflect through the origin',
      text: 'The conjugate shown here changes only the sign of the imaginary part, so z and z&#772; are mirror images across the real axis. The additive inverse changes both signs and lands diagonally opposite, in the quadrant the conjugate never visits. Compare the two by hand on the',
      href: '/complex-numbers/visual-tools/complex-conjugate',
      linkText: 'conjugate and modulus tool',
    }),
    halfTurn: demoUnitFrame({
      svg: renderComplexPoints(cpNegation),
      caption: 'z and −z through the origin',
      text: 'Negating both coordinates of z = 3 + 2i gives &#8722;z = &#8722;3 &#8722; 2i, the point directly opposite through 0. The two sit at the ends of one diameter of the circle of radius |z| = &#8730;13, so |&#8722;z| = |z|, and the origin is their midpoint. The curved arrow is the half turn about 0 that carries z to &#8722;z: the argument grows by exactly 180&#176;.',
    }),
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'making-both-parts-negative', name: `Making both parts negative`, errorAt: 1,
        what: `The minus in $-z$ is read as an instruction to make both parts negative, rather than to change the sign of each part. A number whose parts are already negative is then left as it is, and a number with one negative part gets only its other part changed.`,
        wrong: [`For $z = -2 - 5i$,`, `Both parts are already negative, so $-z = -2 - 5i$.`],
        right: [`For $z = -2 - 5i$,`, `$-z = -(-2) - (-5)i = 2 + 5i$, and $(-2 - 5i) + (2 + 5i) = 0$.`],
        why: `The formula $-z = -a - bi$ shows two minus signs, which suggests that the inverse always has negative parts. The minus signs act on $a$ and $b$, and when these are negative, the parts of $-z$ come out positive.`,
        check: `Add the result to $z$. With the wrong answer, $(-2 - 5i) + (-2 - 5i) = -4 - 10i$, not $0$.` },
      { id: 'pulling-the-minus-out-of-the-modulus', name: `Pulling the minus out of the modulus`, errorAt: 1,
        what: `The minus sign of $-z$ is carried outside the modulus bars, so $|-z|$ is written as $-|z|$. The result is a negative number, which cannot be a distance.`,
        wrong: [`For $z = 3 + 4i$,`, `$|-z| = -|z| = -\\sqrt{9 + 16} = -5$.`],
        right: [`For $z = 3 + 4i$,`, `$-z = -3 - 4i$, so $|-z| = \\sqrt{(-3)^2 + (-4)^2} = \\sqrt{9 + 16} = 5 = |z|$.`],
        why: `In ordinary algebra a factor of $-1$ is often moved to the front of an expression, and the same move is tried on the modulus. The modulus of a product is the product of the moduli, so $|-z| = |-1| \\cdot |z| = |z|$, because $|-1| = 1$, not $-1$.`,
        check: `A modulus is never negative, so any negative value for $|-z|$ is wrong at once.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'definition', name: 'Definition', sub: 'What the negative of a complex number is.', pairs: [
        [{ formula: '$-z = -a - bi$', text: 'For $z = a + bi$, both the real and the imaginary part change sign, as [the additive inverse of a complex number](!#2) defines it.' },
         { formula: '$z + (-z) = 0$', text: 'A number plus its negative gives zero, the property that makes it the inverse, from [the same section](!#2).' }],
      ] },
      { id: 'plane', name: 'In the plane', sub: 'Where the negative sits compared with the number.', pairs: [
        [{ formula: '$|-z| = |z|$', text: 'The negative lies at the same distance from the origin, as [the geometric interpretation](!#4) shows.' },
         { formula: '$\\arg(-z) = \\arg(z) + \\pi$', text: 'Its angle is half a turn more, so $-z$ is $z$ reflected through the origin ([geometric interpretation](!#4)).' }],
      ] },
      { id: 'rules', name: 'Rules', sub: 'How the negative combines with other operations.', pairs: [
        [{ formula: '$-(-z) = z$', text: 'Taking the negative twice gives the number back, from [properties of additive inverse](!#5).' },
         { formula: '$-(z_1 + z_2) = -z_1 - z_2$', text: 'The negative of a sum is the sum of the negatives, as [the properties](!#5) show.' }],
        [{ formula: '$-\\overline{z} = \\overline{-z}$', text: 'Negating and taking the conjugate give the same result in either order, from [properties of additive inverse](!#5).' },
         { formula: '$z_1 - z_2 = z_1 + (-z_2)$', text: 'Subtracting a number means adding its negative, as [connection to subtraction](!#8) shows.' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the additive inverse is unique" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'If $z + w_1 = 0$ and $z + w_2 = 0$, then $w_1 = w_2$' },
    steps: [
      { math: '$w_1 = w_1 + 0$', tag: 'identity', why: 'Zero is the additive identity' },
      { math: '$= w_1 + (z + w_2)$', tag: 'substitute', why: 'Since $z + w_2 = 0$' },
      { math: '$= (w_1 + z) + w_2$', tag: 'key step', key: true, why: 'Associativity of addition' },
      { math: '$= 0 + w_2$', tag: 'substitute', why: 'Since $w_1$ is an additive inverse of $z$' },
      { math: '$= w_2$', tag: 'identity', why: 'Zero is the additive identity' },
    ],
    conclusion: { text: '$w_1 = w_2$', say: 'The two supposed inverses must be the same.' },
  };

  return {
  props:{
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    obj6Table,
    obj10Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Additive Inverse: Negation of Complex Numbers | Learn Math Class",
      description: "Learn the additive inverse of complex numbers: definition -z = -a - bi, geometric meaning as reflection through origin, properties, comparison with conjugate, connection to subtraction, and common mistakes.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/additive-inverse",
      name: "Additive Inverse of Complex Numbers"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function AdditiveInversePage({ pageTheorems, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj5Table,
  obj6Table,
  obj10Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Undoing z = −2 − 5i needs a partner that adds to 0 — and several sign rules look like they would give it.`,
        content: [
          `For a real number the answer is simply "change the sign". A complex number has two signs, one on each part, so there are several ways to change them. Here are four rules that all sound reasonable.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Adding each partner to −2 − 5i: only one sum is 0.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `Real parts add to real parts and imaginary parts to imaginary parts, so both must cancel on their own.`,
        content: [
          `Flipping only the imaginary sign cancels the $-5i$ but doubles the $-2$. Flipping only the real sign does the opposite. "Make both parts negative" sounds like flipping both, but $-2 - 5i$ is already negative in both parts, so it is left unchanged and the sum simply doubles.`,
          `@academic[pitfall,aside:true,width:35%:Making both parts negative
Reading $-z$ as the number whose two parts are negative leaves $z = -2 - 5i$ unchanged, and $z + z = -4 - 10i \\neq 0$. Flipping each sign gives $-z = 2 + 5i$.
[Read more](!#pitfall-making-both-parts-negative)]@`,
          `The real components cancel and the imaginary components cancel, leaving zero.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: replace each part by its own opposite.`,
        content: [
          `Think of $-2 - 5i$ as a walk: 2 steps west and 5 steps south. To get back to the start you walk 2 east and 5 north — every leg reversed, not just one, and not "both legs southward".`,
          `Both the real part and the imaginary part are negated. The defining property remains unchanged:`,
          `@academic[formula_callout:Additive Inverse of a Complex Number
$$z + (-z) = 0$$]@`,
          `Verification is straightforward. Adding $z = a + bi$ to $-z = -a - bi$ gives:`,
          `@academic[formula_callout:Additive Inverse of a Complex Number
$$(a + bi) + (-a - bi) = (a + (-a)) + (b + (-b))i = 0 + 0i = 0$$]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [additive inverse](!/complex-numbers/definitions#additive_inverse) of a complex number $z$, written $-z$, is the complex number that adds to $z$ to give $0$.`,
        formula: [
          `The additive inverse of a complex number follows the same principle as real numbers: find the number that sums to zero. For a complex number $z = a + bi$, the additive inverse is:`,
          `@academic[formula_callout:Additive Inverse
$$-z = -a - bi \\quad \\text{for} \\;\\; z = a + bi$$
/complex-numbers/formulas#additive_inverse]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
        ],
        footer: `So the additive inverse of $-2 - 5i$ is $2 + 5i$.`,
      },
      {
        id: 'kind',
        lead: `−z is a complex number again: for a real number it is the familiar −a from the section above.`,
        content: [
          `Consider $z = 3 + 2i$. The additive inverse is $-z = -3 - 2i$. Adding them: $(3 + 2i) + (-3 - 2i) = 0$. For $z = -4 + 5i$, the inverse is $-z = 4 - 5i$. The signs of both components flip. For $z = -1 - 7i$, the inverse is $-z = 1 + 7i$. A number in the third quadrant has its inverse in the first quadrant, and vice versa.`,
          `The pattern is consistent: whatever signs the real and imaginary parts carry, the additive inverse reverses both.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected rule that flips only the imaginary sign is not useless: it is the complex conjugate.`,
        content: `$-2 + 5i$ does not undo $-2 - 5i$, but it is its [complex conjugate](!/complex-numbers/complex-conjugate), with uses of its own — sums and products with it come out real. The two operations are easy to mix up; the section [additive inverse vs. complex conjugate](!/complex-numbers/additive-inverse#6) sets them side by side.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the picture of $-z$ as a half turn about the origin, the properties, the comparison with the conjugate, the zero case, subtraction and uniqueness.`,
      },
    ],
  }

  const genericSections=[
     {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
          sectionsContent.obj0.after,
        ]
    },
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
        ]
    },
    {
        id:'3',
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
            sheet={complexNotationSheet}
            current={'/complex-numbers/additive-inverse'}
          />,
                  <div key={'unit-negation'} dangerouslySetInnerHTML={{ __html: demoUnits.negation }} />,
          `Reflection through the origin is the geometric meaning of a change of sign in both parts.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-halfTurn'} dangerouslySetInnerHTML={{ __html: demoUnits.halfTurn }} />,
          `Compare the conjugate: it reflects z across the real axis instead, so it keeps the real part and flips only the sign of the imaginary part.`,
          <DiagramFrame
            key={'four-sides-additive-inverse-four-descriptions'}
            id="additive-inverse-four-descriptions"
            title="Geometric Interpretation"
            source="/complex-numbers/additive-inverse"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_additiveInverseViews} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-additive-inverse-properties-additive-inverse-matrix'}
            id="additive-inverse-properties-additive-inverse-matrix"
            title="Properties of Additive Inverse"
            source="/complex-numbers/additive-inverse"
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
            key={'concept-compare-negative-vs-conjugate'}
            id="additive-inverse-vs-conjugate"
            title="Additive Inverse and Conjugate Compared"
            source="/complex-numbers/additive-inverse"
            related={false}
          >
            <ConceptCompare data={negativeVsConjugate} variant="table" theme={negativeVsConjugateTheme} />
          </DiagramFrame>,
          `The picture below draws the conjugate's reflection on one point of the plane.`,
                  <div key={'unit-vsConj'} dangerouslySetInnerHTML={{ __html: demoUnits.vsConj }} />,
          `Two sign changes versus one: that is the whole difference between the two operations.`,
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
          <Theorem key={'thm-additive-inverse-unique'} id="additive-inverse-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-complex-additive-inverse-uniqueness-proof'}
            id="complex-additive-inverse-uniqueness-proof"
            title="Proving the additive inverse is unique"
            source="/complex-numbers/additive-inverse"
            related={false}
            before={"The uniqueness chain above, split at each equals sign, with the rule used at every step."}
            after={"The gold line is associativity: regrouping $w_1 + (z + w_2)$ as $(w_1 + z) + w_2$ is what lets the two inverses meet."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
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
            id="additive-inverse-formula-summary"
            title="Additive inverse formulas"
            source="/complex-numbers/additive-inverse"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-additive-inverse-common-mistakes-matrix'}
            id="additive-inverse-common-mistakes-matrix"
            title="Common Mistakes"
            source="/complex-numbers/additive-inverse"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="additive-inverse-pitfalls"
            title="Common pitfalls with the additive inverse"
            source="/complex-numbers/additive-inverse"
            after={sectionsContent.obj10.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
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
            key={'feature-matrix-additive-inverse-summary-side-side-matrix'}
            id="additive-inverse-summary-side-side-matrix"
            title="Summary: Side-by-Side Examples of −z and z̄"
            source="/complex-numbers/additive-inverse"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
        title:sectionsContent.faq.title,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Additive Inverse of a Complex Number</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   />
   <LessonLinks url="/complex-numbers/additive-inverse" />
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
    <KeyTermsCard
           id="0"
           title={sectionsContent.obj0.title}
           content={sectionsContent.obj0.content}
           after={sectionsContent.obj0.after}
           variant="light"
         />
   <br/>
   <Sections sections={genericSections.slice(1)}
   
   
   />
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}