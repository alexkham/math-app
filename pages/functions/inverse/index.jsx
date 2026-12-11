
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords=[
//     'inverse functions',
//     'finding inverse functions',
//     'f inverse notation',
//     'inverse function graph',
//     'horizontal line test',
//     'one-to-one functions',
//     'verifying inverse functions',
//     'domain range swap',
//     'reflection over y equals x',
//     'inverse function examples',
//     'restricting domain',
//     'composition of inverse functions',
//     'inverse function algebraically',
//     'common inverse function pairs',
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — comparison: inverse function vs reciprocal
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Notation</th>
//       <th style="${tableHeaders.comparison}">What it represents</th>
//       <th style="${tableHeaders.comparison}">For f(x) = 2x + 3</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f⁻¹(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the inverse function — undoes f</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − 3) ⁄ 2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ f(x), or (f(x))⁻¹</td>
//       <td style="padding: 12px 15px; color: #34495e;">the reciprocal — multiplicative inverse of the output value</td>
//       <td style="padding: 12px 15px; color: #34495e;">1 ⁄ (2x + 3)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: restrictions for common non-one-to-one functions
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Original function</th>
//       <th style="${tableHeaders.aggregation}">Why it fails on its natural domain</th>
//       <th style="${tableHeaders.aggregation}">Standard restriction</th>
//       <th style="${tableHeaders.aggregation}">Resulting inverse</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = x²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both x and −x give the same output</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = √x</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = x² (alternative)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same reason — different valid choice</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, 0]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = −√x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = sin(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">oscillates — every value repeats infinitely often</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π⁄2, π⁄2]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = arcsin(x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = cos(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">oscillates</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = arccos(x)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">f(x) = tan(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">oscillates between asymptotes</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−π⁄2, π⁄2)</td>
//       <td style="padding: 12px 15px; color: #34495e;">f⁻¹(x) = arctan(x)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj12 — aggregation (reference): common inverse pairs
//   const obj12Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function f</th>
//       <th style="${tableHeaders.aggregation}">Inverse f⁻¹</th>
//       <th style="${tableHeaders.aggregation}">Notes</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear: f(x) = mx + b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − b) ⁄ m</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires m ≠ 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic: x² on [0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires domain restriction</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic: x³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no restriction needed — already one-to-one</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power: xⁿ on appropriate domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even n requires restriction; odd n does not</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential: aˣ (a &gt; 0, a ≠ 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">special case: eˣ ↔ ln(x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal: 1 ⁄ x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">self-inverse — applying twice returns the input</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine on [−π⁄2, π⁄2]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires restriction; domain of arcsin is [−1, 1]</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cosine on [0, π]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccos(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires restriction; domain of arccos is [−1, 1]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent on (−π⁄2, π⁄2)</td>
//       <td style="padding: 12px 15px; color: #34495e;">arctan(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">requires restriction; domain of arctan is ℝ</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj14 — summary capstone: how each feature of f maps to f⁻¹
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Feature of f</th>
//       <th style="${tableHeaders.summary}">Corresponding feature of f⁻¹</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Point (a, b) on the graph</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Point (b, a) on the graph</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain D</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Range D</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range R</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Domain R</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept (0, c)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-intercept (c, 0)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercept (c, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-intercept (0, c)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal asymptote y = L</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Vertical asymptote x = L</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical asymptote x = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Horizontal asymptote y = a</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Increasing (direction preserved)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decreasing</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Decreasing (direction preserved)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fixed point: f(a) = a (point on y = x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Same fixed point: f⁻¹(a) = a</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Composition f ∘ f⁻¹</td>
//       <td style="padding: 12px 15px; color: #34495e;">the identity: f(f⁻¹(x)) = x — and likewise f⁻¹(f(x)) = x</td>
//     </tr>
//   </tbody>
// </table>
// `
// const obj11OriginalTable = `
// <table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
//   <thead>
//     <tr style="background: #f5f7fa;">
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">7</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">10</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">13</td></tr>
//   </tbody>
// </table>
// `

// const obj11InverseTable = `
// <table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
//   <thead>
//     <tr style="background: #f5f7fa;">
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f&#8315;&#185;(x)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">7</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">10</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">13</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td></tr>
//   </tbody>
// </table>
// `

// // const sectionsContent = {

// //   obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## Core
 
// // • [Inverse Function](!/functions/definitions#inverse_function) — reverses $f$: if $f(a) = b$ then $f^{-1}(b) = a$
// // • [One-to-One Function](!/functions/definitions#one_to_one_function) — the requirement for an inverse to exist; each output traces to exactly one input
// // • [Composition of Functions](!/functions/definitions#composition_of_functions) — verifies inverses: $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$
 
// // ## Domain–Range Swap
 
// // • [Domain](!/functions/definitions#domain) — the domain of $f$ becomes the range of $f^{-1}$
// // • [Range](!/functions/definitions#range) — the range of $f$ becomes the domain of $f^{-1}$
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },
 

// //   obj1: {
// //     title: `What is an Inverse Function`,
// //     content: `An inverse function reverses the action of the original function. If $f$ takes input $a$ and produces output $b$, then $f^{-1}$ takes input $b$ and produces output $a$.

// // $$f(a) = b \\iff f^{-1}(b) = a$$

// // The two functions undo each other. Applying $f$ then $f^{-1}$ returns to the starting point. Applying $f^{-1}$ then $f$ also returns to the starting point.

// // Consider $f(x) = 2x$, which doubles its input. The inverse $f^{-1}(x) = x/2$ halves its input. If $f(3) = 6$, then $f^{-1}(6) = 3$. Doubling then halving — or halving then doubling — restores the original value.

// // Consider $f(x) = x + 5$, which adds five. The inverse $f^{-1}(x) = x - 5$ subtracts five. Adding then subtracting five is a round trip to nowhere.

// // Not every function has an inverse. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ sends both $3$ and $-3$ to $9$. Given output $9$, there is no unique input to recover — the reversal is ambiguous. Functions without unique input-output pairings cannot be inverted.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Notation: f⁻¹(x) vs 1/f(x)`,
// //     content: `The notation $f^{-1}(x)$ denotes the inverse function of $f$. This is not the same as $\\dfrac{1}{f(x)}$, which is the reciprocal of $f(x)$.

// // Inverse function: $f^{-1}(x)$ undoes $f$. If $f(x) = 2x + 3$, then $f^{-1}(x) = \\dfrac{x - 3}{2}$.

// // Reciprocal: $\\dfrac{1}{f(x)} = \\dfrac{1}{2x + 3}$.

// // These are completely different functions with different meanings, different [graphs](!/functions/graphs), and different values.

// // The superscript $-1$ in $f^{-1}$ is not an exponent indicating a power. It is a label indicating the inverse relationship. This notation conflicts with the convention that $x^{-1} = 1/x$, which is why confusion arises.

// // When writing the reciprocal of a function, use $\\dfrac{1}{f(x)}$ or $(f(x))^{-1}$ with parentheses to clarify. Reserve $f^{-1}(x)$ exclusively for the inverse function.

// // For trigonometric functions, the same notational hazard exists. The inverse sine is $\\sin^{-1}(x)$ or $\\arcsin(x)$ — not the reciprocal $\\csc(x) = 1/\\sin(x)$.

// // The table below shows both notations side by side and what each one computes for the same example function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Inverse as Reflection over y = x`,
// //     content: `The [graph](!/functions/graphs) of $f^{-1}$ is the reflection of the graph of $f$ across the line $y = x$.

// // Every point $(a, b)$ on the graph of $f$ corresponds to a point $(b, a)$ on the graph of $f^{-1}$. The coordinates swap because input and output swap roles.

// // If $f$ passes through $(2, 5)$, then $f^{-1}$ passes through $(5, 2)$. If $f$ passes through $(-1, 3)$, then $f^{-1}$ passes through $(3, -1)$.

// // The line $y = x$ is the mirror. Points on this line satisfy $y = x$, so swapping coordinates leaves them unchanged — they are fixed points of the reflection.

// // This geometric relationship provides a visual test. Graph a function, draw the line $y = x$, and reflect the curve across that line. The result is the graph of the inverse function (if it exists).

// // The reflection also reveals features. If $f$ has a horizontal asymptote, $f^{-1}$ has a vertical asymptote at the same value. If $f$ is increasing, $f^{-1}$ is increasing. The shapes are congruent, just positioned symmetrically across $y = x$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Finding Inverse Algebraically`,
// //     content: `To find the inverse of a function algebraically, solve for the input in terms of the output.

// // Step 1: Write $y = f(x)$.

// // Step 2: Swap $x$ and $y$.

// // Step 3: Solve for $y$.

// // Step 4: Write $f^{-1}(x) = $ the result.

// // Example: Find the inverse of $f(x) = 3x - 7$.

// // Step 1: $y = 3x - 7$

// // Step 2: $x = 3y - 7$

// // Step 3: $x + 7 = 3y$, so $y = \\dfrac{x + 7}{3}$

// // Step 4: $f^{-1}(x) = \\dfrac{x + 7}{3}$

// // Example: Find the inverse of $f(x) = \\dfrac{2x + 1}{x - 3}$.

// // Step 1: $y = \\dfrac{2x + 1}{x - 3}$

// // Step 2: $x = \\dfrac{2y + 1}{y - 3}$

// // Step 3: $x(y - 3) = 2y + 1$, so $xy - 3x = 2y + 1$, thus $xy - 2y = 3x + 1$, giving $y(x - 2) = 3x + 1$, and $y = \\dfrac{3x + 1}{x - 2}$

// // Step 4: $f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Domain and Range Swap`,
// //     content: `The [domain](!/functions/domain) of $f$ becomes the [range](!/functions/range) of $f^{-1}$. The range of $f$ becomes the domain of $f^{-1}$.

// // This swap is exact and complete. Every input of $f$ is an output of $f^{-1}$, and every output of $f$ is an input of $f^{-1}$.

// // Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$.

// // The inverse is $f^{-1}(x) = x^2$, but restricted: domain $[0, \\infty)$ and range $[0, \\infty)$.

// // The full function $g(x) = x^2$ on $(-\\infty, \\infty)$ is not the inverse of $\\sqrt{x}$ — that would require negative inputs, which $\\sqrt{x}$ never produces.

// // Let $f(x) = e^x$ with domain $(-\\infty, \\infty)$ and range $(0, \\infty)$.

// // The inverse is $f^{-1}(x) = \\ln(x)$ with domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

// // Exponentials accept all real inputs and produce only positive outputs. Logarithms accept only positive inputs and produce all real outputs. The swap is symmetric.

// // When finding an inverse, always verify that the domain and range correctly swap.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Verifying Inverses via Composition`,
// //     content: `Two functions are inverses if and only if their [compositions](!/functions/composition) yield the identity function — the function that returns its input unchanged.

// // For $f$ and $f^{-1}$ to be inverses:

// // $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x \\quad \\text{for all } x \\text{ in the domain of } f^{-1}$$

// // $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x \\quad \\text{for all } x \\text{ in the domain of } f$$

// // Both conditions must hold.

// // Verify that $f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$ are inverses.

// // $$f(g(x)) = f\\left(\\frac{x + 2}{5}\\right) = 5 \\cdot \\frac{x + 2}{5} - 2 = (x + 2) - 2 = x \\checkmark$$

// // $$g(f(x)) = g(5x - 2) = \\frac{(5x - 2) + 2}{5} = \\frac{5x}{5} = x \\checkmark$$

// // Both compositions return $x$, confirming that $g = f^{-1}$.

// // If either composition fails to simplify to $x$, the functions are not inverses. This verification catches algebraic errors in finding inverses.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `The Horizontal Line Test`,
// //     content: `The horizontal line test determines whether a function has an inverse. If every horizontal line intersects the [graph](!/functions/graphs) at most once, the function is one-to-one and has an inverse. If any horizontal line intersects the graph more than once, the function is not one-to-one and has no inverse (on that domain).

// // The test works because horizontal lines represent constant outputs. If a horizontal line crosses the graph twice, two different inputs produce the same output. The inverse would need to send that output back to two different inputs simultaneously — impossible for a function.

// // The parabola $f(x) = x^2$ fails the horizontal line test. The line $y = 4$ intersects the graph at $x = 2$ and $x = -2$. Both inputs produce output $4$; the inverse cannot determine which to return.

// // The cubic $f(x) = x^3$ passes the horizontal line test. Every horizontal line intersects the graph exactly once. Each output comes from exactly one input, so the inverse is well-defined: $f^{-1}(x) = \\sqrt[3]{x}$.

// // Exponential functions pass. Logarithmic functions pass. Linear functions with nonzero slope pass. Quadratics, absolute value, and cosine (on their natural domains) fail.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `One-to-One Requirement`,
// //     content: `A function has an inverse if and only if it is [one-to-one](!/functions/properties): each output comes from exactly one input.

// // One-to-one means: if $f(a) = f(b)$, then $a = b$. Different inputs always produce different outputs.

// // This property is necessary for reversal. To recover the input from the output, the output must point to a unique input. If multiple inputs share an output, the reversal is ambiguous.

// // Algebraic test: Assume $f(a) = f(b)$ and attempt to prove $a = b$. If this always follows, the function is one-to-one.

// // For $f(x) = 3x + 7$: If $3a + 7 = 3b + 7$, then $3a = 3b$, so $a = b$. One-to-one. ✓

// // For $f(x) = x^2$: If $a^2 = b^2$, then $a = \\pm b$, which does not imply $a = b$. Not one-to-one. ✗

// // Graphical test: the horizontal line test, as described above.

// // Monotonic functions — those that only increase or only decrease — are always one-to-one. They never produce the same output twice because they never turn around.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Restricting Domain to Create Inverse`,
// //     content: `A function that is not one-to-one on its natural [domain](!/functions/domain) can be made one-to-one by restricting the domain. On the smaller domain, an inverse exists.

// // The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. But restricted to $[0, \\infty)$, it is one-to-one — the right half of the parabola passes the horizontal line test.

// // The inverse is $f^{-1}(x) = \\sqrt{x}$, defined for $x \\geq 0$.

// // Alternatively, restricting to $(-\\infty, 0]$ also makes $f(x) = x^2$ one-to-one. The inverse would be $f^{-1}(x) = -\\sqrt{x}$, the negative square root.

// // Different restrictions yield different inverses. The choice depends on context or convention. For $x^2$, the standard restriction is $[0, \\infty)$ because positive square roots are more commonly needed.

// // Trigonometric functions require restriction for their inverses. The sine function oscillates forever, failing the horizontal line test. Restricted to $[-\\pi/2, \\pi/2]$, it is one-to-one, enabling $\\arcsin$. Similar restrictions define $\\arccos$ and $\\arctan$.

// // Restriction sacrifices part of the domain to gain invertibility. The trade-off is necessary whenever the original function is not one-to-one. The table below collects the standard restrictions for the most common non-one-to-one functions along with the inverse each restriction produces.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Graphing Inverse from Original`,
// //     content: `Given the [graph](!/functions/graphs) of $f$, the graph of $f^{-1}$ is obtained by reflection across the line $y = x$.

// // Method 1: Reflect visually. Draw the line $y = x$ as a mirror. Reflect each point on the graph of $f$ across this line. The reflected curve is the graph of $f^{-1}$.

// // Method 2: Swap coordinates of key points. Identify several points on the graph of $f$: $(a_1, b_1), (a_2, b_2), \\ldots$ Plot the points $(b_1, a_1), (b_2, a_2), \\ldots$ Connect them with an appropriate curve.

// // Features transform predictably:

// // The $y$-intercept of $f$ becomes the $x$-intercept of $f^{-1}$.

// // The $x$-intercept of $f$ becomes the $y$-intercept of $f^{-1}$.

// // A horizontal asymptote of $f$ becomes a vertical asymptote of $f^{-1}$.

// // A vertical asymptote of $f$ becomes a horizontal asymptote of $f^{-1}$.

// // If $f$ is increasing, $f^{-1}$ is increasing. If $f$ is decreasing, $f^{-1}$ is decreasing.

// // The graphs of $f$ and $f^{-1}$ intersect on the line $y = x$ — at points where $f(a) = a$, called fixed points.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Inverse Function Tables`,
// //     content: `When a function is given as a table of values, the inverse function table is obtained by swapping the input and output columns.

// // Original function $f$:

// // | $x$ | $f(x)$ |
// // |-----|--------|
// // | $1$ | $4$ |
// // | $2$ | $7$ |
// // | $3$ | $10$ |
// // | $4$ | $13$ |

// // Inverse function $f^{-1}$:

// // | $x$ | $f^{-1}(x)$ |
// // |-----|-------------|
// // | $4$ | $1$ |
// // | $7$ | $2$ |
// // | $10$ | $3$ |
// // | $13$ | $4$ |

