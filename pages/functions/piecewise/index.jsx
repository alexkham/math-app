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
//     'piecewise functions',
//     'piecewise defined function',
//     'graphing piecewise functions',
//     'evaluating piecewise functions',
//     'piecewise notation',
//     'step functions',
//     'absolute value piecewise',
//     'piecewise domain',
//     'piecewise continuity',
//     'piecewise function examples',
//     'writing piecewise functions',
//     'piecewise function range',
//     'floor function',
//     'piecewise real world applications'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj7 — comparison: continuity test on a continuous case vs a discontinuous case
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Function and boundary</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Left limit (x → c⁻)</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Right limit (x → c⁺)</th>
//       <th style="${tableHeaders.comparison} text-align: center;">f(c)</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Continuous at c?</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x² (x ≤ 2), 4x − 4 (x &gt; 2); at c = 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">x + 1 (x &lt; 3), 2x − 3 (x ≥ 3); at c = 3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — comparison: floor vs ceiling
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Function</th>
//       <th style="${tableHeaders.comparison}">Definition</th>
//       <th style="${tableHeaders.comparison}">Segment shape</th>
//       <th style="${tableHeaders.comparison}">Examples</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Floor ⌊x⌋</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">greatest integer ≤ x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal segment on [n, n+1) at height n — closed left, open right</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⌊2.7⌋ = 2, ⌊−1.3⌋ = −2, ⌊5⌋ = 5</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Ceiling ⌈x⌉</td>
//       <td style="padding: 12px 15px; color: #34495e;">least integer ≥ x</td>
//       <td style="padding: 12px 15px; color: #34495e;">horizontal segment on (n−1, n] at height n — open left, closed right</td>
//       <td style="padding: 12px 15px; color: #34495e;">⌈2.7⌉ = 3, ⌈−1.3⌉ = −1, ⌈5⌉ = 5</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — aggregation: real-world piecewise applications
//   const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Situation</th>
//       <th style="${tableHeaders.aggregation}">Threshold(s)</th>
//       <th style="${tableHeaders.aggregation}">Piecewise structure</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Tax brackets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">income levels (e.g., $10,000, $40,000)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tax rate increases at each bracket boundary; pieces are continuous (rates align at thresholds)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shipping costs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">weight bands (under 1 lb, 1–5 lb, over 5 lb)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flat fee for first band, then per-unit surcharge added above</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Utility rates</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">usage tier (e.g., 500 kWh)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one rate up to the tier, a higher rate beyond</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Parking fees</td>
//       <td style="padding: 12px 15px; color: #34495e;">time periods (first hour, next two, beyond)</td>
//       <td style="padding: 12px 15px; color: #34495e;">different rate per time period; often a free or fixed first piece</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj12 — aggregation: six common mistakes
//   const obj12Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Mistake</th>
//       <th style="${tableHeaders.aggregation}">What goes wrong</th>
//       <th style="${tableHeaders.aggregation}">How to avoid it</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Using the wrong piece at a boundary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">wrong output at boundary inputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check inequality symbols — the piece with ≤ or ≥ owns the boundary</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overlapping conditions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function is ambiguous where conditions overlap</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pair ≤ with &gt;, or &lt; with ≥, so each boundary lives in exactly one piece</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gaps in conditions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function undefined on some intervals</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify conditions cover the entire intended domain</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming continuity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">misreading behavior at boundaries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always check that adjacent pieces produce the same value at the boundary</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting endpoint markers</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph is incomplete or misleading</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solid dot for included endpoint, open dot for excluded — for every piece transition</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Evaluating all pieces at one input</td>
//       <td style="padding: 12px 15px; color: #34495e;">wrong answer or confusion about which output applies</td>
//       <td style="padding: 12px 15px; color: #34495e;">only the piece whose condition the input satisfies should be used</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj13 — summary capstone: workflow for working with a piecewise function
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Task</th>
//       <th style="${tableHeaders.summary}">What to do</th>
//       <th style="${tableHeaders.summary}">Watch out for</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Evaluate at a specific input</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify which condition the input satisfies; apply that formula only</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">boundary points — the inequality symbols decide which piece owns the boundary</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph the function</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph each piece on its interval and combine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use solid dots for included endpoints, open dots for excluded</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">take the union of the intervals stated by the conditions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also check each formula&apos;s natural restrictions (denominators, square roots, logs)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find the range</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find the outputs of each piece on its interval, then take the union</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gaps in the range can appear if no piece covers some y-values</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Check continuity at a boundary c</td>
//       <td style="padding: 12px 15px; color: #34495e;">compute left limit, right limit, and f(c)</td>
//       <td style="padding: 12px 15px; color: #34495e;">all three must agree — any mismatch is a discontinuity</td>
//     </tr>
//   </tbody>
// </table>
// `


//   const sectionsContent = {

//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core
 
// • [Piecewise Function](!/functions/definitions#piecewise_function) — multiple formulas, each governing a different part of the domain
// • [Domain](!/functions/definitions#domain) — the union of all intervals covered by the pieces
// • [Range](!/functions/definitions#range) — the union of each piece's outputs on its interval
 
// ## Related Types
 
// • [Absolute Value Function](!/functions/definitions#absolute_value_function) — the most familiar piecewise function, with two linear pieces meeting at a vertex
// • [Constant Function](!/functions/definitions#constant_function) — each piece of a step function is constant
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is a Piecewise Function`,
//     content: `A piecewise function is defined by multiple formulas, each applying to a different part of the [domain](!/functions/domain). Rather than one rule governing all inputs, separate rules govern separate intervals.

// The function remains a function — each input still produces exactly one output. But which formula produces that output depends on where the input falls.

// A simple example:

// $$f(x) = \\begin{cases} x + 1 & \\text{if } x < 0 \\\\ x^2 & \\text{if } x \\geq 0 \\end{cases}$$

// For negative inputs, use $x + 1$. For non-negative inputs, use $x^2$. At $x = -3$, the output is $-3 + 1 = -2$. At $x = 2$, the output is $2^2 = 4$. At $x = 0$, the boundary, the condition $x \\geq 0$ applies, giving $0^2 = 0$.

// Each piece can be any type of function — linear, quadratic, constant, radical, or otherwise. The pieces join together at boundary points, sometimes connecting smoothly, sometimes jumping abruptly.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Piecewise Notation`,
//     lead: `One function, several formulas — held together by a single brace, split apart by a boundary handshake, and drawn with a two-dot code. The grammar rules (each input matches exactly one row) are what make the stack a function at all.`,
//     inherited: `$f(x)$ and evaluation come from [function notation](!/functions/basics#5); the inequality signs and chains in the conditions from [inequality notation](!/algebra/inequalities/linear#notation); the intervals they encode from [domain notation](!/functions/domain#2).`,
//     entries: [
//       {
//         id: 'cases-brace',
//         tex: `$\\begin{cases} 2x & x < 0 \\\\ 5 & x \\geq 0 \\end{cases}$`,
//         read: `f defined by cases`,
//         means: `The single left brace stacks formula–condition rows and means "use the row whose condition holds". No right brace ever closes it — the layout itself, produced by the @[cases]@ environment in [LaTeX](!/latex), is the notation.`,
//         cases: `Rows read "formula, if condition" — two rows or ten, the grammar is identical; the conditions must be mutually exclusive and cover the whole domain, or the stack stops defining a function.`,
//         confusedWith: `Set braces. The same glyph collects members in $\\{2, 5, 7\\}$ — there a brace pair encloses a [finite set](!/functions/range#2); here one unpaired brace selects a row. Twins in shape, strangers in meaning.`,
//       },
//       {
//         id: 'boundary-handshake',
//         tex: `$x < 1$ · $x \\geq 1$`,
//         read: `x below one; x at least one`,
//         means: `The boundary handshake: adjacent conditions split each cut point so it belongs to exactly one row — strict on one side, or-equal on the other. Which row owns the boundary is a decision the inequality symbols record.`,
//         cases: `Compound conditions chain — $1 \\leq x < 4$, the [chained inequality](!/algebra/inequalities/linear#notation) doing interval work inline; at evaluation time the handshake picks the piece, the drill of **Evaluating Piecewise Functions** below.`,
//         confusedWith: `Symmetric inclusion. Writing $x \\leq 1$ and $x \\geq 1$ on adjacent rows double-books the boundary — legal only when both formulas agree there, a silent contradiction when they do not.`,
//       },
//       {
//         id: 'dot-code',
//         tex: `$\\bullet$ · $\\circ$`,
//         read: `solid dot in, open dot out`,
//         means: `The graphical half of the handshake: a solid dot marks an included endpoint, an open circle an excluded one — the number-line code of [domain notation](!/functions/domain#2), promoted to curve endpoints in **Graphing Piecewise Functions** below.`,
//         cases: `At each jump of a discontinuous graph, one solid and one open dot share a vertical line — the picture of exactly-one-row membership; two solid dots stacked vertically draw something that fails to be a function.`,
//         confusedWith: `The composition ring. The open dot on a graph is a hole, not the $\\circ$ of [composition](!/functions/composition#2) — position separates them: one sits on a curve, the other between function names.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj3: {
//     title: `Evaluating Piecewise Functions`,
//     content: `To evaluate a piecewise function at a specific input:

// Step 1: Determine which condition the input satisfies.

// Step 2: Use the corresponding formula to compute the output.

// Only one piece applies to each input. The other formulas are irrelevant for that evaluation.

// Let $f(x) = \\begin{cases} 3x + 2 & \\text{if } x < 1 \\\\ x^2 - 1 & \\text{if } x \\geq 1 \\end{cases}$

// Find $f(-2)$: Since $-2 < 1$, use $3x + 2$. $f(-2) = 3(-2) + 2 = -4$.

// Find $f(1)$: Since $1 \\geq 1$, use $x^2 - 1$. $f(1) = 1 - 1 = 0$.

// Find $f(4)$: Since $4 \\geq 1$, use $x^2 - 1$. $f(4) = 16 - 1 = 15$.

// Boundary points require attention. The condition that includes the boundary (with $\\leq$ or $\\geq$) determines which formula to use. At $x = 1$ above, the condition $x \\geq 1$ applies, not $x < 1$.

// Errors often occur at boundaries when the wrong piece is selected. Always check the inequality symbols carefully.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Graphing Piecewise Functions`,
//     content: `To [graph](!/functions/graphs) a piecewise function, graph each piece on its designated interval, then combine them.

// Step 1: Identify each piece and its interval.

// Step 2: Graph each piece as if it were defined everywhere, but only draw the portion within its interval.

// Step 3: Mark endpoints appropriately — solid dot for included endpoints, open dot for excluded endpoints.

// For $f(x) = \\begin{cases} x + 3 & \\text{if } x < 1 \\\\ 2x - 1 & \\text{if } x \\geq 1 \\end{cases}$:

// The first piece is a line with slope $1$, drawn for $x < 1$. At $x = 1$, this piece gives $1 + 3 = 4$, but $x = 1$ is excluded, so place an open dot at $(1, 4)$.

// The second piece is a line with slope $2$, drawn for $x \\geq 1$. At $x = 1$, this piece gives $2(1) - 1 = 1$, and $x = 1$ is included, so place a solid dot at $(1, 1)$.

