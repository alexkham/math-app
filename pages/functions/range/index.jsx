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
//     'range of a function',
//     'finding range',
//     'range vs codomain',
//     'range notation',
//     'range from graph',
//     'range of common functions',
//     'range interval notation',
//     'output values',
//     'range algebraically',
//     'range and transformations',
//     'function range examples',
//     'range and invertibility',
//     'set of output values',
//     'how to find range of a function',
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — aggregation: five notation forms for range
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Notation</th>
//       <th style="${tableHeaders.aggregation}">What it represents</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Interval</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a continuous run of values — brackets include endpoints, parentheses exclude them</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞) — all non-negative reals</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set-builder</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a property that every y in the range must satisfy</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{y | y ≥ 0} — equivalent to [0, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inequality</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the bounding condition stated directly</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y ≥ −3, or 0 &lt; y ≤ 5</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disconnected pieces joined with ∪</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Discrete set</td>
//       <td style="padding: 12px 15px; color: #34495e;">a finite list of explicit values</td>
//       <td style="padding: 12px 15px; color: #34495e;">{2, 5, 7}</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — aggregation (reference): default range for common function families
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function family</th>
//       <th style="${tableHeaders.aggregation}">Form</th>
//       <th style="${tableHeaders.aggregation}">Default range</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear (non-constant)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = mx + b, m ≠ 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{c}</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic, opens up</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ax² + bx + c, a &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[k, ∞), where k is the vertex y-coordinate</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic, opens down</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ax² + bx + c, a &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, k]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = |x|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = √x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cube root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ∛x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = aˣ, a &gt; 0, a ≠ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = logₐ(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine / cosine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = sin(x) or cos(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(x) = tan(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: each vertical transformation's effect on range (horizontals are no-ops)
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Transformation</th>
//       <th style="${tableHeaders.aggregation}">Form</th>
//       <th style="${tableHeaders.aggregation}">If f has range [a, b], then g has range</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical translation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x) + k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a + k, b + k] — shifted by k</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale, c &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = c · f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ca, cb] — scaled by c</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale, c &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = c · f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cb, ca] — scaled and reversed</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = −f(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−b, −a] — flipped across 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Any horizontal transformation</td>
//       <td style="padding: 12px 15px; color: #34495e;">f(x − h), f(bx), f(−x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">[a, b] — unchanged</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: six methods of finding range
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Method</th>
//       <th style="${tableHeaders.summary}">When to use it</th>
//       <th style="${tableHeaders.summary}">How it works</th>
//       <th style="${tableHeaders.summary}">Quick example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic inversion</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rational, quadratic, or simple radical forms</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve y = f(x) for x; the y-values giving a real solution form the range</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = x² → x = ±√y, so y ≥ 0 → range [0, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Behavior analysis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extrema, monotonicity, or end behavior is clear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find min/max; check end limits and asymptotes</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly increasing on [a, b] → range [f(a), f(b)]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphical reading</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph is given visually</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trace the vertical extent; check solid vs open dots and asymptotes</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve reaches max y = 5 with a solid dot → 5 is included</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Family recognition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function matches a common parent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">look up the family&apos;s typical range, then adjust for any transformations</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aˣ has range (0, ∞); shifting up by k gives (k, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Contextual constraint</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applied or physical problems</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constrain by physical meaning — height ≥ 0, probability in [0, 1], etc.</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cost function with $500 startup → range begins at 500</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inverse swap</td>
//       <td style="padding: 12px 15px; color: #34495e;">the inverse is known or easy to identify</td>
//       <td style="padding: 12px 15px; color: #34495e;">range of f equals domain of f⁻¹</td>
//       <td style="padding: 12px 15px; color: #34495e;">f = eˣ has range = domain of ln = (0, ∞)</td>
//     </tr>
//   </tbody>
// </table>
// `


//   const sectionsContent = {

//     obj0 : {
//   title: `Key Terms`,
//   content: `
// • [Range](!/functions/definitions#range) — the set of all output values a function actually produces
// • [Domain](!/functions/definitions#domain) — the set of all inputs; range and domain together describe the full input-output picture
// • [Inverse Function](!/functions/definitions#inverse_function) — the range of $f$ becomes the domain of $f^{-1}$
// • [Transformation](!/functions/definitions#transformation) — vertical transformations directly alter the range
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is Range`,
//     content: `The range of a function is the set of all output values the function produces. As the input varies across the entire [domain](!/functions/domain), the range collects every resulting output.

// Consider $f(x) = x^2$ with domain $(-\\infty, \\infty)$. Squaring any real number produces a non-negative result: $0, 1, 4, 9, 0.25$, and so on. Negative outputs never appear. The range is $[0, \\infty)$.

// Consider $g(x) = 2x + 1$ with domain $(-\\infty, \\infty)$. As $x$ takes every real value, $2x + 1$ also takes every real value — there is no output this linear function cannot reach. The range is $(-\\infty, \\infty)$.

// The range depends on both the rule and the domain. The same formula with different domains can produce different ranges. If $f(x) = x^2$ is restricted to domain $[1, 3]$, the outputs span from $1^2 = 1$ to $3^2 = 9$, giving range $[1, 9]$.

// Range answers the question: what values can this function actually produce? It is the complete collection of outputs, nothing more and nothing less.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Range Notation`,
//     lead: `Range borrows every mark [domain notation](!/functions/domain#2) owns — intervals, set-builder, unions — and adds three twists of its own: the output letter, the arrow signature that declares both sets at once, and the braces that list a finite range outright. The table below compares the forms side by side.`,
//     inherited: `The interval brackets, set-builder bar and $\\cup$ are owned by [domain notation](!/functions/domain#2); the inequality signs by [inequality notation](!/algebra/inequalities/linear#notation); $f(x)$ by [function notation](!/functions/basics#5).`,
//     entries: [
//       {
//         id: 'y-switch',
//         tex: `$\\{y \\mid y \\geq 0\\}$`,
//         read: `the set of all y such that y is at least zero`,
//         means: `The letter announces the axis: domains speak in $x$, ranges in $y$ — the same set-builder grammar, output side. On a graph the identical interval marks now measure vertical extent, not horizontal.`,
//         cases: `Inequality form follows the switch — $y \\geq -3$, $0 < y \\leq 5$; a range like $[0, \\infty)$ carries no letter at all, and only context (or the axis it describes) says whether it lists inputs or outputs.`,
//         confusedWith: `A domain statement. $\\{x \\mid x \\geq 0\\}$ and $\\{y \\mid y \\geq 0\\}$ name the same set of numbers — the letter is bookkeeping, not mathematics; what differs is which question the set answers.`,
//       },
//       {
//         id: 'arrow-signature',
//         tex: `$f: \\mathbb{R} \\to \\mathbb{R}$`,
//         read: `f from R to R`,
//         means: `The signature: source set before the arrow, declared target after it — domain and codomain in one line, before any formula appears. **Range vs Codomain** below leans on it: the range lives inside the set the arrow points at, equal to it only for onto functions.`,
//         cases: `The general shape $f: A \\to B$ scales to any sets; linear algebra writes transformations the same way, $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ — the [image](!/linear-algebra/transformations/image-kernel#notation) playing the range's role.`,
//         sameGlyphElsewhere: `The same arrow means approach in [limit notation](!/calculus/limits/two-sided#notation) — $x \\to a$ is motion toward a value, $f: A \\to B$ a static declaration; nothing approaches anything in a signature.`,
//       },
//       {
//         id: 'roster-braces',
//         tex: `$\\{2, 5, 7\\}$`,
//         read: `the set containing two, five, and seven`,
//         means: `The roster spelling for finite ranges: braces list the outputs outright — exactly these values, nothing between them. The braces are [set-theory marks](!/set-theory/basics); a step function's range is written this way.`,
//         cases: `Discreteness is the trigger — a function taking only the values $2$, $5$, $7$ gets the roster, never an interval; mixed cases splice the two: $\\{0\\} \\cup (1, \\infty)$.`,
//         confusedWith: `Interval brackets. Three bracket shapes, three species: $\\{2, 7\\}$ is two numbers, $[2, 7]$ every number between, $(2, 7)$ the same minus the endpoints — swapping brace for bracket silently adds infinitely many values.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj3: {
//     title: `Range vs Codomain`,
//     content: `The codomain is the set where outputs are declared to live. The range is the set of outputs actually produced. The range is always a subset of the codomain, but they need not be equal.

// If a function $f: \\mathbb{R} \\to \\mathbb{R}$ is defined by $f(x) = x^2$, the codomain is all real numbers — that is where outputs are said to land. But the range is only $[0, \\infty)$, because negative numbers never actually appear as outputs.

// In elementary algebra, the codomain is usually taken to be all real numbers by default, and the focus falls on the range. The distinction becomes important in abstract mathematics, where functions are defined precisely as mappings from domain to codomain.

// A function is onto (or surjective) when every element of the codomain is actually achieved — that is, when the range equals the codomain. The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto: every real number is the cube of some real number. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain but not in the range.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Range Algebraically`,
//     content: `One algebraic method for finding range reverses the input-output relationship. Write $y = f(x)$, then solve for $x$ in terms of $y$. The values of $y$ for which this is possible — where a real solution $x$ exists in the domain — form the range.

// For $f(x) = 2x + 5$, write $y = 2x + 5$ and solve:

// $$x = \\frac{y - 5}{2}$$

// This produces a real $x$ for every real $y$. The range is $(-\\infty, \\infty)$.

// For $f(x) = x^2$, write $y = x^2$ and solve:

// $$x = \\pm\\sqrt{y}$$

// This produces real solutions only when $y \\geq 0$. The range is $[0, \\infty)$.

// For $f(x) = \\dfrac{1}{x - 3}$, write $y = \\dfrac{1}{x - 3}$ and solve:

