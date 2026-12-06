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
//   "imaginary numbers",
//   "imaginary unit",
//   "i squared equals negative one",
//   "what is i in math",
//   "pure imaginary numbers",
//   "square root of negative number",
//   "powers of i",
//   "i to the power",
//   "imaginary axis",
//   "imaginary part",
//   "simplify square root negative",
//   "i cycle pattern",
//   "sqrt(-1)",
//   "complex number imaginary part",
//   "pure imaginary definition"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation: simplifying √(−a) + product-rule warning
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Expression</th>
//       <th style="${tableHeaders.aggregation}">Method</th>
//       <th style="${tableHeaders.aggregation}">Result</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−4)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−7)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √7 (radicand has no perfect square factor)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i√7</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−12)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √12 = i · 2√3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i√3</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−1) · √(−1)&nbsp;&nbsp;<span style="color: #27ae60;">(correct)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extract i first: i · i = i²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">√(−1) · √(−1)&nbsp;&nbsp;<span style="color: #e74c3c;">(wrong)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">apply product rule: √((−1)(−1)) = √1</td>
//       <td style="padding: 12px 15px; color: #34495e;">1&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span>&nbsp;&nbsp;<span style="font-size: 13px;">— product rule fails for negative radicands</span></td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation/reference: powers of i cycle
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n mod 4</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">iⁿ</th>
//       <th style="${tableHeaders.aggregation}">Examples</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i⁰ = 1, i⁴ = 1, i⁸ = 1, i⁵⁰⁰ = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i¹ = i, i⁵ = i, i⁴⁰¹ = i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i² = −1, i⁶ = −1, i¹⁰² = −1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center; font-weight: bold;">−i</td>
//       <td style="padding: 12px 15px; color: #34495e;">i³ = −i, i⁷ = −i, i³²³ = −i, i⁻¹ = −i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — comparison: pure imaginary specialization of general formulas
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Operation on z</th>
//       <th style="${tableHeaders.comparison}">General z = a + bi</th>
//       <th style="${tableHeaders.comparison}">Pure imaginary z = bi&nbsp;&nbsp;(a = 0)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a − bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−bi = −z</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2a (real)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi (pure imaginary)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi = 2z</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus |z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(a² + b²)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|b|</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Re(z), Im(z)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a, b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0, b</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Location in complex plane</td>
//       <td style="padding: 12px 15px; color: #34495e;">point (a, b) anywhere in the plane</td>
//       <td style="padding: 12px 15px; color: #34495e;">point (0, b) on the vertical (imaginary) axis</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — summary capstone: four characterizations of pure imaginary
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Characterization</th>
//       <th style="${tableHeaders.summary}">Form / test</th>
//       <th style="${tableHeaders.summary}">Pure imaginary example: 5i</th>
//       <th style="${tableHeaders.summary}">Non-example: 7</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic (standard form)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(z) = 0; written as bi with b ∈ ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(5i) = 0&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(7) = 7 ≠ 0&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate test</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = −z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 5i is −5i = −(5i)&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 7 is 7 ≠ −7&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lies on vertical (imaginary) axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point (0, 5) on imaginary axis&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point (7, 0) on real axis&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiplicative</td>
//       <td style="padding: 12px 15px; color: #34495e;">z = i · b for some real b</td>
//       <td style="padding: 12px 15px; color: #34495e;">5i = i · 5 with b = 5&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">7 = i · b has no real solution&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

// //     const sectionsContent={

// //    obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
// // - [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a real multiple of $i$
// // - [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
// // - [Complex Number](!/complex-numbers/definitions#complex_number) — the broader system containing all imaginary numbers`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
// //   link: '',
// // },

// //     obj1: {
// //   title: `The Necessity of a New Number System`,
// //   before: ``,
// //   content: `Every expansion of our number system arose from an equation that refused to yield solutions. Negative numbers emerged when subtraction demanded answers beyond the counting numbers. Fractions appeared when division insisted on exactness. Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$ that no fraction could capture. Each time, mathematicians faced a choice: declare certain problems unsolvable, or expand the boundaries of what counts as a number.

// // The equation $x^2 + 1 = 0$ poses exactly this challenge to the real number system $\\mathbb{R}$. Rearranging gives $x^2 = -1$, which asks: what number, when multiplied by itself, produces negative one? No real number qualifies. Positive numbers squared remain positive. Negative numbers squared also yield positive results, since two negative signs cancel. Zero squared gives zero. The entire real line offers no candidate.

// // Rather than abandon such equations as meaningless, mathematicians introduced a new object: the imaginary unit, denoted $i$, defined by the single property $i^2 = -1$. This definition creates exactly what the equation demands — a number whose square is negative one. The symbol $i$ does not represent any point on the traditional number line; it exists perpendicular to all real numbers, opening an entirely new dimension for mathematical exploration.

// // An equivalent notation writes $i = \\sqrt{-1}$, interpreting $i$ as the principal square root of negative one. This form emphasizes the connection to familiar radical expressions, though it requires caution. The usual rules for manipulating square roots do not always extend safely to negative radicands, a subtlety explored in the [next section](!/complex-numbers/imaginary-numbers#2). Despite its name, nothing about the imaginary unit is fictitious or unreal — it is simply a different kind of number, as legitimate as any other, governed by consistent rules that extend arithmetic into new territory.`,
// //   after: ``,
// //   link: '',
// // },


  

// //     obj2: {
// //   title: `Simplifying Square Roots of Negative Numbers`,
// //   before: ``,
// //   content: `With the imaginary unit established, we gain a systematic method for handling square roots of negative numbers — expressions that previously had no meaning within $\\mathbb{R}$. The technique extracts the negative sign as a factor of $i$, leaving behind an ordinary real radical.

// // The rule states: for any positive real number $a$, the square root of its negative equals $i$ times the square root of the positive value. Symbolically, $\\sqrt{-a} = i\\sqrt{a}$. The negative sign transforms into the imaginary unit, while the magnitude passes through unchanged.

// // Consider $\\sqrt{-4}$. Applying the rule: $\\sqrt{-4} = i\\sqrt{4} = i \\cdot 2 = 2i$. The answer $2i$ satisfies verification, since $(2i)^2 = 4i^2 = 4(-1) = -4$. For $\\sqrt{-7}$, where the radicand has no perfect square factor, we obtain $\\sqrt{-7} = i\\sqrt{7}$, leaving the irrational portion intact. A more involved example: $\\sqrt{-12} = i\\sqrt{12} = i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$, combining the extraction of $i$ with standard simplification of the remaining radical.

// // One critical warning accompanies this technique: the familiar product rule for radicals, $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, fails when both radicands are negative. A naive calculation might proceed as $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$. But this contradicts the definition — we know $\\sqrt{-1} = i$, and $i \\cdot i = i^2 = -1$, not $+1$. The error arises because the product rule assumes non-negative radicands. When negatives appear, extract $i$ from each factor first, then multiply: $\\sqrt{-1} \\cdot \\sqrt{-1} = i \\cdot i = i^2 = -1$. This trap catches many students; the safest practice converts all negative square roots to $i$-form before performing any multiplication.`,
// //   after: ``,
// //   link: '',
// // },
  
  


// //     obj3: {
// //   title: `Defining Pure Imaginary Numbers`,
// //   before: ``,
// //   content: `The imaginary unit $i$ serves as the foundation for an entire family of numbers. Multiply $i$ by any real number $b$, and the result $bi$ belongs to a special category: the pure imaginary numbers. These occupy a distinct position within the broader [complex number](!/complex-numbers) system, characterized by the complete absence of a real component.

// // Formally, when we write a complex number in standard form $z = a + bi$, the number qualifies as pure imaginary precisely when $a = 0$. The real part vanishes entirely, leaving only the imaginary term. The structure reduces to $z = 0 + bi = bi$, where $b$ can be any real value — positive, negative, rational, irrational, or even zero.

// // Examples span a wide range of appearances. Simple cases include $3i$, $-7i$, and $\\frac{1}{2}i$. More elaborate forms arise in calculations: $\\sqrt{5}i$ carries an irrational coefficient, while $\\frac{6\\sqrt{3}}{13}i$ combines fractions and radicals. Despite their varied appearances, all share the defining characteristic — no real part exists alongside the imaginary term.

// // The number zero occupies a unique position in this classification. Written as $0 = 0 + 0i$, it satisfies the condition for being real (the imaginary part equals zero) and simultaneously satisfies the condition for being pure imaginary (the real part equals zero). No other number achieves this dual membership. Zero stands alone at the intersection of the real and imaginary worlds, belonging fully to both categories. On the [complex plane](!/complex-numbers/geometric-representation), this corresponds to the single point where the horizontal real axis and the vertical imaginary axis cross — the origin itself.`,
// //   after: ``,
// //   link: '',
// // },


   

// //     obj4: {
// //   title: `Critical Distinction: The "Imaginary Part" is Real`,
// //   before: ``,
// //   content: `The terminology surrounding complex numbers contains a paradox that trips up countless students. In the expression $z = a + bi$, we call $b$ the "imaginary part" — yet $b$ itself is an ordinary real number. The name refers to which component of $z$ the value describes, not to the nature of $b$ as a number.

// // Consider $z = 5 + 3i$. The real part equals $5$, and the imaginary part equals $3$. Not $3i$ — just $3$. The coefficient standing before $i$ is what we extract and label as the imaginary part. When asked for $Im(z)$, the correct response is the real number $3$, stripped of its accompanying $i$. The imaginary unit indicates where the value lives within the complex structure; it does not become part of the value itself.

// // Notation formalizes this distinction. For any complex number $z = a + bi$, we write $Re(z) = a$ for the real part and $Im(z) = b$ for the imaginary part. Both $Re(z)$ and $Im(z)$ produce real number outputs — they extract coordinates from the complex number, much like obtaining the $x$ and $y$ values from a point in the plane.

// // The confusion intensifies with negative imaginary parts. Given $z = 2 - 7i$, students often struggle with whether the imaginary part is $-7$ or $7$. Writing the number in strict standard form as $z = 2 + (-7)i$ clarifies the situation: the coefficient multiplying $i$ is $-7$, so $Im(z) = -7$. The sign belongs to the imaginary part, not to the $i$.

// // A reliable rule of thumb: when identifying the imaginary part of any complex number, mentally rewrite it in the form $a + bi$ and read off whatever real number occupies the position directly before $i$. That number — complete with its sign, whether integer, fraction, or irrational — constitutes the imaginary part. The $i$ merely marks the location; it never participates in the answer to "what is $Im(z)$?"`,
// //   after: ``,
// //   link: '',
// // },

  
   
// //     obj5: {
// //   title: `The Cyclic Nature of the Powers of $i$`,
// //   before: ``,
// //   content: `Raising $i$ to successive powers produces a pattern that loops back on itself every four steps. This cyclic behavior distinguishes imaginary exponentiation from real number powers and provides a powerful shortcut for calculations that would otherwise seem impossibly complex.

// // Begin with the first four powers. By definition, $i^1 = i$. Squaring gives $i^2 = -1$, the foundational property. For the cube, multiply once more: $i^3 = i^2 \\cdot i = (-1) \\cdot i = -i$. The fourth power completes the cycle: $i^4 = i^2 \\cdot i^2 = (-1)(-1) = 1$. And now the pattern resets — $i^5 = i^4 \\cdot i = 1 \\cdot i = i$, returning us to where we started.

// // The sequence $i, -1, -i, 1$ repeats indefinitely. Every fourth power brings the value back to $1$, launching the cycle anew. This periodicity means that $i^{17}$ equals $i^1$, that $i^{42}$ equals $i^2$, and that $i^{1000}$ equals $i^4 = 1$. No matter how large the exponent grows, only four possible outcomes exist.

// // The computational shortcut exploits this four-cycle through division with remainder. To evaluate $i^k$ for any positive integer $k$, divide $k$ by $4$ and examine the remainder $r$. The answer matches $i^r$: remainder $0$ yields $1$, remainder $1$ yields $i$, remainder $2$ yields $-1$, and remainder $3$ yields $-i$.

// // Consider $i^{323}$. Dividing $323$ by $4$ produces $80$ with remainder $3$. Therefore $i^{323} = i^3 = -i$. The enormous exponent collapses to a single-digit calculation. Similarly, $i^{500}$ has remainder $0$ when divided by $4$, so $i^{500} = i^0 = 1$. For $i^{67}$, the division $67 ÷ 4$ leaves remainder $3$, giving $i^{67} = -i$.

// // Negative exponents follow the same logic after one preliminary step. Recall that $i^{-1} = \\frac{1}{i}$, which simplifies by multiplying numerator and denominator by $i$: $\\frac{1}{i} \\cdot \\frac{i}{i} = \\frac{i}{i^2} = \\frac{i}{-1} = -i$. Thus $i^{-1} = -i$, corresponding to remainder $3$ in the cycle. The pattern for negative powers runs backward through the same four values, and the remainder method adapts naturally once the exponent's sign is handled.`,
// //   after: ``,
// //   link: '',
// // },




// //     obj6: {
// //   title: `Geometric Visualization: The Imaginary Axis`,
// //   before: ``,
// //   content: `Numbers become tangible when we can see them. The real numbers arrange themselves along a horizontal line — the familiar number line from elementary mathematics, stretching from negative infinity on the left through zero to positive infinity on the right. Pure imaginary numbers demand their own territory, and they claim the perpendicular direction: a vertical axis passing through zero.

// // The [complex plane](!/complex-numbers/geometric-representation) combines these two axes into a unified coordinate system. The horizontal axis carries real numbers, while the vertical axis carries pure imaginary numbers. Every point in this plane represents a complex number, with its horizontal position indicating the real part and its vertical position indicating the imaginary part.

// // Pure imaginary numbers occupy the vertical axis exclusively. The number $3i$ sits three units above the origin. The number $-2i$ lies two units below. The value $\\frac{1}{2}i$ hovers halfway between zero and $i$. Each pure imaginary number $bi$ corresponds to the ordered pair $(0, b)$ — zero horizontal displacement, vertical displacement equal to $b$. The first coordinate vanishes because pure imaginary numbers have no real part.

