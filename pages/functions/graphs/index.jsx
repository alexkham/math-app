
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

//   const keyWords=['graphing functions','function graphs','coordinate plane','plotting functions','x-intercept','y-intercept','reading graphs','sketching functions','graph interpretation','key features of graphs','types of curves','function graph examples','vertical line test','graph of a function']

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — comparison: y-intercept vs x-intercepts
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Intercept</th>
//       <th style="${tableHeaders.comparison}">Algebraic method</th>
//       <th style="${tableHeaders.comparison}">On the graph</th>
//       <th style="${tableHeaders.comparison}">How many possible</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept (0, f(0))</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate f(0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point where the curve crosses the y-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at most 1 (none if 0 ∉ domain)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">x-intercepts (c, 0)</td>
//       <td style="padding: 12px 15px; color: #34495e;">solve f(x) = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">point(s) where the curve crosses the x-axis</td>
//       <td style="padding: 12px 15px; color: #34495e;">0, 1, or many</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — aggregation: visible key features
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Feature</th>
//       <th style="${tableHeaders.aggregation}">What it looks like</th>
//       <th style="${tableHeaders.aggregation}">What it reveals about the function</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local maximum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a peak — the curve rises and then falls</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local high value; turning point from increasing to decreasing</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local minimum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a valley — the curve falls and then rises</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local low value; turning point from decreasing to increasing</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute maximum / minimum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the highest / lowest point on the entire curve</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the largest / smallest value the function ever takes</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical asymptote</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve rises or falls steeply near a vertical line, never reaching it</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function is undefined or unbounded at that x-value</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal asymptote</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve levels off toward a horizontal line at the far left or far right</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">end behavior approaches that y-value</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Hole</td>
//       <td style="padding: 12px 15px; color: #34495e;">a single missing point shown as an open circle</td>
//       <td style="padding: 12px 15px; color: #34495e;">removable discontinuity at that x-value</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: common curve shapes and the function families they signal
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Curve</th>
//       <th style="${tableHeaders.aggregation}">Function family</th>
//       <th style="${tableHeaders.aggregation}">Signature features</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear: f(x) = mx + b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant slope, no curvature, extends to infinity in both directions</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parabola</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic: f(x) = ax² + bx + c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single vertex; opens up if a &gt; 0, down if a &lt; 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">S-curve</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cubic: f(x) = ax³ + …</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inflection point; ends extend to opposite infinities</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbola</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rational, e.g. 1 ⁄ x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two branches separated by vertical and horizontal asymptotes</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Half-curve</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radical, e.g. √x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">begins at a fixed starting point, extends in one direction with gentle curvature</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">V-shape</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absolute value: |x|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two linear pieces meeting at a vertex; reflects below x-axis back up</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Wave</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trigonometric: sin, cos</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">periodic oscillation; bounded amplitude; cycles repeat indefinitely</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Growth / decay curve</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponential: aˣ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rises rapidly or decays; stays strictly on one side of the x-axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Staircase</td>
//       <td style="padding: 12px 15px; color: #34495e;">step / piecewise constant</td>
//       <td style="padding: 12px 15px; color: #34495e;">horizontal segments connected by jumps at boundaries</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: visual lookup card
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Question about f</th>
//       <th style="${tableHeaders.summary}">What to look for on the graph</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What is f(a)?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">go up from x = a on the x-axis until you meet the curve; read the y-coordinate</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What x satisfies f(x) = b?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">go across from y = b on the y-axis; read the x-coordinate of every intersection</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point where the curve crosses the y-axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercepts (zeros)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">points where the curve crosses or touches the x-axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal extent — every x-value the graph covers</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical extent — every y-value the curve reaches</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing / decreasing intervals</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">portions of the domain where the curve rises (increasing) or falls (decreasing) from left to right</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local extrema</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">peaks (local max) and valleys (local min) — the turning points</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute extrema</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the single highest and lowest points on the entire curve</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror across the y-axis (even function) or point symmetry about the origin (odd function)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">End behavior</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where the curve heads as x → ∞ and x → −∞ — to a finite limit (horizontal asymptote) or to ±∞</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Asymptotes</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical lines near which the curve diverges; horizontal or slanted lines the curve approaches at the extremes</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Continuity / discontinuities</td>
//       <td style="padding: 12px 15px; color: #34495e;">connected curve (continuous); breaks, jumps, or open-circle holes (discontinuous)</td>
//     </tr>
//   </tbody>
// </table>
// `
// const obj3MiniTable = `
// <table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
//   <thead>
//     <tr style="background: #f5f7fa;">
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;1</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
//   </tbody>
// </table>
// `


// const obj4MiniTable = `
// <table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
//   <thead>
//     <tr style="background: #f5f7fa;">
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
//       <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">5</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;3</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
//     <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">6</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">5</td></tr>
//   </tbody>
// </table>
// `

// const sectionsContent = {

//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Reading the Graph
 
// • [Domain](!/functions/definitions#domain) — horizontal extent: where the graph exists
// • [Range](!/functions/definitions#range) — vertical extent: what $y$-values the graph reaches
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — $x$-intercepts, where the curve crosses the horizontal axis
 
// ## Key Features
 
// • [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches at vertical blowups or horizontal extremes
// • [Local Maximum](!/functions/definitions#local_maximum) — a peak on the curve
// • [Local Minimum](!/functions/definitions#local_minimum) — a valley on the curve
 
// ## Connecting to Algebra
 
// • [Function](!/functions/definitions#function) — the graph encodes the function visually; the vertical line test confirms it
// • [Parent Function](!/functions/definitions#parent_function) — recognizing the parent shape identifies the family from the graph
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `The Coordinate Plane`,
//     content: `The coordinate plane is the stage on which functions are graphed. Two perpendicular number lines — the horizontal $x$-axis and the vertical $y$-axis — intersect at the origin $(0, 0)$ and extend infinitely in all directions.

// Every point in the plane is identified by an ordered pair $(x, y)$. The first coordinate gives the horizontal position: positive to the right of the origin, negative to the left. The second coordinate gives the vertical position: positive above the origin, negative below.

// The axes divide the plane into four quadrants. Quadrant I contains points where both coordinates are positive. Quadrant II has negative $x$ and positive $y$. Quadrant III has both coordinates negative. Quadrant IV has positive $x$ and negative $y$.

// Plotting a point means locating it on this grid. To plot $(3, -2)$, move $3$ units right from the origin, then $2$ units down. The point lies in Quadrant IV.

// This framework provides the canvas for every function graph. The $x$-axis represents input, the $y$-axis represents output, and the curve connecting plotted points shows how output depends on input.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `The Graph of a Function`,
//     content: `The graph of a function $f$ is the set of all points $(x, f(x))$ where $x$ is in the [domain](!/functions/domain). Each point pairs an input with its corresponding output, and the complete collection of such points forms a curve in the plane.

// For $f(x) = x^2$, the graph includes $(0, 0)$, $(1, 1)$, $(2, 4)$, $(-1, 1)$, $(-2, 4)$, and infinitely many other points. Connected together, they form the familiar parabola opening upward.

// The graph is a visual encoding of the function's behavior. Inputs run along the horizontal axis; outputs are measured vertically. To find $f(3)$ from the graph, locate $x = 3$ on the horizontal axis, move vertically to the curve, and read the $y$-coordinate of that point.

// Because a function assigns exactly one output to each input, the graph has a definitive property: every vertical line intersects it at most once. This is the vertical line test — if a vertical line crosses a curve twice, that curve does not represent a function.

// The graph transforms abstract relationships into geometric objects. Increasing behavior appears as a rising curve. Decreasing behavior appears as a falling curve. Symmetry, periodicity, and boundedness become visible patterns.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// //   obj3: {
// //     title: `Sketching Graphs from Equations`,
// //     content: `Given a function's equation, the most direct way to produce its graph is point plotting: choose input values, compute outputs, plot the resulting points, and connect them with an appropriate curve.

// // For $f(x) = x^2 - 4x + 3$, build a table of values:

// // | $x$ | $f(x)$ |
// // |-----|--------|
// // | $0$ | $3$ |
// // | $1$ | $0$ |
// // | $2$ | $-1$ |
// // | $3$ | $0$ |
// // | $4$ | $3$ |

// // Plot these five points and connect them with a smooth parabola. The curve passes through $(1, 0)$ and $(3, 0)$, reaches a minimum at $(2, -1)$, and opens upward.

// // Choosing strategic points improves efficiency. Include $x = 0$ to find the $y$-intercept. Solve $f(x) = 0$ to find $x$-intercepts. For quadratics, find the vertex. For rational functions, identify asymptotes. For periodic functions, capture at least one full period.

// // Recognizing the function type anticipates the shape. Linear equations produce lines. Quadratics produce parabolas. Cubics produce S-curves. Familiarity with [function families](!/functions/families) reduces guesswork — the shape is known in advance, and plotting confirms the specific position and scale.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// obj3: {
//   title: `Sketching Graphs from Equations`,
//   content: `Given a function's equation, the most direct way to produce its graph is point plotting: choose input values, compute outputs, plot the resulting points, and connect them with an appropriate curve.

// For $f(x) = x^2 - 4x + 3$, build a table of values:`,
//   contentAfter: `Plot these five points and connect them with a smooth parabola. The curve passes through $(1, 0)$ and $(3, 0)$, reaches a minimum at $(2, -1)$, and opens upward.

// Choosing strategic points improves efficiency. Include $x = 0$ to find the $y$-intercept. Solve $f(x) = 0$ to find $x$-intercepts. For quadratics, find the vertex. For rational functions, identify asymptotes. For periodic functions, capture at least one full period.

// Recognizing the function type anticipates the shape. Linear equations produce lines. Quadratics produce parabolas. Cubics produce S-curves. Familiarity with [function families](!/functions/families) reduces guesswork — the shape is known in advance, and plotting confirms the specific position and scale.`,
//   before: ``,
//   after: ``,
//   link: '',
// },



// //   obj4: {
// //     title: `Sketching Graphs from Tables`,
// //     content: `When a function is given as a table of input-output pairs rather than an equation, the graph emerges by plotting each pair and making reasonable connections.

// // A table provides discrete data:

// // | $x$ | $f(x)$ |
// // |-----|--------|
// // | $-2$ | $5$ |
// // | $0$ | $1$ |
// // | $2$ | $-3$ |
// // | $4$ | $1$ |
// // | $6$ | $5$ |

// // Plot the points $(-2, 5)$, $(0, 1)$, $(2, -3)$, $(4, 1)$, $(6, 5)$. If the function is continuous, connect them with a smooth curve. If the function is discrete — defined only at those specific inputs — leave the points unconnected.

// // Tables reveal exact values at sampled points but conceal behavior between samples. The function might oscillate wildly between listed values, or it might follow a simple pattern. Without additional information, connecting points assumes the simplest plausible behavior.

// // Context guides interpretation. A table of daily temperatures suggests a continuous underlying process; connecting points makes sense. A table of annual profits at year-end suggests discrete data; plotting only the given points may be more appropriate.

