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
//   "algebraic form complex numbers",
//   "standard form complex number",
//   "a + bi form",
//   "real part imaginary part",
//   "Re(z) Im(z)",
//   "complex number notation",
//   "rectangular form complex",
//   "complex number equality",
//   "complex number components",
//   "write complex number standard form",
//   "identify real imaginary parts",
//   "complex number format",
//   "cartesian form complex",
//   "complex number representation",
//   "a plus bi"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — aggregation: special cases of a + bi
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Condition on a, b</th>
//       <th style="${tableHeaders.aggregation}">Form reduces to</th>
//       <th style="${tableHeaders.aggregation}">Category</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">b = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + 0i = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real number</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 = 5 + 0i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 0,&nbsp;b ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + bi = bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7i = 0 + 7i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 0 and b = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + 0i = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero — the only number both real and pure imaginary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a ≠ 0 and b ≠ 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">a + bi</td>
//       <td style="padding: 12px 15px; color: #34495e;">general complex number</td>
//       <td style="padding: 12px 15px; color: #34495e;">3 + 2i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj2 — aggregation: Re/Im extraction with common mistakes
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">z</th>
//       <th style="${tableHeaders.aggregation}">Strict standard form a + bi</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Re(z)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Im(z)</th>
//       <th style="${tableHeaders.aggregation}">Common mistake to avoid</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5 − 3i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 + (−3)i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reporting Im(z) = 3 (the negative sign belongs to Im, not to i)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reporting Im(z) = 4i (the i is a marker; the part is just the coefficient)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−2 + 0i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">0</td>
//       <td style="padding: 12px 15px; color: #34495e;">0 + 0i</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; color: #34495e;">—</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — aggregation: equation splitting (1 complex eq → 2 real eqs)
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Complex equation (with z = x + yi)</th>
//       <th style="${tableHeaders.aggregation}">Real-part equation</th>
//       <th style="${tableHeaders.aggregation}">Imaginary-part equation</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a + bi = c + di&nbsp;&nbsp;<span style="font-size: 13px;">(general rule)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b = d</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(x + yi)² = 3 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² − y² = 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2xy = 4</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(x + yi) + i = 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y + 1 = 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(x + yi)(1 + i) = 5</td>
//       <td style="padding: 12px 15px; color: #34495e;">x − y = 5</td>
//       <td style="padding: 12px 15px; color: #34495e;">x + y = 0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — summary capstone: comprehensive standard-form reference
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">z</th>
//       <th style="${tableHeaders.summary} text-align: center;">Re(z)</th>
//       <th style="${tableHeaders.summary} text-align: center;">Im(z)</th>
//       <th style="${tableHeaders.summary}">z̄</th>
//       <th style="${tableHeaders.summary}">Category</th>
//       <th style="${tableHeaders.summary}">Plane location</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3, 2) — Q1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 − 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, −4) — Q3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5 − 3i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 + 3i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, −3) — Q4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real (b = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0) — on real axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−7i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary (a = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 7) — on imaginary axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">0</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; color: #34495e;">zero — both real and pure imaginary</td>
//       <td style="padding: 12px 15px; color: #34495e;">origin (0, 0)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

// //     const sectionsContent={

// //    obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
// // - [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
// // - [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
// // - [Complex Number](!/complex-numbers/definitions#complex_number) — any number expressible in algebraic form
// // - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — obtained by negating the imaginary part`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
// //   link: '',
// // },
// //     obj1: {
// //   title: `The Standard Form of a Complex Number`,
// //   before: ``,
// //   content: `Every complex number can be written in a single canonical format: $z = a + bi$, where $a$ and $b$ are real numbers and $i$ is the [imaginary unit](!/complex-numbers/imaginary-numbers) satisfying $i^2 = -1$. This representation, called the standard form or algebraic form, provides a uniform way to express any element of $\\mathbb{C}$.

// // The structure mirrors a binomial with two distinct terms. The first term $a$ stands alone as an ordinary real number. The second term $bi$ combines a real coefficient $b$ with the imaginary unit. Addition joins them into a single mathematical object. The number $3 + 2i$ contains real term $3$ and imaginary term $2i$. The number $-1 + 7i$ has real term $-1$ and imaginary term $7i$. Even $4 - 5i$ fits this pattern when read as $4 + (-5)i$.

// // The real number $a$ is called the real part of $z$. The real number $b$ — not $bi$, just $b$ — is called the imaginary part. This terminology causes confusion at first, since the "imaginary part" is itself a real number. The name indicates which component of $z$ the value describes, not the nature of $b$ as a quantity.

// // The imaginary unit $i$ serves a structural role: it separates and distinguishes the two components. Without $i$, we could not tell where the real part ends and the imaginary part begins. The expression $a + bi$ packages two independent real values into one object, with $i$ acting as the marker that identifies which piece is which. This packaging allows complex numbers to encode two-dimensional information — a feature that becomes central when we explore the [geometric representation](!/complex-numbers/geometric-representation).

// // Special cases deserve mention. When $b = 0$, the imaginary term vanishes and $z = a + 0i = a$ reduces to a pure real number. When $a = 0$, the real term vanishes and $z = 0 + bi = bi$ becomes a [pure imaginary number](!/complex-numbers/imaginary-numbers). When both $a = 0$ and $b = 0$, we obtain $z = 0$, the complex number zero. Every real number and every pure imaginary number fits within the algebraic form as a special case — the complex numbers contain all previous number systems as subsets.`,
// //   after: ``,
// //   link: '',
// // },

  
// //     obj2: {
// //   title: `Real and Imaginary Parts: Formal Notation`,
// //   before: ``,
// //   content: `Mathematics benefits from precise notation, and the components of a complex number receive dedicated symbols. For any $z = a + bi$, we write $Re(z) = a$ to denote the real part and $Im(z) = b$ to denote the imaginary part. These functions extract the individual coordinates from the combined expression.

// // The notation $Re(z)$ reads as "the real part of $z$." Applied to $z = 7 + 4i$, we obtain $Re(7 + 4i) = 7$. The function strips away the imaginary term and returns what remains. Similarly, $Im(z)$ reads as "the imaginary part of $z$," and $Im(7 + 4i) = 4$. Note again: the output is $4$, not $4i$. The function extracts the coefficient, not the entire imaginary term.

// // Geometric interpretation reinforces the meaning. On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The imaginary part measures vertical displacement — movement along the imaginary axis. The number $z = 3 - 2i$ sits at coordinates $(3, -2)$: three units right and two units down. Here $Re(z) = 3$ gives the horizontal coordinate and $Im(z) = -2$ gives the vertical coordinate.

// // Negative imaginary parts require careful handling. Consider $z = 5 - 3i$. Writing this in strict standard form yields $z = 5 + (-3)i$, revealing that the coefficient of $i$ is $-3$. Therefore $Re(z) = 5$ and $Im(z) = -3$. The negative sign belongs to the imaginary part; it does not float separately. Students who report $Im(5 - 3i) = 3$ have dropped the sign and produced an incorrect answer.

// // Both $Re$ and $Im$ are functions from $\\mathbb{C}$ to $\\mathbb{R}$. They accept a complex number as input and return a real number as output. No complex number emerges from either function — even when applied to the most elaborate complex expression, the result always belongs to the real number line. This property makes $Re$ and $Im$ essential tools for decomposing complex problems into real-valued components that standard techniques can address.

// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Symbols and Notations](!/math-symbols/complex-numbers) →@

// // `,
// //   after: ``,
// //   link: '',
// // },
  
   

// //     obj3: {
// //   title: `Equality of Complex Numbers`,
// //   before: ``,
// //   content: `When do two complex numbers count as the same? The answer demands more than casual inspection — equality in $\\mathbb{C}$ requires matching both components independently. Two complex numbers $z_1 = a + bi$ and $z_2 = c + di$ are equal if and only if $a = c$ and $b = d$. The real parts must match, and the imaginary parts must match. Neither condition alone suffices.

// // This principle seems obvious yet carries profound implications. The equation $a + bi = c + di$ splits into two separate real equations: $a = c$ from comparing real parts, and $b = d$ from comparing imaginary parts. A single complex equation yields two real constraints. This doubling of information proves invaluable for solving problems.

// // Consider the equation $z^2 = 3 + 4i$ where we seek $z = x + yi$ with real unknowns $x$ and $y$. Expanding: $(x + yi)^2 = x^2 + 2xyi + y^2i^2 = (x^2 - y^2) + 2xyi$. For this to equal $3 + 4i$, we need $x^2 - y^2 = 3$ and $2xy = 4$. The original complex equation has transformed into a system of two real equations in two real unknowns — a problem with familiar solution techniques.

// // This method extends broadly. Whenever a complex equation appears, equating real and imaginary parts separately converts the problem into real arithmetic. The strategy applies to polynomial equations, functional equations, and identities. What looks like one equation is actually two, and exploiting this duality simplifies countless calculations throughout complex analysis.

// // The equality criterion also explains why complex numbers cannot be ordered. With real numbers, we compare single values and declare one larger or smaller. Complex numbers carry two independent values, and no consistent rule determines whether $3 + 2i$ should rank above or below $1 + 5i$. We can compare their [moduli](!/complex-numbers/absolute-value), but the numbers themselves resist ordering.`,
// //   after: ``,
// //   link: '',
// // },
   

// //     obj4: {
// //   title: `The Complex Conjugate`,
// //   before: ``,
// //   content: `Every complex number $z = a + bi$ has a companion called its conjugate, written $\\bar{z}$ and defined as $\\bar{z} = a - bi$. The operation preserves the real part while negating the imaginary part — only the sign in front of $bi$ changes.

// // The geometric meaning becomes clear on the [complex plane](!/complex-numbers/geometric-representation). If $z$ sits at point $(a, b)$, then $\\bar{z}$ sits at $(a, -b)$. The two points share identical horizontal position but opposite vertical positions. Drawing both reveals mirror images reflected across the real axis. The conjugate of $3 + 2i$ is $3 - 2i$; the conjugate of $-1 - 4i$ is $-1 + 4i$; the conjugate of $5$ (a real number) is simply $5$.

// // Alternative notation uses $z^*$ instead of $\\bar{z}$, particularly in physics and engineering contexts. Both symbols denote the same operation. This text favors the overline notation $\\bar{z}$ as standard in pure mathematics.

// // The conjugate appears throughout complex analysis — in [division](!/complex-numbers/operations), in computing the [modulus](!/complex-numbers/absolute-value), in classifying numbers as real or [pure imaginary](!/complex-numbers/imaginary-numbers), and in polynomial theory. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate comprehensively: its algebraic properties, geometric interpretations, and applications to equations and simplification.`,
// //   after: ``,
// //   link: '',
// // },

   


// //     obj5: {
// //   title: `Properties of the Conjugate`,
// //   before: ``,
// //   content: `The conjugate operation obeys algebraic laws that make it compatible with standard arithmetic. These properties transform complex calculations by allowing conjugation to pass through sums, products, and quotients in predictable ways.

// // Taking the conjugate twice returns the original number: $\\overline{\\bar{z}} = z$. Reflection across the real axis, performed twice, brings every point back to its starting location. This involution property guarantees that conjugation is reversible.

// // Conjugation distributes over addition: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. The same holds for subtraction. This linearity means we can conjugate term by term when facing complicated expressions.

// // Conjugation also distributes over multiplication: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Extending to division: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$, valid when $z_2 \\neq 0$. Powers follow naturally: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$.

// // These rules prove essential when simplifying expressions, verifying identities, and solving equations. Rather than computing a complicated product and then conjugating, we can conjugate each factor first and multiply afterward — often a simpler path. The [dedicated conjugate page](!/complex-numbers/complex-conjugate) provides complete proofs and extended applications of these properties.`,
// //   after: ``,
// //   link: '',
// // },


   


// //     obj6: {
// //   title: `Existence Theorems`,
// //   before: ``,
// //   content: `The conjugate provides algebraic tests for classifying complex numbers. Two theorems characterize when a complex number belongs to special subcategories — the real numbers and the [pure imaginary numbers](!/complex-numbers/imaginary-numbers).

// // The first theorem states: a complex number $z$ is real if and only if $z = \\bar{z}$. To verify, let $z = a + bi$. If $z$ is real, then $b = 0$, so $z = a$ and $\\bar{z} = a$, giving $z = \\bar{z}$. Conversely, if $z = \\bar{z}$, then $a + bi = a - bi$, which forces $bi = -bi$, meaning $2bi = 0$ and thus $b = 0$. The number must be real. This theorem lets us test whether an expression yields a real result without fully evaluating it — simply check if it equals its own conjugate.

// // The second theorem states: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$. Again let $z = a + bi$. If $z$ is pure imaginary, then $a = 0$, so $z = bi$ and $\\bar{z} = -bi = -z$. Conversely, if $\\bar{z} = -z$, then $a - bi = -a - bi$, forcing $a = -a$ and therefore $a = 0$. The number has no real part and qualifies as pure imaginary.

// // Both theorems connect the conjugate operation to fundamental classification questions. A number lives on the real axis precisely when conjugation leaves it fixed. A number lives on the imaginary axis precisely when conjugation negates it. Every other complex number — those with nonzero real and imaginary parts — satisfies neither condition, lying off both axes in the interior of the [complex plane](!/complex-numbers/geometric-representation).`,
// //   after: ``,
// //   link: '',
// // },
   