// // Each row flips: the output of $f$ becomes the input of $f^{-1}$, and the input of $f$ becomes the output of $f^{-1}$.

// // The inverse table has the same number of entries. The [domain](!/functions/domain) and [range](!/functions/range) swap exactly as described earlier.

// // If the original table has repeated outputs — the same $f(x)$ value appearing for different $x$ values — the function is not one-to-one, and no inverse table exists. The swapped table would have repeated inputs, violating the definition of a function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Common Inverse Pairs`,
// //     content: `Certain function pairs arise repeatedly as inverses.

// // Linear: $f(x) = mx + b$ and $f^{-1}(x) = \\dfrac{x - b}{m}$ (when $m \\neq 0$).

// // Quadratic/Square root: $f(x) = x^2$ on $[0, \\infty)$ and $f^{-1}(x) = \\sqrt{x}$.

// // Cubic/Cube root: $f(x) = x^3$ and $f^{-1}(x) = \\sqrt[3]{x}$.

// // Exponential/Logarithmic: $f(x) = a^x$ and $f^{-1}(x) = \\log_a(x)$. Special case: $f(x) = e^x$ and $f^{-1}(x) = \\ln(x)$.

// // Power/Root: $f(x) = x^n$ on appropriate domain and $f^{-1}(x) = x^{1/n}$.

// // Reciprocal: $f(x) = 1/x$ is its own inverse: $f^{-1}(x) = 1/x$. Taking the reciprocal twice returns the original value.

// // Trigonometric: $\\sin$ on $[-\\pi/2, \\pi/2]$ and $\\arcsin$; $\\cos$ on $[0, \\pi]$ and $\\arccos$; $\\tan$ on $(-\\pi/2, \\pi/2)$ and $\\arctan$.

// // Recognizing these pairs accelerates both finding inverses and verifying that two given functions are inverses. The table below catalogs each pair with brief notes on when restrictions apply.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `Inverses in Context`,
// //     content: `Inverse functions model real-world processes that can be reversed.

// // Temperature conversion: $F(C) = \\frac{9}{5}C + 32$ converts Celsius to Fahrenheit. The inverse $C(F) = \\frac{5}{9}(F - 32)$ converts Fahrenheit back to Celsius.

// // Encoding and decoding: An encryption function scrambles data; the decryption function (its inverse) recovers the original. Without an inverse, decryption would be impossible.

// // Unit conversion: Any reversible unit conversion involves inverse functions. Miles to kilometers and kilometers to miles; pounds to kilograms and back.

// // Solving equations: If $f(x) = b$, then $x = f^{-1}(b)$. The inverse function provides the solution directly. To solve $e^x = 10$, apply the inverse of $e^x$: $x = \\ln(10)$.

// // Financial calculations: Converting interest rate to growth factor and back. Computing principal from future value.

// // In each case, the inverse answers the reverse question. If the original function asks "given input, what is output?" the inverse asks "given output, what was the input?"`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj14: {
// //     title: `How Features Swap Under Inversion`,
// //     content: `Inverting a function swaps the roles of input and output. That single fact propagates outward: every geometric and structural feature of $f$ transforms in a predictable way for $f^{-1}$. The table below collects how each feature of $f$ maps to its counterpart in $f^{-1}$ — useful both as a checklist when sketching an inverse from the original and as a quick reference for anticipating the behavior of an inverse before computing it.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// // }

// const sectionsContent = {

//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core
 
// • [Inverse Function](!/functions/definitions#inverse_function) — reverses $f$: if $f(a) = b$ then $f^{-1}(b) = a$
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — the requirement for an inverse to exist; each output traces to exactly one input
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — verifies inverses: $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$
 
// ## Domain–Range Swap
 
// • [Domain](!/functions/definitions#domain) — the domain of $f$ becomes the range of $f^{-1}$
// • [Range](!/functions/definitions#range) — the range of $f$ becomes the domain of $f^{-1}$
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },
 

//   obj1: {
//     title: `What is an Inverse Function`,
//     content: `An inverse function reverses the action of the original function. If $f$ takes input $a$ and produces output $b$, then $f^{-1}$ takes input $b$ and produces output $a$.

// @academic[formula_callout:Inverse Function Definition
// $$f(a) = b \\iff f^{-1}(b) = a$$
// /functions/formulas#inverse_function_definition]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The two functions undo each other. Applying $f$ then $f^{-1}$ returns to the starting point. Applying $f^{-1}$ then $f$ also returns to the starting point.

// Consider $f(x) = 2x$, which doubles its input. The inverse $f^{-1}(x) = x/2$ halves its input. If $f(3) = 6$, then $f^{-1}(6) = 3$. Doubling then halving — or halving then doubling — restores the original value.

// Consider $f(x) = x + 5$, which adds five. The inverse $f^{-1}(x) = x - 5$ subtracts five. Adding then subtracting five is a round trip to nowhere.

// Not every function has an inverse. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ sends both $3$ and $-3$ to $9$. Given output $9$, there is no unique input to recover — the reversal is ambiguous. Functions without unique input-output pairings cannot be inverted.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Inverse Function Notation`,
//     lead: `The general home of the $-1$ superscript's double life: the label that undoes, the spellings that keep the reciprocal safe, and the operators that name a function's two sets. Both conventions are catalogued among the [function symbols](!/math-symbols/functions), and the table below computes them side by side for one example function.`,
//     inherited: `$f(x)$ and substitution come from [function notation](!/functions/basics#5); the interval marks of the swapped sets from [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
//     entries: [
//       {
//         id: 'f-inverse',
//         tex: `$f^{-1}(x)$`,
//         read: `f inverse of x`,
//         means: `A label wearing an exponent's clothes: the $-1$ marks the undo-function — $f^{-1}(f(x)) = x$ — and raises nothing to any power. Fourth member of the corner census: reciprocals on [numbers](!/algebra/powers/negative-exponents#notation), inversion on [complex numbers](!/complex-numbers/multiplicative-inverse#notation) and [matrices](!/linear-algebra/matrix/inverse#notation).`,
//         cases: `Finding it runs on a letter swap — Step 2 of **Finding Inverse Algebraically** below trades $x$ for $y$ — and the graph mirrors the swap: $(a, b)$ on $f$ becomes $(b, a)$ on $f^{-1}$, per **Inverse as Reflection over y = x** below.`,
//         confusedWith: `The reciprocal. $f^{-1}(x) \\neq \\frac{1}{f(x)}$ — different functions, different graphs, different values; the trig family carries [the same hazard](!/trigonometry/inverse-functions#6) in $\\sin^{-1}$ versus $\\csc$.`,
//       },
//       {
//         id: 'reciprocal-spellings',
//         tex: `$\\frac{1}{f(x)}$ · $(f(x))^{-1}$`,
//         read: `one over f of x`,
//         means: `The safe spellings for the reciprocal: the fraction bar says division outright, and $(f(x))^{-1}$ puts the exponent on the value — the parentheses redirect the $-1$ from function to output.`,
//         cases: `Bracket position is the entire message: $(f(x))^{-1}$ inverts a number, $f^{-1}(x)$ inverts a mapping — one glyph pair apart; the bare $f^{-1}$ stays reserved for the inverse function.`,
//         confusedWith: `Interchangeable forms. Writing $f^{-1}$ for a reciprocal "just this once" is how the collision propagates — the convention only works because the bare form is never lent out.`,
//       },
//       {
//         id: 'dom-ran',
//         tex: `$\\text{Dom}(f)$ · $\\text{Ran}(f)$`,
//         read: `the domain of f; the range of f`,
//         means: `Set-naming operators: they turn "the domain of $f$" into a symbol that fits inside a formula — the swap identity $\\text{Dom}(f^{-1}) = \\text{Ran}(f)$ of **Domain and Range Swap** below is their showcase.`,
//         cases: `Spellings vary by text — lowercase $\\operatorname{dom} f$, subscripted $D_f$; the sets themselves are then written with [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
//         confusedWith: `Function application. $\\text{Dom}(f)$ takes a function and returns a set — it is not $f$ evaluated anywhere; the parentheses here hold a function's name, not an input.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj3: {
//     title: `Inverse as Reflection over y = x`,
//     content: `The [graph](!/functions/graphs) of $f^{-1}$ is the reflection of the graph of $f$ across the line $y = x$.

// Every point $(a, b)$ on the graph of $f$ corresponds to a point $(b, a)$ on the graph of $f^{-1}$. The coordinates swap because input and output swap roles.

// If $f$ passes through $(2, 5)$, then $f^{-1}$ passes through $(5, 2)$. If $f$ passes through $(-1, 3)$, then $f^{-1}$ passes through $(3, -1)$.

// The line $y = x$ is the mirror. Points on this line satisfy $y = x$, so swapping coordinates leaves them unchanged — they are fixed points of the reflection.

// This geometric relationship provides a visual test. Graph a function, draw the line $y = x$, and reflect the curve across that line. The result is the graph of the inverse function (if it exists).

// The reflection also reveals features. If $f$ has a horizontal asymptote, $f^{-1}$ has a vertical asymptote at the same value. If $f$ is increasing, $f^{-1}$ is increasing. The shapes are congruent, just positioned symmetrically across $y = x$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Inverse Algebraically`,
//     content: `To find the inverse of a function algebraically, solve for the input in terms of the output.

// Step 1: Write $y = f(x)$.

// Step 2: Swap $x$ and $y$.

// Step 3: Solve for $y$.

// Step 4: Write $f^{-1}(x) = $ the result.

// Example: Find the inverse of $f(x) = 3x - 7$.

// Step 1: $y = 3x - 7$

// Step 2: $x = 3y - 7$

// Step 3: $x + 7 = 3y$, so $y = \\dfrac{x + 7}{3}$

// Step 4: $f^{-1}(x) = \\dfrac{x + 7}{3}$

// Example: Find the inverse of $f(x) = \\dfrac{2x + 1}{x - 3}$.

// Step 1: $y = \\dfrac{2x + 1}{x - 3}$

// Step 2: $x = \\dfrac{2y + 1}{y - 3}$

// Step 3: $x(y - 3) = 2y + 1$, so $xy - 3x = 2y + 1$, thus $xy - 2y = 3x + 1$, giving $y(x - 2) = 3x + 1$, and $y = \\dfrac{3x + 1}{x - 2}$

// Step 4: $f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain and Range Swap`,
//     content: `The [domain](!/functions/domain) of $f$ becomes the [range](!/functions/range) of $f^{-1}$. The range of $f$ becomes the domain of $f^{-1}$. Formally:

// @academic[formula_callout:Domain Range Swap of Inverse
// $$\\text{Dom}(f^{-1}) = \\text{Ran}(f) \\quad \\text{and} \\quad \\text{Ran}(f^{-1}) = \\text{Dom}(f)$$
// /functions/formulas#domain_range_swap_of_inverse]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// This swap is exact and complete. Every input of $f$ is an output of $f^{-1}$, and every output of $f$ is an input of $f^{-1}$.

// Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$.

// The inverse is $f^{-1}(x) = x^2$, but restricted: domain $[0, \\infty)$ and range $[0, \\infty)$.

// The full function $g(x) = x^2$ on $(-\\infty, \\infty)$ is not the inverse of $\\sqrt{x}$ — that would require negative inputs, which $\\sqrt{x}$ never produces.

// Let $f(x) = e^x$ with domain $(-\\infty, \\infty)$ and range $(0, \\infty)$.

// The inverse is $f^{-1}(x) = \\ln(x)$ with domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

// Exponentials accept all real inputs and produce only positive outputs. Logarithms accept only positive inputs and produce all real outputs. The swap is symmetric.

// When finding an inverse, always verify that the domain and range correctly swap.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Verifying Inverses via Composition`,
//     content: `Two functions are inverses if and only if their [compositions](!/functions/composition) yield the identity function — the function that returns its input unchanged.

// For $f$ and $f^{-1}$ to be inverses, both compositions must reduce to $x$:

// @academic[formula_callout:Inverse Composition Property
// $$f(f^{-1}(x)) = x \\quad \\text{and} \\quad f^{-1}(f(x)) = x$$
// /functions/formulas#inverse_composition_property]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The first equation holds for $x$ in the domain of $f^{-1}$; the second holds for $x$ in the domain of $f$. Both conditions must hold.

// Verify that $f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$ are inverses.

// $$f(g(x)) = f\\left(\\frac{x + 2}{5}\\right) = 5 \\cdot \\frac{x + 2}{5} - 2 = (x + 2) - 2 = x \\checkmark$$

// $$g(f(x)) = g(5x - 2) = \\frac{(5x - 2) + 2}{5} = \\frac{5x}{5} = x \\checkmark$$

// Both compositions return $x$, confirming that $g = f^{-1}$.

// If either composition fails to simplify to $x$, the functions are not inverses. This verification catches algebraic errors in finding inverses.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `The Horizontal Line Test`,
//     content: `The horizontal line test determines whether a function has an inverse. If every horizontal line intersects the [graph](!/functions/graphs) at most once, the function is one-to-one and has an inverse. If any horizontal line intersects the graph more than once, the function is not one-to-one and has no inverse (on that domain).

// The test works because horizontal lines represent constant outputs. If a horizontal line crosses the graph twice, two different inputs produce the same output. The inverse would need to send that output back to two different inputs simultaneously — impossible for a function.

// The parabola $f(x) = x^2$ fails the horizontal line test. The line $y = 4$ intersects the graph at $x = 2$ and $x = -2$. Both inputs produce output $4$; the inverse cannot determine which to return.

// The cubic $f(x) = x^3$ passes the horizontal line test. Every horizontal line intersects the graph exactly once. Each output comes from exactly one input, so the inverse is well-defined: $f^{-1}(x) = \\sqrt[3]{x}$.

// Exponential functions pass. Logarithmic functions pass. Linear functions with nonzero slope pass. Quadratics, absolute value, and cosine (on their natural domains) fail.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `One-to-One Requirement`,
//     content: `A function has an inverse if and only if it is [one-to-one](!/functions/properties): each output comes from exactly one input.

// One-to-one means: if $f(a) = f(b)$, then $a = b$. Different inputs always produce different outputs.

// This property is necessary for reversal. To recover the input from the output, the output must point to a unique input. If multiple inputs share an output, the reversal is ambiguous.

// Algebraic test: Assume $f(a) = f(b)$ and attempt to prove $a = b$. If this always follows, the function is one-to-one.

// For $f(x) = 3x + 7$: If $3a + 7 = 3b + 7$, then $3a = 3b$, so $a = b$. One-to-one. ✓

// For $f(x) = x^2$: If $a^2 = b^2$, then $a = \\pm b$, which does not imply $a = b$. Not one-to-one. ✗

// Graphical test: the horizontal line test, as described above.

// Monotonic functions — those that only increase or only decrease — are always one-to-one. They never produce the same output twice because they never turn around.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Restricting Domain to Create Inverse`,
//     content: `A function that is not one-to-one on its natural [domain](!/functions/domain) can be made one-to-one by restricting the domain. On the smaller domain, an inverse exists.

// The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. But restricted to $[0, \\infty)$, it is one-to-one — the right half of the parabola passes the horizontal line test.

// The inverse is $f^{-1}(x) = \\sqrt{x}$, defined for $x \\geq 0$.

// Alternatively, restricting to $(-\\infty, 0]$ also makes $f(x) = x^2$ one-to-one. The inverse would be $f^{-1}(x) = -\\sqrt{x}$, the negative square root.

// Different restrictions yield different inverses. The choice depends on context or convention. For $x^2$, the standard restriction is $[0, \\infty)$ because positive square roots are more commonly needed.

// Trigonometric functions require restriction for their inverses. The sine function oscillates forever, failing the horizontal line test. Restricted to $[-\\pi/2, \\pi/2]$, it is one-to-one, enabling $\\arcsin$. Similar restrictions define $\\arccos$ and $\\arctan$.

// Restriction sacrifices part of the domain to gain invertibility. The trade-off is necessary whenever the original function is not one-to-one. The table below collects the standard restrictions for the most common non-one-to-one functions along with the inverse each restriction produces.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Graphing Inverse from Original`,
//     content: `Given the [graph](!/functions/graphs) of $f$, the graph of $f^{-1}$ is obtained by reflection across the line $y = x$.

// Method 1: Reflect visually. Draw the line $y = x$ as a mirror. Reflect each point on the graph of $f$ across this line. The reflected curve is the graph of $f^{-1}$.

// Method 2: Swap coordinates of key points. Identify several points on the graph of $f$: $(a_1, b_1), (a_2, b_2), \\ldots$ Plot the points $(b_1, a_1), (b_2, a_2), \\ldots$ Connect them with an appropriate curve.

// Features transform predictably:

// The $y$-intercept of $f$ becomes the $x$-intercept of $f^{-1}$.

// The $x$-intercept of $f$ becomes the $y$-intercept of $f^{-1}$.

// A horizontal asymptote of $f$ becomes a vertical asymptote of $f^{-1}$.

// A vertical asymptote of $f$ becomes a horizontal asymptote of $f^{-1}$.

// If $f$ is increasing, $f^{-1}$ is increasing. If $f$ is decreasing, $f^{-1}$ is decreasing.

// The graphs of $f$ and $f^{-1}$ intersect on the line $y = x$ — at points where $f(a) = a$, called fixed points.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// // 

// obj11: {
//   title: `Inverse Function Tables`,
//   content: `When a function is given as a table of values, the inverse function table is obtained by swapping the input and output columns.

// Original function $f$:`,
//   contentBetween: `Inverse function $f^{-1}$:`,
//   contentAfter: `Each row flips: the output of $f$ becomes the input of $f^{-1}$, and the input of $f$ becomes the output of $f^{-1}$.

// The inverse table has the same number of entries. The [domain](!/functions/domain) and [range](!/functions/range) swap exactly as described earlier.

// If the original table has repeated outputs — the same $f(x)$ value appearing for different $x$ values — the function is not one-to-one, and no inverse table exists. The swapped table would have repeated inputs, violating the definition of a function.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//   obj12: {
//     title: `Common Inverse Pairs`,
//     content: `Certain function pairs arise repeatedly as inverses.

// Linear: $f(x) = mx + b$ and $f^{-1}(x) = \\dfrac{x - b}{m}$ (when $m \\neq 0$).

// Quadratic/Square root: $f(x) = x^2$ on $[0, \\infty)$ and $f^{-1}(x) = \\sqrt{x}$.

// Cubic/Cube root: $f(x) = x^3$ and $f^{-1}(x) = \\sqrt[3]{x}$.

// Exponential/Logarithmic: $f(x) = a^x$ and $f^{-1}(x) = \\log_a(x)$. Special case: $f(x) = e^x$ and $f^{-1}(x) = \\ln(x)$.

// Power/Root: $f(x) = x^n$ on appropriate domain and $f^{-1}(x) = x^{1/n}$.

// Reciprocal: $f(x) = 1/x$ is its own inverse: $f^{-1}(x) = 1/x$. Taking the reciprocal twice returns the original value.

// Trigonometric: $\\sin$ on $[-\\pi/2, \\pi/2]$ and $\\arcsin$; $\\cos$ on $[0, \\pi]$ and $\\arccos$; $\\tan$ on $(-\\pi/2, \\pi/2)$ and $\\arctan$.

// Recognizing these pairs accelerates both finding inverses and verifying that two given functions are inverses. The table below catalogs each pair with brief notes on when restrictions apply.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Inverses in Context`,
//     content: `Inverse functions model real-world processes that can be reversed.

// Temperature conversion: $F(C) = \\frac{9}{5}C + 32$ converts Celsius to Fahrenheit. The inverse $C(F) = \\frac{5}{9}(F - 32)$ converts Fahrenheit back to Celsius.

// Encoding and decoding: An encryption function scrambles data; the decryption function (its inverse) recovers the original. Without an inverse, decryption would be impossible.

// Unit conversion: Any reversible unit conversion involves inverse functions. Miles to kilometers and kilometers to miles; pounds to kilograms and back.

// Solving equations: If $f(x) = b$, then $x = f^{-1}(b)$. The inverse function provides the solution directly. To solve $e^x = 10$, apply the inverse of $e^x$: $x = \\ln(10)$.

// Financial calculations: Converting interest rate to growth factor and back. Computing principal from future value.

// In each case, the inverse answers the reverse question. If the original function asks "given input, what is output?" the inverse asks "given output, what was the input?"`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `How Features Swap Under Inversion`,
//     content: `Inverting a function swaps the roles of input and output. That single fact propagates outward: every geometric and structural feature of $f$ transforms in a predictable way for $f^{-1}$. The table below collects how each feature of $f$ maps to its counterpart in $f^{-1}$ — useful both as a checklist when sketching an inverse from the original and as a quick reference for anticipating the behavior of an inverse before computing it.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


//   const introContent = {
//   id: "intro",
//   title: "Undoing Functions",
//   content: `Some processes can be reversed. Encryption can be decrypted. Compression can be decompressed. A temperature converted to Fahrenheit can be converted back to Celsius. The function that performs the reversal is the inverse — it undoes what the original function did.

// Given a function $f$ that transforms input $a$ into output $b$, the inverse function $f^{-1}$ transforms $b$ back into $a$. The round trip leaves you where you started. Not every function has an inverse, but those that do reveal a symmetric relationship between input and output.`
// }



//   const faqQuestions = {
//     q1: {
//       question: "What is an inverse function?",
//       answer: "An inverse function reverses the action of the original function. If f takes input a and produces output b, then f⁻¹ takes input b and produces output a. The two functions undo each other, so applying f then f⁻¹ — or f⁻¹ then f — returns you to the starting value."
//     },
//     q2: {
//       question: "How do you find an inverse function algebraically?",
//       answer: "To find an inverse algebraically, write y = f(x), swap x and y, solve for y, then write f⁻¹(x) equal to the result. For example, for f(x) = 3x − 7, swapping gives x = 3y − 7, solving gives y = (x + 7)/3, so f⁻¹(x) = (x + 7)/3."
//     },
//     q3: {
//       question: "What is the horizontal line test?",
//       answer: "The horizontal line test determines whether a function has an inverse. If every horizontal line intersects the graph at most once, the function is one-to-one and has an inverse. If any horizontal line crosses the graph more than once, the function is not one-to-one and no inverse exists on that domain."
//     },
//     q4: {
//       question: "How do domain and range change for an inverse function?",
//       answer: "The domain of f becomes the range of f⁻¹, and the range of f becomes the domain of f⁻¹. This swap is exact and complete — every input of f is an output of f⁻¹, and every output of f is an input of f⁻¹."
//     },
//     q5: {
//       question: "How do you verify that two functions are inverses of each other?",
//       answer: "Two functions are inverses if and only if both compositions yield the identity: f(f⁻¹(x)) = x and f⁻¹(f(x)) = x. Both conditions must hold. If either composition fails to simplify to x, the functions are not inverses."
//     },
//   }

//   const seoData = {
//     title: "Inverse Functions | Learn Math Class",
//     description: "Learn inverse functions: how to find, graph, and verify them using algebraic steps, the horizontal line test, and domain-range swaps with clear examples.",
//     keywords: keyWords.join(", "),
//     url: "/functions/inverse",
//     name: "Inverse Functions",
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
//         "What an inverse function is and how it reverses the original function",
//         "The difference between f⁻¹(x) inverse notation and 1/f(x) reciprocal notation",
//         "How to find an inverse function algebraically by swapping and solving",
//         "How to apply the horizontal line test to determine if an inverse exists",
//         "How domain and range swap when finding an inverse function",
//         "How to verify inverse functions using composition",
//         "Common inverse pairs and how features swap under inversion",
//       ],
//       "keywords": seoData.keywords,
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
//       "mainEntity": Object.values(faqQuestions).map(({ question, answer }) => ({
//         "@type": "Question",
//         "name": question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": answer
//         }
//       }))
//     },
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj2Table,
//          obj9Table,
//          obj12Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//          obj11InverseTable,
//          obj11OriginalTable,
//           seoData: {
//         title: "Inverse Functions | Learn Math Class",
//         description: "Learn inverse functions: how to find, graph, and verify them using algebraic steps, the horizontal line test, and domain-range swaps with clear examples.",
//         keywords: keyWords.join(", "),
//         url: "/functions/inverse",
//          name: "Inverse Functions"
//       },
//        }
//     }
//    }

// export default function InversePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj9Table,
//   obj12Table,
//   summaryTable,
//   faqQuestions,
//   schemas,
//    obj11InverseTable,
//          obj11OriginalTable,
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
//           <div
//             key={'obj9-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj9Table }}
//           />,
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
//     // {
//     //     id:'11',
//     //     title:sectionsContent.obj11.title,
//     //     link:sectionsContent.obj11.link,
//     //     content:[
//     //       sectionsContent.obj11.content,
//     //     ]
//     // },


//     {
//     id:'11',
//     title:sectionsContent.obj11.title,
//     link:sectionsContent.obj11.link,
//     content:[
//       sectionsContent.obj11.content,
//       <div key={'obj11-orig-table'} style={tableWrapStyle}
//            dangerouslySetInnerHTML={{ __html: obj11OriginalTable }} />,
//       sectionsContent.obj11.contentBetween,
//       <div key={'obj11-inv-table'} style={tableWrapStyle}
//            dangerouslySetInnerHTML={{ __html: obj11InverseTable }} />,
//       sectionsContent.obj11.contentAfter,
//     ]
// },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
//           <div
//             key={'obj12-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj12Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse Functions</h1>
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
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import functionInverseDiagrams from '@/app/components/functions/inverse/functionInverseDiagrams'
import renderSetElementsV2 from '@/app/utils/illustrations/set-theory/relationships/setElements.v2'
import renderInverseMirror from '@/app/utils/illustrations/functions/inverse/inverseMirror'
import renderCompositionSteps from '@/app/utils/illustrations/functions/composition/compositionSteps'
import renderLineTestV2 from '@/app/utils/illustrations/functions/graphs/lineTest.v2'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import ConceptCompare from '@/app/components/infographics/ConceptCompare/ConceptCompare'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "An inverse function undoes the original. The page shows how to find an inverse algebraically, verify it by composition, see it as a reflection over y = x, use the horizontal line test and the one-to-one requirement, restrict a domain to create an inverse, and swap domain and range.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="35" x2="72" y2="35" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="62" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="14" y1="61" x2="66" y2="9" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,2" stroke-linecap="round"/><path d="M8.0 33.1 L8.6 33.0 L9.2 33.0 L9.8 32.9 L10.4 32.8 L11.0 32.7 L11.6 32.7 L12.3 32.6 L12.9 32.5 L13.5 32.4 L14.1 32.3 L14.7 32.3 L15.3 32.2 L15.9 32.1 L16.5 32.0 L17.1 31.9 L17.7 31.8 L18.3 31.7 L18.9 31.5 L19.6 31.4 L20.2 31.3 L20.8 31.2 L21.4 31.1 L22.0 30.9 L22.6 30.8 L23.2 30.7 L23.8 30.5 L24.4 30.4 L25.0 30.2 L25.6 30.0 L26.2 29.9 L26.8 29.7 L27.5 29.5 L28.1 29.3 L28.7 29.2 L29.3 29.0 L29.9 28.8 L30.5 28.5 L31.1 28.3 L31.7 28.1 L32.3 27.9 L32.9 27.6 L33.5 27.4 L34.1 27.1 L34.8 26.9 L35.4 26.6 L36.0 26.3 L36.6 26.0 L37.2 25.7 L37.8 25.4 L38.4 25.1 L39.0 24.8 L39.6 24.4 L40.2 24.1 L40.8 23.7 L41.4 23.3 L42.0 22.9 L42.7 22.5 L43.3 22.1 L43.9 21.7 L44.5 21.2 L45.1 20.8 L45.7 20.3 L46.3 19.8 L46.9 19.3 L47.5 18.8 L48.1 18.2 L48.7 17.7 L49.3 17.1 L50.0 16.5 L50.6 15.9 L51.2 15.2 L51.8 14.6 L52.4 13.9 L53.0 13.2 L53.6 12.4 L54.2 11.7 L54.8 10.9 L55.4 10.1 L56.0 9.3 L56.6 8.4" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M41.2 66.0 L41.5 66.0 L41.9 64.4 L42.3 61.5 L42.7 59.1 L43.1 57.0 L43.5 55.2 L43.9 53.6 L44.3 52.1 L44.7 50.7 L45.1 49.5 L45.5 48.3 L45.8 47.2 L46.2 46.2 L46.6 45.3 L47.0 44.4 L47.4 43.5 L47.8 42.7 L48.2 42.0 L48.6 41.2 L49.0 40.5 L49.4 39.9 L49.7 39.2 L50.1 38.6 L50.5 38.0 L50.9 37.5 L51.3 36.9 L51.7 36.4 L52.1 35.9 L52.5 35.4 L52.9 34.9 L53.3 34.4 L53.7 34.0 L54.0 33.6 L54.4 33.1 L54.8 32.7 L55.2 32.3 L55.6 31.9 L56.0 31.5 L56.4 31.2 L56.8 30.8 L57.2 30.4 L57.6 30.1 L57.9 29.7 L58.3 29.4 L58.7 29.1 L59.1 28.8 L59.5 28.4 L59.9 28.1 L60.3 27.8 L60.7 27.5 L61.1 27.2 L61.5 26.9 L61.8 26.7 L62.2 26.4 L62.6 26.1 L63.0 25.9 L63.4 25.6 L63.8 25.3 L64.2 25.1 L64.6 24.8 L65.0 24.6 L65.4 24.3 L65.8 24.1 L66.1 23.9 L66.5 23.6 L66.9 23.4 L67.3 23.2 L67.7 23.0 L68.1 22.8 L68.5 22.5 L68.9 22.3 L69.3 22.1 L69.7 21.9 L70.0 21.7 L70.4 21.5 L70.8 21.3 L71.2 21.1 L71.6 20.9 L72.0 20.7" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="46" y="18" font-family="Georgia,serif" font-size="8" fill="#185FA5" text-anchor="middle" font-style="italic">f</text><text x="68" y="30" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">f&#8315;&#185;</text><text x="18" y="56" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">y = x</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">mirror in y = x</text></svg>`,
}

