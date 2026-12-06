// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords=['function families','parent functions','linear function','quadratic function','exponential function','polynomial functions','rational functions','absolute value function','square root function','types of functions','function classification','logarithmic function','cubic function','radical functions']

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation: identifying a family from each representation
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Source</th>
//       <th style="${tableHeaders.aggregation}">What to look for</th>
//       <th style="${tableHeaders.aggregation}">Family-specific clues</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the defining algebraic operation or structure</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x in the exponent → exponential; x under a radical → radical; ratio of polynomials → rational; highest power of x = n → polynomial of degree n</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">overall shape and key features</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight line → linear; parabola → quadratic; S-curve → cubic; periodic wave → trigonometric; asymptotes → rational or exponential</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Table of values</td>
//       <td style="padding: 12px 15px; color: #34495e;">how outputs change as inputs step uniformly</td>
//       <td style="padding: 12px 15px; color: #34495e;">constant differences between outputs → linear; constant ratios → exponential; symmetric pattern around a center → quadratic</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — comparison: nth root by parity
//   const obj11Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">n parity</th>
//       <th style="${tableHeaders.comparison}">Domain</th>
//       <th style="${tableHeaders.comparison}">Range</th>
//       <th style="${tableHeaders.comparison}">Symmetry</th>
//       <th style="${tableHeaders.comparison}">Shape</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even n (4th, 6th, ...)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none — only the right half exists</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">resembles √x: starts at origin, increasing, concave down; higher even roots flatter near 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Odd n (5th, 7th, ...)</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
//       <td style="padding: 12px 15px; color: #34495e;">odd — point symmetry about the origin</td>
//       <td style="padding: 12px 15px; color: #34495e;">resembles ∛x: S-curve through origin; higher odd roots flatter</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj17 — aggregation: growth rate hierarchy
//   const obj17Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Family</th>
//       <th style="${tableHeaders.aggregation}">Examples</th>
//       <th style="${tableHeaders.aggregation}">Growth speed for large x</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln(x), log₁₀(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slowest — unbounded but very gradual</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Root functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x, ∛x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slow — increases but below linear</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x, 2x − 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant rate of change</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial (degree ≥ 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x², x³, x⁴</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accelerating — faster than linear</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Exponential</td>
//       <td style="padding: 12px 15px; color: #34495e;">2ˣ, eˣ</td>
//       <td style="padding: 12px 15px; color: #34495e;">fastest — eventually overtakes any polynomial</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj18 — summary capstone: all families at a glance
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Family</th>
//       <th style="${tableHeaders.summary}">Parent form</th>
//       <th style="${tableHeaders.summary}">Domain</th>
//       <th style="${tableHeaders.summary}">Range</th>
//       <th style="${tableHeaders.summary}">Defining feature</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{c}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mx + b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant slope, straight line</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax² + bx + c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[k, ∞) or (−∞, k]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parabola with vertex (h, k)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax³ + …</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve; up to 2 turning points</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Higher polynomial (deg n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aₙxⁿ + … + a₀</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ (odd n) or bounded one side (even n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">up to n zeros, n − 1 turning points; smooth everywhere</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(x) ⁄ Q(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ excluding zeros of Q</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">varies</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical and horizontal asymptotes; holes possible</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">starts at origin, concave down, gradually rising</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cube root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve through origin; odd symmetry</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nth root, even n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flatter generalization of √x</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nth root, odd n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flatter generalization of ∛x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V-shape with vertex at origin</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Step (floor / ceiling)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⌊x⌋, ⌈x⌉</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℤ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">staircase — horizontal segments with jumps</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a · bˣ (b &gt; 0, b ≠ 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞) or (−∞, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rapid growth or decay; horizontal asymptote y = 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of exp; vertical asymptote x = 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine / cosine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin(x), cos(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">periodic wave, period 2π</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent</td>
//       <td style="padding: 12px 15px; color: #34495e;">tan(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">ℝ excl. π⁄2 + nπ</td>
//       <td style="padding: 12px 15px; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; color: #34495e;">period π; vertical asymptotes at excluded points</td>
//     </tr>
//   </tbody>
// </table>
// `


// //   const sectionsContent = {

// //     obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## Families on This Page
 
// // • [Parent Function](!/functions/definitions#parent_function) — simplest member of each family, the baseline for transformations
// // • [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, horizontal line
// // • [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, straight line
// // • [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabola
// // • [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shape
 
// // ## Classification
 
// // • [Piecewise Function](!/functions/definitions#piecewise_function) — different formulas on different intervals
// // • [One-to-One Function](!/functions/definitions#one_to_one_function) — determines which families have inverses
// // • [Increasing Function](!/functions/definitions#increasing_function) — characterizes monotonic families like exponentials and logarithms
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },

// //   obj1: {
// //     title: `What is a Function Family`,
// //     content: `A function family is a collection of functions sharing the same fundamental structure. Members of a family are defined by a common formula type, with parameters that vary from one member to another.

// // The linear family consists of all functions of the form $f(x) = mx + b$. The parameters $m$ and $b$ vary, but every member is a line. Change $m$, and the slope changes. Change $b$, and the line shifts vertically. The underlying linearity persists.

// // The quadratic family consists of all functions of the form $f(x) = ax^2 + bx + c$ with $a \\neq 0$. Every member is a parabola. The parameters control opening direction, width, and position, but the parabolic shape is fixed.

// // Each family has a parent function — the simplest representative, typically with parameters set to produce the most basic shape. For linear functions, the parent is $f(x) = x$. For quadratics, it is $f(x) = x^2$. Other family members arise through [transformations](!/functions/transformations) of the parent.

// // Recognizing family membership enables prediction. Knowing a function is exponential immediately suggests rapid growth or decay, a horizontal asymptote, and a [domain](!/functions/domain) of all real numbers.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Identifying Function Families`,
// //     content: `Identifying a function's family requires recognizing its structural features — the algebraic form, the [graph](!/functions/graphs) shape, or the behavior pattern.

// // From an equation: Look for the defining operation. A polynomial in $x$ with highest power $2$ is quadratic. A ratio of polynomials is rational. An expression with $x$ in the exponent is exponential. An expression with $x$ under a radical is a radical function.

// // From a graph: Look for characteristic shapes. A straight line indicates linear. A U-shape or inverted U indicates quadratic. An S-curve passing through the origin suggests cubic. A curve with asymptotes suggests rational or exponential. Periodic waves indicate trigonometric.

// // From a table: Look for patterns in how outputs change. Constant differences between successive outputs suggest linear. Constant ratios suggest exponential. Symmetric patterns around a central point suggest quadratic.

// // Some functions belong to multiple families depending on perspective. The function $f(x) = x^4$ is polynomial (degree four) and also a power function. Context determines which classification is most useful.

// // The table below collects the diagnostic clues by source — equation, graph, or table — alongside the family-specific signs that point to each common family.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Constant Functions`,
// //     content: `A constant function has the form $f(x) = c$ where $c$ is a fixed number. Every input produces the same output.

// // The [graph](!/functions/graphs) is a horizontal line at height $c$. It extends infinitely left and right, never rising, never falling.

// // [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// // [Range](!/functions/range): the single value $\\{c\\}$.

// // Constant functions are technically polynomials of degree $0$ (when $c \\neq 0$). They are also the simplest [piecewise](!/functions/piecewise) building blocks — each piece of a step function is constant.

// // Key [properties](!/functions/properties): Even symmetry (symmetric about the $y$-axis). Neither increasing nor decreasing — perfectly flat. Bounded both above and below by the constant value itself. Continuous everywhere.

// // As limiting behavior, other functions may approach constant functions. A rational function with horizontal asymptote $y = 3$ behaves increasingly like the constant function $f(x) = 3$ as $|x| \\to \\infty$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Linear Functions`,
// //     content: `A linear function has the form $f(x) = mx + b$ where $m$ is the slope and $b$ is the $y$-intercept. The [graph](!/functions/graphs) is a straight line.

// // The slope $m$ determines direction and steepness. When $m > 0$, the line rises from left to right. When $m < 0$, it falls. When $m = 0$, the line is horizontal (a constant function). Larger $|m|$ means steeper slope.

// // The $y$-intercept $b$ is the output when $x = 0$ — where the line crosses the vertical axis.

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): all real numbers (when $m \\neq 0$).

// // Linear functions have constant rate of change — the slope. Moving one unit right always changes the output by exactly $m$ units.

// // Every linear function with $m \\neq 0$ is one-to-one, passing the horizontal line test. Its [inverse](!/functions/inverse) is also linear: $f^{-1}(x) = \\dfrac{x - b}{m}$.

// // The parent linear function is $f(x) = x$ — slope $1$, passing through the origin at $45°$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Quadratic Functions`,
// //     content: `A quadratic function has the form $f(x) = ax^2 + bx + c$ where $a \\neq 0$. The [graph](!/functions/graphs) is a parabola.

// // When $a > 0$, the parabola opens upward with a minimum at the vertex. When $a < 0$, it opens downward with a maximum at the vertex. Larger $|a|$ makes the parabola narrower; smaller $|a|$ makes it wider.

// // The vertex occurs at $x = -\\dfrac{b}{2a}$. The vertex form $f(x) = a(x - h)^2 + k$ places the vertex at $(h, k)$ and shows transformations explicitly.

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): $[k, \\infty)$ when $a > 0$; $(-\\infty, k]$ when $a < 0$.

// // Quadratics have axis of symmetry — the vertical line through the vertex. They are not one-to-one on their natural domain but become one-to-one when restricted to one side of the vertex.

// // Zeros (if real) are found by factoring, completing the square, or the quadratic formula. The discriminant $b^2 - 4ac$ determines whether there are two, one, or no real zeros.

// // The parent quadratic function is $f(x) = x^2$ — vertex at the origin, opening upward.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Cubic Functions`,
// //     content: `A cubic function has the form $f(x) = ax^3 + bx^2 + cx + d$ where $a \\neq 0$. The [graph](!/functions/graphs) has an S-curve shape with possible turning points.

// // When $a > 0$, the function falls on the far left and rises on the far right. When $a < 0$, it rises on the far left and falls on the far right. The ends always go in opposite directions.

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): all real numbers.

// // Every cubic has at least one real zero — the S-curve must cross the $x$-axis somewhere. It may have one, two, or three real zeros depending on its specific coefficients.

// // Cubics have at most two turning points (local maximum and minimum). Some cubics, like $f(x) = x^3$, have no turning points — they increase throughout.

// // The inflection point, where concavity changes, occurs at $x = -\\dfrac{b}{3a}$. The parent cubic $f(x) = x^3$ has its inflection point at the origin, with odd symmetry about that point.

// // Cubic functions are one-to-one only when they have no turning points (monotonic cubics). The parent $f(x) = x^3$ is one-to-one, with [inverse](!/functions/inverse) $f^{-1}(x) = \\sqrt[3]{x}$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Higher-Degree Polynomial Functions`,
// //     content: `Polynomial functions of degree $n \\geq 4$ extend the patterns established by quadratics and cubics.

// // $$f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0, \\quad a_n \\neq 0$$

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): all real numbers for odd degree; bounded on one side for even degree.

// // End behavior depends on degree and leading coefficient. Even degree: both ends go the same direction (up if $a_n > 0$, down if $a_n < 0$). Odd degree: ends go opposite directions.

// // A polynomial of degree $n$ has at most $n$ real zeros and at most $n - 1$ turning points.

// // Degree $4$ (quartic): up to four zeros, up to three turning points, W-shape or M-shape possible.

// // Degree $5$ (quintic): up to five zeros, up to four turning points, always crosses the $x$-axis at least once.

// // The [graph](!/functions/graphs) is always smooth — no corners, breaks, or asymptotes. Polynomials are continuous everywhere and have derivatives of all orders.

// // Higher-degree polynomials are covered in detail in the algebra section on polynomials.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Rational Functions`,
// //     content: `A rational function is a ratio of two polynomials:

// // $$f(x) = \\frac{P(x)}{Q(x)}$$

// // The [domain](!/functions/domain) excludes values where $Q(x) = 0$. These exclusions create vertical asymptotes or holes.

// // Vertical asymptotes occur where $Q(x) = 0$ and $P(x) \\neq 0$. The function approaches $\\pm\\infty$ near these values.

// // Holes (removable discontinuities) occur where both $P(x) = 0$ and $Q(x) = 0$ share a common factor. The graph has a gap at that point.

// // Horizontal asymptotes describe end behavior:
// // - Degree of $P <$ degree of $Q$: horizontal asymptote at $y = 0$.
// // - Degrees equal: horizontal asymptote at $y = \\dfrac{\\text{leading coefficient of } P}{\\text{leading coefficient of } Q}$.
// // - Degree of $P >$ degree of $Q$: no horizontal asymptote (oblique asymptote if degree difference is $1$).

// // The simplest rational function is $f(x) = \\dfrac{1}{x}$, with vertical asymptote at $x = 0$, horizontal asymptote at $y = 0$, and hyperbolic shape with branches in quadrants I and III.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Square Root Function`,
// //     content: `The square root function has the form $f(x) = \\sqrt{x}$ or, more generally, $f(x) = \\sqrt{g(x)}$.

// // The parent function $f(x) = \\sqrt{x}$ starts at the origin and rises gradually to the right, curving ever more gently.

// // [Domain](!/functions/domain): $[0, \\infty)$ — the radicand must be non-negative.

// // [Range](!/functions/range): $[0, \\infty)$ — square roots are non-negative.

// // The [graph](!/functions/graphs) is the right half of a parabola lying on its side. It is the [inverse](!/functions/inverse) of $f(x) = x^2$ restricted to $[0, \\infty)$.

// // Key [properties](!/functions/properties): Increasing on entire domain. Concave down — the rate of increase slows. One-to-one. Continuous on its domain.

// // The function increases without bound but ever more slowly: $\\sqrt{100} = 10$, $\\sqrt{10000} = 100$. Doubling the input does not double the output.

// // Transformations shift the starting point. For $f(x) = \\sqrt{x - h} + k$, the graph starts at $(h, k)$ instead of the origin.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Cube Root Function`,
// //     content: `The cube root function has the form $f(x) = \\sqrt[3]{x}$ or $f(x) = x^{1/3}$.

// // Unlike the square root, the cube root accepts negative inputs. Every real number has a real cube root.

// // [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// // [Range](!/functions/range): all real numbers $(-\\infty, \\infty)$.

// // The [graph](!/functions/graphs) passes through the origin and extends in both directions, with an S-like shape but gentler than a cubic. It flattens as $|x|$ increases.

// // Key [properties](!/functions/properties): Odd symmetry about the origin — $f(-x) = -f(x)$. Increasing on entire domain. Concave up for $x < 0$, concave down for $x > 0$, with inflection point at the origin. One-to-one.

// // The cube root function is the [inverse](!/functions/inverse) of $f(x) = x^3$. Both functions have domain and range all real numbers, and both are one-to-one.

// // Growth is slower than linear: $\\sqrt[3]{1000} = 10$, $\\sqrt[3]{1000000} = 100$. The cube root tames large numbers, making them more manageable.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Other Radical Functions`,
// //     content: `The $n$th root function $f(x) = \\sqrt[n]{x} = x^{1/n}$ generalizes square and cube roots.

// // For even $n$ (fourth root, sixth root, etc.):
// // - [Domain](!/functions/domain): $[0, \\infty)$
// // - [Range](!/functions/range): $[0, \\infty)$
// // - Behavior resembles square root — starting at origin, increasing, concave down
// // - Higher even roots are flatter near the origin and rise more slowly

// // For odd $n$ (fifth root, seventh root, etc.):
// // - Domain: all real numbers
// // - Range: all real numbers
// // - Behavior resembles cube root — S-shaped curve through origin
// // - Odd symmetry about the origin
// // - Higher odd roots are flatter, rising and falling more slowly

// // All $n$th root functions are one-to-one. Each is the [inverse](!/functions/inverse) of the corresponding power function $x^n$ (with appropriate domain restriction for even $n$).

// // Radical functions with expressions under the root — like $f(x) = \\sqrt{x^2 + 1}$ or $f(x) = \\sqrt[3]{2x - 5}$ — combine radical behavior with [transformations](!/functions/transformations) and [compositions](!/functions/composition).

// // The table below sets the even-n and odd-n cases side by side with their domains, ranges, symmetry, and characteristic shape.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Absolute Value Function`,
// //     content: `The absolute value function $f(x) = |x|$ returns the distance of $x$ from zero — always non-negative.

// // The [piecewise](!/functions/piecewise) definition:

// // $$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): $[0, \\infty)$.

// // The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at the vertex, connecting continuously but with a sharp corner.

// // Key [properties](!/functions/properties): Even symmetry — $|{-x}| = |x|$. Decreasing on $(-\\infty, 0)$, increasing on $(0, \\infty)$. Not one-to-one (fails horizontal line test). Not differentiable at $x = 0$ (sharp corner).

// // Transformations: $f(x) = a|x - h| + k$ has vertex at $(h, k)$. The coefficient $a$ controls steepness and direction (opening upward if $a > 0$, downward if $a < 0$).

// // Equations with absolute values often split into cases: $|x - 3| = 5$ means $x - 3 = 5$ or $x - 3 = -5$, giving $x = 8$ or $x = -2$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `Step Functions`,
// //     content: `Step functions are [piecewise](!/functions/piecewise) functions where each piece is constant. The [graph](!/functions/graphs) consists of horizontal segments with jumps between them.

// // The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

// // $$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -0.3 \\rfloor = -1, \\quad \\lfloor 4 \\rfloor = 4$$

// // The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

// // $$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -0.3 \\rceil = 0, \\quad \\lceil 4 \\rceil = 4$$

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): all integers $\\mathbb{Z}$.

// // Both functions have jump discontinuities at every integer. The floor function is continuous from the right; the ceiling function is continuous from the left.

// // Applications include rounding, pricing tiers (postage by weight), and converting continuous quantities to discrete categories. Any situation where values snap to fixed levels suggests a step function model.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj14: {
// //     title: `Exponential Functions`,
// //     content: `An exponential function has the form $f(x) = a \\cdot b^x$ where $b > 0$, $b \\neq 1$, and $a \\neq 0$. The variable appears in the exponent.

