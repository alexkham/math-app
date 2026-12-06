// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//  const keyWords = [
//   "complex number operations",
//   "add complex numbers",
//   "subtract complex numbers",
//   "multiply complex numbers",
//   "divide complex numbers",
//   "complex number addition",
//   "complex number multiplication",
//   "complex number division",
//   "FOIL method complex numbers",
//   "complex conjugate division",
//   "multiplicative inverse complex number",
//   "i squared equals negative one",
//   "complex arithmetic",
//   "complex number calculator",
//   "how to divide complex numbers"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj3 — process: multiplication step-by-step
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
//       <th style="${tableHeaders.aggregation}">Action</th>
//       <th style="${tableHeaders.aggregation}">Worked example: (2 + 3i)(4 − i)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Expand using distributivity (FOIL)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8 − 2i + 12i − 3i²</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Substitute i² = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8 − 2i + 12i + 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #34495e;">Combine real and imaginary terms</td>
//       <td style="padding: 12px 15px; color: #34495e;">11 + 10i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj4 — process: division step-by-step
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
//       <th style="${tableHeaders.aggregation}">Action</th>
//       <th style="${tableHeaders.aggregation}">Worked example: (3 + 2i) / (1 − 4i)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Identify the conjugate of the denominator</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 + 4i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Multiply numerator and denominator by that conjugate</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i)(1 + 4i) / [(1 − 4i)(1 + 4i)]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Simplify the denominator using z · z̄ = |z|²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i)(1 + 4i) / 17</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Expand and simplify the numerator</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−5 + 14i) / 17</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; color: #34495e;">Write in standard form a + bi</td>
//       <td style="padding: 12px 15px; color: #34495e;">−5⁄17 + (14⁄17)i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — aggregation: common pitfalls (pitfall × wrong × correct × why)
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Pitfall</th>
//       <th style="${tableHeaders.aggregation}">Wrong</th>
//       <th style="${tableHeaders.aggregation}">Correct</th>
//       <th style="${tableHeaders.aggregation}">Why</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting i² = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2i)(3i) = 6i² = 6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2i)(3i) = 6i² = −6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every i² must be replaced with −1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign error in subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5 + 3i) − (2 − 4i) = 3 − i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5 + 3i) − (2 − 4i) = 3 + 7i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute the minus across both real and imaginary parts</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leaving a complex denominator</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) ⁄ (1 + i) as final answer</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply by conjugate → 5⁄2 − (1⁄2)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard form a + bi requires a real denominator</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing conjugate with negative</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 3 + 2i is −3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 3 + 2i is 3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugation flips the imaginary sign only; negation flips both</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Dividing by zero</td>
//       <td style="padding: 12px 15px; color: #34495e;">z ⁄ 0 treated as some value</td>
//       <td style="padding: 12px 15px; color: #34495e;">z ⁄ 0 is undefined</td>
//       <td style="padding: 12px 15px; color: #34495e;">0 has no multiplicative inverse in ℂ (or ℝ)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — summary capstone: four operations side by side
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">General formula</th>
//       <th style="${tableHeaders.summary}">Key technique</th>
//       <th style="${tableHeaders.summary}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi) + (c + di) = (a + c) + (b + d)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine like terms component-wise</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) + (1 − 5i) = 4 − 3i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi) − (c + di) = (a − c) + (b − d)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute the minus, then combine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(7 + 4i) − (2 + 6i) = 5 − 2i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi)(c + di) = (ac − bd) + (ad + bc)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">FOIL, then apply i² = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2 + 3i)(4 − i) = 11 + 10i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
//       <td style="padding: 12px 15px; color: #34495e;">(a + bi) ⁄ (c + di) = [(a + bi)(c − di)] ⁄ (c² + d²)</td>
//       <td style="padding: 12px 15px; color: #34495e;">multiply num and denom by conjugate of denom</td>
//       <td style="padding: 12px 15px; color: #34495e;">(3 + 2i) ⁄ (1 − 4i) = −5⁄17 + (14⁄17)i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj8 added) ----------


// // formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj1, obj2, obj3, obj4)
// const sectionsContent={
// obj0: {
//   title: `Key Terms`,
//   content: `
// - [Complex Number](!/complex-numbers/definitions#complex_number) — the objects being operated on
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the form used for addition and subtraction
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — essential for division
// - [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — the reciprocal enabling division`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Addition of Complex Numbers`,
//   before: ``,
//   content: `Adding complex numbers works exactly as intuition suggests: combine like terms. Real parts add to real parts, imaginary parts add to imaginary parts, and the two sums form the new complex number.

// The formula states the rule precisely. For $z_1 = a + bi$ and $z_2 = c + di$:

// @academic[formula_callout:Addition
// $$(a + bi) + (c + di) = (a + c) + (b + d)i$$
// /complex-numbers/formulas#addition]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The operation treats the real and imaginary components independently. No interaction occurs between them during addition — the real sum $a + c$ ignores the imaginary values, and the imaginary sum $b + d$ ignores the real values.

// Example: Add $3 + 2i$ and $1 - 5i$.

// $$(3 + 2i) + (1 - 5i) = (3 + 1) + (2 + (-5))i = 4 + (-3)i = 4 - 3i$$

// The real parts $3$ and $1$ sum to $4$. The imaginary parts $2$ and $-5$ sum to $-3$. The result is $4 - 3i$.

// On the [complex plane](!/complex-numbers/geometric-representation), addition corresponds to vector addition. Place the two complex numbers as arrows from the origin. Position the second arrow so its tail sits at the head of the first. The sum extends from the origin to the final head — the familiar parallelogram or tip-to-tail rule from physics and geometry. This geometric interpretation makes addition visual and connects complex arithmetic to vector mechanics.

// Addition is both commutative ($z_1 + z_2 = z_2 + z_1$) and associative ($(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$). Order and grouping do not affect the result.`,
//   after: ``,
//   link: '',
// },
   

//     obj2: {
//   title: `Subtraction of Complex Numbers`,
//   before: ``,
//   content: `Subtraction mirrors addition with signs reversed. Subtract real parts separately, subtract imaginary parts separately, and combine the differences into the result.

// The formula: for $z_1 = a + bi$ and $z_2 = c + di$:

// @academic[formula_callout:Subtraction
// $$(a + bi) - (c + di) = (a - c) + (b - d)i$$
// /complex-numbers/formulas#subtraction]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Each component undergoes its own subtraction independently.

// Example: Compute $(7 + 4i) - (2 + 6i)$.

// $$(7 + 4i) - (2 + 6i) = (7 - 2) + (4 - 6)i = 5 + (-2)i = 5 - 2i$$

// The real parts $7 - 2 = 5$. The imaginary parts $4 - 6 = -2$. The result is $5 - 2i$.

// A common error occurs when the second number has a negative imaginary part. Consider $(5 + 3i) - (2 - 4i)$. The subtraction must distribute across both terms:

// $$(5 + 3i) - (2 - 4i) = 5 + 3i - 2 + 4i = 3 + 7i$$

// Forgetting to negate the $-4i$ term — leaving it as $-4i$ instead of $+4i$ — produces the wrong answer $3 - i$. Always distribute the negative sign before combining terms.

// Geometrically, $z_1 - z_2$ represents the vector from $z_2$ to $z_1$. Its [modulus](!/complex-numbers/absolute-value) $|z_1 - z_2|$ gives the distance between the two points in the complex plane. Subtraction answers the question: how far and in what direction must one travel from $z_2$ to reach $z_1$?`,
//   after: ``,
//   link: '',
// },
  
  

//     obj3: {
//   title: `Multiplication of Complex Numbers`,
//   before: ``,
//   content: `Multiplication requires more care than addition. The distributive property expands the product into four terms, and the identity $i^2 = -1$ collapses one of those terms into the real part.

// For $z_1 = a + bi$ and $z_2 = c + di$, expand using distribution (the FOIL method):

// $$(a + bi)(c + di) = ac + adi + bci + bdi^2$$

// The term $bdi^2$ contains $i^2 = -1$, so $bdi^2 = -bd$. Collecting real and imaginary parts:

// @academic[formula_callout:Multiplication
// $$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$
// /complex-numbers/formulas#multiplication]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The real part of the product is $ac - bd$. The imaginary part is $ad + bc$. Both involve contributions from all four original values.

// Step-by-step example: Compute $(2 + 3i)(4 - i)$.

// Expand: $2 \\cdot 4 + 2 \\cdot (-i) + 3i \\cdot 4 + 3i \\cdot (-i) = 8 - 2i + 12i - 3i^2$

// Substitute $i^2 = -1$: $= 8 - 2i + 12i - 3(-1) = 8 - 2i + 12i + 3$