// // Tables cannot capture every feature — a maximum might occur between listed points, and asymptotes might lurk where no data exists. Graphs from tables are approximations, constrained by the data provided.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },


// obj4: {
//   title: `Sketching Graphs from Tables`,
//   content: `When a function is given as a table of input-output pairs rather than an equation, the graph emerges by plotting each pair and making reasonable connections.

// A table provides discrete data:`,
//   contentAfter: `Plot the points $(-2, 5)$, $(0, 1)$, $(2, -3)$, $(4, 1)$, $(6, 5)$. If the function is continuous, connect them with a smooth curve. If the function is discrete — defined only at those specific inputs — leave the points unconnected.

// Tables reveal exact values at sampled points but conceal behavior between samples. The function might oscillate wildly between listed values, or it might follow a simple pattern. Without additional information, connecting points assumes the simplest plausible behavior.

// Context guides interpretation. A table of daily temperatures suggests a continuous underlying process; connecting points makes sense. A table of annual profits at year-end suggests discrete data; plotting only the given points may be more appropriate.

// Tables cannot capture every feature — a maximum might occur between listed points, and asymptotes might lurk where no data exists. Graphs from tables are approximations, constrained by the data provided.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


//   obj5: {
//     title: `Reading Function Values from Graphs`,
//     content: `A graph answers questions about function values through geometric reading rather than algebraic calculation.

// To find $f(a)$ for a specific input $a$: locate $a$ on the horizontal axis, draw a vertical line to the curve, and read the $y$-coordinate of the intersection point. That $y$-value is $f(a)$.

// To find all $x$ such that $f(x) = b$ for a specific output $b$: locate $b$ on the vertical axis, draw a horizontal line to the curve, and read the $x$-coordinates of all intersection points. Each intersection gives a solution.

// The first question has at most one answer — a function produces exactly one output per input. The second question may have zero, one, or many answers — multiple inputs can share the same output.

// Precision depends on the graph's scale and clarity. Reading $f(2)$ from a carefully drawn graph might yield $f(2) = 3.7$, but the true value might be $3.71$ or $3.68$. Graphs provide estimates; equations provide exact values.

// Graphs also answer qualitative questions directly. Is $f(3)$ positive or negative? Check whether the point at $x = 3$ lies above or below the $x$-axis. Is $f(2) > f(5)$? Compare the heights of the graph at those two inputs.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Intercepts`,
//     content: `Intercepts are points where the graph crosses the coordinate axes. They anchor the graph to recognizable positions.

// The $y$-intercept is the point where the graph crosses the vertical axis. At this point, $x = 0$. To find it algebraically, evaluate $f(0)$. The $y$-intercept is $(0, f(0))$.

// A function has at most one $y$-intercept, since $x = 0$ produces at most one output. If $0$ is not in the domain, the function has no $y$-intercept.

// The $x$-intercepts are points where the graph crosses the horizontal axis. At these points, $y = 0$. To find them algebraically, solve $f(x) = 0$. Each solution $x = c$ gives an $x$-intercept $(c, 0)$.

// A function can have zero, one, or many $x$-intercepts. The parabola $f(x) = x^2 + 1$ has none — it never touches the $x$-axis. The parabola $f(x) = x^2$ has exactly one, at the origin. The sine function has infinitely many, at every integer multiple of $\\pi$.

// The $x$-intercepts are the zeros of the function, and finding them is equivalent to solving the equation $f(x) = 0$. This connection makes intercepts central to both graphing and equation-solving. The table below sets the two intercept types side by side with their algebraic methods, graphical meaning, and count.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Identifying Key Features Visually`,
//     content: `Beyond intercepts, graphs reveal features that characterize a function's behavior.

// Peaks are local high points — places where the graph rises to a summit and then descends. These are local maxima. Valleys are local low points — places where the graph descends to a trough and then rises. These are local minima. Together, peaks and valleys are the turning points of the graph.

// The absolute maximum is the highest point on the entire graph; the absolute minimum is the lowest. These may occur at turning points or at the endpoints of a restricted domain. Some functions have no absolute extrema — a line extends forever in both directions without reaching a highest or lowest point.

// Asymptotes are lines the graph approaches but never reaches. A vertical asymptote appears where the function blows up toward infinity; the graph rises or falls steeply, getting arbitrarily close to a vertical line. A horizontal asymptote describes end behavior — the graph levels off toward a fixed height as $x$ extends toward infinity.

// Holes are single missing points — places where the graph is undefined but the surrounding curve continues smoothly. Holes appear as open circles on carefully drawn graphs and correspond to removable discontinuities in the function.

// The table below collects each of these features with what it looks like on the graph and what it reveals about the underlying function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Types of Curves`,
//     content: `Different [function families](!/functions/families) produce different characteristic shapes. Recognizing these shapes enables faster graphing and deeper understanding.

// Lines come from linear functions $f(x) = mx + b$. They have constant slope, no curvature, and extend infinitely in both directions.

// Parabolas come from quadratic functions $f(x) = ax^2 + bx + c$. They open upward when $a > 0$, downward when $a < 0$, and have a single vertex where the curve turns.

// S-curves come from cubic functions. They feature one inflection point where the curve changes from bending one way to bending the other. Both ends extend to infinity, in opposite directions.

// Hyperbolas come from simple rational functions like $f(x) = 1/x$. They have two separate branches, one in Quadrants I and III, the other reflected. Vertical and horizontal asymptotes frame the curve.

// Half-curves come from radical functions like $f(x) = \\sqrt{x}$. They begin at a starting point and extend in one direction, curving gently.

// Waves come from trigonometric functions. They oscillate periodically, rising and falling in regular cycles that repeat forever.

// Growth and decay curves come from exponential functions. They rise rapidly toward infinity or decay toward zero, always staying on one side of the horizontal axis.

// The table below collects these and a few more parent shapes side by side — useful as a recognition card when looking at an unfamiliar graph and trying to identify the function family it belongs to.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Graphing Technology`,
//     content: `Graphing calculators and software automate the plotting process. Enter the function's equation, and the tool generates the graph instantly.

// Setting the viewing window determines what portion of the graph is visible. The default window may miss important features — a function with zeros at $x = 100$ and $x = -100$ will appear flat if the window shows only $-10 \\leq x \\leq 10$. Adjusting the window to capture all relevant behavior is essential.

// Trace features allow reading coordinates of points on the graph. Moving along the curve displays the $x$ and $y$ values at each position. This answers questions like "what is $f(2.5)$?" directly.

// Built-in tools find intercepts, maxima, minima, and intersections. These calculations may be numerical approximations rather than exact answers, but they provide valuable information quickly.

// Technology has limitations. It cannot show true asymptotic behavior — only increasingly steep curves within the finite window. It cannot reveal holes unless the software is designed to indicate them. Resolution limits mean that rapid oscillations may appear as solid bands.

// Technology is a tool for exploration and verification, not a replacement for understanding. Knowing what a graph should look like allows checking whether the technology is showing something meaningful or misleading.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Graph Interpretation`,
//     content: `Reading a graph is not just about extracting numbers — it is about understanding what the function does.

// Shape reveals behavior. A graph that rises from left to right represents an increasing function. A graph that oscillates represents periodic behavior. A graph that levels off toward a horizontal line represents bounded end behavior.

// The [domain](!/functions/domain) appears as horizontal extent. Where does the graph exist? Where are there gaps or asymptotes?

// The [range](!/functions/range) appears as vertical extent. How high does the graph reach? How low? Are there values of $y$ the graph never attains?

// Symmetry appears as visual balance. A graph symmetric about the $y$-axis represents an [even function](!/functions/properties). A graph symmetric about the origin represents an odd function.

// Comparing graphs reveals relationships between functions. Two functions with the same shape but different positions differ by a [transformation](!/functions/transformations). Two functions that intersect share common solutions.

// Graphs translate between the algebraic and the visual. The equation $f(x) = x^2 - 4$ states a rule; its graph shows a parabola crossing the $x$-axis at $\\pm 2$ and reaching a minimum at the origin. Both descriptions capture the same function, and fluency in reading both strengthens understanding of each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `What to Look For on a Graph`,
//     content: `Every question that can be asked about a function corresponds to a feature that can be located visually on its graph. The table below collects the most common questions — value lookups, intercepts, domain and range, monotonicity, extrema, symmetry, end behavior, asymptotes, and continuity — alongside the visual cue that answers each, useful as a reference card when reading any unfamiliar graph.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// const introContent = {
//   id: "intro",
//   title: "Functions Made Visible",
//   content: `An equation describes a function algebraically. A graph describes it visually. The graph of a function is the collection of all points $(x, f(x))$ plotted in the coordinate plane — a picture that reveals at a glance what the algebra might take pages to explain.

// From a graph, the shape of a function becomes immediate. Where does it rise? Where does it fall? Where does it cross the axes? Where does it reach its highest or lowest points? These questions, difficult to answer from a formula alone, become matters of simple observation once the function is drawn.`
// }




//   const faqQuestions = {
//     q1: {
//       question: "What is the graph of a function?",
//       answer: "The graph of a function is the set of all points (x, f(x)) plotted in the coordinate plane, where x is in the domain. Each point pairs an input with its corresponding output, forming a curve that visually encodes the function's behavior. Because a function assigns exactly one output to each input, every vertical line intersects the graph at most once."
//     },
//     q2: {
//       question: "How do you find the x-intercepts and y-intercept of a function graph?",
//       answer: "The y-intercept is found by evaluating f(0), giving the point (0, f(0)) where the graph crosses the vertical axis. The x-intercepts are found by solving f(x) = 0; each solution x = c gives an x-intercept at (c, 0). A function has at most one y-intercept but can have zero, one, or many x-intercepts."
//     },
//     q3: {
//       question: "How do you sketch a function graph from an equation?",
//       answer: "The most direct method is point plotting: choose input values, compute the corresponding outputs, plot the resulting points, and connect them with a smooth curve. Including strategic points such as the y-intercept, x-intercepts, and the vertex or turning point improves efficiency. Recognizing the function family in advance — linear, quadratic, cubic, etc. — allows you to anticipate the shape before plotting."
//     },
//     q4: {
//       question: "What key features can you identify from a function graph?",
//       answer: "A graph reveals intercepts, local maxima and minima (peaks and valleys), the absolute maximum and minimum, vertical and horizontal asymptotes, and any holes (removable discontinuities). The domain appears as the horizontal extent of the graph and the range as the vertical extent. Symmetry about the y-axis indicates an even function, while symmetry about the origin indicates an odd function."
//     },
//     q5: {
//       question: "What are the main types of curves produced by different function families?",
//       answer: "Linear functions produce straight lines, quadratics produce parabolas, and cubic functions produce S-shaped curves with an inflection point. Rational functions like 1/x produce hyperbolas with asymptotes, radical functions produce half-curves starting from a fixed point, trigonometric functions produce periodic waves, and exponential functions produce rapid growth or decay curves that stay on one side of the horizontal axis."
//     },
//   }

