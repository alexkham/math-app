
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
// const keyWords = [
//   "complex conjugate",
//   "conjugate of complex number",
//   "z bar notation",
//   "complex conjugate definition",
//   "conjugate properties",
//   "z times z bar",
//   "conjugate pairs",
//   "reflection real axis",
//   "divide complex numbers conjugate",
//   "conjugate modulus",
//   "z* notation",
//   "real part conjugate",
//   "imaginary part conjugate",
//   "conjugate polynomial roots",
//   "complex number division"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — aggregation: z → z̄ examples across categories
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">z</th>
//       <th style="${tableHeaders.aggregation}">Category</th>
//       <th style="${tableHeaders.aggregation}">z̄</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex (Q1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">imaginary part flips sign</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 − 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex (Q3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative imaginary becomes positive</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged — z̄ = z for every real z</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−7i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = −z for every pure imaginary z</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero (both real and pure imag.)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the unique fixed point of every reflection</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(1⁄2) + (√3⁄2)i</td>
//       <td style="padding: 12px 15px; color: #34495e;">on the unit circle (|z| = 1)</td>
//       <td style="padding: 12px 15px; color: #34495e;">(1⁄2) − (√3⁄2)i</td>
//       <td style="padding: 12px 15px; color: #34495e;">here z̄ also equals z⁻¹</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — aggregation: distributive properties of conjugation
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">In words</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Involution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z̄</span> = z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugating twice returns the original</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additivity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ + z₂</span> = z̄₁ + z̄₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a sum = sum of conjugates</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ − z₂</span> = z̄₁ − z̄₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a difference = difference of conjugates</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplicativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ · z₂</span> = z̄₁ · z̄₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a product = product of conjugates</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ ⁄ z₂</span> = z̄₁ ⁄ z̄₂&nbsp;&nbsp;<span style="font-size: 13px;">(z₂ ≠ 0)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a quotient = quotient of conjugates</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Powers</td>
//       <td style="padding: 12px 15px; color: #34495e;"><span style="text-decoration: overline;">zⁿ</span> = (z̄)ⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(integer n)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">conjugate of a power = power of the conjugate</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — comparison: classification tests (real vs pure imaginary)
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Category of z</th>
//       <th style="${tableHeaders.comparison}">Algebraic test</th>
//       <th style="${tableHeaders.comparison}">Geometric meaning</th>
//       <th style="${tableHeaders.comparison}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real (b = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lies on the real axis — the mirror itself, fixed by reflection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = 5: z̄ = 5 = z&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Pure imaginary (a = 0)</td>
//       <td style="padding: 12px 15px; color: #34495e;">z̄ = −z</td>
//       <td style="padding: 12px 15px; color: #34495e;">lies on the imaginary axis — reflection sends to opposite point through origin</td>
//       <td style="padding: 12px 15px; color: #34495e;">z = 4i: z̄ = −4i = −z&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — summary capstone: what z̄ reveals about z
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Expression involving z̄</th>
//       <th style="${tableHeaders.summary}">Result</th>
//       <th style="${tableHeaders.summary}">Always…</th>
//       <th style="${tableHeaders.summary}">What it gives you</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 · Re(z) = 2a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolates the real part of z</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i · Im(z) = 2bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolates the imaginary part of z</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z · z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|² = a² + b²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real and non-negative</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the squared modulus; underpins division</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|z̄|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equal to |z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">confirms that reflection preserves distance from origin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">condition for…</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">true iff z is real</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classification test for membership in ℝ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = −z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">condition for…</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">true iff z is pure imaginary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classification test for membership in iℝ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z̄ = z⁻¹</td>
//       <td style="padding: 12px 15px; color: #34495e;">condition for…</td>
//       <td style="padding: 12px 15px; color: #34495e;">true iff |z| = 1</td>
//       <td style="padding: 12px 15px; color: #34495e;">classification test for points on the unit circle</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj9 added) ----------

// //     const sectionsContent={
// // obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
// // - [Modulus](!/complex-numbers/definitions#modulus) — satisfies $|z|^2 = z \\cdot \\overline{z}$
// // - [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — computed using the conjugate
// // - [Complex Plane](!/complex-numbers/definitions#complex_plane) — conjugation reflects across the real axis`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
// //   link: '',
// // },

// //     obj1: {
// //   title: `Definition of the Conjugate`,
// //   before: ``,
// //   content: `For any complex number $z = a + bi$, the conjugate is defined as:

// // $$\\bar{z} = a - bi$$

// // The operation preserves the real part $a$ exactly while reversing the sign of the imaginary part. Where the original number has $+bi$, the conjugate has $-bi$. Where the original has $-bi$, the conjugate has $+bi$. Only the vertical component changes; the horizontal component remains untouched.

// // Concrete examples illustrate the pattern. The conjugate of $3 + 2i$ is $3 - 2i$. The conjugate of $-1 - 4i$ is $-1 + 4i$ — the negative imaginary part becomes positive. The conjugate of $5$ (a real number, written as $5 + 0i$) is simply $5$ — with no imaginary part to flip, nothing changes. The conjugate of $7i$ (pure imaginary, written as $0 + 7i$) is $-7i$ — the entire number negates because the real part contributes nothing.

// // Two notations appear in mathematical literature. The overline $\\bar{z}$ dominates pure mathematics and most textbooks. The asterisk $z^*$ appears frequently in physics and engineering, particularly in quantum mechanics and signal processing. Both symbols denote the identical operation. This text uses the overline convention, but readers should recognize both forms as equivalent.

// // The conjugate is not the same as negation. The negative of $3 + 2i$ is $-3 - 2i$, changing both signs. The conjugate $3 - 2i$ changes only the imaginary sign. Confusing these operations leads to errors, particularly when manipulating equations involving both.`,
// //   after: ``,
// //   link: '',
// // },

// //   obj2: {
// //   title: `Geometric Interpretation`,
// //   before: ``,
// //   content: `The [complex plane](!/complex-numbers/geometric-representation) transforms the conjugate from an algebraic rule into a visible action. If $z = a + bi$ corresponds to the point $(a, b)$, then $\\bar{z} = a - bi$ corresponds to $(a, -b)$. The horizontal coordinate stays fixed while the vertical coordinate negates. This is reflection across the real axis.

// // Picture the real axis as a horizontal mirror. Every point above the axis has a mirror image below; every point below has an image above. The conjugate operation sends each complex number to its reflection. The point $2 + 3i$ at coordinates $(2, 3)$ reflects to $2 - 3i$ at $(2, -3)$. The point $-1 - 4i$ at $(-1, -4)$ reflects to $-1 + 4i$ at $(-1, 4)$.

// // Points lying directly on the mirror remain stationary. These are precisely the real numbers — they have no vertical displacement to reverse, so conjugation leaves them unchanged. The number $5$ sits at $(5, 0)$ on the real axis, and its reflection lands at the same spot. This geometric fact corresponds to the algebraic observation that $\\bar{a} = a$ for any real $a$.

// // Points on the imaginary axis exhibit different behavior. They lie perpendicular to the mirror, equidistant above and below the real axis. Reflection sends each to the opposite side of the origin. The number $4i$ at $(0, 4)$ reflects to $-4i$ at $(0, -4)$. For pure imaginary numbers, conjugation equals negation: $\\bar{z} = -z$.

// // The reflection interpretation explains why conjugating twice returns the original number. Reflect a point across a line, then reflect again across the same line — the point returns home. Two mirror operations cancel completely, regardless of where the point started.`,
// //   after: ``,
// //   link: '',
// // },

  

// //     obj3: {
// //   title: `Fundamental Properties`,
// //   before: ``,
// //   content: `The conjugate operation interacts predictably with arithmetic. Five properties govern how conjugation passes through sums, products, and powers, enabling simplification of complicated expressions.

// // The involution property states that conjugating twice recovers the original: $\\overline{\\bar{z}} = z$. Apply the definition twice: if $z = a + bi$, then $\\bar{z} = a - bi$, and $\\overline{\\bar{z}} = a - (-b)i = a + bi = z$. The double sign flip restores the original imaginary part. Geometrically, reflecting twice across the same axis brings every point back to its starting position.

// // Additivity allows conjugation to distribute over sums: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. Proof: let $z_1 = a + bi$ and $z_2 = c + di$. Then $z_1 + z_2 = (a + c) + (b + d)i$, so $\\overline{z_1 + z_2} = (a + c) - (b + d)i = (a - bi) + (c - di) = \\bar{z_1} + \\bar{z_2}$. The same property extends to subtraction: $\\overline{z_1 - z_2} = \\bar{z_1} - \\bar{z_2}$.

// // Multiplicativity states that conjugation distributes over products: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Verification requires expanding both sides and comparing — the algebra confirms equality. This property proves invaluable when simplifying products or verifying identities.

// // Division follows the same pattern: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$ for $z_2 \\neq 0$. Conjugation passes through quotients just as it passes through products.

// // Powers inherit the multiplicative property: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$. Repeated application of the product rule establishes this for positive integers, and the quotient rule extends it to negative integers. Conjugating a power equals powering the conjugate.`,
// //   after: ``,
// //   link: '',
// // },
   

// //     obj4: {
// //   title: `Conjugate and Modulus`,
// //   before: ``,
// //   content: `A fundamental identity connects the conjugate to the [modulus](!/complex-numbers/absolute-value):

// // $$z \\cdot \\bar{z} = |z|^2$$

// // The product of any complex number with its conjugate yields the square of its modulus — a real, non-negative value. This relationship lies at the heart of complex arithmetic.

// // The proof follows from direct expansion. Let $z = a + bi$, so $\\bar{z} = a - bi$. The product becomes:

// // $$z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - abi + abi - b^2i^2 = a^2 - b^2(-1) = a^2 + b^2$$

// // The middle terms cancel, and $i^2 = -1$ converts the final term to positive. The result $a^2 + b^2$ matches the definition $|z|^2 = a^2 + b^2$ exactly.

// // This identity explains why $z \\cdot \\bar{z}$ always produces a real number. The imaginary parts eliminate each other through the cancellation of $-abi$ and $+abi$. No matter how complicated $z$ appears, multiplying by its conjugate guarantees a real outcome.

// // A related fact: conjugation preserves modulus. The numbers $z$ and $\\bar{z}$ lie at equal distances from the origin, as reflection across a line through the origin does not change radial distance. Algebraically, $|\\bar{z}| = |a - bi| = \\sqrt{a^2 + (-b)^2} = \\sqrt{a^2 + b^2} = |z|$. The identity $|\\bar{z}| = |z|$ holds universally.

// // Taking square roots of $z \\cdot \\bar{z} = |z|^2$ gives $|z| = \\sqrt{z \\cdot \\bar{z}}$, an alternative formula for modulus that sometimes proves more convenient than $\\sqrt{a^2 + b^2}$.`,
// //   after: ``,
// //   link: '',
// // },
   

// //     obj5: {
// //   title: `Classification Theorems`,
// //   before: ``,
// //   content: `The conjugate provides algebraic tests for determining whether a complex number belongs to special subcategories. Two classification theorems identify real numbers and [pure imaginary numbers](!/complex-numbers/imaginary-numbers) through their relationship with their conjugates.

// // The first theorem: a complex number $z$ is real if and only if $z = \\bar{z}$.

// // For the forward direction, suppose $z$ is real, meaning $z = a + 0i = a$ for some $a \\in \\mathbb{R}$. Then $\\bar{z} = a - 0i = a = z$. The conjugate equals the original.

// // For the reverse direction, suppose $z = \\bar{z}$. Writing $z = a + bi$, the equation becomes $a + bi = a - bi$. Comparing imaginary parts: $b = -b$, which forces $2b = 0$ and thus $b = 0$. With zero imaginary part, $z = a$ is real.

// // Geometrically, real numbers sit on the real axis — the mirror line for conjugation. Points on a mirror remain fixed under reflection, so $z = \\bar{z}$ characterizes exactly those points.

// // The second theorem: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$.

// // Forward: if $z = bi$ for real $b$, then $\\bar{z} = -bi = -(bi) = -z$.

// // Reverse: if $\\bar{z} = -z$, then $a - bi = -a - bi$. Comparing real parts: $a = -a$, so $2a = 0$ and $a = 0$. The number has no real part and is pure imaginary.

// // Geometrically, pure imaginaries sit on the imaginary axis, perpendicular to the mirror. Reflection through the real axis sends each such point to its opposite through the origin, making $\\bar{z} = -z$.`,
// //   after: ``,
// //   link: '',
// // },

 

// //     obj6: {
// //   title: `Useful Identities`,
// //   before: ``,
// //   content: `Three identities involving $z$ and $\\bar{z}$ appear constantly in calculations. Each extracts specific information from a complex number or produces a value with guaranteed properties.

// // The sum of a number and its conjugate isolates the real part:

// // $$z + \\bar{z} = (a + bi) + (a - bi) = 2a$$

// // The imaginary terms cancel, leaving twice the real part. Rearranging provides a formula: $Re(z) = \\frac{z + \\bar{z}}{2}$. This identity guarantees that $z + \\bar{z}$ is always real, regardless of the original number. Encountering this sum in any calculation signals that the result lies on the real axis.

// // The difference between a number and its conjugate isolates the imaginary part:

// // $$z - \\bar{z} = (a + bi) - (a - bi) = 2bi$$

// // The real terms cancel, leaving twice the imaginary term. Rearranging: $Im(z) = \\frac{z - \\bar{z}}{2i}$. This identity guarantees that $z - \\bar{z}$ is always pure imaginary. The result necessarily sits on the vertical axis.

// // The product of a number and its conjugate yields the squared modulus:

// // $$z \\cdot \\bar{z} = a^2 + b^2 = |z|^2$$

// // This result is always real and always non-negative. It equals zero only when $z = 0$. The identity underlies division, modulus computation, and countless proofs.

// // These three identities — sum, difference, and product with the conjugate — form a toolkit for manipulating complex expressions. Recognizing when they apply often transforms an intimidating calculation into straightforward algebra.`,
// //   after: ``,
// //   link: '',
// // },

   
// //     obj7: {
// //   title: `Applications to Division`,
// //   before: ``,
// //   content: `Division of complex numbers requires expressing the quotient in standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. A complex denominator violates this requirement — the conjugate provides the remedy.

// // Consider the division $\\frac{w}{z}$ where both $w$ and $z$ are complex. The denominator $z = c + di$ contains an imaginary part, preventing direct interpretation as a number in standard form. The strategy: multiply both numerator and denominator by $\\bar{z}$, the conjugate of the denominator.

// // $$\\frac{w}{z} = \\frac{w}{z} \\cdot \\frac{\\bar{z}}{\\bar{z}} = \\frac{w \\cdot \\bar{z}}{z \\cdot \\bar{z}} = \\frac{w \\cdot \\bar{z}}{|z|^2}$$

// // The denominator becomes $z \\cdot \\bar{z} = |z|^2$, a real number. The numerator $w \\cdot \\bar{z}$ is some complex number that can be computed by standard multiplication. Dividing a complex number by a real number simply scales both components, yielding standard form.

// // A complete example: compute $\\frac{3 + 2i}{1 - 4i}$.

// // The denominator is $1 - 4i$, so its conjugate is $1 + 4i$. Multiply numerator and denominator:

// // $$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$

// // The denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

// // The numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

// // The quotient: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