// Combine: $= (8 + 3) + (-2 + 12)i = 11 + 10i$

// Multiplying by a pure real number scales both components proportionally. The product $3(2 + 5i) = 6 + 15i$ stretches the number by factor $3$ without rotating it. Multiplying by $i$ rotates $90°$ counterclockwise: $i(2 + 5i) = 2i + 5i^2 = -5 + 2i$. The [trigonometric form](!/complex-numbers/trigonometric-form) reveals multiplication's full geometric meaning — moduli multiply, arguments add.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `Division of Complex Numbers`,
//   before: ``,
//   content: `Division presents a challenge absent in the other operations: a complex denominator violates the standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. The solution employs the [conjugate](!/complex-numbers/complex-conjugate) to convert the denominator to a real number.

// The technique: multiply both numerator and denominator by the conjugate of the denominator. For $z_1 = a + bi$ and $z_2 = c + di$ with $z_2 \\neq 0$:

// @academic[formula_callout:Division
// $$\\frac{a + bi}{c + di} = \\frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}$$
// /complex-numbers/formulas#division]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The denominator becomes $c^2 + d^2$, a real number, because $z \\cdot \\bar{z} = |z|^2$ for any complex $z$. The numerator requires standard complex multiplication. Once the denominator is real, divide each component of the numerator by it.

// Step-by-step example: Compute $\\frac{3 + 2i}{1 - 4i}$.

// Identify the conjugate of the denominator: $\\overline{1 - 4i} = 1 + 4i$.

// Multiply numerator and denominator:

// $$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$

// Compute the denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

// Compute the numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

// Divide: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

// The result sits in standard form with real denominator eliminated.`,
//   after: ``,
//   link: '',
// },
  
//     obj5: {
//   title: `Properties of Complex Arithmetic`,
//   before: ``,
//   content: `Complex arithmetic inherits the structural properties that govern real number operations. These properties ensure that algebraic manipulation proceeds predictably, following rules familiar from elementary mathematics.

// **Commutativity** holds for both addition and multiplication:

// $$z_1 + z_2 = z_2 + z_1 \\qquad z_1 \\cdot z_2 = z_2 \\cdot z_1$$

// Order does not matter. Adding $3 + 2i$ to $1 - 5i$ yields the same result as adding $1 - 5i$ to $3 + 2i$. The same holds for products.

// **Associativity** allows regrouping without changing results:

// $$(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3) \\qquad (z_1 \\cdot z_2) \\cdot z_3 = z_1 \\cdot (z_2 \\cdot z_3)$$

// When adding or multiplying three or more complex numbers, parentheses may be placed anywhere.

// **Distributivity** connects addition and multiplication:

// $$z_1 \\cdot (z_2 + z_3) = z_1 \\cdot z_2 + z_1 \\cdot z_3$$

// Multiplication distributes over sums, enabling expansion of products and factoring of expressions.

// **Identity elements** exist for both operations. The additive identity is $0 = 0 + 0i$, satisfying $z + 0 = z$ for every $z$. The multiplicative identity is $1 = 1 + 0i$, satisfying $z \\cdot 1 = z$ for every $z$.

// **Inverse elements** also exist. Every complex number $z$ has an additive inverse $-z$ with $z + (-z) = 0$. Every nonzero complex number has a multiplicative inverse $z^{-1}$ with $z \\cdot z^{-1} = 1$. These properties make $\\mathbb{C}$ a mathematical field.`,
//   after: ``,
//   link: '',
// },
   

//     obj6: {
//   title: `The Multiplicative Inverse`,
//   before: ``,
//   content: `Every nonzero complex number possesses a multiplicative inverse — a number that multiplies with it to produce $1$. Finding this inverse employs the same conjugate technique used for division.

// For $z = a + bi \\neq 0$, the multiplicative inverse is:

// $$z^{-1} = \\frac{1}{z} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - bi}{a^2 + b^2}$$

// The formula multiplies $1/z$ by $\\bar{z}/\\bar{z}$, converting the denominator to the real value $|z|^2 = a^2 + b^2$. The result expresses $z^{-1}$ in standard algebraic form.

// Example: Find the multiplicative inverse of $3 + 4i$.

// Compute the modulus squared: $|3 + 4i|^2 = 9 + 16 = 25$.

// Find the conjugate: $\\overline{3 + 4i} = 3 - 4i$.

// Apply the formula: $(3 + 4i)^{-1} = \\frac{3 - 4i}{25} = \\frac{3}{25} - \\frac{4}{25}i$.

// Verification: $(3 + 4i) \\cdot \\left(\\frac{3}{25} - \\frac{4}{25}i\\right) = \\frac{9}{25} - \\frac{12}{25}i + \\frac{12}{25}i - \\frac{16}{25}i^2 = \\frac{9}{25} + \\frac{16}{25} = \\frac{25}{25} = 1$.

// The inverse exists precisely when $|z|^2 \\neq 0$, which occurs exactly when $z \\neq 0$. Division by zero remains undefined in $\\mathbb{C}$ as in $\\mathbb{R}$ — the number $0$ has no multiplicative inverse.

// Geometrically, $z^{-1}$ lies on the same ray from the origin as $\\bar{z}$, but at distance $1/|z|$ rather than $|z|$. Inversion reflects across the real axis and rescales the [modulus](!/complex-numbers/absolute-value) to its reciprocal.`,
//   after: ``,
//   link: '',
// },
   

//  obj7: {
//   title: `Common Pitfalls and Tips`,
//   before: ``,
//   content: `Complex arithmetic follows clear rules, but several common errors trap students repeatedly. Recognizing these pitfalls prevents mistakes and builds computational confidence.

// **Forgetting that** $i^2 = -1$**:** The most frequent error in multiplication. After expanding $(a + bi)(c + di)$, the term $bdi^2$ must become $-bd$, not $+bd$. Every $i^2$ in any calculation converts to $-1$ without exception.

// **Sign errors in subtraction:** When subtracting $(c + di)$, both the real part $c$ and the imaginary part $di$ must be negated. The expression $(5 + 3i) - (2 - 4i)$ becomes $5 + 3i - 2 + 4i$, not $5 + 3i - 2 - 4i$. Distribute the negative sign completely before combining terms.

// **Leaving complex denominators:** Final answers in [algebraic form](!/complex-numbers/algebraic-form) require real denominators. A result like $\\frac{3 + 2i}{1 + i}$ is incomplete. Multiply by the [conjugate](!/complex-numbers/complex-conjugate) of the denominator to obtain proper form: $\\frac{(3 + 2i)(1 - i)}{(1 + i)(1 - i)} = \\frac{5 - i}{2} = \\frac{5}{2} - \\frac{1}{2}i$.

// **Division by zero:** The expression $z/0$ is undefined for any $z$. No multiplicative inverse of $0$ exists, and division by zero produces no meaningful result. Always verify denominators are nonzero before dividing.

// **Confusing conjugate and negative:** The conjugate of $3 + 2i$ is $3 - 2i$, not $-3 - 2i$. Conjugation flips only the imaginary sign; negation flips both. These operations differ and serve different purposes.

// **Tips for accuracy:** Work step by step, writing each intermediate result. Check products by verifying that the [modulus](!/complex-numbers/absolute-value) of the product equals the product of moduli: $|z_1 z_2| = |z_1||z_2|$. For division, verify that multiplying the quotient by the divisor recovers the dividend.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: The Four Operations Side by Side`,
//       content:`The four operations on complex numbers share a common pattern — combine like terms for addition and subtraction, expand and apply $i^2 = -1$ for multiplication, and convert to real-denominator form via the [conjugate](!/complex-numbers/complex-conjugate) for division. The table below collects each operation's general formula, the key technique that makes it work, and a worked example side by side for quick reference.`,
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

