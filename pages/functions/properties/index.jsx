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

//   const keyWords=[
//     'properties of functions',
//     'even odd functions',
//     'function symmetry',
//     'one-to-one function',
//     'increasing decreasing functions',
//     'function continuity',
//     'asymptotes',
//     'end behavior of functions',
//     'local extrema',
//     'function zeros',
//     'monotonic functions',
//     'concavity',
//     'bounded functions',
//     'periodic functions',
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — comparison: even / odd / neither
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Category</th>
//       <th style="${tableHeaders.comparison}">Algebraic test on f(−x)</th>
//       <th style="${tableHeaders.comparison}">Graphical symmetry</th>
//       <th style="${tableHeaders.comparison}">Examples</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror symmetry about the y-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x², x⁴, |x|, cos(x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = −f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point symmetry about the origin</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x, x³, x⁵, sin(x)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Neither</td>
//       <td style="padding: 12px 15px; color: #34495e;">result matches neither f(x) nor −f(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">no symmetry of either type</td>
//       <td style="padding: 12px 15px; color: #34495e;">x² + x, eˣ, ln(x)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — comparison: injective / surjective / bijective
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Property</th>
//       <th style="${tableHeaders.comparison}">Definition</th>
//       <th style="${tableHeaders.comparison}">Graphical test</th>
//       <th style="${tableHeaders.comparison}">Example (from ℝ to ℝ)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-to-one (injective)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct inputs always give distinct outputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line test — every horizontal line meets the graph at most once</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 2x + 5</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Onto (surjective)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every element of the codomain is achieved as an output</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph at least once</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x³</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Bijective</td>
//       <td style="padding: 12px 15px; color: #34495e;">both injective and surjective — a perfect pairing</td>
//       <td style="padding: 12px 15px; color: #34495e;">every horizontal line at a codomain height meets the graph exactly once</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(x) = 3x − 7</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — comparison: local vs absolute extrema
//   const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Type</th>
//       <th style="${tableHeaders.comparison}">Definition</th>
//       <th style="${tableHeaders.comparison}">Scope</th>
//       <th style="${tableHeaders.comparison}">Existence guarantee</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local max / min</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(c) is the largest / smallest value among nearby points</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a neighborhood of c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none in general — depends on the function</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Absolute (global) max / min</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(c) is the largest / smallest value the function ever takes</td>
//       <td style="padding: 12px 15px; color: #34495e;">the entire domain</td>
//       <td style="padding: 12px 15px; color: #34495e;">guaranteed for continuous f on a closed, bounded interval (Extreme Value Theorem)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj12 — aggregation: four types of discontinuity
//   const obj12Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Type</th>
//       <th style="${tableHeaders.aggregation}">What happens at the point</th>
//       <th style="${tableHeaders.aggregation}">Recoverable?</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Removable (hole)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">limit exists but the function is undefined or differently valued there</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — redefine f at the point</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x² − 1) ⁄ (x − 1) at x = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Jump</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">left and right limits both exist but differ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — the gap is structural</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step or piecewise functions at a boundary</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Infinite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function diverges to ±∞ near the point</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — produces a vertical asymptote</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ x at x = 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Oscillating</td>
//       <td style="padding: 12px 15px; color: #34495e;">function oscillates infinitely without settling to any limit</td>
//       <td style="padding: 12px 15px; color: #34495e;">no — no limit exists</td>
//       <td style="padding: 12px 15px; color: #34495e;">sin(1 ⁄ x) near x = 0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj13 — aggregation: three types of asymptotes
//   const obj13Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Type</th>
//       <th style="${tableHeaders.aggregation}">Form of the line</th>
//       <th style="${tableHeaders.aggregation}">When it occurs</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) → ±∞ as x → a; cannot be crossed</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1 ⁄ (x − 2) at x = 2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = L</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) → L as x → ±∞; may be crossed</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1 ⁄ x has y = 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Oblique (slant)</td>
//       <td style="padding: 12px 15px; color: #34495e;">y = mx + b</td>
//       <td style="padding: 12px 15px; color: #34495e;">rational with numerator degree exactly one above denominator</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(x) = (x² + 1) ⁄ x has y = x</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj19 — summary capstone: all properties at a glance
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Property</th>
//       <th style="${tableHeaders.summary}">What it means</th>
//       <th style="${tableHeaders.summary}">Visual signature on the graph</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = f(x) for every x in the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror symmetry about the y-axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = −f(x) for every x in the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point symmetry about the origin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-to-one</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct inputs always give distinct outputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">passes the horizontal line test</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Onto</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range covers the entire codomain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bijective</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both one-to-one and onto</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph exactly once</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing on (a, b)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">larger inputs yield larger outputs on that interval</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve rises from left to right on (a, b)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decreasing on (a, b)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">larger inputs yield smaller outputs on that interval</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve falls from left to right on (a, b)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">moves in only one direction over the whole domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve never reverses — always rising or always falling</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bounded</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outputs stay within a fixed interval [m, M]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph confined between two horizontal lines</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local extremum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a peak or valley relative to nearby points</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turning point where curve switches direction</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute extremum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the overall highest or lowest output on the entire domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the highest peak or lowest valley anywhere on the curve</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no breaks anywhere on the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve can be drawn without lifting the pencil</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Has an asymptote</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">approaches a line at extremes or near a singular point</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve gets arbitrarily close to a vertical, horizontal, or slanted line</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Periodic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x + p) = f(x) for some smallest period p</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single pattern repeats unchanged every p units</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Has a zero at c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(c) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve crosses or touches the x-axis at x = c</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Concave up</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rate of change is increasing on the interval</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve bends upward — bowl-shaped</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Concave down</td>
//       <td style="padding: 12px 15px; color: #34495e;">rate of change is decreasing on the interval</td>
//       <td style="padding: 12px 15px; color: #34495e;">curve bends downward — arch-shaped</td>
//     </tr>
//   </tbody>
// </table>
// `


// // const sectionsContent = {

// //   obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## Symmetry & Type
 
// // • [Even Function](!/functions/definitions#even_function) — $f(-x) = f(x)$, mirror symmetry about the $y$-axis
// // • [Odd Function](!/functions/definitions#odd_function) — $f(-x) = -f(x)$, rotational symmetry about the origin
// // • [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs produce distinct outputs
 
// // ## Behavior
 
// // • [Increasing Function](!/functions/definitions#increasing_function) — output rises as input grows
// // • [Decreasing Function](!/functions/definitions#decreasing_function) — output falls as input grows
// // • [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
// // • [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
// // ## Structure
 
// // • [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$; determines sign changes
// // • [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },

// //   obj1: {
// //     title: `Even and Odd Functions`,
// //     content: `A function is even if $f(-x) = f(x)$ for every $x$ in its [domain](!/functions/domain). Replacing $x$ with $-x$ leaves the output unchanged. The [graph](!/functions/graphs) is symmetric about the $y$-axis — the left half mirrors the right.

// // The function $f(x) = x^2$ is even: $f(-x) = (-x)^2 = x^2 = f(x)$. So are $f(x) = |x|$, $f(x) = x^4$, and $f(x) = \\cos(x)$.

// // A function is odd if $f(-x) = -f(x)$ for every $x$ in its domain. Replacing $x$ with $-x$ negates the output. The graph is symmetric about the origin — rotating it $180°$ around the origin produces the same curve.

// // The function $f(x) = x^3$ is odd: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So are $f(x) = x$, $f(x) = x^5$, and $f(x) = \\sin(x)$.

// // To test algebraically: substitute $-x$ for $x$, simplify, and compare to $f(x)$ and $-f(x)$. If the result equals $f(x)$, the function is even. If it equals $-f(x)$, the function is odd. If neither, the function is neither even nor odd.

// // Most functions fall into the third category. The function $f(x) = x^2 + x$ satisfies $f(-x) = x^2 - x$, which equals neither $f(x)$ nor $-f(x)$.

// // For a function to be even or odd, its domain must be symmetric about the origin — if $x$ is in the domain, so is $-x$.

// // The table below collects the three possible outcomes with the algebraic test, the graphical symmetry it implies, and a few examples for each.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Symmetry`,
// //     content: `Symmetry describes when one part of a graph determines another through reflection or rotation.

// // A graph symmetric about the $y$-axis has the property that the point $(x, y)$ lies on the graph if and only if $(-x, y)$ does. Every point on the right has a mirror image on the left. This is the graphical signature of even functions.

// // A graph symmetric about the origin has the property that $(x, y)$ lies on the graph if and only if $(-x, -y)$ does. Every point has a counterpart obtained by rotating $180°$ around the origin. This is the graphical signature of odd functions.

// // A graph symmetric about the $x$-axis would have $(x, y)$ on the graph whenever $(x, -y)$ is. But such a curve fails the vertical line test — it cannot represent a function, since one $x$-value would correspond to two $y$-values.

// // Symmetry about other vertical lines is possible. The parabola $f(x) = (x - 3)^2$ is symmetric about the line $x = 3$. Its vertex lies on this axis of symmetry, and the graph is a mirror image on either side.

// // Recognizing symmetry simplifies [graphing](!/functions/graphs). For an even function, plotting the right half determines the left. For an odd function, plotting one portion determines the symmetric portion.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `One-to-One Functions`,
// //     content: `A function is one-to-one (or injective) if different inputs always produce different outputs. No two $x$-values share the same $y$-value. Equivalently, if $f(a) = f(b)$, then $a = b$.

// // The function $f(x) = 2x + 5$ is one-to-one. If $2a + 5 = 2b + 5$, then $a = b$. Every output comes from exactly one input.

// // The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. Both $f(3) = 9$ and $f(-3) = 9$ — two different inputs produce the same output.

// // The horizontal line test identifies one-to-one functions graphically. If every horizontal line intersects the graph at most once, the function is one-to-one. If any horizontal line crosses twice or more, it is not.

// // One-to-one functions are precisely those that have [inverse functions](!/functions/inverse). Because each output comes from a unique input, the process can be reversed — given an output, identify the input that produced it. This reversal defines the inverse.

// // A function that is not one-to-one can become one-to-one by restricting its domain. The function $f(x) = x^2$ restricted to $[0, \\infty)$ is one-to-one: positive inputs produce distinct outputs. This restriction enables defining $\\sqrt{x}$ as its inverse.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Onto Functions`,
// //     content: `A function is onto (or surjective) if every element of the codomain is actually achieved as an output. The [range](!/functions/range) equals the codomain — nothing in the target set is missed.

// // Whether a function is onto depends on how the codomain is defined. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain $\\mathbb{R}$ but never appear as outputs. The same function from $\\mathbb{R}$ to $[0, \\infty)$ is onto: every non-negative number is the square of some real number.

// // The horizontal line test has a variant for onto: every horizontal line at a $y$-value in the codomain must intersect the graph at least once.

// // The function $f(x) = e^x$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto — outputs are always positive. From $\\mathbb{R}$ to $(0, \\infty)$, it is onto — every positive number is $e^x$ for some $x$.

// // The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto. Every real number is the cube of some real number.

// // In elementary algebra, codomain is often implicitly taken to be all real numbers, and the focus falls on range rather than the onto property. The distinction becomes important in abstract mathematics and formal definitions.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Bijective Functions`,
// //     content: `A function is bijective if it is both one-to-one and onto. Every element of the codomain is achieved exactly once. There is a perfect pairing between domain and codomain — each input corresponds to exactly one output, and each output corresponds to exactly one input.

// // The function $f(x) = 3x - 7$ from $\\mathbb{R}$ to $\\mathbb{R}$ is bijective. It is one-to-one: different inputs give different outputs. It is onto: every real number is $3x - 7$ for some $x$.

// // The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is neither one-to-one nor onto, hence not bijective.

// // The function $f(x) = x^2$ from $[0, \\infty)$ to $[0, \\infty)$ is bijective. Restricting the domain made it one-to-one; restricting the codomain to match the range made it onto.

// // Bijective functions have [inverses](!/functions/inverse) that are also bijective. The inverse reverses the pairing: if $f(a) = b$, then $f^{-1}(b) = a$. Both functions establish the same one-to-one correspondence, just read in opposite directions.

// // Bijections are fundamental in counting arguments. Two sets have the same size if and only if there exists a bijection between them.

// // The table below sets the three related properties — one-to-one, onto, and bijective — side by side, each compared against the others by definition, graphical test, and a typical example.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Increasing and Decreasing`,
// //     content: `A function is increasing on an interval if larger inputs produce larger outputs throughout that interval. For any $a$ and $b$ in the interval with $a < b$, we have $f(a) < f(b)$. The graph rises from left to right.

// // A function is decreasing on an interval if larger inputs produce smaller outputs. For $a < b$, we have $f(a) > f(b)$. The graph falls from left to right.

// // Strictly increasing and strictly decreasing emphasize that the inequality is strict — equal outputs are not allowed. Non-decreasing means $f(a) \\leq f(b)$ when $a < b$, permitting flat segments. Non-increasing means $f(a) \\geq f(b)$, also permitting flat segments.

// // The function $f(x) = x^3$ is strictly increasing on $(-\\infty, \\infty)$. The function $f(x) = -x$ is strictly decreasing everywhere.

// // The function $f(x) = x^2$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$. It switches direction at the vertex.

// // Increasing and decreasing intervals are expressed using $x$-values, describing portions of the domain. The statement "increasing on $(2, 5)$" means that within this interval, the graph rises.

// // Determining these intervals from a graph is visual: trace the curve and note where it rises, where it falls. From an equation, calculus provides systematic methods; in algebra, analyzing the structure of the formula often suffices.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Monotonic Functions`,
// //     content: `A function is monotonic if it moves in only one direction — always increasing or always decreasing — across its entire domain. It never reverses course.

// // A monotonically increasing function satisfies $a < b \\implies f(a) \\leq f(b)$ for all $a, b$ in the domain. A strictly monotonically increasing function satisfies $a < b \\implies f(a) < f(b)$.

// // A monotonically decreasing function satisfies $a < b \\implies f(a) \\geq f(b)$. A strictly monotonically decreasing function satisfies $a < b \\implies f(a) > f(b)$.

// // Examples of monotonic functions: $f(x) = e^x$ (strictly increasing), $f(x) = \\ln(x)$ (strictly increasing on its domain), $f(x) = -x^3$ (strictly decreasing), $f(x) = 3$ (constant, hence both non-decreasing and non-increasing).

// // Monotonic functions are always one-to-one (unless constant). Because they never produce the same output twice (in the strict case), they have [inverses](!/functions/inverse). This is why exponential functions have logarithmic inverses — both are strictly monotonic.

// // Many functions are monotonic on pieces of their domain but not overall. The function $f(x) = \\sin(x)$ increases on some intervals and decreases on others. It is not monotonic on $\\mathbb{R}$, but it is strictly increasing on $[-\\pi/2, \\pi/2]$, enabling the definition of $\\arcsin$ on that restricted domain.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Boundedness`,
// //     content: `A function is bounded above if its outputs never exceed some finite value. There exists a number $M$ such that $f(x) \\leq M$ for all $x$ in the domain. The graph never rises above the horizontal line $y = M$.

// // A function is bounded below if its outputs are never less than some finite value. There exists a number $m$ such that $f(x) \\geq m$ for all $x$ in the domain. The graph never falls below $y = m$.

// // A function is bounded if it is bounded both above and below — its outputs stay within a finite strip.

// // The function $f(x) = \\sin(x)$ is bounded: $-1 \\leq \\sin(x) \\leq 1$ for all $x$. The function $f(x) = x^2$ is bounded below (by $0$) but not above — it grows without limit. The function $f(x) = x$ is unbounded in both directions.

// // The function $f(x) = \\dfrac{1}{1 + x^2}$ is bounded: $0 < f(x) \\leq 1$ for all $x$.

// // Boundedness constrains the [range](!/functions/range). A function bounded above has range with a finite supremum; a function bounded below has range with a finite infimum. A bounded function has range contained in some finite interval.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Local Extrema`,
// //     content: `A local maximum occurs at $x = c$ if $f(c) \\geq f(x)$ for all $x$ near $c$. The function reaches a peak at $c$ relative to its immediate neighborhood — it may be exceeded elsewhere, but not nearby.

// // A local minimum occurs at $x = c$ if $f(c) \\leq f(x)$ for all $x$ near $c$. The function reaches a valley at $c$ relative to its immediate neighborhood.

// // Together, local maxima and local minima are called local extrema.

// // On a [graph](!/functions/graphs), local maxima appear as peaks — points where the curve rises and then falls. Local minima appear as valleys — points where the curve falls and then rises.

// // The function $f(x) = x^3 - 3x$ has a local maximum at $x = -1$ (where $f(-1) = 2$) and a local minimum at $x = 1$ (where $f(1) = -2$). Between these points, the function decreases.

// // Local extrema occur at turning points — places where the function switches between increasing and decreasing. They can also occur at endpoints of a closed domain, where the function might achieve a high or low relative to the interior.

// // Finding local extrema algebraically is a central problem in calculus. In algebra, analyzing the structure of specific function types — vertices of parabolas, critical points of cubics — provides the answer.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Absolute Extrema`,
// //     content: `The absolute maximum (or global maximum) of a function is the largest value it achieves anywhere on its domain. If $f(c)$ is the absolute maximum, then $f(c) \\geq f(x)$ for every $x$ in the domain.

// // The absolute minimum (or global minimum) is the smallest value achieved anywhere on the domain. If $f(c)$ is the absolute minimum, then $f(c) \\leq f(x)$ for every $x$ in the domain.

// // Absolute extrema are the overall champions — the highest peak and lowest valley across the entire function, not just in a neighborhood.

// // Not every function has absolute extrema. The function $f(x) = x$ on $(-\\infty, \\infty)$ has no maximum or minimum — it extends without bound in both directions. The function $f(x) = 1/x$ on $(0, 1)$ approaches infinity as $x \\to 0^+$ and approaches $1$ as $x \\to 1^-$, but achieves neither limit.

// // On a closed, bounded interval, a continuous function always achieves both an absolute maximum and an absolute minimum. This is the Extreme Value Theorem. The extrema occur either at local extrema within the interval or at the endpoints.

// // To find absolute extrema on $[a, b]$: identify all local extrema in $(a, b)$, evaluate the function at these points and at the endpoints $a$ and $b$, and compare to find the largest and smallest values.

// // The table below contrasts the two notions of extremum — local relative to a neighborhood, absolute relative to the entire domain — and shows when each is guaranteed to exist.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Continuity`,
// //     content: `A function is continuous at a point if its graph has no break there — no jump, no hole, no explosion to infinity. Intuitively, the graph can be drawn through that point without lifting the pencil.

// // Formally, $f$ is continuous at $x = c$ if three conditions hold: $f(c)$ is defined, the limit of $f(x)$ as $x \\to c$ exists, and the limit equals $f(c)$. The output at $c$ matches what the nearby outputs predict.

// // A function is continuous on an interval if it is continuous at every point in that interval. A function is continuous everywhere if it is continuous on its entire domain.

// // Polynomials are continuous everywhere. Rational functions are continuous wherever defined — at every point except where the denominator is zero. Exponential, logarithmic, and trigonometric functions are continuous on their domains.

// // Continuity guarantees certain behaviors. A continuous function on a closed interval achieves its maximum and minimum values. A continuous function that is negative at one point and positive at another must cross zero somewhere in between (Intermediate Value Theorem).

// // Most functions encountered in elementary mathematics are continuous on their domains. Discontinuities, when they occur, are special events worth noting and classifying.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Types of Discontinuities`,
// //     content: `When continuity fails, the type of failure is classified by what goes wrong.

// // A removable discontinuity (or hole) occurs when the limit exists but the function is either undefined or has a different value at that point. The graph has a single missing point — a hole that could be "filled in" by redefining the function there. The function $f(x) = \\dfrac{x^2 - 1}{x - 1}$ has a removable discontinuity at $x = 1$.

// // A jump discontinuity occurs when the left-hand limit and right-hand limit both exist but differ. The function jumps from one value to another. [Piecewise functions](!/functions/piecewise) often have jump discontinuities at the boundaries between pieces.

// // An infinite discontinuity occurs when the function approaches infinity (or negative infinity) as $x$ approaches some value. This manifests as a vertical asymptote. The function $f(x) = 1/x$ has an infinite discontinuity at $x = 0$.

// // An oscillating discontinuity occurs when the function oscillates infinitely often near a point without settling to any limit. The function $f(x) = \\sin(1/x)$ near $x = 0$ is the classic example.

// // Identifying the type of discontinuity guides how to handle it — removable discontinuities can be eliminated by redefining the function; others cannot. The table below collects the four standard discontinuity types with the behavior that defines each.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `Asymptotes`,
// //     content: `An asymptote is a line that a graph approaches but typically never reaches. Asymptotes describe limiting behavior — what happens as the function extends toward infinity or toward an undefined point.

// // A vertical asymptote is a vertical line $x = a$ that the graph approaches as outputs explode toward $\\pm\\infty$. The function $f(x) = 1/(x - 2)$ has a vertical asymptote at $x = 2$. As $x \\to 2$, the outputs grow without bound.