// $$x - 3 = \\frac{1}{y}$$
// $$x = 3 + \\frac{1}{y}$$

// This requires $y \\neq 0$. The range is $(-\\infty, 0) \\cup (0, \\infty)$.

// The method works well for rational, quadratic, and simple radical functions. For more complex functions, other approaches may be needed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Finding Range by Analyzing Behavior`,
//     content: `Understanding how a function behaves — its extrema, its trends, its limits — reveals its range without explicit algebraic solving.

// A function with an absolute minimum $m$ and no upper bound has range $[m, \\infty)$. A function with an absolute maximum $M$ and no lower bound has range $(-\\infty, M]$. A function bounded both above and below has range contained in some interval $[m, M]$.

// Monotonic functions — those that only increase or only decrease — are easier to analyze. A strictly increasing function on domain $[a, b]$ has range $[f(a), f(b)]$. A strictly decreasing function on $[a, b]$ has range $[f(b), f(a)]$.

// End behavior determines whether the range extends to infinity. If $f(x) \\to \\infty$ as $x \\to \\infty$, the range has no upper bound. If $f(x) \\to -\\infty$ as $x \\to -\\infty$, the range has no lower bound.

// Horizontal asymptotes suggest range boundaries. If $f(x) \\to 2$ as $x \\to \\infty$, the value $2$ is approached but may or may not be achieved. Whether $2$ is in the range requires further analysis — checking if any $x$ actually produces $f(x) = 2$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Finding Range from Graph`,
//     content: `When a function is presented graphically, the range is read as the vertical extent — the set of $y$-values that the graph actually reaches.

// Trace the graph and observe: what is the lowest point? What is the highest point? Does the graph extend upward or downward without bound?

// Solid dots at endpoints indicate included values. If the highest point on the graph is a solid dot at $y = 5$, then $5$ is in the range. Use a bracket.

// Open dots indicate excluded values. If the graph approaches but never reaches $y = 5$, the range excludes $5$. Use a parenthesis.

// Horizontal asymptotes mark values the function approaches but typically does not achieve. A graph approaching $y = 0$ as $x \\to \\infty$ suggests $0$ is a boundary of the range, likely excluded.

// Gaps in the graph vertically appear as values of $y$ with no corresponding point on the curve. If no point on the graph has $y$-coordinate $3$, then $3$ is not in the range.

// For functions on restricted domains, check only the portion of the graph over that domain. The range may be smaller than the range on the natural domain.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Range of Common Function Types`,
//     content: `Each function family has characteristic range patterns.

// Linear functions $f(x) = mx + b$ with $m \\neq 0$ have range $(-\\infty, \\infty)$. The line extends infinitely up and down. Constant functions $f(x) = c$ have range $\\{c\\}$, a single value.

// Quadratic functions $f(x) = ax^2 + bx + c$ have range $[k, \\infty)$ when $a > 0$ and $(-\\infty, k]$ when $a < 0$, where $k$ is the $y$-coordinate of the vertex.

// Absolute value functions $f(x) = |x|$ have range $[0, \\infty)$. The output is never negative.

// Square root functions $f(x) = \\sqrt{x}$ have range $[0, \\infty)$. Cube root functions $f(x) = \\sqrt[3]{x}$ have range $(-\\infty, \\infty)$.

// Exponential functions $f(x) = a^x$ with $a > 0$, $a \\neq 1$ have range $(0, \\infty)$. Outputs are always positive but never zero.

// Logarithmic functions $f(x) = \\log_a(x)$ have range $(-\\infty, \\infty)$. Every real number is a possible output.

// Sine and cosine have range $[-1, 1]$. Tangent has range $(-\\infty, \\infty)$.

// These patterns provide quick answers for standard functions and anchor the analysis for [transformed](!/functions/transformations) versions. The table below collects every common family with its form and default range — useful as a lookup card.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Effect of Transformations on Range`,
//     content: `[Transformations](!/functions/transformations) modify a function's graph, and vertical transformations directly affect the range.

// Vertical translation shifts the range. If $f(x)$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. Adding $3$ to a function shifts its entire range up by $3$.

// Vertical stretch and compression scale the range. If $f(x)$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, and $[cb, ca]$ when $c < 0$ (the interval reverses).

// Vertical reflection flips the range. If $f(x)$ has range $[a, b]$, then $-f(x)$ has range $[-b, -a]$. A function with range $[0, \\infty)$ becomes a function with range $(-\\infty, 0]$.

// Horizontal transformations — shifts, stretches, reflections in the $y$-axis — do not change the range directly. They change which $x$-values produce which outputs, but not the collection of outputs itself. A horizontal shift moves the graph left or right without altering its vertical extent.

// Combining transformations requires tracking each effect. For $g(x) = 2f(x - 3) + 5$, the range of $f$ is first scaled by $2$, then shifted up by $5$. The horizontal shift by $3$ does not affect the range.

// The table below collects each vertical transformation's effect on a known range $[a, b]$, with horizontal transformations listed as a single row to make explicit that they leave the range untouched.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Range from Context`,
//     content: `In applications, the range carries physical meaning and may be constrained by real-world limits.

// A function modeling height produces only non-negative outputs. A ball thrown upward cannot have negative height (assuming ground level is zero). The range is bounded below by $0$ and above by the maximum height reached.

// A function modeling population produces positive integers — or positive real numbers if continuous approximation is acceptable. Population cannot be negative, and zero means extinction.

// Probabilities lie between $0$ and $1$ inclusive. A function giving probability as output has range contained in $[0, 1]$.

// Percentages lie between $0$ and $100$. Temperatures may have physical lower bounds (absolute zero) or practical bounds from the context.

// Context can also reveal the range conceptually. If $C(x)$ represents the cost of producing $x$ items and includes a fixed startup cost of $\\$500$, then the range begins at $500$ or higher, not at zero.

// Interpreting the range means translating mathematical bounds into real-world meaning. "The range is $[0, 256]$" might mean "the brightness level varies from completely dark to maximum intensity."`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Range and Invertibility`,
//     content: `The range of a function becomes the [domain](!/functions/domain) of its [inverse](!/functions/inverse), and the domain of a function becomes the range of its inverse. This swap is fundamental to understanding inverse functions.

// If $f(x) = x^2$ with domain $[0, \\infty)$ has range $[0, \\infty)$, then its inverse $f^{-1}(x) = \\sqrt{x}$ has domain $[0, \\infty)$ and range $[0, \\infty)$.

// If $g(x) = e^x$ with domain $(-\\infty, \\infty)$ has range $(0, \\infty)$, then its inverse $g^{-1}(x) = \\ln(x)$ has domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

// The swap is symmetric and complete. Every output of $f$ is an input of $f^{-1}$. Every input of $f$ is an output of $f^{-1}$.

// When a function is not one-to-one on its natural domain, restricting the domain restricts the range as well. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ has range $[0, \\infty)$. Restricting to domain $[0, \\infty)$ keeps the range as $[0, \\infty)$. Restricting to domain $[-3, 0]$ changes the range to $[0, 9]$.

// Understanding this relationship is essential for correctly defining and working with inverse functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Summary of Methods for Finding Range`,
//     content: `Six different paths lead to a function's range: algebraic inversion, behavior analysis, graphical reading, family recognition, contextual constraints, and the domain–range swap of an inverse. Which method fits depends on how the function is presented and what is already known about it. The table below collects each approach with the situation that calls for it, how the method works, and a small example — useful as a study guide and as a checklist when a single method does not yield a clean answer.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

//  const introContent = {
//   id: "intro",
//   title: "What Comes Out",
//   content: `The domain tells what goes in. The range tells what comes out. Every function transforms its inputs into outputs, but not every number appears as a result. The squaring function never produces a negative. The sine function never exceeds one. The reciprocal function never reaches zero.

// The range is the complete set of output values — every number the function actually produces as the input varies across the entire domain. Finding it requires understanding not just what the function does at particular points, but what it can and cannot do overall.`
// }




//   const faqQuestions = {
//     q1: {
//       question: "What is the range of a function?",
//       answer: "The range of a function is the set of all output values the function actually produces. As the input varies across the entire domain, the range collects every resulting output. For example, f(x) = x² has range [0, ∞) because squaring any real number produces a non-negative result.",
//     },
//     q2: {
//       question: "What is the difference between range and codomain?",
//       answer: "The codomain is the set where outputs are declared to live, while the range is the set of outputs actually produced. The range is always a subset of the codomain, but they need not be equal. A function is onto (surjective) when the range equals the codomain.",
//     },
//     q3: {
//       question: "How do you find the range of a function algebraically?",
//       answer: "Write y = f(x), then solve for x in terms of y. The values of y for which a real solution x exists in the domain form the range. For f(x) = 1/(x − 3), solving gives x = 3 + 1/y, which requires y ≠ 0, so the range is (−∞, 0) ∪ (0, ∞).",
//     },
//     q4: {
//       question: "How do transformations affect the range of a function?",
//       answer: "Vertical transformations directly affect the range. A vertical translation f(x) + k shifts every value in the range up or down by k. A vertical stretch c·f(x) scales the range by the factor c, and a vertical reflection −f(x) flips the range across zero. Horizontal transformations do not change the range.",
//     },
//     q5: {
//       question: "How does range relate to inverse functions?",
//       answer: "The range of a function becomes the domain of its inverse, and the domain becomes the range of its inverse. For example, g(x) = eˣ has range (0, ∞), so its inverse ln(x) has domain (0, ∞). Understanding this swap is essential for correctly defining and working with inverse functions.",
//     },
//   }

