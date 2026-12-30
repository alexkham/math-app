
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
//     'function transformations',
//     'graph transformations',
//     'vertical shift',
//     'horizontal shift',
//     'reflection over x-axis',
//     'vertical stretch compression',
//     'horizontal stretch compression',
//     'parent functions',
//     'transformation rules',
//     'combining transformations',
//     'order of transformations',
//     'writing equations from graphs',
//     'effect on domain and range',
//     'graphing transformed functions',
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — aggregation (reference): seven common parent functions
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Parent</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//       <th style="${tableHeaders.aggregation}">Domain</th>
//       <th style="${tableHeaders.aggregation}">Range</th>
//       <th style="${tableHeaders.aggregation}">Identifying feature</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight line through the origin, slope 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parabola with vertex at the origin, opens upward</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x³</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve through the origin with point symmetry</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = |x|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V-shape with vertex at the origin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = √x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-curve rising from the origin, flattening</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1⁄x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperbola with asymptotes at the axes</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Exponential</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(x) = eˣ (or 2ˣ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">ℝ</td>
//       <td style="padding: 12px 15px; color: #34495e;">(0, ∞)</td>
//       <td style="padding: 12px 15px; color: #34495e;">rises rapidly to the right, asymptote y = 0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // After obj8 — comparison: inside vs outside operations
//   const insideOutsideTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Operation on the formula</th>
//       <th style="${tableHeaders.comparison}">Inside f — horizontal effect</th>
//       <th style="${tableHeaders.comparison}">Outside f — vertical effect</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Add a constant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x − h): shifts horizontally by h (sign reversed — counterintuitive)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) + k: shifts vertically by k (sign preserved)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negate</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x): reflection across the y-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−f(x): reflection across the x-axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiply by a constant</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(bx): scales x-values by 1⁄b — reciprocal effect (|b| &gt; 1 compresses, 0 &lt; |b| &lt; 1 stretches)</td>
//       <td style="padding: 12px 15px; color: #34495e;">a · f(x): scales y-values by a — direct effect (|a| &gt; 1 stretches, 0 &lt; |a| &lt; 1 compresses)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj12 — aggregation: each transformation's effect on domain and range
//   const obj12Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Transformation</th>
//       <th style="${tableHeaders.aggregation}">Effect on domain</th>
//       <th style="${tableHeaders.aggregation}">Effect on range</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift + k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [a + k, b + k]</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift − h</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [a + h, b + h]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale by a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[m, M] → [am, aM] (or [aM, am] if a &lt; 0)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal scale by b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [a⁄b, b⁄b] (or reversed if b &lt; 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [−b, −a]</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Horizontal reflection</td>
//       <td style="padding: 12px 15px; color: #34495e;">[a, b] → [−b, −a]</td>
//       <td style="padding: 12px 15px; color: #34495e;">unchanged</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj14 — summary capstone: every transformation in one place
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Transformation</th>
//       <th style="${tableHeaders.summary}">Form</th>
//       <th style="${tableHeaders.summary}">Geometric effect</th>
//       <th style="${tableHeaders.summary}">Parameter condition</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x) + k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts the graph vertically by k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">up if k &gt; 0, down if k &lt; 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x − h)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts the graph horizontally by h</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right if h &gt; 0, left if h &lt; 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical stretch / compression</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = a · f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales y-values by factor a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretch if |a| &gt; 1, compress if 0 &lt; |a| &lt; 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal stretch / compression</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(bx)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales x-values by factor 1⁄b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compress if |b| &gt; 1, stretch if 0 &lt; |b| &lt; 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = −f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flips the graph across the x-axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">occurs when a &lt; 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Horizontal reflection</td>
//       <td style="padding: 12px 15px; color: #34495e;">g(x) = f(−x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">flips the graph across the y-axis</td>
//       <td style="padding: 12px 15px; color: #34495e;">occurs when b &lt; 0</td>
//     </tr>
//   </tbody>
// </table>
// `


// //   const sectionsContent = {


// //     obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## The Four Operations
 
// // • [Transformation](!/functions/definitions#transformation) — any operation that modifies a graph: shift, reflect, stretch, or compress
// // • [Translation](!/functions/definitions#translation) — sliding the graph horizontally or vertically without changing shape
// // • [Reflection](!/functions/definitions#reflection) — flipping the graph across an axis
// // • [Dilation](!/functions/definitions#dilation) — stretching or compressing the graph vertically or horizontally
 
// // ## Foundation
 
// // • [Parent Function](!/functions/definitions#parent_function) — the starting shape before any transformations are applied
// // • [Domain](!/functions/definitions#domain) — horizontal transformations shift or scale the domain
// // • [Range](!/functions/definitions#range) — vertical transformations shift or scale the range
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },

// //   obj1: {

// //     title: `Parent Functions`,

// //     content: `A parent function is the simplest function representing a [family](!/functions/families). It captures the essential shape without any shifts, stretches, or reflections.

// // Common parent functions include:

// // Linear: $f(x) = x$ — a straight line through the origin with slope $1$.

// // Quadratic: $f(x) = x^2$ — a parabola with vertex at the origin, opening upward.

// // Cubic: $f(x) = x^3$ — an S-curve passing through the origin with point symmetry.

// // Absolute value: $f(x) = |x|$ — a V-shape with vertex at the origin.

// // Square root: $f(x) = \\sqrt{x}$ — a half-curve starting at the origin, rising and flattening.

// // Reciprocal: $f(x) = 1/x$ — a hyperbola with branches in opposite quadrants.

// // Exponential: $f(x) = e^x$ or $f(x) = 2^x$ — a curve rising rapidly to the right, approaching zero to the left.

// // Each parent has characteristic [domain](!/functions/domain), [range](!/functions/range), symmetry, and shape. Transformations modify these features systematically. Knowing the parent means knowing what to expect from its transformed offspring. The table below collects all seven parents in one place with formula, domain, range, and the geometric feature that identifies each.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj2: {

// //     title: `Transformations Overview`,

// //     content: `Transformations alter a function's graph in predictable ways. Four basic types cover most modifications:

// // Translation shifts the graph horizontally or vertically without changing its shape or orientation.

// // Reflection flips the graph across an axis, reversing its orientation.

// // Stretch pulls the graph away from an axis, making it taller or wider.

// // Compression pushes the graph toward an axis, making it shorter or narrower.

// // These transformations arise from modifying the function's equation. Changes outside the function — operations applied to $f(x)$ — produce vertical effects. Changes inside the function — operations applied to $x$ — produce horizontal effects.

// // The general transformed function takes the form:

// // $$g(x) = a \\cdot f(b(x - h)) + k$$

// // Here $a$ controls vertical stretch and reflection, $b$ controls horizontal stretch and reflection, $h$ controls horizontal shift, and $k$ controls vertical shift. Understanding each parameter's effect enables both graphing from equations and writing equations from graphs.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj3: {

// //     title: `Vertical Translations`,

// //     content: `A vertical translation shifts the graph up or down. Every point moves the same vertical distance; the shape remains unchanged.

// // The transformation $g(x) = f(x) + k$ shifts the graph of $f$ vertically:

// // When $k > 0$, the graph shifts up by $k$ units.

// // When $k < 0$, the graph shifts down by $|k|$ units.

// // For $f(x) = x^2$, the function $g(x) = x^2 + 3$ shifts the parabola up $3$ units. The vertex moves from $(0, 0)$ to $(0, 3)$.

// // For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{x} - 2$ shifts the curve down $2$ units. The starting point moves from $(0, 0)$ to $(0, -2)$.

// // Vertical translation affects the [range](!/functions/range) directly. If $f$ has range $[0, \\infty)$, then $f(x) + k$ has range $[k, \\infty)$. The [domain](!/functions/domain) is unchanged — shifting up or down does not affect which inputs are valid.

// // The $y$-intercept shifts by $k$: if $f(0) = c$, then $g(0) = c + k$. The $x$-intercepts shift to new locations determined by solving $f(x) + k = 0$.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj4: {

// //     title: `Horizontal Translations`,

// //     content: `A horizontal translation shifts the graph left or right. Every point moves the same horizontal distance; the shape remains unchanged.

// // The transformation $g(x) = f(x - h)$ shifts the graph of $f$ horizontally:

// // When $h > 0$, the graph shifts right by $h$ units.

// // When $h < 0$, the graph shifts left by $|h|$ units.

// // The direction is counterintuitive. Subtracting $h$ inside the function moves the graph in the positive direction. This happens because $f(x - h) = f(x)$ requires $x$ to be $h$ units larger to produce the same output.

// // For $f(x) = x^2$, the function $g(x) = (x - 3)^2$ shifts the parabola right $3$ units. The vertex moves from $(0, 0)$ to $(3, 0)$.

// // For $f(x) = |x|$, the function $g(x) = |x + 2|$ shifts the V-shape left $2$ units (since $x + 2 = x - (-2)$, so $h = -2$). The vertex moves from $(0, 0)$ to $(-2, 0)$.

// // Horizontal translation affects the [domain](!/functions/domain) directly. If $f$ has domain $[0, \\infty)$, then $f(x - h)$ has domain $[h, \\infty)$. The [range](!/functions/range) is unchanged.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj5: {

// //     title: `Vertical Reflections`,

// //     content: `A vertical reflection flips the graph across the $x$-axis. Points above the axis move below; points below move above.

// // The transformation $g(x) = -f(x)$ reflects the graph of $f$ vertically. Each output is negated: where $f$ produced $y$, the reflected function produces $-y$.

// // For $f(x) = x^2$, the function $g(x) = -x^2$ reflects the parabola across the $x$-axis. The original opens upward with vertex at the minimum; the reflection opens downward with vertex at the maximum.

// // For $f(x) = \\sqrt{x}$, the function $g(x) = -\\sqrt{x}$ reflects the half-curve below the axis. The original has range $[0, \\infty)$; the reflection has range $(-\\infty, 0]$.

// // Vertical reflection transforms the [range](!/functions/range). If $f$ has range $[a, b]$, then $-f$ has range $[-b, -a]$. The [domain](!/functions/domain) is unchanged.

// // Peaks become valleys and valleys become peaks. An [increasing](!/functions/properties) function becomes decreasing, and vice versa. The $x$-intercepts stay fixed — if $f(c) = 0$, then $-f(c) = 0$ as well.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj6: {

// //     title: `Horizontal Reflections`,

// //     content: `A horizontal reflection flips the graph across the $y$-axis. Points on the right move to the left; points on the left move to the right.

// // The transformation $g(x) = f(-x)$ reflects the graph of $f$ horizontally. Each input is negated before the function acts: the output at $x$ equals the original output at $-x$.

// // For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{-x}$ reflects the half-curve across the $y$-axis. The original exists for $x \\geq 0$; the reflection exists for $x \\leq 0$.

// // For $f(x) = e^x$, the function $g(x) = e^{-x}$ reflects the exponential curve. The original rises to the right and decays to the left; the reflection rises to the left and decays to the right.

// // Horizontal reflection transforms the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(-x)$ has domain $[-b, -a]$. The [range](!/functions/range) is unchanged.

// // The $y$-intercept stays fixed — $f(0) = f(-0)$. The $x$-intercepts reflect: if $f(c) = 0$, then $f(-x) = 0$ at $x = -c$.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj7: {

// //     title: `Vertical Stretch and Compression`,

// //     content: `A vertical stretch or compression changes the height of the graph. The $x$-coordinates stay fixed while $y$-coordinates scale.

// // The transformation $g(x) = a \\cdot f(x)$ scales the graph vertically:

// // When $|a| > 1$, the graph stretches vertically — it becomes taller.

// // When $0 < |a| < 1$, the graph compresses vertically, becoming shorter.

// // When $a < 0$, a reflection across the $x$-axis also occurs.

// // For $f(x) = x^2$, the function $g(x) = 3x^2$ stretches the parabola vertically by a factor of $3$. Points move three times as far from the $x$-axis. The parabola appears narrower.

// // For $f(x) = \\sin(x)$, the function $g(x) = \\frac{1}{2}\\sin(x)$ compresses the wave vertically. The amplitude decreases from $1$ to $\\frac{1}{2}$.

// // Vertical scaling affects the [range](!/functions/range). If $f$ has range $[m, M]$, then $a \\cdot f$ has range $[am, aM]$ when $a > 0$, or $[aM, am]$ when $a < 0$.

// // The $x$-intercepts remain fixed — scaling zero still yields zero. The $y$-intercept scales: if $f(0) = c$, then $g(0) = ac$.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj8: {

// //     title: `Horizontal Stretch and Compression`,

// //     content: `A horizontal stretch or compression changes the width of the graph. The $y$-coordinates stay fixed while $x$-coordinates scale.

// // The transformation $g(x) = f(bx)$ scales the graph horizontally:

// // When $|b| > 1$, the graph compresses horizontally — it becomes narrower.

// // When $0 < |b| < 1$, the graph stretches horizontally, becoming wider.

// // When $b < 0$, a reflection across the $y$-axis also occurs.

// // The effect is counterintuitive: multiplying $x$ by a number greater than $1$ makes the graph narrower, not wider. This happens because larger $b$ means reaching the same output values at smaller $x$ values.

// // For $f(x) = x^2$, the function $g(x) = (2x)^2 = 4x^2$ compresses the parabola horizontally by a factor of $2$. Points at $x = 1$ and $x = -1$ now achieve the heights that $f$ achieved at $x = 2$ and $x = -2$.

// // For $f(x) = \\sin(x)$, the function $g(x) = \\sin(2x)$ compresses the wave horizontally. The period changes from $2\\pi$ to $\\pi$ — the wave completes twice as fast.

// // Horizontal scaling affects the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(bx)$ has domain $[a/b, b/b] = [a/b, 1]$ when $b > 0$.

// // Across the six basic transformations covered in obj3–obj8, a single pattern emerges: operations applied *inside* $f$ act on the horizontal direction, while operations applied *outside* $f$ act on the vertical direction. The table below pairs the inside form with the outside form for each of the three operation types — addition, negation, and scaling.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj9: {

// //     title: `Combining Transformations`,

// //     content: `Multiple transformations can act together. The general form

// // $$g(x) = a \\cdot f(b(x - h)) + k$$

// // combines all four types:

// // $h$: horizontal shift (right if positive, left if negative)

// // $k$: vertical shift (up if positive, down if negative)

// // $a$: vertical stretch ($|a| > 1$), compression ($0 < |a| < 1$), and reflection ($a < 0$)

// // $b$: horizontal compression ($|b| > 1$), stretch ($0 < |b| < 1$), and reflection ($b < 0$)

// // For example, $g(x) = -2(x + 3)^2 + 5$ transforms the parent $f(x) = x^2$:

// // Shift left $3$ units (since $x + 3 = x - (-3)$, so $h = -3$)

// // Stretch vertically by factor $2$

// // Reflect across the $x$-axis (negative coefficient)

// // Shift up $5$ units

// // The vertex moves from $(0, 0)$ to $(-3, 5)$, and the parabola opens downward.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj10: {

// //     title: `Order of Transformations`,

// //     content: `When applying multiple transformations, order matters. Different sequences can produce different results.

// // One systematic approach applies transformations inside-out:

// // First, apply horizontal transformations in the order they appear when reading from the variable outward: shift by $h$, then scale by $1/b$.

// // Then, apply vertical transformations in the order they appear when reading outward from the function: scale by $a$, then shift by $k$.

// // For $g(x) = 3f(2(x - 1)) + 4$:

