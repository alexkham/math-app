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
//   "complex plane",
//   "Argand diagram",
//   "geometric representation complex numbers",
//   "plot complex numbers",
//   "real axis imaginary axis",
//   "complex number as vector",
//   "visualize complex numbers",
//   "complex plane quadrants",
//   "conjugate reflection",
//   "complex number coordinates",
//   "vector addition complex numbers",
//   "complex multiplication rotation",
//   "modulus distance",
//   "complex numbers two dimensions",
//   "graphing complex numbers"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj3 — aggregation: regions of the complex plane
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Region</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Re(z)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Im(z)</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant I&nbsp;&nbsp;<span style="font-size: 13px;">(upper right)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 + 2i at (3, 2)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant II&nbsp;&nbsp;<span style="font-size: 13px;">(upper left)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i at (−1, 4)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant III&nbsp;&nbsp;<span style="font-size: 13px;">(lower left)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−2 − 3i at (−2, −3)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant IV&nbsp;&nbsp;<span style="font-size: 13px;">(lower right)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 − i at (2, −1)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real axis&nbsp;&nbsp;<span style="font-size: 13px;">(excluding origin)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">= 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 at (5, 0);&nbsp;&nbsp;−π at (−π, 0)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Imaginary axis&nbsp;&nbsp;<span style="font-size: 13px;">(excluding origin)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">= 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3i at (0, 3);&nbsp;&nbsp;−2i at (0, −2)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Origin&nbsp;&nbsp;<span style="font-size: 13px;">(on both axes)</span></td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">= 0</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">= 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">0 at (0, 0) — the only such point</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: conjugate reflection examples
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">z</th>
//       <th style="${tableHeaders.aggregation}">Point (a, b)</th>
//       <th style="${tableHeaders.aggregation}">z̄</th>
//       <th style="${tableHeaders.aggregation}">Point of z̄</th>
//       <th style="${tableHeaders.aggregation}">Geometric note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 + 3i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2, 3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 − 3i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2, −3)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper half-plane → lower half-plane, same x</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 + 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, 4)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 − 4i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, −4)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q2 reflects to Q3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5&nbsp;&nbsp;<span style="font-size: 13px;">(real)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fixed — points on the mirror (real axis) don't move</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3i&nbsp;&nbsp;<span style="font-size: 13px;">(pure imaginary)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">(0, 3)</td>
//       <td style="padding: 12px 15px; color: #34495e;">−3i</td>
//       <td style="padding: 12px 15px; color: #34495e;">(0, −3)</td>
//       <td style="padding: 12px 15px; color: #34495e;">reflects to its negative; z̄ = −z</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — aggregation: special-case multiplications (rotation and scaling)
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Multiply by</th>
//       <th style="${tableHeaders.aggregation}">Geometric action</th>
//       <th style="${tableHeaders.aggregation}">Effect on 2 + i</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k &gt; 0&nbsp;&nbsp;<span style="font-size: 13px;">(positive real)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by k along the same ray; no rotation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 · (2 + i) = 6 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(3× longer, same direction)</span></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 180° (reflect through origin)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(2 + i) = −2 − i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 90° counterclockwise</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · (2 + i) = 2i + i² = −1 + 2i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 90° clockwise</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−i · (2 + i) = 1 − 2i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">iⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(integer n)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate by n · 90° counterclockwise</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cycles: 2 + i → −1 + 2i → −2 − i → 1 − 2i → 2 + i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">general z = r · cis(θ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">scale by r, rotate by θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">lengths multiply, arguments add</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — summary capstone: algebra ↔ geometry translation
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Algebraic object / operation</th>
//       <th style="${tableHeaders.summary}">Geometric meaning in the complex plane</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complex number&nbsp;&nbsp;z = a + bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point at (a, b), or vector from the origin to (a, b)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Re(z), Im(z)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal and vertical coordinates</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus&nbsp;&nbsp;|z| = √(a² + b²)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distance from origin to z (Pythagorean theorem on (a, b))</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|z₁ − z₂|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distance between the two points z₁ and z₂</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ + z₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector sum via parallelogram / tip-to-tail rule</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ − z₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector from z₂ to z₁ (displacement between points)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄&nbsp;&nbsp;(conjugate)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection of z across the real axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection through the origin (rotation by 180°)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k · z&nbsp;&nbsp;(k a positive real)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by factor k along the same ray from the origin</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">i · z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate z by 90° counterclockwise about the origin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ · z₂</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by |z₂|, rotate by arg(z₂); moduli multiply, arguments add</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z₁ ⁄ z₂</td>
//       <td style="padding: 12px 15px; color: #34495e;">scale by 1⁄|z₂|, rotate by −arg(z₂); moduli divide, arguments subtract</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

//     const sectionsContent={
// obj0: {
//   title: `Key Terms`,
//   content: `
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — the two-dimensional plane for plotting complex numbers
// - [Modulus](!/complex-numbers/definitions#modulus) — distance from the origin to a point
// - [Argument](!/complex-numbers/definitions#argument) — angle from the positive real axis
// - [Real Part](!/complex-numbers/definitions#real_part) — horizontal coordinate in the complex plane
// - [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — vertical coordinate in the complex plane`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `From Algebra to Geometry`,
//   before: ``,
//   content: `The [algebraic form](!/complex-numbers/algebraic-form) $z = a + bi$ contains two real numbers: the real part $a$ and the imaginary part $b$. Two numbers naturally suggest two dimensions. Rather than confining complex numbers to a line, we grant them an entire plane — a flat surface where horizontal position encodes the real part and vertical position encodes the imaginary part.

// The correspondence is direct: the complex number $z = a + bi$ maps to the point with coordinates $(a, b)$. The number $4 + 3i$ becomes the point $(4, 3)$, located four units right of the origin and three units up. The number $-2 + i$ becomes $(-2, 1)$, sitting in the second quadrant. Every complex number finds a home at exactly one point, and every point in the plane represents exactly one complex number.

// This visualization carries a historical name: the Argand diagram, honoring Jean-Robert Argand, who published the geometric interpretation in 1806. Other mathematicians including Caspar Wessel and Carl Friedrich Gauss developed similar ideas independently. The plane itself is called the complex plane, and its two axes receive names reflecting their contents — the real axis runs horizontally, the imaginary axis runs vertically.

// The identification of complex numbers with points transforms algebra into geometry. Questions about numbers become questions about locations. Properties of operations become properties of movements. The entire machinery of coordinate geometry — distance, angle, reflection, rotation — applies immediately to complex arithmetic, providing visual intuition that pure symbolism cannot offer.`,
//   after: ``,
//   link: '',
// },

 

//     obj2: {
//   title: `The Two Axes`,
//   before: ``,
//   content: `The complex plane organizes itself around two perpendicular lines passing through the origin. These axes partition the plane and provide reference directions for locating every complex number.

// The horizontal axis carries the real numbers. Every point on this line has coordinates $(a, 0)$, corresponding to complex numbers of the form $z = a + 0i = a$. The integers $-3, -2, -1, 0, 1, 2, 3$ appear at their familiar positions stretching left and right. Irrational values like $\\sqrt{2}$ and $\\pi$ occupy their proper locations. The entire real number line, in all its infinite extent, embeds as the horizontal axis of the complex plane.

// The vertical axis carries the [pure imaginary numbers](!/complex-numbers/imaginary-numbers). Every point on this line has coordinates $(0, b)$, corresponding to complex numbers $z = 0 + bi = bi$. The number $i$ sits one unit above the origin; $2i$ sits two units up; $-3i$ sits three units down. No real numbers appear on this axis except at the origin itself.

// The origin occupies a singular position in this structure. Located at $(0, 0)$, it represents the complex number $0 = 0 + 0i$. This point lies on both axes simultaneously — it belongs to the real numbers (having zero imaginary part) and to the pure imaginary numbers (having zero real part). No other point shares this dual membership. The origin serves as the reference for all measurements: distances emanate from it, angles open from the positive real axis through it, and the entire coordinate system centers upon it.

// Every other complex number — those with both $a \\neq 0$ and $b \\neq 0$ — lives off both axes, somewhere in the interior of one of the four quadrants.`,
//   after: ``,
//   link: '',
// },
  
  

//     obj3: {
//   title: `Plotting Complex Numbers`,
//   before: ``,
//   content: `Placing a complex number on the plane requires reading its real and imaginary parts as horizontal and vertical coordinates. The process mirrors plotting ordered pairs in elementary coordinate geometry, with the complex notation providing a different packaging of the same information.

// Consider $z = 3 + 2i$. The real part $3$ dictates movement three units right from the origin. The imaginary part $2$ dictates movement two units up. The point $(3, 2)$ marks the location. For $z = -1 + 4i$, move one unit left and four units up to reach $(-1, 4)$. For $z = -2 - 3i$, move two units left and three units down to reach $(-2, -3)$ in the third quadrant.

// The four quadrants organize complex numbers by the signs of their components. The first quadrant (upper right) contains numbers with positive real and positive imaginary parts. The second quadrant (upper left) holds numbers with negative real parts but positive imaginary parts. The third quadrant (lower left) contains both parts negative. The fourth quadrant (lower right) has positive real parts with negative imaginary parts. Knowing the quadrant immediately reveals the sign pattern of a complex number.