//   const seoData = {
//     title: "Range of a Function | Learn Math Class",
//     description: "Learn what the range of a function is and how to find it using algebraic and graphical methods. Covers interval notation, common functions, transformations, and invertibility.",
//     keywords: keyWords.join(", "),
//     url: "/functions/range",
//     name: "Range of a Function",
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
//         "url": "https://www.learnmathclass.com",
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class",
//         "url": "https://www.learnmathclass.com",
//       },
//       "teaches": [
//         "What the range of a function is and how it differs from the codomain",
//         "How to express range using interval, set-builder, and inequality notation",
//         "How to find range algebraically by solving for x in terms of y",
//         "How to read range from a function's graph by examining vertical extent",
//         "Range patterns for common function types including linear, quadratic, exponential, and trigonometric",
//         "How vertical transformations shift, scale, and reflect the range of a function",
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
//           "item": "https://www.learnmathclass.com",
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Functions",
//           "item": "https://www.learnmathclass.com/functions",
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": seoData.name,
//           "item": `https://www.learnmathclass.com${seoData.url}`,
//         },
//       ],
//     },
//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": [
//         {
//           "@type": "Question",
//           "name": faqQuestions.q1.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q1.answer },
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q2.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q2.answer },
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q3.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q3.answer },
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q4.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q4.answer },
//         },
//         {
//           "@type": "Question",
//           "name": faqQuestions.q5.question,
//           "acceptedAnswer": { "@type": "Answer", "text": faqQuestions.q5.answer },
//         },
//       ],
//     },
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj2Table,
//          obj7Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Range of a Function | Learn Math Class",
//         description: "Learn what the range of a function is and how to find it using algebraic and graphical methods. Covers interval notation, common functions, transformations, and invertibility.",
//         keywords: keyWords.join(", "),
//         url: "/functions/range",
//          name: "Range of a Function"
//       },
//        }
//     }
//    }

