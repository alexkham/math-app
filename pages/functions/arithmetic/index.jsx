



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
//     'function arithmetic',
//     'adding functions',
//     'subtracting functions',
//     'multiplying functions',
//     'dividing functions',
//     'function operations',
//     'combined functions domain',
//     'sum of functions',
//     'difference of functions',
//     'product of functions',
//     'quotient of functions',
//     'arithmetic operations on functions',
//     'pointwise operations',
//     'function combination',
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — comparison: Method 1 vs Method 2 for evaluating combined functions
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Method</th>
//       <th style="${tableHeaders.comparison}">Procedure</th>
//       <th style="${tableHeaders.comparison}">Best when</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Method 1 — evaluate, then combine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute f(a) and g(a) separately, then apply the operation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one-off evaluations; functions given as tables or <a href="/functions/graphs" style="${linkStyle}">graphs</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Method 2 — combine, then evaluate</td>
//       <td style="padding: 12px 15px; color: #34495e;">build the combined formula (f op g)(x) first, then substitute a</td>
//       <td style="padding: 12px 15px; color: #34495e;">repeated evaluations or further analysis of the combined function</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: domain rule for each of the four operations
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Notation</th>
//       <th style="${tableHeaders.aggregation}">Domain rule</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f + g)(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f − g)(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f · g)(x) &nbsp; or &nbsp; (fg)(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
//       <td style="padding: 12px 15px; color: #34495e;">(f ⁄ g)(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">dom(f) ∩ dom(g), excluding every x where g(x) = 0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — comparison: sum vs product behavior across sign cases of f and g
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Sign case</th>
//       <th style="${tableHeaders.comparison}">Sum f + g</th>
//       <th style="${tableHeaders.comparison}">Product f · g</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">both positive</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive — higher than either alone</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">opposite signs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">partial cancellation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">both negative</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative — more negative than either alone</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">either function = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">takes the value of the other function</td>
//       <td style="padding: 12px 15px; color: #34495e;">zero — a zero of f or g becomes a zero of fg</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj13 — summary capstone: the four operations side by side
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Pointwise definition</th>
//       <th style="${tableHeaders.summary}">Key properties</th>
//       <th style="${tableHeaders.summary}">Example with f and g</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f + g)(x) = f(x) + g(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; associative</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = x², g = 5x − 3 &nbsp;⇒&nbsp; x² + 5x − 3</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f − g)(x) = f(x) − g(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">neither commutative nor associative; (g − f) = −(f − g)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = 3x + 7, g = x² &nbsp;⇒&nbsp; −x² + 3x + 7</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(fg)(x) = f(x) · g(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; associative; distributes over addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = x + 2, g = x − 3 &nbsp;⇒&nbsp; x² − x − 6</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
//       <td style="padding: 12px 15px; color: #34495e;">(f ⁄ g)(x) = f(x) ⁄ g(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">neither commutative nor associative; requires g(x) ≠ 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">f = x² − 1, g = x + 1 &nbsp;⇒&nbsp; x − 1 &nbsp;(x ≠ −1)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS ----------

// // const sectionsContent = {


// //   obj0 : {
// //   title: `Key Terms`,
// //   content: `
// // • [Function](!/functions/definitions#function) — the objects being combined through arithmetic operations
// // • [Domain](!/functions/definitions#domain) — the combined domain is the intersection of both component domains, minus denominator zeros for quotients
// // • [Composition of Functions](!/functions/definitions#composition_of_functions) — a different operation: chaining functions in sequence rather than combining outputs
// // • [Zero of a Function](!/functions/definitions#zero_of_a_function) — zeros of components determine zeros of products and sign changes of quotients
// // `,
// //   before: ``,
// //   after: `
 
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
// //   link: '',
// // },
 

// //   obj1: {
// //     title: `Combining Functions with Operations`,
// //     content: `Functions combine through arithmetic operations just as numbers do. Given two functions $f$ and $g$, their sum, difference, product, and quotient are new functions defined pointwise — by performing the operation on the outputs at each input.

// // The operations act on outputs, not on inputs. To find $(f + g)(3)$, evaluate $f(3)$ and $g(3)$ separately, then add the results. The input $3$ passes through both functions; their outputs combine.

// // This pointwise definition means that combining functions produces new functions. If $f(x) = x^2$ and $g(x) = 3x$, then $(f + g)(x) = x^2 + 3x$ is a single function with its own formula, [graph](!/functions/graphs), and [properties](!/functions/properties).

// // The four arithmetic operations — addition, subtraction, multiplication, and division — each have their own notation and rules. All share the principle: operate on outputs while the input remains the same.

// // These combinations differ from [composition](!/functions/composition), which chains functions together rather than combining their outputs. Arithmetic combines outputs at the same input; composition feeds the output of one function into the input of another.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Sum of Functions`,
// //     content: `The sum of two functions $f$ and $g$ is the function $(f + g)$ defined by:

// // $$(f + g)(x) = f(x) + g(x)$$

// // At each input $x$, evaluate both functions and add their outputs.

// // If $f(x) = x^2$ and $g(x) = 5x - 3$, then:

// // $$(f + g)(x) = x^2 + 5x - 3$$

// // To evaluate at a specific point, say $x = 2$:

// // $$(f + g)(2) = f(2) + g(2) = 4 + 7 = 11$$

// // The same result comes from the combined formula: $4 + 10 - 3 = 11$.

// // Addition is commutative: $f + g = g + f$. It is also associative: $(f + g) + h = f + (g + h)$. These properties mirror the arithmetic of numbers.

// // Sums of functions appear throughout applications. Total cost is fixed cost plus variable cost. Combined revenue is revenue from product A plus revenue from product B. Net force is the sum of individual forces.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Difference of Functions`,
// //     content: `The difference of two functions $f$ and $g$ is the function $(f - g)$ defined by:

// // $$(f - g)(x) = f(x) - g(x)$$

// // At each input $x$, evaluate both functions and subtract the second from the first.

// // If $f(x) = 3x + 7$ and $g(x) = x^2$, then:

// // $$(f - g)(x) = 3x + 7 - x^2 = -x^2 + 3x + 7$$

// // Order matters. The function $f - g$ is not the same as $g - f$. If $(f - g)(x) = -x^2 + 3x + 7$, then $(g - f)(x) = x^2 - 3x - 7$. The outputs are negatives of each other:

// // $$(g - f)(x) = -(f - g)(x)$$

// // Subtraction is neither commutative nor associative. Care with order and grouping is essential.

// // Differences of functions model comparisons. Profit is revenue minus cost. Net change is final value minus initial value. The gap between two quantities is the difference of the functions measuring them.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `Product of Functions`,
// //     content: `The product of two functions $f$ and $g$ is the function $(f \\cdot g)$ or $(fg)$ defined by:

// // $$(f \\cdot g)(x) = f(x) \\cdot g(x)$$

// // At each input $x$, evaluate both functions and multiply their outputs.

// // If $f(x) = x + 2$ and $g(x) = x - 3$, then:

// // $$(fg)(x) = (x + 2)(x - 3) = x^2 - x - 6$$

// // The product of two linear functions is a quadratic. The product of two polynomials is a polynomial whose degree is the sum of the degrees.

// // Multiplication is commutative: $fg = gf$. It is associative: $(fg)h = f(gh)$. It distributes over addition: $f(g + h) = fg + fh$.

// // Products of functions arise in area calculations (length times width), in physics (mass times acceleration), and in probability (independent probabilities multiply). When two quantities combine multiplicatively, their functions multiply.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Quotient of Functions`,
// //     content: `The quotient of two functions $f$ and $g$ is the function $(f/g)$ defined by:

// // $$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$$

// // At each input $x$, evaluate both functions and divide the first output by the second.

// // If $f(x) = x^2 - 1$ and $g(x) = x + 1$, then:

// // $$\\left(\\frac{f}{g}\\right)(x) = \\frac{x^2 - 1}{x + 1} = \\frac{(x-1)(x+1)}{x+1} = x - 1$$

// // provided $x \\neq -1$.

// // Division introduces a critical restriction: the denominator cannot be zero. Even if the simplified form appears to have no restriction, the original quotient is undefined where $g(x) = 0$. The function $(f/g)$ has a hole at $x = -1$, not a continuous extension.

// // Division is neither commutative nor associative. The quotient $f/g$ differs from $g/f$ unless both equal $1$.

// // Quotients of functions model rates and ratios. Average cost is total cost divided by quantity. Speed is distance divided by time. Efficiency is output divided by input.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Notation and Evaluation at a Point`,
// //     content: `The notations $(f + g)(x)$ and $f(x) + g(x)$ mean the same thing. The first emphasizes that $f + g$ is itself a function; the second emphasizes the operation on outputs. Both describe the same value.

// // Evaluating a combined function at a specific input can proceed two ways.

// // Method 1: Evaluate each function separately, then combine.

// // For $(f - g)(4)$ where $f(x) = x^2$ and $g(x) = 2x + 1$:

// // $$f(4) = 16, \\quad g(4) = 9$$
// // $$(f - g)(4) = 16 - 9 = 7$$

// // Method 2: Find the combined formula first, then evaluate.

// // $$(f - g)(x) = x^2 - 2x - 1$$
// // $$(f - g)(4) = 16 - 8 - 1 = 7$$

// // Both methods yield the same result. The first is often faster for a single evaluation; the second is necessary when working with the combined function repeatedly.

// // When functions are given as tables or [graphs](!/functions/graphs), only Method 1 applies directly — look up each function value and combine.

// // The table below sets the two methods side by side and notes when each is most efficient.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Domain of Combined Functions`,
// //     content: `The [domain](!/functions/domain) of a combined function is restricted to inputs that work for both component functions. An input must be in the domain of $f$ and in the domain of $g$ for the combination to be defined.

// // For sums, differences, and products:

// // $$\\text{Domain of } f + g, f - g, f \\cdot g = \\text{Domain of } f \\cap \\text{Domain of } g$$

// // The intersection ensures both functions can be evaluated.

// // If $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = \\sqrt{4 - x}$ with domain $(-\\infty, 4]$, then:

// // $$\\text{Domain of } f + g = [0, \\infty) \\cap (-\\infty, 4] = [0, 4]$$

// // Only inputs from $0$ to $4$ lie in both domains.

// // Different component functions can shrink the combined domain dramatically. If $f$ is defined for $x > 0$ and $g$ is defined for $x < 0$, their intersection is empty — the combined function has no valid inputs.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Additional Restrictions for Quotient`,
// //     content: `The quotient $f/g$ inherits all the restrictions of both $f$ and $g$, plus one more: the denominator $g(x)$ cannot equal zero.

// // $$\\text{Domain of } \\frac{f}{g} = (\\text{Domain of } f \\cap \\text{Domain of } g) \\setminus \\{x : g(x) = 0\\}$$

// // Start with the intersection of domains, then remove any points where $g$ equals zero.

// // If $f(x) = x + 3$ and $g(x) = x^2 - 4$, both have domain $(-\\infty, \\infty)$. The intersection is all real numbers. But $g(x) = 0$ when $x = 2$ or $x = -2$. So:

// // $$\\text{Domain of } \\frac{f}{g} = (-\\infty, -2) \\cup (-2, 2) \\cup (2, \\infty)$$

// // Even if the quotient simplifies algebraically to a function with no apparent restriction, the original domain exclusions remain. The quotient $\\dfrac{x^2 - 1}{x - 1} = x + 1$ simplifies, but the domain still excludes $x = 1$. The [graph](!/functions/graphs) has a hole at $(1, 2)$.

// // The table below collects the domain rule for each of the four operations, making the quotient's extra restriction visible at a glance.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj9: {
// //     title: `Graphical Interpretation`,
// //     content: `Combining functions graphically means combining their heights at each $x$-value.

// // For the sum $f + g$, the height of the combined graph at any $x$ equals the sum of the heights of $f$ and $g$ at that $x$. If $f(3) = 2$ and $g(3) = 5$, then $(f + g)(3) = 7$. The point $(3, 7)$ lies on the graph of $f + g$.

// // Where both functions are positive, the sum is higher than either. Where one is positive and one is negative, they partially cancel. Where both are negative, the sum is more negative than either.

// // For the product $fg$, the height at $x$ is $f(x) \\cdot g(x)$. Where both are positive or both are negative, the product is positive. Where they have opposite signs, the product is negative. Where either equals zero, the product equals zero — the [zeros](!/functions/properties) of $f$ and $g$ are zeros of $fg$.

// // Graphing combined functions by hand is labor-intensive — each point requires reading two values and computing. But the concept clarifies what the algebra produces: a new curve whose shape emerges from the interaction of two others.

// // The table below sets sum and product behaviors side by side across the possible sign cases of $f$ and $g$.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj10: {
// //     title: `Algebraic Simplification`,
// //     content: `Combined functions often simplify to cleaner forms. Simplification makes evaluation easier and reveals structure.

// // For sums and differences, combine like terms:

// // $$(3x^2 + 2x - 1) + (x^2 - 5x + 4) = 4x^2 - 3x + 3$$

// // For products, distribute and combine:

// // $$(x + 3)(x - 2) = x^2 + x - 6$$

// // For quotients, factor and reduce when possible:

// // $$\\frac{x^2 - 9}{x + 3} = \\frac{(x-3)(x+3)}{x+3} = x - 3 \\quad (x \\neq -3)$$

// // Simplification must respect domain restrictions. The reduced form $x - 3$ appears defined everywhere, but the original quotient excludes $x = -3$. The simplified function still has a hole at that point.

// // Simplified forms make further analysis easier — finding [zeros](!/functions/properties), identifying [end behavior](!/functions/properties), computing additional values. They also reveal when two apparently different expressions define the same function.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj11: {
// //     title: `Building Complex Functions`,
// //     content: `Simple functions combine to build complex ones. Understanding the components reveals the structure of the whole.

// // The function $h(x) = x^2 + 3x - 5$ can be viewed as the sum of $f(x) = x^2$, $g(x) = 3x$, and $k(x) = -5$. Each component contributes: the parabolic shape from $x^2$, the linear tilt from $3x$, the vertical shift from $-5$.

// // The function $h(x) = (x - 2)(x + 5)$ is a product of two linear functions. Its zeros come directly from its factors: $x = 2$ and $x = -5$. Its graph is a parabola opening upward.

// // Breaking a function into simpler pieces aids both analysis and construction. To model a situation, identify the contributing factors, express each as a function, and combine appropriately.

// // Revenue depends on price and quantity: $R = p \\cdot q$. If price is $p(x) = 50 - 2x$ and quantity is $q(x) = x$, then revenue is $R(x) = (50 - 2x) \\cdot x = 50x - 2x^2$. The combined function inherits meaning from its components.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj12: {
// //     title: `Applications in Context`,
// //     content: `Function arithmetic models real-world combinations of quantities.

// // Profit equals revenue minus cost. If $R(x)$ gives revenue from selling $x$ units and $C(x)$ gives the cost of producing them:

// // $$P(x) = R(x) - C(x)$$

// // Profit is positive when revenue exceeds cost, negative when cost exceeds revenue, and zero at break-even points where $R(x) = C(x)$.

// // Average cost is total cost divided by quantity:

// // $$\\bar{C}(x) = \\frac{C(x)}{x}$$

// // This quotient is undefined at $x = 0$ (no items produced) and describes cost per unit at each production level.

// // Combined distance from two moving objects involves sums or differences depending on direction. If $d_1(t)$ and $d_2(t)$ give positions at time $t$, the gap between them is $|d_1(t) - d_2(t)|$.

// // Population models might add birth rate function and subtract death rate function to model net growth. Economic models add multiple income streams or subtract expenses from revenue.

// // In each case, the arithmetic of functions translates the arithmetic of the situation. What combines additively in reality combines additively in the model.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj13: {
// //     title: `The Four Operations at a Glance`,
// //     content: `The four arithmetic operations on functions cover the same essential pattern — combine outputs pointwise — but each has its own properties, restrictions, and idiomatic forms. The table below collects all four side by side as a reference card: the pointwise definition, the key algebraic properties, and an example of the combined formula. Use it to check at a glance which operations are commutative, which need an extra domain caution, and what kind of expression to expect from each.`,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// // }


// const sectionsContent = {


//   obj0 : {
//   title: `Key Terms`,
//   content: `
// • [Function](!/functions/definitions#function) — the objects being combined through arithmetic operations
// • [Domain](!/functions/definitions#domain) — the combined domain is the intersection of both component domains, minus denominator zeros for quotients
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — a different operation: chaining functions in sequence rather than combining outputs
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — zeros of components determine zeros of products and sign changes of quotients
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },
 

//   obj1: {
//     title: `Combining Functions with Operations`,
//     content: `Functions combine through arithmetic operations just as numbers do. Given two functions $f$ and $g$, their sum, difference, product, and quotient are new functions defined pointwise — by performing the operation on the outputs at each input.

// The operations act on outputs, not on inputs. To find $(f + g)(3)$, evaluate $f(3)$ and $g(3)$ separately, then add the results. The input $3$ passes through both functions; their outputs combine.

// This pointwise definition means that combining functions produces new functions. If $f(x) = x^2$ and $g(x) = 3x$, then $(f + g)(x) = x^2 + 3x$ is a single function with its own formula, [graph](!/functions/graphs), and [properties](!/functions/properties).

// The four arithmetic operations — addition, subtraction, multiplication, and division — each have their own notation and rules. All share the principle: operate on outputs while the input remains the same.

// These combinations differ from [composition](!/functions/composition), which chains functions together rather than combining their outputs. Arithmetic combines outputs at the same input; composition feeds the output of one function into the input of another.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Sum of Functions`,
//     content: `The sum of two functions $f$ and $g$ is the function $(f + g)$ defined by:

// @academic[formula_callout:Sum of Functions
// $$(f + g)(x) = f(x) + g(x)$$
// /functions/formulas#sum_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// At each input $x$, evaluate both functions and add their outputs.

// If $f(x) = x^2$ and $g(x) = 5x - 3$, then:

// $$(f + g)(x) = x^2 + 5x - 3$$

// To evaluate at a specific point, say $x = 2$:

// $$(f + g)(2) = f(2) + g(2) = 4 + 7 = 11$$

// The same result comes from the combined formula: $4 + 10 - 3 = 11$.

// Addition is commutative: $f + g = g + f$. It is also associative: $(f + g) + h = f + (g + h)$. These properties mirror the arithmetic of numbers.

// Sums of functions appear throughout applications. Total cost is fixed cost plus variable cost. Combined revenue is revenue from product A plus revenue from product B. Net force is the sum of individual forces.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Difference of Functions`,
//     content: `The difference of two functions $f$ and $g$ is the function $(f - g)$ defined by:

// @academic[formula_callout:Difference of Functions
// $$(f - g)(x) = f(x) - g(x)$$
// /functions/formulas#difference_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// At each input $x$, evaluate both functions and subtract the second from the first.

// If $f(x) = 3x + 7$ and $g(x) = x^2$, then:

// $$(f - g)(x) = 3x + 7 - x^2 = -x^2 + 3x + 7$$

// Order matters. The function $f - g$ is not the same as $g - f$. If $(f - g)(x) = -x^2 + 3x + 7$, then $(g - f)(x) = x^2 - 3x - 7$. The outputs are negatives of each other:

// $$(g - f)(x) = -(f - g)(x)$$

// Subtraction is neither commutative nor associative. Care with order and grouping is essential.

// Differences of functions model comparisons. Profit is revenue minus cost. Net change is final value minus initial value. The gap between two quantities is the difference of the functions measuring them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Product of Functions`,
//     content: `The product of two functions $f$ and $g$ is the function $(f \\cdot g)$ or $(fg)$ defined by:

// @academic[formula_callout:Product of Functions
// $$(fg)(x) = f(x) \\cdot g(x)$$
// /functions/formulas#product_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// At each input $x$, evaluate both functions and multiply their outputs.

// If $f(x) = x + 2$ and $g(x) = x - 3$, then:

// $$(fg)(x) = (x + 2)(x - 3) = x^2 - x - 6$$

// The product of two linear functions is a quadratic. The product of two polynomials is a polynomial whose degree is the sum of the degrees.

// Multiplication is commutative: $fg = gf$. It is associative: $(fg)h = f(gh)$. It distributes over addition: $f(g + h) = fg + fh$.

// Products of functions arise in area calculations (length times width), in physics (mass times acceleration), and in probability (independent probabilities multiply). When two quantities combine multiplicatively, their functions multiply.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Quotient of Functions`,
//     content: `The quotient of two functions $f$ and $g$ is the function $(f/g)$ defined by:

// @academic[formula_callout:Quotient of Functions
// $$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$$
// /functions/formulas#quotient_of_functions]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// At each input $x$, evaluate both functions and divide the first output by the second.

// If $f(x) = x^2 - 1$ and $g(x) = x + 1$, then:

// $$\\left(\\frac{f}{g}\\right)(x) = \\frac{x^2 - 1}{x + 1} = \\frac{(x-1)(x+1)}{x+1} = x - 1$$

// provided $x \\neq -1$.

// Division introduces a critical restriction: the denominator cannot be zero. Even if the simplified form appears to have no restriction, the original quotient is undefined where $g(x) = 0$. The function $(f/g)$ has a hole at $x = -1$, not a continuous extension.

// Division is neither commutative nor associative. The quotient $f/g$ differs from $g/f$ unless both equal $1$.

// Quotients of functions model rates and ratios. Average cost is total cost divided by quantity. Speed is distance divided by time. Efficiency is output divided by input.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Notation and Evaluation at a Point`,
//     content: `The notations $(f + g)(x)$ and $f(x) + g(x)$ mean the same thing. The first emphasizes that $f + g$ is itself a function; the second emphasizes the operation on outputs. Both describe the same value.

// Evaluating a combined function at a specific input can proceed two ways.

// Method 1: Evaluate each function separately, then combine.

// For $(f - g)(4)$ where $f(x) = x^2$ and $g(x) = 2x + 1$:

// $$f(4) = 16, \\quad g(4) = 9$$
// $$(f - g)(4) = 16 - 9 = 7$$

// Method 2: Find the combined formula first, then evaluate.

// $$(f - g)(x) = x^2 - 2x - 1$$
// $$(f - g)(4) = 16 - 8 - 1 = 7$$

// Both methods yield the same result. The first is often faster for a single evaluation; the second is necessary when working with the combined function repeatedly.

// When functions are given as tables or [graphs](!/functions/graphs), only Method 1 applies directly — look up each function value and combine.

// The table below sets the two methods side by side and notes when each is most efficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Domain of Combined Functions`,
//     content: `The [domain](!/functions/domain) of a combined function is restricted to inputs that work for both component functions. An input must be in the domain of $f$ and in the domain of $g$ for the combination to be defined.

// For sums, differences, and products:

// @academic[formula_callout:Domain of a Combined Function
// $$\\text{Dom}(f + g) = \\text{Dom}(f - g) = \\text{Dom}(fg) = \\text{Dom}(f) \\cap \\text{Dom}(g)$$
// /functions/formulas#domain_of_a_combined_function]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// The intersection ensures both functions can be evaluated.

// If $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = \\sqrt{4 - x}$ with domain $(-\\infty, 4]$, then:

// $$\\text{Domain of } f + g = [0, \\infty) \\cap (-\\infty, 4] = [0, 4]$$

// Only inputs from $0$ to $4$ lie in both domains.

// Different component functions can shrink the combined domain dramatically. If $f$ is defined for $x > 0$ and $g$ is defined for $x < 0$, their intersection is empty — the combined function has no valid inputs.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Additional Restrictions for Quotient`,
//     content: `The quotient $f/g$ inherits all the restrictions of both $f$ and $g$, plus one more: the denominator $g(x)$ cannot equal zero.

// @academic[formula_callout:Domain of a Quotient
// $$\\text{Dom}\\!\\left(\\frac{f}{g}\\right) = \\bigl(\\text{Dom}(f) \\cap \\text{Dom}(g)\\bigr) \\setminus \\{x : g(x) = 0\\}$$
// /functions/formulas#domain_of_a_quotient]@

// @academic[formulas_link:Browse all functions formulas
// /functions/formulas]@

// Start with the intersection of domains, then remove any points where $g$ equals zero.

// If $f(x) = x + 3$ and $g(x) = x^2 - 4$, both have domain $(-\\infty, \\infty)$. The intersection is all real numbers. But $g(x) = 0$ when $x = 2$ or $x = -2$. So:

// $$\\text{Domain of } \\frac{f}{g} = (-\\infty, -2) \\cup (-2, 2) \\cup (2, \\infty)$$

// Even if the quotient simplifies algebraically to a function with no apparent restriction, the original domain exclusions remain. The quotient $\\dfrac{x^2 - 1}{x - 1} = x + 1$ simplifies, but the domain still excludes $x = 1$. The [graph](!/functions/graphs) has a hole at $(1, 2)$.

// The table below collects the domain rule for each of the four operations, making the quotient's extra restriction visible at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Graphical Interpretation`,
//     content: `Combining functions graphically means combining their heights at each $x$-value.

// For the sum $f + g$, the height of the combined graph at any $x$ equals the sum of the heights of $f$ and $g$ at that $x$. If $f(3) = 2$ and $g(3) = 5$, then $(f + g)(3) = 7$. The point $(3, 7)$ lies on the graph of $f + g$.

// Where both functions are positive, the sum is higher than either. Where one is positive and one is negative, they partially cancel. Where both are negative, the sum is more negative than either.

// For the product $fg$, the height at $x$ is $f(x) \\cdot g(x)$. Where both are positive or both are negative, the product is positive. Where they have opposite signs, the product is negative. Where either equals zero, the product equals zero — the [zeros](!/functions/properties) of $f$ and $g$ are zeros of $fg$.