// Special cases occupy the axes rather than the quadrants. Real numbers like $5$ appear at $(5, 0)$ on the horizontal axis. Pure imaginary numbers like $-2i$ appear at $(0, -2)$ on the vertical axis. These numbers have one zero component, placing them precisely on the boundary between quadrants rather than inside any particular region.

// Complex numbers expressed differently may occupy the same point. The number $\\frac{6}{2} + \\frac{8}{4}i$ simplifies to $3 + 2i$ and plots at $(3, 2)$ regardless of how the components were originally written. The geometric location depends only on the final real values of $Re(z)$ and $Im(z)$ — the [extraction marks](!/complex-numbers/algebraic-form#2) — not on the form of the expression.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `Complex Numbers as Vectors`,
//   before: ``,
//   content: `Points in the plane sit motionless at fixed locations. Vectors capture something more dynamic — they encode magnitude and direction, representing displacement rather than mere position. Complex numbers admit both interpretations, and the vector viewpoint proves especially powerful for understanding arithmetic operations.

// The complex number $z = a + bi$ can be viewed as an arrow beginning at the origin and ending at the point $(a, b)$. The horizontal component $a$ describes rightward displacement; the vertical component $b$ describes upward displacement. Together they determine both where the vector points and how long it extends. The number $4 + 3i$ becomes an arrow reaching to $(4, 3)$, angled upward and to the right with a length computable from its components.

// Vector addition follows the parallelogram rule, also known as tip-to-tail addition. Given two vectors $z_1$ and $z_2$, place the tail of $z_2$ at the head of $z_1$. The sum $z_1 + z_2$ stretches from the origin to the final endpoint. Algebraically, $(a + bi) + (c + di) = (a + c) + (b + d)i$ adds components separately — and geometrically, this matches exactly how vectors combine through the parallelogram construction.

// Subtraction reverses the second vector before adding. To compute $z_1 - z_2$, flip $z_2$ to point in the opposite direction and then add. The result connects the two points in the plane, giving the displacement from $z_2$ to $z_1$. The [modulus](!/complex-numbers/absolute-value) of $z_1 - z_2$ measures the distance between them.

// The vector interpretation makes the [modulus](!/complex-numbers/absolute-value) geometrically obvious. The length of the arrow from the origin to $(a, b)$ follows from the Pythagorean theorem: $|z| = \\sqrt{a^2 + b^2}$. This is simply the distance formula applied to a vector's components, revealing modulus as nothing more exotic than length.`,
//   after: ``,
//   link: '',
// },

 

//     obj5: {
//   title: `Visualizing the Conjugate`,
//   before: ``,
//   content: `The [conjugate](!/complex-numbers/complex-conjugate) operation gains immediate clarity in the geometric setting. For $z = a + bi$, the conjugate $\\bar{z} = a - bi$ preserves the real part while negating the imaginary part. On the plane, this transforms the point $(a, b)$ into $(a, -b)$ — the same horizontal coordinate, opposite vertical coordinate.

// This transformation has a name: reflection across the real axis. The real axis acts as a mirror. Points above the axis map to corresponding points below; points below map to points above. Points on the real axis itself — the real numbers — remain fixed in place, unmoved by conjugation because they have no imaginary component to negate.

// Concrete examples illustrate the reflection. The number $z = 2 + 3i$ sits at $(2, 3)$, two units right and three units up. Its conjugate $\\bar{z} = 2 - 3i$ sits at $(2, -3)$, the same distance right but now three units down. Draw both points and the horizontal axis, and the mirror symmetry becomes unmistakable. Similarly, $z = -1 + 4i$ at $(-1, 4)$ reflects to $\\bar{z} = -1 - 4i$ at $(-1, -4)$.

// The reflection perspective explains several algebraic facts geometrically. Taking the conjugate twice returns to the original point — reflecting across the same mirror twice restores every point to its starting position, confirming $\\overline{\\bar{z}} = z$. A number equals its own conjugate precisely when reflection leaves it unchanged, which happens only for points on the mirror itself — the real numbers. A number equals the negative of its conjugate when it lies on the imaginary axis, equidistant above and below the origin.`,
//   after: ``,
//   link: '',
// },
   

//     obj6: {
//   title: `The Lack of Order in $\\mathbb{C}$`,
//   before: ``,
//   content: `Real numbers line up in sequence. Given any two distinct reals, one is larger and one is smaller. The relation "less than" totally orders $\\mathbb{R}$, allowing comparison between any pair of elements. This ordering underlies much of real analysis — limits approach from below or above, intervals have left and right endpoints, and functions increase or decrease.

// Complex numbers refuse such arrangement. No consistent definition of "less than" extends from $\\mathbb{R}$ to $\\mathbb{C}$ while preserving the essential properties we expect from an ordering. The question "Is $3 + 2i$ greater than $1 + 5i$?" has no meaningful answer. Neither number dominates the other in any standard sense.

// The geometry reveals why ordering fails. Real numbers occupy a one-dimensional line where direction determines comparison — rightward means greater, leftward means lesser. Complex numbers fill a two-dimensional plane where points spread in all directions. No single direction consistently represents "greater than" without privileging some numbers arbitrarily over others. Should $3 + 2i$ exceed $1 + 5i$ because it lies further right, or should $1 + 5i$ exceed $3 + 2i$ because it lies further up? Neither choice maintains logical consistency across all pairs.

// One meaningful comparison survives: the [modulus](!/complex-numbers/absolute-value) provides a measure of size. The modulus $|z| = \\sqrt{a^2 + b^2}$ gives the distance from the origin to the point. We can legitimately say $|3 + 4i| = 5$ exceeds $|1 + i| = \\sqrt{2}$ because $5 > \\sqrt{2}$. But modulus compares magnitudes, not the numbers themselves. Multiple complex numbers share the same modulus — every point on a circle centered at the origin has identical modulus — so comparing distances cannot substitute for a full ordering.`,
//   after: ``,
//   link: '',
// },
   

//     obj7: {
//   title: `Visualizing Operations`,
//   before: ``,
//   content: `Arithmetic operations on complex numbers translate into geometric actions on the plane. This correspondence provides visual intuition that algebraic manipulation alone cannot offer, and it foreshadows the deeper connections explored in [trigonometric](!/complex-numbers/trigonometric-form) and [exponential](!/complex-numbers/exponential-form) forms.

// Addition performs vector combination. Given $z_1$ and $z_2$ as arrows from the origin, their sum $z_1 + z_2$ completes the parallelogram formed by the two arrows. Equivalently, translate $z_2$ so its tail sits at the head of $z_1$; the sum extends from the origin to the new head of $z_2$. This tip-to-tail construction matches the component-wise addition $(a + c) + (b + d)i$ with perfect precision.

// Subtraction measures displacement between points. The difference $z_1 - z_2$ represents the vector pointing from $z_2$ to $z_1$. Its modulus $|z_1 - z_2|$ gives the distance between the two complex numbers. In navigation terms, subtraction answers "how far and in what direction must I travel from $z_2$ to reach $z_1$?"

// Multiplication introduces richer geometry involving both scaling and rotation. Multiplying by a positive real number stretches or shrinks the vector without changing its direction — $2z$ points the same way as $z$ but twice as far from the origin. Multiplying by $-1$ rotates the vector by $180°$, flipping it to the opposite side of the plane. Multiplying by $i$ rotates $90°$ counterclockwise: the number $1$ becomes $i$, $i$ becomes $-1$, $-1$ becomes $-i$, and $-i$ returns to $1$.