// //     obj7: {
// //   title: `Useful Identities with Conjugates`,
// //   before: ``,
// //   content: `Three identities involving a complex number and its conjugate appear constantly in applications. Each reveals structural information about how the real and imaginary parts interact.

// // The sum of a number and its conjugate yields twice the real part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$. The imaginary terms cancel completely, leaving a purely real result. This identity extracts the real part through arithmetic: $Re(z) = \\frac{z + \\bar{z}}{2}$. Whenever a calculation produces $z + \\bar{z}$, we know immediately the answer is real without further investigation.

// // The difference between a number and its conjugate yields twice the imaginary part times $i$: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$. The real terms cancel, leaving a purely imaginary result. This identity extracts the imaginary part: $Im(z) = \\frac{z - \\bar{z}}{2i}$. Recognizing $z - \\bar{z}$ signals that the result lies on the imaginary axis.

// // The product of a number and its conjugate yields the sum of squares of the components: $z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2i^2 = a^2 + b^2$. This result is always real and always non-negative. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$. This identity connects directly to the [modulus](!/complex-numbers/absolute-value): since $|z|^2 = a^2 + b^2$, we have $z \\cdot \\bar{z} = |z|^2$. The product also enables [division](!/complex-numbers/operations) — multiplying numerator and denominator by the conjugate of the denominator produces a real denominator $|z|^2$, converting the quotient to standard form.

// // Additional identities and applications appear in the [complex conjugate](!/complex-numbers/complex-conjugate) dedicated page.`,
// //   after: ``,
// //   link: '',
// // },
// //     obj8:{
// //       title:`Summary: Complete Standard-Form Reference Across Categories`,
// //       content:`The algebraic form $z = a + bi$ packages many facets of a single complex number — its real part, its imaginary part, its [conjugate](!/complex-numbers/complex-conjugate), its category, and its position in the [complex plane](!/complex-numbers/geometric-representation). The table below collects all of these for a representative selection of complex numbers, providing a one-glance reference for what each piece of the standard form encodes.`,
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
  
// //     },
// //     obj21: {
// //   title: `The Real Part`,
// //   before: ``,
// //   content: `The real part of a complex number extracts its horizontal component. For any number written in algebraic form:

// // $$z = a + bi$$

// // the real part is the value $a$, denoted:

// // $$Re(z) = a$$

// // This function accepts a complex number as input and returns a real number as output. No matter how elaborate the original expression, $Re(z)$ always belongs to the real number line.

// // On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The number $z = 5 - 3i$ sits at coordinates $(5, -3)$, so $Re(z) = 5$ gives the horizontal position.

// // A useful identity connects the real part to the [conjugate](!/complex-numbers/complex-conjugate):

// // $$Re(z) = \\frac{z + \\bar{z}}{2}$$

// // Adding a number to its conjugate cancels the imaginary terms, leaving twice the real part. This identity often simplifies calculations where extracting the real component matters.

// // Real numbers are characterized by having no imaginary contribution: $z$ is real if and only if $Re(z) = z$. Equivalently, real numbers satisfy $Im(z) = 0$.`,
// //   after: ``,
// //   link: '',
// // },

// // obj22: {
// //   title: `The Imaginary Part`,
// //   before: ``,
// //   content: `Given a complex number in algebraic form:

// // $$z = a + bi$$

// // the imaginary part captures the coefficient multiplying $i$:

// // $$Im(z) = b$$

// // Students frequently misunderstand this definition. The output is $b$ — a real number — not the product $bi$. When $z = 7 + 4i$, the imaginary part equals $4$, an ordinary real value. The word "imaginary" in the name refers to the role this component plays within $z$, not to any special nature of $b$ itself.

// // Geometrically, $Im(z)$ specifies how far the point lies above or below the horizontal axis in the [complex plane](!/complex-numbers/geometric-representation). Consider $z = 5 - 3i$, located at $(5, -3)$. Here $Im(z) = -3$, indicating three units below the real axis. Dropping the minus sign would place the point incorrectly.

// // The [conjugate](!/complex-numbers/complex-conjugate) provides an algebraic route to isolate this component:

// // $$Im(z) = \\frac{z - \\bar{z}}{2i}$$

// // Taking the difference $z - \\bar{z}$ eliminates the real terms entirely, leaving only the imaginary contribution.

// // A complex number qualifies as [pure imaginary](!/complex-numbers/imaginary-numbers) precisely when its real part vanishes while the number itself remains nonzero — that is, when $Re(z) = 0$ and $z \\neq 0$.`,
// //   after: ``,
// //   link: '',
// // },
  
// //   }


// // formulas-optimized: v1 | 2026-06-11 | 3 callouts (obj1, obj3, obj21)
// const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
// - [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
// - [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
// - [Complex Number](!/complex-numbers/definitions#complex_number) — any number expressible in algebraic form
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — obtained by negating the imaginary part`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },
//     obj1: {
//   title: `The Standard Form of a Complex Number`,
//   before: ``,
//   content: `Every complex number can be written in a single canonical format:

// @academic[formula_callout:Algebraic Form
// $$z = a + bi$$
// /complex-numbers/formulas#algebraic_form]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Here $a$ and $b$ are real numbers and $i$ is the [imaginary unit](!/complex-numbers/imaginary-numbers) satisfying $i^2 = -1$. This representation, called the standard form or algebraic form, provides a uniform way to express any element of $\\mathbb{C}$.

// The structure mirrors a binomial with two distinct terms. The first term $a$ stands alone as an ordinary real number. The second term $bi$ combines a real coefficient $b$ with the imaginary unit. Addition joins them into a single mathematical object. The number $3 + 2i$ contains real term $3$ and imaginary term $2i$. The number $-1 + 7i$ has real term $-1$ and imaginary term $7i$. Even $4 - 5i$ fits this pattern when read as $4 + (-5)i$.

// The real number $a$ is called the real part of $z$. The real number $b$ — not $bi$, just $b$ — is called the imaginary part. This terminology causes confusion at first, since the "imaginary part" is itself a real number. The name indicates which component of $z$ the value describes, not the nature of $b$ as a quantity.

// The imaginary unit $i$ serves a structural role: it separates and distinguishes the two components. Without $i$, we could not tell where the real part ends and the imaginary part begins. The expression $a + bi$ packages two independent real values into one object, with $i$ acting as the marker that identifies which piece is which. This packaging allows complex numbers to encode two-dimensional information — a feature that becomes central when we explore the [geometric representation](!/complex-numbers/geometric-representation).

// Special cases deserve mention. When $b = 0$, the imaginary term vanishes and $z = a + 0i = a$ reduces to a pure real number. When $a = 0$, the real term vanishes and $z = 0 + bi = bi$ becomes a [pure imaginary number](!/complex-numbers/imaginary-numbers). When both $a = 0$ and $b = 0$, we obtain $z = 0$, the complex number zero. Every real number and every pure imaginary number fits within the algebraic form as a special case — the complex numbers contain all previous number systems as subsets.`,
//   after: ``,
//   link: '',
// },

  
//     notation: {
//   title: `Real and Imaginary Part Notation`,
//   lead: `The extraction marks live here: the operator pair that splits a complex number into its two real coordinates, the strict spelling that keeps signs honest, and the letters that turn one complex unknown into two real ones.`,
//   inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the conjugate bar $\\bar{z}$ of **The Complex Conjugate** below is owned by [its dedicated page](!/complex-numbers/complex-conjugate).`,
//   entries: [
//     {
//       id: 're-im',
//       tex: `$Re(z)$ · $Im(z)$`,
//       read: `the real part of z; the imaginary part of z`,
//       means: `The extraction pair: $Re(z) = a$ and $Im(z) = b$ for $z = a + bi$ — both functions from $\\mathbb{C}$ to $\\mathbb{R}$, so the output never carries an $i$. Careful print sets the operators upright, $\\operatorname{Re}(z)$ rather than italic, via @[\\operatorname{Re}]@ — the [LaTeX reference](!/latex) has the ready-made commands.`,
//       cases: `Operator style drops the parentheses — $\\operatorname{Re}\\, z$ is common in analysis. The pair acts as coordinates: $z = 3 - 2i$ lands at $(Re(z), Im(z)) = (3, -2)$; the conjugate extraction identities live in **The Real Part** and **The Imaginary Part** below.`,
//       alsoWritten: `$\\Re(z)$ and $\\Im(z)$ — Fraktur capitals, the 19th-century German convention still standard in physics and older analysis texts; hard to read at small sizes, which is why modern print spells the operators out.`,
//       confusedWith: `$Im(z) = bi$. The commonest error in the topic — the function returns the bare coefficient: $Im(7 + 4i)$ is $4$, a real number, never $4i$.`,
//       sameGlyphElsewhere: `$\\operatorname{Im}$ is also the **image** of a linear map — $\\operatorname{Im}(T)$ in [image and kernel](!/linear-algebra/transformations/image-kernel#notation) — an unrelated job on an unrelated object; what follows the mark (complex number vs transformation) decides.`,
//     },
//     {
//       id: 'strict-form',
//       tex: `$a + (-b)i$`,
//       read: `a plus negative b, i`,
//       means: `The strict spelling of a subtraction: $4 - 5i$ **is** $4 + (-5)i$. Rewriting makes the coefficient of $i$ visible before anything is extracted or [conjugated](!/complex-numbers/complex-conjugate) — the [general form's](!/complex-numbers/basics#notation) sign convention applied under pressure.`,
//       cases: `Needed exactly where signs are harvested: reading off $Im(5 - 3i) = -3$, building $\\bar{z}$, matching coefficients in **Equality of Complex Numbers** below.`,
//       confusedWith: `A detachable minus. Reporting $Im(5 - 3i) = 3$ drops the sign the notation had already absorbed into the coefficient — the whole point of the strict form is that the sign travels with $b$.`,
//     },
//     {
//       id: 'x-plus-yi',
//       tex: `$z = x + yi$`,
//       read: `z equals x plus y i`,
//       means: `The unknowns convention: when $z$ itself is what you solve for, its parts take the unknown letters — $x, y$ real by declaration. One complex unknown becomes two real ones, the engine behind **Equality of Complex Numbers** below.`,
//       cases: `Analysis extends the split to outputs: $w = u + iv$ for values $w = f(z)$, keeping input parts $(x, y)$ and output parts $(u, v)$ in separate alphabets.`,
//       confusedWith: `Free letters. The method works only because $x, y \\in \\mathbb{R}$ is declared — treat them as complex and one equation stops splitting into two.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },
  
   

//     obj3: {
//   title: `Equality of Complex Numbers`,
//   before: ``,
//   content: `When do two complex numbers count as the same? The answer demands more than casual inspection — equality in $\\mathbb{C}$ requires matching both components independently. Two complex numbers $z_1 = a + bi$ and $z_2 = c + di$ are equal if and only if $a = c$ and $b = d$. The real parts must match, and the imaginary parts must match. Neither condition alone suffices.

// Formally:

// @academic[formula_callout:Equality of Complex Numbers
// $$a + bi = c + di \\iff a = c \\;\\text{ and }\\; b = d$$
// /complex-numbers/formulas#equality_of_complex_numbers]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// This principle seems obvious yet carries profound implications. The equation $a + bi = c + di$ splits into two separate real equations: $a = c$ from comparing real parts, and $b = d$ from comparing imaginary parts. A single complex equation yields two real constraints. This doubling of information proves invaluable for solving problems.

// Consider the equation $z^2 = 3 + 4i$ where we seek $z = x + yi$ with real unknowns $x$ and $y$. Expanding: $(x + yi)^2 = x^2 + 2xyi + y^2i^2 = (x^2 - y^2) + 2xyi$. For this to equal $3 + 4i$, we need $x^2 - y^2 = 3$ and $2xy = 4$. The original complex equation has transformed into a system of two real equations in two real unknowns — a problem with familiar solution techniques.

// This method extends broadly. Whenever a complex equation appears, equating real and imaginary parts separately converts the problem into real arithmetic. The strategy applies to polynomial equations, functional equations, and identities. What looks like one equation is actually two, and exploiting this duality simplifies countless calculations throughout complex analysis.

// The equality criterion also explains why complex numbers cannot be ordered. With real numbers, we compare single values and declare one larger or smaller. Complex numbers carry two independent values, and no consistent rule determines whether $3 + 2i$ should rank above or below $1 + 5i$. We can compare their [moduli](!/complex-numbers/absolute-value), but the numbers themselves resist ordering.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `The Complex Conjugate`,
//   before: ``,
//   content: `Every complex number $z = a + bi$ has a companion called its conjugate, written $\\bar{z}$ and defined as $\\bar{z} = a - bi$. The operation preserves the real part while negating the imaginary part — only the sign in front of $bi$ changes.

// The geometric meaning becomes clear on the [complex plane](!/complex-numbers/geometric-representation). If $z$ sits at point $(a, b)$, then $\\bar{z}$ sits at $(a, -b)$. The two points share identical horizontal position but opposite vertical positions. Drawing both reveals mirror images reflected across the real axis. The conjugate of $3 + 2i$ is $3 - 2i$; the conjugate of $-1 - 4i$ is $-1 + 4i$; the conjugate of $5$ (a real number) is simply $5$.

// Alternative notation uses $z^*$ instead of $\\bar{z}$, particularly in physics and engineering contexts. Both symbols denote the same operation. This text favors the overline notation $\\bar{z}$ as standard in pure mathematics.