// // When $b > 1$: exponential growth. The function increases rapidly as $x$ increases, approaching $0$ as $x \\to -\\infty$.

// // When $0 < b < 1$: exponential decay. The function decreases rapidly as $x$ increases, approaching $0$ as $x \\to \\infty$.

// // [Domain](!/functions/domain): all real numbers.

// // [Range](!/functions/range): $(0, \\infty)$ when $a > 0$; $(-\\infty, 0)$ when $a < 0$.

// // Key [properties](!/functions/properties): Horizontal asymptote at $y = 0$. Always positive (when $a > 0$). One-to-one. Continuous everywhere.

// // The natural exponential $f(x) = e^x$ uses base $e \\approx 2.718$. It is ubiquitous in calculus because it is its own derivative.

// // Exponential functions are [inverses](!/functions/inverse) of logarithmic functions with the same base. This connection makes logarithms essential for solving exponential equations.

// // Detailed treatment appears in the algebra section on exponential functions.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj15: {
// //     title: `Logarithmic Functions`,
// //     content: `A logarithmic function has the form $f(x) = \\log_b(x)$ where $b > 0$ and $b \\neq 1$. It is the [inverse](!/functions/inverse) of the exponential function with the same base.

// // The logarithm answers: to what power must $b$ be raised to produce $x$?

// // $$\\log_b(x) = y \\iff b^y = x$$

// // [Domain](!/functions/domain): $(0, \\infty)$ — only positive inputs.

// // [Range](!/functions/range): all real numbers.

// // The [graph](!/functions/graphs) passes through $(1, 0)$ since $\\log_b(1) = 0$. It has a vertical asymptote at $x = 0$. When $b > 1$, the function increases slowly. When $0 < b < 1$, it decreases.

// // Key [properties](!/functions/properties): One-to-one. Continuous on its domain. Unbounded above and below, but grows very slowly.

// // Common bases: $\\log_{10}(x) = \\log(x)$ (common logarithm), $\\log_e(x) = \\ln(x)$ (natural logarithm).

// // Logarithms convert multiplication to addition: $\\log(ab) = \\log(a) + \\log(b)$. This property underlies their historical use in computation and their modern role in scaling (decibels, pH, Richter scale).

// // Detailed treatment appears in the algebra section on logarithms.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj16: {
// //     title: `Trigonometric Functions`,
// //     content: `The trigonometric functions arise from the unit circle and model periodic phenomena.

// // Sine: $f(x) = \\sin(x)$
// // - [Domain](!/functions/domain): all real numbers
// // - [Range](!/functions/range): $[-1, 1]$
// // - Period: $2\\pi$
// // - Odd function: $\\sin(-x) = -\\sin(x)$

// // Cosine: $f(x) = \\cos(x)$
// // - Domain: all real numbers
// // - Range: $[-1, 1]$
// // - Period: $2\\pi$
// // - Even function: $\\cos(-x) = \\cos(x)$

// // Tangent: $f(x) = \\tan(x)$
// // - Domain: all real numbers except $x = \\dfrac{\\pi}{2} + n\\pi$
// // - Range: all real numbers
// // - Period: $\\pi$
// // - Vertical asymptotes at excluded points

// // Reciprocal functions — cosecant, secant, cotangent — are defined as reciprocals of sine, cosine, and tangent respectively.

// // All trigonometric functions are periodic, repeating their values at regular intervals. Amplitude, period, and phase shift can be modified through [transformations](!/functions/transformations).

// // [Inverse trigonometric functions](!/functions/inverse) exist on restricted domains where the original functions are one-to-one.

// // Detailed treatment appears in the trigonometry section.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj17: {
// //     title: `Comparing Function Families`,
// //     content: `Different families exhibit different growth rates, domain restrictions, and characteristic behaviors.

// // Growth comparison for large $x$:
// // - Logarithmic grows slowest: $\\ln(x)$
// // - Root functions: $\\sqrt{x}$, $\\sqrt[3]{x}$
// // - Linear: $x$
// // - Polynomial: $x^2$, $x^3$, etc.
// // - Exponential grows fastest: $2^x$, $e^x$

// // Eventually, exponentials overtake any polynomial, and polynomials overtake any logarithm.

// // Domain comparison:
// // - All reals: polynomials, odd-root functions, exponentials, sine, cosine
// // - Restricted: even-root functions ($x \\geq 0$), logarithms ($x > 0$), rational (excludes zeros of denominator)

// // Invertibility:
// // - Always one-to-one: linear (non-constant), exponential, logarithmic, cubic (if monotonic), odd roots
// // - Not one-to-one without restriction: quadratic, absolute value, even powers, sine, cosine

// // Periodicity:
// // - Periodic: trigonometric functions
// // - Non-periodic: all polynomial, rational, exponential, logarithmic, radical functions

// // Each family has its natural applications. Linear for constant rates. Quadratic for projectile motion. Exponential for growth and decay. Trigonometric for cycles. Choosing the right family is the first step in mathematical modeling.

// // The table below puts the growth ranking in compact form with representative examples — handy when comparing how fast different families ultimately grow.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj18: {
// //     title: `Families at a Glance`,
// //     content: `The page covers more than a dozen function families, each with its own algebraic structure, characteristic graph, domain restrictions, and identifying features. The table below collects them all in one place — useful as a reference card when classifying an unfamiliar function or recalling a family's key properties at a glance.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// // }

// const sectionsContent = {

//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Families on This Page
 
// • [Parent Function](!/functions/definitions#parent_function) — simplest member of each family, the baseline for transformations
// • [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, horizontal line
// • [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, straight line
// • [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabola
// • [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shape
 
// ## Classification
 
// • [Piecewise Function](!/functions/definitions#piecewise_function) — different formulas on different intervals
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — determines which families have inverses
// • [Increasing Function](!/functions/definitions#increasing_function) — characterizes monotonic families like exponentials and logarithms
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is a Function Family`,
//     content: `A function family is a collection of functions sharing the same fundamental structure. Members of a family are defined by a common formula type, with parameters that vary from one member to another.

// The linear family consists of all functions of the form $f(x) = mx + b$. The parameters $m$ and $b$ vary, but every member is a line. Change $m$, and the slope changes. Change $b$, and the line shifts vertically. The underlying linearity persists.

// The quadratic family consists of all functions of the form $f(x) = ax^2 + bx + c$ with $a \\neq 0$. Every member is a parabola. The parameters control opening direction, width, and position, but the parabolic shape is fixed.

// Each family has a parent function — the simplest representative, typically with parameters set to produce the most basic shape. For linear functions, the parent is $f(x) = x$. For quadratics, it is $f(x) = x^2$. Other family members arise through [transformations](!/functions/transformations) of the parent.

// Recognizing family membership enables prediction. Knowing a function is exponential immediately suggests rapid growth or decay, a horizontal asymptote, and a [domain](!/functions/domain) of all real numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Identifying Function Families`,
//     content: `Identifying a function's family requires recognizing its structural features — the algebraic form, the [graph](!/functions/graphs) shape, or the behavior pattern.

// From an equation: Look for the defining operation. A polynomial in $x$ with highest power $2$ is quadratic. A ratio of polynomials is rational. An expression with $x$ in the exponent is exponential. An expression with $x$ under a radical is a radical function.

// From a graph: Look for characteristic shapes. A straight line indicates linear. A U-shape or inverted U indicates quadratic. An S-curve passing through the origin suggests cubic. A curve with asymptotes suggests rational or exponential. Periodic waves indicate trigonometric.

// From a table: Look for patterns in how outputs change. Constant differences between successive outputs suggest linear. Constant ratios suggest exponential. Symmetric patterns around a central point suggest quadratic.

// Some functions belong to multiple families depending on perspective. The function $f(x) = x^4$ is polynomial (degree four) and also a power function. Context determines which classification is most useful.

// The table below collects the diagnostic clues by source — equation, graph, or table — alongside the family-specific signs that point to each common family.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Constant Functions`,
//     content: `A constant function has the form $f(x) = c$ where $c$ is a fixed number. Every input produces the same output.

// The [graph](!/functions/graphs) is a horizontal line at height $c$. It extends infinitely left and right, never rising, never falling.

// [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// [Range](!/functions/range): the single value $\\{c\\}$.

// Constant functions are technically polynomials of degree $0$ (when $c \\neq 0$). They are also the simplest [piecewise](!/functions/piecewise) building blocks — each piece of a step function is constant.

// Key [properties](!/functions/properties): Even symmetry (symmetric about the $y$-axis). Neither increasing nor decreasing — perfectly flat. Bounded both above and below by the constant value itself. Continuous everywhere.

// As limiting behavior, other functions may approach constant functions. A rational function with horizontal asymptote $y = 3$ behaves increasingly like the constant function $f(x) = 3$ as $|x| \\to \\infty$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Linear Functions`,
//     content: `A linear function has the form:

// @academic[formula_callout:Slope Intercept Form
// $$f(x) = mx + b$$
// /functions/formulas#slope_intercept_form]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// where $m$ is the slope and $b$ is the $y$-intercept. The [graph](!/functions/graphs) is a straight line.

// The slope $m$ determines direction and steepness. When $m > 0$, the line rises from left to right. When $m < 0$, it falls. When $m = 0$, the line is horizontal (a constant function). Larger $|m|$ means steeper slope.

// The $y$-intercept $b$ is the output when $x = 0$ — where the line crosses the vertical axis.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers (when $m \\neq 0$).

// Linear functions have constant rate of change — the slope. Moving one unit right always changes the output by exactly $m$ units.

// Every linear function with $m \\neq 0$ is one-to-one, passing the horizontal line test. Its [inverse](!/functions/inverse) is also linear: $f^{-1}(x) = \\dfrac{x - b}{m}$.

// The parent linear function is $f(x) = x$ — slope $1$, passing through the origin at $45°$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Quadratic Functions`,
//     content: `A quadratic function has the form:

// @academic[formula_callout:Standard Form Quadratic
// $$f(x) = ax^2 + bx + c$$
// /functions/formulas#standard_form_quadratic]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// where $a \\neq 0$. The [graph](!/functions/graphs) is a parabola.

// When $a > 0$, the parabola opens upward with a minimum at the vertex. When $a < 0$, it opens downward with a maximum at the vertex. Larger $|a|$ makes the parabola narrower; smaller $|a|$ makes it wider.

// The vertex sits on the axis of symmetry:

// @academic[formula_callout:Axis of Symmetry
// $$x = -\\frac{b}{2a}$$
// /functions/formulas#axis_of_symmetry]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The vertex form places the vertex at $(h, k)$ explicitly and shows transformations directly:

// @academic[formula_callout:Vertex Form Quadratic
// $$f(x) = a(x - h)^2 + k$$
// /functions/formulas#vertex_form_quadratic]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The vertex's coordinates can be recovered from the standard-form coefficients directly:

// @academic[formula_callout:Vertex from Coefficients
// $$h = -\\frac{b}{2a}, \\quad k = f(h)$$
// /functions/formulas#vertex_from_coefficients]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $[k, \\infty)$ when $a > 0$; $(-\\infty, k]$ when $a < 0$.

// Quadratics have axis of symmetry — the vertical line through the vertex. They are not one-to-one on their natural domain but become one-to-one when restricted to one side of the vertex.

// Zeros (if real) are found by factoring, completing the square, or the quadratic formula. The discriminant $b^2 - 4ac$ determines whether there are two, one, or no real zeros.

// The parent quadratic function is $f(x) = x^2$ — vertex at the origin, opening upward.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Cubic Functions`,
//     content: `A cubic function has the form $f(x) = ax^3 + bx^2 + cx + d$ where $a \\neq 0$. The [graph](!/functions/graphs) has an S-curve shape with possible turning points.

// When $a > 0$, the function falls on the far left and rises on the far right. When $a < 0$, it rises on the far left and falls on the far right. The ends always go in opposite directions.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers.

// Every cubic has at least one real zero — the S-curve must cross the $x$-axis somewhere. It may have one, two, or three real zeros depending on its specific coefficients.

// Cubics have at most two turning points (local maximum and minimum). Some cubics, like $f(x) = x^3$, have no turning points — they increase throughout.

// The inflection point, where concavity changes, occurs at $x = -\\dfrac{b}{3a}$. The parent cubic $f(x) = x^3$ has its inflection point at the origin, with odd symmetry about that point.

// Cubic functions are one-to-one only when they have no turning points (monotonic cubics). The parent $f(x) = x^3$ is one-to-one, with [inverse](!/functions/inverse) $f^{-1}(x) = \\sqrt[3]{x}$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Higher-Degree Polynomial Functions`,
//     content: `Polynomial functions of degree $n \\geq 4$ extend the patterns established by quadratics and cubics.

// $$f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0, \\quad a_n \\neq 0$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers for odd degree; bounded on one side for even degree.

// End behavior depends on degree and leading coefficient. Even degree: both ends go the same direction (up if $a_n > 0$, down if $a_n < 0$). Odd degree: ends go opposite directions.

// A polynomial of degree $n$ has at most $n$ real zeros and at most $n - 1$ turning points.

// Degree $4$ (quartic): up to four zeros, up to three turning points, W-shape or M-shape possible.

// Degree $5$ (quintic): up to five zeros, up to four turning points, always crosses the $x$-axis at least once.

// The [graph](!/functions/graphs) is always smooth — no corners, breaks, or asymptotes. Polynomials are continuous everywhere and have derivatives of all orders.

// Higher-degree polynomials are covered in detail in the algebra section on polynomials.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Rational Functions`,
//     content: `A rational function is a ratio of two polynomials:

// $$f(x) = \\frac{P(x)}{Q(x)}$$

// The [domain](!/functions/domain) excludes values where $Q(x) = 0$. These exclusions create vertical asymptotes or holes.

// Vertical asymptotes occur where the denominator vanishes but the numerator does not. Formally:

// @academic[formula_callout:Vertical Asymptote Rational
// $$x = a \\quad \\text{where } Q(a) = 0 \\text{ and } P(a) \\neq 0$$
// /functions/formulas#vertical_asymptote_rational]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The function approaches $\\pm\\infty$ near these values.

// Holes (removable discontinuities) occur where both $P(x) = 0$ and $Q(x) = 0$ share a common factor. The graph has a gap at that point.

// Horizontal asymptotes describe end behavior. When the degrees of numerator and denominator are equal, the asymptote sits at the ratio of leading coefficients:

// @academic[formula_callout:Horizontal Asymptote Equal Degree
// $$y = \\frac{a_n}{b_m} \\quad \\text{when } \\deg P = \\deg Q$$
// /functions/formulas#horizontal_asymptote_equal_degree]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When the numerator's degree is lower than the denominator's, the asymptote is the $x$-axis itself:

// @academic[formula_callout:Horizontal Asymptote Numerator Lower
// $$y = 0 \\quad \\text{when } \\deg P < \\deg Q$$
// /functions/formulas#horizontal_asymptote_numerator_lower]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When the numerator's degree exceeds the denominator's, there is no horizontal asymptote — an oblique asymptote appears when the degree difference is exactly $1$.

// The simplest rational function is $f(x) = \\dfrac{1}{x}$, with vertical asymptote at $x = 0$, horizontal asymptote at $y = 0$, and hyperbolic shape with branches in quadrants I and III.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Square Root Function`,
//     content: `The square root function has the form $f(x) = \\sqrt{x}$ or, more generally, $f(x) = \\sqrt{g(x)}$.

// The parent function $f(x) = \\sqrt{x}$ starts at the origin and rises gradually to the right, curving ever more gently.

// [Domain](!/functions/domain): $[0, \\infty)$ — the radicand must be non-negative.

// [Range](!/functions/range): $[0, \\infty)$ — square roots are non-negative.

// The [graph](!/functions/graphs) is the right half of a parabola lying on its side. It is the [inverse](!/functions/inverse) of $f(x) = x^2$ restricted to $[0, \\infty)$.

// Key [properties](!/functions/properties): Increasing on entire domain. Concave down — the rate of increase slows. One-to-one. Continuous on its domain.

// The function increases without bound but ever more slowly: $\\sqrt{100} = 10$, $\\sqrt{10000} = 100$. Doubling the input does not double the output.

// Transformations shift the starting point. For $f(x) = \\sqrt{x - h} + k$, the graph starts at $(h, k)$ instead of the origin.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Cube Root Function`,
//     content: `The cube root function has the form $f(x) = \\sqrt[3]{x}$ or $f(x) = x^{1/3}$.

// Unlike the square root, the cube root accepts negative inputs. Every real number has a real cube root.

// [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// [Range](!/functions/range): all real numbers $(-\\infty, \\infty)$.

// The [graph](!/functions/graphs) passes through the origin and extends in both directions, with an S-like shape but gentler than a cubic. It flattens as $|x|$ increases.

// Key [properties](!/functions/properties): Odd symmetry about the origin — $f(-x) = -f(x)$. Increasing on entire domain. Concave up for $x < 0$, concave down for $x > 0$, with inflection point at the origin. One-to-one.

// The cube root function is the [inverse](!/functions/inverse) of $f(x) = x^3$. Both functions have domain and range all real numbers, and both are one-to-one.

// Growth is slower than linear: $\\sqrt[3]{1000} = 10$, $\\sqrt[3]{1000000} = 100$. The cube root tames large numbers, making them more manageable.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Other Radical Functions`,
//     content: `The $n$th root function $f(x) = \\sqrt[n]{x} = x^{1/n}$ generalizes square and cube roots.

// For even $n$ (fourth root, sixth root, etc.):
// - [Domain](!/functions/domain): $[0, \\infty)$
// - [Range](!/functions/range): $[0, \\infty)$
// - Behavior resembles square root — starting at origin, increasing, concave down
// - Higher even roots are flatter near the origin and rise more slowly

// For odd $n$ (fifth root, seventh root, etc.):
// - Domain: all real numbers
// - Range: all real numbers
// - Behavior resembles cube root — S-shaped curve through origin
// - Odd symmetry about the origin
// - Higher odd roots are flatter, rising and falling more slowly

