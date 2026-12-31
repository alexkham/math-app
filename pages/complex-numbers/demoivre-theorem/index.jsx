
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

//  // Surfaced on the /complex-numbers hub via buildSectionData extraction.
//  const hubMeta = {
//    name: 'De Moivre Theorem',
//  }

//  const keyWords = [
//   "De Moivre's theorem",
//   "De Moivre's formula",
//   "complex number powers",
//   "nth roots complex numbers",
//   "roots of unity",
//   "cis theta power n",
//   "(cos θ + i sin θ)^n",
//   "find nth roots",
//   "cube roots complex",
//   "square roots complex number",
//   "complex roots regular polygon",
//   "primitive root of unity",
//   "De Moivre proof",
//   "trigonometric form powers",
//   "complex number root formula"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — aggregation: worked powers examples
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">z</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">n</th>
//       <th style="${tableHeaders.aggregation}">r, θ</th>
//       <th style="${tableHeaders.aggregation}">r&#x207F; cis(nθ)</th>
//       <th style="${tableHeaders.aggregation}">Result</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 + i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">10</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√2, &nbsp;45°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(√2)¹⁰ cis(450°) = 32 cis(90°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">32i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√3 − i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, &nbsp;−30°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁶ cis(−180°) = 64 · (−1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−64</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 cis(30°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, &nbsp;30°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁶ cis(180°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−64</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3 cis(60°)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−2</td>
//       <td style="padding: 12px 15px; color: #34495e;">3, &nbsp;60°</td>
//       <td style="padding: 12px 15px; color: #34495e;">3⁻² cis(−120°) = (1⁄9) cis(−120°)</td>
//       <td style="padding: 12px 15px; color: #34495e;">−1⁄18 − (√3⁄18) i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — aggregation: geometric structure of n-th roots
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Angular separation</th>
//       <th style="${tableHeaders.aggregation}">Polygon shape on the circle of radius R&#x141;ⁿ</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">180°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two diametrically opposite points (a line segment through the origin)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">120°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">90°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">72°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">regular pentagon</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">60°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">regular hexagon</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">general n</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">360°⁄n</td>
//       <td style="padding: 12px 15px; color: #34495e;">regular n-gon centered at origin</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: small-n roots of unity enumerated
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n</th>
//       <th style="${tableHeaders.aggregation}">n-th roots of unity (as cis)</th>
//       <th style="${tableHeaders.aggregation}">In algebraic form a + bi</th>
//       <th style="${tableHeaders.aggregation}">Polygon</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(180°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two points on the real axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(120°), cis(240°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;−1⁄2 + (√3⁄2)i, &nbsp;−1⁄2 − (√3⁄2)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(90°), cis(180°), cis(270°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;i, &nbsp;−1, &nbsp;−i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
//       <td style="padding: 12px 15px; color: #34495e;">cis(60°k), k = 0…5</td>
//       <td style="padding: 12px 15px; color: #34495e;">1, &nbsp;1⁄2 + (√3⁄2)i, &nbsp;−1⁄2 + (√3⁄2)i, &nbsp;−1, &nbsp;−1⁄2 − (√3⁄2)i, &nbsp;1⁄2 − (√3⁄2)i</td>
//       <td style="padding: 12px 15px; color: #34495e;">regular hexagon</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: forward (powers) vs reverse (roots) De Moivre
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Aspect</th>
//       <th style="${tableHeaders.summary}">Forward direction&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(powers)</span></th>
//       <th style="${tableHeaders.summary}">Reverse direction&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(n-th roots)</span></th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Question</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">given z, what is zⁿ ?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">given w, what are the z with zⁿ = w ?</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Formula</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = rⁿ cis(nθ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z&#x2096; = R&#x141;ⁿ cis((φ + 360°k) ⁄ n), k = 0…n−1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus operation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r → rⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(raise to nth power)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R → R&#x141;ⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(take positive nth root)</span></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument operation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ → nθ&nbsp;&nbsp;<span style="font-size: 13px;">(multiply by n)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">φ → (φ + 360°k) ⁄ n&nbsp;&nbsp;<span style="font-size: 13px;">(divide, then shift by k turns)</span></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Number of results</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly 1 (a single value)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n (distinct roots)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric picture</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single point at distance rⁿ from the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertices of a regular n-gon on the circle of radius R&#x141;ⁿ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Worked example</td>
//       <td style="padding: 12px 15px; color: #34495e;">(1 + i)¹⁰ = 32i&nbsp;&nbsp;<span style="font-size: 13px;">(one answer)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">z⁴ = −16: four roots √2(±1 ± i)&nbsp;&nbsp;<span style="font-size: 13px;">(a square)</span></td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj11 added) ----------


// // formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj2, obj6, obj8, obj9)
// const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — the representation De Moivre's theorem operates on
// - [Modulus](!/complex-numbers/definitions#modulus) — raised to the $n$th power
// - [Argument](!/complex-numbers/definitions#argument) — multiplied by $n$
// - [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — found using the theorem's inverse`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Introduction to De Moivre's Theorem`,
//   before: ``,
//   content: `Raising complex numbers to powers in [algebraic form](!/complex-numbers/algebraic-form) quickly becomes unmanageable. Squaring $z = a + bi$ requires expanding $(a + bi)^2 = a^2 + 2abi + b^2i^2 = (a^2 - b^2) + 2abi$. Cubing demands multiplying this result by $a + bi$ again. By the time we reach $z^{10}$ or $z^{100}$, the algebraic approach drowns in computation.

// The [trigonometric form](!/complex-numbers/trigonometric-form) offers rescue. When $z = r\\text{cis}\\theta$, multiplication becomes elegant: multiply moduli, add arguments. Squaring gives $z^2 = r^2\\text{cis}(2\\theta)$. Cubing gives $z^3 = r^3\\text{cis}(3\\theta)$. The pattern suggests a general rule — and De Moivre's theorem confirms it.

// Abraham de Moivre, a French mathematician living in England, discovered this relationship in the early eighteenth century. Though he never stated the theorem in its modern form, his work on probability and trigonometric identities laid the foundation. The theorem bearing his name connects complex exponentiation to the simple operation of multiplying an angle by an integer.

// De Moivre's theorem stands among the most useful results in complex analysis. It reduces high powers to trivial calculations, enables extraction of roots, derives trigonometric identities, and appears throughout physics and engineering wherever oscillations and rotations arise.`,
//   after: ``,
//   link: '',
// },
  

//     obj2: {
//   title: `De Moivre's Formula`,
//   before: ``,
//   content: `The theorem states a precise relationship between powers and angles. For any integer $n$:

// @academic[formula_callout:De Moivre's Theorem
// $$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$$
// /complex-numbers/formulas#de_moivres_theorem]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Raise $\\text{cis}\\theta$ to the $n$-th power, and the result is $\\text{cis}(n\\theta)$. The angle simply multiplies by $n$. No expansion, no collecting terms, no tracking powers of $i$ — just multiply the argument.

// In the condensed notation: $(\\text{cis}\\theta)^n = \\text{cis}(n\\theta)$.

// The formula extends naturally to complex numbers with arbitrary [modulus](!/complex-numbers/absolute-value). If $z = r\\text{cis}\\theta$, then:

// $$z^n = (r\\text{cis}\\theta)^n = r^n\\text{cis}(n\\theta)$$

// The modulus raises to the $n$-th power while the argument multiplies by $n$. Both operations are elementary. The number $2\\text{cis}(30°)$ raised to the sixth power becomes $2^6\\text{cis}(180°) = 64\\text{cis}(180°) = -64$. What would require extensive algebra in rectangular form reduces to mental arithmetic in trigonometric form.

// The formula works for negative integers as well. Since $z^{-n} = 1/z^n$, we have:

// $$z^{-n} = r^{-n}\\text{cis}(-n\\theta)$$

// Negative exponents invert the modulus and negate the angle multiplier, maintaining the same structural simplicity.`,
//   after: ``,
//   link: '',
// },


   

//     obj3: {
//   title: `Proof of De Moivre's Theorem`,
//   before: ``,
//   content: `Mathematical induction establishes De Moivre's theorem for positive integers. The proof builds from the multiplication rule for trigonometric form: when two complex numbers multiply, their moduli multiply and their arguments add.

// The base case $n = 1$ holds trivially: $(\\cos\\theta + i\\sin\\theta)^1 = \\cos(1 \\cdot \\theta) + i\\sin(1 \\cdot \\theta)$.

// For the inductive step, assume the formula holds for $n = k$:

// $$(\\cos\\theta + i\\sin\\theta)^k = \\cos(k\\theta) + i\\sin(k\\theta)$$

// We must prove it holds for $n = k + 1$. Multiply both sides by $\\cos\\theta + i\\sin\\theta$:

// $$(\\cos\\theta + i\\sin\\theta)^{k+1} = (\\cos(k\\theta) + i\\sin(k\\theta))(\\cos\\theta + i\\sin\\theta)$$

// The right side is a product of two numbers in trigonometric form. By the multiplication rule, we add arguments:

// $$= \\cos(k\\theta + \\theta) + i\\sin(k\\theta + \\theta) = \\cos((k+1)\\theta) + i\\sin((k+1)\\theta)$$

// This completes the induction. The theorem holds for all positive integers.

// Extension to negative integers follows from the reciprocal. For $n > 0$:

// $$z^{-n} = \\frac{1}{z^n} = \\frac{1}{r^n\\text{cis}(n\\theta)} = \\frac{1}{r^n} \\cdot \\text{cis}(-n\\theta) = r^{-n}\\text{cis}(-n\\theta)$$

// The formula $z^n = r^n\\text{cis}(n\\theta)$ thus holds for all integers $n$, positive, negative, or zero.`,
//   after: ``,
//   link: '',
// },


    

//     obj4: {
//   title: `Applying De Moivre's Theorem to Powers`,
//   before: ``,
//   content: `Computing high powers follows a three-step procedure. First convert to trigonometric form, then apply De Moivre's formula, finally convert back to algebraic form if required.

// Consider $(1 + i)^{10}$. 

// Step 1: Convert $1 + i$ to trigonometric form. The modulus is $|1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$. The argument satisfies $\\tan\\theta = 1/1 = 1$ with the point in the first quadrant, giving $\\theta = 45° = \\pi/4$. Thus $1 + i = \\sqrt{2}\\text{cis}(45°)$.

// Step 2: Apply De Moivre's theorem.

// $$(1 + i)^{10} = (\\sqrt{2})^{10}\\text{cis}(10 \\times 45°) = 2^5\\text{cis}(450°) = 32\\text{cis}(450°)$$

// Since $450° = 360° + 90°$, the angle reduces to $90°$:

// $$= 32\\text{cis}(90°) = 32(\\cos 90° + i\\sin 90°) = 32(0 + i) = 32i$$

// Step 3: The answer $32i$ is already in algebraic form.

// Verification through direct calculation would require multiplying $1 + i$ by itself ten times — tedious and error-prone. De Moivre's theorem completes the same computation in a few lines.

// Another example: find $(\\sqrt{3} - i)^6$. The modulus is $\\sqrt{3 + 1} = 2$. The argument, with $a = \\sqrt{3} > 0$ and $b = -1 < 0$, lies in the fourth quadrant: $\\theta = -30°$. So $\\sqrt{3} - i = 2\\text{cis}(-30°)$, and:

// $$(\\sqrt{3} - i)^6 = 2^6\\text{cis}(-180°) = 64\\text{cis}(-180°) = 64(-1) = -64$$`,
//   after: ``,
//   link: '',
// },

   
//     obj5: {
//   title: `Introduction to $n$-th Roots`,
//   before: ``,
//   content: `De Moivre's theorem runs in reverse to solve equations of the form $z^n = w$. Given a complex number $w$, what values of $z$ satisfy this equation? The answer reveals surprising multiplicity: every nonzero complex number has exactly $n$ distinct $n$-th roots.

// Real number experience suggests uniqueness. The equation $x^3 = 8$ has one real solution: $x = 2$. But in $\\mathbb{C}$, the equation $z^3 = 8$ has three solutions. The cube root of $8$ is not just $2$ but three different complex numbers, each of which cubes to $8$.

// Where do these extra roots come from? The key lies in angle periodicity. Adding $360°$ (or $2\\pi$ radians) to any argument produces the same complex number: $\\text{cis}(\\theta) = \\text{cis}(\\theta + 360°)$. When we write $w = R\\text{cis}\\phi$, we could equally write $w = R\\text{cis}(\\phi + 360°)$ or $w = R\\text{cis}(\\phi + 720°)$.

// Now suppose $z^n = w$ with $z = r\\text{cis}\\alpha$. By De Moivre's theorem, $r^n\\text{cis}(n\\alpha) = R\\text{cis}\\phi$. Matching moduli gives $r = R^{1/n}$. Matching arguments gives $n\\alpha = \\phi + 360°k$ for some integer $k$, so $\\alpha = \\frac{\\phi + 360°k}{n}$.

// Different values of $k$ yield different angles $\\alpha$. As $k$ runs from $0$ to $n-1$, we obtain $n$ distinct arguments. Beyond $k = n-1$, the angles repeat modulo $360°$. Exactly $n$ roots exist, no more, no fewer.`,
//   after: ``,
//   link: '',
// },

  