//   const seoData = {
//     title: "Graphs of Functions | Learn Math Class",
//     description: "Learn how to graph and analyze functions. Covers the coordinate plane, plotting techniques, intercepts, key features, types of curves, and graph interpretation.",
//     keywords: keyWords.join(", "),
//     url: "/functions/graphs",
//     name: "Graphs of Functions",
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
//         "The coordinate plane and how to plot points using ordered pairs",
//         "How to read and interpret the graph of a function",
//         "Sketching function graphs from equations and tables",
//         "Finding x-intercepts, y-intercepts, and key features of graphs",
//         "Identifying types of curves produced by different function families",
//         "Using graphs to interpret domain, range, symmetry, and end behavior"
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
//         },
//       ]
//     },
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj6Table,
//          obj7Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//          obj3MiniTable,
//          obj4MiniTable,
//           seoData: {
//         title: "Graphs of Functions | Learn Math Class",
//         description: "Learn how to graph and analyze functions. Covers the coordinate plane, plotting techniques, intercepts, key features, types of curves, and graph interpretation.",
//         keywords: keyWords.join(", "),
//         url: "/functions/graphs",
//          name: "Graphs of Functions"
//       },
//        }
//     }
//    }

// export default function GraphsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj6Table,
//   obj7Table,
//   obj8Table,
//   summaryTable,
//   faqQuestions,
//   schemas,
//   obj3MiniTable,
//   obj4MiniTable,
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
//         ]
//     },
//     // {
//     //     id:'3',
//     //     title:sectionsContent.obj3.title,
//     //     link:sectionsContent.obj3.link,
//     //     content:[
//     //       sectionsContent.obj3.content,
//     //     ]
//     // },
//     // {
//     //     id:'4',
//     //     title:sectionsContent.obj4.title,
//     //     link:sectionsContent.obj4.link,
//     //     content:[
//     //       sectionsContent.obj4.content,
//     //     ]
//     // },

//     {
//     id:'3',
//     title:sectionsContent.obj3.title,
//     link:sectionsContent.obj3.link,
//     content:[
//       sectionsContent.obj3.content,
//       <div key={'obj3-mini-table'} style={tableWrapStyle}
//            dangerouslySetInnerHTML={{ __html: obj3MiniTable }} />,
//       sectionsContent.obj3.contentAfter,
//     ]
// },

// {
//     id:'4',
//     title:sectionsContent.obj4.title,
//     link:sectionsContent.obj4.link,
//     content:[
//       sectionsContent.obj4.content,
//       <div key={'obj4-mini-table'} style={tableWrapStyle}
//            dangerouslySetInnerHTML={{ __html: obj4MiniTable }} />,
//       sectionsContent.obj4.contentAfter,
//     ]
// },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Graphs of Functions</h1>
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
import renderFunctionPlotV3 from '@/app/utils/illustrations/functions/graphs/functionPlot.v3'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to graph a function and read its graph. The page covers the coordinate plane, sketching graphs from equations and tables, reading values and intercepts, spotting key features and types of curves, using graphing technology and interpreting graphs in context.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="10" x2="10" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="20" y1="10" x2="20" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="30" y1="10" x2="30" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="40" y1="10" x2="40" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="50" y1="10" x2="50" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="60" y1="10" x2="60" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="70" y1="10" x2="70" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="10" x2="70" y2="10" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="18" x2="70" y2="18" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="26" x2="70" y2="26" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="34" x2="70" y2="34" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="42" x2="70" y2="42" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="50" x2="70" y2="50" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="58" x2="70" y2="58" stroke="#E3ECF6" stroke-width="0.6" stroke-linecap="round"/><line x1="10" y1="34" x2="70" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="10" x2="40" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M10.0 14.0 L10.8 15.8 L11.5 17.5 L12.2 19.2 L13.0 20.8 L13.8 22.4 L14.5 24.0 L15.2 25.5 L16.0 27.0 L16.8 28.4 L17.5 29.8 L18.2 31.1 L19.0 32.4 L19.8 33.6 L20.5 34.8 L21.2 35.9 L22.0 37.0 L22.8 38.1 L23.5 39.1 L24.2 40.1 L25.0 41.0 L25.8 41.9 L26.5 42.7 L27.3 43.5 L28.0 44.2 L28.8 44.9 L29.5 45.6 L30.2 46.2 L31.0 46.8 L31.8 47.3 L32.5 47.8 L33.2 48.2 L34.0 48.6 L34.8 48.9 L35.5 49.2 L36.2 49.4 L37.0 49.6 L37.8 49.8 L38.5 49.9 L39.2 50.0 L40.0 50.0 L40.8 50.0 L41.5 49.9 L42.2 49.8 L43.0 49.6 L43.8 49.4 L44.5 49.2 L45.2 48.9 L46.0 48.6 L46.7 48.2 L47.5 47.8 L48.3 47.3 L49.0 46.8 L49.8 46.2 L50.5 45.6 L51.2 44.9 L52.0 44.2 L52.8 43.5 L53.5 42.7 L54.2 41.9 L55.0 41.0 L55.8 40.1 L56.5 39.1 L57.2 38.1 L58.0 37.0 L58.8 35.9 L59.5 34.8 L60.2 33.6 L61.0 32.4 L61.7 31.1 L62.5 29.8 L63.3 28.4 L64.0 27.0 L64.8 25.5 L65.5 24.0 L66.2 22.4 L67.0 20.8 L67.8 19.2 L68.5 17.5 L69.2 15.8 L70.0 14.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="34" r="2.2" fill="#854F0B"/><circle cx="60" cy="34" r="2.2" fill="#854F0B"/><circle cx="40" cy="50" r="2.2" fill="#27500A"/><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">intercepts and shape</text></svg>`,
}

const sw_graphingTechnology = {
  center: { name: 'Graphing technology', sub: 'calculators and software' },
  quadrants: [
    { title: 'Viewing window', items: [
      'Determines what portion of the graph is visible.',
      { text: 'The default window may miss important features.', note: 'zeros at $x = 100$ and $x = -100$ do not show on $-10 \\leq x \\leq 10$' } ] },
    { title: 'Trace', items: [
      'Reads the coordinates of points on the graph.',
      { text: 'Moving along the curve displays $x$ and $y$ at each position.', note: 'answers "what is $f(2.5)$?" directly' } ] },
    { title: 'Built-in tools', items: [
      'Find intercepts, maxima, minima, and intersections.',
      'Results may be numerical approximations rather than exact answers.' ] },
    { title: 'Limitations', tone: 'c', items: [
      'No true asymptotic behavior, only increasingly steep curves within the finite window.',
      'No holes, unless the software is designed to indicate them.',
      'Rapid oscillations may appear as solid bands.' ] }
  ],
  note: { label: 'A tool, not a replacement', text: 'Knowing what a graph should look like allows checking whether the technology is showing something meaningful or misleading.' }
};