// All $n$th root functions are one-to-one. Each is the [inverse](!/functions/inverse) of the corresponding power function $x^n$ (with appropriate domain restriction for even $n$).

// Radical functions with expressions under the root — like $f(x) = \\sqrt{x^2 + 1}$ or $f(x) = \\sqrt[3]{2x - 5}$ — combine radical behavior with [transformations](!/functions/transformations) and [compositions](!/functions/composition).

// The table below sets the even-n and odd-n cases side by side with their domains, ranges, symmetry, and characteristic shape.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Absolute Value Function`,
//     content: `The absolute value function $f(x) = |x|$ returns the distance of $x$ from zero — always non-negative.

// The [piecewise](!/functions/piecewise) definition:

// $$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $[0, \\infty)$.

// The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at the vertex, connecting continuously but with a sharp corner.

// Key [properties](!/functions/properties): Even symmetry — $|{-x}| = |x|$. Decreasing on $(-\\infty, 0)$, increasing on $(0, \\infty)$. Not one-to-one (fails horizontal line test). Not differentiable at $x = 0$ (sharp corner).

// Transformations: $f(x) = a|x - h| + k$ has vertex at $(h, k)$. The coefficient $a$ controls steepness and direction (opening upward if $a > 0$, downward if $a < 0$).

// Equations with absolute values often split into cases: $|x - 3| = 5$ means $x - 3 = 5$ or $x - 3 = -5$, giving $x = 8$ or $x = -2$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Step Functions`,
//     content: `Step functions are [piecewise](!/functions/piecewise) functions where each piece is constant. The [graph](!/functions/graphs) consists of horizontal segments with jumps between them.

// The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

// $$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -0.3 \\rfloor = -1, \\quad \\lfloor 4 \\rfloor = 4$$

// The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

// $$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -0.3 \\rceil = 0, \\quad \\lceil 4 \\rceil = 4$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all integers $\\mathbb{Z}$.

// Both functions have jump discontinuities at every integer. The floor function is continuous from the right; the ceiling function is continuous from the left.

// Applications include rounding, pricing tiers (postage by weight), and converting continuous quantities to discrete categories. Any situation where values snap to fixed levels suggests a step function model.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `Exponential Functions`,
//     content: `An exponential function has the form $f(x) = a \\cdot b^x$ where $b > 0$, $b \\neq 1$, and $a \\neq 0$. The variable appears in the exponent.

// When $b > 1$: exponential growth. The function increases rapidly as $x$ increases, approaching $0$ as $x \\to -\\infty$.

// When $0 < b < 1$: exponential decay. The function decreases rapidly as $x$ increases, approaching $0$ as $x \\to \\infty$.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $(0, \\infty)$ when $a > 0$; $(-\\infty, 0)$ when $a < 0$.

// Key [properties](!/functions/properties): Horizontal asymptote at $y = 0$. Always positive (when $a > 0$). One-to-one. Continuous everywhere.

// The natural exponential $f(x) = e^x$ uses base $e \\approx 2.718$. It is ubiquitous in calculus because it is its own derivative.

// Exponential functions are [inverses](!/functions/inverse) of logarithmic functions with the same base. This connection makes logarithms essential for solving exponential equations.

// Detailed treatment appears in the algebra section on exponential functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj15: {
//     title: `Logarithmic Functions`,
//     content: `A logarithmic function has the form $f(x) = \\log_b(x)$ where $b > 0$ and $b \\neq 1$. It is the [inverse](!/functions/inverse) of the exponential function with the same base.

// The logarithm answers: to what power must $b$ be raised to produce $x$?

// $$\\log_b(x) = y \\iff b^y = x$$

// [Domain](!/functions/domain): $(0, \\infty)$ — only positive inputs.

// [Range](!/functions/range): all real numbers.

// The [graph](!/functions/graphs) passes through $(1, 0)$ since $\\log_b(1) = 0$. It has a vertical asymptote at $x = 0$. When $b > 1$, the function increases slowly. When $0 < b < 1$, it decreases.

// Key [properties](!/functions/properties): One-to-one. Continuous on its domain. Unbounded above and below, but grows very slowly.

// Common bases: $\\log_{10}(x) = \\log(x)$ (common logarithm), $\\log_e(x) = \\ln(x)$ (natural logarithm).

// Logarithms convert multiplication to addition: $\\log(ab) = \\log(a) + \\log(b)$. This property underlies their historical use in computation and their modern role in scaling (decibels, pH, Richter scale).

// Detailed treatment appears in the algebra section on logarithms.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj16: {
//     title: `Trigonometric Functions`,
//     content: `The trigonometric functions arise from the unit circle and model periodic phenomena.

// Sine: $f(x) = \\sin(x)$
// - [Domain](!/functions/domain): all real numbers
// - [Range](!/functions/range): $[-1, 1]$
// - Period: $2\\pi$
// - Odd function: $\\sin(-x) = -\\sin(x)$

// Cosine: $f(x) = \\cos(x)$
// - Domain: all real numbers
// - Range: $[-1, 1]$
// - Period: $2\\pi$
// - Even function: $\\cos(-x) = \\cos(x)$

// Tangent: $f(x) = \\tan(x)$
// - Domain: all real numbers except $x = \\dfrac{\\pi}{2} + n\\pi$
// - Range: all real numbers
// - Period: $\\pi$
// - Vertical asymptotes at excluded points

// Reciprocal functions — cosecant, secant, cotangent — are defined as reciprocals of sine, cosine, and tangent respectively.

// All trigonometric functions are periodic, repeating their values at regular intervals. Amplitude, period, and phase shift can be modified through [transformations](!/functions/transformations).

// [Inverse trigonometric functions](!/functions/inverse) exist on restricted domains where the original functions are one-to-one.

// Detailed treatment appears in the trigonometry section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj17: {
//     title: `Comparing Function Families`,
//     content: `Different families exhibit different growth rates, domain restrictions, and characteristic behaviors.

// Growth comparison for large $x$:
// - Logarithmic grows slowest: $\\ln(x)$
// - Root functions: $\\sqrt{x}$, $\\sqrt[3]{x}$
// - Linear: $x$
// - Polynomial: $x^2$, $x^3$, etc.
// - Exponential grows fastest: $2^x$, $e^x$

// Eventually, exponentials overtake any polynomial, and polynomials overtake any logarithm.

// Domain comparison:
// - All reals: polynomials, odd-root functions, exponentials, sine, cosine
// - Restricted: even-root functions ($x \\geq 0$), logarithms ($x > 0$), rational (excludes zeros of denominator)

// Invertibility:
// - Always one-to-one: linear (non-constant), exponential, logarithmic, cubic (if monotonic), odd roots
// - Not one-to-one without restriction: quadratic, absolute value, even powers, sine, cosine

// Periodicity:
// - Periodic: trigonometric functions
// - Non-periodic: all polynomial, rational, exponential, logarithmic, radical functions

// Each family has its natural applications. Linear for constant rates. Quadratic for projectile motion. Exponential for growth and decay. Trigonometric for cycles. Choosing the right family is the first step in mathematical modeling.

// The table below puts the growth ranking in compact form with representative examples — handy when comparing how fast different families ultimately grow.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj18: {
//     title: `Families at a Glance`,
//     content: `The page covers more than a dozen function families, each with its own algebraic structure, characteristic graph, domain restrictions, and identifying features. The table below collects them all in one place — useful as a reference card when classifying an unfamiliar function or recalling a family's key properties at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }



//  const introContent = {
//   id: "intro",
//   title: "The Shape of Functions",
//   content: `Functions cluster into families. Linear functions form one family — all straight lines, differing only in slope and position. Quadratic functions form another — all parabolas, differing in width, direction, and location. Each family shares a common algebraic structure that produces a characteristic shape.

// Recognizing a function's family reveals its behavior before any calculation begins. A quadratic has a vertex and opens up or down. An exponential grows without bound or decays toward zero. A rational function may have asymptotes. The family determines these broad features; the specific parameters determine the details.`
// }




//   const faqQuestions = {
//     q1: {
//       question: "What is a function family in math?",
//       answer: "A function family is a collection of functions sharing the same fundamental structure, defined by a common formula type with parameters that vary from one member to another. Each family has a parent function — the simplest representative with parameters set to produce the most basic shape. Recognizing family membership enables prediction of behavior before any calculation begins."
//     },
//     q2: {
//       question: "What are the most common function families?",
//       answer: "The most common function families include linear, quadratic, cubic, polynomial, rational, exponential, logarithmic, radical (square root and cube root), absolute value, step, and trigonometric functions. Each family has a characteristic graph shape and algebraic structure that distinguishes it from the others."
//     },
//     q3: {
//       question: "How do you identify which function family a function belongs to?",
//       answer: "You can identify a function's family from its equation, graph, or a table of values. From an equation, look for the defining operation — a variable in the exponent signals exponential, a ratio of polynomials signals rational, and so on. From a graph, look for characteristic shapes such as a straight line for linear, a U-shape for quadratic, or asymptotes for rational and exponential functions."
//     },
//     q4: {
//       question: "What is the parent function of the quadratic family?",
//       answer: "The parent function of the quadratic family is f(x) = x², with its vertex at the origin and opening upward. All other quadratic functions arise through transformations of this parent — shifting, stretching, compressing, or reflecting. The vertex form f(x) = a(x - h)² + k makes these transformations explicit."
//     },
//     q5: {
//       question: "How do exponential and logarithmic function families relate to each other?",
//       answer: "Exponential and logarithmic functions are inverse function families — each undoes the other. The exponential function f(x) = bˣ has domain all real numbers and range (0, ∞), while the logarithmic function f(x) = log_b(x) has domain (0, ∞) and range all real numbers. This inverse relationship means their graphs are reflections of each other across the line y = x."
//     }
//   }

//   const seoData = {
//     title: "Function Families: Types, Graphs & Properties",
//     description: "Learn all major function families including linear, quadratic, exponential, logarithmic, rational, and radical functions. Explore their graphs, properties, and how to identify each type.",
//     keywords: keyWords.join(", "),
//     url: "/functions/families",
//     name: "Function Families"
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": seoData.name,
//       "description": seoData.description,
//       "url": `https://www.learnmathclass.com${seoData.url}`,
//       "inLanguage": "en-US",
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString(),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class",
//         "url": "https://www.learnmathclass.com"
//       },
//       "teaches": [
//         "What a function family is and how parent functions work",
//         "How to identify function families from equations, graphs, and tables",
//         "Properties and graphs of linear and quadratic functions",
//         "Exponential growth and decay versus logarithmic functions",
//         "Rational, radical, and absolute value function families",
//         "Comparing growth rates and domains across all function families",
//         "A consolidated reference of every common function family with domain, range, and key features"
//       ]
//     },
//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         {
//           "@type": "ListItem",
//           "position": 1,
//           "name": "Home",
//           "item": "https://www.learnmathclass.com"
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Functions",
//           "item": "https://www.learnmathclass.com/functions"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": seoData.name,
//           "item": `https://www.learnmathclass.com${seoData.url}`
//         }
//       ]
//     },
//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": [
//         {
//           "@type": "Question",
//           "name": faqQuestions.q1.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q1.answer }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q2.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q2.answer }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q3.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q3.answer }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q4.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q4.answer }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q5.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q5.answer }
//         }
//       ]
//     }
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj2Table,
//          obj11Table,
//          obj17Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Function Families: Types, Graphs & Properties",
//         description: "Learn all major function families including linear, quadratic, exponential, logarithmic, rational, and radical functions. Explore their graphs, properties, and how to identify each type.",
//         keywords: keyWords.join(", "),
//         url: "/functions/families",
//          name: "Function Families"
//       },
//        }
//     }
//    }