// // A horizontal asymptote is a horizontal line $y = L$ that the graph approaches as $x \\to \\infty$ or $x \\to -\\infty$. The function $f(x) = 1/x$ has horizontal asymptote $y = 0$. As $x$ grows large, the outputs approach zero.

// // An oblique (or slant) asymptote is a non-horizontal line $y = mx + b$ that the graph approaches as $x \\to \\pm\\infty$. This occurs in rational functions when the numerator's degree exceeds the denominator's degree by exactly one. The function $f(x) = \\dfrac{x^2 + 1}{x}$ has oblique asymptote $y = x$.

// // A function can cross a horizontal or oblique asymptote; it describes limiting behavior, not a barrier. A function never crosses a vertical asymptote — the function is undefined there.

// // Asymptotes shape the large-scale structure of a graph, providing guidelines the curve follows at its extremes. The table below collects the three asymptote types with the form of the line, the condition that produces them, and a worked example.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj14: {
// //     title: `End Behavior`,
// //     content: `End behavior describes how $f(x)$ behaves as $x$ moves toward positive or negative infinity — the far right and far left of the [graph](!/functions/graphs).

// // The notation $f(x) \\to L$ as $x \\to \\infty$ means the outputs approach the value $L$ as $x$ grows without bound. If $L$ is finite, this indicates a horizontal asymptote.

// // The notation $f(x) \\to \\infty$ as $x \\to \\infty$ means the outputs grow without bound — the graph rises indefinitely on the right.

// // For polynomials, end behavior is determined by the leading term. The function $f(x) = 3x^4 - 5x^2 + 2$ behaves like $3x^4$ for large $|x|$: rising on both ends since the degree is even and the leading coefficient is positive.

// // For rational functions, compare the degrees of numerator and denominator. If the numerator has lower degree, $f(x) \\to 0$. If degrees are equal, $f(x)$ approaches the ratio of leading coefficients. If the numerator has higher degree, $f(x)$ is unbounded.

// // For exponential functions, $a^x \\to \\infty$ as $x \\to \\infty$ when $a > 1$, and $a^x \\to 0$ as $x \\to \\infty$ when $0 < a < 1$.

// // End behavior provides the frame for the entire graph — knowing where the curve ultimately goes constrains what can happen in between.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj15: {
// //     title: `Periodicity`,
// //     content: `A function is periodic if it repeats its values at regular intervals. There exists a positive number $p$ such that $f(x + p) = f(x)$ for all $x$ in the domain. The graph shows the same pattern cycling endlessly.

// // The smallest such $p$ is called the fundamental period (or simply the period). The function $f(x) = \\sin(x)$ has period $2\\pi$: the wave from $0$ to $2\\pi$ repeats identically thereafter.

// // Periodic functions have bounded [range](!/functions/range) — the repeating pattern confines outputs to a fixed interval. The sine and cosine functions have range $[-1, 1]$.

// // The amplitude measures half the vertical distance between maximum and minimum values. For $f(x) = \\sin(x)$, the amplitude is $1$. For $f(x) = 3\\sin(x)$, the amplitude is $3$.

// // Periodic functions model cyclic phenomena: sound waves, tides, seasons, heartbeats, alternating current. The period corresponds to the duration of one cycle; the amplitude corresponds to the intensity of oscillation.

// // Not all functions are periodic. Polynomials, exponentials, and logarithms never repeat exactly. Linear combinations of periodic functions with incommensurable periods can produce non-periodic behavior.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj16: {
// //     title: `Zeros and Roots`,
// //     content: `A zero of a function is an input value where the output equals zero: $f(c) = 0$. Zeros are also called roots of the function.

// // Graphically, zeros are $x$-intercepts — points where the curve crosses or touches the horizontal axis.

// // Finding zeros means solving the equation $f(x) = 0$. For $f(x) = x^2 - 5x + 6$, the zeros are the solutions to $x^2 - 5x + 6 = 0$. Factoring gives $(x - 2)(x - 3) = 0$, so the zeros are $x = 2$ and $x = 3$.

// // The multiplicity of a zero refers to how many times the corresponding factor appears. If $f(x) = (x - 2)^3(x + 1)$, then $x = 2$ is a zero of multiplicity $3$ and $x = -1$ is a zero of multiplicity $1$.

// // Multiplicity affects graph behavior. A zero of odd multiplicity crosses the axis — the graph passes through. A zero of even multiplicity touches the axis and turns back — the graph bounces off.

// // Zeros are fundamental in equation solving, factoring, and sign analysis. Knowing where the function equals zero divides the domain into intervals where the function is positive or negative.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj17: {
// //     title: `Average Rate of Change`,
// //     content: `The average rate of change of a function over an interval $[a, b]$ measures how much the output changes per unit of input:

// // $$\\text{Average rate of change} = \\frac{f(b) - f(a)}{b - a}$$

// // This is the slope of the secant line connecting the points $(a, f(a))$ and $(b, f(b))$ on the [graph](!/functions/graphs).

// // For $f(x) = x^2$ on $[1, 3]$:

// // $$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4$$

// // The function increases by an average of $4$ units in output for each unit of input over this interval.

// // Average rate of change has units: output units per input unit. If $f(t)$ gives position in meters after $t$ seconds, the average rate of change is average velocity in meters per second.

// // A positive average rate indicates overall increase over the interval. A negative rate indicates overall decrease. Zero means the function returns to its starting value — though it may have varied in between.

// // Average rate of change over shrinking intervals approaches the instantaneous rate of change — the derivative — which is the focus of calculus. In algebra, the average rate provides a coarse measure of how fast a function changes.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj18: {
// //     title: `Concavity`,
// //     content: `Concavity describes how a curve bends — whether it curves upward like a bowl or downward like an arch.

// // A function is concave up on an interval if its graph bends upward: it lies above its tangent lines, and the rate of change is increasing. A concave-up curve holds water if imagined as a bowl.

// // A function is concave down on an interval if its graph bends downward: it lies below its tangent lines, and the rate of change is decreasing. A concave-down curve spills water.

// // An inflection point is where concavity changes — where the curve switches from bending up to bending down, or vice versa. The cubic $f(x) = x^3$ has an inflection point at the origin: concave down for $x < 0$, concave up for $x > 0$.

// // Visually, concavity is detected by the curve's shape. A parabola opening upward is entirely concave up. A parabola opening downward is entirely concave down. Cubics and higher-degree polynomials may have regions of both types.

// // Concavity affects how well a linear approximation fits a curve. Concave-up regions curve away from tangent lines in one direction; concave-down regions curve away in the other.

// // Full analysis of concavity uses calculus — specifically, the second derivative. In algebra, recognizing concavity provides qualitative understanding of graph shape.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj19: {
// //     title: `Properties at a Glance`,
// //     content: `The properties covered on this page describe distinct facets of a function's character — its symmetry, its monotonicity, its boundaries, its limits, its turning points, and the shape of its bending. The table below collects each property with a one-line summary of what it means and the visual signature that reveals it on a graph — useful as a reference card or as a checklist when analyzing an unfamiliar function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// // }



// const sectionsContent = {

//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Symmetry & Type
 
// • [Even Function](!/functions/definitions#even_function) — $f(-x) = f(x)$, mirror symmetry about the $y$-axis
// • [Odd Function](!/functions/definitions#odd_function) — $f(-x) = -f(x)$, rotational symmetry about the origin
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs produce distinct outputs
 
// ## Behavior
 
// • [Increasing Function](!/functions/definitions#increasing_function) — output rises as input grows
// • [Decreasing Function](!/functions/definitions#decreasing_function) — output falls as input grows
// • [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
// • [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
// ## Structure
 
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$; determines sign changes
// • [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `Even and Odd Functions`,
//     content: `A function is even if its output is unchanged under negation of the input, for every $x$ in its [domain](!/functions/domain):

// @academic[formula_callout:Even Function Test
// $$f(-x) = f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
// /functions/formulas#even_function_test]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The [graph](!/functions/graphs) is symmetric about the $y$-axis — the left half mirrors the right.

// The function $f(x) = x^2$ is even: $f(-x) = (-x)^2 = x^2 = f(x)$. So are $f(x) = |x|$, $f(x) = x^4$, and $f(x) = \\cos(x)$.

// A function is odd if its output is negated when the input is negated:

// @academic[formula_callout:Odd Function Test
// $$f(-x) = -f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
// /functions/formulas#odd_function_test]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The graph is symmetric about the origin — rotating it $180°$ around the origin produces the same curve.

// The function $f(x) = x^3$ is odd: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So are $f(x) = x$, $f(x) = x^5$, and $f(x) = \\sin(x)$.

// To test algebraically: substitute $-x$ for $x$, simplify, and compare to $f(x)$ and $-f(x)$. If the result equals $f(x)$, the function is even. If it equals $-f(x)$, the function is odd. If neither, the function is neither even nor odd.

// Most functions fall into the third category. The function $f(x) = x^2 + x$ satisfies $f(-x) = x^2 - x$, which equals neither $f(x)$ nor $-f(x)$.

// For a function to be even or odd, its domain must be symmetric about the origin — if $x$ is in the domain, so is $-x$.

// The table below collects the three possible outcomes with the algebraic test, the graphical symmetry it implies, and a few examples for each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Symmetry`,
//     content: `Symmetry describes when one part of a graph determines another through reflection or rotation.

// A graph symmetric about the $y$-axis has the property that the point $(x, y)$ lies on the graph if and only if $(-x, y)$ does. Every point on the right has a mirror image on the left. This is the graphical signature of even functions.

// A graph symmetric about the origin has the property that $(x, y)$ lies on the graph if and only if $(-x, -y)$ does. Every point has a counterpart obtained by rotating $180°$ around the origin. This is the graphical signature of odd functions.

// A graph symmetric about the $x$-axis would have $(x, y)$ on the graph whenever $(x, -y)$ is. But such a curve fails the vertical line test — it cannot represent a function, since one $x$-value would correspond to two $y$-values.

// Symmetry about other vertical lines is possible. The parabola $f(x) = (x - 3)^2$ is symmetric about the line $x = 3$. Its vertex lies on this axis of symmetry, and the graph is a mirror image on either side.

// Recognizing symmetry simplifies [graphing](!/functions/graphs). For an even function, plotting the right half determines the left. For an odd function, plotting one portion determines the symmetric portion.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `One-to-One Functions`,
//     content: `A function is one-to-one (or injective) if different inputs always produce different outputs. No two $x$-values share the same $y$-value. Equivalently, if $f(a) = f(b)$, then $a = b$.

// The function $f(x) = 2x + 5$ is one-to-one. If $2a + 5 = 2b + 5$, then $a = b$. Every output comes from exactly one input.

// The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. Both $f(3) = 9$ and $f(-3) = 9$ — two different inputs produce the same output.

// The horizontal line test identifies one-to-one functions graphically. If every horizontal line intersects the graph at most once, the function is one-to-one. If any horizontal line crosses twice or more, it is not.

// One-to-one functions are precisely those that have [inverse functions](!/functions/inverse). Because each output comes from a unique input, the process can be reversed — given an output, identify the input that produced it. This reversal defines the inverse.

// A function that is not one-to-one can become one-to-one by restricting its domain. The function $f(x) = x^2$ restricted to $[0, \\infty)$ is one-to-one: positive inputs produce distinct outputs. This restriction enables defining $\\sqrt{x}$ as its inverse.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Onto Functions`,
//     content: `A function is onto (or surjective) if every element of the codomain is actually achieved as an output. The [range](!/functions/range) equals the codomain — nothing in the target set is missed.

// Whether a function is onto depends on how the codomain is defined. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain $\\mathbb{R}$ but never appear as outputs. The same function from $\\mathbb{R}$ to $[0, \\infty)$ is onto: every non-negative number is the square of some real number.

// The horizontal line test has a variant for onto: every horizontal line at a $y$-value in the codomain must intersect the graph at least once.

// The function $f(x) = e^x$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto — outputs are always positive. From $\\mathbb{R}$ to $(0, \\infty)$, it is onto — every positive number is $e^x$ for some $x$.

// The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto. Every real number is the cube of some real number.

// In elementary algebra, codomain is often implicitly taken to be all real numbers, and the focus falls on range rather than the onto property. The distinction becomes important in abstract mathematics and formal definitions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Bijective Functions`,
//     content: `A function is bijective if it is both one-to-one and onto. Every element of the codomain is achieved exactly once. There is a perfect pairing between domain and codomain — each input corresponds to exactly one output, and each output corresponds to exactly one input.

// The function $f(x) = 3x - 7$ from $\\mathbb{R}$ to $\\mathbb{R}$ is bijective. It is one-to-one: different inputs give different outputs. It is onto: every real number is $3x - 7$ for some $x$.

// The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is neither one-to-one nor onto, hence not bijective.

// The function $f(x) = x^2$ from $[0, \\infty)$ to $[0, \\infty)$ is bijective. Restricting the domain made it one-to-one; restricting the codomain to match the range made it onto.

// Bijective functions have [inverses](!/functions/inverse) that are also bijective. The inverse reverses the pairing: if $f(a) = b$, then $f^{-1}(b) = a$. Both functions establish the same one-to-one correspondence, just read in opposite directions.

// Bijections are fundamental in counting arguments. Two sets have the same size if and only if there exists a bijection between them.

// The table below sets the three related properties — one-to-one, onto, and bijective — side by side, each compared against the others by definition, graphical test, and a typical example.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Increasing and Decreasing`,
//     content: `A function is increasing on an interval if larger inputs produce larger outputs throughout that interval. For any $a$ and $b$ in the interval with $a < b$, we have $f(a) < f(b)$. The graph rises from left to right.

// A function is decreasing on an interval if larger inputs produce smaller outputs. For $a < b$, we have $f(a) > f(b)$. The graph falls from left to right.

// Strictly increasing and strictly decreasing emphasize that the inequality is strict — equal outputs are not allowed. Non-decreasing means $f(a) \\leq f(b)$ when $a < b$, permitting flat segments. Non-increasing means $f(a) \\geq f(b)$, also permitting flat segments.

// The function $f(x) = x^3$ is strictly increasing on $(-\\infty, \\infty)$. The function $f(x) = -x$ is strictly decreasing everywhere.

// The function $f(x) = x^2$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$. It switches direction at the vertex.

// Increasing and decreasing intervals are expressed using $x$-values, describing portions of the domain. The statement "increasing on $(2, 5)$" means that within this interval, the graph rises.

// Determining these intervals from a graph is visual: trace the curve and note where it rises, where it falls. From an equation, calculus provides systematic methods; in algebra, analyzing the structure of the formula often suffices.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Monotonic Functions`,
//     content: `A function is monotonic if it moves in only one direction — always increasing or always decreasing — across its entire domain. It never reverses course.

// A monotonically increasing function satisfies $a < b \\implies f(a) \\leq f(b)$ for all $a, b$ in the domain. A strictly monotonically increasing function satisfies $a < b \\implies f(a) < f(b)$.

// A monotonically decreasing function satisfies $a < b \\implies f(a) \\geq f(b)$. A strictly monotonically decreasing function satisfies $a < b \\implies f(a) > f(b)$.

// Examples of monotonic functions: $f(x) = e^x$ (strictly increasing), $f(x) = \\ln(x)$ (strictly increasing on its domain), $f(x) = -x^3$ (strictly decreasing), $f(x) = 3$ (constant, hence both non-decreasing and non-increasing).

// Monotonic functions are always one-to-one (unless constant). Because they never produce the same output twice (in the strict case), they have [inverses](!/functions/inverse). This is why exponential functions have logarithmic inverses — both are strictly monotonic.

// Many functions are monotonic on pieces of their domain but not overall. The function $f(x) = \\sin(x)$ increases on some intervals and decreases on others. It is not monotonic on $\\mathbb{R}$, but it is strictly increasing on $[-\\pi/2, \\pi/2]$, enabling the definition of $\\arcsin$ on that restricted domain.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Boundedness`,
//     content: `A function is bounded above if its outputs never exceed some finite value. There exists a number $M$ such that $f(x) \\leq M$ for all $x$ in the domain. The graph never rises above the horizontal line $y = M$.

// A function is bounded below if its outputs are never less than some finite value. There exists a number $m$ such that $f(x) \\geq m$ for all $x$ in the domain. The graph never falls below $y = m$.

// A function is bounded if it is bounded both above and below — its outputs stay within a finite strip.

// The function $f(x) = \\sin(x)$ is bounded: $-1 \\leq \\sin(x) \\leq 1$ for all $x$. The function $f(x) = x^2$ is bounded below (by $0$) but not above — it grows without limit. The function $f(x) = x$ is unbounded in both directions.

// The function $f(x) = \\dfrac{1}{1 + x^2}$ is bounded: $0 < f(x) \\leq 1$ for all $x$.

// Boundedness constrains the [range](!/functions/range). A function bounded above has range with a finite supremum; a function bounded below has range with a finite infimum. A bounded function has range contained in some finite interval.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Local Extrema`,
//     content: `A local maximum occurs at $x = c$ if $f(c) \\geq f(x)$ for all $x$ near $c$. The function reaches a peak at $c$ relative to its immediate neighborhood — it may be exceeded elsewhere, but not nearby.

// A local minimum occurs at $x = c$ if $f(c) \\leq f(x)$ for all $x$ near $c$. The function reaches a valley at $c$ relative to its immediate neighborhood.

// Together, local maxima and local minima are called local extrema.

// On a [graph](!/functions/graphs), local maxima appear as peaks — points where the curve rises and then falls. Local minima appear as valleys — points where the curve falls and then rises.

// The function $f(x) = x^3 - 3x$ has a local maximum at $x = -1$ (where $f(-1) = 2$) and a local minimum at $x = 1$ (where $f(1) = -2$). Between these points, the function decreases.

// Local extrema occur at turning points — places where the function switches between increasing and decreasing. They can also occur at endpoints of a closed domain, where the function might achieve a high or low relative to the interior.

// Finding local extrema algebraically is a central problem in calculus. In algebra, analyzing the structure of specific function types — vertices of parabolas, critical points of cubics — provides the answer.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Absolute Extrema`,
//     content: `The absolute maximum (or global maximum) of a function is the largest value it achieves anywhere on its domain. If $f(c)$ is the absolute maximum, then $f(c) \\geq f(x)$ for every $x$ in the domain.

// The absolute minimum (or global minimum) is the smallest value achieved anywhere on the domain. If $f(c)$ is the absolute minimum, then $f(c) \\leq f(x)$ for every $x$ in the domain.

// Absolute extrema are the overall champions — the highest peak and lowest valley across the entire function, not just in a neighborhood.

// Not every function has absolute extrema. The function $f(x) = x$ on $(-\\infty, \\infty)$ has no maximum or minimum — it extends without bound in both directions. The function $f(x) = 1/x$ on $(0, 1)$ approaches infinity as $x \\to 0^+$ and approaches $1$ as $x \\to 1^-$, but achieves neither limit.

// On a closed, bounded interval, a continuous function always achieves both an absolute maximum and an absolute minimum. This is the Extreme Value Theorem. The extrema occur either at local extrema within the interval or at the endpoints.

// To find absolute extrema on $[a, b]$: identify all local extrema in $(a, b)$, evaluate the function at these points and at the endpoints $a$ and $b$, and compare to find the largest and smallest values.

// The table below contrasts the two notions of extremum — local relative to a neighborhood, absolute relative to the entire domain — and shows when each is guaranteed to exist.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Continuity`,
//     content: `A function is continuous at a point if its graph has no break there — no jump, no hole, no explosion to infinity. Intuitively, the graph can be drawn through that point without lifting the pencil.

// Formally, $f$ is continuous at $x = c$ if three conditions hold: $f(c)$ is defined, the limit of $f(x)$ as $x \\to c$ exists, and the limit equals $f(c)$. The output at $c$ matches what the nearby outputs predict.

// A function is continuous on an interval if it is continuous at every point in that interval. A function is continuous everywhere if it is continuous on its entire domain.

// Polynomials are continuous everywhere. Rational functions are continuous wherever defined — at every point except where the denominator is zero. Exponential, logarithmic, and trigonometric functions are continuous on their domains.

// Continuity guarantees certain behaviors. A continuous function on a closed interval achieves its maximum and minimum values. A continuous function that is negative at one point and positive at another must cross zero somewhere in between (Intermediate Value Theorem).

// Most functions encountered in elementary mathematics are continuous on their domains. Discontinuities, when they occur, are special events worth noting and classifying.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Types of Discontinuities`,
//     content: `When continuity fails, the type of failure is classified by what goes wrong.

// A removable discontinuity (or hole) occurs when the limit exists but the function is either undefined or has a different value at that point. The graph has a single missing point — a hole that could be "filled in" by redefining the function there. The function $f(x) = \\dfrac{x^2 - 1}{x - 1}$ has a removable discontinuity at $x = 1$.

// A jump discontinuity occurs when the left-hand limit and right-hand limit both exist but differ. The function jumps from one value to another. [Piecewise functions](!/functions/piecewise) often have jump discontinuities at the boundaries between pieces.