// // Without the conjugate, no systematic method converts complex quotients to standard form. The identity $z \\cdot \\bar{z} = |z|^2$ makes the technique work — it guarantees the denominator becomes real.`,
// //   after: ``,
// //   link: '',
// // },


  

// //     obj8: {
// //   title: `Conjugate Pairs in Polynomials`,
// //   before: ``,
// //   content: `Polynomials with real coefficients exhibit remarkable structure in their complex roots: non-real roots always appear in conjugate pairs. If $z_0$ solves the equation, so does $\\bar{z_0}$.

// // The theorem states: let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$ be a polynomial with all coefficients $a_k$ real. If $p(z_0) = 0$ for some complex number $z_0$, then $p(\\bar{z_0}) = 0$ as well.

// // The proof exploits how conjugation interacts with polynomial evaluation. Since conjugation distributes over sums and products, and since conjugating a real number leaves it unchanged:

// // $$\\overline{p(z_0)} = \\overline{a_nz_0^n + \\cdots + a_0} = a_n\\overline{z_0^n} + \\cdots + a_0 = a_n(\\bar{z_0})^n + \\cdots + a_0 = p(\\bar{z_0})$$

// // The key step uses $\\overline{a_k} = a_k$ because each coefficient is real. If $p(z_0) = 0$, then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$.

// // Consequences flow immediately. A real quadratic with no real roots must have two complex conjugate roots — if $2 + 3i$ solves it, so does $2 - 3i$. A real cubic always has at least one real root, since complex roots pair off and an odd number of roots cannot all be paired. A real polynomial of degree 4 might have four real roots, two real and two complex conjugates, or two pairs of complex conjugates — but never three real and one complex.

// // Conjugate pairs multiply to give real quadratic factors. If $z_0 = a + bi$ is a root, then $(z - z_0)(z - \\bar{z_0}) = z^2 - 2az + (a^2 + b^2)$, a quadratic with real coefficients. This factorization explains why every real polynomial factors completely into real linear and real quadratic terms — the [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) guarantees complex roots exist, and conjugate pairing ensures they combine into real factors.`,
// //   after: ``,
// //   link: '',
// // },
// //     obj9:{
// //       title:`Summary: What z̄ Tells You About z`,
// //       content:`The conjugate is most useful not for its own sake but for what it reveals when combined with z itself. The table below collects the identities and tests in which z̄ extracts a specific quantity from z, signals a real or non-negative result, or characterizes z as belonging to a special subset (the real axis, the imaginary axis, or the unit circle).`,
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

// // formulas-optimized: v1 | 2026-06-11 | 8 callouts (obj1, obj3 ×5, obj5 ×2)
// const sectionsContent={
// obj0: {
//   title: `Key Terms`,
//   content: `
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
// - [Modulus](!/complex-numbers/definitions#modulus) — satisfies $|z|^2 = z \\cdot \\overline{z}$
// - [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — computed using the conjugate
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — conjugation reflects across the real axis`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Definition of the Conjugate`,
//   before: ``,
//   content: `For any complex number $z = a + bi$, the conjugate is defined as:

// @academic[formula_callout:Complex Conjugate
// $$\\overline{z} = a - bi \\quad \\text{for} \\;\\; z = a + bi$$
// /complex-numbers/formulas#complex_conjugate]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The operation preserves the real part $a$ exactly while reversing the sign of the imaginary part. Where the original number has $+bi$, the conjugate has $-bi$. Where the original has $-bi$, the conjugate has $+bi$. Only the vertical component changes; the horizontal component remains untouched.

// Concrete examples illustrate the pattern. The conjugate of $3 + 2i$ is $3 - 2i$. The conjugate of $-1 - 4i$ is $-1 + 4i$ — the negative imaginary part becomes positive. The conjugate of $5$ (a real number, written as $5 + 0i$) is simply $5$ — with no imaginary part to flip, nothing changes. The conjugate of $7i$ (pure imaginary, written as $0 + 7i$) is $-7i$ — the entire number negates because the real part contributes nothing.

// Two notations appear in mathematical literature. The overline $\\bar{z}$ dominates pure mathematics and most textbooks. The asterisk $z^*$ appears frequently in physics and engineering, particularly in quantum mechanics and signal processing. Both symbols denote the identical operation. This text uses the overline convention, but readers should recognize both forms as equivalent — both are listed among the [complex number symbols](!/math-symbols/complex-numbers).

// The conjugate is not the same as negation. The negative of $3 + 2i$ is $-3 - 2i$, changing both signs. The conjugate $3 - 2i$ changes only the imaginary sign. Confusing these operations leads to errors, particularly when manipulating equations involving both.`,
//   after: ``,
//   link: '',
// },

// notation: {
//   title: `Conjugate Notation`,
//   lead: `Four inherited strips across this section promised the bar would be explained somewhere — this is the somewhere. The bar itself, the bar as a scope mark, and the star the physicists use instead.`,
//   inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation), $Re/Im$ from the [algebraic form](!/complex-numbers/algebraic-form#2); the modulus $|z|$ of **Conjugate and Modulus** below is owned by the [absolute value page](!/complex-numbers/absolute-value).`,
//   entries: [
//     {
//       id: 'z-bar',
//       tex: `$\\bar{z}$`,
//       read: `z bar — the conjugate of z`,
//       means: `A bar over a number flips the sign of its imaginary part: $\\bar{z} = a - bi$ for $z = a + bi$ — **Definition of the Conjugate** above. One stroke, one reflection; nothing else about the number changes.`,
//       cases: `Real numbers pass through unchanged — $\\bar{a} = a$; pure imaginaries negate — $\\bar{z} = -z$; applied twice, the bar erases itself: $\\overline{\\bar{z}} = z$.`,
//       confusedWith: `Negation. $-z$ flips both signs, $\\bar{z}$ only the imaginary one: $-(3+2i) = -3-2i$ while $\\overline{3+2i} = 3-2i$ — equations mixing both marks punish the mix-up.`,
//       sameGlyphElsewhere: `Bars over letters are a crowded namespace: the sample mean $\\bar{x}$ of statistics and the set complement $\\bar{A}$ of [set theory](!/set-theory/basics) — unrelated jobs sharing the stroke.`,
//     },
//     {
//       id: 'bar-scope',
//       tex: `$\\overline{z_1 + z_2}$`,
//       read: `the conjugate of z-one plus z-two`,
//       means: `The bar stretches over whatever it conjugates — a scope mark as much as an operator. LaTeX splits the two jobs: @[\\bar]@ for the short accent on one letter, @[\\overline]@ for the stretching version; the [LaTeX reference](!/latex) lists both.`,
//       cases: `Distribution is a theorem, not a reading rule: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$ and $\\overline{z_1 z_2} = \\bar{z_1}\\,\\bar{z_2}$ hold because **Fundamental Properties** below proves them — the notation alone promises nothing.`,
//       confusedWith: `Bar width read carelessly. $\\bar{z_1}\\,z_2$ and $\\overline{z_1 z_2}$ are different numbers — how far the bar reaches decides what gets conjugated, the same way a radical's vinculum decides what sits under the root.`,
//     },
//     {
//       id: 'z-star',
//       tex: `$z^*$`,
//       read: `z star`,
//       means: `The physics spelling of the same operation: $z^* = \\bar{z}$, dominant in quantum mechanics and signal processing — this site keeps the bar, but both run through the literature, as **Definition of the Conjugate** above notes.`,
//       cases: `The star scales where the bar cannot: in linear algebra it climbs to matrices as the conjugate transpose $A^*$, joining the [superscript-corner family](!/linear-algebra/matrix/operations#notation) of $A^T$ and kin.`,
//       confusedWith: `Multiplication. In programming and calculator syntax $*$ **is** the times sign, and $z^*$ reads dangerously like an unfinished product — the superscript position carries the meaning.`,
//       sameGlyphElsewhere: `The starred sample points $x_i^*$ of [Riemann sums](!/calculus/integrals/definite#2) — a "chosen element" decoration, no conjugation anywhere; that page's notation section points back here for exactly this reason.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },

//   obj2: {
//   title: `Geometric Interpretation`,
//   before: ``,
//   content: `The [complex plane](!/complex-numbers/geometric-representation) transforms the conjugate from an algebraic rule into a visible action. If $z = a + bi$ corresponds to the point $(a, b)$, then $\\bar{z} = a - bi$ corresponds to $(a, -b)$. The horizontal coordinate stays fixed while the vertical coordinate negates. This is reflection across the real axis.

// Picture the real axis as a horizontal mirror. Every point above the axis has a mirror image below; every point below has an image above. The conjugate operation sends each complex number to its reflection. The point $2 + 3i$ at coordinates $(2, 3)$ reflects to $2 - 3i$ at $(2, -3)$. The point $-1 - 4i$ at $(-1, -4)$ reflects to $-1 + 4i$ at $(-1, 4)$.

// Points lying directly on the mirror remain stationary. These are precisely the real numbers — they have no vertical displacement to reverse, so conjugation leaves them unchanged. The number $5$ sits at $(5, 0)$ on the real axis, and its reflection lands at the same spot. This geometric fact corresponds to the algebraic observation that $\\bar{a} = a$ for any real $a$.

// Points on the imaginary axis exhibit different behavior. They lie perpendicular to the mirror, equidistant above and below the real axis. Reflection sends each to the opposite side of the origin. The number $4i$ at $(0, 4)$ reflects to $-4i$ at $(0, -4)$. For pure imaginary numbers, conjugation equals negation: $\\bar{z} = -z$.

// The reflection interpretation explains why conjugating twice returns the original number. Reflect a point across a line, then reflect again across the same line — the point returns home. Two mirror operations cancel completely, regardless of where the point started.`,
//   after: ``,
//   link: '',
// },

  

//     obj3: {
//   title: `Fundamental Properties`,
//   before: ``,
//   content: `The conjugate operation interacts predictably with arithmetic. Five properties govern how conjugation passes through sums, products, and powers, enabling simplification of complicated expressions.

// The involution property states that conjugating twice recovers the original:

// @academic[formula_callout:Conjugate of a Conjugate
// $$\\overline{\\overline{z}} = z$$
// /complex-numbers/formulas#conjugate_of_a_conjugate]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Apply the definition twice: if $z = a + bi$, then $\\bar{z} = a - bi$, and $\\overline{\\bar{z}} = a - (-b)i = a + bi = z$. The double sign flip restores the original imaginary part. Geometrically, reflecting twice across the same axis brings every point back to its starting position.

// Additivity allows conjugation to distribute over sums:

// @academic[formula_callout:Conjugate of a Sum
// $$\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$$
// /complex-numbers/formulas#conjugate_of_a_sum]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The conjugate of a sum equals the sum of the conjugates. Proof: let $z_1 = a + bi$ and $z_2 = c + di$. Then $z_1 + z_2 = (a + c) + (b + d)i$, so $\\overline{z_1 + z_2} = (a + c) - (b + d)i = (a - bi) + (c - di) = \\bar{z_1} + \\bar{z_2}$. The same property extends to subtraction: $\\overline{z_1 - z_2} = \\bar{z_1} - \\bar{z_2}$.

// Multiplicativity states that conjugation distributes over products:

// @academic[formula_callout:Conjugate of a Product
// $$\\overline{z_1 \\cdot z_2} = \\overline{z_1} \\cdot \\overline{z_2}$$
// /complex-numbers/formulas#conjugate_of_a_product]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The conjugate of a product equals the product of the conjugates. Verification requires expanding both sides and comparing — the algebra confirms equality. This property proves invaluable when simplifying products or verifying identities.

// Division follows the same pattern:

// @academic[formula_callout:Conjugate of a Quotient
// $$\\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\overline{z_1}}{\\overline{z_2}}$$
// /complex-numbers/formulas#conjugate_of_a_quotient]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// valid for $z_2 \\neq 0$. Conjugation passes through quotients just as it passes through products.

// Powers inherit the multiplicative property:

// @academic[formula_callout:Conjugate of a Power
// $$\\overline{z^n} = (\\overline{z})^n$$
// /complex-numbers/formulas#conjugate_of_a_power]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// for any integer $n$. Repeated application of the product rule establishes this for positive integers, and the quotient rule extends it to negative integers. Conjugating a power equals powering the conjugate.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `Conjugate and Modulus`,
//   before: ``,
//   content: `A fundamental identity connects the conjugate to the [modulus](!/complex-numbers/absolute-value):

// $$z \\cdot \\bar{z} = |z|^2$$

// The product of any complex number with its conjugate yields the square of its modulus — a real, non-negative value. This relationship lies at the heart of complex arithmetic.

// The proof follows from direct expansion. Let $z = a + bi$, so $\\bar{z} = a - bi$. The product becomes:

// $$z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - abi + abi - b^2i^2 = a^2 - b^2(-1) = a^2 + b^2$$

// The middle terms cancel, and $i^2 = -1$ converts the final term to positive. The result $a^2 + b^2$ matches the definition $|z|^2 = a^2 + b^2$ exactly.

// This identity explains why $z \\cdot \\bar{z}$ always produces a real number. The imaginary parts eliminate each other through the cancellation of $-abi$ and $+abi$. No matter how complicated $z$ appears, multiplying by its conjugate guarantees a real outcome.

// A related fact: conjugation preserves modulus. The numbers $z$ and $\\bar{z}$ lie at equal distances from the origin, as reflection across a line through the origin does not change radial distance. Algebraically, $|\\bar{z}| = |a - bi| = \\sqrt{a^2 + (-b)^2} = \\sqrt{a^2 + b^2} = |z|$. The identity $|\\bar{z}| = |z|$ holds universally.

// Taking square roots of $z \\cdot \\bar{z} = |z|^2$ gives $|z| = \\sqrt{z \\cdot \\bar{z}}$, an alternative formula for modulus that sometimes proves more convenient than $\\sqrt{a^2 + b^2}$.`,
//   after: ``,
//   link: '',
// },
   

//     obj5: {
//   title: `Classification Theorems`,
//   before: ``,
//   content: `The conjugate provides algebraic tests for determining whether a complex number belongs to special subcategories. Two classification theorems identify real numbers and [pure imaginary numbers](!/complex-numbers/imaginary-numbers) through their relationship with their conjugates.

// The first theorem characterizes real numbers via the conjugate:

// @academic[formula_callout:Real Number Test
// $$z \\in \\mathbb{R} \\iff z = \\overline{z}$$
// /complex-numbers/formulas#real_number_test]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// For the forward direction, suppose $z$ is real, meaning $z = a + 0i = a$ for some $a \\in \\mathbb{R}$. Then $\\bar{z} = a - 0i = a = z$. The conjugate equals the original.

// For the reverse direction, suppose $z = \\bar{z}$. Writing $z = a + bi$, the equation becomes $a + bi = a - bi$. Comparing imaginary parts: $b = -b$, which forces $2b = 0$ and thus $b = 0$. With zero imaginary part, $z = a$ is real.

// Geometrically, real numbers sit on the real axis — the mirror line for conjugation. Points on a mirror remain fixed under reflection, so $z = \\bar{z}$ characterizes exactly those points.

// The second theorem characterizes pure imaginary numbers:

// @academic[formula_callout:Pure Imaginary Test
// $$z \\;\\text{is pure imaginary} \\iff \\overline{z} = -z$$
// /complex-numbers/formulas#pure_imaginary_test]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Forward: if $z = bi$ for real $b$, then $\\bar{z} = -bi = -(bi) = -z$.