// The conjugate appears throughout complex analysis — in [division](!/complex-numbers/operations), in computing the [modulus](!/complex-numbers/absolute-value), in classifying numbers as real or [pure imaginary](!/complex-numbers/imaginary-numbers), and in polynomial theory. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate comprehensively: its algebraic properties, geometric interpretations, and applications to equations and simplification.`,
//   after: ``,
//   link: '',
// },

   


//     obj5: {
//   title: `Properties of the Conjugate`,
//   before: ``,
//   content: `The conjugate operation obeys algebraic laws that make it compatible with standard arithmetic. These properties transform complex calculations by allowing conjugation to pass through sums, products, and quotients in predictable ways.

// Taking the conjugate twice returns the original number: $\\overline{\\bar{z}} = z$. Reflection across the real axis, performed twice, brings every point back to its starting location. This involution property guarantees that conjugation is reversible.

// Conjugation distributes over addition: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. The same holds for subtraction. This linearity means we can conjugate term by term when facing complicated expressions.

// Conjugation also distributes over multiplication: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Extending to division: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$, valid when $z_2 \\neq 0$. Powers follow naturally: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$.

// These rules prove essential when simplifying expressions, verifying identities, and solving equations. Rather than computing a complicated product and then conjugating, we can conjugate each factor first and multiply afterward — often a simpler path. The [dedicated conjugate page](!/complex-numbers/complex-conjugate) provides complete proofs and extended applications of these properties.`,
//   after: ``,
//   link: '',
// },


   


//     obj6: {
//   title: `Existence Theorems`,
//   before: ``,
//   content: `The conjugate provides algebraic tests for classifying complex numbers. Two theorems characterize when a complex number belongs to special subcategories — the real numbers and the [pure imaginary numbers](!/complex-numbers/imaginary-numbers).

// The first theorem states: a complex number $z$ is real if and only if $z = \\bar{z}$. To verify, let $z = a + bi$. If $z$ is real, then $b = 0$, so $z = a$ and $\\bar{z} = a$, giving $z = \\bar{z}$. Conversely, if $z = \\bar{z}$, then $a + bi = a - bi$, which forces $bi = -bi$, meaning $2bi = 0$ and thus $b = 0$. The number must be real. This theorem lets us test whether an expression yields a real result without fully evaluating it — simply check if it equals its own conjugate.

// The second theorem states: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$. Again let $z = a + bi$. If $z$ is pure imaginary, then $a = 0$, so $z = bi$ and $\\bar{z} = -bi = -z$. Conversely, if $\\bar{z} = -z$, then $a - bi = -a - bi$, forcing $a = -a$ and therefore $a = 0$. The number has no real part and qualifies as pure imaginary.

// Both theorems connect the conjugate operation to fundamental classification questions. A number lives on the real axis precisely when conjugation leaves it fixed. A number lives on the imaginary axis precisely when conjugation negates it. Every other complex number — those with nonzero real and imaginary parts — satisfies neither condition, lying off both axes in the interior of the [complex plane](!/complex-numbers/geometric-representation).`,
//   after: ``,
//   link: '',
// },
   
//     obj7: {
//   title: `Useful Identities with Conjugates`,
//   before: ``,
//   content: `Three identities involving a complex number and its conjugate appear constantly in applications. Each reveals structural information about how the real and imaginary parts interact.

// The sum of a number and its conjugate yields twice the real part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$. The imaginary terms cancel completely, leaving a purely real result. This identity extracts the real part through arithmetic: $Re(z) = \\frac{z + \\bar{z}}{2}$. Whenever a calculation produces $z + \\bar{z}$, we know immediately the answer is real without further investigation.

// The difference between a number and its conjugate yields twice the imaginary part times $i$: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$. The real terms cancel, leaving a purely imaginary result. This identity extracts the imaginary part: $Im(z) = \\frac{z - \\bar{z}}{2i}$. Recognizing $z - \\bar{z}$ signals that the result lies on the imaginary axis.

// The product of a number and its conjugate yields the sum of squares of the components: $z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2i^2 = a^2 + b^2$. This result is always real and always non-negative. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$. This identity connects directly to the [modulus](!/complex-numbers/absolute-value): since $|z|^2 = a^2 + b^2$, we have $z \\cdot \\bar{z} = |z|^2$. The product also enables [division](!/complex-numbers/operations) — multiplying numerator and denominator by the conjugate of the denominator produces a real denominator $|z|^2$, converting the quotient to standard form.

// Additional identities and applications appear in the [complex conjugate](!/complex-numbers/complex-conjugate) dedicated page.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: Complete Standard-Form Reference Across Categories`,
//       content:`The algebraic form $z = a + bi$ packages many facets of a single complex number — its real part, its imaginary part, its [conjugate](!/complex-numbers/complex-conjugate), its category, and its position in the [complex plane](!/complex-numbers/geometric-representation). The table below collects all of these for a representative selection of complex numbers, providing a one-glance reference for what each piece of the standard form encodes.`,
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
  
//     },
//     obj21: {
//   title: `The Real Part`,
//   before: ``,
//   content: `The real part of a complex number extracts its horizontal component. For any number written in algebraic form:

// $$z = a + bi$$

// the real part is the value $a$, denoted:

// @academic[formula_callout:Real and Imaginary Parts
// $$\\operatorname{Re}(z) = a, \\qquad \\operatorname{Im}(z) = b \\quad \\text{for} \\;\\; z = a + bi$$
// /complex-numbers/formulas#real_and_imaginary_parts]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// This function accepts a complex number as input and returns a real number as output. No matter how elaborate the original expression, $Re(z)$ always belongs to the real number line.

// On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The number $z = 5 - 3i$ sits at coordinates $(5, -3)$, so $Re(z) = 5$ gives the horizontal position.

// A useful identity connects the real part to the [conjugate](!/complex-numbers/complex-conjugate):

// $$Re(z) = \\frac{z + \\bar{z}}{2}$$

// Adding a number to its conjugate cancels the imaginary terms, leaving twice the real part. This identity often simplifies calculations where extracting the real component matters.

// Real numbers are characterized by having no imaginary contribution: $z$ is real if and only if $Re(z) = z$. Equivalently, real numbers satisfy $Im(z) = 0$.`,
//   after: ``,
//   link: '',
// },

// obj22: {
//   title: `The Imaginary Part`,
//   before: ``,
//   content: `Given a complex number in algebraic form:

// $$z = a + bi$$

// the imaginary part captures the coefficient multiplying $i$:

// $$Im(z) = b$$

// Students frequently misunderstand this definition. The output is $b$ — a real number — not the product $bi$. When $z = 7 + 4i$, the imaginary part equals $4$, an ordinary real value. The word "imaginary" in the name refers to the role this component plays within $z$, not to any special nature of $b$ itself.

// Geometrically, $Im(z)$ specifies how far the point lies above or below the horizontal axis in the [complex plane](!/complex-numbers/geometric-representation). Consider $z = 5 - 3i$, located at $(5, -3)$. Here $Im(z) = -3$, indicating three units below the real axis. Dropping the minus sign would place the point incorrectly.

// The [conjugate](!/complex-numbers/complex-conjugate) provides an algebraic route to isolate this component:

// $$Im(z) = \\frac{z - \\bar{z}}{2i}$$

// Taking the difference $z - \\bar{z}$ eliminates the real terms entirely, leaving only the imaginary contribution.

// A complex number qualifies as [pure imaginary](!/complex-numbers/imaginary-numbers) precisely when its real part vanishes while the number itself remains nonzero — that is, when $Re(z) = 0$ and $z \\neq 0$.`,
//   after: ``,
//   link: '',
// },
  
//   }

//   const introContent = {
//   id: "intro",
//   title: "Building Numbers from Two Components",
//   content: `
//   Once the [imaginary unit](!/complex-numbers/imaginary-numbers) $i$ enters our mathematical toolkit, we need a systematic way to combine it with real numbers. The algebraic form provides this structure — a standardized notation that expresses every complex number as the sum of a real part and an imaginary part. This representation serves as the foundation for arithmetic, comparison, and manipulation throughout complex analysis.
//   `
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the algebraic form of a complex number?",
//     answer: "The algebraic form (also called standard form or rectangular form) writes every complex number as z = a + bi, where a and b are real numbers and i is the imaginary unit with i² = -1. The value a is the real part and b is the imaginary part."
//   },
//   obj2: {
//     question: "What are the real and imaginary parts of a complex number?",
//     answer: "For z = a + bi, the real part is a (written Re(z) = a) and the imaginary part is b (written Im(z) = b). Note that the imaginary part is just b, not bi — it's a real number indicating the coefficient of i."
//   },
//   obj3: {
//     question: "Why is the imaginary part a real number?",
//     answer: "The term 'imaginary part' refers to which component of z the value describes, not the nature of the value itself. For z = 3 + 2i, the imaginary part is 2 (a real number), not 2i. The functions Re(z) and Im(z) always output real numbers."
//   },
//   obj4: {
//     question: "When are two complex numbers equal?",
//     answer: "Two complex numbers z₁ = a + bi and z₂ = c + di are equal if and only if a = c AND b = d. Both the real parts must match and the imaginary parts must match. This means one complex equation gives two real equations."
//   },
//   obj5: {
//     question: "How do you find the real and imaginary parts of a complex number?",
//     answer: "Write the number in standard form a + bi. The coefficient with no i is the real part; the coefficient of i is the imaginary part. For 5 - 3i, rewrite as 5 + (-3)i, giving Re(z) = 5 and Im(z) = -3. Include the negative sign with the imaginary part."
//   },
//   obj6: {
//     question: "What happens when the imaginary part is zero?",
//     answer: "When b = 0, the complex number z = a + 0i = a reduces to a real number. Every real number is a complex number with zero imaginary part. This is why ℝ is a subset of ℂ."
//   },
//   obj7: {
//     question: "What happens when the real part is zero?",
//     answer: "When a = 0, the complex number z = 0 + bi = bi is called a pure imaginary number. It lies on the imaginary axis of the complex plane. Examples include i, 3i, and -5i."
//   },
//   obj8: {
//     question: "What is the difference between rectangular and polar form?",
//     answer: "Rectangular (algebraic) form z = a + bi specifies a complex number by its horizontal and vertical components. Polar (trigonometric) form z = r·cis θ specifies it by distance from origin (modulus r) and angle (argument θ). Both represent the same number differently."
//   },
//   obj9: {
//     question: "How does equating real and imaginary parts help solve equations?",
//     answer: "A complex equation a + bi = c + di splits into two real equations: a = c and b = d. This doubles the information from one equation, converting complex problems into systems of real equations that standard techniques can solve."
//   },
//   obj10: {
//     question: "Why can't complex numbers be ordered like real numbers?",
//     answer: "Real numbers occupy a one-dimensional line where we can compare single values. Complex numbers carry two independent values (real and imaginary parts), and no consistent rule determines whether 3 + 2i is greater or less than 1 + 5i. We can only compare their moduli."
//   },
//   obj11: {
//     question: "How do you identify if a complex number is real using its conjugate?",
//     answer: "A complex number z is real if and only if z = z̄ (equals its conjugate). Real numbers sit on the real axis, which is the mirror line for conjugation. Points on a mirror remain fixed under reflection."
//   },
//   obj12: {
//     question: "How do you identify if a complex number is pure imaginary using its conjugate?",
//     answer: "A complex number z is pure imaginary if and only if z̄ = -z (conjugate equals negative). Pure imaginary numbers sit on the imaginary axis, perpendicular to the reflection mirror. Reflection sends them to their opposites through the origin."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Algebraic Form of Complex Numbers",
//     "description": "Master the algebraic form z = a + bi of complex numbers. Learn about real and imaginary parts, Re(z) and Im(z) notation, equality conditions, and how conjugate identities classify numbers.",
//     "url": "https://www.learnmathclass.com/complex-numbers/algebraic-form",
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
//       "name": "Algebraic Form of Complex Numbers"
//     },
//     "teaches": [
//       "Standard form z = a + bi",
//       "Real part Re(z) and imaginary part Im(z)",
//       "Equality of complex numbers",
//       "The complex conjugate z̄ = a - bi",
//       "Conjugate properties and distribution",
//       "Classification theorems using conjugates",
//       "Useful conjugate identities",
//       "Comprehensive reference of Re, Im, conjugate, category and plane location for representative complex numbers"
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
//         "name": "Algebraic Form",
//         "item": "https://www.learnmathclass.com/complex-numbers/algebraic-form"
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
//     obj1Table,
//     obj2Table,
//     obj3Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Algebraic Form: Standard Form a + bi | Learn Math Class",
//       description: "Master the algebraic form z = a + bi of complex numbers. Learn about real and imaginary parts, Re(z) and Im(z) notation, equality conditions, and how conjugate identities classify numbers.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/algebraic-form",
//       name: "Algebraic Form of Complex Numbers"
//     },
//   }
// }
//    }