import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_quadrants = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'A point $(x, y)$ off the axes', sub: 'the axes divide the plane into four quadrants' },
    branches: [
      { leaves: [
        { name: 'Quadrant I', condition: 'Both coordinates are positive.', example: 'right of the origin, above it' },
        { name: 'Quadrant II', condition: 'Negative $x$ and positive $y$.', example: 'left of the origin, above it' },
        { name: 'Quadrant III', condition: 'Both coordinates are negative.', example: 'left of the origin, below it' },
        { name: 'Quadrant IV', condition: 'Positive $x$ and negative $y$.', example: '$(3, -2)$: $3$ units right, then $2$ units down' }
      ] }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Intercepts"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"y-intercept","type":"text"},{"id":"c2","name":"x-intercepts","type":"text"}],"items":[{"id":"r1","name":"Where it is","values":{"c1":"on the y-axis (the vertical axis)","c2":"on the x-axis (the horizontal axis)"}},{"id":"r2","name":"Which coordinate is 0","values":{"c1":"x = 0","c2":"y = 0"}},{"id":"r3","name":"Form of the point","values":{"c1":"(0, f(0))","c2":"(c, 0) with f(c) = 0"}},{"id":"r4","name":"Question it answers","values":{"c1":"What is the output at the input 0?","c2":"At which inputs is the output 0?"}},{"id":"r5","name":"How to find it","values":{"c1":"evaluate f(0)","c2":"solve f(x) = 0"}},{"id":"r6","name":"For f(x) = x² − 2x − 3","values":{"c1":"(0, −3)","c2":"(−1, 0) and (3, 0)"}},{"id":"r7","name":"How many","values":{"c1":"at most 1","c2":"0, 1 or many"}},{"id":"r8","name":"When there is none","values":{"c1":"0 is not in the domain","c2":"f(x) = 0 has no real solution"}},{"id":"r9","name":"Other names","values":{"c1":"initial value, vertical intercept","c2":"zeros, roots, horizontal intercepts"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FunctionAnalysis 2026-11-15: replaces the table summaryTable ("What to Look For on a Graph"); every row keeps the table's own wording as its second line.
const whatToLookForTheme = { title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }
const whatToLookForOnGraph = {
  header: { kicker: 'Reading a graph', title: 'What to look for', formula: '$f(x) = x^3 - 3x + 1$' },
  graph: {
    xRange: [-2.4, 2.4],
    yRange: [-3.6, 5],
    fn: (x) => x ** 3 - 3 * x + 1,
    xTicks: [-2, -1, 0, 1, 2],
    yTicks: [-1, 1, 3],
  },
  features: [
    { id: 'val', points: [{ x: 2, y: 3, dx: 16, dy: 4 }] },
    { id: 'yint', points: [{ x: 0, y: 1, dx: 16, dy: -10 }] },
    { id: 'zeros', dropLine: true, points: [{ x: -1.8794, y: 0, dx: -16, dy: -12 }, { x: 0.3473, y: 0, dx: 14, dy: 14 }, { x: 1.5321, y: 0, dx: 16, dy: 12 }] },
    { id: 'ext', kind: 'warm', dropLine: true, points: [{ x: -1, y: 3, dx: 0, dy: -16 }, { x: 1, y: -1, dx: 0, dy: 16 }] },
  ],
  intervals: [
    { label: 'Trend', spans: [
      { from: null, to: -1, kind: 'pos', text: '↗ increasing' },
      { from: -1, to: 1, kind: 'neg', text: '↘ decreasing' },
      { from: 1, to: null, kind: 'pos', text: '↗ increasing' },
    ] },
  ],
  properties: [
    { letter: 'A', name: 'Values', note: 'one point at a time', rows: [
      { featureId: 'val', label: 'What is f(a)?', value: 'f(2) = 3', sub: 'go up from x = a on the x-axis until you meet the curve; read the y-coordinate' },
      { label: 'What x satisfies f(x) = b?', value: 'f(x) = 3 at x = −1 and x = 2', sub: 'go across from y = b on the y-axis; read the x-coordinate of every intersection' },
    ] },
    { letter: 'B', name: 'Key points', note: 'marked on the graph', rows: [
      { featureId: 'yint', label: 'y-intercept', value: '(0, 1)', sub: 'point where the curve crosses the y-axis' },
      { featureId: 'zeros', label: 'x-intercepts (zeros)', value: 'x ≈ −1.88, 0.35, 1.53', sub: 'points where the curve crosses or touches the x-axis' },
      { featureId: 'ext', label: 'Local extrema', value: 'max (−1, 3), min (1, −1)', tone: 'warm', sub: 'peaks (local max) and valleys (local min) — the turning points' },
      { label: 'Absolute extrema', value: 'none here', tone: 'na', sub: 'the single highest and lowest points on the entire curve' },
    ] },
    { letter: 'C', name: 'Extent and direction', note: 'the whole curve', rows: [
      { label: 'Domain', value: 'all real x', sub: 'horizontal extent — every x-value the graph covers' },
      { label: 'Range', value: 'all real y', sub: 'vertical extent — every y-value the curve reaches' },
      { label: 'Increasing / decreasing intervals', value: 'rises for x < −1 and x > 1, falls between', sub: 'portions of the domain where the curve rises (increasing) or falls (decreasing) from left to right' },
      { label: 'End behavior', value: 'down to −∞ on the left, up to +∞ on the right', sub: 'where the curve heads as x → ∞ and x → −∞ — to a finite limit (horizontal asymptote) or to ±∞' },
    ] },
    { letter: 'D', name: 'Shape', note: 'the whole curve', rows: [
      { label: 'Symmetry', value: 'none here', tone: 'na', sub: 'mirror across the y-axis (even function) or point symmetry about the origin (odd function)' },
      { label: 'Asymptotes', value: 'none here', tone: 'na', sub: 'vertical lines near which the curve diverges; horizontal or slanted lines the curve approaches at the extremes' },
      { label: 'Continuity / discontinuities', value: 'continuous', sub: 'connected curve (continuous); breaks, jumps, or open-circle holes (discontinuous)' },
    ] },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Types of Curves"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Curve","features":[{"id":"c1","name":"Function family","type":"text"},{"id":"c2","name":"Signature features","type":"text"}],"items":[{"id":"r1","name":"Line","values":{"c1":"linear: f(x) = mx + b","c2":"constant slope, no curvature, extends to infinity in both directions"}},{"id":"r2","name":"Parabola","values":{"c1":"quadratic: f(x) = ax² + bx + c","c2":"single vertex; opens up if a > 0, down if a < 0"}},{"id":"r3","name":"S-curve","values":{"c1":"cubic: f(x) = ax³ + …","c2":"one inflection point; ends extend to opposite infinities"}},{"id":"r4","name":"Hyperbola","values":{"c1":"rational, e.g. 1 ⁄ x","c2":"two branches separated by vertical and horizontal asymptotes"}},{"id":"r5","name":"Half-curve","values":{"c1":"radical, e.g. √x","c2":"begins at a fixed starting point, extends in one direction with gentle curvature"}},{"id":"r6","name":"V-shape","values":{"c1":"absolute value: |x|","c2":"two linear pieces meeting at a vertex; reflects below x-axis back up"}},{"id":"r7","name":"Wave","values":{"c1":"trigonometric: sin, cos","c2":"periodic oscillation; bounded amplitude; cycles repeat indefinitely"}},{"id":"r8","name":"Growth / decay curve","values":{"c1":"exponential: aˣ","c2":"rises rapidly or decays; stays strictly on one side of the x-axis"}},{"id":"r9","name":"Staircase","values":{"c1":"step / piecewise constant","c2":"horizontal segments connected by jumps at boundaries"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Identifying Key Features Visually"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Feature","features":[{"id":"c1","name":"What it looks like","type":"text"},{"id":"c2","name":"What it reveals about the function","type":"text"}],"items":[{"id":"r1","name":"Local maximum","values":{"c1":"a peak — the curve rises and then falls","c2":"local high value; turning point from increasing to decreasing"}},{"id":"r2","name":"Local minimum","values":{"c1":"a valley — the curve falls and then rises","c2":"local low value; turning point from decreasing to increasing"}},{"id":"r3","name":"Absolute maximum / minimum","values":{"c1":"the highest / lowest point on the entire curve","c2":"the largest / smallest value the function ever takes"}},{"id":"r4","name":"Vertical asymptote","values":{"c1":"curve rises or falls steeply near a vertical line, never reaching it","c2":"function is undefined or unbounded at that x-value"}},{"id":"r5","name":"Horizontal asymptote","values":{"c1":"curve levels off toward a horizontal line at the far left or far right","c2":"end behavior approaches that y-value"}},{"id":"r6","name":"Hole","values":{"c1":"a single missing point shown as an open circle","c2":"removable discontinuity at that x-value"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the intercepts of a function", href: "/functions/methods/find-intercepts", desc: "Evaluate $f(0)$ for the $y$-intercept; solve $f(x) = 0$ for the $x$-intercepts and keep the solutions in the domain.", level: "composite", here: "#6" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Analyze a function", href: "/functions/methods/analyze-function", desc: "Work through domain, intercepts, symmetry, rise and fall, turning points, end behavior and range in a fixed order.", level: "composite" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Identify the family of a function", href: "/functions/methods/identify-function-family", desc: "A decision tree from what you see in the formula to the family and the method that handles it.", level: "strategy" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/functions/graphs')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/functions/graphs')

  const keyWords=['graphing functions','function graphs','coordinate plane','plotting functions','x-intercept','y-intercept','reading graphs','sketching functions','graph interpretation','key features of graphs','types of curves','function graph examples','vertical line test','graph of a function']

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — comparison: y-intercept vs x-intercepts
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Intercept</th>
      <th style="${tableHeaders.comparison}">Algebraic method</th>
      <th style="${tableHeaders.comparison}">On the graph</th>
      <th style="${tableHeaders.comparison}">How many possible</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept (0, f(0))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate f(0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point where the curve crosses the y-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at most 1 (none if 0 ∉ domain)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">x-intercepts (c, 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">solve f(x) = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">point(s) where the curve crosses the x-axis</td>
      <td style="padding: 12px 15px; color: #34495e;">0, 1, or many</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: visible key features
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Feature</th>
      <th style="${tableHeaders.aggregation}">What it looks like</th>
      <th style="${tableHeaders.aggregation}">What it reveals about the function</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local maximum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a peak — the curve rises and then falls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local high value; turning point from increasing to decreasing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local minimum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a valley — the curve falls and then rises</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local low value; turning point from decreasing to increasing</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute maximum / minimum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the highest / lowest point on the entire curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the largest / smallest value the function ever takes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve rises or falls steeply near a vertical line, never reaching it</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function is undefined or unbounded at that x-value</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve levels off toward a horizontal line at the far left or far right</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">end behavior approaches that y-value</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Hole</td>
      <td style="padding: 12px 15px; color: #34495e;">a single missing point shown as an open circle</td>
      <td style="padding: 12px 15px; color: #34495e;">removable discontinuity at that x-value</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: common curve shapes and the function families they signal
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Curve</th>
      <th style="${tableHeaders.aggregation}">Function family</th>
      <th style="${tableHeaders.aggregation}">Signature features</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear: f(x) = mx + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant slope, no curvature, extends to infinity in both directions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parabola</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic: f(x) = ax² + bx + c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single vertex; opens up if a &gt; 0, down if a &lt; 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">S-curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cubic: f(x) = ax³ + …</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one inflection point; ends extend to opposite infinities</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbola</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rational, e.g. 1 ⁄ x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two branches separated by vertical and horizontal asymptotes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Half-curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radical, e.g. √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">begins at a fixed starting point, extends in one direction with gentle curvature</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">V-shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absolute value: |x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two linear pieces meeting at a vertex; reflects below x-axis back up</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Wave</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trigonometric: sin, cos</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">periodic oscillation; bounded amplitude; cycles repeat indefinitely</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Growth / decay curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponential: aˣ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rises rapidly or decays; stays strictly on one side of the x-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Staircase</td>
      <td style="padding: 12px 15px; color: #34495e;">step / piecewise constant</td>
      <td style="padding: 12px 15px; color: #34495e;">horizontal segments connected by jumps at boundaries</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: visual lookup card
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Question about f</th>
      <th style="${tableHeaders.summary}">What to look for on the graph</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What is f(a)?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">go up from x = a on the x-axis until you meet the curve; read the y-coordinate</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What x satisfies f(x) = b?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">go across from y = b on the y-axis; read the x-coordinate of every intersection</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">point where the curve crosses the y-axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercepts (zeros)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">points where the curve crosses or touches the x-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal extent — every x-value the graph covers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical extent — every y-value the curve reaches</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Increasing / decreasing intervals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">portions of the domain where the curve rises (increasing) or falls (decreasing) from left to right</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Local extrema</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">peaks (local max) and valleys (local min) — the turning points</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute extrema</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the single highest and lowest points on the entire curve</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror across the y-axis (even function) or point symmetry about the origin (odd function)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">End behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where the curve heads as x → ∞ and x → −∞ — to a finite limit (horizontal asymptote) or to ±∞</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Asymptotes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical lines near which the curve diverges; horizontal or slanted lines the curve approaches at the extremes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Continuity / discontinuities</td>
      <td style="padding: 12px 15px; color: #34495e;">connected curve (continuous); breaks, jumps, or open-circle holes (discontinuous)</td>
    </tr>
  </tbody>
</table>
`
const obj3MiniTable = `
<table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
  <thead>
    <tr style="background: #f5f7fa;">
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;1</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">3</td></tr>
  </tbody>
</table>
`


const obj4MiniTable = `
<table style="border-collapse: collapse; margin: 16px auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 14px; color: #34495e;">
  <thead>
    <tr style="background: #f5f7fa;">
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">x</th>
      <th style="padding: 6px 16px; border: 1px solid #e1e4e8; font-weight: 600; color: #06357a; text-align: center;">f(x)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">5</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">0</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">2</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">&minus;3</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">4</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">1</td></tr>
    <tr><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">6</td><td style="padding: 5px 16px; border: 1px solid #e1e4e8; text-align: center;">5</td></tr>
  </tbody>
</table>
`

// Concept introduction (section 2, "The Graph of a Function") — template A,
// definition last. Running instance: f(x) = x², input-output pairs turned
// into points. Old obj2 text is kept in sectionsContent.obj2, unused; its
// rule box, five passages and the pointsSquare demo frame with its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPairTable = ciTableOpen(['input x', 'output f(x) = x²', 'point (x, f(x))']) +
  ciRow(['−2', '4', '(−2, 4)']) +
  ciRow(['−1', '1', '(−1, 1)'], { shade: true }) +
  ciRow(['0', '0', '(0, 0)']) +
  ciRow(['0.5', '0.25', '(0.5, 0.25)'], { shade: true }) +
  ciRow(['1', '1', '(1, 1)']) +
  ciRow(['2', '4', '(2, 4)'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

  obj0 : {
  title: `Key Terms`,
  content: `
## Reading the Graph
 
• [Domain](!/functions/definitions#domain) — horizontal extent: where the graph exists
• [Range](!/functions/definitions#range) — vertical extent: what $y$-values the graph reaches
• [Zero of a Function](!/functions/definitions#zero_of_a_function) — $x$-intercepts, where the curve crosses the horizontal axis
 
## Key Features
 
• [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches at vertical blowups or horizontal extremes
• [Local Maximum](!/functions/definitions#local_maximum) — a peak on the curve
• [Local Minimum](!/functions/definitions#local_minimum) — a valley on the curve
 
## Connecting to Algebra
 
• [Function](!/functions/definitions#function) — the graph encodes the function visually; the vertical line test confirms it
• [Parent Function](!/functions/definitions#parent_function) — recognizing the parent shape identifies the family from the graph
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `The Coordinate Plane`,
    content: `@fact[line-never-visits-all-quadrants]@

The coordinate plane is the stage on which functions are graphed. Two perpendicular number lines — the horizontal $x$-axis and the vertical $y$-axis — intersect at the origin $(0, 0)$ and extend infinitely in all directions.

Every point in the plane is identified by an ordered pair $(x, y)$. The first coordinate gives the horizontal position: positive to the right of the origin, negative to the left. The second coordinate gives the vertical position: positive above the origin, negative below.


The axes divide the plane into four quadrants. Quadrant I contains points where both coordinates are positive. Quadrant II has negative $x$ and positive $y$. Quadrant III has both coordinates negative. Quadrant IV has positive $x$ and negative $y$.

Plotting a point means locating it on this grid. To plot $(3, -2)$, move $3$ units right from the origin, then $2$ units down. The point lies in Quadrant IV.

This framework provides the canvas for every function graph. The $x$-axis represents input, the $y$-axis represents output, and the curve connecting plotted points shows how output depends on input.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `The Graph of a Function`,
    content: `The graph of a function $f$ is the set of all points $(x, f(x))$ where $x$ is in the [domain](!/functions/domain). Each point pairs an input with its corresponding output, and the complete collection of such points forms a curve in the plane.

For $f(x) = x^2$, the graph includes $(0, 0)$, $(1, 1)$, $(2, 4)$, $(-1, 1)$, $(-2, 4)$, and infinitely many other points. Connected together, they form the familiar parabola opening upward.

The graph is a visual encoding of the function's behavior. Inputs run along the horizontal axis; outputs are measured vertically. To find $f(3)$ from the graph, locate $x = 3$ on the horizontal axis, move vertically to the curve, and read the $y$-coordinate of that point.

This is the vertical line test — if a vertical line crosses a curve twice, that curve does not represent a function.

The graph transforms abstract relationships into geometric objects. Increasing behavior appears as a rising curve. Decreasing behavior appears as a falling curve. Symmetry, periodicity, and boundedness become visible patterns.`,
    before: ``,
    after: ``,
    link: '',
  },

//   obj3: {
//     title: `Sketching Graphs from Equations`,
//     content: `Given a function's equation, the most direct way to produce its graph is point plotting: choose input values, compute outputs, plot the resulting points, and connect them with an appropriate curve.

// For $f(x) = x^2 - 4x + 3$, build a table of values:

// | $x$ | $f(x)$ |
// |-----|--------|
// | $0$ | $3$ |
// | $1$ | $0$ |
// | $2$ | $-1$ |
// | $3$ | $0$ |
// | $4$ | $3$ |

// Plot these five points and connect them with a smooth parabola. The curve passes through $(1, 0)$ and $(3, 0)$, reaches a minimum at $(2, -1)$, and opens upward.

// Choosing strategic points improves efficiency. Include $x = 0$ to find the $y$-intercept. Solve $f(x) = 0$ to find $x$-intercepts. For quadratics, find the vertex. For rational functions, identify asymptotes. For periodic functions, capture at least one full period.

// Recognizing the function type anticipates the shape. Linear equations produce lines. Quadratics produce parabolas. Cubics produce S-curves. Familiarity with [function families](!/functions/families) reduces guesswork — the shape is known in advance, and plotting confirms the specific position and scale.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

obj3: {
  title: `Sketching Graphs from Equations`,
  content: `Given a function's equation, the most direct way to produce its graph is point plotting: choose input values, compute outputs, plot the resulting points, and connect them with an appropriate curve.

For $f(x) = x^2 - 4x + 3$, build a table of values:`,
  contentAfter: `@academic[pitfall,aside:true,width:35%:Joining points with straight segments
Joining $(1, 0)$, $(2, -1)$ and $(3, 0)$ with a ruler draws a sharp corner at the vertex and puts the graph above $x = 1.5$ at height $-0.5$. The curve is smooth and lower there: $f(1.5) = 2.25 - 6 + 3 = -0.75$.
[Read more](!#pitfall-joining-points-with-straight-segments)]@

Plot these five points and connect them with a smooth parabola. The curve passes through $(1, 0)$ and $(3, 0)$, reaches a minimum at $(2, -1)$, and opens upward.

Choosing strategic points improves efficiency. Include $x = 0$ to find the $y$-intercept. Solve $f(x) = 0$ to find $x$-intercepts. For quadratics, find the vertex. For rational functions, identify asymptotes. For periodic functions, capture at least one full period.

Recognizing the function type anticipates the shape. Linear equations produce lines. Quadratics produce parabolas. Cubics produce S-curves. Familiarity with [function families](!/functions/families) reduces guesswork — the shape is known in advance, and plotting confirms the specific position and scale.`,
  before: ``,
  after: ``,
  link: '',
},



//   obj4: {
//     title: `Sketching Graphs from Tables`,
//     content: `When a function is given as a table of input-output pairs rather than an equation, the graph emerges by plotting each pair and making reasonable connections.

// A table provides discrete data:

// | $x$ | $f(x)$ |
// |-----|--------|
// | $-2$ | $5$ |
// | $0$ | $1$ |
// | $2$ | $-3$ |
// | $4$ | $1$ |
// | $6$ | $5$ |

// Plot the points $(-2, 5)$, $(0, 1)$, $(2, -3)$, $(4, 1)$, $(6, 5)$. If the function is continuous, connect them with a smooth curve. If the function is discrete — defined only at those specific inputs — leave the points unconnected.

// Tables reveal exact values at sampled points but conceal behavior between samples. The function might oscillate wildly between listed values, or it might follow a simple pattern. Without additional information, connecting points assumes the simplest plausible behavior.

// Context guides interpretation. A table of daily temperatures suggests a continuous underlying process; connecting points makes sense. A table of annual profits at year-end suggests discrete data; plotting only the given points may be more appropriate.

// Tables cannot capture every feature — a maximum might occur between listed points, and asymptotes might lurk where no data exists. Graphs from tables are approximations, constrained by the data provided.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },


obj4: {
  title: `Sketching Graphs from Tables`,
  content: `When a function is given as a table of input-output pairs rather than an equation, the graph emerges by plotting each pair and making reasonable connections.

A table provides discrete data:`,
  contentAfter: `Plot the points $(-2, 5)$, $(0, 1)$, $(2, -3)$, $(4, 1)$, $(6, 5)$. If the function is continuous, connect them with a smooth curve. If the function is discrete — defined only at those specific inputs — leave the points unconnected.

Tables reveal exact values at sampled points but conceal behavior between samples. The function might oscillate wildly between listed values, or it might follow a simple pattern. Without additional information, connecting points assumes the simplest plausible behavior.

Context guides interpretation. A table of daily temperatures suggests a continuous underlying process; connecting points makes sense. A table of annual profits at year-end suggests discrete data; plotting only the given points may be more appropriate.

Tables cannot capture every feature — a maximum might occur between listed points, and asymptotes might lurk where no data exists. Graphs from tables are approximations, constrained by the data provided.`,
  before: ``,
  after: ``,
  link: '',
},


  obj5: {
    title: `Reading Function Values from Graphs`,
    content: `A graph answers questions about function values through geometric reading rather than algebraic calculation.

To find $f(a)$ for a specific input $a$: locate $a$ on the horizontal axis, draw a vertical line to the curve, and read the $y$-coordinate of the intersection point. That $y$-value is $f(a)$.

To find all $x$ such that $f(x) = b$ for a specific output $b$: locate $b$ on the vertical axis, draw a horizontal line to the curve, and read the $x$-coordinates of all intersection points. Each intersection gives a solution.

@academic[pitfall,aside:true,width:35%:Stopping at the first intersection
Solving $f(x) = 5$ for $f(x) = x^2 - 4$ by reading only the crossing on the right gives $x = 3$ alone. The line $y = 5$ meets the parabola twice: $x = -3$ and $x = 3$.
[Read more](!#pitfall-stopping-at-the-first-intersection)]@

The first question has at most one answer — a function produces exactly one output per input. The second question may have zero, one, or many answers — multiple inputs can share the same output.

Precision depends on the graph's scale and clarity. Reading $f(2)$ from a carefully drawn graph might yield $f(2) = 3.7$, but the true value might be $3.71$ or $3.68$. Graphs provide estimates; equations provide exact values.

Graphs also answer qualitative questions directly. Is $f(3)$ positive or negative? Check whether the point at $x = 3$ lies above or below the $x$-axis. Is $f(2) > f(5)$? Compare the heights of the graph at those two inputs.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Intercepts`,
    intro: `An intercept is a point where the graph meets one of the coordinate axes. There are two axes, so there are two types of intercept.

**The $y$-intercept** is where the graph meets the vertical axis, so it is also called the vertical intercept. Every point of that axis has $x = 0$, so the $y$-intercept is the point $(0, f(0))$: the output of the function at the input $0$. It is found by evaluating $f(0)$.

**The $x$-intercepts** are where the graph meets the horizontal axis, so they are also called the horizontal intercepts. Every point of that axis has $y = 0$, so the $x$-intercepts are the points $(c, 0)$ with $f(c) = 0$: the inputs at which the output is $0$. They are found by solving the equation $f(x) = 0$.

The picture shows both types on the graph of $f(x) = x^2 - 2x - 3$: the $y$-intercept $(0, -3)$ and the two $x$-intercepts $(-1, 0)$ and $(3, 0)$.`,
    meaning: `The two types answer two different questions. The $y$-intercept answers: what does the function give when the input is $0$? In applications this is the starting value, also called the initial value. The $x$-intercepts answer: at which inputs does the function give $0$? These inputs are also called the zeros, or roots, of the function.

The two types also differ in number. This parabola has one $y$-intercept and two $x$-intercepts. Another graph can have no $x$-intercept, one, or many, but it never has more than one $y$-intercept. An intercept can also be missing: there is no $y$-intercept when $0$ is not in the domain, and no $x$-intercept when $f(x) = 0$ has no real solution.

The table compares the two types aspect by aspect.`,
    content: `@fact[at-most-one-y-intercept
To find the $y$-intercept, evaluate $f(0)$. For $f(x) = x^2 - 2x - 3$ this gives $f(0) = -3$, so the $y$-intercept is $(0, -3)$. There is one value to compute, and so one point to find.

If $0$ is not in the domain, the function has no $y$-intercept.]@

To find the $x$-intercepts, solve $f(x) = 0$. Each solution $x = c$ gives an $x$-intercept $(c, 0)$. For $f(x) = x^2 - 2x - 3$ the equation is $(x + 1)(x - 3) = 0$, so the $x$-intercepts are $(-1, 0)$ and $(3, 0)$.

A function can have zero, one, or many $x$-intercepts. The parabola $f(x) = x^2 + 1$ has none — it never touches the $x$-axis. The parabola $f(x) = x^2$ has exactly one, at the origin. The sine function has infinitely many, at every integer multiple of $\\pi$.

@academic[pitfall,aside:true,width:35%:Setting the wrong variable to zero
Finding the $x$-intercept of $f(x) = 2x - 6$ by putting $x = 0$ gives $-6$, which belongs to the $y$-intercept $(0, -6)$. For the $x$-intercept the output is set to zero: $2x - 6 = 0$, so the point is $(3, 0)$.
[Read more](!#pitfall-setting-the-wrong-variable-to-zero)]@

The $x$-intercepts are the zeros of the function, and finding them is equivalent to solving the equation $f(x) = 0$. This connection makes intercepts central to both graphing and equation-solving. The [Roots of a Function Calculator](!/functions/calculators/roots-of-a-function) finds the $x$-intercepts of any function on an interval and marks them on the graph.

For the intercepts of your own function, worked out step by step, use the [intercepts calculator](https://functionsexplorer.com/calculators/intercepts) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Identifying Key Features Visually`,
    content: `Beyond intercepts, graphs reveal features that characterize a function's behavior.

Peaks are local high points — places where the graph rises to a summit and then descends. These are local maxima. Valleys are local low points — places where the graph descends to a trough and then rises. These are local minima. Together, peaks and valleys are the turning points of the graph.

The absolute maximum is the highest point on the entire graph; the absolute minimum is the lowest. These may occur at turning points or at the endpoints of a restricted domain. Some functions have no absolute extrema — a line extends forever in both directions without reaching a highest or lowest point.

@academic[pitfall,aside:true,width:35%:Giving the location as the maximum
For $f(x) = -x^2 + 2x + 3$, whose peak is at $(1, 4)$, answering "the maximum is $1$" reports where the peak is, not how high it is. The maximum value is $f(1) = 4$, reached at $x = 1$.
[Read more](!#pitfall-giving-the-location-as-the-maximum)]@

Every turning point is a pair $(x, y)$, and its two coordinates carry different information: the input where the function turns, and the output it reaches there. Questions about extrema can ask for either one — where a maximum occurs, or what the maximum value is. On a graph, the first is read along the horizontal axis and the second along the vertical axis.

Asymptotes are lines the graph approaches arbitrarily closely; a graph can still cross a horizontal or oblique asymptote. A vertical asymptote appears where the function blows up toward infinity; the graph rises or falls steeply, getting arbitrarily close to a vertical line. A horizontal asymptote describes end behavior — the graph levels off toward a fixed height as $x$ extends toward infinity.

Holes are single missing points — places where the graph is undefined but the surrounding curve continues smoothly. Holes appear as open circles on carefully drawn graphs and correspond to removable discontinuities in the function.

The table below collects each of these features with what it looks like on the graph and what it reveals about the underlying function.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Types of Curves`,
    content: `Different [function families](!/functions/families) produce different characteristic shapes. Recognizing these shapes enables faster graphing and deeper understanding.

Lines come from linear functions $f(x) = mx + b$. They have constant slope, no curvature, and extend infinitely in both directions.

Parabolas come from quadratic functions $f(x) = ax^2 + bx + c$. They open upward when $a > 0$, downward when $a < 0$, and have a single vertex where the curve turns.

S-curves come from cubic functions. They feature one inflection point where the curve changes from bending one way to bending the other. Both ends extend to infinity, in opposite directions.

Hyperbolas come from simple rational functions like $f(x) = 1/x$. They have two separate branches, one in Quadrant I and the other in Quadrant III. Vertical and horizontal asymptotes frame the curve.

Half-curves come from radical functions like $f(x) = \\sqrt{x}$. They begin at a starting point and extend in one direction, curving gently.

Waves come from trigonometric functions. They oscillate periodically, rising and falling in regular cycles that repeat forever.

Growth and decay curves come from exponential functions. They rise rapidly toward infinity or decay toward zero, always staying on one side of the horizontal axis.

The table below collects these and a few more parent shapes side by side — useful as a recognition card when looking at an unfamiliar graph and trying to identify the function family it belongs to.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Graphing Technology`,
    content: `Graphing calculators and software automate the plotting process. Enter the function's equation, and the tool generates the graph instantly.

Setting the viewing window determines what portion of the graph is visible. The default window may miss important features — a function with zeros at $x = 100$ and $x = -100$ will show neither zero if the window spans only $-10 \\leq x \\leq 10$. Adjusting the window to capture all relevant behavior is essential.

Trace features allow reading coordinates of points on the graph. Moving along the curve displays the $x$ and $y$ values at each position. This answers questions like "what is $f(2.5)$?" directly.


Built-in tools find intercepts, maxima, minima, and intersections. These calculations may be numerical approximations rather than exact answers, but they provide valuable information quickly. The [Graphing Calculator](!/functions/calculators/graphing-calculator) on this site works this way: type an equation and the graph appears, with intercepts, turning points and intersections marked.

Technology has limitations. It cannot show true asymptotic behavior — only increasingly steep curves within the finite window. It cannot reveal holes unless the software is designed to indicate them. Resolution limits mean that rapid oscillations may appear as solid bands.

Technology is a tool for exploration and verification, not a replacement for understanding. Knowing what a graph should look like allows checking whether the technology is showing something meaningful or misleading.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Graph Interpretation`,
    content: `Reading a graph is not just about extracting numbers — it is about understanding what the function does.

Shape reveals behavior. A graph that rises from left to right represents an increasing function. A graph that oscillates represents periodic behavior. A graph that levels off toward a horizontal line represents bounded end behavior.

The [domain](!/functions/domain) appears as horizontal extent. Where does the graph exist? Where are there gaps or asymptotes?

The [range](!/functions/range) appears as vertical extent. How high does the graph reach? How low? Are there values of $y$ the graph never attains?

@academic[pitfall,aside:true,width:35%:Reading the range off the horizontal axis
The parabola $f(x) = x^2 - 4$ spreads over every $x$, so its range is given as all real numbers. That is the domain; read vertically, the lowest point is $(0, -4)$ and the range is $[-4, \\infty)$.
[Read more](!#pitfall-reading-the-range-off-the-horizontal-axis)]@

Domain and range are read from the same picture, each against its own axis. A graph can run without end in one direction while staying bounded in the other, so the two answers often look nothing alike. Each one needs its own look at the curve: the horizontal spread for the domain, the vertical spread for the range.

Symmetry appears as visual balance. A graph symmetric about the $y$-axis represents an [even function](!/functions/properties). A graph symmetric about the origin represents an odd function.

Comparing graphs reveals relationships between functions. Two functions with the same shape but different positions differ by a [transformation](!/functions/transformations). Two functions that intersect share common solutions.

Graphs translate between the algebraic and the visual. The equation $f(x) = x^2 - 4$ states a rule; its graph shows a parabola crossing the $x$-axis at $\\pm 2$ and reaching its minimum at $(0, -4)$. Both descriptions capture the same function, and fluency in reading both strengthens understanding of each.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `What to Look For on a Graph`,
    content: `Every question that can be asked about a function corresponds to a feature that can be located visually on its graph. The table below collects the most common questions — value lookups, intercepts, domain and range, monotonicity, extrema, symmetry, end behavior, asymptotes, and continuity — alongside the visual cue that answers each, useful as a reference card when reading any unfamiliar graph.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when drawing and reading graphs of functions. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip reads a graph from too little of it. Plotted points are joined by the curve of the function, not by straight segments; a horizontal line can meet a graph more than once; an $x$-intercept has output $0$; a maximum is an output read on the vertical axis; and the range is read along the vertical axis too. Evaluating at one more point, or substituting the claimed point into the function, catches each slip.`,
    link: '',
  },

  faq: {
    title: `Function Graphs FAQ`,
  },
}

const introContent = {
  id: "intro",
  title: "Functions Made Visible",
  content: `An equation describes a function algebraically. A graph describes it visually. The graph of a function is the collection of all points $(x, f(x))$ plotted in the coordinate plane — a picture that reveals at a glance what the algebra might take pages to explain.

From a graph, the shape of a function becomes immediate. Where does it rise? Where does it fall? Where does it cross the axes? Where does it reach its highest or lowest points? These questions, difficult to answer from a formula alone, become matters of simple observation once the function is drawn.`
}




// FAQ pass 2026-10-31: cut "How do you find the x-intercepts and
// y-intercept of a function?" (restates the h2 Intercepts) and renumbered.
// Kept the other three; the hole question now points to section 7, where
// holes are described (was 8, Types of Curves). Added the number of
// y-intercepts (rule box under Intercepts), the plotter that draws the wrong
// wave (fact box under Graphing Technology) and joining points from a table
// (Sketching Graphs from Tables, with the straight-segment pitfall).
const faqQuestions = {
  obj1: {
    question: "How many points do you need to sketch a graph?",
    answer: "It depends on the family rather than on a fixed count. A line needs two points, a parabola needs the vertex plus one point on either side, and anything with asymptotes needs those drawn first. Plotting points blindly without knowing the expected shape is what produces wrong sketches.",
    sectionId: "3"
  },
  obj2: {
    question: "Why does a graph sometimes have a hole instead of an asymptote?",
    answer: "A hole appears when a factor cancels between numerator and denominator, removing a single point while leaving the surrounding curve intact. An asymptote appears when the factor does not cancel, so the function genuinely blows up there. Simplifying before graphing is what reveals which of the two you have.",
    sectionId: "7"
  },
  obj3: {
    question: "Can a graph cross its own asymptote?",
    answer: "A horizontal asymptote yes; a vertical one it meets at most once, and usually not at all. Horizontal asymptotes describe end behaviour far out, so nothing stops the curve crossing them in the middle. A vertical asymptote usually marks an input the function has no value at, so the curve cannot reach it; a function defined there touches the line at only that one point.",
    sectionId: "7"
  },
  obj4: {
    question: "Can a function have more than one y-intercept?",
    answer: "No, at most one. The $y$-intercept is the point $(0, f(0))$, and the single input $0$ has only one output. A function can also have none: if $0$ is outside the domain, as for $\\frac{1}{x}$ or $\\ln x$, the graph never meets the $y$-axis. The $x$-intercepts are different, because many inputs may share the output $0$: $x^2 + 1$ has none, $x^2$ has one and $\\sin x$ has infinitely many.",
    sectionId: "6"
  },
  obj5: {
    question: "Can a graphing calculator show the wrong graph?",
    answer: "Yes. A plotter computes points at fixed steps and joins them, so it can miss what happens in between. Sampled every $0.1$ units, $\\sin(x + 20\\pi x)$ looks exactly like $\\sin x$: at each $x = 0.1k$ the extra $20\\pi x = 2\\pi k$ is a whole number of turns, yet the true graph swings about ten times per unit. Holes are usually invisible too, and an asymptote shows only as an ever steeper curve.",
    sectionId: "9"
  },
  obj6: {
    question: "Should you connect the points when graphing from a table?",
    answer: "Only if the function is continuous. Daily temperatures come from a continuous process, so joining the points makes sense; year-end profits are separate values and are better left as dots. Even then the joining is a guess about the gaps, where a maximum may hide, and a curve should be drawn smooth: $x^2 - 4x + 3$ is $-0.75$ at $x = 1.5$, below the $-0.5$ a straight segment gives.",
    sectionId: "4"
  }
}

  const seoData = {
    title: "Graphs of Functions | Learn Math Class",
    description: "Learn how to graph and analyze functions. Covers the coordinate plane, plotting techniques, intercepts, key features, types of curves, and graph interpretation.",
    keywords: keyWords.join(", "),
    url: "/functions/graphs",
    name: "Graphs of Functions",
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
        "The coordinate plane and how to plot points using ordered pairs",
        "How to read and interpret the graph of a function",
        "Sketching function graphs from equations and tables",
        "Finding x-intercepts, y-intercepts, and key features of graphs",
        "Identifying types of curves produced by different function families",
        "Using graphs to interpret domain, range, symmetry, and end behavior"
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
  const fpPlaneQuadrants = {
    kind: 'plane', svgTitle: 'The four quadrants and the point (3, -2) plotted from the origin', xRange: [-5, 5], yRange: [-4, 4],
    point: { x: 3, y: -2, label: '(3, −2)' },
    caption: 'The signs of (x, y) decide the quadrant: (3, −2) is in Quadrant IV',
  };
  const fpPointsSquare = {
    kind: 'pointsToCurve', svgTitle: 'Points (x, x^2) for x = -2 to 2 lying on the parabola y = x^2', xRange: [-3, 3], yRange: [-1, 9],
    fn: (x) => x * x, points: [-2, -1, 0, 1, 2], fnLabel: { text: 'f(x) = x²', x: 1.2, y: 8 },
    caption: 'Each input gives one point (x, f(x)); together they form the curve',
  };
  const fpReadSquareMinus4 = {
    kind: 'readValues', svgTitle: 'Reading f(3) = 5 and solving f(x) = 0 on the graph of x^2 - 4', xRange: [-4, 4], yRange: [-5, 7],
    fn: (x) => x * x - 4, input: { x: 3, label: 'f(3) = 5: one answer' },
    output: { y: 0, xs: [-2, 2], label: 'f(x) = 0: two answers, x = −2 and x = 2' },
    fnLabel: { text: 'f(x) = x² − 4', x: -3.9, y: 6.4 },
    caption: 'An input has one output; an output can come from several inputs',
  };

  const conceptIntroFigures = {
    pairTable: ciPairTable,
  };

  const demoUnits = {
    curves: demoUnitFrame({
      svg: functionTypesDiagrams.cubic,
      caption: 'f(x) = 0.2x&#179; &#8722; 2x: the S-shape of a cubic',
      text: 'The curve rises, turns down through a local maximum, falls through the origin, turns up again at a local minimum and rises for good: the characteristic S of a cubic, with one more turn than a parabola. Recognising the shape tells you the family before any algebra. Flip through the families and their signature curves on the',
      href: '/functions/visual-tools/types',
      linkText: 'function types explorer',
    }),
    planeQuadrants: demoUnitFrame({
      svg: renderFunctionPlotV3(fpPlaneQuadrants),
      caption: 'Four quadrants, one plotted point',
      text: 'The section\'s own example, (3, &#8722;2). Start at the origin, move 3 units right along the x-axis, then 2 units down. A positive x and a negative y put the point in Quadrant IV: each quadrant is named by the signs of its two coordinates.',
    }),
    pointsSquare: demoUnitFrame({
      svg: renderFunctionPlotV3(fpPointsSquare),
      caption: 'Five points of the graph of x squared',
      text: 'The points the section lists for f(x) = x&#178;: (&#8722;2, 4), (&#8722;1, 1), (0, 0), (1, 1) and (2, 4). Each pairs one input with its output. Filling in every input between them traces the parabola, drawn faintly behind the points.',
    }),
    readSquareMinus4: demoUnitFrame({
      svg: renderFunctionPlotV3(fpReadSquareMinus4),
      caption: 'Two readings of the same graph',
      text: 'f(x) = x&#178; &#8722; 4. To find f(3), go up from x = 3 to the curve and across to the y-axis: one point, so one answer, 5. To solve f(x) = 0, look along the line y = 0, here the x-axis: it meets the curve twice, so x = &#8722;2 and x = 2 are both answers.',
    }),
  };

  const curveOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Every family leaves a shape',
    preface: 'Graphs of the common function families fall into a small set of recognisable curves.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Read the family from the curve',
    conclusion: 'See the [function families](!/functions/families) page for each family in detail.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Types of curves', def: 'by function family', children: [
        { id: 'line', name: 'Line', def: 'constant slope, no curvature', example: 'mx + b' },
        { id: 'parab', name: 'Parabola', def: 'single vertex; opens up if a > 0', example: 'ax² + bx + c' },
        { id: 's', name: 'S-curve', def: 'one inflection point', example: 'ax³ + …' },
        { id: 'hyp', name: 'Hyperbola', def: 'two branches, asymptotes', example: '1/x' },
        { id: 'half', name: 'Half-curve', def: 'starts at a point, goes one way', example: '√x' },
        { id: 'v', name: 'V-shape', def: 'two linear pieces meeting at a vertex', example: '|x|' },
        { id: 'wave', name: 'Wave', def: 'periodic, bounded oscillation', example: 'sin, cos' },
        { id: 'grow', name: 'Growth or decay', def: 'stays on one side of the x-axis', example: 'aˣ' },
        { id: 'stair', name: 'Staircase', def: 'horizontal segments with jumps', example: 'step functions' },
      ] },
    ],
  };

  const quadraticSketchProfile = {
    header: {
      kicker: 'point plotting, then the full picture',
      title: 'Profile of a quadratic',
      formula: '$f(x) = x^2 - 4x + 3$',
    },
    quickStats: [
      { n: '2', label: 'x-intercepts' },
      { n: 'up', label: 'opens' },
    ],
    graph: {
      xRange: [-0.6, 4.6], yRange: [-1.6, 3.6],
      points: Array.from({ length: 261 }, (_, i) => {
        const x = -0.6 + i * 0.02;
        return [Number(x.toFixed(2)), Number((x * x - 4 * x + 3).toFixed(4))];
      }),
      xTicks: [0, 1, 2, 3, 4], yTicks: [-1, 0, 1, 2, 3],
    },
    features: [
      { id: 'yint', points: [{ x: 0, y: 3 }] },
      { id: 'zeros', points: [{ x: 1, y: 0 }, { x: 3, y: 0 }] },
      { id: 'vertex', kind: 'warm', points: [{ x: 2, y: -1 }] },
    ],
    intervals: [
      { label: 'sign of f', spans: [
        { from: null, to: 1, kind: 'pos', sign: '+' },
        { from: 1, to: 3, kind: 'neg', sign: '−' },
        { from: 3, to: null, kind: 'pos', sign: '+' },
      ] },
      { label: 'direction', spans: [
        { from: null, to: 2, kind: 'neg', text: 'decreasing' },
        { from: 2, to: null, kind: 'pos', text: 'increasing', arrow: 'right' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'yint', label: 'y-intercept', value: '(0, 3)' },
        { featureId: 'zeros', label: 'x-intercepts', value: '(1, 0) and (3, 0)' },
        { featureId: 'vertex', label: 'Minimum', value: '(2, −1)', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Shape', value: 'parabola, opens upward' },
        { label: 'Between points', value: '$f(1.5) = -0.75$', sub: 'a smooth curve, not straight segments' },
      ] },
    ],
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'joining-points-with-straight-segments', name: `Joining points with straight segments`, errorAt: 1,
        what: `After a table of values is plotted, the points are joined with straight segments, as if the function were linear between them. For a curved graph this draws corners that are not there and gives wrong values between the plotted inputs.`,
        wrong: [`For $f(x) = x^2 - 4x + 3$,`, `The points $(1, 0)$ and $(2, -1)$ are joined by a segment, so the graph above $x = 1.5$ is read at the midpoint height $-0.5$, and the bottom of the sketch is a sharp V at $(2, -1)$.`],
        right: [`For $f(x) = x^2 - 4x + 3$,`, `The graph is a parabola, so it bends between the points. At $x = 1.5$, $f(1.5) = 1.5^2 - 4(1.5) + 3 = 2.25 - 6 + 3 = -0.75$, below the segment, and the curve is rounded at the vertex $(2, -1)$.`],
        why: `A ruler gives a neat sketch, and five points look like enough to fix the shape. The points fix only positions; the shape between them comes from knowing the function family.`,
        check: `Evaluate the function halfway between two plotted inputs. If the value differs from the height of the segment there, the graph curves.` },
      { id: 'stopping-at-the-first-intersection', name: `Stopping at the first intersection`, errorAt: 1,
        what: `To solve $f(x) = b$ from a graph, the horizontal line $y = b$ is drawn, the first crossing is read, and the search stops. Every other crossing is a solution too, and it is lost.`,
        wrong: [`For $f(x) = x^2 - 4$ and $b = 5$,`, `The line $y = 5$ is followed to the right branch of the parabola, giving $x = 3$ as the only answer.`],
        right: [`For $f(x) = x^2 - 4$ and $b = 5$,`, `The line $y = 5$ meets both branches, at $x = -3$ and $x = 3$. Both check: $(-3)^2 - 4 = 5$ and $3^2 - 4 = 5$.`],
        why: `Reading $f(a)$ from an input always gives one answer, and the same habit is carried over to the reverse question, which can have zero, one or many answers.`,
        check: `Follow the horizontal line across the whole graph, from the left edge to the right edge, and count the crossings before writing the answer.` },
      { id: 'setting-the-wrong-variable-to-zero', name: `Setting the wrong variable to zero`, errorAt: 1,
        what: `The two intercept rules are swapped: to find the $x$-intercept, the input $x$ is set to zero, and to find the $y$-intercept, the output is set to zero.`,
        wrong: [`For $f(x) = 2x - 6$,`, `The $x$-intercept is found as $f(0) = -6$ and written as the point $(-6, 0)$.`],
        right: [`For $f(x) = 2x - 6$,`, `On the $x$-axis the output is zero, so solve $2x - 6 = 0$, giving $x = 3$ and the point $(3, 0)$. The $y$-intercept is $f(0) = -6$, the point $(0, -6)$.`],
        why: `The name "$x$-intercept" mentions $x$, so $x$ feels like the variable to change. The name actually says which axis the point lies on, and on that axis the other coordinate is zero.`,
        check: `Substitute the point into the function. For $(3, 0)$, $f(3) = 0$, so it lies on the graph. For $(-6, 0)$, $f(-6) = -18$, not $0$, so it does not.` },
      { id: 'giving-the-location-as-the-maximum', name: `Giving the location as the maximum`, errorAt: 0,
        what: `Asked for the maximum value of a function, the $x$-coordinate of the peak is given instead of its height.`,
        wrong: [`$f(x) = -x^2 + 2x + 3$ peaks at $(1, 4)$, and the maximum is reported as $1$.`],
        right: [`The maximum value is the output at the peak, $f(1) = -1 + 2 + 3 = 4$, and it is reached at $x = 1$. A full answer names both: the maximum value $4$ occurs at $x = 1$.`],
        why: `Finding the peak usually starts by locating its $x$-coordinate, and the first number found is written down as the answer.`,
        check: `A maximum value is an output, so it is read on the vertical axis. If the answer is a position on the horizontal axis, it answers "where", not "how high".` },
      { id: 'reading-the-range-off-the-horizontal-axis', name: `Reading the range off the horizontal axis`, errorAt: 0,
        what: `The range is read from how far the graph spreads left and right, which is the domain, instead of how far it reaches up and down.`,
        wrong: [`$f(x) = x^2 - 4$ is defined for every $x$, and its graph spreads across the whole horizontal axis, so the range is given as all real numbers.`],
        right: [`The range collects the $y$-values the graph reaches. The lowest point is $(0, -4)$ and the parabola rises without end from there, so the range is $[-4, \\infty)$. All real numbers is the domain.`],
        why: `Both answers come from the same picture, and in many first examples, such as lines with nonzero slope, domain and range are both all real numbers, so the difference never shows.`,
        check: `Pick a $y$-value outside the claimed range and draw the horizontal line there. For $y = -5$ the line misses the parabola, since $x^2 - 4 = -5$ has no real solution, so $-5$ is not in the range.` },
    ],
  };

   return {
      props:{
        pageFactData,
        pageTheorems,
    pitfallData,
    quadraticSketchProfile,
    curveOutline,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj6Table,
         obj7Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
         obj3MiniTable,
         obj4MiniTable,
          seoData: {
        title: "Graphs of Functions | Learn Math Class",
        description: "Learn how to graph and analyze functions. Covers the coordinate plane, plotting techniques, intercepts, key features, types of curves, and graph interpretation.",
        keywords: keyWords.join(", "),
        url: "/functions/graphs",
         name: "Graphs of Functions"
      },
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

const FACT_COMPONENTS = { FunctionGraph }

export default function GraphsPage({ pageFactData, pageTheorems,  pitfallData,quadraticSketchProfile, curveOutline, 
  seoData,
  sectionsContent,
  introContent,
  obj6Table,
  obj7Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas,
  obj3MiniTable,
  obj4MiniTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A function pairs every input with an output — a list of pairs that never ends.`,
        content: [
          `For $f(x) = x^2$, the pairs $0 \\to 0$, $1 \\to 1$, $2 \\to 4$, $-1 \\to 1$ go on for every number there is, fractions included. No list can show them all at once.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each input-output pair can be written as a point (x, f(x)) of the coordinate plane.`,
        content: [
          ciTable('pairTable'),
          <div key={'unit-pointsSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.pointsSquare }} />,
          `The graph is all of these input-output pairs at once.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Plotting every pair as a point turns the endless list into one picture.`,
        content: [
          `For $f(x) = x^2$, the graph includes $(0, 0)$, $(1, 1)$, $(2, 4)$, $(-1, 1)$, $(-2, 4)$, and infinitely many other points. Connected together, they form the familiar parabola opening upward.`,
          `The graph is a visual encoding of the function's behavior. Inputs run along the horizontal axis; outputs are measured vertically. To find $f(3)$ from the graph, locate $x = 3$ on the horizontal axis, move vertically to the curve, and read the $y$-coordinate of that point.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **graph of a function** $f$ is the set of all points $(x, f(x))$ with $x$ in the domain of $f$.`,
        formula: [
          `The graph of a function $f$ is the set of all points $(x, f(x))$ where $x$ is in the [domain](!/functions/domain). Each point pairs an input with its corresponding output, and the complete collection of such points forms a curve in the plane.`,
        ],
        footer: `So the graph of $f(x) = x^2$ is the parabola through $(0, 0)$, $(\\pm 1, 1)$, $(\\pm 2, 4)$ and every other point $(x, x^2)$.`,
      },
      {
        id: 'kind',
        lead: `A graph is a picture of the whole function, in which its behaviour becomes shape.`,
        content: [
          `The graph transforms abstract relationships into geometric objects. Increasing behavior appears as a rising curve. Decreasing behavior appears as a falling curve. Symmetry, periodicity, and boundedness become visible patterns.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Not every curve is the graph of a function: above each input there may be at most one point.`,
        content: [
          `Because a function assigns exactly one output to each input, the graph has a definitive property: every vertical line intersects it at most once.`,
          `This is the vertical line test — if a vertical line crosses a curve twice, that curve does not represent a function.`,
          `The plane the points are plotted in is set up in [the coordinate plane](!/functions/graphs#1).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers reading graphs, intercepts, intervals of increase and decrease, symmetry, and the graphs of common functions.`,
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
          sectionsContent.obj1.content,
          <div key={'unit-planeQuadrants'} dangerouslySetInnerHTML={{ __html: demoUnits.planeQuadrants }} />,
          `Every graph on this page is drawn on this grid: inputs along the x-axis, outputs measured up or down.`,
          <DiagramFrame
            key={'taxonomy-coordinate-plane-quadrants'}
            id="coordinate-plane-quadrants"
            title="The Coordinate Plane"
            source="/functions/graphs"
            related={false}
          >
            <Taxonomy data={tx_quadrants} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
          <Theorem key={'thm-vertical-line-test'} id="vertical-line-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    // {
    //     id:'3',
    //     title:sectionsContent.obj3.title,
    //     link:sectionsContent.obj3.link,
    //     content:[
    //       sectionsContent.obj3.content,
    //     ]
    // },
    // {
    //     id:'4',
    //     title:sectionsContent.obj4.title,
    //     link:sectionsContent.obj4.link,
    //     content:[
    //       sectionsContent.obj4.content,
    //     ]
    // },

    {
    id:'3',
    title:sectionsContent.obj3.title,
    link:sectionsContent.obj3.link,
    content:[
      sectionsContent.obj3.content,
      <div key={'obj3-mini-table'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj3MiniTable }} />,
      sectionsContent.obj3.contentAfter,
      `The plotted points, joined into the full picture of $f(x) = x^2 - 4x + 3$: the $y$-intercept at $(0, 3)$, the $x$-intercepts at $(1, 0)$ and $(3, 0)$, and the minimum at $(2, -1)$ of a parabola that opens upward.`,
      <DiagramFrame
        key={'obj3-profile'}
        id="quadratic-sketch-profile"
        title="Profile of a quadratic"
        source="/functions/graphs"
      >
        <FunctionAnalysis data={quadraticSketchProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
      </DiagramFrame>,
      `Every point in the table sits on this curve, and the strategic ones are the numbered features: the $y$-intercept from $x = 0$, the intercepts from $f(x) = 0$, and the vertex where the direction turns from falling to rising.`,
    ]
},

{
    id:'4',
    title:sectionsContent.obj4.title,
    link:sectionsContent.obj4.link,
    content:[
      sectionsContent.obj4.content,
      <div key={'obj4-mini-table'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj4MiniTable }} />,
      sectionsContent.obj4.contentAfter,
    ]
},
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-readSquareMinus4'} dangerouslySetInnerHTML={{ __html: demoUnits.readSquareMinus4 }} />,
          `A reading from an input gives at most one value; a reading from an output can give none, one or many.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.intro,
          <div key={'obj6-intercepts-picture'} style={{ margin: '14px 0 26px' }}>
            <FunctionGraph
              curves={[{ coeffs: [-3, -2, 1], color: 'blue' }]}
              x={[-5, 7]}
              y={[-5, 6]}
              axisLabels={['x', 'y']}
              ticks
              points={[
                { at: [-1, 0], label: '(−1, 0)', color: 'green' },
                { at: [3, 0], label: '(3, 0)', color: 'green', below: true },
                { at: [0, -3], label: '(0, −3)', color: 'amber', below: true },
              ]}
              callouts={[
                { at: [-1, 0], from: [-3, 2.8], text: 'x-intercept', color: 'green' },
                { at: [3, 0], from: [5, 2.8], text: 'x-intercept', color: 'green' },
                { at: [0, -3], from: [-2.7, -3.9], text: 'y-intercept', color: 'amber' },
              ]}
              legend={[
                { kind: 'line', color: 'blue', label: 'f(x) = x² − 2x − 3' },
                { kind: 'dot', color: 'green', label: 'x-intercepts: the output is 0' },
                { kind: 'dot', color: 'amber', label: 'y-intercept: the input is 0' },
              ]}
            />
          </div>,
          sectionsContent.obj6.meaning,
          <DiagramFrame
            key={'feature-matrix-graphs-intercepts-matrix'}
            id="graphs-intercepts-matrix"
            title="The two types of intercept, compared"
            source="/functions/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          sectionsContent.obj6.content,
          `@academic[punchline:Each intercept sets one coordinate to zero: the input for the $y$-intercept, the output for the $x$-intercepts.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the intercepts of a function](!/functions/methods/find-intercepts) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-graphs-identifying-key-features-visually-matrix'}
            id="graphs-identifying-key-features-visually-matrix"
            title="Identifying Key Features Visually"
            source="/functions/graphs"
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
            key={'feature-matrix-graphs-types-curves-matrix'}
            id="graphs-types-curves-matrix"
            title="Types of Curves"
            source="/functions/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-curves'} dangerouslySetInnerHTML={{ __html: demoUnits.curves }} />,
          `Each family leaves a shape you can name at a glance, which is the point of learning them.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="curve-types-outline"
            title="Types of curves"
            source="/functions/graphs"
          >
            <TaxonomyOutline data={curveOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
            key={'four-sides-graphing-technology-four-sides'}
            id="graphing-technology-four-sides"
            title="Graphing Technology"
            source="/functions/graphs"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_graphingTechnology} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="function-graph-pitfalls"
            title="Common pitfalls with graphs of functions"
            source="/functions/graphs"
            after={sectionsContent.obj12.after}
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
            key={'function-analysis-graphs-what-to-look-for'}
            id="graphs-what-to-look-for"
            title="What to Look For on a Graph"
            source="/functions/graphs"
            related={false}
          >
            <FunctionAnalysis data={whatToLookForOnGraph} variant="plot" theme={whatToLookForTheme} />
            <FunctionAnalysis data={{ ...whatToLookForOnGraph, header: undefined }} variant="table" theme={whatToLookForTheme} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Graphs of Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/graphs" />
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