//     obj6: {
//   title: `The Formula for $n$-th Roots`,
//   before: ``,
//   content: `Let $w = R\\text{cis}\\phi$ be any nonzero complex number. The $n$-th roots of $w$ — all solutions to $z^n = w$ — are given by:

// @academic[formula_callout:Nth Roots Formula
// $$z_k = R^{1/n} \\bigl[\\cos\\!\\left(\\tfrac{\\phi + 2\\pi k}{n}\\right) + i\\sin\\!\\left(\\tfrac{\\phi + 2\\pi k}{n}\\right)\\bigr], \\quad k = 0, 1, \\ldots, n-1$$
// /complex-numbers/formulas#nth_roots_formula]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// In degree measure:

// $$z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right) \\quad \\text{for } k = 0, 1, 2, \\ldots, n-1$$

// Each root has the same modulus: $|z_k| = R^{1/n}$, the positive real $n$-th root of the original modulus. The roots differ only in their arguments.

// The first root ($k = 0$) has argument $\\phi/n$, the original angle divided by $n$. Each subsequent root adds $360°/n$ to the argument. The $n$ roots space themselves evenly around the circle of radius $R^{1/n}$.

// Consider finding the cube roots of $8$. Write $8 = 8\\text{cis}(0°)$, so $R = 8$ and $\\phi = 0°$. The formula gives:

// $$z_k = 8^{1/3}\\text{cis}\\left(\\frac{0° + 360°k}{3}\\right) = 2\\text{cis}(120°k)$$

// For $k = 0$: $z_0 = 2\\text{cis}(0°) = 2$.
// For $k = 1$: $z_1 = 2\\text{cis}(120°) = 2(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i) = -1 + \\sqrt{3}i$.
// For $k = 2$: $z_2 = 2\\text{cis}(240°) = 2(-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i) = -1 - \\sqrt{3}i$.

// Three roots: $2$, $-1 + \\sqrt{3}i$, and $-1 - \\sqrt{3}i$. Each cubes to $8$.`,
//   after: ``,
//   link: '',
// },

  

//     obj7: {
//   title: `Geometric Interpretation of Roots`,
//   before: ``,
//   content: `The $n$-th roots of any complex number arrange themselves with perfect geometric regularity. Plotting them on the [complex plane](!/complex-numbers/geometric-representation) reveals a pattern of elegant symmetry.

// All $n$ roots share the same modulus $R^{1/n}$, placing them on a circle centered at the origin with that radius. They do not cluster or scatter randomly — they distribute themselves at equal angular intervals around this circle.

// The angular separation between consecutive roots is exactly $\\frac{360°}{n}$ (or $\\frac{2\\pi}{n}$ radians). The cube roots of any number sit $120°$ apart. Fourth roots sit $90°$ apart. Fifth roots sit $72°$ apart. This uniform spacing holds regardless of which number we take roots of — only the radius and starting angle vary.

// The roots form vertices of a regular $n$-gon inscribed in the circle. Cube roots give an equilateral triangle. Fourth roots give a square. Fifth roots give a regular pentagon. The polygon may appear rotated depending on the argument of the original number, but its shape is always perfectly regular.

// This geometric picture aids computation and verification. If one root is known, the others follow by rotating $360°/n$ around the origin. If roots fail to form a regular polygon, an error has occurred. The visual pattern provides both a computational shortcut and a consistency check.

// The [conjugate](!/complex-numbers/complex-conjugate) relationship appears when the original number $w$ is real and positive. In that case $\\phi = 0°$, and the roots distribute symmetrically about the real axis. Complex roots come in conjugate pairs, with the real axis serving as a line of mirror symmetry.`,
//   after: ``,
//   link: '',
// },
  

//     obj8: {
//   title: `Roots of Unity`,
//   before: ``,
//   content: `The $n$-th roots of unity — solutions to $z^n = 1$ — form a special case of fundamental importance. Since $1 = 1\\text{cis}(0°)$, the formula simplifies:

// @academic[formula_callout:Roots of Unity
// $$z_k = e^{i \\, 2\\pi k / n}, \\quad k = 0, 1, \\ldots, n-1$$
// /complex-numbers/formulas#roots_of_unity]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// All roots of unity have modulus $1$ — they lie on the unit circle. Their arguments are multiples of $\\frac{360°}{n}$, dividing the circle into $n$ equal arcs.

// The root $z_0 = \\text{cis}(0°) = 1$ always appears. Every integer power of $1$ equals $1$, making $1$ an $n$-th root of unity for every $n$.

// The fourth roots of unity illustrate the pattern: $z_0 = 1$, $z_1 = i$, $z_2 = -1$, $z_3 = -i$. These four points mark the cardinal directions on the unit circle, forming a square. Each satisfies $z^4 = 1$.

// The sixth roots of unity are $1$, $\\text{cis}(60°)$, $\\text{cis}(120°)$, $-1$, $\\text{cis}(240°)$, $\\text{cis}(300°)$. In algebraic form: $1$, $\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $-1$, $-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$, $\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$. They form a regular hexagon on the unit circle.

// The primitive $n$-th root of unity, denoted $\\omega = \\text{cis}\\left(\\frac{2\\pi}{n}\\right)$, generates all others through its powers. Since $z_k = \\omega^k$, the complete set of $n$-th roots of unity is $\\{1, \\omega, \\omega^2, \\ldots, \\omega^{n-1}\\}$. This generator perspective connects roots of unity to group theory and number theory.`,
//   after: ``,
//   link: '',
// },

// notation: {
//   title: `Notation for $n$-th Roots`,
//   lead: `Root-finding invents three marks of its own: the running label that names each answer, the Greek letter that generates them all, and a fractional exponent that means one thing on positive reals and $n$ things on complex numbers.`,
//   inherited: `$z$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $\\operatorname{cis}$ from the [trigonometric form](!/complex-numbers/trigonometric-form#notation), $e^{i\\theta}$ and the periodic exponent from the [exponential form](!/complex-numbers/exponential-form#notation), the conjugate bar from [its page](!/complex-numbers/complex-conjugate#notation).`,
//   entries: [
//     {
//       id: 'z-k-roots',
//       tex: `$z_k$`,
//       read: `z sub k — the k-th root`,
//       means: `The enumeration subscript with a job description: $k$ runs $0, 1, \\ldots, n-1$, one label per root — see **The Formula for n-th Roots** above. Beyond $k = n-1$ the labels wrap ($z_n$ would repeat $z_0$), which is exactly why the list stops.`,
//       cases: `$k = 0$ marks the principal root, argument $\\phi/n$; the target number wears capitals to stay distinct — $w = R\\operatorname{cis}\\phi$ in, $z_k$ out. The same enumeration job as [quadratic roots](!/algebra/equations/quadratic#notation), here with a running range.`,
//       confusedWith: `A power. $z_k$ is the $k$-th **label**, $z^k$ the $k$-th **power** — subscript versus superscript, and roots of unity put both in one equation: $z_k = \\omega^k$.`,
//     },
//     {
//       id: 'omega-unity',
//       tex: `$\\omega$`,
//       read: `omega — the primitive root of unity`,
//       means: `One letter generates them all: $\\omega = \\operatorname{cis}(2\\pi/n)$, and the full set of $n$-th roots of unity is $\\{1, \\omega, \\omega^2, \\ldots, \\omega^{n-1}\\}$ — **Roots of Unity** above. The convention travels intact into group theory, number theory and Fourier analysis.`,
//       cases: `The bare letter assumes context fixes $n$; texts juggling several orders subscript it — $\\omega_n = e^{2\\pi i/n}$, the spelling signal processing uses for the DFT's twiddle factors.`,
//       confusedWith: `The letter $w$. In handwriting $\\omega$ and $w$ collapse into each other — and this very page uses $w$ for the number whose roots are sought; keeping the Greek curl visible is not pedantry here.`,
//       sameGlyphElsewhere: `Physics' angular frequency — the $\\omega$ of $Ae^{i\\omega t}$ in the [exponential form's](!/complex-numbers/exponential-form#notation) engineering costume — an unrelated job for the same letter.`,
//     },
//     {
//       id: 'fractional-exponent-roots',
//       tex: `$R^{1/n}$ · $w^{1/n}$`,
//       read: `R to the one over n`,
//       means: `Two bases, two behaviors. On the positive real $R$, the [fractional exponent](!/algebra/powers/rational-exponents) means the single positive root — what makes $R^{1/n}$ safe in the roots formula. On a complex $w$, the same exponent is $n$-valued: $w^{1/n}$ without a chosen branch names all $n$ roots at once.`,
//       cases: `The formula splits the jobs deliberately: single-valued $R^{1/n}$ for the modulus, the $+2\\pi k$ in the angle for the multiplicity — multivaluedness lives in the [periodic exponent](!/complex-numbers/exponential-form#notation), never in the real root.`,
//       confusedWith: `The radical habit. $\\sqrt[3]{8} = 2$ on the real line, but "the" cube root of $8i$ does not exist — three do; importing the single-answer instinct from [real radicals](!/algebra/roots/properties#notation) is how the other $n - 1$ roots vanish from solutions.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },
  
//     obj9: {
//   title: `Properties of Roots of Unity`,
//   before: ``,
//   content: `The $n$-th roots of unity satisfy algebraic identities that reflect their geometric symmetry. These properties appear throughout mathematics, from polynomial factorization to Fourier analysis.

// The sum of all $n$-th roots of unity equals zero:

// @academic[formula_callout:Sum of Roots of Unity
// $$\\sum_{k=0}^{n-1} e^{i \\, 2\\pi k / n} = 0 \\quad (n \\geq 2)$$
// /complex-numbers/formulas#sum_of_roots_of_unity]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Geometrically, the roots form a regular polygon centered at the origin. Their vector sum — placing all arrows tip to tail — returns to the starting point, yielding zero. Algebraically, this is the sum of a geometric series with ratio $\\omega \\neq 1$: $\\frac{1 - \\omega^n}{1 - \\omega} = \\frac{1 - 1}{1 - \\omega} = 0$.

// The product of all $n$-th roots of unity follows a pattern:

// $$\\prod_{k=0}^{n-1} z_k = (-1)^{n+1}$$

// For odd $n$, the product is $1$. For even $n$, the product is $-1$. This connects to the constant term in the polynomial $z^n - 1$, which factors as $(z - z_0)(z - z_1)\\cdots(z - z_{n-1})$.

// When $n \\geq 2$, complex roots of unity come in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $\\omega^k$ is a root, so is $\\overline{\\omega^k} = \\omega^{n-k}$. The roots $\\omega$ and $\\omega^{n-1}$ are conjugates; $\\omega^2$ and $\\omega^{n-2}$ are conjugates; and so on. Only $z = 1$ (always) and $z = -1$ (when $n$ is even) sit on the real axis without conjugate partners among the roots.

// These symmetries constrain the algebraic behavior of expressions involving roots of unity and simplify many calculations.`,
//   after: ``,
//   link: '',
// },
  
// obj10: {
//   title: `Worked Examples`,
//   before: ``,
//   content: `Concrete examples consolidate the root-finding technique. Each follows the same pattern: express the target in trigonometric form, apply the formula, enumerate all $n$ roots.

// **Square roots of the imaginary unit:** Solve $z^2 = i$.

// Write $i = 1\\text{cis}(90°)$. The roots are $z_k = 1^{1/2}\\text{cis}\\left(\\frac{90° + 360°k}{2}\\right)$ for $k = 0, 1$.

// $z_0 = \\text{cis}(45°) = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i$

// $z_1 = \\text{cis}(225°) = -\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}i$

// Two roots, opposite each other on the unit circle.

// **Cube roots of negative eight:** Solve $z^3 = -8$.

// Write $-8 = 8\\text{cis}(180°)$. The roots are $z_k = 2\\text{cis}\\left(\\frac{180° + 360°k}{3}\\right)$ for $k = 0, 1, 2$.

// $z_0 = 2\\text{cis}(60°) = 1 + \\sqrt{3}i$

// $z_1 = 2\\text{cis}(180°) = -2$

// $z_2 = 2\\text{cis}(300°) = 1 - \\sqrt{3}i$

// Three roots forming an equilateral triangle with radius $2$.

// **Fourth roots of unity:** Solve $z^4 = 1$.

// Write $1 = 1\\text{cis}(0°)$. The roots are $z_k = \\text{cis}(90°k)$ for $k = 0, 1, 2, 3$.

// $z_0 = 1$, $z_1 = i$, $z_2 = -1$, $z_3 = -i$

// A square on the unit circle at the four cardinal points.

// **Fifth roots of thirty-two:** Solve $z^5 = 32$.

// Write $32 = 32\\text{cis}(0°)$. The roots are $z_k = 2\\text{cis}(72°k)$ for $k = 0, 1, 2, 3, 4$.

// $z_0 = 2$, $z_1 = 2\\text{cis}(72°)$, $z_2 = 2\\text{cis}(144°)$, $z_3 = 2\\text{cis}(288°)$, $z_4 = 2\\text{cis}(288°)$