// export default function AlgebraicFormPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj1Table,
//   obj2Table,
//   obj3Table,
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
//           <div
//             key={'obj1-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj1Table }}
//           />,
//         ]
//     },
//     {
//         id:'2',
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
//           <div
//             key={'obj2-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj2Table }}
//           />,
//         ]
//     },
//     {
//         id:'21',
//         title:sectionsContent.obj21.title,
//         link:sectionsContent.obj21.link,
//         content:[
//           sectionsContent.obj21.content,
//         ]
//     },
//     {
//         id:'22',
//         title:sectionsContent.obj22.title,
//         link:sectionsContent.obj22.link,
//         content:[
//           sectionsContent.obj22.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Algebraic Form</h1>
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
import conjugateModulusDiagrams from '@/app/components/calculators/complex-numbers/conjugateModulusDiagrams'
import complexExplorerDiagrams from '@/app/components/calculators/complex-numbers/complexExplorerDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The standard form z = a + bi builds every complex number from a real part and an imaginary part. The page covers Re(z) and Im(z) notation, when two complex numbers are equal, the conjugate and its properties, and the theorems that use the conjugate to tell real and pure imaginary numbers apart.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">z = a + bi</text><rect x="12" y="36" width="24" height="16" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="24" y="47" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">Re z</text><rect x="44" y="36" width="24" height="16" rx="3" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="56" y="47" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">Im z</text><path d="M24 34 L30 29" fill="none" stroke="#185FA5" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 34 L52 29" fill="none" stroke="#854F0B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">real part, imaginary part</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Equality of Complex Numbers"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Complex equation (with z = x + yi)","features":[{"id":"c1","name":"Real-part equation","type":"text"},{"id":"c2","name":"Imaginary-part equation","type":"text"}],"items":[{"id":"r1","name":"a + bi = c + di (general rule)","values":{"c1":"a = c","c2":"b = d"}},{"id":"r2","name":"(x + yi)² = 3 + 4i","values":{"c1":"x² − y² = 3","c2":"2xy = 4"}},{"id":"r3","name":"(x + yi) + i = 2","values":{"c1":"x = 2","c2":"y + 1 = 0"}},{"id":"r4","name":"(x + yi)(1 + i) = 5","values":{"c1":"x − y = 5","c2":"x + y = 0"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Real and Imaginary Part Notation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"Strict standard form a + bi","type":"text"},{"id":"c2","name":"Re(z)","type":"text"},{"id":"c3","name":"Im(z)","type":"text"},{"id":"c4","name":"Common mistake to avoid","type":"text"}],"items":[{"id":"r1","name":"7 + 4i","values":{"c1":"7 + 4i","c2":"7","c3":"4","c4":null}},{"id":"r2","name":"5 − 3i","values":{"c1":"5 + (−3)i","c2":"5","c3":"−3","c4":"reporting Im(z) = 3 (the negative sign belongs to Im, not to i)"}},{"id":"r3","name":"4i","values":{"c1":"0 + 4i","c2":"0","c3":"4","c4":"reporting Im(z) = 4i (the i is a marker; the part is just the coefficient)"}},{"id":"r4","name":"−2","values":{"c1":"−2 + 0i","c2":"−2","c3":"0","c4":null}},{"id":"r5","name":"0","values":{"c1":"0 + 0i","c2":"0","c3":"0","c4":null}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Summary: Complete Standard-Form Reference Across Categories"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Condition on a, b","features":[{"id":"c1","name":"Form reduces to","type":"text"},{"id":"c2","name":"Category","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"b = 0","values":{"c1":"a + 0i = a","c2":"real number","c3":"5 = 5 + 0i"}},{"id":"r2","name":"a = 0, b ≠ 0","values":{"c1":"0 + bi = bi","c2":"pure imaginary","c3":"7i = 0 + 7i"}},{"id":"r3","name":"a = 0 and b = 0","values":{"c1":"0 + 0i = 0","c2":"zero — the only number both real and pure imaginary","c3":"0"}},{"id":"r4","name":"a ≠ 0 and b ≠ 0","values":{"c1":"a + bi","c2":"general complex number","c3":"3 + 2i"}}]};

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Complete Standard-Form Reference Across Categories"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"Re(z)","type":"text"},{"id":"c2","name":"Im(z)","type":"text"},{"id":"c3","name":"z̄","type":"text"},{"id":"c4","name":"Category","type":"text"},{"id":"c5","name":"Plane location","type":"text"}],"items":[{"id":"r1","name":"3 + 2i","values":{"c1":"3","c2":"2","c3":"3 − 2i","c4":"general complex","c5":"(3, 2) — Q1"}},{"id":"r2","name":"−1 − 4i","values":{"c1":"−1","c2":"−4","c3":"−1 + 4i","c4":"general complex","c5":"(−1, −4) — Q3"}},{"id":"r3","name":"5 − 3i","values":{"c1":"5","c2":"−3","c3":"5 + 3i","c4":"general complex","c5":"(5, −3) — Q4"}},{"id":"r4","name":"5","values":{"c1":"5","c2":"0","c3":"5","c4":"real (b = 0)","c5":"(5, 0) — on real axis"}},{"id":"r5","name":"7i","values":{"c1":"0","c2":"7","c3":"−7i","c4":"pure imaginary (a = 0)","c5":"(0, 7) — on imaginary axis"}},{"id":"r6","name":"0","values":{"c1":"0","c2":"0","c3":"0","c4":"zero — both real and pure imaginary","c5":"origin (0, 0)"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Complex number methods", items: [
      { skill: "Find the square roots of a complex number", href: "/complex-numbers/methods/complex-square-roots", desc: "Set $(x + yi)^2 = a + bi$, use $x^2 - y^2 = a$ and $x^2 + y^2 = |w|$, and pick the signs from $2xy = b$.", level: "composite" },
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/algebraic-form')

  const keyWords = [
  "algebraic form complex numbers",
  "standard form complex number",
  "a + bi form",
  "real part imaginary part",
  "Re(z) Im(z)",
  "complex number notation",
  "rectangular form complex",
  "complex number equality",
  "complex number components",
  "write complex number standard form",
  "identify real imaginary parts",
  "complex number format",
  "cartesian form complex",
  "complex number representation",
  "a plus bi"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — aggregation: special cases of a + bi
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Condition on a, b</th>
      <th style="${tableHeaders.aggregation}">Form reduces to</th>
      <th style="${tableHeaders.aggregation}">Category</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">b = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a + 0i = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real number</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 = 5 + 0i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 0,&nbsp;b ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + bi = bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7i = 0 + 7i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 0 and b = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + 0i = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero — the only number both real and pure imaginary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a ≠ 0 and b ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">a + bi</td>
      <td style="padding: 12px 15px; color: #34495e;">general complex number</td>
      <td style="padding: 12px 15px; color: #34495e;">3 + 2i</td>
    </tr>
  </tbody>
</table>
`

  // obj2 — aggregation: Re/Im extraction with common mistakes
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">z</th>
      <th style="${tableHeaders.aggregation}">Strict standard form a + bi</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Re(z)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Im(z)</th>
      <th style="${tableHeaders.aggregation}">Common mistake to avoid</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5 − 3i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 + (−3)i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reporting Im(z) = 3 (the negative sign belongs to Im, not to i)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reporting Im(z) = 4i (the i is a marker; the part is just the coefficient)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−2 + 0i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">0 + 0i</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">—</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: equation splitting (1 complex eq → 2 real eqs)
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Complex equation (with z = x + yi)</th>
      <th style="${tableHeaders.aggregation}">Real-part equation</th>
      <th style="${tableHeaders.aggregation}">Imaginary-part equation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a + bi = c + di&nbsp;&nbsp;<span style="font-size: 13px;">(general rule)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">b = d</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(x + yi)² = 3 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² − y² = 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2xy = 4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(x + yi) + i = 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y + 1 = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(x + yi)(1 + i) = 5</td>
      <td style="padding: 12px 15px; color: #34495e;">x − y = 5</td>
      <td style="padding: 12px 15px; color: #34495e;">x + y = 0</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: comprehensive standard-form reference
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">z</th>
      <th style="${tableHeaders.summary} text-align: center;">Re(z)</th>
      <th style="${tableHeaders.summary} text-align: center;">Im(z)</th>
      <th style="${tableHeaders.summary}">z̄</th>
      <th style="${tableHeaders.summary}">Category</th>
      <th style="${tableHeaders.summary}">Plane location</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3, 2) — Q1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 − 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, −4) — Q3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5 − 3i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 + 3i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, −3) — Q4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real (b = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0) — on real axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−7i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary (a = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 7) — on imaginary axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">zero — both real and pure imaginary</td>
      <td style="padding: 12px 15px; color: #34495e;">origin (0, 0)</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

//     const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
// - [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
// - [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
// - [Complex Number](!/complex-numbers/definitions#complex_number) — any number expressible in algebraic form
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — obtained by negating the imaginary part`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },
//     obj1: {
//   title: `The Standard Form of a Complex Number`,
//   before: ``,
//   content: `Every complex number can be written in a single canonical format: $z = a + bi$, where $a$ and $b$ are real numbers and $i$ is the [imaginary unit](!/complex-numbers/imaginary-numbers) satisfying $i^2 = -1$. This representation, called the standard form or algebraic form, provides a uniform way to express any element of $\\mathbb{C}$.

// The structure mirrors a binomial with two distinct terms. The first term $a$ stands alone as an ordinary real number. The second term $bi$ combines a real coefficient $b$ with the imaginary unit. Addition joins them into a single mathematical object. The number $3 + 2i$ contains real term $3$ and imaginary term $2i$. The number $-1 + 7i$ has real term $-1$ and imaginary term $7i$. Even $4 - 5i$ fits this pattern when read as $4 + (-5)i$.

// The real number $a$ is called the real part of $z$. The real number $b$ — not $bi$, just $b$ — is called the imaginary part. This terminology causes confusion at first, since the "imaginary part" is itself a real number. The name indicates which component of $z$ the value describes, not the nature of $b$ as a quantity.

// The imaginary unit $i$ serves a structural role: it separates and distinguishes the two components. Without $i$, we could not tell where the real part ends and the imaginary part begins. The expression $a + bi$ packages two independent real values into one object, with $i$ acting as the marker that identifies which piece is which. This packaging allows complex numbers to encode two-dimensional information — a feature that becomes central when we explore the [geometric representation](!/complex-numbers/geometric-representation).

// Special cases deserve mention. When $b = 0$, the imaginary term vanishes and $z = a + 0i = a$ reduces to a pure real number. When $a = 0$, the real term vanishes and $z = 0 + bi = bi$ becomes a [pure imaginary number](!/complex-numbers/imaginary-numbers). When both $a = 0$ and $b = 0$, we obtain $z = 0$, the complex number zero. Every real number and every pure imaginary number fits within the algebraic form as a special case — the complex numbers contain all previous number systems as subsets.`,
//   after: ``,
//   link: '',
// },

  
//     obj2: {
//   title: `Real and Imaginary Parts: Formal Notation`,
//   before: ``,
//   content: `Mathematics benefits from precise notation, and the components of a complex number receive dedicated symbols. For any $z = a + bi$, we write $Re(z) = a$ to denote the real part and $Im(z) = b$ to denote the imaginary part. These functions extract the individual coordinates from the combined expression.

// The notation $Re(z)$ reads as "the real part of $z$." Applied to $z = 7 + 4i$, we obtain $Re(7 + 4i) = 7$. The function strips away the imaginary term and returns what remains. Similarly, $Im(z)$ reads as "the imaginary part of $z$," and $Im(7 + 4i) = 4$. Note again: the output is $4$, not $4i$. The function extracts the coefficient, not the entire imaginary term.

// Geometric interpretation reinforces the meaning. On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The imaginary part measures vertical displacement — movement along the imaginary axis. The number $z = 3 - 2i$ sits at coordinates $(3, -2)$: three units right and two units down. Here $Re(z) = 3$ gives the horizontal coordinate and $Im(z) = -2$ gives the vertical coordinate.

// Negative imaginary parts require careful handling. Consider $z = 5 - 3i$. Writing this in strict standard form yields $z = 5 + (-3)i$, revealing that the coefficient of $i$ is $-3$. Therefore $Re(z) = 5$ and $Im(z) = -3$. The negative sign belongs to the imaginary part; it does not float separately. Students who report $Im(5 - 3i) = 3$ have dropped the sign and produced an incorrect answer.

// Both $Re$ and $Im$ are functions from $\\mathbb{C}$ to $\\mathbb{R}$. They accept a complex number as input and return a real number as output. No complex number emerges from either function — even when applied to the most elaborate complex expression, the result always belongs to the real number line. This property makes $Re$ and $Im$ essential tools for decomposing complex problems into real-valued components that standard techniques can address.

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Symbols and Notations](!/math-symbols/complex-numbers) →@

// `,
//   after: ``,
//   link: '',
// },
  
   

//     obj3: {
//   title: `Equality of Complex Numbers`,
//   before: ``,
//   content: `When do two complex numbers count as the same? The answer demands more than casual inspection — equality in $\\mathbb{C}$ requires matching both components independently. Two complex numbers $z_1 = a + bi$ and $z_2 = c + di$ are equal if and only if $a = c$ and $b = d$. The real parts must match, and the imaginary parts must match. Neither condition alone suffices.

// This principle seems obvious yet carries profound implications. The equation $a + bi = c + di$ splits into two separate real equations: $a = c$ from comparing real parts, and $b = d$ from comparing imaginary parts. A single complex equation yields two real constraints. This doubling of information proves invaluable for solving problems.