//   const introContent = {
//   id: "intro",
//   title: "Computing with Two-Part Numbers",
//   content: `Complex numbers combine real and imaginary components, and arithmetic must handle both parts systematically. Addition and subtraction operate component-wise, just like vector arithmetic. Multiplication requires the distributive property and the fundamental identity $i^2 = -1$. Division introduces the [conjugate](!/complex-numbers/complex-conjugate) as an essential tool for eliminating imaginary denominators. These four operations extend real arithmetic into the complex plane while preserving the algebraic structure that makes calculation predictable.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "How do you add complex numbers?",
//     answer: "To add complex numbers, combine like terms: add the real parts together and add the imaginary parts together. For z₁ = a + bi and z₂ = c + di, the sum is (a + c) + (b + d)i. The real and imaginary components are handled independently."
//   },
//   obj2: {
//     question: "How do you subtract complex numbers?",
//     answer: "To subtract complex numbers, subtract the real parts and subtract the imaginary parts separately. For z₁ = a + bi and z₂ = c + di, the difference is (a - c) + (b - d)i. Be careful to distribute the negative sign to both parts of the subtracted number."
//   },
//   obj3: {
//     question: "How do you multiply complex numbers?",
//     answer: "Multiply complex numbers using the FOIL method (distributive property), then use i² = -1 to simplify. For (a + bi)(c + di), expand to get ac + adi + bci + bdi², then substitute i² = -1 to get (ac - bd) + (ad + bc)i."
//   },
//   obj4: {
//     question: "How do you divide complex numbers?",
//     answer: "To divide complex numbers, multiply both numerator and denominator by the conjugate of the denominator. This converts the denominator to a real number since z · z̄ = |z|². Then divide each part of the numerator by this real number to get standard a + bi form."
//   },
//   obj5: {
//     question: "Why do we multiply by the conjugate when dividing complex numbers?",
//     answer: "Multiplying by the conjugate eliminates the imaginary part from the denominator. When you multiply (c + di) by its conjugate (c - di), you get c² + d², which is always a real number. This allows the result to be written in standard algebraic form."
//   },
//   obj6: {
//     question: "What is i² equal to?",
//     answer: "i² = -1 by definition. This is the fundamental property of the imaginary unit i. In any complex number calculation, whenever i² appears, it must be replaced with -1. This is the most common source of errors in complex multiplication."
//   },
//   obj7: {
//     question: "What is the multiplicative inverse of a complex number?",
//     answer: "The multiplicative inverse of z = a + bi is z⁻¹ = z̄/|z|² = (a - bi)/(a² + b²). This is the number that when multiplied by z gives 1. Every nonzero complex number has a multiplicative inverse; only zero has no inverse."
//   },
//   obj8: {
//     question: "What is the geometric meaning of complex addition?",
//     answer: "Complex addition corresponds to vector addition on the complex plane. Place two complex numbers as arrows from the origin, then position the second arrow's tail at the first arrow's head. The sum extends from the origin to the final head — the parallelogram or tip-to-tail rule."
//   },
//   obj9: {
//     question: "What does multiplying by i do geometrically?",
//     answer: "Multiplying a complex number by i rotates it 90° counterclockwise in the complex plane. For example, i(2 + 5i) = 2i + 5i² = -5 + 2i. The original point (2, 5) rotates to (-5, 2), a quarter turn around the origin."
//   },
//   obj10: {
//     question: "What are common mistakes when working with complex numbers?",
//     answer: "Common mistakes include: forgetting that i² = -1 in multiplication, not distributing the negative sign in subtraction, leaving complex numbers in the denominator, and confusing conjugate (flip imaginary sign only) with negative (flip both signs)."
//   },
//   obj11: {
//     question: "Is complex number multiplication commutative?",
//     answer: "Yes, complex multiplication is commutative: z₁ · z₂ = z₂ · z₁. It is also associative: (z₁ · z₂) · z₃ = z₁ · (z₂ · z₃). These properties, along with distributivity, make complex numbers a mathematical field."
//   },
//   obj12: {
//     question: "What is |z₁ - z₂| in the complex plane?",
//     answer: "The modulus |z₁ - z₂| represents the distance between points z₁ and z₂ in the complex plane. Subtraction z₁ - z₂ gives the vector from z₂ to z₁, and its modulus measures how far apart these two complex numbers are."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Operations on Complex Numbers",
//     "description": "Learn how to add, subtract, multiply, and divide complex numbers. Step-by-step examples, the conjugate method for division, multiplicative inverse, and common pitfalls to avoid.",
//     "url": "https://www.learnmathclass.com/complex-numbers/operations",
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
//       "name": "Complex Number Arithmetic"
//     },
//     "teaches": [
//       "Adding complex numbers by combining like terms",
//       "Subtracting complex numbers with proper sign distribution",
//       "Multiplying complex numbers using FOIL and i² = -1",
//       "Dividing complex numbers using the conjugate",
//       "Finding the multiplicative inverse of a complex number",
//       "Geometric interpretation of complex operations",
//       "Common pitfalls and how to avoid them",
//       "Side-by-side comparison of the four operations and their key techniques"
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
//         "name": "Operations",
//         "item": "https://www.learnmathclass.com/complex-numbers/operations"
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
//     obj3Table,
//     obj4Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Operations on Complex Numbers: Add, Multiply, Divide | Learn Math Class",
//       description: "Learn how to add, subtract, multiply, and divide complex numbers. Step-by-step examples, the conjugate method for division, multiplicative inverse, and common pitfalls to avoid.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/operations",
//       name: "Operations on Complex Numbers"
//     },
//   }
// }
//    }



// export default function OperationsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj4Table,
//   obj7Table,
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
//           <div
//             key={'obj4-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj4Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Complex Numbers</h1>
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
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import complexAddSubDiagrams from '@/app/components/calculators/complex-numbers/complexAddSubDiagrams'
import complexMultiplicationDiagrams from '@/app/components/calculators/complex-numbers/complexMultiplicationDiagrams'
import complexDivisionDiagrams from '@/app/components/calculators/complex-numbers/complexDivisionDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to add, subtract, multiply and divide complex numbers, both in the form a + bi and in polar form. Each operation comes with step-by-step examples, including the conjugate method for division and the multiplicative inverse, followed by the properties of complex arithmetic and the common pitfalls.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="36.0" x2="72" y2="36.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="66" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="34.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><polygon points="40,36 63.400000000000006,28.8 70.6,7.199999999999999 47.2,14.400000000000002" fill="#E6F1FB" stroke="none"/><line x1="40" y1="36" x2="63.400000000000006" y2="28.8" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round"/><line x1="40" y1="36" x2="47.2" y2="14.400000000000002" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round"/><line x1="63.400000000000006" y1="28.8" x2="70.6" y2="7.199999999999999" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="47.2" y1="14.400000000000002" x2="70.6" y2="7.199999999999999" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="40" y1="36" x2="70.6" y2="7.199999999999999" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><circle cx="70.6" cy="7.199999999999999" r="2.4" fill="#854F0B"/><text x="40" y="76" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle">+  &#8722;  &#215;  &#247;</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Common Pitfalls and Tips"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Pitfall","features":[{"id":"c1","name":"Wrong","type":"text"},{"id":"c2","name":"Correct","type":"text"},{"id":"c3","name":"Why","type":"text"}],"items":[{"id":"r1","name":"Forgetting i² = −1","values":{"c1":"(2i)(3i) = 6i² = 6","c2":"(2i)(3i) = 6i² = −6","c3":"every i² must be replaced with −1"}},{"id":"r2","name":"Sign error in subtraction","values":{"c1":"(5 + 3i) − (2 − 4i) = 3 − i","c2":"(5 + 3i) − (2 − 4i) = 3 + 7i","c3":"distribute the minus across both real and imaginary parts"}},{"id":"r3","name":"Leaving a complex denominator","values":{"c1":"(3 + 2i) ⁄ (1 + i) as final answer","c2":"multiply by conjugate → 5⁄2 − (1⁄2)i","c3":"standard form a + bi requires a real denominator"}},{"id":"r4","name":"Confusing conjugate with negative","values":{"c1":"conjugate of 3 + 2i is −3 − 2i","c2":"conjugate of 3 + 2i is 3 − 2i","c3":"conjugation flips the imaginary sign only; negation flips both"}},{"id":"r5","name":"Dividing by zero","values":{"c1":"z ⁄ 0 treated as some value","c2":"z ⁄ 0 is undefined","c3":"0 has no multiplicative inverse in ℂ (or ℝ)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// ProcedureV2 (worked) 2026-11-18: replaces the table obj3Table (multiplying complex numbers: step, action, worked example); steps and the example taken from the table, same form as the division frame on this page.
const complexProductSteps = {
  worked: {
    stepLabel: 'Step',
    exampleLabel: '$(2 + 3i)(4 - i)$',
    rows: [
      { step: 'Expand using distributivity (FOIL)', example: '$8 - 2i + 12i - 3i^2$' },
      { step: 'Substitute $i^2 = -1$', example: '$8 - 2i + 12i + 3$' },
      { step: 'Combine real and imaginary terms', example: '$11 + 10i$' },
    ],
  },
}

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: 'Each skill opens its step-by-step method page. Skills marked "On this page" are taught above.',
  groups: [
    {
      title: 'Operations in the form a + bi',
      items: [
        { skill: 'Add or subtract complex numbers', href: '/complex-numbers/methods#add-subtract-complex', desc: "Two complex numbers in the form $a + bi$ are joined by a plus or minus sign: $(2 + 3i) + (5 - i)$, $(4 - 3i) - (1 - 5i)$.", level: 'atomic', here: '#1' },
        { skill: 'Multiply complex numbers', href: '/complex-numbers/methods/multiply-complex', desc: "Expand the brackets term by term, replace $i^2$ with $-1$, and collect the real and imaginary parts.", level: 'composite', here: '#3' },
        { skill: 'Divide complex numbers', href: '/complex-numbers/methods/divide-complex', desc: "Multiply the top and bottom by the conjugate of the denominator, so the denominator becomes the real number $c^2 + d^2$.", level: 'composite', here: '#4' },
        { skill: 'Find the complex conjugate', href: '/complex-numbers/methods#complex-conjugate', desc: "You need $\\overline{z}$ to divide, to make a product real, or to pair a root: $\\overline{3 - 4i}$, $\\overline{-2 + i}$, $\\overline{5i}$.", level: 'atomic' },
        { skill: 'Simplify a power of $i$', href: '/complex-numbers/methods#powers-of-i', desc: "A power of the imaginary unit appears in an expression or a product: $i^2$ after multiplying out, $i^{3}$, $i^{47}$, $i^{100}$.", level: 'atomic' },
        { skill: 'Find the modulus of a complex number', href: '/complex-numbers/methods#modulus', desc: "You need the distance of $z = a + bi$ from the origin, for example as the $r$ of the polar form: $|3 + 4i|$, $|-5 + 12i|$, $|-4i|$.", level: 'atomic' },
      ],
    },
    {
      title: 'The same operations in polar form',
      items: [
        { skill: 'Convert a complex number to polar form', href: '/complex-numbers/methods/rectangular-to-polar', desc: "Find the modulus $r$, find the argument from $\\tan\\theta = \\frac{b}{a}$ with a quadrant check, and write $r(\\cos\\theta + i\\sin\\theta)$.", level: 'composite' },
        { skill: 'Multiply and divide in polar form', href: '/complex-numbers/methods/multiply-divide-polar', desc: "Multiply or divide the moduli, add or subtract the arguments, and bring the angle back into $(-\\pi, \\pi]$.", level: 'composite' },
        { skill: "Raise a complex number to a power with De Moivre's theorem", href: '/complex-numbers/methods/de-moivre-powers', desc: "Write the number in polar form, raise the modulus to the power, multiply the angle by it, and convert back.", level: 'composite' },
        { skill: 'Choose the right form for a calculation', href: '/complex-numbers/methods/which-form', desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: 'strategy' },
      ],
    },
  ],
  hub: { href: '/complex-numbers/methods', label: 'All complex number methods' },
};