// ConceptCompare 2026-11-15: replaces the table summaryTable ("How Features Swap Under Inversion"); rows taken from the table's own cells.
const compareTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }
const featuresUnderInversion = {
  concepts: [
    { id: 'f', name: 'The function', symbol: '$f$', values: {
      point: '$(a, b)$',
      domain: '$D$',
      range: '$R$',
      yint: '$y$-intercept $(0, c)$',
      xint: '$x$-intercept $(c, 0)$',
      hasym: 'horizontal, $y = L$',
      vasym: 'vertical, $x = a$',
      inc: 'increasing',
      dec: 'decreasing',
      fixed: '$f(a) = a$, a point on $y = x$',
    } },
    { id: 'inv', name: 'Its inverse', symbol: '$f^{-1}$', values: {
      point: '$(b, a)$',
      domain: '$R$',
      range: '$D$',
      yint: '$x$-intercept $(c, 0)$',
      xint: '$y$-intercept $(0, c)$',
      hasym: 'vertical, $x = L$',
      vasym: 'horizontal, $y = a$',
      inc: 'increasing (direction preserved)',
      dec: 'decreasing (direction preserved)',
      fixed: 'the same fixed point, $f^{-1}(a) = a$',
    } },
  ],
  aspects: [
    { id: 'point', label: 'Point on the graph' },
    { id: 'domain', label: 'Domain' },
    { id: 'range', label: 'Range' },
    { id: 'yint', label: 'Intercept' },
    { id: 'xint', label: 'Intercept' },
    { id: 'hasym', label: 'Asymptote' },
    { id: 'vasym', label: 'Asymptote' },
    { id: 'inc', label: 'Increasing' },
    { id: 'dec', label: 'Decreasing' },
    { id: 'fixed', label: 'Fixed point' },
  ],
  together: { label: 'Composition', text: '$f \\circ f^{-1}$ is the identity: $f(f^{-1}(x)) = x$, and likewise $f^{-1}(f(x)) = x$.' },
}

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Common Inverse Pairs"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function f","features":[{"id":"c1","name":"Inverse f⁻¹","type":"text"},{"id":"c2","name":"Notes","type":"text"}],"items":[{"id":"r1","name":"Linear: f(x) = mx + b","values":{"c1":"(x − b) ⁄ m","c2":"requires m ≠ 0"}},{"id":"r2","name":"Quadratic: x² on [0, ∞)","values":{"c1":"√x","c2":"requires domain restriction"}},{"id":"r3","name":"Cubic: x³","values":{"c1":"∛x","c2":"no restriction needed — already one-to-one"}},{"id":"r4","name":"Power: xⁿ on appropriate domain","values":{"c1":"x^(1⁄n)","c2":"even n requires restriction; odd n does not"}},{"id":"r5","name":"Exponential: aˣ (a > 0, a ≠ 1)","values":{"c1":"logₐ(x)","c2":"special case: eˣ ↔ ln(x)"}},{"id":"r6","name":"Reciprocal: 1 ⁄ x","values":{"c1":"1 ⁄ x","c2":"self-inverse — applying twice returns the input"}},{"id":"r7","name":"Sine on [−π⁄2, π⁄2]","values":{"c1":"arcsin(x)","c2":"requires restriction; domain of arcsin is [−1, 1]"}},{"id":"r8","name":"Cosine on [0, π]","values":{"c1":"arccos(x)","c2":"requires restriction; domain of arccos is [−1, 1]"}},{"id":"r9","name":"Tangent on (−π⁄2, π⁄2)","values":{"c1":"arctan(x)","c2":"requires restriction; domain of arctan is ℝ"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Restricting Domain to Create Inverse"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Original function","features":[{"id":"c1","name":"Why it fails on its natural domain","type":"text"},{"id":"c2","name":"Standard restriction","type":"text"},{"id":"c3","name":"Resulting inverse","type":"text"}],"items":[{"id":"r1","name":"f(x) = x²","values":{"c1":"both x and −x give the same output","c2":"[0, ∞)","c3":"f⁻¹(x) = √x"}},{"id":"r2","name":"f(x) = x² (alternative)","values":{"c1":"same reason — different valid choice","c2":"(−∞, 0]","c3":"f⁻¹(x) = −√x"}},{"id":"r3","name":"f(x) = sin(x)","values":{"c1":"oscillates — every value repeats infinitely often","c2":"[−π⁄2, π⁄2]","c3":"f⁻¹(x) = arcsin(x)"}},{"id":"r4","name":"f(x) = cos(x)","values":{"c1":"oscillates","c2":"[0, π]","c3":"f⁻¹(x) = arccos(x)"}},{"id":"r5","name":"f(x) = tan(x)","values":{"c1":"oscillates between asymptotes","c2":"(−π⁄2, π⁄2)","c3":"f⁻¹(x) = arctan(x)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Inverse Function Notation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Notation","features":[{"id":"c1","name":"What it represents","type":"text"},{"id":"c2","name":"For f(x) = 2x + 3","type":"text"}],"items":[{"id":"r1","name":"f⁻¹(x)","values":{"c1":"the inverse function — undoes f","c2":"(x − 3) ⁄ 2"}},{"id":"r2","name":"1 ⁄ f(x), or (f(x))⁻¹","values":{"c1":"the reciprocal — multiplicative inverse of the output value","c2":"1 ⁄ (2x + 3)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the inverse of a function", href: "/functions/methods/find-inverse", desc: "Check that the function is one-to-one, write $y = f(x)$, swap $x$ and $y$, and solve for $y$.", level: "composite", here: "#4" },
      { skill: "Verify that two functions are inverses", href: "/functions/methods/verify-inverse", desc: "Compose them in both orders; they are inverses exactly when both compositions simplify to $x$.", level: "composite", here: "#6" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Compose two functions", href: "/functions/methods/compose-functions", desc: "Feed the inner function into the outer one: substitute the whole formula, simplify, then check the domain.", level: "composite" },
    ] },
    { title: "Derivative techniques", items: [
      { skill: "Differentiate an inverse function", href: "/calculus/derivatives/techniques/inverse-functions", desc: "Get $(f^{-1})'$ from $f'$ without finding $f^{-1}$ explicitly.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/functions/inverse')

  const keyWords=[
    'inverse functions',
    'finding inverse functions',
    'f inverse notation',
    'inverse function graph',
    'horizontal line test',
    'one-to-one functions',
    'verifying inverse functions',
    'domain range swap',
    'reflection over y equals x',
    'inverse function examples',
    'restricting domain',
    'composition of inverse functions',
    'inverse function algebraically',
    'common inverse function pairs',
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — comparison: inverse function vs reciprocal
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Notation</th>
      <th style="${tableHeaders.comparison}">What it represents</th>
      <th style="${tableHeaders.comparison}">For f(x) = 2x + 3</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f⁻¹(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the inverse function — undoes f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − 3) ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ f(x), or (f(x))⁻¹</td>
      <td style="padding: 12px 15px; color: #34495e;">the reciprocal — multiplicative inverse of the output value</td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ (2x + 3)</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: restrictions for common non-one-to-one functions
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Original function</th>
      <th style="${tableHeaders.aggregation}">Why it fails on its natural domain</th>
      <th style="${tableHeaders.aggregation}">Standard restriction</th>
      <th style="${tableHeaders.aggregation}">Resulting inverse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = x²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both x and −x give the same output</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = √x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = x² (alternative)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same reason — different valid choice</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, 0]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = −√x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = sin(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">oscillates — every value repeats infinitely often</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π⁄2, π⁄2]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = arcsin(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f(x) = cos(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">oscillates</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f⁻¹(x) = arccos(x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">f(x) = tan(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">oscillates between asymptotes</td>
      <td style="padding: 12px 15px; color: #34495e;">(−π⁄2, π⁄2)</td>
      <td style="padding: 12px 15px; color: #34495e;">f⁻¹(x) = arctan(x)</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation (reference): common inverse pairs
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function f</th>
      <th style="${tableHeaders.aggregation}">Inverse f⁻¹</th>
      <th style="${tableHeaders.aggregation}">Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear: f(x) = mx + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − b) ⁄ m</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires m ≠ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic: x² on [0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires domain restriction</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic: x³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no restriction needed — already one-to-one</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power: xⁿ on appropriate domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x^(1⁄n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even n requires restriction; odd n does not</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential: aˣ (a &gt; 0, a ≠ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">special case: eˣ ↔ ln(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal: 1 ⁄ x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">self-inverse — applying twice returns the input</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine on [−π⁄2, π⁄2]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires restriction; domain of arcsin is [−1, 1]</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cosine on [0, π]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccos(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires restriction; domain of arccos is [−1, 1]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent on (−π⁄2, π⁄2)</td>
      <td style="padding: 12px 15px; color: #34495e;">arctan(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">requires restriction; domain of arctan is ℝ</td>
    </tr>
  </tbody>
</table>
`

  // obj14 — summary capstone: how each feature of f maps to f⁻¹
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Feature of f</th>
      <th style="${tableHeaders.summary}">Corresponding feature of f⁻¹</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Point (a, b) on the graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Point (b, a) on the graph</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain D</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Range D</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range R</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Domain R</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept (0, c)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-intercept (c, 0)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercept (c, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-intercept (0, c)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal asymptote y = L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Vertical asymptote x = L</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical asymptote x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Horizontal asymptote y = a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Increasing (direction preserved)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Decreasing (direction preserved)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fixed point: f(a) = a (point on y = x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Same fixed point: f⁻¹(a) = a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Composition f ∘ f⁻¹</td>
      <td style="padding: 12px 15px; color: #34495e;">the identity: f(f⁻¹(x)) = x — and likewise f⁻¹(f(x)) = x</td>
    </tr>
  </tbody>
</table>
`
const obj11OriginalTable = `
<table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
  <thead>
    <tr style="background: #f5f7fa;">
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">7</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">10</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">13</td></tr>
  </tbody>
</table>
`

const obj11InverseTable = `
<table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
  <thead>
    <tr style="background: #f5f7fa;">
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f&#8315;&#185;(x)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">7</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">10</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">13</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td></tr>
  </tbody>
</table>
`

// const sectionsContent = {

//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core
 
// • [Inverse Function](!/functions/definitions#inverse_function) — reverses $f$: if $f(a) = b$ then $f^{-1}(b) = a$
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — the requirement for an inverse to exist; each output traces to exactly one input
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — verifies inverses: $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$
 
// ## Domain–Range Swap
 
// • [Domain](!/functions/definitions#domain) — the domain of $f$ becomes the range of $f^{-1}$
// • [Range](!/functions/definitions#range) — the range of $f$ becomes the domain of $f^{-1}$
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },
 

//   obj1: {
//     title: `What is an Inverse Function`,
//     content: `An inverse function reverses the action of the original function. If $f$ takes input $a$ and produces output $b$, then $f^{-1}$ takes input $b$ and produces output $a$.

// $$f(a) = b \\iff f^{-1}(b) = a$$

// The two functions undo each other. Applying $f$ then $f^{-1}$ returns to the starting point. Applying $f^{-1}$ then $f$ also returns to the starting point.

// Consider $f(x) = 2x$, which doubles its input. The inverse $f^{-1}(x) = x/2$ halves its input. If $f(3) = 6$, then $f^{-1}(6) = 3$. Doubling then halving — or halving then doubling — restores the original value.

// Consider $f(x) = x + 5$, which adds five. The inverse $f^{-1}(x) = x - 5$ subtracts five. Adding then subtracting five is a round trip to nowhere.

// Not every function has an inverse. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ sends both $3$ and $-3$ to $9$. Given output $9$, there is no unique input to recover — the reversal is ambiguous. Functions without unique input-output pairings cannot be inverted.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Notation: f⁻¹(x) vs 1/f(x)`,
//     content: `The notation $f^{-1}(x)$ denotes the inverse function of $f$. This is not the same as $\\dfrac{1}{f(x)}$, which is the reciprocal of $f(x)$.

// Inverse function: $f^{-1}(x)$ undoes $f$. If $f(x) = 2x + 3$, then $f^{-1}(x) = \\dfrac{x - 3}{2}$.

// Reciprocal: $\\dfrac{1}{f(x)} = \\dfrac{1}{2x + 3}$.

// These are completely different functions with different meanings, different [graphs](!/functions/graphs), and different values.

// The superscript $-1$ in $f^{-1}$ is not an exponent indicating a power. It is a label indicating the inverse relationship. This notation conflicts with the convention that $x^{-1} = 1/x$, which is why confusion arises.

// When writing the reciprocal of a function, use $\\dfrac{1}{f(x)}$ or $(f(x))^{-1}$ with parentheses to clarify. Reserve $f^{-1}(x)$ exclusively for the inverse function.

// For trigonometric functions, the same notational hazard exists. The inverse sine is $\\sin^{-1}(x)$ or $\\arcsin(x)$ — not the reciprocal $\\csc(x) = 1/\\sin(x)$.

// The table below shows both notations side by side and what each one computes for the same example function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Inverse as Reflection over y = x`,
//     content: `The [graph](!/functions/graphs) of $f^{-1}$ is the reflection of the graph of $f$ across the line $y = x$.

// Every point $(a, b)$ on the graph of $f$ corresponds to a point $(b, a)$ on the graph of $f^{-1}$. The coordinates swap because input and output swap roles.

// If $f$ passes through $(2, 5)$, then $f^{-1}$ passes through $(5, 2)$. If $f$ passes through $(-1, 3)$, then $f^{-1}$ passes through $(3, -1)$.

// The line $y = x$ is the mirror. Points on this line satisfy $y = x$, so swapping coordinates leaves them unchanged — they are fixed points of the reflection.

// This geometric relationship provides a visual test. Graph a function, draw the line $y = x$, and reflect the curve across that line. The result is the graph of the inverse function (if it exists).

// The reflection also reveals features. If $f$ has a horizontal asymptote, $f^{-1}$ has a vertical asymptote at the same value. If $f$ is increasing, $f^{-1}$ is increasing. The shapes are congruent, just positioned symmetrically across $y = x$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Inverse Algebraically`,
//     content: `To find the inverse of a function algebraically, solve for the input in terms of the output.

// Step 1: Write $y = f(x)$.

// Step 2: Swap $x$ and $y$.

// Step 3: Solve for $y$.

// Step 4: Write $f^{-1}(x) = $ the result.

// Example: Find the inverse of $f(x) = 3x - 7$.

// Step 1: $y = 3x - 7$

// Step 2: $x = 3y - 7$

// Step 3: $x + 7 = 3y$, so $y = \\dfrac{x + 7}{3}$

// Step 4: $f^{-1}(x) = \\dfrac{x + 7}{3}$

// Example: Find the inverse of $f(x) = \\dfrac{2x + 1}{x - 3}$.

// Step 1: $y = \\dfrac{2x + 1}{x - 3}$

// Step 2: $x = \\dfrac{2y + 1}{y - 3}$

// Step 3: $x(y - 3) = 2y + 1$, so $xy - 3x = 2y + 1$, thus $xy - 2y = 3x + 1$, giving $y(x - 2) = 3x + 1$, and $y = \\dfrac{3x + 1}{x - 2}$

// Step 4: $f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain and Range Swap`,
//     content: `The [domain](!/functions/domain) of $f$ becomes the [range](!/functions/range) of $f^{-1}$. The range of $f$ becomes the domain of $f^{-1}$.

// This swap is exact and complete. Every input of $f$ is an output of $f^{-1}$, and every output of $f$ is an input of $f^{-1}$.

// Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$.

// The inverse is $f^{-1}(x) = x^2$, but restricted: domain $[0, \\infty)$ and range $[0, \\infty)$.

// The full function $g(x) = x^2$ on $(-\\infty, \\infty)$ is not the inverse of $\\sqrt{x}$ — that would require negative inputs, which $\\sqrt{x}$ never produces.

// Let $f(x) = e^x$ with domain $(-\\infty, \\infty)$ and range $(0, \\infty)$.

// The inverse is $f^{-1}(x) = \\ln(x)$ with domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

// Exponentials accept all real inputs and produce only positive outputs. Logarithms accept only positive inputs and produce all real outputs. The swap is symmetric.

// When finding an inverse, always verify that the domain and range correctly swap.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Verifying Inverses via Composition`,
//     content: `Two functions are inverses if and only if their [compositions](!/functions/composition) yield the identity function — the function that returns its input unchanged.

// For $f$ and $f^{-1}$ to be inverses:

// $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x \\quad \\text{for all } x \\text{ in the domain of } f^{-1}$$

// $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x \\quad \\text{for all } x \\text{ in the domain of } f$$

// Both conditions must hold.

// Verify that $f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$ are inverses.

// $$f(g(x)) = f\\left(\\frac{x + 2}{5}\\right) = 5 \\cdot \\frac{x + 2}{5} - 2 = (x + 2) - 2 = x \\checkmark$$

// $$g(f(x)) = g(5x - 2) = \\frac{(5x - 2) + 2}{5} = \\frac{5x}{5} = x \\checkmark$$

// Both compositions return $x$, confirming that $g = f^{-1}$.

// If either composition fails to simplify to $x$, the functions are not inverses. This verification catches algebraic errors in finding inverses.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `The Horizontal Line Test`,
//     content: `The horizontal line test determines whether a function has an inverse. If every horizontal line intersects the [graph](!/functions/graphs) at most once, the function is one-to-one and has an inverse. If any horizontal line intersects the graph more than once, the function is not one-to-one and has no inverse (on that domain).

// The test works because horizontal lines represent constant outputs. If a horizontal line crosses the graph twice, two different inputs produce the same output. The inverse would need to send that output back to two different inputs simultaneously — impossible for a function.

// The parabola $f(x) = x^2$ fails the horizontal line test. The line $y = 4$ intersects the graph at $x = 2$ and $x = -2$. Both inputs produce output $4$; the inverse cannot determine which to return.

// The cubic $f(x) = x^3$ passes the horizontal line test. Every horizontal line intersects the graph exactly once. Each output comes from exactly one input, so the inverse is well-defined: $f^{-1}(x) = \\sqrt[3]{x}$.

// Exponential functions pass. Logarithmic functions pass. Linear functions with nonzero slope pass. Quadratics, absolute value, and cosine (on their natural domains) fail.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `One-to-One Requirement`,
//     content: `A function has an inverse if and only if it is [one-to-one](!/functions/properties): each output comes from exactly one input.

// One-to-one means: if $f(a) = f(b)$, then $a = b$. Different inputs always produce different outputs.

// This property is necessary for reversal. To recover the input from the output, the output must point to a unique input. If multiple inputs share an output, the reversal is ambiguous.

// Algebraic test: Assume $f(a) = f(b)$ and attempt to prove $a = b$. If this always follows, the function is one-to-one.

// For $f(x) = 3x + 7$: If $3a + 7 = 3b + 7$, then $3a = 3b$, so $a = b$. One-to-one. ✓

// For $f(x) = x^2$: If $a^2 = b^2$, then $a = \\pm b$, which does not imply $a = b$. Not one-to-one. ✗

// Graphical test: the horizontal line test, as described above.

// Monotonic functions — those that only increase or only decrease — are always one-to-one. They never produce the same output twice because they never turn around.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Restricting Domain to Create Inverse`,
//     content: `A function that is not one-to-one on its natural [domain](!/functions/domain) can be made one-to-one by restricting the domain. On the smaller domain, an inverse exists.

// The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. But restricted to $[0, \\infty)$, it is one-to-one — the right half of the parabola passes the horizontal line test.

// The inverse is $f^{-1}(x) = \\sqrt{x}$, defined for $x \\geq 0$.

// Alternatively, restricting to $(-\\infty, 0]$ also makes $f(x) = x^2$ one-to-one. The inverse would be $f^{-1}(x) = -\\sqrt{x}$, the negative square root.

// Different restrictions yield different inverses. The choice depends on context or convention. For $x^2$, the standard restriction is $[0, \\infty)$ because positive square roots are more commonly needed.

// Trigonometric functions require restriction for their inverses. The sine function oscillates forever, failing the horizontal line test. Restricted to $[-\\pi/2, \\pi/2]$, it is one-to-one, enabling $\\arcsin$. Similar restrictions define $\\arccos$ and $\\arctan$.

// Restriction sacrifices part of the domain to gain invertibility. The trade-off is necessary whenever the original function is not one-to-one. The table below collects the standard restrictions for the most common non-one-to-one functions along with the inverse each restriction produces.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Graphing Inverse from Original`,
//     content: `Given the [graph](!/functions/graphs) of $f$, the graph of $f^{-1}$ is obtained by reflection across the line $y = x$.

// Method 1: Reflect visually. Draw the line $y = x$ as a mirror. Reflect each point on the graph of $f$ across this line. The reflected curve is the graph of $f^{-1}$.

// Method 2: Swap coordinates of key points. Identify several points on the graph of $f$: $(a_1, b_1), (a_2, b_2), \\ldots$ Plot the points $(b_1, a_1), (b_2, a_2), \\ldots$ Connect them with an appropriate curve.

// Features transform predictably:

// The $y$-intercept of $f$ becomes the $x$-intercept of $f^{-1}$.

// The $x$-intercept of $f$ becomes the $y$-intercept of $f^{-1}$.

// A horizontal asymptote of $f$ becomes a vertical asymptote of $f^{-1}$.

// A vertical asymptote of $f$ becomes a horizontal asymptote of $f^{-1}$.

// If $f$ is increasing, $f^{-1}$ is increasing. If $f$ is decreasing, $f^{-1}$ is decreasing.

// The graphs of $f$ and $f^{-1}$ intersect on the line $y = x$ — at points where $f(a) = a$, called fixed points.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Inverse Function Tables`,
//     content: `When a function is given as a table of values, the inverse function table is obtained by swapping the input and output columns.

// Original function $f$:

// | $x$ | $f(x)$ |
// |-----|--------|
// | $1$ | $4$ |
// | $2$ | $7$ |
// | $3$ | $10$ |
// | $4$ | $13$ |

// Inverse function $f^{-1}$:

// | $x$ | $f^{-1}(x)$ |
// |-----|-------------|
// | $4$ | $1$ |
// | $7$ | $2$ |
// | $10$ | $3$ |
// | $13$ | $4$ |

// Each row flips: the output of $f$ becomes the input of $f^{-1}$, and the input of $f$ becomes the output of $f^{-1}$.

// The inverse table has the same number of entries. The [domain](!/functions/domain) and [range](!/functions/range) swap exactly as described earlier.

// If the original table has repeated outputs — the same $f(x)$ value appearing for different $x$ values — the function is not one-to-one, and no inverse table exists. The swapped table would have repeated inputs, violating the definition of a function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Common Inverse Pairs`,
//     content: `Certain function pairs arise repeatedly as inverses.

// Linear: $f(x) = mx + b$ and $f^{-1}(x) = \\dfrac{x - b}{m}$ (when $m \\neq 0$).

// Quadratic/Square root: $f(x) = x^2$ on $[0, \\infty)$ and $f^{-1}(x) = \\sqrt{x}$.

// Cubic/Cube root: $f(x) = x^3$ and $f^{-1}(x) = \\sqrt[3]{x}$.

// Exponential/Logarithmic: $f(x) = a^x$ and $f^{-1}(x) = \\log_a(x)$. Special case: $f(x) = e^x$ and $f^{-1}(x) = \\ln(x)$.

// Power/Root: $f(x) = x^n$ on appropriate domain and $f^{-1}(x) = x^{1/n}$.

// Reciprocal: $f(x) = 1/x$ is its own inverse: $f^{-1}(x) = 1/x$. Taking the reciprocal twice returns the original value.

// Trigonometric: $\\sin$ on $[-\\pi/2, \\pi/2]$ and $\\arcsin$; $\\cos$ on $[0, \\pi]$ and $\\arccos$; $\\tan$ on $(-\\pi/2, \\pi/2)$ and $\\arctan$.

// Recognizing these pairs accelerates both finding inverses and verifying that two given functions are inverses. The table below catalogs each pair with brief notes on when restrictions apply.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Inverses in Context`,
//     content: `Inverse functions model real-world processes that can be reversed.

// Temperature conversion: $F(C) = \\frac{9}{5}C + 32$ converts Celsius to Fahrenheit. The inverse $C(F) = \\frac{5}{9}(F - 32)$ converts Fahrenheit back to Celsius.

// Encoding and decoding: An encryption function scrambles data; the decryption function (its inverse) recovers the original. Without an inverse, decryption would be impossible.

// Unit conversion: Any reversible unit conversion involves inverse functions. Miles to kilometers and kilometers to miles; pounds to kilograms and back.

// Solving equations: If $f(x) = b$, then $x = f^{-1}(b)$. The inverse function provides the solution directly. To solve $e^x = 10$, apply the inverse of $e^x$: $x = \\ln(10)$.

// Financial calculations: Converting interest rate to growth factor and back. Computing principal from future value.

// In each case, the inverse answers the reverse question. If the original function asks "given input, what is output?" the inverse asks "given output, what was the input?"`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `How Features Swap Under Inversion`,
//     content: `Inverting a function swaps the roles of input and output. That single fact propagates outward: every geometric and structural feature of $f$ transforms in a predictable way for $f^{-1}$. The table below collects how each feature of $f$ maps to its counterpart in $f^{-1}$ — useful both as a checklist when sketching an inverse from the original and as a quick reference for anticipating the behavior of an inverse before computing it.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// Concept introduction (section 1) — template A, definition last. Running
// instance: f(x) = 2x (the inverse-function tool's linearScale state). Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box, formulas
// link, pitfall aside (another session, uncommitted), six passages and the
// reversible demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciForwardBackTable = ciTableOpen(['input x', 'f(x) = 2x', 'read backwards: output → input']) +
  ciRow(['−1', '−2', '−2 → −1']) +
  ciRow(['0', '0', '0 → 0'], { shade: true }) +
  ciRow(['3', '6', '6 → 3']) +
  ciRow(['5', '10', '10 → 5'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

  obj0 : {
  title: `Key Terms`,
  content: `
## Core
 
• [Inverse Function](!/functions/definitions#inverse_function) — reverses $f$: if $f(a) = b$ then $f^{-1}(b) = a$
• [One-to-One Function](!/functions/definitions#one_to_one_function) — the requirement for an inverse to exist; each output traces to exactly one input
• [Composition of Functions](!/functions/definitions#composition_of_functions) — verifies inverses: $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$
 
## Domain–Range Swap
 
• [Domain](!/functions/definitions#domain) — the domain of $f$ becomes the range of $f^{-1}$
• [Range](!/functions/definitions#range) — the range of $f$ becomes the domain of $f^{-1}$
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},
 

  obj1: {
    title: `What is an Inverse Function`,
    content: `An inverse function reverses the action of the original function. If $f$ takes input $a$ and produces output $b$, then $f^{-1}$ takes input $b$ and produces output $a$.

@academic[formula_callout:Inverse Function Definition
$$f(a) = b \\iff f^{-1}(b) = a$$
/functions/formulas#inverse_function_definition]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The two functions undo each other. Applying $f$ then $f^{-1}$ returns to the starting point. Applying $f^{-1}$ then $f$ also returns to the starting point.

Consider $f(x) = 2x$, which doubles its input. The inverse $f^{-1}(x) = x/2$ halves its input. If $f(3) = 6$, then $f^{-1}(6) = 3$. Doubling then halving — or halving then doubling — restores the original value.

@academic[pitfall,aside:true,width:35%:Reading the inverse as a reciprocal
Taking $f^{-1}(x)$ for $f(x) = 2x$ to be $\\frac{1}{2x}$ gives $f^{-1}(6) = \\frac{1}{12}$, but $f\\left(\\frac{1}{12}\\right) = \\frac{1}{6}$, not $6$. The inverse undoes the doubling: $f^{-1}(x) = \\frac{x}{2}$, so $f^{-1}(6) = 3$.
[Read more](!#pitfall-reading-the-inverse-as-a-reciprocal)]@

The question behind every inverse is the same: which input did $f$ start from to reach a given output? For $f(x) = 2x$, the output $6$ came from $3$, the output $10$ from $5$, and in general each output came from half of itself. The inverse is the function that answers this question for every output at once.

Consider $f(x) = x + 5$, which adds five. The inverse $f^{-1}(x) = x - 5$ subtracts five. Adding then subtracting five is a round trip to nowhere.

Not every function has an inverse. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ sends both $3$ and $-3$ to $9$. Given output $9$, there is no unique input to recover — the reversal is ambiguous. Functions without unique input-output pairings cannot be inverted.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Inverse Function Notation`,
    lead: `The general home of the $-1$ superscript's double life: the label that undoes, the spellings that keep the reciprocal safe, and the operators that name a function's two sets. Both conventions are catalogued among the [function symbols](!/math-symbols/functions), and the table below computes them side by side for one example function.`,
    inherited: `$f(x)$ and substitution come from [function notation](!/functions/basics#5); the interval marks of the swapped sets from [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
    entries: [
      {
        id: 'f-inverse',
        tex: `$f^{-1}(x)$`,
        read: `f inverse of x`,
        means: `A label wearing an exponent's clothes: the $-1$ marks the undo-function — $f^{-1}(f(x)) = x$ — and raises nothing to any power. Fourth member of the corner census: reciprocals on [numbers](!/algebra/powers/negative-exponents#notation), inversion on [complex numbers](!/complex-numbers/multiplicative-inverse#4) and [matrices](!/linear-algebra/matrix/inverse#notation).`,
        cases: `Finding it runs on a letter swap — Step 2 of **Finding Inverse Algebraically** below trades $x$ for $y$ — and the graph mirrors the swap: $(a, b)$ on $f$ becomes $(b, a)$ on $f^{-1}$, per **Inverse as Reflection over y = x** below.`,
        confusedWith: `The reciprocal. $f^{-1}(x) \\neq \\frac{1}{f(x)}$ — different functions, different graphs, different values; the trig family carries [the same hazard](!/trigonometry/inverse-functions#6) in $\\sin^{-1}$ versus $\\csc$.`,
      },
      {
        id: 'reciprocal-spellings',
        tex: `$\\frac{1}{f(x)}$ · $(f(x))^{-1}$`,
        read: `one over f of x`,
        means: `The safe spellings for the reciprocal: the fraction bar says division outright, and $(f(x))^{-1}$ puts the exponent on the value — the parentheses redirect the $-1$ from function to output.`,
        cases: `Bracket position is the entire message: $(f(x))^{-1}$ inverts a number, $f^{-1}(x)$ inverts a mapping — one glyph pair apart; the bare $f^{-1}$ stays reserved for the inverse function.`,
        confusedWith: `Interchangeable forms. Writing $f^{-1}$ for a reciprocal "just this once" is how the collision propagates — the convention only works because the bare form is never lent out.`,
      },
      {
        id: 'dom-ran',
        tex: `$\\text{Dom}(f)$ · $\\text{Ran}(f)$`,
        read: `the domain of f; the range of f`,
        means: `Set-naming operators: they turn "the domain of $f$" into a symbol that fits inside a formula — the swap identity $\\text{Dom}(f^{-1}) = \\text{Ran}(f)$ of **Domain and Range Swap** below is their showcase.`,
        cases: `Spellings vary by text — lowercase $\\operatorname{dom} f$, subscripted $D_f$; the sets themselves are then written with [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
        confusedWith: `Function application. $\\text{Dom}(f)$ takes a function and returns a set — it is not $f$ evaluated anywhere; the parentheses here hold a function's name, not an input.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj3: {
    title: `Inverse as Reflection over y = x`,
    content: ``,
  contentAfterRule4: `

Every point $(a, b)$ on the graph of $f$ corresponds to a point $(b, a)$ on the graph of $f^{-1}$. The coordinates swap because input and output swap roles.

If $f$ passes through $(2, 5)$, then $f^{-1}$ passes through $(5, 2)$. If $f$ passes through $(-1, 3)$, then $f^{-1}$ passes through $(3, -1)$.

The line $y = x$ is the mirror. Points on this line satisfy $y = x$, so swapping coordinates leaves them unchanged — they are fixed points of the reflection.

@academic[pitfall,aside:true,width:35%:Reflecting across an axis instead of y = x
Mirroring the point $(2, 5)$ of $f$ in the $y$-axis gives $(-2, 5)$, a point of $f(-x)$, not of $f^{-1}$. The mirror is the line $y = x$, which swaps the coordinates: $f^{-1}$ passes through $(5, 2)$.
[Read more](!#pitfall-reflecting-across-an-axis-instead-of-y-x)]@

This geometric relationship provides a visual test. Graph a function, draw the line $y = x$, and reflect the curve across that line. The result is the graph of the inverse function (if it exists).

The reflection also reveals features. If $f$ has a horizontal asymptote, $f^{-1}$ has a vertical asymptote at the same value. If $f$ is increasing, $f^{-1}$ is increasing. The shapes are congruent, just positioned symmetrically across $y = x$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Finding Inverse Algebraically`,
    content: `To find the inverse of a function algebraically, solve for the input in terms of the output.

Step 1: Write $y = f(x)$.

Step 2: Swap $x$ and $y$.

Step 3: Solve for $y$.

Step 4: Write $f^{-1}(x) = $ the result.

@academic[example:Example
Find the inverse of $f(x) = 3x - 7$.

Step 1: $y = 3x - 7$

Step 2: $x = 3y - 7$

Step 3: $x + 7 = 3y$, so $y = \\dfrac{x + 7}{3}$

Step 4: $f^{-1}(x) = \\dfrac{x + 7}{3}$]@

@academic[example:Example
Find the inverse of $f(x) = \\dfrac{2x + 1}{x - 3}$.

Step 1: $y = \\dfrac{2x + 1}{x - 3}$

Step 2: $x = \\dfrac{2y + 1}{y - 3}$

Step 3: $x(y - 3) = 2y + 1$, so $xy - 3x = 2y + 1$, thus $xy - 2y = 3x + 1$, giving $y(x - 2) = 3x + 1$, and $y = \\dfrac{3x + 1}{x - 2}$

Step 4: $f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$]@

@academic[pitfall,aside:true,width:35%:Undoing the steps in the original order
Undoing "multiply by $3$, then subtract $7$" in that order gives $\\frac{x}{3} + 7$, which sends $f(1) = -4$ to $\\frac{17}{3}$ instead of back to $1$. The last step comes off first: add $7$, then divide by $3$, so $f^{-1}(x) = \\frac{x + 7}{3}$.
[Read more](!#pitfall-undoing-the-steps-in-the-original-order)]@

Step 3 carries the real work of finding an inverse. The equation from Step 2 shows every operation that $f$ applies to its input: in $x = 3y - 7$, the input $y$ is multiplied by $3$, and then $7$ is subtracted. Solving for $y$ removes these operations one at a time until $y$ stands alone. In the second example the same idea needs one extra move, collecting both $y$-terms on one side before factoring $y$ out.

@academic[punchline:To invert a function, solve for its input: undo its operations in reverse order until the input stands alone.]@

For step-by-step results on your own function, use the [inverse function calculator](https://functionsexplorer.com/calculators/inverse) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Domain and Range Swap`,
    content: `The [domain](!/functions/domain) of $f$ becomes the [range](!/functions/range) of $f^{-1}$. The range of $f$ becomes the domain of $f^{-1}$. Formally:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

This swap is exact and complete. Every input of $f$ is an output of $f^{-1}$, and every output of $f$ is an input of $f^{-1}$.

Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$.

The inverse is $f^{-1}(x) = x^2$, but restricted: domain $[0, \\infty)$ and range $[0, \\infty)$.

The full function $g(x) = x^2$ on $(-\\infty, \\infty)$ is not the inverse of $\\sqrt{x}$ — that would require negative inputs, which $\\sqrt{x}$ never produces.

Let $f(x) = e^x$ with domain $(-\\infty, \\infty)$ and range $(0, \\infty)$.

The inverse is $f^{-1}(x) = \\ln(x)$ with domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

Exponentials accept all real inputs and produce only positive outputs. Logarithms accept only positive inputs and produce all real outputs. The swap is symmetric.

When finding an inverse, always verify that the domain and range correctly swap.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Verifying Inverses via Composition`,
    content: `Two functions are inverses if and only if their [compositions](!/functions/composition) yield the identity function — the function that returns its input unchanged.

For $f$ and $f^{-1}$ to be inverses, both compositions must reduce to $x$:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The first equation holds for $x$ in the domain of $f^{-1}$; the second holds for $x$ in the domain of $f$. Both conditions must hold.

Verify that $f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$ are inverses.

@academic[formula_callout:Verifying Inverses via Composition
$$f(g(x)) = f\\left(\\frac{x + 2}{5}\\right) = 5 \\cdot \\frac{x + 2}{5} - 2 = (x + 2) - 2 = x \\checkmark$$]@

@academic[formula_callout:Verifying Inverses via Composition
$$g(f(x)) = g(5x - 2) = \\frac{(5x - 2) + 2}{5} = \\frac{5x}{5} = x \\checkmark$$]@

Both compositions return $x$, confirming that $g = f^{-1}$.

If either composition fails to simplify to $x$, the functions are not inverses. This verification catches algebraic errors in finding inverses.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `The Horizontal Line Test`,
    content: `The horizontal line test determines whether a function has an inverse.

`,
  contentAfterRule5: `

If any horizontal line intersects the graph more than once, the function is not one-to-one and has no inverse (on that domain).

@academic[pitfall,aside:true,width:35%:Using vertical lines to test for an inverse
Checking $f(x) = (x - 1)^2$ with vertical lines finds one crossing each and declares it invertible. Vertical lines only show that it is a function; the horizontal line $y = 4$ meets it at $x = -1$ and $x = 3$, so it has no inverse on all real numbers.
[Read more](!#pitfall-using-vertical-lines-to-test-for-an-inverse)]@

The test works because horizontal lines represent constant outputs. If a horizontal line crosses the graph twice, two different inputs produce the same output. The inverse would need to send that output back to two different inputs simultaneously — impossible for a function.

The parabola $f(x) = x^2$ fails the horizontal line test. The line $y = 4$ intersects the graph at $x = 2$ and $x = -2$. Both inputs produce output $4$; the inverse cannot determine which to return.

The cubic $f(x) = x^3$ passes the horizontal line test. Every horizontal line intersects the graph exactly once. Each output comes from exactly one input, so the inverse is well-defined: $f^{-1}(x) = \\sqrt[3]{x}$.

Exponential functions pass. Logarithmic functions pass. Linear functions with nonzero slope pass. Quadratics, absolute value, and cosine (on their natural domains) fail.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `One-to-One Requirement`,
    content: ``,
  contentAfterRule1: `

One-to-one means: if $f(a) = f(b)$, then $a = b$. Different inputs always produce different outputs.

This property is necessary for reversal. To recover the input from the output, the output must point to a unique input. If multiple inputs share an output, the reversal is ambiguous.

Algebraic test: Assume $f(a) = f(b)$ and attempt to prove $a = b$. If this always follows, the function is one-to-one.

For $f(x) = 3x + 7$: If $3a + 7 = 3b + 7$, then $3a = 3b$, so $a = b$. One-to-one. ✓

For $f(x) = x^2$: If $a^2 = b^2$, then $a = \\pm b$, which does not imply $a = b$. Not one-to-one. ✗

Graphical test: the horizontal line test, as described above.

Strictly monotonic functions — those that only increase or only decrease, with no flat stretches — are always one-to-one. They never produce the same output twice because they never turn around.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Restricting Domain to Create Inverse`,
    content: `@academic[fact,id:restrict-domain-for-inverse:Restricting the domain gives an inverse
$x^2$ has no inverse on $\\mathbb{R}$, yet $\\sqrt{x}$ is called its inverse. Both are right. On all of $\\mathbb{R}$, $x^2$ sends both $3$ and $-3$ to $9$. On $[0, \\infty)$ no two inputs share an output, and there the inverse is $\\sqrt{x}$.
---
builton: One-to-one function | /functions/definitions#one_to_one_function
builton: Inverse function | /functions/definitions#inverse_function
summary: On a smaller domain, a function can become one-to-one and invertible.
===
The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. But restricted to $[0, \\infty)$, it is one-to-one — the right half of the parabola passes the horizontal line test.

The inverse is $f^{-1}(x) = \\sqrt{x}$, defined for $x \\geq 0$.

Alternatively, restricting to $(-\\infty, 0]$ also makes $f(x) = x^2$ one-to-one. The inverse would be $f^{-1}(x) = -\\sqrt{x}$, the negative square root.]@

@academic[pitfall,aside:true,width:35%:Taking the positive root on the left branch
Writing $f^{-1}(x) = \\sqrt{x}$ for $f(x) = x^2$ on $(-\\infty, 0]$ gives $f^{-1}(4) = 2$, an input outside that domain. The input that $f$ sends to $4$ is $-2$, so $f^{-1}(x) = -\\sqrt{x}$.
[Read more](!#pitfall-taking-the-positive-root-on-the-left-branch)]@

Different restrictions yield different inverses. The choice depends on context or convention. For $x^2$, the standard restriction is $[0, \\infty)$ because positive square roots are more commonly needed.

Trigonometric functions require restriction for their inverses. The sine function oscillates forever, failing the horizontal line test. Restricted to $[-\\pi/2, \\pi/2]$, it is one-to-one, enabling $\\arcsin$. Similar restrictions define $\\arccos$ and $\\arctan$.

Restriction sacrifices part of the domain to gain invertibility. The trade-off is necessary whenever the original function is not one-to-one. The table below collects the standard restrictions for the most common non-one-to-one functions along with the inverse each restriction produces.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Graphing Inverse from Original`,
    content: `Given the [graph](!/functions/graphs) of $f$, the graph of $f^{-1}$ is obtained by reflection across the line $y = x$.

Method 1: Reflect visually. Draw the line $y = x$ as a mirror. Reflect each point on the graph of $f$ across this line. The reflected curve is the graph of $f^{-1}$.

Method 2: Swap coordinates of key points. Identify several points on the graph of $f$: $(a_1, b_1), (a_2, b_2), \\ldots$ Plot the points $(b_1, a_1), (b_2, a_2), \\ldots$ Connect them with an appropriate curve.

Features transform predictably:

The $y$-intercept of $f$ becomes the $x$-intercept of $f^{-1}$.

The $x$-intercept of $f$ becomes the $y$-intercept of $f^{-1}$.

A horizontal asymptote of $f$ becomes a vertical asymptote of $f^{-1}$.

A vertical asymptote of $f$ becomes a horizontal asymptote of $f^{-1}$.


If $f$ is increasing, $f^{-1}$ is increasing. If $f$ is decreasing, $f^{-1}$ is decreasing.

The graphs of $f$ and $f^{-1}$ intersect on the line $y = x$ at points where $f(a) = a$, called fixed points — though they can also intersect off that line.

Crossings on the mirror can be found without computing $f^{-1}$ at all: they are the solutions of $f(x) = x$. For $f(x) = x^3$ this gives $x^3 = x$, so the graphs of $x^3$ and $\\sqrt[3]{x}$ meet at $(-1, -1)$, $(0, 0)$ and $(1, 1)$. Whether this one equation finds every crossing depends on the shape of $f$.`,
    before: ``,
    after: ``,
    link: '',
  },

// 

obj11: {
  title: `Inverse Function Tables`,
  content: `When a function is given as a table of values, the inverse function table is obtained by swapping the input and output columns.

Original function $f$:`,
  contentBetween: `Inverse function $f^{-1}$:`,
  contentAfter: `Each row flips: the output of $f$ becomes the input of $f^{-1}$, and the input of $f$ becomes the output of $f^{-1}$.

The inverse table has the same number of entries. The [domain](!/functions/domain) and [range](!/functions/range) swap exactly as described earlier.

If the original table has repeated outputs — the same $f(x)$ value appearing for different $x$ values — the function is not one-to-one, and no inverse table exists. The swapped table would have repeated inputs, violating the definition of a function.`,
  before: ``,
  after: ``,
  link: '',
},
  obj12: {
    title: `Common Inverse Pairs`,
    content: `Certain function pairs arise repeatedly as inverses.

Linear: $f(x) = mx + b$ and $f^{-1}(x) = \\dfrac{x - b}{m}$ (when $m \\neq 0$).

Quadratic/Square root: $f(x) = x^2$ on $[0, \\infty)$ and $f^{-1}(x) = \\sqrt{x}$.

Cubic/Cube root: $f(x) = x^3$ and $f^{-1}(x) = \\sqrt[3]{x}$.

Exponential/Logarithmic: $f(x) = a^x$ and $f^{-1}(x) = \\log_a(x)$. Special case: $f(x) = e^x$ and $f^{-1}(x) = \\ln(x)$.

Power/Root: $f(x) = x^n$ on appropriate domain and $f^{-1}(x) = x^{1/n}$.

Reciprocal: $f(x) = 1/x$ is its own inverse: $f^{-1}(x) = 1/x$. Taking the reciprocal twice returns the original value.

Trigonometric: $\\sin$ on $[-\\pi/2, \\pi/2]$ and $\\arcsin$; $\\cos$ on $[0, \\pi]$ and $\\arccos$; $\\tan$ on $(-\\pi/2, \\pi/2)$ and $\\arctan$.

Recognizing these pairs accelerates both finding inverses and verifying that two given functions are inverses. The table below catalogs each pair with brief notes on when restrictions apply.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: `Inverses in Context`,
    content: `Inverse functions model real-world processes that can be reversed.

Temperature conversion: $F(C) = \\frac{9}{5}C + 32$ converts Celsius to Fahrenheit. The inverse $C(F) = \\frac{5}{9}(F - 32)$ converts Fahrenheit back to Celsius.

Encoding and decoding: An encryption function scrambles data; the decryption function (its inverse) recovers the original. Without an inverse, decryption would be impossible.


A simple example is the shift cipher, used by Julius Caesar. Each letter moves a fixed number of places along the alphabet, wrapping from Z back to A, so with a shift of $3$ the word CAT becomes FDW. Decoding is the inverse function: it moves every letter $3$ places back.

Unit conversion: Any reversible unit conversion involves inverse functions. Miles to kilometers and kilometers to miles; pounds to kilograms and back.

Solving equations: If $f(x) = b$, then $x = f^{-1}(b)$. The inverse function provides the solution directly. To solve $e^x = 10$, apply the inverse of $e^x$: $x = \\ln(10)$.

Financial calculations: Converting interest rate to growth factor and back. Computing principal from future value.

In each case, the inverse answers the reverse question. If the original function asks "given input, what is output?" the inverse asks "given output, what was the input?"`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary groups the formulas of inverse functions into two families, and the buttons above the cards show one at a time. The first holds the rules: the definition, which sends each output back to its input, the one-to-one condition an inverse needs, the swap of domain and range, and the two compositions that return the input.

The second family lists common pairs of a function and its inverse: a line, the square and the square root, the cube and the cube root, the exponential and the logarithm, and the reciprocal, which is its own inverse. Every formula carries a short note with a link to the section that explains it.`,
    before: ``,
    after: `The two compositions are the surest test of a candidate inverse, since both must give back the input. Before searching for an inverse at all, the one-to-one condition says whether one exists, and a restricted domain, as with the square, can make one exist.`,
    link: '',
  },
  obj15: {
    title: `Common Pitfalls`,
    content: `Six mistakes come up again and again when finding and using inverse functions. Five are marked where they happen in the sections above; forgetting to restrict the inverse's domain is the one that **Domain and Range Swap** already points out. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks the link between $f$ and $f^{-1}$: the inverse sends each output back to its input. It is not the reciprocal, its graph is the mirror image of $f$ in the line $y = x$, it undoes the steps of $f$ in reverse order, its domain is the range of $f$, it exists only when every horizontal line meets the graph at most once, and on the branch $(-\\infty, 0]$ it takes the negative root. Applying $f$ to the answer, or composing the two functions, catches each slip.`,
    link: '',
  },

  obj14: {
    title: `How Features Swap Under Inversion`,
    content: `Inverting a function swaps the roles of input and output. That single fact propagates outward: every geometric and structural feature of $f$ transforms in a predictable way for $f^{-1}$. The table below collects how each feature of $f$ maps to its counterpart in $f^{-1}$ — useful both as a checklist when sketching an inverse from the original and as a quick reference for anticipating the behavior of an inverse before computing it.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Inverse Functions FAQ`,
  },
}


  const introContent = {
  id: "intro",
  title: "Undoing Functions",
  content: `Some processes can be reversed. Encryption can be decrypted. Compression can be decompressed. A temperature converted to Fahrenheit can be converted back to Celsius. The function that performs the reversal is the inverse — it undoes what the original function did.

Given a function $f$ that transforms input $a$ into output $b$, the inverse function $f^{-1}$ transforms $b$ back into $a$. The round trip leaves you where you started. Not every function has an inverse, but those that do reveal a symmetric relationship between input and output.`
}



// FAQ pass 2026-10-31: cut all five old questions. Four restate h2s: finding
// the inverse algebraically, the horizontal line test, the reflection over
// y = x and verifying by composition. The sin⁻¹ question is asked on
// trigonometry/inverse-functions (sin⁻¹(x) vs 1/sin(x)) and
// trigonometry/identities. Added the reverse order of undoing (pitfall box
// under Finding Inverse Algebraically), the two inverses of x² (Restricting
// Domain text and pitfall box), increasing inverses and where f meets f⁻¹
// (Graphing Inverse from Original text and fact box) and self-inverse
// functions (reciprocal pair and the ROT13 fact box).
const faqQuestions = {
  obj1: {
    question: "Why are the steps undone in reverse order when finding an inverse?",
    answer: "Because the last operation applied is the first one exposed. $f(x) = 3x - 7$ multiplies by $3$ and then subtracts $7$, so the inverse adds $7$ first and then divides by $3$: $f^{-1}(x) = \\frac{x + 7}{3}$. Undoing in the original order gives $\\frac{x}{3} + 7$, which sends $f(1) = -4$ to $\\frac{17}{3}$ instead of back to $1$. It is the order of socks and shoes: what goes on last comes off first.",
    sectionId: "4"
  },
  obj2: {
    question: "Is $\\sqrt{x}$ the only inverse of $x^2$?",
    answer: "No. On all real numbers $x^2$ has no inverse, because $3$ and $-3$ both give $9$. Each way of cutting it down to a one-to-one piece gives its own inverse: on $[0, \\infty)$ the inverse is $\\sqrt{x}$, and on $(-\\infty, 0]$ it is $-\\sqrt{x}$, which sends $4$ back to $-2$. The first is the standard choice only because positive square roots are needed more often.",
    sectionId: "9"
  },
  obj3: {
    question: "Is the inverse of an increasing function also increasing?",
    answer: "Yes, and the inverse of a decreasing function is decreasing. Reflecting in $y = x$ swaps the coordinates of every point, so if larger inputs of $f$ give larger outputs, larger inputs of $f^{-1}$ give larger outputs too, as $e^x$ and $\\ln x$ both rise. A strictly increasing function never turns around, so it never repeats an output and always has an inverse on its range.",
    sectionId: "10"
  },
  obj4: {
    question: "Do a function and its inverse always meet on the line y = x?",
    answer: "Not always. When $f$ is increasing they meet only on the mirror, at the solutions of $f(x) = x$, so $x^3$ and $\\sqrt[3]{x}$ meet at $(-1, -1)$, $(0, 0)$ and $(1, 1)$ without the inverse ever being computed. A decreasing function can also meet its inverse off the line: $-x^3$ and its inverse $-\\sqrt[3]{x}$ cross at $(1, -1)$ and $(-1, 1)$ as well as at $(0, 0)$.",
    sectionId: "10"
  },
  obj5: {
    question: "Can a function be its own inverse?",
    answer: "Yes. A function is its own inverse when applying it twice returns the input, $f(f(x)) = x$, and its graph is then symmetric about the line $y = x$. The reciprocal $\\frac{1}{x}$ is one, since taking the reciprocal twice gives back the original value, and so is $-x$. ROT13, the letter shift by $13$, is another: two shifts move each letter $26$ places, once round the alphabet.",
    sectionId: "12"
  }
}

  const seoData = {
    title: "Inverse Functions | Learn Math Class",
    description: "Learn inverse functions: how to find, graph, and verify them using algebraic steps, the horizontal line test, and domain-range swaps with clear examples.",
    keywords: keyWords.join(", "),
    url: "/functions/inverse",
    name: "Inverse Functions",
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
        "What an inverse function is and how it reverses the original function",
        "The difference between f⁻¹(x) inverse notation and 1/f(x) reciprocal notation",
        "How to find an inverse function algebraically by swapping and solving",
        "How to apply the horizontal line test to determine if an inverse exists",
        "How domain and range swap when finding an inverse function",
        "How to verify inverse functions using composition",
        "Common inverse pairs and how features swap under inversion",
      ],
      "keywords": seoData.keywords,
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
  const seReversible = {
    kind: 'pairing', svgTitle: 'Doubling can be undone; squaring cannot',
    style: { primary: '#2563EB', primaryLight: '#DBEAFE', secondary: '#06357A', secondaryLight: '#E8EEF7', result: '#B45309', resultFill: '#FDF3E3', text: '#1E3A5F' },
    panels: [
      { leftName: 'input x', rightName: 'f(x) = 2x', left: ['−1', '0', '3'], right: ['−2', '0', '6'],
        pairs: [[0, 0], [1, 1], [2, 2]], verdict: 'each output from one input: reversible', ok: true },
      { leftName: 'input x', rightName: 'f(x) = x²', left: ['−3', '−2', '2', '3'], right: ['4', '9'],
        pairs: [[0, 1], [1, 0], [2, 0], [3, 1]], verdict: '9 comes from 3 and −3: no way back', ok: false },
    ],
  };
  const imSwap = {
    kind: 'swapPoints', svgTitle: 'Points (2, 5) and (-1, 3) on f reflect to (5, 2) and (3, -1) on the inverse', range: [-2, 6],
    pairs: [{ a: 2, b: 5, fPos: 'nw', invPos: 'se' }, { a: -1, b: 3, fPos: 'nw', invPos: 'se' }],
    fixed: [{ v: 4, pos: 'se', text: '(4, 4) stays put' }],
    caption: 'Swapping the coordinates reflects a point across y = x',
  };
  const csInvF = { name: 'f', rule: '5x − 2', fn: (x) => 5 * x - 2 };
  const csInvG = { name: 'g', rule: '(x + 2)/5', fn: (x) => (x + 2) / 5 };
  const csRoundTrip = {
    kind: 'chain', idPrefix: 'csinv', svgTitle: 'f(g(3)) = 3 and g(f(3)) = 3 for f(x) = 5x - 2, g(x) = (x + 2)/5',
    rows: [
      { title: 'f(g(3))', input: 3, steps: [csInvG, csInvF], note: 'g first, then f' },
      { title: 'g(f(3))', input: 3, steps: [csInvF, csInvG], note: 'f first, then g' },
    ],
    caption: 'Both orders bring 3 back: g undoes f and f undoes g',
  };
  const ltSquareCube = {
    kind: 'horizontal', svgTitle: 'Horizontal line test: x squared fails, x cubed passes',
    panels: [
      { title: 'f(x) = x²', f: (x) => x * x, from: -3, to: 3, lines: [4, 1], verdict: '−2 and 2 both give 4: no inverse' },
      { title: 'f(x) = x³', f: (x) => x * x * x, from: -2, to: 2, lines: [4, 1, -3], verdict: 'one crossing per line: f⁻¹(x) = ∛x' },
    ],
    caption: 'Two crossings on one horizontal line = one output from two inputs',
  };

  const conceptIntroFigures = {
    linear: functionInverseDiagrams.linearScale,
    forwardBackTable: ciForwardBackTable,
  };

  const demoUnits = {
    reflection: demoUnitFrame({
      svg: functionInverseDiagrams.cubic,
      caption: 'f(x) = x&#179; and f&#8315;&#185;(x) = &#8731;x, mirrored in y = x',
      text: 'The cube and the cube root are drawn together with the dashed line y = x between them, and each is the other&#8217;s mirror image across that line: the point (2, 8) on one becomes (8, 2) on the other. Swapping input and output is a reflection. Pick any pair and watch the mirror on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    restrict: demoUnitFrame({
      svg: functionInverseDiagrams.quadratic,
      caption: 'f(x) = x&#178; restricted to x &#8805; 0: inverse &#8730;x',
      text: 'The full parabola fails the horizontal line test, so only its right half is kept, drawn solid; that half is one-to-one and its reflection in y = x is the square root. The left half, faint, is the part given up to make the inverse exist. See the restriction and the resulting inverse on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    expLog: demoUnitFrame({
      svg: functionInverseDiagrams.exponential,
      caption: 'f(x) = e&#710;x and f&#8315;&#185;(x) = ln x',
      text: 'The exponential and the logarithm are mirror images in y = x: the exponential&#8217;s horizontal asymptote y = 0 becomes the logarithm&#8217;s vertical asymptote x = 0, and the point (0, 1) becomes (1, 0). Domain and range have traded places. Compare the other classic pairs on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    reversible: demoUnitFrame({
      svg: renderSetElementsV2(seReversible),
      caption: 'One function can be run backwards, the other cannot',
      text: 'Doubling sends &#8722;1, 0 and 3 to &#8722;2, 0 and 6, and every output has exactly one arrow coming in, so each arrow can be followed back: f&#8315;&#185;(6) = 3. Squaring sends both 3 and &#8722;3 to 9; standing at 9 there are two arrows to retrace and no rule for choosing, so x&#178; on all real numbers has no inverse.',
    }),
    swapPoints: demoUnitFrame({
      svg: renderInverseMirror(imSwap),
      caption: 'Coordinates swapped, points mirrored',
      text: 'The section\'s two points: (2, 5) on f becomes (5, 2) on f&#8315;&#185;, and (&#8722;1, 3) becomes (3, &#8722;1). Each pair is joined by a segment that meets the dashed line y = x at a right angle, halfway between the two points: that is exactly a reflection across y = x. A point already on the line, such as (4, 4), is its own swap and does not move.',
    }),
    sqrtSquare: demoUnitFrame({
      svg: functionInverseDiagrams.sqrt,
      caption: 'f(x) = &#8730;x and f&#8315;&#185;(x) = x&#178; for x &#8805; 0',
      text: 'The square root takes inputs from [0, &#8734;) and returns outputs in [0, &#8734;); its inverse is only the right half of the parabola, with the same domain and range traded. The left half of x&#178; never appears, because &#8730;x never outputs a negative number for it to send back. Compare other inverse pairs and their domains on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    roundTrip: demoUnitFrame({
      svg: renderCompositionSteps(csRoundTrip),
      caption: 'A round trip in both orders',
      text: 'The section\'s pair, f(x) = 5x &#8722; 2 and g(x) = (x + 2)/5, run on the input 3. Through g then f: 3 becomes 1, then 3 again. Through f then g: 3 becomes 13, then 3 again. Both orders return the input unchanged, which is what the two composition conditions demand.',
    }),
    horizontalTest: demoUnitFrame({
      svg: renderLineTestV2(ltSquareCube),
      caption: 'The parabola fails, the cubic passes',
      text: 'On the parabola, the line y = 4 crosses at x = &#8722;2 and x = 2: two inputs share the output 4, so the inverse would not know which to return. Every horizontal line meets the cubic exactly once, so each output comes from one input and f&#8315;&#185;(x) = &#8731;x is well defined.',
    }),
  };

  const inversePairOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Nine inverse pairs',
    preface: 'Some functions are one-to-one as they stand; others need their domain restricted before an inverse exists.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Each pair is a reflection',
    conclusion: 'Every pair in the list is a reflection across the line y = x.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Common inverse pairs', children: [
        { id: 'oto', name: 'Already one-to-one', children: [
          { id: 'lin', name: 'Linear', def: 'requires m ≠ 0', example: 'mx + b ↔ (x − b)/m' },
          { id: 'cube', name: 'Cubic', def: 'no restriction needed', example: 'x³ ↔ ∛x' },
          { id: 'exp', name: 'Exponential', def: 'eˣ ↔ ln x as the special case', example: 'aˣ ↔ logₐ x' },
          { id: 'rec', name: 'Reciprocal', def: 'self-inverse', example: '1/x ↔ 1/x' },
        ] },
        { id: 'restr', name: 'Domain restriction required', flag: true, children: [
          { id: 'sq', name: 'Quadratic', def: 'on [0, ∞)', example: 'x² ↔ √x' },
          { id: 'pow', name: 'Power', def: 'even n needs the restriction, odd n does not', example: 'xⁿ ↔ x^(1/n)' },
          { id: 'sin', name: 'Sine', def: 'on [−π/2, π/2]', example: 'sin ↔ arcsin' },
          { id: 'cos', name: 'Cosine', def: 'on [0, π]', example: 'cos ↔ arccos' },
          { id: 'tan', name: 'Tangent', def: 'on (−π/2, π/2)', example: 'tan ↔ arctan' },
        ] },
      ] },
    ],
  };
  // ScopeCard data (one-to-one-requirement-scope); every fact is from the section text
  const oneToOneScope = {
    header: { kicker: 'Inverse functions', title: 'One-to-one, or no inverse', lede: 'Different inputs must always produce different outputs.' },
    rule: { name: 'Inverse exists', expr: '$f$ has an inverse $\\iff$ $f$ is one-to-one', condition: 'if $f(a) = f(b)$, then $a = b$', sub: 'Algebraic test: assume $f(a) = f(b)$ and try to prove $a = b$.' },
    inside: { title: 'One-to-one', items: [
      { id: 'lin', pairId: 'test', expr: '$f(x) = 3x + 7$', why: 'If $3a + 7 = 3b + 7$, then $3a = 3b$, so $a = b$.' },
      { id: 'mono', pairId: 'shape', expr: 'Strictly monotonic functions', why: 'Only increasing or only decreasing, no flat stretches: they never produce the same output twice.' },
    ] },
    outside: { title: 'Not one-to-one', items: [
      { id: 'sq', pairId: 'test', expr: '$f(x) = x^2$', why: 'If $a^2 = b^2$, then $a = \\pm b$, which does not imply $a = b$.' },
      { id: 'turn', pairId: 'shape', expr: 'A function that turns around', why: 'Multiple inputs share an output; the reversal is ambiguous.' },
    ] },
    boundary: { badge: 'The boundary', body: 'Reversal needs each output to point to a unique input. The horizontal line test reads the same condition off the graph.' },
  };


  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj15 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-inverse-as-a-reciprocal', name: `Reading the inverse as a reciprocal`, errorAt: 1,
        what: `The $-1$ in $f^{-1}$ is read as an exponent, so the inverse is computed as one divided by $f(x)$. On a function name the $-1$ means "the function that undoes $f$", not a power.`,
        wrong: [`For $f(x) = 2x$, $f^{-1}(x) = \\frac{1}{2x}$,`, `So $f^{-1}(6) = \\frac{1}{12}$.`],
        right: [`For $f(x) = 2x$, $f^{-1}(x) = \\frac{1}{2x}$,`, `$f$ doubles its input, so $f^{-1}$ halves it: $f^{-1}(x) = \\frac{x}{2}$, and $f^{-1}(6) = 3$, because $f(3) = 6$.`],
        why: `For numbers, $5^{-1} = \\frac{1}{5}$, and the same superscript is placed on $f$. The reciprocal of a function's value is written $\\frac{1}{f(x)}$ or $(f(x))^{-1}$, never $f^{-1}(x)$.`,
        check: `Apply $f$ to the answer. $f\\left(\\frac{1}{12}\\right) = \\frac{1}{6}$, not $6$, so $\\frac{1}{12}$ cannot be $f^{-1}(6)$; $f(3) = 6$ confirms $3$.` },
      { id: 'reflecting-across-an-axis-instead-of-y-x', name: `Reflecting across an axis instead of y = x`, errorAt: 0,
        what: `To sketch the inverse, the graph of $f$ is mirrored in the $y$-axis or the $x$-axis, the mirrors used for reflections in [transformations](!/functions/transformations), instead of in the line $y = x$.`,
        wrong: [`The point $(2, 5)$ of $f$ is mirrored in the $y$-axis to $(-2, 5)$, and the mirrored curve, which is the graph of $f(-x)$, is taken as the graph of $f^{-1}$.`],
        right: [`Reflecting in $y = x$ swaps the coordinates, so $(2, 5)$ goes to $(5, 2)$. For $f(x) = 2x$, the point $(1, 2)$ goes to $(2, 1)$, which lies on $f^{-1}(x) = \\frac{x}{2}$; the $y$-axis image $(-1, 2)$ lies on $y = -2x$ instead.`],
        why: `Reflections in the axes are met first, as graph transformations, and the word "reflection" calls them up.`,
        check: `Take one point $(a, b)$ of $f$ and confirm that the sketch of $f^{-1}$ passes through $(b, a)$. Points on the line $y = x$ should not move.` },
      { id: 'undoing-the-steps-in-the-original-order', name: `Undoing the steps in the original order`, errorAt: 1,
        what: `When the inverse is found by undoing the operations of $f$, each operation is reversed correctly, but they are undone in the same order in which $f$ applied them.`,
        wrong: [`$f(x) = 3x - 7$ multiplies by $3$, then subtracts $7$.`, `Undoing in that order, divide by $3$, then add $7$: $f^{-1}(x) = \\frac{x}{3} + 7$.`],
        right: [`$f(x) = 3x - 7$ multiplies by $3$, then subtracts $7$.`, `The last operation comes off first. Add $7$, then divide by $3$: $f^{-1}(x) = \\frac{x + 7}{3}$. The four-step method does this on its own: $x = 3y - 7$ gives $x + 7 = 3y$, then $y = \\frac{x + 7}{3}$.`],
        why: `The operations are read from left to right, and the undoing follows the same list. As with putting on socks and then shoes, the step done last has to be undone first.`,
        check: `Compose. $f(1) = -4$, and the wrong formula gives $\\frac{-4}{3} + 7 = \\frac{17}{3}$, not $1$. The right one gives $\\frac{-4 + 7}{3} = 1$.` },
      { id: 'forgetting-to-restrict-the-inverse-s-domain', name: `Forgetting to restrict the inverse's domain`, errorAt: 0,
        what: `The inverse formula is found correctly but used on its own natural domain instead of on the range of $f$.`,
        wrong: [`$f(x) = \\sqrt{x}$ has the inverse $x^2$, taken on all real numbers, so $f^{-1}(-3) = 9$.`],
        right: [`$\\text{Dom}(f^{-1}) = \\text{Ran}(f) = [0, \\infty)$, so $f^{-1}(x) = x^2$ only for $x \\geq 0$. The value $f^{-1}(-3)$ is not defined, because $\\sqrt{x}$ never outputs $-3$.`],
        why: `The formula $x^2$ looks complete on its own, and on its own it accepts every real number.`,
        check: `Compose in the order $f(f^{-1}(x))$. At $x = -3$ the wrong version gives $f(9) = \\sqrt{9} = 3$, not $-3$, so $-3$ cannot be in the domain of $f^{-1}$.` },
      { id: 'using-vertical-lines-to-test-for-an-inverse', name: `Using vertical lines to test for an inverse`, errorAt: 0,
        what: `To decide whether a function has an inverse, the vertical line test is run instead of the horizontal one. Every graph of a function passes it, so every function seems invertible.`,
        wrong: [`Every vertical line meets the graph of $f(x) = (x - 1)^2$ once, so the function is declared invertible on all real numbers.`],
        right: [`The horizontal line $y = 4$ meets the graph twice, at $x = -1$ and $x = 3$, since $(-1 - 1)^2 = 4$ and $(3 - 1)^2 = 4$. The output $4$ comes from two inputs, so there is no inverse on all real numbers. Restricted to $[1, \\infty)$ there is one: $f^{-1}(x) = 1 + \\sqrt{x}$.`],
        why: `The vertical line test comes first and is the one that gets practised. It answers a different question: whether the graph is a function at all.`,
        check: `Ask what the line holds fixed. A horizontal line fixes the output, and an inverse needs every output to come from one input.` },
      { id: 'taking-the-positive-root-on-the-left-branch', name: `Taking the positive root on the left branch`, errorAt: 0,
        what: `After $x^2$ is restricted to $(-\\infty, 0]$, its inverse is written as $\\sqrt{x}$ out of habit, although the inputs of $f$, and so the outputs of $f^{-1}$, are now zero or negative.`,
        wrong: [`$f(x) = x^2$ on $(-\\infty, 0]$, so $f^{-1}(x) = \\sqrt{x}$ and $f^{-1}(4) = 2$.`],
        right: [`The input in $(-\\infty, 0]$ that $f$ sends to $4$ is $-2$, so $f^{-1}(4) = -2$ and $f^{-1}(x) = -\\sqrt{x}$ for $x \\geq 0$.`],
        why: `$\\sqrt{x}$ is the standard inverse of $x^2$, and the restriction that produced that standard is forgotten.`,
        check: `The range of $f^{-1}$ must be the restricted domain of $f$. Every output of $-\\sqrt{x}$ is zero or negative, as required; $\\sqrt{x}$ gives positive outputs for every $x > 0$, and those lie outside $(-\\infty, 0]$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'rules', name: 'Rules of the inverse', sub: 'What an inverse does and how to check it.', pairs: [
        [{ formula: '$f(a) = b \\iff f^{-1}(b) = a$', text: 'The inverse sends each output back to the input it came from, as [what is an inverse function](!#1) defines.' },
         { formula: '$f(a) = f(b) \\implies a = b$', text: 'Only a one-to-one function has an inverse, from [the one-to-one requirement](!#8).' }],
        [{ formula: '$\\text{Dom}(f^{-1}) = \\text{Ran}(f)$', text: 'The outputs of $f$ are the inputs of its inverse ([domain and range swap](!#5)).' },
         { formula: '$\\text{Ran}(f^{-1}) = \\text{Dom}(f)$', text: 'The inputs of $f$ are the outputs of its inverse, from [domain and range swap](!#5).' }],
        [{ formula: '$f(f^{-1}(x)) = x$', text: 'Applying the inverse and then $f$ returns the input, for $x$ in the domain of $f^{-1}$ ([verifying inverses via composition](!#6)).' },
         { formula: '$f^{-1}(f(x)) = x$', text: 'The other order returns the input too, for $x$ in the domain of $f$, as [verifying inverses via composition](!#6) shows.' }],
      ] },
      { id: 'pairs', name: 'Common inverse pairs', sub: 'A function on the left, its inverse on the right.', pairs: [
        [{ formula: '$f(x) = mx + b$', text: 'A line with $m \\neq 0$, from [common inverse pairs](!#12).' },
         { formula: '$\\displaystyle f^{-1}(x) = \\frac{x - b}{m}$', text: 'Undoes the line by subtracting $b$ and dividing by $m$ ([common inverse pairs](!#12)).' }],
        [{ formula: '$f(x) = x^2$', text: 'Restricted to $[0, \\infty)$ so that it is one-to-one ([common inverse pairs](!#12)).' },
         { formula: '$f^{-1}(x) = \\sqrt{x}$', text: 'The square root undoes the square on that half, from [common inverse pairs](!#12).' }],
        [{ formula: '$f(x) = x^3$', text: 'One-to-one on all real numbers, so no restriction is needed ([common inverse pairs](!#12)).' },
         { formula: '$f^{-1}(x) = \\sqrt[3]{x}$', text: 'The cube root undoes the cube, as [common inverse pairs](!#12) lists.' }],
        [{ formula: '$f(x) = a^x$', text: 'The exponential with base $a$; the special case $e^x$ pairs with $\\ln(x)$ ([common inverse pairs](!#12)).' },
         { formula: '$f^{-1}(x) = \\log_a(x)$', text: 'The logarithm with the same base undoes it, from [common inverse pairs](!#12).' }],
        [{ formula: '$\\displaystyle f(x) = \\frac{1}{x}$', text: 'The reciprocal function, from [common inverse pairs](!#12).' },
         { formula: '$\\displaystyle f^{-1}(x) = \\frac{1}{x}$', text: 'The reciprocal is its own inverse ([common inverse pairs](!#12)).' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Verifying an inverse pair by composition" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$ are inverses' },
    steps: [
      { math: '$f(g(x)) = f\\left(\\frac{x + 2}{5}\\right)$', tag: 'substitute', why: 'Put $g(x)$ into $f$' },
      { math: '$= 5 \\cdot \\frac{x + 2}{5} - 2$', tag: 'apply f', why: '$f$ multiplies by $5$ and subtracts $2$' },
      { math: '$= (x + 2) - 2$', tag: 'cancel', why: 'The $5$s cancel' },
      { math: '$= x$', tag: 'first check', key: true, why: 'The first composition returns $x$' },
      { math: '$g(f(x)) = g(5x - 2)$', tag: 'substitute', why: 'Put $f(x)$ into $g$' },
      { math: '$= \\frac{(5x - 2) + 2}{5}$', tag: 'apply g', why: '$g$ adds $2$ and divides by $5$' },
      { math: '$= \\frac{5x}{5} = x$', tag: 'second check', why: 'The second composition returns $x$ as well' },
    ],
    conclusion: { text: '$g = f^{-1}$', say: 'Both compositions return $x$.' },
  };

  // Procedure rollout 2026-11-14: Finding an inverse, step by step (obj4).
  const findInverseSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$f(x) = 3x - 7$',
      rows: [
        { step: 'Write $y = f(x)$', example: '$y = 3x - 7$' },
        { step: 'Swap $x$ and $y$', example: '$x = 3y - 7$' },
        { step: 'Solve for $y$', stepSub: 'Undo the operations in reverse order', example: '$x + 7 = 3y$, so $y = \\dfrac{x + 7}{3}$' },
        { step: 'Write the result as $f^{-1}(x)$', example: '$f^{-1}(x) = \\dfrac{x + 7}{3}$' },
      ],
    },
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    inverseMirror: sceneSteps({"expressions":[{"text":"y = 2^x","color":"#2563EB","width":2.5},{"text":"y = x","color":"#94a3b8","width":1.5,"dashed":true},{"text":"y = ln(x)/ln(2)","color":"#B45309","width":2.5}],"view":{"cx":1,"cy":1,"ux":0.02,"uy":0.02}}, [{"text":"Start with $f(x) = 2^x$. It crosses the $y$-axis at $(0, 1)$ and flattens toward the $x$-axis on the left.","show":[0],"annotations":[{"type":"point","x":0,"y":1,"style":"solid","color":"#06357A","label":"(0, 1)"}]},{"text":"Draw the line $y = x$. It is the mirror.","show":[0,1],"annotations":[{"type":"point","x":0,"y":1,"style":"solid","color":"#06357A"}]},{"text":"Reflect each point across the mirror by swapping its coordinates: $(0, 1)$ becomes $(1, 0)$ and $(1, 2)$ becomes $(2, 1)$. The amber curve is $f^{-1}(x) = \\log_2 x$.","annotations":[{"type":"segment","x":0,"y":1,"x2":1,"y2":0,"color":"#94a3b8","width":1.25,"dashed":true},{"type":"segment","x":1,"y":2,"x2":2,"y2":1,"color":"#94a3b8","width":1.25,"dashed":true},{"type":"point","x":0,"y":1,"style":"solid","color":"#06357A"},{"type":"point","x":1,"y":2,"style":"solid","color":"#06357A"},{"type":"point","x":1,"y":0,"style":"solid","color":"#B45309","label":"(1, 0)"},{"type":"point","x":2,"y":1,"style":"solid","color":"#B45309","label":"(2, 1)"}]},{"text":"The features swap too. The $y$-intercept of $f$ is now an $x$-intercept, and the horizontal asymptote $y = 0$ of $f$ is now the vertical asymptote $x = 0$ of $f^{-1}$.","annotations":[{"type":"point","x":0,"y":1,"style":"solid","color":"#06357A","label":"y-intercept of f"},{"type":"point","x":1,"y":0,"style":"solid","color":"#B45309","label":"x-intercept of the inverse"}]}], {"width":560,"height":320}),
  }
   return {
      props:{
        pageTheorems,
    gsFigures,
    findInverseSteps,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
      oneToOneScope,
    inversePairOutline,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj2Table,
         obj9Table,
         obj12Table,
         summaryTable,
         faqQuestions,
         schemas,
         obj11InverseTable,
         obj11OriginalTable,
          seoData: {
        title: "Inverse Functions | Learn Math Class",
        description: "Learn inverse functions: how to find, graph, and verify them using algebraic steps, the horizontal line test, and domain-range swaps with clear examples.",
        keywords: keyWords.join(", "),
        url: "/functions/inverse",
         name: "Inverse Functions"
      },
       }
    }
   }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function InversePage({ pageTheorems,  gsFigures, findInverseSteps, proofStepsData, formulaSummaryData, pitfallData,oneToOneScope, inversePairOutline, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj9Table,
  obj12Table,
  summaryTable,
  faqQuestions,
  schemas,
   obj11InverseTable,
         obj11OriginalTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Often you know the result of a process and need what went in.`,
        content: `A temperature was converted to Fahrenheit and you want the Celsius back; a price was doubled and you want the original. Working backwards case by case is tedious — what is wanted is a single rule that runs the process in reverse.`,
        visual: ciSvg('linear'),
        caption: `$f(x) = 2x$ and the function that undoes it, $x/2$, drawn together. The same state is on the [inverse function explorer](!/functions/visual-tools/inverse-function).`,
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For f(x) = 2x, reading each pair backwards gives the reverse rule.`,
        content: [
          `Consider $f(x) = 2x$, which doubles its input. The inverse $f^{-1}(x) = x/2$ halves its input. If $f(3) = 6$, then $f^{-1}(6) = 3$. Doubling then halving — or halving then doubling — restores the original value.`,
          `@academic[pitfall,aside:true,width:35%:Reading the inverse as a reciprocal
Taking $f^{-1}(x)$ for $f(x) = 2x$ to be $\\frac{1}{2x}$ gives $f^{-1}(6) = \\frac{1}{12}$, but $f\\left(\\frac{1}{12}\\right) = \\frac{1}{6}$, not $6$. The inverse undoes the doubling: $f^{-1}(x) = \\frac{x}{2}$, so $f^{-1}(6) = 3$.
[Read more](!#pitfall-reading-the-inverse-as-a-reciprocal)]@`,
          ciTable('forwardBackTable'),
          `The question behind every inverse is the same: which input did $f$ start from to reach a given output? For $f(x) = 2x$, the output $6$ came from $3$, the output $10$ from $5$, and in general each output came from half of itself. The inverse is the function that answers this question for every output at once.`,
          `Consider $f(x) = x + 5$, which adds five. The inverse $f^{-1}(x) = x - 5$ subtracts five. Adding then subtracting five is a round trip to nowhere.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing was chosen: each backward value was forced, because each output came from one input.`,
        content: [
          `To send $6$ back there was only one candidate — $3$ is the only number that doubles to $6$. That uniqueness is what made the reverse rule possible at all, and it fails for squaring, where $3$ and $-3$ both give $9$.`,
          <div key={'unit-reversible'} dangerouslySetInnerHTML={{ __html: demoUnits.reversible }} />,
          `Only a function whose outputs each come from one input can be reversed.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [inverse function](!/functions/definitions#inverse_function) $f^{-1}$ of a function $f$ sends each output of $f$ back to the input that produced it. An inverse function reverses the action of the original function. If $f$ takes input $a$ and produces output $b$, then $f^{-1}$ takes input $b$ and produces output $a$.`,
        formula: `@academic[formula_callout:Inverse Function Definition
$$f(a) = b \\iff f^{-1}(b) = a$$
/functions/formulas#inverse_function_definition]@`,
        footer: `@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
      },
      {
        id: 'kind',
        lead: `An inverse is itself a function, paired with the original.`,
        content: `It takes inputs and gives outputs like any function; its inputs are the outputs of $f$, and its outputs are the inputs of $f$. The two functions undo each other. Applying $f$ then $f^{-1}$ returns to the starting point. Applying $f^{-1}$ then $f$ also returns to the starting point.`,
      },
      {
        id: 'caveat',
        lead: `Reading backwards generalizes; the guaranteed single answer was particular to these examples.`,
        content: [
          `What generalizes is the idea: swap the roles of input and output. What was particular is that doubling and adding $5$ never send two inputs to the same output.`,
          `Not every function has an inverse. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ sends both $3$ and $-3$ to $9$. Given output $9$, there is no unique input to recover — the reversal is ambiguous. Functions without unique input-output pairings cannot be inverted.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the graph of an inverse as a reflection over $y = x$, finding inverses algebraically, how domain and range swap, checking inverses by composition, the horizontal line test, the one-to-one requirement, and restricting a domain to make an inverse exist.`,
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
            sheet={functionsNotationSheet}
            current={'/functions/inverse'}
          />,
          <DiagramFrame
            key={'feature-matrix-inverse-inverse-function-notation-matrix'}
            id="inverse-inverse-function-notation-matrix"
            title="Inverse Function Notation"
            source="/functions/inverse"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
                  <div key={'unit-reflection'} dangerouslySetInnerHTML={{ __html: demoUnits.reflection }} />,
          `Every algebraic fact about inverses has a mirror-image counterpart in this picture.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-inverse-graph-reflection'} id="inverse-graph-reflection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule4,
          <div key={'unit-swapPoints'} dangerouslySetInnerHTML={{ __html: demoUnits.swapPoints }} />,
          `Doing this to every point of the graph of f produces the graph of its inverse.`,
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
            id="find-inverse-steps"
            title="Finding an inverse, step by step"
            source="/functions/inverse"
            before={"The four steps on the first example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={findInverseSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the inverse of a function](!/functions/methods/find-inverse) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-inverse-domain-range-swap'} id="inverse-domain-range-swap" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
          <div key={'unit-sqrtSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.sqrtSquare }} />,
          `The inverse inherits its domain from the range of f, so it is never larger than what f actually outputs.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-inverse-composition'} id="inverse-composition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          <Theorem key={'thm-left-inverse-criterion'} id="left-inverse-criterion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-verifying-inverses-composition-proof'}
            id="verifying-inverses-composition-proof"
            title="Verifying an inverse pair by composition"
            source="/functions/inverse"
            related={false}
            before={"The two compositions above, split at each equals sign, with the reason for every step."}
            after={"Each composition undoes the other function's operations in reverse order, which is why both chains collapse to $x$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          <div key={'unit-roundTrip'} dangerouslySetInnerHTML={{ __html: demoUnits.roundTrip }} />,
          `One input is only a check; the algebra above proves the round trip for every x.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to verify that two functions are inverses](!/functions/methods/verify-inverse) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-horizontal-line-test'} id="horizontal-line-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule5,
          <div key={'unit-horizontalTest'} dangerouslySetInnerHTML={{ __html: demoUnits.horizontalTest }} />,
          `A failing graph can still be inverted on a smaller domain, as the restriction section below shows.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-invertible-iff-bijective'} id="invertible-iff-bijective" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule1,
          <DiagramFrame
            key={'obj8-scope'}
            id="one-to-one-requirement-scope"
            title="The one-to-one requirement"
            source="/functions/inverse"
            before={`The card lines up a function that passes the one-to-one test beside one that fails it, and names where the boundary comes from.`}
            after={`An inverse exists exactly when every output points back to one input.`}
          >
            <ScopeCard data={oneToOneScope} variant="ledger" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-inverse-restricting-domain-create-inverse-matrix'}
            id="inverse-restricting-domain-create-inverse-matrix"
            title="Restricting Domain to Create Inverse"
            source="/functions/inverse"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
                  <div key={'unit-restrict'} dangerouslySetInnerHTML={{ __html: demoUnits.restrict }} />,
          `The restriction is a choice, and the conventional choice is the one that keeps the principal branch.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <GraphSteps key={'gs-inverseMirror'} steps={gsFigures.inverseMirror} caption={"Reflecting the graph of $f(x) = 2^x$ across the line $y = x$ gives the graph of its inverse."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "So nothing new has to be computed to draw an inverse. Fold the picture along $y = x$ and the graph of $f^{-1}$ is already there.", /* gs-remark: the closing words after the small graph */
        ]
    },
    // {
    //     id:'11',
    //     title:sectionsContent.obj11.title,
    //     link:sectionsContent.obj11.link,
    //     content:[
    //       sectionsContent.obj11.content,
    //     ]
    // },


    {
    id:'11',
    title:sectionsContent.obj11.title,
    link:sectionsContent.obj11.link,
    content:[
      sectionsContent.obj11.content,
      <div key={'obj11-orig-table'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj11OriginalTable }} />,
      sectionsContent.obj11.contentBetween,
      <div key={'obj11-inv-table'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj11InverseTable }} />,
      sectionsContent.obj11.contentAfter,
      `@academic[punchline:Swapping the columns of a table inverts it, as long as no output appears twice.]@`,
    ]
},
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-inverse-common-inverse-pairs-matrix'}
            id="inverse-common-inverse-pairs-matrix"
            title="Common Inverse Pairs"
            source="/functions/inverse"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
                  <div key={'unit-expLog'} dangerouslySetInnerHTML={{ __html: demoUnits.expLog }} />,
          `Each pair in the list is a reflection in the same line.`,
          <DiagramFrame
            key={'obj12-diagram'}
            id="inverse-pairs-outline"
            title="Common inverse pairs"
            source="/functions/inverse"
          >
            <TaxonomyOutline data={inversePairOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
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
            id="function-inverse-formula-summary"
            title="Inverse function formulas"
            source="/functions/inverse"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <DiagramFrame
            key={'obj15-mistakes'}
            id="inverse-function-pitfalls"
            title="Common pitfalls with inverse functions"
            source="/functions/inverse"
            after={sectionsContent.obj15.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrame
            key={'concept-compare-inverse-features-under-inversion'}
            id="inverse-features-under-inversion"
            title="Features of f and of Its Inverse"
            source="/functions/inverse"
            related={false}
          >
            <ConceptCompare data={featuresUnderInversion} variant="table" theme={compareTheme} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inverse Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/inverse" />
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