// General multiplication combines rotation with scaling. The product $z_1 \\cdot z_2$ has modulus $|z_1||z_2|$ — the lengths multiply. Its angle from the positive real axis equals the sum of the individual angles — the rotations add. This geometric description anticipates the [trigonometric form](!/complex-numbers/trigonometric-form), where multiplication becomes transparently simple: multiply magnitudes, add angles.`,
//   after: ``,
//   link: '',
// },
//     obj8:{
//       title:`Summary: Algebra ↔ Geometry Translation`,
//       content:`Every complex-number concept introduced on this page has both an algebraic statement and a geometric counterpart. The table below collects them as a single algebra-to-geometry translation reference — coordinates, distances, vector sums, reflections, rotations, and scalings — so the algebraic side and its geometric meaning sit next to each other for quick lookup.`,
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
//   title: "Seeing Numbers in Two Dimensions",
//   content: `
//   Algebra defines complex numbers through symbols and operations, but geometry gives them shape and position. Every complex number corresponds to a unique point in a two-dimensional plane, transforming abstract expressions like $3 + 2i$ into visible locations we can plot, measure, and manipulate. This geometric perspective revolutionizes how we understand complex arithmetic — addition becomes vector combination, conjugation becomes reflection, and the [modulus](!/complex-numbers/absolute-value) becomes distance.
//   `
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is the complex plane?",
//     answer: "The complex plane is a two-dimensional coordinate system where every complex number z = a + bi corresponds to a unique point (a, b). The horizontal axis represents real numbers and the vertical axis represents imaginary numbers. It is also called the Argand diagram."
//   },
//   obj2: {
//     question: "What is an Argand diagram?",
//     answer: "An Argand diagram is another name for the complex plane, honoring Jean-Robert Argand who published the geometric interpretation in 1806. It visualizes complex numbers as points where the horizontal position gives the real part and the vertical position gives the imaginary part."
//   },
//   obj3: {
//     question: "How do you plot a complex number on the complex plane?",
//     answer: "To plot z = a + bi, move 'a' units horizontally (right if positive, left if negative) and 'b' units vertically (up if positive, down if negative). The complex number 3 + 2i becomes the point (3, 2), located 3 units right and 2 units up from the origin."
//   },
//   obj4: {
//     question: "What are the real axis and imaginary axis?",
//     answer: "The real axis is the horizontal axis of the complex plane, containing all real numbers at points (a, 0). The imaginary axis is the vertical axis, containing all pure imaginary numbers at points (0, b). They intersect at the origin, which represents zero."
//   },
//   obj5: {
//     question: "Why is zero both real and pure imaginary?",
//     answer: "Zero, written as 0 = 0 + 0i, is the only number that lies on both axes simultaneously. It has zero imaginary part (making it real) and zero real part (making it pure imaginary). The origin (0, 0) is where the real and imaginary axes cross."
//   },
//   obj6: {
//     question: "How are complex numbers like vectors?",
//     answer: "A complex number z = a + bi can be viewed as a vector (arrow) from the origin to the point (a, b). The horizontal component is a, the vertical component is b. Vector addition of complex numbers follows the parallelogram rule, matching algebraic addition exactly."
//   },
//   obj7: {
//     question: "What is the geometric meaning of complex addition?",
//     answer: "Complex addition corresponds to vector addition using the parallelogram or tip-to-tail rule. Place the tail of z₂ at the head of z₁; the sum extends from the origin to the new endpoint. This matches the algebraic rule (a+c) + (b+d)i perfectly."
//   },
//   obj8: {
//     question: "What does the conjugate look like geometrically?",
//     answer: "The conjugate z̄ of z = a + bi is a reflection across the real axis. The point (a, b) maps to (a, -b) — same horizontal position, opposite vertical position. The real axis acts as a mirror, with points above reflecting to corresponding points below."
//   },
//   obj9: {
//     question: "Why can't complex numbers be ordered like real numbers?",
//     answer: "Real numbers form a one-dimensional line where 'rightward means greater.' Complex numbers fill a two-dimensional plane with no consistent direction for 'greater than.' We cannot say whether 3+2i or 1+5i is larger because neither dominates in a meaningful way."
//   },
//   obj10: {
//     question: "Can you compare complex numbers at all?",
//     answer: "While z₁ < z₂ is meaningless, you can compare moduli. The modulus |z| measures distance from the origin, so |3+4i| = 5 exceeds |1+i| = √2. However, many different complex numbers share the same modulus (all points on a circle), so this doesn't provide a full ordering."
//   },
//   obj11: {
//     question: "What is the geometric meaning of the modulus?",
//     answer: "The modulus |z| = √(a² + b²) is the distance from the origin to the point (a, b) in the complex plane. It equals the length of the vector representing z. The Pythagorean theorem directly yields this formula from the horizontal and vertical components."
//   },
//   obj12: {
//     question: "What does multiplication by i do geometrically?",
//     answer: "Multiplying by i rotates a complex number 90° counterclockwise around the origin. The number 1 becomes i, i becomes -1, -1 becomes -i, and -i returns to 1. This rotation property is fundamental to understanding complex multiplication geometrically."
//   },
//   obj13: {
//     question: "What is the geometric meaning of complex multiplication?",
//     answer: "Complex multiplication combines scaling and rotation. The product z₁·z₂ has modulus |z₁||z₂| (lengths multiply) and its angle from the positive real axis equals the sum of the individual angles (rotations add). Multiply magnitudes, add angles."
//   },
//   obj14: {
//     question: "What is the geometric meaning of subtraction z₁ - z₂?",
//     answer: "The difference z₁ - z₂ represents the vector pointing from z₂ to z₁. Its modulus |z₁ - z₂| gives the distance between the two complex numbers in the plane. Subtraction answers: how far and in what direction from z₂ to reach z₁?"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Geometric Representation of Complex Numbers",
//     "description": "Learn to visualize complex numbers on the complex plane (Argand diagram). Plot points, understand vectors, see conjugates as reflections, and discover why complex numbers can't be ordered.",
//     "url": "https://www.learnmathclass.com/complex-numbers/geometric-representation",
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
//       "name": "Complex Plane and Argand Diagram"
//     },
//     "teaches": [
//       "The complex plane and Argand diagram",
//       "Real axis and imaginary axis structure",
//       "Plotting complex numbers as points",
//       "Vector interpretation of complex numbers",
//       "Conjugate as reflection across the real axis",
//       "Why complex numbers cannot be ordered",
//       "Geometric meaning of complex operations",
//       "Algebra-to-geometry translation across all complex-number concepts"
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
//         "name": "Geometric Representation",
//         "item": "https://www.learnmathclass.com/complex-numbers/geometric-representation"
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
//     obj5Table,
//     obj7Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Complex Plane & Argand Diagram: Visualize ℂ | Learn Math Class",
//       description: "Learn to visualize complex numbers on the complex plane (Argand diagram). Plot points, understand vectors, see conjugates as reflections, and discover why complex numbers can't be ordered.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/geometric-representation",
//       name: "Geometric Representation of Complex Numbers"
//     },
//   }
// }
//    }

// export default function GeometricRepresentationPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Representation</h1>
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
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import complexExplorerDiagrams from '@/app/components/calculators/complex-numbers/complexExplorerDiagrams'
import complexAddSubDiagrams from '@/app/components/calculators/complex-numbers/complexAddSubDiagrams'
import conjugateModulusDiagrams from '@/app/components/calculators/complex-numbers/conjugateModulusDiagrams'
import complexMultiplicationDiagrams from '@/app/components/calculators/complex-numbers/complexMultiplicationDiagrams'
import renderFunctionPlotV2 from '@/app/utils/illustrations/functions/graphs/functionPlot.v2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Complex numbers as points and vectors on the complex plane (Argand diagram). The page shows how to plot a + bi on the real and imaginary axes, read numbers as vectors, see the conjugate as a reflection and operations as geometric moves, and explains why complex numbers cannot be ordered.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="35.0" x2="72" y2="35.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="64" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="33.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><line x1="40" y1="35" x2="67" y2="13.400000000000002" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="65,11.900000000000002 65,17.900000000000002 69,14.900000000000002" fill="#185FA5"/><line x1="67" y1="13.400000000000002" x2="67" y2="35" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="67" y1="13.400000000000002" x2="40" y2="13.400000000000002" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="67" y="43" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">a</text><text x="35" y="15.400000000000002" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">b</text><circle cx="67" cy="13.400000000000002" r="2.4" fill="#854F0B"/><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">points and vectors</text></svg>`,
}