// // This geometric arrangement reveals a beautiful symmetry in the structure of complex numbers. Real numbers provide the "width" of the system, extending left and right from the origin. Imaginary numbers provide the "height," extending up and down. Together they span every direction, allowing complex numbers to fill the entire plane rather than merely a line. A general complex number $a + bi$ appears at coordinates $(a, b)$, combining horizontal and vertical components.

// // The origin deserves special attention in this picture. Located at $(0, 0)$, it represents the number $0 = 0 + 0i$. This single point lies on both axes simultaneously — it belongs to the real numbers (being located on the horizontal axis) and to the pure imaginary numbers (being located on the vertical axis). No other point shares this property; every other location commits to one category or exists off both axes entirely as a genuinely complex number with nonzero parts.`,
// //   after: ``,
// //   link: '',
// // },


   

// //     obj7: {
// //   title: `Mathematical Properties and Conjugates`,
// //   before: ``,
// //   content: `Pure imaginary numbers exhibit distinctive behavior under the standard operations of complex arithmetic, particularly when interacting with the [conjugate](!/complex-numbers/complex-conjugate) operation. Understanding these properties illuminates why pure imaginaries form a coherent subcategory within $\\mathbb{C}$.

// // For a general complex number $z = a + bi$, the conjugate $\\bar{z} = a - bi$ negates only the imaginary component while preserving the real part. When applied to a pure imaginary number $z = bi$ (where $a = 0$), this operation produces $\\bar{z} = 0 - bi = -bi$. The conjugate of a pure imaginary is simply its negative. Geometrically, reflection across the real axis maps a point on the positive imaginary axis to the corresponding point on the negative imaginary axis — a straightforward flip through the origin along the vertical line.

// // This observation leads to a powerful classification theorem: a complex number is pure imaginary if and only if $\\bar{z} = -z$. The condition $\\bar{z} = -z$ expands to $a - bi = -a - bi$, which forces $a = -a$ and therefore $a = 0$. Conversely, when $a = 0$, the equality $\\bar{z} = -bi = -z$ holds automatically. This test provides an algebraic criterion for identifying pure imaginary numbers without examining their form directly.

// // Arithmetic with conjugates produces predictable outcomes for any complex number. Adding $z$ to its conjugate eliminates the imaginary part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$, always a real number. Subtracting the conjugate from the original eliminates the real part: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$, always pure imaginary. For pure imaginary inputs where $a = 0$, these formulas specialize: $z + \\bar{z} = 0$ and $z - \\bar{z} = 2bi = 2z$.

// // The [absolute value](!/complex-numbers/absolute-value) of a pure imaginary number simplifies dramatically. For general $z = a + bi$, the modulus formula gives $|z| = \\sqrt{a^2 + b^2}$. With $a = 0$, this reduces to $|bi| = \\sqrt{0 + b^2} = \\sqrt{b^2} = |b|$. The modulus of a pure imaginary number equals the absolute value of its coefficient — the distance from the origin along the vertical axis. The number $5i$ has modulus $5$; the number $-3i$ has modulus $3$. No square root computation required, just the magnitude of the real coefficient stripped of its sign.`,
// //   after: ``,
// //   link: '',
// // },
// //     obj8:{
// //       title:`Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number`,
// //       content:`Pure imaginary numbers can be recognized in several equivalent ways — algebraically through their standard form, by a [conjugate](!/complex-numbers/complex-conjugate) test, geometrically by their location on the imaginary axis, or multiplicatively as products of $i$ with a real number. The table below collects these four characterizations side by side, applying each to a representative pure imaginary number and a non-example to make the criteria concrete.`,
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

// // formulas-optimized: v1 | 2026-06-11 | 2 callouts (obj2, obj5)
// const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
// - [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a real multiple of $i$
// - [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
// - [Complex Number](!/complex-numbers/definitions#complex_number) — the broader system containing all imaginary numbers`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `The Necessity of a New Number System`,
//   before: ``,
//   content: `Every expansion of our number system arose from an equation that refused to yield solutions. Negative numbers emerged when subtraction demanded answers beyond the counting numbers. Fractions appeared when division insisted on exactness. Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$ that no fraction could capture. Each time, mathematicians faced a choice: declare certain problems unsolvable, or expand the boundaries of what counts as a number.

// The equation $x^2 + 1 = 0$ poses exactly this challenge to the real number system $\\mathbb{R}$. Rearranging gives $x^2 = -1$, which asks: what number, when multiplied by itself, produces negative one? No real number qualifies. Positive numbers squared remain positive. Negative numbers squared also yield positive results, since two negative signs cancel. Zero squared gives zero. The entire real line offers no candidate.

// Rather than abandon such equations as meaningless, mathematicians introduced a new object: the imaginary unit, denoted $i$, defined by the single property $i^2 = -1$. This definition creates exactly what the equation demands — a number whose square is negative one. The symbol $i$ does not represent any point on the traditional number line; it exists perpendicular to all real numbers, opening an entirely new dimension for mathematical exploration.

// An equivalent notation writes $i = \\sqrt{-1}$, interpreting $i$ as the principal square root of negative one — both ways of writing the unit appear among the [complex number symbols](!/math-symbols/complex-numbers). This form emphasizes the connection to familiar radical expressions, though it requires caution. The usual rules for manipulating square roots do not always extend safely to negative radicands, a subtlety explored in the [next section](!/complex-numbers/imaginary-numbers#2). Despite its name, nothing about the imaginary unit is fictitious or unreal — it is simply a different kind of number, as legitimate as any other, governed by consistent rules that extend arithmetic into new territory.`,
//   after: ``,
//   link: '',
// },


  

//     obj2: {
//   title: `Simplifying Square Roots of Negative Numbers`,
//   before: ``,
//   content: `With the imaginary unit established, we gain a systematic method for handling square roots of negative numbers — expressions that previously had no meaning within $\\mathbb{R}$. The technique extracts the negative sign as a factor of $i$, leaving behind an ordinary real radical.

// The rule states: for any positive real number $a$, the square root of its negative equals $i$ times the square root of the positive value:

// @academic[formula_callout:Square Root of Negative
// $$\\sqrt{-a} = i\\sqrt{a} \\quad (a > 0)$$
// /complex-numbers/formulas#square_root_of_negative]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The negative sign transforms into the imaginary unit, while the magnitude passes through unchanged.

// Consider $\\sqrt{-4}$. Applying the rule: $\\sqrt{-4} = i\\sqrt{4} = i \\cdot 2 = 2i$. The answer $2i$ satisfies verification, since $(2i)^2 = 4i^2 = 4(-1) = -4$. For $\\sqrt{-7}$, where the radicand has no perfect square factor, we obtain $\\sqrt{-7} = i\\sqrt{7}$, leaving the irrational portion intact. A more involved example: $\\sqrt{-12} = i\\sqrt{12} = i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$, combining the extraction of $i$ with standard simplification of the remaining radical.

// One critical warning accompanies this technique: the familiar product rule for radicals, $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, fails when both radicands are negative. A naive calculation might proceed as $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$. But this contradicts the definition — we know $\\sqrt{-1} = i$, and $i \\cdot i = i^2 = -1$, not $+1$. The error arises because the product rule assumes non-negative radicands. When negatives appear, extract $i$ from each factor first, then multiply: $\\sqrt{-1} \\cdot \\sqrt{-1} = i \\cdot i = i^2 = -1$. This trap catches many students; the safest practice converts all negative square roots to $i$-form before performing any multiplication.`,
//   after: ``,
//   link: '',
// },
  
  


//     obj3: {
//   title: `Defining Pure Imaginary Numbers`,
//   before: ``,
//   content: `The imaginary unit $i$ serves as the foundation for an entire family of numbers. Multiply $i$ by any real number $b$, and the result $bi$ belongs to a special category: the pure imaginary numbers. These occupy a distinct position within the broader [complex number](!/complex-numbers) system, characterized by the complete absence of a real component.

// Formally, when we write a complex number in standard form $z = a + bi$, the number qualifies as pure imaginary precisely when $a = 0$. The real part vanishes entirely, leaving only the imaginary term. The structure reduces to $z = 0 + bi = bi$, where $b$ can be any real value — positive, negative, rational, irrational, or even zero.

// Examples span a wide range of appearances. Simple cases include $3i$, $-7i$, and $\\frac{1}{2}i$. More elaborate forms arise in calculations: $\\sqrt{5}i$ carries an irrational coefficient, while $\\frac{6\\sqrt{3}}{13}i$ combines fractions and radicals. Despite their varied appearances, all share the defining characteristic — no real part exists alongside the imaginary term.

// The number zero occupies a unique position in this classification. Written as $0 = 0 + 0i$, it satisfies the condition for being real (the imaginary part equals zero) and simultaneously satisfies the condition for being pure imaginary (the real part equals zero). No other number achieves this dual membership. Zero stands alone at the intersection of the real and imaginary worlds, belonging fully to both categories. On the [complex plane](!/complex-numbers/geometric-representation), this corresponds to the single point where the horizontal real axis and the vertical imaginary axis cross — the origin itself.`,
//   after: ``,
//   link: '',
// },

// notation: {
//   title: `Imaginary Unit Notation`,
//   lead: `[Basics](!/complex-numbers/basics#notation) named the number; this page owns the unit itself — the letter, its radical alias, and the coefficient conventions around it. Engineering's dissent and the index-$i$ collision live here too.`,
//   inherited: `$z$, $a + bi$ and $\\mathbb{C}$ are owned by [complex numbers basics](!/complex-numbers/basics#notation); the extraction marks $Re(z)$, $Im(z)$ that **Critical Distinction** below leans on belong to the [algebraic form page](!/complex-numbers/algebraic-form).`,
//   entries: [
//     {
//       id: 'i-unit',
//       tex: `$i$`,
//       read: `i — the imaginary unit`,
//       means: `One letter defines the whole system: $i$ is the number whose square is $-1$. Typography carries meaning here — ISO and physics style guides set the constant upright ($\\mathrm{i}$) to separate it from italic variables, though most textbooks, this site included, keep the italic.`,
//       cases: `Coefficient $1$ is never written — $i$, not $1i$ — and parenthesization decides what a square hits: $(2i)^2 = -4$, while $2i^2 = -2$.`,
//       alsoWritten: `$j$ — electrical engineering's replacement, with $i$ reserved for current: circuit texts write $a + jb$, and Python's complex literals are @[3+2j]@.`,
//       confusedWith: `The index $i$ of sums and matrix entries — $a_i$, $\\sum_i$, $a_{ij}$ — a pure counter with no square rule; texts mixing both switch the counter to $k$, and the [sequence subscript](!/algebra/sequences/arithmetic#notation) page owns that job.`,
//       sameGlyphElsewhere: `The unit vector $\\mathbf{i}$ of [cross products](!/linear-algebra/vectors/cross-product#notation) — bold, and no accident: Hamilton's quaternion units $i, j, k$ fathered both notations.`,
//     },
//     {
//       id: 'sqrt-minus-one',
//       tex: `$\\sqrt{-1}$`,
//       read: `the square root of minus one`,
//       means: `The radical spelling of the unit: $i = \\sqrt{-1}$, read as the **principal** root. A definition by picture rather than by property — rigorous treatments start from $i^2 = -1$ instead, because the [radical sign](!/algebra/roots/properties#notation) imports rules that do not all survive the trip.`,
//       cases: `Safe as a name, dangerous as an operand: $\\sqrt{-a} = i\\sqrt{a}$ converts once, then all arithmetic happens in $i$-form — the working rule of **Simplifying Square Roots of Negative Numbers** above.`,
//       alsoWritten: `$(-1)^{1/2}$ — the fractional-exponent spelling, native wherever [rational exponents](!/algebra/powers/rational-exponents) do the writing.`,
//       confusedWith: `A license to multiply radicals. $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{1} = 1$ looks legal and is false — the product rule $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ demands non-negative radicands, and the true value is $i \\cdot i = -1$.`,
//     },
//     {
//       id: 'bi-form',
//       tex: `$bi$`,
//       read: `b i — a pure imaginary number`,
//       means: `The pure-imaginary spelling of the [general form](!/complex-numbers/basics#notation): real part gone, coefficient before unit — $2i$, never $i2$. **Defining Pure Imaginary Numbers** below fixes when the name applies.`,
//       cases: `Radical coefficients flip the order: $i\\sqrt{7}$ is preferred to $\\sqrt{7}i$, keeping the unit visibly outside the radicand; the same $i$-first instinct writes $\\cos\\theta + i\\sin\\theta$.`,
//       confusedWith: `The imaginary **part**. $Im(2 - 7i)$ is $-7$, the bare coefficient — not $-7i$; **Critical Distinction** below exists for exactly this error.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },


   

//     obj4: {
//   title: `Critical Distinction: The "Imaginary Part" is Real`,
//   before: ``,
//   content: `The terminology surrounding complex numbers contains a paradox that trips up countless students. In the expression $z = a + bi$, we call $b$ the "imaginary part" — yet $b$ itself is an ordinary real number. The name refers to which component of $z$ the value describes, not to the nature of $b$ as a number.

// Consider $z = 5 + 3i$. The real part equals $5$, and the imaginary part equals $3$. Not $3i$ — just $3$. The coefficient standing before $i$ is what we extract and label as the imaginary part. When asked for $Im(z)$, the correct response is the real number $3$, stripped of its accompanying $i$. The imaginary unit indicates where the value lives within the complex structure; it does not become part of the value itself.

// Notation formalizes this distinction. For any complex number $z = a + bi$, we write $Re(z) = a$ for the real part and $Im(z) = b$ for the imaginary part. Both $Re(z)$ and $Im(z)$ produce real number outputs — they extract coordinates from the complex number, much like obtaining the $x$ and $y$ values from a point in the plane.

// The confusion intensifies with negative imaginary parts. Given $z = 2 - 7i$, students often struggle with whether the imaginary part is $-7$ or $7$. Writing the number in strict standard form as $z = 2 + (-7)i$ clarifies the situation: the coefficient multiplying $i$ is $-7$, so $Im(z) = -7$. The sign belongs to the imaginary part, not to the $i$.