// Consider the equation $z^2 = 3 + 4i$ where we seek $z = x + yi$ with real unknowns $x$ and $y$. Expanding: $(x + yi)^2 = x^2 + 2xyi + y^2i^2 = (x^2 - y^2) + 2xyi$. For this to equal $3 + 4i$, we need $x^2 - y^2 = 3$ and $2xy = 4$. The original complex equation has transformed into a system of two real equations in two real unknowns — a problem with familiar solution techniques.

// This method extends broadly. Whenever a complex equation appears, equating real and imaginary parts separately converts the problem into real arithmetic. The strategy applies to polynomial equations, functional equations, and identities. What looks like one equation is actually two, and exploiting this duality simplifies countless calculations throughout complex analysis.

// The equality criterion also explains why complex numbers cannot be ordered. With real numbers, we compare single values and declare one larger or smaller. Complex numbers carry two independent values, and no consistent rule determines whether $3 + 2i$ should rank above or below $1 + 5i$. We can compare their [moduli](!/complex-numbers/absolute-value), but the numbers themselves resist ordering.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `The Complex Conjugate`,
//   before: ``,
//   content: `Every complex number $z = a + bi$ has a companion called its conjugate, written $\\bar{z}$ and defined as $\\bar{z} = a - bi$. The operation preserves the real part while negating the imaginary part — only the sign in front of $bi$ changes.

// The geometric meaning becomes clear on the [complex plane](!/complex-numbers/geometric-representation). If $z$ sits at point $(a, b)$, then $\\bar{z}$ sits at $(a, -b)$. The two points share identical horizontal position but opposite vertical positions. Drawing both reveals mirror images reflected across the real axis. The conjugate of $3 + 2i$ is $3 - 2i$; the conjugate of $-1 - 4i$ is $-1 + 4i$; the conjugate of $5$ (a real number) is simply $5$.

// Alternative notation uses $z^*$ instead of $\\bar{z}$, particularly in physics and engineering contexts. Both symbols denote the same operation. This text favors the overline notation $\\bar{z}$ as standard in pure mathematics.

// The conjugate appears throughout complex analysis — in [division](!/complex-numbers/operations), in computing the [modulus](!/complex-numbers/absolute-value), in classifying numbers as real or [pure imaginary](!/complex-numbers/imaginary-numbers), and in polynomial theory. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate comprehensively: its algebraic properties, geometric interpretations, and applications to equations and simplification.`,
//   after: ``,
//   link: '',
// },

   


//     obj5: {
//   title: `Properties of the Conjugate`,
//   before: ``,
//   content: `The conjugate operation obeys algebraic laws that make it compatible with standard arithmetic. These properties transform complex calculations by allowing conjugation to pass through sums, products, and quotients in predictable ways.

// Taking the conjugate twice returns the original number: $\\overline{\\bar{z}} = z$. Reflection across the real axis, performed twice, brings every point back to its starting location. This involution property guarantees that conjugation is reversible.

// Conjugation distributes over addition: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. The same holds for subtraction. This linearity means we can conjugate term by term when facing complicated expressions.

// Conjugation also distributes over multiplication: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Extending to division: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$, valid when $z_2 \\neq 0$. Powers follow naturally: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$.

// These rules prove essential when simplifying expressions, verifying identities, and solving equations. Rather than computing a complicated product and then conjugating, we can conjugate each factor first and multiply afterward — often a simpler path. The [dedicated conjugate page](!/complex-numbers/complex-conjugate) provides complete proofs and extended applications of these properties.`,
//   after: ``,
//   link: '',
// },


   


//     obj6: {
//   title: `Existence Theorems`,
//   before: ``,
//   content: `The conjugate provides algebraic tests for classifying complex numbers. Two theorems characterize when a complex number belongs to special subcategories — the real numbers and the [pure imaginary numbers](!/complex-numbers/imaginary-numbers).

// The first theorem states: a complex number $z$ is real if and only if $z = \\bar{z}$. To verify, let $z = a + bi$. If $z$ is real, then $b = 0$, so $z = a$ and $\\bar{z} = a$, giving $z = \\bar{z}$. Conversely, if $z = \\bar{z}$, then $a + bi = a - bi$, which forces $bi = -bi$, meaning $2bi = 0$ and thus $b = 0$. The number must be real. This theorem lets us test whether an expression yields a real result without fully evaluating it — simply check if it equals its own conjugate.

// The second theorem states: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$. Again let $z = a + bi$. If $z$ is pure imaginary, then $a = 0$, so $z = bi$ and $\\bar{z} = -bi = -z$. Conversely, if $\\bar{z} = -z$, then $a - bi = -a - bi$, forcing $a = -a$ and therefore $a = 0$. The number has no real part and qualifies as pure imaginary.

// Both theorems connect the conjugate operation to fundamental classification questions. A number lives on the real axis precisely when conjugation leaves it fixed. A number lives on the imaginary axis precisely when conjugation negates it. Every other complex number — those with nonzero real and imaginary parts — satisfies neither condition, lying off both axes in the interior of the [complex plane](!/complex-numbers/geometric-representation).`,
//   after: ``,
//   link: '',
// },
   
//     obj7: {
//   title: `Useful Identities with Conjugates`,
//   before: ``,
//   content: `Three identities involving a complex number and its conjugate appear constantly in applications. Each reveals structural information about how the real and imaginary parts interact.

// The sum of a number and its conjugate yields twice the real part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$. The imaginary terms cancel completely, leaving a purely real result. This identity extracts the real part through arithmetic: $Re(z) = \\frac{z + \\bar{z}}{2}$. Whenever a calculation produces $z + \\bar{z}$, we know immediately the answer is real without further investigation.

// The difference between a number and its conjugate yields twice the imaginary part times $i$: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$. The real terms cancel, leaving a purely imaginary result. This identity extracts the imaginary part: $Im(z) = \\frac{z - \\bar{z}}{2i}$. Recognizing $z - \\bar{z}$ signals that the result lies on the imaginary axis.

// The product of a number and its conjugate yields the sum of squares of the components: $z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2i^2 = a^2 + b^2$. This result is always real and always non-negative. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$. This identity connects directly to the [modulus](!/complex-numbers/absolute-value): since $|z|^2 = a^2 + b^2$, we have $z \\cdot \\bar{z} = |z|^2$. The product also enables [division](!/complex-numbers/operations) — multiplying numerator and denominator by the conjugate of the denominator produces a real denominator $|z|^2$, converting the quotient to standard form.

// Additional identities and applications appear in the [complex conjugate](!/complex-numbers/complex-conjugate) dedicated page.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: Complete Standard-Form Reference Across Categories`,
//       content:`The algebraic form $z = a + bi$ packages many facets of a single complex number — its real part, its imaginary part, its [conjugate](!/complex-numbers/complex-conjugate), its category, and its position in the [complex plane](!/complex-numbers/geometric-representation). The table below collects all of these for a representative selection of complex numbers, providing a one-glance reference for what each piece of the standard form encodes.`,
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
  
//     },
//     obj21: {
//   title: `The Real Part`,
//   before: ``,
//   content: `The real part of a complex number extracts its horizontal component. For any number written in algebraic form:

// $$z = a + bi$$

// the real part is the value $a$, denoted:

// $$Re(z) = a$$

// This function accepts a complex number as input and returns a real number as output. No matter how elaborate the original expression, $Re(z)$ always belongs to the real number line.

// On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The number $z = 5 - 3i$ sits at coordinates $(5, -3)$, so $Re(z) = 5$ gives the horizontal position.

// A useful identity connects the real part to the [conjugate](!/complex-numbers/complex-conjugate):

// $$Re(z) = \\frac{z + \\bar{z}}{2}$$

// Adding a number to its conjugate cancels the imaginary terms, leaving twice the real part. This identity often simplifies calculations where extracting the real component matters.

// Real numbers are characterized by having no imaginary contribution: $z$ is real if and only if $Re(z) = z$. Equivalently, real numbers satisfy $Im(z) = 0$.`,
//   after: ``,
//   link: '',
// },

// obj22: {
//   title: `The Imaginary Part`,
//   before: ``,
//   content: `Given a complex number in algebraic form:

// $$z = a + bi$$

// the imaginary part captures the coefficient multiplying $i$:

// $$Im(z) = b$$

// Students frequently misunderstand this definition. The output is $b$ — a real number — not the product $bi$. When $z = 7 + 4i$, the imaginary part equals $4$, an ordinary real value. The word "imaginary" in the name refers to the role this component plays within $z$, not to any special nature of $b$ itself.

// Geometrically, $Im(z)$ specifies how far the point lies above or below the horizontal axis in the [complex plane](!/complex-numbers/geometric-representation). Consider $z = 5 - 3i$, located at $(5, -3)$. Here $Im(z) = -3$, indicating three units below the real axis. Dropping the minus sign would place the point incorrectly.

// The [conjugate](!/complex-numbers/complex-conjugate) provides an algebraic route to isolate this component:

// $$Im(z) = \\frac{z - \\bar{z}}{2i}$$

// Taking the difference $z - \\bar{z}$ eliminates the real terms entirely, leaving only the imaginary contribution.

// A complex number qualifies as [pure imaginary](!/complex-numbers/imaginary-numbers) precisely when its real part vanishes while the number itself remains nonzero — that is, when $Re(z) = 0$ and $z \\neq 0$.`,
//   after: ``,
//   link: '',
// },
  
//   }


