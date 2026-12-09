// // tables-optimized: v4 | 2026-05-24 | 4 tables (obj3 comparison, obj7 aggregation, obj8 aggregation, obj9 summary capstone)
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){
// const keyWords = [
//   "differentials calculus",
//   "differential dx dy",
//   "linear approximation",
//   "linearization calculus",
//   "dy vs delta y",
//   "error propagation calculus",
//   "differential notation",
//   "tangent line approximation",
//   "Leibniz notation differentials",
//   "total differential",
//   "error estimation derivative",
//   "differential of a function",
//   "relative error calculus",
//   "approximation using derivatives"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ─── TABLES ───────────────────────────────────────────────────────────────

// // obj3 — comparison: dy (tangent) vs Δy (curve)
// const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">dy (tangent line)</th>
//       <th style="${tableHeaders.comparison}">Δy (actual curve)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy = f&apos;(x) · dx</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Δy = f(x + dx) − f(x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric meaning</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical change along the tangent line</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical change along the curve itself</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one slope evaluation × increment</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires evaluating f at two points</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Small dx behavior</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accurate estimate of Δy</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nearly equal to dy; error shrinks faster than dx</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Large dx behavior</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">drifts away from Δy; error scales with f&apos;&apos;(x)·(dx)²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diverges from dy as curvature accumulates</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical use</td>
//       <td style="padding: 12px 15px; color: #34495e;">quick approximation, error propagation</td>
//       <td style="padding: 12px 15px; color: #34495e;">exact change when both function values are known</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj7 — aggregation: Leibniz manipulations justified by differentials
// const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Differential manipulation</th>
//       <th style="${tableHeaders.aggregation}">What it justifies</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/rules" style="${linkStyle}">Chain rule</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy = (dy/du) du and du = (du/dx) dx → dy = (dy/du)(du/dx) dx</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">du cancels algebraically, not merely suggestively</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/integrals" style="${linkStyle}">Substitution in integration</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">u = g(x), du = g&apos;(x) dx — replace dx in the integrand</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫f(x)dx is a literal change of variable, not symbolic shorthand</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Separation of variables</td>
//       <td style="padding: 12px 15px; color: #34495e;">dy/dx = g(x)h(y) → dy/h(y) = g(x) dx, integrate both sides</td>
//       <td style="padding: 12px 15px; color: #34495e;">rearranging dy and dx as independent objects is rigorous</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation/reference: second-order differential notation decoder
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Notation</th>
//       <th style="${tableHeaders.aggregation}">Meaning</th>
//       <th style="${tableHeaders.aggregation}">How it arises</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">d²y</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">second differential of y; equals f&apos;&apos;(x)·(dx)²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying the differential operator d twice with dx held constant</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dx²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(dx)² — the differential dx appearing as a factor twice</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT dx raised to a power in any new sense; just dx·dx</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">d²y / dx²</td>
//       <td style="padding: 12px 15px; color: #34495e;"><a href="/calculus/derivatives/higher-order" style="${linkStyle}">second derivative</a> f&apos;&apos;(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">dividing d²y = f&apos;&apos;(x)·(dx)² by (dx)²</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: uses of differentials
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Use</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//       <th style="${tableHeaders.summary}">Example</th>
//       <th style="${tableHeaders.summary}">Where it shines</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear approximation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x + dx) ≈ f(x) + f&apos;(x) dx</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√4.03 ≈ 2 + ¼(0.03) = 2.0075</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quick estimates near a known value</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute error</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|dy| ≈ |f&apos;(x)| · |dx|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">error in xⁿ is n·x^(n−1)·dx</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">propagating a single measurement uncertainty</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Relative error</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|dy|/|f(x)| ≈ |f&apos;(x)/f(x)| · |dx|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xⁿ multiplies relative error by n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power-law uncertainty scaling</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multivariable propagation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dz = (∂f/∂x) dx + (∂f/∂y) dy</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rectangle: dA = w dl + l dw</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combining errors from several inputs</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation algebra</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy and dx as independent quantities</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">chain rule cancellation, ∫…dx substitution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">working symbolically with derivatives</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Second-order refinement</td>
//       <td style="padding: 12px 15px; color: #34495e;">Δy ≈ f&apos;(x) dx + ½f&apos;&apos;(x)(dx)²</td>
//       <td style="padding: 12px 15px; color: #34495e;">first two Taylor terms</td>
//       <td style="padding: 12px 15px; color: #34495e;">improving accuracy beyond the tangent line</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {
// //   // ─── /calculus/derivatives/differentials ──────────────────────────────────

// //   obj0: {
// //     title: `Key Terms`,
// //     content: `
// // - [Differential](!/calculus/definitions#differential) — $dx$ is a free increment; $dy = f'(x) \\cdot dx$ is the tangent-line response
// // - [Derivative](!/calculus/definitions#derivative) — $dy/dx$ separated into two independent quantities
// // - [Partial Derivative](!/calculus/definitions#partial_derivative) — extends differentials to functions of several variables
// // - [Tangent Line](!/calculus/definitions#tangent_line) — the differential $dy$ follows the tangent line, not the curve`,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
// //     link: '',
// //   },

// //   obj1: {
// //     title: `The Differential dx`,
// //     content: `
// // The differential $dx$ is an independent variable. It represents a change in $x$—an increment away from a given value. Unlike the $h$ or $\\Delta x$ in the limit definition, $dx$ is not required to approach zero. It is a finite quantity that can be positive, negative, or zero.

// // There is no formula for $dx$—it is chosen freely. Choosing $dx = 0.1$ means considering what happens when $x$ shifts by $0.1$. Choosing $dx = -2$ means shifting $x$ by $-2$. The differential $dx$ sets the scale for the approximation that follows.

// // The notation is consistent with Leibniz notation for the derivative. When $dy/dx$ is treated as a ratio of differentials rather than a limit symbol, the algebraic manipulations that make Leibniz notation powerful—cancellation in the chain rule, separation in differential equations—become formally valid rather than merely suggestive.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `The Differential dy`,
// //     content: `
// // Given $y = f(x)$ where $f$ is [differentiable](!/calculus/derivatives/differentiability), the differential of $y$ is defined as

// // $$dy = f'(x) \\cdot dx$$

// // The differential $dy$ depends on two things: the point $x$ (which determines the slope $f'(x)$) and the increment $dx$ (which determines the scale). For fixed $x$, $dy$ is a linear function of $dx$—doubling $dx$ doubles $dy$.

// // Geometrically, $dy$ is the vertical change along the tangent line at $x$ when the horizontal position shifts by $dx$. The tangent line rises (or falls) at rate $f'(x)$, so a horizontal shift of $dx$ produces a vertical shift of $f'(x) \\cdot dx$.

// // For a linear function $f(x) = mx + b$, the differential $dy = m \\cdot dx$ equals the actual change in $f$ exactly, because the tangent line to a linear function is the function itself. For nonlinear functions, $dy$ is an approximation—exact in the limit as $dx \\to 0$, and increasingly approximate as $dx$ grows.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `dy Versus Δy`,
// //     content: `
// // Two quantities measure the change in $y$ when $x$ changes by $dx$:

// // $$\\Delta y = f(x + dx) - f(x) \\qquad \\text{(actual change)}$$

// // $$dy = f'(x) \\cdot dx \\qquad \\text{(tangent line estimate)}$$

// // The actual change $\\Delta y$ follows the curve. The differential $dy$ follows the tangent line. The difference $\\Delta y - dy$ is the error introduced by the linear approximation.

// // For small $dx$, the error $\\Delta y - dy$ is much smaller than $dx$ itself. Precisely, $\\lim_{dx \\to 0} \\frac{\\Delta y - dy}{dx} = 0$—the error shrinks faster than the increment. This is what makes the tangent line a good approximation near the point of tangency.

// // For larger $dx$, the gap between $\\Delta y$ and $dy$ widens. The tangent line is a local tool: reliable near $x$, increasingly unreliable far from it. The curvature of $f$—governed by the [second derivative](!/calculus/derivatives/higher-order)—determines how quickly the approximation deteriorates.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Linear Approximation`,
// //     content: `
// // The differential formula rearranges into an approximation for function values:

// // $$f(x + dx) \\approx f(x) + f'(x) \\cdot dx$$

// // This is the linearization of $f$ at $x$. Given a known value $f(x)$ and the slope $f'(x)$, the tangent line estimates $f$ at nearby points.

// // To approximate $\\sqrt{4.03}$: take $f(x) = \\sqrt{x}$, $x = 4$, $dx = 0.03$. Then $f(4) = 2$ and $f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$. The estimate is $2 + \\frac{1}{4}(0.03) = 2.0075$. The actual value is $\\sqrt{4.03} \\approx 2.00749...$—the approximation is accurate to five decimal places.

// // The linearization can also be written as $L(x) = f(a) + f'(a)(x - a)$, the tangent line at $x = a$ used as a function. For $x$ near $a$, $L(x) \\approx f(x)$. The quality of the approximation depends on two factors: the size of $|x - a|$ and the magnitude of $f''$ near $a$, which controls how quickly the curve diverges from its tangent.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Error Estimation`,
// //     content: `
// // If a quantity $x$ is measured with error $dx$, the computed value $f(x)$ inherits an error approximately equal to the differential:

// // $$\\text{absolute error in } f \\approx |dy| = |f'(x)| \\cdot |dx|$$

// // The derivative acts as an error amplification factor. Where $|f'(x)|$ is large, small measurement errors in $x$ produce large errors in $f(x)$. Where $|f'(x)|$ is small, errors are suppressed.

// // The relative error normalizes by the function value:

// // $$\\frac{|dy|}{|f(x)|} = \\frac{|f'(x)|}{|f(x)|} \\cdot |dx|$$

// // The ratio $\\frac{f'(x)}{f(x)} = \\frac{d}{dx}[\\ln|f(x)|]$ is the logarithmic derivative. Relative error in the output equals the logarithmic derivative times the absolute error in the input.

// // For $f(x) = x^n$: $\\frac{f'(x)}{f(x)} = \\frac{n}{x}$, so the relative error in $x^n$ is $n$ times the relative error in $x$. Squaring a measurement doubles its relative error. Cubing triples it. This scaling rule is a standard tool in experimental science for propagating uncertainties through power-law relationships.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Differentials of Multiple Variables`,
// //     content: `
// // When a formula involves several measured quantities, each contributes to the total error. If $z = f(x, y)$, the total differential is

// // $$dz = \\frac{\\partial f}{\\partial x}\\,dx + \\frac{\\partial f}{\\partial y}\\,dy$$

// // Each partial derivative weights the contribution of the corresponding variable's error. The total differential estimates how $z$ responds to simultaneous small changes in all inputs.

// // For the area of a rectangle $A = lw$: $dA = w\\,dl + l\\,dw$. If $l = 10 \\pm 0.1$ and $w = 5 \\pm 0.05$, then $dA = 5(0.1) + 10(0.05) = 1.0$. The area is approximately $50 \\pm 1.0$.

// // For the volume of a cylinder $V = \\pi r^2 h$: $dV = 2\\pi r h\\,dr + \\pi r^2\\,dh$. The radius error is amplified by $2\\pi r h$ and the height error by $\\pi r^2$. Since $r$ enters as a square, its error contributes more heavily—consistent with the power-law scaling of relative error.

// // This extension uses partial derivatives, which generalize the single-variable derivative to functions of several variables. The total differential remains a linear approximation, now in multiple dimensions.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj7: {
// //     title: `Differentials and Leibniz Notation`,
// //     content: `
// // Differentials retroactively justify the algebraic behavior of Leibniz notation.

// // The chain rule states $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$. In differential form: $dy = \\frac{dy}{du}\\,du$ and $du = \\frac{du}{dx}\\,dx$. Substituting the second into the first gives $dy = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\,dx$, which is $dy = \\frac{dy}{dx}\\,dx$. The intermediate variable $du$ cancels as though these were fractions—and with differentials, they are.

// // Integration notation $\\int f(x)\\,dx$ also uses the differential $dx$ meaningfully. The substitution rule $u = g(x)$, $du = g'(x)\\,dx$ replaces $dx$ with an expression involving $du$—a literal change of variable in the differential. The notation is not merely symbolic; it reflects the algebraic structure of differentials.

// // Separation of variables in differential equations—writing $\\frac{dy}{dx} = g(x)h(y)$ as $\\frac{dy}{h(y)} = g(x)\\,dx$ and integrating both sides—depends on treating $dy$ and $dx$ as independent objects that can be rearranged. Differentials make this manipulation rigorous rather than heuristic.

// //  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@

// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj8: {
// //     title: `Higher-Order Differentials`,
// //     content: `
// // If $dx$ is held constant (treated as a fixed increment), the second differential of $y$ is

// // $$d^2 y = f''(x) \\cdot (dx)^2$$

// // The notation $d^2 y / dx^2$ for the [second derivative](!/calculus/derivatives/higher-order) arises from dividing both sides by $(dx)^2$:

// // $$\\frac{d^2 y}{dx^2} = \\frac{d^2 y}{(dx)^2} = f''(x)$$

// // This explains the Leibniz notation for higher derivatives. The superscript on $d^2 y$ counts the number of times the differential operator $d$ has been applied. The square on $dx^2$ reflects that $dx$ appears as a factor twice—not that $dx$ is squared in a power sense.

// // Higher-order differentials extend the approximation. The second-order estimate of the change in $y$ is

// // $$\\Delta y \\approx f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2$$

// // This is the beginning of the Taylor expansion written in differential notation: $f(x + dx) \\approx f(x) + f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2 + \\cdots$. Each additional term uses a higher-order derivative and a higher power of $dx$, improving the approximation at the cost of more computation.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj9: {
// //     title: `Summary: What Differentials Are Good For`,
// //     content: `
// // The single formula $dy = f'(x)\\,dx$ underlies every application of differentials covered above. The table below collects those applications side by side, pairing each with the formula it specializes to, a worked example from the page, and the situation where it earns its place over alternatives. Together, these capture the practical payoff of treating $dx$ and $dy$ as independent quantities rather than parts of an unbreakable $dy/dx$ symbol.
// // `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };

// // formulas-optimized: v1 | 2026-06-09 | 4 callouts (obj2, obj4, obj5, obj6)
// const sectionsContent = {
//   // ─── /calculus/derivatives/differentials ──────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Differential](!/calculus/definitions#differential) — $dx$ is a free increment; $dy = f'(x) \\cdot dx$ is the tangent-line response
// - [Derivative](!/calculus/definitions#derivative) — $dy/dx$ separated into two independent quantities
// - [Partial Derivative](!/calculus/definitions#partial_derivative) — extends differentials to functions of several variables
// - [Tangent Line](!/calculus/definitions#tangent_line) — the differential $dy$ follows the tangent line, not the curve`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `The Differential dx`,
//     content: `
// The differential $dx$ is an independent variable. It represents a change in $x$—an increment away from a given value. Unlike the $h$ or $\\Delta x$ in the limit definition, $dx$ is not required to approach zero. It is a finite quantity that can be positive, negative, or zero.

// There is no formula for $dx$—it is chosen freely. Choosing $dx = 0.1$ means considering what happens when $x$ shifts by $0.1$. Choosing $dx = -2$ means shifting $x$ by $-2$. The differential $dx$ sets the scale for the approximation that follows.

// The notation is consistent with Leibniz notation for the derivative. When $dy/dx$ is treated as a ratio of differentials rather than a limit symbol, the algebraic manipulations that make Leibniz notation powerful—cancellation in the chain rule, separation in differential equations—become formally valid rather than merely suggestive.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `The Differential dy`,
//     content: `
// Given $y = f(x)$ where $f$ is [differentiable](!/calculus/derivatives/differentiability), the differential of $y$ is defined as

// @academic[formula_callout:Differential
// $$dy = f'(x)\\, dx$$
// /calculus/formulas#differential]@

// @academic[formulas_link:Browse all derivative formulas
// /calculus/formulas]@

// The differential $dy$ depends on two things: the point $x$ (which determines the slope $f'(x)$) and the increment $dx$ (which determines the scale). For fixed $x$, $dy$ is a linear function of $dx$—doubling $dx$ doubles $dy$.

// Geometrically, $dy$ is the vertical change along the tangent line at $x$ when the horizontal position shifts by $dx$. The tangent line rises (or falls) at rate $f'(x)$, so a horizontal shift of $dx$ produces a vertical shift of $f'(x) \\cdot dx$.

// For a linear function $f(x) = mx + b$, the differential $dy = m \\cdot dx$ equals the actual change in $f$ exactly, because the tangent line to a linear function is the function itself. For nonlinear functions, $dy$ is an approximation—exact in the limit as $dx \\to 0$, and increasingly approximate as $dx$ grows.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `dy Versus Δy`,
//     content: `
// Two quantities measure the change in $y$ when $x$ changes by $dx$:

// $$\\Delta y = f(x + dx) - f(x) \\qquad \\text{(actual change)}$$

// $$dy = f'(x) \\cdot dx \\qquad \\text{(tangent line estimate)}$$

// The actual change $\\Delta y$ follows the curve. The differential $dy$ follows the tangent line. The difference $\\Delta y - dy$ is the error introduced by the linear approximation.

// For small $dx$, the error $\\Delta y - dy$ is much smaller than $dx$ itself. Precisely, $\\lim_{dx \\to 0} \\frac{\\Delta y - dy}{dx} = 0$—the error shrinks faster than the increment. This is what makes the tangent line a good approximation near the point of tangency.

// For larger $dx$, the gap between $\\Delta y$ and $dy$ widens. The tangent line is a local tool: reliable near $x$, increasingly unreliable far from it. The curvature of $f$—governed by the [second derivative](!/calculus/derivatives/higher-order)—determines how quickly the approximation deteriorates.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Linear Approximation`,
//     content: `
// The differential formula rearranges into an approximation for function values:

// @academic[formula_callout:Linear Approximation
// $$f(x) \\approx f(a) + f'(a)(x - a) \\qquad \\Delta y \\approx f'(a)\\, \\Delta x$$
// /calculus/formulas#linear_approximation]@

// @academic[formulas_link:Browse all derivative formulas
// /calculus/formulas]@

// This is the linearization of $f$ at $x$. Given a known value $f(x)$ and the slope $f'(x)$, the tangent line estimates $f$ at nearby points.

// To approximate $\\sqrt{4.03}$: take $f(x) = \\sqrt{x}$, $x = 4$, $dx = 0.03$. Then $f(4) = 2$ and $f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$. The estimate is $2 + \\frac{1}{4}(0.03) = 2.0075$. The actual value is $\\sqrt{4.03} \\approx 2.00749...$—the approximation is accurate to five decimal places.

// The linearization can also be written as $L(x) = f(a) + f'(a)(x - a)$, the tangent line at $x = a$ used as a function. For $x$ near $a$, $L(x) \\approx f(x)$. The quality of the approximation depends on two factors: the size of $|x - a|$ and the magnitude of $f''$ near $a$, which controls how quickly the curve diverges from its tangent.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Error Estimation`,
//     content: `
// If a quantity $x$ is measured with error $dx$, the computed value $f(x)$ inherits an error approximately equal to the differential:

// $$\\text{absolute error in } f \\approx |dy| = |f'(x)| \\cdot |dx|$$

// The derivative acts as an error amplification factor. Where $|f'(x)|$ is large, small measurement errors in $x$ produce large errors in $f(x)$. Where $|f'(x)|$ is small, errors are suppressed.

// The relative error normalizes by the function value:

// $$\\frac{|dy|}{|f(x)|} = \\frac{|f'(x)|}{|f(x)|} \\cdot |dx|$$

// The ratio $\\frac{f'(x)}{f(x)} = \\frac{d}{dx}[\\ln|f(x)|]$ is the logarithmic derivative. Relative error in the output equals the logarithmic derivative times the absolute error in the input.

// @academic[formula_callout:Logarithmic Derivative
// $$\\frac{d}{dx}[\\ln f(x)] = \\frac{f'(x)}{f(x)}$$
// /calculus/formulas#logarithmic_derivative]@

// @academic[formulas_link:Browse all derivative formulas
// /calculus/formulas]@

// For $f(x) = x^n$: $\\frac{f'(x)}{f(x)} = \\frac{n}{x}$, so the relative error in $x^n$ is $n$ times the relative error in $x$. Squaring a measurement doubles its relative error. Cubing triples it. This scaling rule is a standard tool in experimental science for propagating uncertainties through power-law relationships.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Differentials of Multiple Variables`,
//     content: `
// When a formula involves several measured quantities, each contributes to the total error. If $z = f(x, y)$, the total differential is

// @academic[formula_callout:Total Differential
// $$dz = \\frac{\\partial z}{\\partial x}\\, dx + \\frac{\\partial z}{\\partial y}\\, dy$$
// /calculus/formulas#total_differential]@

// @academic[formulas_link:Browse all derivative formulas
// /calculus/formulas]@

// Each partial derivative weights the contribution of the corresponding variable's error. The total differential estimates how $z$ responds to simultaneous small changes in all inputs.

// For the area of a rectangle $A = lw$: $dA = w\\,dl + l\\,dw$. If $l = 10 \\pm 0.1$ and $w = 5 \\pm 0.05$, then $dA = 5(0.1) + 10(0.05) = 1.0$. The area is approximately $50 \\pm 1.0$.

// For the volume of a cylinder $V = \\pi r^2 h$: $dV = 2\\pi r h\\,dr + \\pi r^2\\,dh$. The radius error is amplified by $2\\pi r h$ and the height error by $\\pi r^2$. Since $r$ enters as a square, its error contributes more heavily—consistent with the power-law scaling of relative error.

// This extension uses partial derivatives, which generalize the single-variable derivative to functions of several variables. The total differential remains a linear approximation, now in multiple dimensions.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Differentials and Leibniz Notation`,
//     content: `
// Differentials retroactively justify the algebraic behavior of Leibniz notation.

// The chain rule states $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$. In differential form: $dy = \\frac{dy}{du}\\,du$ and $du = \\frac{du}{dx}\\,dx$. Substituting the second into the first gives $dy = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\,dx$, which is $dy = \\frac{dy}{dx}\\,dx$. The intermediate variable $du$ cancels as though these were fractions—and with differentials, they are.

// Integration notation $\\int f(x)\\,dx$ also uses the differential $dx$ meaningfully. The substitution rule $u = g(x)$, $du = g'(x)\\,dx$ replaces $dx$ with an expression involving $du$—a literal change of variable in the differential. The notation is not merely symbolic; it reflects the algebraic structure of differentials.

// Separation of variables in differential equations—writing $\\frac{dy}{dx} = g(x)h(y)$ as $\\frac{dy}{h(y)} = g(x)\\,dx$ and integrating both sides—depends on treating $dy$ and $dx$ as independent objects that can be rearranged. Differentials make this manipulation rigorous rather than heuristic.

//  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@

// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Higher-Order Differentials`,
//     content: `
// If $dx$ is held constant (treated as a fixed increment), the second differential of $y$ is

// $$d^2 y = f''(x) \\cdot (dx)^2$$

// The notation $d^2 y / dx^2$ for the [second derivative](!/calculus/derivatives/higher-order) arises from dividing both sides by $(dx)^2$:

// $$\\frac{d^2 y}{dx^2} = \\frac{d^2 y}{(dx)^2} = f''(x)$$

// This explains the Leibniz notation for higher derivatives. The superscript on $d^2 y$ counts the number of times the differential operator $d$ has been applied. The square on $dx^2$ reflects that $dx$ appears as a factor twice—not that $dx$ is squared in a power sense.

// Higher-order differentials extend the approximation. The second-order estimate of the change in $y$ is

// $$\\Delta y \\approx f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2$$

// This is the beginning of the Taylor expansion written in differential notation: $f(x + dx) \\approx f(x) + f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2 + \\cdots$. Each additional term uses a higher-order derivative and a higher power of $dx$, improving the approximation at the cost of more computation.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj9: {
//     title: `Summary: What Differentials Are Good For`,
//     content: `
// The single formula $dy = f'(x)\\,dx$ underlies every application of differentials covered above. The table below collects those applications side by side, pairing each with the formula it specializes to, a worked example from the page, and the situation where it earns its place over alternatives. Together, these capture the practical payoff of treating $dx$ and $dy$ as independent quantities rather than parts of an unbreakable $dy/dx$ symbol.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// const introContent = {
//   id: `intro`,
//   title: `Separating dy and dx`,
//   content: `
// The derivative $\\frac{dy}{dx}$ is defined as a [limit](!/calculus/limits)—a single object, not a fraction. But Leibniz notation invites the question: can $dy$ and $dx$ stand on their own? Differentials answer yes, with precise meaning. The symbol $dx$ represents an independent small change in $x$, and $dy = f'(x)\\,dx$ represents the corresponding change in $y$ predicted by the tangent line.

// This formalism does more than justify notation. It provides a direct tool for approximating function values near a known point, estimating how errors in measurement propagate through calculations, and explaining why Leibniz notation behaves like fraction arithmetic in the [chain rule](!/calculus/derivatives/rules) and in [integration](!/calculus/integrals).
// `
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is the differential dx?",
//     answer: "The differential dx is an independent variable representing a change in x. Unlike h in the limit definition, dx is a finite quantity that can be any value—positive, negative, or zero. It sets the scale for linear approximations.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the differential dy?",
//     answer: "For y = f(x), the differential dy = f'(x)·dx. It represents the vertical change along the tangent line when x shifts by dx. Geometrically, dy is the tangent line's estimate of how y changes, not the actual change.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the difference between dy and Δy?",
//     answer: "Δy = f(x + dx) − f(x) is the actual change along the curve. dy = f'(x)·dx is the tangent line estimate. For small dx, they're nearly equal; for larger dx, they diverge. The error Δy − dy shrinks faster than dx as dx → 0.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How do you use differentials for linear approximation?",
//     answer: "Use f(x + dx) ≈ f(x) + f'(x)·dx. Given a known value f(x) and slope f'(x), estimate f at nearby points. For example, √4.03 ≈ 2 + (1/4)(0.03) = 2.0075, which matches the actual value to five decimal places.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How do differentials estimate error?",
//     answer: "If x has measurement error dx, then f(x) has error approximately |dy| = |f'(x)|·|dx|. The derivative acts as an error amplifier. Relative error in f equals the logarithmic derivative times the absolute error in x.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the total differential for multiple variables?",
//     answer: "For z = f(x,y), the total differential is dz = (∂f/∂x)dx + (∂f/∂y)dy. Each partial derivative weights that variable's contribution to the total change. This extends error propagation to formulas with multiple inputs.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "How do differentials justify Leibniz notation?",
//     answer: "Differentials make dy/dx behave like a true fraction. In the chain rule, du cancels algebraically. In integration, substitution u = g(x), du = g'(x)dx is a literal change of variables. Separation of variables in differential equations becomes rigorous.",
//     sectionId: "7"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Differentials",
//     "description": "Learn differentials dx and dy, linear approximation, error estimation, and how differentials justify Leibniz notation. Includes total differentials for multivariable functions.",
//     "url": "https://www.learnmathclass.com/calculus/derivatives/differentials",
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
//       "name": "Differentials"
//     },
//     "teaches": [
//       "Definition of differentials dx and dy",
//       "Difference between dy and Δy",
//       "Linear approximation using tangent lines",
//       "Error propagation and estimation",
//       "Total differentials for multiple variables",
//       "Leibniz notation and differential algebra",
//       "Higher-order differentials and Taylor expansion"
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
//         "name": "Calculus",
//         "item": "https://www.learnmathclass.com/calculus"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Derivatives",
//         "item": "https://www.learnmathclass.com/calculus/derivatives"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Differentials",
//         "item": "https://www.learnmathclass.com/calculus/derivatives/differentials"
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
//   props: {
//     sectionsContent,
//     introContent,
//     obj3Table,
//     obj7Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Differentials: Linear Approximation & Error | Learn Math Class",
//       description: "Learn differentials dx and dy, linear approximation, error estimation, and how differentials justify Leibniz notation. Includes total differentials for multivariable functions.",
//       keywords: keyWords.join(", "),
//       url: "/calculus/derivatives/differentials",
//       name: "Differentials"
//     },
//   }
// }
//    }

// export default function PageTemplate({seoData, sectionsContent, introContent, obj3Table, obj7Table, obj8Table, summaryTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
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
//           <div key={'obj3-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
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
//           <div key={'obj7-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj7Table }} />,
//         ]
//     },
//     {
//         id:'8',
//         title:sectionsContent.obj8.title,
//         link:sectionsContent.obj8.link,
//         content:[
//           sectionsContent.obj8.content,
//           <div key={'obj8-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Differentials</h1>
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
//    <KeyTermsCard
//   id="0"
//   title={sectionsContent.obj0.title}
//   content={sectionsContent.obj0.content}
//   after={sectionsContent.obj0.after}
//   variant="light"
// />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-24 | 4 tables (obj3 comparison, obj7 aggregation, obj8 aggregation, obj9 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import functionTangentLineDiagrams from '@/app/components/calculus/visualizers/functionTangentLineDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import derivativesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-derivatives'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Differentials dx and dy turn the derivative into a tool for estimating change. The page explains dy versus Δy, linear approximation and error estimation, differentials of several variables and of higher order, and how differentials make Leibniz notation work when dy and dx are separated.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="12" y1="8" x2="12" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 54.1 L8.8 54.3 L9.6 54.4 L10.4 54.5 L11.2 54.6 L12.0 54.7 L12.8 54.7 L13.6 54.8 L14.4 54.8 L15.2 54.8 L16.0 54.8 L16.8 54.8 L17.6 54.7 L18.4 54.7 L19.2 54.6 L20.0 54.5 L20.8 54.4 L21.6 54.3 L22.4 54.1 L23.2 54.0 L24.0 53.8 L24.8 53.6 L25.6 53.4 L26.4 53.2 L27.2 52.9 L28.0 52.7 L28.8 52.4 L29.6 52.1 L30.4 51.8 L31.2 51.5 L32.0 51.1 L32.8 50.8 L33.6 50.4 L34.4 50.0 L35.2 49.6 L36.0 49.2 L36.8 48.8 L37.6 48.3 L38.4 47.8 L39.2 47.3 L40.0 46.8 L40.8 46.3 L41.6 45.8 L42.4 45.2 L43.2 44.7 L44.0 44.1 L44.8 43.5 L45.6 42.9 L46.4 42.2 L47.2 41.6 L48.0 40.9 L48.8 40.2 L49.6 39.5 L50.4 38.8 L51.2 38.1 L52.0 37.3 L52.8 36.5 L53.6 35.8 L54.4 35.0 L55.2 34.1 L56.0 33.3 L56.8 32.5 L57.6 31.6 L58.4 30.7 L59.2 29.8 L60.0 28.9 L60.8 28.0 L61.6 27.0 L62.4 26.1 L63.2 25.1 L64.0 24.1 L64.8 23.1 L65.6 22.0 L66.4 21.0 L67.2 19.9 L68.0 18.8 L68.8 17.7 L69.6 16.6 L70.4 15.5 L71.2 14.4 L72.0 13.2" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="36.44444444444444" y1="48.95" x2="57.77777777777778" y2="37.25" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round"/><line x1="36.44444444444444" y1="48.95" x2="57.77777777777778" y2="48.95" stroke="#27500A" stroke-width="1.3" stroke-linecap="round"/><line x1="57.77777777777778" y1="48.95" x2="57.77777777777778" y2="37.25" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round"/><text x="47.111111111111114" y="55.95" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-style="italic">dx</text><text x="59.77777777777778" y="43.099999999999994" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="start" font-style="italic">dy</text><text x="40" y="74" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">dy = f&#8242;(x) dx</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("dy Versus Δy"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"dy (tangent line)","type":"text"},{"id":"c2","name":"Δy (actual curve)","type":"text"}],"items":[{"id":"r1","name":"Definition","values":{"c1":"dy = f'(x) · dx","c2":"Δy = f(x + dx) − f(x)"}},{"id":"r2","name":"Geometric meaning","values":{"c1":"vertical change along the tangent line","c2":"vertical change along the curve itself"}},{"id":"r3","name":"Computation","values":{"c1":"one slope evaluation × increment","c2":"requires evaluating f at two points"}},{"id":"r4","name":"Small dx behavior","values":{"c1":"accurate estimate of Δy","c2":"nearly equal to dy; error shrinks faster than dx"}},{"id":"r5","name":"Large dx behavior","values":{"c1":"drifts away from Δy; error scales with f''(x)·(dx)²","c2":"diverges from dy as curvature accumulates"}},{"id":"r6","name":"Typical use","values":{"c1":"quick approximation, error propagation","c2":"exact change when both function values are known"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Higher-Order Differentials"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Notation","features":[{"id":"c1","name":"Meaning","type":"text"},{"id":"c2","name":"How it arises","type":"text"}],"items":[{"id":"r1","name":"d²y","values":{"c1":"second differential of y; equals f''(x)·(dx)²","c2":"applying the differential operator d twice with dx held constant"}},{"id":"r2","name":"dx²","values":{"c1":"(dx)² — the differential dx appearing as a factor twice","c2":"NOT d(x²); just (dx)² = dx·dx"}},{"id":"r3","name":"d²y / dx²","values":{"c1":"[second derivative](!/calculus/derivatives/higher-order) f''(x)","c2":"dividing d²y = f''(x)·(dx)² by (dx)²"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Differentials and Leibniz Notation"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Differential manipulation","type":"text"},{"id":"c2","name":"What it justifies","type":"text"}],"items":[{"id":"r1","name":"[Chain rule](!/calculus/derivatives/rules)","values":{"c1":"dy = (dy/du) du and du = (du/dx) dx → dy = (dy/du)(du/dx) dx","c2":"du cancels algebraically, not merely suggestively"}},{"id":"r2","name":"[Substitution in integration](!/calculus/integrals)","values":{"c1":"u = g(x), du = g'(x) dx — replace dx in the integrand","c2":"∫f(x)dx is a literal change of variable, not symbolic shorthand"}},{"id":"r3","name":"Separation of variables","values":{"c1":"dy/dx = g(x)h(y) → dy/h(y) = g(x) dx, integrate both sides","c2":"rearranging dy and dx as independent objects is rigorous"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use linear approximation", href: "/calculus/derivatives/techniques/linear-approximation", desc: "Estimate $f(x)$ near $a$ with the tangent line, and small changes with differentials.", level: "composite", here: "#4" },
    ] },
    { title: "More derivative techniques", items: [
      { skill: "Find tangent and normal lines", href: "/calculus/derivatives/techniques/tangent-normal-lines", desc: "The line through a point of the curve with slope $f'(a)$, and the perpendicular line.", level: "composite" },
      { skill: "Find concavity and inflection points", href: "/calculus/derivatives/techniques/concavity-inflection-points", desc: "Sign chart of $f''$: which way the graph bends, and where the bending switches.", level: "composite" },
      { skill: "Find critical points and extrema", href: "/calculus/derivatives/techniques/critical-points", desc: "Solve $f'(x) = 0$, then classify each point as a maximum, minimum or neither.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/derivatives/techniques", label: "All derivative techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives/differentials')
const keyWords = [
  "differentials calculus",
  "differential dx dy",
  "linear approximation",
  "linearization calculus",
  "dy vs delta y",
  "error propagation calculus",
  "differential notation",
  "tangent line approximation",
  "Leibniz notation differentials",
  "total differential",
  "error estimation derivative",
  "differential of a function",
  "relative error calculus",
  "approximation using derivatives"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj3 — comparison: dy (tangent) vs Δy (curve)
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">dy (tangent line)</th>
      <th style="${tableHeaders.comparison}">Δy (actual curve)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy = f&apos;(x) · dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Δy = f(x + dx) − f(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric meaning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical change along the tangent line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical change along the curve itself</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one slope evaluation × increment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires evaluating f at two points</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Small dx behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accurate estimate of Δy</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nearly equal to dy; error shrinks faster than dx</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Large dx behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">drifts away from Δy; error scales with f&apos;&apos;(x)·(dx)²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diverges from dy as curvature accumulates</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical use</td>
      <td style="padding: 12px 15px; color: #34495e;">quick approximation, error propagation</td>
      <td style="padding: 12px 15px; color: #34495e;">exact change when both function values are known</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation: Leibniz manipulations justified by differentials
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Differential manipulation</th>
      <th style="${tableHeaders.aggregation}">What it justifies</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/rules" style="${linkStyle}">Chain rule</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy = (dy/du) du and du = (du/dx) dx → dy = (dy/du)(du/dx) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">du cancels algebraically, not merely suggestively</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/integrals" style="${linkStyle}">Substitution in integration</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">u = g(x), du = g&apos;(x) dx — replace dx in the integrand</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫f(x)dx is a literal change of variable, not symbolic shorthand</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Separation of variables</td>
      <td style="padding: 12px 15px; color: #34495e;">dy/dx = g(x)h(y) → dy/h(y) = g(x) dx, integrate both sides</td>
      <td style="padding: 12px 15px; color: #34495e;">rearranging dy and dx as independent objects is rigorous</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation/reference: second-order differential notation decoder
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">Meaning</th>
      <th style="${tableHeaders.aggregation}">How it arises</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">d²y</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">second differential of y; equals f&apos;&apos;(x)·(dx)²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applying the differential operator d twice with dx held constant</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">dx²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(dx)² — the differential dx appearing as a factor twice</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT d(x²); just (dx)² = dx·dx</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">d²y / dx²</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/calculus/derivatives/higher-order" style="${linkStyle}">second derivative</a> f&apos;&apos;(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">dividing d²y = f&apos;&apos;(x)·(dx)² by (dx)²</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: uses of differentials
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Use</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Where it shines</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear approximation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x + dx) ≈ f(x) + f&apos;(x) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√4.03 ≈ 2 + ¼(0.03) = 2.0075</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quick estimates near a known value</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute error</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|dy| ≈ |f&apos;(x)| · |dx|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">error in xⁿ is n·x^(n−1)·dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">propagating a single measurement uncertainty</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Relative error</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|dy|/|f(x)| ≈ |f&apos;(x)/f(x)| · |dx|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">xⁿ multiplies relative error by |n|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power-law uncertainty scaling</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multivariable propagation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dz = (∂f/∂x) dx + (∂f/∂y) dy</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rectangle: dA = w dl + l dw</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combining errors from several inputs</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation algebra</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy and dx as independent quantities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">chain rule cancellation, ∫…dx substitution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">working symbolically with derivatives</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Second-order refinement</td>
      <td style="padding: 12px 15px; color: #34495e;">Δy ≈ f&apos;(x) dx + ½f&apos;&apos;(x)(dx)²</td>
      <td style="padding: 12px 15px; color: #34495e;">first two Taylor terms</td>
      <td style="padding: 12px 15px; color: #34495e;">improving accuracy beyond the tangent line</td>
    </tr>
  </tbody>
</table>
`

//   const sectionsContent = {
//   // ─── /calculus/derivatives/differentials ──────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Differential](!/calculus/definitions#differential) — $dx$ is a free increment; $dy = f'(x) \\cdot dx$ is the tangent-line response
// - [Derivative](!/calculus/definitions#derivative) — $dy/dx$ separated into two independent quantities
// - [Partial Derivative](!/calculus/definitions#partial_derivative) — extends differentials to functions of several variables
// - [Tangent Line](!/calculus/definitions#tangent_line) — the differential $dy$ follows the tangent line, not the curve`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `The Differential dx`,
//     content: `
// The differential $dx$ is an independent variable. It represents a change in $x$—an increment away from a given value. Unlike the $h$ or $\\Delta x$ in the limit definition, $dx$ is not required to approach zero. It is a finite quantity that can be positive, negative, or zero.

// There is no formula for $dx$—it is chosen freely. Choosing $dx = 0.1$ means considering what happens when $x$ shifts by $0.1$. Choosing $dx = -2$ means shifting $x$ by $-2$. The differential $dx$ sets the scale for the approximation that follows.

// The notation is consistent with Leibniz notation for the derivative. When $dy/dx$ is treated as a ratio of differentials rather than a limit symbol, the algebraic manipulations that make Leibniz notation powerful—cancellation in the chain rule, separation in differential equations—become formally valid rather than merely suggestive.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `The Differential dy`,
//     content: `
// Given $y = f(x)$ where $f$ is [differentiable](!/calculus/derivatives/differentiability), the differential of $y$ is defined as

// $$dy = f'(x) \\cdot dx$$

// The differential $dy$ depends on two things: the point $x$ (which determines the slope $f'(x)$) and the increment $dx$ (which determines the scale). For fixed $x$, $dy$ is a linear function of $dx$—doubling $dx$ doubles $dy$.

// Geometrically, $dy$ is the vertical change along the tangent line at $x$ when the horizontal position shifts by $dx$. The tangent line rises (or falls) at rate $f'(x)$, so a horizontal shift of $dx$ produces a vertical shift of $f'(x) \\cdot dx$.

// For a linear function $f(x) = mx + b$, the differential $dy = m \\cdot dx$ equals the actual change in $f$ exactly, because the tangent line to a linear function is the function itself. For nonlinear functions, $dy$ is an approximation—exact in the limit as $dx \\to 0$, and increasingly approximate as $dx$ grows.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `dy Versus Δy`,
//     content: `
// Two quantities measure the change in $y$ when $x$ changes by $dx$:

// $$\\Delta y = f(x + dx) - f(x) \\qquad \\text{(actual change)}$$

// $$dy = f'(x) \\cdot dx \\qquad \\text{(tangent line estimate)}$$

// The actual change $\\Delta y$ follows the curve. The differential $dy$ follows the tangent line. The difference $\\Delta y - dy$ is the error introduced by the linear approximation.

// For small $dx$, the error $\\Delta y - dy$ is much smaller than $dx$ itself. Precisely, $\\lim_{dx \\to 0} \\frac{\\Delta y - dy}{dx} = 0$—the error shrinks faster than the increment. This is what makes the tangent line a good approximation near the point of tangency.

// For larger $dx$, the gap between $\\Delta y$ and $dy$ widens. The tangent line is a local tool: reliable near $x$, increasingly unreliable far from it. The curvature of $f$—governed by the [second derivative](!/calculus/derivatives/higher-order)—determines how quickly the approximation deteriorates.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Linear Approximation`,
//     content: `
// The differential formula rearranges into an approximation for function values:

// $$f(x + dx) \\approx f(x) + f'(x) \\cdot dx$$

// This is the linearization of $f$ at $x$. Given a known value $f(x)$ and the slope $f'(x)$, the tangent line estimates $f$ at nearby points.

// To approximate $\\sqrt{4.03}$: take $f(x) = \\sqrt{x}$, $x = 4$, $dx = 0.03$. Then $f(4) = 2$ and $f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$. The estimate is $2 + \\frac{1}{4}(0.03) = 2.0075$. The actual value is $\\sqrt{4.03} \\approx 2.00749...$—the approximation is accurate to five decimal places.

// The linearization can also be written as $L(x) = f(a) + f'(a)(x - a)$, the tangent line at $x = a$ used as a function. For $x$ near $a$, $L(x) \\approx f(x)$. The quality of the approximation depends on two factors: the size of $|x - a|$ and the magnitude of $f''$ near $a$, which controls how quickly the curve diverges from its tangent.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Error Estimation`,
//     content: `
// If a quantity $x$ is measured with error $dx$, the computed value $f(x)$ inherits an error approximately equal to the differential:

// $$\\text{absolute error in } f \\approx |dy| = |f'(x)| \\cdot |dx|$$

// The derivative acts as an error amplification factor. Where $|f'(x)|$ is large, small measurement errors in $x$ produce large errors in $f(x)$. Where $|f'(x)|$ is small, errors are suppressed.

// The relative error normalizes by the function value:

// $$\\frac{|dy|}{|f(x)|} = \\frac{|f'(x)|}{|f(x)|} \\cdot |dx|$$

// The ratio $\\frac{f'(x)}{f(x)} = \\frac{d}{dx}[\\ln|f(x)|]$ is the logarithmic derivative. Relative error in the output equals the logarithmic derivative times the absolute error in the input.

// For $f(x) = x^n$: $\\frac{f'(x)}{f(x)} = \\frac{n}{x}$, so the relative error in $x^n$ is $n$ times the relative error in $x$. Squaring a measurement doubles its relative error. Cubing triples it. This scaling rule is a standard tool in experimental science for propagating uncertainties through power-law relationships.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Differentials of Multiple Variables`,
//     content: `
// When a formula involves several measured quantities, each contributes to the total error. If $z = f(x, y)$, the total differential is

// $$dz = \\frac{\\partial f}{\\partial x}\\,dx + \\frac{\\partial f}{\\partial y}\\,dy$$

// Each partial derivative weights the contribution of the corresponding variable's error. The total differential estimates how $z$ responds to simultaneous small changes in all inputs.

// For the area of a rectangle $A = lw$: $dA = w\\,dl + l\\,dw$. If $l = 10 \\pm 0.1$ and $w = 5 \\pm 0.05$, then $dA = 5(0.1) + 10(0.05) = 1.0$. The area is approximately $50 \\pm 1.0$.

// For the volume of a cylinder $V = \\pi r^2 h$: $dV = 2\\pi r h\\,dr + \\pi r^2\\,dh$. The radius error is amplified by $2\\pi r h$ and the height error by $\\pi r^2$. Since $r$ enters as a square, its error contributes more heavily—consistent with the power-law scaling of relative error.

// This extension uses partial derivatives, which generalize the single-variable derivative to functions of several variables. The total differential remains a linear approximation, now in multiple dimensions.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Differentials and Leibniz Notation`,
//     content: `
// Differentials retroactively justify the algebraic behavior of Leibniz notation.

// The chain rule states $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$. In differential form: $dy = \\frac{dy}{du}\\,du$ and $du = \\frac{du}{dx}\\,dx$. Substituting the second into the first gives $dy = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\,dx$, which is $dy = \\frac{dy}{dx}\\,dx$. The intermediate variable $du$ cancels as though these were fractions—and with differentials, they are.

// Integration notation $\\int f(x)\\,dx$ also uses the differential $dx$ meaningfully. The substitution rule $u = g(x)$, $du = g'(x)\\,dx$ replaces $dx$ with an expression involving $du$—a literal change of variable in the differential. The notation is not merely symbolic; it reflects the algebraic structure of differentials.

// Separation of variables in differential equations—writing $\\frac{dy}{dx} = g(x)h(y)$ as $\\frac{dy}{h(y)} = g(x)\\,dx$ and integrating both sides—depends on treating $dy$ and $dx$ as independent objects that can be rearranged. Differentials make this manipulation rigorous rather than heuristic.

//  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@

// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Higher-Order Differentials`,
//     content: `
// If $dx$ is held constant (treated as a fixed increment), the second differential of $y$ is

// $$d^2 y = f''(x) \\cdot (dx)^2$$

// The notation $d^2 y / dx^2$ for the [second derivative](!/calculus/derivatives/higher-order) arises from dividing both sides by $(dx)^2$:

// $$\\frac{d^2 y}{dx^2} = \\frac{d^2 y}{(dx)^2} = f''(x)$$

// This explains the Leibniz notation for higher derivatives. The superscript on $d^2 y$ counts the number of times the differential operator $d$ has been applied. The square on $dx^2$ reflects that $dx$ appears as a factor twice—not that $dx$ is squared in a power sense.

// Higher-order differentials extend the approximation. The second-order estimate of the change in $y$ is

// $$\\Delta y \\approx f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2$$

// This is the beginning of the Taylor expansion written in differential notation: $f(x + dx) \\approx f(x) + f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2 + \\cdots$. Each additional term uses a higher-order derivative and a higher power of $dx$, improving the approximation at the cost of more computation.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj9: {
//     title: `Summary: What Differentials Are Good For`,
//     content: `
// The single formula $dy = f'(x)\\,dx$ underlies every application of differentials covered above. The table below collects those applications side by side, pairing each with the formula it specializes to, a worked example from the page, and the situation where it earns its place over alternatives. Together, these capture the practical payoff of treating $dx$ and $dy$ as independent quantities rather than parts of an unbreakable $dy/dx$ symbol.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

// formulas-optimized: v1 | 2026-06-09 | 4 callouts (obj2, obj4, obj5, obj6)
// Concept introduction (section 2, "The Differential dy") — template A,
// definition last. Running instance: y = x³ at x = 2 (the section's pitfall
// numbers). Section 1 (the increment dx) is left as is. Old obj2 text is kept
// in sectionsContent.obj2, unused; its formula box with link, pitfall aside,
// rule box and four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciStepTable = ciTableOpen(['step dx', 'along the tangent: 12 · dx', 'actual change (2 + dx)³ − 8']) +
  ciRow(['0.5', '6', '7.625']) +
  ciRow(['0.1', '1.2', '1.261'], { shade: true, color: '#2563EB', cols: [1] }) +
  ciRow(['0.01', '0.12', '0.120601'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives/differentials ──────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Differential](!/calculus/definitions#differential) — $dx$ is a free increment; $dy = f'(x) \\cdot dx$ is the tangent-line response
- [Derivative](!/calculus/definitions#derivative) — $dy/dx$ separated into two independent quantities
- [Partial Derivative](!/calculus/definitions#partial_derivative) — extends differentials to functions of several variables
- [Tangent Line](!/calculus/definitions#tangent_line) — the differential $dy$ follows the tangent line, not the curve`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Differential dx`,
    content: `
The differential $dx$ is an independent variable. It represents a change in $x$—an increment away from a given value. Unlike the $h$ or $\\Delta x$ in the limit definition, $dx$ is not required to approach zero. It is a finite quantity that can be positive, negative, or zero.

There is no formula for $dx$—it is chosen freely. Choosing $dx = 0.1$ means considering what happens when $x$ shifts by $0.1$. Choosing $dx = -2$ means shifting $x$ by $-2$. The differential $dx$ sets the scale for the approximation that follows.

The notation is consistent with Leibniz notation for the derivative. When $dy/dx$ is treated as a ratio of differentials rather than a limit symbol, the algebraic manipulations that make Leibniz notation powerful—cancellation in the chain rule, separation in differential equations—become formally valid rather than merely suggestive.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `The Differential dy`,
    content: `
Given $y = f(x)$ where $f$ is [differentiable](!/calculus/derivatives/differentiability), the differential of $y$ is defined as

@academic[formula_callout:Differential
$$dy = f'(x)\\, dx$$
/calculus/formulas#differential]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The differential $dy$ depends on two things: the point $x$ (which determines the slope $f'(x)$) and the increment $dx$ (which determines the scale). For fixed $x$, $dy$ is a linear function of $dx$—doubling $dx$ doubles $dy$.

@academic[pitfall,aside:true,width:35%:Dropping the dx
Writing $dy = 3x^2$ for $y = x^3$ leaves out $dx$ and gives $dy = 12$ at $x = 2$ for any step. With $dx = 0.1$, $dy = 3(2)^2(0.1) = 1.2$, close to the actual $\\Delta y = 1.261$.
[Read more](!#pitfall-dropping-the-dx)]@

Geometrically, $dy$ is the vertical change along the tangent line at $x$ when the horizontal position shifts by $dx$. The tangent line rises (or falls) at rate $f'(x)$, so a horizontal shift of $dx$ produces a vertical shift of $f'(x) \\cdot dx$.

For nonlinear functions, $dy$ is an approximation—exact in the limit as $dx \\to 0$, and increasingly approximate as $dx$ grows.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `dy Versus Δy`,
    content: `
Two quantities measure the change in $y$ when $x$ changes by $dx$:

@academic[formula_callout:dy Versus Δy
$$\\Delta y = f(x + dx) - f(x) \\qquad \\text{(actual change)}$$]@

@academic[formula_callout:dy Versus Δy
$$dy = f'(x) \\cdot dx \\qquad \\text{(tangent line estimate)}$$]@

The actual change $\\Delta y$ follows the curve. The differential $dy$ follows the tangent line. The difference $\\Delta y - dy$ is the error introduced by the linear approximation.

`,
  contentAfterRule1: `

This is what makes the tangent line a good approximation near the point of tangency.

For larger $dx$, the gap between $\\Delta y$ and $dy$ widens. The tangent line is a local tool: reliable near $x$, increasingly unreliable far from it. The curvature of $f$—governed by the [second derivative](!/calculus/derivatives/higher-order)—determines how quickly the approximation deteriorates.
`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Differential Notation`,
    lead: `Four marks, and the whole subject turns on telling two pairs apart: $d$ from $\\Delta$, and $dy$ from $\\Delta y$.`,
    inherited: `$\\frac{dy}{dx}$ as a derivative belongs to [Derivatives](!/calculus/derivatives). Here it is re-read as an actual quotient.`,
    entries: [
      {
        id: 'delta-increment',
        tex: `$\\Delta x$ · $\\Delta y$`,
        read: `delta x, delta y`,
        means: `Actual change. $\\Delta x = x_2 - x_1$, and $\\Delta y = f(x + \\Delta x) - f(x)$ is what the function really does over that step. Exact, no approximation. Capital delta only — the [keyboard](!/keyboard) has $\\Delta$ under Greek letters.`,
        cases: `$\\Delta$ shrinking toward zero is the whole content of the [limit definition](!/calculus/limits) of the derivative. In numerical work it stays finite and is the step size.`,
        alsoWritten: `$h$ for $\\Delta x$ in limit definitions, where the delta is cumbersome inside a fraction.`,
        confusedWith: `Lowercase $\\delta$ is not this. It is the tolerance in an epsilon-delta argument, or a variation in the calculus of variations — a quantity you choose, not a change you measure.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: 'dx',
        tex: `$dx$`,
        read: `dee x`,
        means: `The differential of the independent variable — an increment you assign. $dx = \\Delta x$ exactly, by definition. It is not infinitely small, and nothing here requires it to be.`,
        cases: `Written large in error estimation, tiny in approximation, symbolic under an [integral sign](!/calculus/integrals). Same object each time; only the size of the number changes.`,
        alsoWritten: `$\\partial x$ once other variables are held fixed.`,
        confusedWith: `The $d$ is not a factor multiplying $x$, and $dx$ is not "d times x". It is one symbol. The substitution rule in [integration](!/calculus/integrals) manipulates it algebraically, which is what makes the reading tempting and wrong.`,
        sameGlyphElsewhere: `The same $d$ opens $\\frac{d}{dx}$ as an operator on [higher-order derivatives](!/calculus/derivatives/higher-order), where it is not a quantity at all.`,
      },
      {
        id: 'dy',
        tex: `$dy$`,
        read: `dee y`,
        means: `The differential of the dependent variable: $dy = f'(x)\\,dx$. Not the actual change in $y$ — the change predicted by the tangent line. It is defined, never measured.`,
        cases: `On a curve, $dy \\neq \\Delta y$ and the gap is the approximation error. On a straight line they are equal for every step size, which is the only case where the distinction disappears.`,
        alsoWritten: `$df$ when the function is named rather than its output.`,
        confusedWith: `$\\Delta y$ is what happened; $dy$ is what the tangent predicted. The section above measures the gap. Treating them as interchangeable is the commonest error with differentials, and it silently discards the entire error term.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: 'dy-over-dx-ratio',
        tex: `$\\frac{dy}{dx}$`,
        read: `dee y by dee x`,
        means: `Everywhere else this is one indivisible symbol. Here, and only here, it is a genuine quotient of two defined quantities — which is what licenses the algebra in the [chain rule](!/calculus/derivatives/rules) and in separation of variables.`,
        cases: `Divide $dy = f'(x)\\,dx$ through by $dx$ and the derivative falls out. That step is legitimate on this page and illegitimate on [Derivatives](!/calculus/derivatives), where $dy$ and $dx$ have not been defined as objects.`,
        alsoWritten: `$df/dx$, $\\frac{d}{dx}f$ — the operator form, which deliberately breaks the quotient reading.`,
        confusedWith: `The permission is local. $\\frac{d^2y}{dx^2}$ is **not** a quotient of $d^2y$ and $dx^2$ — [second-order differentials](!/calculus/derivatives/higher-order) do not cancel the way first-order ones do, and the notation gives no warning.`,
        sameGlyphElsewhere: ``,
      },
    ],
    symbolsHref: `/math-symbols/calculus`,
    symbolsLabel: `All calculus symbols`,
    parentHref: `/calculus/derivatives`,
    parentLabel: `Derivatives`,
  },
  obj4: {
    title: `Linear Approximation`,
    content: `
The differential formula rearranges into an approximation for function values:

@academic[formula_callout:Linear Approximation
$$f(x) \\approx f(a) + f'(a)(x - a) \\qquad \\Delta y \\approx f'(a)\\, \\Delta x$$
/calculus/formulas#linear_approximation]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

This is the linearization of $f$ at $a$. Given a known value $f(a)$ and the slope $f'(a)$, the tangent line estimates $f$ at nearby points. The [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator) draws this line for any function and point and gives its equation.

@academic[example:Example
To approximate $\\sqrt{4.03}$: take $f(x) = \\sqrt{x}$, $x = 4$, $dx = 0.03$. Then $f(4) = 2$ and $f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$. The estimate is $2 + \\frac{1}{4}(0.03) = 2.0075$. The actual value is $\\sqrt{4.03} \\approx 2.00749...$—the approximation agrees to four decimal places, with an error of about $0.000014$.]@

@academic[pitfall,aside:true,width:35%:Reporting the change as the value
Stopping at $dy = \\frac{1}{4}(0.03) = 0.0075$ gives only the change in $f$, not $\\sqrt{4.03}$. The estimate adds the known value: $f(4) + dy = 2 + 0.0075 = 2.0075$.
[Read more](!#pitfall-reporting-the-change-as-the-value)]@

The linearization can also be written as $L(x) = f(a) + f'(a)(x - a)$, the tangent line at $x = a$ used as a function. For $x$ near $a$, $L(x) \\approx f(x)$. The quality of the approximation depends on two factors: the size of $|x - a|$ and the magnitude of $f''$ near $a$, which controls how quickly the curve diverges from its tangent.

@academic[punchline:Near a known point, the tangent line turns a hard function value into one multiplication and one addition.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Error Estimation`,
    content: `
If a quantity $x$ is measured with error $dx$, the computed value $f(x)$ inherits an error approximately equal to the differential:

@academic[formula_callout:Error Estimation
$$\\text{absolute error in } f \\approx |dy| = |f'(x)| \\cdot |dx|$$]@


The derivative acts as an error amplification factor. Where $|f'(x)|$ is large, small measurement errors in $x$ produce large errors in $f(x)$. Where $|f'(x)|$ is small, errors are suppressed.

The extreme case is a point where $f'(x) = 0$, such as the top of a maximum. There the differential predicts no change at all: to first order, an error in $x$ does not reach $f(x)$. The change that remains is proportional to $(dx)^2$, far smaller than $dx$ itself when $dx$ is small.

The relative error normalizes by the function value:

@academic[formula_callout:Error Estimation
$$\\text{relative error in } f \\approx \\frac{|dy|}{|f(x)|} = \\frac{|f'(x)|}{|f(x)|} \\cdot |dx|$$]@

The ratio $\\frac{f'(x)}{f(x)} = \\frac{d}{dx}[\\ln|f(x)|]$ is the logarithmic derivative. Relative error in the output is approximately the absolute value of the logarithmic derivative times the absolute error in the input.`,
  contentAfterRule2: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

For $f(x) = x^n$: $\\frac{f'(x)}{f(x)} = \\frac{n}{x}$, so the relative error in $x^n$ is $|n|$ times the relative error in $x$. Squaring a measurement doubles its relative error. Cubing triples it. This scaling rule is a standard tool in experimental science for propagating uncertainties through power-law relationships.

@academic[pitfall,aside:true,width:35%:Doubling the absolute error
For $x = 10 \\pm 0.1$, taking the error in $x^2$ as $2(0.1) = 0.2$ applies the rule to the wrong error. The rule doubles the relative error, from 1% to 2%, so $|dy| = 2(10)(0.1) = 2$ and $x^2 = 100 \\pm 2$.
[Read more](!#pitfall-doubling-the-absolute-error)]@

In practice the rule is applied in three steps. A measured value comes with an absolute uncertainty, a $\\pm$ figure such as $\\pm 0.1$, and dividing it by the value turns it into a relative error. The rule scales that relative error by $|n|$, and multiplying the result by the computed value $x^n$ turns it back into a $\\pm$ figure for the output. For a cube, $n = 3$, and the same steps give the uncertainty in a volume computed from a measured edge.

@academic[punchline:The derivative is the exchange rate between input error and output error; for a power, relative errors scale by the exponent.]@
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Differentials of Multiple Variables`,
    content: `
When a formula involves several measured quantities, each contributes to the total error. If $z = f(x, y)$, the total differential is

@academic[formula_callout:Total Differential
$$dz = \\frac{\\partial z}{\\partial x}\\, dx + \\frac{\\partial z}{\\partial y}\\, dy$$
/calculus/formulas#total_differential]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

Each partial derivative weights the contribution of the corresponding variable's error. The total differential estimates how $z$ responds to simultaneous small changes in all inputs.

@academic[example:Example
For the area of a rectangle $A = lw$: $dA = w\\,dl + l\\,dw$. If $l = 10 \\pm 0.1$ and $w = 5 \\pm 0.05$, then $dA = 5(0.1) + 10(0.05) = 1.0$. The area is approximately $50 \\pm 1.0$.]@

@academic[pitfall,aside:true,width:35%:Adding the input errors unweighted
Adding the errors directly gives $dA = 0.1 + 0.05 = 0.15$ and $A \\approx 50 \\pm 0.15$. Each error has to be multiplied by its partial derivative: $dA = 5(0.1) + 10(0.05) = 1.0$, so $A \\approx 50 \\pm 1.0$.
[Read more](!#pitfall-adding-the-input-errors-unweighted)]@

For the volume of a cylinder $V = \\pi r^2 h$: $dV = 2\\pi r h\\,dr + \\pi r^2\\,dh$. The radius error is amplified by $2\\pi r h$ and the height error by $\\pi r^2$. Since $r$ enters as a square, its error contributes more heavily—consistent with the power-law scaling of relative error.

This extension uses partial derivatives, which generalize the single-variable derivative to functions of several variables. The total differential remains a linear approximation, now in multiple dimensions.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Differentials and Leibniz Notation`,
    content: `
Differentials retroactively justify the algebraic behavior of Leibniz notation.

The chain rule states $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$. In differential form: $dy = \\frac{dy}{du}\\,du$ and $du = \\frac{du}{dx}\\,dx$. Substituting the second into the first gives $dy = \\frac{dy}{du} \\cdot \\frac{du}{dx}\\,dx$, which is $dy = \\frac{dy}{dx}\\,dx$. The intermediate variable $du$ cancels as though these were fractions—and with differentials, they are.

Integration notation $\\int f(x)\\,dx$ also uses the differential $dx$ meaningfully. The substitution rule $u = g(x)$, $du = g'(x)\\,dx$ replaces $dx$ with an expression involving $du$—a literal change of variable in the differential. The notation is not merely symbolic; it reflects the algebraic structure of differentials.

Separation of variables in differential equations—writing $\\frac{dy}{dx} = g(x)h(y)$ as $\\frac{dy}{h(y)} = g(x)\\,dx$ and integrating both sides—depends on treating $dy$ and $dx$ as independent objects that can be rearranged. Differentials make this manipulation rigorous rather than heuristic.

 @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@

`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Higher-Order Differentials`,
    content: `
If $dx$ is held constant (treated as a fixed increment), the second differential of $y$ is

@academic[formula_callout:Higher-Order Differentials
$$d^2 y = f''(x) \\cdot (dx)^2$$]@

The notation $d^2 y / dx^2$ for the [second derivative](!/calculus/derivatives/higher-order) mirrors this: only while $dx$ is held constant does dividing both sides by $(dx)^2$ give

@academic[formula_callout:Higher-Order Differentials
$$\\frac{d^2 y}{dx^2} = \\frac{d^2 y}{(dx)^2} = f''(x)$$]@

This motivates the Leibniz notation for higher derivatives. The superscript on $d^2 y$ counts the number of times the differential operator $d$ has been applied. The square on $dx^2$ means $(dx)^2$—the differential $dx$ appearing as a factor twice—not the differential $d(x^2)$.

Higher-order differentials extend the approximation. The second-order estimate of the change in $y$ is

@academic[formula_callout:Higher-Order Differentials
$$\\Delta y \\approx f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2$$]@


This is the beginning of the Taylor expansion written in differential notation: $f(x + dx) \\approx f(x) + f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2 + \\cdots$. Each additional term uses a higher-order derivative and a higher power of $dx$, improving the approximation at the cost of more computation.

When $f'(x) = 0$, the first term drops out and the second-order term is the whole estimate: $\\Delta y \\approx \\frac{1}{2}f''(x)(dx)^2$. The change then grows with the square of the step rather than with the step itself, and the flat tangent line, which predicts no change at all, misses it entirely.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Summary: What Differentials Are Good For`,
    content: `Every use of differentials on this page rests on one relation: the derivative times a small change in the input predicts the change in the output. Six cards set out those uses, each with its formula, a worked example from the page, and a line on where it earns its place over other methods, linked to its section.

The first three cards estimate a nearby value, the absolute error from one measurement and the relative error. The next two treat the differentials as quantities of their own, to combine errors from several inputs and to work with the symbols directly, and the last adds a second-order term for a closer estimate.`,
    formulaSheetAfter: `All six uses are the tangent line in a different setting, so each estimate is good only while the change in the input stays small. When it grows, the second-order term on the last card shows how large the gap between the estimate and the actual change becomes.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Four mistakes cause most wrong answers when differentials are used for estimates and error bounds. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip loses track of what a differential measures. $dy = f'(x)\\,dx$ needs its $dx$, the linear estimate of $f(a + dx)$ adds $dy$ to $f(a)$, squaring doubles the relative error rather than the absolute one, and each input error is weighted by its partial derivative. Working out the exact value at the largest inputs catches each slip.`,
    link: '',
  },
};


const introContent = {
  id: `intro`,
  title: `Separating dy and dx`,
  content: `
The derivative $\\frac{dy}{dx}$ is defined as a [limit](!/calculus/limits)—a single object, not a fraction. But Leibniz notation invites the question: can $dy$ and $dx$ stand on their own? Differentials answer yes, with precise meaning. The symbol $dx$ represents an independent small change in $x$, and $dy = f'(x)\\,dx$ represents the corresponding change in $y$ predicted by the tangent line.

This formalism does more than justify notation. It provides a direct tool for approximating function values near a known point, estimating how errors in measurement propagate through calculations, and explaining why Leibniz notation behaves like fraction arithmetic in the [chain rule](!/calculus/derivatives/rules) and in [integration](!/calculus/integrals).
`
};

// FAQ pass: all seven originals named their own h2 — dx, dy, dy versus Δy,
// linear approximation, error estimation, multiple variables, Leibniz
// notation. Replaced with the "d times x" misreading, the one case where
// dy and Δy coincide, the power-law error rule, what governs approximation
// accuracy, and the second-order term. The hub owns "Is dy/dx a fraction?".
// FAQ pass 2026-10-31: kept all five. Added the error at a maximum, where
// f'(x) = 0 (a paragraph and the Kepler fact box under "Error Estimation"),
// and the 1/2 mv^2 term from relativity (fact box under "Higher-Order
// Differentials"). Skipped dx^2 versus d(x^2): the higher-order page's
// d^2y/dx^2 question already answers it.
const faqQuestions = {
  obj1: {
    question: "Does dx mean d times x?",
    answer: "No — dx is a single symbol, not a product. The d is not a factor and cannot be cancelled or divided out on its own. The misreading is tempting because dx really does behave algebraically: substitution in [integration](!/calculus/integrals) rearranges it, and dy/dx genuinely becomes a quotient once differentials are defined. What gets rearranged is dx as a whole.",
    sectionId: "notation"
  },
  obj2: {
    question: "When is dy exactly equal to Δy?",
    answer: "Only when f is linear. For f(x) = mx + b the tangent line is the function itself, so dy = m·dx matches the actual change f(x + dx) − f(x) for every increment, however large. For any curved function the two differ, and the gap Δy − dy is the approximation error, widening as dx grows.",
    sectionId: "2"
  },
  obj3: {
    question: "How accurate is a linear approximation?",
    answer: "Two things control it: how far you move from the base point, and how sharply the curve bends there. The error grows with the distance from the base point and with the size of f″ nearby, since f″ measures how fast the curve pulls away from its tangent. Approximating √4.03 from x = 4 agrees to four decimal places; a much larger step would not be.",
    sectionId: "4"
  },
  obj4: {
    question: "Why does squaring a measurement double its relative error?",
    answer: "Because for f(x) = xⁿ the logarithmic derivative f′(x)/f(x) equals n/x, so the relative error in the output is |n| times the relative error in the input. Squaring gives n = 2, cubing gives n = 3. A 1% error in a measured radius becomes a 2% error in its square and a 3% error in its cube.",
    sectionId: "5"
  },
  obj5: {
    question: "How do you get a better approximation than the tangent line?",
    answer: "Add the second-order term: Δy ≈ f′(x)dx + ½f″(x)(dx)². The tangent line matches the curve's value and slope at the base point; the quadratic term also matches its bending, so it tracks the curve further out. Continuing this way — each term using one more derivative and one more power of dx — produces the Taylor expansion.",
    sectionId: "8"
  },
  obj6: {
    question: "What happens to a measurement error at a maximum?",
    answer: "Almost none of it reaches the result. At a maximum $f'(x) = 0$, so the differential $dy = f'(x)\\,dx$ predicts no change at all, and the change that remains is proportional to $(dx)^2$. For a rectangle with perimeter $20$, the area $A = x(10 - x)$ peaks at $x = 5$; an error of $0.1$ in $x$ moves the area only from $25$ to $24.99$. Kepler noticed the same effect in wine barrels built near the best shape.",
    sectionId: "5"
  },
  obj7: {
    question: "How does relativity's energy formula give ½mv²?",
    answer: "Through the second-order differential estimate. A body's energy is $E(v) = \\frac{mc^2}{\\sqrt{1 - v^2/c^2}}$, with $E'(0) = 0$ and $E''(0) = m$. The estimate $\\Delta E \\approx E'(0)\\,dv + \\frac{1}{2}E''(0)(dv)^2$ at $v = 0$ gives $E \\approx mc^2 + \\frac{1}{2}mv^2$: the rest energy plus Newton's kinetic energy. The tangent line alone is flat at $v = 0$ and would miss the kinetic term entirely.",
    sectionId: "8"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Differentials",
    "description": "Learn differentials dx and dy, linear approximation, error estimation, and how differentials justify Leibniz notation. Includes total differentials for multivariable functions.",
    "url": "https://www.learnmathclass.com/calculus/derivatives/differentials",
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
      "name": "Differentials"
    },
    "teaches": [
      "Definition of differentials dx and dy",
      "Difference between dy and Δy",
      "Linear approximation using tangent lines",
      "Error propagation and estimation",
      "Total differentials for multiple variables",
      "Leibniz notation and differential algebra",
      "Higher-order differentials and Taylor expansion"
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
        "name": "Calculus",
        "item": "https://www.learnmathclass.com/calculus"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Differentials",
        "item": "https://www.learnmathclass.com/calculus/derivatives/differentials"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const dlCol = 2 * 388 / 3;
  const fpDyDelta = { kind: 'pieces', svgTitle: 'f(x) = x^2 from x = 1 with dx = 1: the tangent rises dy = 2, the curve rises delta y = 3, the gap is 1', xRange: [0, 3], yRange: [-1, 5],
    pieces: [
      { fn: () => 1, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[1, 2]], label: { text: 'dx = 1', x: 1.5, y: 1, pos: 's' } },
      { fn: (x) => 2 * x - 1, from: 0.3, to: 2.2, ends: [null, null], color: 'g', label: { text: 'tangent at x = 1', x: 0.65, y: -0.7, pos: 'e' } },
      { fn: (x) => x * x, from: 0, to: 2.2, ends: [null, null], color: 'f', label: { text: 'y = x²', x: 1.65, y: 1.65 * 1.65, pos: 'nw' } },
    ],
    yBars: [{ from: 1, to: 3, color: 'g', dx: dlCol }, { from: 3, to: 4, color: 'r', dx: dlCol }, { from: 1, to: 4, color: 'f', dx: dlCol + 14 }],
    points: [{ x: 1, y: 1 }],
    notes: [{ x: 2.2, y: 4.1, text: 'Δy = 3 (curve)', pos: 'e', color: 'f' }, { x: 2.2, y: 3.45, text: 'error 1', pos: 'e', color: 'r' }, { x: 2.2, y: 2.0, text: 'dy = 2 (tangent)', pos: 'e', color: 'g' }],
    caption: 'dy follows the tangent, Δy follows the curve; the gap is the error' };
  const fpCiTangent = { kind: 'pieces', svgTitle: 'y = x^3 and its tangent line y = 12x - 16 at x = 2',
    xRange: [1.5, 2.5], yRange: [2, 16], xStep: 0.25, yStep: 2,
    pieces: [
      { fn: (x) => x * x * x, from: 1.5, to: 2.5, ends: [null, null], color: 'f', label: { text: 'y = x³', x: 2.42, y: 14.17, pos: 'w' } },
      { fn: (x) => 12 * x - 16, from: 1.5, to: 2.5, ends: [null, null], color: 'g', label: { text: 'tangent, slope 12', x: 2.12, y: 9.2, pos: 'se' } },
    ],
    points: [{ x: 2, y: 8, label: '(2, 8)', pos: 'nw' }],
    caption: 'near x = 2 the tangent line hugs the curve' }
  const conceptIntroFigures = {
    tangent: renderFunctionPlotV4(fpCiTangent),
    stepTable: ciStepTable,
  };

  const demoUnits = {
    linear: demoUnitFrame({
      svg: functionTangentLineDiagrams.pos,
      caption: 'The tangent line at P is the linear approximation',
      text: 'Near the marked point the curve and its tangent line are nearly indistinguishable, and the line&#8217;s slope, 1.89, is the f&#8242;(a) of the formula: moving dx along the line raises it by 1.89&#8201;dx, which is dy. The gap between line and curve, visible only farther out, is the error the differential ignores. Move the point and watch the approximating line follow on the',
      href: '/calculus/visual-tools/tangent-line',
      linkText: 'tangent line at a point tool',
    }),
    dyDelta: demoUnitFrame({
      svg: renderFunctionPlotV4(fpDyDelta),
      caption: 'dy and &#916;y side by side',
      text: 'f(x) = x&#178; at x = 1 with dx = 1. Along the tangent line, whose slope is f&#8242;(1) = 2, the run of 1 produces a rise of dy = 2 (navy column). Along the curve, the same run produces &#916;y = f(2) &#8722; f(1) = 3 (blue column). The amber piece on top is the difference &#916;y &#8722; dy = 1, the error of the tangent-line estimate. A smaller dx would shrink the error much faster than it shrinks dx.',
    }),
  };

  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-dx', name: `Dropping the dx`, errorAt: 1,
        what: `The differential $dy$ is written down as the derivative alone, without the factor $dx$. The result no longer depends on the step, so it cannot describe a change.`,
        wrong: [`For $y = x^3$,`, `$dy = 3x^2$. At $x = 2$ this gives $dy = 12$, for a step of $0.1$ and for a step of $0.001$ alike.`],
        right: [`For $y = x^3$,`, `$dy = f'(x)\\,dx = 3x^2\\,dx$. At $x = 2$ with $dx = 0.1$, $dy = 12(0.1) = 1.2$. The actual change is $\\Delta y = 2.1^3 - 2^3 = 9.261 - 8 = 1.261$, close to $1.2$ and nowhere near $12$.`],
        why: `The derivative is computed first and stands on its own in prime notation; the differential is the same expression with $dx$ attached, and the factor is easy to leave off.`,
        check: `$dy$ must scale with $dx$. Halving the step should halve $dy$; if the answer contains no $dx$, nothing changes, and the factor is missing.` },
      { id: 'reporting-the-change-as-the-value', name: `Reporting the change as the value`, errorAt: 0,
        what: `In a linear approximation, the differential $dy = f'(a)\\,dx$ is computed and given as the approximate value of $f$, although it is only the change from the known value $f(a)$.`,
        wrong: [`For $\\sqrt{4.03}$ with $a = 4$ and $dx = 0.03$, $dy = \\frac{1}{4}(0.03) = 0.0075$, so $\\sqrt{4.03} \\approx 0.0075$.`],
        right: [`$\\sqrt{4.03} \\approx f(4) + f'(4)\\,dx = 2 + 0.0075 = 2.0075$.`],
        why: `The differential is the step that takes the work, and once it is done the problem feels finished; the known value $f(a)$ was found at the start and is forgotten by the end.`,
        check: `The estimate must be close to the known value $f(a)$, because $x$ is close to $a$. $\\sqrt{4.03}$ has to be a little more than $\\sqrt{4} = 2$.` },
      { id: 'doubling-the-absolute-error', name: `Doubling the absolute error`, errorAt: 0,
        what: `The power rule for errors, that $x^n$ carries $|n|$ times the relative error of $x$, is applied to the absolute error, the $\\pm$ figure of the measurement.`,
        wrong: [`$x = 10 \\pm 0.1$, so $x^2 = 100 \\pm 2(0.1) = 100 \\pm 0.2$.`],
        right: [`The relative error of $x$ is $\\frac{0.1}{10}$, which is 1%. Squaring doubles it to 2%, and 2% of $100$ is $2$, so $x^2 = 100 \\pm 2$. The differential gives the same: $|dy| = 2x\\,|dx| = 2(10)(0.1) = 2$.`],
        why: `"squaring doubles the error" is remembered without the word relative, and the $\\pm$ figure is the error that is written down.`,
        check: `Square the largest possible value. $10.1^2 = 102.01$, about $2$ above $100$, not $0.2$.` },
      { id: 'adding-the-input-errors-unweighted', name: `Adding the input errors unweighted`, errorAt: 0,
        what: `For a quantity that depends on several measurements, the input errors are added as they are, without the partial derivatives that turn each one into a change of the result.`,
        wrong: [`For $A = lw$ with $l = 10 \\pm 0.1$ and $w = 5 \\pm 0.05$, $dA = 0.1 + 0.05 = 0.15$, so $A \\approx 50 \\pm 0.15$.`],
        right: [`$dA = \\frac{\\partial A}{\\partial l}\\,dl + \\frac{\\partial A}{\\partial w}\\,dw = w\\,dl + l\\,dw = 5(0.1) + 10(0.05) = 1.0$, so $A \\approx 50 \\pm 1.0$.`],
        why: `The errors in length and width are both lengths, so adding them looks natural. But an error $dl$ in the length adds or removes a strip of size $w \\times dl$, so it changes the area by $w$ times as much.`,
        check: `Compute the area at the largest values. $(10.1)(5.05) = 51.005$, about $1$ above $50$, not $0.15$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Linear approximation', formula: "$f(x + dx) \\approx f(x) + f'(x)\\, dx$", example: '$\\sqrt{4.03} \\approx 2 + \\tfrac{1}{4}(0.03) = 2.0075$',
        text: 'Shines for quick estimates near a known value: the tangent line stands in for the curve, as [linear approximation](!#4) shows.' },
      { name: 'Absolute error', formula: "$|dy| \\approx |f'(x)| \\cdot |dx|$", example: 'error in $x^n$ is $n x^{n-1} \\cdot dx$',
        text: 'Propagates a single measurement uncertainty $dx$ into the computed result, from [error estimation](!#5).' },
      { name: 'Relative error', formula: "$\\displaystyle \\frac{|dy|}{|f(x)|} \\approx \\left|\\frac{f'(x)}{f(x)}\\right| \\cdot |dx|$", example: '$x^n$ multiplies relative error by $|n|$',
        text: 'Shows how uncertainty scales through a power law, as [error estimation](!#5) works out.' },
      { name: 'Multivariable propagation', formula: '$\\displaystyle dz = \\frac{\\partial f}{\\partial x}\\, dx + \\frac{\\partial f}{\\partial y}\\, dy$', example: 'rectangle: $dA = w\\, dl + l\\, dw$',
        text: 'Combines the errors from several inputs, one term per variable, as [differentials of multiple variables](!#6) explains.' },
      { name: 'Notation algebra', formula: '$dy$ and $dx$ as independent quantities', example: 'chain rule cancellation, $\\int \\ldots dx$ substitution',
        text: 'Lets derivatives be handled symbolically, which is the idea behind [differentials and Leibniz notation](!#7).' },
      { name: 'Second-order refinement', formula: "$\\displaystyle \\Delta y \\approx f'(x)\\,dx + \\frac{1}{2}f''(x)(dx)^2$", example: 'first two Taylor terms',
        text: 'Improves accuracy beyond the tangent line by adding the curvature term, from [higher-order differentials](!#8).' },
    ],
  };

  return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj7Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Differentials: Linear Approximation & Error | Learn Math Class",
      description: "Learn differentials dx and dy, linear approximation, error estimation, and how differentials justify Leibniz notation. Includes total differentials for multivariable functions.",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives/differentials",
      name: "Differentials"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj3Table, obj7Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `To estimate how much y changes when x moves a little, the slope at the starting point is often enough.`,
        content: [
          `Driving at 60 km/h, you expect to cover about 1 km in the next minute without knowing exactly how the speed will vary. The rate now, times the step, gives a good estimate.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For y = x³ at x = 2 the slope is 12, so a step of 0.1 should change y by about 12 × 0.1 = 1.2.`,
        content: [
          `The actual change is $(2.1)^3 - 8 = 1.261$. The estimate is close, and gets closer as the step shrinks.`,
          ciTable('stepTable'),
        ],
        visual: ciSvg('tangent'),
      },
      {
        id: 'forcing',
        lead: `The estimate is forced by the tangent line: it rises at rate f′(x), so a step dx lifts it by f′(x) · dx.`,
        content: [
          `Geometrically, $dy$ is the vertical change along the tangent line at $x$ when the horizontal position shifts by $dx$. The tangent line rises (or falls) at rate $f'(x)$, so a horizontal shift of $dx$ produces a vertical shift of $f'(x) \\cdot dx$.`,
          `The differential $dy$ depends on two things: the point $x$ (which determines the slope $f'(x)$) and the increment $dx$ (which determines the scale). For fixed $x$, $dy$ is a linear function of $dx$—doubling $dx$ doubles $dy$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [differential](!/calculus/definitions#differential) $dy$ of $y = f(x)$ is the change along the tangent line for a step $dx$: $dy = f'(x)\\,dx$.`,
        formula: [
          `Given $y = f(x)$ where $f$ is [differentiable](!/calculus/derivatives/differentiability), the differential of $y$ is defined as`,
          `@academic[formula_callout:Differential
$$dy = f'(x)\\, dx$$
/calculus/formulas#differential]@`,
          `@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@`,
        ],
        footer: `So for $y = x^3$ at $x = 2$ with $dx = 0.1$: $dy = 3(2)^2(0.1) = 1.2$.`,
      },
      {
        id: 'kind',
        lead: `dy is a number that depends on both the point and the step — and it is not the same as the actual change.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Dropping the dx
Writing $dy = 3x^2$ for $y = x^3$ leaves out $dx$ and gives $dy = 12$ at $x = 2$ for any step. With $dx = 0.1$, $dy = 3(2)^2(0.1) = 1.2$, close to the actual $\\Delta y = 1.261$.
[Read more](!#pitfall-dropping-the-dx)]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes and what does not: dy is exact only for straight lines.`,
        content: [
          `@academic[fact,id:linear-differential-exact:For a line, the differential is exact
The differential is called an approximation, so one expects some error. The differential follows the tangent line, and the tangent line of a line is the line itself. So $\\Delta y = m\\,dx = dy$ for every step.
---
builton: Differential | /calculus/definitions#differential
summary: For $mx + b$, $dy = \\Delta y$.]@`,
          `For nonlinear functions, $dy$ is an approximation—exact in the limit as $dx \\to 0$, and increasingly approximate as $dx$ grows.`,
          `The gap between $dy$ and the actual change is measured in the [next section](!/calculus/derivatives/differentials#3).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page compares dy with the actual change, covers the notation, and uses differentials for linear approximation, error estimation and functions of several variables.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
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
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-differential-error'} id="differential-error" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <div key={'unit-dyDelta'} dangerouslySetInnerHTML={{ __html: demoUnits.dyDelta }} />,
          `For f(x) = x² the error is exactly (dx)²: halve dx and the error drops to a quarter.`,
          <DiagramFrame
            key={'feature-matrix-differentials-dy-versus-y-matrix'}
            id="differentials-dy-versus-y-matrix"
            title="dy Versus Δy"
            source="/calculus/derivatives/differentials"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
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
            sheet={derivativesNotationSheet}
            current={'/calculus/derivatives/differentials'}
          />,
                  <div key={'unit-linear'} dangerouslySetInnerHTML={{ __html: demoUnits.linear }} />,
          `Linear approximation is therefore nothing more than reading the tangent line instead of the curve.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use linear approximation](!/calculus/derivatives/techniques/linear-approximation) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-logarithmic-derivative'} id="logarithmic-derivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-differentials-differentials-leibniz-notation-matrix'}
            id="differentials-differentials-leibniz-notation-matrix"
            title="Differentials and Leibniz Notation"
            source="/calculus/derivatives/differentials"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:With differentials defined, the fraction-like moves of Leibniz notation are genuine algebra, not lucky shorthand.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-differentials-higher-order-differentials-matrix'}
            id="differentials-higher-order-differentials-matrix"
            title="Higher-Order Differentials"
            source="/calculus/derivatives/differentials"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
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
            key={'formula-summary'}
            id="differential-formula-summary"
            title="What differentials are good for"
            source="/calculus/derivatives/differentials"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.obj9.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="differential-pitfalls"
            title="Common pitfalls with differentials"
            source="/calculus/derivatives/differentials"
            after={sectionsContent.obj10.after}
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
        title:`Differentials FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Differentials</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives/differentials" />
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
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}