// Graphing combined functions by hand is labor-intensive — each point requires reading two values and computing. But the concept clarifies what the algebra produces: a new curve whose shape emerges from the interaction of two others.

// The table below sets sum and product behaviors side by side across the possible sign cases of $f$ and $g$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Algebraic Simplification`,
//     content: `Combined functions often simplify to cleaner forms. Simplification makes evaluation easier and reveals structure.

// For sums and differences, combine like terms:

// $$(3x^2 + 2x - 1) + (x^2 - 5x + 4) = 4x^2 - 3x + 3$$

// For products, distribute and combine:

// $$(x + 3)(x - 2) = x^2 + x - 6$$

// For quotients, factor and reduce when possible:

// $$\\frac{x^2 - 9}{x + 3} = \\frac{(x-3)(x+3)}{x+3} = x - 3 \\quad (x \\neq -3)$$

// Simplification must respect domain restrictions. The reduced form $x - 3$ appears defined everywhere, but the original quotient excludes $x = -3$. The simplified function still has a hole at that point.

// Simplified forms make further analysis easier — finding [zeros](!/functions/properties), identifying [end behavior](!/functions/properties), computing additional values. They also reveal when two apparently different expressions define the same function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Building Complex Functions`,
//     content: `Simple functions combine to build complex ones. Understanding the components reveals the structure of the whole.

// The function $h(x) = x^2 + 3x - 5$ can be viewed as the sum of $f(x) = x^2$, $g(x) = 3x$, and $k(x) = -5$. Each component contributes: the parabolic shape from $x^2$, the linear tilt from $3x$, the vertical shift from $-5$.

// The function $h(x) = (x - 2)(x + 5)$ is a product of two linear functions. Its zeros come directly from its factors: $x = 2$ and $x = -5$. Its graph is a parabola opening upward.

// Breaking a function into simpler pieces aids both analysis and construction. To model a situation, identify the contributing factors, express each as a function, and combine appropriately.

// Revenue depends on price and quantity: $R = p \\cdot q$. If price is $p(x) = 50 - 2x$ and quantity is $q(x) = x$, then revenue is $R(x) = (50 - 2x) \\cdot x = 50x - 2x^2$. The combined function inherits meaning from its components.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Applications in Context`,
//     content: `Function arithmetic models real-world combinations of quantities.

// Profit equals revenue minus cost. If $R(x)$ gives revenue from selling $x$ units and $C(x)$ gives the cost of producing them:

// $$P(x) = R(x) - C(x)$$

// Profit is positive when revenue exceeds cost, negative when cost exceeds revenue, and zero at break-even points where $R(x) = C(x)$.

// Average cost is total cost divided by quantity:

// $$\\bar{C}(x) = \\frac{C(x)}{x}$$

// This quotient is undefined at $x = 0$ (no items produced) and describes cost per unit at each production level.

// Combined distance from two moving objects involves sums or differences depending on direction. If $d_1(t)$ and $d_2(t)$ give positions at time $t$, the gap between them is $|d_1(t) - d_2(t)|$.

// Population models might add birth rate function and subtract death rate function to model net growth. Economic models add multiple income streams or subtract expenses from revenue.

// In each case, the arithmetic of functions translates the arithmetic of the situation. What combines additively in reality combines additively in the model.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `The Four Operations at a Glance`,
//     content: `The four arithmetic operations on functions cover the same essential pattern — combine outputs pointwise — but each has its own properties, restrictions, and idiomatic forms. The table below collects all four side by side as a reference card: the pointwise definition, the key algebraic properties, and an example of the combined formula. Use it to check at a glance which operations are commutative, which need an extra domain caution, and what kind of expression to expect from each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }



//  const introContent = {
//   id: "intro",
//   title: "Building Functions from Functions",
//   content: `Functions can be combined through the same operations that combine numbers. Add two functions, and their outputs add. Multiply two functions, and their outputs multiply. The result in each case is a new function — one whose behavior emerges from the interplay of its components.

// These operations extend the toolkit for constructing and analyzing functions. A profit function is revenue minus cost. A density function is mass divided by volume. Combining functions arithmetically is how mathematical models capture relationships that involve multiple contributing factors.`
// }




//   const faqQuestions = {
//     q1: {
//       question: "What is function arithmetic?",
//       answer: "Function arithmetic refers to combining two functions using the four basic operations: addition, subtraction, multiplication, and division. Each operation acts pointwise — given the same input, you evaluate both functions separately and then apply the operation to their outputs to produce a new function."
//     },
//     q2: {
//       question: "How do you find the sum of two functions?",
//       answer: "The sum of two functions f and g is defined as (f + g)(x) = f(x) + g(x). At each input x, evaluate both functions separately and add their outputs. For example, if f(x) = x² and g(x) = 5x - 3, then (f + g)(x) = x² + 5x - 3. Addition of functions is both commutative and associative, mirroring the arithmetic of numbers."
//     },
//     q3: {
//       question: "What is the domain of combined functions?",
//       answer: "The domain of a combined function is the intersection of the domains of both component functions — only inputs that work for both f and g are valid. For sums, differences, and products this is the intersection of the two domains. For quotients, you also remove any inputs where the denominator function equals zero, even if the expression simplifies to a form that appears defined there."
//     },
//     q4: {
//       question: "How does the quotient of functions differ from other function operations?",
//       answer: "The quotient (f/g)(x) = f(x)/g(x) introduces an extra domain restriction: the denominator g(x) cannot equal zero. This restriction remains even if the quotient simplifies algebraically to a form with no apparent issue — the original exclusion creates a hole in the graph at that point. Division is also neither commutative nor associative, unlike addition and multiplication."
//     },
//     q5: {
//       question: "How is function arithmetic different from function composition?",
//       answer: "Function arithmetic combines the outputs of two functions at the same input — for example, (f + g)(x) adds f(x) and g(x) together. Function composition, by contrast, chains functions sequentially: (f ∘ g)(x) feeds the output of g into f as its input. Arithmetic operates on outputs in parallel; composition feeds outputs forward as new inputs."
//     },
//   }

//   const seoData = {
//     title: "Function Arithmetic: Operations on Functions | Learn Math Class",
//     description: "Learn function arithmetic: adding, subtracting, multiplying, and dividing functions. Master combined function domains, sum of functions, quotient of functions, and real-world applications.",
//     keywords: keyWords.join(", "),
//     url: "/functions/arithmetic",
//     name: "Function Arithmetic: Operations on Functions",
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": seoData.name,
//       "description": seoData.description,
//       "keywords": seoData.keywords,
//       "url": `https://www.learnmathclass.com${seoData.url}`,
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString(),
//       "inLanguage": "en-US",
//       "educationalLevel": "High School",
//       "learningResourceType": "Lesson",
//       "teaches": [
//         "Sum of functions using pointwise addition",
//         "Difference of functions and order of subtraction",
//         "Product of functions and multiplicative combinations",
//         "Quotient of functions and domain restrictions",
//         "Domain of combined functions as intersection of component domains",
//         "Graphical interpretation of arithmetic operations on functions",
//       ],
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class",
//         "url": "https://www.learnmathclass.com"
//       },
//       "provider": {
//         "@type": "Organization",
//         "name": "Learn Math Class",
//         "url": "https://www.learnmathclass.com"
//       }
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
//           "item": "https://www.learnmathclass.com/functions/arithmetic"
//         },
//       ]
//     },
//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.values(faqQuestions).map((item) => ({
//         "@type": "Question",
//         "name": item.question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": item.answer
//         }
//       }))
//     }
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj6Table,
//          obj8Table,
//          obj9Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Function Arithmetic: Operations on Functions | Learn Math Class",
//         description: "Learn function arithmetic: adding, subtracting, multiplying, and dividing functions. Master combined function domains, sum of functions, quotient of functions, and real-world applications.",
//         keywords: keyWords.join(", "),
//         url: "/functions/arithmetic",
//          name: "Function Arithmetic: Operations on Functions"
//       },
//        }
//     }
//    }