// FormulaSheet (grouped) 2026-11-18: replaces the table summaryTable (algebraic object or operation and its geometric meaning in the complex plane); the twelve rows and their wording come from the table, grouped into four families.
const algebraToGeometrySheet = {
  groups: [
    { id: 'points', name: 'Points and distances', pairs: [
      [{ formula: '$z = a + bi$', text: 'point at $(a, b)$, or vector from the origin to $(a, b)$' },
       { formula: '$\\operatorname{Re}(z),\\ \\operatorname{Im}(z)$', text: 'horizontal and vertical coordinates' }],
      [{ formula: '$|z| = \\sqrt{a^2 + b^2}$', text: 'distance from origin to $z$ (Pythagorean theorem on $(a, b)$)' },
       { formula: '$|z_1 - z_2|$', text: 'distance between the two points $z_1$ and $z_2$' }],
    ] },
    { id: 'sums', name: 'Sums and differences', pairs: [
      [{ formula: '$z_1 + z_2$', text: 'vector sum via parallelogram / tip-to-tail rule' },
       { formula: '$z_1 - z_2$', text: 'vector from $z_2$ to $z_1$ (displacement between points)' }],
    ] },
    { id: 'reflections', name: 'Reflections', pairs: [
      [{ formula: '$\\bar{z}$', text: 'conjugate: reflection of $z$ across the real axis' },
       { formula: '$-z$', text: 'reflection through the origin (rotation by $180^\\circ$)' }],
    ] },
    { id: 'scaling', name: 'Scaling and rotation', pairs: [
      [{ formula: '$k \\cdot z$', text: '$k$ a positive real: scale by factor $k$ along the same ray from the origin' },
       { formula: '$i \\cdot z$', text: 'rotate $z$ by $90^\\circ$ counterclockwise about the origin' }],
      [{ formula: '$z_1 \\cdot z_2$', text: 'scale by $|z_2|$, rotate by $\\arg(z_2)$; moduli multiply, arguments add' },
       { formula: '$\\dfrac{z_1}{z_2}$', text: 'scale by $\\frac{1}{|z_2|}$, rotate by $-\\arg(z_2)$; moduli divide, arguments subtract' }],
    ] },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Plotting Complex Numbers"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Region","features":[{"id":"c1","name":"Re(z)","type":"text"},{"id":"c2","name":"Im(z)","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Quadrant I (upper right)","values":{"c1":"> 0","c2":"> 0","c3":"3 + 2i at (3, 2)"}},{"id":"r2","name":"Quadrant II (upper left)","values":{"c1":"< 0","c2":"> 0","c3":"−1 + 4i at (−1, 4)"}},{"id":"r3","name":"Quadrant III (lower left)","values":{"c1":"< 0","c2":"< 0","c3":"−2 − 3i at (−2, −3)"}},{"id":"r4","name":"Quadrant IV (lower right)","values":{"c1":"> 0","c2":"< 0","c3":"2 − i at (2, −1)"}},{"id":"r5","name":"Real axis (excluding origin)","values":{"c1":"≠ 0","c2":"= 0","c3":"5 at (5, 0); −π at (−π, 0)"}},{"id":"r6","name":"Imaginary axis (excluding origin)","values":{"c1":"= 0","c2":"≠ 0","c3":"3i at (0, 3); −2i at (0, −2)"}},{"id":"r7","name":"Origin (on both axes)","values":{"c1":"= 0","c2":"= 0","c3":"0 at (0, 0) — the only such point"}}]};
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Visualizing Operations"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Multiply by","features":[{"id":"c1","name":"Geometric action","type":"text"},{"id":"c2","name":"Effect on 2 + i","type":"text"}],"items":[{"id":"r1","name":"k > 0 (positive real)","values":{"c1":"scale by k along the same ray; no rotation","c2":"3 · (2 + i) = 6 + 3i (3× longer, same direction)"}},{"id":"r2","name":"−1","values":{"c1":"rotate 180° (reflect through origin)","c2":"−(2 + i) = −2 − i"}},{"id":"r3","name":"i","values":{"c1":"rotate 90° counterclockwise","c2":"i · (2 + i) = 2i + i² = −1 + 2i"}},{"id":"r4","name":"−i","values":{"c1":"rotate 90° clockwise","c2":"−i · (2 + i) = 1 − 2i"}},{"id":"r5","name":"iⁿ (integer n)","values":{"c1":"rotate by n · 90° counterclockwise","c2":"cycles: 2 + i → −1 + 2i → −2 − i → 1 − 2i → 2 + i"}},{"id":"r6","name":"general z = r · cis(θ)","values":{"c1":"scale by r, rotate by θ","c2":"lengths multiply, arguments add"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Visualizing the Conjugate"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"z","features":[{"id":"c1","name":"Point (a, b)","type":"text"},{"id":"c2","name":"z̄","type":"text"},{"id":"c3","name":"Point of z̄","type":"text"},{"id":"c4","name":"Geometric note","type":"text"}],"items":[{"id":"r1","name":"2 + 3i","values":{"c1":"(2, 3)","c2":"2 − 3i","c3":"(2, −3)","c4":"upper half-plane → lower half-plane, same x"}},{"id":"r2","name":"−1 + 4i","values":{"c1":"(−1, 4)","c2":"−1 − 4i","c3":"(−1, −4)","c4":"Q2 reflects to Q3"}},{"id":"r3","name":"5 (real)","values":{"c1":"(5, 0)","c2":"5","c3":"(5, 0)","c4":"fixed — points on the mirror (real axis) don't move"}},{"id":"r4","name":"3i (pure imaginary)","values":{"c1":"(0, 3)","c2":"−3i","c3":"(0, −3)","c4":"reflects to its negative; z̄ = −z"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Plot complex numbers on the Argand plane", href: "/complex-numbers/methods/plot-on-argand-plane", desc: "Plot $a + bi$ as the point $(a, b)$: real part across, imaginary part up; read off the modulus, the conjugate and sums from the picture.", level: "composite", here: "#3" },
    ] },
    { title: "More complex number methods", items: [
      { skill: "Convert a complex number to polar form", href: "/complex-numbers/methods/rectangular-to-polar", desc: "Find the modulus $r$, find the argument from $\\tan\\theta = \\frac{b}{a}$ with a quadrant check, and write $r(\\cos\\theta + i\\sin\\theta)$.", level: "composite" },
      { skill: "Multiply complex numbers", href: "/complex-numbers/methods/multiply-complex", desc: "Expand the brackets term by term, replace $i^2$ with $-1$, and collect the real and imaginary parts.", level: "composite" },
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/geometric-representation')

 const keyWords = [
  "complex plane",
  "Argand diagram",
  "geometric representation complex numbers",
  "plot complex numbers",
  "real axis imaginary axis",
  "complex number as vector",
  "visualize complex numbers",
  "complex plane quadrants",
  "conjugate reflection",
  "complex number coordinates",
  "vector addition complex numbers",
  "complex multiplication rotation",
  "modulus distance",
  "complex numbers two dimensions",
  "graphing complex numbers"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — aggregation: regions of the complex plane
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Region</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Re(z)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Im(z)</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant I&nbsp;&nbsp;<span style="font-size: 13px;">(upper right)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 + 2i at (3, 2)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant II&nbsp;&nbsp;<span style="font-size: 13px;">(upper left)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 + 4i at (−1, 4)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant III&nbsp;&nbsp;<span style="font-size: 13px;">(lower left)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−2 − 3i at (−2, −3)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadrant IV&nbsp;&nbsp;<span style="font-size: 13px;">(lower right)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">&lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 − i at (2, −1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real axis&nbsp;&nbsp;<span style="font-size: 13px;">(excluding origin)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">= 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 at (5, 0);&nbsp;&nbsp;−π at (−π, 0)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Imaginary axis&nbsp;&nbsp;<span style="font-size: 13px;">(excluding origin)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">= 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3i at (0, 3);&nbsp;&nbsp;−2i at (0, −2)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Origin&nbsp;&nbsp;<span style="font-size: 13px;">(on both axes)</span></td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">= 0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">= 0</td>
      <td style="padding: 12px 15px; color: #34495e;">0 at (0, 0) — the only such point</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: conjugate reflection examples
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">z</th>
      <th style="${tableHeaders.aggregation}">Point (a, b)</th>
      <th style="${tableHeaders.aggregation}">z̄</th>
      <th style="${tableHeaders.aggregation}">Point of z̄</th>
      <th style="${tableHeaders.aggregation}">Geometric note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2 + 3i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 − 3i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2, −3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper half-plane → lower half-plane, same x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 + 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, 4)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 − 4i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1, −4)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Q2 reflects to Q3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">5&nbsp;&nbsp;<span style="font-size: 13px;">(real)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(5, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fixed — points on the mirror (real axis) don't move</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">3i&nbsp;&nbsp;<span style="font-size: 13px;">(pure imaginary)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">(0, 3)</td>
      <td style="padding: 12px 15px; color: #34495e;">−3i</td>
      <td style="padding: 12px 15px; color: #34495e;">(0, −3)</td>
      <td style="padding: 12px 15px; color: #34495e;">reflects to its negative; z̄ = −z</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: special-case multiplications (rotation and scaling)
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Multiply by</th>
      <th style="${tableHeaders.aggregation}">Geometric action</th>
      <th style="${tableHeaders.aggregation}">Effect on 2 + i</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k &gt; 0&nbsp;&nbsp;<span style="font-size: 13px;">(positive real)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by k along the same ray; no rotation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 · (2 + i) = 6 + 3i&nbsp;&nbsp;<span style="font-size: 13px;">(3× longer, same direction)</span></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 180° (reflect through origin)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−(2 + i) = −2 − i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 90° counterclockwise</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i · (2 + i) = 2i + i² = −1 + 2i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate 90° clockwise</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−i · (2 + i) = 1 − 2i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">iⁿ&nbsp;&nbsp;<span style="font-size: 13px;">(integer n)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate by n · 90° counterclockwise</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cycles: 2 + i → −1 + 2i → −2 − i → 1 − 2i → 2 + i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">general z = r · cis(θ)</td>
      <td style="padding: 12px 15px; color: #34495e;">scale by r, rotate by θ</td>
      <td style="padding: 12px 15px; color: #34495e;">lengths multiply, arguments add</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: algebra ↔ geometry translation
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Algebraic object / operation</th>
      <th style="${tableHeaders.summary}">Geometric meaning in the complex plane</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complex number&nbsp;&nbsp;z = a + bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point at (a, b), or vector from the origin to (a, b)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Re(z), Im(z)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal and vertical coordinates</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus&nbsp;&nbsp;|z| = √(a² + b²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distance from origin to z (Pythagorean theorem on (a, b))</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|z₁ − z₂|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distance between the two points z₁ and z₂</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ + z₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector sum via parallelogram / tip-to-tail rule</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ − z₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector from z₂ to z₁ (displacement between points)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄&nbsp;&nbsp;(conjugate)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection of z across the real axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reflection through the origin (rotation by 180°)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k · z&nbsp;&nbsp;(k a positive real)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by factor k along the same ray from the origin</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">i · z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rotate z by 90° counterclockwise about the origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z₁ · z₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale by |z₂|, rotate by arg(z₂); moduli multiply, arguments add</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z₁ ⁄ z₂</td>
      <td style="padding: 12px 15px; color: #34495e;">scale by 1⁄|z₂|, rotate by −arg(z₂); moduli divide, arguments subtract</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj8 added) ----------

    // Concept introduction (section 1, "From Algebra to Geometry") — template E,
    // widening. Running instance: z = 2 + 3i, the complex explorer's quadrantI
    // state. Old obj1 text is kept in sectionsContent.obj1, unused; its five
    // paragraphs (the rule box among them) are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciPlaceTable = ciTableOpen(['number', 'its place on the line']) +
      ciRow(['−2', 'two units left of 0']) +
      ciRow(['0', 'the starting point'], { shade: true }) +
      ciRow(['1.5', 'halfway between 1 and 2']) +
      ciRow(['2 + 3i', 'no place at all'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
      '</tbody></table>'
    const ciKeepTable = ciTableOpen(['real number', 'as a complex number', 'point in the plane']) +
      ciRow(['3', '3 + 0i', '(3, 0)']) +
      ciRow(['−2', '−2 + 0i', '(−2, 0)'], { shade: true }) +
      ciRow(['0', '0 + 0i', '(0, 0)'], { last: true }) +
      '</tbody></table>'
    const fpCiLine = { kind: 'domainOpen', svgTitle: 'The real numbers fill the whole number line', range: [-4, 4],
      rows: [
        { label: 'real numbers', color: 'g', segs: [[null, null]], tag: { text: 'every point used', x: 2.2 } },
      ],
      includedNote: 'a real number', excludedNote: 'a gap (there are none)',
      caption: 'Every point of the line is already a real number' }

    const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
- [Complex Plane](!/complex-numbers/definitions#complex_plane) — the two-dimensional plane for plotting complex numbers
- [Modulus](!/complex-numbers/definitions#modulus) — distance from the origin to a point
- [Argument](!/complex-numbers/definitions#argument) — angle from the positive real axis
- [Real Part](!/complex-numbers/definitions#real_part) — horizontal coordinate in the complex plane
- [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — vertical coordinate in the complex plane`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

    obj1: {
  title: `From Algebra to Geometry`,
  before: ``,
  content: `The [algebraic form](!/complex-numbers/algebraic-form) $z = a + bi$ contains two real numbers: the real part $a$ and the imaginary part $b$. Two numbers naturally suggest two dimensions. Rather than confining complex numbers to a line, we grant them an entire plane — a flat surface where horizontal position encodes the real part and vertical position encodes the imaginary part.

The correspondence is direct: the complex number $z = a + bi$ maps to the point with coordinates $(a, b)$. The number $4 + 3i$ becomes the point $(4, 3)$, located four units right of the origin and three units up. The number $-2 + i$ becomes $(-2, 1)$, sitting in the second quadrant.

This visualization carries a historical name: the Argand diagram, honoring Jean-Robert Argand, who published the geometric interpretation in 1806. Other mathematicians including Caspar Wessel and Carl Friedrich Gauss developed similar ideas independently. The plane itself is called the complex plane, and its two axes receive names reflecting their contents — the real axis runs horizontally, the imaginary axis runs vertically. Every figure from the complex numbers pages is collected in the [complex numbers diagrams gallery](!/complex-numbers/visual-tools/diagrams).

The identification of complex numbers with points transforms algebra into geometry. Questions about numbers become questions about locations. Properties of operations become properties of movements. The entire machinery of coordinate geometry — distance, angle, reflection, rotation — applies immediately to complex arithmetic, providing visual intuition that pure symbolism cannot offer.`,
  after: ``,
  link: '',
},

 

    obj2: {
  title: `The Two Axes`,
  before: ``,
  content: `The complex plane organizes itself around two perpendicular lines passing through the origin. These axes partition the plane and provide reference directions for locating every complex number.

The horizontal axis carries the real numbers. Every point on this line has coordinates $(a, 0)$, corresponding to complex numbers of the form $z = a + 0i = a$. The integers $-3, -2, -1, 0, 1, 2, 3$ appear at their familiar positions stretching left and right. Irrational values like $\\sqrt{2}$ and $\\pi$ occupy their proper locations. The entire real number line, in all its infinite extent, embeds as the horizontal axis of the complex plane.

The vertical axis carries the [pure imaginary numbers](!/complex-numbers/imaginary-numbers). Every point on this line has coordinates $(0, b)$, corresponding to complex numbers $z = 0 + bi = bi$. The number $i$ sits one unit above the origin; $2i$ sits two units up; $-3i$ sits three units down. No real numbers appear on this axis except at the origin itself.

The origin occupies a singular position in this structure. Located at $(0, 0)$, it represents the complex number $0 = 0 + 0i$. This point lies on both axes simultaneously — it belongs to the real numbers (having zero imaginary part) and to the pure imaginary numbers (having zero real part). No other point shares this dual membership. The origin serves as the reference for all measurements: distances emanate from it, angles open from the positive real axis through it, and the entire coordinate system centers upon it.

Every other complex number — those with both $a \\neq 0$ and $b \\neq 0$ — lives off both axes, somewhere in the interior of one of the four quadrants.`,
  after: ``,
  link: '',
},
  
  

    obj3: {
  title: `Plotting Complex Numbers`,
  before: ``,
  content: `Placing a complex number on the plane requires reading its real and imaginary parts as horizontal and vertical coordinates. The process mirrors plotting ordered pairs in elementary coordinate geometry, with the complex notation providing a different packaging of the same information.

Consider $z = 3 + 2i$. The real part $3$ dictates movement three units right from the origin. The imaginary part $2$ dictates movement two units up. The point $(3, 2)$ marks the location. For $z = -1 + 4i$, move one unit left and four units up to reach $(-1, 4)$. For $z = -2 - 3i$, move two units left and three units down to reach $(-2, -3)$ in the third quadrant.

@academic[pitfall,aside:true,width:35%:Swapping the coordinates
Plotting $-1 + 4i$ at $(4, -1)$ reads the imaginary part as the horizontal coordinate and lands in the fourth quadrant. The real part is horizontal: $-1 + 4i$ is the point $(-1, 4)$, in the second quadrant.
[Read more](!#pitfall-swapping-the-coordinates)]@

The four quadrants organize complex numbers by the signs of their components. The first quadrant (upper right) contains numbers with positive real and positive imaginary parts. The second quadrant (upper left) holds numbers with negative real parts but positive imaginary parts. The third quadrant (lower left) contains both parts negative. The fourth quadrant (lower right) has positive real parts with negative imaginary parts. Knowing the quadrant immediately reveals the sign pattern of a complex number.

Special cases occupy the axes rather than the quadrants. Real numbers like $5$ appear at $(5, 0)$ on the horizontal axis. Pure imaginary numbers like $-2i$ appear at $(0, -2)$ on the vertical axis. These numbers have one zero component, placing them precisely on the boundary between quadrants rather than inside any particular region.

Complex numbers expressed differently may occupy the same point. The number $\\frac{6}{2} + \\frac{8}{4}i$ simplifies to $3 + 2i$ and plots at $(3, 2)$ regardless of how the components were originally written. The geometric location depends only on the final real values of $Re(z)$ and $Im(z)$ — the [extraction marks](!/complex-numbers/algebraic-form#2) — not on the form of the expression.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to plot complex numbers on the Argand plane](!/complex-numbers/methods/plot-on-argand-plane) →@`,
  after: ``,
  link: '',
},
   

    obj4: {
  title: `Complex Numbers as Vectors`,
  before: ``,
  content: `Points in the plane sit motionless at fixed locations. Vectors capture something more dynamic — they encode magnitude and direction, representing displacement rather than mere position. Complex numbers admit both interpretations, and the vector viewpoint proves especially powerful for understanding arithmetic operations.


The complex number $z = a + bi$ can be viewed as an arrow beginning at the origin and ending at the point $(a, b)$. The horizontal component $a$ describes rightward displacement; the vertical component $b$ describes upward displacement. Together they determine both where the vector points and how long it extends. The number $4 + 3i$ becomes an arrow reaching to $(4, 3)$, angled upward and to the right with a length computable from its components.

Vector addition follows the parallelogram rule, also known as tip-to-tail addition. Given two vectors $z_1$ and $z_2$, place the tail of $z_2$ at the head of $z_1$. The sum $z_1 + z_2$ stretches from the origin to the final endpoint. Algebraically, $(a + bi) + (c + di) = (a + c) + (b + d)i$ adds components separately — and geometrically, this matches exactly how vectors combine through the parallelogram construction.

Subtraction reverses the second vector before adding. To compute $z_1 - z_2$, flip $z_2$ to point in the opposite direction and then add. The result connects the two points in the plane, giving the displacement from $z_2$ to $z_1$. The [modulus](!/complex-numbers/absolute-value) of $z_1 - z_2$ measures the distance between them.

@academic[pitfall,aside:true,width:35%:Subtracting the moduli
For $z_1 = 4 + 3i$ and $z_2 = 1 - i$, taking the distance as $|z_1| - |z_2| = 5 - \\sqrt{2} \\approx 3.59$ compares two arrow lengths, not the two points. The distance is $|z_1 - z_2| = |3 + 4i| = 5$.
[Read more](!#pitfall-subtracting-the-moduli)]@

The vector interpretation makes the [modulus](!/complex-numbers/absolute-value) geometrically obvious. The length of the arrow from the origin to $(a, b)$ follows from the Pythagorean theorem: $|z| = \\sqrt{a^2 + b^2}$. This is simply the distance formula applied to a vector's components, revealing modulus as nothing more exotic than length.`,
  after: ``,
  link: '',
},

 

    obj5: {
  title: `Visualizing the Conjugate`,
  before: ``,
  content: `The [conjugate](!/complex-numbers/complex-conjugate) operation gains immediate clarity in the geometric setting. For $z = a + bi$, the conjugate $\\bar{z} = a - bi$ preserves the real part while negating the imaginary part. On the plane, this transforms the point $(a, b)$ into $(a, -b)$ — the same horizontal coordinate, opposite vertical coordinate.

This transformation has a name: reflection across the real axis. The real axis acts as a mirror. Points above the axis map to corresponding points below; points below map to points above. Points on the real axis itself — the real numbers — remain fixed in place, unmoved by conjugation because they have no imaginary component to negate.

Concrete examples illustrate the reflection. The number $z = 2 + 3i$ sits at $(2, 3)$, two units right and three units up. Its conjugate $\\bar{z} = 2 - 3i$ sits at $(2, -3)$, the same distance right but now three units down. Draw both points and the horizontal axis, and the mirror symmetry becomes unmistakable. Similarly, $z = -1 + 4i$ at $(-1, 4)$ reflects to $\\bar{z} = -1 - 4i$ at $(-1, -4)$.

@academic[pitfall,aside:true,width:35%:Reflecting across the imaginary axis
Placing the conjugate of $2 + 3i$ at $(-2, 3)$ negates the real part instead; that point is $-2 + 3i = -\\bar{z}$. Only the imaginary part flips: $\\bar{z} = 2 - 3i$, at $(2, -3)$.
[Read more](!#pitfall-reflecting-across-the-imaginary-axis)]@

The reflection perspective explains several algebraic facts geometrically. Taking the conjugate twice returns to the original point — reflecting across the same mirror twice restores every point to its starting position, confirming $\\overline{\\bar{z}} = z$. A number equals its own conjugate precisely when reflection leaves it unchanged, which happens only for points on the mirror itself — the real numbers. A number equals the negative of its conjugate when it lies on the imaginary axis.`,
  after: ``,
  link: '',
},
   

    obj6: {
  title: `The Lack of Order in $\\mathbb{C}$`,
  before: ``,
  content: `Real numbers line up in sequence. Given any two distinct reals, one is larger and one is smaller. The relation "less than" totally orders $\\mathbb{R}$, allowing comparison between any pair of elements. This ordering underlies much of real analysis — limits approach from below or above, intervals have left and right endpoints, and functions increase or decrease.

Complex numbers refuse such arrangement.

`,
  contentAfterRule1: `

The question "Is $3 + 2i$ greater than $1 + 5i$?" has no meaningful answer. Neither number dominates the other in any standard sense.

@academic[pitfall,aside:true,width:35%:Comparing complex numbers like reals
Writing $2i > i$ because $2 > 1$ leads to nonsense: subtracting $i$ gives $i > 0$, and multiplying by this positive $i$ gives $i^2 > 0$, that is $-1 > 0$. Only real quantities compare, such as the moduli $|2i| = 2 > |i| = 1$.
[Read more](!#pitfall-comparing-complex-numbers-like-reals)]@

The geometry reveals why ordering fails. Real numbers occupy a one-dimensional line where direction determines comparison — rightward means greater, leftward means lesser. Complex numbers fill a two-dimensional plane where points spread in all directions. No single direction consistently represents "greater than" without privileging some numbers arbitrarily over others. Should $3 + 2i$ exceed $1 + 5i$ because it lies further right, or should $1 + 5i$ exceed $3 + 2i$ because it lies further up? Either choice can be made consistent on its own, but no such ordering agrees with multiplication.

One meaningful comparison survives: the [modulus](!/complex-numbers/absolute-value) provides a measure of size. The modulus $|z| = \\sqrt{a^2 + b^2}$ gives the distance from the origin to the point. We can legitimately say $|3 + 4i| = 5$ exceeds $|1 + i| = \\sqrt{2}$ because $5 > \\sqrt{2}$. But modulus compares magnitudes, not the numbers themselves. Multiple complex numbers share the same modulus — every point on a circle centered at the origin has identical modulus — so comparing distances cannot substitute for a full ordering.

@academic[punchline:Moduli of complex numbers can be compared, but no ordering of the numbers themselves respects their arithmetic.]@`,
  after: ``,
  link: '',
},
   

    obj7: {
  title: `Visualizing Operations`,
  before: ``,
  content: `Arithmetic operations on complex numbers translate into geometric actions on the plane. This correspondence provides visual intuition that algebraic manipulation alone cannot offer, and it foreshadows the deeper connections explored in [trigonometric](!/complex-numbers/trigonometric-form) and [exponential](!/complex-numbers/exponential-form) forms.

Addition performs vector combination. Given $z_1$ and $z_2$ as arrows from the origin, their sum $z_1 + z_2$ completes the parallelogram formed by the two arrows. Equivalently, translate $z_2$ so its tail sits at the head of $z_1$; the sum extends from the origin to the new head of $z_2$. This tip-to-tail construction matches the component-wise addition $(a + c) + (b + d)i$ with perfect precision.


Subtraction measures displacement between points. The difference $z_1 - z_2$ represents the vector pointing from $z_2$ to $z_1$. Its modulus $|z_1 - z_2|$ gives the distance between the two complex numbers. In navigation terms, subtraction answers "how far and in what direction must I travel from $z_2$ to reach $z_1$?"

Multiplication introduces richer geometry involving both scaling and rotation. Multiplying by a positive real number stretches or shrinks the vector without changing its direction — $2z$ points the same way as $z$ but twice as far from the origin. Multiplying by $-1$ rotates the vector by $180°$, flipping it to the opposite side of the plane. Multiplying by $i$ rotates $90°$ counterclockwise: the number $1$ becomes $i$, $i$ becomes $-1$, $-1$ becomes $-i$, and $-i$ returns to $1$.

@academic[pitfall,aside:true,width:35%:Forgetting that i squared is −1
Expanding $i(3 + 2i) = 3i + 2i^2$ with $2i^2$ read as $2$ gives $2 + 3i$, which only swaps the coordinates of $(3, 2)$. With $i^2 = -1$, $i(3 + 2i) = -2 + 3i$: the point $(3, 2)$ turned $90°$ counterclockwise to $(-2, 3)$.
[Read more](!#pitfall-forgetting-that-i-squared-is-1)]@

General multiplication combines rotation with scaling. The product $z_1 \\cdot z_2$ has modulus $|z_1||z_2|$ — the lengths multiply. Its angle from the positive real axis equals the sum of the individual angles — the rotations add. This geometric description anticipates the [trigonometric form](!/complex-numbers/trigonometric-form), where multiplication becomes transparently simple: multiply magnitudes, add angles.`,
  after: ``,
  link: '',
},
    obj8:{
      title:`Summary: Algebra ↔ Geometry Translation`,
      content:`Every complex-number concept introduced on this page has both an algebraic statement and a geometric counterpart. The sheet below collects them as a single algebra-to-geometry translation reference — coordinates, distances, vector sums, reflections, rotations, and scalings — so the algebraic side and its geometric meaning sit next to each other for quick lookup.`,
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
      content:`Five mistakes come up again and again when complex numbers are read as points and arrows. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads the plane. The real part is the horizontal coordinate, the distance between two points is $|z_1 - z_2|$, the conjugate is the mirror image in the real axis, complex numbers have no order, and multiplying by $i$ turns a point a quarter turn, because $i^2 = -1$. Plotting the points, or checking that $z + \\bar{z}$ is real, catches each slip.`,
      link:'',
    },
    faq: {
      title: `Complex Plane FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: "Seeing Numbers in Two Dimensions",
  content: `
  Algebra defines complex numbers through symbols and operations, but geometry gives them shape and position. Every complex number corresponds to a unique point in a two-dimensional plane, transforming abstract expressions like $3 + 2i$ into visible locations we can plot, measure, and manipulate. This geometric perspective revolutionizes how we understand complex arithmetic — addition becomes vector combination, conjugation becomes reflection, and the [modulus](!/complex-numbers/absolute-value) becomes distance.
  `
}


// FAQ pass 2026-10-31: kept all five. Added Wessel as the first to draw the
// plane (fact box under "Complex Numbers as Vectors") and the treasure-map
// puzzle (fact box under "Visualizing Operations"); no heading asks either.
const faqQuestions = {
  obj1: {
    question: "What is the complex plane, and what is an Argand diagram?",
    answer: "They are the same thing under two names. Each complex number becomes a point, with the real part read along the horizontal axis and the imaginary part along the vertical one. The name Argand honours one of several people who described it independently, and the two terms are used interchangeably. Explore it on the [complex explorer](!/complex-numbers/visual-tools/complex-explorer).",
    sectionId: "1"
  },
  obj2: {
    question: "What is the geometric meaning of multiplying two complex numbers?",
    answer: "Multiply the distances and add the angles. The product sits at a distance equal to the product of the two moduli, turned by the sum of the two arguments. So multiplication combines a stretch with a rotation, which is why polar form makes it so much simpler than expanding brackets in rectangular form. See the [multiplication tool](!/complex-numbers/visual-tools/multiplication).",
    sectionId: "7"
  },
  obj3: {
    question: "Why can't complex numbers be ordered?",
    answer: "Because no ordering can be made compatible with the arithmetic. Any workable order would force every square to be non-negative, yet i squared is −1. Assuming i is positive or negative both lead to contradictions. Moduli can be compared, since those are real numbers, but the complex numbers themselves cannot.",
    sectionId: "6"
  },
  obj4: {
    question: "What does multiplying by i do geometrically?",
    answer: "It rotates the point a quarter turn counterclockwise about the origin, leaving its distance unchanged. Applying it four times returns the number to where it started, which is the geometric reason the powers of i cycle with period four. This rotation is the clearest single picture of what i actually does.",
    sectionId: "7"
  },
  obj5: {
    question: "What is the geometric meaning of adding two complex numbers?",
    answer: "It is vector addition. Treat each number as an arrow from the origin, place the second arrow at the tip of the first, and the sum lands at the far end. The parallelogram formed by the two arrows has the sum at its opposite corner. See it on the [addition tool](!/complex-numbers/visual-tools/addition-subtraction).",
    sectionId: "7"
  },
  obj6: {
    question: "Who first drew complex numbers as points in a plane?",
    answer: "Caspar Wessel, a surveyor working in Denmark, in a paper read in 1797. He added the arrows tip to tail and multiplied them by adding their angles, the same picture this page uses. Written in Danish, the paper went unnoticed for about a century, so the plane carries other names: the Argand diagram in English, after Jean-Robert Argand (1806), and the Gaussian plane in German, after Gauss (1831).",
    sectionId: "4"
  },
  obj7: {
    question: "How do complex numbers solve the treasure map puzzle with the missing gallows?",
    answer: "By making the gallows cancel. Put the oak at $a$, the pine at $b$ and the gallows at $g$. One right-angle turn is multiplication by $-i$, the other by $i$, so the two marks land at $a - i(a - g)$ and $b + i(b - g)$. Their midpoint is $\\frac{a + b}{2} + i\\,\\frac{b - a}{2}$, with no $g$ left in it: the treasure is fixed by the two trees alone, at the right-angled corner of the isosceles triangle built on the line between them.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Geometric Representation of Complex Numbers",
    "description": "Learn to visualize complex numbers on the complex plane (Argand diagram). Plot points, understand vectors, see conjugates as reflections, and discover why complex numbers can't be ordered.",
    "url": "https://www.learnmathclass.com/complex-numbers/geometric-representation",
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
      "name": "Complex Plane and Argand Diagram"
    },
    "teaches": [
      "The complex plane and Argand diagram",
      "Real axis and imaginary axis structure",
      "Plotting complex numbers as points",
      "Vector interpretation of complex numbers",
      "Conjugate as reflection across the real axis",
      "Why complex numbers cannot be ordered",
      "Geometric meaning of complex operations",
      "Algebra-to-geometry translation across all complex-number concepts"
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
        "name": "Geometric Representation",
        "item": "https://www.learnmathclass.com/complex-numbers/geometric-representation"
      }
    ]
  },

}

 


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    line: renderFunctionPlotV2(fpCiLine),
    plane: complexExplorerDiagrams.quadrantI,
    placeTable: ciPlaceTable,
    keepTable: ciKeepTable,
  };

  const demoUnits = {
    plot: demoUnitFrame({
      svg: complexExplorerDiagrams.quadrantII,
      caption: 'z = &#8722;3 + 2i plotted as (&#8722;3, 2)',
      text: 'The real part &#8722;3 is read along the horizontal axis and the imaginary part 2 up the vertical one, placing the number in the second quadrant; the arrow from the origin has length &#8730;13 &#8776; 3.61. Plotting a complex number is plotting an ordered pair with the axes renamed. Move the point into every quadrant on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
    vectors: demoUnitFrame({
      svg: complexAddSubDiagrams.add,
      caption: 'z&#8321; + z&#8322; as the diagonal of a parallelogram',
      text: 'The two arrows z&#8321; and z&#8322; are placed tail to tail and the sum is the diagonal of the parallelogram they span, exactly as vectors add: real parts add along the horizontal, imaginary parts along the vertical. Drag either summand and watch the diagonal follow on the',
      href: '/complex-numbers/visual-tools/addition-subtraction',
      linkText: 'complex addition and subtraction tool',
    }),
    conj: demoUnitFrame({
      svg: conjugateModulusDiagrams.start,
      caption: 'z and z&#772; mirrored in the real axis, |z| = 3.6',
      text: 'The point z and its conjugate z&#772; sit at the same distance from the origin, one above the real axis and one below: conjugation keeps the real part and flips the sign of the imaginary part, so it is a reflection in the real axis. The modulus, the length of either arrow, is the same 3.6 for both. Drag z anywhere and watch its mirror image follow on the',
      href: '/complex-numbers/visual-tools/complex-conjugate',
      linkText: 'conjugate and modulus tool',
    }),
    ops: demoUnitFrame({
      svg: complexMultiplicationDiagrams.general,
      caption: 'z&#8321;z&#8322;: arguments add, moduli multiply',
      text: 'The product sits at the angle &#952;&#8321; + &#952;&#8322; marked in the picture and at distance |z&#8321;||z&#8322;| from the origin: multiplying by a complex number rotates by its argument and scales by its modulus. Nothing in the algebraic expansion shows this; the picture does. Turn one factor and watch the product swing round on the',
      href: '/complex-numbers/visual-tools/multiplication',
      linkText: 'complex multiplication tool',
    }),
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'swapping-the-coordinates', name: `Swapping the coordinates`, errorAt: 0,
        what: `A complex number is plotted with its two parts in the wrong order: the imaginary part is used as the horizontal coordinate and the real part as the vertical one. The point lands in the wrong place, often in the wrong quadrant.`,
        wrong: [`$-1 + 4i$ is plotted at $(4, -1)$, four units right and one unit down, in the fourth quadrant.`],
        right: [`The real part $-1$ is the horizontal coordinate and the imaginary part $4$ the vertical one, so $-1 + 4i$ is the point $(-1, 4)$, one unit left and four units up, in the second quadrant.`],
        why: `In $-1 + 4i$ the number $4$ is the one that stands out, attached to $i$, and some numbers are written with the imaginary term first, such as $4i - 1$, which is the same number.`,
        check: `The sign of the real part decides left or right of the imaginary axis. Here the real part $-1$ is negative, so the point must lie to the left.` },
      { id: 'subtracting-the-moduli', name: `Subtracting the moduli`, errorAt: 1,
        what: `The distance between two complex numbers is found by subtracting their distances from the origin, instead of taking the modulus of their difference.`,
        wrong: [`For $z_1 = 4 + 3i$ and $z_2 = 1 - i$,`, `The distance is taken as $|z_1| - |z_2| = 5 - \\sqrt{2} \\approx 3.59$.`],
        right: [`For $z_1 = 4 + 3i$ and $z_2 = 1 - i$,`, `$z_1 - z_2 = (4 - 1) + (3 - (-1))i = 3 + 4i$, so the distance is $|z_1 - z_2| = \\sqrt{3^2 + 4^2} = 5$.`],
        why: `For real numbers on a line, the distance between two positive numbers is the larger minus the smaller. In the plane the two arrows usually point in different directions, so their lengths alone do not give the gap between their tips.`,
        check: `Plot both points. From $(1, -1)$ to $(4, 3)$ the horizontal gap is $3$ and the vertical gap is $4$, so the distance is $5$ by the Pythagorean theorem.` },
      { id: 'reflecting-across-the-imaginary-axis', name: `Reflecting across the imaginary axis`, errorAt: 0,
        what: `The conjugate is drawn as the mirror image in the vertical axis instead of the horizontal one, so the real part changes sign and the imaginary part stays.`,
        wrong: [`The conjugate of $z = 2 + 3i$ is placed at $(-2, 3)$, which is the number $-2 + 3i$.`],
        right: [`Conjugation keeps the real part and flips the imaginary part, so $\\bar{z} = 2 - 3i$, at $(2, -3)$. The point $-2 + 3i$ is $-\\bar{z}$, the negative of the conjugate.`],
        why: `Both axes can serve as a mirror, and the word "reflection" does not say which one. The conjugate always uses the real axis.`,
        check: `$z$ and $\\bar{z}$ lie on the same vertical line, so $z + \\bar{z}$ is real: $(2 + 3i) + (2 - 3i) = 4$. With the wrong point, $(2 + 3i) + (-2 + 3i) = 6i$, which is not real.` },
      { id: 'comparing-complex-numbers-like-reals', name: `Comparing complex numbers like reals`, errorAt: 0,
        what: `An inequality sign is placed between two complex numbers, usually by comparing their coefficients, as if $\\mathbb{C}$ were ordered like $\\mathbb{R}$.`,
        wrong: [`$2i > i$ because $2 > 1$. Subtracting $i$ from both sides gives $i > 0$, and multiplying both sides by the positive number $i$ gives $i^2 > 0$, that is $-1 > 0$.`],
        right: [`Complex numbers have no order, so $2i > i$ has no meaning. What can be compared are real numbers attached to them, such as the moduli: $|2i| = 2 > |i| = 1$, so $2i$ lies farther from the origin.`],
        why: `$2i$ and $i$ look like $2$ and $1$ with a label attached, and on the imaginary axis $2i$ does sit above $i$. Being higher on one axis is not an ordering of the whole plane.`,
        check: `Before writing an inequality sign, make sure both sides are real numbers. If either side has a nonzero imaginary part, compare moduli, real parts or imaginary parts instead, and say which.` },
      { id: 'forgetting-that-i-squared-is-1', name: `Forgetting that i squared is −1`, errorAt: 0,
        what: `When a number is multiplied by $i$, the term with $i^2$ is left as a positive real number, so the result is not a quarter turn.`,
        wrong: [`$i(3 + 2i) = 3i + 2i^2 = 3i + 2 = 2 + 3i$. The point $(3, 2)$ moves to $(2, 3)$, its mirror image in the diagonal line $y = x$.`],
        right: [`$i(3 + 2i) = 3i + 2i^2 = 3i - 2 = -2 + 3i$. The point $(3, 2)$ turns $90°$ counterclockwise to $(-2, 3)$.`],
        why: `The expansion is done like ordinary algebra, and the step $i^2 = -1$ is skipped at the end.`,
        check: `A quarter turn keeps the length and makes a right angle with the original arrow. Both $(-2, 3)$ and $(2, 3)$ have length $\\sqrt{13}$, but only $(-2, 3)$ is perpendicular to $(3, 2)$: $3 \\cdot (-2) + 2 \\cdot 3 = 0$, while $3 \\cdot 2 + 2 \\cdot 3 = 12$.` },
    ],
  };

  // SpecialCases 2026-11-08: "Where a complex number can sit" (map), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309',
      caseColors: ['#2563EB', '#06357A', '#B45309', '#475569'], caseInks: ['#2563EB', '#06357A', '#B45309', '#475569'] },
    general: { label: 'Point', text: '$z = a + bi$ sits at $(a, b)$' },
    figure: {
      kind: 'plane', xLabel: 'Re', yLabel: 'Im', xAxisCase: 0, yAxisCase: 1, originCase: 2,
      points: [
        { x: -3, y: 0, label: '−3', case: 0 }, { x: 2, y: 0, label: '2', case: 0 },
        { x: 0, y: 1, label: 'i', case: 1 }, { x: 0, y: 2, label: '2i', case: 1 }, { x: 0, y: -3, label: '−3i', case: 1 },
        { x: 3, y: 2, label: '3 + 2i', case: 3 },
      ],
    },
    cases: [
      { name: 'Real axis', when: '$b = 0$', rule: '$z = a + 0i = a$', text: 'The horizontal axis carries the real numbers, at the points $(a, 0)$.' },
      { name: 'Imaginary axis', when: '$a = 0$', rule: '$z = 0 + bi = bi$', text: 'The vertical axis carries the pure imaginary numbers, at the points $(0, b)$.' },
      { name: 'Origin', when: '$a = 0,\\ b = 0$', rule: '$0 = 0 + 0i$', text: 'The only point on both axes: real and pure imaginary at once.' },
      { name: 'Off both axes', when: '$a \\neq 0,\\ b \\neq 0$', text: 'Inside one of the four quadrants.' },
    ],
  };

  return {
  props:{
    pageTheorems,
    specialCasesData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj5Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Complex Plane & Argand Diagram: Visualize ℂ | Learn Math Class",
      description: "Learn to visualize complex numbers on the complex plane (Argand diagram). Plot points, understand vectors, see conjugates as reflections, and discover why complex numbers can't be ordered.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/geometric-representation",
      name: "Geometric Representation of Complex Numbers"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function GeometricRepresentationPage({ pageTheorems, specialCasesData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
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
        id: 'intuition',
        lead: `Every real number already has a place: a point on the number line.`,
        content: [
          `Negative numbers sit to the left of $0$, positive ones to the right, and fractions and irrationals fill the gaps between. Each real number gets exactly one point, and every point is used.`,
        ],
        visual: ciSvg('line'),
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `The complex number 2 + 3i has nowhere to go on that line.`,
        content: [
          `Try to place a few numbers. The real ones each land on a point. $2 + 3i$ does not: it is not to the left or right of anything, because it carries a second number, the $3$ in front of $i$, that the line has no room for.`,
          ciTable('placeTable'),
          `The [algebraic form](!/complex-numbers/algebraic-form) $z = a + bi$ contains two real numbers: the real part $a$ and the imaginary part $b$. Two numbers naturally suggest two dimensions. Rather than confining complex numbers to a line, we grant them an entire plane — a flat surface where horizontal position encodes the real part and vertical position encodes the imaginary part.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [complex plane](!/complex-numbers/definitions#complex_plane) adds one new direction, at right angles to the number line. The horizontal axis carries the real part, the vertical axis carries the imaginary part, and the number $a + bi$ is the point $(a, b)$.`,
        formula: `@academic[fact,id:complex-numbers-are-points:Complex numbers and points of the plane match one to one
A complex number is one object, a point needs two coordinates. The match is exact: $a + bi$ goes to the point $(a, b)$, and every point $(a, b)$ comes from exactly one number, $a + bi$.
---
builton: Complex plane | /complex-numbers/definitions#complex_plane
builton: Complex number | /complex-numbers/definitions#complex_number
summary: $a + bi \\leftrightarrow (a, b)$ is a one-to-one match of $\\mathbb{C}$ with the plane.]@`,
        footer: `So $2 + 3i$ is the point $(2, 3)$: two units right, three units up — the way two numbers on a map, east and north, fix a single place.`,
      },
      {
        id: 'kind',
        lead: `A complex number is a point of the plane, read off by its two coordinates.`,
        content: [
          `The correspondence is direct: the complex number $z = a + bi$ maps to the point with coordinates $(a, b)$. The number $4 + 3i$ becomes the point $(4, 3)$, located four units right of the origin and three units up. The number $-2 + i$ becomes $(-2, 1)$, sitting in the second quadrant.`,
          `This visualization carries a historical name: the Argand diagram, honoring Jean-Robert Argand, who published the geometric interpretation in 1806. Other mathematicians including Caspar Wessel and Carl Friedrich Gauss developed similar ideas independently. The plane itself is called the complex plane, and its two axes receive names reflecting their contents — the real axis runs horizontally, the imaginary axis runs vertically. Every figure from the complex numbers pages is collected in the [complex numbers diagrams gallery](!/complex-numbers/visual-tools/diagrams).`,
        ],
        visual: ciSvg('plane'),
        caption: `$z = 2 + 3i$ at the point $(2, 3)$, in the first quadrant. The same state is on the [complex number explorer](!/complex-numbers/visual-tools/complex-explorer).`,
      },
      {
        id: 'survives',
        lead: `Nothing was taken away: the old number line is still there, as the horizontal axis.`,
        content: [
          `A real number $a$ is the complex number $a + 0i$, so it lands at $(a, 0)$ — on the real axis, in the same order and at the same distances as on the old line.`,
          ciTable('keepTable'),
          `The identification of complex numbers with points transforms algebra into geometry. Questions about numbers become questions about locations. Properties of operations become properties of movements. The entire machinery of coordinate geometry — distance, angle, reflection, rotation — applies immediately to complex arithmetic, providing visual intuition that pure symbolism cannot offer.`,
        ],
      },
      {
        id: 'caveat',
        lead: `One thing is lost: complex numbers cannot be lined up from smallest to largest.`,
        content: `On a line, every number is to the left or right of every other, which is what "smaller" and "larger" mean. In the plane there is no single direction to compare along — $2 + 3i$ and $3 + 2i$ are neither smaller nor larger than each other. The section on the [lack of order](!/complex-numbers/geometric-representation#6) explains why no ordering can be made to work.`,
      },
      {
        id: 'exit',
        content: `The rest of the page names the two axes, plots complex numbers, reads them as arrows from the origin, and shows the conjugate and the arithmetic operations as movements in the plane.`,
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
            key={'special-cases-complex-plane-axes-cases'}
            id="complex-plane-axes-cases"
            title="Where a complex number can sit"
            source="/complex-numbers/geometric-representation"
            related={false}
            before={"The four places described above, on the plane. Hover a place to find its numbers, or a point to find its place."}
            after={"Which parts are zero decides the place: one zero puts a number on an axis, two put it at the origin."}
          >
            <SpecialCases data={specialCasesData} variant="map" />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-geometric-representation-plotting-complex-numbers-matrix'}
            id="geometric-representation-plotting-complex-numbers-matrix"
            title="Plotting Complex Numbers"
            source="/complex-numbers/geometric-representation"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
                  <div key={'unit-plot'} dangerouslySetInnerHTML={{ __html: demoUnits.plot }} />,
          `The plane makes the two-part structure of a complex number visible at a glance.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-vectors'} dangerouslySetInnerHTML={{ __html: demoUnits.vectors }} />,
          `Treating complex numbers as vectors is what turns their addition into geometry.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-geometric-representation-visualizing-conjugate-matrix'}
            id="geometric-representation-visualizing-conjugate-matrix"
            title="Visualizing the Conjugate"
            source="/complex-numbers/geometric-representation"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-conj'} dangerouslySetInnerHTML={{ __html: demoUnits.conj }} />,
          `The conjugate is the mirror image, and mirror images have equal moduli.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-no-order-on-c'} id="no-order-on-c" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            key={'feature-matrix-geometric-representation-visualizing-operations-matrix'}
            id="geometric-representation-visualizing-operations-matrix"
            title="Visualizing Operations"
            source="/complex-numbers/geometric-representation"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-ops'} dangerouslySetInnerHTML={{ __html: demoUnits.ops }} />,
          `Addition translates, multiplication rotates and scales: the two operations look nothing alike on the plane.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'formula-sheet-algebra-to-geometry'}
            id="complex-algebra-to-geometry"
            title="From Algebra to Geometry in the Complex Plane"
            source="/complex-numbers/geometric-representation"
            related={false}
          >
            <FormulaSheet data={algebraToGeometrySheet} variant="grouped" />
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
            id="complex-plane-pitfalls"
            title="Common pitfalls with the complex plane"
            source="/complex-numbers/geometric-representation"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Representation</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   
   />
   <LessonLinks url="/complex-numbers/geometric-representation" />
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