// // Start with parent $f$

// // Shift right $1$ (horizontal, inside)

// // Compress horizontally by factor $2$ (horizontal, inside)

// // Stretch vertically by factor $3$ (vertical, outside)

// // Shift up $4$ (vertical, outside)

// // An alternative approach tracks key points. Identify a reference point on the parent — say, the vertex of a parabola — and apply each transformation to that point's coordinates. The final coordinates locate the transformed point.

// // Both approaches yield the same result when done correctly. Choose the method that makes the most sense for the given problem.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj11: {

// //     title: `Writing Equations from Transformed Graphs`,

// //     content: `Given a transformed [graph](!/functions/graphs), the goal is to identify the parent function and the transformations applied, then write the equation.

// // Step 1: Identify the parent function from the overall shape. Parabola suggests $x^2$; V-shape suggests $|x|$; S-curve suggests $x^3$; half-curve suggests $\\sqrt{x}$.

// // Step 2: Locate key reference points on the transformed graph. For a parabola, find the vertex. For absolute value, find the vertex. For square root, find the starting point.

// // Step 3: Compare to the parent. The vertex of $y = x^2$ is at $(0, 0)$. If the transformed vertex is at $(3, -2)$, the graph has shifted right $3$ and down $2$.

// // Step 4: Determine vertical scaling and reflection. Compare the steepness or amplitude to the parent. If the graph is twice as steep, $|a| = 2$. If it opens in the opposite direction, $a$ is negative.

// // Step 5: Write the equation. For a parabola with vertex $(3, -2)$ opening downward with steepness $2$:

// // $$y = -2(x - 3)^2 - 2$$

// // Step 6: Verify by checking a point. Substitute another visible point into the equation and confirm equality.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj12: {

// //     title: `Effect on Domain and Range`,

// //     content: `Each transformation type affects [domain](!/functions/domain) and [range](!/functions/range) in predictable ways.

// // Vertical translations shift the range. If $f$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. The domain is unchanged.

// // Horizontal translations shift the domain. If $f$ has domain $[a, b]$, then $f(x - h)$ has domain $[a + h, b + h]$. The range is unchanged.

// // Vertical scaling multiplies the range. If $f$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, or $[cb, ca]$ when $c < 0$. The domain is unchanged.

// // Horizontal scaling divides the domain. If $f$ has domain $[a, b]$, then $f(cx)$ has domain $[a/c, b/c]$ when $c > 0$, or $[b/c, a/c]$ when $c < 0$. The range is unchanged.

// // Vertical reflection negates the range. Horizontal reflection negates the domain.

// // Tracking these effects ensures the transformed function is described correctly. The domain and range of $g(x) = 2\\sqrt{x - 3} + 1$ follow from the parent $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$: shift domain to $[3, \\infty)$, then range becomes $[0, \\infty)$ scaled to $[0, \\infty)$, then shifted to $[1, \\infty)$.

// // The table below collects each transformation's effect on domain and range in one place — a quick reference when determining the domain and range of a transformed function.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj13: {

// //     title: `Effect on Key Features`,

// //     content: `Transformations move and modify all key features of a graph systematically.

// // Intercepts transform with the graph. The $y$-intercept $f(0)$ moves to $a \\cdot f(-bh) + k$. Each $x$-intercept $c$ moves to $(c/b) + h$ — shifted and scaled horizontally.

// // Vertices, maxima, and minima move according to both shifts and scalings. The vertex of $f(x) = x^2$ at $(0, 0)$ moves to $(h, k)$ in $a(x - h)^2 + k$. If $a < 0$, a minimum becomes a maximum.

// // Asymptotes shift with translations. A horizontal asymptote at $y = L$ becomes $y = aL + k$. A vertical asymptote at $x = c$ becomes $x = (c/b) + h$.

// // Symmetry can be preserved or destroyed. Translating an even function horizontally off-center removes its $y$-axis symmetry. Reflecting an odd function vertically preserves origin symmetry; translating it does not.

// // Periodicity scales with horizontal transformations. A function with period $p$ becomes a function with period $p/|b|$ under $f(bx)$. Amplitude scales with vertical transformations.

// // Tracking these features during transformation confirms that the algebraic and geometric descriptions match.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// //   obj14: {

// //     title: `Summary of Transformations`,

// //     content: `The four transformation types — shifts, scalings (stretch/compression), and reflections — each appear in both horizontal and vertical form, giving six basic transformations governed by the four parameters $a$, $b$, $h$, $k$ in the general form $g(x) = a \\cdot f(b(x - h)) + k$. The table below collects each transformation with its form, geometric effect, and the parameter condition that distinguishes its variants — useful as a reference card when sketching transformed graphs or reading equations off of them.`,

// //     before: ``,

// //     after: ``,

// //     link: '',

// //   },

// // }

// const sectionsContent = {


//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## The Four Operations
 
// • [Transformation](!/functions/definitions#transformation) — any operation that modifies a graph: shift, reflect, stretch, or compress
// • [Translation](!/functions/definitions#translation) — sliding the graph horizontally or vertically without changing shape
// • [Reflection](!/functions/definitions#reflection) — flipping the graph across an axis
// • [Dilation](!/functions/definitions#dilation) — stretching or compressing the graph vertically or horizontally
 
// ## Foundation
 
// • [Parent Function](!/functions/definitions#parent_function) — the starting shape before any transformations are applied
// • [Domain](!/functions/definitions#domain) — horizontal transformations shift or scale the domain
// • [Range](!/functions/definitions#range) — vertical transformations shift or scale the range
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `Parent Functions`,
//     content: `A parent function is the simplest function representing a [family](!/functions/families). It captures the essential shape without any shifts, stretches, or reflections.

// Common parent functions include:

// Linear: $f(x) = x$ — a straight line through the origin with slope $1$.

// Quadratic: $f(x) = x^2$ — a parabola with vertex at the origin, opening upward.

// Cubic: $f(x) = x^3$ — an S-curve passing through the origin with point symmetry.

// Absolute value: $f(x) = |x|$ — a V-shape with vertex at the origin.

// Square root: $f(x) = \\sqrt{x}$ — a half-curve starting at the origin, rising and flattening.

// Reciprocal: $f(x) = 1/x$ — a hyperbola with branches in opposite quadrants.

// Exponential: $f(x) = e^x$ or $f(x) = 2^x$ — a curve rising rapidly to the right, approaching zero to the left.

// Each parent has characteristic [domain](!/functions/domain), [range](!/functions/range), symmetry, and shape. Transformations modify these features systematically. Knowing the parent means knowing what to expect from its transformed offspring. The table below collects all seven parents in one place with formula, domain, range, and the geometric feature that identifies each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Transformations Overview`,
//     content: `Transformations alter a function's graph in predictable ways. Four basic types cover most modifications:

// Translation shifts the graph horizontally or vertically without changing its shape or orientation.

// Reflection flips the graph across an axis, reversing its orientation.

// Stretch pulls the graph away from an axis, making it taller or wider.

// Compression pushes the graph toward an axis, making it shorter or narrower.

// These transformations arise from modifying the function's equation. Changes outside the function — operations applied to $f(x)$ — produce vertical effects. Changes inside the function — operations applied to $x$ — produce horizontal effects.

// The general transformed function takes the form:

// @academic[formula_callout:General Transformation
// $$g(x) = a \\cdot f(b(x - h)) + k$$
// /functions/formulas#general_transformation]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Here $a$ controls vertical stretch and reflection, $b$ controls horizontal stretch and reflection, $h$ controls horizontal shift, and $k$ controls vertical shift. Understanding each parameter's effect enables both graphing from equations and writing equations from graphs.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Transformation Notation`,
//     lead: `Four lowercase knobs, one sign trap, and a minus that flips a different mirror depending on where it stands. The inside/outside split — input changes move horizontally, output changes vertically — is the single rule behind everything here.`,
//     inherited: `$f(x)$, substitution and the letter conventions come from [function notation](!/functions/basics#5); the domain and range each transformation drags along are written with [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
//     entries: [
//       {
//         id: 'four-knobs',
//         tex: `$a \\cdot f(b(x - h)) + k$`,
//         read: `a times f of b times, x minus h, plus k`,
//         means: `The four-knob recipe: outside letters ($a$, $k$) act on the output and move things vertically; inside letters ($b$, $h$) act on the input and move things horizontally — **Transformations Overview** above assigns each its job.`,
//         cases: `Trigonometry runs the same machine in capitals — the $A\\sin(Bx - C) + D$ of [sinusoidal graphs](!/trigonometry/graphs#notation); the $h, k$ pair is the one vertex form $(x - h)^2 + k$ carries. Case is convention; the grammar is identical.`,
//         confusedWith: `A left-to-right pipeline. The knobs do not apply in reading order — inside transformations act before outside ones, which is why combined problems track **Order of Transformations** below.`,
//       },
//       {
//         id: 'minus-shifts-right',
//         tex: `$f(x - h)$`,
//         read: `f of x minus h`,
//         means: `The sign trap of the subject: subtracting inside shifts right — $(x - 3)^2$ sits three units to the right of $x^2$. **Horizontal Translations** below explains why the direction inverts; the notation just records the outcome.`,
//         cases: `Left shifts hide as negative $h$: $|x + 2|$ is $x - (-2)$, so $h = -2$, two units left — reading a shift means first rewriting the inside as a subtraction.`,
//         confusedWith: `The vertical twin. Outside, the sign behaves: $f(x) + k$ goes up for positive $k$, no inversion — importing that intuition inside is exactly how graphs land on the wrong side.`,
//       },
//       {
//         id: 'two-mirrors',
//         tex: `$-f(x)$ vs $f(-x)$`,
//         read: `minus f of x; f of minus x`,
//         means: `One minus, two mirrors — position picks the axis: $-f(x)$ negates outputs and flips across the $x$-axis; $f(-x)$ negates inputs and flips across the $y$-axis. **Vertical Reflections** and **Horizontal Reflections** below draw both.`,
//         cases: `The pair doubles as the symmetry test: $f(-x) = f(x)$ declares a function even, $f(-x) = -f(x)$ odd — the checks of [graph analysis](!/functions/analyzing).`,
//         confusedWith: `Each other, constantly. For odd functions the two coincide — $(-x)^3 = -x^3$ hides the difference; testing on a lopsided function like $\\sqrt{x}$ or $e^x$ is the fastest way to see the two mirrors apart.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj3: {
//     title: `Vertical Translations`,
//     content: `A vertical translation shifts the graph up or down. Every point moves the same vertical distance; the shape remains unchanged.

// The transformation that shifts the graph of $f$ vertically takes the form:

// @academic[formula_callout:Vertical Translation
// $$g(x) = f(x) + k$$
// /functions/formulas#vertical_translation]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When $k > 0$, the graph shifts up by $k$ units.

// When $k < 0$, the graph shifts down by $|k|$ units.

// For $f(x) = x^2$, the function $g(x) = x^2 + 3$ shifts the parabola up $3$ units. The vertex moves from $(0, 0)$ to $(0, 3)$.

// For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{x} - 2$ shifts the curve down $2$ units. The starting point moves from $(0, 0)$ to $(0, -2)$.

// Vertical translation affects the [range](!/functions/range) directly. If $f$ has range $[0, \\infty)$, then $f(x) + k$ has range $[k, \\infty)$. The [domain](!/functions/domain) is unchanged — shifting up or down does not affect which inputs are valid.

// The $y$-intercept shifts by $k$: if $f(0) = c$, then $g(0) = c + k$. The $x$-intercepts shift to new locations determined by solving $f(x) + k = 0$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Horizontal Translations`,
//     content: `A horizontal translation shifts the graph left or right. Every point moves the same horizontal distance; the shape remains unchanged.

// The transformation that shifts the graph of $f$ horizontally takes the form:

// @academic[formula_callout:Horizontal Translation
// $$g(x) = f(x - h)$$
// /functions/formulas#horizontal_translation]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When $h > 0$, the graph shifts right by $h$ units.

// When $h < 0$, the graph shifts left by $|h|$ units.

// The direction is counterintuitive. Subtracting $h$ inside the function moves the graph in the positive direction. This happens because $f(x - h) = f(x)$ requires $x$ to be $h$ units larger to produce the same output.

// For $f(x) = x^2$, the function $g(x) = (x - 3)^2$ shifts the parabola right $3$ units. The vertex moves from $(0, 0)$ to $(3, 0)$.

// For $f(x) = |x|$, the function $g(x) = |x + 2|$ shifts the V-shape left $2$ units (since $x + 2 = x - (-2)$, so $h = -2$). The vertex moves from $(0, 0)$ to $(-2, 0)$.

// Horizontal translation affects the [domain](!/functions/domain) directly. If $f$ has domain $[0, \\infty)$, then $f(x - h)$ has domain $[h, \\infty)$. The [range](!/functions/range) is unchanged.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Vertical Reflections`,
//     content: `A vertical reflection flips the graph across the $x$-axis. Points above the axis move below; points below move above.

// The transformation that reflects the graph of $f$ vertically takes the form:

// @academic[formula_callout:Vertical Reflection
// $$g(x) = -f(x)$$
// /functions/formulas#vertical_reflection]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Each output is negated: where $f$ produced $y$, the reflected function produces $-y$.

// For $f(x) = x^2$, the function $g(x) = -x^2$ reflects the parabola across the $x$-axis. The original opens upward with vertex at the minimum; the reflection opens downward with vertex at the maximum.

// For $f(x) = \\sqrt{x}$, the function $g(x) = -\\sqrt{x}$ reflects the half-curve below the axis. The original has range $[0, \\infty)$; the reflection has range $(-\\infty, 0]$.

// Vertical reflection transforms the [range](!/functions/range). If $f$ has range $[a, b]$, then $-f$ has range $[-b, -a]$. The [domain](!/functions/domain) is unchanged.

// Peaks become valleys and valleys become peaks. An [increasing](!/functions/properties) function becomes decreasing, and vice versa. The $x$-intercepts stay fixed — if $f(c) = 0$, then $-f(c) = 0$ as well.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Horizontal Reflections`,
//     content: `A horizontal reflection flips the graph across the $y$-axis. Points on the right move to the left; points on the left move to the right.

// The transformation that reflects the graph of $f$ horizontally takes the form:

// @academic[formula_callout:Horizontal Reflection
// $$g(x) = f(-x)$$
// /functions/formulas#horizontal_reflection]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Each input is negated before the function acts: the output at $x$ equals the original output at $-x$.

// For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{-x}$ reflects the half-curve across the $y$-axis. The original exists for $x \\geq 0$; the reflection exists for $x \\leq 0$.

// For $f(x) = e^x$, the function $g(x) = e^{-x}$ reflects the exponential curve. The original rises to the right and decays to the left; the reflection rises to the left and decays to the right.

// Horizontal reflection transforms the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(-x)$ has domain $[-b, -a]$. The [range](!/functions/range) is unchanged.

// The $y$-intercept stays fixed — $f(0) = f(-0)$. The $x$-intercepts reflect: if $f(c) = 0$, then $f(-x) = 0$ at $x = -c$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Vertical Stretch and Compression`,
//     content: `A vertical stretch or compression changes the height of the graph. The $x$-coordinates stay fixed while $y$-coordinates scale.

// The transformation that scales the graph of $f$ vertically takes the form:

// @academic[formula_callout:Vertical Dilation
// $$g(x) = a \\cdot f(x)$$
// /functions/formulas#vertical_dilation]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When $|a| > 1$, the graph stretches vertically — it becomes taller.

