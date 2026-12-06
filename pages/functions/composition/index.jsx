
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

//   const keyWords=['function composition','composite functions','f of g','compose functions','composition notation','domain of composite function','decomposing functions','chain of functions','fog notation','f composed with g','evaluating composite functions','composition of functions examples','nested functions','composition is not commutative']

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj5 — aggregation: two-condition domain analysis for composite functions
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Composite (f ∘ g)(x)</th>
//       <th style="${tableHeaders.aggregation}">Condition 1: x in domain of g</th>
//       <th style="${tableHeaders.aggregation}">Condition 2: g(x) in domain of f</th>
//       <th style="${tableHeaders.aggregation}">Domain of f ∘ g</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(x − 3) &nbsp; <span style="font-weight: normal; color: #34495e;">(f = √x, g = x − 3)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x — no restriction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">need x − 3 ≥ 0, so x ≥ 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[3, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ (x² − 1) &nbsp; <span style="font-weight: normal; color: #34495e;">(f = 1 ⁄ x, g = x² − 1)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">all real x — no restriction</td>
//       <td style="padding: 12px 15px; color: #34495e;">need x² − 1 ≠ 0, so x ≠ ±1</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, −1) ∪ (−1, 1) ∪ (1, ∞)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj6 — comparison: f ∘ g vs g ∘ f for the same pair of functions
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Composition</th>
//       <th style="${tableHeaders.comparison}">Substitution</th>
//       <th style="${tableHeaders.comparison}">Simplified formula</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Value at x = 1</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f ∘ g &nbsp; <span style="font-weight: normal; color: #34495e;">(g acts first)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(g(x)) = f(x²) = (x²) + 5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">g ∘ f &nbsp; <span style="font-weight: normal; color: #34495e;">(f acts first)</span></td>
//       <td style="padding: 12px 15px; color: #34495e;">g(f(x)) = g(x + 5) = (x + 5)²</td>
//       <td style="padding: 12px 15px; color: #34495e;">x² + 10x + 25</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">36</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: decomposition catalog
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Composite h(x)</th>
//       <th style="${tableHeaders.aggregation}">Inner g(x)</th>
//       <th style="${tableHeaders.aggregation}">Outer f(x)</th>
//       <th style="${tableHeaders.aggregation}">Verify f(g(x))</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(x² + 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x² + 1) ✓</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(3x − 7)⁵</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3x − 7</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x⁵</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3x − 7)⁵ ✓</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(x + 1)²</td>
//       <td style="padding: 12px 15px; color: #34495e;">x + 1</td>
//       <td style="padding: 12px 15px; color: #34495e;">x²</td>
//       <td style="padding: 12px 15px; color: #34495e;">(x + 1)² ✓</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj13 — summary capstone: composition tasks at a glance
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Task</th>
//       <th style="${tableHeaders.summary}">Given</th>
//       <th style="${tableHeaders.summary}">Procedure</th>
//       <th style="${tableHeaders.summary}">Example result</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Evaluate at a point</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g, input a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute g(a), then apply f to the result</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f ∘ g)(4) = 101</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find composite formula</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">formulas for f and g</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute g(x) into f wherever f&apos;s input appears; simplify</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x² + 4x − 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/functions/domain" style="${linkStyle}">Find domain</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g and their domains</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">require x in dom(g) AND g(x) in dom(f); intersect</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[3, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test commutativity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f and g</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute both f ∘ g and g ∘ f; compare formulas</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 5 ≠ x² + 10x + 25</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Chain three or more</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g, h, …</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate innermost first, then work outward</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f ∘ g ∘ h)(3) = 49</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Compose with itself</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single f</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute f(x) into f wherever its input appears</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 2x ⇒ f(f(x)) = 4x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decompose</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single h(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify the outer operation; what it acts on is the inner</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x² + 1) = √x ∘ (x² + 1)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/functions/inverse" style="${linkStyle}">Verify inverses</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">f and candidate f⁻¹</td>
//       <td style="padding: 12px 15px; color: #34495e;">check that both f(f⁻¹(x)) and f⁻¹(f(x)) reduce to x</td>
//       <td style="padding: 12px 15px; color: #34495e;">both compositions = x ⇒ confirmed</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## Core
 
// // • [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
// // • [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
// // ## Supporting
 
// // • [Function](!/functions/definitions#function) — the building blocks being chained
// // • [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
// // • [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },

// //   obj1: {
// //     title: `What is Function Composition`,
// //     content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

// // If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

// // @@(f \\circ g)(x) = f(g(x))@@

// // The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

// // Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

// // Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Notation for Composition`,
// //     content: `Several notations express the same composition:

// // @@(f \\circ g)(x) = f(g(x))@@

// // The symbol $\\circ$ denotes composition. Read $f \\circ g$ as "$f$ composed with $g$" or "$f$ of $g$."

// // The notation $f(g(x))$ shows the structure explicitly: $g(x)$ is computed first, then $f$ is applied to that result. The inner function $g$ acts first; the outer function $f$ acts second.

// // Some texts write $fg(x)$ without the composition symbol, relying on context to distinguish from multiplication. This notation risks confusion and is best avoided unless the meaning is clear.

// // The order in the notation matters critically. In $f \\circ g$, the function $g$ appears on the right but acts first. The function $f$ appears on the left but acts second. This right-to-left reading matches the nested parentheses in $f(g(x))$: evaluate from the inside out.

// // When speaking aloud, "$f$ of $g$ of $x$" follows the written order while preserving the evaluation sequence: start with $x$, apply $g$, then apply $f$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Evaluating Compositions at a Point`,
// //     content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

// // Step 1: Evaluate the inner function: compute $g(a)$.

// // Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

// // Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

// // Step 1: $g(4) = 3(4) - 2 = 10$

// // Step 2: $f(10) = 10^2 + 1 = 101$

// // Therefore $(f \\circ g)(4) = 101$.

// // Now find $(g \\circ f)(4)$ — the composition in the opposite order.

// // Step 1: $f(4) = 4^2 + 1 = 17$

// // Step 2: $g(17) = 3(17) - 2 = 49$

// // Therefore $(g \\circ f)(4) = 49$.

// // The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Finding Composite Functions Algebraically`,
// //     content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

// // Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

// // Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

// // $$f(g(x)) = (2x + 1)^2 - 4$$

// // Expand and simplify:

// // $$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$

// // So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

// // Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

// // $$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$

// // So $(g \\circ f)(x) = 2x^2 - 7$.

// // The two composite functions are different, confirming that composition is not commutative.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Domain of Composite Functions`,
// //     content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Two conditions must be satisfied:

// // 1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

// // 2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

// // Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

// // For $(f \\circ g)(x) = \\sqrt{x - 3}$:

// // Condition 1: $g$ accepts all real $x$ — no restriction here.

// // Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

// // The domain of $f \\circ g$ is $[3, \\infty)$.

// // Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

// // For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

// // Condition 1: $g$ accepts all real $x$.

// // Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

// // The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.

// // The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Non-Commutativity`,
// //     content: `Composition is not commutative: $f \\circ g$ does not generally equal $g \\circ f$. The order of the functions determines the result.

// // Let $f(x) = x + 5$ and $g(x) = x^2$.

// // $(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

// // $(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$

// // These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

// // Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit, then to Rankine produces a different result than converting Celsius to Rankine, then to Fahrenheit — if such a path even made sense.

// // In rare cases, $f \\circ g = g \\circ f$. When both functions are linear with the same slope but different intercepts, for example, or when one function is the identity. But these are special cases, not the general rule.

// // The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Composing More Than Two Functions`,
// //     content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

// // For three functions $f$, $g$, and $h$:

// // $$(f \\circ g \\circ h)(x) = f(g(h(x)))$$

// // The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

// // Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

// // Step 1: $h(3) = 6$

// // Step 2: $g(6) = 7$

// // Step 3: $f(7) = 49$

// // So $(f \\circ g \\circ h)(3) = 49$.

// // The algebraic formula:

// // $$h(x) = 2x$$
// // $$g(h(x)) = 2x + 1$$
// // $$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$

// // Composition is associative: $(f \\circ g) \\circ h = f \\circ (g \\circ h)$. Grouping does not affect the result, though order still matters.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Composition with Itself`,
// //     content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

// // Let $f(x) = 2x$. Then:

// // $$f(f(x)) = f(2x) = 2(2x) = 4x$$

// // Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

// // Let $f(x) = x^2$. Then:

// // $$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$

// // Squaring twice yields the fourth power.

// // The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.

// // Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Decomposing Functions`,
// //     content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

// // Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

// // Inner function: $g(x) = x^2 + 1$

// // Outer function: $f(x) = \\sqrt{x}$

// // Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓

// // Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

// // Inner function: $g(x) = 3x - 7$

// // Outer function: $f(x) = x^5$

// // Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓

// // Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

// // The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Composition and Inverse Functions`,
// //     content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:

// // $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$$

// // $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$$

// // Each composition yields the identity function — the function that returns its input unchanged.

// // Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

// // $$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$

// // $$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$

// // This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

// // The identity function $I(x) = x$ is the compositional equivalent of the number $1$ in multiplication: $f \\circ I = I \\circ f = f$ for any function $f$. Inverses compose to produce this neutral element.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Graphical Composition`,
// //     content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

// // To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

// // Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

// // Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

// // The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

// // Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

// // Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Applications of Composition`,
// //     content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

// // Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

// // $$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$

// // Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

// // $$f(g(p)) = 1.08(0.8p) = 0.864p$$

// // The order matters: tax on the discounted price differs from discount on the taxed price.

// // Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

// // In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `Composition Tasks at a Glance`,
// //     content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// // }


// // const sectionsContent = {
// //   obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // ## Core
 
// // • [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
// // • [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
// // ## Supporting
 
// // • [Function](!/functions/definitions#function) — the building blocks being chained
// // • [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
// // • [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },

// //   obj1: {
// //     title: `What is Function Composition`,
// //     content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

// // If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

// // @academic[formula_callout:Composition of Functions
// // $$(f \\circ g)(x) = f(g(x))$$
// // /functions/formulas#composition_of_functions]@

// // @academic[formulas_link:Browse all functions formulas
// // /functions/formulas]@

// // The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

// // Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

// // Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Notation for Composition`,
// //     content: `Several notations express the same composition:

// // @@(f \\circ g)(x) = f(g(x))@@

// // The symbol $\\circ$ denotes composition. Read $f \\circ g$ as "$f$ composed with $g$" or "$f$ of $g$."

// // The notation $f(g(x))$ shows the structure explicitly: $g(x)$ is computed first, then $f$ is applied to that result. The inner function $g$ acts first; the outer function $f$ acts second.

// // Some texts write $fg(x)$ without the composition symbol, relying on context to distinguish from multiplication. This notation risks confusion and is best avoided unless the meaning is clear.

// // The order in the notation matters critically. In $f \\circ g$, the function $g$ appears on the right but acts first. The function $f$ appears on the left but acts second. This right-to-left reading matches the nested parentheses in $f(g(x))$: evaluate from the inside out.

// // When speaking aloud, "$f$ of $g$ of $x$" follows the written order while preserving the evaluation sequence: start with $x$, apply $g$, then apply $f$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Evaluating Compositions at a Point`,
// //     content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

// // Step 1: Evaluate the inner function: compute $g(a)$.

// // Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

// // Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

// // Step 1: $g(4) = 3(4) - 2 = 10$

// // Step 2: $f(10) = 10^2 + 1 = 101$

// // Therefore $(f \\circ g)(4) = 101$.

// // Now find $(g \\circ f)(4)$ — the composition in the opposite order.

// // Step 1: $f(4) = 4^2 + 1 = 17$

// // Step 2: $g(17) = 3(17) - 2 = 49$

// // Therefore $(g \\circ f)(4) = 49$.

// // The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Finding Composite Functions Algebraically`,
// //     content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

// // Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

// // Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

// // $$f(g(x)) = (2x + 1)^2 - 4$$

// // Expand and simplify:

// // $$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$

// // So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

// // Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

// // $$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$

// // So $(g \\circ f)(x) = 2x^2 - 7$.

// // The two composite functions are different, confirming that composition is not commutative.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Domain of Composite Functions`,
// //     content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Formally:

// // @academic[formula_callout:Domain of a Composition
// // $$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$$
// // /functions/formulas#domain_of_a_composition]@

// // @academic[formulas_link:Browse all functions formulas
// // /functions/formulas]@

// // Two conditions must be satisfied:

// // 1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

// // 2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

// // Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

// // For $(f \\circ g)(x) = \\sqrt{x - 3}$:

// // Condition 1: $g$ accepts all real $x$ — no restriction here.

// // Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

// // The domain of $f \\circ g$ is $[3, \\infty)$.

// // Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

// // For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

// // Condition 1: $g$ accepts all real $x$.

// // Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

// // The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.

// // The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Non-Commutativity`,
// //     content: `Composition is not commutative: $f \\circ g$ does not generally equal $g \\circ f$. The order of the functions determines the result.

// // Let $f(x) = x + 5$ and $g(x) = x^2$.

// // $(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

// // $(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$

// // These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

// // Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit, then to Rankine produces a different result than converting Celsius to Rankine, then to Fahrenheit — if such a path even made sense.

// // In rare cases, $f \\circ g = g \\circ f$. When both functions are linear with the same slope but different intercepts, for example, or when one function is the identity. But these are special cases, not the general rule.

// // The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Composing More Than Two Functions`,
// //     content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

// // For three functions $f$, $g$, and $h$:

// // $$(f \\circ g \\circ h)(x) = f(g(h(x)))$$

// // The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

// // Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

// // Step 1: $h(3) = 6$

// // Step 2: $g(6) = 7$

// // Step 3: $f(7) = 49$

// // So $(f \\circ g \\circ h)(3) = 49$.

// // The algebraic formula:

// // $$h(x) = 2x$$
// // $$g(h(x)) = 2x + 1$$
// // $$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$

// // Composition is associative: grouping does not affect the result, though order still matters.

// // @academic[formula_callout:Composition Associativity
// // $$(f \\circ g) \\circ h = f \\circ (g \\circ h)$$
// // /functions/formulas#composition_associativity]@

// // @academic[formulas_link:Browse all functions formulas
// // /functions/formulas]@`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Composition with Itself`,
// //     content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

// // Let $f(x) = 2x$. Then:

// // $$f(f(x)) = f(2x) = 2(2x) = 4x$$

// // Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

// // Let $f(x) = x^2$. Then:

// // $$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$

// // Squaring twice yields the fourth power.

// // The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.

// // Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Decomposing Functions`,
// //     content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

// // Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

// // Inner function: $g(x) = x^2 + 1$

// // Outer function: $f(x) = \\sqrt{x}$

// // Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓

// // Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

// // Inner function: $g(x) = 3x - 7$

// // Outer function: $f(x) = x^5$

// // Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓

// // Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

// // The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Composition and Inverse Functions`,
// //     content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:

// // $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$$

// // $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$$

// // Each composition yields the identity function — the function that returns its input unchanged.

// // Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

// // $$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$

// // $$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$

// // This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

// // The identity function $I(x) = x$ is the compositional equivalent of the number $1$ in multiplication: $f \\circ I = I \\circ f = f$ for any function $f$. Inverses compose to produce this neutral element.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Graphical Composition`,
// //     content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

// // To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

// // Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

// // Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

// // The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

// // Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

// // Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Applications of Composition`,
// //     content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

// // Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

// // $$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$

// // Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

// // $$f(g(p)) = 1.08(0.8p) = 0.864p$$

// // The order matters: tax on the discounted price differs from discount on the taxed price.

// // Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

// // In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `Composition Tasks at a Glance`,
// //     content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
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
 
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
// • [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
// ## Supporting
 
// • [Function](!/functions/definitions#function) — the building blocks being chained
// • [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is Function Composition`,
//     content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

// If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

// @academic[formula_callout:Composition of Functions
// $$(f \\circ g)(x) = f(g(x))$$
// /functions/formulas#composition_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

// Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

// Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Composition Notation`,
//     lead: `One operation, three spellings: the ring, the nested parentheses, and the juxtaposition some texts risk. The order rule — right side acts first — is the whole game, and all three forms appear among the [function symbols](!/math-symbols/functions).`,
//     inherited: `$f(x)$, the letter conventions and substitution come from [function notation](!/functions/basics#5); the domain restrictions a composition inherits are written with [domain notation](!/functions/domain#2).`,
//     entries: [
//       {
//         id: 'circ-ring',
//         tex: `$f \\circ g$`,
//         read: `f composed with g; f after g`,
//         means: `The hollow ring is the composition operator: $f \\circ g$ is one new function, built by feeding $g$'s output to $f$. Read right-to-left — $g$ sits second but acts first; "f after g" is the reading that encodes the order.`,
//         cases: `Iterates hide the ring: in dynamics $f^2$ means $f \\circ f$ — while the [squared shorthand](!/trigonometry/functions#notation) $\\sin^2\\theta$ squares the value; the superscript's meaning flips by field, so careful texts write $f \\circ f$ out.`,
//         confusedWith: `The multiplication dot. $f \\circ g$ and $f \\cdot g$ differ by hollowness alone — one chains rules, the other multiplies outputs; and the ring is not the [degree mark](!/trigonometry/degrees-radians#notation) $°$, which rides superscript on a number.`,
//       },
//       {
//         id: 'nested-form',
//         tex: `$f(g(x))$`,
//         read: `f of g of x`,
//         means: `The self-explaining spelling: nesting shows the order — evaluate inside out, $g(x)$ first, then $f$ of the result. $(f \\circ g)(x) = f(g(x))$ is the bridge between the two forms.`,
//         cases: `At a point the nesting becomes a two-step computation — $(f \\circ g)(4)$ runs $g(4)$ then $f$ of it, the drill of **Evaluating Compositions at a Point** below; spoken aloud, "f of g of x" preserves both order and sequence.`,
//         confusedWith: `$g(f(x))$. Same letters, opposite machine — $f \\circ g$ and $g \\circ f$ are generally different functions, as the $101 \\neq 49$ example below demonstrates; the notation is order-critical.`,
//       },
//       {
//         id: 'juxtaposition',
//         tex: `$fg(x)$`,
//         read: `f g of x — ambiguous`,
//         means: `The risky spelling: some texts drop the ring and juxtapose, trusting context to rule out multiplication. Best avoided in elementary work — the same string means the product in [function arithmetic](!/functions/arithmetic), where $(fg)(x) = f(x) \\cdot g(x)$.`,
//         cases: `Where it is standard: operator theory and abstract algebra compose by juxtaposition routinely, because composition is the only product those settings have.`,
//         confusedWith: `A product. $fg(x)$ read as $f(x) \\cdot g(x)$ versus $f(g(x))$ — two different numbers from one string; the ring or the nest costs one symbol and removes the ambiguity entirely.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj3: {
//     title: `Evaluating Compositions at a Point`,
//     content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

// Step 1: Evaluate the inner function: compute $g(a)$.

// Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

// Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

// Step 1: $g(4) = 3(4) - 2 = 10$

// Step 2: $f(10) = 10^2 + 1 = 101$

// Therefore $(f \\circ g)(4) = 101$.

// Now find $(g \\circ f)(4)$ — the composition in the opposite order.

// Step 1: $f(4) = 4^2 + 1 = 17$

// Step 2: $g(17) = 3(17) - 2 = 49$

// Therefore $(g \\circ f)(4) = 49$.

// The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Composite Functions Algebraically`,
//     content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

// Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

// Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

// $$f(g(x)) = (2x + 1)^2 - 4$$

// Expand and simplify:

// $$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$

// So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

// Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

// $$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$

// So $(g \\circ f)(x) = 2x^2 - 7$.

// The two composite functions are different, confirming that composition is not commutative.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain of Composite Functions`,
//     content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Formally:

// @academic[formula_callout:Domain of a Composition
// $$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$$
// /functions/formulas#domain_of_a_composition]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Two conditions must be satisfied:

// 1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

// 2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

// Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

// For $(f \\circ g)(x) = \\sqrt{x - 3}$:

// Condition 1: $g$ accepts all real $x$ — no restriction here.

// Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

// The domain of $f \\circ g$ is $[3, \\infty)$.

// Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

// For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

// Condition 1: $g$ accepts all real $x$.

// Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

// The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.

// The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Non-Commutativity`,
//     content: `Composition is not commutative: $f \\circ g$ does not generally equal $g \\circ f$. The order of the functions determines the result.

// Let $f(x) = x + 5$ and $g(x) = x^2$.

// $(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

// $(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$

// These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

// Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit, then to Rankine produces a different result than converting Celsius to Rankine, then to Fahrenheit — if such a path even made sense.

// In rare cases, $f \\circ g = g \\circ f$. When both functions are linear with the same slope but different intercepts, for example, or when one function is the identity. But these are special cases, not the general rule.

// The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Composing More Than Two Functions`,
//     content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

// For three functions $f$, $g$, and $h$:

// $$(f \\circ g \\circ h)(x) = f(g(h(x)))$$

// The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

// Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

// Step 1: $h(3) = 6$

// Step 2: $g(6) = 7$

// Step 3: $f(7) = 49$

// So $(f \\circ g \\circ h)(3) = 49$.

// The algebraic formula:

// $$h(x) = 2x$$
// $$g(h(x)) = 2x + 1$$
// $$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$

// Composition is associative: grouping does not affect the result, though order still matters.

// @academic[formula_callout:Composition Associativity
// $$(f \\circ g) \\circ h = f \\circ (g \\circ h)$$
// /functions/formulas#composition_associativity]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Composition with Itself`,
//     content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

// Let $f(x) = 2x$. Then:

// $$f(f(x)) = f(2x) = 2(2x) = 4x$$

// Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

// Let $f(x) = x^2$. Then:

// $$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$

// Squaring twice yields the fourth power.

// The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.

// Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Decomposing Functions`,
//     content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

// Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

// Inner function: $g(x) = x^2 + 1$

// Outer function: $f(x) = \\sqrt{x}$

// Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓

// Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

// Inner function: $g(x) = 3x - 7$

// Outer function: $f(x) = x^5$

// Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓

// Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

// The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Composition and Inverse Functions`,
//     content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:

// $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$$

// $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$$

// Each composition yields the identity function — the function that returns its input unchanged.

// Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

// $$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$

// $$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$

// This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

// The identity function $I(x) = x$ is the compositional equivalent of the number $1$ in multiplication: $f \\circ I = I \\circ f = f$ for any function $f$. Inverses compose to produce this neutral element.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Graphical Composition`,
//     content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

// To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

// Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

// Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

// The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

// Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

// Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Applications of Composition`,
//     content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

// Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

// $$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$

// Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

// $$f(g(p)) = 1.08(0.8p) = 0.864p$$

// The order matters: tax on the discounted price differs from discount on the taxed price.

// Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

// In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Composition Tasks at a Glance`,
//     content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


// const introContent = {
//   id: "intro",
//   title: "Functions Within Functions",
//   content: `Some processes happen in stages. Convert a temperature from Celsius to Fahrenheit, then from Fahrenheit to Rankine. Apply a discount to a price, then add tax to the result. Each stage is a function, and the stages chain together — the output of one becomes the input of the next.

// This chaining is composition. Given functions $f$ and $g$, the composition $f \\circ g$ applies $g$ first, then feeds the result into $f$. The output of $g$ becomes the input of $f$, creating a single combined process from two separate ones.`
// }