// Reverse: if $\\bar{z} = -z$, then $a - bi = -a - bi$. Comparing real parts: $a = -a$, so $2a = 0$ and $a = 0$. The number has no real part and is pure imaginary.

// Geometrically, pure imaginaries sit on the imaginary axis, perpendicular to the mirror. Reflection through the real axis sends each such point to its opposite through the origin, making $\\bar{z} = -z$.`,
//   after: ``,
//   link: '',
// },

 

//     obj6: {
//   title: `Useful Identities`,
//   before: ``,
//   content: `Three identities involving $z$ and $\\bar{z}$ appear constantly in calculations. Each extracts specific information from a complex number or produces a value with guaranteed properties.

// The sum of a number and its conjugate isolates the real part:

// $$z + \\bar{z} = (a + bi) + (a - bi) = 2a$$

// The imaginary terms cancel, leaving twice the real part. Rearranging provides a formula: $Re(z) = \\frac{z + \\bar{z}}{2}$. This identity guarantees that $z + \\bar{z}$ is always real, regardless of the original number. Encountering this sum in any calculation signals that the result lies on the real axis.

// The difference between a number and its conjugate isolates the imaginary part:

// $$z - \\bar{z} = (a + bi) - (a - bi) = 2bi$$

// The real terms cancel, leaving twice the imaginary term. Rearranging: $Im(z) = \\frac{z - \\bar{z}}{2i}$. This identity guarantees that $z - \\bar{z}$ is always pure imaginary. The result necessarily sits on the vertical axis.

// The product of a number and its conjugate yields the squared modulus:

// $$z \\cdot \\bar{z} = a^2 + b^2 = |z|^2$$

// This result is always real and always non-negative. It equals zero only when $z = 0$. The identity underlies division, modulus computation, and countless proofs.

// These three identities — sum, difference, and product with the conjugate — form a toolkit for manipulating complex expressions. Recognizing when they apply often transforms an intimidating calculation into straightforward algebra.`,
//   after: ``,
//   link: '',
// },

   
//     obj7: {
//   title: `Applications to Division`,
//   before: ``,
//   content: `Division of complex numbers requires expressing the quotient in standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. A complex denominator violates this requirement — the conjugate provides the remedy.

// Consider the division $\\frac{w}{z}$ where both $w$ and $z$ are complex. The denominator $z = c + di$ contains an imaginary part, preventing direct interpretation as a number in standard form. The strategy: multiply both numerator and denominator by $\\bar{z}$, the conjugate of the denominator.

// $$\\frac{w}{z} = \\frac{w}{z} \\cdot \\frac{\\bar{z}}{\\bar{z}} = \\frac{w \\cdot \\bar{z}}{z \\cdot \\bar{z}} = \\frac{w \\cdot \\bar{z}}{|z|^2}$$

// The denominator becomes $z \\cdot \\bar{z} = |z|^2$, a real number. The numerator $w \\cdot \\bar{z}$ is some complex number that can be computed by standard multiplication. Dividing a complex number by a real number simply scales both components, yielding standard form.

// A complete example: compute $\\frac{3 + 2i}{1 - 4i}$.

// The denominator is $1 - 4i$, so its conjugate is $1 + 4i$. Multiply numerator and denominator:

// $$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$

// The denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

// The numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

// The quotient: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

// Without the conjugate, no systematic method converts complex quotients to standard form. The identity $z \\cdot \\bar{z} = |z|^2$ makes the technique work — it guarantees the denominator becomes real.`,
//   after: ``,
//   link: '',
// },


  

//     obj8: {
//   title: `Conjugate Pairs in Polynomials`,
//   before: ``,
//   content: `Polynomials with real coefficients exhibit remarkable structure in their complex roots: non-real roots always appear in conjugate pairs. If $z_0$ solves the equation, so does $\\bar{z_0}$.

// The theorem states: let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$ be a polynomial with all coefficients $a_k$ real. If $p(z_0) = 0$ for some complex number $z_0$, then $p(\\bar{z_0}) = 0$ as well.

// The proof exploits how conjugation interacts with polynomial evaluation. Since conjugation distributes over sums and products, and since conjugating a real number leaves it unchanged:

// $$\\overline{p(z_0)} = \\overline{a_nz_0^n + \\cdots + a_0} = a_n\\overline{z_0^n} + \\cdots + a_0 = a_n(\\bar{z_0})^n + \\cdots + a_0 = p(\\bar{z_0})$$

// The key step uses $\\overline{a_k} = a_k$ because each coefficient is real. If $p(z_0) = 0$, then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$.

// Consequences flow immediately. A real quadratic with no real roots must have two complex conjugate roots — if $2 + 3i$ solves it, so does $2 - 3i$. A real cubic always has at least one real root, since complex roots pair off and an odd number of roots cannot all be paired. A real polynomial of degree 4 might have four real roots, two real and two complex conjugates, or two pairs of complex conjugates — but never three real and one complex.

// Conjugate pairs multiply to give real quadratic factors. If $z_0 = a + bi$ is a root, then $(z - z_0)(z - \\bar{z_0}) = z^2 - 2az + (a^2 + b^2)$, a quadratic with real coefficients. This factorization explains why every real polynomial factors completely into real linear and real quadratic terms — the [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) guarantees complex roots exist, and conjugate pairing ensures they combine into real factors.`,
//   after: ``,
//   link: '',
// },
//     obj9:{
//       title:`Summary: What z̄ Tells You About z`,
//       content:`The conjugate is most useful not for its own sake but for what it reveals when combined with z itself. The table below collects the identities and tests in which z̄ extracts a specific quantity from z, signals a real or non-negative result, or characterizes z as belonging to a special subset (the real axis, the imaginary axis, or the unit circle).`,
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
//   title: "The Mirror Operation",
//   content: `
//   The Mirror Operation
//   `
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the complex conjugate?",
//     answer: "For a complex number z = a + bi, the conjugate is z̄ = a - bi. It preserves the real part while negating the imaginary part. For example, the conjugate of 3 + 2i is 3 - 2i. Geometrically, it represents reflection across the real axis."
//   },
//   obj2: {
//     question: "What does z̄ or z* notation mean?",
//     answer: "Both z̄ (overline) and z* (asterisk) denote the complex conjugate. The overline notation dominates in pure mathematics, while the asterisk appears frequently in physics and engineering, especially in quantum mechanics and signal processing. They represent the identical operation."
//   },
//   obj3: {
//     question: "What is the geometric meaning of the conjugate?",
//     answer: "The conjugate is reflection across the real axis in the complex plane. If z = a + bi corresponds to point (a, b), then z̄ = a - bi corresponds to (a, -b). The real axis acts as a mirror, with points above reflecting to corresponding points below."
//   },
//   obj4: {
//     question: "What is z times z̄ equal to?",
//     answer: "The product z·z̄ equals |z|², the square of the modulus. For z = a + bi, we get z·z̄ = (a + bi)(a - bi) = a² + b². This product is always a real, non-negative number, and equals zero only when z = 0."
//   },
//   obj5: {
//     question: "What happens when you conjugate twice?",
//     answer: "Conjugating twice returns the original number: z̄̄ = z. This is called the involution property. Geometrically, reflecting across the real axis twice brings every point back to its starting position."
//   },
//   obj6: {
//     question: "Does conjugation distribute over addition and multiplication?",
//     answer: "Yes. For addition: the conjugate of z₁ + z₂ equals z̄₁ + z̄₂. For multiplication: the conjugate of z₁·z₂ equals z̄₁·z̄₂. These properties also extend to subtraction, division, and powers."
//   },
//   obj7: {
//     question: "How do you know if a complex number is real using conjugates?",
//     answer: "A complex number z is real if and only if z = z̄. Real numbers sit on the real axis, which is the mirror line for conjugation. Points on a mirror remain fixed under reflection, so z = z̄ characterizes exactly the real numbers."
//   },
//   obj8: {
//     question: "How do you know if a complex number is pure imaginary using conjugates?",
//     answer: "A complex number z is pure imaginary if and only if z̄ = -z. Pure imaginary numbers sit on the imaginary axis, perpendicular to the mirror. Reflection sends each to its opposite through the origin, making the conjugate equal the negative."
//   },
//   obj9: {
//     question: "How does the conjugate help with complex division?",
//     answer: "To divide w/z, multiply both numerator and denominator by z̄: (w/z)·(z̄/z̄) = (w·z̄)/(z·z̄) = (w·z̄)/|z|². The denominator becomes real (|z|²), allowing the quotient to be written in standard form a + bi."
//   },
//   obj10: {
//     question: "What is the formula for the real and imaginary parts using conjugates?",
//     answer: "Re(z) = (z + z̄)/2 and Im(z) = (z - z̄)/(2i). The sum z + z̄ = 2a isolates the real part, and the difference z - z̄ = 2bi isolates the imaginary part. These identities appear frequently in calculations."
//   },
//   obj11: {
//     question: "Does the conjugate preserve the modulus?",
//     answer: "Yes, |z̄| = |z|. The conjugate has the same distance from the origin as the original number because reflection across a line through the origin does not change radial distance. Algebraically, |a - bi| = √(a² + b²) = |a + bi|."
//   },
//   obj12: {
//     question: "Why do complex roots of real polynomials come in conjugate pairs?",
//     answer: "Because conjugation distributes over polynomial evaluation and leaves real coefficients unchanged. If p(z₀) = 0 for polynomial p with real coefficients, then p(z̄₀) = p̄(z₀) = 0̄ = 0. So z̄₀ is also a root."
//   },
//   obj13: {
//     question: "Is the conjugate the same as negation?",
//     answer: "No. The negative of 3 + 2i is -3 - 2i (both signs change). The conjugate of 3 + 2i is 3 - 2i (only the imaginary sign changes). Confusing these operations leads to errors. They coincide only for pure imaginary numbers."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Complex Conjugate",
//     "description": "Master the complex conjugate: definition, geometric meaning as reflection, properties, the identity z·z̄ = |z|², applications to division, and conjugate pairs in polynomial roots.",
//     "url": "https://www.learnmathclass.com/complex-numbers/complex-conjugate",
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
//       "name": "Complex Conjugate"
//     },
//     "teaches": [
//       "Definition of complex conjugate z̄ = a - bi",
//       "Geometric interpretation as reflection across real axis",
//       "Properties: involution, additivity, multiplicativity",
//       "The identity z·z̄ = |z|²",
//       "Classification theorems for real and pure imaginary numbers",
//       "Using conjugates for complex division",
//       "Conjugate pairs in real polynomial roots",
//       "Master reference of identities that extract real/imaginary parts, modulus, and category from z using z̄"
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
//         "name": "Complex Conjugate",
//         "item": "https://www.learnmathclass.com/complex-numbers/complex-conjugate"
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
//     obj3Table,
//     obj5Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Complex Conjugate: Definition & Properties | Learn Math Class",
//       description: "Master the complex conjugate: definition, geometric meaning as reflection, properties, the identity z·z̄ = |z|², applications to division, and conjugate pairs in polynomial roots.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/complex-conjugate",
//       name: "Complex Conjugate"
//     },
//   }
// }
//    }