// export default function ArithmeticPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj6Table,
//   obj8Table,
//   obj9Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Function Arithmetic</h1>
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
import renderFunctionPlot from '@/app/utils/illustrations/functions/graphs/functionPlot'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import ConceptCompare from '@/app/components/infographics/ConceptCompare/ConceptCompare'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to add, subtract, multiply and divide functions. The page covers the notation, evaluating combined functions at a point, the domain of each combination with the extra restriction for quotients, the graphical meaning, simplifying the results and building complex functions from simple ones.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="12" width="20" height="16" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="24" y="23" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">f</text><text x="40" y="23" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle">+</text><rect x="46" y="12" width="20" height="16" rx="2" fill="#FDF0D5" stroke="#FAC775" stroke-width="0.9"/><text x="56" y="23" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">g</text><text x="40" y="46" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">(f + g)(x)</text><text x="40" y="62" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">f &#8722; g,  f &#183; g,  f / g</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Notation and Evaluation at a Point"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Procedure","type":"text"},{"id":"c2","name":"Best when","type":"text"}],"items":[{"id":"r1","name":"Method 1 — evaluate, then combine","values":{"c1":"compute f(a) and g(a) separately, then apply the operation","c2":"one-off evaluations; functions given as tables or [graphs](!/functions/graphs)"}},{"id":"r2","name":"Method 2 — combine, then evaluate","values":{"c1":"build the combined formula (f op g)(x) first, then substitute a","c2":"repeated evaluations or further analysis of the combined function"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Graphical Interpretation"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Sign case","features":[{"id":"c1","name":"Sum f + g","type":"text"},{"id":"c2","name":"Product f · g","type":"text"}],"items":[{"id":"r1","name":"both positive","values":{"c1":"positive — higher than either alone","c2":"positive"}},{"id":"r2","name":"opposite signs","values":{"c1":"partial cancellation","c2":"negative"}},{"id":"r3","name":"both negative","values":{"c1":"negative — more negative than either alone","c2":"positive"}},{"id":"r4","name":"either function = 0","values":{"c1":"takes the value of the other function","c2":"zero — a zero of f or g becomes a zero of fg"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Additional Restrictions for Quotient"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Notation","type":"text"},{"id":"c2","name":"Domain rule","type":"text"}],"items":[{"id":"r1","name":"Sum","values":{"c1":"(f + g)(x)","c2":"dom(f) ∩ dom(g)"}},{"id":"r2","name":"Difference","values":{"c1":"(f − g)(x)","c2":"dom(f) ∩ dom(g)"}},{"id":"r3","name":"Product","values":{"c1":"(f · g)(x) or (fg)(x)","c2":"dom(f) ∩ dom(g)"}},{"id":"r4","name":"Quotient","values":{"c1":"(f ⁄ g)(x)","c2":"dom(f) ∩ dom(g), excluding every x where g(x) = 0"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Functions methods", items: [
      { skill: "Add, subtract, multiply or divide two functions", href: "/functions/methods#function-arithmetic", desc: "Two functions are combined with an operation sign: $(f + g)(x)$, $(f - g)(4)$, $(fg)(x)$, $\\left(\\frac{f}{g}\\right)(x)$.", level: "atomic" },
      { skill: "Compose two functions", href: "/functions/methods/compose-functions", desc: "Feed the inner function into the outer one: substitute the whole formula, simplify, then check the domain.", level: "composite" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/functions/arithmetic')

  const keyWords=[
    'function arithmetic',
    'adding functions',
    'subtracting functions',
    'multiplying functions',
    'dividing functions',
    'function operations',
    'combined functions domain',
    'sum of functions',
    'difference of functions',
    'product of functions',
    'quotient of functions',
    'arithmetic operations on functions',
    'pointwise operations',
    'function combination',
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — comparison: Method 1 vs Method 2 for evaluating combined functions
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Method</th>
      <th style="${tableHeaders.comparison}">Procedure</th>
      <th style="${tableHeaders.comparison}">Best when</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Method 1 — evaluate, then combine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute f(a) and g(a) separately, then apply the operation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one-off evaluations; functions given as tables or <a href="/functions/graphs" style="${linkStyle}">graphs</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Method 2 — combine, then evaluate</td>
      <td style="padding: 12px 15px; color: #34495e;">build the combined formula (f op g)(x) first, then substitute a</td>
      <td style="padding: 12px 15px; color: #34495e;">repeated evaluations or further analysis of the combined function</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: domain rule for each of the four operations
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">Domain rule</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f + g)(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f − g)(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f · g)(x) &nbsp; or &nbsp; (fg)(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dom(f) ∩ dom(g)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; color: #34495e;">(f ⁄ g)(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">dom(f) ∩ dom(g), excluding every x where g(x) = 0</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — comparison: sum vs product behavior across sign cases of f and g
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Sign case</th>
      <th style="${tableHeaders.comparison}">Sum f + g</th>
      <th style="${tableHeaders.comparison}">Product f · g</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">both positive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive — higher than either alone</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">opposite signs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">partial cancellation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">both negative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative — more negative than either alone</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">either function = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">takes the value of the other function</td>
      <td style="padding: 12px 15px; color: #34495e;">zero — a zero of f or g becomes a zero of fg</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary capstone: the four operations side by side
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Pointwise definition</th>
      <th style="${tableHeaders.summary}">Key properties</th>
      <th style="${tableHeaders.summary}">Example with f and g</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f + g)(x) = f(x) + g(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; associative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = x², g = 5x − 3 &nbsp;⇒&nbsp; x² + 5x − 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(f − g)(x) = f(x) − g(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">neither commutative nor associative; (g − f) = −(f − g)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = 3x + 7, g = x² &nbsp;⇒&nbsp; −x² + 3x + 7</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(fg)(x) = f(x) · g(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative; associative; distributes over addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f = x + 2, g = x − 3 &nbsp;⇒&nbsp; x² − x − 6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; color: #34495e;">(f ⁄ g)(x) = f(x) ⁄ g(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">neither commutative nor associative; requires g(x) ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">f = x² − 1, g = x + 1 &nbsp;⇒&nbsp; x − 1 &nbsp;(x ≠ −1)</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS ----------

// const sectionsContent = {


//   obj0 : {
//   title: `Key Terms`,
//   content: `
// • [Function](!/functions/definitions#function) — the objects being combined through arithmetic operations
// • [Domain](!/functions/definitions#domain) — the combined domain is the intersection of both component domains, minus denominator zeros for quotients
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — a different operation: chaining functions in sequence rather than combining outputs
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — zeros of components determine zeros of products and sign changes of quotients
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },
 

//   obj1: {
//     title: `Combining Functions with Operations`,
//     content: `Functions combine through arithmetic operations just as numbers do. Given two functions $f$ and $g$, their sum, difference, product, and quotient are new functions defined pointwise — by performing the operation on the outputs at each input.

// The operations act on outputs, not on inputs. To find $(f + g)(3)$, evaluate $f(3)$ and $g(3)$ separately, then add the results. The input $3$ passes through both functions; their outputs combine.

// This pointwise definition means that combining functions produces new functions. If $f(x) = x^2$ and $g(x) = 3x$, then $(f + g)(x) = x^2 + 3x$ is a single function with its own formula, [graph](!/functions/graphs), and [properties](!/functions/properties).

// The four arithmetic operations — addition, subtraction, multiplication, and division — each have their own notation and rules. All share the principle: operate on outputs while the input remains the same.

// These combinations differ from [composition](!/functions/composition), which chains functions together rather than combining their outputs. Arithmetic combines outputs at the same input; composition feeds the output of one function into the input of another.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Sum of Functions`,
//     content: `The sum of two functions $f$ and $g$ is the function $(f + g)$ defined by:

// $$(f + g)(x) = f(x) + g(x)$$

// At each input $x$, evaluate both functions and add their outputs.

// If $f(x) = x^2$ and $g(x) = 5x - 3$, then:

// $$(f + g)(x) = x^2 + 5x - 3$$

// To evaluate at a specific point, say $x = 2$:

// $$(f + g)(2) = f(2) + g(2) = 4 + 7 = 11$$

// The same result comes from the combined formula: $4 + 10 - 3 = 11$.

// Addition is commutative: $f + g = g + f$. It is also associative: $(f + g) + h = f + (g + h)$. These properties mirror the arithmetic of numbers.

// Sums of functions appear throughout applications. Total cost is fixed cost plus variable cost. Combined revenue is revenue from product A plus revenue from product B. Net force is the sum of individual forces.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Difference of Functions`,
//     content: `The difference of two functions $f$ and $g$ is the function $(f - g)$ defined by:

// $$(f - g)(x) = f(x) - g(x)$$

// At each input $x$, evaluate both functions and subtract the second from the first.

// If $f(x) = 3x + 7$ and $g(x) = x^2$, then:

// $$(f - g)(x) = 3x + 7 - x^2 = -x^2 + 3x + 7$$

// Order matters. The function $f - g$ is not the same as $g - f$. If $(f - g)(x) = -x^2 + 3x + 7$, then $(g - f)(x) = x^2 - 3x - 7$. The outputs are negatives of each other:

// $$(g - f)(x) = -(f - g)(x)$$

// Subtraction is neither commutative nor associative. Care with order and grouping is essential.

// Differences of functions model comparisons. Profit is revenue minus cost. Net change is final value minus initial value. The gap between two quantities is the difference of the functions measuring them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Product of Functions`,
//     content: `The product of two functions $f$ and $g$ is the function $(f \\cdot g)$ or $(fg)$ defined by:

// $$(f \\cdot g)(x) = f(x) \\cdot g(x)$$

// At each input $x$, evaluate both functions and multiply their outputs.

// If $f(x) = x + 2$ and $g(x) = x - 3$, then:

// $$(fg)(x) = (x + 2)(x - 3) = x^2 - x - 6$$

// The product of two linear functions is a quadratic. The product of two polynomials is a polynomial whose degree is the sum of the degrees.

// Multiplication is commutative: $fg = gf$. It is associative: $(fg)h = f(gh)$. It distributes over addition: $f(g + h) = fg + fh$.

// Products of functions arise in area calculations (length times width), in physics (mass times acceleration), and in probability (independent probabilities multiply). When two quantities combine multiplicatively, their functions multiply.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Quotient of Functions`,
//     content: `The quotient of two functions $f$ and $g$ is the function $(f/g)$ defined by:

// $$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$$

// At each input $x$, evaluate both functions and divide the first output by the second.

// If $f(x) = x^2 - 1$ and $g(x) = x + 1$, then:

// $$\\left(\\frac{f}{g}\\right)(x) = \\frac{x^2 - 1}{x + 1} = \\frac{(x-1)(x+1)}{x+1} = x - 1$$

// provided $x \\neq -1$.

// Division introduces a critical restriction: the denominator cannot be zero. Even if the simplified form appears to have no restriction, the original quotient is undefined where $g(x) = 0$. The function $(f/g)$ has a hole at $x = -1$, not a continuous extension.

// Division is neither commutative nor associative. The quotient $f/g$ differs from $g/f$ unless both equal $1$.

// Quotients of functions model rates and ratios. Average cost is total cost divided by quantity. Speed is distance divided by time. Efficiency is output divided by input.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Notation and Evaluation at a Point`,
//     content: `The notations $(f + g)(x)$ and $f(x) + g(x)$ mean the same thing. The first emphasizes that $f + g$ is itself a function; the second emphasizes the operation on outputs. Both describe the same value.

// Evaluating a combined function at a specific input can proceed two ways.

// Method 1: Evaluate each function separately, then combine.

// For $(f - g)(4)$ where $f(x) = x^2$ and $g(x) = 2x + 1$:

// $$f(4) = 16, \\quad g(4) = 9$$
// $$(f - g)(4) = 16 - 9 = 7$$

// Method 2: Find the combined formula first, then evaluate.

// $$(f - g)(x) = x^2 - 2x - 1$$
// $$(f - g)(4) = 16 - 8 - 1 = 7$$

// Both methods yield the same result. The first is often faster for a single evaluation; the second is necessary when working with the combined function repeatedly.

// When functions are given as tables or [graphs](!/functions/graphs), only Method 1 applies directly — look up each function value and combine.

// The table below sets the two methods side by side and notes when each is most efficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Domain of Combined Functions`,
//     content: `The [domain](!/functions/domain) of a combined function is restricted to inputs that work for both component functions. An input must be in the domain of $f$ and in the domain of $g$ for the combination to be defined.

// For sums, differences, and products:

// $$\\text{Domain of } f + g, f - g, f \\cdot g = \\text{Domain of } f \\cap \\text{Domain of } g$$

// The intersection ensures both functions can be evaluated.

// If $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = \\sqrt{4 - x}$ with domain $(-\\infty, 4]$, then:

// $$\\text{Domain of } f + g = [0, \\infty) \\cap (-\\infty, 4] = [0, 4]$$

// Only inputs from $0$ to $4$ lie in both domains.

// Different component functions can shrink the combined domain dramatically. If $f$ is defined for $x > 0$ and $g$ is defined for $x < 0$, their intersection is empty — the combined function has no valid inputs.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Additional Restrictions for Quotient`,
//     content: `The quotient $f/g$ inherits all the restrictions of both $f$ and $g$, plus one more: the denominator $g(x)$ cannot equal zero.

// $$\\text{Domain of } \\frac{f}{g} = (\\text{Domain of } f \\cap \\text{Domain of } g) \\setminus \\{x : g(x) = 0\\}$$

// Start with the intersection of domains, then remove any points where $g$ equals zero.

// If $f(x) = x + 3$ and $g(x) = x^2 - 4$, both have domain $(-\\infty, \\infty)$. The intersection is all real numbers. But $g(x) = 0$ when $x = 2$ or $x = -2$. So:

// $$\\text{Domain of } \\frac{f}{g} = (-\\infty, -2) \\cup (-2, 2) \\cup (2, \\infty)$$

// Even if the quotient simplifies algebraically to a function with no apparent restriction, the original domain exclusions remain. The quotient $\\dfrac{x^2 - 1}{x - 1} = x + 1$ simplifies, but the domain still excludes $x = 1$. The [graph](!/functions/graphs) has a hole at $(1, 2)$.

// The table below collects the domain rule for each of the four operations, making the quotient's extra restriction visible at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Graphical Interpretation`,
//     content: `Combining functions graphically means combining their heights at each $x$-value.

// For the sum $f + g$, the height of the combined graph at any $x$ equals the sum of the heights of $f$ and $g$ at that $x$. If $f(3) = 2$ and $g(3) = 5$, then $(f + g)(3) = 7$. The point $(3, 7)$ lies on the graph of $f + g$.

// Where both functions are positive, the sum is higher than either. Where one is positive and one is negative, they partially cancel. Where both are negative, the sum is more negative than either.

// For the product $fg$, the height at $x$ is $f(x) \\cdot g(x)$. Where both are positive or both are negative, the product is positive. Where they have opposite signs, the product is negative. Where either equals zero, the product equals zero — the [zeros](!/functions/properties) of $f$ and $g$ are zeros of $fg$.

// Graphing combined functions by hand is labor-intensive — each point requires reading two values and computing. But the concept clarifies what the algebra produces: a new curve whose shape emerges from the interaction of two others.

// The table below sets sum and product behaviors side by side across the possible sign cases of $f$ and $g$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Algebraic Simplification`,
//     content: `Combined functions often simplify to cleaner forms. Simplification makes evaluation easier and reveals structure.

// For sums and differences, combine like terms:

// $$(3x^2 + 2x - 1) + (x^2 - 5x + 4) = 4x^2 - 3x + 3$$

// For products, distribute and combine:

// $$(x + 3)(x - 2) = x^2 + x - 6$$

// For quotients, factor and reduce when possible:

// $$\\frac{x^2 - 9}{x + 3} = \\frac{(x-3)(x+3)}{x+3} = x - 3 \\quad (x \\neq -3)$$

// Simplification must respect domain restrictions. The reduced form $x - 3$ appears defined everywhere, but the original quotient excludes $x = -3$. The simplified function still has a hole at that point.

// Simplified forms make further analysis easier — finding [zeros](!/functions/properties), identifying [end behavior](!/functions/properties), computing additional values. They also reveal when two apparently different expressions define the same function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `Building Complex Functions`,
//     content: `Simple functions combine to build complex ones. Understanding the components reveals the structure of the whole.

// The function $h(x) = x^2 + 3x - 5$ can be viewed as the sum of $f(x) = x^2$, $g(x) = 3x$, and $k(x) = -5$. Each component contributes: the parabolic shape from $x^2$, the linear tilt from $3x$, the vertical shift from $-5$.

// The function $h(x) = (x - 2)(x + 5)$ is a product of two linear functions. Its zeros come directly from its factors: $x = 2$ and $x = -5$. Its graph is a parabola opening upward.

// Breaking a function into simpler pieces aids both analysis and construction. To model a situation, identify the contributing factors, express each as a function, and combine appropriately.

// Revenue depends on price and quantity: $R = p \\cdot q$. If price is $p(x) = 50 - 2x$ and quantity is $q(x) = x$, then revenue is $R(x) = (50 - 2x) \\cdot x = 50x - 2x^2$. The combined function inherits meaning from its components.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj12: {
//     title: `Applications in Context`,
//     content: `Function arithmetic models real-world combinations of quantities.

// Profit equals revenue minus cost. If $R(x)$ gives revenue from selling $x$ units and $C(x)$ gives the cost of producing them:

// $$P(x) = R(x) - C(x)$$

// Profit is positive when revenue exceeds cost, negative when cost exceeds revenue, and zero at break-even points where $R(x) = C(x)$.

// Average cost is total cost divided by quantity:

// $$\\bar{C}(x) = \\frac{C(x)}{x}$$

// This quotient is undefined at $x = 0$ (no items produced) and describes cost per unit at each production level.

// Combined distance from two moving objects involves sums or differences depending on direction. If $d_1(t)$ and $d_2(t)$ give positions at time $t$, the gap between them is $|d_1(t) - d_2(t)|$.

// Population models might add birth rate function and subtract death rate function to model net growth. Economic models add multiple income streams or subtract expenses from revenue.

// In each case, the arithmetic of functions translates the arithmetic of the situation. What combines additively in reality combines additively in the model.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj13: {
//     title: `The Four Operations at a Glance`,
//     content: `The four arithmetic operations on functions cover the same essential pattern — combine outputs pointwise — but each has its own properties, restrictions, and idiomatic forms. The table below collects all four side by side as a reference card: the pointwise definition, the key algebraic properties, and an example of the combined formula. Use it to check at a glance which operations are commutative, which need an extra domain caution, and what kind of expression to expect from each.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


// Concept introduction (section 1, "Combining Functions with Operations") —
// template F, two descriptions shown to agree. Running instance: f(x) = x²
// and g(x) = 3x added row by row and as one formula. Old obj1 text is kept in
// sectionsContent.obj1, unused; its five passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSumTable = ciTableOpen(['x', 'f(x) = x²', 'g(x) = 3x', 'f(x) + g(x)', 'x² + 3x']) +
  ciRow(['0', '0', '0', '0', '0']) +
  ciRow(['1', '1', '3', '4', '4'], { shade: true }) +
  ciRow(['2', '4', '6', '10', '10']) +
  ciRow(['3', '9', '9', '18', '18'], { shade: true, last: true, color: '#2563EB', cols: [3, 4] }) +
  '</tbody></table>'

const sectionsContent = {


  obj0 : {
  title: `Key Terms`,
  content: `
• [Function](!/functions/definitions#function) — the objects being combined through arithmetic operations
• [Domain](!/functions/definitions#domain) — the combined domain is the intersection of both component domains, minus denominator zeros for quotients
• [Composition of Functions](!/functions/definitions#composition_of_functions) — a different operation: chaining functions in sequence rather than combining outputs
• [Zero of a Function](!/functions/definitions#zero_of_a_function) — zeros of components determine zeros of products and sign changes of quotients
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},
 

  obj1: {
    title: `Combining Functions with Operations`,
    content: `Functions combine through arithmetic operations just as numbers do. Given two functions $f$ and $g$, their sum, difference, product, and quotient are new functions defined pointwise — by performing the operation on the outputs at each input.

The operations act on outputs, not on inputs. To find $(f + g)(3)$, evaluate $f(3)$ and $g(3)$ separately, then add the results. The input $3$ passes through both functions; their outputs combine.

This pointwise definition means that combining functions produces new functions. If $f(x) = x^2$ and $g(x) = 3x$, then $(f + g)(x) = x^2 + 3x$ is a single function with its own formula, [graph](!/functions/graphs), and [properties](!/functions/properties).

The four arithmetic operations — addition, subtraction, multiplication, and division — each have their own notation and rules. All share the principle: operate on outputs while the input remains the same.

These combinations differ from [composition](!/functions/composition), which chains functions together rather than combining their outputs. Arithmetic combines outputs at the same input; composition feeds the output of one function into the input of another.`,
    before: ``,
    after: ``,
    link: '',
  },

    notation:{
      title:`Function Arithmetic Notation`,
      lead:`Four marks that wrap an operation in parentheses and hand it an input — each one names a new function, built pointwise from the outputs of two others. All are catalogued among the [function symbols](!/math-symbols/functions).`,
      inherited:`$f(x)$, the output of $f$ at the input $x$, comes from [function notation](!/functions/basics#5); the composition ring $\\circ$, which these marks are most often mistaken for, from [composition notation](!/functions/composition#2).`,
      entries:[
        {
          id:'sum-function',
          tex:`$(f + g)(x)$`,
          read:`f plus g, of x`,
          means:`The sum function: at each input, evaluate both functions and add the outputs — $(f + g)(x) = f(x) + g(x)$.`,
          cases:`The two forms are the same value: $(f + g)(x)$ stresses that $f + g$ is itself a function, $f(x) + g(x)$ the operation on outputs. Order and grouping are free: $f + g = g + f$.`,
          alsoWritten:`$f(x) + g(x)$`,
        },
        {
          id:'difference-function',
          tex:`$(f - g)(x)$`,
          read:`f minus g, of x`,
          means:`The difference function: $(f - g)(x) = f(x) - g(x)$, the second output subtracted from the first.`,
          cases:`Order matters: $(g - f)(x) = -(f - g)(x)$, and subtraction is neither commutative nor associative.`,
          confusedWith:`Subtracting only the first term of $g$. With $g(x) = 2x + 1$, the whole of $g$ goes: $x^2 - (2x + 1) = x^2 - 2x - 1$, not $x^2 - 2x + 1$ — as **Notation and Evaluation at a Point** works through.`,
        },
        {
          id:'product-function',
          tex:`$(fg)(x)$`,
          read:`f times g, of x`,
          means:`The product function: $(fg)(x) = f(x) \\cdot g(x)$, the two outputs multiplied at the same input.`,
          cases:`The product of two linear functions is a quadratic: $(x + 2)(x - 3) = x^2 - x - 6$.`,
          alsoWritten:`$(f \\cdot g)(x)$`,
          confusedWith:`Composition. Read as $f(g(x))$, the same pair gives $x - 1$ instead of $x^2 - x - 6$: juxtaposition here multiplies outputs, it does not feed one function into the other.`,
        },
        {
          id:'quotient-function',
          tex:`$\\left(\\dfrac{f}{g}\\right)(x)$`,
          read:`f over g, of x`,
          means:`The quotient function: $\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$, defined only where $g(x) \\neq 0$.`,
          cases:`Its domain is the shared domain minus the zeros of the denominator: $\\left(\\text{Dom}(f) \\cap \\text{Dom}(g)\\right) \\setminus \\{x : g(x) = 0\\}$.`,
          alsoWritten:`$(f/g)(x)$`,
          confusedWith:`The simplified formula. $\\frac{x^2 - 1}{x + 1}$ reduces to $x - 1$, but the quotient keeps a hole at $x = -1$, where $g$ is zero — the restriction outlives the cancellation.`,
        },
      ],
      symbolsHref:`/math-symbols/functions`,
      symbolsLabel:`All function symbols`,
      parentHref:`/functions`,
      parentLabel:`Functions`,
      before:``,
      after:``,
    },

  obj2: {
    title: `Sum of Functions`,
    content: `The sum of two functions $f$ and $g$ is the function $(f + g)$ defined by:

@academic[formula_callout:Sum of Functions
$$(f + g)(x) = f(x) + g(x)$$
/functions/formulas#sum_of_functions]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

At each input $x$, evaluate both functions and add their outputs.

If $f(x) = x^2$ and $g(x) = 5x - 3$, then:

@academic[formula_callout:Sum of Functions
$$(f + g)(x) = x^2 + 5x - 3$$]@

To evaluate at a specific point, say $x = 2$:

@academic[formula_callout:Sum of Functions
$$(f + g)(2) = f(2) + g(2) = 4 + 7 = 11$$]@

The same result comes from the combined formula: $4 + 10 - 3 = 11$.

Addition is commutative: $f + g = g + f$. It is also associative: $(f + g) + h = f + (g + h)$. These properties mirror the arithmetic of numbers.

Sums of functions appear throughout applications. Total cost is fixed cost plus variable cost. Combined revenue is revenue from product A plus revenue from product B. Net force is the sum of individual forces.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Difference of Functions`,
    content: `The difference of two functions $f$ and $g$ is the function $(f - g)$ defined by:

@academic[formula_callout:Difference of Functions
$$(f - g)(x) = f(x) - g(x)$$
/functions/formulas#difference_of_functions]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

At each input $x$, evaluate both functions and subtract the second from the first.

If $f(x) = 3x + 7$ and $g(x) = x^2$, then:

@academic[formula_callout:Difference of Functions
$$(f - g)(x) = 3x + 7 - x^2 = -x^2 + 3x + 7$$]@

Order matters. The function $f - g$ is not the same as $g - f$. If $(f - g)(x) = -x^2 + 3x + 7$, then $(g - f)(x) = x^2 - 3x - 7$. The outputs are negatives of each other:

@academic[formula_callout:Difference of Functions
$$(g - f)(x) = -(f - g)(x)$$]@

`,
  contentAfterRule1: `

Care with order and grouping is essential.

Differences of functions model comparisons. Profit is revenue minus cost. Net change is final value minus initial value. The gap between two quantities is the difference of the functions measuring them.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Product of Functions`,
    content: `The product of two functions $f$ and $g$ is the function $(f \\cdot g)$ or $(fg)$ defined by:

@academic[formula_callout:Product of Functions
$$(fg)(x) = f(x) \\cdot g(x)$$
/functions/formulas#product_of_functions]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

At each input $x$, evaluate both functions and multiply their outputs.

If $f(x) = x + 2$ and $g(x) = x - 3$, then:

@academic[formula_callout:Product of Functions
$$(fg)(x) = (x + 2)(x - 3) = x^2 - x - 6$$]@

The product of two linear functions is a quadratic.

`,
  contentAfterRule3: `

@academic[pitfall,aside:true,width:35%:Composing instead of multiplying
Reading $(fg)(x)$ as $f(g(x))$ gives $(x - 3) + 2 = x - 1$, which at $x = 0$ is $-1$ instead of $(fg)(0) = 2 \\cdot (-3) = -6$. The product multiplies the outputs: $(fg)(x) = x^2 - x - 6$.
[Read more](!#pitfall-composing-instead-of-multiplying)]@

Multiplication is commutative: $fg = gf$. It is associative: $(fg)h = f(gh)$. It distributes over addition: $f(g + h) = fg + fh$.

Products of functions arise in area calculations (length times width), in physics (mass times acceleration), and in probability (independent probabilities multiply). When two quantities combine multiplicatively, their functions multiply.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Quotient of Functions`,
    content: `The quotient of two functions $f$ and $g$ is the function $(f/g)$ defined by:

@academic[formula_callout:Quotient of Functions
$$\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$$
/functions/formulas#quotient_of_functions]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

At each input $x$, evaluate both functions and divide the first output by the second.

If $f(x) = x^2 - 1$ and $g(x) = x + 1$, then:

@academic[formula_callout:Quotient of Functions
$$\\left(\\frac{f}{g}\\right)(x) = \\frac{x^2 - 1}{x + 1} = \\frac{(x-1)(x+1)}{x+1} = x - 1$$]@

provided $x \\neq -1$.

Division introduces a critical restriction: the denominator cannot be zero. Even if the simplified form appears to have no restriction, the original quotient is undefined where $g(x) = 0$. The function $(f/g)$ has a hole at $x = -1$, not a continuous extension.

`,
  contentAfterRule2: `

The quotient $f/g$ differs from $g/f$ except at inputs where $f(x) = \\pm g(x)$, where both quotients equal $1$ or both equal $-1$.


The tangent function is itself a quotient of two functions: $\\tan x = \\dfrac{\\sin x}{\\cos x}$. Sine and cosine are both defined for every real number, so the only inputs removed from its domain are the zeros of the cosine, the odd multiples of $\\dfrac{\\pi}{2}$. At every other input, the value of the tangent is read off from the two outputs at that same input.

Quotients of functions model rates and ratios. Average cost is total cost divided by quantity. Speed is distance divided by time. Efficiency is output divided by input.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Notation and Evaluation at a Point`,
    content: `The notations $(f + g)(x)$ and $f(x) + g(x)$ mean the same thing. The first emphasizes that $f + g$ is itself a function; the second emphasizes the operation on outputs. Both describe the same value.

Evaluating a combined function at a specific input can proceed two ways.

Method 1: Evaluate each function separately, then combine.

For $(f - g)(4)$ where $f(x) = x^2$ and $g(x) = 2x + 1$:

@academic[formula_callout:Notation and Evaluation at a Point
$$f(4) = 16, \\quad g(4) = 9$$]@
@academic[formula_callout:Notation and Evaluation at a Point
$$(f - g)(4) = 16 - 9 = 7$$]@

Method 2: Find the combined formula first, then evaluate.

@academic[formula_callout:Notation and Evaluation at a Point
$$(f - g)(x) = x^2 - 2x - 1$$]@
@academic[formula_callout:Notation and Evaluation at a Point
$$(f - g)(4) = 16 - 8 - 1 = 7$$]@

@academic[pitfall,aside:true,width:35%:Subtracting only the first term
Writing $(f - g)(x) = x^2 - 2x + 1$ subtracts only the $2x$ of $g(x) = 2x + 1$ and gives $(f - g)(4) = 9$. The whole of $g$ is subtracted: $x^2 - (2x + 1) = x^2 - 2x - 1$, so $(f - g)(4) = 7$.
[Read more](!#pitfall-subtracting-only-the-first-term)]@

Both methods yield the same result. The first is often faster for a single evaluation; the second is necessary when working with the combined function repeatedly.

When functions are given as tables or [graphs](!/functions/graphs), only Method 1 applies directly — look up each function value and combine.

The table below sets the two methods side by side and notes when each is most efficient.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Domain of Combined Functions`,
    content: `The [domain](!/functions/domain) of a combined function is restricted to inputs that work for both component functions. An input must be in the domain of $f$ and in the domain of $g$ for the combination to be defined.

For sums, differences, and products:

@academic[formula_callout:Domain of a Combined Function
$$\\text{Dom}(f + g) = \\text{Dom}(f - g) = \\text{Dom}(fg) = \\text{Dom}(f) \\cap \\text{Dom}(g)$$
/functions/formulas#domain_of_a_combined_function]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

The intersection ensures both functions can be evaluated.

If $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$ and $g(x) = \\sqrt{4 - x}$ with domain $(-\\infty, 4]$, then:

@academic[formula_callout:Domain of Combined Functions
$$\\text{Domain of } f + g = [0, \\infty) \\cap (-\\infty, 4] = [0, 4]$$]@

@academic[pitfall,aside:true,width:35%:Taking the union of the domains
Joining $[0, \\infty)$ and $(-\\infty, 4]$ by union admits every real number, including $x = 5$, where $g(5) = \\sqrt{-1}$ is not defined. The sum needs both $f(x)$ and $g(x)$, so the domains are intersected, not joined.
[Read more](!#pitfall-taking-the-union-of-the-domains)]@

Only inputs from $0$ to $4$ lie in both domains.

Different component functions can shrink the combined domain dramatically. If $f$ is defined for $x > 0$ and $g$ is defined for $x < 0$, their intersection is empty — the combined function has no valid inputs.

The same rule extends to any number of functions: a sum of three functions is defined only where all three are. Intervals are the convenient way to record the result, and a number-line sketch of each domain makes the overlap easy to read.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Additional Restrictions for Quotient`,
    content: `The quotient $f/g$ inherits all the restrictions of both $f$ and $g$, plus one more: the denominator $g(x)$ cannot equal zero.

@academic[formula_callout:Domain of a Quotient
$$\\text{Dom}\\!\\left(\\frac{f}{g}\\right) = \\bigl(\\text{Dom}(f) \\cap \\text{Dom}(g)\\bigr) \\setminus \\{x : g(x) = 0\\}$$
/functions/formulas#domain_of_a_quotient]@

@academic[formulas_link:Browse all functions formulas
/functions/formulas]@

Start with the intersection of domains, then remove any points where $g$ equals zero.

If $f(x) = x + 3$ and $g(x) = x^2 - 4$, both have domain $(-\\infty, \\infty)$. The intersection is all real numbers. But $g(x) = 0$ when $x = 2$ or $x = -2$. So:

@academic[formula_callout:Additional Restrictions for Quotient
$$\\text{Domain of } \\frac{f}{g} = (-\\infty, -2) \\cup (-2, 2) \\cup (2, \\infty)$$]@

@academic[pitfall,aside:true,width:35%:Excluding the zeros of the numerator
Removing $x = -3$ as well, because $f(-3) = 0$, throws away a valid input: $\\frac{f(-3)}{g(-3)} = \\frac{0}{5} = 0$. Only the zeros of the denominator leave the domain, here $x = 2$ and $x = -2$.
[Read more](!#pitfall-excluding-the-zeros-of-the-numerator)]@

The three intervals cover every real number except the two zeros of the denominator. At those two inputs the numerator is not zero, since $f(2) = 5$ and $f(-2) = 1$, so the graph of $f/g$ has vertical asymptotes at $x = 2$ and $x = -2$ rather than holes. At every other input both outputs exist and the denominator is nonzero, so the quotient has a value there.

@academic[fact,id:quotient-keeps-domain-exclusions:Simplifying a quotient keeps its exclusions
After cancelling, $\\frac{x^2 - 1}{x - 1}$ and $x + 1$ look like the same function. They agree at every input except $x = 1$, where the quotient is not defined: its domain was fixed before the simplification. The graph of the quotient is the line $y = x + 1$ with a hole at $(1, 2)$.
---
builton: Domain | /functions/definitions#domain
summary: Cancelling a factor does not bring back the excluded inputs.
===
The quotient $\\dfrac{x^2 - 1}{x - 1} = x + 1$ simplifies, but the domain still excludes $x = 1$. The [graph](!/functions/graphs) has a hole at $(1, 2)$.]@

The table below collects the domain rule for each of the four operations, making the quotient's extra restriction visible at a glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Graphical Interpretation`,
    content: `Combining functions graphically means combining their heights at each $x$-value.

For the sum $f + g$, the height of the combined graph at any $x$ equals the sum of the heights of $f$ and $g$ at that $x$. If $f(3) = 2$ and $g(3) = 5$, then $(f + g)(3) = 7$. The point $(3, 7)$ lies on the graph of $f + g$.

Where both functions are positive, the sum is higher than either. Where one is positive and one is negative, they partially cancel. Where both are negative, the sum is more negative than either.


For the product $fg$, the height at $x$ is $f(x) \\cdot g(x)$. Where both are positive or both are negative, the product is positive. Where they have opposite signs, the product is negative. Where either equals zero, the product equals zero — the [zeros](!/functions/properties) of $f$ and $g$ are zeros of $fg$.

Graphing combined functions by hand is labor-intensive — each point requires reading two values and computing. But the concept clarifies what the algebra produces: a new curve whose shape emerges from the interaction of two others.

The table below sets sum and product behaviors side by side across the possible sign cases of $f$ and $g$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Algebraic Simplification`,
    content: `Combined functions often simplify to cleaner forms. Simplification makes evaluation easier and reveals structure.

For sums and differences, combine like terms:

@academic[formula_callout:Algebraic Simplification
$$(3x^2 + 2x - 1) + (x^2 - 5x + 4) = 4x^2 - 3x + 3$$]@

For products, distribute and combine:

@academic[formula_callout:Algebraic Simplification
$$(x + 3)(x - 2) = x^2 + x - 6$$]@

For quotients, factor and reduce when possible:

@academic[formula_callout:Algebraic Simplification
$$\\frac{x^2 - 9}{x + 3} = \\frac{(x-3)(x+3)}{x+3} = x - 3 \\quad (x \\neq -3)$$]@

Simplification must respect domain restrictions. The reduced form $x - 3$ appears defined everywhere, but the original quotient excludes $x = -3$. The simplified function still has a hole at that point.

Simplified forms make further analysis easier — finding [zeros](!/functions/properties), identifying [end behavior](!/functions/properties), computing additional values. They also reveal when two apparently different expressions define the same function.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Building Complex Functions`,
    content: `Simple functions combine to build complex ones. Understanding the components reveals the structure of the whole.

The function $h(x) = x^2 + 3x - 5$ can be viewed as the sum of $f(x) = x^2$, $g(x) = 3x$, and $k(x) = -5$. Each component contributes: the parabolic shape from $x^2$, the linear tilt from $3x$, the vertical shift from $-5$.

The function $h(x) = (x - 2)(x + 5)$ is a product of two linear functions. Its zeros come directly from its factors: $x = 2$ and $x = -5$. Its graph is a parabola opening upward.

Breaking a function into simpler pieces aids both analysis and construction. To model a situation, identify the contributing factors, express each as a function, and combine appropriately.

Revenue depends on price and quantity: $R = p \\cdot q$. If price is $p(x) = 50 - 2x$ and quantity is $q(x) = x$, then revenue is $R(x) = (50 - 2x) \\cdot x = 50x - 2x^2$. The combined function inherits meaning from its components.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Applications in Context`,
    content: `Function arithmetic models real-world combinations of quantities.

Profit equals revenue minus cost. If $R(x)$ gives revenue from selling $x$ units and $C(x)$ gives the cost of producing them:

@academic[formula_callout:Applications in Context
$$P(x) = R(x) - C(x)$$]@

Profit is positive when revenue exceeds cost, negative when cost exceeds revenue, and zero at break-even points where $R(x) = C(x)$.

Average cost is total cost divided by quantity:

@academic[formula_callout:Applications in Context
$$\\bar{C}(x) = \\frac{C(x)}{x}$$]@

This quotient is undefined at $x = 0$ (no items produced) and describes cost per unit at each production level.

Combined distance from two moving objects involves sums or differences depending on direction. If $d_1(t)$ and $d_2(t)$ give positions at time $t$, the gap between them is $|d_1(t) - d_2(t)|$.

Population models might add birth rate function and subtract death rate function to model net growth. Economic models add multiple income streams or subtract expenses from revenue.

In each case, the arithmetic of functions translates the arithmetic of the situation. What combines additively in reality combines additively in the model.`,
    before: ``,
    after: ``,
    link: '',
  },

  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when functions are combined. Four are marked where they happen in the sections above; losing the excluded point after simplifying is the one that **Quotient of Functions** and **Algebraic Simplification** already point out. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip loses part of what combining two functions means. $(fg)(x)$ multiplies the outputs and does not compose; a quotient keeps the zeros of its original denominator out of the domain, even after cancelling, and only those; a difference subtracts all of $g$; and a sum is defined only where both functions are, on the intersection of their domains. Evaluating at one input by both methods, or substituting a doubtful input, catches each slip.`,
    link: '',
  },

  obj13: {
    title: `The Four Operations at a Glance`,
    content: `This summary sets the four arithmetic operations on functions side by side, one card each: sum, difference, product and quotient. Every card gives the pointwise definition, an example that combines two specific functions into one formula, and a line naming the key algebraic properties, with a link to the section that explains the operation.

The sum and the product behave like the same operations on numbers: both are commutative and associative, and the product distributes over addition. The difference and the quotient are neither, and swapping the order of a difference only flips its sign. The quotient alone carries a badge, because the function in the denominator must not be zero.`,
    formulaSheetAfter: `Every operation works the same way: evaluate both functions at the same input, then combine the two outputs. Order matters for the difference and the quotient, and for the quotient the zeros of the denominator stay excluded even when the simplified formula hides them.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Function Arithmetic FAQ`,
  },
}



 const introContent = {
  id: "intro",
  title: "Building Functions from Functions",
  content: `Functions can be combined through the same operations that combine numbers. Add two functions, and their outputs add. Multiply two functions, and their outputs multiply. The result in each case is a new function — one whose behavior emerges from the interplay of its components.

These operations extend the toolkit for constructing and analyzing functions. A profit function is revenue minus cost. A density function is mass divided by volume. Combining functions arithmetically is how mathematical models capture relationships that involve multiple contributing factors.`
}




// FAQ pass 2026-10-31: kept composing-vs-combining and simplifying. Cut the
// domain-of-a-sum and quotient-restriction questions (they restate the h2s
// "Domain of Combined Functions" and "Additional Restrictions for Quotient").
// Added the increasing product (fact box under Graphical Interpretation), the
// empty combined domain (one sentence under Domain of Combined Functions),
// tables and graphs (one sentence under Notation and Evaluation at a Point)
// and where a quotient is zero (pitfall box under the quotient restriction).
const faqQuestions = {
  obj1: {
    question: "How is combining functions different from composing them?",
    answer: "Arithmetic evaluates both functions at the same input and then combines the two outputs. Composition feeds the output of one into the other as its input. Adding two functions gives one value plus another value; composing them applies one rule after the other, which is an entirely different operation.",
    sectionId: "1"
  },
  obj2: {
    question: "Does simplifying a combined function change its domain?",
    answer: "The formula may simplify but the domain does not follow. If a factor cancels, the input it excluded is still excluded, because the original expression was undefined there. The domain must be determined from the unsimplified form, otherwise the simplification silently adds points that were never in the function.",
    sectionId: "10"
  },
  obj3: {
    question: "Is the product of two increasing functions always increasing?",
    answer: "No. Both $f(x) = x$ and $g(x) = x$ rise across all of $\\mathbb{R}$, yet their product $x^2$ falls on $(-\\infty, 0)$: there both heights are negative and shrink toward $0$, so their positive product shrinks too. Sums behave better, since adding two increasing functions always gives an increasing function, and a product of two increasing functions does increase on any interval where both stay positive.",
    sectionId: "9"
  },
  obj4: {
    question: "Can the domain of a combined function be empty?",
    answer: "Yes. The combined domain is the intersection of the two domains, and two domains need not overlap. If $f$ is defined only for $x > 0$ and $g$ only for $x < 0$, as with $\\ln x$ and $\\ln(-x)$, no input works in both, so $f + g$, $f - g$, $fg$ and $f/g$ are defined nowhere. The formula still looks reasonable on paper; it simply has no input to act on.",
    sectionId: "7"
  },
  obj5: {
    question: "How do you combine functions given as tables or graphs?",
    answer: "Point by point: evaluate each function first, then combine, because there is no formula to combine. Look up $f(a)$ and $g(a)$ at the same input and add, subtract, multiply or divide the two values. On a graph, read the two heights above $x = a$; that is how $f(3) = 2$ and $g(3) = 5$ put the point $(3, 7)$ on $f + g$. The result exists only at inputs where both values are known.",
    sectionId: "6"
  },
  obj6: {
    question: "Where is a quotient of two functions equal to zero?",
    answer: "Where the numerator is zero and the denominator is not. For $f(x) = x + 3$ over $g(x) = x^2 - 4$, the input $x = -3$ gives $\\frac{0}{5} = 0$, so it is a zero of $f/g$ and stays in the domain; only $x = 2$ and $x = -2$, the zeros of the denominator, are removed. Where both are zero, as at $x = -1$ in $\\frac{x^2 - 1}{x + 1}$, the quotient has no value at all.",
    sectionId: "8"
  }
}

  const seoData = {
    title: "Function Arithmetic: Operations on Functions | Learn Math Class",
    description: "Learn function arithmetic: adding, subtracting, multiplying, and dividing functions. Master combined function domains, sum of functions, quotient of functions, and real-world applications.",
    keywords: keyWords.join(", "),
    url: "/functions/arithmetic",
    name: "Function Arithmetic: Operations on Functions",
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": seoData.name,
      "description": seoData.description,
      "keywords": seoData.keywords,
      "url": `https://www.learnmathclass.com${seoData.url}`,
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "educationalLevel": "High School",
      "learningResourceType": "Lesson",
      "teaches": [
        "Sum of functions using pointwise addition",
        "Difference of functions and order of subtraction",
        "Product of functions and multiplicative combinations",
        "Quotient of functions and domain restrictions",
        "Domain of combined functions as intersection of component domains",
        "Graphical interpretation of arithmetic operations on functions",
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class",
        "url": "https://www.learnmathclass.com"
      },
      "provider": {
        "@type": "Organization",
        "name": "Learn Math Class",
        "url": "https://www.learnmathclass.com"
      }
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
          "item": "https://www.learnmathclass.com/functions/arithmetic"
        },
      ]
    },
  }

  const fpSum = {
    kind: 'sum', svgTitle: 'f + g at x = 2: 4 + 7 = 11', f: (x) => x * x, g: (x) => 5 * x - 3, x0: 2, xRange: [-1.2, 3], yRange: [-4, 15], yStep: 2,
    fLabel: { text: 'f(x) = x²', x: -1.05 }, gLabel: { text: 'g(x) = 5x − 3', x: 0.25 }, sumLabel: { text: 'f + g', x: 2.75, y: 13.8 },
    caption: 'At each x, stack the two outputs: 4 + 7 = 11',
  };
  const fpProduct = {
    kind: 'product', svgTitle: 'fg is zero where f or g is zero', f: (x) => x + 2, g: (x) => x - 3, xRange: [-3.5, 4.5], yRange: [-7, 7], yStep: 2,
    zeros: [{ x: -2, label: 'x = −2: f = 0', left: true, dy: 52 }, { x: 3, label: 'x = 3: g = 0', factor: 'g' }],
    fLabel: { text: 'f(x) = x + 2', x: 3.4 }, gLabel: { text: 'g(x) = x − 3', x: -3.3 }, productLabel: { text: 'fg = x² − x − 6', x: 0.5, y: -6.25 },
    caption: 'The product is zero exactly where one factor is zero',
  };
  const fpQuotient = {
    kind: 'quotient', svgTitle: '(x^2 - 1)/(x + 1) is x - 1 with a hole at x = -1', q: (x) => x - 1, xRange: [-3.5, 3.5], yRange: [-4.5, 3.5], yStep: 1,
    hole: { x: -1, label: 'hole at (−1, −2)' }, note: 'g(−1) = 0: not in the domain', curveLabel: { text: '(x² − 1)/(x + 1)', x: 2.9 },
    caption: 'Same line as x − 1, except at x = −1, where the quotient is undefined',
  };
  const fpDomain = {
    kind: 'domain', svgTitle: 'Dom(f + g) is the overlap [0, 4]', range: [-2, 7],
    rows: [
      { label: 'Dom f, f(x) = √x', from: 0, to: null, color: 'f', tag: { text: '[0, ∞)', x: 5.5 } },
      { label: 'Dom g, g(x) = √(4 − x)', from: null, to: 4, color: 'g', tag: { text: '(−∞, 4]', x: 2.5 } },
      { label: 'Dom (f + g)', from: 0, to: 4, color: 'r', tag: { text: '[0, 4]', x: 2 } },
    ],
    caption: 'Only inputs in both domains survive: the overlap [0, 4]',
  };

  const conceptIntroFigures = {
    sumTable: ciSumTable,
  };

  const demoUnits = {
    sumStack: demoUnitFrame({
      svg: renderFunctionPlot(fpSum),
      caption: 'Adding outputs, one input at a time',
      text: 'f(x) = x&#178; and g(x) = 5x &#8722; 3 from the text, with their sum. At x = 2 the bar for f(2) = 4 rises from the axis and the bar for g(2) = 7 sits on top of it; together they reach 11, exactly where the f + g curve passes. Every point of f + g is built the same way: same input, outputs added.',
    }),
    productZeros: demoUnitFrame({
      svg: renderFunctionPlot(fpProduct),
      caption: 'Where a product vanishes',
      text: 'f(x) = x + 2 and g(x) = x &#8722; 3 multiply to (fg)(x) = x&#178; &#8722; x &#8722; 6. Two lines make a parabola, and its zeros are inherited: fg = 0 at x = &#8722;2, where f is zero, and at x = 3, where g is zero. Between them one factor is positive and the other negative, so the product dips below the axis.',
    }),
    quotientHole: demoUnitFrame({
      svg: renderFunctionPlot(fpQuotient),
      caption: 'A hole where the divisor is zero',
      text: '(x&#178; &#8722; 1)/(x + 1) simplifies to x &#8722; 1, and the graph is that line &#8212; with one point missing. At x = &#8722;1 the divisor g(x) = x + 1 is zero, so the quotient has no value there, even though the simplified formula would give &#8722;2. The open circle marks the input the simplification hides.',
    }),
    domainOverlap: demoUnitFrame({
      svg: renderFunctionPlot(fpDomain),
      caption: 'The overlap of two domains',
      text: '&#8730;x needs x &#8805; 0 and &#8730;(4 &#8722; x) needs x &#8804; 4. A sum, difference or product needs both functions defined at the same input, so its domain is where the two lines overlap: [0, 4]. Outside it, at least one part has no value.',
    }),
  };

  const functionArithTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Combining two functions',
    preface: 'Functions are added, subtracted, multiplied and divided value by value. Each operation keeps or loses a familiar property.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Watch the order and the zeros',
    conclusion: 'Difference and quotient depend on the order of $f$ and $g$, and the quotient is undefined wherever $g(x) = 0$.',
    root: { name: 'Function arithmetic', sub: '4 operations' },
    children: [
      { id: 'sum', name: 'Sum', symbol: '$(f + g)(x)$', items: [ { label: 'Order', text: 'commutative' } ] },
      { id: 'diff', name: 'Difference', symbol: '$(f - g)(x)$', items: [ { label: 'Order', text: 'not commutative: $g - f = -(f - g)$' } ] },
      { id: 'prod', name: 'Product', symbol: '$(fg)(x)$', items: [ { label: 'Order', text: 'commutative; distributes over the sum' } ] },
      { id: 'quot', name: 'Quotient', symbol: '$(f/g)(x)$', items: [ { label: 'Order', text: 'not commutative' } ], flag: true, warn: 'needs $g(x) \\neq 0$' },
    ],
  };

  // BeforeAfter (obj10): the section's quotient, factored and reduced, with the excluded point kept
  const quotientReduceSteps = {
    header: {
      kicker: 'Algebraic simplification',
      title: 'Factor and reduce, keep the restriction',
      lede: 'Simplification makes evaluation easier and reveals structure, but it must respect the domain.',
    },
    steps: [
      { id: 'quotient', label: 'Quotient', stamp: 'Before', expr: '$\\dfrac{x^2 - 9}{x + 3}$',
        move: { label: 'Factor the numerator', note: 'x² − 9 = (x − 3)(x + 3)' } },
      { id: 'factored', label: 'Factored', expr: '$\\dfrac{(x - 3)(x + 3)}{x + 3}$',
        move: { label: 'Reduce', note: 'cancel the common factor x + 3, and record x ≠ −3' } },
      { id: 'reduced', label: 'Simplified form', stamp: 'After', expr: '$x - 3 \\quad (x \\neq -3)$',
        detailsLabel: 'The hole',
        detailsTitle: '',
        details: 'The reduced form $x - 3$ appears defined everywhere, but the original quotient excludes $x = -3$. The simplified function still has a hole at that point.' },
    ],
  };
  // ConceptCompare data (arithmetic-vs-composition); every fact is from the section text
  const arithmeticVsComposition = {
    header: { kicker: 'Function arithmetic', title: 'Combining outputs vs chaining functions', lede: 'Arithmetic combines outputs at the same input; composition feeds one output into the next function.' },
    concepts: [
      { id: 'arith', name: 'Arithmetic combination',
        values: {
          rule: '$(f + g)(x) = f(x) + g(x)$, and likewise for $-$, $\\times$, $\\div$',
          acts: 'On the outputs: the input $x$ passes through both functions, then the outputs combine',
          ex: '$f(x) = x^2$, $g(x) = 3x$: $(f + g)(3) = 9 + 9 = 18$',
          result: 'A single new function with its own formula, $(f + g)(x) = x^2 + 3x$',
        } },
      { id: 'comp', name: 'Composition',
        values: {
          rule: '$(f \\circ g)(x) = f(g(x))$',
          acts: 'Chains the functions: the output of $g$ becomes the input of $f$',
          ex: '$f(g(3)) = f(9) = 81$',
          result: 'A new function built by chaining, covered on the [composition](!/functions/composition) page',
        } },
    ],
    aspects: [
      { id: 'rule', label: 'Rule', key: true },
      { id: 'acts', label: 'Acts on' },
      { id: 'ex', label: 'Example' },
      { id: 'result', label: 'Result' },
    ],
    verdict: {
      label: 'Not the same',
      text: 'Combining outputs is not the same as chaining functions.',
      more: 'All four arithmetic operations follow one rule, operate on the outputs and keep the input; composition changes the input of the outer function.',
    },
  };


  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'composing-instead-of-multiplying', name: `Composing instead of multiplying`, errorAt: 1,
        what: `The product $(fg)(x)$ is read as $f(g(x))$: the output of $g$ is fed into $f$ instead of being multiplied by the output of $f$. Both operations use the same two letters, but they build different functions.`,
        wrong: [`For $f(x) = x + 2$ and $g(x) = x - 3$,`, `$(fg)(x) = f(x - 3) = (x - 3) + 2 = x - 1$.`],
        right: [`For $f(x) = x + 2$ and $g(x) = x - 3$,`, `$(fg)(x) = f(x) \\cdot g(x) = (x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$.`],
        why: `The product $fg$ is written with no symbol between the letters, and some texts also write a [composition](!/functions/composition) without its ring, so the string $fg(x)$ is read as one function inside the other.`,
        check: `Evaluate both functions at one input and multiply. At $x = 0$, $f(0) = 2$ and $g(0) = -3$, so $(fg)(0) = -6$; the right formula gives $-6$, the wrong one gives $-1$.` },
      { id: 'losing-the-excluded-point-after-simplifying', name: `Losing the excluded point after simplifying`, errorAt: 0,
        what: `A quotient is simplified by cancelling a common factor, and the domain is then read from the simplified formula, which no longer shows the zero of the original denominator.`,
        wrong: [`$\\dfrac{x^2 - 9}{x + 3} = x - 3$, so the domain is taken to be all real numbers and the value at $x = -3$ to be $-3 - 3 = -6$.`],
        right: [`The original denominator $x + 3$ is $0$ at $x = -3$, and substituting gives $\\dfrac{(-3)^2 - 9}{-3 + 3} = \\dfrac{0}{0}$, which has no value. The domain is $x \\neq -3$, and the graph is the line $y = x - 3$ with a hole at $(-3, -6)$.`],
        why: `After cancelling, the factor that caused the restriction is gone from the page, and the shorter formula looks complete.`,
        check: `Before simplifying, list every zero of the original denominator, and keep that list next to the simplified formula.` },
      { id: 'subtracting-only-the-first-term', name: `Subtracting only the first term`, errorAt: 0,
        what: `When $(f - g)(x)$ is formed, the minus sign reaches only the first term of $g(x)$, because the brackets around $g(x)$ are left out.`,
        wrong: [`For $f(x) = x^2$ and $g(x) = 2x + 1$, $(f - g)(x) = x^2 - 2x + 1$, so $(f - g)(4) = 16 - 8 + 1 = 9$.`],
        right: [`$(f - g)(x) = x^2 - (2x + 1) = x^2 - 2x - 1$, so $(f - g)(4) = 16 - 8 - 1 = 7$, the same as $f(4) - g(4) = 16 - 9$.`],
        why: `When $g$ has a single term, as $g(x) = x^2$ in **Difference of Functions**, no brackets are needed, and the habit carries over to a $g$ with several terms.`,
        check: `Evaluate at one point by both methods of **Notation and Evaluation at a Point**; the results must agree. Here $f(4) - g(4) = 16 - 9 = 7$ exposes the $9$.` },
      { id: 'taking-the-union-of-the-domains', name: `Taking the union of the domains`, errorAt: 0,
        what: `The domains of $f$ and $g$ are combined by union, as if an input only had to work in one of the two functions.`,
        wrong: [`$f(x) = \\sqrt{x}$ has domain $[0, \\infty)$ and $g(x) = \\sqrt{4 - x}$ has domain $(-\\infty, 4]$; their union is all real numbers, which is given as the domain of $f + g$.`],
        right: [`$(f + g)(x) = \\sqrt{x} + \\sqrt{4 - x}$ needs both square roots, so $x \\geq 0$ and $x \\leq 4$. The domain is $[0, \\infty) \\cap (-\\infty, 4] = [0, 4]$.`],
        why: `"the domain of $f$ and the domain of $g$" sounds like putting the two sets together.`,
        check: `Test an input that lies in one domain but not the other. At $x = 5$ the term $\\sqrt{4 - 5} = \\sqrt{-1}$ is not a real number, and at $x = -1$ the term $\\sqrt{-1}$ appears in $f$, so neither input belongs to the domain.` },
      { id: 'excluding-the-zeros-of-the-numerator', name: `Excluding the zeros of the numerator`, errorAt: 1,
        what: `In the domain of $f/g$, the inputs where $f(x) = 0$ are removed together with those where $g(x) = 0$, as if a zero anywhere in the fraction made it undefined.`,
        wrong: [`For $f(x) = x + 3$ and $g(x) = x^2 - 4$,`, `The inputs $x = -3$, $x = -2$ and $x = 2$ are all excluded.`],
        right: [`For $f(x) = x + 3$ and $g(x) = x^2 - 4$,`, `Only the denominator matters. Since $g(-3) = 9 - 4 = 5$, the quotient at $x = -3$ is $\\dfrac{0}{5} = 0$, a value. The domain excludes only $x = 2$ and $x = -2$: $(-\\infty, -2) \\cup (-2, 2) \\cup (2, \\infty)$.`],
        why: `The rule against division by zero is remembered as a rule against zero in a fraction, without noting which part of the fraction it is about.`,
        check: `Substitute the doubtful input. If the denominator is not zero, the quotient has a value; here $x = -3$ is a zero of $f/g$, not a gap in its domain.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Sum', formula: '$(f + g)(x) = f(x) + g(x)$', example: '$f = x^2,\\; g = 5x - 3 \\;\\Rightarrow\\; x^2 + 5x - 3$',
        text: 'Add the two outputs at each input. The sum is commutative and associative, as [the sum of functions](!#2) shows.' },
      { name: 'Difference', formula: '$(f - g)(x) = f(x) - g(x)$', example: '$f = 3x + 7,\\; g = x^2 \\;\\Rightarrow\\; -x^2 + 3x + 7$',
        text: 'Subtract the second output from the first. It is neither commutative nor associative, and $(g - f)(x) = -(f - g)(x)$, from [the difference of functions](!#3).' },
      { name: 'Product', formula: '$(fg)(x) = f(x) \\cdot g(x)$', example: '$f = x + 2,\\; g = x - 3 \\;\\Rightarrow\\; x^2 - x - 6$',
        text: 'Multiply the two outputs. The product is commutative and associative and distributes over addition, as [the product of functions](!#4) shows.' },
      { name: 'Quotient', formula: '$\\displaystyle \\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}$', example: '$f = x^2 - 1,\\; g = x + 1 \\;\\Rightarrow\\; x - 1 \\;\\; (x \\neq -1)$', restriction: 'requires $g(x) \\neq 0$',
        text: 'Divide the first output by the second. It is neither commutative nor associative, as [the quotient of functions](!#5) explains.' },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    differenceOfFunctions: sceneSteps({"expressions":[{"text":"y = 3x + 7","color":"#2563EB","width":2.5},{"text":"y = x^2","color":"#06357A","width":2.5},{"text":"y = -x^2 + 3x + 7","color":"#B45309","width":2.5},{"text":"y = x^2 - 3x - 7","color":"#94a3b8","width":1.75,"dashed":true}],"view":{"cx":1.5,"cy":3,"ux":0.025,"uy":0.09}}, [{"text":"Two functions: $f(x) = 3x + 7$ (the blue line) and $g(x) = x^2$ (the navy parabola).","show":[0,1]},{"text":"At every $x$ subtract the second height from the first. At $x = 1$: $10 - 1 = 9$. Doing this everywhere gives $(f - g)(x) = -x^2 + 3x + 7$ (amber).","show":[0,1,2],"annotations":[{"type":"vline","x":1,"dashed":true,"color":"#94a3b8","width":1},{"type":"point","x":1,"y":10,"style":"solid","color":"#2563EB","label":"10"},{"type":"point","x":1,"y":1,"style":"solid","color":"#06357A","label":"1"},{"type":"point","x":1,"y":9,"style":"solid","color":"#B45309","label":"9"}]},{"text":"Where the line and the parabola cross, the two heights are equal, so the difference is $0$: the amber curve meets the $x$-axis exactly there.","show":[0,1,2],"annotations":[{"type":"vline","x":-1.5414,"dashed":true,"color":"#94a3b8","width":1},{"type":"vline","x":4.5414,"dashed":true,"color":"#94a3b8","width":1},{"type":"point","x":-1.5414,"y":0,"style":"solid","color":"#B45309"},{"type":"point","x":4.5414,"y":0,"style":"solid","color":"#B45309"}]},{"text":"In the other order, $(g - f)(x) = x^2 - 3x - 7$ (dashed). Every height has changed sign: a mirror image in the $x$-axis.","show":[2,3]}], {"width":560,"height":320}),
  }
   return {
      props:{
        pageTheorems,
    gsFigures,
    formulaSummaryData,
    pitfallData,
      arithmeticVsComposition,
    functionArithTree,
    quotientReduceSteps,
         sectionsContent,
         introContent,
         obj6Table,
         obj8Table,
         obj9Table,
         summaryTable,
         faqQuestions,
         schemas,
         demoUnits,
         conceptIntroFigures,
          seoData: {
        title: "Function Arithmetic: Operations on Functions | Learn Math Class",
        description: "Learn function arithmetic: adding, subtracting, multiplying, and dividing functions. Master combined function domains, sum of functions, quotient of functions, and real-world applications.",
        keywords: keyWords.join(", "),
        url: "/functions/arithmetic",
         name: "Function Arithmetic: Operations on Functions"
      },
       }
    }
   }

const compareTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function ArithmeticPage({ pageTheorems,  gsFigures, formulaSummaryData, pitfallData,arithmeticVsComposition, functionArithTree, quotientReduceSteps,
  seoData,
  sectionsContent,
  introContent,
  obj6Table,
  obj8Table,
  obj9Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Numbers can be added. Can functions?`,
        content: [
          `With $f(x) = x^2$ and $g(x) = 3x$, the natural guess is to add what the two functions give at each input.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Adding the outputs at each input gives the same values as the single formula x² + 3x.`,
        content: [
          ciTable('sumTable'),
          `Each row adds two numbers computed at the same input.`,
        ],
      },
      {
        id: 'agree',
        lead: `The sum of two functions is computed one input at a time.`,
        content: [
          `The operations act on outputs, not on inputs. To find $(f + g)(3)$, evaluate $f(3)$ and $g(3)$ separately, then add the results. The input $3$ passes through both functions; their outputs combine.`,
          `This pointwise definition means that combining functions produces new functions. If $f(x) = x^2$ and $g(x) = 3x$, then $(f + g)(x) = x^2 + 3x$ is a single function with its own formula, [graph](!/functions/graphs), and [properties](!/functions/properties).`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **sum, difference, product and quotient** of functions $f$ and $g$ are the functions whose values at each $x$ are $f(x) + g(x)$, $f(x) - g(x)$, $f(x)g(x)$ and $\\frac{f(x)}{g(x)}$.`,
        formula: [
          `Functions combine through arithmetic operations just as numbers do. Given two functions $f$ and $g$, their sum, difference, product, and quotient are new functions defined pointwise — by performing the operation on the outputs at each input.`,
        ],
        footer: `So with $f(x) = x^2$ and $g(x) = 3x$, $(f + g)(x) = x^2 + 3x$ and $(f + g)(3) = 9 + 9 = 18$.`,
      },
      {
        id: 'kind',
        lead: `All four operations follow one rule: operate on the outputs, keep the input.`,
        content: [
          `The four arithmetic operations — addition, subtraction, multiplication, and division — each have their own notation and rules. All share the principle: operate on outputs while the input remains the same.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Combining outputs is not the same as chaining functions.`,
        content: [
          `These combinations differ from [composition](!/functions/composition), which chains functions together rather than combining their outputs. Arithmetic combines outputs at the same input; composition feeds the output of one function into the input of another.`,
          `With the same $f$ and $g$, $f(g(3)) = f(9) = 81$, while $(f + g)(3) = 18$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the sum, difference, product and quotient, evaluation at a point, domains of combined functions, the extra restriction for quotients, the graphical picture, simplification, building complex functions, applications and an overview of the four operations.`,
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
          <DiagramFrame
            key={'obj1-compare'}
            id="arithmetic-vs-composition"
            title="Combining outputs vs chaining functions"
            source="/functions/arithmetic"
            before={`Arithmetic on functions and composition of functions both build a new function from $f$ and $g$, in different ways. The card keeps them apart on the page’s own example.`}
            after={`Same $f$, same $g$, same input $3$: the two constructions give $18$ and $81$.`}
          >
            <ConceptCompare data={arithmeticVsComposition} variant="confused" theme={compareTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'notation',
        title:sectionsContent.notation.title,
        link:'',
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
            current={'/functions/arithmetic'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-sumStack'} dangerouslySetInnerHTML={{ __html: demoUnits.sumStack }} />,
          `The same picture with the bar for g(2) hung below f(2) instead of stacked on it is the difference f − g.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-function-difference-not-commutative'} id="function-difference-not-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <GraphSteps key={'gs-differenceOfFunctions'} steps={gsFigures.differenceOfFunctions} caption={"The difference of two functions, built height by height."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The new curve is nothing more than the gap between the two old ones. Swap the order and the gap is the same size, only counted with the opposite sign.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-leading-coefficient-of-product'} id="leading-coefficient-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
          <div key={'unit-productZeros'} dangerouslySetInnerHTML={{ __html: demoUnits.productZeros }} />,
          `A product of polynomials collects every zero of every factor; that is why factored form shows the zeros at a glance.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-function-quotient-not-commutative'} id="function-quotient-not-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <div key={'unit-quotientHole'} dangerouslySetInnerHTML={{ __html: demoUnits.quotientHole }} />,
          `Had the factor x + 1 not cancelled, x = −1 would be a vertical asymptote rather than a hole; either way it is excluded.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-arithmetic-notation-evaluation-at-point-matrix'}
            id="arithmetic-notation-evaluation-at-point-matrix"
            title="Notation and Evaluation at a Point"
            source="/functions/arithmetic"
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
          <div key={'unit-domainOverlap'} dangerouslySetInnerHTML={{ __html: demoUnits.domainOverlap }} />,
          `For a quotient f/g, also remove the inputs where g(x) = 0 from this overlap.`,
          `@academic[punchline:A combined function is defined only where every one of its pieces is defined.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-arithmetic-additional-restrictions-quotient-matrix'}
            id="arithmetic-additional-restrictions-quotient-matrix"
            title="Additional Restrictions for Quotient"
            source="/functions/arithmetic"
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
            key={'feature-matrix-arithmetic-graphical-interpretation-matrix'}
            id="arithmetic-graphical-interpretation-matrix"
            title="Graphical Interpretation"
            source="/functions/arithmetic"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:A combined graph is built one vertical line at a time, from two heights at the same x.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-diagram'}
            id="quotient-reduce-steps"
            title="Reducing (x² − 9)/(x + 3)"
            source="/functions/arithmetic"
            before={"The section's quotient example, one move at a time. Watch what happens to the restriction."}
            after={"The reduced form makes zeros and values easy to read. It equals the original quotient only once $x = -3$ is left out of its domain, which is why the restriction travels with it."}
          >
            <BeforeAfter
              data={quotientReduceSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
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
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="function-arithmetic-pitfalls"
            title="Common pitfalls in combining functions"
            source="/functions/arithmetic"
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
            key={'formula-summary'}
            id="function-arithmetic-formula-summary"
            title="The four operations on functions"
            source="/functions/arithmetic"
            related={{ href: '/functions/formulas', label: 'All function formulas' }}
            after={sectionsContent.obj13.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj13-diagram'}
            id="function-arithmetic-tree"
            title="The four operations on functions"
            source="/functions/arithmetic"
          >
            <TopDownTree data={functionArithTree} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Function Arithmetic</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/arithmetic" />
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