//   const faqQuestions = [
//     {
//       question: "What is function composition?",
//       answer: "Function composition connects two functions in sequence so that the output of the first becomes the input of the second. Written as (f ∘ g)(x) = f(g(x)), it creates a single new function that combines both operations. The function g acts first on the input x, and then f acts on that intermediate result."
//     },
//     {
//       question: "What does the composition notation f ∘ g mean?",
//       answer: "The symbol ∘ denotes composition, and f ∘ g is read as 'f composed with g' or 'f of g.' Although g appears on the right in the notation, it acts first — evaluation proceeds from right to left, matching the nested parentheses in f(g(x)). When spoken aloud, 'f of g of x' preserves this inside-out evaluation order."
//     },
//     {
//       question: "How do you evaluate a composite function at a specific point?",
//       answer: "To find (f ∘ g)(a), work from the inside out in two steps. First, evaluate the inner function to get g(a). Then evaluate the outer function at that result to get f(g(a)). For example, if f(x) = x² + 1 and g(x) = 3x − 2, then (f ∘ g)(4) = f(g(4)) = f(10) = 101."
//     },
//     {
//       question: "How do you find the domain of a composite function?",
//       answer: "The domain of f ∘ g requires two conditions to be satisfied simultaneously. First, x must be in the domain of g so the inner function can process the input. Second, g(x) must be in the domain of f so the output of g is a valid input for f. The domain of f ∘ g is the set of all x meeting both conditions, which is often more restrictive than either individual domain."
//     },
//     {
//       question: "Is function composition commutative?",
//       answer: "No — function composition is not commutative in general. The composition f ∘ g and g ∘ f produce different functions because the order in which the functions are applied changes the result. For example, with f(x) = x + 5 and g(x) = x², (f ∘ g)(x) = x² + 5 while (g ∘ f)(x) = (x + 5)² = x² + 10x + 25, which are clearly different functions."
//     }
//   ]

//   const seoData = {
//     title: "Function Composition | Learn Math Class",
//     description: "Master function composition with step-by-step examples. Learn to evaluate composite functions, find composite function domains, and decompose complex functions.",
//     keywords: keyWords.join(", "),
//     url: "/functions/composition",
//     name: "Function Composition"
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
//         "name": "Learn Math Class"
//       },
//       "teaches": [
//         "What function composition is and how (f ∘ g)(x) = f(g(x)) works",
//         "Composition notation including f ∘ g and fog notation",
//         "How to evaluate composite functions at a specific point",
//         "How to find composite functions algebraically by substitution",
//         "How to determine the domain of a composite function",
//         "How to decompose a complex function into simpler component functions"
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
//       "mainEntity": faqQuestions.map(({ question, answer }) => ({
//         "@type": "Question",
//         "name": question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": answer
//         }
//       }))
//     }
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj5Table,
//          obj6Table,
//          obj9Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Function Composition | Learn Math Class",
//         description: "Master function composition with step-by-step examples. Learn to evaluate composite functions, find composite function domains, and decompose complex functions.",
//         keywords: keyWords.join(", "),
//         url: "/functions/composition",
//          name: "Function Composition"
//       },
//        }
//     }
//    }