export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/operations')

 const keyWords = [
  "complex number operations",
  "add complex numbers",
  "subtract complex numbers",
  "multiply complex numbers",
  "divide complex numbers",
  "complex number addition",
  "complex number multiplication",
  "complex number division",
  "FOIL method complex numbers",
  "complex conjugate division",
  "multiplicative inverse complex number",
  "i squared equals negative one",
  "complex arithmetic",
  "complex number calculator",
  "how to divide complex numbers"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — process: multiplication step-by-step
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Worked example: (2 + 3i)(4 − i)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Expand using distributivity (FOIL)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8 − 2i + 12i − 3i²</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Substitute i² = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8 − 2i + 12i + 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e;">Combine real and imaginary terms</td>
      <td style="padding: 12px 15px; color: #34495e;">11 + 10i</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — process: division step-by-step
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Worked example: (3 + 2i) / (1 − 4i)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Identify the conjugate of the denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 + 4i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Multiply numerator and denominator by that conjugate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i)(1 + 4i) / [(1 − 4i)(1 + 4i)]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Simplify the denominator using z · z̄ = |z|²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i)(1 + 4i) / 17</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Expand and simplify the numerator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−5 + 14i) / 17</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">Write in standard form a + bi</td>
      <td style="padding: 12px 15px; color: #34495e;">−5⁄17 + (14⁄17)i</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: common pitfalls (pitfall × wrong × correct × why)
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Pitfall</th>
      <th style="${tableHeaders.aggregation}">Wrong</th>
      <th style="${tableHeaders.aggregation}">Correct</th>
      <th style="${tableHeaders.aggregation}">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting i² = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2i)(3i) = 6i² = 6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2i)(3i) = 6i² = −6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every i² must be replaced with −1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign error in subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5 + 3i) − (2 − 4i) = 3 − i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5 + 3i) − (2 − 4i) = 3 + 7i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute the minus across both real and imaginary parts</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leaving a complex denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) ⁄ (1 + i) as final answer</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply by conjugate → 5⁄2 − (1⁄2)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard form a + bi requires a real denominator</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing conjugate with negative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 3 + 2i is −3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 3 + 2i is 3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugation flips the imaginary sign only; negation flips both</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Dividing by zero</td>
      <td style="padding: 12px 15px; color: #34495e;">z ⁄ 0 treated as some value</td>
      <td style="padding: 12px 15px; color: #34495e;">z ⁄ 0 is undefined</td>
      <td style="padding: 12px 15px; color: #34495e;">0 has no multiplicative inverse in ℂ (or ℝ)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: four operations side by side
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">General formula</th>
      <th style="${tableHeaders.summary}">Key technique</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi) + (c + di) = (a + c) + (b + d)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine like terms component-wise</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) + (1 − 5i) = 4 − 3i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi) − (c + di) = (a − c) + (b − d)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute the minus, then combine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(7 + 4i) − (2 + 6i) = 5 − 2i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + bi)(c + di) = (ac − bd) + (ad + bc)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">FOIL, then apply i² = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2 + 3i)(4 − i) = 11 + 10i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
      <td style="padding: 12px 15px; color: #34495e;">(a + bi) ⁄ (c + di) = [(a + bi)(c − di)] ⁄ (c² + d²)</td>
      <td style="padding: 12px 15px; color: #34495e;">multiply num and denom by conjugate of denom</td>
      <td style="padding: 12px 15px; color: #34495e;">(3 + 2i) ⁄ (1 − 4i) = −5⁄17 + (14⁄17)i</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj8 added) ----------


// formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj1, obj2, obj3, obj4)
// Concept introduction (section 3, "Multiplication of Complex Numbers") —
// template C, failure first. Running instance: multiplying part by part, as
// in addition, against the full four-term expansion. Old obj3 text is kept in
// sectionsContent.obj3, unused; its passages, formula boxes and link, two
// pitfalls, example, fact, obj3Table, the mul demo frame and its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMulTable = ciTableOpen(['product', 'part by part, as in addition', 'all four products, with i² = −1']) +
  ciRow(['(1 + 2i)(3 + 4i)', '3 + 8i', '−5 + 10i'], { color: '#a4243b', cols: [1] }) +
  ciRow(['i · i', 'i', '−1'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
  '</tbody></table>'

const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
- [Complex Number](!/complex-numbers/definitions#complex_number) — the objects being operated on
- [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the form used for addition and subtraction
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — essential for division
- [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — the reciprocal enabling division`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Addition of Complex Numbers`,
  before: ``,
  content: `Adding complex numbers works exactly as intuition suggests: combine like terms. Real parts add to real parts, imaginary parts add to imaginary parts, and the two sums form the new complex number.

The formula states the rule precisely. For $z_1 = a + bi$ and $z_2 = c + di$:

@academic[formula_callout:Addition
$$(a + bi) + (c + di) = (a + c) + (b + d)i$$
/complex-numbers/formulas#addition]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The operation treats the real and imaginary components independently. No interaction occurs between them during addition — the real sum $a + c$ ignores the imaginary values, and the imaginary sum $b + d$ ignores the real values.

@academic[example:Example
Add $3 + 2i$ and $1 - 5i$.

$$(3 + 2i) + (1 - 5i) = (3 + 1) + (2 + (-5))i = 4 + (-3)i = 4 - 3i$$

The real parts $3$ and $1$ sum to $4$. The imaginary parts $2$ and $-5$ sum to $-3$. The result is $4 - 3i$.]@

On the [complex plane](!/complex-numbers/geometric-representation), addition corresponds to vector addition. Place the two complex numbers as arrows from the origin. Position the second arrow so its tail sits at the head of the first. The sum extends from the origin to the final head — the familiar parallelogram or tip-to-tail rule from physics and geometry. This geometric interpretation makes addition visual and connects complex arithmetic to vector mechanics.

Addition is both commutative ($z_1 + z_2 = z_2 + z_1$) and associative ($(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$). Order and grouping do not affect the result.`,
  after: ``,
  link: '',
},
   

    obj2: {
  title: `Subtraction of Complex Numbers`,
  before: ``,
  content: `Subtraction mirrors addition with signs reversed. Subtract real parts separately, subtract imaginary parts separately, and combine the differences into the result.

The formula: for $z_1 = a + bi$ and $z_2 = c + di$:

@academic[formula_callout:Subtraction
$$(a + bi) - (c + di) = (a - c) + (b - d)i$$
/complex-numbers/formulas#subtraction]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Each component undergoes its own subtraction independently.

@academic[example:Example
Compute $(7 + 4i) - (2 + 6i)$.

$$(7 + 4i) - (2 + 6i) = (7 - 2) + (4 - 6)i = 5 + (-2)i = 5 - 2i$$

The real parts $7 - 2 = 5$. The imaginary parts $4 - 6 = -2$. The result is $5 - 2i$.]@

A common error occurs when the second number has a negative imaginary part. Consider $(5 + 3i) - (2 - 4i)$. The subtraction must distribute across both terms:

@academic[formula_callout:Subtraction of Complex Numbers
$$(5 + 3i) - (2 - 4i) = 5 + 3i - 2 + 4i = 3 + 7i$$]@

Forgetting to negate the $-4i$ term — leaving it as $-4i$ instead of $+4i$ — produces the wrong answer $3 - i$. Always distribute the negative sign before combining terms.

Geometrically, $z_1 - z_2$ represents the vector from $z_2$ to $z_1$. Its [modulus](!/complex-numbers/absolute-value) $|z_1 - z_2|$ gives the distance between the two points in the complex plane. Subtraction answers the question: how far and in what direction must one travel from $z_2$ to reach $z_1$?`,
  after: ``,
  link: '',
},
  
  

    obj3: {
  title: `Multiplication of Complex Numbers`,
  before: ``,
  content: `Multiplication requires more care than addition. The distributive property expands the product into four terms, and the identity $i^2 = -1$ collapses one of those terms into the real part.

For $z_1 = a + bi$ and $z_2 = c + di$, expand using distribution (the FOIL method):

@academic[formula_callout:Multiplication of Complex Numbers
$$(a + bi)(c + di) = ac + adi + bci + bdi^2$$]@

The term $bdi^2$ contains $i^2 = -1$, so $bdi^2 = -bd$. Collecting real and imaginary parts:

@academic[formula_callout:Multiplication
$$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$
/complex-numbers/formulas#multiplication]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

@academic[pitfall,aside:true,width:35%:Multiplying part by part
Multiplying real parts and imaginary parts separately, as in addition, gives $(1 + 2i)(3 + 4i) = 3 + 8i$. Expanding all four products gives $3 + 4i + 6i + 8i^2 = -5 + 10i$.
[Read more](!#pitfall-multiplying-part-by-part)]@

The real part of the product is $ac - bd$. The imaginary part is $ad + bc$. Both involve contributions from all four original values.

@academic[example:Step-by-step example
Compute $(2 + 3i)(4 - i)$.

Expand: $2 \\cdot 4 + 2 \\cdot (-i) + 3i \\cdot 4 + 3i \\cdot (-i) = 8 - 2i + 12i - 3i^2$

Substitute $i^2 = -1$: $= 8 - 2i + 12i - 3(-1) = 8 - 2i + 12i + 3$

Combine: $= (8 + 3) + (-2 + 12)i = 11 + 10i$]@

@academic[pitfall,aside:true,width:35%:Forgetting that i squared is −1
Leaving $-3i^2$ as $-3$ in the expansion of $(2 + 3i)(4 - i)$ gives $8 - 2i + 12i - 3 = 5 + 10i$. Since $i^2 = -1$, the term is $+3$ and the product is $11 + 10i$.
[Read more](!#7)]@

Multiplying by a pure real number scales both components proportionally. The product $3(2 + 5i) = 6 + 15i$ stretches the number by factor $3$ without rotating it. Multiplying by $i$ rotates $90°$ counterclockwise: $i(2 + 5i) = 2i + 5i^2 = -5 + 2i$. The [trigonometric form](!/complex-numbers/trigonometric-form) reveals multiplication's full geometric meaning — moduli multiply, arguments add.


Squaring is the special case $z_1 = z_2$. For $z = a + bi$ the formula gives $z^2 = (a^2 - b^2) + 2abi$: the real part is a difference of two squares, and the imaginary part is twice the product of the two parts. With whole numbers this gives $(2 + i)^2 = 3 + 4i$, $(3 + 2i)^2 = 5 + 12i$ and $(4 + i)^2 = 15 + 8i$, and the [modulus](!/complex-numbers/absolute-value) of each square is the square of the original modulus: $5$, $13$ and $17$.`,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to multiply complex numbers](!/complex-numbers/methods/multiply-complex) →@`,
  link: '',
},
   

    obj4: {
  title: `Division of Complex Numbers`,
  before: ``,
  content: `Division presents a challenge absent in the other operations: a complex denominator violates the standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. The solution employs the [conjugate](!/complex-numbers/complex-conjugate) to convert the denominator to a real number.

The technique: multiply both numerator and denominator by the conjugate of the denominator. For $z_1 = a + bi$ and $z_2 = c + di$ with $z_2 \\neq 0$:

@academic[formula_callout:Division
$$\\frac{a + bi}{c + di} = \\frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}$$
/complex-numbers/formulas#division]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

@academic[pitfall,aside:true,width:35%:Dividing part by part
Dividing real part by real part and imaginary part by imaginary part turns $\\frac{4 + 6i}{2 + 3i}$ into $\\frac{4}{2} + \\frac{6}{3}i = 2 + 2i$. But $4 + 6i = 2(2 + 3i)$, so the quotient is $2$.
[Read more](!#pitfall-dividing-part-by-part)]@

The denominator becomes $c^2 + d^2$, a real number, because $z \\cdot \\bar{z} = |z|^2$ for any complex $z$. The numerator requires standard complex multiplication. Once the denominator is real, divide each component of the numerator by it.

Step-by-step example: Compute $\\frac{3 + 2i}{1 - 4i}$.

Identify the conjugate of the denominator: $\\overline{1 - 4i} = 1 + 4i$.

Multiply numerator and denominator:

@academic[formula_callout:Division of Complex Numbers
$$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$]@

Compute the denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

Compute the numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

Divide: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

The result sits in standard form with real denominator eliminated.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to divide complex numbers](!/complex-numbers/methods/divide-complex) →@`,
  after: ``,
  link: '',
},
  
    obj5: {
  title: `Properties of Complex Arithmetic`,
  before: ``,
  content: `Complex arithmetic inherits the structural properties that govern real number operations. These properties ensure that algebraic manipulation proceeds predictably, following rules familiar from elementary mathematics.

**Commutativity** holds for both addition and multiplication:

@academic[formula_callout:Properties of Complex Arithmetic
$$z_1 + z_2 = z_2 + z_1 \\qquad z_1 \\cdot z_2 = z_2 \\cdot z_1$$]@

Order does not matter. Adding $3 + 2i$ to $1 - 5i$ yields the same result as adding $1 - 5i$ to $3 + 2i$. The same holds for products.

**Associativity** allows regrouping without changing results:

@academic[formula_callout:Properties of Complex Arithmetic
$$(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3) \\qquad (z_1 \\cdot z_2) \\cdot z_3 = z_1 \\cdot (z_2 \\cdot z_3)$$]@

When adding or multiplying three or more complex numbers, parentheses may be placed anywhere.

**Distributivity** connects addition and multiplication:

@academic[formula_callout:Properties of Complex Arithmetic
$$z_1 \\cdot (z_2 + z_3) = z_1 \\cdot z_2 + z_1 \\cdot z_3$$]@

Multiplication distributes over sums, enabling expansion of products and factoring of expressions.

**Identity elements** exist for both operations. The additive identity is $0 = 0 + 0i$, satisfying $z + 0 = z$ for every $z$. The multiplicative identity is $1 = 1 + 0i$, satisfying $z \\cdot 1 = z$ for every $z$.

**Inverse elements** also exist. Every complex number $z$ has an additive inverse $-z$ with $z + (-z) = 0$. Every nonzero complex number has a multiplicative inverse $z^{-1}$ with $z \\cdot z^{-1} = 1$. These properties make $\\mathbb{C}$ a mathematical field.`,
  after: ``,
  link: '',
},
   

    obj6: {
  title: `The Multiplicative Inverse`,
  before: ``,
  content: ``,
  contentAfterRule1: `

Finding this inverse employs the same conjugate technique used for division.

For $z = a + bi \\neq 0$, the multiplicative inverse is:

@academic[formula_callout:The Multiplicative Inverse
$$z^{-1} = \\frac{1}{z} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - bi}{a^2 + b^2}$$]@

The formula multiplies $1/z$ by $\\bar{z}/\\bar{z}$, converting the denominator to the real value $|z|^2 = a^2 + b^2$. The result expresses $z^{-1}$ in standard algebraic form.

@academic[example:Example
Find the multiplicative inverse of $3 + 4i$.

Compute the modulus squared: $|3 + 4i|^2 = 9 + 16 = 25$.

Find the conjugate: $\\overline{3 + 4i} = 3 - 4i$.

Apply the formula: $(3 + 4i)^{-1} = \\frac{3 - 4i}{25} = \\frac{3}{25} - \\frac{4}{25}i$.

Verification: $(3 + 4i) \\cdot \\left(\\frac{3}{25} - \\frac{4}{25}i\\right) = \\frac{9}{25} - \\frac{12}{25}i + \\frac{12}{25}i - \\frac{16}{25}i^2 = \\frac{9}{25} + \\frac{16}{25} = \\frac{25}{25} = 1$.]@

@academic[pitfall,aside:true,width:35%:Stopping at the conjugate
Taking $z^{-1} = \\bar{z}$ for $z = 2 - i$ gives $2 + i$, but $(2 - i)(2 + i) = 5$, not $1$. Dividing by $|z|^2 = 5$ gives $z^{-1} = \\frac{2}{5} + \\frac{1}{5}i$.
[Read more](!#pitfall-stopping-at-the-conjugate)]@

The inverse exists precisely when $|z|^2 \\neq 0$, which occurs exactly when $z \\neq 0$. Division by zero remains undefined in $\\mathbb{C}$ as in $\\mathbb{R}$ — the number $0$ has no multiplicative inverse.

Geometrically, $z^{-1}$ lies on the same ray from the origin as $\\bar{z}$, but at distance $1/|z|$ rather than $|z|$. Inversion reflects across the real axis and rescales the [modulus](!/complex-numbers/absolute-value) to its reciprocal.


Inversion moves whole sets of points, not only single numbers. Take the vertical line of numbers $1 + ti$, with $t$ running through all real values, and invert each one. The point $1$ stays where it is, $1 + i$ goes to $\\frac{1}{2} - \\frac{1}{2}i$ and $1 - i$ goes to $\\frac{1}{2} + \\frac{1}{2}i$, while points far up or far down the line land ever closer to $0$.

@academic[punchline:Inverting a nonzero complex number is a reflection plus a rescaling: take the conjugate, then divide by $|z|^2$.]@`,
  after: ``,
  link: '',
},
   

 obj7: {
  title: `Common Pitfalls and Tips`,
  before: ``,
  content: `Complex arithmetic follows clear rules, but several common errors trap students repeatedly. Recognizing these pitfalls prevents mistakes and builds computational confidence.

**Forgetting that** $i^2 = -1$**:** The most frequent error in multiplication. After expanding $(a + bi)(c + di)$, the term $bdi^2$ must become $-bd$, not $+bd$. Every $i^2$ in any calculation converts to $-1$ without exception.

**Sign errors in subtraction:** When subtracting $(c + di)$, both the real part $c$ and the imaginary part $di$ must be negated. The expression $(5 + 3i) - (2 - 4i)$ becomes $5 + 3i - 2 + 4i$, not $5 + 3i - 2 - 4i$. Distribute the negative sign completely before combining terms.

**Leaving complex denominators:** Final answers in [algebraic form](!/complex-numbers/algebraic-form) require real denominators. A result like $\\frac{3 + 2i}{1 + i}$ is incomplete. Multiply by the [conjugate](!/complex-numbers/complex-conjugate) of the denominator to obtain proper form: $\\frac{(3 + 2i)(1 - i)}{(1 + i)(1 - i)} = \\frac{5 - i}{2} = \\frac{5}{2} - \\frac{1}{2}i$.

**Division by zero:** The expression $z/0$ is undefined for any $z$. No multiplicative inverse of $0$ exists, and division by zero produces no meaningful result. Always verify denominators are nonzero before dividing.

**Confusing conjugate and negative:** The conjugate of $3 + 2i$ is $3 - 2i$, not $-3 - 2i$. Conjugation flips only the imaginary sign; negation flips both. These operations differ and serve different purposes.

**Tips for accuracy:** Work step by step, writing each intermediate result. Check products by verifying that the [modulus](!/complex-numbers/absolute-value) of the product equals the product of moduli: $|z_1 z_2| = |z_1||z_2|$. For division, verify that multiplying the quotient by the divisor recovers the dividend.`,
  after: `All three slips handle a complex number as two separate numbers. A product needs every term times every term, with $i^2 = -1$; a quotient is found by multiplying by the conjugate; and the inverse is the conjugate divided by $|z|^2$. Multiplying back, or comparing the moduli, catches each slip.`,
  link: '',
},
    obj8:{
      title:`Summary: The Four Operations Side by Side`,
      content:`This summary sets the four operations on complex numbers side by side. Each row gives the operation, its general formula and a worked example, with a line on the key technique that makes it work and a link to the section that explains it.

Addition and subtraction combine like terms, the real parts together and the imaginary parts together, once the minus sign has been distributed. Multiplication expands the product and uses the fact that i squared is minus one. Division multiplies the top and the bottom by the [conjugate](!/complex-numbers/complex-conjugate) of the denominator, which leaves a real number underneath.`,
      formulaSheetAfter: `Only division needs a new idea; the other three operations are ordinary algebra with one extra fact about i. Any answer can be checked by comparing moduli, since the modulus of a product equals the product of the moduli, or by multiplying a quotient back by the denominator.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:``,
      content:``,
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
      title: `Complex Arithmetic FAQ`,
    },
  }

  const introContent = {
  id: "intro",
  title: "Computing with Two-Part Numbers",
  content: `Complex numbers combine real and imaginary components, and arithmetic must handle both parts systematically. Addition and subtraction operate component-wise, just like vector arithmetic. Multiplication requires the distributive property and the fundamental identity $i^2 = -1$. Division introduces the [conjugate](!/complex-numbers/complex-conjugate) as an essential tool for eliminating imaginary denominators. These four operations extend real arithmetic into the complex plane while preserving the algebraic structure that makes calculation predictable.`
}

// FAQ pass 2026-10-31: kept all four. Added dividing part by part (pitfall
// box under Division), Pythagorean triples from squares (fact box under
// Multiplication) and reciprocals turning lines into circles (fact box under
// The Multiplicative Inverse).
const faqQuestions = {
  obj1: {
    question: "Why do you multiply by the conjugate when dividing complex numbers?",
    answer: "Because a number times its conjugate gives a real result, which clears i out of the denominator. Multiplying numerator and denominator by the conjugate of the denominator leaves the value unchanged while turning the bottom into a plain real number. The result can then be split back into standard form. Try it on the [division explorer](!/complex-numbers/visual-tools/division).",
    sectionId: "4"
  },
  obj2: {
    question: "Why isn't (a + bi)(c + di) just ac + bdi?",
    answer: "Because multiplication expands over all four pairs, not component by component. Every term multiplies every other, and the product of the two imaginary terms contains i squared, which collapses to −1 and moves into the real part. That extra contribution is exactly what makes complex multiplication a rotation combined with a stretch, not a stretch alone.",
    sectionId: "3"
  },
  obj3: {
    question: "How do you square a complex number?",
    answer: "Expand as you would any binomial, then replace i squared with −1. For a + bi the result is a² − b² for the real part and 2ab for the imaginary part. Squaring in polar form is faster: square the modulus and double the argument. Explore both on the [multiplication tool](!/complex-numbers/visual-tools/multiplication).",
    sectionId: "3"
  },
  obj4: {
    question: "Do the ordinary rules of algebra apply to complex numbers?",
    answer: "Yes. Addition and multiplication remain commutative and associative, multiplication still distributes over addition, and every non-zero number still has a reciprocal. The one rule that does not carry over is ordering: complex numbers cannot be arranged as greater or smaller, so inequalities have no meaning between them.",
    sectionId: "5"
  },
  obj5: {
    question: "Can you divide complex numbers by dividing the real and imaginary parts separately?",
    answer: "Only when the divisor is real: $\\frac{4 + 6i}{2} = 2 + 3i$. A complex divisor mixes the parts, as a complex factor does in multiplication, so $\\frac{4 + 6i}{2 + 3i}$ is not $\\frac{4}{2} + \\frac{6}{3}i = 2 + 2i$. Since $4 + 6i = 2(2 + 3i)$, the quotient is $2$. Multiplying back by the divisor exposes the error: $(2 + 2i)(2 + 3i) = -2 + 10i$, not $4 + 6i$.",
    sectionId: "4"
  },
  obj6: {
    question: "How does squaring a complex number give Pythagorean triples?",
    answer: "For whole numbers $a > b > 0$, the square $(a + bi)^2 = (a^2 - b^2) + 2abi$ has parts that are the legs of a right triangle with hypotenuse $a^2 + b^2$. The reason is $|z^2| = |z|^2$: the length of the square is the square of the length. So $(2 + i)^2 = 3 + 4i$ gives $3, 4, 5$, and $(3 + 2i)^2 = 5 + 12i$ gives $5, 12, 13$. Every primitive triple arises from such a square.",
    sectionId: "3"
  },
  obj7: {
    question: "What happens to a straight line when you take reciprocals?",
    answer: "A line that misses the origin becomes a circle through it. Inverting every number $1 + ti$ on the vertical line through $1$ gives points of the circle of radius $\\frac{1}{2}$ centred at $\\frac{1}{2}$: the point $1$ stays put, $1 + i$ goes to $\\frac{1}{2} - \\frac{1}{2}i$, and points far up or down the line land ever closer to $0$. In general, taking reciprocals sends lines and circles to lines and circles.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Operations on Complex Numbers",
    "description": "Learn how to add, subtract, multiply, and divide complex numbers. Step-by-step examples, the conjugate method for division, multiplicative inverse, and common pitfalls to avoid.",
    "url": "https://www.learnmathclass.com/complex-numbers/operations",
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
      "name": "Complex Number Arithmetic"
    },
    "teaches": [
      "Adding complex numbers by combining like terms",
      "Subtracting complex numbers with proper sign distribution",
      "Multiplying complex numbers using FOIL and i² = -1",
      "Dividing complex numbers using the conjugate",
      "Finding the multiplicative inverse of a complex number",
      "Geometric interpretation of complex operations",
      "Common pitfalls and how to avoid them",
      "Side-by-side comparison of the four operations and their key techniques"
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
        "name": "Operations",
        "item": "https://www.learnmathclass.com/complex-numbers/operations"
      }
    ]
  },

}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    mulTable: ciMulTable,
  };

  const demoUnits = {
    add: demoUnitFrame({
      svg: complexAddSubDiagrams.add,
      caption: 'z&#8321; + z&#8322; as the diagonal of a parallelogram',
      text: 'The two arrows z&#8321; and z&#8322; are placed tail to tail and the sum is the diagonal of the parallelogram they span, exactly as vectors add: real parts add along the horizontal, imaginary parts along the vertical. Drag either summand and watch the diagonal follow on the',
      href: '/complex-numbers/visual-tools/addition-subtraction',
      linkText: 'complex addition and subtraction tool',
    }),
    sub: demoUnitFrame({
      svg: complexAddSubDiagrams.sub,
      caption: 'z&#8321; &#8722; z&#8322; = z&#8321; + (&#8722;z&#8322;)',
      text: 'The subtrahend is reversed into &#8722;z&#8322; and then added: the difference is the diagonal of the parallelogram spanned by z&#8321; and the reversed arrow. Its length is the distance between the two original points. Reverse either operand and watch the diagonal swing on the',
      href: '/complex-numbers/visual-tools/addition-subtraction',
      linkText: 'complex addition and subtraction tool',
    }),
    mul: demoUnitFrame({
      svg: complexMultiplicationDiagrams.general,
      caption: 'z&#8321;z&#8322;: arguments add, moduli multiply',
      text: 'The product sits at the angle &#952;&#8321; + &#952;&#8322; marked in the picture and at distance |z&#8321;||z&#8322;| from the origin: multiplying by a complex number rotates by its argument and scales by its modulus. Nothing in the algebraic expansion shows this; the picture does. Turn one factor and watch the product swing round on the',
      href: '/complex-numbers/visual-tools/multiplication',
      linkText: 'complex multiplication tool',
    }),
    div: demoUnitFrame({
      svg: complexDivisionDiagrams.general,
      caption: 'z&#8321;/z&#8322;: arguments subtract, moduli divide',
      text: 'The quotient sits at the angle &#952;&#8321; &#8722; &#952;&#8322; and at distance |z&#8321;|/|z&#8322;|: division undoes the rotation and the scaling that multiplication performs. Multiplying numerator and denominator by the conjugate is the algebra that produces this picture. Move the divisor and watch the quotient counter-rotate on the',
      href: '/complex-numbers/visual-tools/division',
      linkText: 'complex division tool',
    }),
  };

  const complexOpTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four operations on $a + bi$',
    preface: 'Complex arithmetic follows the rules of real algebra with one extra fact: $i^2 = -1$. Division needs one more trick.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Division is the only new idea',
    conclusion: 'Adding, subtracting and multiplying are ordinary algebra; dividing clears $i$ from the denominator with the conjugate.',
    root: { name: 'Complex arithmetic', sub: '4 operations' },
    children: [
      { id: 'add', name: 'Add', items: [ { label: 'Rule', text: 'componentwise' } ] },
      { id: 'sub', name: 'Subtract', items: [ { label: 'Rule', text: 'distribute the minus, then componentwise' } ] },
      { id: 'mul', name: 'Multiply', items: [ { label: 'Rule', text: 'FOIL, then $i^2 = -1$' } ] },
      { id: 'div', name: 'Divide', items: [ { label: 'Rule', text: 'multiply by the conjugate of the denominator' }, { label: 'Then', text: 'divide by $c^2 + d^2$' } ] },
    ],
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj7 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-part-by-part', name: `Multiplying part by part`, errorAt: 0,
        what: `The product is formed the way a sum is: real part times real part, imaginary part times imaginary part. The two cross terms are lost, and the product of the imaginary parts lands in the wrong place.`,
        wrong: [`$(1 + 2i)(3 + 4i) = 1 \\cdot 3 + (2 \\cdot 4)i = 3 + 8i$.`],
        right: [`$(1 + 2i)(3 + 4i) = 3 + 4i + 6i + 8i^2 = 3 + 10i - 8 = -5 + 10i$.`],
        why: `Addition and subtraction really do work part by part, and the same pattern is carried over to multiplication. Multiplication distributes instead, so each part of one factor meets each part of the other.`,
        check: `Moduli multiply. $|1 + 2i| \\cdot |3 + 4i| = \\sqrt{5} \\cdot 5 = \\sqrt{125}$, and $|-5 + 10i| = \\sqrt{25 + 100} = \\sqrt{125}$, while $|3 + 8i| = \\sqrt{73}$.` },
      { id: 'dividing-part-by-part', name: `Dividing part by part`, errorAt: 0,
        what: `The quotient is formed the way a difference is: real part over real part, imaginary part over imaginary part. Division by a complex number does not split over the parts of the denominator.`,
        wrong: [`$\\frac{4 + 6i}{2 + 3i} = \\frac{4}{2} + \\frac{6}{3}i = 2 + 2i$.`],
        right: [`Multiply by the conjugate $2 - 3i$. $\\frac{(4 + 6i)(2 - 3i)}{(2 + 3i)(2 - 3i)} = \\frac{8 - 12i + 12i - 18i^2}{4 + 9} = \\frac{26}{13} = 2$.`],
        why: `Addition and subtraction work part by part, and so does division by a real number: $\\frac{4 + 6i}{2} = 2 + 3i$. A complex denominator mixes the parts, just as a complex factor does in multiplication.`,
        check: `Multiply the answer by the denominator; it must give the numerator back. $(2 + 2i)(2 + 3i) = 4 + 6i + 4i + 6i^2 = -2 + 10i$, not $4 + 6i$, while $2(2 + 3i) = 4 + 6i$.` },
      { id: 'stopping-at-the-conjugate', name: `Stopping at the conjugate`, errorAt: 0,
        what: `The conjugate is found and given as the inverse, without the division by $|z|^2$. The answer points in the right direction but has the wrong length, unless $|z| = 1$.`,
        wrong: [`$(2 - i)^{-1} = \\overline{2 - i} = 2 + i$.`],
        right: [`$|2 - i|^2 = 4 + 1 = 5$, so $(2 - i)^{-1} = \\frac{2 + i}{5} = \\frac{2}{5} + \\frac{1}{5}i$. Indeed $(2 - i)\\left(\\frac{2}{5} + \\frac{1}{5}i\\right) = \\frac{4}{5} + \\frac{2}{5}i - \\frac{2}{5}i - \\frac{1}{5}i^2 = \\frac{4}{5} + \\frac{1}{5} = 1$.`],
        why: `The conjugate does the visible work of the formula, flipping the sign of the imaginary part, and the real divisor $|z|^2$ looks like a final tidy-up that can be dropped. On the unit circle the two coincide, which makes the shortcut look right.`,
        check: `Multiply $z$ by the answer; the product must be $1$. Here $(2 - i)(2 + i) = 5$, so the conjugate is $5$ times too large.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Operation', kind: 'name' },
      { key: 'formula', label: 'General formula', kind: 'formula' },
      { key: 'example', label: 'Example', kind: 'example' },
    ],
    rows: [
      { name: 'Addition', formula: '$(a + bi) + (c + di) = (a + c) + (b + d)i$', example: '$(3 + 2i) + (1 - 5i) = 4 - 3i$',
        sub: 'Combine like terms part by part, the real parts together and the imaginary parts together, as [addition](!#1) shows.' },
      { name: 'Subtraction', formula: '$(a + bi) - (c + di) = (a - c) + (b - d)i$', example: '$(7 + 4i) - (2 + 6i) = 5 - 2i$',
        sub: 'Distribute the minus sign over both parts, then combine like terms, from [subtraction](!#2).' },
      { name: 'Multiplication', formula: '$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$', example: '$(2 + 3i)(4 - i) = 11 + 10i$',
        sub: 'Multiply out with FOIL, then apply $i^2 = -1$, as [multiplication](!#3) shows.' },
      { name: 'Division', formula: '$\\displaystyle \\frac{a + bi}{c + di} = \\frac{(a + bi)(c - di)}{c^2 + d^2}$', example: '$\\displaystyle \\frac{3 + 2i}{1 - 4i} = -\\frac{5}{17} + \\frac{14}{17}i$',
        sub: 'Multiply the top and the bottom by the conjugate of the denominator, which leaves the real number $c^2 + d^2$ below, from [division](!#4).' },
    ],
  };

  // Procedure rollout 2026-11-14: Dividing complex numbers, step by step (obj4).
  const complexQuotientSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\dfrac{3 + 2i}{1 - 4i}$',
      rows: [
        { step: 'Identify the conjugate of the denominator', example: '$1 + 4i$' },
        { step: 'Multiply numerator and denominator by it', example: '$\\dfrac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$' },
        { step: 'Compute the denominator', stepSub: 'It becomes a real number', example: '$1 - 16i^2 = 17$' },
        { step: 'Compute the numerator', example: '$3 + 14i + 8i^2 = -5 + 14i$' },
        { step: 'Divide each part by the real denominator', example: '$-\\frac{5}{17} + \\frac{14}{17}i$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    complexQuotientSteps,
    formulaSummaryData,
    pitfallData,
    complexOpTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj4Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Operations on Complex Numbers: Add, Multiply, Divide | Learn Math Class",
      description: "Learn how to add, subtract, multiply, and divide complex numbers. Step-by-step examples, the conjugate method for division, multiplicative inverse, and common pitfalls to avoid.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/operations",
      name: "Operations on Complex Numbers"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function OperationsPage({ pageTheorems, complexQuotientSteps, formulaSummaryData, pitfallData,complexOpTree, 
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj4Table,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Complex numbers add part by part: real with real, imaginary with imaginary. Does multiplication work the same way?`,
        content: [
          `Try the part-by-part recipe on two products, one of them as simple as possible.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Part by part, i · i would be i — contradicting i² = −1, the rule that defines i.`,
        content: [
          ciTable('mulTable'),
          `The part-by-part answers miss the cross terms, and they never use $i^2 = -1$.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Every part of one factor meets every part of the other, and i² = −1 moves one product into the real part.`,
        content: [
          `For $z_1 = a + bi$ and $z_2 = c + di$, expand using distribution (the FOIL method):`,
          `@academic[formula_callout:Multiplication of Complex Numbers
$$(a + bi)(c + di) = ac + adi + bci + bdi^2$$]@`,
          `The term $bdi^2$ contains $i^2 = -1$, so $bdi^2 = -bd$. Collecting real and imaginary parts:`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **product** of $a + bi$ and $c + di$ is $(ac - bd) + (ad + bc)i$, found by expanding all four products and replacing $i^2$ with $-1$.`,
        formula: [
          `Multiplication requires more care than addition. The distributive property expands the product into four terms, and the identity $i^2 = -1$ collapses one of those terms into the real part.`,
          `@academic[formula_callout:Multiplication
$$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$
/complex-numbers/formulas#multiplication]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
          `The real part of the product is $ac - bd$. The imaginary part is $ad + bc$. Both involve contributions from all four original values.`,
        ],
        footer: `So $(1 + 2i)(3 + 4i) = 3 + 4i + 6i + 8i^2 = -5 + 10i$.`,
      },
      {
        id: 'kind',
        lead: `Seen in the plane, multiplying scales and rotates.`,
        content: [
          `@academic[example:Step-by-step example
Compute $(2 + 3i)(4 - i)$.

Expand: $2 \\cdot 4 + 2 \\cdot (-i) + 3i \\cdot 4 + 3i \\cdot (-i) = 8 - 2i + 12i - 3i^2$

Substitute $i^2 = -1$: $= 8 - 2i + 12i - 3(-1) = 8 - 2i + 12i + 3$

Combine: $= (8 + 3) + (-2 + 12)i = 11 + 10i$]@`,
          `Multiplying by a pure real number scales both components proportionally. The product $3(2 + 5i) = 6 + 15i$ stretches the number by factor $3$ without rotating it. Multiplying by $i$ rotates $90°$ counterclockwise: $i(2 + 5i) = 2i + 5i^2 = -5 + 2i$. The [trigonometric form](!/complex-numbers/trigonometric-form) reveals multiplication's full geometric meaning — moduli multiply, arguments add.`,
          <DiagramFrame
            key={'obj3-procedure'}
            id="complex-multiplication-steps"
            title="Multiplying complex numbers, step by step"
            source="/complex-numbers/operations"
            related={false}
            before={"The step-by-step example above, one step at a time. Press Next to carry out each step."}
          >
            <ProcedureV2 data={complexProductSteps} variant="worked" />
          </DiagramFrame>,
          `The steps give the product as a number. The picture below shows what the same operation does in the plane.`,
          <div key={'unit-mul'} dangerouslySetInnerHTML={{ __html: demoUnits.mul }} />,
          `The four-term expansion hides a rotation; the trigonometric form reveals it.`,
          `Squaring is the special case $z_1 = z_2$. For $z = a + bi$ the formula gives $z^2 = (a^2 - b^2) + 2abi$: the real part is a difference of two squares, and the imaginary part is twice the product of the two parts. With whole numbers this gives $(2 + i)^2 = 3 + 4i$, $(3 + 2i)^2 = 5 + 12i$ and $(4 + i)^2 = 15 + 8i$, and the [modulus](!/complex-numbers/absolute-value) of each square is the square of the original modulus: $5$, $13$ and $17$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Two slips spoil most products: multiplying part by part, and forgetting that i² = −1.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Multiplying part by part
Multiplying real parts and imaginary parts separately, as in addition, gives $(1 + 2i)(3 + 4i) = 3 + 8i$. Expanding all four products gives $3 + 4i + 6i + 8i^2 = -5 + 10i$.
[Read more](!#pitfall-multiplying-part-by-part)]@`,
          `@academic[pitfall,aside:true,width:35%:Forgetting that i squared is −1
Leaving $-3i^2$ as $-3$ in the expansion of $(2 + 3i)(4 - i)$ gives $8 - 2i + 12i - 3 = 5 + 10i$. Since $i^2 = -1$, the term is $+3$ and the product is $11 + 10i$.
[Read more](!#7)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers division, the properties of complex arithmetic, the multiplicative inverse, common pitfalls and a summary of the four operations.`,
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
                  <div key={'unit-add'} dangerouslySetInnerHTML={{ __html: demoUnits.add }} />,
          `Componentwise addition and vector addition are one and the same rule.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-sub'} dangerouslySetInnerHTML={{ __html: demoUnits.sub }} />,
          `Subtraction is addition of the additive inverse, on the page and on the plane.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
          sectionsContent.obj3.after,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-procedure'}
            id="complex-division-steps"
            title="Dividing complex numbers, step by step"
            source="/complex-numbers/operations"
            before={"The step-by-step example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={complexQuotientSteps} variant="worked" />
          </DiagramFrame>,
          `The steps give the quotient as a number. The picture below shows what dividing does in the plane.`,
                  <div key={'unit-div'} dangerouslySetInnerHTML={{ __html: demoUnits.div }} />,
          `The conjugate trick is the algebra that performs this counter-rotation.`,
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
          <Theorem key={'thm-inverse-formula'} id="inverse-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-operations-common-pitfalls-tips-matrix'}
            id="operations-common-pitfalls-tips-matrix"
            title="Common Pitfalls and Tips"
            source="/complex-numbers/operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj7-mistakes'}
            id="complex-operation-pitfalls"
            title="Common pitfalls with complex operations"
            source="/complex-numbers/operations"
            after={sectionsContent.obj7.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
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
            key={'formula-summary'}
            id="complex-operations-formula-summary"
            title="The four operations"
            source="/complex-numbers/operations"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="complex-operations-tree"
            title="The four operations on complex numbers"
            source="/complex-numbers/operations"
          >
            <TopDownTree data={complexOpTree} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Complex Numbers</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/operations" />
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}