// An infinite discontinuity occurs when the function approaches infinity (or negative infinity) as $x$ approaches some value. This manifests as a vertical asymptote. The function $f(x) = 1/x$ has an infinite discontinuity at $x = 0$.

// An oscillating discontinuity occurs when the function oscillates infinitely often near a point without settling to any limit. The function $f(x) = \\sin(1/x)$ near $x = 0$ is the classic example.

// Identifying the type of discontinuity guides how to handle it — removable discontinuities can be eliminated by redefining the function; others cannot. The table below collects the four standard discontinuity types with the behavior that defines each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Asymptotes`,
//     content: `An asymptote is a line that a graph approaches but typically never reaches. Asymptotes describe limiting behavior — what happens as the function extends toward infinity or toward an undefined point.

// A vertical asymptote is a vertical line $x = a$ that the graph approaches as outputs explode toward $\\pm\\infty$. The function $f(x) = 1/(x - 2)$ has a vertical asymptote at $x = 2$. As $x \\to 2$, the outputs grow without bound.

// A horizontal asymptote is a horizontal line $y = L$ that the graph approaches as $x \\to \\infty$ or $x \\to -\\infty$. The function $f(x) = 1/x$ has horizontal asymptote $y = 0$. As $x$ grows large, the outputs approach zero.

// An oblique (or slant) asymptote is a non-horizontal line $y = mx + b$ that the graph approaches as $x \\to \\pm\\infty$. This occurs in rational functions when the numerator's degree exceeds the denominator's degree by exactly one. The function $f(x) = \\dfrac{x^2 + 1}{x}$ has oblique asymptote $y = x$.

// A function can cross a horizontal or oblique asymptote; it describes limiting behavior, not a barrier. A function never crosses a vertical asymptote — the function is undefined there.

// Asymptotes shape the large-scale structure of a graph, providing guidelines the curve follows at its extremes. The table below collects the three asymptote types with the form of the line, the condition that produces them, and a worked example.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `End Behavior`,
//     content: `End behavior describes how $f(x)$ behaves as $x$ moves toward positive or negative infinity — the far right and far left of the [graph](!/functions/graphs).

// The notation $f(x) \\to L$ as $x \\to \\infty$ means the outputs approach the value $L$ as $x$ grows without bound. If $L$ is finite, this indicates a horizontal asymptote.

// The notation $f(x) \\to \\infty$ as $x \\to \\infty$ means the outputs grow without bound — the graph rises indefinitely on the right.

// For polynomials, end behavior is determined by the leading term. The function $f(x) = 3x^4 - 5x^2 + 2$ behaves like $3x^4$ for large $|x|$: rising on both ends since the degree is even and the leading coefficient is positive.

// For rational functions, compare the degrees of numerator and denominator. If the numerator has lower degree, $f(x) \\to 0$. If degrees are equal, $f(x)$ approaches the ratio of leading coefficients. If the numerator has higher degree, $f(x)$ is unbounded.

// For exponential functions, $a^x \\to \\infty$ as $x \\to \\infty$ when $a > 1$, and $a^x \\to 0$ as $x \\to \\infty$ when $0 < a < 1$.

// End behavior provides the frame for the entire graph — knowing where the curve ultimately goes constrains what can happen in between.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj15: {
//     title: `Periodicity`,
//     content: `A function is periodic if it repeats its values at regular intervals. There exists a positive number $p$ such that $f(x + p) = f(x)$ for all $x$ in the domain. The graph shows the same pattern cycling endlessly.

// The smallest such $p$ is called the fundamental period (or simply the period). The function $f(x) = \\sin(x)$ has period $2\\pi$: the wave from $0$ to $2\\pi$ repeats identically thereafter.

// Periodic functions have bounded [range](!/functions/range) — the repeating pattern confines outputs to a fixed interval. The sine and cosine functions have range $[-1, 1]$.

// The amplitude measures half the vertical distance between maximum and minimum values. For $f(x) = \\sin(x)$, the amplitude is $1$. For $f(x) = 3\\sin(x)$, the amplitude is $3$.

// Periodic functions model cyclic phenomena: sound waves, tides, seasons, heartbeats, alternating current. The period corresponds to the duration of one cycle; the amplitude corresponds to the intensity of oscillation.

// Not all functions are periodic. Polynomials, exponentials, and logarithms never repeat exactly. Linear combinations of periodic functions with incommensurable periods can produce non-periodic behavior.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj16: {
//     title: `Zeros and Roots`,
//     content: `A zero of a function is an input value where the output equals zero: $f(c) = 0$. Zeros are also called roots of the function.

// Graphically, zeros are $x$-intercepts — points where the curve crosses or touches the horizontal axis.

// Finding zeros means solving the equation $f(x) = 0$. For $f(x) = x^2 - 5x + 6$, the zeros are the solutions to $x^2 - 5x + 6 = 0$. Factoring gives $(x - 2)(x - 3) = 0$, so the zeros are $x = 2$ and $x = 3$.

// The multiplicity of a zero refers to how many times the corresponding factor appears. If $f(x) = (x - 2)^3(x + 1)$, then $x = 2$ is a zero of multiplicity $3$ and $x = -1$ is a zero of multiplicity $1$.

// Multiplicity affects graph behavior. A zero of odd multiplicity crosses the axis — the graph passes through. A zero of even multiplicity touches the axis and turns back — the graph bounces off.

// Zeros are fundamental in equation solving, factoring, and sign analysis. Knowing where the function equals zero divides the domain into intervals where the function is positive or negative.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj17: {
//     title: `Average Rate of Change`,
//     content: `The average rate of change of a function over an interval $[a, b]$ measures how much the output changes per unit of input:

// @academic[formula_callout:Average Rate of Change
// $$\\frac{f(b) - f(a)}{b - a}$$
// /functions/formulas#average_rate_of_change]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// This is the slope of the secant line connecting the points $(a, f(a))$ and $(b, f(b))$ on the [graph](!/functions/graphs).

// For $f(x) = x^2$ on $[1, 3]$:

// $$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4$$

// The function increases by an average of $4$ units in output for each unit of input over this interval.

// Average rate of change has units: output units per input unit. If $f(t)$ gives position in meters after $t$ seconds, the average rate of change is average velocity in meters per second.

// A positive average rate indicates overall increase over the interval. A negative rate indicates overall decrease. Zero means the function returns to its starting value — though it may have varied in between.

// Average rate of change over shrinking intervals approaches the instantaneous rate of change — the derivative — which is the focus of calculus. In algebra, the average rate provides a coarse measure of how fast a function changes.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj18: {
//     title: `Concavity`,
//     content: `Concavity describes how a curve bends — whether it curves upward like a bowl or downward like an arch.

// A function is concave up on an interval if its graph bends upward: it lies above its tangent lines, and the rate of change is increasing. A concave-up curve holds water if imagined as a bowl.

// A function is concave down on an interval if its graph bends downward: it lies below its tangent lines, and the rate of change is decreasing. A concave-down curve spills water.

// An inflection point is where concavity changes — where the curve switches from bending up to bending down, or vice versa. The cubic $f(x) = x^3$ has an inflection point at the origin: concave down for $x < 0$, concave up for $x > 0$.

// Visually, concavity is detected by the curve's shape. A parabola opening upward is entirely concave up. A parabola opening downward is entirely concave down. Cubics and higher-degree polynomials may have regions of both types.

// Concavity affects how well a linear approximation fits a curve. Concave-up regions curve away from tangent lines in one direction; concave-down regions curve away in the other.

// Full analysis of concavity uses calculus — specifically, the second derivative. In algebra, recognizing concavity provides qualitative understanding of graph shape.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj19: {
//     title: `Properties at a Glance`,
//     content: `The properties covered on this page describe distinct facets of a function's character — its symmetry, its monotonicity, its boundaries, its limits, its turning points, and the shape of its bending. The table below collects each property with a one-line summary of what it means and the visual signature that reveals it on a graph — useful as a reference card or as a checklist when analyzing an unfamiliar function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

//  const introContent = {
//   id: "intro",
//   title: "The Character of Functions",
//   content: `Functions differ not just in their formulas but in their fundamental character. Some are symmetric, others lopsided. Some climb steadily upward, others oscillate endlessly. Some approach boundaries they never cross, others explode toward infinity.

// These traits — symmetry, monotonicity, boundedness, continuity, and others — are the properties that classify functions and predict their behavior. Knowing that a function is one-to-one guarantees an [inverse](!/functions/inverse) exists. Knowing that a function is periodic reveals its repetitive structure. Each property answers a specific question about how the function behaves.`
// }



//   const faqQuestions = {
//     q1: {
//       question: "How do you determine if a function is even or odd?",
//       answer: "To test algebraically, substitute -x for x and simplify. If the result equals f(x), the function is even and symmetric about the y-axis. If it equals -f(x), the function is odd and symmetric about the origin. If neither condition holds, the function is neither even nor odd."
//     },
//     q2: {
//       question: "What is a one-to-one function and why does it matter?",
//       answer: "A function is one-to-one (injective) if different inputs always produce different outputs — no two x-values share the same y-value. This property matters because one-to-one functions are precisely those that have inverse functions. The horizontal line test identifies them graphically: if every horizontal line intersects the graph at most once, the function is one-to-one."
//     },
//     q3: {
//       question: "What is the difference between local and absolute extrema?",
//       answer: "A local extremum is a peak or valley relative to nearby points — the function is higher or lower than its immediate neighbors, but may be exceeded elsewhere. An absolute extremum is the overall highest or lowest value across the entire domain. On a closed bounded interval, a continuous function always achieves both an absolute maximum and minimum by the Extreme Value Theorem."
//     },
//     q4: {
//       question: "What are the different types of asymptotes?",
//       answer: "Vertical asymptotes are vertical lines x = a where the function's outputs grow without bound. Horizontal asymptotes are horizontal lines y = L that the graph approaches as x tends to positive or negative infinity. Oblique (slant) asymptotes are non-horizontal lines the graph approaches at its extremes, occurring in rational functions when the numerator's degree exceeds the denominator's by exactly one."
//     },
//     q5: {
//       question: "What does it mean for a function to be continuous?",
//       answer: "A function is continuous at a point if its graph has no break there — no jump, hole, or explosion to infinity. Formally, f is continuous at x = c if f(c) is defined, the limit of f(x) as x approaches c exists, and the limit equals f(c). Polynomials are continuous everywhere, while rational functions are continuous wherever defined — at every point except where the denominator is zero."
//     },
//   }

//   const seoData = {
//     title: "Properties of Functions | Learn Math Class",
//     description: "Learn properties of functions: even and odd symmetry, one-to-one, monotonicity, continuity, asymptotes, end behavior, extrema, zeros, concavity, and more.",
//     keywords: keyWords.join(", "),
//     url: "/functions/properties",
//     name: "Properties of Functions",
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": seoData.name,
//       "description": seoData.description,
//       "url": `https://www.learnmathclass.com${seoData.url}`,
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString(),
//       "inLanguage": "en-US",
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class",
//         "url": "https://www.learnmathclass.com"
//       },
//       "teaches": [
//         "Even and odd function symmetry",
//         "One-to-one and onto functions",
//         "Increasing, decreasing, and monotonic functions",
//         "Continuity and types of discontinuities",
//         "Asymptotes and end behavior",
//         "Local and absolute extrema",
//         "Reading properties of functions from their graphs",
//       ],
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
//         },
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
//         },
//       ]
//     },
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj1Table,
//          obj5Table,
//          obj10Table,
//          obj12Table,
//          obj13Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Properties of Functions | Learn Math Class",
//         description: "Learn properties of functions: even and odd symmetry, one-to-one, monotonicity, continuity, asymptotes, end behavior, extrema, zeros, concavity, and more.",
//         keywords: keyWords.join(", "),
//         url: "/functions/properties",
//          name: "Properties of Functions"
//       },
//        }
//     }
//    }

// export default function PropertiesPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj1Table,
//   obj5Table,
//   obj10Table,
//   obj12Table,
//   obj13Table,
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
//           <div
//             key={'obj1-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj1Table }}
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
//         ]
//     },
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
//           <div
//             key={'obj13-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj13Table }}
//           />,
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
//         ]
//     },
//     {
//         id:'18',
//         title:sectionsContent.obj18.title,
//         link:sectionsContent.obj18.link,
//         content:[
//           sectionsContent.obj18.content,
//         ]
//     },
//     {
//         id:'19',
//         title:sectionsContent.obj19.title,
//         link:sectionsContent.obj19.link,
//         content:[
//           sectionsContent.obj19.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Functions</h1>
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
import functionSymmetryDiagrams from '@/app/components/functions/symmetry/functionSymmetryDiagrams'
import functionInverseDiagrams from '@/app/components/functions/inverse/functionInverseDiagrams'
import functionAsymptotesDiagrams from '@/app/components/functions/asymptotes/functionAsymptotesDiagrams'
import functionTypesDiagrams from '@/app/components/functions/types/functionTypesDiagrams'
import functionRangeDiagrams from '@/app/components/functions/range/functionRangeDiagrams'
import renderFunctionPlot from '@/app/utils/illustrations/functions/graphs/functionPlot'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The properties that describe how a function behaves: even and odd symmetry, one-to-one, onto and bijective functions, increasing, decreasing and monotonic behavior, boundedness, local and absolute extrema, continuity and its breaks, asymptotes, end behavior and periodicity.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="6" y1="38" x2="36" y2="38" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="21" y1="10" x2="21" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M6.0 10.5 L6.4 12.0 L6.8 13.4 L7.1 14.8 L7.5 16.2 L7.9 17.5 L8.2 18.8 L8.6 20.1 L9.0 21.3 L9.4 22.5 L9.8 23.6 L10.1 24.7 L10.5 25.8 L10.9 26.8 L11.2 27.8 L11.6 28.8 L12.0 29.7 L12.4 30.6 L12.8 31.4 L13.1 32.2 L13.5 33.0 L13.9 33.7 L14.2 34.4 L14.6 35.1 L15.0 35.7 L15.4 36.3 L15.8 36.8 L16.1 37.3 L16.5 37.8 L16.9 38.2 L17.2 38.6 L17.6 39.0 L18.0 39.3 L18.4 39.6 L18.8 39.8 L19.1 40.0 L19.5 40.2 L19.9 40.3 L20.2 40.4 L20.6 40.5 L21.0 40.5 L21.4 40.5 L21.8 40.4 L22.1 40.3 L22.5 40.2 L22.9 40.0 L23.3 39.8 L23.6 39.6 L24.0 39.3 L24.4 39.0 L24.8 38.6 L25.1 38.2 L25.5 37.8 L25.9 37.3 L26.2 36.8 L26.6 36.3 L27.0 35.7 L27.4 35.1 L27.8 34.4 L28.1 33.7 L28.5 33.0 L28.9 32.2 L29.2 31.4 L29.6 30.6 L30.0 29.7 L30.4 28.8 L30.8 27.8 L31.1 26.8 L31.5 25.8 L31.9 24.7 L32.2 23.6 L32.6 22.5 L33.0 21.3 L33.4 20.1 L33.8 18.8 L34.1 17.5 L34.5 16.2 L34.9 14.8 L35.2 13.4 L35.6 12.0 L36.0 10.5" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="21" y="56" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">even</text><rect x="42" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="44" y1="27" x2="74" y2="27" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="59" y1="10" x2="59" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M44.0 44.9 L44.4 43.6 L44.8 42.4 L45.1 41.2 L45.5 40.1 L45.9 39.0 L46.2 38.0 L46.6 37.1 L47.0 36.2 L47.4 35.4 L47.8 34.6 L48.1 33.8 L48.5 33.2 L48.9 32.5 L49.2 31.9 L49.6 31.4 L50.0 30.9 L50.4 30.4 L50.8 30.0 L51.1 29.6 L51.5 29.2 L51.9 28.9 L52.2 28.6 L52.6 28.4 L53.0 28.1 L53.4 27.9 L53.8 27.8 L54.1 27.6 L54.5 27.5 L54.9 27.4 L55.2 27.3 L55.6 27.2 L56.0 27.1 L56.4 27.1 L56.8 27.1 L57.1 27.0 L57.5 27.0 L57.9 27.0 L58.2 27.0 L58.6 27.0 L59.0 27.0 L59.4 27.0 L59.8 27.0 L60.1 27.0 L60.5 27.0 L60.9 27.0 L61.2 26.9 L61.6 26.9 L62.0 26.9 L62.4 26.8 L62.8 26.7 L63.1 26.6 L63.5 26.5 L63.9 26.4 L64.2 26.2 L64.6 26.1 L65.0 25.9 L65.4 25.6 L65.8 25.4 L66.1 25.1 L66.5 24.8 L66.9 24.4 L67.2 24.0 L67.6 23.6 L68.0 23.1 L68.4 22.6 L68.8 22.1 L69.1 21.5 L69.5 20.8 L69.9 20.2 L70.2 19.4 L70.6 18.6 L71.0 17.8 L71.4 16.9 L71.8 16.0 L72.1 15.0 L72.5 13.9 L72.9 12.8 L73.2 11.6 L73.6 10.4 L74.0 9.1" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="59" y="56" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle">odd</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">even and odd symmetry</text></svg>`,
}

const sw_increasingDecreasing = {
  center: { name: 'On an interval', sub: 'for any $a < b$ in it' },
  axes: { cols: ['strict: equal outputs not allowed', 'flat segments permitted'], rows: ['graph rises', 'graph falls'] },
  options: { bullets: false },
  quadrants: [
    { label: 'Strictly increasing', title: '$f(a) < f(b)$', items: [ { text: 'Larger inputs produce larger outputs.', note: '$x^3$ on $(-\\infty, \\infty)$' } ] },
    { label: 'Non-decreasing', title: '$f(a) \\leq f(b)$', items: [ 'Rises or stays level.' ] },
    { label: 'Strictly decreasing', title: '$f(a) > f(b)$', items: [ { text: 'Larger inputs produce smaller outputs.', note: '$-x$ everywhere' } ] },
    { label: 'Non-increasing', title: '$f(a) \\geq f(b)$', items: [ 'Falls or stays level.' ] }
  ],
  note: { label: 'One function, both directions', text: '$x^2$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$; it switches direction at the vertex. Intervals are expressed using $x$-values.' }
};

import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_graphSymmetry = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', sketchCurve: '#06357A', sketchDot: '#B45309' },
  tree: {
    root: { name: 'Symmetry of a graph', sub: 'one part determines another through reflection or rotation' },
    branches: [
      { leaves: [
        { name: 'About the $y$-axis', condition: '$(x, y)$ lies on the graph if and only if $(-x, y)$ does.', example: 'the signature of even functions',
          sketch: { x0: -2, x1: 2, y0: -0.6, y1: 2.4, vlines: [0], pieces: [{ f: (x) => 0.55 * x * x, from: -2, to: 2 }] } },
        { name: 'About the origin', condition: '$(x, y)$ lies on the graph if and only if $(-x, -y)$ does.', example: 'the signature of odd functions',
          sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, vlines: [0], pieces: [{ f: (x) => 0.18 * x * x * x, from: -2, to: 2 }] } },
        { name: 'About the $x$-axis', condition: '$(x, y)$ is on the graph whenever $(x, -y)$ is.', example: 'fails the vertical line test: not a function',
          sketch: { x0: -0.6, x1: 3.4, y0: -2, y1: 2, pieces: [{ f: (x) => Math.sqrt(x), from: 0, to: 3.4, n: 140 }, { f: (x) => -Math.sqrt(x), from: 0, to: 3.4, n: 140 }] } },
        { name: 'About another vertical line', condition: 'The graph is a mirror image on either side of the line.', example: '$(x - 3)^2$ is symmetric about $x = 3$',
          sketch: { x0: 0, x1: 6, y0: -0.6, y1: 2.4, vlines: [3], pieces: [{ f: (x) => 0.3 * (x - 3) * (x - 3), from: 0, to: 6 }] } }
      ] }
    ]
  }
};

const tx_monotonicKinds = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { branchIf: 'always' },
  tree: {
    root: { name: 'Monotonic function', sub: 'moves in only one direction across its entire domain' },
    branches: [
      { condition: 'increasing', leaves: [
        { name: 'Monotonically increasing', condition: '$a < b \\implies f(a) \\leq f(b)$' },
        { name: 'Strictly monotonically increasing', condition: '$a < b \\implies f(a) < f(b)$', example: '$e^x$, and $\\ln(x)$ on its domain' }
      ] },
      { condition: 'decreasing', leaves: [
        { name: 'Monotonically decreasing', condition: '$a < b \\implies f(a) \\geq f(b)$' },
        { name: 'Strictly monotonically decreasing', condition: '$a < b \\implies f(a) > f(b)$', example: '$-x^3$' }
      ] }
    ]
  },
  note: { label: 'Strict means one-to-one', text: 'Strictly monotonic functions never produce the same output twice, so they have inverses. A constant function such as $f(x) = 3$ is both non-decreasing and non-increasing.' }
};