// The graph shows two line segments that do not connect — there is a jump at $x = 1$ from height $1$ to (approaching) height $4$.

// The visual reveals discontinuities. Pieces that connect smoothly indicate continuity at that boundary. Pieces that don't connect indicate a jump.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain of Piecewise Functions`,
//     content: `The [domain](!/functions/domain) of a piecewise function is the union of all intervals covered by its pieces.

// If the pieces cover all real numbers without gaps, the domain is $(-\\infty, \\infty)$.

// If the pieces leave gaps, the domain excludes those intervals.

// For $f(x) = \\begin{cases} x^2 & \\text{if } x \\leq -1 \\\\ \\sqrt{x} & \\text{if } x \\geq 0 \\end{cases}$:

// The first piece covers $(-\\infty, -1]$. The second covers $[0, \\infty)$. The interval $(-1, 0)$ is not covered by either piece.

// Domain: $(-\\infty, -1] \\cup [0, \\infty)$.

// Additionally, each piece must be valid on its interval. A piece involving $\\sqrt{x - 3}$ on $[0, 5]$ would require $x \\geq 3$ for the formula to work, potentially reducing the effective domain of that piece to $[3, 5]$.

// The domain is determined by both the stated conditions and the natural restrictions of each formula. Both must be satisfied.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Range of Piecewise Functions`,
//     content: `The [range](!/functions/range) of a piecewise function is the union of the ranges of all pieces, restricted to their respective intervals.

// Each piece contributes outputs from its portion of the domain. The combined range collects all these outputs.

// For $f(x) = \\begin{cases} 2 & \\text{if } x < 0 \\\\ x + 1 & \\text{if } x \\geq 0 \\end{cases}$:

// The first piece is constant at $2$ for all $x < 0$. It contributes $\\{2\\}$ to the range.

// The second piece is linear starting at $x = 0$. At $x = 0$, output is $1$. As $x \\to \\infty$, output $\\to \\infty$. This piece contributes $[1, \\infty)$ to the range.

// Combined range: $\\{2\\} \\cup [1, \\infty) = [1, \\infty)$ (since $2$ is already in $[1, \\infty)$).

// Finding the range may require analyzing each piece separately — finding minima, maxima, and behavior on each interval — then combining results.

// Discontinuities can create gaps in the range if no piece produces certain values, or they can be invisible in the range if different pieces cover those values.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Continuity of Piecewise Functions`,
//     content: `A piecewise function is [continuous](!/functions/properties) at a boundary point if the two pieces meeting there produce the same value. The graph connects without a jump.

// For continuity at $x = c$ where two pieces meet:

// $$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$$

// The left piece's limit, the right piece's limit, and the actual value at $c$ must all agree.

// For $f(x) = \\begin{cases} x^2 & \\text{if } x \\leq 2 \\\\ 4x - 4 & \\text{if } x > 2 \\end{cases}$:

// At $x = 2$: Left piece gives $2^2 = 4$. Right piece as $x \\to 2^+$ gives $4(2) - 4 = 4$. Both equal $4$.

// The function is continuous at $x = 2$. The pieces connect.

// For $g(x) = \\begin{cases} x + 1 & \\text{if } x < 3 \\\\ 2x - 3 & \\text{if } x \\geq 3 \\end{cases}$:

// At $x = 3$: Left piece as $x \\to 3^-$ gives $3 + 1 = 4$. Right piece gives $2(3) - 3 = 3$.

// The limits differ ($4 \\neq 3$), so the function is discontinuous at $x = 3$. There is a jump.

// The table below collects both cases — the continuous example and the discontinuous example — with the three values that must agree for continuity and the verdict at each boundary.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Absolute Value as Piecewise`,
//     content: `The absolute value function is the most familiar piecewise function:

// $$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

// For non-negative inputs, the output equals the input. For negative inputs, the output equals the negation of the input (making it positive).

// The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at $(0, 0)$ and connect continuously — both pieces give $0$ at $x = 0$.

// Transformed absolute value functions shift the V:

// $$f(x) = |x - 3| + 2 = \\begin{cases} (x - 3) + 2 & \\text{if } x \\geq 3 \\\\ -(x - 3) + 2 & \\text{if } x < 3 \\end{cases} = \\begin{cases} x - 1 & \\text{if } x \\geq 3 \\\\ -x + 5 & \\text{if } x < 3 \\end{cases}$$

// The vertex moves to $(3, 2)$.

// Equations involving absolute values often require piecewise analysis. Solving $|x - 2| = 5$ means considering both pieces: $x - 2 = 5$ (giving $x = 7$) and $-(x - 2) = 5$ (giving $x = -3$).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Step Functions`,
//     content: `Step functions are piecewise functions where each piece is constant. The graph consists of horizontal segments with jumps between them — like a staircase.

// The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

// $$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -1.3 \\rfloor = -2, \\quad \\lfloor 5 \\rfloor = 5$$

// The graph has horizontal segments at each integer height, jumping up at each integer input. The segment at height $n$ covers $[n, n+1)$ — closed on the left, open on the right.

// The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

// $$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -1.3 \\rceil = -1, \\quad \\lceil 5 \\rceil = 5$$

// The segments cover $(n-1, n]$ — open on the left, closed on the right.

// Both functions have jump discontinuities at every integer. The [domain](!/functions/domain) is all real numbers; the [range](!/functions/range) is all integers $\\mathbb{Z}$.

// Step functions model situations with discrete jumps: postage rates by weight, tax brackets, rounding rules. The table below pairs the floor and ceiling functions side by side to highlight the small but important differences between them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Real-World Applications`,
//     content: `Piecewise functions naturally model situations where rules change at thresholds.

// Tax brackets: Income tax rates increase at certain income levels. Income below $\\$10{,}000$ might be taxed at $10\\%$, income from $\\$10{,}000$ to $\\$40{,}000$ at $20\\%$, and income above $\\$40{,}000$ at $30\\%$.

// $$T(x) = \\begin{cases} 0.10x & \\text{if } x \\leq 10000 \\\\ 1000 + 0.20(x - 10000) & \\text{if } 10000 < x \\leq 40000 \\\\ 7000 + 0.30(x - 40000) & \\text{if } x > 40000 \\end{cases}$$

// Shipping costs: Packages under $1$ pound cost $\\$5$. Packages from $1$ to $5$ pounds cost $\\$5$ plus $\\$2$ per additional pound. Packages over $5$ pounds cost $\\$13$ plus $\\$1.50$ per additional pound.

// Utility rates: Electricity might cost one rate for the first $500$ kWh and a higher rate beyond that threshold.

// Parking fees: First hour free, next two hours at one rate, additional hours at another rate.

// In each case, the rule changes at specific boundaries, and the piecewise function captures this structure mathematically. The table below collects four common application patterns with their threshold structure.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Writing Piecewise Functions`,
//     content: `Constructing a piecewise function from a description or [graph](!/functions/graphs) requires identifying the pieces and their intervals.

// From a graph:

// Step 1: Identify distinct segments or curves.

// Step 2: Determine the formula for each segment (line, parabola, constant, etc.).

// Step 3: Identify the interval each segment covers, noting open or closed endpoints.

// Step 4: Write the piecewise notation with each formula and its condition.

// From a verbal description:

// Step 1: Identify the thresholds where rules change.

// Step 2: Write the formula for each region between thresholds.

// Step 3: Specify conditions using inequalities.

// Example: "A plumber charges $\\$50$ for the first hour and $\\$30$ for each additional hour."

// Let $C(t)$ be the cost for $t$ hours of work ($t > 0$):

// $$C(t) = \\begin{cases} 50 & \\text{if } 0 < t \\leq 1 \\\\ 50 + 30(t - 1) & \\text{if } t > 1 \\end{cases}$$

// Simplifying the second piece: $50 + 30t - 30 = 30t + 20$.

// $$C(t) = \\begin{cases} 50 & \\text{if } 0 < t \\leq 1 \\\\ 30t + 20 & \\text{if } t > 1 \\end{cases}$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Common Mistakes`,
//     content: `Several errors recur when working with piecewise functions.

// Using the wrong piece at a boundary: At $x = 3$ with conditions $x < 3$ and $x \\geq 3$, the second piece applies, not the first. The inequality symbols determine which piece owns the boundary.

// Overlapping conditions: Writing $x \\leq 2$ and $x \\geq 2$ creates overlap at $x = 2$. Both pieces claim this input, making the function ambiguous. Use $x < 2$ and $x \\geq 2$, or $x \\leq 2$ and $x > 2$.

// Gaps in conditions: Writing $x < 1$ and $x > 3$ leaves $[1, 3]$ undefined. Unless this gap is intentional (limiting the domain), conditions should cover all intended inputs.

// Assuming continuity: Not all piecewise functions are continuous. Checking whether pieces connect at boundaries is essential — do not assume they do.

// Forgetting endpoint markers when graphing: Open and closed dots distinguish included from excluded endpoints. Without them, the graph is incomplete and potentially misleading.

// Evaluating all pieces instead of one: Only the piece whose condition the input satisfies should be used. The other formulas do not apply to that input.

// The table below collects each mistake with the specific problem it causes and the rule of thumb that prevents it.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Workflow Summary`,
//     content: `Most of the tasks on this page — evaluating a piecewise function at an input, graphing it, finding its domain or range, checking continuity at a boundary — share the same general principle: handle each piece on its own interval, then combine. The table below collects the five core tasks with the procedure for each and the pitfall to watch for, useful as a checklist when working through a new piecewise function from scratch.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

//  const introContent = {
//   id: "intro",
//   title: "Different Rules for Different Regions",
//   content: `Not every function follows a single formula across its entire domain. Tax rates change at income thresholds. Shipping costs jump at weight limits. A ball's height follows one equation while rising and another while falling. These situations demand functions that switch rules depending on where the input lands.

// A piecewise function divides its [domain](!/functions/domain) into intervals, assigning a different formula to each piece. The function is defined everywhere it needs to be, but no single expression covers all cases. Instead, a collection of expressions — each with its own territory — combines to form one coherent function.`
// }



//   const faqQuestions = {
//     q1: {
//       question: "What is a piecewise function?",
//       answer: "A piecewise function is defined by multiple formulas, each applying to a different part of the domain. Rather than one rule governing all inputs, separate rules govern separate intervals. Each input still produces exactly one output, but which formula is used depends on where the input falls."
//     },
//     q2: {
//       question: "How do you evaluate a piecewise function?",
//       answer: "To evaluate a piecewise function, first determine which condition the input satisfies, then use the corresponding formula to compute the output. Only one piece applies to each input — the other formulas are irrelevant for that evaluation. Pay special attention at boundary points, since the inequality symbols determine which piece owns the boundary."
//     },
//     q3: {
//       question: "How do you graph a piecewise function?",
//       answer: "To graph a piecewise function, graph each piece on its designated interval and combine them. Draw each piece only within its specified interval, then mark endpoints with solid dots for included endpoints and open dots for excluded endpoints. The resulting graph may show connected pieces indicating continuity, or gaps and jumps indicating discontinuities."
//     },
//     q4: {
//       question: "What is the domain of a piecewise function?",
//       answer: "The domain of a piecewise function is the union of all intervals covered by its pieces. If the pieces cover all real numbers without gaps, the domain is all real numbers. If pieces leave gaps, those intervals are excluded from the domain. Each piece must also be valid on its interval, accounting for any natural restrictions such as square roots or denominators."
//     },
//     q5: {
//       question: "How is the absolute value function related to piecewise functions?",
//       answer: "The absolute value function is the most familiar piecewise function, defined as x when x is non-negative and -x when x is negative. Its graph is V-shaped with vertex at the origin, and the pieces connect continuously at x = 0. Transformed absolute value functions shift the vertex, and equations involving absolute values often require piecewise analysis to solve."
//     }
//   }