// When $0 < |a| < 1$, the graph compresses vertically, becoming shorter.

// When $a < 0$, a reflection across the $x$-axis also occurs.

// For $f(x) = x^2$, the function $g(x) = 3x^2$ stretches the parabola vertically by a factor of $3$. Points move three times as far from the $x$-axis. The parabola appears narrower.

// For $f(x) = \\sin(x)$, the function $g(x) = \\frac{1}{2}\\sin(x)$ compresses the wave vertically. The amplitude decreases from $1$ to $\\frac{1}{2}$.

// Vertical scaling affects the [range](!/functions/range). If $f$ has range $[m, M]$, then $a \\cdot f$ has range $[am, aM]$ when $a > 0$, or $[aM, am]$ when $a < 0$.

// The $x$-intercepts remain fixed — scaling zero still yields zero. The $y$-intercept scales: if $f(0) = c$, then $g(0) = ac$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Horizontal Stretch and Compression`,
//     content: `A horizontal stretch or compression changes the width of the graph. The $y$-coordinates stay fixed while $x$-coordinates scale.

// The transformation that scales the graph of $f$ horizontally takes the form:

// @academic[formula_callout:Horizontal Dilation
// $$g(x) = f(bx)$$
// /functions/formulas#horizontal_dilation]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// When $|b| > 1$, the graph compresses horizontally — it becomes narrower.

// When $0 < |b| < 1$, the graph stretches horizontally, becoming wider.

// When $b < 0$, a reflection across the $y$-axis also occurs.

// The effect is counterintuitive: multiplying $x$ by a number greater than $1$ makes the graph narrower, not wider. This happens because larger $b$ means reaching the same output values at smaller $x$ values.

// For $f(x) = x^2$, the function $g(x) = (2x)^2 = 4x^2$ compresses the parabola horizontally by a factor of $2$. Points at $x = 1$ and $x = -1$ now achieve the heights that $f$ achieved at $x = 2$ and $x = -2$.

// For $f(x) = \\sin(x)$, the function $g(x) = \\sin(2x)$ compresses the wave horizontally. The period changes from $2\\pi$ to $\\pi$ — the wave completes twice as fast.

// Horizontal scaling affects the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(bx)$ has domain $[a/b, b/b] = [a/b, 1]$ when $b > 0$.

// Across the six basic transformations covered in obj3–obj8, a single pattern emerges: operations applied **inside** $f$ act on the horizontal direction, while operations applied **outside** $f$ act on the vertical direction. The table below pairs the inside form with the outside form for each of the three operation types — addition, negation, and scaling.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Combining Transformations`,
//     content: `Multiple transformations can act together. The general form

// $$g(x) = a \\cdot f(b(x - h)) + k$$

// combines all four types:

// $h$: horizontal shift (right if positive, left if negative)

// $k$: vertical shift (up if positive, down if negative)

// $a$: vertical stretch ($|a| > 1$), compression ($0 < |a| < 1$), and reflection ($a < 0$)

// $b$: horizontal compression ($|b| > 1$), stretch ($0 < |b| < 1$), and reflection ($b < 0$)

// For example, $g(x) = -2(x + 3)^2 + 5$ transforms the parent $f(x) = x^2$:

// Shift left $3$ units (since $x + 3 = x - (-3)$, so $h = -3$)

// Stretch vertically by factor $2$

// Reflect across the $x$-axis (negative coefficient)

// Shift up $5$ units

// The vertex moves from $(0, 0)$ to $(-3, 5)$, and the parabola opens downward.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Order of Transformations`,
//     content: `When applying multiple transformations, order matters. Different sequences can produce different results.

// One systematic approach applies transformations inside-out:

// First, apply horizontal transformations in the order they appear when reading from the variable outward: shift by $h$, then scale by $1/b$.

// Then, apply vertical transformations in the order they appear when reading outward from the function: scale by $a$, then shift by $k$.

// For $g(x) = 3f(2(x - 1)) + 4$:

// Start with parent $f$

// Shift right $1$ (horizontal, inside)

// Compress horizontally by factor $2$ (horizontal, inside)

// Stretch vertically by factor $3$ (vertical, outside)

// Shift up $4$ (vertical, outside)

// An alternative approach tracks key points. Identify a reference point on the parent — say, the vertex of a parabola — and apply each transformation to that point's coordinates. The final coordinates locate the transformed point.

// Both approaches yield the same result when done correctly. Choose the method that makes the most sense for the given problem.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Writing Equations from Transformed Graphs`,
//     content: `Given a transformed [graph](!/functions/graphs), the goal is to identify the parent function and the transformations applied, then write the equation.

// Step 1: Identify the parent function from the overall shape. Parabola suggests $x^2$; V-shape suggests $|x|$; S-curve suggests $x^3$; half-curve suggests $\\sqrt{x}$.

// Step 2: Locate key reference points on the transformed graph. For a parabola, find the vertex. For absolute value, find the vertex. For square root, find the starting point.

// Step 3: Compare to the parent. The vertex of $y = x^2$ is at $(0, 0)$. If the transformed vertex is at $(3, -2)$, the graph has shifted right $3$ and down $2$.

// Step 4: Determine vertical scaling and reflection. Compare the steepness or amplitude to the parent. If the graph is twice as steep, $|a| = 2$. If it opens in the opposite direction, $a$ is negative.

// Step 5: Write the equation. For a parabola with vertex $(3, -2)$ opening downward with steepness $2$:

// $$y = -2(x - 3)^2 - 2$$

// Step 6: Verify by checking a point. Substitute another visible point into the equation and confirm equality.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Effect on Domain and Range`,
//     content: `Each transformation type affects [domain](!/functions/domain) and [range](!/functions/range) in predictable ways.

// Vertical translations shift the range. If $f$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. The domain is unchanged.

// Horizontal translations shift the domain. If $f$ has domain $[a, b]$, then $f(x - h)$ has domain $[a + h, b + h]$. The range is unchanged.

// Vertical scaling multiplies the range. If $f$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, or $[cb, ca]$ when $c < 0$. The domain is unchanged.

// Horizontal scaling divides the domain. If $f$ has domain $[a, b]$, then $f(cx)$ has domain $[a/c, b/c]$ when $c > 0$, or $[b/c, a/c]$ when $c < 0$. The range is unchanged.

// Vertical reflection negates the range. Horizontal reflection negates the domain.

// Tracking these effects ensures the transformed function is described correctly. The domain and range of $g(x) = 2\\sqrt{x - 3} + 1$ follow from the parent $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$: shift domain to $[3, \\infty)$, then range becomes $[0, \\infty)$ scaled to $[0, \\infty)$, then shifted to $[1, \\infty)$.

// The table below collects each transformation's effect on domain and range in one place — a quick reference when determining the domain and range of a transformed function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Effect on Key Features`,
//     content: `Transformations move and modify all key features of a graph systematically.

// Intercepts transform with the graph. The $y$-intercept $f(0)$ moves to $a \\cdot f(-bh) + k$. Each $x$-intercept $c$ moves to $(c/b) + h$ — shifted and scaled horizontally.

// Vertices, maxima, and minima move according to both shifts and scalings. The vertex of $f(x) = x^2$ at $(0, 0)$ moves to $(h, k)$ in $a(x - h)^2 + k$. If $a < 0$, a minimum becomes a maximum.

// Asymptotes shift with translations. A horizontal asymptote at $y = L$ becomes $y = aL + k$. A vertical asymptote at $x = c$ becomes $x = (c/b) + h$.

// Symmetry can be preserved or destroyed. Translating an even function horizontally off-center removes its $y$-axis symmetry. Reflecting an odd function vertically preserves origin symmetry; translating it does not.

// Periodicity scales with horizontal transformations. A function with period $p$ becomes a function with period $p/|b|$ under $f(bx)$. Amplitude scales with vertical transformations.

// Tracking these features during transformation confirms that the algebraic and geometric descriptions match.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj14: {
//     title: `Summary of Transformations`,
//     content: `The four transformation types — shifts, scalings (stretch/compression), and reflections — each appear in both horizontal and vertical form, giving six basic transformations governed by the four parameters $a$, $b$, $h$, $k$ in the general form $g(x) = a \\cdot f(b(x - h)) + k$. The table below collects each transformation with its form, geometric effect, and the parameter condition that distinguishes its variants — useful as a reference card when sketching transformed graphs or reading equations off of them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


//  const introContent = {
//   id: "intro",
//   title: "Reshaping Functions",
//   content: `Every function family has a simplest member — a parent function that captures the essential shape. The parabola $y = x^2$. The absolute value $y = |x|$. The square root $y = \\sqrt{x}$. From each parent, an infinite variety of related functions emerges through transformations: shifts that move the graph, stretches that change its scale, reflections that flip its orientation.

// Transformations connect algebra to geometry. A change in the equation produces a predictable change in the [graph](!/functions/graphs). Knowing how each transformation works allows sketching complex functions quickly and writing equations from visual information.`
// }




//   const faqQuestions = {
//     q1: {
//       question: "What is a function transformation in math?",
//       answer: "A function transformation is a change applied to a parent function that shifts, stretches, compresses, or reflects its graph in a predictable way. The general transformed function takes the form g(x) = a · f(b(x − h)) + k, where each parameter controls a specific type of transformation. Understanding transformations connects algebraic changes in an equation to geometric changes in the graph."
//     },
//     q2: {
//       question: "What is the difference between a vertical shift and a horizontal shift?",
//       answer: "A vertical shift moves the graph up or down by adding a constant k to the function: g(x) = f(x) + k. A horizontal shift moves the graph left or right by replacing x with x − h inside the function: g(x) = f(x − h). Horizontal shifts are counterintuitive — subtracting h inside moves the graph to the right, while adding moves it to the left."
//     },
//     q3: {
//       question: "How does a reflection over the x-axis differ from a reflection over the y-axis?",
//       answer: "A reflection over the x-axis is produced by negating the output: g(x) = −f(x). Every y-value is negated, flipping the graph vertically so peaks become valleys. A reflection over the y-axis is produced by negating the input: g(x) = f(−x). Every x-value is negated, flipping the graph horizontally so the left and right sides swap."
//     },
//     q4: {
//       question: "What is the order of transformations when graphing a function?",
//       answer: "When applying multiple transformations to g(x) = a · f(b(x − h)) + k, apply horizontal transformations first — shift by h, then scale by 1/b — and then apply vertical transformations — scale by a, then shift by k. An alternative approach tracks key reference points through each transformation step by step. Both methods yield the same result when applied consistently."
//     },
//     q5: {
//       question: "How do you write an equation from a transformed graph?",
//       answer: "Start by identifying the parent function from the overall shape of the graph — a parabola suggests x², a V-shape suggests |x|, and a half-curve suggests √x. Locate key reference points such as the vertex or starting point, compare their position to the parent to determine the shifts h and k, then assess the steepness and direction to find a. Finally, write the equation and verify by substituting a visible point."
//     }
//   }

//   const seoData = {
//     title: "Function Transformations: Shifts, Reflections & Stretches",
//     description: "Learn function transformations including vertical and horizontal shifts, reflections, stretches, and compressions. Master graphing techniques and writing equations from graphs.",
//     keywords: keyWords.join(", "),
//     url: "/functions/transformations",
//     name: "Function Transformations"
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
//         "How parent functions serve as the foundation for all graph transformations",
//         "Applying vertical and horizontal shifts to move graphs up, down, left, and right",
//         "Reflecting functions across the x-axis and y-axis",
//         "Stretching and compressing graphs vertically and horizontally using scale factors",
//         "Combining multiple transformations using the general form g(x) = a·f(b(x−h))+k",
//         "Writing equations from transformed graphs by identifying key features and parameters"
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
//          obj1Table,
//          insideOutsideTable,
//          obj12Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Function Transformations: Shifts, Reflections & Stretches",
//         description: "Learn function transformations including vertical and horizontal shifts, reflections, stretches, and compressions. Master graphing techniques and writing equations from graphs.",
//         keywords: keyWords.join(", "),
//         url: "/functions/transformations",
//          name: "Function Transformations"
//       },
//        }
//     }
//    }

// export default function TransformationsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj1Table,
//   insideOutsideTable,
//   obj12Table,
//   summaryTable,
//   faqQuestions,
//   schemas
// }) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//     {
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
//           <div
//             key={'inside-outside-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: insideOutsideTable }}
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Transformations</h1>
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
import functionTransformationsDiagrams from '@/app/components/functions/transformations/functionTransformationsDiagrams'
import functionReflectionsDiagrams from '@/app/components/functions/reflections/functionReflectionsDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How shifts, reflections, stretches and compressions move the graph of a parent function. The page covers vertical and horizontal translations, reflections, stretches and compressions, how to combine them and in which order, how to write an equation from a transformed graph, and the effect on domain, range and key features.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="48" x2="72" y2="48" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="30" y1="8" x2="30" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 9.5 L8.8 11.8 L9.6 14.0 L10.4 16.1 L11.2 18.2 L12.0 20.2 L12.8 22.2 L13.6 24.1 L14.4 26.0 L15.2 27.8 L16.0 29.5 L16.8 31.2 L17.6 32.9 L18.4 34.4 L19.2 35.9 L20.0 37.4 L20.8 38.8 L21.6 40.1 L22.4 41.4 L23.2 42.7 L24.0 43.8 L24.8 44.9 L25.6 46.0 L26.4 47.0 L27.2 48.0 L28.0 48.8 L28.8 49.7 L29.6 50.4 L30.4 51.2 L31.2 51.8 L32.0 52.4 L32.8 53.0 L33.6 53.4 L34.4 53.9 L35.2 54.2 L36.0 54.6 L36.8 54.8 L37.6 55.0 L38.4 55.2 L39.2 55.2 L40.0 55.3 L40.8 55.2 L41.6 55.2 L42.4 55.0 L43.2 54.8 L44.0 54.6 L44.8 54.2 L45.6 53.9 L46.4 53.4 L47.2 53.0 L48.0 52.4 L48.8 51.8 L49.6 51.2 L50.4 50.4 L51.2 49.7 L52.0 48.8 L52.8 48.0 L53.6 47.0 L54.4 46.0 L55.2 44.9 L56.0 43.8 L56.8 42.7 L57.6 41.4 L58.4 40.1 L59.2 38.8 L60.0 37.4 L60.8 35.9 L61.6 34.4 L62.4 32.9 L63.2 31.2 L64.0 29.5 L64.8 27.8 L65.6 26.0 L66.4 24.1 L67.2 22.2 L68.0 20.2 L68.8 18.2 L69.6 16.1 L70.4 14.0 L71.2 11.8 L72.0 9.5" fill="none" stroke="#9DB8D6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5,2"/><path d="M34.2 19.7 L34.8 20.9 L35.3 22.1 L35.9 23.2 L36.5 24.3 L37.1 25.4 L37.7 26.4 L38.3 27.5 L38.8 28.4 L39.4 29.4 L40.0 30.3 L40.6 31.2 L41.2 32.1 L41.7 32.9 L42.3 33.7 L42.9 34.5 L43.5 35.2 L44.1 35.9 L44.7 36.6 L45.2 37.3 L45.8 37.9 L46.4 38.5 L47.0 39.0 L47.6 39.6 L48.1 40.1 L48.7 40.5 L49.3 41.0 L49.9 41.4 L50.5 41.7 L51.1 42.1 L51.6 42.4 L52.2 42.7 L52.8 43.0 L53.4 43.2 L54.0 43.4 L54.5 43.5 L55.1 43.7 L55.7 43.8 L56.3 43.9 L56.9 43.9 L57.5 43.9 L58.0 43.9 L58.6 43.9 L59.2 43.8 L59.8 43.7 L60.4 43.5 L60.9 43.4 L61.5 43.2 L62.1 43.0 L62.7 42.7 L63.3 42.4 L63.9 42.1 L64.4 41.7 L65.0 41.4 L65.6 41.0 L66.2 40.5 L66.8 40.1 L67.3 39.6 L67.9 39.0 L68.5 38.5 L69.1 37.9 L69.7 37.3 L70.3 36.6 L70.8 35.9 L71.4 35.2 L72.0 34.5 L72.6 33.7 L73.2 32.9 L73.7 32.1 L74.3 31.2 L74.9 30.3 L75.5 29.4 L76.1 28.4 L76.7 27.5 L77.2 26.4 L77.8 25.4 L78.4 24.3 L79.0 23.2 L79.6 22.1 L80.1 20.9 L80.7 19.7" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">shift, stretch, reflect</text></svg>`,
}