// A reliable rule of thumb: when identifying the imaginary part of any complex number, mentally rewrite it in the form $a + bi$ and read off whatever real number occupies the position directly before $i$. That number — complete with its sign, whether integer, fraction, or irrational — constitutes the imaginary part. The $i$ merely marks the location; it never participates in the answer to "what is $Im(z)$?"`,
//   after: ``,
//   link: '',
// },

  
   
//     obj5: {
//   title: `The Cyclic Nature of the Powers of $i$`,
//   before: ``,
//   content: `Raising $i$ to successive powers produces a pattern that loops back on itself every four steps. This cyclic behavior distinguishes imaginary exponentiation from real number powers and provides a powerful shortcut for calculations that would otherwise seem impossibly complex.

// @academic[formula_callout:Powers of i Cycle
// $$i^1 = i, \\quad i^2 = -1, \\quad i^3 = -i, \\quad i^4 = 1$$
// /complex-numbers/formulas#powers_of_i_cycle]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Begin with the first four powers. By definition, $i^1 = i$. Squaring gives $i^2 = -1$, the foundational property. For the cube, multiply once more: $i^3 = i^2 \\cdot i = (-1) \\cdot i = -i$. The fourth power completes the cycle: $i^4 = i^2 \\cdot i^2 = (-1)(-1) = 1$. And now the pattern resets — $i^5 = i^4 \\cdot i = 1 \\cdot i = i$, returning us to where we started.

// The sequence $i, -1, -i, 1$ repeats indefinitely. Every fourth power brings the value back to $1$, launching the cycle anew. This periodicity means that $i^{17}$ equals $i^1$, that $i^{42}$ equals $i^2$, and that $i^{1000}$ equals $i^4 = 1$. No matter how large the exponent grows, only four possible outcomes exist.

// The computational shortcut exploits this four-cycle through division with remainder. To evaluate $i^k$ for any positive integer $k$, divide $k$ by $4$ and examine the remainder $r$. The answer matches $i^r$: remainder $0$ yields $1$, remainder $1$ yields $i$, remainder $2$ yields $-1$, and remainder $3$ yields $-i$.

// Consider $i^{323}$. Dividing $323$ by $4$ produces $80$ with remainder $3$. Therefore $i^{323} = i^3 = -i$. The enormous exponent collapses to a single-digit calculation. Similarly, $i^{500}$ has remainder $0$ when divided by $4$, so $i^{500} = i^0 = 1$. For $i^{67}$, the division $67 ÷ 4$ leaves remainder $3$, giving $i^{67} = -i$.

// Negative exponents follow the same logic after one preliminary step. Recall that $i^{-1} = \\frac{1}{i}$, which simplifies by multiplying numerator and denominator by $i$: $\\frac{1}{i} \\cdot \\frac{i}{i} = \\frac{i}{i^2} = \\frac{i}{-1} = -i$. Thus $i^{-1} = -i$, corresponding to remainder $3$ in the cycle. The pattern for negative powers runs backward through the same four values, and the remainder method adapts naturally once the exponent's sign is handled.`,
//   after: ``,
//   link: '',
// },




//     obj6: {
//   title: `Geometric Visualization: The Imaginary Axis`,
//   before: ``,
//   content: `Numbers become tangible when we can see them. The real numbers arrange themselves along a horizontal line — the familiar number line from elementary mathematics, stretching from negative infinity on the left through zero to positive infinity on the right. Pure imaginary numbers demand their own territory, and they claim the perpendicular direction: a vertical axis passing through zero.

// The [complex plane](!/complex-numbers/geometric-representation) combines these two axes into a unified coordinate system. The horizontal axis carries real numbers, while the vertical axis carries pure imaginary numbers. Every point in this plane represents a complex number, with its horizontal position indicating the real part and its vertical position indicating the imaginary part.

// Pure imaginary numbers occupy the vertical axis exclusively. The number $3i$ sits three units above the origin. The number $-2i$ lies two units below. The value $\\frac{1}{2}i$ hovers halfway between zero and $i$. Each pure imaginary number $bi$ corresponds to the ordered pair $(0, b)$ — zero horizontal displacement, vertical displacement equal to $b$. The first coordinate vanishes because pure imaginary numbers have no real part.

// This geometric arrangement reveals a beautiful symmetry in the structure of complex numbers. Real numbers provide the "width" of the system, extending left and right from the origin. Imaginary numbers provide the "height," extending up and down. Together they span every direction, allowing complex numbers to fill the entire plane rather than merely a line. A general complex number $a + bi$ appears at coordinates $(a, b)$, combining horizontal and vertical components.

// The origin deserves special attention in this picture. Located at $(0, 0)$, it represents the number $0 = 0 + 0i$. This single point lies on both axes simultaneously — it belongs to the real numbers (being located on the horizontal axis) and to the pure imaginary numbers (being located on the vertical axis). No other point shares this property; every other location commits to one category or exists off both axes entirely as a genuinely complex number with nonzero parts.`,
//   after: ``,
//   link: '',
// },


   

//     obj7: {
//   title: `Mathematical Properties and Conjugates`,
//   before: ``,
//   content: `Pure imaginary numbers exhibit distinctive behavior under the standard operations of complex arithmetic, particularly when interacting with the [conjugate](!/complex-numbers/complex-conjugate) operation. Understanding these properties illuminates why pure imaginaries form a coherent subcategory within $\\mathbb{C}$.

// For a general complex number $z = a + bi$, the conjugate $\\bar{z} = a - bi$ negates only the imaginary component while preserving the real part. When applied to a pure imaginary number $z = bi$ (where $a = 0$), this operation produces $\\bar{z} = 0 - bi = -bi$. The conjugate of a pure imaginary is simply its negative. Geometrically, reflection across the real axis maps a point on the positive imaginary axis to the corresponding point on the negative imaginary axis — a straightforward flip through the origin along the vertical line.

// This observation leads to a powerful classification theorem: a complex number is pure imaginary if and only if $\\bar{z} = -z$. The condition $\\bar{z} = -z$ expands to $a - bi = -a - bi$, which forces $a = -a$ and therefore $a = 0$. Conversely, when $a = 0$, the equality $\\bar{z} = -bi = -z$ holds automatically. This test provides an algebraic criterion for identifying pure imaginary numbers without examining their form directly.

// Arithmetic with conjugates produces predictable outcomes for any complex number. Adding $z$ to its conjugate eliminates the imaginary part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$, always a real number. Subtracting the conjugate from the original eliminates the real part: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$, always pure imaginary. For pure imaginary inputs where $a = 0$, these formulas specialize: $z + \\bar{z} = 0$ and $z - \\bar{z} = 2bi = 2z$.

// The [absolute value](!/complex-numbers/absolute-value) of a pure imaginary number simplifies dramatically. For general $z = a + bi$, the modulus formula gives $|z| = \\sqrt{a^2 + b^2}$. With $a = 0$, this reduces to $|bi| = \\sqrt{0 + b^2} = \\sqrt{b^2} = |b|$. The modulus of a pure imaginary number equals the absolute value of its coefficient — the distance from the origin along the vertical axis. The number $5i$ has modulus $5$; the number $-3i$ has modulus $3$. No square root computation required, just the magnitude of the real coefficient stripped of its sign.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number`,
//       content:`Pure imaginary numbers can be recognized in several equivalent ways — algebraically through their standard form, by a [conjugate](!/complex-numbers/complex-conjugate) test, geometrically by their location on the imaginary axis, or multiplicatively as products of $i$ with a real number. The table below collects these four characterizations side by side, applying each to a representative pure imaginary number and a non-example to make the criteria concrete.`,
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
//   title: "When Real Numbers Fall Short",
//   content: `
//   The real number line stretches infinitely in both directions, accommodating every integer, fraction, and irrational value we encounter in daily life. Yet certain equations expose its limitations. The simple expression $x^2 = -1$ has no home among real numbers — squaring any real value, positive or negative, always produces a non-negative result. To address this gap, mathematics extends beyond the familiar line into a richer structure built upon a single new element: the imaginary unit $i$.
//   `
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the imaginary unit i?",
//     answer: "The imaginary unit i is a number defined by the property i² = -1. It was introduced because no real number squared can produce a negative result, yet the equation x² + 1 = 0 requires such a solution. The symbol i represents a number perpendicular to all real numbers."
//   },
//   obj2: {
//     question: "What is i squared?",
//     answer: "i² = -1 by definition. This is the fundamental property that defines the imaginary unit. Every calculation involving imaginary numbers relies on substituting -1 wherever i² appears."
//   },
//   obj3: {
//     question: "How do you simplify the square root of a negative number?",
//     answer: "For any positive real number a, √(-a) = i√a. Extract the negative sign as a factor of i, leaving the positive square root. For example, √(-4) = i√4 = 2i, and √(-7) = i√7."
//   },
//   obj4: {
//     question: "Why doesn't the product rule √a · √b = √(ab) work for negative numbers?",
//     answer: "The product rule for radicals assumes non-negative radicands. With negatives, it produces contradictions: √(-1) · √(-1) would incorrectly give √1 = 1, but we know i · i = i² = -1. Always convert negative square roots to i-form before multiplying."
//   },
//   obj5: {
//     question: "What is a pure imaginary number?",
//     answer: "A pure imaginary number has the form bi where b is a real number and the real part equals zero. Examples include 3i, -7i, and ½i. In the standard form z = a + bi, a pure imaginary number has a = 0."
//   },
//   obj6: {
//     question: "Is zero a pure imaginary number?",
//     answer: "Yes, zero is the only number that is both real and pure imaginary. Written as 0 = 0 + 0i, it satisfies both conditions: the imaginary part is zero (making it real) and the real part is zero (making it pure imaginary). It sits at the origin where the real and imaginary axes cross."
//   },
//   obj7: {
//     question: "What is the imaginary part of a complex number?",
//     answer: "For z = a + bi, the imaginary part Im(z) equals b — just the coefficient, not bi. The imaginary part is always a real number. For example, if z = 5 + 3i, then Im(z) = 3, not 3i."
//   },
//   obj8: {
//     question: "Is the imaginary part of a complex number real or imaginary?",
//     answer: "The imaginary part is always a real number. The name refers to which component it describes, not its nature. For z = a + bi, both Re(z) = a and Im(z) = b are real numbers — they are coordinates extracted from the complex number."
//   },
//   obj9: {
//     question: "What is the pattern of powers of i?",
//     answer: "Powers of i cycle through four values: i¹ = i, i² = -1, i³ = -i, i⁴ = 1, then the pattern repeats. Every fourth power returns to 1, so i⁵ = i, i⁶ = -1, and so on indefinitely."
//   },
//   obj10: {
//     question: "How do you calculate i to a large power?",
//     answer: "Divide the exponent by 4 and use the remainder. Remainder 0 gives 1, remainder 1 gives i, remainder 2 gives -1, remainder 3 gives -i. For example, i³²³ has remainder 3 when divided by 4, so i³²³ = i³ = -i."
//   },
//   obj11: {
//     question: "What is i to the power of negative 1?",
//     answer: "i⁻¹ = 1/i = -i. To simplify, multiply numerator and denominator by i: (1/i)(i/i) = i/i² = i/(-1) = -i. This corresponds to remainder 3 in the cycle of powers of i."
//   },
//   obj12: {
//     question: "Where are imaginary numbers located on the complex plane?",
//     answer: "Pure imaginary numbers lie on the vertical axis (imaginary axis) of the complex plane. The number bi corresponds to the point (0, b) — zero horizontal displacement and vertical displacement equal to b. For example, 3i is 3 units above the origin."
//   },
//   obj13: {
//     question: "What is the conjugate of a pure imaginary number?",
//     answer: "The conjugate of a pure imaginary number bi is -bi. Since conjugation negates only the imaginary part and a pure imaginary has no real part, the conjugate equals the negative of the original. This means z̄ = -z for any pure imaginary z."
//   },
//   obj14: {
//     question: "How can you test if a complex number is pure imaginary?",
//     answer: "A complex number z is pure imaginary if and only if z̄ = -z (the conjugate equals the negative). This condition forces the real part to be zero. Alternatively, check if Re(z) = 0 directly."
//   },
//   obj15: {
//     question: "What is the absolute value of a pure imaginary number?",
//     answer: "For a pure imaginary number bi, the modulus |bi| = |b|, the absolute value of the coefficient. The formula |z| = √(a² + b²) simplifies to √(b²) = |b| when a = 0. For example, |5i| = 5 and |-3i| = 3."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Imaginary Numbers",
//     "description": "Learn about imaginary numbers: the imaginary unit i, simplifying square roots of negatives, pure imaginary numbers, powers of i cycle, and the imaginary axis on the complex plane.",
//     "url": "https://www.learnmathclass.com/complex-numbers/imaginary-numbers",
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
//       "name": "Imaginary Numbers"
//     },
//     "teaches": [
//       "Definition of the imaginary unit i where i² = -1",
//       "Simplifying square roots of negative numbers",
//       "Pure imaginary numbers and their definition",
//       "Why the imaginary part is actually a real number",
//       "The cyclic pattern of powers of i",
//       "Geometric visualization on the imaginary axis",
//       "Conjugate properties of pure imaginary numbers",
//       "Four equivalent characterizations of pure imaginary numbers"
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
//         "name": "Imaginary Numbers",
//         "item": "https://www.learnmathclass.com/complex-numbers/imaginary-numbers"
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
//     obj2Table,
//     obj5Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Imaginary Numbers: Definition, Powers of i | Learn Math Class",
//       description: "Learn about imaginary numbers: the imaginary unit i, simplifying square roots of negatives, pure imaginary numbers, powers of i cycle, and the imaginary axis on the complex plane.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/imaginary-numbers",
//       name: "Imaginary Numbers"
//     },
//   }
// }
//    }