// export default function RangePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj7Table,
//   obj8Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Range</h1>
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
import functionRangeDiagrams from '@/app/components/functions/range/functionRangeDiagrams'
import functionTransformationsDiagrams from '@/app/components/functions/transformations/functionTransformationsDiagrams'
import functionInverseDiagrams from '@/app/components/functions/inverse/functionInverseDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import ComparisonTable2 from '@/app/components/infographics/comparison-table/ComparisonTable2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The range is the set of outputs a function actually produces. The page shows how to find it algebraically, by analyzing behavior and from a graph, gives the range of the common function types, explains how transformations change it, and contrasts range with codomain.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="50" x2="72" y2="50" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="24" y1="8" x2="24" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="22" y="12" width="4" height="38" fill="#FAC775"/><path d="M24.0 31.1 L24.6 29.6 L25.2 28.1 L25.8 26.6 L26.4 25.1 L27.0 23.7 L27.6 22.3 L28.2 21.0 L28.8 19.7 L29.4 18.6 L30.0 17.5 L30.6 16.4 L31.2 15.5 L31.8 14.7 L32.4 13.9 L33.0 13.3 L33.6 12.8 L34.2 12.4 L34.8 12.1 L35.4 11.9 L36.0 11.8 L36.6 11.9 L37.2 12.1 L37.8 12.4 L38.4 12.8 L39.0 13.3 L39.6 14.0 L40.2 14.7 L40.8 15.6 L41.4 16.5 L42.0 17.6 L42.6 18.7 L43.2 19.9 L43.8 21.1 L44.4 22.5 L45.0 23.8 L45.6 25.3 L46.2 26.7 L46.8 28.2 L47.4 29.7 L48.0 31.2 L48.6 32.8 L49.2 34.3 L49.8 35.7 L50.4 37.2 L51.0 38.6 L51.6 40.0 L52.2 41.3 L52.8 42.5 L53.4 43.7 L54.0 44.8 L54.6 45.8 L55.2 46.8 L55.8 47.6 L56.4 48.3 L57.0 48.9 L57.6 49.4 L58.2 49.8 L58.8 50.1 L59.4 50.3 L60.0 50.3 L60.6 50.2 L61.2 50.0 L61.8 49.7 L62.4 49.3 L63.0 48.7 L63.6 48.1 L64.2 47.3 L64.8 46.5 L65.4 45.5 L66.0 44.5 L66.6 43.3 L67.2 42.1 L67.8 40.9 L68.4 39.5 L69.0 38.2 L69.6 36.7 L70.2 35.3 L70.8 33.8 L71.4 32.3 L72.0 30.8" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="44" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">all the outputs</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Methods for Finding Range"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"When to use it","type":"text"},{"id":"c2","name":"How it works","type":"text"},{"id":"c3","name":"Quick example","type":"text"}],"items":[{"id":"r1","name":"Algebraic inversion","values":{"c1":"rational, quadratic, or simple radical forms","c2":"solve y = f(x) for x; the y-values giving a real solution form the range","c3":"y = x² → x = ±√y, so y ≥ 0 → range [0, ∞)"}},{"id":"r2","name":"Behavior analysis","values":{"c1":"extrema, monotonicity, or end behavior is clear","c2":"find min/max; check end limits and asymptotes","c3":"continuous, strictly increasing on [a, b] → range [f(a), f(b)]"}},{"id":"r3","name":"Graphical reading","values":{"c1":"graph is given visually","c2":"trace the vertical extent; check solid vs open dots and asymptotes","c3":"curve reaches max y = 5 with a solid dot → 5 is included"}},{"id":"r4","name":"Family recognition","values":{"c1":"function matches a common parent","c2":"look up the family's typical range, then adjust for any transformations","c3":"aˣ has range (0, ∞); shifting up by k gives (k, ∞)"}},{"id":"r5","name":"Contextual constraint","values":{"c1":"applied or physical problems","c2":"constrain by physical meaning — height ≥ 0, probability in [0, 1], etc.","c3":"cost function with $500 startup → range begins at 500"}},{"id":"r6","name":"Inverse swap","values":{"c1":"the inverse is known or easy to identify","c2":"range of f equals domain of f⁻¹","c3":"f = eˣ has range = domain of ln = (0, ∞)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Effect of Transformations on Range"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"If f has range [a, b], then g has range","type":"text"}],"items":[{"id":"r1","name":"Vertical translation","values":{"c1":"g(x) = f(x) + k","c2":"[a + k, b + k] — shifted by k"}},{"id":"r2","name":"Vertical scale, c > 0","values":{"c1":"g(x) = c · f(x)","c2":"[ca, cb] — scaled by c"}},{"id":"r3","name":"Vertical scale, c < 0","values":{"c1":"g(x) = c · f(x)","c2":"[cb, ca] — scaled and reversed"}},{"id":"r4","name":"Vertical reflection","values":{"c1":"g(x) = −f(x)","c2":"[−b, −a] — flipped across 0"}},{"id":"r5","name":"Any horizontal transformation","values":{"c1":"f(x − h), f(bx), f(−x)","c2":"[a, b] — unchanged"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Range of Common Function Types"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function family","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Default range","type":"text"}],"items":[{"id":"r1","name":"Linear (non-constant)","values":{"c1":"f(x) = mx + b, m ≠ 0","c2":"(−∞, ∞)"}},{"id":"r2","name":"Constant","values":{"c1":"f(x) = c","c2":"{c}"}},{"id":"r3","name":"Quadratic, opens up","values":{"c1":"f(x) = ax² + bx + c, a > 0","c2":"[k, ∞), where k is the vertex y-coordinate"}},{"id":"r4","name":"Quadratic, opens down","values":{"c1":"f(x) = ax² + bx + c, a < 0","c2":"(−∞, k]"}},{"id":"r5","name":"Absolute value","values":{"c1":"f(x) = |x|","c2":"[0, ∞)"}},{"id":"r6","name":"Square root","values":{"c1":"f(x) = √x","c2":"[0, ∞)"}},{"id":"r7","name":"Cube root","values":{"c1":"f(x) = ∛x","c2":"(−∞, ∞)"}},{"id":"r8","name":"Exponential","values":{"c1":"f(x) = aˣ, a > 0, a ≠ 1","c2":"(0, ∞)"}},{"id":"r9","name":"Logarithmic","values":{"c1":"f(x) = logₐ(x)","c2":"(−∞, ∞)"}},{"id":"r10","name":"Sine / cosine","values":{"c1":"f(x) = sin(x) or cos(x)","c2":"[−1, 1]"}},{"id":"r11","name":"Tangent","values":{"c1":"f(x) = tan(x)","c2":"(−∞, ∞)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Range Notation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Notation","features":[{"id":"c1","name":"What it represents","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Interval","values":{"c1":"a continuous run of values — brackets include endpoints, parentheses exclude them","c2":"[0, ∞) — all non-negative reals"}},{"id":"r2","name":"Set-builder","values":{"c1":"a property that every y in the range must satisfy","c2":"{y | y ≥ 0} — equivalent to [0, ∞)"}},{"id":"r3","name":"Inequality","values":{"c1":"the bounding condition stated directly","c2":"y ≥ −3, or 0 < y ≤ 5"}},{"id":"r4","name":"Union","values":{"c1":"disconnected pieces joined with ∪","c2":"(−∞, −1] ∪ [1, ∞)"}},{"id":"r5","name":"Discrete set","values":{"c1":"a finite list of explicit values","c2":"{2, 5, 7}"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite", here: "#11" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Find the inverse of a function", href: "/functions/methods/find-inverse", desc: "Check that the function is one-to-one, write $y = f(x)$, swap $x$ and $y$, and solve for $y$.", level: "composite" },
      { skill: "Analyze a function", href: "/functions/methods/analyze-function", desc: "Work through domain, intercepts, symmetry, rise and fall, turning points, end behavior and range in a fixed order.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/functions/range')

  const keyWords=[
    'range of a function',
    'finding range',
    'range vs codomain',
    'range notation',
    'range from graph',
    'range of common functions',
    'range interval notation',
    'output values',
    'range algebraically',
    'range and transformations',
    'function range examples',
    'range and invertibility',
    'set of output values',
    'how to find range of a function',
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: five notation forms for range
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">What it represents</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a continuous run of values — brackets include endpoints, parentheses exclude them</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞) — all non-negative reals</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set-builder</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a property that every y in the range must satisfy</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{y | y ≥ 0} — equivalent to [0, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inequality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the bounding condition stated directly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y ≥ −3, or 0 &lt; y ≤ 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disconnected pieces joined with ∪</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Discrete set</td>
      <td style="padding: 12px 15px; color: #34495e;">a finite list of explicit values</td>
      <td style="padding: 12px 15px; color: #34495e;">{2, 5, 7}</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation (reference): default range for common function families
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function family</th>
      <th style="${tableHeaders.aggregation}">Form</th>
      <th style="${tableHeaders.aggregation}">Default range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear (non-constant)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = mx + b, m ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{c}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic, opens up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ax² + bx + c, a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[k, ∞), where k is the vertex y-coordinate</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic, opens down</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ax² + bx + c, a &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, k]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = |x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cube root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = ∛x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = aˣ, a &gt; 0, a ≠ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithmic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sine / cosine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = sin(x) or cos(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Tangent</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) = tan(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: each vertical transformation's effect on range (horizontals are no-ops)
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Transformation</th>
      <th style="${tableHeaders.aggregation}">Form</th>
      <th style="${tableHeaders.aggregation}">If f has range [a, b], then g has range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical translation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = f(x) + k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[a + k, b + k] — shifted by k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale, c &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = c · f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[ca, cb] — scaled by c</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical scale, c &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = c · f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cb, ca] — scaled and reversed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical reflection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">g(x) = −f(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−b, −a] — flipped across 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Any horizontal transformation</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x − h), f(bx), f(−x)</td>
      <td style="padding: 12px 15px; color: #34495e;">[a, b] — unchanged</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: six methods of finding range
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">When to use it</th>
      <th style="${tableHeaders.summary}">How it works</th>
      <th style="${tableHeaders.summary}">Quick example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic inversion</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rational, quadratic, or simple radical forms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve y = f(x) for x; the y-values giving a real solution form the range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = x² → x = ±√y, so y ≥ 0 → range [0, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Behavior analysis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extrema, monotonicity, or end behavior is clear</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find min/max; check end limits and asymptotes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous, strictly increasing on [a, b] → range [f(a), f(b)]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphical reading</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">graph is given visually</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trace the vertical extent; check solid vs open dots and asymptotes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve reaches max y = 5 with a solid dot → 5 is included</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Family recognition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function matches a common parent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">look up the family&apos;s typical range, then adjust for any transformations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aˣ has range (0, ∞); shifting up by k gives (k, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Contextual constraint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applied or physical problems</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constrain by physical meaning — height ≥ 0, probability in [0, 1], etc.</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cost function with $500 startup → range begins at 500</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inverse swap</td>
      <td style="padding: 12px 15px; color: #34495e;">the inverse is known or easy to identify</td>
      <td style="padding: 12px 15px; color: #34495e;">range of f equals domain of f⁻¹</td>
      <td style="padding: 12px 15px; color: #34495e;">f = eˣ has range = domain of ln = (0, ∞)</td>
    </tr>
  </tbody>
</table>
`


  // Concept introduction (section 1, "What is Range") — template H, open
  // question. Running instance: f(x) = x². Old obj1 text (five paragraphs) is
  // kept in sectionsContent.obj1, unused; the paragraphs and the restricted
  // demo frame with its line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciTriesTable = ciTableOpen(['input x', 'output x²']) +
    ciRow(['−3', '9']) +
    ciRow(['−1', '1'], { shade: true }) +
    ciRow(['0', '0']) +
    ciRow(['0.5', '0.25'], { shade: true }) +
    ciRow(['2', '4'], { last: true }) +
    '</tbody></table>'
  const ciTargetTable = ciTableOpen(['target output y', 'an input with x² = y', 'reached?']) +
    ciRow(['9', '3', 'yes']) +
    ciRow(['5', '√5 ≈ 2.236', 'yes'], { shade: true }) +
    ciRow(['0.25', '0.5', 'yes']) +
    ciRow(['0', '0', 'yes'], { shade: true }) +
    ciRow(['−1', 'none', 'no'], { color: '#a4243b', cols: [1, 2] }) +
    ciRow(['−4', 'none', 'no'], { shade: true, last: true, color: '#a4243b', cols: [1, 2] }) +
    '</tbody></table>'

  const sectionsContent = {

    obj0 : {
  title: `Key Terms`,
  content: `
• [Range](!/functions/definitions#range) — the set of all output values a function actually produces
• [Domain](!/functions/definitions#domain) — the set of all inputs; range and domain together describe the full input-output picture
• [Inverse Function](!/functions/definitions#inverse_function) — the range of $f$ becomes the domain of $f^{-1}$
• [Transformation](!/functions/definitions#transformation) — vertical transformations directly alter the range
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is Range`,
    content: `The range of a function is the set of all output values the function produces. As the input varies across the entire [domain](!/functions/domain), the range collects every resulting output.

Consider $f(x) = x^2$ with domain $(-\\infty, \\infty)$. Squaring any real number produces a non-negative result: $0, 1, 4, 9, 0.25$, and so on. Negative outputs never appear. The range is $[0, \\infty)$.

Consider $g(x) = 2x + 1$ with domain $(-\\infty, \\infty)$. As $x$ takes every real value, $2x + 1$ also takes every real value — there is no output this linear function cannot reach. The range is $(-\\infty, \\infty)$.

The range depends on both the rule and the domain. The same formula with different domains can produce different ranges. If $f(x) = x^2$ is restricted to domain $[1, 3]$, the outputs span from $1^2 = 1$ to $3^2 = 9$, giving range $[1, 9]$.

Range answers the question: what values can this function actually produce? It is the complete collection of outputs, nothing more and nothing less.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Range Notation`,
    lead: `Range borrows every mark [domain notation](!/functions/domain#2) owns — intervals, set-builder, unions — and adds three twists of its own: the output letter, the arrow signature that declares both sets at once, and the braces that list a finite range outright. The table below compares the forms side by side.`,
    inherited: `The interval brackets, set-builder bar and $\\cup$ are owned by [domain notation](!/functions/domain#2); the inequality signs by [inequality notation](!/algebra/inequalities/linear#notation); $f(x)$ by [function notation](!/functions/basics#5).`,
    entries: [
      {
        id: 'y-switch',
        tex: `$\\{y \\mid y \\geq 0\\}$`,
        read: `the set of all y such that y is at least zero`,
        means: `The letter announces the axis: domains speak in $x$, ranges in $y$ — the same set-builder grammar, output side. On a graph the identical interval marks now measure vertical extent, not horizontal.`,
        cases: `Inequality form follows the switch — $y \\geq -3$, $0 < y \\leq 5$; a range like $[0, \\infty)$ carries no letter at all, and only context (or the axis it describes) says whether it lists inputs or outputs.`,
        confusedWith: `A domain statement. $\\{x \\mid x \\geq 0\\}$ and $\\{y \\mid y \\geq 0\\}$ name the same set of numbers — the letter is bookkeeping, not mathematics; what differs is which question the set answers.`,
      },
      {
        id: 'arrow-signature',
        tex: `$f: \\mathbb{R} \\to \\mathbb{R}$`,
        read: `f from R to R`,
        means: `The signature: source set before the arrow, declared target after it — domain and codomain in one line, before any formula appears. **Range vs Codomain** below leans on it: the range lives inside the set the arrow points at, equal to it only for onto functions.`,
        cases: `The general shape $f: A \\to B$ scales to any sets; linear algebra writes transformations the same way, $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ — the [image](!/linear-algebra/transformations/image-kernel#notation) playing the range's role.`,
        sameGlyphElsewhere: `The same arrow means approach in [limit notation](!/calculus/limits/two-sided#notation) — $x \\to a$ is motion toward a value, $f: A \\to B$ a static declaration; nothing approaches anything in a signature.`,
      },
      {
        id: 'roster-braces',
        tex: `$\\{2, 5, 7\\}$`,
        read: `the set containing two, five, and seven`,
        means: `The roster spelling for finite ranges: braces list the outputs outright — exactly these values, nothing between them. The braces are [set-theory marks](!/set-theory/basics); a step function's range is written this way.`,
        cases: `Discreteness is the trigger — a function taking only the values $2$, $5$, $7$ gets the roster, never an interval; mixed cases splice the two: $\\{0\\} \\cup (1, \\infty)$.`,
        confusedWith: `Interval brackets. Three bracket shapes, three species: $\\{2, 7\\}$ is two numbers, $[2, 7]$ every number between, $(2, 7)$ the same minus the endpoints — swapping brace for bracket silently adds infinitely many values.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj3: {
    title: `Range vs Codomain`,
    content: `The codomain is the set where outputs are declared to live. The range is the set of outputs actually produced.

@academic[fact,id:range-subset-of-codomain:The range lies in the codomain
The codomain and the range sound like two names for the set of outputs. The codomain is the set the outputs are declared to lie in; the range is the set of outputs actually produced. Every output lies in the declared set, but some declared values may never be produced: $x^2$ never gives $-1$.
---
builton: Range | /functions/definitions#range
summary: Range $\\subseteq$ codomain; they need not be equal.
===
If a function $f: \\mathbb{R} \\to \\mathbb{R}$ is defined by $f(x) = x^2$, the codomain is all real numbers — that is where outputs are said to land. But the range is only $[0, \\infty)$, because negative numbers never actually appear as outputs.]@

In elementary algebra, the codomain is usually taken to be all real numbers by default, and the focus falls on the range. The distinction becomes important in abstract mathematics, where functions are defined precisely as mappings from domain to codomain.

A function is onto (or surjective) when every element of the codomain is actually achieved — that is, when the range equals the codomain. The function $f(x) = x^3$ from $\\mathbb{R}$ to $\\mathbb{R}$ is onto: every real number is the cube of some real number. The function $f(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not onto: negative numbers are in the codomain but not in the range.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Finding Range Algebraically`,
    content: `One algebraic method for finding range reverses the input-output relationship. Write $y = f(x)$, then solve for $x$ in terms of $y$. The values of $y$ for which this is possible — where a real solution $x$ exists in the domain — form the range.

For $f(x) = 2x + 5$, write $y = 2x + 5$ and solve:

@academic[formula_callout:Finding Range Algebraically
$$x = \\frac{y - 5}{2}$$]@

This produces a real $x$ for every real $y$. The range is $(-\\infty, \\infty)$.

For $f(x) = x^2$, write $y = x^2$ and solve:

@academic[formula_callout:Finding Range Algebraically
$$x = \\pm\\sqrt{y}$$]@

This produces real solutions only when $y \\geq 0$. The range is $[0, \\infty)$.

For $f(x) = \\dfrac{1}{x - 3}$, write $y = \\dfrac{1}{x - 3}$ and solve:

@academic[formula_callout:Finding Range Algebraically
$$x - 3 = \\frac{1}{y}$$]@
@academic[formula_callout:Finding Range Algebraically
$$x = 3 + \\frac{1}{y}$$]@

This requires $y \\neq 0$. The range is $(-\\infty, 0) \\cup (0, \\infty)$.

@academic[pitfall,aside:true,width:35%:Forgetting that a square root is never negative
Solving $y = \\sqrt{x}$ to $x = y^2$ and stopping gives range $(-\\infty, \\infty)$, since every $y$ yields an $x$. Yet $y = -2$ gives $x = 4$, and $\\sqrt{4} = 2$, not $-2$. The range is $[0, \\infty)$.
[Read more](!#pitfall-forgetting-that-a-square-root-is-never-negative)]@

Radical functions need one extra step in this method. Solving $y = \\sqrt{x - 1}$ for $x$ means squaring both sides, which gives $x = y^2 + 1$, a formula that produces a real $x$ for every real $y$. The squared equation and the original are not the same statement: the original also carries the sign of the square root, which the solved form no longer shows.

The method works well for rational, quadratic, and simple radical functions. For more complex functions, other approaches may be needed.

For step-by-step results on your own function, use the [range calculator](https://functionsexplorer.com/calculators/range) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Finding Range by Analyzing Behavior`,
    content: `Understanding how a function behaves — its extrema, its trends, its limits — reveals its range without explicit algebraic solving.

A continuous function on an interval with an absolute minimum $m$ and no upper bound has range $[m, \\infty)$. Such a function with an absolute maximum $M$ and no lower bound has range $(-\\infty, M]$. A function bounded both above and below has range contained in some interval $[m, M]$.

Monotonic functions — those that only increase or only decrease — are easier to analyze. A continuous, strictly increasing function on domain $[a, b]$ has range $[f(a), f(b)]$. A continuous, strictly decreasing function on $[a, b]$ has range $[f(b), f(a)]$.

@academic[pitfall,aside:true,width:35%:Using only the endpoint outputs
Taking $f(x) = x^2$ on $[-1, 3]$ to have range $[f(-1), f(3)] = [1, 9]$ misses the vertex inside the interval, where $f(0) = 0$. The range is $[0, 9]$.
[Read more](!#pitfall-using-only-the-endpoint-outputs)]@

On a restricted domain $[a, b]$, the two endpoint outputs $f(a)$ and $f(b)$ always belong to the range, since both endpoints are inputs. What lies between them depends on how the function moves across the interval: it may rise steadily, fall steadily, or turn one or more times before it reaches the far end.

End behavior determines whether the range extends to infinity. If $f(x) \\to \\infty$ as $x \\to \\infty$, the range has no upper bound. If $f(x) \\to -\\infty$ as $x \\to -\\infty$, the range has no lower bound.


Horizontal asymptotes suggest range boundaries. If $f(x) \\to 2$ as $x \\to \\infty$, the value $2$ is approached but may or may not be achieved. Whether $2$ is in the range requires further analysis — checking if any $x$ actually produces $f(x) = 2$.

A lower bound that is approached but never reached leaves the range open at that end. The exponential $2^x$ behaves this way at $0$: its outputs get smaller than any positive number, yet $0$ itself never appears, so its range is written $(0, \\infty)$, with a parenthesis.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Finding Range from Graph`,
    content: `When a function is presented graphically, the range is read as the vertical extent — the set of $y$-values that the graph actually reaches.

Trace the graph and observe: what is the lowest point? What is the highest point? Does the graph extend upward or downward without bound?

Solid dots at endpoints indicate included values. If the highest point on the graph is a solid dot at $y = 5$, then $5$ is in the range. Use a bracket.


Open dots indicate excluded values. If the graph approaches but never reaches $y = 5$, the range excludes $5$. Use a parenthesis.

Horizontal asymptotes mark values the function approaches but typically does not achieve. A graph approaching $y = 0$ as $x \\to \\infty$ suggests $0$ is a boundary of the range, likely excluded.

Gaps in the graph vertically appear as values of $y$ with no corresponding point on the curve. If no point on the graph has $y$-coordinate $3$, then $3$ is not in the range.

For functions on restricted domains, check only the portion of the graph over that domain. The range may be smaller than the range on the natural domain.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Range of Common Function Types`,
    content: `Each function family has characteristic range patterns.

Linear functions $f(x) = mx + b$ with $m \\neq 0$ have range $(-\\infty, \\infty)$. The line extends infinitely up and down. Constant functions $f(x) = c$ have range $\\{c\\}$, a single value.

Quadratic functions $f(x) = ax^2 + bx + c$ have range $[k, \\infty)$ when $a > 0$ and $(-\\infty, k]$ when $a < 0$, where $k$ is the $y$-coordinate of the vertex.

@academic[pitfall,aside:true,width:35%:Taking the constant term as the vertex height
For $f(x) = x^2 - 4x + 1$, reading the range as $[1, \\infty)$ uses $f(0) = 1$, the $y$-intercept. The vertex is at $x = 2$, with $f(2) = 4 - 8 + 1 = -3$, so the range is $[-3, \\infty)$.
[Read more](!#pitfall-taking-the-constant-term-as-the-vertex-height)]@

For a quadratic in standard form, the vertex height $k$ does not appear in the formula; it has to be computed. The vertex sits at $x = -\\dfrac{b}{2a}$, and substituting that input back into $f$ gives its height. Completing the square reaches the same number by rewriting the function as $a(x - h)^2 + k$.

Absolute value functions $f(x) = |x|$ have range $[0, \\infty)$. The output is never negative.

Square root functions $f(x) = \\sqrt{x}$ have range $[0, \\infty)$. Cube root functions $f(x) = \\sqrt[3]{x}$ have range $(-\\infty, \\infty)$.

Exponential functions $f(x) = a^x$ with $a > 0$, $a \\neq 1$ have range $(0, \\infty)$. Outputs are always positive but never zero.

Logarithmic functions $f(x) = \\log_a(x)$ have range $(-\\infty, \\infty)$. Every real number is a possible output.

Sine and cosine have range $[-1, 1]$. Tangent has range $(-\\infty, \\infty)$.

These patterns provide quick answers for standard functions and anchor the analysis for [transformed](!/functions/transformations) versions. The table below collects every common family with its form and default range — useful as a lookup card.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Effect of Transformations on Range`,
    content: `[Transformations](!/functions/transformations) modify a function's graph, and vertical transformations directly affect the range.

Vertical translation shifts the range. If $f(x)$ has range $[a, b]$, then $f(x) + k$ has range $[a + k, b + k]$. Adding $3$ to a function shifts its entire range up by $3$.

Vertical stretch and compression scale the range. If $f(x)$ has range $[a, b]$, then $c \\cdot f(x)$ has range $[ca, cb]$ when $c > 0$, and $[cb, ca]$ when $c < 0$ (the interval reverses).

Vertical reflection flips the range. If $f(x)$ has range $[a, b]$, then $-f(x)$ has range $[-b, -a]$. A function with range $[0, \\infty)$ becomes a function with range $(-\\infty, 0]$.

Horizontal transformations — shifts, stretches, reflections in the $y$-axis — do not change the range directly. They change which $x$-values produce which outputs, but not the collection of outputs itself. A horizontal shift moves the graph left or right without altering its vertical extent.

@academic[pitfall,aside:true,width:35%:Shifting before scaling
For $g(x) = 2\\sin(x) + 5$, adding $5$ to $[-1, 1]$ first and then doubling gives $[8, 12]$. Each output is $2y + 5$ with $y$ in $[-1, 1]$, running from $2(-1) + 5 = 3$ to $2(1) + 5 = 7$: the range is $[3, 7]$.
[Read more](!#pitfall-shifting-before-scaling)]@

Combining transformations requires tracking each effect. For $g(x) = 2f(x - 3) + 5$, the range of $f$ is first scaled by $2$, then shifted up by $5$. The horizontal shift by $3$ does not affect the range.

The table below collects each vertical transformation's effect on a known range $[a, b]$, with horizontal transformations listed as a single row to make explicit that they leave the range untouched.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Range from Context`,
    content: `In applications, the range carries physical meaning and may be constrained by real-world limits.

A function modeling height produces only non-negative outputs. A ball thrown upward cannot have negative height (assuming ground level is zero). The range is bounded below by $0$ and above by the maximum height reached.

A function modeling population produces non-negative integers — or non-negative real numbers if continuous approximation is acceptable. Population cannot be negative, and zero means extinction.

Probabilities lie between $0$ and $1$ inclusive. A function giving probability as output has range contained in $[0, 1]$.

Percentages lie between $0$ and $100$. Temperatures may have physical lower bounds (absolute zero) or practical bounds from the context.

Context can also reveal the range conceptually. If $C(x)$ represents the cost of producing $x$ items and includes a fixed startup cost of 500 dollars, then the range begins at $500$ or higher, not at zero.

Interpreting the range means translating mathematical bounds into real-world meaning. "The range is $\\{0, 1, \\ldots, 255\\}$" might mean "the brightness level varies from completely dark to maximum intensity."`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Range and Invertibility`,
    content: ``,
  contentAfterRule1: `

This swap is fundamental to understanding inverse functions.

If $f(x) = x^2$ with domain $[0, \\infty)$ has range $[0, \\infty)$, then its inverse $f^{-1}(x) = \\sqrt{x}$ has domain $[0, \\infty)$ and range $[0, \\infty)$.

If $g(x) = e^x$ with domain $(-\\infty, \\infty)$ has range $(0, \\infty)$, then its inverse $g^{-1}(x) = \\ln(x)$ has domain $(0, \\infty)$ and range $(-\\infty, \\infty)$.

The swap is symmetric and complete. Every output of $f$ is an input of $f^{-1}$. Every input of $f$ is an output of $f^{-1}$.

When a function is not one-to-one on its natural domain, restricting the domain restricts the range as well. The function $f(x) = x^2$ on $(-\\infty, \\infty)$ has range $[0, \\infty)$. Restricting to domain $[0, \\infty)$ keeps the range as $[0, \\infty)$. Restricting to domain $[-3, 0]$ changes the range to $[0, 9]$.

Understanding this relationship is essential for correctly defining and working with inverse functions.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Summary of Methods for Finding Range`,
    content: `Six different paths lead to a function's range: algebraic inversion, behavior analysis, graphical reading, family recognition, contextual constraints, and the domain–range swap of an inverse. Which method fits depends on how the function is presented and what is already known about it. The table below collects each approach with the situation that calls for it, how the method works, and a small example — useful as a study guide and as a checklist when a single method does not yield a clean answer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when finding the range of a function. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip claims outputs the function never reaches, or misses some it does. A square root is never negative, a minimum can lie inside the interval rather than at its ends, the vertex height comes from $f$ at the vertex and not from the constant term, and $2\\sin(x) + 5$ doubles before it adds. Substituting back, or evaluating at the turning points and at the extremes of the parent function, catches each slip.`,
    link: '',
  },

  faq: {
    title: `Range FAQ`,
  },
}

 const introContent = {
  id: "intro",
  title: "What Comes Out",
  content: `The domain tells what goes in. The range tells what comes out. Every function transforms its inputs into outputs, but not every number appears as a result. The squaring function never produces a negative. The sine function never exceeds one. The reciprocal function never reaches zero.

The range is the complete set of output values — every number the function actually produces as the input varies across the entire domain. Finding it requires understanding not just what the function does at particular points, but what it can and cannot do overall.`
}




// FAQ pass 2026-10-31: cut "How does shifting a graph vertically change its
// range?" (restates the h2 Effect of Transformations on Range; transformations
// asks the same). Kept the other three. Added the asymptote height in the
// range, endpoint outputs on [a, b] (pitfall box) and the polynomial with
// range (0, infinity) (fact box), all under Finding Range by Analyzing Behavior.
const faqQuestions = {
  obj1: {
    question: "Why is the range harder to find than the domain?",
    answer: "Because the domain is read off the formula directly by excluding what breaks it, while the range asks what values the function actually reaches, which depends on its whole behaviour. There is no single mechanical rule. You usually have to reason from the graph, from known shapes, or by solving for the input.",
    sectionId: "1"
  },
  obj2: {
    question: "What is the range of a quadratic function?",
    answer: "Everything from the vertex upward if the parabola opens up, and everything from the vertex downward if it opens down. The vertex supplies the single boundary value, and the sign of the leading coefficient decides which side is kept. This is why finding the vertex is the whole job for quadratics.",
    sectionId: "7"
  },
  obj3: {
    question: "Is the range of a function always all real numbers?",
    answer: "No. Only certain families reach every real value, such as odd-degree polynomials and the logarithm. Squaring never produces a negative, exponentials never reach zero, and sine stays between −1 and 1. The range depends entirely on the shape of the function, so it must be worked out rather than assumed.",
    sectionId: "7"
  },
  obj4: {
    question: "Is a horizontal asymptote ever part of the range?",
    answer: "Sometimes. The asymptote describes the ends of the graph, and the curve may still pass through that height elsewhere. $e^x$ never reaches its asymptote $y = 0$, so its range is $(0, \\infty)$. But $\\frac{x}{x^2 + 1}$ also levels off toward $y = 0$ and equals $0$ at $x = 0$, so its range is $[-\\frac{1}{2}, \\frac{1}{2}]$, with $0$ inside. Solving $f(x) = L$ for the asymptote height $L$ decides each case.",
    sectionId: "5"
  },
  obj5: {
    question: "Is the range on [a, b] always the interval between f(a) and f(b)?",
    answer: "No, only for a continuous function that rises the whole way or falls the whole way. A function that turns inside the interval can go above or below both ends: $x^2$ on $[-1, 3]$ has $f(-1) = 1$ and $f(3) = 9$, yet its vertex gives $f(0) = 0$, so the range is $[0, 9]$, not $[1, 9]$. The safe method compares the endpoint outputs with the output at every turning point inside.",
    sectionId: "5"
  },
  obj6: {
    question: "Can a polynomial have range $(0, \\infty)$?",
    answer: "Not in one variable, but in two it can. A one-variable polynomial is constant, takes every real value (odd degree), or reaches a lowest or highest value (even degree), so its range is $\\{c\\}$, $\\mathbb{R}$, $[m, \\infty)$ or $(-\\infty, M]$. $x^2 + (xy - 1)^2$ is never $0$, since $x = 0$ leaves $1$ and $x \\neq 0$ makes $x^2 > 0$, yet $y = \\frac{1}{x}$ with $x \\to 0$ drives it toward $0$: its range is $(0, \\infty)$.",
    sectionId: "5"
  }
}

  const seoData = {
    title: "Range of a Function | Learn Math Class",
    description: "Learn what the range of a function is and how to find it using algebraic and graphical methods. Covers interval notation, common functions, transformations, and invertibility.",
    keywords: keyWords.join(", "),
    url: "/functions/range",
    name: "Range of a Function",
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
        "url": "https://www.learnmathclass.com",
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class",
        "url": "https://www.learnmathclass.com",
      },
      "teaches": [
        "What the range of a function is and how it differs from the codomain",
        "How to express range using interval, set-builder, and inequality notation",
        "How to find range algebraically by solving for x in terms of y",
        "How to read range from a function's graph by examining vertical extent",
        "Range patterns for common function types including linear, quadratic, exponential, and trigonometric",
        "How vertical transformations shift, scale, and reflect the range of a function",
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
          "item": "https://www.learnmathclass.com",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Functions",
          "item": "https://www.learnmathclass.com/functions",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": seoData.name,
          "item": `https://www.learnmathclass.com${seoData.url}`,
        },
      ],
    },
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpRestrictedRange = {
    kind: 'pieces', svgTitle: 'x^2 on the domain [1, 3] has range [1, 9]', xRange: [-1, 4], yRange: [-1, 11], yStep: 2,
    pieces: [{ fn: (x) => x * x, from: 1, to: 3, ends: ['closed', 'closed'], color: 'f', ghost: [[-1, 1], [3, 3.3]], label: { text: 'f(x) = x² on [1, 3]', x: 2.15, y: 4.6, pos: 'e' } }],
    yBars: [{ from: 1, to: 9, color: 'r', label: 'range [1, 9]', labelY: 5 }],
    notes: [{ x: 1, y: 1, text: '(1, 1)', pos: 'nw', color: 'f' }, { x: 3, y: 9, text: '(3, 9)', pos: 'w', color: 'f' }, { x: 2, y: 0.3, text: 'domain [1, 3]', pos: 'n', color: 'g' }],
    caption: 'Same rule, smaller domain: the outputs fill exactly [1, 9]',
  };

  const conceptIntroFigures = {
    triesTable: ciTriesTable,
    targetTable: ciTargetTable,
  };

  const demoUnits = {
    fromGraph: demoUnitFrame({
      svg: functionRangeDiagrams.quadratic,
      caption: 'f(x) = x&#178;: range [0, &#8734;) read off the y-axis',
      text: 'The shaded band on the vertical axis marks the heights the curve actually reaches: from the vertex at 0, included as a closed dot, upward without bound, and nothing below. Range is the vertical shadow of the graph. Switch to sin x and watch the band shrink to [&#8722;1, 1] on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    absolute: demoUnitFrame({
      svg: functionRangeDiagrams.absolute,
      caption: 'f(x) = |x|: outputs from 0 upward',
      text: 'The V never dips below the axis, so its vertical band starts at 0 with a closed dot and runs upward: the same range as the parabola although the shape is different. Families with a minimum share this pattern; families with a horizontal asymptote, like e&#710;x, have an open endpoint instead. Compare them on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    shift: demoUnitFrame({
      svg: functionTransformationsDiagrams.k,
      caption: 'g(x) = f(x) + 3: the parabola and its range move up by 3',
      text: 'Adding 3 to every output lifts the whole graph by 3, so the range [0, &#8734;) of x&#178; becomes [3, &#8734;): vertical transformations act directly on the range. A horizontal shift would leave the range alone. Move the parameter k and watch the lowest point rise and fall on the',
      href: '/functions/visual-tools/transformations',
      linkText: 'transformations explorer',
    }),
    restricted: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRestrictedRange),
      caption: 'The domain shapes the range',
      text: 'The section\'s third example: the rule x&#178; kept only on the domain [1, 3] (solid), with the rest of the parabola faint. The outputs start at f(1) = 1 and end at f(3) = 9, both reached, so the range is the closed interval [1, 9] marked on the y-axis, far smaller than the [0, &#8734;) of the full parabola.',
    }),
    cubicOnto: demoUnitFrame({
      svg: functionRangeDiagrams.cubic,
      caption: 'f(x) = x&#179;: the range is the whole codomain',
      text: 'The band on the y-axis covers every height: each real number is the cube of some real number, so the range of x&#179; equals its codomain &#8477; and the function is onto. For x&#178;, by contrast, the band stops at 0 and the negative half of the codomain is never reached. Compare the two on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    reciprocalGap: demoUnitFrame({
      svg: functionRangeDiagrams.reciprocal,
      caption: 'f(x) = 1/x: every output except 0',
      text: 'Solving y = 1/x for x gives x = 1/y, which works for every y except 0, and the graph agrees: the band covers the whole y-axis with a single open dot at 0. The section\'s 1/(x &#8722; 3) is this curve moved 3 to the right, which leaves the heights, and so the range (&#8722;&#8734;, 0) &#8746; (0, &#8734;), unchanged. See it on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    asymptoteEdge: demoUnitFrame({
      svg: functionRangeDiagrams.exponential,
      caption: 'f(x) = e&#710;x: approaching 0, never reaching it',
      text: 'e&#710;x only increases, and as x runs left its outputs sink toward the horizontal asymptote y = 0 without ever arriving. So 0 is the edge of the range but not part of it: the band is (0, &#8734;), with an open dot at 0. The asymptote marks the boundary; the open dot records that it is never achieved. Compare bounded and unbounded families on the',
      href: '/functions/visual-tools/range',
      linkText: 'range explorer',
    }),
    swap: demoUnitFrame({
      svg: functionInverseDiagrams.exponential,
      caption: 'e&#710;x and ln x: range and domain trade places',
      text: 'The outputs of e&#710;x fill (0, &#8734;); reflected in the dashed line y = x, those same values become the inputs of ln x, whose domain is (0, &#8734;). In the other direction, every real input of e&#710;x reappears as an output of ln x, so its range is all of &#8477;. Watch the swap for other pairs on the',
      href: '/functions/visual-tools/inverse-function',
      linkText: 'inverse function explorer',
    }),
  };

  const rangeByTypeOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Ranges of the common families',
    preface: 'Knowing the family tells you the range before any calculation. Here is the range of each common function type.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Recognise the family first',
    conclusion: 'Identify the family, read off its basic range, then adjust for any [transformations](!/functions/transformations).',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Range by function type', children: [
        { id: 'alg', name: 'Polynomial and absolute value', children: [
          { id: 'const', name: 'Constant', def: 'f(x) = c', example: '{c}' },
          { id: 'lin', name: 'Linear', def: 'mx + b, m ≠ 0', example: '(−∞, ∞)' },
          { id: 'qup', name: 'Quadratic, a > 0', def: 'vertex at height k', example: '[k, ∞)' },
          { id: 'qdn', name: 'Quadratic, a < 0', def: 'vertex at height k', example: '(−∞, k]' },
          { id: 'abs', name: 'Absolute value', def: '|x|', example: '[0, ∞)' },
        ] },
        { id: 'rt', name: 'Roots', children: [
          { id: 'sqrt', name: 'Square root', def: '√x', example: '[0, ∞)' },
          { id: 'cbrt', name: 'Cube root', def: '∛x', example: '(−∞, ∞)' },
        ] },
        { id: 'el', name: 'Exponential and logarithmic', children: [
          { id: 'exp', name: 'Exponential', def: 'aˣ', example: '(0, ∞)' },
          { id: 'log', name: 'Logarithmic', def: 'logₐ x', example: '(−∞, ∞)' },
        ] },
        { id: 'tg', name: 'Trigonometric', children: [
          { id: 'sincos', name: 'Sine and cosine', example: '[−1, 1]' },
          { id: 'tan', name: 'Tangent', example: '(−∞, ∞)' },
        ] },
      ] },
    ],
  };

  // DecisionMaker + DecisionWalker (obj11): range-method-decision
  const rangeMethodDecision = {
    header: {
      kicker: 'finding the range',
      title: 'Which method for the range?',
      lede: 'How the function is presented, and what is already known about it, picks the method.',
    },
    start: 'graph',
    nodes: {
      graph: { question: 'Is the graph given?', answers: [
        { label: 'yes', to: 'graphical' },
        { label: 'no', to: 'context' },
      ] },
      context: { question: 'An applied or physical problem?', answers: [
        { label: 'yes', to: 'constraint' },
        { label: 'no', to: 'inverse' },
      ] },
      inverse: { question: 'Is the inverse known or easy to find?', answers: [
        { label: 'yes', to: 'swap' },
        { label: 'no', to: 'family' },
      ] },
      family: { question: 'Does it match a common parent?', hint: 'possibly shifted or stretched', answers: [
        { label: 'yes', to: 'parent' },
        { label: 'no', to: 'solve' },
      ] },
      solve: { question: 'Can y = f(x) be solved for x?', hint: 'rational, quadratic, simple radical forms', answers: [
        { label: 'yes', to: 'inversion' },
        { label: 'no', to: 'behavior' },
      ] },
    },
    outcomes: {
      graphical: { title: 'Read it from the graph', action: 'trace the vertical extent; check solid and open dots, and asymptotes', link: { label: 'Range from a graph', href: '/functions/range#6' } },
      constraint: { title: 'Constrain by meaning', action: 'height ≥ 0, probability in [0, 1], and so on', example: 'a cost with a 500-dollar start-up: the range begins at 500', link: { label: 'Range from context', href: '/functions/range#9' } },
      swap: { title: 'Swap with the inverse', action: 'the range of f is the domain of f⁻¹', example: 'eˣ: range = domain of ln = (0, ∞)', link: { label: 'Range and invertibility', href: '/functions/range#10' } },
      parent: { title: 'Look up the family', action: "take the parent's range, then adjust for the transformations", example: 'aˣ has range (0, ∞); shifting up by k gives (k, ∞)', link: { label: 'Common function types', href: '/functions/range#7' } },
      inversion: { title: 'Solve for x', action: 'the y-values that give a real x form the range', example: 'y = x² → x = ±√y, so y ≥ 0', link: { label: 'Finding range algebraically', href: '/functions/range#4' } },
      behavior: { title: 'Analyze the behavior', action: 'find the minimum and maximum; check end limits and asymptotes', link: { label: 'Analyzing behavior', href: '/functions/range#5' } },
    },
  };

  // ComparisonTable2 (obj3): range-codomain-comparison
  const rangeCodomainComparison = {
    kicker: 'range',
    title: 'Range and codomain, side by side',
    intro: 'Where outputs are allowed to land, and where they actually land.',
    tallyLabel: 'compared',
    subjects: [
      { name: 'Codomain' },
      { name: 'Range' },
    ],
    features: [
      { label: 'What it is', values: ['the set where outputs are declared to live', 'the set of outputs actually produced'] },
      { label: 'Fixed by', values: ['the definition $f: A \\to B$', 'the rule of the function'] },
      { label: 'Squaring on the reals', values: ['$\\mathbb{R}$', '$[0, \\infty)$'],
        note: 'Negative numbers are in the codomain but never appear as outputs.' },
      { label: 'Cubing on the reals', values: ['$\\mathbb{R}$', '$\\mathbb{R}$'],
        note: 'Every real number is the cube of some real number, so the range fills the codomain: the function is onto.' },
      { label: 'In elementary algebra', values: ['usually all real numbers, by default', 'the set that is actually asked for'] },
    ],
    footnote: 'The range is always a subset of the codomain; the two are equal exactly when the function is onto.',
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'forgetting-that-a-square-root-is-never-negative', name: `Forgetting that a square root is never negative`, errorAt: 1,
        what: `The algebraic method is applied to a radical function: the equation $y = f(x)$ is squared to solve for $x$, and the range is read from the solved form alone. Squaring hides the fact that a square root only produces non-negative outputs.`,
        wrong: [`$y = \\sqrt{x}$ gives $x = y^2$.`, `This produces a real $x$ for every real $y$, so the range is given as $(-\\infty, \\infty)$.`],
        right: [`$y = \\sqrt{x}$ gives $x = y^2$.`, `The original equation also requires $y \\geq 0$, because $\\sqrt{x}$ is never negative. Every $y \\geq 0$ is reached, at $x = y^2$, so the range is $[0, \\infty)$.`],
        why: `The solved form looks like the end of the method, and squaring both sides feels like a harmless step. It is not reversible: $y = 2$ and $y = -2$ both square to $4$.`,
        check: `Substitute the solved $x$ back into the original function. For $y = -2$, $x = 4$, and $\\sqrt{4} = 2$, not $-2$, so $-2$ is not in the range.` },
      { id: 'using-only-the-endpoint-outputs', name: `Using only the endpoint outputs`, errorAt: 0,
        what: `On a restricted domain $[a, b]$, the range is taken to be the interval between $f(a)$ and $f(b)$. That rule holds for monotonic functions only; a function that turns inside the interval can go higher or lower than both endpoints.`,
        wrong: [`$f(x) = x^2$ on $[-1, 3]$ has $f(-1) = 1$ and $f(3) = 9$, so the range is given as $[1, 9]$.`],
        right: [`The parabola falls from $x = -1$ to its vertex at $x = 0$ and then rises to $x = 3$. The lowest output is $f(0) = 0$ and the highest is $f(3) = 9$, so the range is $[0, 9]$.`],
        why: `The endpoint rule is quick and correct for the increasing and decreasing functions it is usually taught with, and a sketch is often skipped.`,
        check: `Look for turning points inside the interval. Compare the outputs there with the endpoint outputs, and take the smallest and largest of all of them.` },
      { id: 'taking-the-constant-term-as-the-vertex-height', name: `Taking the constant term as the vertex height`, errorAt: 0,
        what: `For a quadratic $ax^2 + bx + c$, the number $c$ is used as the boundary of the range. But $c = f(0)$ is the $y$-intercept, and the boundary of the range is the height of the vertex.`,
        wrong: [`$f(x) = x^2 - 4x + 1$ opens upward, and its range is given as $[1, \\infty)$.`],
        right: [`The vertex is at $x = -\\dfrac{-4}{2 \\cdot 1} = 2$, and $f(2) = 4 - 8 + 1 = -3$. The range is $[-3, \\infty)$. Completing the square agrees: $x^2 - 4x + 1 = (x - 2)^2 - 3$.`],
        why: `In vertex form $a(x - h)^2 + k$ the constant at the end is the vertex height, and that reading is carried over to standard form, where the constant means something else.`,
        check: `Evaluate the function at one more input, such as the vertex. Here $f(2) = -3$ is an output below $1$, so $[1, \\infty)$ cannot be the range.` },
      { id: 'shifting-before-scaling', name: `Shifting before scaling`, errorAt: 1,
        what: `When a function is both stretched and shifted vertically, the shift is applied to the range first and the stretch second. The stretch then scales the shift as well.`,
        wrong: [`For $g(x) = 2\\sin(x) + 5$,`, `The range $[-1, 1]$ of $\\sin$ is shifted to $[4, 6]$ and then doubled to $[8, 12]$.`],
        right: [`For $g(x) = 2\\sin(x) + 5$,`, `The formula doubles each output and then adds $5$. Doubling gives $[-2, 2]$, and adding $5$ gives $[3, 7]$.`],
        why: `The $+5$ is the easiest part of the formula to spot, so it is handled first, without checking the order in which the formula actually acts on an output.`,
        check: `Compute the outputs at the extremes of the parent. $\\sin(x) = 1$ gives $2(1) + 5 = 7$, and $\\sin(x) = -1$ gives $2(-1) + 5 = 3$; $12$ never appears.` },
    ],
  };

  // Procedure rollout 2026-11-14: Finding a range by solving for the input (obj4).
  const rangeAlgebraicSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$f(x) = \\dfrac{1}{x - 3}$',
      rows: [
        { step: 'Write $y = f(x)$', example: '$y = \\dfrac{1}{x - 3}$' },
        { step: 'Solve for $x$ in terms of $y$', example: '$x = 3 + \\dfrac{1}{y}$' },
        { step: 'Find the values of $y$ that give a real $x$', example: '$y \\neq 0$' },
        { step: 'Those values form the range', example: '$(-\\infty, 0) \\cup (0, \\infty)$' },
      ],
    },
  };

   return {
      props:{
        pageTheorems,
    rangeAlgebraicSteps,
    pitfallData,
    rangeCodomainComparison,
    rangeMethodDecision,
    rangeByTypeOutline,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj2Table,
         obj7Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Range of a Function | Learn Math Class",
        description: "Learn what the range of a function is and how to find it using algebraic and graphical methods. Covers interval notation, common functions, transformations, and invertibility.",
        keywords: keyWords.join(", "),
        url: "/functions/range",
         name: "Range of a Function"
      },
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function RangePage({ pageTheorems,  rangeAlgebraicSteps, pitfallData,rangeCodomainComparison, rangeMethodDecision, rangeByTypeOutline, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj7Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Which numbers can come out of f(x) = x²?`,
        content: [
          `Can it give $5$? $0.25$? $-1$? The formula says what to do with an input, but not which outputs are possible.`,
        ],
      },
      {
        id: 'deadend',
        kind: 'instance',
        tone: 'break',
        lead: `Trying inputs one at a time never settles it.`,
        content: [
          `Plug in a few numbers and record what comes out. Every new input gives another output, but no list of inputs can be finished — there are infinitely many — so the list can never show that some value is missing.`,
          ciTable('triesTable'),
        ],
      },
      {
        id: 'approach',
        lead: `Turn the question around: pick an output and ask whether some input reaches it.`,
        content: [
          `Instead of throwing darts and noting where they land, choose a target and check whether it can be hit. For $x^2 = y$ that means looking for a number whose square is $y$.`,
          ciTable('targetTable'),
          `Every target from $0$ upward is reached, by its square root; every negative target is missed, because no square is negative.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [range](!/functions/definitions#range) of a function is the set of all outputs it actually produces as the input runs through the domain.`,
        footer: `So the range of $f(x) = x^2$ on all real numbers is $[0, \\infty)$.`,
      },
      {
        id: 'kind',
        lead: `A range is a set of numbers, and it depends on both the rule and the domain.`,
        content: [
          `The range of a function is the set of all output values the function produces. As the input varies across the entire [domain](!/functions/domain), the range collects every resulting output.`,
          `Consider $f(x) = x^2$ with domain $(-\\infty, \\infty)$. Squaring any real number produces a non-negative result: $0, 1, 4, 9, 0.25$, and so on. Negative outputs never appear. The range is $[0, \\infty)$.`,
          `Consider $g(x) = 2x + 1$ with domain $(-\\infty, \\infty)$. As $x$ takes every real value, $2x + 1$ also takes every real value — there is no output this linear function cannot reach. The range is $(-\\infty, \\infty)$.`,
          `The range depends on both the rule and the domain. The same formula with different domains can produce different ranges. If $f(x) = x^2$ is restricted to domain $[1, 3]$, the outputs span from $1^2 = 1$ to $3^2 = 9$, giving range $[1, 9]$.`,
          <div key={'unit-restricted'} dangerouslySetInnerHTML={{ __html: demoUnits.restricted }} />,
          `Change the domain and the range changes with it, even when the rule stays the same.`,
          `Range answers the question: what values can this function actually produce? It is the complete collection of outputs, nothing more and nothing less.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The table is persuasive, but six targets are not a proof.`,
        content: `It checked six values. To be sure of $[0, \\infty)$, it must be shown that every $y \\geq 0$ is reached (take $x = \\sqrt{y}$) and that no negative $y$ ever is (a square is never negative). Arguments of that kind are what [finding the range algebraically](!/functions/range#4) is about.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers range notation, range versus codomain, finding the range algebraically, by behaviour and from a graph, and the ranges of common function types.`,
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
            current={'/functions/range'}
          />,
          <DiagramFrame
            key={'feature-matrix-range-range-notation-matrix'}
            id="range-range-notation-matrix"
            title="Range Notation"
            source="/functions/range"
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
          <div key={'unit-cubicOnto'} dangerouslySetInnerHTML={{ __html: demoUnits.cubicOnto }} />,
          `Onto means the range leaves no part of the codomain unused.`,
          `The two sets side by side, with the squaring and cubing examples from this section.`,
          <DiagramFrame
            key={'obj3-comparison'}
            id="range-codomain-comparison"
            title="Range and codomain, side by side"
            source="/functions/range"
          >
            <ComparisonTable2 data={rangeCodomainComparison} />
          </DiagramFrame>,
          `The two example rows are the whole story: with squaring the range falls short of the codomain, with cubing it fills it. Whether a function is onto is a question about the codomain as much as about the rule, and in elementary algebra, where the codomain is all of $\\mathbb{R}$ by default, the range is the set worth finding.`,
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
            id="range-algebraic-steps"
            title="Finding a range by solving for the input"
            source="/functions/range"
            before={"The method on the third function of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={rangeAlgebraicSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-reciprocalGap'} dangerouslySetInnerHTML={{ __html: demoUnits.reciprocalGap }} />,
          `Whatever value of y makes the solved equation impossible is the value missing from the range.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-asymptoteEdge'} dangerouslySetInnerHTML={{ __html: demoUnits.asymptoteEdge }} />,
          `A horizontal asymptote is a candidate boundary; whether it is included has to be checked separately.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-fromGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.fromGraph }} />,
          `Gaps in the band are the outputs the function never produces.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-range-range-common-function-types-matrix'}
            id="range-range-common-function-types-matrix"
            title="Range of Common Function Types"
            source="/functions/range"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-absolute'} dangerouslySetInnerHTML={{ __html: demoUnits.absolute }} />,
          `Recognising the family is often the fastest route to the range.`,
          <DiagramFrame
            key={'obj7-diagram'}
            id="range-by-type-outline"
            title="Range of each common function type"
            source="/functions/range"
          >
            <TaxonomyOutline data={rangeByTypeOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
            key={'feature-matrix-range-effect-transformations-range-matrix'}
            id="range-effect-transformations-range-matrix"
            title="Effect of Transformations on Range"
            source="/functions/range"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-shift'} dangerouslySetInnerHTML={{ __html: demoUnits.shift }} />,
          `Reflection in the x-axis is the vertical transformation that turns the range upside down.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          `@academic[punchline:A formula says which outputs are possible; the situation decides which of them can actually occur.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-inverse-domain-range-swap'} id="inverse-domain-range-swap" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule1,
          <div key={'unit-swap'} dangerouslySetInnerHTML={{ __html: demoUnits.swap }} />,
          `Finding one function's range therefore also finds its inverse's domain.`,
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
            id="range-pitfalls"
            title="Common pitfalls in finding a range"
            source="/functions/range"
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
            key={'feature-matrix-range-summary-methods-finding-range-matrix'}
            id="range-summary-methods-finding-range-matrix"
            title="Summary of Methods for Finding Range"
            source="/functions/range"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          `The six methods from the table, as a checklist: first how the function is given, then what is already known about it.`,
          <DiagramFrame
            key={'obj11-decision'}
            id="range-method-decision"
            title="Which method for the range?"
            source="/functions/range"
          >
            <DecisionBox data={rangeMethodDecision} />
          </DiagramFrame>,
          `The last exit is the general fallback: behavior analysis needs no inverse and no equation solved for $x$, only the extrema, the end behavior and any asymptotes. When one method gives no clean answer, a second one from the table often settles it.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the range of a function](!/functions/methods/find-range) →@`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Range of a Function</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/range" />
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