// export default function CompositionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj5Table,
//   obj6Table,
//   obj9Table,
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
//           <div key={'obj5-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div key={'obj6-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj6Table }} />,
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
//           <div key={'obj9-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj9Table }} />,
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
//         ]
//     },
//     {
//         id:'13',
//         title:sectionsContent.obj13.title,
//         link:sectionsContent.obj13.link,
//         content:[
//           sectionsContent.obj13.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
//         ]
//     },
//     // {
//     //     id:'14',
//     //     title:sectionsContent.obj14.title,
//     //     link:sectionsContent.obj14.link,
//     //     content:[
//     //       sectionsContent.obj14.content,
//     //     ]
//     // },
//     // {
//     //     id:'15',
//     //     title:sectionsContent.obj15.title,
//     //     link:sectionsContent.obj15.link,
//     //     content:[
//     //       sectionsContent.obj15.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Composition</h1>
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
import functionCompositionDiagrams from '@/app/components/functions/compositions/functionCompositionDiagrams'
import renderCompositionSteps from '@/app/utils/illustrations/functions/composition/compositionSteps'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Function composition feeds the output of one function into another. The page shows how to evaluate f(g(x)) at a point and algebraically, find the domain of a composite, why order matters, compose more than two functions, decompose a function into simpler parts, and how composition relates to inverses.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="6" y="33" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">x</text><line x1="10" y1="30" x2="16" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="16,27 16,33 20,30" fill="#185FA5"/><rect x="21" y="21" width="16" height="18" rx="3" fill="#FDF0D5" stroke="#FAC775" stroke-width="0.9"/><text x="29" y="34" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">g</text><line x1="37" y1="30" x2="43" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="43,27 43,33 47,30" fill="#185FA5"/><rect x="48" y="21" width="16" height="18" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="56" y="34" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">f</text><line x1="64" y1="30" x2="70" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="70,27 70,33 74,30" fill="#185FA5"/><text x="40" y="58" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">f(g(x))</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">order matters</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Domain of Composite Functions"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Composite (f ∘ g)(x)","features":[{"id":"c1","name":"Condition 1: x in domain of g","type":"text"},{"id":"c2","name":"Condition 2: g(x) in domain of f","type":"text"},{"id":"c3","name":"Domain of f ∘ g","type":"text"}],"items":[{"id":"r1","name":"√(x − 3) (f = √x, g = x − 3)","values":{"c1":"all real x — no restriction","c2":"need x − 3 ≥ 0, so x ≥ 3","c3":"[3, ∞)"}},{"id":"r2","name":"1 ⁄ (x² − 1) (f = 1 ⁄ x, g = x² − 1)","values":{"c1":"all real x — no restriction","c2":"need x² − 1 ≠ 0, so x ≠ ±1","c3":"(−∞, −1) ∪ (−1, 1) ∪ (1, ∞)"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Composition Tasks at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Task","features":[{"id":"c1","name":"Given","type":"text"},{"id":"c2","name":"Procedure","type":"text"},{"id":"c3","name":"Example result","type":"text"}],"items":[{"id":"r1","name":"Evaluate at a point","values":{"c1":"f, g, input a","c2":"compute g(a), then apply f to the result","c3":"(f ∘ g)(4) = 101"}},{"id":"r2","name":"Find composite formula","values":{"c1":"formulas for f and g","c2":"substitute g(x) into f wherever f's input appears; simplify","c3":"4x² + 4x − 3"}},{"id":"r3","name":"[Find domain](!/functions/domain)","values":{"c1":"f, g and their domains","c2":"require x in dom(g) AND g(x) in dom(f); intersect","c3":"[3, ∞)"}},{"id":"r4","name":"Test commutativity","values":{"c1":"f and g","c2":"compute both f ∘ g and g ∘ f; compare formulas","c3":"x² + 5 ≠ x² + 10x + 25"}},{"id":"r5","name":"Chain three or more","values":{"c1":"f, g, h, …","c2":"evaluate innermost first, then work outward","c3":"(f ∘ g ∘ h)(3) = 49"}},{"id":"r6","name":"Compose with itself","values":{"c1":"a single f","c2":"substitute f(x) into f wherever its input appears","c3":"f(x) = 2x ⇒ f(f(x)) = 4x"}},{"id":"r7","name":"Decompose","values":{"c1":"a single h(x)","c2":"identify the outer operation; what it acts on is the inner","c3":"√(x² + 1) = √x ∘ (x² + 1)"}},{"id":"r8","name":"[Verify inverses](!/functions/inverse)","values":{"c1":"f and candidate f⁻¹","c2":"check that both f(f⁻¹(x)) and f⁻¹(f(x)) reduce to x","c3":"both compositions = x ⇒ confirmed"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Decomposing Functions"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Composite h(x)","features":[{"id":"c1","name":"Inner g(x)","type":"text"},{"id":"c2","name":"Outer f(x)","type":"text"},{"id":"c3","name":"Verify f(g(x))","type":"text"}],"items":[{"id":"r1","name":"√(x² + 1)","values":{"c1":"x² + 1","c2":"√x","c3":"√(x² + 1) ✓"}},{"id":"r2","name":"(3x − 7)⁵","values":{"c1":"3x − 7","c2":"x⁵","c3":"(3x − 7)⁵ ✓"}},{"id":"r3","name":"(x + 1)²","values":{"c1":"x + 1","c2":"x²","c3":"(x + 1)² ✓"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Non-Commutativity"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Composition","features":[{"id":"c1","name":"Substitution","type":"text"},{"id":"c2","name":"Simplified formula","type":"text"},{"id":"c3","name":"Value at x = 1","type":"text"}],"items":[{"id":"r1","name":"f ∘ g (g acts first)","values":{"c1":"f(g(x)) = f(x²) = (x²) + 5","c2":"x² + 5","c3":"6"}},{"id":"r2","name":"g ∘ f (f acts first)","values":{"c1":"g(f(x)) = g(x + 5) = (x + 5)²","c2":"x² + 10x + 25","c3":"36"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Compose two functions", href: "/functions/methods/compose-functions", desc: "Feed the inner function into the outer one: substitute the whole formula, simplify, then check the domain.", level: "composite", here: "#4" },
      { skill: "Decompose a function into two functions", href: "/functions/methods/decompose-functions", desc: "Read the order of operations on $x$: the last operation is the outer function, everything before it the inner one.", level: "composite", here: "#9" },
    ] },
    { title: "More functions methods", items: [
      { skill: "Verify that two functions are inverses", href: "/functions/methods/verify-inverse", desc: "Compose them in both orders; they are inverses exactly when both compositions simplify to $x$.", level: "composite" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Graph a transformed function", href: "/functions/methods/graph-transformations", desc: "Start from the parent graph, read $a$, $b$, $h$, $k$ from $a f(b(x - h)) + k$, and move key points.", level: "composite" },
    ] },
    { title: "Derivative techniques", items: [
      { skill: "Differentiate composite functions", href: "/calculus/derivatives/techniques/composite-functions", desc: "Nested functions such as $\\sin(x^2)$ or $e^{3x+1}$, peeled layer by layer.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/functions/composition')

  const keyWords=['function composition','composite functions','f of g','compose functions','composition notation','domain of composite function','decomposing functions','chain of functions','fog notation','f composed with g','evaluating composite functions','composition of functions examples','nested functions','composition is not commutative']

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj5 — aggregation: two-condition domain analysis for composite functions
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Composite (f ∘ g)(x)</th>
      <th style="${tableHeaders.aggregation}">Condition 1: x in domain of g</th>
      <th style="${tableHeaders.aggregation}">Condition 2: g(x) in domain of f</th>
      <th style="${tableHeaders.aggregation}">Domain of f ∘ g</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(x − 3) &nbsp; <span style="font-weight: normal; color: #34495e;">(f = √x, g = x − 3)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x — no restriction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">need x − 3 ≥ 0, so x ≥ 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[3, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ (x² − 1) &nbsp; <span style="font-weight: normal; color: #34495e;">(f = 1 ⁄ x, g = x² − 1)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">all real x — no restriction</td>
      <td style="padding: 12px 15px; color: #34495e;">need x² − 1 ≠ 0, so x ≠ ±1</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, −1) ∪ (−1, 1) ∪ (1, ∞)</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — comparison: f ∘ g vs g ∘ f for the same pair of functions
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Composition</th>
      <th style="${tableHeaders.comparison}">Substitution</th>
      <th style="${tableHeaders.comparison}">Simplified formula</th>
      <th style="${tableHeaders.comparison} text-align: center;">Value at x = 1</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">f ∘ g &nbsp; <span style="font-weight: normal; color: #34495e;">(g acts first)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(g(x)) = f(x²) = (x²) + 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">g ∘ f &nbsp; <span style="font-weight: normal; color: #34495e;">(f acts first)</span></td>
      <td style="padding: 12px 15px; color: #34495e;">g(f(x)) = g(x + 5) = (x + 5)²</td>
      <td style="padding: 12px 15px; color: #34495e;">x² + 10x + 25</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">36</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: decomposition catalog
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Composite h(x)</th>
      <th style="${tableHeaders.aggregation}">Inner g(x)</th>
      <th style="${tableHeaders.aggregation}">Outer f(x)</th>
      <th style="${tableHeaders.aggregation}">Verify f(g(x))</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(x² + 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x² + 1) ✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(3x − 7)⁵</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3x − 7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x⁵</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3x − 7)⁵ ✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(x + 1)²</td>
      <td style="padding: 12px 15px; color: #34495e;">x + 1</td>
      <td style="padding: 12px 15px; color: #34495e;">x²</td>
      <td style="padding: 12px 15px; color: #34495e;">(x + 1)² ✓</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary capstone: composition tasks at a glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Task</th>
      <th style="${tableHeaders.summary}">Given</th>
      <th style="${tableHeaders.summary}">Procedure</th>
      <th style="${tableHeaders.summary}">Example result</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Evaluate at a point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g, input a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute g(a), then apply f to the result</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f ∘ g)(4) = 101</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Find composite formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">formulas for f and g</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute g(x) into f wherever f&apos;s input appears; simplify</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x² + 4x − 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/functions/domain" style="${linkStyle}">Find domain</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g and their domains</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">require x in dom(g) AND g(x) in dom(f); intersect</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[3, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test commutativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f and g</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute both f ∘ g and g ∘ f; compare formulas</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² + 5 ≠ x² + 10x + 25</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Chain three or more</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f, g, h, …</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate innermost first, then work outward</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f ∘ g ∘ h)(3) = 49</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Compose with itself</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute f(x) into f wherever its input appears</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 2x ⇒ f(f(x)) = 4x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decompose</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single h(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify the outer operation; what it acts on is the inner</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x² + 1) = √x ∘ (x² + 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/functions/inverse" style="${linkStyle}">Verify inverses</a></td>
      <td style="padding: 12px 15px; color: #34495e;">f and candidate f⁻¹</td>
      <td style="padding: 12px 15px; color: #34495e;">check that both f(f⁻¹(x)) and f⁻¹(f(x)) reduce to x</td>
      <td style="padding: 12px 15px; color: #34495e;">both compositions = x ⇒ confirmed</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core
 
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
// • [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
// ## Supporting
 
// • [Function](!/functions/definitions#function) — the building blocks being chained
// • [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is Function Composition`,
//     content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

// If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

// @@(f \\circ g)(x) = f(g(x))@@

// The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

// Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

// Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Notation for Composition`,
//     content: `Several notations express the same composition:

// @@(f \\circ g)(x) = f(g(x))@@

// The symbol $\\circ$ denotes composition. Read $f \\circ g$ as "$f$ composed with $g$" or "$f$ of $g$."

// The notation $f(g(x))$ shows the structure explicitly: $g(x)$ is computed first, then $f$ is applied to that result. The inner function $g$ acts first; the outer function $f$ acts second.

// Some texts write $fg(x)$ without the composition symbol, relying on context to distinguish from multiplication. This notation risks confusion and is best avoided unless the meaning is clear.

// The order in the notation matters critically. In $f \\circ g$, the function $g$ appears on the right but acts first. The function $f$ appears on the left but acts second. This right-to-left reading matches the nested parentheses in $f(g(x))$: evaluate from the inside out.

// When speaking aloud, "$f$ of $g$ of $x$" follows the written order while preserving the evaluation sequence: start with $x$, apply $g$, then apply $f$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Evaluating Compositions at a Point`,
//     content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

// Step 1: Evaluate the inner function: compute $g(a)$.

// Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

// Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

// Step 1: $g(4) = 3(4) - 2 = 10$

// Step 2: $f(10) = 10^2 + 1 = 101$

// Therefore $(f \\circ g)(4) = 101$.

// Now find $(g \\circ f)(4)$ — the composition in the opposite order.

// Step 1: $f(4) = 4^2 + 1 = 17$

// Step 2: $g(17) = 3(17) - 2 = 49$

// Therefore $(g \\circ f)(4) = 49$.

// The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Composite Functions Algebraically`,
//     content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

// Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

// Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

// $$f(g(x)) = (2x + 1)^2 - 4$$

// Expand and simplify:

// $$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$

// So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

// Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

// $$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$

// So $(g \\circ f)(x) = 2x^2 - 7$.

// The two composite functions are different, confirming that composition is not commutative.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain of Composite Functions`,
//     content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Two conditions must be satisfied:

// 1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

// 2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

// Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

// For $(f \\circ g)(x) = \\sqrt{x - 3}$:

// Condition 1: $g$ accepts all real $x$ — no restriction here.

// Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

// The domain of $f \\circ g$ is $[3, \\infty)$.

// Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

// For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

// Condition 1: $g$ accepts all real $x$.

// Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

// The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.

// The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Non-Commutativity`,
//     content: `Composition is not commutative: $f \\circ g$ does not generally equal $g \\circ f$. The order of the functions determines the result.

// Let $f(x) = x + 5$ and $g(x) = x^2$.

// $(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

// $(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$

// These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

// Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit, then to Rankine produces a different result than converting Celsius to Rankine, then to Fahrenheit — if such a path even made sense.

// In rare cases, $f \\circ g = g \\circ f$. When both functions are linear with the same slope but different intercepts, for example, or when one function is the identity. But these are special cases, not the general rule.

// The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Composing More Than Two Functions`,
//     content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

// For three functions $f$, $g$, and $h$:

// $$(f \\circ g \\circ h)(x) = f(g(h(x)))$$

// The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

// Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

// Step 1: $h(3) = 6$

// Step 2: $g(6) = 7$

// Step 3: $f(7) = 49$

// So $(f \\circ g \\circ h)(3) = 49$.

// The algebraic formula:

// $$h(x) = 2x$$
// $$g(h(x)) = 2x + 1$$
// $$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$

// Composition is associative: $(f \\circ g) \\circ h = f \\circ (g \\circ h)$. Grouping does not affect the result, though order still matters.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Composition with Itself`,
//     content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

// Let $f(x) = 2x$. Then:

// $$f(f(x)) = f(2x) = 2(2x) = 4x$$

// Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

// Let $f(x) = x^2$. Then:

// $$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$

// Squaring twice yields the fourth power.

// The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.

// Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Decomposing Functions`,
//     content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

// Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

// Inner function: $g(x) = x^2 + 1$

// Outer function: $f(x) = \\sqrt{x}$

// Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓

// Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

// Inner function: $g(x) = 3x - 7$

// Outer function: $f(x) = x^5$

// Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓

// Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

// The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Composition and Inverse Functions`,
//     content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:

// $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$$

// $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$$

// Each composition yields the identity function — the function that returns its input unchanged.

// Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

// $$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$

// $$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$

// This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

// The identity function $I(x) = x$ is the compositional equivalent of the number $1$ in multiplication: $f \\circ I = I \\circ f = f$ for any function $f$. Inverses compose to produce this neutral element.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Graphical Composition`,
//     content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

// To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

// Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

// Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

// The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

// Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

// Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Applications of Composition`,
//     content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

// Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

// $$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$

// Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

// $$f(g(p)) = 1.08(0.8p) = 0.864p$$

// The order matters: tax on the discounted price differs from discount on the taxed price.

// Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

// In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Composition Tasks at a Glance`,
//     content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


// const sectionsContent = {
//   obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core
 
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
// • [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
// ## Supporting
 
// • [Function](!/functions/definitions#function) — the building blocks being chained
// • [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },

//   obj1: {
//     title: `What is Function Composition`,
//     content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

// If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

// @academic[formula_callout:Composition of Functions
// $$(f \\circ g)(x) = f(g(x))$$
// /functions/formulas#composition_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

// Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

// Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Notation for Composition`,
//     content: `Several notations express the same composition:

// @@(f \\circ g)(x) = f(g(x))@@

// The symbol $\\circ$ denotes composition. Read $f \\circ g$ as "$f$ composed with $g$" or "$f$ of $g$."

// The notation $f(g(x))$ shows the structure explicitly: $g(x)$ is computed first, then $f$ is applied to that result. The inner function $g$ acts first; the outer function $f$ acts second.

// Some texts write $fg(x)$ without the composition symbol, relying on context to distinguish from multiplication. This notation risks confusion and is best avoided unless the meaning is clear.

// The order in the notation matters critically. In $f \\circ g$, the function $g$ appears on the right but acts first. The function $f$ appears on the left but acts second. This right-to-left reading matches the nested parentheses in $f(g(x))$: evaluate from the inside out.

// When speaking aloud, "$f$ of $g$ of $x$" follows the written order while preserving the evaluation sequence: start with $x$, apply $g$, then apply $f$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Evaluating Compositions at a Point`,
//     content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

// Step 1: Evaluate the inner function: compute $g(a)$.

// Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

// Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

// Step 1: $g(4) = 3(4) - 2 = 10$

// Step 2: $f(10) = 10^2 + 1 = 101$

// Therefore $(f \\circ g)(4) = 101$.

// Now find $(g \\circ f)(4)$ — the composition in the opposite order.

// Step 1: $f(4) = 4^2 + 1 = 17$

// Step 2: $g(17) = 3(17) - 2 = 49$

// Therefore $(g \\circ f)(4) = 49$.

// The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Finding Composite Functions Algebraically`,
//     content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

// Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

// Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

// $$f(g(x)) = (2x + 1)^2 - 4$$

// Expand and simplify:

// $$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$

// So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

// Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

// $$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$

// So $(g \\circ f)(x) = 2x^2 - 7$.

// The two composite functions are different, confirming that composition is not commutative.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain of Composite Functions`,
//     content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Formally:

// @academic[formula_callout:Domain of a Composition
// $$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$$
// /functions/formulas#domain_of_a_composition]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Two conditions must be satisfied:

// 1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

// 2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

// Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

// For $(f \\circ g)(x) = \\sqrt{x - 3}$:

// Condition 1: $g$ accepts all real $x$ — no restriction here.

// Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

// The domain of $f \\circ g$ is $[3, \\infty)$.

// Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

// For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

// Condition 1: $g$ accepts all real $x$.

// Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

// The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.

// The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Non-Commutativity`,
//     content: `Composition is not commutative: $f \\circ g$ does not generally equal $g \\circ f$. The order of the functions determines the result.

// Let $f(x) = x + 5$ and $g(x) = x^2$.

// $(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

// $(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$

// These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

// Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit, then to Rankine produces a different result than converting Celsius to Rankine, then to Fahrenheit — if such a path even made sense.

// In rare cases, $f \\circ g = g \\circ f$. When both functions are linear with the same slope but different intercepts, for example, or when one function is the identity. But these are special cases, not the general rule.

// The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Composing More Than Two Functions`,
//     content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

// For three functions $f$, $g$, and $h$:

// $$(f \\circ g \\circ h)(x) = f(g(h(x)))$$

// The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

// Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

// Step 1: $h(3) = 6$

// Step 2: $g(6) = 7$

// Step 3: $f(7) = 49$

// So $(f \\circ g \\circ h)(3) = 49$.

// The algebraic formula:

// $$h(x) = 2x$$
// $$g(h(x)) = 2x + 1$$
// $$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$

// Composition is associative: grouping does not affect the result, though order still matters.

// @academic[formula_callout:Composition Associativity
// $$(f \\circ g) \\circ h = f \\circ (g \\circ h)$$
// /functions/formulas#composition_associativity]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Composition with Itself`,
//     content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

// Let $f(x) = 2x$. Then:

// $$f(f(x)) = f(2x) = 2(2x) = 4x$$

// Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

// Let $f(x) = x^2$. Then:

// $$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$

// Squaring twice yields the fourth power.

// The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.

// Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Decomposing Functions`,
//     content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

// Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

// Inner function: $g(x) = x^2 + 1$

// Outer function: $f(x) = \\sqrt{x}$

// Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓

// Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

// Inner function: $g(x) = 3x - 7$

// Outer function: $f(x) = x^5$

// Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓

// Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

// The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Composition and Inverse Functions`,
//     content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:

// $$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$$

// $$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$$

// Each composition yields the identity function — the function that returns its input unchanged.

// Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

// $$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$

// $$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$

// This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

// The identity function $I(x) = x$ is the compositional equivalent of the number $1$ in multiplication: $f \\circ I = I \\circ f = f$ for any function $f$. Inverses compose to produce this neutral element.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Graphical Composition`,
//     content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

// To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

// Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

// Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

// The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

// Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

// Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Applications of Composition`,
//     content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

// Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

// $$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$

// Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

// $$f(g(p)) = 1.08(0.8p) = 0.864p$$

// The order matters: tax on the discounted price differs from discount on the taxed price.

// Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

// In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `Composition Tasks at a Glance`,
//     content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// Concept introduction (section 1, "What is Function Composition") —
// template B, definition first. Running instance: g(x) = 3x − 2 then
// f(x) = x² + 1, the pair the page evaluates in section 3. Old obj1 text is
// kept in sectionsContent.obj1, unused; its formula box and link, five
// passages and the compose demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciChainTable = ciTableOpen(['x', 'g(x) = 3x − 2', 'f(g(x)) = g(x)² + 1']) +
  ciRow(['0', '−2', '5']) +
  ciRow(['1', '1', '2'], { shade: true }) +
  ciRow(['2', '4', '17']) +
  ciRow(['4', '10', '101'], { shade: true, last: true }) +
  '</tbody></table>'
const ciCheckTable = ciTableOpen(['x', 'two steps: f(g(x))', 'one rule: 9x² − 12x + 5']) +
  ciRow(['0', '5', '0 − 0 + 5 = 5']) +
  ciRow(['1', '2', '9 − 12 + 5 = 2'], { shade: true }) +
  ciRow(['2', '17', '36 − 24 + 5 = 17']) +
  ciRow(['4', '101', '144 − 48 + 5 = 101'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj0 : {
  title: `Key Terms`,
  content: `
## Core
 
• [Composition of Functions](!/functions/definitions#composition_of_functions) — $(f \\circ g)(x) = f(g(x))$, output of $g$ becomes input of $f$
• [Inverse Function](!/functions/definitions#inverse_function) — composing a function with its inverse yields the identity: $f(f^{-1}(x)) = x$
 
## Supporting
 
• [Function](!/functions/definitions#function) — the building blocks being chained
• [Domain](!/functions/definitions#domain) — the domain of $f \\circ g$ requires $x$ in the domain of $g$ and $g(x)$ in the domain of $f$
• [One-to-One Function](!/functions/definitions#one_to_one_function) — required for a function to have an inverse, which composition can verify
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is Function Composition`,
    content: `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.

If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:

@academic[formula_callout:Composition of Functions
$$(f \\circ g)(x) = f(g(x))$$
/functions/formulas#composition_of_functions]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.

Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.

Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Composition Notation`,
    lead: `One operation, three spellings: the ring, the nested parentheses, and the juxtaposition some texts risk. The order rule — right side acts first — is the whole game, and all three forms appear among the [function symbols](!/math-symbols/functions).`,
    inherited: `$f(x)$, the letter conventions and substitution come from [function notation](!/functions/basics#5); the domain restrictions a composition inherits are written with [domain notation](!/functions/domain#2).`,
    entries: [
      {
        id: 'circ-ring',
        tex: `$f \\circ g$`,
        read: `f composed with g; f after g`,
        means: `The hollow ring is the composition operator: $f \\circ g$ is one new function, built by feeding $g$'s output to $f$. Read right-to-left — $g$ sits second but acts first; "f after g" is the reading that encodes the order.`,
        cases: `Iterates hide the ring: in dynamics $f^2$ means $f \\circ f$ — while the [squared shorthand](!/trigonometry/functions#notation) $\\sin^2\\theta$ squares the value; the superscript's meaning flips by field, so careful texts write $f \\circ f$ out.`,
        confusedWith: `The multiplication dot. $f \\circ g$ and $f \\cdot g$ differ by hollowness alone — one chains rules, the other multiplies outputs; and the ring is not the [degree mark](!/trigonometry/degrees-radians#notation) $°$, which rides superscript on a number.`,
      },
      {
        id: 'nested-form',
        tex: `$f(g(x))$`,
        read: `f of g of x`,
        means: `The self-explaining spelling: nesting shows the order — evaluate inside out, $g(x)$ first, then $f$ of the result. $(f \\circ g)(x) = f(g(x))$ is the bridge between the two forms.`,
        cases: `At a point the nesting becomes a two-step computation — $(f \\circ g)(4)$ runs $g(4)$ then $f$ of it, the drill of **Evaluating Compositions at a Point** below; spoken aloud, "f of g of x" preserves both order and sequence.`,
        confusedWith: `$g(f(x))$. Same letters, opposite machine — $f \\circ g$ and $g \\circ f$ are generally different functions, as the $101 \\neq 49$ example below demonstrates; the notation is order-critical.`,
      },
      {
        id: 'juxtaposition',
        tex: `$fg(x)$`,
        read: `f g of x — ambiguous`,
        means: `The risky spelling: some texts drop the ring and juxtapose, trusting context to rule out multiplication. Best avoided in elementary work — the same string means the product in [function arithmetic](!/functions/arithmetic), where $(fg)(x) = f(x) \\cdot g(x)$.`,
        cases: `Where it is standard: operator theory and abstract algebra compose by juxtaposition routinely, because composition is the only product those settings have.`,
        confusedWith: `A product. $fg(x)$ read as $f(x) \\cdot g(x)$ versus $f(g(x))$ — two different numbers from one string; the ring or the nest costs one symbol and removes the ambiguity entirely.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj3: {
    title: `Evaluating Compositions at a Point`,
    content: `To find $(f \\circ g)(a)$ for a specific input $a$, work from the inside out:

Step 1: Evaluate the inner function: compute $g(a)$.

Step 2: Evaluate the outer function at that result: compute $f(g(a))$.

@academic[example:Example
Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$. Find $(f \\circ g)(4)$.

Step 1: $g(4) = 3(4) - 2 = 10$

Step 2: $f(10) = 10^2 + 1 = 101$

Therefore $(f \\circ g)(4) = 101$.]@

@academic[pitfall,aside:true,width:35%:Multiplying instead of composing
Reading $\\circ$ as a product gives $f(4) \\cdot g(4) = 17 \\cdot 10 = 170$. Composition feeds the output of $g$ into $f$: $(f \\circ g)(4) = f(g(4)) = f(10) = 101$.
[Read more](!#pitfall-multiplying-instead-of-composing)]@

@academic[example:Example
Now find $(g \\circ f)(4)$ — the composition in the opposite order.

Step 1: $f(4) = 4^2 + 1 = 17$

Step 2: $g(17) = 3(17) - 2 = 49$

Therefore $(g \\circ f)(4) = 49$.]@

The two results differ: $101 \\neq 49$. The order of composition matters — $f \\circ g$ and $g \\circ f$ are generally different functions.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Finding Composite Functions Algebraically`,
    content: `To find the formula for $(f \\circ g)(x)$, substitute the entire expression for $g(x)$ into $f$ wherever $f$ has its input variable.

Let $f(x) = x^2 - 4$ and $g(x) = 2x + 1$. Find $(f \\circ g)(x)$.

Start with $f(x) = x^2 - 4$. Replace every $x$ with $g(x) = 2x + 1$:

@academic[formula_callout:Finding Composite Functions Algebraically
$$f(g(x)) = (2x + 1)^2 - 4$$]@

Expand and simplify:

@academic[formula_callout:Finding Composite Functions Algebraically
$$(2x + 1)^2 - 4 = 4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$$]@

So $(f \\circ g)(x) = 4x^2 + 4x - 3$.

Now find $(g \\circ f)(x)$. Start with $g(x) = 2x + 1$. Replace $x$ with $f(x) = x^2 - 4$:

@academic[formula_callout:Finding Composite Functions Algebraically
$$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$$]@

So $(g \\circ f)(x) = 2x^2 - 7$.

The two composite functions are different, confirming that composition is not commutative.

@academic[pitfall,aside:true,width:35%:Distributing to the first term only
Expanding $2(x^2 - 4) + 1$ as $2x^2 - 4 + 1$ doubles only the first term and gives $2x^2 - 3$. The $2$ multiplies all of $f(x)$: $2x^2 - 8 + 1 = 2x^2 - 7$, and indeed $g(f(0)) = g(-4) = -7$.
[Read more](!#pitfall-distributing-to-the-first-term-only)]@

In both directions the inner formula goes in as a single unit. The outer function acts on all of it at once — $f$ squares the whole of $2x + 1$ before subtracting $4$, and $g$ doubles the whole of $x^2 - 4$ before adding $1$. The substitution is therefore written with brackets first and expanded only afterwards, and the expanded result is a new function of $x$.

For step-by-step results on your own pair of functions, use the [composition calculator](https://functionsexplorer.com/calculators/composition) on Functions Explorer.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Domain of Composite Functions`,
    content: `The [domain](!/functions/domain) of a composite function $f \\circ g$ is not simply the intersection of the two domains. Formally:

@academic[formula_callout:Domain of a Composition
$$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$$
/functions/formulas#domain_of_a_composition]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

Two conditions must be satisfied:

1. $x$ must be in the domain of $g$ — the inner function must be able to process the input.

2. $g(x)$ must be in the domain of $f$ — the output of $g$ must be a valid input for $f$.

@academic[example:Example
Let $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = x - 3$ with domain $(-\\infty, \\infty)$.

For $(f \\circ g)(x) = \\sqrt{x - 3}$:

Condition 1: $g$ accepts all real $x$ — no restriction here.

Condition 2: $f$ requires $g(x) \\geq 0$, so $x - 3 \\geq 0$, meaning $x \\geq 3$.

The domain of $f \\circ g$ is $[3, \\infty)$.]@

@academic[example:Example
Let $f(x) = 1/x$ with domain $x \\neq 0$ and $g(x) = x^2 - 1$.

For $(f \\circ g)(x) = \\dfrac{1}{x^2 - 1}$:

Condition 1: $g$ accepts all real $x$.

Condition 2: $f$ requires $g(x) \\neq 0$, so $x^2 - 1 \\neq 0$, meaning $x \\neq \\pm 1$.

The domain of $f \\circ g$ is $\\{x : x \\neq -1 \\text{ and } x \\neq 1\\}$.]@

@academic[pitfall,aside:true,width:35%:Reading the domain from the simplified formula
With $f(x) = x^2$ and $g(x) = \\sqrt{x}$, the formula $f(g(x)) = (\\sqrt{x})^2 = x$ seems to accept every $x$, but $g(-4)$ does not exist. Condition 1 removes all $x < 0$, so the domain is $[0, \\infty)$.
[Read more](!#pitfall-reading-the-domain-from-the-simplified-formula)]@

In both examples condition 1 removed nothing, because the inner function was a polynomial that accepts every real number. When the inner function carries a restriction of its own — a square root, a fraction, a logarithm — condition 1 removes inputs before $f$ is ever reached. Both conditions together decide the domain, and they are applied to the two original functions, one step at a time.

The table below collects these worked examples side by side so the two-condition structure stands out at a glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Non-Commutativity`,
    content: ``,
  contentAfterRule2: `

The order of the functions determines the result.

@academic[example:Example
Let $f(x) = x + 5$ and $g(x) = x^2$.

$(f \\circ g)(x) = f(g(x)) = f(x^2) = x^2 + 5$

$(g \\circ f)(x) = g(f(x)) = g(x + 5) = (x + 5)^2 = x^2 + 10x + 25$]@

These are different functions with different [graphs](!/functions/graphs) and different values at most inputs. Only at specific points might they coincide by accident.

Non-commutativity reflects the asymmetry of chained processes. Converting Celsius to Fahrenheit means multiplying by $1.8$ and then adding $32$, which sends $100$ to $212$; adding $32$ first and then multiplying gives $(100 + 32) \\cdot 1.8 = 237.6$, a wrong reading.


In rare cases, $f \\circ g = g \\circ f$. When both functions are shifts $x + p$ and $x + q$, for example, or when one function is the identity. But these are special cases, not the general rule.

Linear functions show how narrow these cases are. For $f(x) = ax + b$ and $g(x) = cx + d$, the two orders give $(f \\circ g)(x) = acx + ad + b$ and $(g \\circ f)(x) = acx + bc + d$. The slopes always agree, so everything rests on the two constant terms, and for most choices of $a$, $b$, $c$, $d$ they differ.

The table below sets $f \\circ g$ and $g \\circ f$ side by side for this pair to make the asymmetry concrete.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Composing More Than Two Functions`,
    content: `Composition extends to three or more functions. The principle remains the same: evaluate from the innermost function outward.

For three functions $f$, $g$, and $h$:

@academic[formula_callout:Composing More Than Two Functions
$$(f \\circ g \\circ h)(x) = f(g(h(x)))$$]@

The function $h$ acts first on $x$, producing $h(x)$. Then $g$ acts on that result, producing $g(h(x))$. Finally $f$ acts, producing $f(g(h(x)))$.

@academic[example:Example
Let $f(x) = x^2$, $g(x) = x + 1$, and $h(x) = 2x$. Find $(f \\circ g \\circ h)(3)$.

Step 1: $h(3) = 6$

Step 2: $g(6) = 7$

Step 3: $f(7) = 49$

So $(f \\circ g \\circ h)(3) = 49$.]@

The algebraic formula:

@academic[formula_callout:Composing More Than Two Functions
$$h(x) = 2x$$]@
@academic[formula_callout:Composing More Than Two Functions
$$g(h(x)) = 2x + 1$$]@
@academic[formula_callout:Composing More Than Two Functions
$$f(g(h(x))) = (2x + 1)^2 = 4x^2 + 4x + 1$$]@

Composition is associative: grouping does not affect the result, though order still matters.`,
  contentAfterRule1: `
@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Composition with Itself`,
    content: `A function can be composed with itself. The notation $f \\circ f$ means applying $f$ twice in succession, and $(f \\circ f)(x) = f(f(x))$.

Let $f(x) = 2x$. Then:

@academic[formula_callout:Composition with Itself
$$f(f(x)) = f(2x) = 2(2x) = 4x$$]@

Applying $f$ twice multiplies by $4$. Applying three times gives $f(f(f(x))) = 8x$. Each application doubles the input.

Let $f(x) = x^2$. Then:

@academic[formula_callout:Composition with Itself
$$f(f(x)) = f(x^2) = (x^2)^2 = x^4$$]@

Squaring twice yields the fourth power.

The notation $f^2$ sometimes denotes $f \\circ f$, meaning $f$ composed with itself — not $f$ squared as a multiplication. Context determines the meaning. When clarity is needed, write $f \\circ f$ or $f(f(x))$ explicitly.


Iterated composition leads to sequences and dynamical systems. Starting with $x_0$, define $x_1 = f(x_0)$, $x_2 = f(x_1) = f(f(x_0))$, and so on. The behavior of these iterates reveals long-term dynamics of the function.

A rule as simple as $f(x) = 4x(1 - x)$ shows how far this can go. It sends every number in $[0, 1]$ back into $[0, 1]$, so it can be applied again and again: starting from $x_0 = 0.3$, the iterates are $0.84$, $0.5376$, $0.99434\\ldots$, $0.02249\\ldots$, and they never settle into a repeating pattern.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Decomposing Functions`,
    content: `Decomposition reverses composition: given a function $h$, express it as $h = f \\circ g$ for simpler functions $f$ and $g$.

@academic[example:Example
Consider $h(x) = \\sqrt{x^2 + 1}$. This function squares the input, adds one, then takes the square root. Identify the inner and outer operations:

Inner function: $g(x) = x^2 + 1$

Outer function: $f(x) = \\sqrt{x}$

Check: $f(g(x)) = f(x^2 + 1) = \\sqrt{x^2 + 1} = h(x)$. ✓]@

@academic[example:Example
Consider $h(x) = (3x - 7)^5$. The structure is: form $3x - 7$, then raise to the fifth power.

Inner function: $g(x) = 3x - 7$

Outer function: $f(x) = x^5$

Check: $f(g(x)) = (3x - 7)^5 = h(x)$. ✓]@

Decomposition is not unique. The function $h(x) = (x + 1)^2$ can be written as $f \\circ g$ with $f(x) = x^2$ and $g(x) = x + 1$, or as $f \\circ g$ with $f(x) = (x + 1)^2$ and $g(x) = x$ (trivial decomposition). Choose the decomposition that serves the purpose — simplifying analysis, enabling substitution in calculus, or revealing structure.

The table below collects the worked decompositions covered above with their inner and outer parts and a verification step.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Composition and Inverse Functions`,
    content: `Composition provides the defining property of [inverse functions](!/functions/inverse). If $f^{-1}$ is the inverse of $f$, then:`,
  contentAfterRule4: `
Each composition yields the identity function — the function that returns its input unchanged.

Let $f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$. Verify:

@academic[formula_callout:Composition and Inverse Functions
$$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right) = 2 \\cdot \\frac{x - 3}{2} + 3 = (x - 3) + 3 = x \\checkmark$$]@

@academic[formula_callout:Composition and Inverse Functions
$$f^{-1}(f(x)) = f^{-1}(2x + 3) = \\frac{(2x + 3) - 3}{2} = \\frac{2x}{2} = x \\checkmark$$]@`,
    afterProof: `@academic[pitfall,aside:true,width:35%:Taking the inverse as a reciprocal
Using $\\frac{1}{2x + 3}$ for $f^{-1}(x)$ fails the check: at $x = 0$ it gives $\\frac{1}{3}$, and $f\\left(\\frac{1}{3}\\right) = \\frac{2}{3} + 3 = \\frac{11}{3}$, not $0$. The $-1$ marks the inverse function, $f^{-1}(x) = \\frac{x - 3}{2}$.
[Read more](!#pitfall-taking-the-inverse-as-a-reciprocal)]@

This verification method confirms that two functions are inverses. If either composition fails to produce $x$, the functions are not inverses.

In practice the check rejects a wrong candidate quickly: a single input that does not come back unchanged is enough. A formula that passes both compositions for every $x$ in the domain is the inverse, since a function has only one.

`,
  afterProofAfterRule3: `

Inverses compose to produce this neutral element.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Graphical Composition`,
    content: `Composing functions graphically requires reading values from two [graphs](!/functions/graphs) in sequence.

To find $(f \\circ g)(a)$ from graphs of $f$ and $g$:

Step 1: On the graph of $g$, locate $x = a$ on the horizontal axis. Read the corresponding $y$-value; this is $g(a)$.

Step 2: On the graph of $f$, locate $x = g(a)$ on the horizontal axis. Read the corresponding $y$-value; this is $f(g(a)) = (f \\circ g)(a)$.

The output of $g$ becomes the input for $f$. Each composition evaluation requires two graph readings.

Building the entire graph of $f \\circ g$ from graphs of $f$ and $g$ is labor-intensive. For each $x$-value, perform the two-step reading. The result is a new curve whose shape depends on both component functions.

Graphical composition is most useful for specific point evaluations or for understanding conceptually how the functions interact. For detailed graphing, algebraic methods are more efficient.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Applications of Composition`,
    content: `Composition models processes that occur in stages, where the output of one stage feeds into the next.

Unit conversions often chain. To convert Celsius to Kelvin, add $273.15$. To convert Kelvin to Rankine, multiply by $1.8$. The composition converts Celsius directly to Rankine:

@academic[formula_callout:Applications of Composition
$$R(C) = 1.8(C + 273.15) = 1.8C + 491.67$$]@

Pricing calculations chain. A $20\\%$ discount applies first: $g(p) = 0.8p$. Then $8\\%$ tax applies: $f(x) = 1.08x$. The final price:

@academic[formula_callout:Applications of Composition
$$f(g(p)) = 1.08(0.8p) = 0.864p$$]@

Here the order does not matter, since both steps are scalings: $0.8(1.08p) = 1.08(0.8p)$. It would matter with a fixed-amount discount such as $p - 10$.

Growth models chain. If population depends on resources, and resources depend on time, then population depends on time through composition.

In each case, composition captures the sequential nature of the process. The intermediate quantity — Kelvin, discounted price, resource level — may never be explicitly calculated, but it mediates the relationship between initial input and final output.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas of composition in the order the page builds them. Each row names a formula with a line on where it comes from and a link to its section, states it, and says what it gives.

It opens with the definition, where one function feeds its output to the next, and the rule for the domain of a composition, which keeps only the inputs both steps accept. A chain of three functions and the grouping rule follow, then a function composed with itself. The last two rows compose a function with its inverse in both orders, and both return the input.`,
    before: ``,
    after: `Every formula here is read from the inside out: the function written closest to the input acts first. That habit settles the order in a chain, finds the domain of a composition, and turns the two inverse rows into a quick test of whether two functions undo each other.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Six mistakes come up again and again when functions are composed. Four are marked where they happen in the sections above. Composing in the wrong order is the one that **Evaluating Compositions at a Point** and **Non-Commutativity** already show, and squaring instead of composing is the one that **Composition with Itself** points out. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip breaks the chain of a composition. In $(f \\circ g)(x)$ the output of $g$ becomes the input of $f$: nothing is multiplied, $g$ goes first, the whole of $f(x)$ replaces $x$ in $g$, the domain is read from the original functions, $f \\circ f$ applies $f$ twice rather than squaring it, and an inverse undoes $f$ rather than taking its reciprocal. Pushing one number through the chain step by step catches each slip.`,
    link: '',
  },

  obj13: {
    title: `Composition Tasks at a Glance`,
    content: `Composition shows up in a wide range of tasks — evaluating at a point, finding a formula, determining a domain, decomposing a complex expression, verifying inverses. The procedures share the same inside-out evaluation logic but the deliverable differs from task to task. The table below collects every task covered above with what's given, the procedure to follow, and an example of the result — useful as a checklist when a problem invokes composition and the right approach isn't immediately obvious.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Function Composition FAQ`,
  },
}


const introContent = {
  id: "intro",
  title: "Functions Within Functions",
  content: `Some processes happen in stages. Convert a temperature from Celsius to Fahrenheit, then from Fahrenheit to Rankine. Apply a discount to a price, then add tax to the result. Each stage is a function, and the stages chain together — the output of one becomes the input of the next.

This chaining is composition. Given functions $f$ and $g$, the composition $f \\circ g$ applies $g$ first, then feeds the result into $f$. The output of $g$ becomes the input of $f$, creating a single combined process from two separate ones.`
}




// FAQ pass 2026-10-31: kept "which function is applied first". Cut four
// questions that restate h2s: f(g(x)) vs g(f(x)) (Non-Commutativity), the
// composite domain (Domain of Composite Functions; its answer also said the
// simplified formula hides the second condition, the page shows the first),
// decomposing (Decomposing Functions) and composing with the inverse
// (Composition and Inverse Functions). Added the f² notation and the
// 4x(1 - x) error doubling (Composition with Itself text and fact box), linear
// functions that commute (fact box under Non-Commutativity) and discount-then-
// tax order (one sentence under Applications of Composition).
const faqQuestions = {
  obj1: {
    question: "Which function is applied first in f(g(x))?",
    answer: "The inner one. Work outward from the input: g acts on x first, and f then acts on whatever g produced. The notation reads right to left, which feels backwards compared with the written order and is the single most common source of composition mistakes.",
    sectionId: "3"
  },
  obj2: {
    question: "Does $f^2(x)$ mean $f(f(x))$ or $f(x)$ squared?",
    answer: "It depends on the field, so read the context. In iteration and dynamics $f^2$ means $f \\circ f$: for $f(x) = 2x$ that is $f(f(x)) = 4x$. In trigonometry $\\sin^2\\theta$ means $(\\sin\\theta)^2$, the square of the output, and read that way the same $f$ would give $4x^2$. Careful texts avoid the clash by writing $f \\circ f$ or $f(f(x))$ in full.",
    sectionId: "8"
  },
  obj3: {
    question: "When do two linear functions commute?",
    answer: "When they share a fixed point, provided neither slope is $1$. For $f(x) = ax + b$ and $g(x) = cx + d$ both orders have slope $ac$, so only the constants $ad + b$ and $bc + d$ can differ. The functions $2x + 1$ and $3x + 2$ both send $-1$ to $-1$, and both orders give $6x + 5$. Two shifts $x + p$ and $x + q$ always commute, though they have no fixed point.",
    sectionId: "6"
  },
  obj4: {
    question: "Does it matter whether a discount or the tax is applied first?",
    answer: "Not for a percentage discount, but it does for a fixed amount off. A $20\\%$ discount and an $8\\%$ tax are both scalings, so either order gives $0.864p$. With $10$ off instead, discounting first gives $1.08(p - 10) = 1.08p - 10.8$, while taxing first gives $1.08p - 10$. The price is $0.80$ lower when the discount comes first, because the tax is then charged on the smaller amount.",
    sectionId: "12"
  },
  obj5: {
    question: "Why does iterating $4x(1 - x)$ on a computer go wrong?",
    answer: "Because every step doubles the error. Writing $x = \\sin^2\\theta$ turns $4x(1 - x)$ into $\\sin^2 2\\theta$, so each application doubles the angle, and any error in the starting value doubles with it. A computer keeps about 16 significant digits and $2^{50}$ is roughly $10^{15}$, so after about 50 steps the computed iterates no longer track the true ones, even though each single step is accurate.",
    sectionId: "8"
  }
}

  const seoData = {
    title: "Function Composition | Learn Math Class",
    description: "Master function composition with step-by-step examples. Learn to evaluate composite functions, find composite function domains, and decompose complex functions.",
    keywords: keyWords.join(", "),
    url: "/functions/composition",
    name: "Function Composition"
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
        "name": "Learn Math Class"
      },
      "teaches": [
        "What function composition is and how (f ∘ g)(x) = f(g(x)) works",
        "Composition notation including f ∘ g and fog notation",
        "How to evaluate composite functions at a specific point",
        "How to find composite functions algebraically by substitution",
        "How to determine the domain of a composite function",
        "How to decompose a complex function into simpler component functions"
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
  const csG = { name: 'g', rule: '3x − 2', fn: (x) => 3 * x - 2 };
  const csF = { name: 'f', rule: 'x² + 1', fn: (x) => x * x + 1 };
  const csChain = {
    kind: 'chain', svgTitle: '(f o g)(4) = 101 and (g o f)(4) = 49',
    rows: [
      { title: '(f ∘ g)(4)', input: 4, steps: [csG, csF], note: 'inner g first, then f' },
      { title: '(g ∘ f)(4)', input: 4, steps: [csF, csG], note: 'inner f first, then g' },
    ],
    caption: 'Work from the inside out — and the order matters: 101 ≠ 49',
  };
  const csGraphical = {
    kind: 'graphical', svgTitle: '(f o g)(0) read from two graphs', a: 0,
    g: { fn: (x) => 3 * x - 2, xRange: [-1.5, 2.5], yRange: [-3, 4], title: 'step 1 · graph of g(x) = 3x − 2' },
    f: { fn: (x) => x * x + 1, xRange: [-3, 3], yRange: [-1, 10], title: 'step 2 · graph of f(x) = x² + 1' },
  };

  const conceptIntroFigures = {
    chainTable: ciChainTable,
    checkTable: ciCheckTable,
  };

  const demoUnits = {
    compose: demoUnitFrame({
      svg: functionCompositionDiagrams.quadratic,
      caption: 'f(x) = x&#178;, g(x) = sin x: f(g(x)) = (sin x)&#178;',
      text: 'The output of the inner function feeds the outer one: every value sin x is squared, so the composite curve is the sine wave with its negative halves folded up. Swap the order and g(f(x)) = sin(x&#178;) is a wave that speeds up as x grows; the two composites are different functions. Compare the two orders for any pair on the',
      href: '/functions/visual-tools/composition',
      linkText: 'function composition explorer',
    }),
    self: demoUnitFrame({
      svg: functionCompositionDiagrams.selfCompose,
      caption: 'f composed with itself',
      text: 'Applying the same rule twice gives a new curve, f(f(x)), drawn beside f: the second application acts on the outputs of the first. Repeating a function is how iteration and recursion begin. See how the shape changes with each extra application on the',
      href: '/functions/visual-tools/composition',
      linkText: 'function composition explorer',
    }),
    inversePair: demoUnitFrame({
      svg: functionCompositionDiagrams.inversePair,
      caption: 'f(x) = e&#710;x, g(x) = ln x: f(g(x)) = x',
      text: 'Composed in either order the two curves collapse onto the line y = x: the logarithm undoes the exponential and the exponential undoes the logarithm, which is the defining property of an inverse pair drawn out. The only trace of the pair is the domain restriction x &gt; 0 inherited from ln. Check any candidate pair the same way on the',
      href: '/functions/visual-tools/composition',
      linkText: 'function composition explorer',
    }),
    insideOut: demoUnitFrame({
      svg: renderCompositionSteps(csChain),
      caption: 'Inside out, in both orders',
      text: 'The section\'s two evaluations side by side. For (f &#8728; g)(4) the input goes through g first, 3(4) &#8722; 2 = 10, and that 10 is what f receives: 10&#178; + 1 = 101. Swap the order and f acts first: 4&#178; + 1 = 17, then g gives 3(17) &#8722; 2 = 49. Same two functions, same input, different results.',
    }),
    graphRead: demoUnitFrame({
      svg: renderCompositionSteps(csGraphical),
      caption: 'Two graph readings, one composition',
      text: 'To find (f &#8728; g)(0) from graphs: on the graph of g, go from x = 0 to the curve and read g(0) = &#8722;2. That output is the next input &#8212; find &#8722;2 on the x-axis of f\'s graph, go up to the curve and read f(&#8722;2) = 5. Every point of f &#8728; g takes this pair of readings.',
    }),
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-instead-of-composing', name: `Multiplying instead of composing`, errorAt: 1,
        what: `The value $(f \\circ g)(a)$ is computed as $f(a) \\cdot g(a)$: both functions are evaluated at the same input and their outputs are multiplied.`,
        wrong: [`With $f(x) = x^2 + 1$ and $g(x) = 3x - 2$, $f(4) = 17$ and $g(4) = 10$,`, `So $(f \\circ g)(4)$ is given as $17 \\cdot 10 = 170$.`],
        right: [`With $f(x) = x^2 + 1$ and $g(x) = 3x - 2$, $f(4) = 17$ and $g(4) = 10$,`, `$g$ acts first and its output becomes the input of $f$. $g(4) = 3(4) - 2 = 10$, then $f(10) = 10^2 + 1 = 101$, so $(f \\circ g)(4) = 101$.`],
        why: `The ring $\\circ$ looks like the multiplication dot, and the product $(fg)(x)$ of [function arithmetic](!/functions/arithmetic) is built from the same two letters.`,
        check: `In a composition only the inner function sees the original input. If $f(4)$ appears in the working for $(f \\circ g)(4)$, the chain was never formed.` },
      { id: 'composing-in-the-wrong-order', name: `Composing in the wrong order`, errorAt: 0,
        what: `The symbol $f \\circ g$ is read from left to right, so $f$ is applied first and $g$ second. That computes $g \\circ f$ instead.`,
        wrong: [`For $(f \\circ g)(4)$ with the same $f$ and $g$, first $f(4) = 17$, then $g(17) = 3(17) - 2 = 49$.`],
        right: [`First $g(4) = 10$, then $f(10) = 101$. The value $49$ is $(g \\circ f)(4)$, a different composition.`],
        why: `The written order is $f$ then $g$, but the order of action is $g$ then $f$; the notation reads from right to left.`,
        check: `Rewrite the symbol in nested form, $f(g(4))$. The innermost brackets are evaluated first, so $g$ goes first.` },
      { id: 'distributing-to-the-first-term-only', name: `Distributing to the first term only`, errorAt: 1,
        what: `When the inner formula is substituted into the outer function, the outer function's operation is applied to only part of it, usually because the substituted expression is written without brackets.`,
        wrong: [`For $f(x) = x^2 - 4$ and $g(x) = 2x + 1$,`, `$g(f(x)) = 2x^2 - 4 + 1 = 2x^2 - 3$.`],
        right: [`For $f(x) = x^2 - 4$ and $g(x) = 2x + 1$,`, `$g(f(x)) = 2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$.`],
        why: `The substitution is done in the head, the brackets are never written, and the $2$ lands only on the first term it meets.`,
        check: `Evaluate at one point step by step. $f(0) = -4$ and $g(-4) = -8 + 1 = -7$; the right formula gives $-7$ at $x = 0$, the wrong one gives $-3$.` },
      { id: 'reading-the-domain-from-the-simplified-formula', name: `Reading the domain from the simplified formula`, errorAt: 1,
        what: `The domain of $f \\circ g$ is read from the final simplified formula, so the restriction of the inner function drops out of sight and condition 1 is never applied.`,
        wrong: [`For $f(x) = x^2$ and $g(x) = \\sqrt{x}$, $f(g(x)) = (\\sqrt{x})^2 = x$,`, `So the domain is given as all real numbers.`],
        right: [`For $f(x) = x^2$ and $g(x) = \\sqrt{x}$, $f(g(x)) = (\\sqrt{x})^2 = x$,`, `Condition 1 requires $x$ in the domain of $g$, so $x \\geq 0$. Condition 2 adds nothing, since $f$ accepts every real number. The domain is $[0, \\infty)$: at $x = -4$ the first step, $g(-4) = \\sqrt{-4}$, is not a real number, so the input never reaches $f$.`],
        why: `Simplifying removes the square root, and with it the visible sign that negative inputs are not allowed.`,
        check: `Apply both conditions to the original functions before simplifying, and push one doubtful input through the inner function first.` },
      { id: 'squaring-instead-of-composing-with-itself', name: `Squaring instead of composing with itself`, errorAt: 1,
        what: `The composition $f \\circ f$, written $f^2$ in some texts, is computed as $f(x) \\cdot f(x)$, the square of the output, instead of applying $f$ twice.`,
        wrong: [`For $f(x) = 2x$,`, `$(f \\circ f)(x) = (2x)^2 = 4x^2$.`],
        right: [`For $f(x) = 2x$,`, `$f(f(x)) = f(2x) = 2(2x) = 4x$. At $x = 3$, $f(3) = 6$ and $f(6) = 12$, which matches $4x = 12$, while $4x^2$ gives $36$.`],
        why: `$f^2$ is used for both meanings, and squaring is the meaning met first, with numbers and with $\\sin^2\\theta$.`,
        check: `Compute $f(f(a))$ for one number $a$ step by step and compare it with the formula.` },
      { id: 'taking-the-inverse-as-a-reciprocal', name: `Taking the inverse as a reciprocal`, errorAt: 1,
        what: `The symbol $f^{-1}$ is read as $\\frac{1}{f}$, so the reciprocal of the output is taken as the inverse function and put into the composition check.`,
        wrong: [`For $f(x) = 2x + 3$,`, `The candidate is $\\frac{1}{2x + 3}$. Then $f\\left(\\frac{1}{2x + 3}\\right) = \\frac{2}{2x + 3} + 3$, which is not $x$; at $x = 0$ it equals $\\frac{2}{3} + 3 = \\frac{11}{3}$.`],
        right: [`For $f(x) = 2x + 3$,`, `The inverse undoes $f$ step by step, $f^{-1}(x) = \\frac{x - 3}{2}$, and $f(f^{-1}(x)) = (x - 3) + 3 = x$ for every $x$.`],
        why: `For numbers $a^{-1} = \\frac{1}{a}$, and the same exponent on a function is read the same way.`,
        check: `Run the composition at one convenient input. An inverse returns that input unchanged; $\\frac{11}{3} \\neq 0$ rejects the reciprocal at once.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it gives' },
    ],
    rows: [
      { name: 'Composition', formula: '$(f \\circ g)(x) = f(g(x))$', says: 'one function that applies $g$ first and $f$ second',
        sub: 'The output of $g$ becomes the input of $f$, as [what is function composition](!#1) explains.' },
      { name: 'Domain of a composition', formula: '$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$', says: 'the inputs that both steps accept',
        sub: 'Not the plain intersection of the two domains; [domain of composite functions](!#5) checks both conditions.' },
      { name: 'Three functions', formula: '$(f \\circ g \\circ h)(x) = f(g(h(x)))$', says: 'a chain worked from the innermost function outward',
        sub: 'Here $h$ acts first, then $g$, then $f$, as [composing more than two functions](!#7) shows.' },
      { name: 'Associativity', formula: '$(f \\circ g) \\circ h = f \\circ (g \\circ h)$', says: 'the same function under either grouping',
        sub: 'Grouping does not change the result, though the order still does, from [composing more than two functions](!#7).' },
      { name: 'Composition with itself', formula: '$(f \\circ f)(x) = f(f(x))$', says: 'the result of applying $f$ twice',
        sub: 'Some books write it $f^2$, which here does not mean $f$ squared; see [composition with itself](!#8).' },
      { name: 'Function after its inverse', formula: '$(f \\circ f^{-1})(x) = f(f^{-1}(x)) = x$', says: 'the input back, unchanged',
        sub: 'Composing a function with its inverse gives the identity function, from [composition and inverse functions](!#10).' },
      { name: 'Inverse after the function', formula: '$(f^{-1} \\circ f)(x) = f^{-1}(f(x)) = x$', says: 'the input back in the other order too',
        sub: 'Both orders must return $x$ before two functions count as inverses, as [composition and inverse functions](!#10) checks.' },
    ],
  };

  // ProofSteps 2026-11-08: "Checking an inverse pair by composition" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$f(x) = 2x + 3$ and $f^{-1}(x) = \\dfrac{x - 3}{2}$ are inverses' },
    steps: [
      { math: '$f(f^{-1}(x)) = f\\left(\\frac{x - 3}{2}\\right)$', tag: 'substitute', why: 'Put $f^{-1}(x)$ into $f$' },
      { math: '$= 2 \\cdot \\frac{x - 3}{2} + 3$', tag: 'apply f', why: '$f$ doubles and adds $3$' },
      { math: '$= (x - 3) + 3$', tag: 'cancel', why: 'The $2$s cancel' },
      { math: '$= x$', tag: 'first check', key: true, why: 'The first composition yields the identity' },
      { math: '$f^{-1}(f(x)) = f^{-1}(2x + 3)$', tag: 'substitute', why: 'Put $f(x)$ into $f^{-1}$' },
      { math: '$= \\frac{(2x + 3) - 3}{2}$', tag: 'apply inverse', why: '$f^{-1}$ subtracts $3$ and halves' },
      { math: '$= \\frac{2x}{2} = x$', tag: 'second check', why: 'The second composition yields the identity as well' },
    ],
    conclusion: { text: '$f \\circ f^{-1} = f^{-1} \\circ f = I$', say: 'Each composition yields the identity function, the function that returns its input unchanged.' },
  };

  // Procedure rollout 2026-11-14: Three functions, from the inside out (obj7).
  const threeCompositionSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(f \\circ g \\circ h)(3)$ with $f(x) = x^2$, $g(x) = x + 1$, $h(x) = 2x$',
      rows: [
        { step: 'The innermost function acts first', example: '$h(3) = 6$' },
        { step: 'The next function acts on that result', example: '$g(6) = 7$' },
        { step: 'The outermost function acts last', example: '$f(7) = 49$' },
      ],
    },
  };

   return {
      props:{
        pageTheorems,
    threeCompositionSteps,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj5Table,
         obj6Table,
         obj9Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Function Composition | Learn Math Class",
        description: "Master function composition with step-by-step examples. Learn to evaluate composite functions, find composite function domains, and decompose complex functions.",
        keywords: keyWords.join(", "),
        url: "/functions/composition",
         name: "Function Composition"
      },
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function CompositionPage({ pageTheorems,  threeCompositionSteps, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj5Table,
  obj6Table,
  obj9Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template B (definition first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Many rules come in two steps, and keeping them as two separate functions means carrying the middle value by hand.`,
        content: [
          `"Triple the number and subtract 2, then square the result and add 1" is one process, but written as two functions you must work out the first answer, write it down, and feed it to the second. It is like an assembly line where each station hands its part to the next: what matters is the finished product, not the part in between.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [composition](!/functions/definitions#composition_of_functions) of $f$ with $g$, written $f \\circ g$, is the function that sends $x$ to $f(g(x))$: apply $g$ first, then apply $f$ to its output.`,
        formula: [
          `If $g$ takes an input $x$ and produces $g(x)$, and $f$ then takes $g(x)$ and produces $f(g(x))$, the composition $f \\circ g$ captures this two-step process as a single function:`,
          `@academic[formula_callout:Composition of Functions
$$(f \\circ g)(x) = f(g(x))$$
/functions/formulas#composition_of_functions]@`,
          `@academic[formulas_link:Browse all functions formulas
/functions/formulas]@`,
        ],
        footer: `Read it inside out: $g$ is written on the right, but it acts first.`,
      },
      {
        id: 'kind',
        lead: `f ∘ g is a function in its own right — one input, one output — built from two others.`,
        content: [
          `Function composition connects two functions in sequence: the output of the first becomes the input of the second. The result is a new function that combines both operations.`,
          <div key={'unit-compose'} dangerouslySetInnerHTML={{ __html: demoUnits.compose }} />,
          `The function $g$ acts first, transforming the original input. The function $f$ acts second, transforming the intermediate result. The final output depends on both functions working in sequence.`,
          `Composition differs fundamentally from [arithmetic](!/functions/arithmetic). Adding functions combines their outputs at the same input: $(f + g)(x) = f(x) + g(x)$. Composing functions chains their operations: $(f \\circ g)(x) = f(g(x))$. The input to $f$ in composition is not $x$ but $g(x)$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `With g(x) = 3x − 2 and f(x) = x² + 1, each input passes through g and then through f.`,
        content: [
          `The middle column is the value handed from $g$ to $f$; the last column is $(f \\circ g)(x)$.`,
          ciTable('chainTable'),
        ],
      },
      {
        id: 'verify',
        lead: `The definition promised a single function, and it delivers one: the two steps collapse into one rule.`,
        content: [
          `Substituting $g(x)$ into $f$ gives $(f \\circ g)(x) = (3x - 2)^2 + 1 = 9x^2 - 12x + 5$, a formula with no middle step at all. It gives the same outputs as the two-step chain.`,
          ciTable('checkTable'),
        ],
      },
      {
        id: 'caveat',
        lead: `Two limits on the definition: the order is fixed, and not every x gets through.`,
        content: [
          `The order of the two functions is part of the definition, not a detail.`,
          `Here $g \\circ f$ sends $4$ to $g(17) = 49$, not $101$ — see [non-commutativity](!/functions/composition#6). And $x$ belongs to $f \\circ g$ only if $g(x)$ is something $f$ accepts, which the section on the [domain of composite functions](!/functions/composition#5) works through.`,
          `Composition creates new functions with potentially different [domains](!/functions/domain), [ranges](!/functions/range), and [properties](!/functions/properties) than either component.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, evaluating compositions at a point and algebraically, the domain, the order, longer chains, composing a function with itself, decomposing, inverses and reading compositions off graphs.`,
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
            current={'/functions/composition'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-insideOut'} dangerouslySetInnerHTML={{ __html: demoUnits.insideOut }} />,
          `The middle value never appears in the answer, but it decides it: 10 in one order, 17 in the other.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to compose two functions](!/functions/methods/compose-functions) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-composition-domain-composite-functions-matrix'}
            id="composition-domain-composite-functions-matrix"
            title="Domain of Composite Functions"
            source="/functions/composition"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:An input survives a composition only if every step accepts it: $g$ must take $x$, and $f$ must take $g(x)$.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-composition-not-commutative'} id="composition-not-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          <DiagramFrame
            key={'feature-matrix-composition-non-commutativity-matrix'}
            id="composition-non-commutativity-matrix"
            title="Non-Commutativity"
            source="/functions/composition"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-composition-associative'} id="composition-associative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <DiagramFrame
            key={'obj7-procedure'}
            id="three-function-composition-steps"
            title="Three functions, from the inside out"
            source="/functions/composition"
            before={"The example of this section, one function at a time. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={threeCompositionSteps} variant="worked" />
          </DiagramFrame>,
          `@academic[punchline:Any chain runs from the innermost function outward: regrouping the brackets is harmless, reordering the functions is not.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-self'} dangerouslySetInnerHTML={{ __html: demoUnits.self }} />,
          `Composition with itself is the simplest case of iterating a rule.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-composition-decomposing-functions-matrix'}
            id="composition-decomposing-functions-matrix"
            title="Decomposing Functions"
            source="/functions/composition"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to decompose a function into two functions](!/functions/methods/decompose-functions) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-inverse-composition'} id="inverse-composition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule4,
          <DiagramFrame
            key={'proof-steps-composition-inverse-pair-proof'}
            id="composition-inverse-pair-proof"
            title="Checking an inverse pair by composition"
            source="/functions/composition"
            related={false}
            before={"The two compositions above, split at each equals sign, with the reason for every step."}
            after={"Each composition undoes the other function's operations in reverse order, which is why both chains collapse to $x$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj10.afterProof,
          <Theorem key={'thm-composition-identity'} id="composition-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.afterProofAfterRule3,
                  <div key={'unit-inversePair'} dangerouslySetInnerHTML={{ __html: demoUnits.inversePair }} />,
          `A pair that composes to the identity in both orders is inverse; one order alone is not enough.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <div key={'unit-graphRead'} dangerouslySetInnerHTML={{ __html: demoUnits.graphRead }} />,
          `If g(a) falls outside the part of f's graph you can see — or outside f's domain — the composition cannot be read there.`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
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
            id="function-composition-formula-summary"
            title="Composition formulas"
            source="/functions/composition"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="composition-pitfalls"
            title="Common pitfalls with composition"
            source="/functions/composition"
            after={sectionsContent.pitfalls.after}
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
            key={'feature-matrix-composition-composition-tasks-at-glance-matrix'}
            id="composition-composition-tasks-at-glance-matrix"
            title="Composition Tasks at a Glance"
            source="/functions/composition"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    // {
    //     id:'14',
    //     title:sectionsContent.obj14.title,
    //     link:sectionsContent.obj14.link,
    //     content:[
    //       sectionsContent.obj14.content,
    //     ]
    // },
    // {
    //     id:'15',
    //     title:sectionsContent.obj15.title,
    //     link:sectionsContent.obj15.link,
    //     content:[
    //       sectionsContent.obj15.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Composition</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/composition" />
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