// export default function ImaginaryNumbersPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj5Table,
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
//           <div
//             key={'obj2-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj2Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Imaginary Numbers</h1>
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
import complexExplorerDiagrams from '@/app/components/calculators/complex-numbers/complexExplorerDiagrams'
import iPowersDiagrams from '@/app/components/calculators/complex-numbers/iPowersDiagrams'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import complexMultiplicationDiagrams from '@/app/components/calculators/complex-numbers/complexMultiplicationDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Why real numbers fall short and how the imaginary unit i, with i² = −1, fixes it. The page covers simplifying square roots of negative numbers, pure imaginary numbers and their notation, the four-step cycle of the powers of i, and the imaginary axis on the complex plane.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="34" r="20" fill="none" stroke="#9DB8D6" stroke-width="1"/><circle cx="40.0" cy="14.0" r="7" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><text x="40.0" y="16.5" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">i</text><circle cx="20.0" cy="34.0" r="7" fill="#FDF0D5" stroke="#854F0B" stroke-width="1"/><text x="20.0" y="36.5" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">&#8722;1</text><circle cx="39.99999999999999" cy="54.0" r="7" fill="#E9F3DD" stroke="#27500A" stroke-width="1"/><text x="39.99999999999999" y="56.5" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">&#8722;i</text><circle cx="60.0" cy="34.00000000000001" r="7" fill="#ffffff" stroke="#185FA5" stroke-width="1"/><text x="60.0" y="36.50000000000001" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">1</text><text x="40" y="37" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">i&#8319;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">repeats every 4</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Characterization","features":[{"id":"c1","name":"Form / test","type":"text"},{"id":"c2","name":"Pure imaginary example: 5i","type":"text"},{"id":"c3","name":"Non-example: 7","type":"text"}],"items":[{"id":"r1","name":"Algebraic (standard form)","values":{"c1":"Re(z) = 0; written as bi with b ∈ ℝ","c2":"Re(5i) = 0 ✓","c3":"Re(7) = 7 ≠ 0 ✗"}},{"id":"r2","name":"Conjugate test","values":{"c1":"z̄ = −z","c2":"conjugate of 5i is −5i = −(5i) ✓","c3":"conjugate of 7 is 7 ≠ −7 ✗"}},{"id":"r3","name":"Geometric","values":{"c1":"lies on vertical (imaginary) axis","c2":"point (0, 5) on imaginary axis ✓","c3":"point (7, 0) on real axis ✗"}},{"id":"r4","name":"Multiplicative","values":{"c1":"z = i · b for some real b","c2":"5i = i · 5 with b = 5 ✓","c3":"7 = i · b has no real solution ✗"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Mathematical Properties and Conjugates"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation on z","features":[{"id":"c1","name":"General z = a + bi","type":"text"},{"id":"c2","name":"Pure imaginary z = bi (a = 0)","type":"text"}],"items":[{"id":"r1","name":"Conjugate z̄","values":{"c1":"a − bi","c2":"−bi = −z"}},{"id":"r2","name":"z + z̄","values":{"c1":"2a (real)","c2":"0"}},{"id":"r3","name":"z − z̄","values":{"c1":"2bi (pure imaginary)","c2":"2bi = 2z"}},{"id":"r4","name":"Modulus |z|","values":{"c1":"√(a² + b²)","c2":"|b|"}},{"id":"r5","name":"Re(z), Im(z)","values":{"c1":"a, b","c2":"0, b"}},{"id":"r6","name":"Location in complex plane","values":{"c1":"point (a, b) anywhere in the plane","c2":"point (0, b) on the vertical (imaginary) axis"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("The Cyclic Nature of the Powers of i"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n mod 4","features":[{"id":"c1","name":"iⁿ","type":"text"},{"id":"c2","name":"Examples","type":"text"}],"items":[{"id":"r1","name":"0","values":{"c1":"1","c2":"i⁰ = 1, i⁴ = 1, i⁸ = 1, i⁵⁰⁰ = 1"}},{"id":"r2","name":"1","values":{"c1":"i","c2":"i¹ = i, i⁵ = i, i⁴⁰¹ = i"}},{"id":"r3","name":"2","values":{"c1":"−1","c2":"i² = −1, i⁶ = −1, i¹⁰² = −1"}},{"id":"r4","name":"3","values":{"c1":"−i","c2":"i³ = −i, i⁷ = −i, i³²³ = −i, i⁻¹ = −i"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Simplifying Square Roots of Negative Numbers"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Expression","features":[{"id":"c1","name":"Method","type":"text"},{"id":"c2","name":"Result","type":"text"}],"items":[{"id":"r1","name":"√(−4)","values":{"c1":"i · √4","c2":"2i"}},{"id":"r2","name":"√(−7)","values":{"c1":"i · √7 (radicand has no perfect square factor)","c2":"i√7"}},{"id":"r3","name":"√(−12)","values":{"c1":"i · √12 = i · 2√3","c2":"2i√3"}},{"id":"r4","name":"√(−1) · √(−1) (correct)","values":{"c1":"extract i first: i · i = i²","c2":"−1 ✓"}},{"id":"r5","name":"√(−1) · √(−1) (wrong)","values":{"c1":"apply product rule: √((−1)(−1)) = √1","c2":"1 ✗ — product rule fails for negative radicands"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Complex number methods", items: [
      { skill: "Simplify a power of i", href: "/complex-numbers/methods#powers-of-i", desc: "A power of the imaginary unit appears in an expression or a product: $i^2$ after multiplying out, $i^{3}$, $i^{47}$, $i^{100}$.", level: "atomic" },
      { skill: "Find the square roots of a complex number", href: "/complex-numbers/methods/complex-square-roots", desc: "Set $(x + yi)^2 = a + bi$, use $x^2 - y^2 = a$ and $x^2 + y^2 = |w|$, and pick the signs from $2xy = b$.", level: "composite" },
      { skill: "Solve a quadratic equation with complex roots", href: "/complex-numbers/methods/quadratic-complex-roots", desc: "Use the quadratic formula; a negative discriminant gives $\\sqrt{-k} = i\\sqrt{k}$, a complex one needs a complex square root.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){

  const keyWords = [
  "imaginary numbers",
  "imaginary unit",
  "i squared equals negative one",
  "what is i in math",
  "pure imaginary numbers",
  "square root of negative number",
  "powers of i",
  "i to the power",
  "imaginary axis",
  "imaginary part",
  "simplify square root negative",
  "i cycle pattern",
  "sqrt(-1)",
  "complex number imaginary part",
  "pure imaginary definition"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: simplifying √(−a) + product-rule warning
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Expression</th>
      <th style="${tableHeaders.aggregation}">Method</th>
      <th style="${tableHeaders.aggregation}">Result</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−4)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−7)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √7 (radicand has no perfect square factor)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i√7</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−12)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · √12 = i · 2√3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i√3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(−1) · √(−1)&nbsp;&nbsp;<span style="color: #27ae60;">(correct)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extract i first: i · i = i²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">√(−1) · √(−1)&nbsp;&nbsp;<span style="color: #e74c3c;">(wrong)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">apply product rule: √((−1)(−1)) = √1</td>
      <td style="padding: 12px 15px; color: #34495e;">1&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span>&nbsp;&nbsp;<span style="font-size: 13px;">— product rule fails for negative radicands</span></td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation/reference: powers of i cycle
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n mod 4</th>
      <th style="${tableHeaders.aggregation} text-align: center;">iⁿ</th>
      <th style="${tableHeaders.aggregation}">Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i⁰ = 1, i⁴ = 1, i⁸ = 1, i⁵⁰⁰ = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i¹ = i, i⁵ = i, i⁴⁰¹ = i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center; font-weight: bold;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i² = −1, i⁶ = −1, i¹⁰² = −1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center; font-weight: bold;">−i</td>
      <td style="padding: 12px 15px; color: #34495e;">i³ = −i, i⁷ = −i, i³²³ = −i, i⁻¹ = −i</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — comparison: pure imaginary specialization of general formulas
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Operation on z</th>
      <th style="${tableHeaders.comparison}">General z = a + bi</th>
      <th style="${tableHeaders.comparison}">Pure imaginary z = bi&nbsp;&nbsp;(a = 0)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a − bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−bi = −z</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2a (real)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi (pure imaginary)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi = 2z</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus |z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(a² + b²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|b|</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Re(z), Im(z)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a, b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0, b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Location in complex plane</td>
      <td style="padding: 12px 15px; color: #34495e;">point (a, b) anywhere in the plane</td>
      <td style="padding: 12px 15px; color: #34495e;">point (0, b) on the vertical (imaginary) axis</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: four characterizations of pure imaginary
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Characterization</th>
      <th style="${tableHeaders.summary}">Form / test</th>
      <th style="${tableHeaders.summary}">Pure imaginary example: 5i</th>
      <th style="${tableHeaders.summary}">Non-example: 7</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic (standard form)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(z) = 0; written as bi with b ∈ ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(5i) = 0&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Re(7) = 7 ≠ 0&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = −z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 5i is −5i = −(5i)&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of 7 is 7 ≠ −7&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lies on vertical (imaginary) axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point (0, 5) on imaginary axis&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point (7, 0) on real axis&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiplicative</td>
      <td style="padding: 12px 15px; color: #34495e;">z = i · b for some real b</td>
      <td style="padding: 12px 15px; color: #34495e;">5i = i · 5 with b = 5&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
      <td style="padding: 12px 15px; color: #34495e;">7 = i · b has no real solution&nbsp;&nbsp;<span style="color: #e74c3c; font-weight: bold;">✗</span></td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

//     const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
// - [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a real multiple of $i$
// - [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
// - [Complex Number](!/complex-numbers/definitions#complex_number) — the broader system containing all imaginary numbers`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `The Necessity of a New Number System`,
//   before: ``,
//   content: `Every expansion of our number system arose from an equation that refused to yield solutions. Negative numbers emerged when subtraction demanded answers beyond the counting numbers. Fractions appeared when division insisted on exactness. Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$ that no fraction could capture. Each time, mathematicians faced a choice: declare certain problems unsolvable, or expand the boundaries of what counts as a number.

// The equation $x^2 + 1 = 0$ poses exactly this challenge to the real number system $\\mathbb{R}$. Rearranging gives $x^2 = -1$, which asks: what number, when multiplied by itself, produces negative one? No real number qualifies. Positive numbers squared remain positive. Negative numbers squared also yield positive results, since two negative signs cancel. Zero squared gives zero. The entire real line offers no candidate.

// Rather than abandon such equations as meaningless, mathematicians introduced a new object: the imaginary unit, denoted $i$, defined by the single property $i^2 = -1$. This definition creates exactly what the equation demands — a number whose square is negative one. The symbol $i$ does not represent any point on the traditional number line; it exists perpendicular to all real numbers, opening an entirely new dimension for mathematical exploration.

// An equivalent notation writes $i = \\sqrt{-1}$, interpreting $i$ as the principal square root of negative one. This form emphasizes the connection to familiar radical expressions, though it requires caution. The usual rules for manipulating square roots do not always extend safely to negative radicands, a subtlety explored in the [next section](!/complex-numbers/imaginary-numbers#2). Despite its name, nothing about the imaginary unit is fictitious or unreal — it is simply a different kind of number, as legitimate as any other, governed by consistent rules that extend arithmetic into new territory.`,
//   after: ``,
//   link: '',
// },


  

//     obj2: {
//   title: `Simplifying Square Roots of Negative Numbers`,
//   before: ``,
//   content: `With the imaginary unit established, we gain a systematic method for handling square roots of negative numbers — expressions that previously had no meaning within $\\mathbb{R}$. The technique extracts the negative sign as a factor of $i$, leaving behind an ordinary real radical.

// The rule states: for any positive real number $a$, the square root of its negative equals $i$ times the square root of the positive value. Symbolically, $\\sqrt{-a} = i\\sqrt{a}$. The negative sign transforms into the imaginary unit, while the magnitude passes through unchanged.

// Consider $\\sqrt{-4}$. Applying the rule: $\\sqrt{-4} = i\\sqrt{4} = i \\cdot 2 = 2i$. The answer $2i$ satisfies verification, since $(2i)^2 = 4i^2 = 4(-1) = -4$. For $\\sqrt{-7}$, where the radicand has no perfect square factor, we obtain $\\sqrt{-7} = i\\sqrt{7}$, leaving the irrational portion intact. A more involved example: $\\sqrt{-12} = i\\sqrt{12} = i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$, combining the extraction of $i$ with standard simplification of the remaining radical.

// One critical warning accompanies this technique: the familiar product rule for radicals, $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, fails when both radicands are negative. A naive calculation might proceed as $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$. But this contradicts the definition — we know $\\sqrt{-1} = i$, and $i \\cdot i = i^2 = -1$, not $+1$. The error arises because the product rule assumes non-negative radicands. When negatives appear, extract $i$ from each factor first, then multiply: $\\sqrt{-1} \\cdot \\sqrt{-1} = i \\cdot i = i^2 = -1$. This trap catches many students; the safest practice converts all negative square roots to $i$-form before performing any multiplication.`,
//   after: ``,
//   link: '',
// },
  
  


//     obj3: {
//   title: `Defining Pure Imaginary Numbers`,
//   before: ``,
//   content: `The imaginary unit $i$ serves as the foundation for an entire family of numbers. Multiply $i$ by any real number $b$, and the result $bi$ belongs to a special category: the pure imaginary numbers. These occupy a distinct position within the broader [complex number](!/complex-numbers) system, characterized by the complete absence of a real component.

// Formally, when we write a complex number in standard form $z = a + bi$, the number qualifies as pure imaginary precisely when $a = 0$. The real part vanishes entirely, leaving only the imaginary term. The structure reduces to $z = 0 + bi = bi$, where $b$ can be any real value — positive, negative, rational, irrational, or even zero.

// Examples span a wide range of appearances. Simple cases include $3i$, $-7i$, and $\\frac{1}{2}i$. More elaborate forms arise in calculations: $\\sqrt{5}i$ carries an irrational coefficient, while $\\frac{6\\sqrt{3}}{13}i$ combines fractions and radicals. Despite their varied appearances, all share the defining characteristic — no real part exists alongside the imaginary term.

// The number zero occupies a unique position in this classification. Written as $0 = 0 + 0i$, it satisfies the condition for being real (the imaginary part equals zero) and simultaneously satisfies the condition for being pure imaginary (the real part equals zero). No other number achieves this dual membership. Zero stands alone at the intersection of the real and imaginary worlds, belonging fully to both categories. On the [complex plane](!/complex-numbers/geometric-representation), this corresponds to the single point where the horizontal real axis and the vertical imaginary axis cross — the origin itself.`,
//   after: ``,
//   link: '',
// },


   

//     obj4: {
//   title: `Critical Distinction: The "Imaginary Part" is Real`,
//   before: ``,
//   content: `The terminology surrounding complex numbers contains a paradox that trips up countless students. In the expression $z = a + bi$, we call $b$ the "imaginary part" — yet $b$ itself is an ordinary real number. The name refers to which component of $z$ the value describes, not to the nature of $b$ as a number.

// Consider $z = 5 + 3i$. The real part equals $5$, and the imaginary part equals $3$. Not $3i$ — just $3$. The coefficient standing before $i$ is what we extract and label as the imaginary part. When asked for $Im(z)$, the correct response is the real number $3$, stripped of its accompanying $i$. The imaginary unit indicates where the value lives within the complex structure; it does not become part of the value itself.

// Notation formalizes this distinction. For any complex number $z = a + bi$, we write $Re(z) = a$ for the real part and $Im(z) = b$ for the imaginary part. Both $Re(z)$ and $Im(z)$ produce real number outputs — they extract coordinates from the complex number, much like obtaining the $x$ and $y$ values from a point in the plane.

// The confusion intensifies with negative imaginary parts. Given $z = 2 - 7i$, students often struggle with whether the imaginary part is $-7$ or $7$. Writing the number in strict standard form as $z = 2 + (-7)i$ clarifies the situation: the coefficient multiplying $i$ is $-7$, so $Im(z) = -7$. The sign belongs to the imaginary part, not to the $i$.

// A reliable rule of thumb: when identifying the imaginary part of any complex number, mentally rewrite it in the form $a + bi$ and read off whatever real number occupies the position directly before $i$. That number — complete with its sign, whether integer, fraction, or irrational — constitutes the imaginary part. The $i$ merely marks the location; it never participates in the answer to "what is $Im(z)$?"`,
//   after: ``,
//   link: '',
// },

  
   
//     obj5: {
//   title: `The Cyclic Nature of the Powers of $i$`,
//   before: ``,
//   content: `Raising $i$ to successive powers produces a pattern that loops back on itself every four steps. This cyclic behavior distinguishes imaginary exponentiation from real number powers and provides a powerful shortcut for calculations that would otherwise seem impossibly complex.

// Begin with the first four powers. By definition, $i^1 = i$. Squaring gives $i^2 = -1$, the foundational property. For the cube, multiply once more: $i^3 = i^2 \\cdot i = (-1) \\cdot i = -i$. The fourth power completes the cycle: $i^4 = i^2 \\cdot i^2 = (-1)(-1) = 1$. And now the pattern resets — $i^5 = i^4 \\cdot i = 1 \\cdot i = i$, returning us to where we started.

// The sequence $i, -1, -i, 1$ repeats indefinitely. Every fourth power brings the value back to $1$, launching the cycle anew. This periodicity means that $i^{17}$ equals $i^1$, that $i^{42}$ equals $i^2$, and that $i^{1000}$ equals $i^4 = 1$. No matter how large the exponent grows, only four possible outcomes exist.

// The computational shortcut exploits this four-cycle through division with remainder. To evaluate $i^k$ for any positive integer $k$, divide $k$ by $4$ and examine the remainder $r$. The answer matches $i^r$: remainder $0$ yields $1$, remainder $1$ yields $i$, remainder $2$ yields $-1$, and remainder $3$ yields $-i$.

// Consider $i^{323}$. Dividing $323$ by $4$ produces $80$ with remainder $3$. Therefore $i^{323} = i^3 = -i$. The enormous exponent collapses to a single-digit calculation. Similarly, $i^{500}$ has remainder $0$ when divided by $4$, so $i^{500} = i^0 = 1$. For $i^{67}$, the division $67 ÷ 4$ leaves remainder $3$, giving $i^{67} = -i$.

// Negative exponents follow the same logic after one preliminary step. Recall that $i^{-1} = \\frac{1}{i}$, which simplifies by multiplying numerator and denominator by $i$: $\\frac{1}{i} \\cdot \\frac{i}{i} = \\frac{i}{i^2} = \\frac{i}{-1} = -i$. Thus $i^{-1} = -i$, corresponding to remainder $3$ in the cycle. The pattern for negative powers runs backward through the same four values, and the remainder method adapts naturally once the exponent's sign is handled.`,
//   after: ``,
//   link: '',
// },




//     obj6: {
//   title: `Geometric Visualization: The Imaginary Axis`,
//   before: ``,
//   content: `Numbers become tangible when we can see them. The real numbers arrange themselves along a horizontal line — the familiar number line from elementary mathematics, stretching from negative infinity on the left through zero to positive infinity on the right. Pure imaginary numbers demand their own territory, and they claim the perpendicular direction: a vertical axis passing through zero.

// The [complex plane](!/complex-numbers/geometric-representation) combines these two axes into a unified coordinate system. The horizontal axis carries real numbers, while the vertical axis carries pure imaginary numbers. Every point in this plane represents a complex number, with its horizontal position indicating the real part and its vertical position indicating the imaginary part.

// Pure imaginary numbers occupy the vertical axis exclusively. The number $3i$ sits three units above the origin. The number $-2i$ lies two units below. The value $\\frac{1}{2}i$ hovers halfway between zero and $i$. Each pure imaginary number $bi$ corresponds to the ordered pair $(0, b)$ — zero horizontal displacement, vertical displacement equal to $b$. The first coordinate vanishes because pure imaginary numbers have no real part.

// This geometric arrangement reveals a beautiful symmetry in the structure of complex numbers. Real numbers provide the "width" of the system, extending left and right from the origin. Imaginary numbers provide the "height," extending up and down. Together they span every direction, allowing complex numbers to fill the entire plane rather than merely a line. A general complex number $a + bi$ appears at coordinates $(a, b)$, combining horizontal and vertical components.

// The origin deserves special attention in this picture. Located at $(0, 0)$, it represents the number $0 = 0 + 0i$. This single point lies on both axes simultaneously — it belongs to the real numbers (being located on the horizontal axis) and to the pure imaginary numbers (being located on the vertical axis). No other point shares this property; every other location commits to one category or exists off both axes entirely as a genuinely complex number with nonzero parts.`,
//   after: ``,
//   link: '',
// },


   

//     obj7: {
//   title: `Mathematical Properties and Conjugates`,
//   before: ``,
//   content: `Pure imaginary numbers exhibit distinctive behavior under the standard operations of complex arithmetic, particularly when interacting with the [conjugate](!/complex-numbers/complex-conjugate) operation. Understanding these properties illuminates why pure imaginaries form a coherent subcategory within $\\mathbb{C}$.

// For a general complex number $z = a + bi$, the conjugate $\\bar{z} = a - bi$ negates only the imaginary component while preserving the real part. When applied to a pure imaginary number $z = bi$ (where $a = 0$), this operation produces $\\bar{z} = 0 - bi = -bi$. The conjugate of a pure imaginary is simply its negative. Geometrically, reflection across the real axis maps a point on the positive imaginary axis to the corresponding point on the negative imaginary axis — a straightforward flip through the origin along the vertical line.

// This observation leads to a powerful classification theorem: a complex number is pure imaginary if and only if $\\bar{z} = -z$. The condition $\\bar{z} = -z$ expands to $a - bi = -a - bi$, which forces $a = -a$ and therefore $a = 0$. Conversely, when $a = 0$, the equality $\\bar{z} = -bi = -z$ holds automatically. This test provides an algebraic criterion for identifying pure imaginary numbers without examining their form directly.

// Arithmetic with conjugates produces predictable outcomes for any complex number. Adding $z$ to its conjugate eliminates the imaginary part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$, always a real number. Subtracting the conjugate from the original eliminates the real part: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$, always pure imaginary. For pure imaginary inputs where $a = 0$, these formulas specialize: $z + \\bar{z} = 0$ and $z - \\bar{z} = 2bi = 2z$.

// The [absolute value](!/complex-numbers/absolute-value) of a pure imaginary number simplifies dramatically. For general $z = a + bi$, the modulus formula gives $|z| = \\sqrt{a^2 + b^2}$. With $a = 0$, this reduces to $|bi| = \\sqrt{0 + b^2} = \\sqrt{b^2} = |b|$. The modulus of a pure imaginary number equals the absolute value of its coefficient — the distance from the origin along the vertical axis. The number $5i$ has modulus $5$; the number $-3i$ has modulus $3$. No square root computation required, just the magnitude of the real coefficient stripped of its sign.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number`,
//       content:`Pure imaginary numbers can be recognized in several equivalent ways — algebraically through their standard form, by a [conjugate](!/complex-numbers/complex-conjugate) test, geometrically by their location on the imaginary axis, or multiplicatively as products of $i$ with a real number. The table below collects these four characterizations side by side, applying each to a representative pure imaginary number and a non-example to make the criteria concrete.`,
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

// formulas-optimized: v1 | 2026-06-11 | 2 callouts (obj2, obj5)
// Concept introduction (section 1) — template E, widening. Running instance:
// x² = −1, with √−9 = 3i. Old obj1 text (four paragraphs, no widgets) is kept
// in sectionsContent.obj1, unused, and reused verbatim; the section's number
// system ladder with its two lines is carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSquaresTable = ciTableOpen(['x', 'x²', 'equals −1?']) +
  ciRow(['−2', '4', 'no']) +
  ciRow(['−1', '1', 'no'], { shade: true }) +
  ciRow(['−0.5', '0.25', 'no']) +
  ciRow(['0', '0', 'no'], { shade: true }) +
  ciRow(['0.5', '0.25', 'no']) +
  ciRow(['1', '1', 'no'], { shade: true }) +
  ciRow(['2', '4', 'no'], { last: true }) +
  '</tbody></table>'
const ciRulesTable = ciTableOpen(['old rule', 'with i']) +
  ciRow(['like terms add', '2i + 3i = 5i']) +
  ciRow(['numbers multiply', '3 · 2i = 6i'], { shade: true }) +
  ciRow(['a square root undoes a square', '√−9 = 3i, and (3i)² = 9i² = −9']) +
  ciRow(['x² = −1 now has roots', 'x = i and x = −i'], { shade: true, last: true, color: '#2563EB', cols: [1] }) +
  '</tbody></table>'
const ciLossTable = ciTableOpen(['familiar rule', 'what happens with i']) +
  ciRow(['every number is &gt; 0, = 0 or &lt; 0', 'i is none of them: i &gt; 0 and i &lt; 0 would both give i² &gt; 0'], { color: '#a4243b', cols: [1] }) +
  ciRow(['√a · √b = √(ab)', '√−1 · √−1 = i · i = −1, but √((−1)(−1)) = √1 = 1'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
  '</tbody></table>'

const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
- [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a real multiple of $i$
- [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
- [Complex Number](!/complex-numbers/definitions#complex_number) — the broader system containing all imaginary numbers`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `The Necessity of a New Number System`,
  before: ``,
  content: `Every expansion of our number system arose from an equation that refused to yield solutions. Negative numbers emerged when subtraction demanded answers beyond the counting numbers. Fractions appeared when division insisted on exactness. Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$ that no fraction could capture. Each time, mathematicians faced a choice: declare certain problems unsolvable, or expand the boundaries of what counts as a number.

The equation $x^2 + 1 = 0$ poses exactly this challenge to the real number system $\\mathbb{R}$. Rearranging gives $x^2 = -1$, which asks: what number, when multiplied by itself, produces negative one? No real number qualifies. Positive numbers squared remain positive. Negative numbers squared also yield positive results, since two negative signs cancel. Zero squared gives zero. The entire real line offers no candidate.

Rather than abandon such equations as meaningless, mathematicians introduced a new object: the imaginary unit, denoted $i$, defined by the single property $i^2 = -1$. This definition creates exactly what the equation demands — a number whose square is negative one. The symbol $i$ does not represent any point on the traditional number line; it exists perpendicular to all real numbers, opening an entirely new dimension for mathematical exploration.

An equivalent notation writes $i = \\sqrt{-1}$, interpreting $i$ as the principal square root of negative one — both ways of writing the unit appear among the [complex number symbols](!/math-symbols/complex-numbers). This form emphasizes the connection to familiar radical expressions, though it requires caution. The usual rules for manipulating square roots do not always extend safely to negative radicands, a subtlety explored in the [next section](!/complex-numbers/imaginary-numbers#2). Despite its name, nothing about the imaginary unit is fictitious or unreal — it is simply a different kind of number, as legitimate as any other, governed by consistent rules that extend arithmetic into new territory.`,
  after: ``,
  link: '',
},


  

    obj2: {
  title: `Simplifying Square Roots of Negative Numbers`,
  before: ``,
  content: `With the imaginary unit established, we gain a systematic method for handling square roots of negative numbers — expressions that previously had no meaning within $\\mathbb{R}$. The technique extracts the negative sign as a factor of $i$, leaving behind an ordinary real radical.

The rule states: for any positive real number $a$, the square root of its negative equals $i$ times the square root of the positive value:

@academic[formula_callout:Square Root of Negative
$$\\sqrt{-a} = i\\sqrt{a} \\quad (a > 0)$$
/complex-numbers/formulas#square_root_of_negative]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The negative sign transforms into the imaginary unit, while the magnitude passes through unchanged.

@academic[pitfall,aside:true,width:35%:Taking the minus sign out of the root
Simplifying $\\sqrt{-9}$ to $-3$ moves the minus sign outside the root, but $(-3)^2 = 9$, not $-9$. The root is $\\sqrt{-9} = i\\sqrt{9} = 3i$, since $(3i)^2 = 9i^2 = -9$.
[Read more](!#pitfall-taking-the-minus-sign-out-of-the-root)]@

@academic[example:Example
Consider $\\sqrt{-4}$. Applying the rule: $\\sqrt{-4} = i\\sqrt{4} = i \\cdot 2 = 2i$. The answer $2i$ satisfies verification, since $(2i)^2 = 4i^2 = 4(-1) = -4$.]@

For $\\sqrt{-7}$, where the radicand has no perfect square factor, we obtain $\\sqrt{-7} = i\\sqrt{7}$, leaving the irrational portion intact. A more involved example: $\\sqrt{-12} = i\\sqrt{12} = i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$, combining the extraction of $i$ with standard simplification of the remaining radical.


One critical warning accompanies this technique: the familiar product rule for radicals, $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, fails when both radicands are negative. A naive calculation might proceed as $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$. But this contradicts the definition — we know $\\sqrt{-1} = i$, and $i \\cdot i = i^2 = -1$, not $+1$. The error arises because the product rule assumes non-negative radicands. When negatives appear, extract $i$ from each factor first, then multiply: $\\sqrt{-1} \\cdot \\sqrt{-1} = i \\cdot i = i^2 = -1$. This trap catches many students; the safest practice converts all negative square roots to $i$-form before performing any multiplication.`,
  after: ``,
  link: '',
},
  
  


    obj3: {
  title: `Defining Pure Imaginary Numbers`,
  before: ``,
  content: `The imaginary unit $i$ serves as the foundation for an entire family of numbers. Multiply $i$ by any real number $b$, and the result $bi$ belongs to a special category: the pure imaginary numbers. These occupy a distinct position within the broader [complex number](!/complex-numbers) system, characterized by the complete absence of a real component.

Formally, when we write a complex number in standard form $z = a + bi$, the number qualifies as pure imaginary precisely when $a = 0$. The real part vanishes entirely, leaving only the imaginary term. The structure reduces to $z = 0 + bi = bi$, where $b$ can be any real value — positive, negative, rational, irrational, or even zero.

@academic[pitfall,aside:true,width:35%:Judging by the letter i
Calling $4i^2$ pure imaginary because it contains $i$ skips the simplification: $4i^2 = 4(-1) = -4$, a real number. Write the number as $a + bi$ first; it is pure imaginary only when $a = 0$.
[Read more](!#pitfall-judging-by-the-letter-i)]@

Examples span a wide range of appearances. Simple cases include $3i$, $-7i$, and $\\frac{1}{2}i$. More elaborate forms arise in calculations: $\\sqrt{5}i$ carries an irrational coefficient, while $\\frac{6\\sqrt{3}}{13}i$ combines fractions and radicals. Despite their varied appearances, all share the defining characteristic — no real part exists alongside the imaginary term.

The number zero occupies a unique position in this classification. Written as $0 = 0 + 0i$, it satisfies the condition for being real (the imaginary part equals zero) and simultaneously satisfies the condition for being pure imaginary (the real part equals zero). No other number achieves this dual membership. Zero stands alone at the intersection of the real and imaginary worlds, belonging fully to both categories. On the [complex plane](!/complex-numbers/geometric-representation), this corresponds to the single point where the horizontal real axis and the vertical imaginary axis cross — the origin itself.`,
  after: ``,
  link: '',
},

notation: {
  title: `Imaginary Unit Notation`,
  lead: `[Basics](!/complex-numbers/basics#notation) named the number; this page owns the unit itself — the letter, its radical alias, and the coefficient conventions around it. Engineering's dissent and the index-$i$ collision live here too.`,
  inherited: `$z$, $a + bi$ and $\\mathbb{C}$ are owned by [complex numbers basics](!/complex-numbers/basics#notation); the extraction marks $Re(z)$, $Im(z)$ that **Critical Distinction** below leans on belong to the [algebraic form page](!/complex-numbers/algebraic-form).`,
  entries: [
    {
      id: 'i-unit',
      tex: `$i$`,
      read: `i — the imaginary unit`,
      means: `One letter defines the whole system: $i$ is the number whose square is $-1$. Typography carries meaning here — ISO and physics style guides set the constant upright ($\\mathrm{i}$) to separate it from italic variables, though most textbooks, this site included, keep the italic.`,
      cases: `Coefficient $1$ is never written — $i$, not $1i$ — and parenthesization decides what a square hits: $(2i)^2 = -4$, while $2i^2 = -2$.`,
      alsoWritten: `$j$ — electrical engineering's replacement, with $i$ reserved for current: circuit texts write $a + jb$, and Python's complex literals are @[3+2j]@.`,
      confusedWith: `The index $i$ of sums and matrix entries — $a_i$, $\\sum_i$, $a_{ij}$ — a pure counter with no square rule; texts mixing both switch the counter to $k$, and the [sequence subscript](!/algebra/sequences/arithmetic#notation) page owns that job.`,
      sameGlyphElsewhere: `The unit vector $\\mathbf{i}$ of [cross products](!/linear-algebra/vectors/cross-product#notation) — bold, and no accident: Hamilton's quaternion units $i, j, k$ fathered both notations.`,
    },
    {
      id: 'sqrt-minus-one',
      tex: `$\\sqrt{-1}$`,
      read: `the square root of minus one`,
      means: `The radical spelling of the unit: $i = \\sqrt{-1}$, read as the **principal** root. A definition by picture rather than by property — rigorous treatments start from $i^2 = -1$ instead, because the [radical sign](!/algebra/roots/properties#notation) imports rules that do not all survive the trip.`,
      cases: `Safe as a name, dangerous as an operand: $\\sqrt{-a} = i\\sqrt{a}$ converts once, then all arithmetic happens in $i$-form — the working rule of **Simplifying Square Roots of Negative Numbers** above.`,
      alsoWritten: `$(-1)^{1/2}$ — the fractional-exponent spelling, native wherever [rational exponents](!/algebra/powers/rational-exponents) do the writing.`,
      confusedWith: `A license to multiply radicals. $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{1} = 1$ looks legal and is false — the product rule $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ demands non-negative radicands, and the true value is $i \\cdot i = -1$.`,
    },
    {
      id: 'bi-form',
      tex: `$bi$`,
      read: `b i — a pure imaginary number`,
      means: `The pure-imaginary spelling of the [general form](!/complex-numbers/basics#notation): real part gone, coefficient before unit — $2i$, never $i2$. **Defining Pure Imaginary Numbers** below fixes when the name applies.`,
      cases: `Radical coefficients flip the order: $i\\sqrt{7}$ is preferred to $\\sqrt{7}i$, keeping the unit visibly outside the radicand; the same $i$-first instinct writes $\\cos\\theta + i\\sin\\theta$.`,
      confusedWith: `The imaginary **part**. $Im(2 - 7i)$ is $-7$, the bare coefficient — not $-7i$; **Critical Distinction** below exists for exactly this error.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},


   

    obj4: {
  title: `Critical Distinction: The "Imaginary Part" is Real`,
  before: ``,
  content: `The terminology surrounding complex numbers contains a paradox that trips up countless students. In the expression $z = a + bi$, we call $b$ the "imaginary part" — yet $b$ itself is an ordinary real number. The name refers to which component of $z$ the value describes, not to the nature of $b$ as a number.

Consider $z = 5 + 3i$. The real part equals $5$, and the imaginary part equals $3$. Not $3i$ — just $3$. The coefficient standing before $i$ is what we extract and label as the imaginary part. When asked for $Im(z)$, the correct response is the real number $3$, stripped of its accompanying $i$. The imaginary unit indicates where the value lives within the complex structure; it does not become part of the value itself.

Notation formalizes this distinction. For any complex number $z = a + bi$, we write $Re(z) = a$ for the real part and $Im(z) = b$ for the imaginary part.

@academic[fact,id:imaginary-part-is-real:The imaginary part is a real number
The name suggests that the imaginary part of $z$ is imaginary. It is not: for $z = a + bi$, $\\operatorname{Im} z = b$, a real number, just like $\\operatorname{Re} z = a$. The $i$ is not part of it.
---
builton: Real part | /complex-numbers/definitions#real_part
builton: Imaginary part | /complex-numbers/definitions#imaginary_part
summary: $\\operatorname{Re} z$ and $\\operatorname{Im} z$ are real numbers.
===
The confusion intensifies with negative imaginary parts. Given $z = 2 - 7i$, students often struggle with whether the imaginary part is $-7$ or $7$. Writing the number in strict standard form as $z = 2 + (-7)i$ clarifies the situation: the coefficient multiplying $i$ is $-7$, so $Im(z) = -7$. The sign belongs to the imaginary part, not to the $i$.]@

A reliable rule of thumb: when identifying the imaginary part of any complex number, mentally rewrite it in the form $a + bi$ and read off whatever real number occupies the position directly before $i$. That number — complete with its sign, whether integer, fraction, or irrational — constitutes the imaginary part. The $i$ merely marks the location; it never participates in the answer to "what is $Im(z)$?"`,
  after: ``,
  link: '',
},

  
   
    obj5: {
  title: `The Cyclic Nature of the Powers of $i$`,
  before: ``,
  content: `Raising $i$ to successive powers produces a pattern that loops back on itself every four steps. This cyclic behavior distinguishes imaginary exponentiation from real number powers and provides a powerful shortcut for calculations that would otherwise seem impossibly complex.

@academic[formula_callout:Powers of i Cycle
$$i^1 = i, \\quad i^2 = -1, \\quad i^3 = -i, \\quad i^4 = 1$$
/complex-numbers/formulas#powers_of_i_cycle]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Begin with the first four powers. By definition, $i^1 = i$. Squaring gives $i^2 = -1$, the foundational property. For the cube, multiply once more: $i^3 = i^2 \\cdot i = (-1) \\cdot i = -i$. The fourth power completes the cycle: $i^4 = i^2 \\cdot i^2 = (-1)(-1) = 1$. And now the pattern resets — $i^5 = i^4 \\cdot i = 1 \\cdot i = i$, returning us to where we started.

The sequence $i, -1, -i, 1$ repeats indefinitely. Every fourth power brings the value back to $1$, launching the cycle anew. This periodicity means that $i^{17}$ equals $i^1$, that $i^{42}$ equals $i^2$, and that $i^{1000}$ equals $i^4 = 1$. No matter how large the exponent grows, only four possible outcomes exist.

@academic[pitfall,aside:true,width:35%:Treating every even power as −1
Taking $i^{100} = -1$ because $100$ is even treats the powers like $(-1)^n$, which alternate in twos. The powers of $i$ cycle in fours: $i^{100} = (i^4)^{25} = 1$; only even exponents with remainder $2$, like $i^{102}$, give $-1$.
[Read more](!#pitfall-treating-every-even-power-as-1)]@

The computational shortcut exploits this four-cycle through division with remainder. To evaluate $i^k$ for any positive integer $k$, divide $k$ by $4$ and examine the remainder $r$. The answer matches $i^r$: remainder $0$ yields $1$, remainder $1$ yields $i$, remainder $2$ yields $-1$, and remainder $3$ yields $-i$.

@academic[example:Example
Consider $i^{323}$. Dividing $323$ by $4$ produces $80$ with remainder $3$. Therefore $i^{323} = i^3 = -i$.]@

The enormous exponent collapses to a single-digit calculation. Similarly, $i^{500}$ has remainder $0$ when divided by $4$, so $i^{500} = i^0 = 1$. For $i^{67}$, the division $67 ÷ 4$ leaves remainder $3$, giving $i^{67} = -i$.

@academic[pitfall,aside:true,width:35%:Ignoring the sign of the exponent
Evaluating $i^{-3}$ as $i^3 = -i$ drops the minus sign of the exponent. In fact $i^{-3} = \\frac{1}{i^3} = \\frac{1}{-i} = i$; adding $4$ to the exponent gives the same, $i^{-3} = i^{1} = i$.
[Read more](!#pitfall-ignoring-the-sign-of-the-exponent)]@

Negative exponents follow the same logic after one preliminary step. Recall that $i^{-1} = \\frac{1}{i}$, which simplifies by multiplying numerator and denominator by $i$: $\\frac{1}{i} \\cdot \\frac{i}{i} = \\frac{i}{i^2} = \\frac{i}{-1} = -i$. Thus $i^{-1} = -i$, corresponding to remainder $3$ in the cycle. The pattern for negative powers runs backward through the same four values, and the remainder method adapts naturally once the exponent's sign is handled.`,
  after: ``,
  link: '',
},




    obj6: {
  title: `Geometric Visualization: The Imaginary Axis`,
  before: ``,
  content: `
Numbers become tangible when we can see them. The real numbers arrange themselves along a horizontal line — the familiar number line from elementary mathematics, stretching from negative infinity on the left through zero to positive infinity on the right. Pure imaginary numbers demand their own territory, and they claim the perpendicular direction: a vertical axis passing through zero.

The [complex plane](!/complex-numbers/geometric-representation) combines these two axes into a unified coordinate system. The horizontal axis carries real numbers, while the vertical axis carries pure imaginary numbers. Every point in this plane represents a complex number, with its horizontal position indicating the real part and its vertical position indicating the imaginary part.

Pure imaginary numbers occupy the vertical axis exclusively. The number $3i$ sits three units above the origin. The number $-2i$ lies two units below. The value $\\frac{1}{2}i$ hovers halfway between zero and $i$. Each pure imaginary number $bi$ corresponds to the ordered pair $(0, b)$ — zero horizontal displacement, vertical displacement equal to $b$. The first coordinate vanishes because pure imaginary numbers have no real part.

This geometric arrangement reveals a beautiful symmetry in the structure of complex numbers. Real numbers provide the "width" of the system, extending left and right from the origin. Imaginary numbers provide the "height," extending up and down. Together they span every direction, allowing complex numbers to fill the entire plane rather than merely a line. A general complex number $a + bi$ appears at coordinates $(a, b)$, combining horizontal and vertical components.

The origin deserves special attention in this picture. Located at $(0, 0)$, it represents the number $0 = 0 + 0i$. This single point lies on both axes simultaneously — it belongs to the real numbers (being located on the horizontal axis) and to the pure imaginary numbers (being located on the vertical axis). No other point shares this property; every other location commits to one category or exists off both axes entirely as a genuinely complex number with nonzero parts.`,
      afterCases: `@academic[punchline:Pure imaginary numbers form a second number line at right angles to the real one, meeting it only at 0.]@`,
  after: ``,
  link: '',
},


   

    obj7: {
  title: `Mathematical Properties and Conjugates`,
  before: ``,
  content: `Pure imaginary numbers exhibit distinctive behavior under the standard operations of complex arithmetic, particularly when interacting with the [conjugate](!/complex-numbers/complex-conjugate) operation. Understanding these properties illuminates why pure imaginaries form a coherent subcategory within $\\mathbb{C}$.

For a general complex number $z = a + bi$, the conjugate $\\bar{z} = a - bi$ negates only the imaginary component while preserving the real part. When applied to a pure imaginary number $z = bi$ (where $a = 0$), this operation produces $\\bar{z} = 0 - bi = -bi$. The conjugate of a pure imaginary is simply its negative. Geometrically, reflection across the real axis maps a point on the positive imaginary axis to the corresponding point on the negative imaginary axis — a straightforward flip through the origin along the vertical line.

This observation leads to a powerful classification theorem: a complex number is pure imaginary if and only if $\\bar{z} = -z$. The condition $\\bar{z} = -z$ expands to $a - bi = -a - bi$, which forces $a = -a$ and therefore $a = 0$. Conversely, when $a = 0$, the equality $\\bar{z} = -bi = -z$ holds automatically. This test provides an algebraic criterion for identifying pure imaginary numbers without examining their form directly.

Arithmetic with conjugates produces predictable outcomes for any complex number. Adding $z$ to its conjugate eliminates the imaginary part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$, always a real number. Subtracting the conjugate from the original eliminates the real part: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$, always pure imaginary. For pure imaginary inputs where $a = 0$, these formulas specialize: $z + \\bar{z} = 0$ and $z - \\bar{z} = 2bi = 2z$.

The [absolute value](!/complex-numbers/absolute-value) of a pure imaginary number simplifies dramatically. For general $z = a + bi$, the modulus formula gives $|z| = \\sqrt{a^2 + b^2}$. With $a = 0$, this reduces to $|bi| = \\sqrt{0 + b^2} = \\sqrt{b^2} = |b|$. The modulus of a pure imaginary number equals the absolute value of its coefficient — the distance from the origin along the vertical axis. The number $5i$ has modulus $5$; the number $-3i$ has modulus $3$. No square root computation required, just the magnitude of the real coefficient stripped of its sign.`,
  after: ``,
  link: '',
},
    obj8:{
      title:`Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number`,
      content:`Pure imaginary numbers can be recognized in several equivalent ways — algebraically through their standard form, by a [conjugate](!/complex-numbers/complex-conjugate) test, geometrically by their location on the imaginary axis, or multiplicatively as products of $i$ with a real number. The table below collects these four characterizations side by side, applying each to a representative pure imaginary number and a non-example to make the criteria concrete.`,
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
  
    obj16:{
      title:`Common Pitfalls`,
      content:`Six mistakes come up again and again in first work with imaginary numbers. Four are marked where they happen in the sections above; the other two, multiplying negative radicands under one root and keeping the $i$ in the imaginary part, are the ones the page already warns about in its own text. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip handles $i$ as if it were an ordinary letter or sign. $\\sqrt{-9} = 3i$; square roots of negative numbers become multiples of $i$ before they are multiplied; $4i^2$ is the real number $-4$; $Im(z)$ is a real number; the powers of $i$ repeat every four steps; and $i^{-3}$ is a reciprocal. Squaring the answer, or simplifying fully to $a + bi$, catches each slip.`,
      link:'',
    },
    faq: {
      title: `Imaginary Numbers FAQ`,
    },
  }



  const introContent = {
  id: "intro",
  title: "When Real Numbers Fall Short",
  content: `
  The real number line stretches infinitely in both directions, accommodating every integer, fraction, and irrational value we encounter in daily life. Yet certain equations expose its limitations. The simple expression $x^2 = -1$ has no home among real numbers — squaring any real value, positive or negative, always produces a non-negative result. To address this gap, mathematics extends beyond the familiar line into a richer structure built upon a single new element: the imaginary unit $i$.
  `
}

// FAQ pass 2026-10-31: kept all five; the zero question now points to
// "Defining Pure Imaginary Numbers", where zero is discussed. Added the name
// (Descartes and Gauss fact box), negative powers of i (pitfall box in the
// powers section) and j for engineers (notation card).
const faqQuestions = {
  obj1: {
    question: "What is the imaginary unit i?",
    answer: "It is the number defined by the property that its square equals −1. No real number does this, since squaring any real gives a non-negative result, so i is introduced as a new object rather than discovered among existing numbers. Everything else about imaginary and complex numbers is built from this single definition.",
    sectionId: "1"
  },
  obj2: {
    question: "Why doesn't the rule √a · √b = √(ab) work for negative numbers?",
    answer: "Because that rule requires both values to be non-negative. Ignoring the condition gives √(−1)·√(−1) = √1 = 1, when the correct answer is −1. Convert each negative root to the form bi first, then multiply. Skipping that conversion is the most common error with square roots of negatives.",
    sectionId: "2"
  },
  obj3: {
    question: "How do you calculate i to a large power?",
    answer: "Divide the exponent by 4 and keep only the remainder, since the powers repeat in a cycle of four: i, −1, −i, 1. A remainder of 0 gives 1, of 1 gives i, of 2 gives −1, and of 3 gives −i. So i to the 2026 has remainder 2 and equals −1. Watch the cycle turn on the [powers of i explorer](!/complex-numbers/visual-tools/i-powers).",
    sectionId: "5"
  },
  obj4: {
    question: "Is zero a pure imaginary number?",
    answer: "It depends on the convention, which is why the question causes trouble. Zero can be written as 0i, so it satisfies the form, but many texts require a pure imaginary number to have a non-zero imaginary part and exclude it. Zero is the only number that is simultaneously real and imaginary under the looser definition.",
    sectionId: "3"
  },
  obj5: {
    question: "What are imaginary numbers actually used for?",
    answer: "They describe anything that rotates or oscillates. Alternating current, signal processing, control systems, and quantum mechanics all run on them, because rotation in the plane is exactly what multiplication by a complex number does. The name is a historical accident from a period when mathematicians distrusted them; nothing about them is less real than negative numbers.",
    sectionId: "1"
  },
  obj6: {
    question: "Why are imaginary numbers called imaginary?",
    answer: "Because Descartes called such roots imaginary in 1637, and the name stuck long after the numbers were accepted. Gauss thought it a poor choice: in 1831 he wrote that calling $+1$, $-1$ and $\\sqrt{-1}$ the direct, inverse and lateral units would have removed the mystery. His name describes the picture, since $i$ simply points sideways, at right angles to the real number line.",
    sectionId: "6"
  },
  obj7: {
    question: "How do you work out i to a negative power?",
    answer: "Add $4$ to the exponent as many times as needed, since that never changes the value: $i^{-1} = i^{3} = -i$ and $i^{-3} = i^{1} = i$. Directly, $i^{-1} = \\frac{1}{i} = \\frac{i}{i^2} = -i$. The usual error is dropping the minus sign and taking $i^{-3}$ to be $i^3 = -i$. To check, multiply: $i^{-3} \\cdot i^3$ must be $1$, and indeed $i \\cdot (-i) = -i^2 = 1$.",
    sectionId: "5"
  },
  obj8: {
    question: "Why do engineers write j instead of i?",
    answer: "Because in electrical engineering $i$ already stands for current, so the imaginary unit is renamed $j$ and circuit texts write $a + jb$. Python uses the same letter: its complex numbers are typed like 3+2j. Only the letter changes: $j^2 = -1$, and every rule on this page holds as written with $j$ in place of $i$.",
    sectionId: "notation"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Imaginary Numbers",
    "description": "Learn about imaginary numbers: the imaginary unit i, simplifying square roots of negatives, pure imaginary numbers, powers of i cycle, and the imaginary axis on the complex plane.",
    "url": "https://www.learnmathclass.com/complex-numbers/imaginary-numbers",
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
      "name": "Imaginary Numbers"
    },
    "teaches": [
      "Definition of the imaginary unit i where i² = -1",
      "Simplifying square roots of negative numbers",
      "Pure imaginary numbers and their definition",
      "Why the imaginary part is actually a real number",
      "The cyclic pattern of powers of i",
      "Geometric visualization on the imaginary axis",
      "Conjugate properties of pure imaginary numbers",
      "Four equivalent characterizations of pure imaginary numbers"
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
        "name": "Imaginary Numbers",
        "item": "https://www.learnmathclass.com/complex-numbers/imaginary-numbers"
      }
    ]
  },

}


  


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const fpCiNoMeet = { kind: 'pieces', svgTitle: 'y = x^2 never comes down to y = -1', xRange: [-2.5, 2.5], yRange: [-2, 5],
    pieces: [
      { fn: (x) => x * x, from: -2.2, to: 2.2, ends: [null, null], color: 'f', label: { text: 'y = x²', x: 1.6, y: 2.56, pos: 'e' } },
      { fn: () => -1, from: -2.5, to: 2.5, ends: [null, null], color: 'g', label: { text: 'y = −1', x: 1.6, y: -1, pos: 's' } },
    ],
    notes: [{ x: -2.4, y: 4.4, text: 'the curve never reaches the line', pos: 'e', color: 'r' }],
    caption: 'No real x has x² = −1' };

  const conceptIntroFigures = {
    noMeet: renderFunctionPlotV4(fpCiNoMeet),
    iTimesI: complexMultiplicationDiagrams.iTimesI,
    squaresTable: ciSquaresTable,
    rulesTable: ciRulesTable,
    lossTable: ciLossTable,
  };

  const demoUnits = {
    pureImag: demoUnitFrame({
      svg: complexExplorerDiagrams.pureImaginary,
      caption: 'z = 2i: a point on the imaginary axis',
      text: 'The number has no real part, so it sits directly on the vertical axis at height 2; every pure imaginary number lives on this axis and nowhere else, just as every real number lives on the horizontal one. Slide the point along the axis and watch the real part stay at 0 on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
    cycle: demoUnitFrame({
      svg: iPowersDiagrams.r1,
      caption: 'The powers of i: a cycle of four',
      text: 'The four values i, &#8722;1, &#8722;i, 1 sit on a loop and each multiplication by i steps one place round it, so i&#8309; lands back on i: the remainder of the exponent on division by 4 is all that matters. The highlighted node is the current power. Step the exponent up and watch the cycle repeat on the',
      href: '/complex-numbers/visual-tools/i-powers',
      linkText: 'powers of i visualizer',
    }),
    imagPartSign: demoUnitFrame({
      svg: complexExplorerDiagrams.quadrantIV,
      caption: 'Im(z) is a signed real number',
      text: 'z = 3 &#8722; 2i, written in strict standard form as 3 + (&#8722;2)i. The figure reads its two parts as coordinates: a = 3 across, b = &#8722;2 down. The imaginary part is that &#8722;2 &#8212; a real number, sign included, with no i attached. Try other points on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
  };

  const numberSystemLadder = {
    root: {
      id: 'N', rank: 'start', symbol: '$\\mathbb{N}$', name: 'Natural numbers', sub: 'the counting numbers 1, 2, 3, …',
      panel: { text: 'Counting is where number begins. Every later system is forced into existence by a problem the one before it cannot answer.' },
      children: [{
        id: 'Z', rank: '1st extension', symbol: '$\\mathbb{Z}$', name: 'Integers', sub: 'the negatives join the counting numbers',
        edge: { label: 'subtraction demands answers beyond the counting numbers', tip: '$3 - 5$ has no answer among the counting numbers' },
        panel: { text: 'Negative numbers emerged when subtraction demanded answers beyond the counting numbers: $3 - 5$ needs a number below zero.' },
        children: [{
          id: 'Q', rank: '2nd extension', symbol: '$\\mathbb{Q}$', name: 'Rational numbers', sub: 'fractions: every division now has an exact result',
          edge: { label: 'division insists on exactness', tip: '$1 \\div 3$ is no integer' },
          panel: { text: 'Fractions appeared when division insisted on exactness: $1 \\div 3$ is not an integer, so the integers cannot hold it.' },
          children: [{
            id: 'R', rank: '3rd extension', symbol: '$\\mathbb{R}$', name: 'Real numbers', sub: 'the irrationals fill the line',
            edge: { label: 'geometry requires lengths no fraction can capture', tip: 'the diagonal of a unit square is $\\sqrt{2}$' },
            panel: { text: 'Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$, the diagonal of a unit square, that no fraction could capture.' },
            children: [{
              id: 'C', rank: '4th extension', symbol: '$\\mathbb{C}$', name: 'Complex numbers', sub: 'a new unit $i$ with $i^2 = -1$, perpendicular to the real line',
              edge: { label: '$x^2 + 1 = 0$ has no real solution', tip: 'positive, negative and zero all square to a result that is never negative' },
              panel: { text: 'No real number squares to $-1$: positives and negatives both square to a positive, and zero squares to zero. Rather than abandon the equation, mathematicians introduced the imaginary unit $i$, defined by the single property $i^2 = -1$.' },
            }],
          }],
        }],
      }],
    },
    rule: { label: 'Each time', text: 'declare the problem unsolvable, or expand what counts as a number. Mathematics chose to expand.' },
    walk: [
      { text: '$\\mathbb{N}$', tip: 'counting' },
      { text: '→', sep: true, tip: '$3 - 5$' },
      { text: '$\\mathbb{Z}$', tip: 'negatives' },
      { text: '→', sep: true, tip: '$1 \\div 3$' },
      { text: '$\\mathbb{Q}$', tip: 'fractions' },
      { text: '→', sep: true, tip: '$\\sqrt{2}$' },
      { text: '$\\mathbb{R}$', tip: 'irrationals' },
      { text: '→', sep: true, tip: '$x^2 + 1 = 0$' },
      { text: '$\\mathbb{C}$', tip: 'the imaginary unit $i$' },
    ],
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-minus-sign-out-of-the-root', name: `Taking the minus sign out of the root`, errorAt: 0,
        what: `The square root of a negative number is simplified by moving the minus sign in front of the root, as if $\\sqrt{-a}$ were $-\\sqrt{a}$.`,
        wrong: [`$\\sqrt{-9} = -\\sqrt{9} = -3$.`],
        right: [`The minus sign becomes the factor $i$, so $\\sqrt{-9} = i\\sqrt{9} = 3i$.`],
        why: `The $-1$ inside the root looks like an ordinary factor that can be pulled out, the way a factor $4$ comes out as $2$. But $\\sqrt{-1}$ is $i$, not $-1$.`,
        check: `Square the answer. $(-3)^2 = 9$, which is not $-9$, while $(3i)^2 = 9i^2 = -9$.` },
      { id: 'multiplying-negative-radicands-under-one-root', name: `Multiplying negative radicands under one root`, errorAt: 0,
        what: `Two square roots of negative numbers are combined into a single root with the product rule $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, which holds only for non-negative radicands.`,
        wrong: [`$\\sqrt{-4} \\cdot \\sqrt{-9} = \\sqrt{(-4)(-9)} = \\sqrt{36} = 6$.`],
        right: [`Convert each root to $i$-form first, then multiply: $\\sqrt{-4} \\cdot \\sqrt{-9} = 2i \\cdot 3i = 6i^2 = -6$.`],
        why: `The product rule is used so often with positive numbers that its condition is forgotten.`,
        check: `The product of two pure imaginary numbers $bi$ and $ci$ is $bc \\cdot i^2 = -bc$. Since $\\sqrt{-4} = 2i$ and $\\sqrt{-9} = 3i$ both have positive coefficients, their product must be negative, so $6$ cannot be right.` },
      { id: 'judging-by-the-letter-i', name: `Judging by the letter i`, errorAt: 0,
        what: `A number is called pure imaginary because $i$ appears in it, without first writing it in the form $a + bi$.`,
        wrong: [`$4i^2$ contains $i$, so it is pure imaginary.`],
        right: [`$4i^2 = 4(-1) = -4 = -4 + 0i$. Its real part is $-4$, not $0$, so it is a real number, not a pure imaginary one. The reverse also happens: $(1 + i)^2 = 1 + 2i + i^2 = 2i$ is pure imaginary, although it was built from a number with real part $1$.`],
        why: `The letter $i$ is the visible mark of imaginary numbers, and $i^2$ still shows it even though its value is $-1$.`,
        check: `Simplify fully, using $i^2 = -1$, until the number reads $a + bi$ with real $a$ and $b$. Then look only at $a$.` },
      { id: 'keeping-the-i-in-the-imaginary-part', name: `Keeping the i in the imaginary part`, errorAt: 0,
        what: `Asked for $Im(z)$, the whole imaginary term is given, $i$ included, or its sign is dropped.`,
        wrong: [`For $z = 4 - 6i$, $Im(z) = -6i$, or $Im(z) = 6$.`],
        right: [`Write $z = 4 + (-6)i$. The real number standing before $i$ is $-6$, so $Im(z) = -6$.`],
        why: `The name "imaginary part" suggests an imaginary number, and in $4 - 6i$ the minus sign looks like part of the subtraction rather than part of the coefficient.`,
        check: `$Im(z)$ is always a real number, so an answer containing $i$ is wrong. Rebuilding $z$ as $Re(z) + Im(z) \\cdot i = 4 + (-6)i$ must give back the original number.` },
      { id: 'treating-every-even-power-as-1', name: `Treating every even power as −1`, errorAt: 0,
        what: `Every even power of $i$ is taken to be $-1$ and every odd power to be $i$, as if the powers alternated in twos like the powers of $-1$.`,
        wrong: [`$100$ is even, so $i^{100} = -1$.`],
        right: [`The powers of $i$ repeat every four steps. Since $100 = 4 \\cdot 25$, the remainder is $0$ and $i^{100} = (i^4)^{25} = 1^{25} = 1$. An even exponent gives $-1$ only when its remainder on division by $4$ is $2$, as in $i^{102} = -1$.`],
        why: `The first fact learned is $i^2 = -1$, and it is extended to all even exponents without checking $i^4 = 1$.`,
        check: `Divide the exponent by $4$ and use the remainder, never just the parity. For $100$ the remainder is $0$, so the answer is $1$.` },
      { id: 'ignoring-the-sign-of-the-exponent', name: `Ignoring the sign of the exponent`, errorAt: 0,
        what: `For a negative exponent, the minus sign is dropped and the remainder method is applied to the positive number.`,
        wrong: [`$i^{-3} = i^3 = -i$.`],
        right: [`$i^{-3} = \\frac{1}{i^3} = \\frac{1}{-i} = -\\frac{1}{i} = -(-i) = i$. Adding $4$ to the exponent does not change the value, so $i^{-3} = i^{-3 + 4} = i^1 = i$ as well.`],
        why: `The remainder method is learned for positive exponents, and $-3$ is read as $3$.`,
        check: `Multiply the answer by $i^3$. A correct $i^{-3}$ gives $i^{-3} \\cdot i^3 = i^0 = 1$: here $i \\cdot (-i) = -i^2 = 1$. The wrong answer gives $(-i)(-i) = i^2 = -1$.` },
    ],
  };

  // SpecialCases 2026-11-09: "Where pure imaginary numbers sit" (map), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309',
      caseColors: ['#2563EB', '#06357A', '#B45309', '#475569'], caseInks: ['#2563EB', '#06357A', '#B45309', '#475569'] },
    general: { label: 'Point', text: '$a + bi$ appears at $(a, b)$' },
    figure: {
      kind: 'plane', xLabel: 'Re', yLabel: 'Im', xAxisCase: 0, yAxisCase: 1, originCase: 2,
      points: [
        { x: 0, y: 3, label: '3i', case: 1 }, { x: 0, y: -2, label: '−2i', case: 1 },
      ],
    },
    cases: [
      { name: 'Real axis', when: 'real numbers', text: 'The horizontal axis carries the real numbers, the familiar number line through zero.' },
      { name: 'Imaginary axis', when: '$bi$', rule: '$bi$ at $(0, b)$', text: 'Pure imaginary numbers occupy the vertical axis exclusively: $3i$ sits three units above the origin, $-2i$ two units below.' },
      { name: 'Origin', when: '$0 = 0 + 0i$', rule: '$(0, 0)$', text: 'The single point on both axes: it belongs to the real numbers and to the pure imaginary numbers.' },
      { name: 'Off both axes', when: 'nonzero parts', text: 'A genuinely complex number, combining horizontal and vertical components.' },
    ],
  };

  return {
  props:{
    specialCasesData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    numberSystemLadder,
    sectionsContent,
    introContent,
    obj2Table,
    obj5Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Imaginary Numbers: Definition, Powers of i | Learn Math Class",
      description: "Learn about imaginary numbers: the imaginary unit i, simplifying square roots of negatives, pure imaginary numbers, powers of i cycle, and the imaginary axis on the complex plane.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/imaginary-numbers",
      name: "Imaginary Numbers"
    },
  }
}
   }



const siteTheme = {
  title: '#06357A', titleSoft: '#bfdbfe', titleLine: '#2563EB',
  accent: '#2563EB', indigoSoft: '#dbeafe', line2: '#bfdbfe',
  panelSoft: '#eff6ff', panelSofter: '#f8fafc',
  warm: '#B45309', warmSoft: '#fef3c7', warmLine: '#fcd34d', warmInk: '#92400e',
}

export default function ImaginaryNumbersPage({ specialCasesData, pitfallData,
  seoData,
  numberSystemLadder,
  sectionsContent,
  introContent,
  obj2Table,
  obj5Table,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'can',
        lead: `Every number system so far was built to answer a question the one before could not.`,
        content: [
          `Every expansion of our number system arose from an equation that refused to yield solutions. Negative numbers emerged when subtraction demanded answers beyond the counting numbers. Fractions appeared when division insisted on exactness. Irrational numbers surfaced when geometry required lengths like $\\sqrt{2}$ that no fraction could capture. Each time, mathematicians faced a choice: declare certain problems unsolvable, or expand the boundaries of what counts as a number.`,
          `Five systems, each forced by a problem the one before could not answer: the counting numbers $\\mathbb{N}$ cannot give $3 - 5$, the integers $\\mathbb{Z}$ cannot give $1 \\div 3$, the rationals $\\mathbb{Q}$ cannot give the diagonal of a unit square, $\\sqrt{2}$, and the reals $\\mathbb{R}$ cannot solve $x^2 + 1 = 0$. The complex numbers $\\mathbb{C}$ can. Read the chain downward; each arrow carries the problem that forced the next step.`,
          <DiagramFrame
            key={'obj1-diagram'}
            id="number-system-ladder"
            title="Five number systems, each forced by a problem the last could not solve"
            source="/complex-numbers/imaginary-numbers"
          >
            <Hierarchy data={numberSystemLadder} variant="derivation" exportable={false} theme={siteTheme} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'wall',
        kind: 'instance',
        lead: `The real numbers cannot solve x² = −1.`,
        content: [
          `The equation $x^2 + 1 = 0$ poses exactly this challenge to the real number system $\\mathbb{R}$. Rearranging gives $x^2 = -1$, which asks: what number, when multiplied by itself, produces negative one? No real number qualifies. Positive numbers squared remain positive. Negative numbers squared also yield positive results, since two negative signs cancel. Zero squared gives zero. The entire real line offers no candidate.`,
          ciTable('squaresTable'),
          `Every square in the table is $0$ or positive, and no real number could do better: a positive times a positive is positive, a negative times a negative is positive too.`,
        ],
        visual: ciSvg('noMeet'),
        caption: `The parabola $y = x^2$ never dips below the axis, so it never meets the line $y = -1$: the equation has no real solution.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [imaginary unit](!/complex-numbers/definitions#imaginary_unit) $i$ is a number defined by the single property $i^2 = -1$. An [imaginary number](!/complex-numbers/definitions#imaginary_number) is a real multiple of it, $bi$ with $b$ real and $b \\neq 0$.`,
        footer: `So $x^2 = -1$ has the two solutions $x = i$ and $x = -i$, and $\\sqrt{-9} = 3i$.`,
      },
      {
        id: 'kind',
        lead: `An imaginary number is a number, but not one on the real number line.`,
        content: [
          `Rather than abandon such equations as meaningless, mathematicians introduced a new object: the imaginary unit, denoted $i$, defined by the single property $i^2 = -1$. This definition creates exactly what the equation demands — a number whose square is negative one. The symbol $i$ does not represent any point on the traditional number line; it exists perpendicular to all real numbers, opening an entirely new dimension for mathematical exploration.`,
          `An equivalent notation writes $i = \\sqrt{-1}$, interpreting $i$ as the principal square root of negative one — both ways of writing the unit appear among the [complex number symbols](!/math-symbols/complex-numbers). This form emphasizes the connection to familiar radical expressions, though it requires caution. The usual rules for manipulating square roots do not always extend safely to negative radicands, a subtlety explored in the [next section](!/complex-numbers/imaginary-numbers#2). Despite its name, nothing about the imaginary unit is fictitious or unreal — it is simply a different kind of number, as legitimate as any other, governed by consistent rules that extend arithmetic into new territory.`,
        ],
      },
      {
        id: 'survives',
        lead: `The old rules of arithmetic still hold.`,
        content: [
          `Treat $i$ like any other symbol and replace $i^2$ by $-1$ wherever it appears: everything else works as before.`,
          ciTable('rulesTable'),
          `Nothing is lost on the way down. Each system keeps the arithmetic of the one above it and adds the missing answers, so the complex numbers extend the reals rather than replace them: a real number is a complex number whose imaginary part is zero. What the chain also shows is that $i$ is not a stranger act than the others; admitting $\\sqrt{2}$ was once the same kind of step.`,
        ],
        visual: ciSvg('iTimesI'),
        caption: `$i \\times i$ on the complex multiplication tool: the product lands on $-1$. The same state is on the [complex multiplication visualizer](!/complex-numbers/visual-tools/multiplication).`,
      },
      {
        id: 'caveat',
        tone: 'break',
        lead: `What you lose: order, and one rule for square roots.`,
        content: [
          `Admitting $i$ costs two familiar habits.`,
          ciTable('lossTable'),
          `So imaginary numbers cannot be compared with $<$, and square roots of negative numbers are best rewritten with $i$ before multiplying: $\\sqrt{-4} \\cdot \\sqrt{-9} = 2i \\cdot 3i = -6$, not $\\sqrt{36} = 6$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers square roots of negative numbers, pure imaginary numbers, notation, the imaginary part of a complex number, the powers of $i$ and their cycle, arithmetic with imaginary numbers, and their place in the complex plane.`,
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
          <DiagramFrame
            key={'feature-matrix-imaginary-numbers-simplifying-square-roots-matrix'}
            id="imaginary-numbers-simplifying-square-roots-matrix"
            title="Simplifying Square Roots of Negative Numbers"
            source="/complex-numbers/imaginary-numbers"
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
                  <div key={'unit-pureImag'} dangerouslySetInnerHTML={{ __html: demoUnits.pureImag }} />,
          `The imaginary axis is the number line of the pure imaginary numbers.`,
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
            current={'/complex-numbers/imaginary-numbers'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-imagPartSign'} dangerouslySetInnerHTML={{ __html: demoUnits.imagPartSign }} />,
          `Keep the sign and drop the i: Im(2 − 7i) = −7, not 7 and not −7i.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-imaginary-numbers-cyclic-nature-powers-matrix'}
            id="imaginary-numbers-cyclic-nature-powers-matrix"
            title="The Cyclic Nature of the Powers of i"
            source="/complex-numbers/imaginary-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-cycle'} dangerouslySetInnerHTML={{ __html: demoUnits.cycle }} />,
          `Geometrically each multiplication by i is a quarter turn, which is why the cycle closes after four.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'special-cases-imaginary-axis-special-cases'}
            id="imaginary-axis-special-cases"
            title="Where pure imaginary numbers sit"
            source="/complex-numbers/imaginary-numbers"
            related={false}
            before={"The places described above, on the plane. Hover a place to find its points, or a point to find its place."}
            after={"The vertical axis holds the pure imaginary numbers, the horizontal one the reals, and the origin is the only point they share."}
          >
            <SpecialCases data={specialCasesData} variant="map" />
          </DiagramFrame>,
          sectionsContent.obj6.afterCases,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-imaginary-numbers-mathematical-properties-conjugates-matrix'}
            id="imaginary-numbers-mathematical-properties-conjugates-matrix"
            title="Mathematical Properties and Conjugates"
            source="/complex-numbers/imaginary-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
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
            key={'feature-matrix-imaginary-numbers-summary-four-equivalent-matrix'}
            id="imaginary-numbers-summary-four-equivalent-matrix"
            title="Summary: Four Equivalent Ways to Recognize a Pure Imaginary Number"
            source="/complex-numbers/imaginary-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="imaginary-number-pitfalls"
            title="Common pitfalls with imaginary numbers"
            source="/complex-numbers/imaginary-numbers"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Imaginary Numbers</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/imaginary-numbers" />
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