// export default function FamiliesPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj11Table,
//   obj17Table,
//   summaryTable,
//   faqQuestions,
//   schemas
// }) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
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
//             key={'obj11-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj11Table }}
//           />,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
//         ]
//     },
//     {
//         id:'13',
//         title:sectionsContent.obj13.title,
//         link:sectionsContent.obj13.link,
//         content:[
//           sectionsContent.obj13.content,
//         ]
//     },
//     {
//         id:'14',
//         title:sectionsContent.obj14.title,
//         link:sectionsContent.obj14.link,
//         content:[
//           sectionsContent.obj14.content,
//         ]
//     },
//     {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//           sectionsContent.obj15.content,
//         ]
//     },
//     {
//         id:'16',
//         title:sectionsContent.obj16.title,
//         link:sectionsContent.obj16.link,
//         content:[
//           sectionsContent.obj16.content,
//         ]
//     },
//     {
//         id:'17',
//         title:sectionsContent.obj17.title,
//         link:sectionsContent.obj17.link,
//         content:[
//           sectionsContent.obj17.content,
//           <div
//             key={'obj17-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj17Table }}
//           />,
//         ]
//     },
//     {
//         id:'18',
//         title:sectionsContent.obj18.title,
//         link:sectionsContent.obj18.link,
//         content:[
//           sectionsContent.obj18.content,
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
//    <Head>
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
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
//   />
//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
//   />
//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Function Families</h1>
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
//        <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    />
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
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import functionTypesDiagrams from '@/app/components/functions/types/functionTypesDiagrams'
import functionPiecewiseDiagrams from '@/app/components/functions/piecewise/functionPiecewiseDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A tour of the major function families: constant, linear, quadratic, cubic and higher polynomials, rational, radical, absolute value, step, exponential and logarithmic functions. For each family you see its formula, graph shape and key properties, and how to tell the families apart.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M8.0 28.0 L8.3 27.7 L8.7 27.4 L9.0 27.2 L9.4 26.9 L9.8 26.6 L10.1 26.4 L10.5 26.1 L10.8 25.8 L11.1 25.5 L11.5 25.2 L11.9 25.0 L12.2 24.7 L12.5 24.4 L12.9 24.1 L13.2 23.9 L13.6 23.6 L14.0 23.3 L14.3 23.1 L14.6 22.8 L15.0 22.5 L15.4 22.2 L15.7 21.9 L16.0 21.7 L16.4 21.4 L16.8 21.1 L17.1 20.9 L17.5 20.6 L17.8 20.3 L18.1 20.0 L18.5 19.8 L18.9 19.5 L19.2 19.2 L19.5 18.9 L19.9 18.6 L20.2 18.4 L20.6 18.1 L21.0 17.8 L21.3 17.6 L21.6 17.3 L22.0 17.0 L22.3 16.7 L22.7 16.4 L23.0 16.2 L23.4 15.9 L23.8 15.6 L24.1 15.4 L24.4 15.1 L24.8 14.8 L25.2 14.5 L25.5 14.2 L25.8 14.0 L26.2 13.7 L26.6 13.4 L26.9 13.1 L27.2 12.9 L27.6 12.6 L27.9 12.3 L28.3 12.1 L28.7 11.8 L29.0 11.5 L29.3 11.2 L29.7 10.9 L30.1 10.7 L30.4 10.4 L30.8 10.1 L31.1 9.9 L31.4 9.6 L31.8 9.3 L32.2 9.0 L32.5 8.8 L32.8 8.5 L33.2 8.2 L33.5 7.9 L33.9 7.6 L34.2 7.4 L34.6 7.1 L35.0 6.8 L35.3 6.6 L35.7 6.3 L36.0 6.0" fill="none" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="22" y="33" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">linear</text><rect x="42" y="4" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 2.0 L44.4 2.0 L44.7 2.6 L45.0 3.7 L45.4 4.7 L45.8 5.7 L46.1 6.6 L46.5 7.5 L46.8 8.4 L47.1 9.3 L47.5 10.1 L47.9 10.9 L48.2 11.7 L48.5 12.5 L48.9 13.2 L49.2 13.9 L49.6 14.6 L50.0 15.2 L50.3 15.8 L50.6 16.4 L51.0 17.0 L51.4 17.5 L51.7 18.0 L52.0 18.5 L52.4 19.0 L52.8 19.4 L53.1 19.8 L53.5 20.2 L53.8 20.5 L54.1 20.8 L54.5 21.1 L54.9 21.4 L55.2 21.6 L55.5 21.8 L55.9 22.0 L56.2 22.2 L56.6 22.3 L57.0 22.4 L57.3 22.4 L57.6 22.5 L58.0 22.5 L58.3 22.5 L58.7 22.4 L59.0 22.4 L59.4 22.3 L59.8 22.2 L60.1 22.0 L60.5 21.8 L60.8 21.6 L61.2 21.4 L61.5 21.1 L61.8 20.8 L62.2 20.5 L62.5 20.2 L62.9 19.8 L63.2 19.4 L63.6 19.0 L64.0 18.5 L64.3 18.0 L64.7 17.5 L65.0 17.0 L65.3 16.4 L65.7 15.8 L66.0 15.2 L66.4 14.6 L66.8 13.9 L67.1 13.2 L67.5 12.5 L67.8 11.7 L68.2 10.9 L68.5 10.1 L68.8 9.3 L69.2 8.4 L69.5 7.5 L69.9 6.6 L70.2 5.7 L70.6 4.7 L71.0 3.7 L71.3 2.6 L71.7 2.0 L72.0 2.0" fill="none" stroke="#854F0B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="33" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">quadratic</text><rect x="6" y="40" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M8.0 55.1 L8.3 55.0 L8.7 55.0 L9.0 55.0 L9.4 55.0 L9.8 54.9 L10.1 54.9 L10.5 54.9 L10.8 54.8 L11.1 54.8 L11.5 54.8 L11.9 54.7 L12.2 54.7 L12.5 54.7 L12.9 54.6 L13.2 54.6 L13.6 54.6 L14.0 54.5 L14.3 54.5 L14.6 54.4 L15.0 54.4 L15.4 54.3 L15.7 54.3 L16.0 54.2 L16.4 54.2 L16.8 54.1 L17.1 54.1 L17.5 54.0 L17.8 53.9 L18.1 53.9 L18.5 53.8 L18.9 53.7 L19.2 53.7 L19.5 53.6 L19.9 53.5 L20.2 53.4 L20.6 53.4 L21.0 53.3 L21.3 53.2 L21.6 53.1 L22.0 53.0 L22.3 52.9 L22.7 52.8 L23.0 52.7 L23.4 52.6 L23.8 52.5 L24.1 52.4 L24.4 52.2 L24.8 52.1 L25.2 52.0 L25.5 51.9 L25.8 51.7 L26.2 51.6 L26.6 51.4 L26.9 51.3 L27.2 51.1 L27.6 51.0 L27.9 50.8 L28.3 50.6 L28.7 50.4 L29.0 50.2 L29.3 50.1 L29.7 49.9 L30.1 49.6 L30.4 49.4 L30.8 49.2 L31.1 49.0 L31.4 48.7 L31.8 48.5 L32.2 48.2 L32.5 48.0 L32.8 47.7 L33.2 47.4 L33.5 47.1 L33.9 46.8 L34.2 46.5 L34.6 46.2 L35.0 45.8 L35.3 45.5 L35.7 45.1 L36.0 44.8" fill="none" stroke="#27500A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="22" y="69" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">exponential</text><rect x="42" y="40" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 55.8 L44.4 55.8 L44.7 55.9 L45.0 56.0 L45.4 56.1 L45.8 56.1 L46.1 56.2 L46.5 56.3 L46.8 56.4 L47.1 56.5 L47.5 56.7 L47.9 56.8 L48.2 56.9 L48.5 57.1 L48.9 57.2 L49.2 57.4 L49.6 57.6 L50.0 57.8 L50.3 58.0 L50.6 58.2 L51.0 58.5 L51.4 58.8 L51.7 59.1 L52.0 59.5 L52.4 59.9 L52.8 60.3 L53.1 60.9 L53.5 61.5 L53.8 62.2 L54.1 63.0 L54.5 64.0 L54.9 65.2 L55.2 66.8 L55.5 68.0" fill="none" stroke="#0C447C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M60.5 38.0 L60.8 39.2 L61.2 40.8 L61.5 42.0 L61.8 43.0 L62.2 43.8 L62.5 44.5 L62.9 45.1 L63.2 45.7 L63.6 46.1 L64.0 46.5 L64.3 46.9 L64.7 47.2 L65.0 47.5 L65.3 47.8 L65.7 48.0 L66.0 48.2 L66.4 48.4 L66.8 48.6 L67.1 48.8 L67.5 48.9 L67.8 49.1 L68.2 49.2 L68.5 49.3 L68.8 49.5 L69.2 49.6 L69.5 49.7 L69.9 49.8 L70.2 49.9 L70.6 49.9 L71.0 50.0 L71.3 50.1 L71.7 50.2 L72.0 50.2" fill="none" stroke="#0C447C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="69" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">rational</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Identifying Function Families"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Source","features":[{"id":"c1","name":"What to look for","type":"text"},{"id":"c2","name":"Family-specific clues","type":"text"}],"items":[{"id":"r1","name":"Equation","values":{"c1":"the defining algebraic operation or structure","c2":"x in the exponent → exponential; x under a radical → radical; ratio of polynomials → rational; highest power of x = n → polynomial of degree n"}},{"id":"r2","name":"Graph","values":{"c1":"overall shape and key features","c2":"straight line → linear; parabola → quadratic; S-curve → cubic; periodic wave → trigonometric; asymptotes → rational or exponential"}},{"id":"r3","name":"Table of values","values":{"c1":"how outputs change as inputs step uniformly","c2":"constant differences between outputs → linear; constant ratios → exponential; symmetric pattern around a center → quadratic"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphPictureLive } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Families at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Family","features":[{"id":"c1","name":"Parent form","type":"text"},{"id":"c2","name":"Domain","type":"text"},{"id":"c3","name":"Range","type":"text"},{"id":"c4","name":"Defining feature","type":"text"}],"items":[{"id":"r1","name":"Constant","values":{"c1":"f(x) = c","c2":"ℝ","c3":"{c}","c4":"horizontal line"}},{"id":"r2","name":"Linear","values":{"c1":"mx + b","c2":"ℝ","c3":"ℝ","c4":"constant slope, straight line"}},{"id":"r3","name":"Quadratic","values":{"c1":"ax² + bx + c","c2":"ℝ","c3":"[k, ∞) or (−∞, k]","c4":"parabola with vertex (h, k)"}},{"id":"r4","name":"Cubic","values":{"c1":"ax³ + …","c2":"ℝ","c3":"ℝ","c4":"S-curve; up to 2 turning points"}},{"id":"r5","name":"Higher polynomial (deg n)","values":{"c1":"aₙxⁿ + … + a₀","c2":"ℝ","c3":"ℝ (odd n) or bounded one side (even n)","c4":"up to n zeros, n − 1 turning points; smooth everywhere"}},{"id":"r6","name":"Rational","values":{"c1":"P(x) ⁄ Q(x)","c2":"ℝ excluding zeros of Q","c3":"varies","c4":"vertical and horizontal asymptotes; holes possible"}},{"id":"r7","name":"Square root","values":{"c1":"√x","c2":"[0, ∞)","c3":"[0, ∞)","c4":"starts at origin, concave down, gradually rising"}},{"id":"r8","name":"Cube root","values":{"c1":"∛x","c2":"ℝ","c3":"ℝ","c4":"S-curve through origin; odd symmetry"}},{"id":"r9","name":"nth root, even n","values":{"c1":"x^(1⁄n)","c2":"[0, ∞)","c3":"[0, ∞)","c4":"generalization of √x: steeper near 0, flatter beyond x = 1"}},{"id":"r10","name":"nth root, odd n","values":{"c1":"x^(1⁄n)","c2":"ℝ","c3":"ℝ","c4":"generalization of ∛x: steeper near 0, flatter beyond |x| = 1"}},{"id":"r11","name":"Absolute value","values":{"c1":"|x|","c2":"ℝ","c3":"[0, ∞)","c4":"V-shape with vertex at origin"}},{"id":"r12","name":"Step (floor / ceiling)","values":{"c1":"⌊x⌋, ⌈x⌉","c2":"ℝ","c3":"ℤ","c4":"staircase — horizontal segments with jumps"}},{"id":"r13","name":"Exponential","values":{"c1":"a · bˣ (b > 0, b ≠ 1)","c2":"ℝ","c3":"(0, ∞) or (−∞, 0)","c4":"rapid growth or decay; horizontal asymptote y = 0"}},{"id":"r14","name":"Logarithmic","values":{"c1":"logₐ(x)","c2":"(0, ∞)","c3":"ℝ","c4":"inverse of exp; vertical asymptote x = 0"}},{"id":"r15","name":"Sine / cosine","values":{"c1":"sin(x), cos(x)","c2":"ℝ","c3":"[−1, 1]","c4":"periodic wave, period 2π"}},{"id":"r16","name":"Tangent","values":{"c1":"tan(x)","c2":"ℝ excl. π⁄2 + nπ","c3":"ℝ","c4":"period π; vertical asymptotes at excluded points"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj17Table ("Comparing Function Families"); converted from the table's own cells.
const fm_obj17Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Family","features":[{"id":"c1","name":"Examples","type":"text"},{"id":"c2","name":"Growth speed for large x","type":"text"}],"items":[{"id":"r1","name":"Logarithmic","values":{"c1":"ln(x), log₁₀(x)","c2":"slowest — unbounded but very gradual"}},{"id":"r2","name":"Root functions","values":{"c1":"√x, ∛x","c2":"slow — increases but below linear"}},{"id":"r3","name":"Linear","values":{"c1":"x, 2x − 3","c2":"constant rate of change"}},{"id":"r4","name":"Polynomial (degree ≥ 2)","values":{"c1":"x², x³, x⁴","c2":"accelerating — faster than linear"}},{"id":"r5","name":"Exponential","values":{"c1":"2ˣ, eˣ","c2":"fastest — eventually overtakes any polynomial"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Other Radical Functions"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n parity","features":[{"id":"c1","name":"Domain","type":"text"},{"id":"c2","name":"Range","type":"text"},{"id":"c3","name":"Symmetry","type":"text"},{"id":"c4","name":"Shape","type":"text"}],"items":[{"id":"r1","name":"Even n (4th, 6th, ...)","values":{"c1":"[0, ∞)","c2":"[0, ∞)","c3":"none — only the right half exists","c4":"resembles √x: starts at origin, increasing, concave down; higher even roots steeper near 0, flatter beyond x = 1"}},{"id":"r2","name":"Odd n (5th, 7th, ...)","values":{"c1":"(−∞, ∞)","c2":"(−∞, ∞)","c3":"odd — point symmetry about the origin","c4":"resembles ∛x: S-curve through origin; higher odd roots steeper near 0, flatter beyond |x| = 1"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Identify the family of a function", href: "/functions/methods/identify-function-family", desc: "A decision tree from what you see in the formula to the family and the method that handles it.", level: "strategy", here: "#2" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Graph a transformed function", href: "/functions/methods/graph-transformations", desc: "Start from the parent graph, read $a$, $b$, $h$, $k$ from $a f(b(x - h)) + k$, and move key points.", level: "composite" },
      { skill: "Analyze a function", href: "/functions/methods/analyze-function", desc: "Work through domain, intercepts, symmetry, rise and fall, turning points, end behavior and range in a fixed order.", level: "composite" },
      { skill: "Evaluate and graph a piecewise function", href: "/functions/methods/piecewise-functions", desc: "Let the input pick the piece, find both values at each boundary, and draw each piece only on its interval.", level: "composite" },
      { skill: "Find the intercepts of a function", href: "/functions/methods/find-intercepts", desc: "Evaluate $f(0)$ for the $y$-intercept; solve $f(x) = 0$ for the $x$-intercepts and keep the solutions in the domain.", level: "composite" },
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite" },
    ] },
    { title: "Trigonometry methods", items: [
      { skill: "Graph a sine or cosine function", href: "/trigonometry/methods/graph-sine-cosine", desc: "Read amplitude, period, phase shift and midline from $y = A\\sin(B(x - C)) + D$, then plot five key points.", level: "composite" },
      { skill: "Graph a tangent function", href: "/trigonometry/methods/graph-tangent", desc: "Find the period and the asymptotes, mark the zero and the two quarter points, draw each branch.", level: "composite" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/functions/families')

  const keyWords=['function families','parent functions','linear function','quadratic function','exponential function','polynomial functions','rational functions','absolute value function','square root function','types of functions','function classification','logarithmic function','cubic function','radical functions']

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: identifying a family from each representation
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Source</th>
      <th style="${tableHeaders.aggregation}">What to look for</th>
      <th style="${tableHeaders.aggregation}">Family-specific clues</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the defining algebraic operation or structure</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x in the exponent → exponential; x under a radical → radical; ratio of polynomials → rational; highest power of x = n → polynomial of degree n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">overall shape and key features</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight line → linear; parabola → quadratic; S-curve → cubic; periodic wave → trigonometric; asymptotes → rational or exponential</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Table of values</td>
      <td style="padding: 12px 15px; color: #34495e;">how outputs change as inputs step uniformly</td>
      <td style="padding: 12px 15px; color: #34495e;">constant differences between outputs → linear; constant ratios → exponential; symmetric pattern around a center → quadratic</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — comparison: nth root by parity
  const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">n parity</th>
      <th style="${tableHeaders.comparison}">Domain</th>
      <th style="${tableHeaders.comparison}">Range</th>
      <th style="${tableHeaders.comparison}">Symmetry</th>
      <th style="${tableHeaders.comparison}">Shape</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even n (4th, 6th, ...)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none — only the right half exists</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">resembles √x: starts at origin, increasing, concave down; higher even roots steeper near 0, flatter beyond x = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Odd n (5th, 7th, ...)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">odd — point symmetry about the origin</td>
      <td style="padding: 12px 15px; color: #34495e;">resembles ∛x: S-curve through origin; higher odd roots steeper near 0, flatter beyond |x| = 1</td>
    </tr>
  </tbody>
</table>
`

  // obj17 — aggregation: growth rate hierarchy
  const obj17Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Family</th>
      <th style="${tableHeaders.aggregation}">Examples</th>
      <th style="${tableHeaders.aggregation}">Growth speed for large x</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln(x), log₁₀(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slowest — unbounded but very gradual</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Root functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x, ∛x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">slow — increases but below linear</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x, 2x − 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant rate of change</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial (degree ≥ 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x², x³, x⁴</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accelerating — faster than linear</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; color: #34495e;">2ˣ, eˣ</td>
      <td style="padding: 12px 15px; color: #34495e;">fastest — eventually overtakes any polynomial</td>
    </tr>
  </tbody>
</table>
`

  // obj18 — summary capstone: all families at a glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Family</th>
      <th style="${tableHeaders.summary}">Parent form</th>
      <th style="${tableHeaders.summary}">Domain</th>
      <th style="${tableHeaders.summary}">Range</th>
      <th style="${tableHeaders.summary}">Defining feature</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{c}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mx + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant slope, straight line</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax² + bx + c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[k, ∞) or (−∞, k]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parabola with vertex (h, k)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax³ + …</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve; up to 2 turning points</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Higher polynomial (deg n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aₙxⁿ + … + a₀</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ (odd n) or bounded one side (even n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">up to n zeros, n − 1 turning points; smooth everywhere</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(x) ⁄ Q(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ excluding zeros of Q</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">varies</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical and horizontal asymptotes; holes possible</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">starts at origin, concave down, gradually rising</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cube root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve through origin; odd symmetry</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nth root, even n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generalization of √x: steeper near 0, flatter beyond x = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">nth root, odd n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generalization of ∛x: steeper near 0, flatter beyond |x| = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V-shape with vertex at origin</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Step (floor / ceiling)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⌊x⌋, ⌈x⌉</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℤ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">staircase — horizontal segments with jumps</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a · bˣ (b &gt; 0, b ≠ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞) or (−∞, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rapid growth or decay; horizontal asymptote y = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of exp; vertical asymptote x = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine / cosine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin(x), cos(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">periodic wave, period 2π</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent</td>
      <td style="padding: 12px 15px; color: #34495e;">tan(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝ excl. π⁄2 + nπ</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; color: #34495e;">period π; vertical asymptotes at excluded points</td>
    </tr>
  </tbody>
</table>
`


//   const sectionsContent = {

//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Families on This Page
 
// • [Parent Function](!/functions/definitions#parent_function) — simplest member of each family, the baseline for transformations
// • [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, horizontal line
// • [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, straight line
// • [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabola
// • [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shape
 
// ## Classification
 
// • [Piecewise Function](!/functions/definitions#piecewise_function) — different formulas on different intervals
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — determines which families have inverses
// • [Increasing Function](!/functions/definitions#increasing_function) — characterizes monotonic families like exponentials and logarithms
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is a Function Family`,
//     content: `A function family is a collection of functions sharing the same fundamental structure. Members of a family are defined by a common formula type, with parameters that vary from one member to another.

// The linear family consists of all functions of the form $f(x) = mx + b$. The parameters $m$ and $b$ vary, but every member is a line. Change $m$, and the slope changes. Change $b$, and the line shifts vertically. The underlying linearity persists.

// The quadratic family consists of all functions of the form $f(x) = ax^2 + bx + c$ with $a \\neq 0$. Every member is a parabola. The parameters control opening direction, width, and position, but the parabolic shape is fixed.

// Each family has a parent function — the simplest representative, typically with parameters set to produce the most basic shape. For linear functions, the parent is $f(x) = x$. For quadratics, it is $f(x) = x^2$. Other family members arise through [transformations](!/functions/transformations) of the parent.

// Recognizing family membership enables prediction. Knowing a function is exponential immediately suggests rapid growth or decay, a horizontal asymptote, and a [domain](!/functions/domain) of all real numbers.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Identifying Function Families`,
//     content: `Identifying a function's family requires recognizing its structural features — the algebraic form, the [graph](!/functions/graphs) shape, or the behavior pattern.

// From an equation: Look for the defining operation. A polynomial in $x$ with highest power $2$ is quadratic. A ratio of polynomials is rational. An expression with $x$ in the exponent is exponential. An expression with $x$ under a radical is a radical function.

// From a graph: Look for characteristic shapes. A straight line indicates linear. A U-shape or inverted U indicates quadratic. An S-curve passing through the origin suggests cubic. A curve with asymptotes suggests rational or exponential. Periodic waves indicate trigonometric.

// From a table: Look for patterns in how outputs change. Constant differences between successive outputs suggest linear. Constant ratios suggest exponential. Symmetric patterns around a central point suggest quadratic.

// Some functions belong to multiple families depending on perspective. The function $f(x) = x^4$ is polynomial (degree four) and also a power function. Context determines which classification is most useful.

// The table below collects the diagnostic clues by source — equation, graph, or table — alongside the family-specific signs that point to each common family.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Constant Functions`,
//     content: `A constant function has the form $f(x) = c$ where $c$ is a fixed number. Every input produces the same output.

// The [graph](!/functions/graphs) is a horizontal line at height $c$. It extends infinitely left and right, never rising, never falling.

// [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// [Range](!/functions/range): the single value $\\{c\\}$.

// Constant functions are technically polynomials of degree $0$ (when $c \\neq 0$). They are also the simplest [piecewise](!/functions/piecewise) building blocks — each piece of a step function is constant.

// Key [properties](!/functions/properties): Even symmetry (symmetric about the $y$-axis). Neither increasing nor decreasing — perfectly flat. Bounded both above and below by the constant value itself. Continuous everywhere.

// As limiting behavior, other functions may approach constant functions. A rational function with horizontal asymptote $y = 3$ behaves increasingly like the constant function $f(x) = 3$ as $|x| \\to \\infty$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Linear Functions`,
//     content: `A linear function has the form $f(x) = mx + b$ where $m$ is the slope and $b$ is the $y$-intercept. The [graph](!/functions/graphs) is a straight line.

// The slope $m$ determines direction and steepness. When $m > 0$, the line rises from left to right. When $m < 0$, it falls. When $m = 0$, the line is horizontal (a constant function). Larger $|m|$ means steeper slope.

// The $y$-intercept $b$ is the output when $x = 0$ — where the line crosses the vertical axis.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers (when $m \\neq 0$).

// Linear functions have constant rate of change — the slope. Moving one unit right always changes the output by exactly $m$ units.

// Every linear function with $m \\neq 0$ is one-to-one, passing the horizontal line test. Its [inverse](!/functions/inverse) is also linear: $f^{-1}(x) = \\dfrac{x - b}{m}$.

// The parent linear function is $f(x) = x$ — slope $1$, passing through the origin at $45°$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Quadratic Functions`,
//     content: `A quadratic function has the form $f(x) = ax^2 + bx + c$ where $a \\neq 0$. The [graph](!/functions/graphs) is a parabola.

// When $a > 0$, the parabola opens upward with a minimum at the vertex. When $a < 0$, it opens downward with a maximum at the vertex. Larger $|a|$ makes the parabola narrower; smaller $|a|$ makes it wider.

// The vertex occurs at $x = -\\dfrac{b}{2a}$. The vertex form $f(x) = a(x - h)^2 + k$ places the vertex at $(h, k)$ and shows transformations explicitly.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $[k, \\infty)$ when $a > 0$; $(-\\infty, k]$ when $a < 0$.

// Quadratics have axis of symmetry — the vertical line through the vertex. They are not one-to-one on their natural domain but become one-to-one when restricted to one side of the vertex.

// Zeros (if real) are found by factoring, completing the square, or the quadratic formula. The discriminant $b^2 - 4ac$ determines whether there are two, one, or no real zeros.

// The parent quadratic function is $f(x) = x^2$ — vertex at the origin, opening upward.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Cubic Functions`,
//     content: `A cubic function has the form $f(x) = ax^3 + bx^2 + cx + d$ where $a \\neq 0$. The [graph](!/functions/graphs) has an S-curve shape with possible turning points.

// When $a > 0$, the function falls on the far left and rises on the far right. When $a < 0$, it rises on the far left and falls on the far right. The ends always go in opposite directions.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers.

// Every cubic has at least one real zero — the S-curve must cross the $x$-axis somewhere. It may have one, two, or three real zeros depending on its specific coefficients.

// Cubics have at most two turning points (local maximum and minimum). Some cubics, like $f(x) = x^3$, have no turning points — they increase throughout.

// The inflection point, where concavity changes, occurs at $x = -\\dfrac{b}{3a}$. The parent cubic $f(x) = x^3$ has its inflection point at the origin, with odd symmetry about that point.

// Cubic functions are one-to-one only when they have no turning points (monotonic cubics). The parent $f(x) = x^3$ is one-to-one, with [inverse](!/functions/inverse) $f^{-1}(x) = \\sqrt[3]{x}$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Higher-Degree Polynomial Functions`,
//     content: `Polynomial functions of degree $n \\geq 4$ extend the patterns established by quadratics and cubics.

// $$f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0, \\quad a_n \\neq 0$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all real numbers for odd degree; bounded on one side for even degree.

// End behavior depends on degree and leading coefficient. Even degree: both ends go the same direction (up if $a_n > 0$, down if $a_n < 0$). Odd degree: ends go opposite directions.

// A polynomial of degree $n$ has at most $n$ real zeros and at most $n - 1$ turning points.

// Degree $4$ (quartic): up to four zeros, up to three turning points, W-shape or M-shape possible.

// Degree $5$ (quintic): up to five zeros, up to four turning points, always crosses the $x$-axis at least once.

// The [graph](!/functions/graphs) is always smooth — no corners, breaks, or asymptotes. Polynomials are continuous everywhere and have derivatives of all orders.

// Higher-degree polynomials are covered in detail in the algebra section on polynomials.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Rational Functions`,
//     content: `A rational function is a ratio of two polynomials:

// $$f(x) = \\frac{P(x)}{Q(x)}$$

// The [domain](!/functions/domain) excludes values where $Q(x) = 0$. These exclusions create vertical asymptotes or holes.

// Vertical asymptotes occur where $Q(x) = 0$ and $P(x) \\neq 0$. The function approaches $\\pm\\infty$ near these values.

// Holes (removable discontinuities) occur where both $P(x) = 0$ and $Q(x) = 0$ share a common factor. The graph has a gap at that point.

// Horizontal asymptotes describe end behavior:
// - Degree of $P <$ degree of $Q$: horizontal asymptote at $y = 0$.
// - Degrees equal: horizontal asymptote at $y = \\dfrac{\\text{leading coefficient of } P}{\\text{leading coefficient of } Q}$.
// - Degree of $P >$ degree of $Q$: no horizontal asymptote (oblique asymptote if degree difference is $1$).

// The simplest rational function is $f(x) = \\dfrac{1}{x}$, with vertical asymptote at $x = 0$, horizontal asymptote at $y = 0$, and hyperbolic shape with branches in quadrants I and III.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Square Root Function`,
//     content: `The square root function has the form $f(x) = \\sqrt{x}$ or, more generally, $f(x) = \\sqrt{g(x)}$.

// The parent function $f(x) = \\sqrt{x}$ starts at the origin and rises gradually to the right, curving ever more gently.

// [Domain](!/functions/domain): $[0, \\infty)$ — the radicand must be non-negative.

// [Range](!/functions/range): $[0, \\infty)$ — square roots are non-negative.

// The [graph](!/functions/graphs) is the right half of a parabola lying on its side. It is the [inverse](!/functions/inverse) of $f(x) = x^2$ restricted to $[0, \\infty)$.

// Key [properties](!/functions/properties): Increasing on entire domain. Concave down — the rate of increase slows. One-to-one. Continuous on its domain.

// The function increases without bound but ever more slowly: $\\sqrt{100} = 10$, $\\sqrt{10000} = 100$. Doubling the input does not double the output.

// Transformations shift the starting point. For $f(x) = \\sqrt{x - h} + k$, the graph starts at $(h, k)$ instead of the origin.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Cube Root Function`,
//     content: `The cube root function has the form $f(x) = \\sqrt[3]{x}$ or $f(x) = x^{1/3}$.

// Unlike the square root, the cube root accepts negative inputs. Every real number has a real cube root.

// [Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

// [Range](!/functions/range): all real numbers $(-\\infty, \\infty)$.

// The [graph](!/functions/graphs) passes through the origin and extends in both directions, with an S-like shape but gentler than a cubic. It flattens as $|x|$ increases.

// Key [properties](!/functions/properties): Odd symmetry about the origin — $f(-x) = -f(x)$. Increasing on entire domain. Concave up for $x < 0$, concave down for $x > 0$, with inflection point at the origin. One-to-one.

// The cube root function is the [inverse](!/functions/inverse) of $f(x) = x^3$. Both functions have domain and range all real numbers, and both are one-to-one.

// Growth is slower than linear: $\\sqrt[3]{1000} = 10$, $\\sqrt[3]{1000000} = 100$. The cube root tames large numbers, making them more manageable.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Other Radical Functions`,
//     content: `The $n$th root function $f(x) = \\sqrt[n]{x} = x^{1/n}$ generalizes square and cube roots.

// For even $n$ (fourth root, sixth root, etc.):
// - [Domain](!/functions/domain): $[0, \\infty)$
// - [Range](!/functions/range): $[0, \\infty)$
// - Behavior resembles square root — starting at origin, increasing, concave down
// - Higher even roots are flatter near the origin and rise more slowly

// For odd $n$ (fifth root, seventh root, etc.):
// - Domain: all real numbers
// - Range: all real numbers
// - Behavior resembles cube root — S-shaped curve through origin
// - Odd symmetry about the origin
// - Higher odd roots are flatter, rising and falling more slowly

// All $n$th root functions are one-to-one. Each is the [inverse](!/functions/inverse) of the corresponding power function $x^n$ (with appropriate domain restriction for even $n$).

// Radical functions with expressions under the root — like $f(x) = \\sqrt{x^2 + 1}$ or $f(x) = \\sqrt[3]{2x - 5}$ — combine radical behavior with [transformations](!/functions/transformations) and [compositions](!/functions/composition).

// The table below sets the even-n and odd-n cases side by side with their domains, ranges, symmetry, and characteristic shape.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Absolute Value Function`,
//     content: `The absolute value function $f(x) = |x|$ returns the distance of $x$ from zero — always non-negative.

// The [piecewise](!/functions/piecewise) definition:

// $$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $[0, \\infty)$.

// The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at the vertex, connecting continuously but with a sharp corner.

// Key [properties](!/functions/properties): Even symmetry — $|{-x}| = |x|$. Decreasing on $(-\\infty, 0)$, increasing on $(0, \\infty)$. Not one-to-one (fails horizontal line test). Not differentiable at $x = 0$ (sharp corner).

// Transformations: $f(x) = a|x - h| + k$ has vertex at $(h, k)$. The coefficient $a$ controls steepness and direction (opening upward if $a > 0$, downward if $a < 0$).

// Equations with absolute values often split into cases: $|x - 3| = 5$ means $x - 3 = 5$ or $x - 3 = -5$, giving $x = 8$ or $x = -2$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Step Functions`,
//     content: `Step functions are [piecewise](!/functions/piecewise) functions where each piece is constant. The [graph](!/functions/graphs) consists of horizontal segments with jumps between them.

// The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

// $$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -0.3 \\rfloor = -1, \\quad \\lfloor 4 \\rfloor = 4$$

// The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

// $$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -0.3 \\rceil = 0, \\quad \\lceil 4 \\rceil = 4$$

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): all integers $\\mathbb{Z}$.

// Both functions have jump discontinuities at every integer. The floor function is continuous from the right; the ceiling function is continuous from the left.

// Applications include rounding, pricing tiers (postage by weight), and converting continuous quantities to discrete categories. Any situation where values snap to fixed levels suggests a step function model.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `Exponential Functions`,
//     content: `An exponential function has the form $f(x) = a \\cdot b^x$ where $b > 0$, $b \\neq 1$, and $a \\neq 0$. The variable appears in the exponent.

// When $b > 1$: exponential growth. The function increases rapidly as $x$ increases, approaching $0$ as $x \\to -\\infty$.

// When $0 < b < 1$: exponential decay. The function decreases rapidly as $x$ increases, approaching $0$ as $x \\to \\infty$.

// [Domain](!/functions/domain): all real numbers.

// [Range](!/functions/range): $(0, \\infty)$ when $a > 0$; $(-\\infty, 0)$ when $a < 0$.

// Key [properties](!/functions/properties): Horizontal asymptote at $y = 0$. Always positive (when $a > 0$). One-to-one. Continuous everywhere.

// The natural exponential $f(x) = e^x$ uses base $e \\approx 2.718$. It is ubiquitous in calculus because it is its own derivative.

// Exponential functions are [inverses](!/functions/inverse) of logarithmic functions with the same base. This connection makes logarithms essential for solving exponential equations.

// Detailed treatment appears in the algebra section on exponential functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj15: {
//     title: `Logarithmic Functions`,
//     content: `A logarithmic function has the form $f(x) = \\log_b(x)$ where $b > 0$ and $b \\neq 1$. It is the [inverse](!/functions/inverse) of the exponential function with the same base.

// The logarithm answers: to what power must $b$ be raised to produce $x$?

// $$\\log_b(x) = y \\iff b^y = x$$

// [Domain](!/functions/domain): $(0, \\infty)$ — only positive inputs.

// [Range](!/functions/range): all real numbers.

// The [graph](!/functions/graphs) passes through $(1, 0)$ since $\\log_b(1) = 0$. It has a vertical asymptote at $x = 0$. When $b > 1$, the function increases slowly. When $0 < b < 1$, it decreases.

// Key [properties](!/functions/properties): One-to-one. Continuous on its domain. Unbounded above and below, but grows very slowly.

// Common bases: $\\log_{10}(x) = \\log(x)$ (common logarithm), $\\log_e(x) = \\ln(x)$ (natural logarithm).

// Logarithms convert multiplication to addition: $\\log(ab) = \\log(a) + \\log(b)$. This property underlies their historical use in computation and their modern role in scaling (decibels, pH, Richter scale).

// Detailed treatment appears in the algebra section on logarithms.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj16: {
//     title: `Trigonometric Functions`,
//     content: `The trigonometric functions arise from the unit circle and model periodic phenomena.

// Sine: $f(x) = \\sin(x)$
// - [Domain](!/functions/domain): all real numbers
// - [Range](!/functions/range): $[-1, 1]$
// - Period: $2\\pi$
// - Odd function: $\\sin(-x) = -\\sin(x)$

// Cosine: $f(x) = \\cos(x)$
// - Domain: all real numbers
// - Range: $[-1, 1]$
// - Period: $2\\pi$
// - Even function: $\\cos(-x) = \\cos(x)$

// Tangent: $f(x) = \\tan(x)$
// - Domain: all real numbers except $x = \\dfrac{\\pi}{2} + n\\pi$
// - Range: all real numbers
// - Period: $\\pi$
// - Vertical asymptotes at excluded points

// Reciprocal functions — cosecant, secant, cotangent — are defined as reciprocals of sine, cosine, and tangent respectively.

// All trigonometric functions are periodic, repeating their values at regular intervals. Amplitude, period, and phase shift can be modified through [transformations](!/functions/transformations).

// [Inverse trigonometric functions](!/functions/inverse) exist on restricted domains where the original functions are one-to-one.

// Detailed treatment appears in the trigonometry section.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj17: {
//     title: `Comparing Function Families`,
//     content: `Different families exhibit different growth rates, domain restrictions, and characteristic behaviors.

// Growth comparison for large $x$:
// - Logarithmic grows slowest: $\\ln(x)$
// - Root functions: $\\sqrt{x}$, $\\sqrt[3]{x}$
// - Linear: $x$
// - Polynomial: $x^2$, $x^3$, etc.
// - Exponential grows fastest: $2^x$, $e^x$

// Eventually, exponentials overtake any polynomial, and polynomials overtake any logarithm.

// Domain comparison:
// - All reals: polynomials, odd-root functions, exponentials, sine, cosine
// - Restricted: even-root functions ($x \\geq 0$), logarithms ($x > 0$), rational (excludes zeros of denominator)

// Invertibility:
// - Always one-to-one: linear (non-constant), exponential, logarithmic, cubic (if monotonic), odd roots
// - Not one-to-one without restriction: quadratic, absolute value, even powers, sine, cosine

// Periodicity:
// - Periodic: trigonometric functions
// - Non-periodic: all polynomial, rational, exponential, logarithmic, radical functions

// Each family has its natural applications. Linear for constant rates. Quadratic for projectile motion. Exponential for growth and decay. Trigonometric for cycles. Choosing the right family is the first step in mathematical modeling.

// The table below puts the growth ranking in compact form with representative examples — handy when comparing how fast different families ultimately grow.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj18: {
//     title: `Families at a Glance`,
//     content: `The page covers more than a dozen function families, each with its own algebraic structure, characteristic graph, domain restrictions, and identifying features. The table below collects them all in one place — useful as a reference card when classifying an unfamiliar function or recalling a family's key properties at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// Concept introduction (section 1, "What is a Function Family") — template
// A, definition last. Running instance: four members of the linear family
// against x². Old obj1 text is kept in sectionsContent.obj1, unused; its five
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciLinesTable = ciTableOpen(['function', 'm', 'b', 'graph']) +
  ciRow(['x', '1', '0', 'a line through the origin']) +
  ciRow(['2x + 1', '2', '1', 'a steeper line, crossing the y-axis at 1'], { shade: true }) +
  ciRow(['−x + 3', '−1', '3', 'a falling line, crossing the y-axis at 3']) +
  ciRow(['0.5x − 2', '0.5', '−2', 'a gentler line, crossing the y-axis at −2'], { shade: true }) +
  ciRow(['x²', '—', '—', 'a parabola: not of the form mx + b'], { last: true, color: '#a4243b', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {

    obj0 : {
  title: `Key Terms`,
  content: `
## Families on This Page
 
• [Parent Function](!/functions/definitions#parent_function) — simplest member of each family, the baseline for transformations
• [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, horizontal line
• [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, straight line
• [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabola
• [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shape
 
## Classification
 
• [Piecewise Function](!/functions/definitions#piecewise_function) — different formulas on different intervals
• [One-to-One Function](!/functions/definitions#one_to_one_function) — determines which families have inverses
• [Increasing Function](!/functions/definitions#increasing_function) — characterizes monotonic families like exponentials and logarithms
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is a Function Family`,
    content: `A function family is a collection of functions sharing the same fundamental structure. Members of a family are defined by a common formula type, with parameters that vary from one member to another.

The linear family consists of all functions of the form $f(x) = mx + b$. The parameters $m$ and $b$ vary, but every member is a line. Change $m$, and the slope changes. Change $b$, and the line shifts vertically. The underlying linearity persists.

The quadratic family consists of all functions of the form $f(x) = ax^2 + bx + c$ with $a \\neq 0$. Every member is a parabola. The parameters control opening direction, width, and position, but the parabolic shape is fixed.

Each family has a parent function — the simplest representative, typically with parameters set to produce the most basic shape. For linear functions, the parent is $f(x) = x$. For quadratics, it is $f(x) = x^2$. Other family members arise through [transformations](!/functions/transformations) of the parent.

Recognizing family membership enables prediction. Knowing a function is exponential immediately suggests rapid growth or decay, a horizontal asymptote, and a [domain](!/functions/domain) of all real numbers.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Identifying Function Families`,
    content: `Identifying a function's family requires recognizing its structural features — the algebraic form, the [graph](!/functions/graphs) shape, or the behavior pattern.

From an equation: Look for the defining operation. A polynomial in $x$ with highest power $2$ is quadratic. A ratio of polynomials is rational. An expression with $x$ in the exponent is exponential. An expression with $x$ under a radical is a radical function.

From a graph: Look for characteristic shapes. A straight line indicates linear. A U-shape or inverted U indicates quadratic. An S-curve passing through the origin suggests cubic. A curve with asymptotes suggests rational or exponential. Periodic waves indicate trigonometric.

From a table: Look for patterns in how outputs change. Constant differences between successive outputs suggest linear. Constant ratios suggest exponential. Symmetric patterns around a central point suggest quadratic.

Some functions belong to multiple families depending on perspective. The function $f(x) = x^4$ is polynomial (degree four) and also a power function. Context determines which classification is most useful.

The table below collects the diagnostic clues by source — equation, graph, or table — alongside the family-specific signs that point to each common family.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Constant Functions`,
    content: `A constant function has the form $f(x) = c$ where $c$ is a fixed number. Every input produces the same output.

The [graph](!/functions/graphs) is a horizontal line at height $c$. It extends infinitely left and right, never rising, never falling.

[Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

[Range](!/functions/range): the single value $\\{c\\}$.

Constant functions are technically polynomials of degree $0$ (when $c \\neq 0$). They are also the simplest [piecewise](!/functions/piecewise) building blocks — each piece of a step function is constant.

Key [properties](!/functions/properties): Even symmetry (symmetric about the $y$-axis). Neither increasing nor decreasing — perfectly flat. Bounded both above and below by the constant value itself. Continuous everywhere.

As limiting behavior, other functions may approach constant functions. A rational function with horizontal asymptote $y = 3$ behaves increasingly like the constant function $f(x) = 3$ as $|x| \\to \\infty$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Linear Functions`,
    content: `A linear function has the form:

@academic[formula_callout:Slope Intercept Form
$$f(x) = mx + b$$
/functions/formulas#slope_intercept_form]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

where $m$ is the slope and $b$ is the $y$-intercept. The [graph](!/functions/graphs) is a straight line.

The slope $m$ determines direction and steepness. When $m > 0$, the line rises from left to right. When $m < 0$, it falls. When $m = 0$, the line is horizontal (a constant function). Larger $|m|$ means steeper slope.

The $y$-intercept $b$ is the output when $x = 0$ — where the line crosses the vertical axis.

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): all real numbers (when $m \\neq 0$).

`,
  contentAfterRule1: `

Moving one unit right always changes the output by exactly $m$ units.

Every linear function with $m \\neq 0$ is one-to-one, passing the horizontal line test. Its [inverse](!/functions/inverse) is also linear: $f^{-1}(x) = \\dfrac{x - b}{m}$.

@academic[pitfall,aside:true,width:35%:Reading the inverse as a reciprocal
Taking $f^{-1}(x) = \\dfrac{1}{2x + 6}$ for $f(x) = 2x + 6$ reads the $-1$ as a power. Since $f(1) = 8$, the inverse must send $8$ back to $1$, but the reciprocal gives $\\dfrac{1}{22}$; the inverse is $f^{-1}(x) = \\dfrac{x - 6}{2}$.
[Read more](!#pitfall-reading-the-inverse-as-a-reciprocal)]@

The inverse undoes the function: it takes an output of $f$ and returns the input that produced it. For a line, this means solving $y = mx + b$ for $x$: first $b$ is subtracted, then the result is divided by $m$, the two steps of $f$ undone in reverse order.

The parent linear function is $f(x) = x$ — slope $1$, passing through the origin at $45°$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Quadratic Functions`,
    content: `A quadratic function has the form:

@academic[formula_callout:Standard Form Quadratic
$$f(x) = ax^2 + bx + c$$
/functions/formulas#standard_form_quadratic]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

where $a \\neq 0$. The [graph](!/functions/graphs) is a parabola.


When $a > 0$, the parabola opens upward with a minimum at the vertex. When $a < 0$, it opens downward with a maximum at the vertex. Larger $|a|$ makes the parabola narrower; smaller $|a|$ makes it wider.

The effect of $a$ shows in a table of values. At $x = 1$ and $x = 2$, the parabola $y = x^2$ has heights $1$ and $4$, while $y = 4x^2$ has heights $4$ and $16$. Each height of $x^2$ is reached by $4x^2$ at half the distance from the axis of symmetry, so its graph looks narrower and climbs faster.

The vertex sits on the axis of symmetry:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The vertex form places the vertex at $(h, k)$ explicitly and shows transformations directly:

@academic[formula_callout:Vertex Form Quadratic
$$f(x) = a(x - h)^2 + k$$
/functions/formulas#vertex_form_quadratic]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

@academic[pitfall,aside:true,width:35%:Taking the sign inside the bracket
Reading the vertex of $f(x) = 2(x + 3)^2 - 1$ as $(3, -1)$ copies the sign shown in the bracket. Since $x + 3 = x - (-3)$, $h = -3$ and the vertex is $(-3, -1)$, where $f(-3) = -1$ is the minimum.
[Read more](!#pitfall-taking-the-sign-inside-the-bracket)]@

Vertex form trades the coefficients $a$, $b$, $c$ for $a$, $h$ and $k$. The parameter $a$ is the same in both forms, so the opening direction and the width carry over unchanged, while $h$ and $k$ place the turning point without any further calculation.

The vertex's coordinates can be recovered from the standard-form coefficients directly:`,
  contentAfterRule2AfterRule3: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): $[k, \\infty)$ when $a > 0$; $(-\\infty, k]$ when $a < 0$.

Quadratics have an axis of symmetry — the vertical line through the vertex. They are not one-to-one on their natural domain but become one-to-one when restricted to one side of the vertex.

Zeros (if real) are found by factoring, completing the square, or the quadratic formula.

`,
  contentAfterRule2AfterRule3AfterRule9: `

The parent quadratic function is $f(x) = x^2$ — vertex at the origin, opening upward.

To move the coefficients and watch the parabola respond, try the [quadratic explorer](https://functionsexplorer.com/explore/quadratic); for the vertex of your own quadratic, use the [vertex calculator](https://functionsexplorer.com/calculators/vertex). Both are on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Cubic Functions`,
    content: `A cubic function has the form $f(x) = ax^3 + bx^2 + cx + d$ where $a \\neq 0$. The [graph](!/functions/graphs) has an S-curve shape with possible turning points.

When $a > 0$, the function falls on the far left and rises on the far right. When $a < 0$, it rises on the far left and falls on the far right. The ends always go in opposite directions.

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): all real numbers.

`,
  contentAfterRule10: `

It may have one, two, or three real zeros depending on its specific coefficients.


Cubics have at most two turning points (local maximum and minimum). Some cubics, like $f(x) = x^3$, have no turning points — they increase throughout.

The inflection point, where concavity changes, occurs at $x = -\\dfrac{b}{3a}$. The parent cubic $f(x) = x^3$ has its inflection point at the origin, with odd symmetry about that point.

Cubic functions are one-to-one only when they have no turning points (monotonic cubics). The parent $f(x) = x^3$ is one-to-one, with [inverse](!/functions/inverse) $f^{-1}(x) = \\sqrt[3]{x}$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Higher-Degree Polynomial Functions`,
    content: `Polynomial functions of degree $n \\geq 4$ extend the patterns established by quadratics and cubics.

@academic[formula_callout:Higher-Degree Polynomial Functions
$$f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0, \\quad a_n \\neq 0$$]@

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): all real numbers for odd degree; bounded on one side for even degree.

End behavior depends on degree and leading coefficient. Even degree: both ends go the same direction (up if $a_n > 0$, down if $a_n < 0$). Odd degree: ends go opposite directions.

`,
  contentAfterRule11: `

Degree $4$ (quartic): up to four zeros, up to three turning points, W-shape or M-shape possible.

Degree $5$ (quintic): up to five zeros, up to four turning points, always crosses the $x$-axis at least once.

The [graph](!/functions/graphs) is always smooth — no corners, breaks, or asymptotes. Polynomials are continuous everywhere and have derivatives of all orders.

Higher-degree polynomials are covered in detail in the algebra section on polynomials.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Rational Functions`,
    content: `A rational function is a ratio of two polynomials:

@academic[formula_callout:Rational Functions
$$f(x) = \\frac{P(x)}{Q(x)}$$]@

The [domain](!/functions/domain) excludes values where $Q(x) = 0$. These exclusions create vertical asymptotes or holes.

Vertical asymptotes occur where the denominator vanishes but the numerator does not. Formally:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The function approaches $\\pm\\infty$ near these values.

Holes (removable discontinuities) occur where $P$ and $Q$ share a common factor that cancels completely from the denominator (if the factor appears more times in $Q$, as in $\\frac{x}{x^2}$, a vertical asymptote remains instead). At a hole the graph has a gap.

Horizontal asymptotes describe end behavior. When the degrees of numerator and denominator are equal, the asymptote sits at the ratio of leading coefficients:`,
  contentAfterRule4AfterRule5: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

When the numerator's degree is lower than the denominator's, the asymptote is the $x$-axis itself:`,
  contentAfterRule4AfterRule5AfterRule6: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

`,
  contentAfterRule4AfterRule5AfterRule6AfterRule7: `

@academic[pitfall,aside:true,width:35%:Assuming the asymptote is never crossed
Assuming $f(x) = \\dfrac{x}{x^2 + 1}$ never meets its horizontal asymptote $y = 0$ fails at once: $f(0) = 0$, so the graph crosses it at the origin. The asymptote fixes only the ends, as $x \\to \\pm\\infty$.
[Read more](!#pitfall-assuming-the-asymptote-is-never-crossed)]@

The simplest rational function is $f(x) = \\dfrac{1}{x}$, with vertical asymptote at $x = 0$, horizontal asymptote at $y = 0$, and hyperbolic shape with branches in quadrants I and III.

A horizontal asymptote is a statement about the far ends of the graph, where $x$ is large in size. The degree comparison above decides the asymptote, but the values of the function over the middle of the graph come from the formula itself, by evaluating it at particular inputs.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Square Root Function`,
    content: `The square root function has the form $f(x) = \\sqrt{x}$ or, more generally, $f(x) = \\sqrt{g(x)}$.

The parent function $f(x) = \\sqrt{x}$ starts at the origin and rises gradually to the right, curving ever more gently.

[Domain](!/functions/domain): $[0, \\infty)$ — the radicand must be non-negative.

[Range](!/functions/range): $[0, \\infty)$ — square roots are non-negative.

The [graph](!/functions/graphs) is the upper half of a parabola lying on its side. It is the [inverse](!/functions/inverse) of $f(x) = x^2$ restricted to $[0, \\infty)$.

Key [properties](!/functions/properties): Increasing on entire domain. Concave down — the rate of increase slows. One-to-one. Continuous on its domain.

The function increases without bound but ever more slowly: $\\sqrt{100} = 10$, $\\sqrt{10000} = 100$. Doubling the input does not double the output.

Transformations shift the starting point. For $f(x) = \\sqrt{x - h} + k$, the graph starts at $(h, k)$ instead of the origin.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Cube Root Function`,
    content: `The cube root function has the form $f(x) = \\sqrt[3]{x}$ or $f(x) = x^{1/3}$.

Unlike the square root, the cube root accepts negative inputs.

@academic[fact,id:every-real-has-cube-root:Every real number has a cube root
Negative numbers have no real square roots, so cube roots seem to have the same problem. But a cube keeps the sign: $(-2)^3 = -8$. The function $y^3$ is increasing and takes every real value, so each real number is the cube of exactly one real number.
---
summary: $\\sqrt[3]{x}$ is defined for every real $x$.]@

[Domain](!/functions/domain): all real numbers $(-\\infty, \\infty)$.

[Range](!/functions/range): all real numbers $(-\\infty, \\infty)$.

The [graph](!/functions/graphs) passes through the origin and extends in both directions, with an S-like shape but gentler than a cubic. It flattens as $|x|$ increases.

Key [properties](!/functions/properties): Odd symmetry about the origin — $f(-x) = -f(x)$. Increasing on entire domain. Concave up for $x < 0$, concave down for $x > 0$, with inflection point at the origin. One-to-one.

The cube root function is the [inverse](!/functions/inverse) of $f(x) = x^3$. Both functions have domain and range all real numbers, and both are one-to-one.

Growth is slower than linear: $\\sqrt[3]{1000} = 10$, $\\sqrt[3]{1000000} = 100$. The cube root tames large numbers, making them more manageable.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Other Radical Functions`,
    content: `The $n$th root function $f(x) = \\sqrt[n]{x} = x^{1/n}$ generalizes square and cube roots.

For even $n$ (fourth root, sixth root, etc.):
- [Domain](!/functions/domain): $[0, \\infty)$
- [Range](!/functions/range): $[0, \\infty)$
- Behavior resembles square root — starting at origin, increasing, concave down
- Higher even roots rise more steeply near the origin and more slowly for $x > 1$

For odd $n$ (fifth root, seventh root, etc.):
- Domain: all real numbers
- Range: all real numbers
- Behavior resembles cube root — S-shaped curve through origin
- Odd symmetry about the origin
- Higher odd roots are steeper near the origin and flatter for $|x| > 1$

All $n$th root functions are one-to-one. Each is the [inverse](!/functions/inverse) of the corresponding power function $x^n$ (with appropriate domain restriction for even $n$).

Radical functions with expressions under the root — like $f(x) = \\sqrt{x^2 + 1}$ or $f(x) = \\sqrt[3]{2x - 5}$ — combine radical behavior with [transformations](!/functions/transformations) and [compositions](!/functions/composition).

The table below sets the even-n and odd-n cases side by side with their domains, ranges, symmetry, and characteristic shape.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Absolute Value Function`,
    content: `The absolute value function $f(x) = |x|$ returns the distance of $x$ from zero — always non-negative.

The [piecewise](!/functions/piecewise) definition:

@academic[formula_callout:Absolute Value Function
$$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$]@

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): $[0, \\infty)$.

The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at the vertex, connecting continuously but with a sharp corner.

Key [properties](!/functions/properties): Even symmetry — $|{-x}| = |x|$. Decreasing on $(-\\infty, 0)$, increasing on $(0, \\infty)$. Not one-to-one (fails horizontal line test). Not differentiable at $x = 0$ (sharp corner).

Transformations: $f(x) = a|x - h| + k$ has vertex at $(h, k)$. The coefficient $a$ controls steepness and direction (opening upward if $a > 0$, downward if $a < 0$).

Equations with absolute values often split into cases: $|x - 3| = 5$ means $x - 3 = 5$ or $x - 3 = -5$, giving $x = 8$ or $x = -2$.

The [absolute value](!/algebra/absolute-value) page covers the operation itself: its properties, the distance between numbers, and how to rewrite an expression without the bars.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: `Step Functions`,
    content: `Step functions are [piecewise](!/functions/piecewise) functions where each piece is constant. The [graph](!/functions/graphs) consists of horizontal segments with jumps between them.

The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

@academic[formula_callout:Step Functions
$$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -0.3 \\rfloor = -1, \\quad \\lfloor 4 \\rfloor = 4$$]@

The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

@academic[formula_callout:Step Functions
$$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -0.3 \\rceil = 0, \\quad \\lceil 4 \\rceil = 4$$]@

@academic[pitfall,aside:true,width:35%:Truncating negative inputs
Reading $\\lfloor -2.7 \\rfloor$ as $-2$ drops the decimal part, but $-2$ lies above $-2.7$. The greatest integer at or below $-2.7$ is $-3$, so $\\lfloor -2.7 \\rfloor = -3$, just as $\\lfloor -0.3 \\rfloor = -1$.
[Read more](!#pitfall-truncating-negative-inputs)]@

Floor, ceiling and the fractional part $\\{x\\} = x - \\lfloor x \\rfloor$ are treated as operations on numbers, including rounding, on the [integer and fractional part](!/arithmetic/integer-part) page.

Both functions move a non-integer input to a neighboring integer: the floor to the nearest integer on its left on the number line, the ceiling to the nearest one on its right. Integer inputs are left unchanged by both, which is why $\\lfloor 4 \\rfloor = \\lceil 4 \\rceil = 4$.

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): all integers $\\mathbb{Z}$.

Both functions have jump discontinuities at every integer.

@academic[fact,id:floor-ceiling-one-sided-continuity:Floor and ceiling are continuous from one side
A function with a jump at every integer seems broken on both sides of it. But $\\lfloor x \\rfloor$ equals $n$ already at $x = n$ and stays $n$ just to the right, so the floor is continuous from the right. The ceiling equals $n$ at $x = n$ and just to the left, so it is continuous from the left.
---
summary: Floor: continuous from the right; ceiling: from the left.]@

Applications include rounding, pricing tiers (postage by weight), and converting continuous quantities to discrete categories. Any situation where values snap to fixed levels suggests a step function model.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj14: {
    title: `Exponential Functions`,
    content: `An exponential function has the form $f(x) = a \\cdot b^x$ where $b > 0$, $b \\neq 1$, and $a \\neq 0$. The variable appears in the exponent.

When $b > 1$: exponential growth. The function increases rapidly as $x$ increases, approaching $0$ as $x \\to -\\infty$.

When $0 < b < 1$: exponential decay. The function decreases rapidly as $x$ increases, approaching $0$ as $x \\to \\infty$.

[Domain](!/functions/domain): all real numbers.

[Range](!/functions/range): $(0, \\infty)$ when $a > 0$; $(-\\infty, 0)$ when $a < 0$.

Key [properties](!/functions/properties): Horizontal asymptote at $y = 0$. Always positive (when $a > 0$). One-to-one. Continuous everywhere.

The natural exponential $f(x) = e^x$ uses base $e \\approx 2.718$. It is ubiquitous in calculus because it is its own derivative.

Exponential functions $b^x$ (with $a = 1$) are [inverses](!/functions/inverse) of logarithmic functions with the same base. This connection makes logarithms essential for solving exponential equations.

Detailed treatment appears in the algebra section on exponential functions.

To change the base and the shifts and watch the curve respond, try the [exponential explorer](https://functionsexplorer.com/explore/exponential) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: `Logarithmic Functions`,
    content: `A logarithmic function has the form $f(x) = \\log_b(x)$ where $b > 0$ and $b \\neq 1$. It is the [inverse](!/functions/inverse) of the exponential function with the same base.

The logarithm answers: to what power must $b$ be raised to produce $x$?

@academic[formula_callout:Logarithmic Functions
$$\\log_b(x) = y \\iff b^y = x$$]@

[Domain](!/functions/domain): $(0, \\infty)$ — only positive inputs.

[Range](!/functions/range): all real numbers.

The [graph](!/functions/graphs) passes through $(1, 0)$ since $\\log_b(1) = 0$. It has a vertical asymptote at $x = 0$. When $b > 1$, the function increases slowly. When $0 < b < 1$, it decreases.

Key [properties](!/functions/properties): One-to-one. Continuous on its domain. Unbounded above and below, but grows very slowly.

Common bases: $\\log_{10}(x) = \\log(x)$ (common logarithm), $\\log_e(x) = \\ln(x)$ (natural logarithm).

`,
  contentAfterRule8: `

@academic[pitfall,aside:true,width:35%:Splitting the log of a sum
Writing $\\log(10 + 10)$ as $\\log(10) + \\log(10) = 2$ applies the product rule to a sum. In fact $\\log(20) \\approx 1.301$; the value $2$ belongs to $\\log(10 \\cdot 10) = \\log(100)$.
[Read more](!#pitfall-splitting-the-log-of-a-sum)]@

The rule turns one multiplication into one addition. For example, $\\log(1000) = \\log(10 \\cdot 100) = \\log(10) + \\log(100) = 1 + 2 = 3$, which agrees with $10^3 = 1000$. The same idea gives $\\log(a/b) = \\log(a) - \\log(b)$ for quotients.

This property underlies their historical use in computation and their modern role in scaling (decibels, pH, Richter scale).

Detailed treatment appears in the algebra section on logarithms.

To change the base and the shifts and watch the curve respond, try the [logarithmic explorer](https://functionsexplorer.com/explore/logarithmic) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj16: {
    title: `Trigonometric Functions`,
    content: `The trigonometric functions arise from the unit circle and model periodic phenomena.

Sine: $f(x) = \\sin(x)$
- [Domain](!/functions/domain): all real numbers
- [Range](!/functions/range): $[-1, 1]$
- Period: $2\\pi$
- Odd function: $\\sin(-x) = -\\sin(x)$

Cosine: $f(x) = \\cos(x)$
- Domain: all real numbers
- Range: $[-1, 1]$
- Period: $2\\pi$
- Even function: $\\cos(-x) = \\cos(x)$

Tangent: $f(x) = \\tan(x)$
- Domain: all real numbers except $x = \\dfrac{\\pi}{2} + n\\pi$
- Range: all real numbers
- Period: $\\pi$
- Vertical asymptotes at excluded points

Reciprocal functions — cosecant, secant, cotangent — are defined as reciprocals of sine, cosine, and tangent respectively.

All trigonometric functions are periodic, repeating their values at regular intervals. Amplitude, period, and phase shift can be modified through [transformations](!/functions/transformations).

[Inverse trigonometric functions](!/functions/inverse) exist on restricted domains where the original functions are one-to-one.

Detailed treatment appears in the trigonometry section.

To see amplitude, period and phase shift change the graph, try the [sine and cosine explorer](https://functionsexplorer.com/explore/sine-cosine) and the [tangent explorer](https://functionsexplorer.com/explore/tangent); the [inverse trigonometric explorer](https://functionsexplorer.com/explore/inverse-trigonometric) shows the restricted pieces and their inverses. All three are on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj17: {
    title: `Comparing Function Families`,
    content: `Different families exhibit different growth rates, domain restrictions, and characteristic behaviors.

Growth comparison for large $x$:
- Logarithmic grows slowest: $\\ln(x)$
- Root functions: $\\sqrt{x}$, $\\sqrt[3]{x}$
- Linear: $x$
- Polynomial: $x^2$, $x^3$, etc.
- Exponential grows fastest: $2^x$, $e^x$

Eventually, exponentials overtake any polynomial, and polynomials overtake any logarithm.

Domain comparison:
- All reals: polynomials, odd-root functions, exponentials, sine, cosine
- Restricted: even-root functions ($x \\geq 0$), logarithms ($x > 0$), rational (excludes zeros of denominator)

Invertibility:
- Always one-to-one: linear (non-constant), exponential, logarithmic, monotonic cubics, odd roots
- Not one-to-one without restriction: quadratic, absolute value, even powers, sine, cosine

Periodicity:
- Periodic: trigonometric functions
- Non-periodic: all non-constant polynomial, rational, exponential, logarithmic, radical functions

Each family has its natural applications. Linear for constant rates. Quadratic for projectile motion. Exponential for growth and decay. Trigonometric for cycles. Choosing the right family is the first step in mathematical modeling.

The table below puts the growth ranking in compact form with representative examples — handy when comparing how fast different families ultimately grow.

To put two families side by side on your own inputs, use the [function comparison tool](https://functionsexplorer.com/compare) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the function families in three groups, each with a line describing it. Every formula carries a short note on what it gives, with a link to the section that explains it, and the buttons above the cards show one group at a time.

The polynomials come first: the line in slope and intercept form, the quadratic in standard and vertex form with its axis of symmetry and vertex, and the general polynomial of any degree. Rational functions follow, with the rules for their vertical and horizontal asymptotes. The last group holds the absolute value, the exponential and the logarithm.`,
    before: ``,
    after: `These formulas are what make a family recognizable from its equation. Once the family is known, its notes say where to look next: the vertex of a parabola, the zeros of a denominator, the degrees of a ratio, or the base of an exponential or a logarithm.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when working with these families. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip borrows the wrong rule from a neighbouring family. An inverse undoes the function and is not its reciprocal, the vertex form $a(x - h)^2 + k$ puts $-h$ inside the bracket, a horizontal asymptote describes the ends of the graph and can be crossed in the middle, the floor rounds down even for negative inputs, and the logarithm splits a product, never a sum. Substituting a value, or undoing the step, catches each slip.`,
    link: '',
  },

  obj18: {
    title: `Families at a Glance`,
    content: `The page covers more than a dozen function families, each with its own algebraic structure, characteristic graph, domain restrictions, and identifying features. The table below collects them all in one place — useful as a reference card when classifying an unfamiliar function or recalling a family's key properties at a glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Function Families FAQ`,
  },
}



 const introContent = {
  id: "intro",
  title: "The Shape of Functions",
  content: `Functions cluster into families. Linear functions form one family — all straight lines, differing only in slope and position. Quadratic functions form another — all parabolas, differing in width, direction, and location. Each family shares a common algebraic structure that produces a characteristic shape.

Recognizing a function's family reveals its behavior before any calculation begins. A quadratic has a vertex and opens up or down. An exponential grows without bound or decays toward zero. A rational function may have asymptotes. The family determines these broad features; the specific parameters determine the details.`
}




// FAQ pass 2026-10-31: kept four questions. Cut "How do you identify which
// family a function belongs to?" (restates the h2 Identifying Function
// Families). Added the one shape of all parabolas (fact box under Quadratic
// Functions), the three cubic shapes (fact box under Cubic Functions) and a
// function in two families (one sentence under Identifying Function Families).
const faqQuestions = {
  obj1: {
    question: "What is a parent function?",
    answer: "It is the simplest member of a family, stripped of every shift, stretch, and reflection. Every other member is obtained by transforming it. Knowing the parent means knowing the basic shape, so a transformed graph can be sketched by moving a known curve rather than plotting points from scratch.",
    sectionId: "1"
  },
  obj2: {
    question: "How do exponential and logarithmic functions relate to each other?",
    answer: "They are inverses, so each undoes the other. That relationship explains their shapes: reflecting one across the line y = x produces the other, which is why the exponential's horizontal asymptote becomes the logarithm's vertical one, and why their domains and ranges are swapped versions of each other.",
    sectionId: "15"
  },
  obj3: {
    question: "How can you tell a quadratic from an exponential by its graph?",
    answer: "A parabola is symmetric and turns around once, falling then rising or the reverse. An exponential never turns; it rises or falls throughout and flattens toward a horizontal asymptote on one side. Exponential growth also overtakes any polynomial eventually, however slow it looks near the origin.",
    sectionId: "17"
  },
  obj4: {
    question: "What is the difference between a power function and an exponential function?",
    answer: "In a power function the variable is the base and the exponent is fixed, as in x cubed. In an exponential the variable is the exponent and the base is fixed, as in 2 to the x. The two behave completely differently despite looking similar, and swapping them is a common error.",
    sectionId: "14"
  },
  obj5: {
    question: "Are all parabolas the same shape?",
    answer: "Yes. Every parabola is a scaled copy of $y = x^2$, moved and possibly flipped. Shrinking $y = x^2$ to $\\frac{1}{100}$ of its size in both directions sends $(x, x^2)$ to $\\left(\\frac{x}{100}, \\frac{x^2}{100}\\right)$, and those points lie exactly on $y = 100x^2$. A narrow parabola is a wide one seen from farther away: the coefficient $a$ sets the size of the picture, not a different curve.",
    sectionId: "5"
  },
  obj6: {
    question: "Is every cubic a transformation of $x^3$?",
    answer: "No. Every stretch, shift and reflection $a(b(x - h))^3 + k$ of $x^3$ has one flat point at its centre and never turns. So $x^3 - 3x$, with its peak and valley, cannot come from it, and neither can $x^3 + x$, which rises without ever levelling off. Up to stretches, shifts and reflections there are exactly three cubic shapes: $x^3$, $x^3 - x$ and $x^3 + x$.",
    sectionId: "6"
  },
  obj7: {
    question: "Can a function belong to more than one family?",
    answer: "Yes. $x^4$ is a polynomial of degree four and also a power function, and $|x|$ is both the absolute value function and a piecewise function with the pieces $-x$ and $x$. A constant function is the slope-$0$ member of the linear family, a polynomial of degree $0$ when $c \\neq 0$, and the building block of every step function. The useful label is the one whose features the problem needs.",
    sectionId: "2"
  }
}

  const seoData = {
    title: "Function Families: Types, Graphs & Properties",
    description: "Learn all major function families including linear, quadratic, exponential, logarithmic, rational, and radical functions. Explore their graphs, properties, and how to identify each type.",
    keywords: keyWords.join(", "),
    url: "/functions/families",
    name: "Function Families"
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": seoData.name,
      "description": seoData.description,
      "url": `https://www.learnmathclass.com${seoData.url}`,
      "inLanguage": "en-US",
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class",
        "url": "https://www.learnmathclass.com"
      },
      "teaches": [
        "What a function family is and how parent functions work",
        "How to identify function families from equations, graphs, and tables",
        "Properties and graphs of linear and quadratic functions",
        "Exponential growth and decay versus logarithmic functions",
        "Rational, radical, and absolute value function families",
        "Comparing growth rates and domains across all function families",
        "A consolidated reference of every common function family with domain, range, and key features"
      ]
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
          "name": "Functions",
          "item": "https://www.learnmathclass.com/functions"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": seoData.name,
          "item": `https://www.learnmathclass.com${seoData.url}`
        }
      ]
    },
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    linesTable: ciLinesTable,
  };

  const demoUnits = {
    quadratic: demoUnitFrame({
      svg: functionTypesDiagrams.quadratic,
      caption: 'f(x) = 0.3x&#178; &#8722; 3: a parabola',
      text: 'The U-shape opens upward because the leading coefficient is positive, the vertex sits at the minimum on the axis of symmetry x = 0, and the two x-intercepts are where the curve crosses the axis. Every quadratic has this shape, stretched, flipped or shifted. Change the coefficients and watch the vertex and intercepts move on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    rational: demoUnitFrame({
      svg: functionTypesDiagrams.rational,
      caption: 'f(x) = 1/x: two branches and two asymptotes',
      text: 'The graph breaks at x = 0, where the denominator is zero, into two branches that hug the axes without touching them: the vertical asymptote x = 0 and the horizontal asymptote y = 0. Both are marked. Rational functions are the family where asymptotes are the rule rather than the exception. Compare it with the other families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    absolute: demoUnitFrame({
      svg: functionTypesDiagrams.absolute,
      caption: 'f(x) = |x|: a V with its corner at the origin',
      text: 'Two straight rays of slopes &#8722;1 and 1 meet at a corner: the graph is the distance from zero, never negative, and symmetric about the y-axis. The corner is the one point with no tangent line. Set it beside the parabola, which it resembles from afar, on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    exponential: demoUnitFrame({
      svg: functionTypesDiagrams.exponential,
      caption: 'f(x) = 2&#710;x: doubling with each unit step',
      text: 'The curve hugs the x-axis on the left, passes through (0, 1), and climbs faster and faster to the right: each unit step in x doubles the height. It never reaches zero and has no maximum. Change the base to see growth turn into decay on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    sine: demoUnitFrame({
      svg: functionTypesDiagrams.sine,
      caption: 'f(x) = sin x: a wave of period 2&#960;',
      text: 'The curve oscillates between &#8722;1 and 1 and repeats every 2&#960;, crossing the axis at every multiple of &#960;. It is the model of periodic behaviour, and the cosine beside it is the same wave shifted a quarter period. Compare the trigonometric family with the others on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    linear: demoUnitFrame({
      svg: functionTypesDiagrams.linear,
      caption: 'A straight line, constant slope',
      text: 'f(x) = x, the simplest member of the linear family. Every step of 1 to the right rises by the same amount, so the graph is a straight line; changing m tilts it and changing b slides it up or down, but it never bends. See the other families side by side on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    cubic: demoUnitFrame({
      svg: functionTypesDiagrams.cubic,
      caption: 'A cubic with a peak and a valley',
      text: 'f(x) = 0.2x&#179; &#8722; 2x. The ends go in opposite directions, as for every cubic with a positive leading coefficient, and between them the curve turns twice: a local maximum, then a local minimum. A cubic has at most two such turns. Compare it with the other families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    sqrtFamily: demoUnitFrame({
      svg: functionTypesDiagrams.sqrt,
      caption: 'Starts at the origin, grows ever more slowly',
      text: 'f(x) = &#8730;x is defined only for x &#8805; 0, so the graph begins at the origin and runs to the right. It keeps rising, but each step adds less than the one before: the curve flattens without ever levelling off. Compare it with the other families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    stepHeaviside: demoUnitFrame({
      svg: functionPiecewiseDiagrams.heaviside,
      caption: 'Constant pieces with a jump',
      text: 'A two-piece step: −1 for negative inputs, 1 from 0 on. Each piece is a horizontal segment and the graph jumps between them &#8212; the pattern every step function shares, from this single jump to the floor function\'s staircase of jumps at every integer. Build other piecewise functions on the',
      href: '/functions/visual-tools/piecewise',
      linkText: 'piecewise function visualizer',
    }),
    logFamily: demoUnitFrame({
      svg: functionTypesDiagrams.logarithmic,
      caption: 'The logarithm\'s vertical wall',
      text: 'f(x) = ln(x) exists only for x &gt; 0. Near 0 it plunges without bound along the y-axis, it crosses the x-axis at x = 1, and to the right it keeps climbing, more and more slowly. It is the exponential graph reflected across y = x. Compare it with the other families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
  };

  const rationalAsymptoteCases = {
    prefaceTitle: 'End behavior',
    preface: 'Horizontal asymptotes describe the end behavior of a rational function. Which one appears depends only on how the degree of the numerator compares with the degree of the denominator.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Vertical asymptotes and holes come from the zeros of $Q$; horizontal asymptotes come from comparing degrees. The two questions are separate.',
    parent: {
      kicker: 'Rational function',
      formula: '$f(x) = \\dfrac{P(x)}{Q(x)}$',
      splitBy: '$\\deg P$ compared with $\\deg Q$',
    },
    cases: [
      {
        id: 'equal', condition: '$\\deg P = \\deg Q$',
        count: { n: '=' },
        headline: 'Ratio of leading coefficients',
        formula: '$y = \\dfrac{a_n}{b_m}$',
      },
      {
        id: 'lower', condition: '$\\deg P < \\deg Q$',
        count: { n: '<' },
        headline: 'The $x$-axis',
        formula: '$y = 0$',
        example: '$f(x) = \\dfrac{1}{x}$, horizontal asymptote $y = 0$',
      },
      {
        id: 'higher', condition: '$\\deg P > \\deg Q$',
        count: { n: '>' },
        headline: 'No horizontal asymptote',
        desc: 'an oblique asymptote appears when the degree difference is exactly $1$',
      },
    ],
  };

  const familyGrowthLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Growth for large $x$',
    preface: 'The function families on this page grow at very different speeds. From the top down, each family eventually outgrows every family below it.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The two overtakes to remember',
    conclusion: 'Eventually, exponentials overtake any polynomial, and polynomials overtake any logarithm.',
    axis: { top: 'fastest', label: 'growth for large x', bottom: 'slowest' },
    levels: [
      { id: 'exp', name: 'Exponential', sub: '$2^x$, $e^x$ — fastest' },
      { id: 'poly', name: 'Polynomial', sub: '$x^2$, $x^3$' },
      { id: 'lin', name: 'Linear', sub: '$x$' },
      { id: 'root', name: 'Root', sub: '$\\sqrt{x}$, $\\sqrt[3]{x}$' },
      { id: 'log', name: 'Logarithmic', sub: '$\\ln x$ — slowest' },
    ],
  };

  const familyOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'The function families on one page',
    preface: 'Every family on this page, grouped the way the page treats them. Polynomials and radicals open into their members.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Recognise the shape, name the family',
    conclusion: 'Each family leaves a characteristic shape on the graph: lines, parabolas, S-curves, asymptotes, half-curves, V-shapes, staircases and waves.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Function families', children: [
        { id: 'poly', name: 'Polynomial', children: [
          { id: 'const', name: 'Constant', def: 'horizontal line, range {c}', example: 'f(x) = c' },
          { id: 'lin', name: 'Linear', def: 'constant slope', example: 'mx + b' },
          { id: 'quad', name: 'Quadratic', def: 'parabola with a vertex', example: 'ax² + bx + c' },
          { id: 'cubic', name: 'Cubic', def: 'S-curve, up to 2 turning points', example: 'ax³ + …' },
          { id: 'higher', name: 'Higher degree', def: 'up to n zeros, n − 1 turns', example: 'degree n' },
        ] },
        { id: 'rat', name: 'Rational', def: 'asymptotes; holes possible', example: 'P(x)/Q(x)' },
        { id: 'rad', name: 'Radical', children: [
          { id: 'sqrt', name: 'Square root', def: 'starts at the origin', example: '√x' },
          { id: 'cbrt', name: 'Cube root', def: 'S-curve through the origin', example: '∛x' },
          { id: 'even', name: 'nth root, even n', def: 'domain [0, ∞)' },
          { id: 'odd', name: 'nth root, odd n', def: 'domain ℝ' },
        ] },
        { id: 'abs', name: 'Absolute value', def: 'V-shape, vertex at the origin', example: '|x|' },
        { id: 'step', name: 'Step', def: 'staircase, range ℤ', example: '⌊x⌋, ⌈x⌉' },
        { id: 'exp', name: 'Exponential', def: 'growth or decay, asymptote y = 0', example: 'a·bˣ' },
        { id: 'log', name: 'Logarithmic', def: 'inverse of exponential, asymptote x = 0', example: 'logₐ x' },
        { id: 'trig', name: 'Trigonometric', children: [
          { id: 'sincos', name: 'Sine and cosine', def: 'period 2π, range [−1, 1]' },
          { id: 'tan', name: 'Tangent', def: 'period π, vertical asymptotes' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-inverse-as-a-reciprocal', name: `Reading the inverse as a reciprocal`, errorAt: 1,
        what: `The notation $f^{-1}$ is read as a power, and the inverse is computed as $\\dfrac{1}{f(x)}$. The reciprocal and the inverse are different functions.`,
        wrong: [`For $f(x) = 2x + 6$,`, `$f^{-1}(x) = \\dfrac{1}{2x + 6}$.`],
        right: [`For $f(x) = 2x + 6$,`, `Solve $y = 2x + 6$ for $x$. Subtracting $6$ and dividing by $2$ gives $x = \\dfrac{y - 6}{2}$, so $f^{-1}(x) = \\dfrac{x - 6}{2}$. This matches $\\dfrac{x - b}{m}$ with $m = 2$ and $b = 6$.`],
        why: `In $x^{-1} = \\dfrac{1}{x}$ the $-1$ is an exponent, and the same mark written on a function name looks identical.`,
        check: `An inverse sends each output back to its input. $f(1) = 8$, and $f^{-1}(8) = \\dfrac{8 - 6}{2} = 1$, while the reciprocal gives $\\dfrac{1}{2 \\cdot 8 + 6} = \\dfrac{1}{22}$.` },
      { id: 'taking-the-sign-inside-the-bracket', name: `Taking the sign inside the bracket`, errorAt: 0,
        what: `The vertex is read from vertex form by copying the numbers as they appear. The value of $k$ comes out right, but $h$ gets the wrong sign.`,
        wrong: [`$f(x) = 2(x + 3)^2 - 1$ has vertex $(3, -1)$.`],
        right: [`Vertex form is $a(x - h)^2 + k$. Writing $x + 3 = x - (-3)$ gives $h = -3$ and $k = -1$, so the vertex is $(-3, -1)$. Standard form agrees: $2(x + 3)^2 - 1 = 2x^2 + 12x + 17$, and $-\\dfrac{b}{2a} = -\\dfrac{12}{4} = -3$.`],
        why: `$k$ is read with the sign it shows, so the same is expected of $h$; the minus sign built into $(x - h)$ is easy to forget.`,
        check: `Substitute the claimed $h$. $f(-3) = 2 \\cdot 0 - 1 = -1$, the smallest value, since $2(x + 3)^2 \\geq 0$; $f(3) = 2 \\cdot 36 - 1 = 71$, nowhere near a minimum.` },
      { id: 'assuming-the-asymptote-is-never-crossed', name: `Assuming the asymptote is never crossed`, errorAt: 1,
        what: `A horizontal asymptote is treated like a vertical one, as a line the graph can never touch. A vertical asymptote marks an excluded input; a horizontal one only describes the ends of the graph.`,
        wrong: [`$f(x) = \\dfrac{x}{x^2 + 1}$ has numerator degree lower than denominator degree, so its horizontal asymptote is $y = 0$.`, `The graph is then said never to meet the $x$-axis, so $f$ has no zeros.`],
        right: [`$f(x) = \\dfrac{x}{x^2 + 1}$ has numerator degree lower than denominator degree, so its horizontal asymptote is $y = 0$.`, `$f(x) = 0$ where the numerator is zero, at $x = 0$. The graph passes through the origin, rises to $f(1) = \\dfrac{1}{2}$, and then falls back toward $0$ as $x \\to \\infty$. It crosses its horizontal asymptote and then approaches it from above.`],
        why: `Vertical asymptotes really are never crossed, because the function is undefined there, and the asymptote of $\\dfrac{1}{x}$, the first example met, is never reached either.`,
        check: `Solve $f(x) = L$, where $y = L$ is the horizontal asymptote. Here $\\dfrac{x}{x^2 + 1} = 0$ has the solution $x = 0$; every solution is a point where the graph meets the asymptote.` },
      { id: 'truncating-negative-inputs', name: `Truncating negative inputs`, errorAt: 0,
        what: `The floor is found by deleting the decimal part of the input. That works for positive inputs but not for negative non-integers.`,
        wrong: [`$\\lfloor -2.7 \\rfloor = -2$.`],
        right: [`The floor is the greatest integer less than or equal to the input. The integers at or below $-2.7$ are $-3, -4, -5, \\ldots$, and the greatest of them is $-3$, so $\\lfloor -2.7 \\rfloor = -3$. In the same way, $\\lceil -2.7 \\rceil = -2$.`],
        why: `For positive inputs, as in $\\lfloor 2.7 \\rfloor = 2$, cutting off the decimal gives the right answer, so the shortcut is learned as the rule.`,
        check: `The floor can never be larger than the input. Since $-2 > -2.7$, $-2$ cannot be the floor of $-2.7$.` },
      { id: 'splitting-the-log-of-a-sum', name: `Splitting the log of a sum`, errorAt: 0,
        what: `The product rule is applied to a sum, as if the logarithm distributed over addition.`,
        wrong: [`$\\log(10 + 10) = \\log(10) + \\log(10) = 1 + 1 = 2$.`],
        right: [`$\\log(10 + 10) = \\log(20) \\approx 1.301$. The product rule needs a product: $\\log(10 \\cdot 10) = \\log(10) + \\log(10) = 2$, and indeed $\\log(100) = 2$. The logarithm of a sum has no general simplification.`],
        why: `$\\log(ab) = \\log(a) + \\log(b)$ looks like a distributive law, and distributing over a sum is a familiar move.`,
        check: `Undo the logarithm. If $\\log(20)$ were $2$, then $10^2$ would equal $20$, but $10^2 = 100$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'poly', name: 'Polynomials', sub: 'Lines, parabolas and higher degrees.', pairs: [
        [{ formula: '$f(x) = mx + b$', text: 'A straight line with slope $m$ and $y$-intercept $b$, from [linear functions](!#4).' }, ''],
        [{ formula: '$f(x) = ax^2 + bx + c$', text: 'The standard form of a quadratic, with $a \\neq 0$; its graph is a parabola that opens up when $a > 0$ ([quadratic functions](!#5)).' },
         { formula: '$f(x) = a(x - h)^2 + k$', text: 'The vertex form, which shows the vertex $(h, k)$ directly, as in [quadratic functions](!#5).' }],
        [{ formula: '$\\displaystyle x = -\\frac{b}{2a}$', text: 'The axis of symmetry, the vertical line through the vertex ([quadratic functions](!#5)).' },
         { formula: '$\\displaystyle h = -\\frac{b}{2a}, \\quad k = f(h)$', text: 'The vertex from the coefficients: $h$ from the axis, then $k$ by evaluating, from [quadratic functions](!#5).' }],
        [{ formula: '$f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0, \\quad a_n \\neq 0$', text: 'A polynomial of degree $n$, with at most $n$ real zeros and $n - 1$ turning points ([higher-degree polynomial functions](!#7)).' }, ''],
      ] },
      { id: 'rational', name: 'Rational functions', sub: 'A ratio of two polynomials and its asymptotes.', pairs: [
        [{ formula: '$\\displaystyle f(x) = \\frac{P(x)}{Q(x)}$', text: 'Its domain leaves out every zero of $Q$, as [rational functions](!#8) explains.' },
         { formula: '$x = a$', text: 'A vertical asymptote at each $a$ with $Q(a) = 0$ and $P(a) \\neq 0$ ([rational functions](!#8)).' }],
        [{ formula: '$\\displaystyle y = \\frac{a_n}{b_m}$', text: 'When $\\deg P = \\deg Q$, the horizontal asymptote is the ratio of the leading coefficients ([rational functions](!#8)).' },
         { formula: '$y = 0$', text: 'When $\\deg P < \\deg Q$, the graph levels off at the $x$-axis, from [rational functions](!#8).' }],
      ] },
      { id: 'other', name: 'Absolute value, exponential and logarithm', sub: 'Three more parent functions.', pairs: [
        [{ formula: '$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$', text: 'The distance of $x$ from zero, written in two pieces; its graph is a V with the vertex at the origin ([absolute value function](!#12)).' }, ''],
        [{ formula: '$f(x) = a \\cdot b^x$', text: 'Growth when $b > 1$ and decay when $0 < b < 1$, with $b > 0$, $b \\neq 1$ and $a \\neq 0$ ([exponential functions](!#14)).' },
         { formula: '$\\log_b(x) = y \\iff b^y = x$', text: 'The power that $b$ must be raised to, which makes the logarithm the inverse of the exponential ([logarithmic functions](!#15)).' }],
      ] },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    cubeRoot: scenePicture({"expressions":[{"text":"y = cbrt(x)","color":"#2563EB","width":2.5},{"text":"y = x^3","color":"#94a3b8","width":1.5,"dashed":true},{"text":"y = x","color":"#cbd5e1","width":1.25,"dashed":true}],"view":{"cx":0,"cy":0,"ux":0.0125,"uy":0.0125}}, {"width":560,"height":320,"annotations":[{"type":"point","x":-1,"y":-1,"style":"solid","color":"#06357A"},{"type":"point","x":1,"y":1,"style":"solid","color":"#06357A"},{"type":"point","x":0,"y":0,"style":"solid","color":"#B45309","label":"inflection point"}]}),
  }
   return {
      props:{
        pageTheorems,
    gsFigures,
    formulaSummaryData,
    pitfallData,
    familyOutline,
    familyGrowthLevels,
    rationalAsymptoteCases,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj2Table,
         obj11Table,
         obj17Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Function Families: Types, Graphs & Properties",
        description: "Learn all major function families including linear, quadratic, exponential, logarithmic, rational, and radical functions. Explore their graphs, properties, and how to identify each type.",
        keywords: keyWords.join(", "),
        url: "/functions/families",
         name: "Function Families"
      },
       }
    }
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function FamiliesPage({ pageTheorems,  gsFigures, formulaSummaryData, pitfallData,familyOutline, familyGrowthLevels, rationalAsymptoteCases, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj11Table,
  obj17Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `y = 2x + 1, y = −x + 3 and y = 0.5x − 2 are different functions, yet their graphs have something in common.`,
        content: [
          `Each is built the same way: $x$ times a number, plus another number.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Changing m and b tilts and shifts the line, but it stays a line.`,
        content: [
          ciTable('linesTable'),
          `The last row is built differently, and its graph is a different shape.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Same formula type, different parameters: the shape is shared.`,
        content: [
          `The linear family consists of all functions of the form $f(x) = mx + b$. The parameters $m$ and $b$ vary, but every member is a line. Change $m$, and the slope changes. Change $b$, and the line shifts vertically. The underlying linearity persists.`,
          `The quadratic family consists of all functions of the form $f(x) = ax^2 + bx + c$ with $a \\neq 0$. Every member is a parabola. The parameters control opening direction, width, and position, but the parabolic shape is fixed.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **function family** is a collection of functions that share one formula type and differ only in the values of its parameters.`,
        formula: [
          `A function family is a collection of functions sharing the same fundamental structure. Members of a family are defined by a common formula type, with parameters that vary from one member to another.`,
        ],
        footer: `So $2x + 1$, $-x + 3$ and $0.5x - 2$ belong to the linear family $f(x) = mx + b$, while $x^2$ belongs to the quadratic family.`,
      },
      {
        id: 'kind',
        lead: `Every family has a simplest member, its [parent function](!/functions/definitions#parent_function).`,
        content: [
          `Each family has a parent function — the simplest representative, typically with parameters set to produce the most basic shape. For linear functions, the parent is $f(x) = x$. For quadratics, it is $f(x) = x^2$. Other family members arise through [transformations](!/functions/transformations) of the parent.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Membership predicts only what the whole family shares.`,
        content: [
          `Recognizing family membership enables prediction. Knowing a function is exponential immediately suggests rapid growth or decay, a horizontal asymptote, and a [domain](!/functions/domain) of all real numbers.`,
          `Knowing that $2x + 1$ is linear says its graph is a line, not where the line crosses the axes; that still depends on the parameters.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers how to identify a family, the constant, linear, quadratic, cubic and higher-degree polynomial families, rational, radical, absolute value and step functions, exponential, logarithmic and trigonometric functions, and a comparison of the families.`,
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
            key={'feature-matrix-families-identifying-function-families-matrix'}
            id="families-identifying-function-families-matrix"
            title="Identifying Function Families"
            source="/functions/families"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          `@academic[punchline:An equation, a graph and a table each carry the family's signature: the defining operation, the shape, the pattern of change.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to identify the family of a function](!/functions/methods/identify-function-family) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-linear-constant-rate'} id="linear-constant-rate" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <div key={'unit-linear'} dangerouslySetInnerHTML={{ __html: demoUnits.linear }} />,
          `A constant function is the slope-0 member of this family: the line lies flat.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-quadratic-axis-of-symmetry'} id="quadratic-axis-of-symmetry" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <Theorem key={'thm-quadratic-vertex'} id="quadratic-vertex" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2AfterRule3,
          <Theorem key={'thm-discriminant-roots'} id="discriminant-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2AfterRule3AfterRule9,
                  <div key={'unit-quadratic'} dangerouslySetInnerHTML={{ __html: demoUnits.quadratic }} />,
          `The vertex form makes the axis of symmetry and the extreme value visible in the formula itself.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-odd-degree-real-root'} id="odd-degree-real-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule10,
          <div key={'unit-cubic'} dangerouslySetInnerHTML={{ __html: demoUnits.cubic }} />,
          `Shrink the 2x term toward 0 and the two turns merge into the single flat point of x³.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-at-most-n-roots'} id="at-most-n-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-turning-points-bound'} id="turning-points-bound" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule11,
          `@academic[punchline:The degree caps the zeros and the turns, and together with the leading coefficient's sign it fixes both ends.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-vertical-asymptote-rational'} id="vertical-asymptote-rational" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4,
          <Theorem key={'thm-horizontal-asymptote-equal-degree'} id="horizontal-asymptote-equal-degree" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4AfterRule5,
          <Theorem key={'thm-horizontal-asymptote-lower-degree'} id="horizontal-asymptote-lower-degree" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4AfterRule5AfterRule6,
          <Theorem key={'thm-no-horizontal-asymptote'} id="no-horizontal-asymptote" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4AfterRule5AfterRule6AfterRule7,
          <DiagramFrame
            key={'obj8-diagram'}
            id="rational-function-horizontal-asymptote-cases"
            title="Horizontal asymptotes: comparing degrees"
            source="/functions/families"
          >
            <CaseSplit data={rationalAsymptoteCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
                  <div key={'unit-rational'} dangerouslySetInnerHTML={{ __html: demoUnits.rational }} />,
          `Where the denominator has a root, the graph either breaks or has a hole; nothing else in the family list does this.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-sqrtFamily'} dangerouslySetInnerHTML={{ __html: demoUnits.sqrtFamily }} />,
          `The same graph is half of the parabola x = y², turned on its side.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <GraphPictureLive key={'gs-cubeRoot'} picture={gsFigures.cubeRoot} caption={"The cube root (blue) is the mirror image of $y = x^3$ (dashed) in the line $y = x$. Both pass through $(-1, -1)$, $(0, 0)$ and $(1, 1)$."} calculatorHref="/functions/calculators/graphing-calculator" explorerHref="/functions/visual-tools/function-explorer" />,
          "Unlike the square root, nothing is cut off on the left. The curve simply keeps going, in both directions.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-families-other-radical-functions-matrix'}
            id="families-other-radical-functions-matrix"
            title="Other Radical Functions"
            source="/functions/families"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
                  <div key={'unit-absolute'} dangerouslySetInnerHTML={{ __html: demoUnits.absolute }} />,
          `The corner is why absolute value is treated as a piecewise function rather than a smooth one.`,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'unit-stepHeaviside'} dangerouslySetInnerHTML={{ __html: demoUnits.stepHeaviside }} />,
          `At each jump the function takes exactly one of the two values; the solid and open dots say which.`,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
                  <div key={'unit-exponential'} dangerouslySetInnerHTML={{ __html: demoUnits.exponential }} />,
          `The base decides everything: above 1 growth, between 0 and 1 decay.`,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <Theorem key={'thm-log-product-rule'} id="log-product-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj15.contentAfterRule8,
          <div key={'unit-logFamily'} dangerouslySetInnerHTML={{ __html: demoUnits.logFamily }} />,
          `log_b(1) = 0 for every base b: all log graphs pass through (1, 0).`,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
                  <div key={'unit-sine'} dangerouslySetInnerHTML={{ __html: demoUnits.sine }} />,
          `Periodicity separates this family from every other on the page.`,
        ]
    },
    {
        id:'17',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <DiagramFrame
            key={'feature-matrix-families-comparing-function-families-matrix'}
            id="families-comparing-function-families-matrix"
            title="Comparing Function Families"
            source="/functions/families"
            related={false}
          >
            <FeatureMatrix data={fm_obj17Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj17-diagram'}
            id="function-family-growth-pyramid"
            title="Function families by growth"
            source="/functions/families"
          >
            <Hierarchy data={familyGrowthLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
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
            id="function-family-formula-summary"
            title="Function family formulas"
            source="/functions/families"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="function-family-pitfalls"
            title="Common pitfalls with the function families"
            source="/functions/families"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'18',
        title:sectionsContent.obj18.title,
        link:sectionsContent.obj18.link,
        content:[
          sectionsContent.obj18.content,
          <DiagramFrame
            key={'feature-matrix-families-families-at-glance-matrix'}
            id="families-families-at-glance-matrix"
            title="Families at a Glance"
            source="/functions/families"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj18-diagram'}
            id="function-families-outline"
            title="Function families at a glance"
            source="/functions/families"
          >
            <TaxonomyOutline data={familyOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Function Families</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/families" />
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