// A regular pentagon with radius $2$, one vertex on the positive real axis.`,
//   after: ``,
//   link: '',
// },
//     obj11:{
//       title:`Summary: Forward and Reverse Directions of De Moivre's Theorem`,
//       content:`De Moivre's theorem operates in two directions. Run forward, it turns a complex number into its $n$th power — a single answer obtained by raising the [modulus](!/complex-numbers/absolute-value) and multiplying the [argument](!/complex-numbers/trigonometric-form). Run in reverse, it produces every $n$th root of a given number — $n$ distinct values arranged as a regular polygon. The table below collects both directions side by side: formula, what happens to modulus and argument, how many results to expect, and the geometric picture each direction draws on the complex plane.`,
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
//   title: "Powers and Roots Made Simple",
//   content: `
//   Computing $(1 + i)^{100}$ through repeated multiplication would fill pages with tedious algebra. Yet the answer emerges in seconds using De Moivre's theorem — a formula that transforms exponentiation into elementary arithmetic on angles and lengths. This same principle runs in reverse to extract roots, revealing that every nonzero complex number has exactly $n$ distinct $n$-th roots, arranged in perfect geometric symmetry around the origin.
//   `
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is De Moivre's theorem?",
//     answer: "De Moivre's theorem states that (cos θ + i sin θ)^n = cos(nθ) + i sin(nθ) for any integer n. In compact notation, (cis θ)^n = cis(nθ). The angle simply multiplies by the exponent, making complex powers trivial to compute in trigonometric form."
//   },
//   obj2: {
//     question: "How do you apply De Moivre's theorem to complex powers?",
//     answer: "Convert the complex number to trigonometric form z = r·cis θ, then apply the formula: z^n = r^n·cis(nθ). The modulus raises to the nth power and the argument multiplies by n. Finally, convert back to algebraic form if needed."
//   },
//   obj3: {
//     question: "Does De Moivre's theorem work for negative exponents?",
//     answer: "Yes. For negative integers, z^(-n) = r^(-n)·cis(-nθ). The modulus inverts and the argument multiplies by the negative exponent. The same structural simplicity applies to all integer powers, positive or negative."
//   },
//   obj4: {
//     question: "How do you prove De Moivre's theorem?",
//     answer: "The proof uses mathematical induction. The base case n = 1 is trivial. For the inductive step, multiply (cis θ)^k by cis θ, which adds arguments to give cis((k+1)θ). Extension to negative integers follows from the reciprocal relationship z^(-n) = 1/z^n."
//   },
//   obj5: {
//     question: "How many nth roots does a complex number have?",
//     answer: "Every nonzero complex number has exactly n distinct nth roots. They all have the same modulus R^(1/n) and are evenly spaced around a circle, with arguments differing by 360°/n. The roots form vertices of a regular n-gon."
//   },
//   obj6: {
//     question: "What is the formula for nth roots of a complex number?",
//     answer: "For w = R·cis φ, the n roots are z_k = R^(1/n)·cis((φ + 360°k)/n) for k = 0, 1, ..., n-1. Each value of k gives a distinct root. Beyond k = n-1, the angles repeat and no new roots appear."
//   },
//   obj7: {
//     question: "Why do nth roots form a regular polygon?",
//     answer: "All n roots share the same modulus R^(1/n), placing them on a circle. Consecutive roots differ in argument by exactly 360°/n, spacing them evenly. This uniform distribution around the circle creates vertices of a regular n-gon."
//   },
//   obj8: {
//     question: "What are the roots of unity?",
//     answer: "The nth roots of unity are the n solutions to z^n = 1. They are z_k = cis(360°k/n) for k = 0, 1, ..., n-1. All lie on the unit circle and form a regular n-gon. The root ω = cis(360°/n) generates all others as powers: 1, ω, ω², ..., ω^(n-1)."
//   },
//   obj9: {
//     question: "What is a primitive root of unity?",
//     answer: "The primitive nth root of unity is ω = cis(2π/n) = cis(360°/n). It generates all other nth roots through its powers: the complete set is {1, ω, ω², ..., ω^(n-1)}. This generator connects roots of unity to group theory."
//   },
//   obj10: {
//     question: "What is the sum of all nth roots of unity?",
//     answer: "The sum of all nth roots of unity equals zero: 1 + ω + ω² + ... + ω^(n-1) = 0. Geometrically, the roots form a regular polygon centered at the origin, so their vector sum returns to zero. This is a geometric series with ratio ω ≠ 1."
//   },
//   obj11: {
//     question: "What is the product of all nth roots of unity?",
//     answer: "The product of all nth roots of unity is (-1)^(n+1). For odd n, the product is 1. For even n, the product is -1. This relates to the constant term of the polynomial z^n - 1."
//   },
//   obj12: {
//     question: "What are the fourth roots of unity?",
//     answer: "The fourth roots of unity are 1, i, -1, and -i. They sit at 0°, 90°, 180°, and 270° on the unit circle, forming a square. Each satisfies z⁴ = 1."
//   },
//   obj13: {
//     question: "How do you find the cube roots of a negative number?",
//     answer: "Write the negative number in trigonometric form with argument 180°. For -8 = 8·cis(180°), the cube roots are 2·cis((180° + 360°k)/3) for k = 0, 1, 2, giving 2·cis(60°), 2·cis(180°) = -2, and 2·cis(300°). One root is real (-2), and two are complex conjugates."
//   },
//   obj14: {
//     question: "What are the square roots of i?",
//     answer: "Write i = 1·cis(90°). The square roots are cis(45°) and cis(225°), which equal (√2/2)(1 + i) and (√2/2)(-1 - i). They are opposite each other on the unit circle, separated by 180°."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "De Moivre's Theorem",
//     "description": "Master De Moivre's theorem for complex powers and roots. Learn the formula (cis θ)^n = cis(nθ), find nth roots of any complex number, and explore roots of unity with geometric interpretations.",
//     "url": "https://www.learnmathclass.com/complex-numbers/demoivre-theorem",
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
//       "name": "De Moivre's Theorem"
//     },
//     "teaches": [
//       "De Moivre's formula for complex powers",
//       "Proof of De Moivre's theorem by induction",
//       "Computing high powers of complex numbers",
//       "Formula for nth roots of complex numbers",
//       "Geometric interpretation of roots as regular polygons",
//       "Roots of unity and their properties",
//       "Primitive roots of unity and generation",
//       "Side-by-side comparison of the forward (powers) and reverse (roots) directions of the theorem"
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
//         "name": "De Moivre's Theorem",
//         "item": "https://www.learnmathclass.com/complex-numbers/demoivre-theorem"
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
//     obj4Table,
//     obj7Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "De Moivre's Theorem: Powers & Roots of ℂ | Learn Math Class",
//       description: "Master De Moivre's theorem for complex powers and roots. Learn the formula (cis θ)^n = cis(nθ), find nth roots of any complex number, and explore roots of unity with geometric interpretations.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/demoivre-theorem",
//       name: "De Moivre's Theorem"
//     },
//   }
// }
//    }