// export default function ComplexConjugatePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj1Table,
//   obj3Table,
//   obj5Table,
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
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Complex Conjugate</h1>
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
import complexAddSubDiagrams from '@/app/components/calculators/complex-numbers/complexAddSubDiagrams'
import conjugateModulusDiagrams from '@/app/components/calculators/complex-numbers/conjugateModulusDiagrams'
import complexMultiplicationDiagrams from '@/app/components/calculators/complex-numbers/complexMultiplicationDiagrams'
import complexDivisionDiagrams from '@/app/components/calculators/complex-numbers/complexDivisionDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import ConceptCompare from '@/app/components/infographics/ConceptCompare/ConceptCompare'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The conjugate z̄ = a − bi flips the sign of the imaginary part, which is a reflection across the real axis. The page covers the definition, its geometric meaning, the fundamental properties, the identity z·z̄ = |z|², division by multiplying with the conjugate, and why real polynomials have roots in conjugate pairs.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="36.0" x2="72" y2="36.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="66" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="34.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><line x1="63.400000000000006" y1="18" x2="63.400000000000006" y2="54" stroke="#9DB8D6" stroke-width="1" stroke-dasharray="2,1.5" stroke-linecap="round"/><circle cx="63.400000000000006" cy="18" r="2.6" fill="#185FA5"/><circle cx="63.400000000000006" cy="54" r="2.6" fill="#854F0B"/><text x="59.400000000000006" y="20" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="end" font-style="italic">a + bi</text><text x="59.400000000000006" y="56" font-family="Georgia,serif" font-size="6" fill="#854F0B" text-anchor="end" font-style="italic">a &#8722; bi</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">mirror in the real axis</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Summary: What z̄ Tells You About z"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"Category","type":"text"},{"id":"c2","name":"z̄","type":"text"},{"id":"c3","name":"Note","type":"text"}],"items":[{"id":"r1","name":"3 + 2i","values":{"c1":"general complex (Q1)","c2":"3 − 2i","c3":"imaginary part flips sign"}},{"id":"r2","name":"−1 − 4i","values":{"c1":"general complex (Q3)","c2":"−1 + 4i","c3":"negative imaginary becomes positive"}},{"id":"r3","name":"5","values":{"c1":"real","c2":"5","c3":"unchanged — z̄ = z for every real z"}},{"id":"r4","name":"7i","values":{"c1":"pure imaginary","c2":"−7i","c3":"z̄ = −z for every pure imaginary z"}},{"id":"r5","name":"0","values":{"c1":"zero (both real and pure imag.)","c2":"0","c3":"the unique fixed point of every reflection"}},{"id":"r6","name":"(1⁄2) + (√3⁄2)i","values":{"c1":"on the unit circle (|z| = 1)","c2":"(1⁄2) − (√3⁄2)i","c3":"here z̄ also equals z⁻¹"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Classification Theorems"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Category of z","features":[{"id":"c1","name":"Algebraic test","type":"text"},{"id":"c2","name":"Geometric meaning","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Real (b = 0)","values":{"c1":"z̄ = z","c2":"lies on the real axis — the mirror itself, fixed by reflection","c3":"z = 5: z̄ = 5 = z ✓"}},{"id":"r2","name":"Pure imaginary (a = 0)","values":{"c1":"z̄ = −z","c2":"lies on the imaginary axis — reflection sends to opposite point through origin","c3":"z = 4i: z̄ = −4i = −z ✓"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Fundamental Properties"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"In words","type":"text"}],"items":[{"id":"r1","name":"Involution","values":{"c1":"z̄ = z","c2":"conjugating twice returns the original"}},{"id":"r2","name":"Additivity","values":{"c1":"z₁ + z₂ = z̄₁ + z̄₂","c2":"conjugate of a sum = sum of conjugates"}},{"id":"r3","name":"Subtraction","values":{"c1":"z₁ − z₂ = z̄₁ − z̄₂","c2":"conjugate of a difference = difference of conjugates"}},{"id":"r4","name":"Multiplicativity","values":{"c1":"z₁ · z₂ = z̄₁ · z̄₂","c2":"conjugate of a product = product of conjugates"}},{"id":"r5","name":"Quotient","values":{"c1":"z₁ ⁄ z₂ = z̄₁ ⁄ z̄₂ (z₂ ≠ 0)","c2":"conjugate of a quotient = quotient of conjugates"}},{"id":"r6","name":"Powers","values":{"c1":"zⁿ = (z̄)ⁿ (integer n)","c2":"conjugate of a power = power of the conjugate"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Complex number methods", items: [
      { skill: "Find the complex conjugate", href: "/complex-numbers/methods#complex-conjugate", desc: "You need $\\overline{z}$ to divide, to make a product real, or to pair a root: $\\overline{3 - 4i}$, $\\overline{-2 + i}$, $\\overline{5i}$.", level: "atomic" },
      { skill: "Divide complex numbers", href: "/complex-numbers/methods/divide-complex", desc: "Multiply the top and bottom by the conjugate of the denominator, so the denominator becomes the real number $c^2 + d^2$.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/complex-conjugate')
const keyWords = [
  "complex conjugate",
  "conjugate of complex number",
  "z bar notation",
  "complex conjugate definition",
  "conjugate properties",
  "z times z bar",
  "conjugate pairs",
  "reflection real axis",
  "divide complex numbers conjugate",
  "conjugate modulus",
  "z* notation",
  "real part conjugate",
  "imaginary part conjugate",
  "conjugate polynomial roots",
  "complex number division"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — aggregation: z → z̄ examples across categories
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">z</th>
      <th style="${tableHeaders.aggregation}">Category</th>
      <th style="${tableHeaders.aggregation}">z̄</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3 + 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex (Q1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 − 2i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">imaginary part flips sign</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 − 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general complex (Q3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative imaginary becomes positive</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged — z̄ = z for every real z</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">7i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−7i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = −z for every pure imaginary z</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero (both real and pure imag.)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the unique fixed point of every reflection</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(1⁄2) + (√3⁄2)i</td>
      <td style="padding: 12px 15px; color: #34495e;">on the unit circle (|z| = 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">(1⁄2) − (√3⁄2)i</td>
      <td style="padding: 12px 15px; color: #34495e;">here z̄ also equals z⁻¹</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: distributive properties of conjugation
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">In words</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Involution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z̄</span> = z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugating twice returns the original</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ + z₂</span> = z̄₁ + z̄₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a sum = sum of conjugates</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ − z₂</span> = z̄₁ − z̄₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a difference = difference of conjugates</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplicativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ · z₂</span> = z̄₁ · z̄₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a product = product of conjugates</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><span style="text-decoration: overline;">z₁ ⁄ z₂</span> = z̄₁ ⁄ z̄₂&nbsp;&nbsp;<span style="font-size: 13px;">(z₂ ≠ 0)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conjugate of a quotient = quotient of conjugates</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Powers</td>
      <td style="padding: 12px 15px; color: #34495e;"><span style="text-decoration: overline;">zⁿ</span> = (z̄)ⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(integer n)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">conjugate of a power = power of the conjugate</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — comparison: classification tests (real vs pure imaginary)
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Category of z</th>
      <th style="${tableHeaders.comparison}">Algebraic test</th>
      <th style="${tableHeaders.comparison}">Geometric meaning</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real (b = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z̄ = z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lies on the real axis — the mirror itself, fixed by reflection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = 5: z̄ = 5 = z&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Pure imaginary (a = 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">z̄ = −z</td>
      <td style="padding: 12px 15px; color: #34495e;">lies on the imaginary axis — reflection sends to opposite point through origin</td>
      <td style="padding: 12px 15px; color: #34495e;">z = 4i: z̄ = −4i = −z&nbsp;&nbsp;<span style="color: #27ae60; font-weight: bold;">✓</span></td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary capstone: what z̄ reveals about z
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Expression involving z̄</th>
      <th style="${tableHeaders.summary}">Result</th>
      <th style="${tableHeaders.summary}">Always…</th>
      <th style="${tableHeaders.summary}">What it gives you</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 · Re(z) = 2a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolates the real part of z</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2i · Im(z) = 2bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pure imaginary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolates the imaginary part of z</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z · z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|² = a² + b²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real and non-negative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the squared modulus; underpins division</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|z̄|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equal to |z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">confirms that reflection preserves distance from origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">condition for…</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">true iff z is real</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classification test for membership in ℝ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = −z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">condition for…</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">true iff z is pure imaginary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classification test for membership in iℝ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z̄ = z⁻¹</td>
      <td style="padding: 12px 15px; color: #34495e;">condition for…</td>
      <td style="padding: 12px 15px; color: #34495e;">true iff |z| = 1</td>
      <td style="padding: 12px 15px; color: #34495e;">classification test for points on the unit circle</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj9 added) ----------

//     const sectionsContent={
// obj0: {
//   title: `Key Terms`,
//   content: `
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
// - [Modulus](!/complex-numbers/definitions#modulus) — satisfies $|z|^2 = z \\cdot \\overline{z}$
// - [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — computed using the conjugate
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — conjugation reflects across the real axis`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Definition of the Conjugate`,
//   before: ``,
//   content: `For any complex number $z = a + bi$, the conjugate is defined as:

// $$\\bar{z} = a - bi$$

// The operation preserves the real part $a$ exactly while reversing the sign of the imaginary part. Where the original number has $+bi$, the conjugate has $-bi$. Where the original has $-bi$, the conjugate has $+bi$. Only the vertical component changes; the horizontal component remains untouched.

// Concrete examples illustrate the pattern. The conjugate of $3 + 2i$ is $3 - 2i$. The conjugate of $-1 - 4i$ is $-1 + 4i$ — the negative imaginary part becomes positive. The conjugate of $5$ (a real number, written as $5 + 0i$) is simply $5$ — with no imaginary part to flip, nothing changes. The conjugate of $7i$ (pure imaginary, written as $0 + 7i$) is $-7i$ — the entire number negates because the real part contributes nothing.

// Two notations appear in mathematical literature. The overline $\\bar{z}$ dominates pure mathematics and most textbooks. The asterisk $z^*$ appears frequently in physics and engineering, particularly in quantum mechanics and signal processing. Both symbols denote the identical operation. This text uses the overline convention, but readers should recognize both forms as equivalent.

// The conjugate is not the same as negation. The negative of $3 + 2i$ is $-3 - 2i$, changing both signs. The conjugate $3 - 2i$ changes only the imaginary sign. Confusing these operations leads to errors, particularly when manipulating equations involving both.`,
//   after: ``,
//   link: '',
// },

//   obj2: {
//   title: `Geometric Interpretation`,
//   before: ``,
//   content: `The [complex plane](!/complex-numbers/geometric-representation) transforms the conjugate from an algebraic rule into a visible action. If $z = a + bi$ corresponds to the point $(a, b)$, then $\\bar{z} = a - bi$ corresponds to $(a, -b)$. The horizontal coordinate stays fixed while the vertical coordinate negates. This is reflection across the real axis.

// Picture the real axis as a horizontal mirror. Every point above the axis has a mirror image below; every point below has an image above. The conjugate operation sends each complex number to its reflection. The point $2 + 3i$ at coordinates $(2, 3)$ reflects to $2 - 3i$ at $(2, -3)$. The point $-1 - 4i$ at $(-1, -4)$ reflects to $-1 + 4i$ at $(-1, 4)$.

// Points lying directly on the mirror remain stationary. These are precisely the real numbers — they have no vertical displacement to reverse, so conjugation leaves them unchanged. The number $5$ sits at $(5, 0)$ on the real axis, and its reflection lands at the same spot. This geometric fact corresponds to the algebraic observation that $\\bar{a} = a$ for any real $a$.

// Points on the imaginary axis exhibit different behavior. They lie perpendicular to the mirror, equidistant above and below the real axis. Reflection sends each to the opposite side of the origin. The number $4i$ at $(0, 4)$ reflects to $-4i$ at $(0, -4)$. For pure imaginary numbers, conjugation equals negation: $\\bar{z} = -z$.

// The reflection interpretation explains why conjugating twice returns the original number. Reflect a point across a line, then reflect again across the same line — the point returns home. Two mirror operations cancel completely, regardless of where the point started.`,
//   after: ``,
//   link: '',
// },

  

//     obj3: {
//   title: `Fundamental Properties`,
//   before: ``,
//   content: `The conjugate operation interacts predictably with arithmetic. Five properties govern how conjugation passes through sums, products, and powers, enabling simplification of complicated expressions.

// The involution property states that conjugating twice recovers the original: $\\overline{\\bar{z}} = z$. Apply the definition twice: if $z = a + bi$, then $\\bar{z} = a - bi$, and $\\overline{\\bar{z}} = a - (-b)i = a + bi = z$. The double sign flip restores the original imaginary part. Geometrically, reflecting twice across the same axis brings every point back to its starting position.

// Additivity allows conjugation to distribute over sums: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$. The conjugate of a sum equals the sum of the conjugates. Proof: let $z_1 = a + bi$ and $z_2 = c + di$. Then $z_1 + z_2 = (a + c) + (b + d)i$, so $\\overline{z_1 + z_2} = (a + c) - (b + d)i = (a - bi) + (c - di) = \\bar{z_1} + \\bar{z_2}$. The same property extends to subtraction: $\\overline{z_1 - z_2} = \\bar{z_1} - \\bar{z_2}$.

// Multiplicativity states that conjugation distributes over products: $\\overline{z_1 \\cdot z_2} = \\bar{z_1} \\cdot \\bar{z_2}$. The conjugate of a product equals the product of the conjugates. Verification requires expanding both sides and comparing — the algebra confirms equality. This property proves invaluable when simplifying products or verifying identities.

// Division follows the same pattern: $\\overline{z_1 / z_2} = \\bar{z_1} / \\bar{z_2}$ for $z_2 \\neq 0$. Conjugation passes through quotients just as it passes through products.

// Powers inherit the multiplicative property: $\\overline{z^n} = (\\bar{z})^n$ for any integer $n$. Repeated application of the product rule establishes this for positive integers, and the quotient rule extends it to negative integers. Conjugating a power equals powering the conjugate.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `Conjugate and Modulus`,
//   before: ``,
//   content: `A fundamental identity connects the conjugate to the [modulus](!/complex-numbers/absolute-value):

// $$z \\cdot \\bar{z} = |z|^2$$

// The product of any complex number with its conjugate yields the square of its modulus — a real, non-negative value. This relationship lies at the heart of complex arithmetic.

// The proof follows from direct expansion. Let $z = a + bi$, so $\\bar{z} = a - bi$. The product becomes:

// $$z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - abi + abi - b^2i^2 = a^2 - b^2(-1) = a^2 + b^2$$

// The middle terms cancel, and $i^2 = -1$ converts the final term to positive. The result $a^2 + b^2$ matches the definition $|z|^2 = a^2 + b^2$ exactly.

// This identity explains why $z \\cdot \\bar{z}$ always produces a real number. The imaginary parts eliminate each other through the cancellation of $-abi$ and $+abi$. No matter how complicated $z$ appears, multiplying by its conjugate guarantees a real outcome.

// A related fact: conjugation preserves modulus. The numbers $z$ and $\\bar{z}$ lie at equal distances from the origin, as reflection across a line through the origin does not change radial distance. Algebraically, $|\\bar{z}| = |a - bi| = \\sqrt{a^2 + (-b)^2} = \\sqrt{a^2 + b^2} = |z|$. The identity $|\\bar{z}| = |z|$ holds universally.

// Taking square roots of $z \\cdot \\bar{z} = |z|^2$ gives $|z| = \\sqrt{z \\cdot \\bar{z}}$, an alternative formula for modulus that sometimes proves more convenient than $\\sqrt{a^2 + b^2}$.`,
//   after: ``,
//   link: '',
// },
   

//     obj5: {
//   title: `Classification Theorems`,
//   before: ``,
//   content: `The conjugate provides algebraic tests for determining whether a complex number belongs to special subcategories. Two classification theorems identify real numbers and [pure imaginary numbers](!/complex-numbers/imaginary-numbers) through their relationship with their conjugates.

// The first theorem: a complex number $z$ is real if and only if $z = \\bar{z}$.

// For the forward direction, suppose $z$ is real, meaning $z = a + 0i = a$ for some $a \\in \\mathbb{R}$. Then $\\bar{z} = a - 0i = a = z$. The conjugate equals the original.

// For the reverse direction, suppose $z = \\bar{z}$. Writing $z = a + bi$, the equation becomes $a + bi = a - bi$. Comparing imaginary parts: $b = -b$, which forces $2b = 0$ and thus $b = 0$. With zero imaginary part, $z = a$ is real.

// Geometrically, real numbers sit on the real axis — the mirror line for conjugation. Points on a mirror remain fixed under reflection, so $z = \\bar{z}$ characterizes exactly those points.

// The second theorem: a complex number $z$ is pure imaginary if and only if $\\bar{z} = -z$.

// Forward: if $z = bi$ for real $b$, then $\\bar{z} = -bi = -(bi) = -z$.

// Reverse: if $\\bar{z} = -z$, then $a - bi = -a - bi$. Comparing real parts: $a = -a$, so $2a = 0$ and $a = 0$. The number has no real part and is pure imaginary.

// Geometrically, pure imaginaries sit on the imaginary axis, perpendicular to the mirror. Reflection through the real axis sends each such point to its opposite through the origin, making $\\bar{z} = -z$.`,
//   after: ``,
//   link: '',
// },

 

//     obj6: {
//   title: `Useful Identities`,
//   before: ``,
//   content: `Three identities involving $z$ and $\\bar{z}$ appear constantly in calculations. Each extracts specific information from a complex number or produces a value with guaranteed properties.

// The sum of a number and its conjugate isolates the real part:

// $$z + \\bar{z} = (a + bi) + (a - bi) = 2a$$

// The imaginary terms cancel, leaving twice the real part. Rearranging provides a formula: $Re(z) = \\frac{z + \\bar{z}}{2}$. This identity guarantees that $z + \\bar{z}$ is always real, regardless of the original number. Encountering this sum in any calculation signals that the result lies on the real axis.

// The difference between a number and its conjugate isolates the imaginary part:

// $$z - \\bar{z} = (a + bi) - (a - bi) = 2bi$$

// The real terms cancel, leaving twice the imaginary term. Rearranging: $Im(z) = \\frac{z - \\bar{z}}{2i}$. This identity guarantees that $z - \\bar{z}$ is always pure imaginary. The result necessarily sits on the vertical axis.

// The product of a number and its conjugate yields the squared modulus:

// $$z \\cdot \\bar{z} = a^2 + b^2 = |z|^2$$

// This result is always real and always non-negative. It equals zero only when $z = 0$. The identity underlies division, modulus computation, and countless proofs.

// These three identities — sum, difference, and product with the conjugate — form a toolkit for manipulating complex expressions. Recognizing when they apply often transforms an intimidating calculation into straightforward algebra.`,
//   after: ``,
//   link: '',
// },

   
//     obj7: {
//   title: `Applications to Division`,
//   before: ``,
//   content: `Division of complex numbers requires expressing the quotient in standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. A complex denominator violates this requirement — the conjugate provides the remedy.

// Consider the division $\\frac{w}{z}$ where both $w$ and $z$ are complex. The denominator $z = c + di$ contains an imaginary part, preventing direct interpretation as a number in standard form. The strategy: multiply both numerator and denominator by $\\bar{z}$, the conjugate of the denominator.

// $$\\frac{w}{z} = \\frac{w}{z} \\cdot \\frac{\\bar{z}}{\\bar{z}} = \\frac{w \\cdot \\bar{z}}{z \\cdot \\bar{z}} = \\frac{w \\cdot \\bar{z}}{|z|^2}$$

// The denominator becomes $z \\cdot \\bar{z} = |z|^2$, a real number. The numerator $w \\cdot \\bar{z}$ is some complex number that can be computed by standard multiplication. Dividing a complex number by a real number simply scales both components, yielding standard form.

// A complete example: compute $\\frac{3 + 2i}{1 - 4i}$.

// The denominator is $1 - 4i$, so its conjugate is $1 + 4i$. Multiply numerator and denominator:

// $$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$

// The denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

// The numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

// The quotient: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

// Without the conjugate, no systematic method converts complex quotients to standard form. The identity $z \\cdot \\bar{z} = |z|^2$ makes the technique work — it guarantees the denominator becomes real.`,
//   after: ``,
//   link: '',
// },


  

//     obj8: {
//   title: `Conjugate Pairs in Polynomials`,
//   before: ``,
//   content: `Polynomials with real coefficients exhibit remarkable structure in their complex roots: non-real roots always appear in conjugate pairs. If $z_0$ solves the equation, so does $\\bar{z_0}$.

// The theorem states: let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$ be a polynomial with all coefficients $a_k$ real. If $p(z_0) = 0$ for some complex number $z_0$, then $p(\\bar{z_0}) = 0$ as well.

// The proof exploits how conjugation interacts with polynomial evaluation. Since conjugation distributes over sums and products, and since conjugating a real number leaves it unchanged:

// $$\\overline{p(z_0)} = \\overline{a_nz_0^n + \\cdots + a_0} = a_n\\overline{z_0^n} + \\cdots + a_0 = a_n(\\bar{z_0})^n + \\cdots + a_0 = p(\\bar{z_0})$$

// The key step uses $\\overline{a_k} = a_k$ because each coefficient is real. If $p(z_0) = 0$, then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$.

// Consequences flow immediately. A real quadratic with no real roots must have two complex conjugate roots — if $2 + 3i$ solves it, so does $2 - 3i$. A real cubic always has at least one real root, since complex roots pair off and an odd number of roots cannot all be paired. A real polynomial of degree 4 might have four real roots, two real and two complex conjugates, or two pairs of complex conjugates — but never three real and one complex.

// Conjugate pairs multiply to give real quadratic factors. If $z_0 = a + bi$ is a root, then $(z - z_0)(z - \\bar{z_0}) = z^2 - 2az + (a^2 + b^2)$, a quadratic with real coefficients. This factorization explains why every real polynomial factors completely into real linear and real quadratic terms — the [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) guarantees complex roots exist, and conjugate pairing ensures they combine into real factors.`,
//   after: ``,
//   link: '',
// },
//     obj9:{
//       title:`Summary: What z̄ Tells You About z`,
//       content:`The conjugate is most useful not for its own sake but for what it reveals when combined with z itself. The table below collects the identities and tests in which z̄ extracts a specific quantity from z, signals a real or non-negative result, or characterizes z as belonging to a special subset (the real axis, the imaginary axis, or the unit circle).`,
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

// formulas-optimized: v1 | 2026-06-11 | 8 callouts (obj1, obj3 ×5, obj5 ×2)
// Concept introduction (section 1, "Definition of the Conjugate") — template
// A, definition last. Running instance: z = −1 + 4i, the conjugate tool's
// negativeReal state. Old obj1 text is kept in sectionsContent.obj1, unused;
// its formula box, formulas link, four paragraphs and obj1Table are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMirrorTable = ciTableOpen(['', 'real part', 'imaginary part', 'point']) +
  ciRow(['−1 + 4i', '−1', '4', '(−1, 4)']) +
  ciRow(['its mirror image', '−1', '−4', '(−1, −4)'], { shade: true, last: true, color: '#2563EB', cols: [2, 3] }) +
  '</tbody></table>'
const ciPairTable = ciTableOpen(['combine the pair', 'work', 'result']) +
  ciRow(['add', '(−1 + 4i) + (−1 − 4i)', '−2']) +
  ciRow(['multiply', '(−1)² − (4i)² = 1 + 16', '17'], { shade: true }) +
  ciRow(['subtract', '(−1 + 4i) − (−1 − 4i)', '8i'], { last: true }) +
  '</tbody></table>'

const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
- [Modulus](!/complex-numbers/definitions#modulus) — satisfies $|z|^2 = z \\cdot \\overline{z}$
- [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — computed using the conjugate
- [Complex Plane](!/complex-numbers/definitions#complex_plane) — conjugation reflects across the real axis`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Definition of the Conjugate`,
  before: ``,
  content: `For any complex number $z = a + bi$, the conjugate is defined as:

@academic[formula_callout:Complex Conjugate
$$\\overline{z} = a - bi \\quad \\text{for} \\;\\; z = a + bi$$
/complex-numbers/formulas#complex_conjugate]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The operation preserves the real part $a$ exactly while reversing the sign of the imaginary part. Where the original number has $+bi$, the conjugate has $-bi$. Where the original has $-bi$, the conjugate has $+bi$. Only the vertical component changes; the horizontal component remains untouched.

Concrete examples illustrate the pattern. The conjugate of $3 + 2i$ is $3 - 2i$. The conjugate of $-1 - 4i$ is $-1 + 4i$ — the negative imaginary part becomes positive. The conjugate of $5$ (a real number, written as $5 + 0i$) is simply $5$ — with no imaginary part to flip, nothing changes. The conjugate of $7i$ (pure imaginary, written as $0 + 7i$) is $-7i$ — the entire number negates because the real part contributes nothing.

Two notations appear in mathematical literature. The overline $\\bar{z}$ dominates pure mathematics and most textbooks. The asterisk $z^*$ appears frequently in physics and engineering, particularly in quantum mechanics and signal processing. Both symbols denote the identical operation. This text uses the overline convention, but readers should recognize both forms as equivalent — both are listed among the [complex number symbols](!/math-symbols/complex-numbers).

The conjugate is not the same as negation. The negative of $3 + 2i$ is $-3 - 2i$, changing both signs. The conjugate $3 - 2i$ changes only the imaginary sign. Confusing these operations leads to errors, particularly when manipulating equations involving both.`,
  after: ``,
  link: '',
},

notation: {
  title: `Conjugate Notation`,
  lead: `Four inherited strips across this section promised the bar would be explained somewhere — this is the somewhere. The bar itself, the bar as a scope mark, and the star the physicists use instead.`,
  inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation), $Re/Im$ from the [algebraic form](!/complex-numbers/algebraic-form#2); the modulus $|z|$ of **Conjugate and Modulus** below is owned by the [absolute value page](!/complex-numbers/absolute-value).`,
  entries: [
    {
      id: 'z-bar',
      tex: `$\\bar{z}$`,
      read: `z bar — the conjugate of z`,
      means: `A bar over a number flips the sign of its imaginary part: $\\bar{z} = a - bi$ for $z = a + bi$ — **Definition of the Conjugate** above. One stroke, one reflection; nothing else about the number changes.`,
      cases: `Real numbers pass through unchanged — $\\bar{a} = a$; pure imaginaries negate — $\\bar{z} = -z$; applied twice, the bar erases itself: $\\overline{\\bar{z}} = z$.`,
      confusedWith: `Negation. $-z$ flips both signs, $\\bar{z}$ only the imaginary one: $-(3+2i) = -3-2i$ while $\\overline{3+2i} = 3-2i$ — equations mixing both marks punish the mix-up.`,
      sameGlyphElsewhere: `Bars over letters are a crowded namespace: the sample mean $\\bar{x}$ of statistics and the set complement $\\bar{A}$ of [set theory](!/set-theory/basics) — unrelated jobs sharing the stroke.`,
    },
    {
      id: 'bar-scope',
      tex: `$\\overline{z_1 + z_2}$`,
      read: `the conjugate of z-one plus z-two`,
      means: `The bar stretches over whatever it conjugates — a scope mark as much as an operator. LaTeX splits the two jobs: @[\\bar]@ for the short accent on one letter, @[\\overline]@ for the stretching version; the [LaTeX reference](!/latex) lists both.`,
      cases: `Distribution is a theorem, not a reading rule: $\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$ and $\\overline{z_1 z_2} = \\bar{z_1}\\,\\bar{z_2}$ hold because **Fundamental Properties** below proves them — the notation alone promises nothing.`,
      confusedWith: `Bar width read carelessly. $\\bar{z_1}\\,z_2$ and $\\overline{z_1 z_2}$ are different numbers — how far the bar reaches decides what gets conjugated, the same way a radical's vinculum decides what sits under the root.`,
    },
    {
      id: 'z-star',
      tex: `$z^*$`,
      read: `z star`,
      means: `The physics spelling of the same operation: $z^* = \\bar{z}$, dominant in quantum mechanics and signal processing — this site keeps the bar, but both run through the literature, as **Definition of the Conjugate** above notes.`,
      cases: `The star scales where the bar cannot: in linear algebra it climbs to matrices as the conjugate transpose $A^*$, joining the [superscript-corner family](!/linear-algebra/matrix/operations#notation) of $A^T$ and kin.`,
      confusedWith: `Multiplication. In programming and calculator syntax $*$ **is** the times sign, and $z^*$ reads dangerously like an unfinished product — the superscript position carries the meaning.`,
      sameGlyphElsewhere: `The starred sample points $x_i^*$ of [Riemann sums](!/calculus/integrals/definite#2) — a "chosen element" decoration, no conjugation anywhere; that page's notation section points back here for exactly this reason.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},

  obj2: {
  title: `Geometric Interpretation`,
  before: ``,
  content: `The [complex plane](!/complex-numbers/geometric-representation) transforms the conjugate from an algebraic rule into a visible action. If $z = a + bi$ corresponds to the point $(a, b)$, then $\\bar{z} = a - bi$ corresponds to $(a, -b)$. The horizontal coordinate stays fixed while the vertical coordinate negates. This is reflection across the real axis.


Picture the real axis as a horizontal mirror. Every point above the axis has a mirror image below; every point below has an image above. The conjugate operation sends each complex number to its reflection. The point $2 + 3i$ at coordinates $(2, 3)$ reflects to $2 - 3i$ at $(2, -3)$. The point $-1 - 4i$ at $(-1, -4)$ reflects to $-1 + 4i$ at $(-1, 4)$.

Points lying directly on the mirror remain stationary. These are precisely the real numbers — they have no vertical displacement to reverse, so conjugation leaves them unchanged. The number $5$ sits at $(5, 0)$ on the real axis, and its reflection lands at the same spot. This geometric fact corresponds to the algebraic observation that $\\bar{a} = a$ for any real $a$.

Points on the imaginary axis exhibit different behavior. They lie perpendicular to the mirror, equidistant above and below the real axis. Reflection sends each to the opposite side of the origin. The number $4i$ at $(0, 4)$ reflects to $-4i$ at $(0, -4)$. For pure imaginary numbers, conjugation equals negation: $\\bar{z} = -z$.`,
    afterCases: `The reflection interpretation explains why conjugating twice returns the original number. Reflect a point across a line, then reflect again across the same line — the point returns home. Two mirror operations cancel completely, regardless of where the point started.`,
  after: ``,
  link: '',
},

  

    obj3: {
  title: `Fundamental Properties`,
  before: ``,
  content: `The conjugate operation interacts predictably with arithmetic. Five properties govern how conjugation passes through sums, products, and powers, enabling simplification of complicated expressions.

The involution property states that conjugating twice recovers the original:

@academic[formula_callout:Conjugate of a Conjugate
$$\\overline{\\overline{z}} = z$$
/complex-numbers/formulas#conjugate_of_a_conjugate]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Apply the definition twice: if $z = a + bi$, then $\\bar{z} = a - bi$, and $\\overline{\\bar{z}} = a - (-b)i = a + bi = z$. The double sign flip restores the original imaginary part. Geometrically, reflecting twice across the same axis brings every point back to its starting position.

Additivity allows conjugation to distribute over sums:

@academic[formula_callout:Conjugate of a Sum
$$\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$$
/complex-numbers/formulas#conjugate_of_a_sum]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The conjugate of a sum equals the sum of the conjugates. Proof: let $z_1 = a + bi$ and $z_2 = c + di$. Then $z_1 + z_2 = (a + c) + (b + d)i$, so $\\overline{z_1 + z_2} = (a + c) - (b + d)i = (a - bi) + (c - di) = \\bar{z_1} + \\bar{z_2}$. The same property extends to subtraction: $\\overline{z_1 - z_2} = \\bar{z_1} - \\bar{z_2}$.`,
      afterProof: `Multiplicativity states that conjugation distributes over products:

@academic[formula_callout:Conjugate of a Product
$$\\overline{z_1 \\cdot z_2} = \\overline{z_1} \\cdot \\overline{z_2}$$
/complex-numbers/formulas#conjugate_of_a_product]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

@academic[pitfall,aside:true,width:35%:Forgetting to conjugate i
Conjugating $i(2 + 3i)$ as $i \\cdot \\overline{(2 + 3i)} = i(2 - 3i) = 3 + 2i$ leaves the factor $i$ unchanged. Both factors flip: $\\overline{i} \\cdot \\overline{(2 + 3i)} = -i(2 - 3i) = -3 - 2i$, the conjugate of $i(2 + 3i) = -3 + 2i$.
[Read more](!#pitfall-forgetting-to-conjugate-i)]@

The conjugate of a product equals the product of the conjugates. Verification requires expanding both sides and comparing — the algebra confirms equality. This property proves invaluable when simplifying products or verifying identities.

Division follows the same pattern:

@academic[formula_callout:Conjugate of a Quotient
$$\\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\overline{z_1}}{\\overline{z_2}}$$
/complex-numbers/formulas#conjugate_of_a_quotient]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

valid for $z_2 \\neq 0$. Conjugation passes through quotients just as it passes through products.

Powers inherit the multiplicative property:

@academic[formula_callout:Conjugate of a Power
$$\\overline{z^n} = (\\overline{z})^n$$
/complex-numbers/formulas#conjugate_of_a_power]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

for any integer $n$. Repeated application of the product rule establishes this for positive integers, and the quotient rule extends it to negative integers. Conjugating a power equals powering the conjugate.`,
  after: ``,
  link: '',
},
   

    obj4: {
  title: `Conjugate and Modulus`,
  before: ``,
  content: `A fundamental identity connects the conjugate to the [modulus](!/complex-numbers/absolute-value):

@academic[formula_callout:Conjugate and Modulus
$$z \\cdot \\bar{z} = |z|^2$$]@

The product of any complex number with its conjugate yields the square of its modulus — a real, non-negative value. This relationship lies at the heart of complex arithmetic.

The proof follows from direct expansion. Let $z = a + bi$, so $\\bar{z} = a - bi$. The product becomes:

@academic[formula_callout:Conjugate and Modulus
$$z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - abi + abi - b^2i^2 = a^2 - b^2(-1) = a^2 + b^2$$]@

@academic[pitfall,aside:true,width:35%:Forgetting that i squared is −1
Expanding $(3 + 4i)(3 - 4i)$ to $9 - 16 = -7$ takes $(4i)^2$ to be $16$. In fact $(4i)^2 = 16i^2 = -16$, so the product is $9 - (-16) = 25 = |3 + 4i|^2$.
[Read more](!#pitfall-forgetting-that-i-squared-is-1)]@

The middle terms cancel, and $i^2 = -1$ converts the final term to positive. The result $a^2 + b^2$ matches the definition $|z|^2 = a^2 + b^2$ exactly.`,
      afterProof: `This identity explains why $z \\cdot \\bar{z}$ always produces a real number. The imaginary parts eliminate each other through the cancellation of $-abi$ and $+abi$. No matter how complicated $z$ appears, multiplying by its conjugate guarantees a real outcome.

A related fact: conjugation preserves modulus. The numbers $z$ and $\\bar{z}$ lie at equal distances from the origin, as reflection across a line through the origin does not change radial distance. Algebraically, $|\\bar{z}| = |a - bi| = \\sqrt{a^2 + (-b)^2} = \\sqrt{a^2 + b^2} = |z|$. The identity $|\\bar{z}| = |z|$ holds universally.

Taking square roots of $z \\cdot \\bar{z} = |z|^2$ gives $|z| = \\sqrt{z \\cdot \\bar{z}}$, an alternative formula for modulus that sometimes proves more convenient than $\\sqrt{a^2 + b^2}$.`,
  after: ``,
  link: '',
},
   

    obj5: {
  title: `Classification Theorems`,
  before: ``,
  content: `The conjugate provides algebraic tests for determining whether a complex number belongs to special subcategories. Two classification theorems identify real numbers and [pure imaginary numbers](!/complex-numbers/imaginary-numbers) through their relationship with their conjugates.

The first theorem characterizes real numbers via the conjugate:

@academic[formula_callout:Real Number Test
$$z \\in \\mathbb{R} \\iff z = \\overline{z}$$
/complex-numbers/formulas#real_number_test]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@


For the forward direction, suppose $z$ is real, meaning $z = a + 0i = a$ for some $a \\in \\mathbb{R}$. Then $\\bar{z} = a - 0i = a = z$. The conjugate equals the original.

For the reverse direction, suppose $z = \\bar{z}$. Writing $z = a + bi$, the equation becomes $a + bi = a - bi$. Comparing imaginary parts: $b = -b$, which forces $2b = 0$ and thus $b = 0$. With zero imaginary part, $z = a$ is real.`,
      afterProof: `Geometrically, real numbers sit on the real axis — the mirror line for conjugation. Points on a mirror remain fixed under reflection, so $z = \\bar{z}$ characterizes exactly those points.

The second theorem characterizes pure imaginary numbers:

@academic[formula_callout:Pure Imaginary Test
$$z \\;\\text{is pure imaginary} \\iff \\overline{z} = -z$$
/complex-numbers/formulas#pure_imaginary_test]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Forward: if $z = bi$ for real $b$, then $\\bar{z} = -bi = -(bi) = -z$.

Reverse: if $\\bar{z} = -z$, then $a - bi = -a - bi$. Comparing real parts: $a = -a$, so $2a = 0$ and $a = 0$. The number has no real part and is pure imaginary.

Geometrically, pure imaginaries sit on the imaginary axis, perpendicular to the mirror. Reflection through the real axis sends each such point to its opposite through the origin, making $\\bar{z} = -z$.`,
  after: ``,
  link: '',
},

 

    obj6: {
  title: `Useful Identities`,
  before: ``,
  content: `Three identities involving $z$ and $\\bar{z}$ appear constantly in calculations. Each extracts specific information from a complex number or produces a value with guaranteed properties.

The sum of a number and its conjugate isolates the real part:

@academic[formula_callout:Useful Identities
$$z + \\bar{z} = (a + bi) + (a - bi) = 2a$$]@

The imaginary terms cancel, leaving twice the real part. Rearranging provides a formula: $Re(z) = \\frac{z + \\bar{z}}{2}$. This identity guarantees that $z + \\bar{z}$ is always real, regardless of the original number. Encountering this sum in any calculation signals that the result lies on the real axis.

The difference between a number and its conjugate isolates the imaginary part:

@academic[formula_callout:Useful Identities
$$z - \\bar{z} = (a + bi) - (a - bi) = 2bi$$]@

@academic[pitfall,aside:true,width:35%:Dividing by 2 instead of 2i
For $z = 5 - 3i$, halving $z - \\bar{z} = -6i$ gives $-3i$, which is not $Im(z)$: the imaginary part is the real number $-3$. Dividing by $2i$ gives it: $\\frac{-6i}{2i} = -3$.
[Read more](!#pitfall-dividing-by-2-instead-of-2i)]@

The real terms cancel, leaving twice the imaginary term. Rearranging: $Im(z) = \\frac{z - \\bar{z}}{2i}$. This identity guarantees that $z - \\bar{z}$ is always pure imaginary. The result necessarily sits on the vertical axis.

The product of a number and its conjugate yields the squared modulus:

@academic[formula_callout:Useful Identities
$$z \\cdot \\bar{z} = a^2 + b^2 = |z|^2$$]@

This result is always real and always non-negative. It equals zero only when $z = 0$. The identity underlies division, modulus computation, and countless proofs.

These three identities — sum, difference, and product with the conjugate — form a toolkit for manipulating complex expressions. Recognizing when they apply often transforms an intimidating calculation into straightforward algebra.`,
  after: ``,
  link: '',
},

   
    obj7: {
  title: `Applications to Division`,
  before: ``,
  content: `Division of complex numbers requires expressing the quotient in standard [algebraic form](!/complex-numbers/algebraic-form) $a + bi$. A complex denominator violates this requirement — the conjugate provides the remedy.

Consider the division $\\frac{w}{z}$ where both $w$ and $z$ are complex. The denominator $z = c + di$ contains an imaginary part, preventing direct interpretation as a number in standard form. The strategy: multiply both numerator and denominator by $\\bar{z}$, the conjugate of the denominator.

@academic[formula_callout:Applications to Division
$$\\frac{w}{z} = \\frac{w}{z} \\cdot \\frac{\\bar{z}}{\\bar{z}} = \\frac{w \\cdot \\bar{z}}{z \\cdot \\bar{z}} = \\frac{w \\cdot \\bar{z}}{|z|^2}$$]@

@academic[pitfall,aside:true,width:35%:Multiplying only the denominator
Multiplying just the denominator of $\\frac{2 + i}{1 + i}$ by $1 - i$ gives $\\frac{2 + i}{2}$, a different number. With the numerator multiplied too, $\\frac{(2 + i)(1 - i)}{(1 + i)(1 - i)} = \\frac{3 - i}{2} = \\frac{3}{2} - \\frac{1}{2}i$.
[Read more](!#pitfall-multiplying-only-the-denominator)]@

The denominator becomes $z \\cdot \\bar{z} = |z|^2$, a real number. The numerator $w \\cdot \\bar{z}$ is some complex number that can be computed by standard multiplication. Dividing a complex number by a real number simply scales both components, yielding standard form.

A complete example: compute $\\frac{3 + 2i}{1 - 4i}$.

The denominator is $1 - 4i$, so its conjugate is $1 + 4i$. Multiply numerator and denominator:

@academic[formula_callout:Applications to Division
$$\\frac{3 + 2i}{1 - 4i} \\cdot \\frac{1 + 4i}{1 + 4i} = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$$]@

The denominator: $(1 - 4i)(1 + 4i) = 1 - 16i^2 = 1 + 16 = 17$.

The numerator: $(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8i^2 = 3 + 14i - 8 = -5 + 14i$.

The quotient: $\\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i$.

Without the conjugate, no systematic method converts complex quotients to standard form. The identity $z \\cdot \\bar{z} = |z|^2$ makes the technique work — it guarantees the denominator becomes real.`,
  after: ``,
  link: '',
},


  

    obj8: {
  title: `Conjugate Pairs in Polynomials`,
  before: ``,
  content: ``,
  contentAfterRule1: `

If $z_0$ solves the equation, so does $\\bar{z_0}$.

The theorem states: let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$ be a polynomial with all coefficients $a_k$ real. If $p(z_0) = 0$ for some complex number $z_0$, then $p(\\bar{z_0}) = 0$ as well.

The proof exploits how conjugation interacts with polynomial evaluation. Since conjugation distributes over sums and products, and since conjugating a real number leaves it unchanged:

@academic[formula_callout:Conjugate Pairs in Polynomials
$$\\overline{p(z_0)} = \\overline{a_nz_0^n + \\cdots + a_0} = a_n\\overline{z_0^n} + \\cdots + a_0 = a_n(\\bar{z_0})^n + \\cdots + a_0 = p(\\bar{z_0})$$]@

@academic[pitfall,aside:true,width:35%:Pairing roots without real coefficients
Taking $-i$ as a root of $z^2 - 2iz - 1$ because $i$ is one ignores the coefficient $-2i$, which is not real. Substituting gives $(-i)^2 - 2i(-i) - 1 = -1 - 2 - 1 = -4$; the polynomial is $(z - i)^2$, and $i$ is its only root.
[Read more](!#pitfall-pairing-roots-without-real-coefficients)]@

The key step uses $\\overline{a_k} = a_k$ because each coefficient is real. If $p(z_0) = 0$, then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$.`,
      afterProof: `Consequences flow immediately. A real quadratic with no real roots must have two complex conjugate roots — if $2 + 3i$ solves it, so does $2 - 3i$. A real cubic always has at least one real root, since complex roots pair off and an odd number of roots cannot all be paired. A real polynomial of degree 4 might have four real roots, two real and two complex conjugates, or two pairs of complex conjugates — but never three real and one complex.

Conjugate pairs multiply to give real quadratic factors. If $z_0 = a + bi$ is a root, then $(z - z_0)(z - \\bar{z_0}) = z^2 - 2az + (a^2 + b^2)$, a quadratic with real coefficients. This factorization explains why every real polynomial factors completely into real linear and real quadratic terms — the [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) guarantees complex roots exist, and conjugate pairing ensures they combine into real factors.`,
  after: ``,
  link: '',
},
    obj9:{
      title:`Summary: What z̄ Tells You About z`,
      content:`This summary collects the identities and tests in which the conjugate, combined with the number itself, tells you something about that number. Each row names the identity or test, gives its formula and says what the result always is, with a line on what it gives you and a link to the section that explains it.

The first three rows add, subtract and multiply a number and its conjugate: the sum isolates the real part, the difference the imaginary part, and the product gives the squared modulus behind division. The fourth shows that the conjugate keeps the modulus. The last three test for real numbers, pure imaginary numbers and points on the unit circle.`,
      formulaSheetAfter: `Whenever an expression holds both a number and its conjugate, look for one of these patterns first. A sum, a difference or a product of the pair tells you at once whether the result is real, pure imaginary or a squared length, before any arithmetic is done.`,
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
      content:`Six mistakes account for many of the wrong answers in work with the conjugate. Five are marked where they happen in the sections above; the confusion of the conjugate with the negative is the one the definition section already points out. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip changes the wrong part or skips a factor. The conjugate keeps the real part; every factor is conjugated, $i$ included; $z\\bar{z} = a^2 + b^2$, because $i^2 = -1$; $Im(z) = \\frac{z - \\bar{z}}{2i}$; a quotient multiplies the numerator by the conjugate too; and roots come in conjugate pairs only when every coefficient is real. Checking that $z\\bar{z}$ is never negative, multiplying back, or substituting the conjugate catches each slip.`,
      link:'',
    },
  
    faq: {
      title: `Complex Conjugate FAQ`,
    },
  }



  const introContent = {
  id: "intro",
  title: "The Mirror Operation",
  content: `
  The Mirror Operation
  `
}

// FAQ pass 2026-10-31: kept all five. Added conjugate pairs with a non-real
// coefficient (pitfall under "Conjugate Pairs in Polynomials"), the mirror
// having no derivative (fact box under "Geometric Interpretation") and the
// spare half of a real signal's spectrum (fact box under "Classification
// Theorems"); no heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "What do the notations z̄ and z* mean?",
    answer: "Both denote the conjugate of z, obtained by flipping the sign of the imaginary part. The overbar dominates in mathematics while the asterisk is standard in physics and engineering, and some texts write conj(z). All three name the same operation, so the choice signals the field rather than any difference in meaning.",
    sectionId: "notation"
  },
  obj2: {
    question: "What is z multiplied by its conjugate equal to?",
    answer: "The square of the modulus, which is always a real, non-negative number. For a + bi the cross terms cancel and what remains is a² + b². This single fact is why the conjugate clears denominators in division and why it links directly to distance in the complex plane.",
    sectionId: "4"
  },
  obj3: {
    question: "Is the conjugate the same as negation?",
    answer: "No. Negating flips both components, sending a + bi to −a − bi, which reflects the point through the origin. Conjugating flips only the imaginary part, reflecting across the horizontal axis instead. The two coincide only for pure imaginary numbers, where there is no real part to distinguish them.",
    sectionId: "1"
  },
  obj4: {
    question: "How do you tell if a complex number is real or pure imaginary using its conjugate?",
    answer: "A number equals its own conjugate exactly when it is real, since flipping a zero imaginary part changes nothing. It equals the negative of its conjugate exactly when it is pure imaginary. These two tests turn a question about components into a single equation, which is often easier to apply inside a proof.",
    sectionId: "5"
  },
  obj5: {
    question: "Why do complex roots of real polynomials come in conjugate pairs?",
    answer: "Because conjugation passes through addition and multiplication unchanged, so conjugating the whole polynomial equation leaves the real coefficients alone while turning a root into its conjugate. If one satisfies the equation the other must too. This is why real polynomials always have an even number of non-real roots.",
    sectionId: "8"
  },
  obj6: {
    question: "Do complex roots still come in conjugate pairs if a coefficient is not real?",
    answer: "No, the pairing needs every coefficient to be real. In $z^2 - 2iz - 1$ the number $i$ is a root, but $-i$ gives $(-i)^2 - 2i(-i) - 1 = -1 - 2 - 1 = -4$, not $0$. The polynomial is $(z - i)^2$, so $i$ is a double root with no partner. The proof breaks at one step: conjugating the coefficient $-2i$ gives $2i$, and the conjugated polynomial is a different one.",
    sectionId: "8"
  },
  obj7: {
    question: "Is complex conjugation differentiable?",
    answer: "No, at no point at all, even though it looks as simple as $z \\mapsto z$. Its difference quotient is $\\frac{\\overline{z + h} - \\bar{z}}{h} = \\frac{\\bar{h}}{h}$, which equals $1$ when $h$ is real and $-1$ when $h$ is imaginary, so there is no single limit as $h \\to 0$. Geometrically, a complex derivative can only rotate and scale small shapes, and a mirror turns them over.",
    sectionId: "2"
  },
  obj8: {
    question: "Why is half of the Fourier transform of a real signal redundant?",
    answer: "Because of conjugate symmetry. For real samples $x_n$, conjugating the transform leaves each $x_n$ alone and only flips the sign in the exponent of $e^{-2\\pi i kn/N}$, which gives $X_{N-k} = \\overline{X_k}$. The second half of the outputs is then the mirror image of the first, so $N$ real samples need only about $\\frac{N}{2}$ of them, and fast routines for real data compute just those.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Complex Conjugate",
    "description": "Master the complex conjugate: definition, geometric meaning as reflection, properties, the identity z·z̄ = |z|², applications to division, and conjugate pairs in polynomial roots.",
    "url": "https://www.learnmathclass.com/complex-numbers/complex-conjugate",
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
      "name": "Complex Conjugate"
    },
    "teaches": [
      "Definition of complex conjugate z̄ = a - bi",
      "Geometric interpretation as reflection across real axis",
      "Properties: involution, additivity, multiplicativity",
      "The identity z·z̄ = |z|²",
      "Classification theorems for real and pure imaginary numbers",
      "Using conjugates for complex division",
      "Conjugate pairs in real polynomial roots",
      "Master reference of identities that extract real/imaginary parts, modulus, and category from z using z̄"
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
        "name": "Complex Conjugate",
        "item": "https://www.learnmathclass.com/complex-numbers/complex-conjugate"
      }
    ]
  },

}






  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    mirror: conjugateModulusDiagrams.negativeReal,
    mirrorTable: ciMirrorTable,
    pairTable: ciPairTable,
  };

  const demoUnits = {
    geom: demoUnitFrame({
      svg: conjugateModulusDiagrams.start,
      caption: 'z and z&#772; mirrored in the real axis, |z| = 3.6',
      text: 'The point z and its conjugate z&#772; sit at the same distance from the origin, one above the real axis and one below: conjugation keeps the real part and flips the sign of the imaginary part, so it is a reflection in the real axis. The modulus, the length of either arrow, is the same 3.6 for both. Drag z anywhere and watch its mirror image follow on the',
      href: '/complex-numbers/visual-tools/complex-conjugate',
      linkText: 'conjugate and modulus tool',
    }),
    product: demoUnitFrame({
      svg: complexMultiplicationDiagrams.conjugateProduct,
      caption: 'z &#183; z&#772; lands on the positive real axis',
      text: 'The arguments of z and z&#772; are opposite, so they cancel when the two are multiplied and the product has argument 0: it lies on the positive real axis at distance |z|&#178;. That is the identity z&#8201;z&#772; = |z|&#178; seen as a rotation back to the axis. Multiply any number by its conjugate on the',
      href: '/complex-numbers/visual-tools/multiplication',
      linkText: 'complex multiplication tool',
    }),
    division: demoUnitFrame({
      svg: complexDivisionDiagrams.conjugateQuotient,
      caption: 'Dividing by the conjugate clears the denominator',
      text: 'Multiplying numerator and denominator by z&#772;&#8322; turns the denominator into the real number |z&#8322;|&#178;, and the picture shows the quotient at the angle &#952;&#8321; &#8722; &#952;&#8322; that results. Division is multiplication by the conjugate followed by a real scaling. Work any quotient through on the',
      href: '/complex-numbers/visual-tools/division',
      linkText: 'complex division tool',
    }),
    conjugatePair: demoUnitFrame({
      svg: complexAddSubDiagrams.conjugatePair,
      caption: 'z + z&#772; on the real axis, z &#8722; z&#772; on the imaginary axis',
      text: 'z = 3 + 2i and its conjugate 3 &#8722; 2i are mirror images across the real axis. Their sum, 6, cancels the imaginary parts and lands on the real axis; their difference, 4i, cancels the real parts and lands on the imaginary axis &#8212; the first two identities of this section, drawn. Move z and watch both results stay on their axes in the',
      href: '/complex-numbers/visual-tools/addition-subtraction',
      linkText: 'complex addition and subtraction tool',
    }),
  };

  // BeforeAfter (obj7): the section's complete example, a quotient brought to standard form by the conjugate
  const conjugateDivisionSteps = {
    header: {
      kicker: 'Applications to division',
      title: 'Dividing by multiplying with the conjugate',
      lede: 'The identity $z \\cdot \\bar{z} = |z|^2$ guarantees the denominator becomes real.',
    },
    steps: [
      { id: 'quotient', label: 'Complex denominator', stamp: 'Before', expr: '$\\dfrac{3 + 2i}{1 - 4i}$',
        move: { label: 'Multiply by the conjugate', note: 'numerator and denominator both by 1 + 4i' } },
      { id: 'conjugate', label: 'Conjugate in', expr: '$\\dfrac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)}$',
        move: { label: 'Multiply out', note: 'denominator 1 − 16i² = 17, numerator 3 + 14i + 8i² = −5 + 14i' } },
      { id: 'real', label: 'Real denominator', expr: '$\\dfrac{-5 + 14i}{17}$',
        move: { label: 'Divide each part by 17', note: 'a real denominator only scales the two components' } },
      { id: 'standard', label: 'Standard form', stamp: 'After', expr: '$-\\dfrac{5}{17} + \\dfrac{14}{17}\\,i$' },
    ],
  };
  // ConceptCompare data (conjugate-vs-negation); every fact is from the section text
  const conjugateVsNegation = {
    header: { kicker: 'Complex conjugate', title: 'Conjugate vs negation', lede: 'Confusing the two operations leads to errors, particularly when simplifying.' },
    concepts: [
      { id: 'conj', name: 'Conjugate',
        values: {
          rule: '$\\overline{a + bi} = a - bi$',
          changes: 'Only the sign of the imaginary part; the real part is kept exactly',
          ex: '$\\overline{3 + 2i} = 3 - 2i$',
          written: '$\\bar{z}$ in pure mathematics and most textbooks; $z^*$ in physics and engineering',
        } },
      { id: 'neg', name: 'Negation',
        values: {
          rule: '$-(a + bi) = -a - bi$',
          changes: 'Both signs: the real part and the imaginary part',
          ex: '$-(3 + 2i) = -3 - 2i$',
          written: '$-z$',
        } },
    ],
    aspects: [
      { id: 'rule', label: 'Rule', key: true },
      { id: 'changes', label: 'What changes' },
      { id: 'ex', label: 'Example' },
      { id: 'written', label: 'Written' },
    ],
    verdict: {
      label: 'Not the same',
      text: 'The conjugate is not the same as negation: $3 - 2i$ and $-3 - 2i$ are different numbers.',
      more: 'A real number is its own conjugate, $\\overline{5} = 5$, but not its own negative.',
    },
  };


  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'confusing-the-conjugate-with-the-negative', name: `Confusing the conjugate with the negative`, errorAt: 0,
        what: `Asked for the conjugate, both signs are flipped instead of only the sign of the imaginary part. The result is the negative of the number, its reflection through the origin rather than across the real axis.`,
        wrong: [`$\\overline{3 + 2i} = -3 - 2i$.`],
        right: [`The real part stays and only the imaginary sign changes, so $\\overline{3 + 2i} = 3 - 2i$. The number $-3 - 2i$ is $-(3 + 2i)$.`],
        why: `Both operations flip a sign and both are written with a single mark, a bar or a minus.`,
        check: `A number and its conjugate have the same real part, so their sum is real and equal to twice that part: $(3 + 2i) + (3 - 2i) = 6$. A number and its negative add to $0$.` },
      { id: 'forgetting-to-conjugate-i', name: `Forgetting to conjugate i`, errorAt: 0,
        what: `A product that contains the factor $i$ is conjugated factor by factor, but the bar is applied to the other factor only, as if $i$ were a real constant.`,
        wrong: [`$\\overline{i(2 + 3i)} = i \\cdot (2 - 3i) = 2i - 3i^2 = 3 + 2i$.`],
        right: [`Every factor is conjugated, and $\\overline{i} = -i$. So $\\overline{i(2 + 3i)} = -i(2 - 3i) = -2i + 3i^2 = -3 - 2i$. Directly, $i(2 + 3i) = 2i + 3i^2 = -3 + 2i$, whose conjugate is $-3 - 2i$.`],
        why: `$i$ looks like a fixed coefficient, and coefficients usually pass through the bar unchanged. Only real coefficients do.`,
        check: `Work out the product first, then flip the sign of its imaginary part. Both routes must give the same number.` },
      { id: 'forgetting-that-i-squared-is-1', name: `Forgetting that i squared is −1`, errorAt: 0,
        what: `In the product $z \\cdot \\bar{z} = (a + bi)(a - bi)$, the difference-of-squares pattern gives $a^2 - (bi)^2$, and $(bi)^2$ is then taken to be $b^2$.`,
        wrong: [`$(3 + 4i)(3 - 4i) = 9 - 16 = -7$.`],
        right: [`$(3 + 4i)(3 - 4i) = 9 - (4i)^2 = 9 - 16i^2 = 9 + 16 = 25$. Since $|3 + 4i| = \\sqrt{9 + 16} = 5$, this is $|3 + 4i|^2 = 25$, as the identity requires.`],
        why: `The real pattern $(x + y)(x - y) = x^2 - y^2$ is applied with $y = 4$ instead of $y = 4i$.`,
        check: `$z \\cdot \\bar{z}$ is never negative. A negative result such as $-7$ shows the slip at once; the answer must equal $a^2 + b^2$.` },
      { id: 'dividing-by-2-instead-of-2i', name: `Dividing by 2 instead of 2i`, errorAt: 1,
        what: `The imaginary part is extracted from $z - \\bar{z} = 2bi$ by halving it, which leaves the term $bi$ instead of the real number $b$.`,
        wrong: [`For $z = 5 - 3i$, $z - \\bar{z} = (5 - 3i) - (5 + 3i) = -6i$,`, `So $Im(z) = \\frac{-6i}{2} = -3i$.`],
        right: [`For $z = 5 - 3i$, $z - \\bar{z} = (5 - 3i) - (5 + 3i) = -6i$,`, `$Im(z) = \\frac{z - \\bar{z}}{2i} = \\frac{-6i}{2i} = -3$.`],
        why: `The formula for the real part divides by $2$, and the imaginary part is often pictured as the whole term $bi$ rather than its coefficient $b$.`,
        check: `$Im(z)$ is always a real number. Read it off directly: in $5 - 3i$ the coefficient of $i$ is $-3$.` },
      { id: 'multiplying-only-the-denominator', name: `Multiplying only the denominator`, errorAt: 0,
        what: `To make the denominator real, it is multiplied by its conjugate, but the numerator is left as it is. The fraction has then been multiplied by $\\bar{z}$ instead of by $\\frac{\\bar{z}}{\\bar{z}} = 1$, so its value changes.`,
        wrong: [`$\\frac{2 + i}{1 + i} \\to \\frac{2 + i}{(1 + i)(1 - i)} = \\frac{2 + i}{2} = 1 + \\frac{1}{2}i$.`],
        right: [`$\\frac{2 + i}{1 + i} = \\frac{(2 + i)(1 - i)}{(1 + i)(1 - i)} = \\frac{2 - 2i + i - i^2}{1 - i^2} = \\frac{3 - i}{2} = \\frac{3}{2} - \\frac{1}{2}i$.`],
        why: `The goal is a real denominator, and the step looks like a repair of the denominator alone.`,
        check: `Multiply the answer by the original denominator; it must give the numerator back. $\\left(\\frac{3}{2} - \\frac{1}{2}i\\right)(1 + i) = \\frac{3}{2} + \\frac{3}{2}i - \\frac{1}{2}i - \\frac{1}{2}i^2 = 2 + i$, while $\\left(1 + \\frac{1}{2}i\\right)(1 + i) = \\frac{1}{2} + \\frac{3}{2}i$.` },
      { id: 'pairing-roots-without-real-coefficients', name: `Pairing roots without real coefficients`, errorAt: 1,
        what: `The conjugate pair theorem is applied to a polynomial with a coefficient that is not real, and the conjugate of a known root is listed as a second root.`,
        wrong: [`$i$ is a root of $z^2 - 2iz - 1$, since $i^2 - 2i \\cdot i - 1 = -1 + 2 - 1 = 0$.`, `So $-i$ is a root too, and the roots are $\\pm i$.`],
        right: [`$i$ is a root of $z^2 - 2iz - 1$, since $i^2 - 2i \\cdot i - 1 = -1 + 2 - 1 = 0$.`, `Substituting $-i$ gives $(-i)^2 - 2i(-i) - 1 = -1 + 2i^2 - 1 = -1 - 2 - 1 = -4$, not $0$. The polynomial is $(z - i)^2$, so $i$ is a double root and $-i$ is not a root. The proof of the theorem needs $\\overline{a_k} = a_k$, and here $\\overline{-2i} = 2i$.`],
        why: `The theorem is remembered as "complex roots come in pairs", without its condition on the coefficients.`,
        check: `Look at every coefficient before pairing roots. If one is not real, substitute the conjugate and see whether it gives $0$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Identity or test', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'always', label: 'Always' },
    ],
    rows: [
      { name: 'Sum with the conjugate', formula: '$z + \\bar{z} = 2\\,\\text{Re}(z) = 2a$', always: 'real',
        sub: 'Isolates the real part of $z$; halving it gives $\\text{Re}(z)$, as [useful identities](!#6) shows.' },
      { name: 'Difference with the conjugate', formula: '$z - \\bar{z} = 2i\\,\\text{Im}(z) = 2bi$', always: 'pure imaginary',
        sub: 'Isolates the imaginary part of $z$; dividing by $2i$ gives $\\text{Im}(z)$, from [useful identities](!#6).' },
      { name: 'Product with the conjugate', formula: '$z \\cdot \\bar{z} = |z|^2 = a^2 + b^2$', always: 'real and non-negative',
        sub: 'The squared modulus, the step that makes [division](!#7) by a complex number work.' },
      { name: 'Modulus of the conjugate', formula: '$|\\bar{z}| = |z|$', always: 'equal to $|z|$',
        sub: 'Confirms that reflection across the real axis keeps the distance from the origin, as [conjugate and modulus](!#4) shows.' },
      { name: 'Real number test', formula: '$\\bar{z} = z$', always: 'true exactly when $z$ is real',
        sub: 'A test for membership in $\\mathbb{R}$, from [classification theorems](!#5).' },
      { name: 'Pure imaginary test', formula: '$\\bar{z} = -z$', always: 'true exactly when $z$ is pure imaginary',
        sub: 'A test for membership in $i\\mathbb{R}$, the imaginary axis, also from [classification theorems](!#5).' },
      { name: 'Unit circle test', formula: '$\\bar{z} = z^{-1}$', always: 'true exactly when $|z| = 1$',
        sub: 'A test for points on the unit circle; the examples in [the definition](!#1) show it for $\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$.' },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the conjugate of a sum" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$' },
    steps: [
      { math: '$z_1 + z_2 = (a + c) + (b + d)i$', tag: 'add', why: 'Let $z_1 = a + bi$ and $z_2 = c + di$' },
      { math: '$\\overline{z_1 + z_2} = (a + c) - (b + d)i$', tag: 'key step', key: true, why: 'Conjugating flips the sign of the imaginary part' },
      { math: '$= (a - bi) + (c - di)$', tag: 'regroup', why: 'Splitting into the parts that came from $z_1$ and from $z_2$' },
      { math: '$= \\bar{z_1} + \\bar{z_2}$', tag: 'conjugates', why: 'Each bracket is a conjugate' },
    ],
    conclusion: { text: '$\\overline{z_1 + z_2} = \\bar{z_1} + \\bar{z_2}$', say: 'The conjugate of a sum equals the sum of the conjugates.' },
  };

  // ProofSteps 2026-11-08: "Multiplying a number by its conjugate" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$z \\cdot \\bar{z} = |z|^2$' },
    steps: [
      { math: '$z \\cdot \\bar{z} = (a + bi)(a - bi)$', tag: 'substitute', why: 'Let $z = a + bi$, so $\\bar{z} = a - bi$' },
      { math: '$= a^2 - abi + abi - b^2i^2$', tag: 'expand', why: 'Direct expansion' },
      { math: '$= a^2 - b^2(-1)$', tag: 'key step', key: true, why: 'The middle terms cancel, and $i^2 = -1$' },
      { math: '$= a^2 + b^2$', tag: 'sign', why: 'The final term becomes positive' },
    ],
    conclusion: { text: '$z \\cdot \\bar{z} = |z|^2$', say: 'The result $a^2 + b^2$ matches the definition $|z|^2 = a^2 + b^2$ exactly.' },
  };

  // ProofSteps 2026-11-08: "Proving the real number test" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$z \\in \\mathbb{R} \\iff z = \\overline{z}$' },
    steps: [
      { math: '$z = a + 0i = a$', tag: 'forward', why: 'Suppose $z$ is real' },
      { math: '$\\bar{z} = a - 0i = a = z$', tag: 'forward', why: 'The conjugate equals the original' },
      { math: '$a + bi = a - bi$', tag: 'reverse', why: 'Suppose $z = \\bar{z}$ and write $z = a + bi$' },
      { math: '$b = -b$', tag: 'key step', key: true, why: 'Comparing imaginary parts' },
      { math: '$2b = 0$', tag: 'solve', why: 'This forces $2b = 0$' },
      { math: '$b = 0$', tag: 'solve', why: 'And thus $b = 0$' },
    ],
    conclusion: { text: '$z = a$ is real', say: 'With zero imaginary part, $z = a$ is real.' },
  };

  // ProofSteps 2026-11-08: "Proving the pure imaginary test" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$z$ is pure imaginary $\\iff \\overline{z} = -z$' },
    steps: [
      { math: '$z = bi$', tag: 'forward', why: 'Suppose $z = bi$ for real $b$' },
      { math: '$\\bar{z} = -bi = -(bi) = -z$', tag: 'forward', why: 'Conjugating flips the sign of $bi$' },
      { math: '$a - bi = -a - bi$', tag: 'reverse', why: 'Suppose $\\bar{z} = -z$ and write $z = a + bi$' },
      { math: '$a = -a$', tag: 'key step', key: true, why: 'Comparing real parts' },
      { math: '$2a = 0$', tag: 'solve', why: 'So $2a = 0$' },
      { math: '$a = 0$', tag: 'solve', why: 'And $a = 0$' },
    ],
    conclusion: { text: '$z = bi$ is pure imaginary', say: 'The number has no real part and is pure imaginary.' },
  };

  // ProofSteps 2026-11-08: "Proving that roots come in conjugate pairs" (chain), from the page's own formulas.
  const proofStepsData5 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'If every $a_k$ is real and $p(z_0) = 0$, then $p(\\bar{z_0}) = 0$' },
    steps: [
      { math: '$\\overline{p(z_0)} = \\overline{a_nz_0^n + \\cdots + a_0}$', tag: 'write out', why: 'Write out the polynomial' },
      { math: '$= a_n\\overline{z_0^n} + \\cdots + a_0$', tag: 'key step', key: true, why: 'Conjugation distributes over sums and products, and $\\overline{a_k} = a_k$ because each coefficient is real' },
      { math: '$= a_n(\\bar{z_0})^n + \\cdots + a_0$', tag: 'powers', why: 'Conjugation distributes over products, so the conjugate of a power is the power of the conjugate' },
      { math: '$= p(\\bar{z_0})$', tag: 'collect', why: 'The same polynomial, evaluated at $\\bar{z_0}$' },
      { math: '$\\overline{p(z_0)} = \\bar{0} = 0$', tag: 'root', why: 'If $p(z_0) = 0$' },
    ],
    conclusion: { text: '$p(\\bar{z_0}) = 0$', say: 'If $z_0$ solves the equation, so does $\\bar{z_0}$.' },
  };

  // SpecialCases 2026-11-09: "How each point reflects" (map), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309',
      caseColors: ['#2563EB', '#06357A', '#B45309', '#475569'], caseInks: ['#2563EB', '#06357A', '#B45309', '#475569'] },
    general: { label: 'Reflection', text: '$\\bar{z} = a - bi$ corresponds to $(a, -b)$' },
    figure: {
      kind: 'plane', xLabel: 'Re', yLabel: 'Im', xAxisCase: 0, yAxisCase: 1,
      points: [
        { x: 5, y: 0, label: '5', case: 0 },
        { x: 0, y: 4, label: '4i', case: 1 }, { x: 0, y: -4, label: '−4i', case: 1 },
        { x: 2, y: 3, label: '2 + 3i', case: 2 }, { x: 2, y: -3, label: '2 − 3i', case: 2 },
      ],
    },
    cases: [
      { name: 'Real axis', when: 'real numbers', rule: '$\\bar{a} = a$', text: 'Points on the mirror remain stationary: $5$ at $(5, 0)$ reflects to the same spot.' },
      { name: 'Imaginary axis', when: 'pure imaginary', rule: '$\\bar{z} = -z$', text: 'Reflection sends each point to the opposite side of the origin: $4i$ at $(0, 4)$ goes to $-4i$ at $(0, -4)$.' },
      { name: 'Off the axes', when: 'above or below', text: 'Every point above the axis has a mirror image below: $2 + 3i$ at $(2, 3)$ reflects to $2 - 3i$ at $(2, -3)$.' },
    ],
  };

  return {
  props:{
    pageTheorems,
    specialCasesData,
    proofStepsData5,
    proofStepsData4,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
      conjugateVsNegation,
    demoUnits,
    conceptIntroFigures,
    conjugateDivisionSteps,
    sectionsContent,
    introContent,
    obj1Table,
    obj3Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Complex Conjugate: Definition & Properties | Learn Math Class",
      description: "Master the complex conjugate: definition, geometric meaning as reflection, properties, the identity z·z̄ = |z|², applications to division, and conjugate pairs in polynomial roots.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/complex-conjugate",
      name: "Complex Conjugate"
    },
  }
}
   }



const compareTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function ComplexConjugatePage({ pageTheorems, specialCasesData, proofStepsData5, proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,conjugateVsNegation, 
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  obj3Table,
  obj5Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures, conjugateDivisionSteps
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Every point in the complex plane has a mirror image across the real axis.`,
        content: [
          `Fold the plane along the horizontal axis. A point above the axis lands on a point below it, at the same distance from the fold, and a point on the axis stays where it is. Each complex number gets a partner this way.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The mirror image of −1 + 4i is −1 − 4i.`,
        content: [
          `$-1 + 4i$ sits one unit left of the origin and four units up. Its mirror image is still one unit left, but four units down: the real part stays, the imaginary part changes sign.`,
          ciTable('mirrorTable'),
        ],
        visual: ciSvg('mirror'),
        caption: `$z = -1 + 4i$ and its mirror image $-1 - 4i$, the same distance from the origin. The same state is on the [conjugate and modulus tool](!/complex-numbers/visual-tools/complex-conjugate).`,
      },
      {
        id: 'forcing',
        lead: `This partner is the one that cancels the imaginary part.`,
        content: [
          `Put the pair together. Adding them cancels the imaginary parts and leaves a real number. Multiplying them gives $(-1)^2 - (4i)^2 = 1 + 16$, again a real number with no $i$ left. Only subtracting keeps the imaginary part, and then it doubles.`,
          ciTable('pairTable'),
          `That is why this partner comes up so often: it is how an $i$ is removed from a sum, a product or a denominator.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [complex conjugate](!/complex-numbers/definitions#complex_conjugate) of $z = a + bi$ is $a - bi$: the same real part, the opposite imaginary part.`,
        formula: [
          `@academic[formula_callout:Complex Conjugate
$$\\overline{z} = a - bi \\quad \\text{for} \\;\\; z = a + bi$$
/complex-numbers/formulas#complex_conjugate]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
        ],
        footer: `So the conjugate of $-1 + 4i$ is $-1 - 4i$ — its mirror image.`,
      },
      {
        id: 'kind',
        lead: `Conjugation is an operation: it takes one complex number and returns another.`,
        content: [
          `The operation preserves the real part $a$ exactly while reversing the sign of the imaginary part. Where the original number has $+bi$, the conjugate has $-bi$. Where the original has $-bi$, the conjugate has $+bi$. Only the vertical component changes; the horizontal component remains untouched.`,
          `Concrete examples illustrate the pattern. The conjugate of $3 + 2i$ is $3 - 2i$. The conjugate of $-1 - 4i$ is $-1 + 4i$ — the negative imaginary part becomes positive. The conjugate of $5$ (a real number, written as $5 + 0i$) is simply $5$ — with no imaginary part to flip, nothing changes. The conjugate of $7i$ (pure imaginary, written as $0 + 7i$) is $-7i$ — the entire number negates because the real part contributes nothing.`,
          <DiagramFrame
            key={'feature-matrix-complex-conjugate-summary-what-z-matrix'}
            id="complex-conjugate-summary-what-z-matrix"
            title="Summary: What z̄ Tells You About z"
            source="/complex-numbers/complex-conjugate"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'caveat',
        lead: `Two things to keep apart: the conjugate is not the negative, and it has two names.`,
        content: [
          `The conjugate is not the same as negation. The negative of $3 + 2i$ is $-3 - 2i$, changing both signs. The conjugate $3 - 2i$ changes only the imaginary sign. Confusing these operations leads to errors, particularly when manipulating equations involving both.`,
          `Two notations appear in mathematical literature. The overline $\\bar{z}$ dominates pure mathematics and most textbooks. The asterisk $z^*$ appears frequently in physics and engineering, particularly in quantum mechanics and signal processing. Both symbols denote the identical operation. This text uses the overline convention, but readers should recognize both forms as equivalent — both are listed among the [complex number symbols](!/math-symbols/complex-numbers).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the reflection picture, the properties of the conjugate, its link to the modulus, and its use in division and in polynomials.`,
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
          <DiagramFrame
            key={'obj1-compare'}
            id="conjugate-vs-negation"
            title="Conjugate vs negation"
            source="/complex-numbers/complex-conjugate"
            before={`Two sign changes that are easy to mix up. The card shows which sign each one touches.`}
            after={`Only the imaginary sign flips under the bar; negation flips both.`}
          >
            <ConceptCompare data={conjugateVsNegation} variant="confused" theme={compareTheme} />
          </DiagramFrame>,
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
            current={'/complex-numbers/complex-conjugate'}
          />,
                  <div key={'unit-geom'} dangerouslySetInnerHTML={{ __html: demoUnits.geom }} />,
          `Every algebraic property of the conjugate below is a consequence of this reflection.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'special-cases-conjugate-reflection-special-cases'}
            id="conjugate-reflection-special-cases"
            title="How each point reflects"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"The reflection cases described above, on the plane. Hover a case to find its points, or a point to find its case."}
            after={"Only points on the mirror, the real numbers, stay fixed; on the imaginary axis the reflection is the same as negation."}
          >
            <SpecialCases data={specialCasesData} variant="map" />
          </DiagramFrame>,
          sectionsContent.obj2.afterCases,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-conjugate-properties'} id="conjugate-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-conjugate-of-a-sum-proof'}
            id="conjugate-of-a-sum-proof"
            title="Proving the conjugate of a sum"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"The proof of additivity above, one step per row, with the reason for each."}
            after={"Conjugation only flips the sign of the imaginary part, so it makes no difference whether it happens before or after the addition."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
          <DiagramFrame
            key={'feature-matrix-complex-conjugate-fundamental-properties-matrix'}
            id="complex-conjugate-fundamental-properties-matrix"
            title="Fundamental Properties"
            source="/complex-numbers/complex-conjugate"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Conjugation passes through every arithmetic operation, so conjugating an expression means conjugating each of its pieces.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-conjugate-and-modulus'} id="conjugate-and-modulus" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-conjugate-modulus-identity-proof'}
            id="conjugate-modulus-identity-proof"
            title="Multiplying a number by its conjugate"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"The expansion above, split at each equals sign, with the reason for every step."}
            after={"The cancelling middle terms make the product real, and $i^2 = -1$ makes it non-negative."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
                  <div key={'unit-product'} dangerouslySetInnerHTML={{ __html: demoUnits.product }} />,
          `The identity gives the modulus without a square root, which is why it appears in every division.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'proof-steps-real-number-conjugate-test-proof'}
            id="real-number-conjugate-test-proof"
            title="Proving the real number test"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"Both directions of the proof above: first from a real $z$ to $z = \\bar{z}$, then back from $z = \\bar{z}$ to a real $z$."}
            after={"The reverse direction turns on one comparison: an imaginary part equal to its own negative can only be $0$."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <DiagramFrame
            key={'proof-steps-pure-imaginary-conjugate-test-proof'}
            id="pure-imaginary-conjugate-test-proof"
            title="Proving the pure imaginary test"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"The same two directions for the second theorem, this time comparing real parts."}
            after={"Comparing real parts instead of imaginary parts is the only change from the real number test."}
          >
            <ProofSteps data={proofStepsData4} variant="chain" />
          </DiagramFrame>,
          <DiagramFrame
            key={'feature-matrix-complex-conjugate-classification-theorems-matrix'}
            id="complex-conjugate-classification-theorems-matrix"
            title="Classification Theorems"
            source="/complex-numbers/complex-conjugate"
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
                  <div key={'unit-conjugatePair'} dangerouslySetInnerHTML={{ __html: demoUnits.conjugatePair }} />,
          `Halving the sum and dividing the difference by 2i gives Re(z) = 3 and Im(z) = 2 back.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-division'} dangerouslySetInnerHTML={{ __html: demoUnits.division }} />,
          `Without the conjugate there would be no way to write a quotient in standard form.`,
          <DiagramFrame
            key={'obj7-diagram'}
            id="conjugate-division-steps"
            title="Dividing (3 + 2i) by (1 − 4i)"
            source="/complex-numbers/complex-conjugate"
            before={"The section's complete example, one move at a time. Watch the denominator: the conjugate turns it into the real number $17$."}
            after={"The same moves work for any quotient: the denominator always becomes $|z|^2$, here $1^2 + 4^2 = 17$, and the result lands in [standard form](!/complex-numbers/algebraic-form) $a + bi$."}
          >
            <BeforeAfter
              data={conjugateDivisionSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-conjugate-root-theorem'} id="conjugate-root-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-conjugate-root-theorem-proof'}
            id="conjugate-root-theorem-proof"
            title="Proving that roots come in conjugate pairs"
            source="/complex-numbers/complex-conjugate"
            related={false}
            before={"The conjugation chain above, split at each equals sign, then the step from $p(z_0) = 0$ to $p(\\bar{z_0}) = 0$."}
            after={"Real coefficients are what make it work: since $\\overline{a_k} = a_k$, conjugating the value of $p$ only conjugates its input."}
          >
            <ProofSteps data={proofStepsData5} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
          `@academic[punchline:Real coefficients force non-real roots into mirror pairs, and each pair multiplies into a real quadratic factor.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'formula-summary'}
            id="complex-conjugate-formula-summary"
            title="Conjugate identities and tests"
            source="/complex-numbers/complex-conjugate"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.obj9.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="complex-conjugate-pitfalls"
            title="Common pitfalls with the complex conjugate"
            source="/complex-numbers/complex-conjugate"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Complex Conjugate</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/complex-conjugate" />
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