//   const seoData = {
//     title: "Piecewise Functions - Definition, Graphing & Examples",
//     description: "Learn how to define, evaluate, and graph piecewise functions. Step-by-step examples covering notation, continuity, and real-world applications of piecewise-defined functions.",
//     keywords: keyWords.join(", "),
//     url: "/functions/piecewise",
//     name: "Piecewise Functions"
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
//         "What a piecewise function is and how it differs from a standard function",
//         "Piecewise function notation using brace notation and inequality conditions",
//         "How to evaluate piecewise functions at specific input values",
//         "How to graph piecewise functions with correct endpoint markers",
//         "How to determine the domain and range of piecewise functions",
//         "How to analyze continuity of piecewise functions at boundary points"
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
//           "acceptedAnswer": {
//             "@type": "Answer",
//             "text": faqQuestions.q1.answer
//           }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q2.question,
//           "acceptedAnswer": {
//             "@type": "Answer",
//             "text": faqQuestions.q2.answer
//           }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q3.question,
//           "acceptedAnswer": {
//             "@type": "Answer",
//             "text": faqQuestions.q3.answer
//           }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q4.question,
//           "acceptedAnswer": {
//             "@type": "Answer",
//             "text": faqQuestions.q4.answer
//           }
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q5.question,
//           "acceptedAnswer": {
//             "@type": "Answer",
//             "text": faqQuestions.q5.answer
//           }
//         }
//       ]
//     }
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj7Table,
//          obj9Table,
//          obj10Table,
//          obj12Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Piecewise Functions - Definition, Graphing & Examples",
//         description: "Learn how to define, evaluate, and graph piecewise functions. Step-by-step examples covering notation, continuity, and real-world applications of piecewise-defined functions.",
//         keywords: keyWords.join(", "),
//         url: "/functions/piecewise",
//          name: "Piecewise Functions"
//       },
//        }
//     }
//    }

// export default function PiecewisePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj7Table,
//   obj9Table,
//   obj10Table,
//   obj12Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Piecewise Functions</h1>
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
import functionPiecewiseDiagrams from '@/app/components/functions/piecewise/functionPiecewiseDiagrams'
import renderFunctionPlotV2 from '@/app/utils/illustrations/functions/graphs/functionPlot.v2'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Functions defined by different rules on different parts of the domain. The page covers piecewise notation, evaluating and graphing the pieces, finding the domain and range, checking continuity at the break points, absolute value and step functions as piecewise functions, and writing piecewise rules for real situations.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="72" y2="40" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="10" x2="40" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 11.0 L8.4 11.2 L8.8 11.5 L9.2 11.8 L9.6 12.1 L10.0 12.4 L10.4 12.7 L10.8 13.0 L11.2 13.3 L11.6 13.6 L12.0 13.8 L12.4 14.1 L12.8 14.4 L13.2 14.7 L13.6 15.0 L14.0 15.3 L14.4 15.6 L14.8 15.9 L15.2 16.1 L15.6 16.4 L16.0 16.7 L16.4 17.0 L16.8 17.3 L17.2 17.6 L17.6 17.9 L18.0 18.2 L18.4 18.4 L18.8 18.7 L19.2 19.0 L19.6 19.3 L20.0 19.6 L20.4 19.9 L20.8 20.2 L21.2 20.5 L21.6 20.8 L22.0 21.0 L22.4 21.3 L22.8 21.6 L23.2 21.9 L23.6 22.2 L24.0 22.5 L24.4 22.8 L24.8 23.1 L25.2 23.3 L25.6 23.6 L26.0 23.9 L26.4 24.2 L26.8 24.5 L27.2 24.8 L27.6 25.1 L28.0 25.4 L28.4 25.6 L28.8 25.9 L29.2 26.2 L29.6 26.5 L30.0 26.8 L30.4 27.1 L30.8 27.4 L31.2 27.7 L31.6 28.0 L32.0 28.2 L32.4 28.5 L32.8 28.8 L33.2 29.1 L33.6 29.4 L34.0 29.7 L34.4 30.0 L34.8 30.3 L35.2 30.5 L35.6 30.8 L36.0 31.1 L36.4 31.4 L36.8 31.7 L37.2 32.0 L37.6 32.3 L38.0 32.6 L38.4 32.8 L38.8 33.1 L39.2 33.4 L39.6 33.7 L40.0 34.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M40.0 29.2 L40.3 29.2 L40.6 29.2 L40.9 29.2 L41.2 29.2 L41.5 29.1 L41.8 29.1 L42.1 29.1 L42.3 29.0 L42.6 29.0 L42.9 28.9 L43.2 28.8 L43.5 28.8 L43.8 28.7 L44.1 28.6 L44.4 28.5 L44.7 28.5 L45.0 28.4 L45.3 28.3 L45.6 28.2 L45.9 28.0 L46.2 27.9 L46.5 27.8 L46.7 27.7 L47.0 27.5 L47.3 27.4 L47.6 27.2 L47.9 27.1 L48.2 26.9 L48.5 26.8 L48.8 26.6 L49.1 26.4 L49.4 26.2 L49.7 26.0 L50.0 25.8 L50.3 25.6 L50.6 25.4 L50.9 25.2 L51.1 25.0 L51.4 24.8 L51.7 24.6 L52.0 24.3 L52.3 24.1 L52.6 23.8 L52.9 23.6 L53.2 23.3 L53.5 23.1 L53.8 22.8 L54.1 22.5 L54.4 22.2 L54.7 21.9 L55.0 21.6 L55.3 21.3 L55.5 21.0 L55.8 20.7 L56.1 20.4 L56.4 20.1 L56.7 19.8 L57.0 19.4 L57.3 19.1 L57.6 18.7 L57.9 18.4 L58.2 18.0 L58.5 17.7 L58.8 17.3 L59.1 16.9 L59.4 16.6 L59.7 16.2 L59.9 15.8 L60.2 15.4 L60.5 15.0 L60.8 14.6 L61.1 14.1 L61.4 13.7 L61.7 13.3 L62.0 12.9 L62.3 12.4 L62.6 12.0 L62.9 11.5 L63.2 11.1 L63.5 10.6" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="34.0" r="2.2" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><circle cx="40" cy="29.200000000000003" r="2.2" fill="#854F0B"/><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">different rules per piece</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Continuity of Piecewise Functions"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function and boundary","features":[{"id":"c1","name":"Left limit (x → c⁻)","type":"text"},{"id":"c2","name":"Right limit (x → c⁺)","type":"text"},{"id":"c3","name":"f(c)","type":"text"},{"id":"c4","name":"Continuous at c?","type":"verdict"}],"items":[{"id":"r1","name":"x² (x ≤ 2), 4x − 4 (x > 2); at c = 2","values":{"c1":"4","c2":"4","c3":"4","c4":"yes"}},{"id":"r2","name":"x + 1 (x < 3), 2x − 3 (x ≥ 3); at c = 3","values":{"c1":"4","c2":"3","c3":"3","c4":"no"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Workflow Summary"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Task","features":[{"id":"c1","name":"What to do","type":"text"},{"id":"c2","name":"Watch out for","type":"text"}],"items":[{"id":"r1","name":"Evaluate at a specific input","values":{"c1":"identify which condition the input satisfies; apply that formula only","c2":"boundary points — the inequality symbols decide which piece owns the boundary"}},{"id":"r2","name":"Graph the function","values":{"c1":"graph each piece on its interval and combine","c2":"use solid dots for included endpoints, open dots for excluded"}},{"id":"r3","name":"Find the domain","values":{"c1":"take the union of the intervals stated by the conditions","c2":"also check each formula's natural restrictions (denominators, square roots, logs)"}},{"id":"r4","name":"Find the range","values":{"c1":"find the outputs of each piece on its interval, then take the union","c2":"gaps in the range can appear if no piece covers some y-values"}},{"id":"r5","name":"Check continuity at a boundary c","values":{"c1":"compute left limit, right limit, and f(c)","c2":"all three must agree — any mismatch is a discontinuity"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"What goes wrong","type":"text"},{"id":"c2","name":"How to avoid it","type":"text"}],"items":[{"id":"r1","name":"Using the wrong piece at a boundary","values":{"c1":"wrong output at boundary inputs","c2":"check inequality symbols — the piece with ≤ or ≥ owns the boundary"}},{"id":"r2","name":"Overlapping conditions","values":{"c1":"function is ambiguous where conditions overlap","c2":"pair ≤ with >, or < with ≥, so each boundary lives in exactly one piece"}},{"id":"r3","name":"Gaps in conditions","values":{"c1":"function undefined on some intervals","c2":"verify conditions cover the entire intended domain"}},{"id":"r4","name":"Assuming continuity","values":{"c1":"misreading behavior at boundaries","c2":"always check that adjacent pieces produce the same value at the boundary"}},{"id":"r5","name":"Forgetting endpoint markers","values":{"c1":"graph is incomplete or misleading","c2":"solid dot for included endpoint, open dot for excluded — for every piece transition"}},{"id":"r6","name":"Evaluating all pieces at one input","values":{"c1":"wrong answer or confusion about which output applies","c2":"only the piece whose condition the input satisfies should be used"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Real-World Applications"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Situation","features":[{"id":"c1","name":"Threshold(s)","type":"text"},{"id":"c2","name":"Piecewise structure","type":"text"}],"items":[{"id":"r1","name":"Tax brackets","values":{"c1":"income levels (e.g., $10,000, $40,000)","c2":"tax rate increases at each bracket boundary; pieces are continuous (rates align at thresholds)"}},{"id":"r2","name":"Shipping costs","values":{"c1":"weight bands (under 1 lb, 1–5 lb, over 5 lb)","c2":"flat fee for first band, then per-unit surcharge added above"}},{"id":"r3","name":"Utility rates","values":{"c1":"usage tier (e.g., 500 kWh)","c2":"one rate up to the tier, a higher rate beyond"}},{"id":"r4","name":"Parking fees","values":{"c1":"time periods (first hour, next two, beyond)","c2":"different rate per time period; often a free or fixed first piece"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Step Functions"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Segment shape","type":"text"},{"id":"c3","name":"Examples","type":"text"}],"items":[{"id":"r1","name":"Floor ⌊x⌋","values":{"c1":"greatest integer ≤ x","c2":"horizontal segment on [n, n+1) at height n — closed left, open right","c3":"⌊2.7⌋ = 2, ⌊−1.3⌋ = −2, ⌊5⌋ = 5"}},{"id":"r2","name":"Ceiling ⌈x⌉","values":{"c1":"least integer ≥ x","c2":"horizontal segment on (n−1, n] at height n — open left, closed right","c3":"⌈2.7⌉ = 3, ⌈−1.3⌉ = −1, ⌈5⌉ = 5"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Evaluate and graph a piecewise function", href: "/functions/methods/piecewise-functions", desc: "Let the input pick the piece, find both values at each boundary, and draw each piece only on its interval.", level: "composite", here: "#4" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Identify the family of a function", href: "/functions/methods/identify-function-family", desc: "A decision tree from what you see in the formula to the family and the method that handles it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