// formulas-optimized: v1 | 2026-06-11 | 3 callouts (obj1, obj3, obj21)
// Concept introduction (section 1, "The Standard Form of a Complex Number") —
// template I, naming. Running instance: 4 − 5i, read as 4 + (−5)i. Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box and link, the
// pitfall aside, six passages and obj1Table are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciShapesTable = ciTableOpen(['as first written', 'tidied', 'real piece', 'times i']) +
  ciRow(['4 − 5i', '4 + (−5)i', '4', '−5'], { color: '#2563EB', cols: [1] }) +
  ciRow(['2i + 3', '3 + 2i', '3', '2'], { shade: true }) +
  ciRow(['7i', '0 + 7i', '0', '7']) +
  ciRow(['5', '5 + 0i', '5', '0'], { shade: true }) +
  ciRow(['i²', '−1 + 0i', '−1', '0']) +
  ciRow(['(1 + i)²', '0 + 2i', '0', '2'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
- [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
- [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
- [Complex Number](!/complex-numbers/definitions#complex_number) — any number expressible in algebraic form
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — obtained by negating the imaginary part`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},
    obj1: {
  title: `The Standard Form of a Complex Number`,
  before: ``,
  content: `Every complex number can be written in a single canonical format:

@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Here $a$ and $b$ are real numbers and $i$ is the [imaginary unit](!/complex-numbers/imaginary-numbers) satisfying $i^2 = -1$. This representation, called the standard form or algebraic form, provides a uniform way to express any element of $\\mathbb{C}$.

The structure mirrors a binomial with two distinct terms. The first term $a$ stands alone as an ordinary real number. The second term $bi$ combines a real coefficient $b$ with the imaginary unit. Addition joins them into a single mathematical object. The number $3 + 2i$ contains real term $3$ and imaginary term $2i$. The number $-1 + 7i$ has real term $-1$ and imaginary term $7i$. Even $4 - 5i$ fits this pattern when read as $4 + (-5)i$.

The real number $a$ is called the real part of $z$. The real number $b$ — not $bi$, just $b$ — is called the imaginary part. This terminology causes confusion at first, since the "imaginary part" is itself a real number. The name indicates which component of $z$ the value describes, not the nature of $b$ as a quantity.

@academic[pitfall,aside:true,width:35%:Combining the two terms
Writing $3 + 2i$ as $5i$ adds a real number to an imaginary one and gives the point $(0, 5)$ instead of $(3, 2)$. The two terms never merge: $3 + 2i$ is already in standard form, with real part $3$ and imaginary part $2$.
[Read more](!#pitfall-combining-the-two-terms)]@

The imaginary unit $i$ serves a structural role: it separates and distinguishes the two components. Without $i$, we could not tell where the real part ends and the imaginary part begins. The expression $a + bi$ packages two independent real values into one object, with $i$ acting as the marker that identifies which piece is which. This packaging allows complex numbers to encode two-dimensional information — a feature that becomes central when we explore the [geometric representation](!/complex-numbers/geometric-representation).

Special cases deserve mention. When $b = 0$, the imaginary term vanishes and $z = a + 0i = a$ reduces to a pure real number. When $a = 0$, the real term vanishes and $z = 0 + bi = bi$ becomes a [pure imaginary number](!/complex-numbers/imaginary-numbers). When both $a = 0$ and $b = 0$, we obtain $z = 0$, the complex number zero. Every real number and every pure imaginary number fits within the algebraic form as a special case — the complex numbers contain all previous number systems as subsets.`,
  after: ``,
  link: '',
},

  
    notation: {
  title: `Real and Imaginary Part Notation`,
  lead: `The extraction marks live here: the operator pair that splits a complex number into its two real coordinates, the strict spelling that keeps signs honest, and the letters that turn one complex unknown into two real ones.`,
  inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the conjugate bar $\\bar{z}$ of **The Complex Conjugate** below is owned by [its dedicated page](!/complex-numbers/complex-conjugate).`,
  entries: [
    {
      id: 're-im',
      tex: `$Re(z)$ · $Im(z)$`,
      read: `the real part of z; the imaginary part of z`,
      means: `The extraction pair: $Re(z) = a$ and $Im(z) = b$ for $z = a + bi$ — both functions from $\\mathbb{C}$ to $\\mathbb{R}$, so the output never carries an $i$. Careful print sets the operators upright, $\\operatorname{Re}(z)$ rather than italic, via @[\\operatorname{Re}]@ — the [LaTeX reference](!/latex) has the ready-made commands.`,
      cases: `Operator style drops the parentheses — $\\operatorname{Re}\\, z$ is common in analysis. The pair acts as coordinates: $z = 3 - 2i$ lands at $(Re(z), Im(z)) = (3, -2)$; the conjugate extraction identities live in **The Real Part** and **The Imaginary Part** below.`,
      alsoWritten: `$\\Re(z)$ and $\\Im(z)$ — Fraktur capitals, the 19th-century German convention still standard in physics and older analysis texts; hard to read at small sizes, which is why modern print spells the operators out.`,
      confusedWith: `$Im(z) = bi$. The commonest error in the topic — the function returns the bare coefficient: $Im(7 + 4i)$ is $4$, a real number, never $4i$.`,
      sameGlyphElsewhere: `$\\operatorname{Im}$ is also the **image** of a linear map — $\\operatorname{Im}(T)$ in [image and kernel](!/linear-algebra/transformations/image-kernel#notation) — an unrelated job on an unrelated object; what follows the mark (complex number vs transformation) decides.`,
    },
    {
      id: 'strict-form',
      tex: `$a + (-b)i$`,
      read: `a plus negative b, i`,
      means: `The strict spelling of a subtraction: $4 - 5i$ **is** $4 + (-5)i$. Rewriting makes the coefficient of $i$ visible before anything is extracted or [conjugated](!/complex-numbers/complex-conjugate) — the [general form's](!/complex-numbers/basics#notation) sign convention applied under pressure.`,
      cases: `Needed exactly where signs are harvested: reading off $Im(5 - 3i) = -3$, building $\\bar{z}$, matching coefficients in **Equality of Complex Numbers** below.`,
      confusedWith: `A detachable minus. Reporting $Im(5 - 3i) = 3$ drops the sign the notation had already absorbed into the coefficient — the whole point of the strict form is that the sign travels with $b$.`,
    },
    {
      id: 'x-plus-yi',
      tex: `$z = x + yi$`,
      read: `z equals x plus y i`,
      means: `The unknowns convention: when $z$ itself is what you solve for, its parts take the unknown letters — $x, y$ real by declaration. One complex unknown becomes two real ones, the engine behind **Equality of Complex Numbers** below.`,
      cases: `Analysis extends the split to outputs: $w = u + iv$ for values $w = f(z)$, keeping input parts $(x, y)$ and output parts $(u, v)$ in separate alphabets.`,
      confusedWith: `Free letters. The method works only because $x, y \\in \\mathbb{R}$ is declared — treat them as complex and one equation stops splitting into two.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},
  
   

    obj3: {
  title: `Equality of Complex Numbers`,
  before: ``,
  content: `When do two complex numbers count as the same? The answer demands more than casual inspection — equality in $\\mathbb{C}$ requires matching both components independently. Two complex numbers $z_1 = a + bi$ and $z_2 = c + di$ are equal if and only if $a = c$ and $b = d$. The real parts must match, and the imaginary parts must match. Neither condition alone suffices.

Formally:

@academic[formula_callout:Equality of Complex Numbers
$$a + bi = c + di \\iff a = c \\;\\text{ and }\\; b = d$$
/complex-numbers/formulas#equality_of_complex_numbers]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@


This principle seems obvious yet carries profound implications. The equation $a + bi = c + di$ splits into two separate real equations: $a = c$ from comparing real parts, and $b = d$ from comparing imaginary parts. A single complex equation yields two real constraints. This doubling of information proves invaluable for solving problems.

Consider the equation $z^2 = 3 + 4i$ where we seek $z = x + yi$ with real unknowns $x$ and $y$. Expanding: $(x + yi)^2 = x^2 + 2xyi + y^2i^2 = (x^2 - y^2) + 2xyi$. For this to equal $3 + 4i$, we need $x^2 - y^2 = 3$ and $2xy = 4$. The original complex equation has transformed into a system of two real equations in two real unknowns — a problem with familiar solution techniques.

@academic[pitfall,aside:true,width:35%:Matching parts before collecting
Solving $x + yi + 3i = 4 + 7i$ by matching $x = 4$ and $y = 7$ leaves out the $3i$: those values give $4 + 10i$. Collected, the left side is $x + (y + 3)i$, so $x = 4$ and $y + 3 = 7$, giving $y = 4$.
[Read more](!#pitfall-matching-parts-before-collecting)]@

This method extends broadly. Whenever a complex equation appears, equating real and imaginary parts separately converts the problem into real arithmetic. The strategy applies to polynomial equations, functional equations, and identities. What looks like one equation is actually two, and exploiting this duality simplifies countless calculations throughout complex analysis.

The equality criterion also explains why complex numbers cannot be ordered. With real numbers, we compare single values and declare one larger or smaller. Complex numbers carry two independent values, and no consistent rule determines whether $3 + 2i$ should rank above or below $1 + 5i$. We can compare their [moduli](!/complex-numbers/absolute-value), but the numbers themselves resist ordering.`,
  after: ``,
  link: '',
},
   

    obj4: {
  title: `The Complex Conjugate`,
  before: ``,
  content: `Every complex number $z = a + bi$ has a companion called its conjugate, written $\\bar{z}$ and defined as $\\bar{z} = a - bi$. The operation preserves the real part while negating the imaginary part — only the sign in front of $bi$ changes.

@academic[pitfall,aside:true,width:35%:Negating both parts
Conjugating $-2 + 5i$ to $2 - 5i$ changes the real part too and gives $-z$, the reflection through the origin. Only the imaginary part changes sign: $\\overline{-2 + 5i} = -2 - 5i$.
[Read more](!#pitfall-negating-both-parts)]@

The geometric meaning becomes clear on the [complex plane](!/complex-numbers/geometric-representation). If $z$ sits at point $(a, b)$, then $\\bar{z}$ sits at $(a, -b)$. The two points share identical horizontal position but opposite vertical positions. Drawing both reveals mirror images reflected across the real axis. The conjugate of $3 + 2i$ is $3 - 2i$; the conjugate of $-1 - 4i$ is $-1 + 4i$; the conjugate of $5$ (a real number) is simply $5$.

Alternative notation uses $z^*$ instead of $\\bar{z}$, particularly in physics and engineering contexts. Both symbols denote the same operation. This text favors the overline notation $\\bar{z}$ as standard in pure mathematics.

The conjugate appears throughout complex analysis — in [division](!/complex-numbers/operations), in computing the [modulus](!/complex-numbers/absolute-value), in classifying numbers as real or [pure imaginary](!/complex-numbers/imaginary-numbers), and in polynomial theory. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate comprehensively: its algebraic properties, geometric interpretations, and applications to equations and simplification.`,
  after: ``,
  link: '',
},

   


    obj5: {
  title: `Properties of the Conjugate`,
  before: ``,
  content: `The conjugate operation obeys algebraic laws that make it compatible with standard arithmetic. These properties transform complex calculations by allowing conjugation to pass through sums, products, and quotients in predictable ways.

Taking the conjugate twice returns the original number: $\\overline{\\bar{z}} = z$. Reflection across the real axis, performed twice, brings every point back to its starting location. This involution property guarantees that conjugation is reversible.


Conjugation distributes over addition: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. The same holds for subtraction. This linearity means we can conjugate term by term when facing complicated expressions.

Conjugation also distributes over multiplication: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Extending to division: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$, valid when $z_2 \\neq 0$. Powers follow naturally: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$.

These rules prove essential when simplifying expressions, verifying identities, and solving equations. Rather than computing a complicated product and then conjugating, we can conjugate each factor first and multiply afterward — often a simpler path. The [dedicated conjugate page](!/complex-numbers/complex-conjugate) provides complete proofs and extended applications of these properties.`,
  after: ``,
  link: '',
},


   


    obj6: {
  title: `Classification Theorems`,
  before: ``,
  content: `The conjugate provides algebraic tests for classifying complex numbers. Two theorems characterize when a complex number belongs to special subcategories — the real numbers and the [pure imaginary numbers](!/complex-numbers/imaginary-numbers).

The first theorem states: a complex number $z$ is real if and only if $z = \\bar{z}$. To verify, let $z = a + bi$. If $z$ is real, then $b = 0$, so $z = a$ and $\\bar{z} = a$, giving $z = \\bar{z}$. Conversely, if $z = \\bar{z}$, then $a + bi = a - bi$, which forces $bi = -bi$, meaning $2bi = 0$ and thus $b = 0$. The number must be real. This theorem lets us test whether an expression yields a real result without fully evaluating it — simply check if it equals its own conjugate.

The second theorem states: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$. Again let $z = a + bi$. If $z$ is pure imaginary, then $a = 0$, so $z = bi$ and $\\bar{z} = -bi = -z$. Conversely, if $\\bar{z} = -z$, then $a - bi = -a - bi$, forcing $a = -a$ and therefore $a = 0$. The number has no real part and qualifies as pure imaginary.

Both theorems connect the conjugate operation to fundamental classification questions. A number lives on the real axis precisely when conjugation leaves it fixed. A number lives on the imaginary axis precisely when conjugation negates it. Every other complex number — those with nonzero real and imaginary parts — satisfies neither condition, lying off both axes in the interior of the [complex plane](!/complex-numbers/geometric-representation).`,
  after: ``,
  link: '',
},
   
    obj7: {
  title: `Useful Identities with Conjugates`,
  before: ``,
  content: `Three identities involving a complex number and its conjugate appear constantly in applications. Each reveals structural information about how the real and imaginary parts interact.

The sum of a number and its conjugate yields twice the real part: $z + \\bar{z} = (a + bi) + (a - bi) = 2a$. The imaginary terms cancel completely, leaving a purely real result. This identity extracts the real part through arithmetic: $Re(z) = \\frac{z + \\bar{z}}{2}$. Whenever a calculation produces $z + \\bar{z}$, we know immediately the answer is real without further investigation.

The difference between a number and its conjugate yields twice the imaginary part times $i$: $z - \\bar{z} = (a + bi) - (a - bi) = 2bi$. The real terms cancel, leaving a purely imaginary result. This identity extracts the imaginary part: $Im(z) = \\frac{z - \\bar{z}}{2i}$. Recognizing $z - \\bar{z}$ signals that the result lies on the imaginary axis.

The product of a number and its conjugate yields the sum of squares of the components: $z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2i^2 = a^2 + b^2$. This result is always real and always non-negative. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$. This identity connects directly to the [modulus](!/complex-numbers/absolute-value): since $|z|^2 = a^2 + b^2$, we have $z \\cdot \\bar{z} = |z|^2$. The product also enables [division](!/complex-numbers/operations) — multiplying numerator and denominator by the conjugate of the denominator produces a real denominator $|z|^2$, converting the quotient to standard form.

@academic[pitfall,aside:true,width:35%:Subtracting the second square
Writing $z \\cdot \\bar{z} = a^2 - b^2$ forgets that $(bi)^2 = -b^2$: for $z = 3 + 2i$ it gives $9 - 4 = 5$. The product is $a^2 + b^2$, so $(3 + 2i)(3 - 2i) = 9 + 4 = 13 = |z|^2$.
[Read more](!#pitfall-subtracting-the-second-square)]@

The product identity is the one used most often in practice, because it turns a complex expression into a single real number. In a division by $c + di$, numerator and denominator are both multiplied by $c - di$, and the new denominator is the product of a number with its own conjugate, the case worked out above with $c$ and $d$ in place of $a$ and $b$. Every quotient in standard form passes through this step.

Additional identities and applications appear in the [complex conjugate](!/complex-numbers/complex-conjugate) dedicated page.

@academic[punchline:Pairing a number with its conjugate always lands on an axis: the sum and the product are real, the difference pure imaginary.]@`,
  after: ``,
  link: '',
},
    obj8:{
      title:`Summary: Complete Standard-Form Reference Across Categories`,
      content:`The algebraic form $z = a + bi$ packages many facets of a single complex number — its real part, its imaginary part, its [conjugate](!/complex-numbers/complex-conjugate), its category, and its position in the [complex plane](!/complex-numbers/geometric-representation). The table below collects all of these for a representative selection of complex numbers, providing a one-glance reference for what each piece of the standard form encodes.`,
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
    obj21: {
  title: `The Real Part`,
  before: ``,
  content: `The real part of a complex number extracts its horizontal component. For any number written in algebraic form:

@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

the real part is the value $a$, denoted:

@academic[formula_callout:Real and Imaginary Parts
$$\\operatorname{Re}(z) = a, \\qquad \\operatorname{Im}(z) = b \\quad \\text{for} \\;\\; z = a + bi$$
/complex-numbers/formulas#real_and_imaginary_parts]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

This function accepts a complex number as input and returns a real number as output. No matter how elaborate the original expression, $Re(z)$ always belongs to the real number line.

On the [complex plane](!/complex-numbers/geometric-representation), the real part measures horizontal displacement from the origin — movement along the real axis. The number $z = 5 - 3i$ sits at coordinates $(5, -3)$, so $Re(z) = 5$ gives the horizontal position.

A useful identity connects the real part to the [conjugate](!/complex-numbers/complex-conjugate):

@academic[formula_callout:The Real Part
$$Re(z) = \\frac{z + \\bar{z}}{2}$$]@

Adding a number to its conjugate cancels the imaginary terms, leaving twice the real part. This identity often simplifies calculations where extracting the real component matters.

Real numbers are characterized by having no imaginary contribution: $z$ is real if and only if $Re(z) = z$. Equivalently, real numbers satisfy $Im(z) = 0$.`,
  after: ``,
  link: '',
},

obj22: {
  title: `The Imaginary Part`,
  before: ``,
  content: `Given a complex number in algebraic form:

@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

the imaginary part captures the coefficient multiplying $i$:

@academic[formula_callout:The Imaginary Part
$$Im(z) = b$$]@

Students frequently misunderstand this definition. The output is $b$ — a real number — not the product $bi$. When $z = 7 + 4i$, the imaginary part equals $4$, an ordinary real value. The word "imaginary" in the name refers to the role this component plays within $z$, not to any special nature of $b$ itself.

Geometrically, $Im(z)$ specifies how far the point lies above or below the horizontal axis in the [complex plane](!/complex-numbers/geometric-representation). Consider $z = 5 - 3i$, located at $(5, -3)$. Here $Im(z) = -3$, indicating three units below the real axis. Dropping the minus sign would place the point incorrectly.

The [conjugate](!/complex-numbers/complex-conjugate) provides an algebraic route to isolate this component:

@academic[formula_callout:The Imaginary Part
$$Im(z) = \\frac{z - \\bar{z}}{2i}$$]@

Taking the difference $z - \\bar{z}$ eliminates the real terms entirely, leaving only the imaginary contribution.

A complex number qualifies as [pure imaginary](!/complex-numbers/imaginary-numbers) precisely when its real part vanishes — that is, when $Re(z) = 0$. Zero is included, so $0$ is both real and pure imaginary (some textbooks also require $z \\neq 0$).`,
  after: ``,
  link: '',
},
  
formulaSummary: {
  title: `Formula Summary`,
  content: `This summary collects the formulas of the standard form in four families, shown one at a time with the buttons above the cards. Each card gives a formula with a line on what it says and a link to the section that explains it.

The first family writes a number as a real part plus an imaginary part, reads off the two parts and compares two numbers part by part. The second defines the conjugate and shows how it passes through sums, products, quotients and powers. The third tests whether a number is real or pure imaginary, and the last recovers the two parts and the squared modulus from a number and its conjugate.`,
  before: ``,
  after: `Nearly every calculation in standard form comes down to handling the real and the imaginary part separately. When an equation mixes a number and its conjugate, the identities in the last family turn it into statements about those two real parts.`,
  link: '',
},
obj16: {
  title: `Common Pitfalls`,
  before: ``,
  content: `Six mistakes account for many of the wrong answers in work with the algebraic form. Four are marked where they happen in the sections above; keeping the $i$ in the imaginary part and dropping its minus sign are the two that the notation section and **The Imaginary Part** already point out. Here each is worked through in full, with the wrong and the right working side by side.`,
  after: `Each slip mixes up the two parts of $a + bi$. The real and imaginary terms never merge; $Im(z)$ is the real number in front of $i$, sign included; two complex numbers are matched part by part only after each side is collected; the conjugate changes only the sign of the imaginary part; and $(a + bi)(a - bi) = a^2 + b^2$, because $i^2 = -1$. Plotting the point, or substituting back, catches each slip.`,
  link: '',
},

faq: {
  title: `Algebraic Form FAQ`,
},
  }

  const introContent = {
  id: "intro",
  title: "Building Numbers from Two Components",
  content: `
  Once the [imaginary unit](!/complex-numbers/imaginary-numbers) $i$ enters our mathematical toolkit, we need a systematic way to combine it with real numbers. The algebraic form provides this structure — a standardized notation that expresses every complex number as the sum of a real part and an imaginary part. This representation serves as the foundation for arithmetic, comparison, and manipulation throughout complex analysis.
  `
}

// FAQ pass 2026-10-31: kept all four (the rectangular-versus-polar question
// has no polar material on this page; left for the owner). Added the
// Hamilton pairs proof of i^2 = -1 (fact box under Equality), the Fraktur
// spellings (notation card) and i versus -i (fact box under Properties of
// the Conjugate).
const faqQuestions = {
  obj1: {
    question: "Why is the imaginary part of a complex number a real number?",
    answer: "Because the imaginary part names the coefficient, not the term. In 3 + 4i the imaginary part is 4, a plain real number, while 4i is the imaginary term. The distinction matters whenever a formula asks for Im(z), since supplying 4i instead of 4 makes every subsequent step wrong.",
    sectionId: "2"
  },
  obj2: {
    question: "How do you solve an equation by equating real and imaginary parts?",
    answer: "Two complex numbers are equal only when both components match, so a single complex equation splits into two real equations. Collect everything into the form a + bi on each side, set the real parts equal, set the imaginary parts equal, and solve the resulting pair simultaneously.",
    sectionId: "3"
  },
  obj3: {
    question: "What is the difference between rectangular and polar form?",
    answer: "Rectangular form gives the horizontal and vertical components as a + bi. Polar form gives distance from the origin and angle from the positive real axis instead. They describe the same point using different coordinates, and each suits different work: rectangular for adding, polar for multiplying and taking powers. Polar form is taught on the [trigonometric form](!/complex-numbers/trigonometric-form) page.",
    sectionId: "1"
  },
  obj4: {
    question: "When is a complex number purely real or purely imaginary?",
    answer: "It is purely real when its imaginary part is zero, leaving a point on the horizontal axis. It is purely imaginary when its real part is zero, leaving a point on the vertical axis. Zero satisfies both conditions at once, which places it at the origin where the two axes meet.",
    sectionId: "1"
  },
  obj5: {
    question: "Can $i^2 = -1$ be proved instead of assumed?",
    answer: "Yes, if a complex number is defined as a pair of reals. Hamilton did this in 1837: pairs $(a, b)$ are equal only when both entries match, and they multiply by $(a, b)(c, d) = (ac - bd, ad + bc)$. Taking $i = (0, 1)$ gives $(0, 1)(0, 1) = (-1, 0)$, which is the real number $-1$. So $i^2 = -1$ becomes a calculation, and $a + bi$ is shorthand for the pair $(a, b)$.",
    sectionId: "3"
  },
  obj6: {
    question: "What do $\\Re(z)$ and $\\Im(z)$ mean?",
    answer: "They are the real part and the imaginary part, the same as $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$, written in Fraktur capitals. The style is the 19th-century German convention and is still standard in physics and older analysis texts. Modern print usually spells the operators out, because the Fraktur letters are hard to read at small sizes. Either way, $\\Im(7 + 4i) = 4$, a real number.",
    sectionId: "2"
  },
  obj7: {
    question: "Is there any algebraic difference between $i$ and $-i$?",
    answer: "No. Both square to $-1$, and conjugation swaps them while keeping every real number fixed and respecting sums and products. So any true statement built from arithmetic and real numbers stays true when $i$ is replaced by $-i$ throughout. Apart from doing nothing, conjugation is the only rule with these properties. Which square root of $-1$ is called $i$ is a convention.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Algebraic Form of Complex Numbers",
    "description": "Master the algebraic form z = a + bi of complex numbers. Learn about real and imaginary parts, Re(z) and Im(z) notation, equality conditions, and how conjugate identities classify numbers.",
    "url": "https://www.learnmathclass.com/complex-numbers/algebraic-form",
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
      "name": "Algebraic Form of Complex Numbers"
    },
    "teaches": [
      "Standard form z = a + bi",
      "Real part Re(z) and imaginary part Im(z)",
      "Equality of complex numbers",
      "The complex conjugate z̄ = a - bi",
      "Conjugate properties and distribution",
      "Classification theorems using conjugates",
      "Useful conjugate identities",
      "Comprehensive reference of Re, Im, conjugate, category and plane location for representative complex numbers"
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
        "name": "Algebraic Form",
        "item": "https://www.learnmathclass.com/complex-numbers/algebraic-form"
      }
    ]
  },

}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    shapesTable: ciShapesTable,
  };

  const demoUnits = {
    conj: demoUnitFrame({
      svg: conjugateModulusDiagrams.start,
      caption: 'z and z&#772; mirrored in the real axis, |z| = 3.6',
      text: 'The point z and its conjugate z&#772; sit at the same distance from the origin, one above the real axis and one below: conjugation keeps the real part and flips the sign of the imaginary part, so it is a reflection in the real axis. The modulus, the length of either arrow, is the same 3.6 for both. Drag z anywhere and watch its mirror image follow on the',
      href: '/complex-numbers/visual-tools/complex-conjugate',
      linkText: 'conjugate and modulus tool',
    }),
    realPart: demoUnitFrame({
      svg: complexExplorerDiagrams.quadrantI,
      caption: 'z = 2 + 3i: Re(z) = 2 is the horizontal coordinate',
      text: 'The real part is the foot of the point on the horizontal axis, a = 2, and the imaginary part is its height, b = 3; the explorer reads both off the plotted point. Re(z) is a real number, a coordinate, never a complex one. Drag the point and watch a and b update on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
    imagPartNeg: demoUnitFrame({
      svg: complexExplorerDiagrams.quadrantIV,
      caption: 'A negative imaginary part',
      text: 'z = 3 &#8722; 2i sits three units right of the imaginary axis and two units below the real axis. Its imaginary part is the vertical coordinate with its sign, b = &#8722;2 &#8212; a real number, not &#8722;2i. Dropping the minus sign would put the point at 3 + 2i, above the axis, which is its conjugate. Move z between quadrants on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
  };

  const conjugateClassCases = {
    prefaceTitle: 'A test without evaluating',
    preface: 'The conjugate classifies a complex number $z = a + bi$: compare $\\bar{z}$ with $z$. The two existence theorems give the first two outcomes.',
    conclusionTitle: 'Takeaway',
    conclusion: 'To check whether an expression yields a real result, simply check whether it equals its own conjugate.',
    parent: {
      kicker: 'Existence theorems',
      formula: '$\\bar{z}$ compared with $z$',
      splitBy: 'what conjugation does to $z$',
    },
    cases: [
      {
        id: 'real', condition: '$\\bar{z} = z$',
        count: { n: 'ℝ' },
        headline: 'Real',
        desc: 'conjugation leaves it fixed: $b = 0$, it lives on the real axis',
      },
      {
        id: 'imag', condition: '$\\bar{z} = -z$',
        count: { n: 'i' },
        headline: 'Pure imaginary',
        desc: 'conjugation negates it: $a = 0$, it lives on the imaginary axis; see [pure imaginary numbers](!/complex-numbers/imaginary-numbers)',
      },
      {
        id: 'neither', condition: 'neither',
        count: { n: '·' },
        headline: 'Off both axes',
        desc: 'nonzero real and imaginary parts: the interior of the complex plane',
      },
    ],
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'combining-the-two-terms', name: `Combining the two terms`, errorAt: 0,
        what: `The real term and the imaginary term of $a + bi$ are added together as if they were like terms, so a number such as $3 + 2i$ is turned into a single term.`,
        wrong: [`$3 + 2i = (3 + 2)i = 5i$.`],
        right: [`$3$ is a real number and $2i$ is a real multiple of $i$, so they cannot merge, just as $3 + 2x$ does not become $5x$. The number $3 + 2i$ is already in standard form, with $Re(z) = 3$ and $Im(z) = 2$. The number $5i$ has $Re = 0$ and $Im = 5$.`],
        why: `In ordinary arithmetic every sum of two numbers ends in a single number, so a sum that stays as two terms looks unfinished.`,
        check: `Plot both. $3 + 2i$ is the point $(3, 2)$ and $5i$ is the point $(0, 5)$, two different points and so two different numbers.` },
      { id: 'keeping-the-i-in-the-imaginary-part', name: `Keeping the i in the imaginary part`, errorAt: 0,
        what: `The imaginary part of $z = a + bi$ is reported as the whole term $bi$ instead of the coefficient $b$.`,
        wrong: [`$Im(7 + 4i) = 4i$.`],
        right: [`$Im(z)$ is the real number that multiplies $i$. In $7 + 4i$ that number is $4$, so $Im(7 + 4i) = 4$, and together with $Re(7 + 4i) = 7$ it gives the point $(7, 4)$.`],
        why: `The name "imaginary part" suggests that the answer itself should be imaginary.`,
        check: `$Re$ and $Im$ are functions from $\\mathbb{C}$ to $\\mathbb{R}$, so a correct answer never contains $i$. Rebuilding $z = Re(z) + Im(z) \\cdot i$ must also give back $z$: $7 + 4 \\cdot i = 7 + 4i$, while $7 + (4i) \\cdot i = 7 - 4 = 3$ does not.` },
      { id: 'dropping-the-minus-sign', name: `Dropping the minus sign`, errorAt: 0,
        what: `When the imaginary term is subtracted, as in $5 - 3i$, the sign is left behind and only the number after it is reported as the imaginary part.`,
        wrong: [`$5 - 3i$ has imaginary part $3$.`],
        right: [`In strict standard form $5 - 3i = 5 + (-3)i$, so $Re(z) = 5$ and $Im(z) = -3$.`],
        why: `The minus looks like the operation between the two terms rather than part of the coefficient of $i$.`,
        check: `Plot the point. $Im(z) = -3$ puts $5 - 3i$ three units below the real axis, at $(5, -3)$. An imaginary part of $3$ would put it at $(5, 3)$, which is the conjugate $5 + 3i$.` },
      { id: 'matching-parts-before-collecting', name: `Matching parts before collecting`, errorAt: 0,
        what: `In an equation with the unknown $z = x + yi$, the parts are compared before each side has been written as one real part plus one imaginary part, so an extra real or imaginary term is left out of the comparison.`,
        wrong: [`$x + yi + 3i = 4 + 7i$, so $x = 4$ and $y = 7$.`],
        right: [`Collect the left side first, $x + (y + 3)i = 4 + 7i$. The real parts give $x = 4$ and the imaginary parts give $y + 3 = 7$, so $y = 4$.`],
        why: `$x$ and $y$ look like the real and imaginary parts of the left side, but they are only the parts of $z$, not of the whole expression.`,
        check: `Substitute back. $4 + 4i + 3i = 4 + 7i$ is correct, while $x = 4$ and $y = 7$ give $4 + 7i + 3i = 4 + 10i$.` },
      { id: 'negating-both-parts', name: `Negating both parts`, errorAt: 0,
        what: `The conjugate is formed by changing the sign of every term, the real part included.`,
        wrong: [`$\\overline{-2 + 5i} = 2 - 5i$.`],
        right: [`The conjugate keeps the real part and changes only the sign of the imaginary part, so $\\overline{-2 + 5i} = -2 - 5i$. The number $2 - 5i$ is $-z$, the negative of $z$.`],
        why: `The rule "change the sign" is remembered without the words "of the imaginary part", and changing every sign is what negation does.`,
        check: `The real part must not change, $Re(\\bar{z}) = Re(z)$. On the plane, $\\bar{z}$ is the mirror image across the real axis, from $(-2, 5)$ to $(-2, -5)$, while $2 - 5i$ at $(2, -5)$ is the reflection through the origin.` },
      { id: 'subtracting-the-second-square', name: `Subtracting the second square`, errorAt: 0,
        what: `In the product $z \\cdot \\bar{z} = (a + bi)(a - bi)$, the pattern $(x + y)(x - y) = x^2 - y^2$ is applied, but the square of $bi$ is taken to be $b^2$.`,
        wrong: [`$(3 + 2i)(3 - 2i) = 3^2 - 2^2 = 9 - 4 = 5$.`],
        right: [`$(3 + 2i)(3 - 2i) = 3^2 - (2i)^2 = 9 - 4i^2 = 9 + 4 = 13$. In general $z \\cdot \\bar{z} = a^2 - b^2 i^2 = a^2 + b^2$.`],
        why: `The difference of squares is familiar from real algebra, and the $i$ inside the second term is lost when that term is squared.`,
        check: `$z \\cdot \\bar{z}$ must equal $|z|^2$, which is never negative. Here $|3 + 2i| = \\sqrt{13}$, so the product must be $13$. For $z = 1 + 2i$ the wrong rule even gives $1 - 4 = -3$, while the true product is $1 + 4 = 5$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'form', name: 'Standard form', sub: 'How a complex number is written, read and compared.', pairs: [
        [{ formula: '$z = a + bi$', text: 'Every complex number has a real part $a$ and an imaginary part $b$, both real numbers, as [the standard form](!#1) sets out.' },
         { formula: '$\\operatorname{Re}(z) = a, \\qquad \\operatorname{Im}(z) = b$', text: 'The two parts read off the standard form; the imaginary part is the real number $b$, not $bi$, as [the imaginary part](!#22) stresses.' }],
        [{ formula: '$a + bi = c + di \\iff a = c \\;\\text{ and }\\; b = d$', text: 'Two complex numbers are equal only when both parts match, which turns one complex equation into two real ones ([equality of complex numbers](!#3)).' }, ''],
      ] },
      { id: 'conjugate', name: 'The conjugate', sub: 'The mirror image across the real axis and its rules.', pairs: [
        [{ formula: '$\\bar{z} = a - bi$', text: 'The conjugate keeps the real part and changes the sign of the imaginary part, from [the complex conjugate](!#4).' },
         { formula: '$\\overline{\\bar{z}} = z$', text: 'Conjugating twice gives the number back, as [properties of the conjugate](!#5) shows.' }],
        [{ formula: '$\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$', text: 'The conjugate of a sum is the sum of the conjugates, and the same holds for differences ([properties of the conjugate](!#5)).' },
         { formula: '$\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$', text: 'The conjugate of a product is the product of the conjugates, from [properties of the conjugate](!#5).' }],
        [{ formula: '$\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$', text: 'Quotients follow the same rule when $z_2 \\neq 0$, as [properties of the conjugate](!#5) shows.' },
         { formula: '$\\overline{z^n} = (\\bar{z})^n$', text: 'So do powers, for any integer $n$, from [properties of the conjugate](!#5).' }],
      ] },
      { id: 'tests', name: 'Tests', sub: 'Telling real and pure imaginary numbers apart with the conjugate.', pairs: [
        [{ formula: '$z = \\bar{z}$', text: 'Holds exactly when $z$ is real, as [classification theorems](!#6) proves.' },
         { formula: '$\\bar{z} = -z$', text: 'Holds exactly when $z$ is pure imaginary, from [classification theorems](!#6).' }],
      ] },
      { id: 'identities', name: 'Identities', sub: 'What a number and its conjugate give together.', pairs: [
        [{ formula: '$\\displaystyle \\operatorname{Re}(z) = \\frac{z + \\bar{z}}{2}$', text: 'The sum of a number and its conjugate is $2a$, so halving it gives the real part ([the real part](!#21)).' },
         { formula: '$\\displaystyle \\operatorname{Im}(z) = \\frac{z - \\bar{z}}{2i}$', text: 'The difference is $2bi$, so dividing by $2i$, not by $2$, gives the imaginary part ([the imaginary part](!#22)).' }],
        [{ formula: '$z \\cdot \\bar{z} = a^2 + b^2 = |z|^2$', text: 'The product is always real and never negative; it is the squared modulus and the step that makes division work ([useful identities with conjugates](!#7)).' }, ''],
      ] },
    ],
  };

  return {
  props:{
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    conjugateClassCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj1Table,
    obj2Table,
    obj3Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Algebraic Form: Standard Form a + bi | Learn Math Class",
      description: "Master the algebraic form z = a + bi of complex numbers. Learn about real and imaginary parts, Re(z) and Im(z) notation, equality conditions, and how conjugate identities classify numbers.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/algebraic-form",
      name: "Algebraic Form of Complex Numbers"
    },
  }
}
   }


const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function AlgebraicFormPage({ pageTheorems, formulaSummaryData, pitfallData,conjugateClassCases, 
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  obj2Table,
  obj3Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Whenever you work out an expression with i in it, you already tidy the answer the same way.`,
        content: [
          `Expanding $(1 + i)^2$ gives $1 + 2i + i^2$. Nobody leaves it like that: $i^2$ is replaced by $-1$, the plain numbers are collected, and what remains is $2i$. The answer ends as a plain number plus some number of $i$'s.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Numbers that look quite different all tidy into that one shape.`,
        content: [
          `A subtraction, a sum written backwards, a lone multiple of $i$, an ordinary real number, $i^2$, and a square — each can be rewritten as one real piece plus a real number times $i$.`,
          ciTable('shapesTable'),
        ],
      },
      {
        id: 'shared',
        lead: `What they share: two real numbers, one standing alone and one multiplying i.`,
        content: [
          `The structure mirrors a binomial with two distinct terms. The first term $a$ stands alone as an ordinary real number. The second term $bi$ combines a real coefficient $b$ with the imaginary unit. Addition joins them into a single mathematical object. The number $3 + 2i$ contains real term $3$ and imaginary term $2i$. The number $-1 + 7i$ has real term $-1$ and imaginary term $7i$. Even $4 - 5i$ fits this pattern when read as $4 + (-5)i$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A complex number written as $a + bi$, with $a$ and $b$ real, is in [algebraic form](!/complex-numbers/definitions#algebraic_form), also called standard form. The number $a$ is its [real part](!/complex-numbers/definitions#real_part) and $b$ is its [imaginary part](!/complex-numbers/definitions#imaginary_part).`,
        formula: [
          `Every complex number can be written in a single canonical format:`,
          `@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
          `Here $a$ and $b$ are real numbers and $i$ is the [imaginary unit](!/complex-numbers/imaginary-numbers) satisfying $i^2 = -1$. This representation, called the standard form or algebraic form, provides a uniform way to express any element of $\\mathbb{C}$.`,
        ],
        footer: `So $4 - 5i$ has real part $4$ and imaginary part $-5$.`,
      },
      {
        id: 'kind',
        lead: `Algebraic form is a way of writing a complex number: one expression that carries two real numbers.`,
        content: [
          `The real number $a$ is called the real part of $z$. The real number $b$ — not $bi$, just $b$ — is called the imaginary part. This terminology causes confusion at first, since the "imaginary part" is itself a real number. The name indicates which component of $z$ the value describes, not the nature of $b$ as a quantity.`,
          `@academic[pitfall,aside:true,width:35%:Combining the two terms
Writing $3 + 2i$ as $5i$ adds a real number to an imaginary one and gives the point $(0, 5)$ instead of $(3, 2)$. The two terms never merge: $3 + 2i$ is already in standard form, with real part $3$ and imaginary part $2$.
[Read more](!#pitfall-combining-the-two-terms)]@`,
          `The imaginary unit $i$ serves a structural role: it separates and distinguishes the two components. Without $i$, we could not tell where the real part ends and the imaginary part begins. The expression $a + bi$ packages two independent real values into one object, with $i$ acting as the marker that identifies which piece is which. This packaging allows complex numbers to encode two-dimensional information — a feature that becomes central when we explore the [geometric representation](!/complex-numbers/geometric-representation).`,
          `Special cases deserve mention. When $b = 0$, the imaginary term vanishes and $z = a + 0i = a$ reduces to a pure real number. When $a = 0$, the real term vanishes and $z = 0 + bi = bi$ becomes a [pure imaginary number](!/complex-numbers/imaginary-numbers). When both $a = 0$ and $b = 0$, we obtain $z = 0$, the complex number zero. Every real number and every pure imaginary number fits within the algebraic form as a special case — the complex numbers contain all previous number systems as subsets.`,
          <DiagramFrame
            key={'feature-matrix-algebraic-form-summary-complete-standard-matrix-2'}
            id="algebraic-form-summary-complete-standard-matrix-2"
            title="Summary: Complete Standard-Form Reference Across Categories"
            source="/complex-numbers/algebraic-form"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'caveat',
        lead: `What the name buys: once every number is in this form, questions about them become questions about two real numbers.`,
        content: `Two complex numbers are equal exactly when their real parts match and their imaginary parts match, and sums and conjugates are worked out part by part. None of that has to be re-argued for each new expression: tidy it into $a + bi$ first, then read off $a$ and $b$. The section on [equality of complex numbers](!/complex-numbers/algebraic-form#3) is the first use.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$, the real and imaginary parts in detail, equality, the conjugate and its properties, and identities with conjugates.`,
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
            current={'/complex-numbers/algebraic-form'}
          />,
          <DiagramFrame
            key={'feature-matrix-algebraic-form-real-imaginary-part-matrix'}
            id="algebraic-form-real-imaginary-part-matrix"
            title="Real and Imaginary Part Notation"
            source="/complex-numbers/algebraic-form"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'21',
        title:sectionsContent.obj21.title,
        link:sectionsContent.obj21.link,
        content:[
          sectionsContent.obj21.content,
                  <div key={'unit-realPart'} dangerouslySetInnerHTML={{ __html: demoUnits.realPart }} />,
          `The imaginary part, treated next, is the other coordinate and just as real a number.`,
        ]
    },
    {
        id:'22',
        title:sectionsContent.obj22.title,
        link:sectionsContent.obj22.link,
        content:[
          sectionsContent.obj22.content,
          <div key={'unit-imagPartNeg'} dangerouslySetInnerHTML={{ __html: demoUnits.imagPartNeg }} />,
          `Re(z) = 3 is read off the horizontal axis the same way: the pair (Re z, Im z) is the point's address in the plane.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-algebraic-form-equality-complex-numbers-matrix'}
            id="algebraic-form-equality-complex-numbers-matrix"
            title="Equality of Complex Numbers"
            source="/complex-numbers/algebraic-form"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Every complex equation is two real equations in disguise: one for the real parts, one for the imaginary parts.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-conj'} dangerouslySetInnerHTML={{ __html: demoUnits.conj }} />,
          `Conjugation is a reflection, which is why applying it twice returns the original number.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-conjugate-properties'} id="conjugate-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            id="conjugate-classification-cases"
            title="Classifying z with its conjugate"
            source="/complex-numbers/algebraic-form"
          >
            <CaseSplit data={conjugateClassCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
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
            key={'feature-matrix-algebraic-form-summary-complete-standard-matrix'}
            id="algebraic-form-summary-complete-standard-matrix"
            title="Summary: Complete Standard-Form Reference Across Categories"
            source="/complex-numbers/algebraic-form"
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
            id="algebraic-form-formula-summary"
            title="Standard form formulas"
            source="/complex-numbers/algebraic-form"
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
            id="algebraic-form-pitfalls"
            title="Common pitfalls with the algebraic form"
            source="/complex-numbers/algebraic-form"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Algebraic Form</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/algebraic-form" />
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