// export default function DeMoivreTheoremPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj4Table,
//   obj7Table,
//   obj8Table,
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
//             key={'obj8-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj8Table }}
//           />,
//         ]
//     },
//     {
//         id:'notation',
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Demoivre Theorem</h1>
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
import deMoivreDiagrams from '@/app/components/calculators/complex-numbers/deMoivreDiagrams'
import renderComplexRoots from '@/app/utils/illustrations/complex-numbers/plane/complexRoots'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import FormulaAnatomy from '@/app/components/infographics/FormulaAnatomy/FormulaAnatomy'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Applying De Moivre's Theorem to Powers"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"n","type":"text"},{"id":"c2","name":"r, θ","type":"text"},{"id":"c3","name":"rⁿ cis(nθ)","type":"text"},{"id":"c4","name":"Result","type":"text"}],"items":[{"id":"r1","name":"1 + i","values":{"c1":"10","c2":"√2, 45°","c3":"(√2)¹⁰ cis(450°) = 32 cis(90°)","c4":"32i"}},{"id":"r2","name":"√3 − i","values":{"c1":"6","c2":"2, −30°","c3":"2⁶ cis(−180°) = 64 · (−1)","c4":"−64"}},{"id":"r3","name":"2 cis(30°)","values":{"c1":"6","c2":"2, 30°","c3":"2⁶ cis(180°)","c4":"−64"}},{"id":"r4","name":"3 cis(60°)","values":{"c1":"−2","c2":"3, 60°","c3":"3⁻² cis(−120°) = (1⁄9) cis(−120°)","c4":"−1⁄18 − (√3⁄18) i"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Forward and Reverse Directions of De Moivre's Theorem"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Forward direction (powers)","type":"text"},{"id":"c2","name":"Reverse direction (n-th roots)","type":"text"}],"items":[{"id":"r1","name":"Question","values":{"c1":"given z, what is zⁿ ?","c2":"given w, what are the z with zⁿ = w ?"}},{"id":"r2","name":"Formula","values":{"c1":"zⁿ = rⁿ cis(nθ)","c2":"zₖ = R$^{1/n}$ cis((φ + 360°k) ⁄ n), k = 0…n−1"}},{"id":"r3","name":"Modulus operation","values":{"c1":"r → rⁿ (raise to nth power)","c2":"R → R$^{1/n}$ (take positive nth root)"}},{"id":"r4","name":"Argument operation","values":{"c1":"θ → nθ (multiply by n)","c2":"φ → (φ + 360°k) ⁄ n (divide, then shift by k turns)"}},{"id":"r5","name":"Number of results","values":{"c1":"exactly 1 (a single value)","c2":"exactly n (distinct roots)"}},{"id":"r6","name":"Geometric picture","values":{"c1":"a single point at distance rⁿ from the origin","c2":"vertices of a regular n-gon (n ≥ 3) on the circle of radius R$^{1/n}$"}},{"id":"r7","name":"Worked example","values":{"c1":"(1 + i)¹⁰ = 32i (one answer)","c2":"z⁴ = −16: four roots √2(±1 ± i) (a square)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Roots of Unity"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n","features":[{"id":"c1","name":"n-th roots of unity (as cis)","type":"text"},{"id":"c2","name":"In algebraic form a + bi","type":"text"},{"id":"c3","name":"Polygon","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"cis(0°), cis(180°)","c2":"1, −1","c3":"two points on the real axis"}},{"id":"r2","name":"3","values":{"c1":"cis(0°), cis(120°), cis(240°)","c2":"1, −1⁄2 + (√3⁄2)i, −1⁄2 − (√3⁄2)i","c3":"equilateral triangle"}},{"id":"r3","name":"4","values":{"c1":"cis(0°), cis(90°), cis(180°), cis(270°)","c2":"1, i, −1, −i","c3":"square"}},{"id":"r4","name":"6","values":{"c1":"cis(60°k), k = 0…5","c2":"1, 1⁄2 + (√3⁄2)i, −1⁄2 + (√3⁄2)i, −1, −1⁄2 − (√3⁄2)i, 1⁄2 − (√3⁄2)i","c3":"regular hexagon"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Geometric Interpretation of Roots"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n","features":[{"id":"c1","name":"Angular separation","type":"text"},{"id":"c2","name":"Polygon shape on the circle of radius R$^{1/n}$","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"180°","c2":"two diametrically opposite points (a line segment through the origin)"}},{"id":"r2","name":"3","values":{"c1":"120°","c2":"equilateral triangle"}},{"id":"r3","name":"4","values":{"c1":"90°","c2":"square"}},{"id":"r4","name":"5","values":{"c1":"72°","c2":"regular pentagon"}},{"id":"r5","name":"6","values":{"c1":"60°","c2":"regular hexagon"}},{"id":"r6","name":"general n","values":{"c1":"360°⁄n","c2":"regular n-gon centered at origin (n ≥ 3)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Raise a complex number to a power with De Moivre's theorem", href: "/complex-numbers/methods/de-moivre-powers", desc: "Write the number in polar form, raise the modulus to the power, multiply the angle by it, and convert back.", level: "composite", here: "#4" },
      { skill: "Find the nth roots of a complex number", href: "/complex-numbers/methods/nth-roots", desc: "Write $w$ in polar form, take the real $n$th root of its modulus, and spread $n$ angles $\\frac{\\varphi + 2\\pi k}{n}$ evenly around the circle.", level: "composite", here: "#6" },
    ] },
    { title: "More complex number methods", items: [
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy" },
      { skill: "Multiply and divide complex numbers in polar form", href: "/complex-numbers/methods/multiply-divide-polar", desc: "Multiply or divide the moduli, add or subtract the arguments, and bring the angle back into $(-\\pi, \\pi]$.", level: "composite" },
      { skill: "Find the square roots of a complex number", href: "/complex-numbers/methods/complex-square-roots", desc: "Set $(x + yi)^2 = a + bi$, use $x^2 - y^2 = a$ and $x^2 + y^2 = |w|$, and pick the signs from $2xy = b$.", level: "composite" },
      { skill: "Find all complex roots of a polynomial", href: "/complex-numbers/methods/polynomial-complex-roots", desc: "Expect $n$ roots, peel off a real root or a conjugate pair by division, and solve the last quadratic over the complex numbers.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/demoivre-theorem')

 // Surfaced on the /complex-numbers hub via buildSectionData extraction.
 const hubMeta = {
   name: 'De Moivre Theorem',
   hubDescription: "De Moivre's theorem (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ turns powers of complex numbers into simple multiplication of the angle. The page proves the theorem, applies it to powers, then runs it in reverse to find all nth roots of a complex number, with roots of unity, their geometry and worked examples.",
   svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="36.0" x2="70" y2="36.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="66" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="69" y="34.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><circle cx="40" cy="36" r="24" fill="none" stroke="#9DB8D6" stroke-width="1"/><polygon points="64.0,36.0 52.0,15.2 28.0,15.2 16.0,36.0 28.0,56.8 52.0,56.8" fill="#FDF0D5" fill-opacity="0.7" stroke="#854F0B" stroke-width="1.1"/><circle cx="64.0" cy="36.0" r="2.2" fill="#854F0B"/><circle cx="52.0" cy="15.215390309173472" r="2.2" fill="#854F0B"/><circle cx="28.000000000000007" cy="15.215390309173472" r="2.2" fill="#854F0B"/><circle cx="16.0" cy="36.0" r="2.2" fill="#854F0B"/><circle cx="27.99999999999999" cy="56.78460969082652" r="2.2" fill="#854F0B"/><circle cx="52.0" cy="56.78460969082653" r="2.2" fill="#854F0B"/><text x="40" y="76" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">z&#8319; = 1: six roots</text></svg>`,
 }

 const keyWords = [
  "De Moivre's theorem",
  "De Moivre's formula",
  "complex number powers",
  "nth roots complex numbers",
  "roots of unity",
  "cis theta power n",
  "(cos θ + i sin θ)^n",
  "find nth roots",
  "cube roots complex",
  "square roots complex number",
  "complex roots regular polygon",
  "primitive root of unity",
  "De Moivre proof",
  "trigonometric form powers",
  "complex number root formula"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: worked powers examples
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">z</th>
      <th style="${tableHeaders.aggregation} text-align: center;">n</th>
      <th style="${tableHeaders.aggregation}">r, θ</th>
      <th style="${tableHeaders.aggregation}">r&#x207F; cis(nθ)</th>
      <th style="${tableHeaders.aggregation}">Result</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 + i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">10</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√2, &nbsp;45°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(√2)¹⁰ cis(450°) = 32 cis(90°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">32i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√3 − i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, &nbsp;−30°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁶ cis(−180°) = 64 · (−1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−64</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 cis(30°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, &nbsp;30°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁶ cis(180°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−64</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3 cis(60°)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−2</td>
      <td style="padding: 12px 15px; color: #34495e;">3, &nbsp;60°</td>
      <td style="padding: 12px 15px; color: #34495e;">3⁻² cis(−120°) = (1⁄9) cis(−120°)</td>
      <td style="padding: 12px 15px; color: #34495e;">−1⁄18 − (√3⁄18) i</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: geometric structure of n-th roots
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Angular separation</th>
      <th style="${tableHeaders.aggregation}">Polygon shape on the circle of radius R<sup>1/n</sup></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">180°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two diametrically opposite points (a line segment through the origin)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">120°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">90°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">72°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">regular pentagon</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">60°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">regular hexagon</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">general n</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">360°⁄n</td>
      <td style="padding: 12px 15px; color: #34495e;">regular n-gon centered at origin (n ≥ 3)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: small-n roots of unity enumerated
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n</th>
      <th style="${tableHeaders.aggregation}">n-th roots of unity (as cis)</th>
      <th style="${tableHeaders.aggregation}">In algebraic form a + bi</th>
      <th style="${tableHeaders.aggregation}">Polygon</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(180°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two points on the real axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(120°), cis(240°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;−1⁄2 + (√3⁄2)i, &nbsp;−1⁄2 − (√3⁄2)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(0°), cis(90°), cis(180°), cis(270°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp;i, &nbsp;−1, &nbsp;−i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; color: #34495e;">cis(60°k), k = 0…5</td>
      <td style="padding: 12px 15px; color: #34495e;">1, &nbsp;1⁄2 + (√3⁄2)i, &nbsp;−1⁄2 + (√3⁄2)i, &nbsp;−1, &nbsp;−1⁄2 − (√3⁄2)i, &nbsp;1⁄2 − (√3⁄2)i</td>
      <td style="padding: 12px 15px; color: #34495e;">regular hexagon</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: forward (powers) vs reverse (roots) De Moivre
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Forward direction&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(powers)</span></th>
      <th style="${tableHeaders.summary}">Reverse direction&nbsp;&nbsp;<span style="font-weight: normal; font-size: 13px;">(n-th roots)</span></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Question</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">given z, what is zⁿ ?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">given w, what are the z with zⁿ = w ?</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = rⁿ cis(nθ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z&#x2096; = R<sup>1/n</sup> cis((φ + 360°k) ⁄ n), k = 0…n−1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus operation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r → rⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(raise to nth power)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">R → R<sup>1/n</sup>&nbsp;&nbsp;<span style="font-size: 13px;">(take positive nth root)</span></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument operation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ → nθ&nbsp;&nbsp;<span style="font-size: 13px;">(multiply by n)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">φ → (φ + 360°k) ⁄ n&nbsp;&nbsp;<span style="font-size: 13px;">(divide, then shift by k turns)</span></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Number of results</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly 1 (a single value)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n (distinct roots)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric picture</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single point at distance rⁿ from the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertices of a regular n-gon (n ≥ 3) on the circle of radius R<sup>1/n</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Worked example</td>
      <td style="padding: 12px 15px; color: #34495e;">(1 + i)¹⁰ = 32i&nbsp;&nbsp;<span style="font-size: 13px;">(one answer)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">z⁴ = −16: four roots √2(±1 ± i)&nbsp;&nbsp;<span style="font-size: 13px;">(a square)</span></td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj11 added) ----------


// formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj2, obj6, obj8, obj9)
// Concept introduction (section 1, "Introduction to De Moivre's Theorem") —
// template H, open question. Running instance: powers of z = 1 + i, which is
// √2 cis 45°; z⁸ = 16. Old obj1 text is kept in sectionsContent.obj1,
// unused; its fact aside and five passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPowerTable = ciTableOpen(['power', 'multiplied out', 'length (modulus)', 'angle (argument)']) +
  ciRow(['z', '1 + i', '√2', '45°']) +
  ciRow(['z²', '2i', '2', '90°'], { shade: true }) +
  ciRow(['z³', '−2 + 2i', '2√2', '135°']) +
  ciRow(['z⁴', '−4', '4', '180°'], { shade: true }) +
  ciRow(['z⁸', '16', '16', '360°'], { last: true, color: '#2563EB', cols: [2, 3] }) +
  '</tbody></table>'

const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — the representation De Moivre's theorem operates on
- [Modulus](!/complex-numbers/definitions#modulus) — raised to the $n$th power
- [Argument](!/complex-numbers/definitions#argument) — multiplied by $n$
- [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — found using the theorem's inverse`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Introduction to De Moivre's Theorem`,
  before: ``,
  content: `Raising complex numbers to powers in [algebraic form](!/complex-numbers/algebraic-form) quickly becomes unmanageable. Squaring $z = a + bi$ requires expanding $(a + bi)^2 = a^2 + 2abi + b^2i^2 = (a^2 - b^2) + 2abi$. Cubing demands multiplying this result by $a + bi$ again. By the time we reach $z^{10}$ or $z^{100}$, the algebraic approach drowns in computation.

The [trigonometric form](!/complex-numbers/trigonometric-form) offers rescue. When $z = r\\text{cis}\\theta$, multiplication becomes elegant: multiply moduli, add arguments. Squaring gives $z^2 = r^2\\text{cis}(2\\theta)$. Cubing gives $z^3 = r^3\\text{cis}(3\\theta)$. The pattern suggests a general rule — and De Moivre's theorem confirms it.


Abraham de Moivre, a French mathematician living in England, discovered this relationship in the early eighteenth century. Though he never stated the theorem in its modern form, his work on probability and trigonometric identities laid the foundation. The theorem bearing his name connects complex exponentiation to the simple operation of multiplying an angle by an integer.

De Moivre's theorem stands among the most useful results in complex analysis. It reduces high powers to trivial calculations, enables extraction of roots, derives trigonometric identities, and appears throughout physics and engineering wherever oscillations and rotations arise.

The identities come from computing the same power in two ways. Expanding $(\\cos\\theta + i\\sin\\theta)^3$ term by term gives the real part $\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta$, while De Moivre's theorem says the real part is $\\cos 3\\theta$. Replacing $\\sin^2\\theta$ by $1 - \\cos^2\\theta$ turns this into $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$, and the same comparison for any $n$ writes $\\cos n\\theta$ and $\\sin n\\theta$ as polynomials in $\\cos\\theta$ and $\\sin\\theta$.`,
  after: ``,
  link: '',
},
  

    obj2: {
  title: `De Moivre's Formula`,
  before: ``,
  content: `The theorem states a precise relationship between powers and angles. For any integer $n$:

@academic[formula_callout:De Moivre's Theorem
$$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$$
/complex-numbers/formulas#de_moivres_theorem]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Raise $\\text{cis}\\theta$ to the $n$-th power, and the result is $\\text{cis}(n\\theta)$. The angle simply multiplies by $n$. No expansion, no collecting terms, no tracking powers of $i$ — just multiply the argument.

In the condensed notation: $(\\text{cis}\\theta)^n = \\text{cis}(n\\theta)$.

The formula extends naturally to complex numbers with arbitrary [modulus](!/complex-numbers/absolute-value). If $z = r\\text{cis}\\theta$, then:

@academic[formula_callout:De Moivre's Formula
$$z^n = (r\\text{cis}\\theta)^n = r^n\\text{cis}(n\\theta)$$]@

@academic[pitfall,aside:true,width:35%:Forgetting to raise the modulus
Writing $(2\\text{cis}(45°))^4$ as $2\\text{cis}(180°) = -2$ multiplies the angle but leaves the modulus at $2$. The modulus is raised to the fourth power too: $2^4\\text{cis}(180°) = 16\\text{cis}(180°) = -16$.
[Read more](!#pitfall-forgetting-to-raise-the-modulus)]@

The modulus raises to the $n$-th power while the argument multiplies by $n$. Both operations are elementary. The number $2\\text{cis}(30°)$ raised to the sixth power becomes $2^6\\text{cis}(180°) = 64\\text{cis}(180°) = -64$. What would require extensive algebra in rectangular form reduces to mental arithmetic in trigonometric form.

The formula works for negative integers as well. Since $z^{-n} = 1/z^n$, we have:

@academic[formula_callout:De Moivre's Formula
$$z^{-n} = r^{-n}\\text{cis}(-n\\theta)$$]@

Negative exponents invert the modulus and negate the angle multiplier, maintaining the same structural simplicity.`,
  after: ``,
  link: '',
},


   

    obj3: {
  title: `Proof of De Moivre's Theorem`,
  before: ``,
  content: `Mathematical induction establishes De Moivre's theorem for positive integers. The proof builds from the multiplication rule for trigonometric form: when two complex numbers multiply, their moduli multiply and their arguments add.

The base case $n = 1$ holds trivially: $(\\cos\\theta + i\\sin\\theta)^1 = \\cos(1 \\cdot \\theta) + i\\sin(1 \\cdot \\theta)$.

For the inductive step, assume the formula holds for $n = k$:

@academic[formula_callout:Proof of De Moivre's Theorem
$$(\\cos\\theta + i\\sin\\theta)^k = \\cos(k\\theta) + i\\sin(k\\theta)$$]@

We must prove it holds for $n = k + 1$. Multiply both sides by $\\cos\\theta + i\\sin\\theta$:

@academic[formula_callout:Proof of De Moivre's Theorem
$$(\\cos\\theta + i\\sin\\theta)^{k+1} = (\\cos(k\\theta) + i\\sin(k\\theta))(\\cos\\theta + i\\sin\\theta)$$]@

The right side is a product of two numbers in trigonometric form. By the multiplication rule, we add arguments:

@academic[formula_callout:Proof of De Moivre's Theorem
$$= \\cos(k\\theta + \\theta) + i\\sin(k\\theta + \\theta) = \\cos((k+1)\\theta) + i\\sin((k+1)\\theta)$$]@

This completes the induction. The theorem holds for all positive integers.`,
      afterProof: `Extension to negative integers follows from the reciprocal. For $n > 0$:

@academic[formula_callout:Proof of De Moivre's Theorem
$$z^{-n} = \\frac{1}{z^n} = \\frac{1}{r^n\\text{cis}(n\\theta)} = \\frac{1}{r^n} \\cdot \\text{cis}(-n\\theta) = r^{-n}\\text{cis}(-n\\theta)$$]@

The formula $z^n = r^n\\text{cis}(n\\theta)$ thus holds for all integers $n$, positive, negative, or zero.`,
  after: ``,
  link: '',
},


    

    obj4: {
  title: `Applying De Moivre's Theorem to Powers`,
  before: ``,
  content: `Computing high powers follows a three-step procedure. First convert to trigonometric form, then apply De Moivre's formula, finally convert back to algebraic form if required.

Consider $(1 + i)^{10}$. 

Step 1: Convert $1 + i$ to trigonometric form. The modulus is $|1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$. The argument satisfies $\\tan\\theta = 1/1 = 1$ with the point in the first quadrant, giving $\\theta = 45° = \\pi/4$. Thus $1 + i = \\sqrt{2}\\text{cis}(45°)$.

Step 2: Apply De Moivre's theorem.

@academic[formula_callout:Applying De Moivre's Theorem to Powers
$$(1 + i)^{10} = (\\sqrt{2})^{10}\\text{cis}(10 \\times 45°) = 2^5\\text{cis}(450°) = 32\\text{cis}(450°)$$]@

Since $450° = 360° + 90°$, the angle reduces to $90°$:

@academic[formula_callout:Applying De Moivre's Theorem to Powers
$$= 32\\text{cis}(90°) = 32(\\cos 90° + i\\sin 90°) = 32(0 + i) = 32i$$]@

Step 3: The answer $32i$ is already in algebraic form.

Verification through direct calculation would require multiplying $1 + i$ by itself ten times — tedious and error-prone. De Moivre's theorem completes the same computation in a few lines.

@academic[pitfall,aside:true,width:35%:Taking the argument from the tangent alone
Taking $\\theta = \\arctan\\frac{1}{-1} = -45°$ for $-1 + i$ gives $(-1 + i)^3 = (\\sqrt{2})^3\\text{cis}(-135°) = -2 - 2i$. The point lies in the second quadrant, so $\\theta = 135°$ and $(-1 + i)^3 = 2\\sqrt{2}\\text{cis}(405°) = 2 + 2i$.
[Read more](!#pitfall-taking-the-argument-from-the-tangent-alone)]@

Another example: find $(\\sqrt{3} - i)^6$. The modulus is $\\sqrt{3 + 1} = 2$. The argument, with $a = \\sqrt{3} > 0$ and $b = -1 < 0$, lies in the fourth quadrant: $\\theta = -30°$. So $\\sqrt{3} - i = 2\\text{cis}(-30°)$, and:

@academic[formula_callout:Applying De Moivre's Theorem to Powers
$$(\\sqrt{3} - i)^6 = 2^6\\text{cis}(-180°) = 64\\text{cis}(-180°) = 64(-1) = -64$$]@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to raise a complex number to a power](!/complex-numbers/methods/de-moivre-powers) →@`,
  after: ``,
  link: '',
},

   
    obj5: {
  title: `Introduction to $n$-th Roots`,
  before: ``,
  content: `De Moivre's theorem runs in reverse to solve equations of the form $z^n = w$. Given a complex number $w$, what values of $z$ satisfy this equation? The answer reveals surprising multiplicity: every nonzero complex number has exactly $n$ distinct $n$-th roots.

Real number experience suggests uniqueness. The equation $x^3 = 8$ has one real solution: $x = 2$. But in $\\mathbb{C}$, the equation $z^3 = 8$ has three solutions. The cube root of $8$ is not just $2$ but three different complex numbers, each of which cubes to $8$.

Where do these extra roots come from? The key lies in angle periodicity. Adding $360°$ (or $2\\pi$ radians) to any argument produces the same complex number: $\\text{cis}(\\theta) = \\text{cis}(\\theta + 360°)$. When we write $w = R\\text{cis}\\phi$, we could equally write $w = R\\text{cis}(\\phi + 360°)$ or $w = R\\text{cis}(\\phi + 720°)$.

Now suppose $z^n = w$ with $z = r\\text{cis}\\alpha$. By De Moivre's theorem, $r^n\\text{cis}(n\\alpha) = R\\text{cis}\\phi$. Matching moduli gives $r = R^{1/n}$. Matching arguments gives $n\\alpha = \\phi + 360°k$ for some integer $k$, so $\\alpha = \\frac{\\phi + 360°k}{n}$.

Different values of $k$ yield different angles $\\alpha$. As $k$ runs from $0$ to $n-1$, we obtain $n$ distinct arguments. Beyond $k = n-1$, the angles repeat modulo $360°$. Exactly $n$ roots exist, no more, no fewer.`,
  after: ``,
  link: '',
},

  

    obj6: {
  title: `The Formula for $n$-th Roots`,
  before: ``,
  content: `Let $w = R\\text{cis}\\phi$ be any nonzero complex number. The $n$-th roots of $w$ — all solutions to $z^n = w$ — are given by:

@academic[formula_callout:Nth Roots Formula
$$z_k = R^{1/n} \\bigl[\\cos\\!\\left(\\tfrac{\\phi + 2\\pi k}{n}\\right) + i\\sin\\!\\left(\\tfrac{\\phi + 2\\pi k}{n}\\right)\\bigr], \\quad k = 0, 1, \\ldots, n-1$$
/complex-numbers/formulas#nth_roots_formula]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

In degree measure:

@academic[formula_callout:The Formula for $n$-th Roots
$$z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right) \\quad \\text{for } k = 0, 1, 2, \\ldots, n-1$$]@

Each root has the same modulus: $|z_k| = R^{1/n}$, the positive real $n$-th root of the original modulus. The roots differ only in their arguments.

@academic[pitfall,aside:true,width:35%:Adding the full turn after dividing
For $z^3 = 8i$, taking the angles $\\frac{90°}{3} + 360°k = 30° + 360°k$ gives the single root $2\\text{cis}(30°)$ three times. Adding $360°k$ before dividing gives $\\frac{90° + 360°k}{3} = 30°, 150°, 270°$: the roots $\\sqrt{3} + i$, $-\\sqrt{3} + i$ and $-2i$.
[Read more](!#pitfall-adding-the-full-turn-after-dividing)]@

The first root ($k = 0$) has argument $\\phi/n$, the original angle divided by $n$. Each subsequent root adds $360°/n$ to the argument. The $n$ roots space themselves evenly around the circle of radius $R^{1/n}$.

Consider finding the cube roots of $8$. Write $8 = 8\\text{cis}(0°)$, so $R = 8$ and $\\phi = 0°$. The formula gives:

@academic[formula_callout:The Formula for $n$-th Roots
$$z_k = 8^{1/3}\\text{cis}\\left(\\frac{0° + 360°k}{3}\\right) = 2\\text{cis}(120°k)$$]@

For $k = 0$: $z_0 = 2\\text{cis}(0°) = 2$.
For $k = 1$: $z_1 = 2\\text{cis}(120°) = 2(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i) = -1 + \\sqrt{3}i$.
For $k = 2$: $z_2 = 2\\text{cis}(240°) = 2(-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i) = -1 - \\sqrt{3}i$.

Three roots: $2$, $-1 + \\sqrt{3}i$, and $-1 - \\sqrt{3}i$. Each cubes to $8$.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the nth roots of a complex number](!/complex-numbers/methods/nth-roots) →@`,
  after: ``,
  link: '',
},

  

    obj7: {
  title: `Geometric Interpretation of Roots`,
  before: ``,
  content: `The $n$-th roots of any nonzero complex number arrange themselves with perfect geometric regularity. Plotting them on the [complex plane](!/complex-numbers/geometric-representation) reveals a pattern of elegant symmetry.

All $n$ roots share the same modulus $R^{1/n}$, placing them on a circle centered at the origin with that radius. They do not cluster or scatter randomly — they distribute themselves at equal angular intervals around this circle.

The angular separation between consecutive roots is exactly $\\frac{360°}{n}$ (or $\\frac{2\\pi}{n}$ radians). The cube roots of any nonzero number sit $120°$ apart. Fourth roots sit $90°$ apart. Fifth roots sit $72°$ apart. This uniform spacing holds regardless of which nonzero number we take roots of — only the radius and starting angle vary.


For $n \\geq 3$, the roots form vertices of a regular $n$-gon inscribed in the circle. Cube roots give an equilateral triangle. Fourth roots give a square. Fifth roots give a regular pentagon. The polygon may appear rotated depending on the argument of the original number, but its shape is always perfectly regular.

This geometric picture aids computation and verification. If one root is known, the others follow by rotating $360°/n$ around the origin. If roots fail to form a regular polygon (for $n \\geq 3$), an error has occurred. The visual pattern provides both a computational shortcut and a consistency check.

The [conjugate](!/complex-numbers/complex-conjugate) relationship appears when the original number $w$ is real. In that case $\\phi = 0°$ or $180°$, and the roots distribute symmetrically about the real axis. Complex roots come in conjugate pairs, with the real axis serving as a line of mirror symmetry.`,
  after: ``,
  link: '',
},
  

    obj8: {
  title: `Roots of Unity`,
  before: ``,
  content: `The $n$-th roots of unity — solutions to $z^n = 1$ — form a special case of fundamental importance. Since $1 = 1\\text{cis}(0°)$, the formula simplifies:

@academic[formula_callout:Roots of Unity
$$z_k = e^{i \\, 2\\pi k / n}, \\quad k = 0, 1, \\ldots, n-1$$
/complex-numbers/formulas#roots_of_unity]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

@academic[fact,id:roots-of-unity-on-unit-circle:The roots of unity lie on the unit circle
The equation $z^n = 1$ allows any complex $z$. Still, every solution has length $1$: from $|z|^n = |z^n| = 1$ and $|z| \\geq 0$ it follows that $|z| = 1$.
---
builton: Roots of unity | /complex-numbers/definitions#roots_of_unity
builton: Modulus | /complex-numbers/definitions#modulus
summary: Every $n$-th root of unity has modulus $1$.
===
Their arguments are multiples of $\\frac{360°}{n}$, dividing the circle into $n$ equal arcs.

The root $z_0 = \\text{cis}(0°) = 1$ always appears. Every integer power of $1$ equals $1$, making $1$ an $n$-th root of unity for every $n$.

The fourth roots of unity illustrate the pattern: $z_0 = 1$, $z_1 = i$, $z_2 = -1$, $z_3 = -i$. These four points mark the cardinal directions on the unit circle, forming a square. Each satisfies $z^4 = 1$.]@

The sixth roots of unity are $1$, $\\text{cis}(60°)$, $\\text{cis}(120°)$, $-1$, $\\text{cis}(240°)$, $\\text{cis}(300°)$. In algebraic form: $1$, $\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $-1$, $-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$, $\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$. They form a regular hexagon on the unit circle. The [regular hexagon proof](!/geometry/visual-tools/regular-hexagon) shows why its side equals the radius.

A primitive $n$-th root of unity, usually written $\\omega = \\text{cis}\\left(\\frac{2\\pi}{n}\\right)$, generates all others through its powers. Since $z_k = \\omega^k$, the complete set of $n$-th roots of unity is $\\{1, \\omega, \\omega^2, \\ldots, \\omega^{n-1}\\}$. This generator perspective connects roots of unity to group theory and number theory.`,
  after: ``,
  link: '',
},

notation: {
  title: `Notation for $n$-th Roots`,
  lead: `Root-finding invents three marks of its own: the running label that names each answer, the Greek letter that generates them all, and a fractional exponent that means one thing on positive reals and $n$ things on complex numbers.`,
  inherited: `$z$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $\\operatorname{cis}$ from the [trigonometric form](!/complex-numbers/trigonometric-form#notation), $e^{i\\theta}$ and the periodic exponent from the [exponential form](!/complex-numbers/exponential-form#notation), the conjugate bar from [its page](!/complex-numbers/complex-conjugate#notation).`,
  entries: [
    {
      id: 'z-k-roots',
      tex: `$z_k$`,
      read: `z sub k — the k-th root`,
      means: `The enumeration subscript with a job description: $k$ runs $0, 1, \\ldots, n-1$, one label per root — see **The Formula for n-th Roots** above. Beyond $k = n-1$ the labels wrap ($z_n$ would repeat $z_0$), which is exactly why the list stops.`,
      cases: `$k = 0$ marks the principal root, argument $\\phi/n$; the target number wears capitals to stay distinct — $w = R\\operatorname{cis}\\phi$ in, $z_k$ out. The same enumeration job as [quadratic roots](!/algebra/equations/quadratic#notation), here with a running range.`,
      confusedWith: `A power. $z_k$ is the $k$-th **label**, $z^k$ the $k$-th **power** — subscript versus superscript, and roots of unity put both in one equation: $z_k = \\omega^k$.`,
    },
    {
      id: 'omega-unity',
      tex: `$\\omega$`,
      read: `omega — the primitive root of unity`,
      means: `One letter generates them all: $\\omega = \\operatorname{cis}(2\\pi/n)$, and the full set of $n$-th roots of unity is $\\{1, \\omega, \\omega^2, \\ldots, \\omega^{n-1}\\}$ — **Roots of Unity** above. The convention travels intact into group theory, number theory and Fourier analysis.`,
      cases: `The bare letter assumes context fixes $n$; texts juggling several orders subscript it — $\\omega_n = e^{2\\pi i/n}$, the spelling signal processing uses for the DFT's twiddle factors.`,
      confusedWith: `The letter $w$. In handwriting $\\omega$ and $w$ collapse into each other — and this very page uses $w$ for the number whose roots are sought; keeping the Greek curl visible is not pedantry here.`,
      sameGlyphElsewhere: `Physics' angular frequency — the $\\omega$ of $Ae^{i\\omega t}$ in the [exponential form's](!/complex-numbers/exponential-form#notation) engineering costume — an unrelated job for the same letter.`,
    },
    {
      id: 'fractional-exponent-roots',
      tex: `$R^{1/n}$ · $w^{1/n}$`,
      read: `R to the one over n`,
      means: `Two bases, two behaviors. On the positive real $R$, the [fractional exponent](!/algebra/powers/rational-exponents) means the single positive root — what makes $R^{1/n}$ safe in the roots formula. On a complex $w$, the same exponent is $n$-valued: $w^{1/n}$ without a chosen branch names all $n$ roots at once.`,
      cases: `The formula splits the jobs deliberately: single-valued $R^{1/n}$ for the modulus, the $+2\\pi k$ in the angle for the multiplicity — multivaluedness lives in the [periodic exponent](!/complex-numbers/exponential-form#notation), never in the real root.`,
      confusedWith: `The radical habit. $\\sqrt[3]{8} = 2$ on the real line, but "the" cube root of $8i$ does not exist — three do; importing the single-answer instinct from [real radicals](!/algebra/roots/properties#notation) is how the other $n - 1$ roots vanish from solutions.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},
  
    obj9: {
  title: `Properties of Roots of Unity`,
  before: ``,
  content: `The $n$-th roots of unity satisfy algebraic identities that reflect their geometric symmetry. These properties appear throughout mathematics, from polynomial factorization to Fourier analysis.

The sum of all $n$-th roots of unity equals zero:

@academic[formula_callout:Sum of Roots of Unity
$$\\sum_{k=0}^{n-1} e^{i \\, 2\\pi k / n} = 0 \\quad (n \\geq 2)$$
/complex-numbers/formulas#sum_of_roots_of_unity]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Geometrically, the roots form a regular polygon centered at the origin. Their vector sum — placing all arrows tip to tail — returns to the starting point, yielding zero. Algebraically, this is the sum of a geometric series with ratio $\\omega \\neq 1$: $\\frac{1 - \\omega^n}{1 - \\omega} = \\frac{1 - 1}{1 - \\omega} = 0$.

The product of all $n$-th roots of unity follows a pattern:

@academic[formula_callout:Properties of Roots of Unity
$$\\prod_{k=0}^{n-1} z_k = (-1)^{n+1}$$]@

For odd $n$, the product is $1$. For even $n$, the product is $-1$. This connects to the constant term in the polynomial $z^n - 1$, which factors as $(z - z_0)(z - z_1)\\cdots(z - z_{n-1})$.

When $n \\geq 2$, complex roots of unity come in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $\\omega^k$ is a root, so is $\\overline{\\omega^k} = \\omega^{n-k}$. The roots $\\omega$ and $\\omega^{n-1}$ are conjugates; $\\omega^2$ and $\\omega^{n-2}$ are conjugates; and so on. Only $z = 1$ (always) and $z = -1$ (when $n$ is even) sit on the real axis without conjugate partners among the roots.

These symmetries constrain the algebraic behavior of expressions involving roots of unity and simplify many calculations.`,
  after: ``,
  link: '',
},
  
obj10: {
  title: `Worked Examples`,
  before: ``,
  content: `Concrete examples consolidate the root-finding technique. Each follows the same pattern: express the target in trigonometric form, apply the formula, enumerate all $n$ roots.

**Square roots of the imaginary unit:** Solve $z^2 = i$.

Write $i = 1\\text{cis}(90°)$. The roots are $z_k = 1^{1/2}\\text{cis}\\left(\\frac{90° + 360°k}{2}\\right)$ for $k = 0, 1$.

$z_0 = \\text{cis}(45°) = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i$

$z_1 = \\text{cis}(225°) = -\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}i$

Two roots, opposite each other on the unit circle.

**Cube roots of negative eight:** Solve $z^3 = -8$.

Write $-8 = 8\\text{cis}(180°)$. The roots are $z_k = 2\\text{cis}\\left(\\frac{180° + 360°k}{3}\\right)$ for $k = 0, 1, 2$.

$z_0 = 2\\text{cis}(60°) = 1 + \\sqrt{3}i$

$z_1 = 2\\text{cis}(180°) = -2$

$z_2 = 2\\text{cis}(300°) = 1 - \\sqrt{3}i$

Three roots forming an equilateral triangle with radius $2$.

**Fourth roots of unity:** Solve $z^4 = 1$.

Write $1 = 1\\text{cis}(0°)$. The roots are $z_k = \\text{cis}(90°k)$ for $k = 0, 1, 2, 3$.

$z_0 = 1$, $z_1 = i$, $z_2 = -1$, $z_3 = -i$

A square on the unit circle at the four cardinal points.

**Fifth roots of thirty-two:** Solve $z^5 = 32$.

Write $32 = 32\\text{cis}(0°)$. The roots are $z_k = 2\\text{cis}(72°k)$ for $k = 0, 1, 2, 3, 4$.

$z_0 = 2$, $z_1 = 2\\text{cis}(72°)$, $z_2 = 2\\text{cis}(144°)$, $z_3 = 2\\text{cis}(216°)$, $z_4 = 2\\text{cis}(288°)$

A regular pentagon with radius $2$, one vertex on the positive real axis.`,
  after: ``,
  link: '',
},
    obj11:{
      title:`Summary: Forward and Reverse Directions of De Moivre's Theorem`,
      content:`De Moivre's theorem operates in two directions. Run forward, it turns a complex number into its $n$th power — a single answer obtained by raising the [modulus](!/complex-numbers/absolute-value) and multiplying the [argument](!/complex-numbers/trigonometric-form). Run in reverse, it produces every $n$th root of a given number — $n$ distinct values arranged as a regular polygon. The table below collects both directions side by side: formula, what happens to modulus and argument, how many results to expect, and the geometric picture each direction draws on the complex plane.`,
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
  
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary collects the formulas of De Moivre's theorem and the roots it leads to, in three families shown one at a time with the buttons above the cards. Each card gives a formula with a line on what it says and a link to the section that explains it.

The first family raises a number to a power: the modulus is raised to the power and the angle multiplied, for negative powers as well. The second runs the other way and finds all the roots of a number, which share one modulus and sit evenly spaced on a circle. The last covers the roots of unity, the root that generates them, their sum and their product.`,
      before: ``,
      after: `Powers and roots are the same rule read in two directions. A power gives one answer, but a root gives as many answers as its degree, so let the counter run through every value and check that the results form a regular polygon around the origin.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes account for many of the wrong answers in work with De Moivre's theorem. Three are marked where they happen in the sections above; keeping only one root is the one the introduction to $n$-th roots already points out. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip loses part of De Moivre's rule. The modulus is raised to the power as well as the angle multiplied, the argument must match the quadrant of the number, $z^n = w$ has $n$ roots, and the full turns are added before dividing by $n$. Checking the modulus of the answer, and counting the roots and their spacing of $\\frac{360°}{n}$, catches each slip.`,
      link:'',
    },
    faq: {
      title: `De Moivre's Theorem FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: "Powers and Roots Made Simple",
  content: `
  Computing $(1 + i)^{100}$ through repeated multiplication would fill pages with tedious algebra. Yet the answer emerges in seconds using De Moivre's theorem — a formula that transforms exponentiation into elementary arithmetic on angles and lengths. This same principle runs in reverse to extract roots, revealing that every nonzero complex number has exactly $n$ distinct $n$-th roots, arranged in perfect geometric symmetry around the origin.
  `
}

// FAQ pass 2026-10-31: cut two heading questions: "What is De Moivre's
// theorem?" (h2 De Moivre's Formula) and "What are the roots of unity?" (h2
// Roots of Unity). Rewrote the last sentence of the nth-roots question (real
// numbers do not have "mostly" non-real roots: 16 has 2 real fourth roots of
// 4). Added the triple-angle formula (paragraph in the introduction), the
// product of the roots of unity (Properties of Roots of Unity, not in a
// heading), the chord product of a regular polygon (fact box under
// "Geometric Interpretation of Roots") and fractional powers (notation card
// and the introduction to n-th roots).
const faqQuestions = {
  obj1: {
    question: "How many nth roots does a complex number have?",
    answer: "Exactly n of them, all distinct, provided the number is not zero. The reason is that the argument is only determined up to full turns, so dividing it by n produces n genuinely different angles before the values start repeating. Real numbers are no exception: a nonzero real number has at most two real nth roots, and the rest are not real.",
    sectionId: "6"
  },
  obj2: {
    question: "Why do the nth roots form a regular polygon?",
    answer: "Because all n share the same modulus, placing them on one circle, and their arguments differ by equal steps of a full turn divided by n. Equal radii and equal angular spacing is precisely the definition of a regular polygon inscribed in that circle.",
    sectionId: "7"
  },
  obj3: {
    question: "What is the sum of all the nth roots of unity?",
    answer: "Zero, for every n greater than one. Geometrically the roots are symmetrically placed around the circle, so as vectors they cancel exactly. Algebraically it follows from the polynomial they satisfy, whose second coefficient is zero and therefore forces the sum of the roots to vanish.",
    sectionId: "9"
  },
  obj4: {
    question: "How do you get the triple-angle formula from De Moivre's theorem?",
    answer: "Compute $(\\cos\\theta + i\\sin\\theta)^3$ in two ways. Expanding the cube gives the real part $\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta$, while De Moivre's theorem says the real part is $\\cos 3\\theta$. Replacing $\\sin^2\\theta$ with $1 - \\cos^2\\theta$ gives $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$, and the imaginary parts give $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$ the same way. Any $n$ works, writing $\\cos n\\theta$ and $\\sin n\\theta$ as polynomials in $\\cos\\theta$ and $\\sin\\theta$.",
    sectionId: "1"
  },
  obj5: {
    question: "What is the product of all the nth roots of unity?",
    answer: "$(-1)^{n+1}$: it is $1$ when $n$ is odd and $-1$ when $n$ is even. The roots are exactly the roots of $z^n - 1 = (z - z_0)(z - z_1)\\cdots(z - z_{n-1})$, and comparing constant terms gives $(-1)^n z_0z_1\\cdots z_{n-1} = -1$. For $n = 4$, $1 \\cdot i \\cdot (-1) \\cdot (-i) = -1$; for $n = 3$, the two non-real roots are conjugates whose product is $1$.",
    sectionId: "9"
  },
  obj6: {
    question: "What do the distances from one corner of a regular polygon to all the others multiply to?",
    answer: "Exactly $n$, for a regular $n$-gon drawn in a circle of radius $1$. Place the corners at the $n$th roots of unity, with the chosen corner at $1$. Dividing $z^n - 1$ by $z - 1$ leaves $1 + z + \\cdots + z^{n-1}$, which is the product of $z$ minus each other corner, and at $z = 1$ it equals $n$. For a square the three distances are $\\sqrt{2}$, $2$ and $\\sqrt{2}$, with product $4$.",
    sectionId: "7"
  },
  obj7: {
    question: "Does De Moivre's theorem work for fractional powers?",
    answer: "Not as a single formula. It holds for integer powers, where $z^n$ has one value. For the power $\\frac{1}{n}$, dividing the angle gives only one of the $n$ roots, because $\\theta$ can be replaced by $\\theta + 2\\pi k$ before dividing. With $-1 = \\text{cis}\\,\\pi$ and $n = 2$, the angle $\\pi$ gives $\\text{cis}\\,\\frac{\\pi}{2} = i$, while the same number written as $\\text{cis}\\,3\\pi$ gives $\\text{cis}\\,\\frac{3\\pi}{2} = -i$; both square to $-1$.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "De Moivre's Theorem",
    "description": "Master De Moivre's theorem for complex powers and roots. Learn the formula (cis θ)^n = cis(nθ), find nth roots of any complex number, and explore roots of unity with geometric interpretations.",
    "url": "https://www.learnmathclass.com/complex-numbers/demoivre-theorem",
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
      "name": "De Moivre's Theorem"
    },
    "teaches": [
      "De Moivre's formula for complex powers",
      "Proof of De Moivre's theorem by induction",
      "Computing high powers of complex numbers",
      "Formula for nth roots of complex numbers",
      "Geometric interpretation of roots as regular polygons",
      "Roots of unity and their properties",
      "Primitive roots of unity and generation",
      "Side-by-side comparison of the forward (powers) and reverse (roots) directions of the theorem"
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
        "name": "De Moivre's Theorem",
        "item": "https://www.learnmathclass.com/complex-numbers/demoivre-theorem"
      }
    ]
  }

}


 


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const crCube8 = {
    kind: 'roots',
    svgTitle: 'The three cube roots of 8 on the circle of radius 2',
    ticks: { re: ['', '−2'], im: ['2i', '−2i'] },
    roots: [{ arg: 0, label: '2' }, { arg: 120, label: '−1 + √3 i' }, { arg: 240, label: '−1 − √3 i' }],
    captionLines: ['z³ = 8 has one real root, 2, and two complex ones —', 'three roots of modulus 2, 120° apart'],
  };

  const conceptIntroFigures = {
    powerTable: ciPowerTable,
  };

  const demoUnits = {
    formula: demoUnitFrame({
      svg: deMoivreDiagrams.squared,
      caption: 'z and z&#178;: the argument doubles',
      text: 'Squaring the arrow turns it through its own angle a second time and squares its length: z&#178; sits at angle 2&#952; and distance r&#178;, which for a point on the unit circle is the statement (cos &#952; + i sin &#952;)&#178; = cos 2&#952; + i sin 2&#952;. Raise the power and watch the angle keep multiplying on the',
      href: '/complex-numbers/visual-tools/demoivre-visualizer',
      linkText: 'De Moivre visualizer',
    }),
    power: demoUnitFrame({
      svg: deMoivreDiagrams.twoTen,
      caption: 'z through z&#185;&#8304;: a spiral of powers',
      text: 'The ten arrows step round by the same angle each time while their lengths grow geometrically, and the tenth lands where the theorem says: argument 10&#952;, modulus r&#185;&#8304;. The algebraic expansion of a tenth power would take dozens of terms; the picture takes ten turns. Follow the spiral for any base on the',
      href: '/complex-numbers/visual-tools/demoivre-visualizer',
      linkText: 'De Moivre visualizer',
    }),
    cubeRoots8: demoUnitFrame({
      svg: renderComplexRoots(crCube8),
      caption: 'The three cube roots of 8',
      text: 'Write 8 = 8 cis 0&#176;. Every cube root has modulus 8^(1/3) = 2, so all three sit on the circle of radius 2. Their arguments are (0&#176; + 360&#176;k)/3 for k = 0, 1, 2: 0&#176;, 120&#176; and 240&#176;. The real root 2 is the one real-number experience finds; the other two, &#8722;1 &#177; &#8730;3 i, are a conjugate pair, and each cubes to 8 because tripling 120&#176; or 240&#176; lands on a multiple of 360&#176;.',
    }),
  };

  const unityParityCases = {
    prefaceTitle: 'Odd or even n',
    preface: 'The $n$-th roots of unity always sum to zero. Their product and which of them are real depend on whether $n$ is odd or even.',
    conclusionTitle: 'Why',
    conclusion: 'The product is the constant term of $z^n - 1 = (z - z_0)(z - z_1)\\cdots(z - z_{n-1})$, which gives $(-1)^{n+1}$. Every other root has its conjugate among the roots.',
    parent: {
      kicker: 'Roots of unity',
      formula: '$\\prod_{k=0}^{n-1} z_k = (-1)^{n+1}$',
      splitBy: 'the parity of $n$',
    },
    cases: [
      {
        id: 'odd', condition: '$n$ odd',
        count: { n: '1', label: 'product of all roots' },
        headline: 'Product is 1',
        desc: 'only $z = 1$ sits on the real axis',
      },
      {
        id: 'even', condition: '$n$ even',
        count: { n: '−1', label: 'product of all roots' },
        headline: 'Product is −1',
        desc: '$z = 1$ and $z = -1$ sit on the real axis',
      },
    ],
  };

  const nthRootsAnatomy = {
    header: {
      kicker: 'the formula, part by part',
      title: 'The n-th roots of w = R cis φ',
      lede: 'one modulus for all n roots; the arguments start at φ/n and step evenly around the circle',
    },
    formula: [
      { kind: 'part', id: 'z', children: [
        { kind: 'var', text: 'z' }, { kind: 'sub', children: [ { kind: 'var', text: 'k' } ] },
      ] },
      { kind: 'op', text: '=' },
      { kind: 'part', id: 'mod', children: [
        { kind: 'var', text: 'R' }, { kind: 'sup', children: [ { kind: 'op', text: '1/', tight: true }, { kind: 'var', text: 'n' } ] },
      ] },
      { kind: 'part', id: 'cis', children: [ { kind: 'op', text: 'cis', tight: true } ] },
      { kind: 'op', text: '(', big: true, tight: true },
      { kind: 'frac',
        num: [
          { kind: 'part', id: 'phi', children: [ { kind: 'var', text: 'φ' } ] },
          { kind: 'op', text: '+' },
          { kind: 'part', id: 'turn', children: [ { kind: 'op', text: '2', tight: true }, { kind: 'var', text: 'π' }, { kind: 'var', text: 'k' } ] },
        ],
        den: [
          { kind: 'part', id: 'n', children: [ { kind: 'var', text: 'n' } ] },
        ],
      },
      { kind: 'op', text: ')', big: true, tight: true },
    ],
    parts: [
      { id: 'z', chip: 'zₖ', title: 'The k-th root', side: 'bottom',
        tip: 'One of the n solutions of zⁿ = w.',
        desc: 'Each value of k from 0 to n − 1 gives one root; together they are all solutions of zⁿ = w. Example: the cube roots of 8 are z₀ = 2, z₁ = −1 + √3 i and z₂ = −1 − √3 i. Each cubes to 8.' },
      { id: 'mod', chip: 'R¹ᐟⁿ', title: 'Same modulus', side: 'top',
        tip: 'Every root sits at the same distance from 0.',
        desc: 'The positive real n-th root of the original modulus, shared by all n roots; the roots differ only in their arguments. Example: 8 = 8 cis 0°, so R = 8 and every cube root has modulus 8¹ᐟ³ = 2.' },
      { id: 'cis', chip: 'cis', title: 'Direction', side: 'bottom',
        tip: 'cis θ is short for cos θ + i sin θ.',
        desc: 'It turns the angle in brackets into a point on the unit circle; the modulus in front scales it out to radius R¹ᐟⁿ. Example: 2 cis 120° = 2(−1/2 + (√3/2) i) = −1 + √3 i.' },
      { id: 'phi', chip: 'φ', title: 'Original argument', side: 'top',
        tip: 'The angle of w, shared out among the roots.',
        desc: 'For k = 0 the argument is φ/n: the original angle divided by n. That first root is where the evenly spaced set starts. Example: φ = 0° for w = 8, so z₀ = 2 cis 0° = 2.' },
      { id: 'turn', chip: 'k = 0 … n−1', title: 'Full turns', side: 'top',
        tip: 'Add the full turns before dividing by n.',
        desc: 'Adding 2πk (360°k) leaves w unchanged, but after dividing by n each k lands somewhere new. Adding the turns after dividing gives the same root n times. Example: for z³ = 8i, (90° + 360°k)/3 gives 30°, 150°, 270°.' },
      { id: 'n', chip: 'n', title: 'Even spacing', side: 'bottom',
        tip: 'Consecutive roots are 360°/n apart.',
        desc: 'Dividing by n spreads the n roots evenly around the circle of radius R¹ᐟⁿ. Example: for the cube roots of 8 the step is 360°/3 = 120°, giving the angles 0°, 120° and 240°.' },
    ],
  };

  // BeforeAfter (obj4): the section's (1 + i)^10, through trigonometric form and back
  const demoivrePowerSteps = {
    header: {
      kicker: "De Moivre's theorem",
      title: 'A tenth power in a few lines',
      lede: 'Multiplying $1 + i$ by itself ten times is tedious and error-prone. In trigonometric form the power is one multiplication of the angle.',
    },
    steps: [
      { id: 'algebraic', label: 'Algebraic form', stamp: 'Before', expr: '$(1 + i)^{10}$',
        move: { label: 'Convert to trigonometric form', note: 'modulus √2, argument 45° (first quadrant)' } },
      { id: 'trig', label: 'Trigonometric form', expr: '$\\left(\\sqrt{2}\\,\\text{cis}\\,45°\\right)^{10}$',
        move: { label: "Apply De Moivre's theorem", note: 'modulus to the 10th power, angle times 10: (√2)¹⁰ = 32, 10 × 45° = 450°' } },
      { id: 'power', label: 'Power in trigonometric form', expr: '$32\\,\\text{cis}\\,450°$',
        move: { label: 'Reduce the angle and convert back', note: '450° = 360° + 90°, and cis 90° = i' } },
      { id: 'result', label: 'Algebraic form', stamp: 'After', expr: '$32i$' },
    ],
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'forgetting-to-raise-the-modulus', name: `Forgetting to raise the modulus`, errorAt: 0,
        what: `The angle is multiplied by $n$, but the modulus is left as it is, as if every number had modulus $1$.`,
        wrong: [`$(2\\text{cis}(45°))^4 = 2\\text{cis}(4 \\times 45°) = 2\\text{cis}(180°) = -2$.`],
        right: [`$(2\\text{cis}(45°))^4 = 2^4\\text{cis}(180°) = 16\\text{cis}(180°) = -16$. In algebraic form $2\\text{cis}(45°) = \\sqrt{2} + \\sqrt{2}i$, its square is $2 + 4i + 2i^2 = 4i$, and $(4i)^2 = 16i^2 = -16$.`],
        why: `The theorem is first stated for $\\cos\\theta + i\\sin\\theta$, whose modulus is $1$, and it is remembered as "multiply the angle".`,
        check: `The modulus of $z^n$ is $|z|^n$. Here $|z^4| = 2^4 = 16$, so $-2$ cannot be right.` },
      { id: 'taking-the-argument-from-the-tangent-alone', name: `Taking the argument from the tangent alone`, errorAt: 0,
        what: `The argument is found as $\\arctan\\frac{b}{a}$ without looking at the quadrant of the point, and De Moivre's theorem then multiplies the wrong angle.`,
        wrong: [`For $z = -1 + i$, $\\theta = \\arctan\\frac{1}{-1} = -45°$, so $(-1 + i)^3 = (\\sqrt{2})^3\\text{cis}(-135°) = 2\\sqrt{2}\\left(-\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}i\\right) = -2 - 2i$.`],
        right: [`The point $(-1, 1)$ lies in the second quadrant, so $\\theta = 180° - 45° = 135°$. Then $(-1 + i)^3 = 2\\sqrt{2}\\text{cis}(405°) = 2\\sqrt{2}\\text{cis}(45°) = 2 + 2i$. Directly, $(-1 + i)^2 = 1 - 2i + i^2 = -2i$ and $-2i(-1 + i) = 2i - 2i^2 = 2 + 2i$.`],
        why: `$\\arctan$ only returns angles between $-90°$ and $90°$, so it never gives the direction of a point with $a < 0$.`,
        check: `The signs of $\\cos\\theta$ and $\\sin\\theta$ must match the signs of $a$ and $b$. Here $\\cos(-45°) > 0$ while $a = -1 < 0$.` },
      { id: 'keeping-only-one-root', name: `Keeping only one root`, errorAt: 0,
        what: `An equation $z^n = w$ is solved with the single root that real-number experience suggests, and the other $n - 1$ roots are never looked for.`,
        wrong: [`$z^4 = 16$, so $z = 2$, or at most $z = \\pm 2$.`],
        right: [`$16 = 16\\text{cis}(0°)$, so $z_k = 16^{1/4}\\text{cis}\\left(\\frac{360°k}{4}\\right) = 2\\text{cis}(90°k)$ for $k = 0, 1, 2, 3$. The four roots are $2$, $2i$, $-2$ and $-2i$; for example $(2i)^4 = 16i^4 = 16$.`],
        why: `The radical sign and the exponent $\\frac{1}{n}$ name a single value on the positive reals, and that habit is carried over to $\\mathbb{C}$.`,
        check: `Count the roots. A nonzero number has exactly $n$ distinct $n$-th roots, evenly spaced $\\frac{360°}{n}$ apart on one circle.` },
      { id: 'adding-the-full-turn-after-dividing', name: `Adding the full turn after dividing`, errorAt: 1,
        what: `In the roots formula, the angle $\\phi$ is divided by $n$ first and the multiples of $360°$ are added afterwards. Every value of $k$ then gives the same direction.`,
        wrong: [`For $z^3 = 8i = 8\\text{cis}(90°)$,`, `The angles $\\frac{90°}{3} + 360°k = 30°, 390°, 750°$ all point the same way, so the only root found is $2\\text{cis}(30°) = \\sqrt{3} + i$.`],
        right: [`For $z^3 = 8i = 8\\text{cis}(90°)$,`, `The full turn is added before dividing, $\\alpha = \\frac{90° + 360°k}{3} = 30°, 150°, 270°$. The roots are $2\\text{cis}(30°) = \\sqrt{3} + i$, $2\\text{cis}(150°) = -\\sqrt{3} + i$ and $2\\text{cis}(270°) = -2i$. For example $(-2i)^3 = -8i^3 = 8i$.`],
        why: `The identity $\\text{cis}\\theta = \\text{cis}(\\theta + 360°)$ is applied to the root's angle instead of to the angle of $w$, which is the one that can be written in many ways.`,
        check: `Consecutive roots must differ by $\\frac{360°}{n}$, here $120°$. If two of the listed roots coincide, the turns were added in the wrong place.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'powers', name: 'Powers', sub: 'Raising a number in trigonometric form to an integer power.', pairs: [
        [{ formula: '$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$', text: "The theorem itself: for a number on the unit circle, the power multiplies the angle by $n$, as [the formula section](!#2) states." }, ''],
        [{ formula: '$z^n = (r\\text{cis}\\theta)^n = r^n\\text{cis}(n\\theta)$', text: 'For any modulus, the modulus is raised to the $n$-th power and the angle multiplied by $n$, from [the formula section](!#2).' },
         { formula: '$z^{-n} = r^{-n}\\text{cis}(-n\\theta)$', text: 'Negative powers invert the modulus and negate the angle, since $z^{-n} = 1/z^n$, as [the proof](!#3) shows.' }],
      ] },
      { id: 'roots', name: 'Roots', sub: 'All solutions of $z^n = w$ for $w = R\\,\\text{cis}\\,\\phi$.', pairs: [
        [{ formula: '$\\displaystyle z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$', text: 'The $n$ roots, one for each $k = 0, 1, \\ldots, n-1$; in radians $360°$ becomes $2\\pi$, as [the formula for roots](!#6) shows.' },
         { formula: '$|z_k| = R^{1/n}$', text: 'Every root has the same modulus, so all $n$ roots lie on one circle, $360°/n$ apart ([geometric interpretation of roots](!#7)).' }],
      ] },
      { id: 'unity', name: 'Roots of unity', sub: 'The solutions of $z^n = 1$.', pairs: [
        [{ formula: '$z_k = e^{i \\, 2\\pi k / n}$', text: 'The $n$-th roots of unity, for $k = 0, 1, \\ldots, n-1$, all on the unit circle, from [roots of unity](!#8).' },
         { formula: '$\\displaystyle \\omega = \\text{cis}\\left(\\frac{2\\pi}{n}\\right)$', text: 'The primitive root: its powers $\\omega^k$ give every root of unity, as [roots of unity](!#8) shows.' }],
        [{ formula: '$\\displaystyle \\sum_{k=0}^{n-1} e^{i \\, 2\\pi k / n} = 0$', text: 'For $n \\geq 2$ the roots of unity add up to zero, like arrows around a regular polygon ([properties of roots of unity](!#9)).' },
         { formula: '$\\displaystyle \\prod_{k=0}^{n-1} z_k = (-1)^{n+1}$', text: 'Their product is $1$ for odd $n$ and $-1$ for even $n$, from [properties of roots of unity](!#9).' }],
      ] },
    ],
  };

  // ProofSteps pilot 2026-11-08: the induction layout of the section "Proof of De Moivre's theorem by induction", from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$' },
    induction: {
      base: { at: '$n = 1$', math: '$(\\cos\\theta + i\\sin\\theta)^1 = \\cos(1 \\cdot \\theta) + i\\sin(1 \\cdot \\theta)$', say: 'Holds trivially.' },
      hyp: { at: '$n = k$', math: '$(\\cos\\theta + i\\sin\\theta)^k = \\cos(k\\theta) + i\\sin(k\\theta)$' },
      step: { at: '$n = k + 1$', steps: [
        { why: 'Multiply both sides by $\\cos\\theta + i\\sin\\theta$', math: '$(\\cos\\theta + i\\sin\\theta)^{k+1} = (\\cos(k\\theta) + i\\sin(k\\theta))(\\cos\\theta + i\\sin\\theta)$' },
        { why: 'By the multiplication rule, add arguments', math: '$= \\cos(k\\theta + \\theta) + i\\sin(k\\theta + \\theta)$' },
        { why: 'Collect', math: '$= \\cos((k+1)\\theta) + i\\sin((k+1)\\theta)$' },
      ] },
    },
    conclusion: { text: 'Holds for all positive integers $n$', say: 'This completes the induction.' },
  };

  const cubeRootsSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$z^3 = -8$',
      rows: [
        { step: 'Write the target in trigonometric form', example: '$-8 = 8\\,\\text{cis}(180°)$' },
        { step: 'Apply the root formula', stepSub: 'The modulus becomes $8^{1/3} = 2$', example: '$z_k = 2\\,\\text{cis}\\left(\\frac{180° + 360°k}{3}\\right)$, $k = 0, 1, 2$' },
        { step: 'Take $k = 0$', example: '$z_0 = 2\\,\\text{cis}(60°) = 1 + \\sqrt{3}i$' },
        { step: 'Take $k = 1$', example: '$z_1 = 2\\,\\text{cis}(180°) = -2$' },
        { step: 'Take $k = 2$', example: '$z_2 = 2\\,\\text{cis}(300°) = 1 - \\sqrt{3}i$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    cubeRootsSteps,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    nthRootsAnatomy,
    unityParityCases,
    demoivrePowerSteps,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "De Moivre's Theorem: Powers & Roots of ℂ | Learn Math Class",
      description: "Master De Moivre's theorem for complex powers and roots. Learn the formula (cis θ)^n = cis(nθ), find nth roots of any complex number, and explore roots of unity with geometric interpretations.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/demoivre-theorem",
      name: "De Moivre's Theorem"
    },
  }
}
   }



const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function DeMoivreTheoremPage({ pageTheorems, cubeRootsSteps, proofStepsData, formulaSummaryData, pitfallData,nthRootsAnatomy, unityParityCases, demoivrePowerSteps,
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj7Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `What is (1 + i)⁸?`,
        content: [
          `Multiplying out eight brackets of $(1 + i)$ is long and easy to get wrong. Watching the length and the angle of each power tells a much simpler story.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each power multiplies the length by √2 and turns the angle by another 45°.`,
        content: [
          ciTable('powerTable'),
          `The lengths go $\\sqrt{2}, 2, 2\\sqrt{2}, 4, \\ldots$ — powers of $\\sqrt{2}$ — and the angles go $45°, 90°, 135°, 180°, \\ldots$ — multiples of $45°$. Eight steps reach length $16$ at angle $360°$, the number $16$.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `In algebraic form, powers drown in computation; in trigonometric form, they follow one simple rule.`,
        content: [
          `Raising complex numbers to powers in [algebraic form](!/complex-numbers/algebraic-form) quickly becomes unmanageable. Squaring $z = a + bi$ requires expanding $(a + bi)^2 = a^2 + 2abi + b^2i^2 = (a^2 - b^2) + 2abi$. Cubing demands multiplying this result by $a + bi$ again. By the time we reach $z^{10}$ or $z^{100}$, the algebraic approach drowns in computation.`,
          `The [trigonometric form](!/complex-numbers/trigonometric-form) offers rescue. When $z = r\\text{cis}\\theta$, multiplication becomes elegant: multiply moduli, add arguments. Squaring gives $z^2 = r^2\\text{cis}(2\\theta)$. Cubing gives $z^3 = r^3\\text{cis}(3\\theta)$. The pattern suggests a general rule — and De Moivre's theorem confirms it.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**De Moivre's theorem** says that for a complex number in trigonometric form and any integer $n$, $(r\\,\\text{cis}\\,\\theta)^n = r^n\\,\\text{cis}(n\\theta)$: raise the modulus to the power, multiply the angle by $n$.`,
        formula: [
          `The formula is set out in full, with its special cases, in [De Moivre's formula](!/complex-numbers/demoivre-theorem#2).`,
        ],
        footer: `So $(1 + i)^8 = (\\sqrt{2})^8\\,\\text{cis}(8 \\cdot 45°) = 16\\,\\text{cis}\\,360° = 16$.`,
      },
      {
        id: 'kind',
        lead: `The theorem turns a power into one power of a length and one multiple of an angle.`,
        content: [
          `De Moivre's theorem stands among the most useful results in complex analysis. It reduces high powers to trivial calculations, enables extraction of roots, derives trigonometric identities, and appears throughout physics and engineering wherever oscillations and rotations arise.`,
          `The identities come from computing the same power in two ways. Expanding $(\\cos\\theta + i\\sin\\theta)^3$ term by term gives the real part $\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta$, while De Moivre's theorem says the real part is $\\cos 3\\theta$. Replacing $\\sin^2\\theta$ by $1 - \\cos^2\\theta$ turns this into $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$, and the same comparison for any $n$ writes $\\cos n\\theta$ and $\\sin n\\theta$ as polynomials in $\\cos\\theta$ and $\\sin\\theta$. The [triple angle identities tool](!/trigonometry/visual-tools/triple-angle-identities) derives the same formulas step by step from the angle sum.`,
          `Abraham de Moivre, a French mathematician living in England, discovered this relationship in the early eighteenth century. Though he never stated the theorem in its modern form, his work on probability and trigonometric identities laid the foundation. The theorem bearing his name connects complex exponentiation to the simple operation of multiplying an angle by an integer.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The number must first be in trigonometric form, and the angle is multiplied by n, not raised to the power n.`,
        content: `$(\\text{cis}\\,45°)^3$ is $\\text{cis}\\,135°$, not an angle of $45^3$ degrees. Turning $a + bi$ into $r\\,\\text{cis}\\,\\theta$ takes the modulus and the argument, as described in [trigonometric form](!/complex-numbers/trigonometric-form).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers De Moivre's formula, its proof, applying it to powers and roots, and the trigonometric identities it produces.`,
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
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-de-moivre'} id="de-moivre" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-formula'} dangerouslySetInnerHTML={{ __html: demoUnits.formula }} />,
          `Multiplying the angle is the entire content of the theorem; the modulus behaves as it does for any real power.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'proof-steps'}
            id="de-moivre-induction-proof"
            title="Proof of De Moivre's theorem by induction"
            source="/complex-numbers/demoivre-theorem"
            related={false}
            before={"The induction above, laid out in its three parts: the base case, the assumption, and the step from $k$ to $k + 1$."}
            after={"The multiplication rule does all the work in the inductive step: multiplying by one more factor adds one more $\\theta$ to the argument."}
          >
            <ProofSteps data={proofStepsData} variant="induction" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-demoivre-theorem-applying-de-moivre-matrix'}
            id="demoivre-theorem-applying-de-moivre-matrix"
            title="Applying De Moivre's Theorem to Powers"
            source="/complex-numbers/demoivre-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-power'} dangerouslySetInnerHTML={{ __html: demoUnits.power }} />,
          `Converting back to algebraic form is the only step with any arithmetic in it.`,
          <DiagramFrame
            key={'obj4-diagram'}
            id="demoivre-power-steps"
            title="(1 + i)¹⁰ by De Moivre's theorem"
            source="/complex-numbers/demoivre-theorem"
            before={"The section's first example, one move at a time: out of algebraic form, the power, and back."}
            after={"The power itself is a single move in trigonometric form; the conversions at either end carry the work. The section's second example, $(\\sqrt{3} - i)^6 = -64$, follows the same three moves."}
          >
            <BeforeAfter
              data={demoivrePowerSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-cubeRoots8'} dangerouslySetInnerHTML={{ __html: demoUnits.cubeRoots8 }} />,
          `Take k = 3 and the angle is 360°, the same point as k = 0: the list of roots closes after n steps.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-nth-roots'} id="nth-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj6-diagram'}
            id="nth-roots-anatomy"
            title="The n-th roots formula, part by part"
            source="/complex-numbers/demoivre-theorem"
            before={"Taking the formula apart: the common modulus, the original argument, the full turns, and the division by $n$."}
            after={"The part most often misread is the order of the full turns and the division: add $2\\pi k$ first, then divide by $n$. The [roots of unity](!#8) are the case $w = 1$."}
          >
            <FormulaAnatomy data={nthRootsAnatomy} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-demoivre-theorem-geometric-interpretation-roots-matrix'}
            id="demoivre-theorem-geometric-interpretation-roots-matrix"
            title="Geometric Interpretation of Roots"
            source="/complex-numbers/demoivre-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Whatever the nonzero number, its $n$-th roots cut one circle into $n$ equal arcs.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-demoivre-theorem-roots-unity-matrix'}
            id="demoivre-theorem-roots-unity-matrix"
            title="Roots of Unity"
            source="/complex-numbers/demoivre-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:One number, $\\omega$, generates every $n$-th root of unity: its powers walk the unit circle in equal steps.]@`,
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
            sheet={complexNotationSheet}
            current={'/complex-numbers/demoivre-theorem'}
          />,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-roots-of-unity-sum-product'} id="roots-of-unity-sum-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj9-diagram'}
            id="roots-of-unity-parity-cases"
            title="Roots of unity: odd or even n"
            source="/complex-numbers/demoivre-theorem"
          >
            <CaseSplit data={unityParityCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame key={'obj10-procedure'} id="cube-roots-of-minus-eight-steps" title="The pattern on the cube roots of −8"
            source="/complex-numbers/demoivre-theorem" related={false}
            before={"The root-finding pattern on the second example of this section. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={cubeRootsSteps} variant="worked" />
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
            key={'feature-matrix-demoivre-theorem-summary-forward-reverse-matrix'}
            id="demoivre-theorem-summary-forward-reverse-matrix"
            title="Summary: Forward and Reverse Directions of De Moivre's Theorem"
            source="/complex-numbers/demoivre-theorem"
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
            id="de-moivre-formula-summary"
            title="Powers and roots"
            source="/complex-numbers/demoivre-theorem"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="demoivre-pitfalls"
            title="Common pitfalls with De Moivre's theorem"
            source="/complex-numbers/demoivre-theorem"
            after={sectionsContent.obj16.after}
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Demoivre Theorem</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/demoivre-theorem" />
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