export async function getStaticProps(){

  const keyWords=[
    'piecewise functions',
    'piecewise defined function',
    'graphing piecewise functions',
    'evaluating piecewise functions',
    'piecewise notation',
    'step functions',
    'absolute value piecewise',
    'piecewise domain',
    'piecewise continuity',
    'piecewise function examples',
    'writing piecewise functions',
    'piecewise function range',
    'floor function',
    'piecewise real world applications'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj7 — comparison: continuity test on a continuous case vs a discontinuous case
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Function and boundary</th>
      <th style="${tableHeaders.comparison} text-align: center;">Left limit (x → c⁻)</th>
      <th style="${tableHeaders.comparison} text-align: center;">Right limit (x → c⁺)</th>
      <th style="${tableHeaders.comparison} text-align: center;">f(c)</th>
      <th style="${tableHeaders.comparison} text-align: center;">Continuous at c?</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x² (x ≤ 2), 4x − 4 (x &gt; 2); at c = 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">x + 1 (x &lt; 3), 2x − 3 (x ≥ 3); at c = 3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — comparison: floor vs ceiling
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Function</th>
      <th style="${tableHeaders.comparison}">Definition</th>
      <th style="${tableHeaders.comparison}">Segment shape</th>
      <th style="${tableHeaders.comparison}">Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Floor ⌊x⌋</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">greatest integer ≤ x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal segment on [n, n+1) at height n — closed left, open right</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⌊2.7⌋ = 2, ⌊−1.3⌋ = −2, ⌊5⌋ = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Ceiling ⌈x⌉</td>
      <td style="padding: 12px 15px; color: #34495e;">least integer ≥ x</td>
      <td style="padding: 12px 15px; color: #34495e;">horizontal segment on (n−1, n] at height n — open left, closed right</td>
      <td style="padding: 12px 15px; color: #34495e;">⌈2.7⌉ = 3, ⌈−1.3⌉ = −1, ⌈5⌉ = 5</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — aggregation: real-world piecewise applications
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Situation</th>
      <th style="${tableHeaders.aggregation}">Threshold(s)</th>
      <th style="${tableHeaders.aggregation}">Piecewise structure</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Tax brackets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">income levels (e.g., $10,000, $40,000)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tax rate increases at each bracket boundary; pieces are continuous (rates align at thresholds)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shipping costs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">weight bands (under 1 lb, 1–5 lb, over 5 lb)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flat fee for first band, then per-unit surcharge added above</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Utility rates</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">usage tier (e.g., 500 kWh)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one rate up to the tier, a higher rate beyond</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Parking fees</td>
      <td style="padding: 12px 15px; color: #34495e;">time periods (first hour, next two, beyond)</td>
      <td style="padding: 12px 15px; color: #34495e;">different rate per time period; often a free or fixed first piece</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: six common mistakes
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">What goes wrong</th>
      <th style="${tableHeaders.aggregation}">How to avoid it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Using the wrong piece at a boundary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">wrong output at boundary inputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check inequality symbols — the piece with ≤ or ≥ owns the boundary</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overlapping conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function is ambiguous where conditions overlap</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">pair ≤ with &gt;, or &lt; with ≥, so each boundary lives in exactly one piece</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gaps in conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function undefined on some intervals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify conditions cover the entire intended domain</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming continuity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">misreading behavior at boundaries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always check that adjacent pieces produce the same value at the boundary</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting endpoint markers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph is incomplete or misleading</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solid dot for included endpoint, open dot for excluded — for every piece transition</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Evaluating all pieces at one input</td>
      <td style="padding: 12px 15px; color: #34495e;">wrong answer or confusion about which output applies</td>
      <td style="padding: 12px 15px; color: #34495e;">only the piece whose condition the input satisfies should be used</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary capstone: workflow for working with a piecewise function
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Task</th>
      <th style="${tableHeaders.summary}">What to do</th>
      <th style="${tableHeaders.summary}">Watch out for</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Evaluate at a specific input</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify which condition the input satisfies; apply that formula only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">boundary points — the inequality symbols decide which piece owns the boundary</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph the function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph each piece on its interval and combine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use solid dots for included endpoints, open dots for excluded</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">take the union of the intervals stated by the conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also check each formula&apos;s natural restrictions (denominators, square roots, logs)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find the range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find the outputs of each piece on its interval, then take the union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gaps in the range can appear if no piece covers some y-values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Check continuity at a boundary c</td>
      <td style="padding: 12px 15px; color: #34495e;">compute left limit, right limit, and f(c)</td>
      <td style="padding: 12px 15px; color: #34495e;">all three must agree — any mismatch is a discontinuity</td>
    </tr>
  </tbody>
</table>
`


  // Concept introduction (section 1, "What is a Piecewise Function") —
  // template C, failure first. Running instance: the section's own rule, x + 1
  // for x < 0 and x² for x ≥ 0. Old obj1 text is kept in sectionsContent.obj1,
  // unused; its formula box, five passages and the twoRules demo frame with
  // its line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciTryTable = ciTableOpen(['x', 'the rule gives', 'try x + 1', 'try x²']) +
    ciRow(['−3', '−2', '−2 ✓', '9 ✗']) +
    ciRow(['−1', '0', '0 ✓', '1 ✗'], { shade: true }) +
    ciRow(['0', '0', '1 ✗', '0 ✓']) +
    ciRow(['2', '4', '3 ✗', '4 ✓'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent = {

    obj0 : {
  title: `Key Terms`,
  content: `
## Core
 
• [Piecewise Function](!/functions/definitions#piecewise_function) — multiple formulas, each governing a different part of the domain
• [Domain](!/functions/definitions#domain) — the union of all intervals covered by the pieces
• [Range](!/functions/definitions#range) — the union of each piece's outputs on its interval
 
## Related Types
 
• [Absolute Value Function](!/functions/definitions#absolute_value_function) — the most familiar piecewise function, with two linear pieces meeting at a vertex
• [Constant Function](!/functions/definitions#constant_function) — each piece of a step function is constant
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is a Piecewise Function`,
    content: `A piecewise function is defined by multiple formulas, each applying to a different part of the [domain](!/functions/domain). Rather than one rule governing all inputs, separate rules govern separate intervals.

The function remains a function — each input still produces exactly one output. But which formula produces that output depends on where the input falls.

A simple example:

@academic[formula_callout:What is a Piecewise Function
$$f(x) = \\begin{cases} x + 1 & \\text{if } x < 0 \\\\ x^2 & \\text{if } x \\geq 0 \\end{cases}$$]@

For negative inputs, use $x + 1$. For non-negative inputs, use $x^2$. At $x = -3$, the output is $-3 + 1 = -2$. At $x = 2$, the output is $2^2 = 4$. At $x = 0$, the boundary, the condition $x \\geq 0$ applies, giving $0^2 = 0$.

Each piece can be any type of function — linear, quadratic, constant, radical, or otherwise. The pieces join together at boundary points, sometimes connecting smoothly, sometimes jumping abruptly.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Piecewise Notation`,
    lead: `One function, several formulas — held together by a single brace, split apart by a boundary handshake, and drawn with a two-dot code. The grammar rules (each input matches exactly one row) are what make the stack a function at all.`,
    inherited: `$f(x)$ and evaluation come from [function notation](!/functions/basics#5); the inequality signs and chains in the conditions from [inequality notation](!/algebra/inequalities/linear#notation); the intervals they encode from [domain notation](!/functions/domain#2).`,
    entries: [
      {
        id: 'cases-brace',
        tex: `$\\begin{cases} 2x & x < 0 \\\\ 5 & x \\geq 0 \\end{cases}$`,
        read: `f defined by cases`,
        means: `The single left brace stacks formula–condition rows and means "use the row whose condition holds". No right brace ever closes it — the layout itself, produced by the @[cases]@ environment in [LaTeX](!/latex), is the notation.`,
        cases: `Rows read "formula, if condition" — two rows or ten, the grammar is identical; the conditions must be mutually exclusive and cover the whole domain, or the stack stops defining a function.`,
        confusedWith: `Set braces. The same glyph collects members in $\\{2, 5, 7\\}$ — there a brace pair encloses a [finite set](!/functions/range#2); here one unpaired brace selects a row. Twins in shape, strangers in meaning.`,
      },
      {
        id: 'boundary-handshake',
        tex: `$x < 1$ · $x \\geq 1$`,
        read: `x below one; x at least one`,
        means: `The boundary handshake: adjacent conditions split each cut point so it belongs to exactly one row — strict on one side, or-equal on the other. Which row owns the boundary is a decision the inequality symbols record.`,
        cases: `Compound conditions chain — $1 \\leq x < 4$, the [chained inequality](!/algebra/inequalities/linear#notation) doing interval work inline; at evaluation time the handshake picks the piece, the drill of **Evaluating Piecewise Functions** below.`,
        confusedWith: `Symmetric inclusion. Writing $x \\leq 1$ and $x \\geq 1$ on adjacent rows double-books the boundary — legal only when both formulas agree there, a silent contradiction when they do not.`,
      },
      {
        id: 'dot-code',
        tex: `$\\bullet$ · $\\circ$`,
        read: `solid dot in, open dot out`,
        means: `The graphical half of the handshake: a solid dot marks an included endpoint, an open circle an excluded one — the number-line code of [domain notation](!/functions/domain#2), promoted to curve endpoints in **Graphing Piecewise Functions** below.`,
        cases: `At each jump of a discontinuous graph, one solid and one open dot share a vertical line — the picture of exactly-one-row membership; two solid dots stacked vertically draw something that fails to be a function.`,
        confusedWith: `The composition ring. The open dot on a graph is a hole, not the $\\circ$ of [composition](!/functions/composition#2) — position separates them: one sits on a curve, the other between function names.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj3: {
    title: `Evaluating Piecewise Functions`,
    content: `To evaluate a piecewise function at a specific input:

Step 1: Determine which condition the input satisfies.

Step 2: Use the corresponding formula to compute the output.

Only one piece applies to each input. The other formulas are irrelevant for that evaluation.

@academic[example:Example
Let $f(x) = \\begin{cases} 3x + 2 & \\text{if } x < 1 \\\\ x^2 - 1 & \\text{if } x \\geq 1 \\end{cases}$

Find $f(-2)$: Since $-2 < 1$, use $3x + 2$. $f(-2) = 3(-2) + 2 = -4$.

Find $f(1)$: Since $1 \\geq 1$, use $x^2 - 1$. $f(1) = 1 - 1 = 0$.

Find $f(4)$: Since $4 \\geq 1$, use $x^2 - 1$. $f(4) = 16 - 1 = 15$.]@

Boundary points require attention. The condition that includes the boundary (with $\\leq$ or $\\geq$) determines which formula to use. At $x = 1$ above, the condition $x \\geq 1$ applies, not $x < 1$.

Errors often occur at boundaries when the wrong piece is selected. Always check the inequality symbols carefully.

@academic[punchline:Evaluating a piecewise function is a lookup first and a calculation second: the input picks the formula.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Graphing Piecewise Functions`,
    content: `To [graph](!/functions/graphs) a piecewise function, graph each piece on its designated interval, then combine them.

Step 1: Identify each piece and its interval.

Step 2: Graph each piece as if it were defined everywhere, but only draw the portion within its interval.

Step 3: Mark endpoints appropriately — solid dot for included endpoints, open dot for excluded endpoints.

For $f(x) = \\begin{cases} x + 3 & \\text{if } x < 1 \\\\ 2x - 1 & \\text{if } x \\geq 1 \\end{cases}$:

The first piece is a line with slope $1$, drawn for $x < 1$. At $x = 1$, this piece gives $1 + 3 = 4$, but $x = 1$ is excluded, so place an open dot at $(1, 4)$.

The second piece is a line with slope $2$, drawn for $x \\geq 1$. At $x = 1$, this piece gives $2(1) - 1 = 1$, and $x = 1$ is included, so place a solid dot at $(1, 1)$.

@academic[pitfall,aside:true,width:35%:Forgetting endpoint markers
Drawing both lines right up to $x = 1$ with no dots puts two points above $x = 1$, $(1, 4)$ and $(1, 1)$, so the graph seems to give two outputs. An open dot at $(1, 4)$ and a solid dot at $(1, 1)$ show that $f(1) = 1$.
[Read more](!#12)]@

The graph shows two line segments that do not connect — there is a jump at $x = 1$ from height $1$ to (approaching) height $4$.

The visual reveals discontinuities. Pieces that connect smoothly indicate continuity at that boundary. Pieces that don't connect indicate a jump.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Domain of Piecewise Functions`,
    content: `The [domain](!/functions/domain) of a piecewise function is the union of all intervals covered by its pieces.

If the pieces cover all real numbers without gaps, the domain is $(-\\infty, \\infty)$.

If the pieces leave gaps, the domain excludes those intervals.

@academic[example:Example
For $f(x) = \\begin{cases} x^2 & \\text{if } x \\leq -1 \\\\ \\sqrt{x} & \\text{if } x \\geq 0 \\end{cases}$:

The first piece covers $(-\\infty, -1]$. The second covers $[0, \\infty)$. The interval $(-1, 0)$ is not covered by either piece.

Domain: $(-\\infty, -1] \\cup [0, \\infty)$.]@

Additionally, each piece must be valid on its interval. A piece involving $\\sqrt{x - 3}$ on $[0, 5]$ would require $x \\geq 3$ for the formula to work, potentially reducing the effective domain of that piece to $[3, 5]$.

The domain is determined by both the stated conditions and the natural restrictions of each formula. Both must be satisfied.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Range of Piecewise Functions`,
    content: `@academic[fact,id:piecewise-range-is-union:The range of a piecewise function
One might read the range off the formulas of the pieces alone. But each piece is used only on its own interval. It contributes its values on that interval, and the range of the whole function collects these sets.
---
builton: Piecewise function | /functions/definitions#piecewise_function
builton: Range | /functions/definitions#range
summary: The range is the union of the ranges of the pieces.
===
Each piece contributes outputs from its portion of the domain. The combined range collects all these outputs.]@

@academic[example:Example
For $f(x) = \\begin{cases} 2 & \\text{if } x < 0 \\\\ x + 1 & \\text{if } x \\geq 0 \\end{cases}$:

The first piece is constant at $2$ for all $x < 0$. It contributes $\\{2\\}$ to the range.

The second piece is linear starting at $x = 0$. At $x = 0$, output is $1$. As $x \\to \\infty$, output $\\to \\infty$. This piece contributes $[1, \\infty)$ to the range.

Combined range: $\\{2\\} \\cup [1, \\infty) = [1, \\infty)$ (since $2$ is already in $[1, \\infty)$).]@

@academic[pitfall,aside:true,width:35%:Taking the range of the whole formula
Taking all outputs of $x + 1$ gives the second piece, and the whole function, the range $(-\\infty, \\infty)$. On its interval $x \\geq 0$ the piece only reaches $[1, \\infty)$, so the range is $[1, \\infty)$.
[Read more](!#pitfall-taking-the-range-of-the-whole-formula)]@

Finding the range may require analyzing each piece separately — finding minima, maxima, and behavior on each interval — then combining results.

Discontinuities can create gaps in the range if no piece produces certain values, or they can be invisible in the range if different pieces cover those values.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Continuity of Piecewise Functions`,
    content: `A piecewise function is [continuous](!/functions/properties) at a boundary point if the two pieces meeting there produce the same value. The graph connects without a jump.

For continuity at $x = c$ where two pieces meet:

@academic[formula_callout:Continuity of Piecewise Functions
$$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$$]@

The left piece's limit, the right piece's limit, and the actual value at $c$ must all agree.

@academic[example:Example
For $f(x) = \\begin{cases} x^2 & \\text{if } x \\leq 2 \\\\ 4x - 4 & \\text{if } x > 2 \\end{cases}$:

At $x = 2$: Left piece gives $2^2 = 4$. Right piece as $x \\to 2^+$ gives $4(2) - 4 = 4$. Both equal $4$.

The function is continuous at $x = 2$. The pieces connect.]@

@academic[example:Example
For $g(x) = \\begin{cases} x + 1 & \\text{if } x < 3 \\\\ 2x - 3 & \\text{if } x \\geq 3 \\end{cases}$:

At $x = 3$: Left piece as $x \\to 3^-$ gives $3 + 1 = 4$. Right piece gives $2(3) - 3 = 3$.

The limits differ ($4 \\neq 3$), so the function is discontinuous at $x = 3$. There is a jump.]@

The table below collects both cases — the continuous example and the discontinuous example — with the three values that must agree for continuity and the verdict at each boundary.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Absolute Value as Piecewise`,
    content: `The absolute value function is the most familiar piecewise function:

@academic[formula_callout:Absolute Value as Piecewise
$$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$]@


For non-negative inputs, the output equals the input. For negative inputs, the output equals the negation of the input (making it positive).

The [graph](!/functions/graphs) is V-shaped with vertex at the origin. The right arm has slope $1$; the left arm has slope $-1$. The pieces meet at $(0, 0)$ and connect continuously — both pieces give $0$ at $x = 0$.

The corner at the origin is the only place where the slope changes, from $-1$ on the left to $1$ on the right, a change of $2$. Moving the corner to $x = k$ gives $|x - k|$, and a constant factor $c$ in front of it makes the change of slope $2c$ instead.

Transformed absolute value functions shift the V:

@academic[formula_callout:Absolute Value as Piecewise
$$f(x) = |x - 3| + 2 = \\begin{cases} (x - 3) + 2 & \\text{if } x \\geq 3 \\\\ -(x - 3) + 2 & \\text{if } x < 3 \\end{cases} = \\begin{cases} x - 1 & \\text{if } x \\geq 3 \\\\ -x + 5 & \\text{if } x < 3 \\end{cases}$$]@

The vertex moves to $(3, 2)$.

With more than one absolute value, each term adds its own split point. The [absolute value](!/algebra/absolute-value) page works through $|x - 2| + |x + 1|$, which becomes three pieces.

Equations involving absolute values often require piecewise analysis. Solving $|x - 2| = 5$ means considering both pieces: $x - 2 = 5$ (giving $x = 7$) and $-(x - 2) = 5$ (giving $x = -3$).

@academic[pitfall,aside:true,width:35%:Solving only the positive case
Removing the bars from $|x + 4| = 6$ to get $x + 4 = 6$ gives only $x = 2$. The negative piece, $-(x + 4) = 6$, gives $x = -10$ as well, and $|-10 + 4| = 6$.
[Read more](!#pitfall-solving-only-the-positive-case)]@

Each piece turns the absolute value equation into an ordinary linear equation, valid on its own side of the vertex. The solution from the piece with $x - 2 \\geq 0$ must satisfy $x \\geq 2$, and the one from the piece with $x - 2 < 0$ must satisfy $x < 2$; here $7 \\geq 2$ and $-3 < 2$, so both solutions stand. On the number line they are the two points at distance $5$ from $2$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Step Functions`,
    content: `Step functions are piecewise functions where each piece is constant. The graph consists of horizontal segments with jumps between them — like a staircase.

The floor function $\\lfloor x \\rfloor$ returns the greatest integer less than or equal to $x$:

@academic[formula_callout:Step Functions
$$\\lfloor 2.7 \\rfloor = 2, \\quad \\lfloor -1.3 \\rfloor = -2, \\quad \\lfloor 5 \\rfloor = 5$$]@

@academic[pitfall,aside:true,width:35%:Rounding negative inputs toward zero
Dropping the decimal part of $-2.5$ gives $\\lfloor -2.5 \\rfloor = -2$, but $-2$ is greater than $-2.5$. The greatest integer less than or equal to $-2.5$ is $-3$.
[Read more](!#pitfall-rounding-negative-inputs-toward-zero)]@

Negative inputs follow the same definition as positive ones. The integers less than or equal to $-1.3$ are $-2, -3, -4, \\ldots$, and the greatest of them is $-2$. On the number line, the floor always moves left to the nearest integer, or stays put when the input is already an integer.

The graph has horizontal segments at each integer height, jumping up at each integer input. The segment at height $n$ covers $[n, n+1)$ — closed on the left, open on the right. Subtracting this staircase from $x$ leaves the fractional part $\\{x\\} = x - \\lfloor x \\rfloor$; both are covered on the [integer and fractional part](!/arithmetic/integer-part) page.

The ceiling function $\\lceil x \\rceil$ returns the least integer greater than or equal to $x$:

@academic[formula_callout:Step Functions
$$\\lceil 2.7 \\rceil = 3, \\quad \\lceil -1.3 \\rceil = -1, \\quad \\lceil 5 \\rceil = 5$$]@

The segments cover $(n-1, n]$ — open on the left, closed on the right.


Both functions have jump discontinuities at every integer. The [domain](!/functions/domain) is all real numbers; the [range](!/functions/range) is all integers $\\mathbb{Z}$.

Rounding to the nearest integer is a step function as well. Its jumps sit halfway between integers, at $0.5, 1.5, 2.5, \\ldots$, and at each jump a rule has to decide which neighbour the half itself goes to. The rule taught in school sends every half up, so $2.5$ becomes $3$.

Step functions model situations with discrete jumps: postage rates by weight, tax brackets, rounding rules. The table below pairs the floor and ceiling functions side by side to highlight the small but important differences between them.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Real-World Applications`,
    content: `Piecewise functions naturally model situations where rules change at thresholds.

Tax brackets: Income tax rates increase at certain income levels. Income below 10,000 dollars might be taxed at $10\\%$, income from 10,000 dollars to 40,000 dollars at $20\\%$, and income above 40,000 dollars at $30\\%$.

@academic[formula_callout:Real-World Applications
$$T(x) = \\begin{cases} 0.10x & \\text{if } x \\leq 10000 \\\\ 1000 + 0.20(x - 10000) & \\text{if } 10000 < x \\leq 40000 \\\\ 7000 + 0.30(x - 40000) & \\text{if } x > 40000 \\end{cases}$$]@

@academic[pitfall,aside:true,width:35%:Taxing all income at the top rate
Applying $30\\%$ to the whole income gives $T(50000) = 0.30 \\cdot 50000 = 15000$. Only the $10000$ above $40000$ is taxed at $30\\%$, so $T(50000) = 7000 + 0.30 \\cdot 10000 = 10000$.
[Read more](!#pitfall-taxing-all-income-at-the-top-rate)]@

The constants in the second and third pieces are the tax already owed on the lower brackets. The $1000$ is $10\\%$ of the first $10{,}000$ dollars, and $7000 = 1000 + 0.20 \\cdot 30{,}000$ is the tax on the first $40{,}000$ dollars. Because of them, adjacent pieces agree at each threshold: both give $1000$ at $x = 10000$ and $7000$ at $x = 40000$.

Shipping costs: Packages under $1$ pound cost 5 dollars. Packages from $1$ to $5$ pounds cost 5 dollars plus 2 dollars per additional pound. Packages over $5$ pounds cost 13 dollars plus 1.50 dollars per additional pound.

Utility rates: Electricity might cost one rate for the first $500$ kWh and a higher rate beyond that threshold.

Parking fees: First hour free, next two hours at one rate, additional hours at another rate.

In each case, the rule changes at specific boundaries, and the piecewise function captures this structure mathematically. The table below collects four common application patterns with their threshold structure.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Writing Piecewise Functions`,
    content: `Constructing a piecewise function from a description or [graph](!/functions/graphs) requires identifying the pieces and their intervals.

From a graph:

Step 1: Identify distinct segments or curves.

Step 2: Determine the formula for each segment (line, parabola, constant, etc.).

Step 3: Identify the interval each segment covers, noting open or closed endpoints.

Step 4: Write the piecewise notation with each formula and its condition.

From a verbal description:

Step 1: Identify the thresholds where rules change.

Step 2: Write the formula for each region between thresholds.

Step 3: Specify conditions using inequalities.

Example: "A plumber charges 50 dollars for the first hour and 30 dollars for each additional hour."

Let $C(t)$ be the cost for $t$ hours of work ($t > 0$):

@academic[formula_callout:Writing Piecewise Functions
$$C(t) = \\begin{cases} 50 & \\text{if } 0 < t \\leq 1 \\\\ 50 + 30(t - 1) & \\text{if } t > 1 \\end{cases}$$]@

Simplifying the second piece: $50 + 30t - 30 = 30t + 20$.

@academic[formula_callout:Writing Piecewise Functions
$$C(t) = \\begin{cases} 50 & \\text{if } 0 < t \\leq 1 \\\\ 30t + 20 & \\text{if } t > 1 \\end{cases}$$]@

@academic[pitfall,aside:true,width:35%:Charging the first hour twice
Writing the second piece as $50 + 30t$ counts the first hour in both terms: it gives $C(2) = 50 + 60 = 110$. Only the hours after the first cost $30$ each, so $C(2) = 50 + 30(2 - 1) = 80$.
[Read more](!#pitfall-charging-the-first-hour-twice)]@

The threshold $t = 1$ is where the rule changes, and both pieces give $50$ there, so the charge does not jump. Past it, each extra hour adds $30$: at $t = 3$ the second piece gives $30(3) + 20 = 110$, the $50$ for the first hour plus $2 \\cdot 30 = 60$ for the other two.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Mistakes`,
    content: `Several errors recur when working with piecewise functions.

Using the wrong piece at a boundary: At $x = 3$ with conditions $x < 3$ and $x \\geq 3$, the second piece applies, not the first. The inequality symbols determine which piece owns the boundary.

Overlapping conditions: Writing $x \\leq 2$ and $x \\geq 2$ creates overlap at $x = 2$. Both pieces claim this input, making the function ambiguous. Use $x < 2$ and $x \\geq 2$, or $x \\leq 2$ and $x > 2$.

Gaps in conditions: Writing $x < 1$ and $x > 3$ leaves $[1, 3]$ undefined. Unless this gap is intentional (limiting the domain), conditions should cover all intended inputs.

Assuming continuity: Not all piecewise functions are continuous. Checking whether pieces connect at boundaries is essential — do not assume they do.

Forgetting endpoint markers when graphing: Open and closed dots distinguish included from excluded endpoints. Without them, the graph is incomplete and potentially misleading.

Evaluating all pieces instead of one: Only the piece whose condition the input satisfies should be used. The other formulas do not apply to that input.

The table below collects each mistake with the specific problem it causes and the rule of thumb that prevents it.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12b: {
    content: `Five more mistakes are marked where they happen in the sections above. Each is worked through here in full, with the wrong and the right working side by side.`,
    after: `Each slip ignores the condition attached to a piece. A piece contributes only the outputs it takes on its own interval, an absolute value equation splits into two cases, the floor rounds $-2.5$ down to $-3$, a tax bracket taxes only the income inside it, and the hours after the first are $t - 1$, not $t$. Comparing the pieces at the boundary where they meet, or testing a value from the claimed answer, catches each slip.`,
  },

  obj13: {
    title: `Workflow Summary`,
    content: `Most of the tasks on this page — evaluating a piecewise function at an input, graphing it, finding its domain or range, checking continuity at a boundary — share the same general principle: handle each piece on its own interval, then combine. The table below collects the five core tasks with the procedure for each and the pitfall to watch for, useful as a checklist when working through a new piecewise function from scratch.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Piecewise Functions FAQ`,
  },
}

 const introContent = {
  id: "intro",
  title: "Different Rules for Different Regions",
  content: `Not every function follows a single formula across its entire domain. Tax rates change at income thresholds. Shipping costs jump at weight limits. A ball's height follows one equation while rising and another while falling. These situations demand functions that switch rules depending on where the input lands.

A piecewise function divides its [domain](!/functions/domain) into intervals, assigning a different formula to each piece. The function is defined everywhere it needs to be, but no single expression covers all cases. Instead, a collection of expressions — each with its own territory — combines to form one coherent function.`
}



// FAQ pass 2026-10-31: kept the open/filled circle question, rewritten (it
// tied filled circles to "less-than-or-equal" only; the page's pieces use
// both ≤ and ≥). Cut four questions that restate h2s: evaluating, continuity,
// absolute value as piecewise and the domain. Added the broken line written
// without cases (fact box under Absolute Value as Piecewise), two pieces
// sharing a boundary (Piecewise Notation card) and the first-hour charge
// (pitfall box under Writing Piecewise Functions).
const faqQuestions = {
  obj1: {
    question: "When do you use an open circle and when a filled one?",
    answer: "A filled circle marks an endpoint the piece includes, matching a condition written with $\\leq$ or $\\geq$. An open circle marks one it excludes, matching a strict $<$ or $>$. At a jump exactly one piece owns the boundary, so one dot is filled and the other open on the same vertical line, which is what keeps the rule single-valued.",
    sectionId: "4"
  },
  obj2: {
    question: "Can a piecewise linear function be written without cases?",
    answer: "Yes, if its graph is continuous. A broken line made of finitely many straight pieces equals $a + bx$ plus one term $c\\,|x - k|$ for each corner $k$, where $c$ is half the change of slope there, since $|x - k|$ turns from slope $-1$ to slope $1$. For example, $\\frac{x + |x|}{2}$ is $0$ for $x < 0$ and $x$ for $x \\geq 0$: the slope changes by $1$ at $0$, so $c = \\frac{1}{2}$.",
    sectionId: "8"
  },
  obj3: {
    question: "Can two pieces both include the same boundary point?",
    answer: "Only if their formulas agree there. Writing $x \\leq 2$ and $x \\geq 2$ hands $x = 2$ to both pieces; with $x^2$ and $4x - 4$ both give $4$, so the output is still a single value. If the formulas give different values, one input has two outputs and the rule is not a function. Pairing $\\leq$ with $>$, or $<$ with $\\geq$, avoids the question entirely.",
    sectionId: "2"
  },
  obj4: {
    question: "How do you write a first-hour fee plus an hourly rate as a piecewise function?",
    answer: "Give the first block its own piece and charge the rate only on what lies beyond it. For 50 dollars for the first hour and 30 dollars for each additional hour, $C(t) = 50$ for $0 < t \\leq 1$ and $C(t) = 50 + 30(t - 1) = 30t + 20$ for $t > 1$. Writing $50 + 30t$ charges the first hour twice: it gives $C(2) = 110$ instead of $80$, and jumps by $30$ at $t = 1$.",
    sectionId: "11"
  }
}

  const seoData = {
    title: "Piecewise Functions - Definition, Graphing & Examples",
    description: "Learn how to define, evaluate, and graph piecewise functions. Step-by-step examples covering notation, continuity, and real-world applications of piecewise-defined functions.",
    keywords: keyWords.join(", "),
    url: "/functions/piecewise",
    name: "Piecewise Functions"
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
        "What a piecewise function is and how it differs from a standard function",
        "Piecewise function notation using brace notation and inequality conditions",
        "How to evaluate piecewise functions at specific input values",
        "How to graph piecewise functions with correct endpoint markers",
        "How to determine the domain and range of piecewise functions",
        "How to analyze continuity of piecewise functions at boundary points"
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
  const fpTwoRules = {
    kind: 'pieces', svgTitle: 'f(x) = x + 1 for x < 0 and x^2 for x >= 0, evaluated at -3, 0 and 2', xRange: [-4, 3], yRange: [-3, 6],
    pieces: [
      { fn: (x) => x + 1, from: -4, to: 0, ends: [null, 'open'], color: 'f', label: { text: 'x + 1 for x < 0', x: -1.3, y: -2.3, pos: 'n' } },
      { fn: (x) => x * x, from: 0, to: 2.45, ends: ['closed', null], color: 'g', label: { text: 'x² for x ≥ 0', x: 1.7, y: 5.2, pos: 'w' } },
    ],
    points: [{ x: -3, y: -2, label: 'f(−3) = −2', pos: 'w' }, { x: 2, y: 4, label: 'f(2) = 4', pos: 'e' }],
    notes: [{ x: 0.15, y: -1, text: 'f(0) = 0: x ≥ 0 owns 0', pos: 'e', color: 'g' }, { x: 0, y: 1, text: '(0, 1) open: not used', pos: 'nw', color: 'f' }],
    caption: 'Two formulas on two intervals, still one output per input',
  };
  const fpDrawJump = {
    kind: 'pieces', svgTitle: 'Graphing x + 3 for x < 1 and 2x - 1 for x >= 1', xRange: [-3, 4], yRange: [-1, 7],
    pieces: [
      { fn: (x) => x + 3, from: -3, to: 1, ends: [null, 'open'], color: 'f', ghost: [[1, 4]], label: { text: 'x + 3 for x < 1', x: -0.8, y: 0, pos: 'n' } },
      { fn: (x) => 2 * x - 1, from: 1, to: 4, ends: ['closed', null], color: 'g', ghost: [[0, 1]], label: { text: '2x − 1 for x ≥ 1', x: 3.3, y: 6.2, pos: 'w' } },
    ],
    notes: [{ x: 1, y: 4, text: '(1, 4) excluded: open dot', pos: 'nw', color: 'f' }, { x: 1, y: 1, text: '(1, 1) included: solid dot', pos: 'e', color: 'g' }],
    caption: 'Each line kept only on its interval; the dots show who owns x = 1',
  };
  const fpPieceDomain = {
    kind: 'domainOpen', svgTitle: 'Domain of x^2 for x <= -1 and sqrt x for x >= 0', range: [-4, 4],
    rows: [
      { label: 'x² covers x ≤ −1', color: 'f', segs: [[null, -1, false, false]], tag: { text: '(−∞, −1]', x: 2.5 } },
      { label: '√x covers x ≥ 0', color: 'g', segs: [[0, null, false]], tag: { text: '[0, ∞)', x: 2.5 } },
      { label: 'Dom f: no piece covers (−1, 0)', color: 'r', segs: [[null, -1, false, false], [0, null, false]], tag: { text: '(−∞, −1] ∪ [0, ∞)', x: 2.3 } },
    ],
    caption: 'The domain is the union of the pieces’ intervals — gaps stay out',
  };
  const fpRangeUnion = {
    kind: 'pieces', svgTitle: 'Range of 2 for x < 0 and x + 1 for x >= 0 is [1, inf)', xRange: [-4, 4], yRange: [-1, 6],
    pieces: [
      { fn: () => 2, from: -4, to: 0, ends: [null, 'open'], color: 'g', label: { text: '2 for x < 0', x: -2.5, y: 2, pos: 'n' } },
      { fn: (x) => x + 1, from: 0, to: 5, ends: ['closed', null], color: 'f', label: { text: 'x + 1 for x ≥ 0', x: 2.2, y: 3.2, pos: 'se' } },
    ],
    yBars: [{ from: 1, to: 7, color: 'r', label: 'outputs [1, ∞)', labelY: 4.6, dx: 0 }],
    notes: [{ x: -2.5, y: 2, text: '{2} is already inside [1, ∞)', pos: 's', color: 'g' }],
    caption: 'Range = {2} ∪ [1, ∞) = [1, ∞)',
  };
  const fpPlumber = {
    kind: 'pieces', svgTitle: 'Plumber cost C(t): 50 for the first hour, then 30t + 20', xRange: [0, 4], yRange: [0, 120], yStep: 20, xLetter: 't', yLetter: 'C',
    pieces: [
      { fn: () => 50, from: 0, to: 1, ends: ['open', 'closed'], color: 'g', label: { text: '$50 flat', x: 0.5, y: 50, pos: 'n' } },
      { fn: (t) => 30 * t + 20, from: 1, to: 4, ends: ['open', null], color: 'f', label: { text: '30t + 20: +$30 per extra hour', x: 2.5, y: 25, pos: 'n' } },
    ],
    vlines: [{ x: 1, label: 'threshold t = 1' }],
    points: [{ x: 3, y: 110, label: 'C(3) = 110', pos: 'se' }],
    caption: 'The rule changes at t = 1 hour; the cost C does not jump',
  };

  const conceptIntroFigures = {
    tryTable: ciTryTable,
  };

  const demoUnits = {
    jump: demoUnitFrame({
      svg: functionPiecewiseDiagrams.jump,
      caption: 'x + 1 for x &lt; 0, x &#8722; 1 for x &#8805; 0: a jump at 0',
      text: 'The two pieces meet the boundary x = 0 at different heights, 1 from the left and &#8722;1 from the right, so the graph jumps; the open dot marks the value the left piece approaches but does not take, the closed dot the value the function actually has. Continuity at the boundary would need the two dots to coincide. Move the pieces until they meet on the',
      href: '/functions/visual-tools/piecewise',
      linkText: 'piecewise function explorer',
    }),
    abs: demoUnitFrame({
      svg: functionPiecewiseDiagrams.absvalue,
      caption: '|x| as two pieces: &#8722;x then x',
      text: 'The left ray is the line y = &#8722;x on x &lt; 0 and the right ray is y = x on x &#8805; 0; the two pieces meet at the origin at the same height, so the V is continuous even though its formula changes there. The closed dot at 0 belongs to the right piece. Rebuild the V from its two pieces on the',
      href: '/functions/visual-tools/piecewise',
      linkText: 'piecewise function explorer',
    }),
    step: demoUnitFrame({
      svg: functionPiecewiseDiagrams.heaviside,
      caption: 'A two-piece step: &#8722;1 then 1',
      text: 'Each piece is a constant, so the graph is two horizontal segments with a jump of 2 at x = 0; the open and closed dots record which piece owns the boundary. Every step function is built this way, one flat piece per interval. Try the three-piece sign function on the',
      href: '/functions/visual-tools/piecewise',
      linkText: 'piecewise function explorer',
    }),
    twoRules: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTwoRules),
      caption: 'One function, two formulas',
      text: 'The section\'s example: x + 1 for x &lt; 0 (blue) and x&#178; for x &#8805; 0 (navy). Each input falls in exactly one interval, so exactly one formula runs: f(&#8722;3) = &#8722;2 from the first, f(2) = 4 from the second. At the boundary x = 0 the condition x &#8805; 0 applies, so f(0) = 0; the first piece&#8217;s end at (0, 1) is open and never used.',
    }),
    drawJump: demoUnitFrame({
      svg: renderFunctionPlotV4(fpDrawJump),
      caption: 'Graph each piece on its own interval',
      text: 'Each line is drawn as if it ran everywhere (faint dashes), then only its own interval is kept. At x = 1 the first piece would give 4, but x = 1 is excluded, so (1, 4) gets an open dot; the second piece gives 1 and includes x = 1, so (1, 1) gets a solid dot. The gap between the two dots is the jump.',
    }),
    domainGap: demoUnitFrame({
      svg: renderFunctionPlotV2(fpPieceDomain),
      caption: 'Two intervals, one domain with a gap',
      text: 'x&#178; is used only for x &#8804; &#8722;1 and &#8730;x only for x &#8805; 0. Laying the two intervals on one line and keeping everything either piece covers gives (&#8722;&#8734;, &#8722;1] &#8746; [0, &#8734;); the inputs between &#8722;1 and 0 belong to no piece, so they are not in the domain.',
    }),
    rangeUnion: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRangeUnion),
      caption: 'Collecting the outputs of each piece',
      text: 'The constant piece outputs only 2; the line x + 1, starting at (0, 1) with a solid dot, outputs every value from 1 upward. The amber bar on the y-axis is the union of the two: 2 already lies in [1, &#8734;), so the range is [1, &#8734;).',
    }),
    plumber: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPlumber),
      caption: 'The plumber\'s charge as a graph',
      text: 'C(t) = 50 for 0 &lt; t &#8804; 1 and 30t + 20 for t &gt; 1. The flat piece is the first-hour charge; after the threshold at one hour, the line climbs $30 per hour. Both pieces give $50 at t = 1, so the graph has no jump, and three hours cost C(3) = $110.',
    }),
  };

  // BeforeAfter (obj8): the section's |x − 3| + 2 rewritten as two linear pieces
  const absPiecewiseSteps = {
    header: {
      kicker: 'Absolute value as piecewise',
      title: 'Removing the bars',
      lede: 'A transformed absolute value is two linear formulas, one on each side of the vertex.',
    },
    steps: [
      { id: 'abs', label: 'Absolute value form', stamp: 'Before', expr: '$f(x) = |x - 3| + 2$',
        move: { label: 'Split at the vertex', note: '|x − 3| is x − 3 for x ≥ 3 and −(x − 3) for x < 3' } },
      { id: 'split', label: 'Two pieces, unsimplified',
        expr: '$\\begin{cases} (x - 3) + 2 & \\text{if } x \\geq 3 \\\\ -(x - 3) + 2 & \\text{if } x < 3 \\end{cases}$',
        move: { label: 'Simplify each piece', note: 'each one is an ordinary linear formula' } },
      { id: 'pieces', label: 'Piecewise form', stamp: 'After',
        expr: '$\\begin{cases} x - 1 & \\text{if } x \\geq 3 \\\\ -x + 5 & \\text{if } x < 3 \\end{cases}$',
        detailsLabel: 'Where they meet',
        detailsTitle: '',
        details: 'Both pieces give $2$ at $x = 3$, so the graph has no jump: the vertex moves to $(3, 2)$.' },
    ],
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12b into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-range-of-the-whole-formula', name: `Taking the range of the whole formula`, errorAt: 1,
        what: `To find the range of a piecewise function, the range of each formula is found as if the formula ran over all real numbers. The condition beside it is ignored, so a piece seems to produce outputs it never reaches.`,
        wrong: [`For $f(x) = \\begin{cases} 2 & \\text{if } x < 0 \\\\ x + 1 & \\text{if } x \\geq 0 \\end{cases}$,`, `The line $x + 1$ takes every real value, so the range is given as $(-\\infty, \\infty)$.`],
        right: [`For $f(x) = \\begin{cases} 2 & \\text{if } x < 0 \\\\ x + 1 & \\text{if } x \\geq 0 \\end{cases}$,`, `On $x \\geq 0$ the line starts at $0 + 1 = 1$ and rises, so the second piece gives $[1, \\infty)$. The first piece gives $\\{2\\}$. The range is $\\{2\\} \\cup [1, \\infty) = [1, \\infty)$.`],
        why: `The range of a single formula is a familiar task, and the condition next to it reads like a note on when to use the formula rather than a limit on its outputs.`,
        check: `Test a value from the claimed range. Is there an input with $f(x) = 0$? The first piece gives only $2$, and $x + 1 = 0$ needs $x = -1$, which is not in $x \\geq 0$. So $0$ is not in the range.` },
      { id: 'solving-only-the-positive-case', name: `Solving only the positive case`, errorAt: 0,
        what: `An absolute value equation is solved by simply removing the bars, which uses only the piece for a non-negative inside. The solutions that come from the other piece are lost.`,
        wrong: [`$|x + 4| = 6$ becomes $x + 4 = 6$, so $x = 2$ is given as the only solution.`],
        right: [`Split into the two pieces. If $x + 4 \\geq 0$: $x + 4 = 6$, so $x = 2$, and $2 \\geq -4$ holds. If $x + 4 < 0$: $-(x + 4) = 6$, so $x + 4 = -6$ and $x = -10$, and $-10 < -4$ holds. Both $x = 2$ and $x = -10$ are solutions.`],
        why: `The bars look like brackets that can be dropped, and the positive case is the one that comes to mind first.`,
        check: `On the number line, the inputs at distance $6$ from $-4$ are $-4 + 6 = 2$ and $-4 - 6 = -10$; there are two of them whenever the right side is positive. Substituting confirms both: $|2 + 4| = 6$ and $|-10 + 4| = |-6| = 6$.` },
      { id: 'rounding-negative-inputs-toward-zero', name: `Rounding negative inputs toward zero`, errorAt: 0,
        what: `The floor of a negative number is found by dropping its decimal part. That moves the number toward zero, which for a negative number is upward, while the floor always moves downward.`,
        wrong: [`$\\lfloor -2.5 \\rfloor = -2$, by cutting off the $.5$.`],
        right: [`The integers less than or equal to $-2.5$ are $-3, -4, -5, \\ldots$, and the greatest of them is $-3$. So $\\lfloor -2.5 \\rfloor = -3$. In the same way $\\lfloor -1.3 \\rfloor = -2$.`],
        why: `For positive numbers, dropping the decimal part does give the floor, $\\lfloor 2.7 \\rfloor = 2$, so the shortcut seems to work everywhere. Calculators and programming languages that truncate also return $-2$.`,
        check: `The floor is never greater than the input, and $\\lfloor x \\rfloor \\leq x < \\lfloor x \\rfloor + 1$. Here $-2 > -2.5$, so $-2$ fails; $-3 \\leq -2.5 < -2$ holds.` },
      { id: 'taxing-all-income-at-the-top-rate', name: `Taxing all income at the top rate`, errorAt: 0,
        what: `An income is placed in its bracket, and that bracket's rate is applied to the whole income. In the piecewise formula, each rate applies only to the part of the income that lies inside its own bracket.`,
        wrong: [`An income of $50{,}000$ dollars lies in the bracket $x > 40000$, so $T(50000) = 0.30 \\cdot 50000 = 15000$.`],
        right: [`Use the third piece. $T(50000) = 7000 + 0.30(50000 - 40000) = 7000 + 3000 = 10000$. The $7000$ is the tax on the first $40{,}000$ dollars: $0.10 \\cdot 10000 + 0.20 \\cdot 30000 = 1000 + 6000$.`],
        why: `The phrase "the $30\\%$ bracket" sounds like a rate for the whole income, and a single multiplication is simpler than the piecewise formula.`,
        check: `Compare two neighboring incomes. With the wrong method, an income of $40{,}000$ dollars pays $0.20 \\cdot 40000 = 8000$, but one dollar more pays $0.30 \\cdot 40001 \\approx 12000$, a jump of about $4000$ dollars. The piecewise $T$ has no jumps: both pieces give $7000$ at $x = 40000$.` },
      { id: 'charging-the-first-hour-twice', name: `Charging the first hour twice`, errorAt: 0,
        what: `A description has a fixed charge for a first block and a rate for what comes after it. The rate is applied to the whole quantity instead of only to the part beyond the first block.`,
        wrong: [`"50 dollars for the first hour and 30 dollars for each additional hour" is written as $C(t) = 50 + 30t$ for $t > 1$. Then $C(2) = 50 + 60 = 110$.`],
        right: [`After the first hour, $t - 1$ hours remain, so $C(t) = 50 + 30(t - 1) = 30t + 20$ for $t > 1$. Then $C(2) = 50 + 30 = 80$: the first hour plus one additional hour.`],
        why: `"30 per hour" is turned straight into $30t$, and the word "additional" is lost on the way.`,
        check: `Compare the pieces at the threshold. The correct pieces both give $50$ at $t = 1$. As $t$ approaches $1$ from above, the wrong second piece approaches $50 + 30 = 80$, a jump of $30$ dollars that the description never mentions.` },
    ],
  };

  // Procedure rollout 2026-11-14: Graphing a piecewise function, step by step (obj4).
  const graphPiecewiseSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$x + 3$ if $x < 1$, and $2x - 1$ if $x \\geq 1$',
      rows: [
        { step: 'Identify each piece and its interval', example: '$x + 3$ on $x < 1$; $2x - 1$ on $x \\geq 1$' },
        { step: 'Draw each piece only within its interval', example: 'a line of slope $1$ left of $x = 1$; a line of slope $2$ from $x = 1$ on' },
        { step: 'Mark the endpoints', stepSub: 'Solid dot if included, open dot if excluded', example: 'open dot at $(1, 4)$, solid dot at $(1, 1)$' },
      ],
    },
  };

  // Procedure rollout 2026-11-14: From a description to a piecewise function (obj11).
  const writePiecewiseSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '50 dollars for the first hour, 30 for each additional hour',
      rows: [
        { step: 'Identify the thresholds where the rule changes', example: '$t = 1$' },
        { step: 'Write the formula for each region', example: '$50$ and $50 + 30(t - 1)$' },
        { step: 'Specify the conditions with inequalities', example: '$0 < t \\leq 1$ and $t > 1$' },
        { step: 'Simplify and write the function', example: '$C(t) = 50$ if $0 < t \\leq 1$, and $30t + 20$ if $t > 1$' },
      ],
    },
  };

   return {
      props:{
    writePiecewiseSteps,
    graphPiecewiseSteps,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    absPiecewiseSteps,
         sectionsContent,
         introContent,
         obj7Table,
         obj9Table,
         obj10Table,
         obj12Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Piecewise Functions - Definition, Graphing & Examples",
        description: "Learn how to define, evaluate, and graph piecewise functions. Step-by-step examples covering notation, continuity, and real-world applications of piecewise-defined functions.",
        keywords: keyWords.join(", "),
        url: "/functions/piecewise",
         name: "Piecewise Functions"
      },
       }
    }
   }

export default function PiecewisePage({ writePiecewiseSteps, graphPiecewiseSteps, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj7Table,
  obj9Table,
  obj10Table,
  obj12Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures, absPiecewiseSteps
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Most functions met so far come as one formula: f(x) = 2x + 5, g(x) = x², and so on.`,
        content: [
          `So it is natural to expect that any rule turning inputs into outputs can be written as a single formula in $x$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Take the rule "add 1 to a negative number, square any other": no single formula from the rule matches it.`,
        content: [
          `Try each of the two formulas the rule mentions across all inputs. Each one is right on some inputs and wrong on others.`,
          ciTable('tryTable'),
        ],
      },
      {
        id: 'diagnosis',
        lead: `The failure was visible in the wording: the rule says "if".`,
        content: [
          `The rule changes at $0$: one formula is in charge to the left, another from $0$ on. A single formula has to fit every input at once, so it cannot switch partway. Postage and tax brackets work the same way — the charge is worked out one way up to a limit and another way beyond it.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [piecewise function](!/functions/definitions#piecewise_function) is one whose rule is given by different formulas on different parts of its domain; which formula to use depends on where the input lies.`,
        formula: [
          `A simple example:`,
          `@academic[formula_callout:What is a Piecewise Function
$$f(x) = \\begin{cases} x + 1 & \\text{if } x < 0 \\\\ x^2 & \\text{if } x \\geq 0 \\end{cases}$$]@`,
        ],
        footer: `So the rule above is a piecewise function with two pieces, split at $x = 0$.`,
      },
      {
        id: 'kind',
        lead: `It is still a single function: one input, one output.`,
        content: [
          `A piecewise function is defined by multiple formulas, each applying to a different part of the [domain](!/functions/domain). Rather than one rule governing all inputs, separate rules govern separate intervals.`,
          `The function remains a function — each input still produces exactly one output. But which formula produces that output depends on where the input falls.`,
          `For negative inputs, use $x + 1$. For non-negative inputs, use $x^2$. At $x = -3$, the output is $-3 + 1 = -2$. At $x = 2$, the output is $2^2 = 4$. At $x = 0$, the boundary, the condition $x \\geq 0$ applies, giving $0^2 = 0$.`,
          <div key={'unit-twoRules'} dangerouslySetInnerHTML={{ __html: demoUnits.twoRules }} />,
          `Which formula applies is decided by the input, never by choice.`,
          `Each piece can be any type of function — linear, quadratic, constant, radical, or otherwise. The pieces join together at boundary points, sometimes connecting smoothly, sometimes jumping abruptly.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Read backwards, the definition gives a test: every input must fall under exactly one condition.`,
        content: `If two conditions both claim an input, or none does, the rule is not a function at all — which is why $x < 0$ and $x \\geq 0$ hand the boundary $0$ to exactly one piece. And a single symbol can still hide pieces: $|x|$ is $-x$ for negative $x$ and $x$ otherwise. The section on [evaluating piecewise functions](!/functions/piecewise#3) puts the test to work.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, evaluating and graphing piecewise functions, their domain, range and continuity, absolute value and step functions, real-world uses, and writing piecewise functions.`,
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
            current={'/functions/piecewise'}
          />,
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
          <DiagramFrame
            key={'obj4-procedure'}
            id="graph-piecewise-steps"
            title="Graphing a piecewise function, step by step"
            source="/functions/piecewise"
            before={"The three steps on the function of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={graphPiecewiseSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-drawJump'} dangerouslySetInnerHTML={{ __html: demoUnits.drawJump }} />,
          `Open and closed dots are part of the graph, not decoration: they say which piece owns each boundary.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate and graph a piecewise function](!/functions/methods/piecewise-functions) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-domainGap'} dangerouslySetInnerHTML={{ __html: demoUnits.domainGap }} />,
          `Remember to intersect each interval with what its own formula allows.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-rangeUnion'} dangerouslySetInnerHTML={{ __html: demoUnits.rangeUnion }} />,
          `A piece's outputs can hide inside another piece's range, as the constant 2 does here.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-piecewise-continuity-piecewise-functions-matrix'}
            id="piecewise-continuity-piecewise-functions-matrix"
            title="Continuity of Piecewise Functions"
            source="/functions/piecewise"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-jump'} dangerouslySetInnerHTML={{ __html: demoUnits.jump }} />,
          `Checking continuity at a boundary is therefore a matter of comparing two limits with one value.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-abs'} dangerouslySetInnerHTML={{ __html: demoUnits.abs }} />,
          `Most functions with a corner are piecewise in this same quiet way.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="abs-piecewise-steps"
            title="Writing |x − 3| + 2 piecewise"
            source="/functions/piecewise"
            before={"The section's transformed V, from bars to pieces, one move at a time."}
            after={"Each piece is valid only on its own side of $x = 3$. The same split is what solves equations such as $|x - 2| = 5$: one linear equation per piece."}
          >
            <BeforeAfter
              data={absPiecewiseSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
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
            key={'feature-matrix-piecewise-step-functions-matrix'}
            id="piecewise-step-functions-matrix"
            title="Step Functions"
            source="/functions/piecewise"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
                  <div key={'unit-step'} dangerouslySetInnerHTML={{ __html: demoUnits.step }} />,
          `Step functions model anything that changes only at thresholds.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-piecewise-real-world-applications-matrix'}
            id="piecewise-real-world-applications-matrix"
            title="Real-World Applications"
            source="/functions/piecewise"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrame>,
          `@academic[punchline:Wherever a charge or a rate changes at a threshold, a piecewise function describes it exactly.]@`,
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
            id="write-piecewise-steps"
            title="From a description to a piecewise function"
            source="/functions/piecewise"
            before={"The plumber example of this section, one step at a time. Press Next to carry out each step."}
          >
            <ProcedureV2 data={writePiecewiseSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-plumber'} dangerouslySetInnerHTML={{ __html: demoUnits.plumber }} />,
          `Drawing the function is a quick check that the written pieces match the description.`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-piecewise-common-mistakes-matrix'}
            id="piecewise-common-mistakes-matrix"
            title="Common Mistakes"
            source="/functions/piecewise"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          sectionsContent.obj12b.content,
          <DiagramFrame
            key={'obj12b-mistakes'}
            id="piecewise-pitfalls"
            title="Common pitfalls with piecewise functions"
            source="/functions/piecewise"
            after={sectionsContent.obj12b.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-piecewise-workflow-summary-matrix'}
            id="piecewise-workflow-summary-matrix"
            title="Workflow Summary"
            source="/functions/piecewise"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Piecewise Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/piecewise" />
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