const tx_boundednessKinds = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'Boundedness of a function', sub: 'do the outputs stay below, above, or inside finite values?' },
    branches: [
      { leaves: [
        { name: 'Bounded above', condition: 'There is a number $M$ such that $f(x) \\leq M$ for all $x$ in the domain.', example: 'the graph never rises above the line $y = M$' },
        { name: 'Bounded below', condition: 'There is a number $m$ such that $f(x) \\geq m$ for all $x$ in the domain.', example: '$x^2$ is bounded below by $0$ but not above' },
        { name: 'Bounded', condition: 'Bounded both above and below: the outputs stay within a finite strip.', example: '$\\sin(x)$, and $\\dfrac{1}{1 + x^2}$' },
        { name: 'Unbounded in both directions', condition: 'No bound above and no bound below.', example: '$f(x) = x$' }
      ] }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Properties at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"What it means","type":"text"},{"id":"c2","name":"Visual signature on the graph","type":"text"}],"items":[{"id":"r1","name":"Even","values":{"c1":"f(−x) = f(x) for every x in the domain","c2":"mirror symmetry about the y-axis"}},{"id":"r2","name":"Odd","values":{"c1":"f(−x) = −f(x) for every x in the domain","c2":"point symmetry about the origin"}},{"id":"r3","name":"One-to-one","values":{"c1":"distinct inputs always give distinct outputs","c2":"passes the horizontal line test"}},{"id":"r4","name":"Onto","values":{"c1":"range covers the entire codomain","c2":"every horizontal line at a codomain height meets the graph"}},{"id":"r5","name":"Bijective","values":{"c1":"both one-to-one and onto","c2":"every horizontal line at a codomain height meets the graph exactly once"}},{"id":"r6","name":"Increasing on (a, b)","values":{"c1":"larger inputs yield larger outputs on that interval","c2":"curve rises from left to right on (a, b)"}},{"id":"r7","name":"Decreasing on (a, b)","values":{"c1":"larger inputs yield smaller outputs on that interval","c2":"curve falls from left to right on (a, b)"}},{"id":"r8","name":"Monotonic","values":{"c1":"moves in only one direction over the whole domain","c2":"curve never reverses — always rising or always falling"}},{"id":"r9","name":"Bounded","values":{"c1":"outputs stay within a fixed interval [m, M]","c2":"graph confined between two horizontal lines"}},{"id":"r10","name":"Local extremum","values":{"c1":"a peak or valley relative to nearby points","c2":"turning point where curve switches direction"}},{"id":"r11","name":"Absolute extremum","values":{"c1":"the overall highest or lowest output on the entire domain","c2":"the highest peak or lowest valley anywhere on the curve"}},{"id":"r12","name":"Continuous","values":{"c1":"no breaks anywhere on the domain","c2":"curve can be drawn without lifting the pencil"}},{"id":"r13","name":"Has an asymptote","values":{"c1":"approaches a line at extremes or near a singular point","c2":"curve gets arbitrarily close to a vertical, horizontal, or slanted line"}},{"id":"r14","name":"Periodic","values":{"c1":"f(x + p) = f(x) for some p > 0","c2":"a single pattern repeats unchanged every p units"}},{"id":"r15","name":"Has a zero at c","values":{"c1":"f(c) = 0","c2":"curve crosses or touches the x-axis at x = c"}},{"id":"r16","name":"Concave up","values":{"c1":"rate of change is increasing on the interval","c2":"curve bends upward — bowl-shaped"}},{"id":"r17","name":"Concave down","values":{"c1":"rate of change is decreasing on the interval","c2":"curve bends downward — arch-shaped"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj13Table ("Asymptotes"); converted from the table's own cells.
const fm_obj13Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Form of the line","type":"text"},{"id":"c2","name":"When it occurs","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Vertical","values":{"c1":"x = a","c2":"f(x) → ±∞ as x → a; met at most once, usually not at all","c3":"f(x) = 1 ⁄ (x − 2) at x = 2"}},{"id":"r2","name":"Horizontal","values":{"c1":"y = L","c2":"f(x) → L as x → ±∞; may be crossed","c3":"f(x) = 1 ⁄ x has y = 0"}},{"id":"r3","name":"Oblique (slant)","values":{"c1":"y = mx + b","c2":"rational with numerator degree exactly one above denominator","c3":"f(x) = (x² + 1) ⁄ x has y = x"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Types of Discontinuities"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"What happens at the point","type":"text"},{"id":"c2","name":"Recoverable?","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Removable (hole)","values":{"c1":"limit exists but the function is undefined or differently valued there","c2":"yes — redefine f at the point","c3":"(x² − 1) ⁄ (x − 1) at x = 1"}},{"id":"r2","name":"Jump","values":{"c1":"left and right limits both exist but differ","c2":"no — the gap is structural","c3":"step or piecewise functions at a boundary"}},{"id":"r3","name":"Infinite","values":{"c1":"function diverges to ±∞ near the point","c2":"no — produces a vertical asymptote","c3":"1 ⁄ x at x = 0"}},{"id":"r4","name":"Oscillating","values":{"c1":"function oscillates infinitely without settling to any limit","c2":"no — no limit exists","c3":"sin(1 ⁄ x) near x = 0"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Absolute Extrema"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Scope","type":"text"},{"id":"c3","name":"Existence guarantee","type":"text"}],"items":[{"id":"r1","name":"Local max / min","values":{"c1":"f(c) is the largest / smallest value among nearby points","c2":"a neighborhood of c","c3":"none in general — depends on the function"}},{"id":"r2","name":"Absolute (global) max / min","values":{"c1":"f(c) is the largest / smallest value the function ever takes","c2":"the entire domain","c3":"guaranteed for continuous f on a closed, bounded interval (Extreme Value Theorem)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Bijective Functions"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Graphical test","type":"text"},{"id":"c3","name":"Example (from ℝ to ℝ)","type":"text"}],"items":[{"id":"r1","name":"One-to-one (injective)","values":{"c1":"distinct inputs always give distinct outputs","c2":"horizontal line test — every horizontal line meets the graph at most once","c3":"f(x) = 2x + 5"}},{"id":"r2","name":"Onto (surjective)","values":{"c1":"every element of the codomain is achieved as an output","c2":"every horizontal line at a codomain height meets the graph at least once","c3":"f(x) = x³"}},{"id":"r3","name":"Bijective","values":{"c1":"both injective and surjective — a perfect pairing","c2":"every horizontal line at a codomain height meets the graph exactly once","c3":"f(x) = 3x − 7"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Properties at a Glance"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Category","features":[{"id":"c1","name":"Algebraic test on f(−x)","type":"text"},{"id":"c2","name":"Graphical symmetry","type":"text"},{"id":"c3","name":"Examples","type":"text"}],"items":[{"id":"r1","name":"Even","values":{"c1":"f(−x) = f(x)","c2":"mirror symmetry about the y-axis","c3":"x², x⁴, |x|, cos(x)"}},{"id":"r2","name":"Odd","values":{"c1":"f(−x) = −f(x)","c2":"point symmetry about the origin","c3":"x, x³, x⁵, sin(x)"}},{"id":"r3","name":"Neither","values":{"c1":"result matches neither f(x) nor −f(x)","c2":"no symmetry of either type","c3":"x² + x, eˣ, ln(x)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Tell if a function is even, odd or neither", href: "/functions/methods/even-odd-test", desc: "Check that the domain is symmetric, simplify $f(-x)$, and compare it with $f(x)$ and $-f(x)$.", level: "composite", here: "#1" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Find the intercepts of a function", href: "/functions/methods/find-intercepts", desc: "Evaluate $f(0)$ for the $y$-intercept; solve $f(x) = 0$ for the $x$-intercepts and keep the solutions in the domain.", level: "composite" },
      { skill: "Analyze a function", href: "/functions/methods/analyze-function", desc: "Work through domain, intercepts, symmetry, rise and fall, turning points, end behavior and range in a fixed order.", level: "composite" },
      { skill: "Graph a transformed function", href: "/functions/methods/graph-transformations", desc: "Start from the parent graph, read $a$, $b$, $h$, $k$ from $a f(b(x - h)) + k$, and move key points.", level: "composite" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import FactWidget from '@/app/components/page-components/learning-widgets/fact-widget/FactWidget'

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/functions/properties')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/functions/properties')

  const keyWords=[
    'properties of functions',
    'even odd functions',
    'function symmetry',
    'one-to-one function',
    'increasing decreasing functions',
    'function continuity',
    'asymptotes',
    'end behavior of functions',
    'local extrema',
    'function zeros',
    'monotonic functions',
    'concavity',
    'bounded functions',
    'periodic functions',
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — comparison: even / odd / neither
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Category</th>
      <th style="${tableHeaders.comparison}">Algebraic test on f(−x)</th>
      <th style="${tableHeaders.comparison}">Graphical symmetry</th>
      <th style="${tableHeaders.comparison}">Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror symmetry about the y-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x², x⁴, |x|, cos(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = −f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point symmetry about the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x, x³, x⁵, sin(x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Neither</td>
      <td style="padding: 12px 15px; color: #34495e;">result matches neither f(x) nor −f(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">no symmetry of either type</td>
      <td style="padding: 12px 15px; color: #34495e;">x² + x, eˣ, ln(x)</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — comparison: injective / surjective / bijective
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Property</th>
      <th style="${tableHeaders.comparison}">Definition</th>
      <th style="${tableHeaders.comparison}">Graphical test</th>
      <th style="${tableHeaders.comparison}">Example (from ℝ to ℝ)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-to-one (injective)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct inputs always give distinct outputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line test — every horizontal line meets the graph at most once</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 2x + 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Onto (surjective)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every element of the codomain is achieved as an output</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph at least once</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x³</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Bijective</td>
      <td style="padding: 12px 15px; color: #34495e;">both injective and surjective — a perfect pairing</td>
      <td style="padding: 12px 15px; color: #34495e;">every horizontal line at a codomain height meets the graph exactly once</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) = 3x − 7</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — comparison: local vs absolute extrema
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Type</th>
      <th style="${tableHeaders.comparison}">Definition</th>
      <th style="${tableHeaders.comparison}">Scope</th>
      <th style="${tableHeaders.comparison}">Existence guarantee</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local max / min</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(c) is the largest / smallest value among nearby points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a neighborhood of c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none in general — depends on the function</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Absolute (global) max / min</td>
      <td style="padding: 12px 15px; color: #34495e;">f(c) is the largest / smallest value the function ever takes</td>
      <td style="padding: 12px 15px; color: #34495e;">the entire domain</td>
      <td style="padding: 12px 15px; color: #34495e;">guaranteed for continuous f on a closed, bounded interval (Extreme Value Theorem)</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: four types of discontinuity
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">What happens at the point</th>
      <th style="${tableHeaders.aggregation}">Recoverable?</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Removable (hole)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">limit exists but the function is undefined or differently valued there</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — redefine f at the point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x² − 1) ⁄ (x − 1) at x = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Jump</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">left and right limits both exist but differ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — the gap is structural</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step or piecewise functions at a boundary</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Infinite</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function diverges to ±∞ near the point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no — produces a vertical asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ x at x = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Oscillating</td>
      <td style="padding: 12px 15px; color: #34495e;">function oscillates infinitely without settling to any limit</td>
      <td style="padding: 12px 15px; color: #34495e;">no — no limit exists</td>
      <td style="padding: 12px 15px; color: #34495e;">sin(1 ⁄ x) near x = 0</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — aggregation: three types of asymptotes
  const obj13Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Form of the line</th>
      <th style="${tableHeaders.aggregation}">When it occurs</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) → ±∞ as x → a; met at most once, usually not at all</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1 ⁄ (x − 2) at x = 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = L</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) → L as x → ±∞; may be crossed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1 ⁄ x has y = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Oblique (slant)</td>
      <td style="padding: 12px 15px; color: #34495e;">y = mx + b</td>
      <td style="padding: 12px 15px; color: #34495e;">rational with numerator degree exactly one above denominator</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) = (x² + 1) ⁄ x has y = x</td>
    </tr>
  </tbody>
</table>
`

  // obj19 — summary capstone: all properties at a glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Property</th>
      <th style="${tableHeaders.summary}">What it means</th>
      <th style="${tableHeaders.summary}">Visual signature on the graph</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = f(x) for every x in the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror symmetry about the y-axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x) = −f(x) for every x in the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point symmetry about the origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-to-one</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct inputs always give distinct outputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">passes the horizontal line test</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Onto</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range covers the entire codomain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bijective</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both one-to-one and onto</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every horizontal line at a codomain height meets the graph exactly once</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing on (a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">larger inputs yield larger outputs on that interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve rises from left to right on (a, b)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decreasing on (a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">larger inputs yield smaller outputs on that interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve falls from left to right on (a, b)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">moves in only one direction over the whole domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve never reverses — always rising or always falling</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bounded</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outputs stay within a fixed interval [m, M]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph confined between two horizontal lines</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local extremum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a peak or valley relative to nearby points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turning point where curve switches direction</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute extremum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the overall highest or lowest output on the entire domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the highest peak or lowest valley anywhere on the curve</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no breaks anywhere on the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve can be drawn without lifting the pencil</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Has an asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">approaches a line at extremes or near a singular point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve gets arbitrarily close to a vertical, horizontal, or slanted line</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Periodic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x + p) = f(x) for some p &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single pattern repeats unchanged every p units</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Has a zero at c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(c) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve crosses or touches the x-axis at x = c</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Concave up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rate of change is increasing on the interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve bends upward — bowl-shaped</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Concave down</td>
      <td style="padding: 12px 15px; color: #34495e;">rate of change is decreasing on the interval</td>
      <td style="padding: 12px 15px; color: #34495e;">curve bends downward — arch-shaped</td>
    </tr>
  </tbody>
</table>
`


// const sectionsContent = {

//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Symmetry & Type
 
// • [Even Function](!/functions/definitions#even_function) — $f(-x) = f(x)$, mirror symmetry about the $y$-axis
// • [Odd Function](!/functions/definitions#odd_function) — $f(-x) = -f(x)$, rotational symmetry about the origin
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs produce distinct outputs
 
// ## Behavior
 
// • [Increasing Function](!/functions/definitions#increasing_function) — output rises as input grows
// • [Decreasing Function](!/functions/definitions#decreasing_function) — output falls as input grows
// • [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
// • [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
// ## Structure
 
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$; determines sign changes
// • [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `Even and Odd Functions`,
//     content: `A function is even if $f(-x) = f(x)$ for every $x$ in its [domain](!/functions/domain). Replacing $x$ with $-x$ leaves the output unchanged. The [graph](!/functions/graphs) is symmetric about the $y$-axis — the left half mirrors the right.

// The function $f(x) = x^2$ is even: $f(-x) = (-x)^2 = x^2 = f(x)$. So are $f(x) = |x|$, $f(x) = x^4$, and $f(x) = \\cos(x)$.

// A function is odd if $f(-x) = -f(x)$ for every $x$ in its domain. Replacing $x$ with $-x$ negates the output. The graph is symmetric about the origin — rotating it $180°$ around the origin produces the same curve.

// The function $f(x) = x^3$ is odd: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So are $f(x) = x$, $f(x) = x^5$, and $f(x) = \\sin(x)$.

// To test algebraically: substitute $-x$ for $x$, simplify, and compare to $f(x)$ and $-f(x)$. If the result equals $f(x)$, the function is even. If it equals $-f(x)$, the function is odd. If neither, the function is neither even nor odd.

// Most functions fall into the third category. The function $f(x) = x^2 + x$ satisfies $f(-x) = x^2 - x$, which equals neither $f(x)$ nor $-f(x)$.

// For a function to be even or odd, its domain must be symmetric about the origin — if $x$ is in the domain, so is $-x$.

// The table below collects the three possible outcomes with the algebraic test, the graphical symmetry it implies, and a few examples for each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Symmetry`,
//     content: `Symmetry describes when one part of a graph determines another through reflection or rotation.

// A graph symmetric about the $y$-axis has the property that the point $(x, y)$ lies on the graph if and only if $(-x, y)$ does. Every point on the right has a mirror image on the left. This is the graphical signature of even functions.

// A graph symmetric about the origin has the property that $(x, y)$ lies on the graph if and only if $(-x, -y)$ does. Every point has a counterpart obtained by rotating $180°$ around the origin. This is the graphical signature of odd functions.

// A graph symmetric about the $x$-axis would have $(x, y)$ on the graph whenever $(x, -y)$ is. But such a curve fails the vertical line test — it cannot represent a function, since one $x$-value would correspond to two $y$-values.

// Symmetry about other vertical lines is possible. The parabola $f(x) = (x - 3)^2$ is symmetric about the line $x = 3$. Its vertex lies on this axis of symmetry, and the graph is a mirror image on either side.

// Recognizing symmetry simplifies [graphing](!/functions/graphs). For an even function, plotting the right half determines the left. For an odd function, plotting one portion determines the symmetric portion.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `One-to-One Functions`,
//     content: `A function is one-to-one (or injective) if different inputs always produce different outputs. No two $x$-values share the same $y$-value. Equivalently, if $f(a) = f(b)$, then $a = b$.

// The function $f(x) = 2x + 5$ is one-to-one. If $2a + 5 = 2b + 5$, then $a = b$. Every output comes from exactly one input.

// The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. Both $f(3) = 9$ and $f(-3) = 9$ — two different inputs produce the same output.

// The horizontal line test identifies one-to-one functions graphically. If every horizontal line intersects the graph at most once, the function is one-to-one. If any horizontal line crosses twice or more, it is not.

// One-to-one functions are precisely those that have [inverse functions](!/functions/inverse). Because each output comes from a unique input, the process can be reversed — given an output, identify the input that produced it. This reversal defines the inverse.

// A function that is not one-to-one can become one-to-one by restricting its domain. The function $f(x) = x^2$ restricted to $[0, \\infty)$ is one-to-one: positive inputs produce distinct outputs. This restriction enables defining $\\sqrt{x}$ as its inverse.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Onto Functions`,
//     content: `A function is onto (or surjective) if every element of the codomain is actually achieved as an output. The [range](!/functions/range) equals the codomain — nothing in the target set is missed.

// Whether a function is onto depends on how the codomain is defined. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain $\\mathbb{R}$ but never appear as outputs. The same function from $\\mathbb{R}$ to $[0, \\infty)$ is onto: every non-negative number is the square of some real number.

// The horizontal line test has a variant for onto: every horizontal line at a $y$-value in the codomain must intersect the graph at least once.

// The function $f(x) = e^x$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto — outputs are always positive. From $\\mathbb{R}$ to $(0, \\infty)$, it is onto — every positive number is $e^x$ for some $x$.

// The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto. Every real number is the cube of some real number.

// In elementary algebra, codomain is often implicitly taken to be all real numbers, and the focus falls on range rather than the onto property. The distinction becomes important in abstract mathematics and formal definitions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Bijective Functions`,
//     content: `A function is bijective if it is both one-to-one and onto. Every element of the codomain is achieved exactly once. There is a perfect pairing between domain and codomain — each input corresponds to exactly one output, and each output corresponds to exactly one input.

// The function $f(x) = 3x - 7$ from $\\mathbb{R}$ to $\\mathbb{R}$ is bijective. It is one-to-one: different inputs give different outputs. It is onto: every real number is $3x - 7$ for some $x$.

// The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is neither one-to-one nor onto, hence not bijective.

// The function $f(x) = x^2$ from $[0, \\infty)$ to $[0, \\infty)$ is bijective. Restricting the domain made it one-to-one; restricting the codomain to match the range made it onto.

// Bijective functions have [inverses](!/functions/inverse) that are also bijective. The inverse reverses the pairing: if $f(a) = b$, then $f^{-1}(b) = a$. Both functions establish the same one-to-one correspondence, just read in opposite directions.

// Bijections are fundamental in counting arguments. Two sets have the same size if and only if there exists a bijection between them.

// The table below sets the three related properties — one-to-one, onto, and bijective — side by side, each compared against the others by definition, graphical test, and a typical example.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Increasing and Decreasing`,
//     content: `A function is increasing on an interval if larger inputs produce larger outputs throughout that interval. For any $a$ and $b$ in the interval with $a < b$, we have $f(a) < f(b)$. The graph rises from left to right.

// A function is decreasing on an interval if larger inputs produce smaller outputs. For $a < b$, we have $f(a) > f(b)$. The graph falls from left to right.

// Strictly increasing and strictly decreasing emphasize that the inequality is strict — equal outputs are not allowed. Non-decreasing means $f(a) \\leq f(b)$ when $a < b$, permitting flat segments. Non-increasing means $f(a) \\geq f(b)$, also permitting flat segments.

// The function $f(x) = x^3$ is strictly increasing on $(-\\infty, \\infty)$. The function $f(x) = -x$ is strictly decreasing everywhere.

// The function $f(x) = x^2$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$. It switches direction at the vertex.

// Increasing and decreasing intervals are expressed using $x$-values, describing portions of the domain. The statement "increasing on $(2, 5)$" means that within this interval, the graph rises.

// Determining these intervals from a graph is visual: trace the curve and note where it rises, where it falls. From an equation, calculus provides systematic methods; in algebra, analyzing the structure of the formula often suffices.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Monotonic Functions`,
//     content: `A function is monotonic if it moves in only one direction — always increasing or always decreasing — across its entire domain. It never reverses course.

// A monotonically increasing function satisfies $a < b \\implies f(a) \\leq f(b)$ for all $a, b$ in the domain. A strictly monotonically increasing function satisfies $a < b \\implies f(a) < f(b)$.

// A monotonically decreasing function satisfies $a < b \\implies f(a) \\geq f(b)$. A strictly monotonically decreasing function satisfies $a < b \\implies f(a) > f(b)$.

// Examples of monotonic functions: $f(x) = e^x$ (strictly increasing), $f(x) = \\ln(x)$ (strictly increasing on its domain), $f(x) = -x^3$ (strictly decreasing), $f(x) = 3$ (constant, hence both non-decreasing and non-increasing).

// Monotonic functions are always one-to-one (unless constant). Because they never produce the same output twice (in the strict case), they have [inverses](!/functions/inverse). This is why exponential functions have logarithmic inverses — both are strictly monotonic.

// Many functions are monotonic on pieces of their domain but not overall. The function $f(x) = \\sin(x)$ increases on some intervals and decreases on others. It is not monotonic on $\\mathbb{R}$, but it is strictly increasing on $[-\\pi/2, \\pi/2]$, enabling the definition of $\\arcsin$ on that restricted domain.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Boundedness`,
//     content: `A function is bounded above if its outputs never exceed some finite value. There exists a number $M$ such that $f(x) \\leq M$ for all $x$ in the domain. The graph never rises above the horizontal line $y = M$.

// A function is bounded below if its outputs are never less than some finite value. There exists a number $m$ such that $f(x) \\geq m$ for all $x$ in the domain. The graph never falls below $y = m$.

// A function is bounded if it is bounded both above and below — its outputs stay within a finite strip.

// The function $f(x) = \\sin(x)$ is bounded: $-1 \\leq \\sin(x) \\leq 1$ for all $x$. The function $f(x) = x^2$ is bounded below (by $0$) but not above — it grows without limit. The function $f(x) = x$ is unbounded in both directions.

// The function $f(x) = \\dfrac{1}{1 + x^2}$ is bounded: $0 < f(x) \\leq 1$ for all $x$.

// Boundedness constrains the [range](!/functions/range). A function bounded above has range with a finite supremum; a function bounded below has range with a finite infimum. A bounded function has range contained in some finite interval.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Local Extrema`,
//     content: `A local maximum occurs at $x = c$ if $f(c) \\geq f(x)$ for all $x$ near $c$. The function reaches a peak at $c$ relative to its immediate neighborhood — it may be exceeded elsewhere, but not nearby.

// A local minimum occurs at $x = c$ if $f(c) \\leq f(x)$ for all $x$ near $c$. The function reaches a valley at $c$ relative to its immediate neighborhood.

// Together, local maxima and local minima are called local extrema.

// On a [graph](!/functions/graphs), local maxima appear as peaks — points where the curve rises and then falls. Local minima appear as valleys — points where the curve falls and then rises.

// The function $f(x) = x^3 - 3x$ has a local maximum at $x = -1$ (where $f(-1) = 2$) and a local minimum at $x = 1$ (where $f(1) = -2$). Between these points, the function decreases.

// Local extrema occur at turning points — places where the function switches between increasing and decreasing. They can also occur at endpoints of a closed domain, where the function might achieve a high or low relative to the interior.

// Finding local extrema algebraically is a central problem in calculus. In algebra, analyzing the structure of specific function types — vertices of parabolas, critical points of cubics — provides the answer.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Absolute Extrema`,
//     content: `The absolute maximum (or global maximum) of a function is the largest value it achieves anywhere on its domain. If $f(c)$ is the absolute maximum, then $f(c) \\geq f(x)$ for every $x$ in the domain.

// The absolute minimum (or global minimum) is the smallest value achieved anywhere on the domain. If $f(c)$ is the absolute minimum, then $f(c) \\leq f(x)$ for every $x$ in the domain.

// Absolute extrema are the overall champions — the highest peak and lowest valley across the entire function, not just in a neighborhood.

// Not every function has absolute extrema. The function $f(x) = x$ on $(-\\infty, \\infty)$ has no maximum or minimum — it extends without bound in both directions. The function $f(x) = 1/x$ on $(0, 1)$ approaches infinity as $x \\to 0^+$ and approaches $1$ as $x \\to 1^-$, but achieves neither limit.

// On a closed, bounded interval, a continuous function always achieves both an absolute maximum and an absolute minimum. This is the Extreme Value Theorem. The extrema occur either at local extrema within the interval or at the endpoints.

// To find absolute extrema on $[a, b]$: identify all local extrema in $(a, b)$, evaluate the function at these points and at the endpoints $a$ and $b$, and compare to find the largest and smallest values.

// The table below contrasts the two notions of extremum — local relative to a neighborhood, absolute relative to the entire domain — and shows when each is guaranteed to exist.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Continuity`,
//     content: `A function is continuous at a point if its graph has no break there — no jump, no hole, no explosion to infinity. Intuitively, the graph can be drawn through that point without lifting the pencil.

// Formally, $f$ is continuous at $x = c$ if three conditions hold: $f(c)$ is defined, the limit of $f(x)$ as $x \\to c$ exists, and the limit equals $f(c)$. The output at $c$ matches what the nearby outputs predict.

// A function is continuous on an interval if it is continuous at every point in that interval. A function is continuous everywhere if it is continuous on its entire domain.

// Polynomials are continuous everywhere. Rational functions are continuous wherever defined — at every point except where the denominator is zero. Exponential, logarithmic, and trigonometric functions are continuous on their domains.

// Continuity guarantees certain behaviors. A continuous function on a closed interval achieves its maximum and minimum values. A continuous function that is negative at one point and positive at another must cross zero somewhere in between (Intermediate Value Theorem).

// Most functions encountered in elementary mathematics are continuous on their domains. Discontinuities, when they occur, are special events worth noting and classifying.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Types of Discontinuities`,
//     content: `When continuity fails, the type of failure is classified by what goes wrong.

// A removable discontinuity (or hole) occurs when the limit exists but the function is either undefined or has a different value at that point. The graph has a single missing point — a hole that could be "filled in" by redefining the function there. The function $f(x) = \\dfrac{x^2 - 1}{x - 1}$ has a removable discontinuity at $x = 1$.

// A jump discontinuity occurs when the left-hand limit and right-hand limit both exist but differ. The function jumps from one value to another. [Piecewise functions](!/functions/piecewise) often have jump discontinuities at the boundaries between pieces.

// An infinite discontinuity occurs when the function approaches infinity (or negative infinity) as $x$ approaches some value. This manifests as a vertical asymptote. The function $f(x) = 1/x$ has an infinite discontinuity at $x = 0$.

// An oscillating discontinuity occurs when the function oscillates infinitely often near a point without settling to any limit. The function $f(x) = \\sin(1/x)$ near $x = 0$ is the classic example.

// Identifying the type of discontinuity guides how to handle it — removable discontinuities can be eliminated by redefining the function; others cannot. The table below collects the four standard discontinuity types with the behavior that defines each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Asymptotes`,
//     content: `An asymptote is a line that a graph approaches but typically never reaches. Asymptotes describe limiting behavior — what happens as the function extends toward infinity or toward an undefined point.

// A vertical asymptote is a vertical line $x = a$ that the graph approaches as outputs explode toward $\\pm\\infty$. The function $f(x) = 1/(x - 2)$ has a vertical asymptote at $x = 2$. As $x \\to 2$, the outputs grow without bound.

// A horizontal asymptote is a horizontal line $y = L$ that the graph approaches as $x \\to \\infty$ or $x \\to -\\infty$. The function $f(x) = 1/x$ has horizontal asymptote $y = 0$. As $x$ grows large, the outputs approach zero.

// An oblique (or slant) asymptote is a non-horizontal line $y = mx + b$ that the graph approaches as $x \\to \\pm\\infty$. This occurs in rational functions when the numerator's degree exceeds the denominator's degree by exactly one. The function $f(x) = \\dfrac{x^2 + 1}{x}$ has oblique asymptote $y = x$.

// A function can cross a horizontal or oblique asymptote; it describes limiting behavior, not a barrier. A function never crosses a vertical asymptote — the function is undefined there.

// Asymptotes shape the large-scale structure of a graph, providing guidelines the curve follows at its extremes. The table below collects the three asymptote types with the form of the line, the condition that produces them, and a worked example.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `End Behavior`,
//     content: `End behavior describes how $f(x)$ behaves as $x$ moves toward positive or negative infinity — the far right and far left of the [graph](!/functions/graphs).

// The notation $f(x) \\to L$ as $x \\to \\infty$ means the outputs approach the value $L$ as $x$ grows without bound. If $L$ is finite, this indicates a horizontal asymptote.

// The notation $f(x) \\to \\infty$ as $x \\to \\infty$ means the outputs grow without bound — the graph rises indefinitely on the right.

// For polynomials, end behavior is determined by the leading term. The function $f(x) = 3x^4 - 5x^2 + 2$ behaves like $3x^4$ for large $|x|$: rising on both ends since the degree is even and the leading coefficient is positive.

// For rational functions, compare the degrees of numerator and denominator. If the numerator has lower degree, $f(x) \\to 0$. If degrees are equal, $f(x)$ approaches the ratio of leading coefficients. If the numerator has higher degree, $f(x)$ is unbounded.

// For exponential functions, $a^x \\to \\infty$ as $x \\to \\infty$ when $a > 1$, and $a^x \\to 0$ as $x \\to \\infty$ when $0 < a < 1$.

// End behavior provides the frame for the entire graph — knowing where the curve ultimately goes constrains what can happen in between.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj15: {
//     title: `Periodicity`,
//     content: `A function is periodic if it repeats its values at regular intervals. There exists a positive number $p$ such that $f(x + p) = f(x)$ for all $x$ in the domain. The graph shows the same pattern cycling endlessly.

// The smallest such $p$ is called the fundamental period (or simply the period). The function $f(x) = \\sin(x)$ has period $2\\pi$: the wave from $0$ to $2\\pi$ repeats identically thereafter.

// Periodic functions have bounded [range](!/functions/range) — the repeating pattern confines outputs to a fixed interval. The sine and cosine functions have range $[-1, 1]$.

// The amplitude measures half the vertical distance between maximum and minimum values. For $f(x) = \\sin(x)$, the amplitude is $1$. For $f(x) = 3\\sin(x)$, the amplitude is $3$.

// Periodic functions model cyclic phenomena: sound waves, tides, seasons, heartbeats, alternating current. The period corresponds to the duration of one cycle; the amplitude corresponds to the intensity of oscillation.

// Not all functions are periodic. Polynomials, exponentials, and logarithms never repeat exactly. Linear combinations of periodic functions with incommensurable periods can produce non-periodic behavior.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj16: {
//     title: `Zeros and Roots`,
//     content: `A zero of a function is an input value where the output equals zero: $f(c) = 0$. Zeros are also called roots of the function.

// Graphically, zeros are $x$-intercepts — points where the curve crosses or touches the horizontal axis.

// Finding zeros means solving the equation $f(x) = 0$. For $f(x) = x^2 - 5x + 6$, the zeros are the solutions to $x^2 - 5x + 6 = 0$. Factoring gives $(x - 2)(x - 3) = 0$, so the zeros are $x = 2$ and $x = 3$.

// The multiplicity of a zero refers to how many times the corresponding factor appears. If $f(x) = (x - 2)^3(x + 1)$, then $x = 2$ is a zero of multiplicity $3$ and $x = -1$ is a zero of multiplicity $1$.

// Multiplicity affects graph behavior. A zero of odd multiplicity crosses the axis — the graph passes through. A zero of even multiplicity touches the axis and turns back — the graph bounces off.

// Zeros are fundamental in equation solving, factoring, and sign analysis. Knowing where the function equals zero divides the domain into intervals where the function is positive or negative.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj17: {
//     title: `Average Rate of Change`,
//     content: `The average rate of change of a function over an interval $[a, b]$ measures how much the output changes per unit of input:

// $$\\text{Average rate of change} = \\frac{f(b) - f(a)}{b - a}$$

// This is the slope of the secant line connecting the points $(a, f(a))$ and $(b, f(b))$ on the [graph](!/functions/graphs).

// For $f(x) = x^2$ on $[1, 3]$:

// $$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4$$

// The function increases by an average of $4$ units in output for each unit of input over this interval.

// Average rate of change has units: output units per input unit. If $f(t)$ gives position in meters after $t$ seconds, the average rate of change is average velocity in meters per second.

// A positive average rate indicates overall increase over the interval. A negative rate indicates overall decrease. Zero means the function returns to its starting value — though it may have varied in between.

// Average rate of change over shrinking intervals approaches the instantaneous rate of change — the derivative — which is the focus of calculus. In algebra, the average rate provides a coarse measure of how fast a function changes.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj18: {
//     title: `Concavity`,
//     content: `Concavity describes how a curve bends — whether it curves upward like a bowl or downward like an arch.

// A function is concave up on an interval if its graph bends upward: it lies above its tangent lines, and the rate of change is increasing. A concave-up curve holds water if imagined as a bowl.

// A function is concave down on an interval if its graph bends downward: it lies below its tangent lines, and the rate of change is decreasing. A concave-down curve spills water.

// An inflection point is where concavity changes — where the curve switches from bending up to bending down, or vice versa. The cubic $f(x) = x^3$ has an inflection point at the origin: concave down for $x < 0$, concave up for $x > 0$.

// Visually, concavity is detected by the curve's shape. A parabola opening upward is entirely concave up. A parabola opening downward is entirely concave down. Cubics and higher-degree polynomials may have regions of both types.

// Concavity affects how well a linear approximation fits a curve. Concave-up regions curve away from tangent lines in one direction; concave-down regions curve away in the other.

// Full analysis of concavity uses calculus — specifically, the second derivative. In algebra, recognizing concavity provides qualitative understanding of graph shape.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj19: {
//     title: `Properties at a Glance`,
//     content: `The properties covered on this page describe distinct facets of a function's character — its symmetry, its monotonicity, its boundaries, its limits, its turning points, and the shape of its bending. The table below collects each property with a one-line summary of what it means and the visual signature that reveals it on a graph — useful as a reference card or as a checklist when analyzing an unfamiliar function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }



// Concept introduction (section 1, "Even and Odd Functions") — template D,
// comparison. Running instance: x², x³ and x² + x evaluated at 2 and −2. Old
// obj1 text is kept in sectionsContent.obj1, unused; its passages, two formula
// boxes and links, rule box, pitfall, obj1Table, the odd demo frame and its
// line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciFlipTable = ciTableOpen(['f(x)', 'f(2)', 'f(−2)', 'what flipping the input did']) +
  ciRow(['x²', '4', '4', 'nothing: same output']) +
  ciRow(['x³', '8', '−8', 'negated the output'], { shade: true }) +
  ciRow(['x² + x', '6', '2', 'neither'], { last: true, color: '#a4243b', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0 : {
  title: `Key Terms`,
  content: `
## Symmetry & Type
 
• [Even Function](!/functions/definitions#even_function) — $f(-x) = f(x)$, mirror symmetry about the $y$-axis
• [Odd Function](!/functions/definitions#odd_function) — $f(-x) = -f(x)$, rotational symmetry about the origin
• [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs produce distinct outputs
 
## Behavior
 
• [Increasing Function](!/functions/definitions#increasing_function) — output rises as input grows
• [Decreasing Function](!/functions/definitions#decreasing_function) — output falls as input grows
• [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
• [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
## Structure
 
• [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$; determines sign changes
• [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `Even and Odd Functions`,
    content: `A function is even if its output is unchanged under negation of the input, for every $x$ in its [domain](!/functions/domain):

@academic[formula_callout:Even Function Test
$$f(-x) = f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
/functions/formulas#even_function_test]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The [graph](!/functions/graphs) is symmetric about the $y$-axis — the left half mirrors the right.

The function $f(x) = x^2$ is even: $f(-x) = (-x)^2 = x^2 = f(x)$. So are $f(x) = |x|$, $f(x) = x^4$, and $f(x) = \\cos(x)$.

A function is odd if its output is negated when the input is negated:

@academic[formula_callout:Odd Function Test
$$f(-x) = -f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
/functions/formulas#odd_function_test]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The graph is symmetric about the origin — rotating it $180°$ around the origin produces the same curve.

The function $f(x) = x^3$ is odd: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So are $f(x) = x$, $f(x) = x^5$, and $f(x) = \\sin(x)$.

To test algebraically: substitute $-x$ for $x$, simplify, and compare to $f(x)$ and $-f(x)$. If the result equals $f(x)$, the function is even. If it equals $-f(x)$, the function is odd. If neither, the function is neither even nor odd.

Most functions fall into the third category. The function $f(x) = x^2 + x$ satisfies $f(-x) = x^2 - x$, which equals neither $f(x)$ nor $-f(x)$.

@academic[pitfall,aside:true,width:35%:Judging by the exponents alone
Calling $f(x) = x^3 + 1$ odd because its power is odd fails the test: $f(-x) = -x^3 + 1$, while $-f(x) = -x^3 - 1$. The constant does not change sign, so $f$ is neither even nor odd.
[Read more](!#pitfall-judging-by-the-exponents-alone)]@

For polynomials the substitution can be read term by term, since $(-x)^n = x^n$ when $n$ is even and $(-x)^n = -x^n$ when $n$ is odd. Each term either keeps its sign or flips it, and the function is even or odd only when all of its terms do the same.

The table below collects the three possible outcomes with the algebraic test, the graphical symmetry it implies, and a few examples for each.

To test your own function step by step, use the [even or odd calculator](https://functionsexplorer.com/calculators/even-odd) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Symmetry`,
    content: `Symmetry describes when one part of a graph determines another through reflection or rotation.


A graph symmetric about the $y$-axis has the property that the point $(x, y)$ lies on the graph if and only if $(-x, y)$ does. Every point on the right has a mirror image on the left. This is the graphical signature of even functions.

A graph symmetric about the origin has the property that $(x, y)$ lies on the graph if and only if $(-x, -y)$ does. Every point has a counterpart obtained by rotating $180°$ around the origin. This is the graphical signature of odd functions.

A graph symmetric about the $x$-axis would have $(x, y)$ on the graph whenever $(x, -y)$ is. But unless the curve lies on the $x$-axis ($y = 0$), it fails the vertical line test — it cannot represent a function, since one $x$-value would correspond to two $y$-values.

Symmetry about other vertical lines is possible. The parabola $f(x) = (x - 3)^2$ is symmetric about the line $x = 3$. Its vertex lies on this axis of symmetry, and the graph is a mirror image on either side.

Recognizing symmetry simplifies [graphing](!/functions/graphs). For an even function, plotting the right half determines the left. For an odd function, plotting one portion determines the symmetric portion.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `One-to-One Functions`,
    content: `A function is one-to-one (or injective) if different inputs always produce different outputs. No two $x$-values share the same $y$-value. Equivalently, if $f(a) = f(b)$, then $a = b$.

The function $f(x) = 2x + 5$ is one-to-one. If $2a + 5 = 2b + 5$, then $a = b$. Every output comes from exactly one input.

The function $f(x) = x^2$ is not one-to-one on $(-\\infty, \\infty)$. Both $f(3) = 9$ and $f(-3) = 9$ — two different inputs produce the same output.

The horizontal line test identifies one-to-one functions graphically. If every horizontal line intersects the graph at most once, the function is one-to-one. If any horizontal line crosses twice or more, it is not.

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Confusing one-to-one with being a function
Since each input of $f(x) = |x|$ has one output, $f$ is called one-to-one. That is only the function condition; one-to-one asks about outputs, and $f(-2) = f(2) = 2$, so $|x|$ is not one-to-one.
[Read more](!#pitfall-confusing-one-to-one-with-being-a-function)]@

Because each output comes from a unique input, the process can be reversed — given an output, identify the input that produced it. This reversal defines the inverse.

A function that is not one-to-one can become one-to-one by restricting its domain. The function $f(x) = x^2$ restricted to $[0, \\infty)$ is one-to-one: positive inputs produce distinct outputs. This restriction enables defining $\\sqrt{x}$ as its inverse.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Onto Functions`,
    content: `A function is onto (or surjective) if every element of the codomain is actually achieved as an output. The [range](!/functions/range) equals the codomain — nothing in the target set is missed.

Whether a function is onto depends on how the codomain is defined. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain $\\mathbb{R}$ but never appear as outputs. The same function from $\\mathbb{R}$ to $[0, \\infty)$ is onto: every non-negative number is the square of some real number.

The horizontal line test has a variant for onto: every horizontal line at a $y$-value in the codomain must intersect the graph at least once.

The function $f(x) = e^x$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto — outputs are always positive. From $\\mathbb{R}$ to $(0, \\infty)$, it is onto — every positive number is $e^x$ for some $x$.

The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto. Every real number is the cube of some real number.

In elementary algebra, codomain is often implicitly taken to be all real numbers, and the focus falls on range rather than the onto property. The distinction becomes important in abstract mathematics and formal definitions.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Bijective Functions`,
    content: `A function is bijective if it is both one-to-one and onto. Every element of the codomain is achieved exactly once. There is a perfect pairing between domain and codomain — each input corresponds to exactly one output, and each output corresponds to exactly one input.

The function $f(x) = 3x - 7$ from $\\mathbb{R}$ to $\\mathbb{R}$ is bijective. It is one-to-one: different inputs give different outputs. It is onto: every real number is $3x - 7$ for some $x$.

The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is neither one-to-one nor onto, hence not bijective.

The function $f(x) = x^2$ from $[0, \\infty)$ to $[0, \\infty)$ is bijective. Restricting the domain made it one-to-one; restricting the codomain to match the range made it onto.

`,
  contentAfterRule2: `

The inverse reverses the pairing: if $f(a) = b$, then $f^{-1}(b) = a$. Both functions establish the same one-to-one correspondence, just read in opposite directions.

Bijections are fundamental in counting arguments. Two sets have the same size if and only if there exists a bijection between them.

The table below sets the three related properties — one-to-one, onto, and bijective — side by side, each compared against the others by definition, graphical test, and a typical example.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Increasing and Decreasing`,
    content: `A function is increasing on an interval if larger inputs produce larger outputs throughout that interval. For any $a$ and $b$ in the interval with $a < b$, we have $f(a) < f(b)$. The graph rises from left to right.

A function is decreasing on an interval if larger inputs produce smaller outputs. For $a < b$, we have $f(a) > f(b)$. The graph falls from left to right.

Strictly increasing and strictly decreasing emphasize that the inequality is strict — equal outputs are not allowed. Non-decreasing means $f(a) \\leq f(b)$ when $a < b$, permitting flat segments. Non-increasing means $f(a) \\geq f(b)$, also permitting flat segments.

The function $f(x) = x^3$ is strictly increasing on $(-\\infty, \\infty)$. The function $f(x) = -x$ is strictly decreasing everywhere.

The function $f(x) = x^2$ is decreasing on $(-\\infty, 0]$ and increasing on $[0, \\infty)$. It switches direction at the vertex.

Increasing and decreasing intervals are expressed using $x$-values, describing portions of the domain. The statement "increasing on $(2, 5)$" means that within this interval, the graph rises.

Determining these intervals from a graph is visual: trace the curve and note where it rises, where it falls. From an equation, calculus provides systematic methods; in algebra, analyzing the structure of the formula often suffices.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Monotonic Functions`,
    content: `A function is monotonic if it moves in only one direction — always increasing or always decreasing — across its entire domain. It never reverses course.

A monotonically increasing function satisfies $a < b \\implies f(a) \\leq f(b)$ for all $a, b$ in the domain. A strictly monotonically increasing function satisfies $a < b \\implies f(a) < f(b)$.

A monotonically decreasing function satisfies $a < b \\implies f(a) \\geq f(b)$. A strictly monotonically decreasing function satisfies $a < b \\implies f(a) > f(b)$.

Examples of monotonic functions: $f(x) = e^x$ (strictly increasing), $f(x) = \\ln(x)$ (strictly increasing on its domain), $f(x) = -x^3$ (strictly decreasing), $f(x) = 3$ (constant, hence both non-decreasing and non-increasing).

Strictly monotonic functions are always one-to-one. Because they never produce the same output twice (in the strict case), they have [inverses](!/functions/inverse). This is why exponential functions have logarithmic inverses — both are strictly monotonic.

@academic[pitfall,aside:true,width:35%:Joining intervals of decrease
Since $f(x) = 1/x$ falls on $(-\\infty, 0)$ and on $(0, \\infty)$, it is called decreasing on its whole domain. But $-1 < 1$ and $f(-1) = -1 < f(1) = 1$; it is decreasing on each interval separately, not monotonic.
[Read more](!#pitfall-joining-intervals-of-decrease)]@

Many functions are monotonic on pieces of their domain but not overall. The function $f(x) = \\sin(x)$ increases on some intervals and decreases on others. It is not monotonic on $\\mathbb{R}$, but it is strictly increasing on $[-\\pi/2, \\pi/2]$, enabling the definition of $\\arcsin$ on that restricted domain.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Boundedness`,
    content: `A function is bounded above if its outputs never exceed some finite value. There exists a number $M$ such that $f(x) \\leq M$ for all $x$ in the domain. The graph never rises above the horizontal line $y = M$.

A function is bounded below if its outputs are never less than some finite value. There exists a number $m$ such that $f(x) \\geq m$ for all $x$ in the domain. The graph never falls below $y = m$.

A function is bounded if it is bounded both above and below — its outputs stay within a finite strip.

The function $f(x) = \\sin(x)$ is bounded: $-1 \\leq \\sin(x) \\leq 1$ for all $x$. The function $f(x) = x^2$ is bounded below (by $0$) but not above — it grows without limit. The function $f(x) = x$ is unbounded in both directions.

The function $f(x) = \\dfrac{1}{1 + x^2}$ is bounded: $0 < f(x) \\leq 1$ for all $x$.

Boundedness constrains the [range](!/functions/range). A function bounded above has range with a finite supremum; a function bounded below has range with a finite infimum. A bounded function has range contained in some finite interval.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Local Extrema`,
    content: `A local maximum occurs at $x = c$ if $f(c) \\geq f(x)$ for all $x$ near $c$. The function reaches a peak at $c$ relative to its immediate neighborhood — it may be exceeded elsewhere, but not nearby.

A local minimum occurs at $x = c$ if $f(c) \\leq f(x)$ for all $x$ near $c$. The function reaches a valley at $c$ relative to its immediate neighborhood.

Together, local maxima and local minima are called local extrema.

On a [graph](!/functions/graphs), local maxima appear as peaks — points where the curve rises and then falls. Local minima appear as valleys — points where the curve falls and then rises.

The function $f(x) = x^3 - 3x$ has a local maximum at $x = -1$ (where $f(-1) = 2$) and a local minimum at $x = 1$ (where $f(1) = -2$). Between these points, the function decreases.

Local extrema occur at turning points — places where the function switches between increasing and decreasing. They can also occur at endpoints of a closed domain, where the function might achieve a high or low relative to the interior.

Finding local extrema algebraically is a central problem in calculus. In algebra, analyzing the structure of specific function types — vertices of parabolas, critical points of cubics — provides the answer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Absolute Extrema`,
    content: `The absolute maximum (or global maximum) of a function is the largest value it achieves anywhere on its domain. If $f(c)$ is the absolute maximum, then $f(c) \\geq f(x)$ for every $x$ in the domain.

The absolute minimum (or global minimum) is the smallest value achieved anywhere on the domain. If $f(c)$ is the absolute minimum, then $f(c) \\leq f(x)$ for every $x$ in the domain.

Absolute extrema are the overall champions — the highest peak and lowest valley across the entire function, not just in a neighborhood.

Not every function has absolute extrema. The function $f(x) = x$ on $(-\\infty, \\infty)$ has no maximum or minimum — it extends without bound in both directions. The function $f(x) = 1/x$ on $(0, 1)$ approaches infinity as $x \\to 0^+$ and approaches $1$ as $x \\to 1^-$, but achieves neither limit.

`,
  contentAfterRule3: `

This is the Extreme Value Theorem. The extrema occur either at local extrema within the interval or at the endpoints.

To find absolute extrema on $[a, b]$: identify all local extrema in $(a, b)$, evaluate the function at these points and at the endpoints $a$ and $b$, and compare to find the largest and smallest values.

@academic[pitfall,aside:true,width:35%:Forgetting the endpoints
Comparing only the turning points of $f(x) = x^3 - 3x$ on $[-2, 3]$ gives the absolute maximum $f(-1) = 2$. The endpoint $x = 3$ gives $f(3) = 27 - 9 = 18$, the true absolute maximum.
[Read more](!#pitfall-forgetting-the-endpoints)]@

The list of candidates is short: the turning points inside the interval and its two ends. A turning point is high or low only compared with its neighbors, while an end of the interval can be highest or lowest simply because the graph stops there. Comparing the values at all the candidates settles both absolute extrema at once.

The table below contrasts the two notions of extremum — local relative to a neighborhood, absolute relative to the entire domain — and shows when each is guaranteed to exist.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Continuity`,
    content: `A function is continuous at a point if its graph has no break there — no jump, no hole, no explosion to infinity. Intuitively, the graph can be drawn through that point without lifting the pencil.

Formally, $f$ is continuous at $x = c$ if three conditions hold: $f(c)$ is defined, the limit of $f(x)$ as $x \\to c$ exists, and the limit equals $f(c)$. The output at $c$ matches what the nearby outputs predict.

A function is continuous on an interval if it is continuous at every point in that interval. A function is continuous everywhere if it is continuous on its entire domain.

Polynomials are continuous everywhere. Rational functions are continuous wherever defined — at every point except where the denominator is zero. Exponential, logarithmic, and trigonometric functions are continuous on their domains.

Continuity guarantees certain behaviors. A continuous function on a closed interval achieves its maximum and minimum values. A function continuous on an interval that is negative at one point of that interval and positive at another must cross zero somewhere in between (Intermediate Value Theorem).`,
  contentAfterRule4: `
Most functions encountered in elementary mathematics are continuous on their domains. Discontinuities, when they occur, are special events worth noting and classifying.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Types of Discontinuities`,
    content: `When continuity fails, the type of failure is classified by what goes wrong.

A removable discontinuity (or hole) occurs when the limit exists but the function is either undefined or has a different value at that point. The graph has a single missing point — a hole that could be "filled in" by redefining the function there. The function $f(x) = \\dfrac{x^2 - 1}{x - 1}$ has a removable discontinuity at $x = 1$.

@academic[pitfall,aside:true,width:35%:Cancelling away the hole
Simplifying $\\frac{x^2 - 1}{x - 1}$ to $x + 1$ and stating $f(1) = 2$ fills in a point that is missing: at $x = 1$ the formula gives $\\frac{0}{0}$. The limit is $2$, but $f(1)$ is undefined.
[Read more](!#pitfall-cancelling-away-the-hole)]@

Factoring is the usual way to find such a hole. When the numerator and the denominator share a factor, the function agrees with a simpler expression everywhere except where that factor is zero, and the limit at that point can be read from the simpler expression. The graph is the simpler curve with one point removed.

A jump discontinuity occurs when the left-hand limit and right-hand limit both exist but differ. The function jumps from one value to another. [Piecewise functions](!/functions/piecewise) often have jump discontinuities at the boundaries between pieces.

An infinite discontinuity occurs when the function approaches infinity (or negative infinity) as $x$ approaches some value. This manifests as a vertical asymptote. The function $f(x) = 1/x$ has an infinite discontinuity at $x = 0$.

An oscillating discontinuity occurs when the function oscillates infinitely often near a point without settling to any limit. The function $f(x) = \\sin(1/x)$ near $x = 0$ is the classic example.

Identifying the type of discontinuity guides how to handle it — removable discontinuities can be eliminated by redefining the function; others cannot. The table below collects the four standard discontinuity types with the behavior that defines each. For the two-group view, repairable or not, see the [discontinuity tree on the continuity page](!/calculus/limits/continuity#discontinuity-types).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: `Asymptotes`,
    content: `An asymptote is a line that a graph approaches but typically never reaches. Asymptotes describe limiting behavior — what happens as the function extends toward infinity or toward an undefined point.

A vertical asymptote is a vertical line $x = a$ that the graph approaches as outputs explode toward $\\pm\\infty$. The function $f(x) = 1/(x - 2)$ has a vertical asymptote at $x = 2$. As $x \\to 2$, the outputs grow without bound.

A horizontal asymptote is a horizontal line $y = L$ that the graph approaches as $x \\to \\infty$ or $x \\to -\\infty$. The function $f(x) = 1/x$ has horizontal asymptote $y = 0$. As $x$ grows large, the outputs approach zero.

An oblique (or slant) asymptote is a non-horizontal line $y = mx + b$ that the graph approaches as $x \\to \\pm\\infty$. This occurs in rational functions when the numerator's degree exceeds the denominator's degree by exactly one. The function $f(x) = \\dfrac{x^2 + 1}{x}$ has oblique asymptote $y = x$.

A function can cross a horizontal or oblique asymptote; it describes limiting behavior, not a barrier. A function's graph meets a vertical asymptote at most once, and usually not at all — the function is typically undefined there.

Asymptotes shape the large-scale structure of a graph, providing guidelines the curve follows at its extremes. The table below collects the three asymptote types with the form of the line, the condition that produces them, and a worked example.

For every asymptote of your own function with the working shown, use the [asymptotes calculator](https://functionsexplorer.com/calculators/asymptotes) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj14: {
    title: `End Behavior`,
    content: `End behavior describes how $f(x)$ behaves as $x$ moves toward positive or negative infinity — the far right and far left of the [graph](!/functions/graphs).

The notation $f(x) \\to L$ as $x \\to \\infty$ means the outputs approach the value $L$ as $x$ grows without bound. If $L$ is finite, this indicates a horizontal asymptote.

The notation $f(x) \\to \\infty$ as $x \\to \\infty$ means the outputs grow without bound — the graph rises indefinitely on the right.

For polynomials, end behavior is determined by the leading term. The function $f(x) = 3x^4 - 5x^2 + 2$ behaves like $3x^4$ for large $|x|$: rising on both ends since the degree is even and the leading coefficient is positive.

For rational functions, compare the degrees of numerator and denominator. If the numerator has lower degree, $f(x) \\to 0$. If degrees are equal, $f(x)$ approaches the ratio of leading coefficients. If the numerator has higher degree, $f(x)$ is unbounded.

For exponential functions, $a^x \\to \\infty$ as $x \\to \\infty$ when $a > 1$, and $a^x \\to 0$ as $x \\to \\infty$ when $0 < a < 1$.

End behavior provides the frame for the entire graph — knowing where the curve ultimately goes constrains what can happen in between.

To find the end behavior of your own function, use the [end behavior calculator](https://functionsexplorer.com/calculators/end-behavior); to watch how degree and leading coefficient set the ends, try the [end behavior explorer](https://functionsexplorer.com/explore/end-behavior). Both are on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: `Periodicity`,
    content: `A function is periodic if it repeats its values at regular intervals. There exists a positive number $p$ such that $f(x + p) = f(x)$ for all $x$ in the domain. The graph shows the same pattern cycling endlessly.


The smallest such $p$ is called the fundamental period (or simply the period). The function $f(x) = \\sin(x)$ has period $2\\pi$: the wave from $0$ to $2\\pi$ repeats identically thereafter.

Periodic functions that are continuous on all of $\\mathbb{R}$ have bounded [range](!/functions/range) — the repeating pattern confines outputs to a fixed interval. The sine and cosine functions have range $[-1, 1]$.

The amplitude measures half the vertical distance between maximum and minimum values. For $f(x) = \\sin(x)$, the amplitude is $1$. For $f(x) = 3\\sin(x)$, the amplitude is $3$.

Periodic functions model cyclic phenomena: sound waves, tides, seasons, heartbeats, alternating current. The period corresponds to the duration of one cycle; the amplitude corresponds to the intensity of oscillation.

Not all functions are periodic. Non-constant polynomials, exponentials, and logarithms never repeat exactly. Linear combinations of periodic functions with incommensurable periods can produce non-periodic behavior.

For the period, amplitude and shifts of your own sinusoid, use the [period and amplitude calculator](https://functionsexplorer.com/calculators/period-amplitude) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj16: {
    title: `Zeros and Roots`,
    content: `A zero of a function is an input value where the output equals zero: $f(c) = 0$. Zeros are also called roots of the function.

Graphically, zeros are $x$-intercepts — points where the curve crosses or touches the horizontal axis.

Finding zeros means solving the equation $f(x) = 0$.

@academic[example:Example
For $f(x) = x^2 - 5x + 6$, the zeros are the solutions to $x^2 - 5x + 6 = 0$. Factoring gives $(x - 2)(x - 3) = 0$, so the zeros are $x = 2$ and $x = 3$.]@

The multiplicity of a zero refers to how many times the corresponding factor appears. If $f(x) = (x - 2)^3(x + 1)$, then $x = 2$ is a zero of multiplicity $3$ and $x = -1$ is a zero of multiplicity $1$.

Multiplicity affects graph behavior.

`,
  contentAfterRule5: `

Zeros are fundamental in equation solving, factoring, and sign analysis. Knowing where the function equals zero divides the domain into intervals where the function is positive or negative.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj17: {
    title: `Average Rate of Change`,
    content: `The average rate of change of a function over an interval $[a, b]$ measures how much the output changes per unit of input:

@academic[formula_callout:Average Rate of Change
$$\\frac{f(b) - f(a)}{b - a}$$
/functions/formulas#average_rate_of_change]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

This is the slope of the secant line connecting the points $(a, f(a))$ and $(b, f(b))$ on the [graph](!/functions/graphs).

For $f(x) = x^2$ on $[1, 3]$:

@academic[formula_callout:Average Rate of Change
$$\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4$$]@

@academic[pitfall,aside:true,width:35%:Subtracting in mismatched order
Taking the outputs in one order and the inputs in the other gives $\\frac{f(3) - f(1)}{1 - 3} = \\frac{8}{-2} = -4$, a decrease. Both differences must start from the same endpoint: $\\frac{9 - 1}{3 - 1} = 4$.
[Read more](!#pitfall-subtracting-in-mismatched-order)]@

The function increases by an average of $4$ units in output for each unit of input over this interval.

Average rate of change has units: output units per input unit. If $f(t)$ gives position in meters after $t$ seconds, the average rate of change is average velocity in meters per second.

A positive average rate indicates overall increase over the interval. A negative rate indicates overall decrease. Zero means the function returns to its starting value — though it may have varied in between.

Average rate of change over shrinking intervals approaches the instantaneous rate of change — the derivative — which is the focus of calculus. In algebra, the average rate provides a coarse measure of how fast a function changes.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj18: {
    title: `Concavity`,
    content: `Concavity describes how a curve bends — whether it curves upward like a bowl or downward like an arch.

A function is concave up on an interval if its graph bends upward: it lies above its tangent lines, and the rate of change is increasing. A concave-up curve holds water if imagined as a bowl.

A function is concave down on an interval if its graph bends downward: it lies below its tangent lines, and the rate of change is decreasing. A concave-down curve spills water.

An inflection point is where concavity changes — where the curve switches from bending up to bending down, or vice versa. The cubic $f(x) = x^3$ has an inflection point at the origin: concave down for $x < 0$, concave up for $x > 0$.

Visually, concavity is detected by the curve's shape. A parabola opening upward is entirely concave up. A parabola opening downward is entirely concave down. Cubics and higher-degree polynomials may have regions of both types.

Concavity affects how well a linear approximation fits a curve. Concave-up regions curve away from tangent lines in one direction; concave-down regions curve away in the other.

Full analysis of concavity uses calculus — specifically, the second derivative. In algebra, recognizing concavity provides qualitative understanding of graph shape.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the properties of the page that come with a formula, one card each. Every card names the property, states its condition, and adds a line on what it means for the graph, with a link to the section that explains it. A badge under each formula says where the condition has to hold.

The first cards cover symmetry, with the tests for even and odd functions, and the condition for a one-to-one function. Increasing, decreasing and bounded functions follow, described by inequalities between outputs. The last two cards give the condition for a periodic function and the average rate of change over an interval.`,
    before: ``,
    after: `Each condition is checked by putting numbers or symbols into the function and comparing the outputs. A single input that breaks a condition is enough to rule the property out, while proving it needs the condition for every input the badge names.`,
    link: '',
  },
  obj20: {
    title: `Common Pitfalls`,
    content: `Six mistakes come up again and again when the properties on this page are tested. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip tests a property too loosely. Odd and even are decided by $f(-x)$, not by the exponents; a function sends each input to one output, while one-to-one also forbids two inputs sharing an output; a function decreasing on two separate intervals need not decrease across them; an absolute maximum on a closed interval can sit at an endpoint; a hole stays undefined after cancelling; and both differences in a rate of change start from the same endpoint. Substituting a pair of inputs, or evaluating at the endpoints, catches each slip.`,
    link: '',
  },

  obj19: {
    title: `Properties at a Glance`,
    content: `The properties covered on this page describe distinct facets of a function's character — its symmetry, its monotonicity, its boundaries, its limits, its turning points, and the shape of its bending. The table below collects each property with a one-line summary of what it means and the visual signature that reveals it on a graph — useful as a reference card or as a checklist when analyzing an unfamiliar function.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Function Properties FAQ`,
  },
}

 const introContent = {
  id: "intro",
  title: "The Character of Functions",
  content: `Functions differ not just in their formulas but in their fundamental character. Some are symmetric, others lopsided. Some climb steadily upward, others oscillate endlessly. Some approach boundaries they never cross, others explode toward infinity.

These traits — symmetry, monotonicity, boundedness, continuity, and others — are the properties that classify functions and predict their behavior. Knowing that a function is one-to-one guarantees an [inverse](!/functions/inverse) exists. Knowing that a function is periodic reveals its repetitive structure. Each property answers a specific question about how the function behaves.`
}



// FAQ pass 2026-10-31: cut three heading questions (even or odd, one-to-one,
// removable vs non-removable discontinuity: the h2s Even and Odd Functions,
// One-to-One Functions, Types of Discontinuities) and "Can a function be
// continuous but not differentiable?" (the page has no differentiability
// material; calculus/derivatives/differentiability owns it, and
// algebra/absolute-value asks the |x| case); renumbered. Kept the asymptote
// question. Added the even plus odd split and x-axis symmetry (fact box and
// one paragraph under Symmetry), x^3 + 1 (pitfall box under Even and Odd),
// 1/x not decreasing (pitfall box under Monotonic), why the Extreme Value
// Theorem needs a closed interval (1/x on (0, 1) under Absolute Extrema) and
// no smallest period (fact box under Periodicity).
const faqQuestions = {
  obj1: {
    question: "Can a function have more than one horizontal asymptote?",
    answer: "Yes, at most two, one for each direction. The behaviour as the input grows large positively can differ from the behaviour as it grows large negatively. Rational functions have the same asymptote both ways, but functions involving absolute values or exponentials can approach different heights on the two sides.",
    sectionId: "13"
  },
  obj2: {
    question: "Can every function be split into an even part and an odd part?",
    answer: "Yes, on a domain symmetric about $0$: $f(x) = \\frac{f(x) + f(-x)}{2} + \\frac{f(x) - f(-x)}{2}$, where the first part is even and the second odd. The split is unique, because the only function that is both even and odd is $0$: $f(-x) = f(x)$ and $f(-x) = -f(x)$ together force $f(x) = 0$. For $e^x$ the two parts are $\\cosh x$ and $\\sinh x$.",
    sectionId: "2"
  },
  obj3: {
    question: "Can the graph of a function be symmetric about the x-axis?",
    answer: "Only if it lies on the $x$-axis itself. Symmetry about the $x$-axis puts $(x, -y)$ on the graph whenever $(x, y)$ is, so any point with $y \\neq 0$ comes with a partner directly above or below it. That is one input with two outputs, which fails the vertical line test. Curves such as the circle $x^2 + y^2 = 1$ have this symmetry, but they are relations, not functions.",
    sectionId: "2"
  },
  obj4: {
    question: "Is a polynomial of odd degree an odd function?",
    answer: "Not necessarily; every term has to be an odd power. $x^3 + 1$ has degree $3$, but $f(-x) = -x^3 + 1$ equals neither $f(x) = x^3 + 1$ nor $-f(x) = -x^3 - 1$, so it is neither even nor odd. The constant $1$ is the term $1 \\cdot x^0$, an even power, and it keeps its sign. A quick check: $f(1) = 2$ and $f(-1) = 0$, while an odd function would need $f(-1) = -2$.",
    sectionId: "1"
  },
  obj5: {
    question: "Is 1/x a decreasing function?",
    answer: "On each of its two intervals, yes; on its whole domain, no. Falling on $(-\\infty, 0)$ and on $(0, \\infty)$ does not make it decreasing on their union: $-1 < 1$, yet $f(-1) = -1 < 1 = f(1)$. Decreasing on a set needs $f(a) > f(b)$ for every pair $a < b$ in it, including pairs taken from different pieces, so $\\frac{1}{x}$ is not monotonic.",
    sectionId: "7"
  },
  obj6: {
    question: "Why does the Extreme Value Theorem need a closed interval?",
    answer: "Because on an open interval a function can approach its best values without reaching them. $\\frac{1}{x}$ is continuous on $(0, 1)$, but it grows without bound near $0$ and only approaches $1$ near $1$, so it has neither a maximum nor a minimum there. On a closed, bounded interval $[a, b]$ continuity is enough, and the extrema sit at turning points inside or at the two endpoints.",
    sectionId: "10"
  },
  obj7: {
    question: "Can a periodic function have no smallest period?",
    answer: "Yes. The function equal to $1$ at rational $x$ and $0$ at irrational $x$ has every positive fraction as a period, because adding a fraction never changes whether $x$ is rational. Fractions can be as small as you like, so there is no smallest period and no fundamental period. A constant function is a simpler case: every positive number is a period.",
    sectionId: "15"
  }
}

  const seoData = {
    title: "Properties of Functions | Learn Math Class",
    description: "Learn properties of functions: even and odd symmetry, one-to-one, monotonicity, continuity, asymptotes, end behavior, extrema, zeros, concavity, and more.",
    keywords: keyWords.join(", "),
    url: "/functions/properties",
    name: "Properties of Functions",
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": seoData.name,
      "description": seoData.description,
      "url": `https://www.learnmathclass.com${seoData.url}`,
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class",
        "url": "https://www.learnmathclass.com"
      },
      "teaches": [
        "Even and odd function symmetry",
        "One-to-one and onto functions",
        "Increasing, decreasing, and monotonic functions",
        "Continuity and types of discontinuities",
        "Asymptotes and end behavior",
        "Local and absolute extrema",
        "Reading properties of functions from their graphs",
      ],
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
        },
      ]
    },
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpEndBehavior = { kind: 'pieces', svgTitle: '3x^4 - 5x^2 + 2 and its leading term 3x^4 agree for large |x|', xRange: [-2, 2], yRange: [-2, 14], yStep: 2,
    pieces: [
      { fn: (x) => 3 * x ** 4, from: 3, to: 3, ends: [null, null], color: 'g', ghost: [[-2, 2]] },
      { fn: (x) => 3 * x ** 4 - 5 * x * x + 2, from: -2, to: 2, ends: [null, null], color: 'f', label: { text: '3x⁴ − 5x² + 2', x: 0, y: -0.4, pos: 's' } },
    ],
    notes: [{ x: 0, y: 11, text: 'dashed: the leading term 3x⁴', pos: 'n', color: 'g' }, { x: 0, y: 9, text: 'both ends rise without bound', pos: 'n', color: 'f' }],
    caption: 'For large |x| the leading term 3x⁴ takes over: up at both ends' };
  const fpMultiplicity = { kind: 'pieces', svgTitle: 'f(x) = (x + 1)(x - 2)^2 crosses at -1 and touches at 2', xRange: [-2, 3.5], yRange: [-4, 6],
    pieces: [{ fn: (x) => (x + 1) * (x - 2) ** 2, from: -2, to: 3.5, ends: [null, null], color: 'f', label: { text: 'f(x) = (x + 1)(x − 2)²', x: 0.1, y: 4.6, pos: 'e' } }],
    points: [{ x: -1, y: 0 }, { x: 2, y: 0 }],
    notes: [{ x: -1, y: -3.4, text: 'x = −1 (multiplicity 1): crosses', pos: 'e' }, { x: 2, y: -1.6, text: 'x = 2 (multiplicity 2): touches', pos: 'n' }],
    caption: 'An odd-multiplicity zero crosses the axis; an even one bounces back' };
  const fpSecant = { kind: 'pieces', svgTitle: 'Secant of x^2 through (1, 1) and (3, 9) has slope 4', xRange: [-1, 4], yRange: [-1, 12], yStep: 2,
    pieces: [
      { fn: (x) => x * x, from: -1, to: 4, ends: [null, null], color: 'f', label: { text: 'f(x) = x²', x: -0.9, y: 2.6, pos: 'e' } },
      { fn: (x) => 4 * x - 3, from: 1, to: 3, ends: [null, null], color: 'r', ghost: [[0.4, 3.6]] },
      { fn: () => 1, from: 1, to: 3, ends: [null, null], color: 'g' },
    ],
    points: [{ x: 1, y: 1, label: '(1, 1)', pos: 'nw' }, { x: 3, y: 9, label: '(3, 9)', pos: 'nw' }],
    notes: [{ x: 2, y: 1, text: 'run 3 − 1 = 2', pos: 'n', color: 'g' }, { x: 3, y: 5, text: 'rise 9 − 1 = 8', pos: 'e', color: 'r' },
      { x: 2.3, y: 6.2, text: 'slope 8 / 2 = 4', pos: 'nw', color: 'r' }],
    caption: 'Average rate of change on [1, 3] = slope of the secant line = 4' };
  const fpConcavity = { kind: 'pieces', svgTitle: 'x^3: concave down for x < 0, concave up for x > 0, inflection at the origin', xRange: [-2, 2], yRange: [-6, 6], yStep: 2,
    pieces: [
      { fn: (x) => x ** 3, from: -1.82, to: 0, ends: [null, null], color: 'g', label: { text: 'concave down', x: -0.3, y: -3, pos: 'w' } },
      { fn: (x) => x ** 3, from: 0, to: 1.82, ends: [null, null], color: 'f', label: { text: 'concave up', x: 0.3, y: 3, pos: 'e' } },
      { fn: (x) => 3 * x + 2, from: 3, to: 3, ends: [null, null], color: 'g', ghost: [[-2, 0]] },
      { fn: (x) => 3 * x - 2, from: 3, to: 3, ends: [null, null], color: 'f', ghost: [[0, 2]] },
    ],
    points: [{ x: 0, y: 0 }],
    notes: [{ x: -0.05, y: 2.6, text: 'inflection point (0, 0)', pos: 'w' }],
    caption: 'x³ lies below its dashed tangent on the left, above it on the right' };
  const fpMonotoneProps = {
  kind: 'monotone', svgTitle: 'y = x^2 falls on (-inf, 0) and rises on (0, inf)', idPrefix: 'fp-mono-props',
  f: (x) => x * x, xRange: [-2.6, 2.6], yRange: [-1, 6.5], from: -2.5, to: 2.5,
  turn: { x: 0, label: 'turning point (0, 0)' }, arrowAt: [-1.6, 1.6], wordAt: 1.4, curveLabel: { text: 'y = x²', x: 2.3, y: 6.2 },
  decText: 'decreasing on (−∞, 0)', incText: 'increasing on (0, ∞)', caption: 'Moving right, the curve falls until x = 0, then rises',
};

  const conceptIntroFigures = {
    flipTable: ciFlipTable,
  };

  const demoUnits = {
    odd: demoUnitFrame({
      svg: functionSymmetryDiagrams.cubic,
      caption: 'f(x) = x&#179;: symmetric about the origin',
      text: 'Rotating the picture half a turn about the origin returns it to itself: the point (x, y) has the partner (&#8722;x, &#8722;y) on the curve, which is f(&#8722;x) = &#8722;f(x). That is an odd function; the parabola beside it in the tool is the even case instead. Test any family for both symmetries on the',
      href: '/functions/visual-tools/symmetry',
      linkText: 'symmetry explorer',
    }),
    even: demoUnitFrame({
      svg: functionSymmetryDiagrams.quadratic,
      caption: 'f(x) = x&#178;: symmetric about the y-axis',
      text: 'The reflection of the parabola across the y-axis lands exactly on the parabola: f(&#8722;x) = f(x). A graph symmetric about the origin, like x&#179;, or symmetric about neither, like x&#178; + x, can be checked the same way. Fold any curve along the axis or spin it about the origin on the',
      href: '/functions/visual-tools/symmetry',
      linkText: 'symmetry explorer',
    }),
    oneToOne: demoUnitFrame({
      svg: functionInverseDiagrams.cubic,
      caption: 'f(x) = x&#179;: every horizontal line meets it once',
      text: 'The cubic passes the horizontal line test, so it is one-to-one and its inverse, the cube root, exists and is drawn as the mirror image in y = x. A parabola would fail the test, two inputs sharing one output, and would need its domain cut before an inverse could be drawn. Compare the two on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    asymptotes: demoUnitFrame({
      svg: functionAsymptotesDiagrams.reciprocal,
      caption: 'f(x) = 1/x: vertical x = 0 and horizontal y = 0',
      text: 'The two dashed lines are the asymptotes: the curve runs off to infinity beside the vertical one and flattens onto the horizontal one at both ends, approaching each without touching. The vertical line marks a forbidden input, the horizontal one a limiting output. Explore oblique asymptotes as well on the',
      href: '/functions/visual-tools/asymptotes',
      linkText: 'asymptotes explorer',
    }),
    periodic: demoUnitFrame({
      svg: functionTypesDiagrams.sine,
      caption: 'f(x) = sin x repeats every 2&#960;',
      text: 'Any stretch of the curve of length 2&#960; is a copy of every other such stretch: that is periodicity, and 2&#960; is the smallest length that works. The values never leave [&#8722;1, 1], so the function is also bounded. Compare with the non-periodic families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    onto: demoUnitFrame({
      svg: functionRangeDiagrams.exponential,
      caption: 'f(x) = e&#710;x: the outputs never reach 0 or below',
      text: 'The band on the y-axis marks the heights the curve reaches: everything above 0, with an open dot at 0 itself, and nothing at or below it. As a map from &#8477; to &#8477;, e&#710;x is therefore not onto: the negative half of the codomain is never hit. Shrink the codomain to (0, &#8734;) and the same function is onto. Compare the ranges of other families on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    monotoneSquare: demoUnitFrame({
      svg: renderFunctionPlot(fpMonotoneProps),
      caption: 'Falling, then rising',
      text: 'The section\'s example f(x) = x&#178;. Read from left to right, the curve falls until the vertex at x = 0 and rises after it. The direction is stated as x-intervals under the plot: decreasing on (&#8722;&#8734;, 0], increasing on [0, &#8734;).',
    }),
    expLogMonotone: demoUnitFrame({
      svg: functionInverseDiagrams.exponential,
      caption: 'e&#710;x and ln x: both only ever rise',
      text: 'Neither curve turns back anywhere: e&#710;x rises across all real inputs and ln x across all positive ones, so both are strictly increasing, hence monotonic. That is exactly why each can be undone, and the two are mirror images in the dashed line y = x: each is the other&#8217;s inverse. Explore other inverse pairs on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
    boundedSine: demoUnitFrame({
      svg: functionRangeDiagrams.sine,
      caption: 'f(x) = sin x: every output between &#8722;1 and 1',
      text: 'However far the wave runs in either direction, its heights stay inside the band from &#8722;1 to 1 on the y-axis, both ends reached and marked with closed dots. So sin x is bounded above by 1 and below by &#8722;1; the band is its whole range. See which families are bounded on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    localPeaks: demoUnitFrame({
      svg: functionTypesDiagrams.cubic,
      caption: 'A cubic&#8217;s peak and valley',
      text: 'The curve 0.2x&#179; &#8722; 2x rises to a peak, falls through the origin into a valley, then rises for good. The peak is a local maximum and the valley a local minimum: each is extreme only among nearby points, since the curve climbs higher than the peak further right and falls lower than the valley further left. Compare the shapes of other families on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    endBehavior: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEndBehavior),
      caption: 'The leading term decides the ends',
      text: 'The section\'s polynomial 3x&#8308; &#8722; 5x&#178; + 2 (solid) next to its leading term 3x&#8308; (dashed). Near the origin the two differ, but as |x| grows the lower-degree terms stop mattering and the curves run together: even degree with a positive leading coefficient, so both ends rise without bound.',
    }),
    multiplicity: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMultiplicity),
      caption: 'Crossing and touching zeros',
      text: 'f(x) = (x + 1)(x &#8722; 2)&#178; has two zeros. The factor x + 1 appears once, so at x = &#8722;1 the graph passes through the axis and changes sign. The factor x &#8722; 2 appears twice, so at x = 2 the graph touches the axis and turns back without changing sign.',
    }),
    secant: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSecant),
      caption: 'Average rate of change as a slope',
      text: 'The section\'s example: f(x) = x&#178; on [1, 3]. The output climbs from 1 to 9, a rise of 8, while the input moves from 1 to 3, a run of 2. The ratio 8 / 2 = 4 is the slope of the secant line joining (1, 1) and (3, 9), the amber line.',
    }),
    concavity: demoUnitFrame({
      svg: renderFunctionPlotV4(fpConcavity),
      caption: 'Bending down, then bending up',
      text: 'The section\'s cubic f(x) = x&#179;. Left of the origin the curve lies below its tangent line (dashed, drawn at x = &#8722;1): concave down. Right of the origin it lies above its tangent (dashed, at x = 1): concave up. The switch happens at the origin, the inflection point.',
    }),
  };

  const functionPropertiesOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'The properties on this page',
    preface: 'Each property describes one facet of a function: its symmetry, how it maps inputs, its direction, its bounds, its extremes, its continuity and its shape.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Check each facet in turn',
    conclusion: 'Describing a function fully means walking through these facets one by one; each has its own section above.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Function properties', children: [
        { id: 'sym', name: 'Symmetry', children: [
          { id: 'even', name: 'Even', def: 'mirror in the y-axis', example: 'f(−x) = f(x)' },
          { id: 'odd', name: 'Odd', def: 'point symmetry', example: 'f(−x) = −f(x)' },
        ] },
        { id: 'map', name: 'Mapping', children: [
          { id: 'oto', name: 'One-to-one', def: 'horizontal line test' },
          { id: 'onto', name: 'Onto', def: 'range equals codomain' },
          { id: 'bij', name: 'Bijective', def: 'both' },
        ] },
        { id: 'mono', name: 'Monotonicity', children: [
          { id: 'incdec', name: 'Increasing or decreasing', def: 'on an interval (a, b)' },
          { id: 'mon', name: 'Monotonic', def: 'one direction throughout' },
        ] },
        { id: 'bound', name: 'Bounded', def: 'outputs within [m, M]' },
        { id: 'ext', name: 'Extrema', children: [
          { id: 'loc', name: 'Local' },
          { id: 'abs', name: 'Absolute' },
        ] },
        { id: 'cont', name: 'Continuity and limits', children: [
          { id: 'c', name: 'Continuous' },
          { id: 'asym', name: 'Asymptote' },
        ] },
        { id: 'per', name: 'Periodic', example: 'f(x + p) = f(x)' },
        { id: 'zero', name: 'Zero at c', example: 'f(c) = 0' },
        { id: 'conc', name: 'Concavity', def: 'up or down' },
      ] },
    ],
  };

  const localExtremaProfile = {
    header: { kicker: 'peaks and valleys, nearby only', title: 'Local extrema of a cubic', formula: '$f(x) = x^3 - 3x$' },
    quickStats: [ { n: '1', label: 'local max' }, { n: '1', label: 'local min' } ],
    graph: {
      xRange: [-2.6, 2.6], yRange: [-4.8, 4.8],
      points: Array.from({ length: 261 }, (_, i) => { const x = -2.6 + i * 0.02; return [Number(x.toFixed(2)), Number((x * x * x - 3 * x).toFixed(4))]; }),
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-4, -2, 0, 2, 4],
    },
    features: [
      { id: 'max', kind: 'warm', points: [{ x: -1, y: 2 }] },
      { id: 'min', kind: 'warm', points: [{ x: 1, y: -2 }] },
      { id: 'match', points: [{ x: 2, y: 2 }] },
    ],
    intervals: [
      { label: 'direction', spans: [
        { from: null, to: -1, kind: 'pos', text: 'increasing', arrow: 'right' },
        { from: -1, to: 1, kind: 'neg', text: 'decreasing' },
        { from: 1, to: null, kind: 'pos', text: 'increasing', arrow: 'right' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'max', label: 'Local maximum', value: 'f(−1) = 2', tone: 'warm' },
        { featureId: 'min', label: 'Local minimum', value: 'f(1) = −2', tone: 'warm' },
        { featureId: 'match', label: 'Same height', value: 'f(2) = 2' },
      ] },
      { name: 'Global', rows: [
        { label: 'Peak', value: 'rise, then fall', sub: 'at $x = -1$' },
        { label: 'Valley', value: 'fall, then rise', sub: 'at $x = 1$' },
        { label: 'Absolute extrema', value: 'none', tone: 'na', sub: 'the arms run off to $\\pm\\infty$' },
      ] },
    ],
  };
  // TheoremCard data (extreme-value-theorem-card); every fact is from the section text
  const evtCard = {
    header: { kicker: 'Absolute extrema', title: 'The Extreme Value Theorem', lede: 'Click a hypothesis to see what breaks without it.' },
    theorem: {
      hypotheses: [
        { text: 'the interval is closed and bounded', job: 'The graph cannot run off without bound, and cannot approach a value it never reaches.',
          counter: '$f(x) = 1/x$ on $(0, 1)$ approaches infinity as $x \\to 0^+$ and approaches $1$ as $x \\to 1^-$, but achieves neither. $f(x) = x$ on $(-\\infty, \\infty)$ has no maximum or minimum.' },
        { text: '$f$ is continuous on the interval', job: 'The values are attained, not just approached.' },
      ],
      conclusion: '$f$ achieves both an absolute maximum and an absolute minimum',
      meaning: 'The extrema occur either at local extrema within the interval or at the endpoints.',
    },
  };


  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj20 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'judging-by-the-exponents-alone', name: `Judging by the exponents alone`, errorAt: 0,
        what: `A function is called even or odd from the look of its formula: odd powers suggest odd, even powers suggest even. The test itself, comparing $f(-x)$ with $f(x)$ and $-f(x)$, is skipped, and a single term of the other kind goes unnoticed.`,
        wrong: [`$f(x) = x^3 + 1$ has the odd power $x^3$, so $f$ is declared odd.`],
        right: [`$f(-x) = (-x)^3 + 1 = -x^3 + 1$. This is not $f(x) = x^3 + 1$, and not $-f(x) = -x^3 - 1$, so $f$ is neither even nor odd. The constant $1$ is the term $1 \\cdot x^0$, an even power, and it keeps its sign.`],
        why: `For a single power the shortcut is right, $x^3$ is odd and $x^4$ is even, so it is carried over to sums whose terms disagree.`,
        check: `Substitute one pair of inputs. Here $f(1) = 2$ and $f(-1) = 0$; an odd function would need $f(-1) = -2$, and an even one $f(-1) = 2$.` },
      { id: 'confusing-one-to-one-with-being-a-function', name: `Confusing one-to-one with being a function`, errorAt: 1,
        what: `The two conditions are mixed up. Being a function means each input has one output; being one-to-one means each output comes from one input. A rule can satisfy the first and fail the second.`,
        wrong: [`For $f(x) = |x|$,`, `Every input has exactly one absolute value, so $f$ is declared one-to-one.`],
        right: [`For $f(x) = |x|$,`, `$f(-2) = 2$ and $f(2) = 2$. Two different inputs share the output $2$, so $|x|$ is not one-to-one. It is a function, since no input has two outputs.`],
        why: `Both conditions are phrased with "one" and "each", and both come with a line test, vertical for functions and horizontal for one-to-one.`,
        check: `Look for two different inputs with the same output, or draw a horizontal line. The line $y = 2$ meets the graph of $|x|$ at $(-2, 2)$ and $(2, 2)$.` },
      { id: 'joining-intervals-of-decrease', name: `Joining intervals of decrease`, errorAt: 0,
        what: `A function decreases on two separate intervals, and the two facts are combined into one statement about the whole domain. Decreasing on a set needs $f(a) > f(b)$ for every $a < b$ in the set, including pairs taken from different intervals.`,
        wrong: [`$f(x) = 1/x$ is decreasing on $(-\\infty, 0)$ and on $(0, \\infty)$, so it is declared decreasing on its whole domain, a monotonic function.`],
        right: [`Take $a = -1$ and $b = 1$. Then $a < b$, but $f(-1) = -1 < 1 = f(1)$. The function is decreasing on each interval separately; on its whole domain it is not monotonic.`],
        why: `The graph falls everywhere it is drawn, and the break at $x = 0$, where the outputs pass from large negative to large positive values, is easy to overlook.`,
        check: `Pick one input from each interval and compare. For a function decreasing on the union, the left input must give the larger output.` },
      { id: 'forgetting-the-endpoints', name: `Forgetting the endpoints`, errorAt: 0,
        what: `Absolute extrema on a closed interval are looked for only at the turning points, and the values at the two ends of the interval are never computed.`,
        wrong: [`For $f(x) = x^3 - 3x$ on $[-2, 3]$, the turning points give $f(-1) = 2$ and $f(1) = -2$, so the absolute maximum is given as $2$.`],
        right: [`Add the endpoints. $f(-2) = -8 + 6 = -2$ and $f(3) = 27 - 9 = 18$. Comparing $-2$, $2$, $-2$ and $18$, the absolute maximum is $18$, at $x = 3$, and the absolute minimum is $-2$, reached at both $x = -2$ and $x = 1$.`],
        why: `Local extrema are found first and look like the natural candidates, since they are the peaks and valleys of the graph.`,
        check: `Evaluate $f$ at a few points of the interval, the ends included. A single value larger than the claimed maximum, such as $f(3) = 18 > 2$, shows that the claim is wrong.` },
      { id: 'cancelling-away-the-hole', name: `Cancelling away the hole`, errorAt: 0,
        what: `A rational function is simplified by cancelling a common factor, and the simplified formula is then used at the point where that factor is zero. The original function is undefined there.`,
        wrong: [`$f(x) = \\frac{x^2 - 1}{x - 1} = \\frac{(x - 1)(x + 1)}{x - 1} = x + 1$, so $f(1) = 2$ and $f$ is continuous at $x = 1$.`],
        right: [`The cancellation is valid only for $x \\neq 1$. At $x = 1$ the original formula gives $\\frac{1 - 1}{1 - 1} = \\frac{0}{0}$, so $f(1)$ is undefined. The limit as $x \\to 1$ is $2$, and the graph is the line $y = x + 1$ with the point $(1, 2)$ missing: a removable discontinuity.`],
        why: `After cancelling, the factor that caused the problem is no longer visible, and the simpler formula looks like the same function.`,
        check: `Substitute into the original formula, not the simplified one. A result of $\\frac{0}{0}$ there signals a hole.` },
      { id: 'subtracting-in-mismatched-order', name: `Subtracting in mismatched order`, errorAt: 0,
        what: `In the formula $\\frac{f(b) - f(a)}{b - a}$, the two differences are taken in opposite orders: the outputs from right to left and the inputs from left to right, or the other way round.`,
        wrong: [`For $f(x) = x^2$ on $[1, 3]$, $\\frac{f(3) - f(1)}{1 - 3} = \\frac{9 - 1}{-2} = -4$.`],
        right: [`Both differences start at the same endpoint. $\\frac{f(3) - f(1)}{3 - 1} = \\frac{8}{2} = 4$, or equally $\\frac{f(1) - f(3)}{1 - 3} = \\frac{-8}{-2} = 4$.`],
        why: `The endpoints are read off in whatever order they come to mind, and nothing in the arithmetic flags the wrong sign.`,
        check: `Compare the sign with the graph. On $[1, 3]$ the outputs rise from $1$ to $9$, so the average rate of change must be positive.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Even', formula: '$f(-x) = f(x)$', restriction: 'for all $x$ in the domain',
        text: 'Negating the input leaves the output unchanged, so the graph is symmetric about the $y$-axis ([even and odd functions](!#1)).' },
      { name: 'Odd', formula: '$f(-x) = -f(x)$', restriction: 'for all $x$ in the domain',
        text: 'Negating the input negates the output, so the graph is symmetric about the origin, from [even and odd functions](!#1).' },
      { name: 'One-to-one', formula: '$f(a) = f(b) \\implies a = b$', restriction: 'for all $a$ and $b$ in the domain',
        text: 'Different inputs always give different outputs, which the horizontal line test checks on a graph ([one-to-one functions](!#3)).' },
      { name: 'Increasing', formula: '$a < b \\implies f(a) < f(b)$', restriction: 'for $a$ and $b$ in the interval',
        text: 'Larger inputs give larger outputs, so the graph rises from left to right ([increasing and decreasing](!#6)).' },
      { name: 'Decreasing', formula: '$a < b \\implies f(a) > f(b)$', restriction: 'for $a$ and $b$ in the interval',
        text: 'Larger inputs give smaller outputs and the graph falls, as [increasing and decreasing](!#6) defines.' },
      { name: 'Bounded', formula: '$m \\leq f(x) \\leq M$', restriction: 'for all $x$ in the domain',
        text: 'Bounded below by $m$ and above by $M$, the graph stays between two horizontal lines ([boundedness](!#8)).' },
      { name: 'Periodic', formula: '$f(x + p) = f(x)$', restriction: 'for some $p > 0$ and all $x$',
        text: 'The values repeat every $p$ units, and the smallest such $p$ is the period, as [periodicity](!#15) explains.' },
      { name: 'Average rate of change', formula: '$\\displaystyle \\frac{f(b) - f(a)}{b - a}$', restriction: 'over the interval $[a, b]$',
        text: 'The slope of the secant line through $(a, f(a))$ and $(b, f(b))$, from [average rate of change](!#17).' },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    threeBreaks: sceneSteps({"expressions":[{"text":"y = x^2/4 - 1","color":"#2563EB","width":2.5}],"view":{"cx":1,"cy":1,"ux":0.0125,"uy":0.02}}, [{"text":"A continuous function: the curve passes through every point without a break."},{"text":"A jump: at $x = 1$ the graph steps from height $1$ up to height $2$.","expressions":[{"text":"y = x {x \u003c 1}","color":"#2563EB","width":2.5},{"text":"y = x + 1 {x >= 1}","color":"#2563EB","width":2.5}],"annotations":[{"type":"point","x":1,"y":1,"color":"#2563EB"},{"type":"point","x":1,"y":2,"style":"solid","color":"#2563EB"}]},{"text":"A hole: $\\dfrac{x^2 - 1}{x - 1}$ follows the line $y = x + 1$ but has no value at $x = 1$.","expressions":[{"text":"y = (x^2 - 1)/(x - 1)","color":"#2563EB","width":2.5}],"annotations":[{"type":"point","x":1,"y":2,"color":"#2563EB","label":"no value here"}]},{"text":"An explosion to infinity: near $x = 1$ the values of $\\dfrac{1}{x - 1}$ run off without bound.","expressions":[{"text":"y = 1/(x - 1)","color":"#2563EB","width":2.5}],"annotations":[{"type":"vline","x":1,"dashed":true,"color":"#94a3b8","width":1}]}], {"width":560,"height":320}),
  }
   return {
      props:{
        pageFactData,
        pageTheorems,
    gsFigures,
    formulaSummaryData,
    pitfallData,
      evtCard,
    localExtremaProfile,
    functionPropertiesOutline,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj1Table,
         obj5Table,
         obj10Table,
         obj12Table,
         obj13Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Properties of Functions | Learn Math Class",
        description: "Learn properties of functions: even and odd symmetry, one-to-one, monotonicity, continuity, asymptotes, end behavior, extrema, zeros, concavity, and more.",
        keywords: keyWords.join(", "),
        url: "/functions/properties",
         name: "Properties of Functions"
      },
       }
    }
   }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

const FACT_COMPONENTS = { FunctionGraph }

export default function PropertiesPage({ pageFactData, pageTheorems,  gsFigures, formulaSummaryData, pitfallData,evtCard, localExtremaProfile, functionPropertiesOutline, 
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  obj5Table,
  obj10Table,
  obj12Table,
  obj13Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Replace the input x by −x. What happens to the output?`,
        content: [
          `Try it on three functions at $x = 2$ and $x = -2$.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `For x² the output stays the same, for x³ it changes sign, and for x² + x neither happens.`,
        content: [
          ciTable('flipTable'),
          `The first two behave this way at every $x$, not only at $2$; the third does not follow either pattern.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Two outcomes are special: the output unchanged, or the output negated, for every x.`,
        content: [
          `To test algebraically: substitute $-x$ for $x$, simplify, and compare to $f(x)$ and $-f(x)$. If the result equals $f(x)$, the function is even. If it equals $-f(x)$, the function is odd. If neither, the function is neither even nor odd.`,
          `Most functions fall into the third category. The function $f(x) = x^2 + x$ satisfies $f(-x) = x^2 - x$, which equals neither $f(x)$ nor $-f(x)$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A function is [even](!/functions/definitions#even_function) when $f(-x) = f(x)$ for every $x$ in its domain, and [odd](!/functions/definitions#odd_function) when $f(-x) = -f(x)$ for every such $x$.`,
        formula: [
          `A function is even if its output is unchanged under negation of the input, for every $x$ in its [domain](!/functions/domain):`,
          `@academic[formula_callout:Even Function Test
$$f(-x) = f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
/functions/formulas#even_function_test]@`,
          `@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
          `A function is odd if its output is negated when the input is negated:`,
          `@academic[formula_callout:Odd Function Test
$$f(-x) = -f(x) \\quad \\text{for all } x \\in \\text{Dom}(f)$$
/functions/formulas#odd_function_test]@`,
          `@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
        ],
        footer: `So $x^2$ is even, $x^3$ is odd, and $x^2 + x$ is neither.`,
      },
      {
        id: 'kind',
        lead: `Even and odd are symmetries of the graph.`,
        content: [
          `The [graph](!/functions/graphs) is symmetric about the $y$-axis — the left half mirrors the right.`,
          `The function $f(x) = x^2$ is even: $f(-x) = (-x)^2 = x^2 = f(x)$. So are $f(x) = |x|$, $f(x) = x^4$, and $f(x) = \\cos(x)$.`,
          `The graph is symmetric about the origin — rotating it $180°$ around the origin produces the same curve.`,
          `The function $f(x) = x^3$ is odd: $f(-x) = (-x)^3 = -x^3 = -f(x)$. So are $f(x) = x$, $f(x) = x^5$, and $f(x) = \\sin(x)$.`,
          `For polynomials the substitution can be read term by term, since $(-x)^n = x^n$ when $n$ is even and $(-x)^n = -x^n$ when $n$ is odd. Each term either keeps its sign or flips it, and the function is even or odd only when all of its terms do the same.`,
          `The table below collects the three possible outcomes with the algebraic test, the graphical symmetry it implies, and a few examples for each.`,
          <DiagramFrame
            key={'feature-matrix-properties-properties-at-glance-matrix'}
            id="properties-properties-at-glance-matrix"
            title="Properties at a Glance"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
          <div key={'unit-odd'} dangerouslySetInnerHTML={{ __html: demoUnits.odd }} />,
          `Most functions are neither even nor odd; the two symmetries are special properties, not a dichotomy.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The domain must be symmetric, and odd powers alone do not make a function odd.`,
        content: [
          <FactWidget key="fact-even-odd-symmetric-domain" id="even-odd-symmetric-domain" data={pageFactData} components={FACT_COMPONENTS} layout="expanded" />,
          `@academic[pitfall,aside:true,width:35%:Judging by the exponents alone
Calling $f(x) = x^3 + 1$ odd because its power is odd fails the test: $f(-x) = -x^3 + 1$, while $-f(x) = -x^3 - 1$. The constant does not change sign, so $f$ is neither even nor odd.
[Read more](!#pitfall-judging-by-the-exponents-alone)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers symmetry, one-to-one, onto and bijective functions, monotonicity, boundedness, extrema, continuity and discontinuities, asymptotes, end behavior, periodicity, zeros, average rate of change, concavity, common pitfalls and an overview.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to tell if a function is even, odd or neither](!/functions/methods/even-odd-test) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-even'} dangerouslySetInnerHTML={{ __html: demoUnits.even }} />,
          `Symmetry about a vertical line other than the y-axis is a shifted even function.`,
          <DiagramFrame
            key={'taxonomy-properties-graph-symmetry-kinds'}
            id="properties-graph-symmetry-kinds"
            title="Symmetry"
            source="/functions/properties"
            related={false}
          >
            <Taxonomy data={tx_graphSymmetry} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-invertible-iff-bijective'} id="invertible-iff-bijective" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
                  <div key={'unit-oneToOne'} dangerouslySetInnerHTML={{ __html: demoUnits.oneToOne }} />,
          `One-to-one is exactly the property an inverse needs.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-onto'} dangerouslySetInnerHTML={{ __html: demoUnits.onto }} />,
          `Whether a function is onto is a statement about the codomain as much as about the function.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-inverse-of-bijection-bijective'} id="inverse-of-bijection-bijective" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-composition-one-to-one-onto'} id="composition-one-to-one-onto" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <DiagramFrame
            key={'feature-matrix-properties-bijective-functions-matrix'}
            id="properties-bijective-functions-matrix"
            title="Bijective Functions"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:A bijection is a perfect pairing of two sets, so it can be read in either direction.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-monotoneSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.monotoneSquare }} />,
          `Increasing and decreasing always describe stretches of the x-axis, never of the y-axis.`,
          <DiagramFrame
            key={'four-sides-increasing-decreasing-strict-or-not'}
            id="increasing-decreasing-strict-or-not"
            title="Increasing and Decreasing"
            source="/functions/properties"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_increasingDecreasing} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <div key={'unit-expLogMonotone'} dangerouslySetInnerHTML={{ __html: demoUnits.expLogMonotone }} />,
          `A strictly monotonic function never repeats an output, so it is always one-to-one.`,
          <DiagramFrame
            key={'taxonomy-properties-monotonic-kinds'}
            id="properties-monotonic-kinds"
            title="Monotonic Functions"
            source="/functions/properties"
            related={false}
          >
            <Taxonomy data={tx_monotonicKinds} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-boundedSine'} dangerouslySetInnerHTML={{ __html: demoUnits.boundedSine }} />,
          `A bounded function's whole graph fits inside one horizontal strip.`,
          <DiagramFrame
            key={'taxonomy-properties-boundedness-kinds'}
            id="properties-boundedness-kinds"
            title="Boundedness"
            source="/functions/properties"
            related={false}
          >
            <Taxonomy data={tx_boundednessKinds} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-localPeaks'} dangerouslySetInnerHTML={{ __html: demoUnits.localPeaks }} />,
          `Local extrema sit exactly where the function changes between increasing and decreasing.`,
          `The example on a graph: $f(x) = x^3 - 3x$ rises to a peak at $(-1, 2)$, falls to a valley at $(1, -2)$, and rises again. Already at $x = 2$ it is back to height $2$, since $f(2) = 8 - 6 = 2$, and beyond that it climbs past every value of the peak.`,
          <DiagramFrame
            key={'obj9-profile'}
            id="local-extrema-profile"
            title="Local extrema of x³ − 3x"
            source="/functions/properties"
          >
            <FunctionAnalysis data={localExtremaProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `The third marked point is the reason for the word "local": the peak at $x = -1$ is the highest value only among its neighbours, and the same height comes back at $x = 2$. Both extrema sit exactly where the direction strip changes, which is the turning-point rule above in one picture.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-extreme-value-theorem'} id="extreme-value-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-properties-absolute-extrema-matrix'}
            id="properties-absolute-extrema-matrix"
            title="Absolute Extrema"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-intermediate-value-theorem'} id="intermediate-value-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule4,
          <GraphSteps key={'gs-threeBreaks'} steps={gsFigures.threeBreaks} caption={"One continuous graph, then the three kinds of break: a jump, a hole, an explosion to infinity."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "Three different ways to break, and each one fails a different part of the definition. The first picture is the only one that could be drawn without lifting the pencil.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-properties-types-discontinuities-matrix'}
            id="properties-types-discontinuities-matrix"
            title="Types of Discontinuities"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          `@academic[punchline:Only a hole can be repaired by changing a single value; jumps, infinite breaks and oscillation cannot.]@`,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-properties-asymptotes-matrix'}
            id="properties-asymptotes-matrix"
            title="Asymptotes"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj13Table} />
          </DiagramFrame>,
                  <div key={'unit-asymptotes'} dangerouslySetInnerHTML={{ __html: demoUnits.asymptotes }} />,
          `Asymptotes are statements about limits drawn as lines.`,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <div key={'unit-endBehavior'} dangerouslySetInnerHTML={{ __html: demoUnits.endBehavior }} />,
          `For any polynomial, the degree and the sign of the leading coefficient settle the end behavior.`,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
                  <div key={'unit-periodic'} dangerouslySetInnerHTML={{ __html: demoUnits.periodic }} />,
          `Periodicity is why one cycle of a trigonometric function is enough to know all of it.`,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <Theorem key={'thm-multiplicity-crossing'} id="multiplicity-crossing" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj16.contentAfterRule5,
          <div key={'unit-multiplicity'} dangerouslySetInnerHTML={{ __html: demoUnits.multiplicity }} />,
          `Reading the multiplicities tells you how the graph meets the axis before you plot a single point.`,
        ]
    },
    {
        id:'17',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <div key={'unit-secant'} dangerouslySetInnerHTML={{ __html: demoUnits.secant }} />,
          `Shrinking the interval turns the secant into the tangent, and the average rate into the instantaneous one.`,
        ]
    },
    {
        id:'18',
        title:sectionsContent.obj18.title,
        link:sectionsContent.obj18.link,
        content:[
          sectionsContent.obj18.content,
          <div key={'unit-concavity'} dangerouslySetInnerHTML={{ __html: demoUnits.concavity }} />,
          `The same comparison with tangent lines works for any curve, wherever it bends.`,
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
            id="function-property-formula-summary"
            title="Function property conditions"
            source="/functions/properties"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj20.title,
        link:sectionsContent.obj20.link,
        content:[
          sectionsContent.obj20.content,
          <DiagramFrame
            key={'obj20-mistakes'}
            id="function-property-pitfalls"
            title="Common pitfalls with the properties of functions"
            source="/functions/properties"
            after={sectionsContent.obj20.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'19',
        title:sectionsContent.obj19.title,
        link:sectionsContent.obj19.link,
        content:[
          sectionsContent.obj19.content,
          <DiagramFrame
            key={'feature-matrix-properties-properties-at-glance-matrix-2'}
            id="properties-properties-at-glance-matrix-2"
            title="Properties at a Glance"
            source="/functions/properties"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj19-diagram'}
            id="function-properties-outline"
            title="Function properties by facet"
            source="/functions/properties"
          >
            <TaxonomyOutline data={functionPropertiesOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/properties" />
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}