const sw_generalTransformation = {
  center: { name: '$g(x) = a \\cdot f(b(x - h)) + k$', sub: 'combines all four types' },
  axes: { cols: ['shift', 'stretch, compression, reflection'], rows: ['horizontal', 'vertical'] },
  quadrants: [
    { label: '$h$', title: 'Horizontal shift', items: [ 'Right if positive.', 'Left if negative.' ] },
    { label: '$b$', title: 'Horizontal scaling', items: [ 'Compression: $|b| > 1$', 'Stretch: $0 < |b| < 1$', 'Reflection: $b < 0$' ] },
    { label: '$k$', title: 'Vertical shift', items: [ 'Up if positive.', 'Down if negative.' ] },
    { label: '$a$', title: 'Vertical scaling', items: [ 'Stretch: $|a| > 1$', 'Compression: $0 < |a| < 1$', 'Reflection: $a < 0$' ] }
  ],
  note: { label: 'Example', text: '$g(x) = -2(x + 3)^2 + 5$ shifts $x^2$ left $3$ units, stretches it vertically by factor $2$, reflects it across the $x$-axis and shifts it up $5$ units. The vertex moves from $(0, 0)$ to $(-3, 5)$.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Parent Functions"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Parent","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Domain","type":"text"},{"id":"c3","name":"Range","type":"text"},{"id":"c4","name":"Identifying feature","type":"text"}],"items":[{"id":"r1","name":"Linear","values":{"c1":"f(x) = x","c2":"ℝ","c3":"ℝ","c4":"straight line through the origin, slope 1"}},{"id":"r2","name":"Quadratic","values":{"c1":"f(x) = x²","c2":"ℝ","c3":"[0, ∞)","c4":"parabola with vertex at the origin, opens upward"}},{"id":"r3","name":"Cubic","values":{"c1":"f(x) = x³","c2":"ℝ","c3":"ℝ","c4":"S-curve through the origin with point symmetry"}},{"id":"r4","name":"Absolute value","values":{"c1":"f(x) = |x|","c2":"ℝ","c3":"[0, ∞)","c4":"V-shape with vertex at the origin"}},{"id":"r5","name":"Square root","values":{"c1":"f(x) = √x","c2":"[0, ∞)","c3":"[0, ∞)","c4":"half-curve rising from the origin, flattening"}},{"id":"r6","name":"Reciprocal","values":{"c1":"f(x) = 1⁄x","c2":"x ≠ 0","c3":"y ≠ 0","c4":"hyperbola with asymptotes at the axes"}},{"id":"r7","name":"Exponential","values":{"c1":"f(x) = eˣ (or 2ˣ)","c2":"ℝ","c3":"(0, ∞)","c4":"rises rapidly to the right, asymptote y = 0"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import FactWidget from '@/app/components/page-components/learning-widgets/fact-widget/FactWidget'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Effect on Domain and Range"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Effect on domain","type":"text"},{"id":"c2","name":"Effect on range","type":"text"}],"items":[{"id":"r1","name":"Vertical shift + k","values":{"c1":"unchanged","c2":"[a, b] → [a + k, b + k]"}},{"id":"r2","name":"Horizontal shift − h","values":{"c1":"[a, b] → [a + h, b + h]","c2":"unchanged"}},{"id":"r3","name":"Vertical scale by a","values":{"c1":"unchanged","c2":"[m, M] → [am, aM] (or [aM, am] if a < 0)"}},{"id":"r4","name":"Horizontal scale by b","values":{"c1":"[p, q] → [p⁄b, q⁄b] (or reversed if b < 0)","c2":"unchanged"}},{"id":"r5","name":"Vertical reflection","values":{"c1":"unchanged","c2":"[a, b] → [−b, −a]"}},{"id":"r6","name":"Horizontal reflection","values":{"c1":"[a, b] → [−b, −a]","c2":"unchanged"}}]};

// FeatureMatrix 2026-11-14: replaces the table insideOutsideTable ("Horizontal Stretch and Compression"); converted from the table's own cells.
const fm_insideOutsideTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation on the formula","features":[{"id":"c1","name":"Inside f — horizontal effect","type":"text"},{"id":"c2","name":"Outside f — vertical effect","type":"text"}],"items":[{"id":"r1","name":"Add a constant","values":{"c1":"f(x − h): shifts horizontally by h (sign reversed — counterintuitive)","c2":"f(x) + k: shifts vertically by k (sign preserved)"}},{"id":"r2","name":"Negate","values":{"c1":"f(−x): reflection across the y-axis","c2":"−f(x): reflection across the x-axis"}},{"id":"r3","name":"Multiply by a constant","values":{"c1":"f(bx): scales x-values by 1⁄b — reciprocal effect (|b| > 1 compresses, 0 < |b| < 1 stretches)","c2":"a · f(x): scales y-values by a — direct effect (|a| > 1 stretches, 0 < |a| < 1 compresses)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Graph a transformed function", href: "/functions/methods/graph-transformations", desc: "Start from the parent graph, read $a$, $b$, $h$, $k$ from $a f(b(x - h)) + k$, and move key points.", level: "composite", here: "#10" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite" },
      { skill: "Tell if a function is even, odd or neither", href: "/functions/methods/even-odd-test", desc: "Check that the domain is symmetric, simplify $f(-x)$, and compare it with $f(x)$ and $-f(x)$.", level: "composite" },
      { skill: "Identify the family of a function", href: "/functions/methods/identify-function-family", desc: "A decision tree from what you see in the formula to the family and the method that handles it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/functions/transformations')

  const keyWords=[
    'function transformations',
    'graph transformations',
    'vertical shift',
    'horizontal shift',
    'reflection over x-axis',
    'vertical stretch compression',
    'horizontal stretch compression',
    'parent functions',
    'transformation rules',
    'combining transformations',
    'order of transformations',
    'writing equations from graphs',
    'effect on domain and range',
    'graphing transformed functions',
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — aggregation (reference): seven common parent functions
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Parent</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Domain</th>
      <th style="${tableHeaders.aggregation}">Range</th>
      <th style="${tableHeaders.aggregation}">Identifying feature</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight line through the origin, slope 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parabola with vertex at the origin, opens upward</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = x³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve through the origin with point symmetry</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = |x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V-shape with vertex at the origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">half-curve rising from the origin, flattening</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1⁄x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hyperbola with asymptotes at the axes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) = eˣ (or 2ˣ)</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝ</td>
      <td style="padding: 12px 15px; color: #34495e;">(0, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">rises rapidly to the right, asymptote y = 0</td>
    </tr>
  </tbody>
</table>
`

  // After obj8 — comparison: inside vs outside operations
  const insideOutsideTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Operation on the formula</th>
      <th style="${tableHeaders.comparison}">Inside f — horizontal effect</th>
      <th style="${tableHeaders.comparison}">Outside f — vertical effect</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Add a constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x − h): shifts horizontally by h (sign reversed — counterintuitive)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) + k: shifts vertically by k (sign preserved)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(−x): reflection across the y-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−f(x): reflection across the x-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiply by a constant</td>
      <td style="padding: 12px 15px; color: #34495e;">f(bx): scales x-values by 1⁄b — reciprocal effect (|b| &gt; 1 compresses, 0 &lt; |b| &lt; 1 stretches)</td>
      <td style="padding: 12px 15px; color: #34495e;">a · f(x): scales y-values by a — direct effect (|a| &gt; 1 stretches, 0 &lt; |a| &lt; 1 compresses)</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: each transformation's effect on domain and range
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Transformation</th>
      <th style="${tableHeaders.aggregation}">Effect on domain</th>
      <th style="${tableHeaders.aggregation}">Effect on range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift + k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [a + k, b + k]</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift − h</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [a + h, b + h]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale by a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[m, M] → [am, aM] (or [aM, am] if a &lt; 0)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal scale by b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[p, q] → [p⁄b, q⁄b] (or reversed if b &lt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a, b] → [−b, −a]</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Horizontal reflection</td>
      <td style="padding: 12px 15px; color: #34495e;">[a, b] → [−b, −a]</td>
      <td style="padding: 12px 15px; color: #34495e;">unchanged</td>
    </tr>
  </tbody>
</table>
`

  // obj14 — summary capstone: every transformation in one place
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Transformation</th>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Geometric effect</th>
      <th style="${tableHeaders.summary}">Parameter condition</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x) + k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts the graph vertically by k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">up if k &gt; 0, down if k &lt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x − h)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts the graph horizontally by h</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right if h &gt; 0, left if h &lt; 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical stretch / compression</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = a · f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales y-values by factor a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretch if |a| &gt; 1, compress if 0 &lt; |a| &lt; 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal stretch / compression</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(bx)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales x-values by factor 1⁄b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compress if |b| &gt; 1, stretch if 0 &lt; |b| &lt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = −f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flips the graph across the x-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">occurs when a &lt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Horizontal reflection</td>
      <td style="padding: 12px 15px; color: #34495e;">g(x) = f(−x)</td>
      <td style="padding: 12px 15px; color: #34495e;">flips the graph across the y-axis</td>
      <td style="padding: 12px 15px; color: #34495e;">occurs when b &lt; 0</td>
    </tr>
  </tbody>
</table>
`


//   const sectionsContent = {


//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## The Four Operations
 
// • [Transformation](!/functions/definitions#transformation) — any operation that modifies a graph: shift, reflect, stretch, or compress
// • [Translation](!/functions/definitions#translation) — sliding the graph horizontally or vertically without changing shape
// • [Reflection](!/functions/definitions#reflection) — flipping the graph across an axis
// • [Dilation](!/functions/definitions#dilation) — stretching or compressing the graph vertically or horizontally
 
// ## Foundation
 
// • [Parent Function](!/functions/definitions#parent_function) — the starting shape before any transformations are applied
// • [Domain](!/functions/definitions#domain) — horizontal transformations shift or scale the domain
// • [Range](!/functions/definitions#range) — vertical transformations shift or scale the range
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {

//     title: `Parent Functions`,

//     content: `A parent function is the simplest function representing a [family](!/functions/families). It captures the essential shape without any shifts, stretches, or reflections.

// Common parent functions include:

// Linear: $f(x) = x$ — a straight line through the origin with slope $1$.

// Quadratic: $f(x) = x^2$ — a parabola with vertex at the origin, opening upward.

// Cubic: $f(x) = x^3$ — an S-curve passing through the origin with point symmetry.

// Absolute value: $f(x) = |x|$ — a V-shape with vertex at the origin.

// Square root: $f(x) = \\sqrt{x}$ — a half-curve starting at the origin, rising and flattening.

// Reciprocal: $f(x) = 1/x$ — a hyperbola with branches in opposite quadrants.

// Exponential: $f(x) = e^x$ or $f(x) = 2^x$ — a curve rising rapidly to the right, approaching zero to the left.

// Each parent has characteristic [domain](!/functions/domain), [range](!/functions/range), symmetry, and shape. Transformations modify these features systematically. Knowing the parent means knowing what to expect from its transformed offspring. The table below collects all seven parents in one place with formula, domain, range, and the geometric feature that identifies each.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj2: {

//     title: `Transformations Overview`,

//     content: `Transformations alter a function's graph in predictable ways. Four basic types cover most modifications:

// Translation shifts the graph horizontally or vertically without changing its shape or orientation.

// Reflection flips the graph across an axis, reversing its orientation.

// Stretch pulls the graph away from an axis, making it taller or wider.

// Compression pushes the graph toward an axis, making it shorter or narrower.

// These transformations arise from modifying the function's equation. Changes outside the function — operations applied to $f(x)$ — produce vertical effects. Changes inside the function — operations applied to $x$ — produce horizontal effects.

// The general transformed function takes the form:

// $$g(x) = a \\cdot f(b(x - h)) + k$$

// Here $a$ controls vertical stretch and reflection, $b$ controls horizontal stretch and reflection, $h$ controls horizontal shift, and $k$ controls vertical shift. Understanding each parameter's effect enables both graphing from equations and writing equations from graphs.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj3: {

//     title: `Vertical Translations`,

//     content: `A vertical translation shifts the graph up or down. Every point moves the same vertical distance; the shape remains unchanged.

// The transformation $g(x) = f(x) + k$ shifts the graph of $f$ vertically:

// When $k > 0$, the graph shifts up by $k$ units.

// When $k < 0$, the graph shifts down by $|k|$ units.

// For $f(x) = x^2$, the function $g(x) = x^2 + 3$ shifts the parabola up $3$ units. The vertex moves from $(0, 0)$ to $(0, 3)$.

// For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{x} - 2$ shifts the curve down $2$ units. The starting point moves from $(0, 0)$ to $(0, -2)$.

// Vertical translation affects the [range](!/functions/range) directly. If $f$ has range $[0, \\infty)$, then $f(x) + k$ has range $[k, \\infty)$. The [domain](!/functions/domain) is unchanged — shifting up or down does not affect which inputs are valid.

// The $y$-intercept shifts by $k$: if $f(0) = c$, then $g(0) = c + k$. The $x$-intercepts shift to new locations determined by solving $f(x) + k = 0$.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj4: {

//     title: `Horizontal Translations`,

//     content: `A horizontal translation shifts the graph left or right. Every point moves the same horizontal distance; the shape remains unchanged.

// The transformation $g(x) = f(x - h)$ shifts the graph of $f$ horizontally:

// When $h > 0$, the graph shifts right by $h$ units.

// When $h < 0$, the graph shifts left by $|h|$ units.

// The direction is counterintuitive. Subtracting $h$ inside the function moves the graph in the positive direction. This happens because $f(x - h) = f(x)$ requires $x$ to be $h$ units larger to produce the same output.

// For $f(x) = x^2$, the function $g(x) = (x - 3)^2$ shifts the parabola right $3$ units. The vertex moves from $(0, 0)$ to $(3, 0)$.

// For $f(x) = |x|$, the function $g(x) = |x + 2|$ shifts the V-shape left $2$ units (since $x + 2 = x - (-2)$, so $h = -2$). The vertex moves from $(0, 0)$ to $(-2, 0)$.

// Horizontal translation affects the [domain](!/functions/domain) directly. If $f$ has domain $[0, \\infty)$, then $f(x - h)$ has domain $[h, \\infty)$. The [range](!/functions/range) is unchanged.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj5: {

//     title: `Vertical Reflections`,

//     content: `A vertical reflection flips the graph across the $x$-axis. Points above the axis move below; points below move above.

// The transformation $g(x) = -f(x)$ reflects the graph of $f$ vertically. Each output is negated: where $f$ produced $y$, the reflected function produces $-y$.

// For $f(x) = x^2$, the function $g(x) = -x^2$ reflects the parabola across the $x$-axis. The original opens upward with vertex at the minimum; the reflection opens downward with vertex at the maximum.

// For $f(x) = \\sqrt{x}$, the function $g(x) = -\\sqrt{x}$ reflects the half-curve below the axis. The original has range $[0, \\infty)$; the reflection has range $(-\\infty, 0]$.

// Vertical reflection transforms the [range](!/functions/range). If $f$ has range $[a, b]$, then $-f$ has range $[-b, -a]$. The [domain](!/functions/domain) is unchanged.

// Peaks become valleys and valleys become peaks. An [increasing](!/functions/properties) function becomes decreasing, and vice versa. The $x$-intercepts stay fixed — if $f(c) = 0$, then $-f(c) = 0$ as well.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj6: {

//     title: `Horizontal Reflections`,

//     content: `A horizontal reflection flips the graph across the $y$-axis. Points on the right move to the left; points on the left move to the right.

// The transformation $g(x) = f(-x)$ reflects the graph of $f$ horizontally. Each input is negated before the function acts: the output at $x$ equals the original output at $-x$.

// For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{-x}$ reflects the half-curve across the $y$-axis. The original exists for $x \\geq 0$; the reflection exists for $x \\leq 0$.

// For $f(x) = e^x$, the function $g(x) = e^{-x}$ reflects the exponential curve. The original rises to the right and decays to the left; the reflection rises to the left and decays to the right.

// Horizontal reflection transforms the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(-x)$ has domain $[-b, -a]$. The [range](!/functions/range) is unchanged.

// The $y$-intercept stays fixed — $f(0) = f(-0)$. The $x$-intercepts reflect: if $f(c) = 0$, then $f(-x) = 0$ at $x = -c$.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj7: {

//     title: `Vertical Stretch and Compression`,

//     content: `A vertical stretch or compression changes the height of the graph. The $x$-coordinates stay fixed while $y$-coordinates scale.

// The transformation $g(x) = a \\cdot f(x)$ scales the graph vertically:

// When $|a| > 1$, the graph stretches vertically — it becomes taller.

// When $0 < |a| < 1$, the graph compresses vertically, becoming shorter.

// When $a < 0$, a reflection across the $x$-axis also occurs.

// For $f(x) = x^2$, the function $g(x) = 3x^2$ stretches the parabola vertically by a factor of $3$. Points move three times as far from the $x$-axis. The parabola appears narrower.

// For $f(x) = \\sin(x)$, the function $g(x) = \\frac{1}{2}\\sin(x)$ compresses the wave vertically. The amplitude decreases from $1$ to $\\frac{1}{2}$.

// Vertical scaling affects the [range](!/functions/range). If $f$ has range $[m, M]$, then $a \\cdot f$ has range $[am, aM]$ when $a > 0$, or $[aM, am]$ when $a < 0$.

// The $x$-intercepts remain fixed — scaling zero still yields zero. The $y$-intercept scales: if $f(0) = c$, then $g(0) = ac$.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj8: {

//     title: `Horizontal Stretch and Compression`,

//     content: `A horizontal stretch or compression changes the width of the graph. The $y$-coordinates stay fixed while $x$-coordinates scale.

// The transformation $g(x) = f(bx)$ scales the graph horizontally:

// When $|b| > 1$, the graph compresses horizontally — it becomes narrower.

// When $0 < |b| < 1$, the graph stretches horizontally, becoming wider.

// When $b < 0$, a reflection across the $y$-axis also occurs.

// The effect is counterintuitive: multiplying $x$ by a number greater than $1$ makes the graph narrower, not wider. This happens because larger $b$ means reaching the same output values at smaller $x$ values.

// For $f(x) = x^2$, the function $g(x) = (2x)^2 = 4x^2$ compresses the parabola horizontally by a factor of $2$. Points at $x = 1$ and $x = -1$ now achieve the heights that $f$ achieved at $x = 2$ and $x = -2$.

// For $f(x) = \\sin(x)$, the function $g(x) = \\sin(2x)$ compresses the wave horizontally. The period changes from $2\\pi$ to $\\pi$ — the wave completes twice as fast.

// Horizontal scaling affects the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(bx)$ has domain $[a/b, b/b] = [a/b, 1]$ when $b > 0$.

// Across the six basic transformations covered in obj3–obj8, a single pattern emerges: operations applied *inside* $f$ act on the horizontal direction, while operations applied *outside* $f$ act on the vertical direction. The table below pairs the inside form with the outside form for each of the three operation types — addition, negation, and scaling.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj9: {

//     title: `Combining Transformations`,

//     content: `Multiple transformations can act together. The general form

// $$g(x) = a \\cdot f(b(x - h)) + k$$

// combines all four types:

// $h$: horizontal shift (right if positive, left if negative)

// $k$: vertical shift (up if positive, down if negative)

// $a$: vertical stretch ($|a| > 1$), compression ($0 < |a| < 1$), and reflection ($a < 0$)

// $b$: horizontal compression ($|b| > 1$), stretch ($0 < |b| < 1$), and reflection ($b < 0$)

// For example, $g(x) = -2(x + 3)^2 + 5$ transforms the parent $f(x) = x^2$:

// Shift left $3$ units (since $x + 3 = x - (-3)$, so $h = -3$)

// Stretch vertically by factor $2$

// Reflect across the $x$-axis (negative coefficient)

// Shift up $5$ units

// The vertex moves from $(0, 0)$ to $(-3, 5)$, and the parabola opens downward.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj10: {

//     title: `Order of Transformations`,

//     content: `When applying multiple transformations, order matters. Different sequences can produce different results.

// One systematic approach applies transformations inside-out:

// First, apply horizontal transformations in the order they appear when reading from the variable outward: shift by $h$, then scale by $1/b$.

// Then, apply vertical transformations in the order they appear when reading outward from the function: scale by $a$, then shift by $k$.

// For $g(x) = 3f(2(x - 1)) + 4$:

// Start with parent $f$

// Shift right $1$ (horizontal, inside)

// Compress horizontally by factor $2$ (horizontal, inside)

// Stretch vertically by factor $3$ (vertical, outside)

// Shift up $4$ (vertical, outside)

// An alternative approach tracks key points. Identify a reference point on the parent — say, the vertex of a parabola — and apply each transformation to that point's coordinates. The final coordinates locate the transformed point.

// Both approaches yield the same result when done correctly. Choose the method that makes the most sense for the given problem.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj11: {

//     title: `Writing Equations from Transformed Graphs`,

//     content: `Given a transformed [graph](!/functions/graphs), the goal is to identify the parent function and the transformations applied, then write the equation.

// Step 1: Identify the parent function from the overall shape. Parabola suggests $x^2$; V-shape suggests $|x|$; S-curve suggests $x^3$; half-curve suggests $\\sqrt{x}$.

// Step 2: Locate key reference points on the transformed graph. For a parabola, find the vertex. For absolute value, find the vertex. For square root, find the starting point.

// Step 3: Compare to the parent. The vertex of $y = x^2$ is at $(0, 0)$. If the transformed vertex is at $(3, -2)$, the graph has shifted right $3$ and down $2$.

// Step 4: Determine vertical scaling and reflection. Compare the steepness or amplitude to the parent. If the graph is twice as steep, $|a| = 2$. If it opens in the opposite direction, $a$ is negative.

// Step 5: Write the equation. For a parabola with vertex $(3, -2)$ opening downward with steepness $2$:

// $$y = -2(x - 3)^2 - 2$$

// Step 6: Verify by checking a point. Substitute another visible point into the equation and confirm equality.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj12: {

//     title: `Effect on Domain and Range`,

//     content: `Each transformation type affects [domain](!/functions/domain) and [range](!/functions/range) in predictable ways.

// Vertical translations shift the range. If $f$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. The domain is unchanged.

// Horizontal translations shift the domain. If $f$ has domain $[a, b]$, then $f(x - h)$ has domain $[a + h, b + h]$. The range is unchanged.

// Vertical scaling multiplies the range. If $f$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, or $[cb, ca]$ when $c < 0$. The domain is unchanged.

// Horizontal scaling divides the domain. If $f$ has domain $[a, b]$, then $f(cx)$ has domain $[a/c, b/c]$ when $c > 0$, or $[b/c, a/c]$ when $c < 0$. The range is unchanged.

// Vertical reflection negates the range. Horizontal reflection negates the domain.

// Tracking these effects ensures the transformed function is described correctly. The domain and range of $g(x) = 2\\sqrt{x - 3} + 1$ follow from the parent $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$: shift domain to $[3, \\infty)$, then range becomes $[0, \\infty)$ scaled to $[0, \\infty)$, then shifted to $[1, \\infty)$.

// The table below collects each transformation's effect on domain and range in one place — a quick reference when determining the domain and range of a transformed function.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj13: {

//     title: `Effect on Key Features`,

//     content: `Transformations move and modify all key features of a graph systematically.

// Intercepts transform with the graph. The $y$-intercept $f(0)$ moves to $a \\cdot f(-bh) + k$. Each $x$-intercept $c$ moves to $(c/b) + h$ — shifted and scaled horizontally.

// Vertices, maxima, and minima move according to both shifts and scalings. The vertex of $f(x) = x^2$ at $(0, 0)$ moves to $(h, k)$ in $a(x - h)^2 + k$. If $a < 0$, a minimum becomes a maximum.

// Asymptotes shift with translations. A horizontal asymptote at $y = L$ becomes $y = aL + k$. A vertical asymptote at $x = c$ becomes $x = (c/b) + h$.

// Symmetry can be preserved or destroyed. Translating an even function horizontally off-center removes its $y$-axis symmetry. Reflecting an odd function vertically preserves origin symmetry; translating it does not.

// Periodicity scales with horizontal transformations. A function with period $p$ becomes a function with period $p/|b|$ under $f(bx)$. Amplitude scales with vertical transformations.

// Tracking these features during transformation confirms that the algebraic and geometric descriptions match.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

//   obj14: {

//     title: `Summary of Transformations`,

//     content: `The four transformation types — shifts, scalings (stretch/compression), and reflections — each appear in both horizontal and vertical form, giving six basic transformations governed by the four parameters $a$, $b$, $h$, $k$ in the general form $g(x) = a \\cdot f(b(x - h)) + k$. The table below collects each transformation with its form, geometric effect, and the parameter condition that distinguishes its variants — useful as a reference card when sketching transformed graphs or reading equations off of them.`,

//     before: ``,

//     after: ``,

//     link: '',

//   },

// }

// Concept introduction (section 2, "Transformations Overview") — template A,
// definition last. Running instance: f(x) = x² against x² + 3 and (x − 3)².
// Old obj2 text is kept in sectionsContent.obj2, unused; its rule box,
// formula box and link, eight passages and the general demo frame with its
// line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPointsTable = ciTableOpen(['point on y = x²', 'on y = x² + 3', 'on y = (x − 3)²']) +
  ciRow(['(0, 0)', '(0, 3)', '(3, 0)']) +
  ciRow(['(1, 1)', '(1, 4)', '(4, 1)'], { shade: true }) +
  ciRow(['(2, 4)', '(2, 7)', '(5, 4)']) +
  ciRow(['move', '3 up', '3 right'], { shade: true, last: true, color: '#2563EB' }) +
  '</tbody></table>'

const sectionsContent = {


    obj0 : {
  title: `Key Terms`,
  content: `
## The Four Operations
 
• [Transformation](!/functions/definitions#transformation) — any operation that modifies a graph: shift, reflect, stretch, or compress
• [Translation](!/functions/definitions#translation) — sliding the graph horizontally or vertically without changing shape
• [Reflection](!/functions/definitions#reflection) — flipping the graph across an axis
• [Dilation](!/functions/definitions#dilation) — stretching or compressing the graph vertically or horizontally
 
## Foundation
 
• [Parent Function](!/functions/definitions#parent_function) — the starting shape before any transformations are applied
• [Domain](!/functions/definitions#domain) — horizontal transformations shift or scale the domain
• [Range](!/functions/definitions#range) — vertical transformations shift or scale the range
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `Parent Functions`,
    content: `A parent function is the simplest function representing a [family](!/functions/families). It captures the essential shape without any shifts, stretches, or reflections.

Common parent functions include:

Linear: $f(x) = x$ — a straight line through the origin with slope $1$.

Quadratic: $f(x) = x^2$ — a parabola with vertex at the origin, opening upward.

Cubic: $f(x) = x^3$ — an S-curve passing through the origin with point symmetry.

Absolute value: $f(x) = |x|$ — a V-shape with vertex at the origin.

Square root: $f(x) = \\sqrt{x}$ — a half-curve starting at the origin, rising and flattening.

Reciprocal: $f(x) = 1/x$ — a hyperbola with branches in opposite quadrants.

Exponential: $f(x) = e^x$ or $f(x) = 2^x$ — a curve rising rapidly to the right, approaching zero to the left.

Each parent has characteristic [domain](!/functions/domain), [range](!/functions/range), symmetry, and shape. Transformations modify these features systematically. Knowing the parent means knowing what to expect from its transformed offspring. The table below collects all seven parents in one place with formula, domain, range, and the geometric feature that identifies each.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Transformations Overview`,
    content: `Transformations alter a function's graph in predictable ways. Four basic types cover most modifications:

Translation shifts the graph horizontally or vertically without changing its shape or orientation.

Reflection flips the graph across an axis, reversing its orientation.

Stretch pulls the graph away from an axis, making it taller or wider.

Compression pushes the graph toward an axis, making it shorter or narrower.

These transformations arise from modifying the function's equation.

The general transformed function takes the form:

@academic[formula_callout:General Transformation
$$g(x) = a \\cdot f(b(x - h)) + k$$
/functions/formulas#general_transformation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

Here $a$ controls vertical stretch and reflection, $b$ controls horizontal stretch and reflection, $h$ controls horizontal shift, and $k$ controls vertical shift. Understanding each parameter's effect enables both graphing from equations and writing equations from graphs.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Transformation Notation`,
    lead: `Four lowercase knobs, one sign trap, and a minus that flips a different mirror depending on where it stands. The inside/outside split — input changes move horizontally, output changes vertically — is the single rule behind everything here.`,
    inherited: `$f(x)$, substitution and the letter conventions come from [function notation](!/functions/basics#5); the domain and range each transformation drags along are written with [domain](!/functions/domain#2) and [range](!/functions/range#2) notation.`,
    entries: [
      {
        id: 'four-knobs',
        tex: `$a \\cdot f(b(x - h)) + k$`,
        read: `a times f of b times, x minus h, plus k`,
        means: `The four-knob recipe: outside letters ($a$, $k$) act on the output and move things vertically; inside letters ($b$, $h$) act on the input and move things horizontally — **Transformations Overview** above assigns each its job.`,
        cases: `Trigonometry runs the same machine in capitals — the $A\\sin(Bx - C) + D$ of [sinusoidal graphs](!/trigonometry/graphs#notation); the $h, k$ pair is the one vertex form $(x - h)^2 + k$ carries. Case is convention; the grammar is identical.`,
        confusedWith: `A left-to-right pipeline. The knobs do not apply in reading order — inside transformations act before outside ones, which is why combined problems track **Order of Transformations** below.`,
      },
      {
        id: 'minus-shifts-right',
        tex: `$f(x - h)$`,
        read: `f of x minus h`,
        means: `The sign trap of the subject: subtracting inside shifts right — $(x - 3)^2$ sits three units to the right of $x^2$. **Horizontal Translations** below explains why the direction inverts; the notation just records the outcome.`,
        cases: `Left shifts hide as negative $h$: $|x + 2|$ is $x - (-2)$, so $h = -2$, two units left — reading a shift means first rewriting the inside as a subtraction.`,
        confusedWith: `The vertical twin. Outside, the sign behaves: $f(x) + k$ goes up for positive $k$, no inversion — importing that intuition inside is exactly how graphs land on the wrong side.`,
      },
      {
        id: 'two-mirrors',
        tex: `$-f(x)$ vs $f(-x)$`,
        read: `minus f of x; f of minus x`,
        means: `One minus, two mirrors — position picks the axis: $-f(x)$ negates outputs and flips across the $x$-axis; $f(-x)$ negates inputs and flips across the $y$-axis. **Vertical Reflections** and **Horizontal Reflections** below draw both.`,
        cases: `The pair doubles as the symmetry test: $f(-x) = f(x)$ declares a function even, $f(-x) = -f(x)$ odd — the checks of [graph analysis](!/functions/analyzing).`,
        confusedWith: `Each other, constantly. For odd functions the two coincide — $(-x)^3 = -x^3$ hides the difference; testing on a lopsided function like $\\sqrt{x}$ or $e^x$ is the fastest way to see the two mirrors apart.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj3: {
    title: `Vertical Translations`,
    content: `A vertical translation shifts the graph up or down. Every point moves the same vertical distance; the shape remains unchanged.

The transformation that shifts the graph of $f$ vertically takes the form:

@academic[formula_callout:Vertical Translation
$$g(x) = f(x) + k$$
/functions/formulas#vertical_translation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

When $k > 0$, the graph shifts up by $k$ units.

When $k < 0$, the graph shifts down by $|k|$ units.

For $f(x) = x^2$, the function $g(x) = x^2 + 3$ shifts the parabola up $3$ units. The vertex moves from $(0, 0)$ to $(0, 3)$.

For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{x} - 2$ shifts the curve down $2$ units. The starting point moves from $(0, 0)$ to $(0, -2)$.

Vertical translation affects the [range](!/functions/range) directly. If $f$ has range $[0, \\infty)$, then $f(x) + k$ has range $[k, \\infty)$. The [domain](!/functions/domain) is unchanged — shifting up or down does not affect which inputs are valid.

The $y$-intercept shifts by $k$: if $f(0) = c$, then $g(0) = c + k$. The $x$-intercepts shift to new locations determined by solving $f(x) + k = 0$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Horizontal Translations`,
    content: `A horizontal translation shifts the graph left or right. Every point moves the same horizontal distance; the shape remains unchanged.

The transformation that shifts the graph of $f$ horizontally takes the form:

@academic[formula_callout:Horizontal Translation
$$g(x) = f(x - h)$$
/functions/formulas#horizontal_translation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

When $h > 0$, the graph shifts right by $h$ units.

When $h < 0$, the graph shifts left by $|h|$ units.

The direction is counterintuitive. Subtracting $h$ inside the function moves the graph in the positive direction. This happens because $g(x) = f(x - h)$ needs $x$ to be $h$ units larger to produce the same output as $f$: $g(x + h) = f(x)$.

For $f(x) = x^2$, the function $g(x) = (x - 3)^2$ shifts the parabola right $3$ units. The vertex moves from $(0, 0)$ to $(3, 0)$.

For $f(x) = |x|$, the function $g(x) = |x + 2|$ shifts the V-shape left $2$ units (since $x + 2 = x - (-2)$, so $h = -2$). The vertex moves from $(0, 0)$ to $(-2, 0)$.

Horizontal translation affects the [domain](!/functions/domain) directly. If $f$ has domain $[0, \\infty)$, then $f(x - h)$ has domain $[h, \\infty)$. The [range](!/functions/range) is unchanged.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Vertical Reflections`,
    content: `A vertical reflection flips the graph across the $x$-axis. Points above the axis move below; points below move above.

The transformation that reflects the graph of $f$ vertically takes the form:

@academic[formula_callout:Vertical Reflection
$$g(x) = -f(x)$$
/functions/formulas#vertical_reflection]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

Each output is negated: where $f$ produced $y$, the reflected function produces $-y$.

For $f(x) = x^2$, the function $g(x) = -x^2$ reflects the parabola across the $x$-axis. The original opens upward with vertex at the minimum; the reflection opens downward with vertex at the maximum.

For $f(x) = \\sqrt{x}$, the function $g(x) = -\\sqrt{x}$ reflects the half-curve below the axis. The original has range $[0, \\infty)$; the reflection has range $(-\\infty, 0]$.

Vertical reflection transforms the [range](!/functions/range). If $f$ has range $[a, b]$, then $-f$ has range $[-b, -a]$. The [domain](!/functions/domain) is unchanged.

Peaks become valleys and valleys become peaks. An [increasing](!/functions/properties) function becomes decreasing, and vice versa. The $x$-intercepts stay fixed — if $f(c) = 0$, then $-f(c) = 0$ as well.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Horizontal Reflections`,
    content: `A horizontal reflection flips the graph across the $y$-axis. Points on the right move to the left; points on the left move to the right.

The transformation that reflects the graph of $f$ horizontally takes the form:

@academic[formula_callout:Horizontal Reflection
$$g(x) = f(-x)$$
/functions/formulas#horizontal_reflection]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

Each input is negated before the function acts: the output at $x$ equals the original output at $-x$.

@academic[pitfall,aside:true,width:35%:Negating the output instead of the input
Reflecting $f(x) = (x - 2)^2$ in the $y$-axis as $-(x - 2)^2$ flips it across the $x$-axis instead: the vertex stays at $(2, 0)$ and the parabola opens downward. The $y$-axis mirror image is $f(-x) = (-x - 2)^2 = (x + 2)^2$, with vertex $(-2, 0)$.
[Read more](!#pitfall-negating-the-output-instead-of-the-input)]@

For $f(x) = \\sqrt{x}$, the function $g(x) = \\sqrt{-x}$ reflects the half-curve across the $y$-axis. The original exists for $x \\geq 0$; the reflection exists for $x \\leq 0$.

For $f(x) = e^x$, the function $g(x) = e^{-x}$ reflects the exponential curve. The original rises to the right and decays to the left; the reflection rises to the left and decays to the right.

Horizontal reflection transforms the [domain](!/functions/domain). If $f$ has domain $[a, b]$, then $f(-x)$ has domain $[-b, -a]$. The [range](!/functions/range) is unchanged.

The $y$-intercept stays fixed — $f(0) = f(-0)$. The $x$-intercepts reflect: if $f(c) = 0$, then $f(-x) = 0$ at $x = -c$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Vertical Stretch and Compression`,
    content: `A vertical stretch or compression changes the height of the graph. The $x$-coordinates stay fixed while $y$-coordinates scale.

The transformation that scales the graph of $f$ vertically takes the form:

@academic[formula_callout:Vertical Dilation
$$g(x) = a \\cdot f(x)$$
/functions/formulas#vertical_dilation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

When $|a| > 1$, the graph stretches vertically — it becomes taller.

When $0 < |a| < 1$, the graph compresses vertically, becoming shorter.

When $a < 0$, a reflection across the $x$-axis also occurs.

For $f(x) = x^2$, the function $g(x) = 3x^2$ stretches the parabola vertically by a factor of $3$. Points move three times as far from the $x$-axis. The parabola appears narrower.

For $f(x) = \\sin(x)$, the function $g(x) = \\frac{1}{2}\\sin(x)$ compresses the wave vertically. The amplitude decreases from $1$ to $\\frac{1}{2}$.


For $f(x) = 2^x$, the function $g(x) = 8 \\cdot 2^x$ stretches the curve vertically by a factor of $8$. The $y$-intercept moves from $(0, 1)$ to $(0, 8)$ and every height is multiplied by $8$, while the horizontal asymptote $y = 0$ stays where it is, since $8 \\cdot 0 = 0$.

Vertical scaling affects the [range](!/functions/range). If $f$ has range $[m, M]$, then $a \\cdot f$ has range $[am, aM]$ when $a > 0$, or $[aM, am]$ when $a < 0$.

The $x$-intercepts remain fixed — scaling zero still yields zero. The $y$-intercept scales: if $f(0) = c$, then $g(0) = ac$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Horizontal Stretch and Compression`,
    content: `A horizontal stretch or compression changes the width of the graph. The $y$-coordinates stay fixed while $x$-coordinates scale.

The transformation that scales the graph of $f$ horizontally takes the form:

@academic[formula_callout:Horizontal Dilation
$$g(x) = f(bx)$$
/functions/formulas#horizontal_dilation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

When $|b| > 1$, the graph compresses horizontally — it becomes narrower.

When $0 < |b| < 1$, the graph stretches horizontally, becoming wider.

When $b < 0$, a reflection across the $y$-axis also occurs.

The effect is counterintuitive: multiplying $x$ by a number greater than $1$ makes the graph narrower, not wider. This happens because larger $b$ means reaching the same output values at smaller $x$ values.

@academic[pitfall,aside:true,width:35%:Raising only x to the power
Writing $f(2x)$ for $f(x) = x^3$ as $2x^3$ cubes only the $x$ and gives $2$ at $x = 1$, a vertical stretch. The whole input is cubed: $f(2x) = (2x)^3 = 8x^3$, which reaches $f(2) = 8$ already at $x = 1$.
[Read more](!#pitfall-raising-only-x-to-the-power)]@

For $f(x) = x^2$, the function $g(x) = (2x)^2 = 4x^2$ compresses the parabola horizontally by a factor of $2$. Points at $x = 1$ and $x = -1$ now achieve the heights that $f$ achieved at $x = 2$ and $x = -2$.

For $f(x) = \\sin(x)$, the function $g(x) = \\sin(2x)$ compresses the wave horizontally. The period changes from $2\\pi$ to $\\pi$ — the wave completes twice as fast.

Horizontal scaling affects the [domain](!/functions/domain). If $f$ has domain $[p, q]$, then $f(bx)$ has domain $[p/b, q/b]$ when $b > 0$.

Across the six basic transformations covered in the sections above, a single pattern emerges: operations applied **inside** $f$ act on the horizontal direction, while operations applied **outside** $f$ act on the vertical direction. The table below pairs the inside form with the outside form for each of the three operation types — addition, negation, and scaling.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Combining Transformations`,
    content: `@fact[different-transformations-same-graph]@

Multiple transformations can act together. The general form

@academic[formula_callout:General Transformation
$$g(x) = a \\cdot f(b(x - h)) + k$$
/functions/formulas#general_transformation]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

combines all four types:

$h$: horizontal shift (right if positive, left if negative)

$k$: vertical shift (up if positive, down if negative)

$a$: vertical stretch ($|a| > 1$), compression ($0 < |a| < 1$), and reflection ($a < 0$)

$b$: horizontal compression ($|b| > 1$), stretch ($0 < |b| < 1$), and reflection ($b < 0$)

@academic[example:Example
For example, $g(x) = -2(x + 3)^2 + 5$ transforms the parent $f(x) = x^2$:

Shift left $3$ units (since $x + 3 = x - (-3)$, so $h = -3$)

Stretch vertically by factor $2$

Reflect across the $x$-axis (negative coefficient)

Shift up $5$ units

The vertex moves from $(0, 0)$ to $(-3, 5)$, and the parabola opens downward.]@

To break your own formula into its transformations step by step, use the [transformations calculator](https://functionsexplorer.com/calculators/transformations) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Order of Transformations`,
    content: `When applying multiple transformations, order matters. Different sequences can produce different results.

One systematic approach applies transformations inside-out:

First, apply horizontal transformations: scale by $1/b$, then shift by $h$ (a point $x_0$ moves to $x_0/b + h$).

Then, apply vertical transformations in the order they appear when reading outward from the function: scale by $a$, then shift by $k$.

@academic[pitfall,aside:true,width:35%:Reading the shift before factoring
Reading $g(x) = (2x - 6)^2$ as a shift right by $6$ puts the vertex at $x = 6$, where $g(6) = 36$. Factoring first, $2x - 6 = 2(x - 3)$, gives $h = 3$: the vertex is $(3, 0)$.
[Read more](!#pitfall-reading-the-shift-before-factoring)]@

For $g(x) = 3f(2(x - 1)) + 4$:

Start with parent $f$

Compress horizontally by factor $2$ first (horizontal, inside)

Then shift right $1$ (horizontal, inside)

Stretch vertically by factor $3$ (vertical, outside)

Shift up $4$ (vertical, outside)

An alternative approach tracks key points. Identify a reference point on the parent — say, the vertex of a parabola — and apply each transformation to that point's coordinates. The final coordinates locate the transformed point.

Both approaches yield the same result when done correctly. Choose the method that makes the most sense for the given problem.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Writing Equations from Transformed Graphs`,
    content: `Given a transformed [graph](!/functions/graphs), the goal is to identify the parent function and the transformations applied, then write the equation.

Step 1: Identify the parent function from the overall shape. Parabola suggests $x^2$; V-shape suggests $|x|$; S-curve suggests $x^3$; half-curve suggests $\\sqrt{x}$.

Step 2: Locate key reference points on the transformed graph. For a parabola, find the vertex. For absolute value, find the vertex. For square root, find the starting point.

Step 3: Compare to the parent. The vertex of $y = x^2$ is at $(0, 0)$. If the transformed vertex is at $(3, -2)$, the graph has shifted right $3$ and down $2$.

Step 4: Determine vertical scaling and reflection. Compare the steepness or amplitude to the parent. If the graph is twice as steep, $|a| = 2$. If it opens in the opposite direction, $a$ is negative.

Step 5: Write the equation. For a parabola with vertex $(3, -2)$ opening downward with steepness $2$:

@academic[formula_callout:Writing Equations from Transformed Graphs
$$y = -2(x - 3)^2 - 2$$]@

@academic[pitfall,aside:true,width:35%:Copying the vertex sign into the bracket
Writing the vertex $(3, -2)$ as $y = -2(x + 3)^2 - 2$ puts the vertex at $(-3, -2)$, and the check point $(4, -4)$ then gives $-100$. The bracket holds $x - h$: $y = -2(x - 3)^2 - 2$.
[Read more](!#pitfall-copying-the-vertex-sign-into-the-bracket)]@

Step 5 is where the picture becomes a formula. The two coordinates of the vertex end up in different places: the vertical one stands alone at the end, where it is added to every output, and the horizontal one goes inside the bracket next to $x$, where it acts on the input before the squaring. The steepness found in Step 4 becomes the coefficient in front.

Step 6: Verify by checking a point. Substitute another visible point into the equation and confirm equality.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Effect on Domain and Range`,
    content: `Each transformation type affects [domain](!/functions/domain) and [range](!/functions/range) in predictable ways.

Vertical translations shift the range. If $f$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. The domain is unchanged.

Horizontal translations shift the domain. If $f$ has domain $[a, b]$, then $f(x - h)$ has domain $[a + h, b + h]$. The range is unchanged.

Vertical scaling multiplies the range. If $f$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, or $[cb, ca]$ when $c < 0$. The domain is unchanged.

Horizontal scaling divides the domain. If $f$ has domain $[a, b]$, then $f(cx)$ has domain $[a/c, b/c]$ when $c > 0$, or $[b/c, a/c]$ when $c < 0$. The range is unchanged.

Vertical reflection negates the range. Horizontal reflection negates the domain.

Tracking these effects ensures the transformed function is described correctly.

@academic[example:Example
The domain and range of $g(x) = 2\\sqrt{x - 3} + 1$ follow from the parent $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and range $[0, \\infty)$: shift domain to $[3, \\infty)$, then range becomes $[0, \\infty)$ scaled to $[0, \\infty)$, then shifted to $[1, \\infty)$.]@

The table below collects each transformation's effect on domain and range in one place — a quick reference when determining the domain and range of a transformed function.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: `Effect on Key Features`,
    content: `Transformations move and modify all key features of a graph systematically.

Intercepts transform with the graph. The $y$-intercept $f(0)$ moves to $a \\cdot f(-bh) + k$. When $k = 0$, each $x$-intercept $c$ moves to $(c/b) + h$ — scaled and shifted horizontally.

Vertices, maxima, and minima move according to both shifts and scalings. The vertex of $f(x) = x^2$ at $(0, 0)$ moves to $(h, k)$ in $a(x - h)^2 + k$. If $a < 0$, a minimum becomes a maximum.

Asymptotes shift with translations. A horizontal asymptote at $y = L$ becomes $y = aL + k$. A vertical asymptote at $x = c$ becomes $x = (c/b) + h$.

Symmetry can be preserved or destroyed. Translating an even function horizontally off-center removes its $y$-axis symmetry. Reflecting an odd function vertically preserves origin symmetry; translating it generally does not.

Periodicity scales with horizontal transformations. A function with period $p$ becomes a function with period $p/|b|$ under $f(bx)$. Amplitude scales with vertical transformations.

Tracking these features during transformation confirms that the algebraic and geometric descriptions match.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj14: {
    title: `Summary of Transformations`,
    content: `This summary arranges the six basic transformations of a graph in three rows, shifts, stretches and compressions, and reflections, each in a vertical and a horizontal version. Above them sits the general form, in which four parameters control all six. Each cell gives the form, its effect on the graph with a link to its section, and the condition that decides the direction.

The vertical column changes the outputs and moves the graph the way the sign suggests. The horizontal column changes the inputs and runs against intuition: subtracting inside moves the graph right, and a large factor on the input makes it narrower. A note at the bottom points to combining all four at once.`,
    formulaSheetAfter: `To read a transformed equation, sort its parameters first: what sits outside the function acts vertically and as expected, what sits inside acts horizontally and in reverse. Then apply the shifts, stretches and reflections one at a time to the original graph.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when transforming functions and reading transformed equations. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip changes the wrong part of the formula. A reflection in the $y$-axis replaces $x$ with $-x$, $f(2x)$ puts $2x$ into every place that held $x$, a horizontal shift is read only after the factor of $x$ is taken out, and the vertex form puts $x - h$ in the bracket. Evaluating the new formula at one input, or substituting a known point, catches each slip.`,
    link: '',
  },

  faq: {
    title: `Function Transformations FAQ`,
  },
}


 const introContent = {
  id: "intro",
  title: "Reshaping Functions",
  content: `Every function family has a simplest member — a parent function that captures the essential shape. The parabola $y = x^2$. The absolute value $y = |x|$. The square root $y = \\sqrt{x}$. From each parent, an infinite variety of related functions emerges through transformations: shifts that move the graph, stretches that change its scale, reflections that flip its orientation.

Transformations connect algebra to geometry. A change in the equation produces a predictable change in the [graph](!/functions/graphs). Knowing how each transformation works allows sketching complex functions quickly and writing equations from visual information.`
}




// FAQ pass 2026-10-31: kept the left-shift and the two-reflections questions.
// Cut three that restate h2s: order of transformations, writing equations
// from a graph, effect on domain and range. Added why f(2x) is narrower
// (Horizontal Stretch text), f(2x) vs 2f(x) (pitfall box there), the shift
// when x has a coefficient (pitfall box under Order of Transformations) and
// the exponential stretch that is a shift (fact box under Vertical Stretch).
const faqQuestions = {
  obj1: {
    question: "Why does f(x + 2) shift the graph left instead of right?",
    answer: "Because the change happens to the input before the function acts. To produce the output previously seen at 2, you now only need to supply 0, so every feature arrives two units earlier and the graph moves left. Changes inside the brackets act on inputs and behave opposite to intuition; changes outside act on outputs and behave as expected.",
    sectionId: "4"
  },
  obj2: {
    question: "What is the difference between reflecting over the x-axis and the y-axis?",
    answer: "Negating the whole function flips it vertically across the horizontal axis, turning every output upside down. Negating just the input flips it horizontally across the vertical axis, swapping left for right. Even functions look unchanged under the second, and odd functions look unchanged when both are applied together.",
    sectionId: "5"
  },
  obj3: {
    question: "Why does $f(2x)$ make the graph narrower?",
    answer: "Because the new function reaches each output at half the input. At $x = 1$, $g(x) = f(2x)$ gives $f(2)$, so every height of $f$ arrives twice as early and every point's $x$-coordinate is halved. For $x^2$ the height $4$, reached at $x = 2$, is now reached at $x = 1$; for $\\sin x$ the period drops from $2\\pi$ to $\\pi$. A factor $b$ inside scales $x$-values by $\\frac{1}{b}$, the reverse of what it looks like.",
    sectionId: "8"
  },
  obj4: {
    question: "Is $f(2x)$ the same as $2f(x)$?",
    answer: "No. $2f(x)$ doubles every output, a vertical stretch, while $f(2x)$ doubles every input, a horizontal compression. For $f(x) = x^3$, $2f(x) = 2x^3$ but $f(2x) = (2x)^3 = 8x^3$; at $x = 1$ these give $2$ and $8$. For a power function the inside factor can be pulled out, $(bx)^n = b^n x^n$, so for $x^3$ the compression by $2$ draws the same graph as a vertical stretch by $2^3 = 8$, not by $2$.",
    sectionId: "8"
  },
  obj5: {
    question: "How do you find the horizontal shift when $x$ has a coefficient?",
    answer: "Factor the coefficient out of the inside first. In $(2x - 6)^2$ the shift is not $6$: $2x - 6 = 2(x - 3)$, so $b = 2$ and $h = 3$, and the vertex is at $(3, 0)$. Reading $6$ as the shift puts the vertex at $x = 6$, where $(2 \\cdot 6 - 6)^2 = 36$. A quick check is to set the inside to zero: $2x - 6 = 0$ gives $x = 3$, where the parent's vertex lands.",
    sectionId: "10"
  },
  obj6: {
    question: "Can a vertical stretch be the same as a horizontal shift?",
    answer: "Yes, for exponential functions. Since $8 \\cdot 2^x = 2^3 \\cdot 2^x = 2^{x + 3}$, stretching $y = 2^x$ vertically by $8$ gives exactly the graph of $2^x$ moved $3$ units left. Any positive factor works the same way: $c \\cdot 2^x = 2^{x + \\log_2 c}$, a shift of $\\log_2 c$ units to the left, or to the right when $c < 1$. The asymptote $y = 0$ stays put under either description.",
    sectionId: "7"
  }
}

  const seoData = {
    title: "Function Transformations: Shifts, Reflections & Stretches",
    description: "Learn function transformations including vertical and horizontal shifts, reflections, stretches, and compressions. Master graphing techniques and writing equations from graphs.",
    keywords: keyWords.join(", "),
    url: "/functions/transformations",
    name: "Function Transformations"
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
        "How parent functions serve as the foundation for all graph transformations",
        "Applying vertical and horizontal shifts to move graphs up, down, left, and right",
        "Reflecting functions across the x-axis and y-axis",
        "Stretching and compressing graphs vertically and horizontally using scale factors",
        "Combining multiple transformations using the general form g(x) = a·f(b(x−h))+k",
        "Writing equations from transformed graphs by identifying key features and parameters"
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
  const fpCombined = { kind: 'pieces', svgTitle: 'x^2 transformed into -2(x + 3)^2 + 5, vertex (0, 0) to (-3, 5)', xRange: [-6, 2], yRange: [-3, 7],
    pieces: [
      { fn: (x) => x * x, from: 9, to: 9, ends: [null, null], color: 'g', ghost: [[-2.7, 2]] },
      { fn: (x) => -2 * (x + 3) ** 2 + 5, from: -6, to: 2, ends: [null, null], color: 'f', label: { text: '−2(x + 3)² + 5', x: -1.0, y: -2.2, pos: 'e' } },
    ],
    points: [{ x: 0, y: 0, label: '(0, 0)', pos: 's' }, { x: -3, y: 5, label: 'vertex (−3, 5)', pos: 'n' }],
    notes: [{ x: 0.6, y: 5.5, text: 'parent x²', pos: 'e', color: 'g' }],
    caption: 'Parent x² (dashed): left 3, stretch ×2, flip, up 5' };
  const fpFromGraph = { kind: 'pieces', svgTitle: 'Reading y = -2(x - 3)^2 - 2 from its vertex and one more point', xRange: [-1, 6], yRange: [-8, 2],
    pieces: [{ fn: (x) => -2 * (x - 3) ** 2 - 2, from: -1, to: 6, ends: [null, null], color: 'f' }],
    points: [{ x: 3, y: -2, label: 'vertex (3, −2)', pos: 'n' }, { x: 4, y: -4, label: '(4, −4)', pos: 'e' }],
    notes: [{ x: 3, y: -7.4, text: '1 right, 2 down: |a| = 2', pos: 'n', color: 'g' }, { x: 3, y: 1, text: 'y = −2(x − 3)² − 2', pos: 'n', color: 'f' }],
    caption: 'The vertex gives h and k; one more point gives a' };

  const fpCiShifts = { kind: 'pieces', svgTitle: 'y = x^2, y = x^2 + 3 and y = (x - 3)^2: the same parabola moved up and moved right',
    xRange: [-4, 7], yRange: [-1, 10], yStep: 2,
    pieces: [
      { fn: (x) => x * x, from: -3.16, to: 3.16, ends: [null, null], color: 'g', label: { text: 'y = x²', x: -2.8, y: 7.84, pos: 'w' } },
      { fn: (x) => x * x + 3, from: -2.64, to: 2.64, ends: [null, null], color: 'f', label: { text: 'y = x² + 3', x: 0.3, y: 9.6, pos: 'e' } },
      { fn: (x) => (x - 3) * (x - 3), from: -0.16, to: 6.16, ends: [null, null], color: 'r', label: { text: 'y = (x − 3)²', x: 5.3, y: 5.29, pos: 'e' } },
    ],
    points: [{ x: 0, y: 0 }, { x: 0, y: 3 }, { x: 3, y: 0 }],
    caption: 'One shape, three positions: vertex at (0, 0), (0, 3) and (3, 0)' }
  const conceptIntroFigures = {
    shifts: renderFunctionPlotV4(fpCiShifts),
    pointsTable: ciPointsTable,
  };

  const demoUnits = {
    vertShift: demoUnitFrame({
      svg: functionTransformationsDiagrams.k,
      caption: 'g(x) = f(x) + 3',
      text: 'The dashed parabola is f(x) = x&#178; and the solid one is the same curve lifted 3 units: every point moved straight up by the same amount, the vertex included, and the shape is untouched. A negative k would push it down. Drag k through negative values on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    horizShift: demoUnitFrame({
      svg: functionTransformationsDiagrams.h,
      caption: 'g(x) = f(x &#8722; 3)',
      text: 'Subtracting 3 inside the function moves the parabola 3 units to the right, the direction opposite to the sign: the vertex that was at 0 now sits at 3. The graph itself is unchanged, only its position. Watch the vertex slide as h changes on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    vertRefl: demoUnitFrame({
      svg: functionReflectionsDiagrams.xAxis,
      caption: 'g(x) = &#8722;x&#178;: reflected in the x-axis',
      text: 'Negating the output flips the parabola upside down across the x-axis: points above the axis land the same distance below it, and the vertex stays on the axis. The mirror line is drawn in the picture. Reflect other families in the same line on the',
      href: '/functions/visual-tools/reflections',
      linkText: 'reflections explorer',
    }),
    horizRefl: demoUnitFrame({
      svg: functionReflectionsDiagrams.yAxis,
      caption: 'g(x) = &#8730;(&#8722;x): reflected in the y-axis',
      text: 'Negating the input mirrors the square root across the y-axis: the curve that rose to the right now rises to the left, and its domain [0, &#8734;) becomes (&#8722;&#8734;, 0]. An even function would be its own reflection here. Reflect the other families in the y-axis on the',
      href: '/functions/visual-tools/reflections',
      linkText: 'reflections explorer',
    }),
    vertStretch: demoUnitFrame({
      svg: functionTransformationsDiagrams.a,
      caption: 'g(x) = 2f(x)',
      text: 'Multiplying every output by 2 doubles each height: the parabola becomes narrower because it climbs twice as fast, while its x-intercept and vertex on the axis stay put. A factor between 0 and 1 would flatten it instead. Slide a past 1 and below 1 on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    horizStretch: demoUnitFrame({
      svg: functionTransformationsDiagrams.b,
      caption: 'g(x) = f(2x)',
      text: 'Doubling the input compresses the graph horizontally by a factor of 2: the height that x&#178; reaches at x = 2 is now reached at x = 1. Heights are unchanged; positions along the x-axis are halved. Compare with the vertical stretch, which looks similar but moves different points, on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    general: demoUnitFrame({
      svg: functionTransformationsDiagrams.custom,
      caption: 'All four parameters at once',
      text: 'The dashed curve is the parent f(x) = x&#178;; the solid one is g(x) = 0.5 &#183; f(1.5(x &#8722; 2)) + 1. Inside the function, h = 2 moves the vertex right and b = 1.5 narrows the curve; outside, a = 0.5 flattens it and k = 1 lifts it. The vertex lands at (2, 1). Set each of a, b, h, k yourself on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    combined: demoUnitFrame({
      svg: renderFunctionPlotV4(fpCombined),
      caption: 'Four transformations, one parabola',
      text: 'The section\'s example g(x) = &#8722;2(x + 3)&#178; + 5 against its parent x&#178; (dashed). Shifting left 3 and up 5 carries the vertex from (0, 0) to (&#8722;3, 5); the factor &#8722;2 makes the curve twice as steep and turns it upside down, so the vertex becomes a maximum.',
    }),
    fromGraph: demoUnitFrame({
      svg: renderFunctionPlotV4(fpFromGraph),
      caption: 'Reading the equation off the graph',
      text: 'The section\'s parabola: its vertex at (3, &#8722;2) gives h = 3 and k = &#8722;2. One step right of the vertex the graph has dropped 2 units, where the parent x&#178; would have risen 1, so |a| = 2 and, since it opens downward, a = &#8722;2. The point (4, &#8722;4) checks the result: &#8722;2(4 &#8722; 3)&#178; &#8722; 2 = &#8722;4.',
    }),
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj15 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'negating-the-output-instead-of-the-input', name: `Negating the output instead of the input`, errorAt: 1,
        what: `Asked to reflect a graph in the $y$-axis, the minus sign is placed in front of the whole function instead of on the input. That produces the reflection in the $x$-axis, a different graph.`,
        wrong: [`For $f(x) = (x - 2)^2$,`, `The reflection in the $y$-axis is written as $-(x - 2)^2$. Its vertex is still $(2, 0)$, and the parabola now opens downward.`],
        right: [`For $f(x) = (x - 2)^2$,`, `A reflection in the $y$-axis replaces $x$ with $-x$: $f(-x) = (-x - 2)^2 = (x + 2)^2$. The vertex moves to $(-2, 0)$, and the parabola still opens upward.`],
        why: `Both reflections use a single minus sign, and "reflect" suggests turning the graph over, which is what $-f(x)$ does.`,
        check: `A reflection in the $y$-axis keeps the $y$-intercept, since $f(-0) = f(0)$. Here $f(0) = 4$, and $(0 + 2)^2 = 4$ agrees, while $-(0 - 2)^2 = -4$ does not.` },
      { id: 'raising-only-x-to-the-power', name: `Raising only x to the power`, errorAt: 1,
        what: `When $bx$ is substituted into a power function, the power is applied to $x$ alone and $b$ is left outside. The result is a vertical stretch $b \\cdot f(x)$, not the horizontal compression $f(bx)$.`,
        wrong: [`For $f(x) = x^3$,`, `$f(2x)$ is written as $2x^3$. At $x = 1$ this gives $2$.`],
        right: [`For $f(x) = x^3$,`, `The whole input is cubed: $f(2x) = (2x)^3 = 2^3 x^3 = 8x^3$. At $x = 1$ it gives $8 = f(2)$: the height $f$ reached at $x = 2$ is now reached at $x = 1$, which is the horizontal compression by a factor of $2$.`],
        why: `$2x^3$ looks like "$x^3$ with $2x$ in place of $x$", but a power acts before multiplication, so $2x^3$ means $2 \\cdot x^3$, which is $2f(x)$.`,
        check: `Evaluate at one input. $f(2x)$ at $x = 1$ must equal $f(2)$; here $2 \\cdot 1^3 = 2$, while $f(2) = 8$.` },
      { id: 'reading-the-shift-before-factoring', name: `Reading the shift before factoring`, errorAt: 0,
        what: `In an inside expression like $bx - c$, the number $c$ is read as the horizontal shift. The shift is the $h$ of the factored form $b(x - h)$, so $h = c/b$.`,
        wrong: [`$g(x) = (2x - 6)^2$ is read as "compress by $2$, shift right $6$", and the vertex is placed at $x = 6$. But $g(6) = (12 - 6)^2 = 36$, not $0$.`],
        right: [`$2x - 6 = 2(x - 3)$, so $b = 2$ and $h = 3$. The vertex is at $(3, 0)$, and indeed $g(3) = (6 - 6)^2 = 0$.`],
        why: `In $f(x - h)$ the number next to $x$ is the shift, and the habit carries over when a factor $b$ stands in front of $x$. The factor acts on the shift as well, dividing it by $b$.`,
        check: `The parent's vertex sits where the inside equals $0$. Solve $2x - 6 = 0$ to get $x = 3$.` },
      { id: 'copying-the-vertex-sign-into-the-bracket', name: `Copying the vertex sign into the bracket`, errorAt: 0,
        what: `When an equation is written from a graph, the horizontal coordinate of the vertex is copied into the bracket with its sign unchanged, as if the bracket held $x + h$.`,
        wrong: [`For a downward parabola with vertex $(3, -2)$ and steepness $2$, the equation is written as $y = -2(x + 3)^2 - 2$. Its vertex is $(-3, -2)$, the mirror image of the intended one.`],
        right: [`Vertex form is $a(x - h)^2 + k$, so $h = 3$ goes in as $x - 3$ and $k = -2$ is added at the end: $y = -2(x - 3)^2 - 2$. The point $(4, -4)$ checks: $-2(4 - 3)^2 - 2 = -4$.`],
        why: `$k$ keeps its sign in the formula while $h$ appears with the opposite sign, and the two coordinates are read off the graph in the same way.`,
        check: `Substitute a second visible point, as in Step 6. With the wrong equation, $(4, -4)$ gives $-2(4 + 3)^2 - 2 = -100$, far from $-4$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: '$g(x) = a \\cdot f(b(x - h)) + k$',
    generalLabel: 'The general form',
    sides: [
      { name: 'Vertical', sub: 'changes the outputs, outside $f$', tag: 'follows the sign', tone: 'direct' },
      { name: 'Horizontal', sub: 'changes the inputs, inside $f$', tag: 'counterintuitive', tone: 'reversed' },
    ],
    rows: [
      { op: 'Shift', cells: [
        { formula: '$g(x) = f(x) + k$', effect: 'Shifts the graph vertically by $k$; every point moves the same distance, as [vertical translations](!#3) shows.',
          condition: 'up if $k > 0$, down if $k < 0$' },
        { formula: '$g(x) = f(x - h)$', effect: 'Shifts the graph horizontally by $h$; subtracting inside moves it the positive way, from [horizontal translations](!#4).',
          condition: 'right if $h > 0$, left if $h < 0$' },
      ] },
      { op: 'Stretch / compression', cells: [
        { formula: '$g(x) = a \\cdot f(x)$', effect: 'Scales the $y$-values by the factor $a$ while the $x$-coordinates stay fixed ([vertical stretch and compression](!#7)).',
          condition: 'stretch if $|a| > 1$, compress if $0 < |a| < 1$' },
        { formula: '$g(x) = f(bx)$', effect: 'Scales the $x$-values by the factor $1/b$, so a larger $b$ makes the graph narrower ([horizontal stretch and compression](!#8)).',
          condition: 'compress if $|b| > 1$, stretch if $0 < |b| < 1$' },
      ] },
      { op: 'Reflection', cells: [
        { formula: '$g(x) = -f(x)$', effect: 'Flips the graph across the $x$-axis by negating every output, from [vertical reflections](!#5).',
          condition: 'occurs when $a < 0$' },
        { formula: '$g(x) = f(-x)$', effect: 'Flips the graph across the $y$-axis by negating every input before $f$ acts ([horizontal reflections](!#6)).',
          condition: 'occurs when $b < 0$' },
      ] },
    ],
    note: { label: 'All four together', text: 'The general form combines every row, and [combining transformations](!#9) reads $a$, $b$, $h$ and $k$ off a single equation.' },
  };

  // Procedure rollout 2026-11-14: From a transformed graph to its equation (obj11).
  const fromTransformedGraphSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'A parabola with vertex $(3, -2)$, opening downward',
      rows: [
        { step: 'Identify the parent function from the shape', example: 'parabola: $y = x^2$' },
        { step: 'Locate a key reference point', example: 'vertex at $(3, -2)$' },
        { step: 'Compare it to the parent', stepSub: 'The vertex of $y = x^2$ is at $(0, 0)$', example: 'right $3$, down $2$' },
        { step: 'Determine vertical scaling and reflection', example: 'twice as steep, opening downward: $a = -2$' },
        { step: 'Write the equation', example: '$y = -2(x - 3)^2 - 2$' },
        { check: true, step: 'Verify with another visible point', example: '$(4, -4)$: $-2(4 - 3)^2 - 2 = -4$' },
      ],
    },
  };

  const transformOrderSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$g(x) = 3f(2(x - 1)) + 4$',
      rows: [
        { step: 'Start with the parent function', example: '$f(x)$' },
        { step: 'Scale horizontally by $1/b$', stepSub: 'Horizontal, inside', example: 'Compress by factor $2$: $f(2x)$' },
        { step: 'Shift horizontally by $h$', stepSub: 'Horizontal, inside', example: 'Shift right $1$: $f(2(x - 1))$' },
        { step: 'Scale vertically by $a$', stepSub: 'Vertical, outside', example: 'Stretch by factor $3$: $3f(2(x - 1))$' },
        { step: 'Shift vertically by $k$', stepSub: 'Vertical, outside', example: 'Shift up $4$: $3f(2(x - 1)) + 4$' },
      ],
    },
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    vertexMoves: scenePicture({"expressions":[{"text":"a = 1","slider":{"min":-3,"max":3,"step":0}},{"text":"h = 1","slider":{"min":-4,"max":4,"step":0}},{"text":"k = -1","slider":{"min":-3,"max":3,"step":0}},{"text":"y = x^2","color":"#94a3b8","width":1.5,"dashed":true},{"text":"y = a*(x - h)^2 + k","color":"#2563EB","width":2.5},{"text":"(h, k)","color":"#B45309","width":2.5}],"view":{"cx":0,"cy":1,"ux":0.02,"uy":0.025}}, {"width":560,"height":320}),
  }
   return {
      props:{
        pageFactData,
    gsFigures,
    transformOrderSteps,
    fromTransformedGraphSteps,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj1Table,
         insideOutsideTable,
         obj12Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Function Transformations: Shifts, Reflections & Stretches",
        description: "Learn function transformations including vertical and horizontal shifts, reflections, stretches, and compressions. Master graphing techniques and writing equations from graphs.",
        keywords: keyWords.join(", "),
        url: "/functions/transformations",
         name: "Function Transformations"
      },
       }
    }
   }

const FACT_COMPONENTS = { FunctionGraph }

export default function TransformationsPage({ pageFactData, gsFigures, transformOrderSteps, fromTransformedGraphSteps, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  insideOutsideTable,
  obj12Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A small change to a formula often leaves the shape of its graph alone and only moves it.`,
        content: [
          `Adding $3$ to $x^2$, or replacing $x$ by $x - 3$, gives new functions — but their graphs still look like the familiar parabola.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `y = x² + 3 is the parabola lifted 3 units; y = (x − 3)² is the parabola moved 3 units right.`,
        content: [
          `Track a few points of $y = x^2$ into each new graph. Every point travels the same distance in the same direction.`,
          ciTable('pointsTable'),
        ],
        visual: ciSvg('shifts'),
      },
      {
        id: 'forcing',
        lead: `Those moves are forced by the formulas, not chosen.`,
        content: [
          `For $x^2 + 3$, each output is the old output plus $3$, so every point rises by $3$. For $(x - 3)^2$, the new function at $x$ does what the old one did at $x - 3$, so each old value turns up $3$ units further right. A change outside the function acts on outputs; a change inside acts on inputs.`,
          `These transformations arise from modifying the function's equation.`,
          <FactWidget key="fact-outside-vertical-inside-horizontal" id="outside-vertical-inside-horizontal" data={pageFactData} components={FACT_COMPONENTS} layout="expanded" />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [transformation](!/functions/definitions#transformation) of a function is a change to its formula that moves, flips, stretches or compresses its graph while keeping the basic shape recognisable.`,
        formula: [
          `The general transformed function takes the form:`,
          `@academic[formula_callout:General Transformation
$$g(x) = a \\cdot f(b(x - h)) + k$$
/functions/formulas#general_transformation]@`,
          `@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
          `Here $a$ controls vertical stretch and reflection, $b$ controls horizontal stretch and reflection, $h$ controls horizontal shift, and $k$ controls vertical shift. Understanding each parameter's effect enables both graphing from equations and writing equations from graphs.`,
        ],
        footer: `So $x^2 + 3$ is the transformation with $k = 3$, and $(x - 3)^2$ the one with $h = 3$.`,
      },
      {
        id: 'kind',
        lead: `Transformations come in four basic kinds, and each one has a parameter.`,
        content: [
          `Transformations alter a function's graph in predictable ways. Four basic types cover most modifications:`,
          `Translation shifts the graph horizontally or vertically without changing its shape or orientation.`,
          `Reflection flips the graph across an axis, reversing its orientation.`,
          `Stretch pulls the graph away from an axis, making it taller or wider.`,
          `Compression pushes the graph toward an axis, making it shorter or narrower.`,
          <div key={'unit-general'} dangerouslySetInnerHTML={{ __html: demoUnits.general }} />,
          `Every transformation on this page is one of these four parameters at work.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Inside changes run against intuition: (x − 3)² moves right, not left.`,
        content: `The minus sign in $x - 3$ points the opposite way to the move, because the new graph needs a larger $x$ to reach the same value. The same reversal affects horizontal stretches and the order in which several transformations are applied. The section on [horizontal translations](!/functions/transformations#4) works through it.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation and then each transformation in turn — translations, reflections, stretches and compressions — before combining them.`,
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
          <DiagramFrame
            key={'feature-matrix-transformations-parent-functions-matrix'}
            id="transformations-parent-functions-matrix"
            title="Parent Functions"
            source="/functions/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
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
            sheet={functionsNotationSheet}
            current={'/functions/transformations'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-vertShift'} dangerouslySetInnerHTML={{ __html: demoUnits.vertShift }} />,
          `The vertical shift is the one transformation that leaves the x-coordinates of every feature alone.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-horizShift'} dangerouslySetInnerHTML={{ __html: demoUnits.horizShift }} />,
          `The sign reversal is the single most common source of error on this page.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-vertRefl'} dangerouslySetInnerHTML={{ __html: demoUnits.vertRefl }} />,
          `Reflection is the special case a = &#8722;1 of the vertical stretch.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-horizRefl'} dangerouslySetInnerHTML={{ __html: demoUnits.horizRefl }} />,
          `Reflection is the special case b = &#8722;1 of the horizontal stretch.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-vertStretch'} dangerouslySetInnerHTML={{ __html: demoUnits.vertStretch }} />,
          `Vertical stretches change the range; the domain is untouched.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-transformations-horizontal-stretch-compression-matrix'}
            id="transformations-horizontal-stretch-compression-matrix"
            title="Horizontal Stretch and Compression"
            source="/functions/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_insideOutsideTable} />
          </DiagramFrame>,
                  <div key={'unit-horizStretch'} dangerouslySetInnerHTML={{ __html: demoUnits.horizStretch }} />,
          `Horizontal stretches change the domain; the range is untouched.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-combined'} dangerouslySetInnerHTML={{ __html: demoUnits.combined }} />,
          `Tracking the vertex is the quickest way to check a combined transformation.`,
          <DiagramFrame
            key={'four-sides-general-transformation-four-parameters'}
            id="general-transformation-four-parameters"
            title="Combining Transformations"
            source="/functions/transformations"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_generalTransformation} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `@academic[punchline:Order matters: in $a \\cdot f(b(x - h)) + k$, each direction is scaled first and shifted second.]@`,
          <DiagramFrame key={'obj10-procedure'} id="transformation-order-steps" title="The order on one function"
            source="/functions/transformations" related={false}
            before={"The inside-out order on the function from this section. Press Next to apply one transformation at a time."}>
            <ProcedureV2 data={transformOrderSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to graph a transformed function](!/functions/methods/graph-transformations) →@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-procedure'}
            id="equation-from-transformed-graph-steps"
            title="From a transformed graph to its equation"
            source="/functions/transformations"
            before={"The six steps on the parabola of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={fromTransformedGraphSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-fromGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.fromGraph }} />,
          `Any visible point other than the vertex can serve as the check.`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-transformations-effect-domain-range-matrix'}
            id="transformations-effect-domain-range-matrix"
            title="Effect on Domain and Range"
            source="/functions/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          `@academic[punchline:Horizontal changes reshape only the domain and vertical changes only the range; neither reaches the other.]@`,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <GraphSliders key={'gs-vertexMoves'} picture={gsFigures.vertexMoves} caption={"Move $a$, $h$ and $k$ in $y = a(x - h)^2 + k$. The vertex of $y = x^2$ (dashed) goes from $(0, 0)$ to $(h, k)$, and a negative $a$ turns the lowest point into the highest."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "Three sliders, and every key feature follows them. Once you know where the vertex went, you know where the whole parabola went.", /* gs-remark: the closing words after the small graph */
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
            id="transformation-pitfalls"
            title="Common pitfalls with transformations"
            source="/functions/transformations"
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
            key={'formula-summary'}
            id="function-transformation-formula-summary"
            title="The six basic transformations"
            source="/functions/transformations"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.obj14.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="paired" />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Transformations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/transformations" />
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