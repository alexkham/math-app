

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords=[
//     'trigonometric equations',
//     'solving trig equations',
//     'general solution trig',
//     'reference angle method',
//     'quadratic trig equations',
//     'multiple angle equations',
//     'factoring trig equations',
//     'trig equation solutions',
//     'sin x equals value',
//     'cos x equals value',
//     'tan x equals value',
//     'inverse trig to solve equations',
//     'principal solution trigonometry',
//     'periodic solutions trig'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "How do you solve a basic trigonometric equation?",
//       answer: "First isolate the trigonometric function on one side of the equation. Then determine whether the value is in the function's range — if not, there is no solution. If it is, use a reference angle to find the principal solutions within one period, then apply the quadrant analysis to identify all solutions in [0, 2π). Finally, add integer multiples of the period to express the general solution."
//     },
//     obj2: {
//       question: "What is the general solution of a trigonometric equation?",
//       answer: "The general solution accounts for the infinite repetitions caused by periodicity. For sine and cosine, solutions repeat every 2π, so the general form adds 2nπ to each solution within one period. For tangent and cotangent with period π, solutions repeat every π. The general solution captures every angle that satisfies the equation."
//     },
//     obj3: {
//       question: "How do you solve quadratic trigonometric equations?",
//       answer: "Treat the trigonometric function as a variable and factor or apply the quadratic formula. For example, 2sin²x - sinx - 1 = 0 factors as (2sinx + 1)(sinx - 1) = 0, giving sinx = -1/2 or sinx = 1. Then solve each resulting basic equation separately using reference angles and quadrant analysis."
//     },
//     obj4: {
//       question: "How do you solve multiple-angle trigonometric equations?",
//       answer: "For an equation like sin(2x) = 1/2, solve for the inner expression first: 2x = π/6 + 2nπ or 2x = 5π/6 + 2nπ. Then divide by the coefficient to find x. The division creates more solutions within each period, so check carefully which values fall in the desired interval."
//     },
//     obj5: {
//       question: "When does a trigonometric equation have no solution?",
//       answer: "A trigonometric equation has no solution when the equation requires a function to take a value outside its range. For example, sinx = 2 has no solution because sine is bounded between -1 and 1. Similarly, cscx = 0.5 has no solution because cosecant values satisfy |cscx| ≥ 1. Checking the range first prevents wasted effort."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Trigonometric Equations",
//       "description": "Learn to solve trigonometric equations: reference angles, general solutions, quadratic and multiple-angle equations, factoring methods, and more.",
//       "url": "https://www.learnmathclass.com/trigonometry/equations",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
//       "about": { "@type": "Thing", "name": "Trigonometric Equations" },
//       "teaches": [
//         "Solving basic trigonometric equations using reference angles",
//         "Finding all solutions within a given interval",
//         "Writing general solutions with periodic repetition",
//         "Solving quadratic trigonometric equations by factoring",
//         "Handling multiple-angle equations",
//         "Using identities to transform equations before solving",
//         "Recognizing equations with no solution based on range constraints"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": { "@type": "Organization", "name": "Learn Math Class" },
//       "publisher": { "@type": "Organization", "name": "Learn Math Class" },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
//     },
//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.learnmathclass.com" },
//         { "@type": "ListItem", "position": 2, "name": "Trigonometry", "item": "https://www.learnmathclass.com/trigonometry" },
//         { "@type": "ListItem", "position": 3, "name": "Trigonometric Equations", "item": "https://www.learnmathclass.com/trigonometry/equations" }
//       ]
//     },
//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": { "@type": "Answer", "text": faqQuestions[key].answer }
//       }))
//     }
//   }

//   // •

// //   • First item
// // • Second item


// // <hr style="border-width:1px;"></hr>

// // <hr style="color:blue;" />

// // <hr style="border-color:#3498db; border-width:1px;" />



// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@


// // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//         //     {processContent(sectionsContent.normal.notation)}
//         // </div>,


// //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// //     {processContent(sectionsContent.normal.parameters)}
// // </div>,

// //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// //                   {processContent(sectionsContent.obj4.content)}
// //                   </div>,


// //  <div key={'dist'} style={{
// //                     textAlign: 'center',
// //                     transform: 'scale(0.98)',
// //                     transformOrigin: 'center',
// //                     marginTop:'50px',
// //                     marginLeft:'-150px'
// //                   }} dangerouslySetInnerHTML={{
// //                     __html:   sectionContent.distributions.svg,
// //                   }} />

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — comparison: basic equation procedure for sin, cos, tan (synthesizes obj2-obj4)
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Equation</th>
//       <th style="${tableHeaders.comparison}">Range constraint on a</th>
//       <th style="${tableHeaders.comparison}">Reference / principal angle</th>
//       <th style="${tableHeaders.comparison}">Solutions on [0, 2π)</th>
//       <th style="${tableHeaders.comparison}">General solution</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin x = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a| ≤ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">α = arcsin|a|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0: &nbsp;Q I, II &nbsp;→&nbsp; α, π − α<br>a &lt; 0: &nbsp;Q III, IV &nbsp;→&nbsp; π + α, 2π − α</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = α + 2nπ &nbsp;or&nbsp; x = π − α + 2nπ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos x = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a| ≤ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">α = arccos|a|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0: &nbsp;Q I, IV &nbsp;→&nbsp; α, 2π − α<br>a &lt; 0: &nbsp;Q II, III &nbsp;→&nbsp; π − α, π + α</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = ±α + 2nπ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">tan x = a</td>
//       <td style="padding: 12px 15px; color: #34495e;">any real a</td>
//       <td style="padding: 12px 15px; color: #34495e;">α = arctan a &nbsp;(∈ (−π ⁄ 2, π ⁄ 2))</td>
//       <td style="padding: 12px 15px; color: #34495e;">α &nbsp;(mod π in [0, 2π)) &nbsp;and α + π &nbsp;— one per period</td>
//       <td style="padding: 12px 15px; color: #34495e;">x = α + nπ</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: operations that can create extraneous solutions
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Why it can introduce extraneous solutions</th>
//       <th style="${tableHeaders.aggregation}">How to handle</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squaring both sides</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cannot distinguish a from −a &nbsp;(both square to a<sup>2</sup>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute every candidate back into the original equation</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplying by a variable expression</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adds solutions where that expression equals 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discard any candidate that makes the multiplier 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Certain identity substitutions</td>
//       <td style="padding: 12px 15px; color: #34495e;">may broaden the domain or change the equation&apos;s effective form</td>
//       <td style="padding: 12px 15px; color: #34495e;">verify candidates in the original equation, not the transformed one</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — summary: capstone equation-form → approach decision tree
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Equation form</th>
//       <th style="${tableHeaders.summary}">First move</th>
//       <th style="${tableHeaders.summary}">Result</th>
//       <th style="${tableHeaders.summary}">Then solve as</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basic: &nbsp;sin/cos/tan x = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check |a| against the function&apos;s range; find reference angle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">principal angle α</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply the quadrant rule, then write the general solution</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product equals 0 &nbsp;(factored)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">set each factor to 0 separately</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">several basic equations</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve each, then union the solution sets</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic in a single function</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute u = sin x &nbsp;(or cos x, tan x); factor or apply the quadratic formula</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values of u</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reject u values outside the function&apos;s range, then solve each basic equation</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two or more functions mixed</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply a Pythagorean, double-angle, or other <a href="/trigonometry/identities" style="${linkStyle}">identity</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single-function equation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basic or quadratic in that function</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiple angle: &nbsp;sin/cos/tan(nx) = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">let u = nx and solve sin/cos/tan u = a first</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general solution in u</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide by n, generate every x in the target interval &nbsp;(up to 2n solutions on [0, 2π))</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Equation requiring squaring</td>
//       <td style="padding: 12px 15px; color: #34495e;">square &nbsp;(only when needed), reduce to a basic or quadratic form</td>
//       <td style="padding: 12px 15px; color: #34495e;">candidate solutions</td>
//       <td style="padding: 12px 15px; color: #34495e;">substitute each candidate into the original to discard extraneous values</td>
//     </tr>
//   </tbody>
// </table>
// // `



// const sectionsContent={

    
//     obj0: {
//     title: `Key Terms`,
//     content: `
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function that repeats at regular intervals, producing infinitely many solutions
// - [Reference Angle](!/trigonometry/definitions#reference_angle) — the acute angle to the $x$-axis, used to identify solutions by quadrant
// - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — returns the angle for a given function value
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — angles summing to $180°$, linking sine solutions across quadrants
// - [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — boundary angles where some functions are undefined or extreme

// ## Formulas Used

// - [General Solution - Sine Equation](!/trigonometry/formulas#general_solution_-_sine_equation) — $\\sin\\theta = k \\Rightarrow \\theta = (-1)^n \\arcsin k + n\\pi$
// - [General Solution - Cosine Equation](!/trigonometry/formulas#general_solution_-_cosine_equation) — $\\cos\\theta = k \\Rightarrow \\theta = \\pm\\arccos k + 2n\\pi$
// - [General Solution - Tangent Equation](!/trigonometry/formulas#general_solution_-_tangent_equation) — $\\tan\\theta = k \\Rightarrow \\theta = \\arctan k + n\\pi$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//     obj1: {
//     title: `General Solutions vs Restricted Solutions`,
//     content: `Because trigonometric functions are periodic, any equation that has at least one solution has infinitely many. The general solution captures all of them in a compact expression parameterized by an integer $n$.

// For example, $\\sin(x) = \\frac{1}{2}$ has two solutions per period of $2\\pi$: $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$. The general solution is:

// $$x = \\frac{\\pi}{6} + 2n\\pi \\quad \\text{or} \\quad x = \\frac{5\\pi}{6} + 2n\\pi, \\quad n \\in \\mathbb{Z}$$

// The condition $n \\in \\mathbb{Z}$ reads '$n$ ranges over the integers' — $\\mathbb{Z}$ is one of the standard [set symbols](!/math-symbols/set-theory) that appears in every general solution.

// For tangent, which has period $\\pi$ and only one solution per period, the general solution is more compact. If $\\tan(x) = 1$, the principal solution is $x = \\frac{\\pi}{4}$, and the general solution is:

// $$x = \\frac{\\pi}{4} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// A restricted solution lists only the solutions within a specified interval — most commonly $[0, 2\\pi)$ or $[0°, 360°)$. For $\\sin(x) = \\frac{1}{2}$ on $[0, 2\\pi)$, the answer is simply $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$.

// The problem statement determines which format is required. When no interval is specified and the problem says "find all solutions" or "solve," a general solution is expected. When an interval is given, only those solutions falling within it should be listed.

// The number of solutions per period depends on the function and the value. Sine and cosine equations with $|a| < 1$ have two solutions per period of $2\\pi$. When $|a| = 1$, there is one (at the extreme of the function). Tangent and cotangent equations have exactly one solution per period of $\\pi$. These counts multiply when the argument is a multiple angle — $\\sin(2x) = a$ has up to four solutions per $2\\pi$ interval, $\\sin(3x) = a$ has up to six, and so on.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// obj2: {
//     title: `Solving Basic Sine Equations`,
//     content: `An equation of the form $\\sin(x) = a$ is solvable if and only if $-1 \\leq a \\leq 1$ — a consequence of the [bounded range](!/trigonometry/properties) of sine. If $|a| > 1$, there is no solution.

// **Step 1: Find the reference angle.** Compute $\\alpha = \\arcsin(|a|)$ — the acute angle whose sine equals $|a|$. For standard values, this comes from the [unit circle](!/trigonometry/unit-circle) or special triangles. For non-standard values, use a calculator with the [inverse sine function](!/trigonometry/inverse-functions).

// **Step 2: Determine the quadrants.** Sine is positive in Quadrants I and II, negative in Quadrants III and IV.

// - If $a > 0$: solutions are in Quadrants I and II.
// - If $a < 0$: solutions are in Quadrants III and IV.
// - If $a = 0$: solutions are on the $x$-axis ($0, \\pi, 2\\pi, \\ldots$).

// **Step 3: Write the solutions within one period.**

// - Quadrant I: $x = \\alpha$
// - Quadrant II: $x = \\pi - \\alpha$
// - Quadrant III: $x = \\pi + \\alpha$
// - Quadrant IV: $x = 2\\pi - \\alpha$

// Select the two quadrants from Step 2.

// **Step 4: Write the general solution.** Add $2n\\pi$ to each solution from Step 3. Equivalently, both branches can be collapsed into a single expression using an alternating sign:

// @academic[formula_callout:General Solution - Sine Equation
// $$\\sin\\theta = k \\implies \\theta = (-1)^n \\arcsin k + n\\pi$$
// /trigonometry/formulas#general_solution_-_sine_equation]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// **Example:** Solve $\\sin(x) = -\\frac{\\sqrt{3}}{2}$.

// Reference angle: $\\alpha = \\arcsin\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{3}$. Sine is negative → Quadrants III and IV:

// $$x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3} \\quad \\text{or} \\quad x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$$

// General solution: $x = \\frac{4\\pi}{3} + 2n\\pi$ or $x = \\frac{5\\pi}{3} + 2n\\pi$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//  obj3: {
//     title: `Solving Basic Cosine Equations`,
//     content: `The equation $\\cos(x) = a$ is solvable if and only if $-1 \\leq a \\leq 1$. The process parallels sine equations but with different quadrant assignments.

// **Step 1: Reference angle.** $\\alpha = \\arccos(|a|)$ — the angle in $[0, \\frac{\\pi}{2}]$ whose cosine equals $|a|$.

// **Step 2: Quadrants.** Cosine is positive in Quadrants I and IV, negative in Quadrants II and III.

// **Step 3: Solutions within one period.**

// - Quadrant I: $x = \\alpha$
// - Quadrant II: $x = \\pi - \\alpha$
// - Quadrant III: $x = \\pi + \\alpha$
// - Quadrant IV: $x = 2\\pi - \\alpha$

// **Step 4: General solution.** Add $2n\\pi$ to each.

// A cleaner notation is available for cosine because of its even symmetry. The two solutions within one period can be written as $x = \\alpha$ and $x = 2\\pi - \\alpha = -\\alpha + 2\\pi$. In general solution form:

// @academic[formula_callout:General Solution - Cosine Equation
// $$\\cos\\theta = k \\implies \\theta = \\pm\\arccos k + 2n\\pi$$
// /trigonometry/formulas#general_solution_-_cosine_equation]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// This compact form captures both solutions (the $+\\alpha$ branch and the $-\\alpha$ branch) in a single expression.

// **Example:** Solve $\\cos(x) = -\\frac{1}{2}$ on $[0, 2\\pi)$.

// Reference angle: $\\alpha = \\arccos\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{3}$. Cosine is negative → Quadrants II and III:

// $$x = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\quad \\text{or} \\quad x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$$`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Solving Basic Tangent Equations`,
//     content: `The equation $\\tan(x) = a$ has solutions for every real value of $a$ — tangent's range is $(-\\infty, \\infty)$, so boundedness is never a constraint. This makes tangent equations structurally simpler than sine or cosine equations.

// **Step 1: Principal value.** $\\alpha = \\arctan(a)$ — the unique angle in $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ whose tangent equals $a$. This is always well-defined, since [arctangent](!/trigonometry/inverse-functions) accepts any real input.

// **Step 2: General solution.** Because tangent has period $\\pi$ and is one-to-one on each period interval, there is exactly one solution per period:

// @academic[formula_callout:General Solution - Tangent Equation
// $$\\tan\\theta = k \\implies \\theta = \\arctan k + n\\pi$$
// /trigonometry/formulas#general_solution_-_tangent_equation]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// No quadrant analysis is needed — the single principal value $\\alpha$, repeated at intervals of $\\pi$, captures every solution. This is more compact than the sine and cosine cases, where two solutions per period require two separate expressions.

// **Example:** Solve $\\tan(x) = \\sqrt{3}$.

// Principal value: $\\alpha = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

// General solution: $x = \\frac{\\pi}{3} + n\\pi$.

// On $[0, 2\\pi)$: $x = \\frac{\\pi}{3}$ (from $n = 0$) and $x = \\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}$ (from $n = 1$).

// **Example:** Solve $\\tan(x) = -1$.

// Principal value: $\\alpha = \\arctan(-1) = -\\frac{\\pi}{4}$.

// General solution: $x = -\\frac{\\pi}{4} + n\\pi$.

// On $[0, 2\\pi)$: $x = -\\frac{\\pi}{4} + \\pi = \\frac{3\\pi}{4}$ and $x = -\\frac{\\pi}{4} + 2\\pi = \\frac{7\\pi}{4}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Solution Set Notation`,
//     lead: `Three devices carry every answer on this page: the integer-parameterized family, the sign that marches with the counter, and the plus-minus that cosine alone has earned.`,
//     inherited: `$\\arcsin$, $\\arccos$, $\\arctan$ and the $\\sin^{-1}$ collision belong to [inverse functions](!/trigonometry/inverse-functions#6); the qualifier $n \\in \\mathbb{Z}$ and the step families come from [function notation](!/trigonometry/functions#notation).`,
//     entries: [
//       {
//         id: 'general-solution',
//         tex: `$x = \\frac{\\pi}{6} + 2n\\pi$`,
//         read: `x equals pi over six, plus two n pi`,
//         means: `Solution-listing by parameter: one formula names infinitely many answers, one per integer $n$ — the [family notation](!/trigonometry/functions#notation) pointed at solutions instead of exclusions. Two branches join with "or", as **General Solutions vs Restricted Solutions** above sets up.`,
//         cases: `The step matches the period — $+\\,2n\\pi$ for sine and cosine, $+\\,n\\pi$ for tangent's shorter cycle; a restricted answer trades the parameter for an interval, "on $[0, 2\\pi)$", and lists members instead.`,
//         confusedWith: `A single answer plus decoration. $n$ runs over all of $\\mathbb{Z}$, negatives included — expanding only $n = 0, 1, 2, \\ldots$ silently loses half the family.`,
//       },
//       {
//         id: 'alternating-sign',
//         tex: `$(-1)^n \\arcsin k + n\\pi$`,
//         read: `minus one to the n, arcsine k, plus n pi`,
//         means: `A sign that marches with the counter: even $n$ keeps $+\\alpha$, odd $n$ flips to $-\\alpha$ — collapsing sine's two branches per period into one formula, the callout of **Solving Basic Sine Equations** above.`,
//         cases: `The alternating device is general-purpose in sequences and series; here it is welded to $n\\pi$, so the sign flip and the half-turn step travel together — one counter drives both.`,
//         confusedWith: `$-1^n$. Without parentheses the exponent grips only the $1$, and $-1^n = -1$ for every $n$ — the parentheses are the entire mechanism.`,
//       },
//       {
//         id: 'plus-minus-branches',
//         tex: `$\\pm\\arccos k + 2n\\pi$`,
//         read: `plus or minus arccos k, plus two n pi`,
//         means: `Two branches in one glyph: $+\\alpha$ and $-\\alpha$, legal for cosine because of its even symmetry — the cleaner form of **Solving Basic Cosine Equations** above. The mark itself belongs to [roots and radicals](!/algebra/roots/properties#notation); here it enumerates angle branches.`,
//         cases: `Expanding comes before restricting: on $[0, 2\\pi)$ the $-\\alpha$ branch surfaces as $2\\pi - \\alpha$, its coterminal representative — the [wrap idiom](!/trigonometry/unit-circle#notation) doing the bookkeeping.`,
//         confusedWith: `A sine option. $\\pm$ does not transfer to sine — its branches sit at $\\alpha$ and $\\pi - \\alpha$, not $\\pm\\alpha$; that asymmetry is exactly why sine needs the $(-1)^n$ device instead.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//   obj5: {
//     title: `Equations Requiring Algebraic Manipulation`,
//     content: `Many trigonometric equations cannot be solved by direct inversion — they require algebraic manipulation first. The goal is to reduce the equation to one or more basic equations of the form $\\sin(x) = a$, $\\cos(x) = a$, or $\\tan(x) = a$.

// **Factoring.** When a product equals zero, at least one factor must be zero.

// $\\sin(x)\\cos(x) = 0 \\quad \\Rightarrow \\quad \\sin(x) = 0 \\quad \\text{or} \\quad \\cos(x) = 0$

// These are two separate basic equations, each solved independently. On $[0, 2\\pi)$: $\\sin(x) = 0$ gives $x = 0, \\pi$; $\\cos(x) = 0$ gives $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$. All four are solutions.

// **Grouping and factoring.** When terms share a common factor:

// $\\sin(x)\\cos(x) + \\sin(x) = 0 \\quad \\Rightarrow \\quad \\sin(x)[\\cos(x) + 1] = 0$

// This gives $\\sin(x) = 0$ or $\\cos(x) = -1$. On $[0, 2\\pi)$: $x = 0, \\pi$ from the first, and $x = \\pi$ from the second. The combined solution set is $\\{0, \\pi\\}$.

// **A critical warning about division.** It is tempting to "simplify" $\\sin(x)\\tan(x) = \\sin(x)$ by dividing both sides by $\\sin(x)$. This discards the solutions where $\\sin(x) = 0$. The correct approach is to rearrange to $\\sin(x)\\tan(x) - \\sin(x) = 0$, factor as $\\sin(x)[\\tan(x) - 1] = 0$, and solve each factor. Dividing by a trigonometric expression is valid only if that expression is provably nonzero — and in an equation where any value of $x$ might be a solution, this condition is rarely guaranteed.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Equations Requiring Identity Substitution`,
//     content: `When an equation involves more than one trigonometric function, a direct solution is usually impossible. The strategy is to use an [identity](!/trigonometry/identities) to rewrite the equation in terms of a single function, then solve.

// The Pythagorean identity is the most common tool. Consider:

// $$\\sin^2(x) + \\cos(x) = 1$$

// Replace $\\sin^2(x)$ with $1 - \\cos^2(x)$:

// $$1 - \\cos^2(x) + \\cos(x) = 1 \\quad \\Rightarrow \\quad -\\cos^2(x) + \\cos(x) = 0$$

// $$\\cos(x)[1 - \\cos(x)] = 0$$

// This gives $\\cos(x) = 0$ or $\\cos(x) = 1$. On $[0, 2\\pi)$: $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ from the first, and $x = 0$ from the second.

// Another common scenario involves the identity $\\sec^2(x) = 1 + \\tan^2(x)$:

// $$\\sec^2(x) - \\tan(x) = 3$$

// Replace $\\sec^2(x)$:

// $$1 + \\tan^2(x) - \\tan(x) = 3 \\quad \\Rightarrow \\quad \\tan^2(x) - \\tan(x) - 2 = 0$$

// This is a quadratic in $\\tan(x)$, solvable by factoring or the quadratic formula.

// The double angle [formulas](!/trigonometry/formulas) are another frequent source of substitution. An equation containing $\\cos(2x)$ alongside $\\sin(x)$ can be converted using $\\cos(2x) = 1 - 2\\sin^2(x)$, producing a quadratic in $\\sin(x)$. The choice of which identity to apply depends on which functions are present and which substitution produces a single-variable expression.

// Not every identity substitution leads to a cleaner equation. If one substitution creates a more complicated expression, try a different form. The three versions of $\\cos(2\\theta)$ — $\\cos^2\\theta - \\sin^2\\theta$, $2\\cos^2\\theta - 1$, and $1 - 2\\sin^2\\theta$ — each serve different purposes depending on whether the target variable is sine or cosine.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Quadratic-Type Trigonometric Equations`,
//     content: `An equation that is quadratic in a trigonometric function — for example, $2\\sin^2(x) - \\sin(x) - 1 = 0$ — is solved by treating the trigonometric expression as a temporary variable.

// Let $u = \\sin(x)$. The equation becomes:

// $$2u^2 - u - 1 = 0$$

// Factor: $(2u + 1)(u - 1) = 0$, giving $u = -\\frac{1}{2}$ or $u = 1$.

// Now solve each:

// - $\\sin(x) = -\\frac{1}{2}$: on $[0, 2\\pi)$, $x = \\frac{7\\pi}{6}$ and $x = \\frac{11\\pi}{6}$.
// - $\\sin(x) = 1$: on $[0, 2\\pi)$, $x = \\frac{\\pi}{2}$.

// The complete solution set on $[0, 2\\pi)$ is $\\left\\{\\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\right\\}$.

// When factoring is not obvious, the quadratic formula applies:

// $$u = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

// After finding the values of $u$, check whether each falls within the range of the relevant function. For sine and cosine, reject any $|u| > 1$ — these correspond to no solution. For tangent, any real value of $u$ is valid. This check is a consequence of [boundedness](!/trigonometry/properties) and prevents reporting nonexistent solutions.

// Quadratic-type equations often arise after identity substitution. An equation that initially involves both $\\sin(x)$ and $\\cos(x)$ may reduce to a quadratic in one function after a Pythagorean substitution. The two-step process — identity substitution followed by quadratic solving — is one of the most common patterns in trigonometric equation solving.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Equations with Multiple Angles`,
//     content: `When the argument of the trigonometric function is a multiple of the variable — $\\sin(2x) = a$, $\\cos(3x) = a$, $\\tan\\left(\\frac{x}{2}\\right) = a$ — the solving process adds an extra step: solve for the inner argument first, then recover $x$.

// **Example:** Solve $\\sin(2x) = \\frac{\\sqrt{3}}{2}$ on $[0, 2\\pi)$.

// Let $u = 2x$. The equation $\\sin(u) = \\frac{\\sqrt{3}}{2}$ has solutions:

// $$u = \\frac{\\pi}{3} + 2n\\pi \\quad \\text{or} \\quad u = \\frac{2\\pi}{3} + 2n\\pi$$

// Since $u = 2x$, divide by 2:

// $$x = \\frac{\\pi}{6} + n\\pi \\quad \\text{or} \\quad x = \\frac{\\pi}{3} + n\\pi$$

// Now find which values fall in $[0, 2\\pi)$:

// - $x = \\frac{\\pi}{6}$ ($n=0$), $x = \\frac{\\pi}{6} + \\pi = \\frac{7\\pi}{6}$ ($n=1$)
// - $x = \\frac{\\pi}{3}$ ($n=0$), $x = \\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}$ ($n=1$)

// Four solutions: $\\left\\{\\frac{\\pi}{6}, \\frac{\\pi}{3}, \\frac{7\\pi}{6}, \\frac{4\\pi}{3}\\right\\}$.

// The critical point: the factor of 2 in the argument doubles the number of solutions within a $2\\pi$ interval. A factor of 3 would triple it. In general, $\\sin(nx) = a$ on $[0, 2\\pi)$ can produce up to $2n$ solutions (for $|a| < 1$). This multiplication is the most common source of missed solutions — students who solve for $u$ but forget to generate all valid $x$ values within the target interval.

// When the interval for $x$ is $[0, 2\\pi)$ and the argument is $2x$, the effective interval for $u$ is $[0, 4\\pi)$. For $3x$, it becomes $[0, 6\\pi)$. Always determine the $u$-interval before listing solutions — otherwise, solutions from later periods will be overlooked.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Extraneous Solutions`,
//     content: `Certain solving techniques — most notably squaring both sides — can produce values that satisfy the transformed equation but not the original. These are extraneous solutions, and they must be identified and discarded.

// **Example:** Solve $\\sin(x) + \\cos(x) = 1$.

// Square both sides:

// $$\\sin^2(x) + 2\\sin(x)\\cos(x) + \\cos^2(x) = 1$$

// Using $\\sin^2(x) + \\cos^2(x) = 1$:

// $$1 + 2\\sin(x)\\cos(x) = 1 \\quad \\Rightarrow \\quad 2\\sin(x)\\cos(x) = 0 \\quad \\Rightarrow \\quad \\sin(2x) = 0$$

// So $2x = n\\pi$, giving $x = \\frac{n\\pi}{2}$. On $[0, 2\\pi)$: $x = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}$.

// Now check each in the original equation $\\sin(x) + \\cos(x) = 1$:

// - $x = 0$: $0 + 1 = 1$ ✓
// - $x = \\frac{\\pi}{2}$: $1 + 0 = 1$ ✓
// - $x = \\pi$: $0 + (-1) = -1 \\neq 1$ ✗
// - $x = \\frac{3\\pi}{2}$: $-1 + 0 = -1 \\neq 1$ ✗

// Only $x = 0$ and $x = \\frac{\\pi}{2}$ are valid. The squaring step introduced two extraneous solutions where $\\sin(x) + \\cos(x) = -1$ — the negative square root that squaring fails to distinguish from the positive.

// Extraneous solutions arise whenever a non-reversible operation is applied:

// - **Squaring** does not distinguish $a$ from $-a$.
// - **Multiplying by a variable expression** may introduce solutions where that expression is zero.
// - **Certain identity substitutions** may change the effective domain.

// The safeguard is straightforward: **always substitute solutions back into the original equation.** This verification step is not optional — it is an integral part of the solving process whenever squaring or other non-reversible steps have been used.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     obj10:{
//       title:`Summary: Approach by Equation Form`,
//       content:`Every trigonometric equation eventually reduces to a basic equation $\\sin x = a$, $\\cos x = a$, or $\\tan x = a$ — what differs is the path. The capstone table below collects the equation forms encountered above, the first move that gets each one onto a productive track, and what to do once the reduction is complete.`,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj11:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj12:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj13:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',

//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',

//     },


//     obj15:{

//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',

//     }

//   }


//   const introContent = {
//   id: "intro",
//   title: `Solving for Unknown Angles`,
//   content: `A trigonometric equation is an equation in which the unknown appears inside a trigonometric function: $\\sin(x) = \\frac{1}{2}$, $2\\cos^2(x) - 1 = 0$, $\\tan(3x) = -1$. Unlike [identities](!/trigonometry/identities), which hold for every angle, an equation is satisfied only by specific values — and the challenge is to find them all. The word "all" is critical, because periodicity guarantees that if one solution exists, infinitely many do. The angle $x = \\frac{\\pi}{6}$ satisfies $\\sin(x) = \\frac{1}{2}$, but so does $x = \\frac{5\\pi}{6}$, and so does $x = \\frac{\\pi}{6} + 2\\pi$, and $x = \\frac{5\\pi}{6} + 2\\pi$, and every other angle obtained by adding integer multiples of $2\\pi$ to either of these.

// Managing this infinity is what distinguishes trigonometric equation solving from solving polynomial or rational equations. Two formats are standard: the general solution, which captures every solution using a parameter $n \\in \\mathbb{Z}$, and the restricted solution, which lists only those solutions within a specified interval — typically $[0, 2\\pi)$ or $[0°, 360°)$. The tools required include the [unit circle](!/trigonometry/unit-circle) (for reading solutions geometrically), [inverse trigonometric functions](!/trigonometry/inverse-functions) (for computing principal values), [identities](!/trigonometry/identities) (for rewriting multi-function equations), and [formulas](!/trigonometry/formulas) (for handling double angles, half angles, and other compound arguments). The [properties](!/trigonometry/properties) of the trigonometric functions — particularly periodicity and boundedness — govern when solutions exist and how many there are.`,
// };



//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj4Table,
//          obj9Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Trigonometric Equations | Learn Math Class",
//         description: "Learn to solve trigonometric equations: isolate the function, find reference angles, generate all solutions, and handle quadratic and multiple-angle equations.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/equations",
//          name: "Trigonometric Equations"
//       },

//        }
//     }
//    }

// export default function EquationsPage({seoData,sectionsContent , introContent, obj4Table, obj9Table, summaryTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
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

//     // obj4: prose + basic-equation comparison table (synthesizes obj2-obj4: sin/cos/tan)
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//           <div
//             key={'obj4-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj4Table }}
//           />,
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

//     // obj9: prose + extraneous-solutions aggregation table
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

//     // obj10: NEW capstone — approach by equation form
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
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
//     // {
//     //     id:'12',
//     //     title:sectionsContent.obj12.title,
//     //     link:sectionsContent.obj12.link,
//     //     content:[
//     //       sectionsContent.obj12.content,
//     //     ]
//     // },
//     // {
//     //     id:'13',
//     //     title:sectionsContent.obj13.title,
//     //     link:sectionsContent.obj13.link,
//     //     content:[
//     //       sectionsContent.obj13.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Equations</h1>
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
//      <KeyTermsCard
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
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import trigFunctionsGraphDiagrams from '@/app/components/trigonometry/trigFunctionsGraphDiagrams'
import unitCircleDiagrams from '@/app/components/trigo-calculator/unitCircleDiagrams'
import renderCurveFeature from '@/app/utils/illustrations/trigonometry/curves/curveFeature'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ComparisonTable2 from '@/app/components/infographics/comparison-table/ComparisonTable2'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve trigonometric equations. The page covers general versus restricted solutions, basic sine, cosine and tangent equations, solution set notation, equations that need algebra or identity substitution, quadratic-type and multiple-angle equations, and how to spot extraneous solutions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="31" x2="72" y2="31" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="10" x2="8" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 31.0 L8.8 29.5 L9.6 28.0 L10.4 26.5 L11.2 25.1 L12.0 23.7 L12.8 22.3 L13.6 21.1 L14.4 19.9 L15.2 18.9 L16.0 17.9 L16.8 17.1 L17.6 16.4 L18.4 15.8 L19.2 15.4 L20.0 15.0 L20.8 14.9 L21.6 14.9 L22.4 15.0 L23.2 15.2 L24.0 15.6 L24.8 16.2 L25.6 16.8 L26.4 17.6 L27.2 18.6 L28.0 19.6 L28.8 20.7 L29.6 21.9 L30.4 23.2 L31.2 24.6 L32.0 26.0 L32.8 27.5 L33.6 29.0 L34.4 30.5 L35.2 32.0 L36.0 33.5 L36.8 35.0 L37.6 36.5 L38.4 37.9 L39.2 39.2 L40.0 40.5 L40.8 41.7 L41.6 42.8 L42.4 43.8 L43.2 44.6 L44.0 45.4 L44.8 46.0 L45.6 46.5 L46.4 46.9 L47.2 47.1 L48.0 47.2 L48.8 47.1 L49.6 46.9 L50.4 46.5 L51.2 46.0 L52.0 45.4 L52.8 44.6 L53.6 43.8 L54.4 42.8 L55.2 41.7 L56.0 40.5 L56.8 39.2 L57.6 37.9 L58.4 36.5 L59.2 35.0 L60.0 33.5 L60.8 32.0 L61.6 30.5 L62.4 29.0 L63.2 27.5 L64.0 26.0 L64.8 24.6 L65.6 23.2 L66.4 21.9 L67.2 20.7 L68.0 19.6 L68.8 18.6 L69.6 17.6 L70.4 16.8 L71.2 16.2 L72.0 15.6" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="22.923076923076923" x2="72" y2="22.923076923076923" stroke="#854F0B" stroke-width="1" stroke-dasharray="2,1.5" stroke-linecap="round"/><circle cx="12.444444444444443" cy="22.923076923076923" r="2.2" fill="#854F0B"/><circle cx="30.222222222222225" cy="22.923076923076923" r="2.2" fill="#854F0B"/><circle cx="65.77777777777777" cy="22.923076923076923" r="2.2" fill="#854F0B"/><text x="40" y="68" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">sin x = &#189;</text><text x="40" y="78" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">all solutions + 2&#960;k</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Approach by Equation Form"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation form","features":[{"id":"c1","name":"First move","type":"text"},{"id":"c2","name":"Result","type":"text"},{"id":"c3","name":"Then solve as","type":"text"}],"items":[{"id":"r1","name":"Basic: sin/cos/tan x = a","values":{"c1":"check |a| against the function's range; find reference angle","c2":"principal angle α","c3":"apply the quadrant rule, then write the general solution"}},{"id":"r2","name":"Product equals 0 (factored)","values":{"c1":"set each factor to 0 separately","c2":"several basic equations","c3":"solve each, then union the solution sets"}},{"id":"r3","name":"Quadratic in a single function","values":{"c1":"substitute u = sin x (or cos x, tan x); factor or apply the quadratic formula","c2":"values of u","c3":"reject u values outside the function's range, then solve each basic equation"}},{"id":"r4","name":"Two or more functions mixed","values":{"c1":"apply a Pythagorean, double-angle, or other [identity](!/trigonometry/identities)","c2":"single-function equation","c3":"basic or quadratic in that function"}},{"id":"r5","name":"Multiple angle: sin/cos/tan(nx) = a","values":{"c1":"let u = nx and solve sin/cos/tan u = a first","c2":"general solution in u","c3":"divide by n, generate every x in the target interval (up to 2n solutions on [0, 2π))"}},{"id":"r6","name":"Equation requiring squaring","values":{"c1":"square (only when needed), reduce to a basic or quadratic form","c2":"candidate solutions","c3":"substitute each candidate into the original to discard extraneous values"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Extraneous Solutions"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Why it can introduce extraneous solutions","type":"text"},{"id":"c2","name":"How to handle","type":"text"}],"items":[{"id":"r1","name":"Squaring both sides","values":{"c1":"cannot distinguish a from −a (both square to a²)","c2":"substitute every candidate back into the original equation"}},{"id":"r2","name":"Multiplying by a variable expression","values":{"c1":"adds solutions where that expression equals 0","c2":"discard any candidate that makes the multiplier 0"}},{"id":"r3","name":"Certain identity substitutions","values":{"c1":"may broaden the domain or change the equation's effective form","c2":"verify candidates in the original equation, not the transformed one"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Solving Basic Tangent Equations"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation","features":[{"id":"c1","name":"Range constraint on a","type":"text"},{"id":"c2","name":"Reference / principal angle","type":"text"},{"id":"c3","name":"Solutions on [0, 2π)","type":"text"},{"id":"c4","name":"General solution","type":"text"}],"items":[{"id":"r1","name":"sin x = a","values":{"c1":"|a| ≤ 1","c2":"α = arcsin|a|","c3":"a > 0: Q I, II → α, π − α a < 0: Q III, IV → π + α, 2π − α","c4":"x = α + 2nπ or x = π − α + 2nπ"}},{"id":"r2","name":"cos x = a","values":{"c1":"|a| ≤ 1","c2":"α = arccos|a|","c3":"a > 0: Q I, IV → α, 2π − α a < 0: Q II, III → π − α, π + α","c4":"x = ±α + 2nπ"}},{"id":"r3","name":"tan x = a","values":{"c1":"any real a","c2":"α = arctan a (∈ (−π ⁄ 2, π ⁄ 2))","c3":"α (mod π in [0, 2π)) and α + π — one per period","c4":"x = α + nπ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the solutions of a trig equation in an interval", href: "/trigonometry/equations/methods/equations-on-interval", desc: "Write the general solution, then substitute integers k until you leave the interval.", level: "composite", here: "#1" },
      { skill: "Write the general solution of a trig equation", href: "/trigonometry/equations/methods/general-solution", desc: "Every solution at once: add $2k\\pi$ to the sine and cosine solutions, $k\\pi$ to the tangent ones.", level: "composite", here: "#1" },
      { skill: "Solve a basic trig equation", href: "/trigonometry/equations/methods/basic-trig-equations", desc: "$\\sin x = a$, $\\cos x = a$, $\\tan x = a$ on one turn: reference angle, then the two quadrants.", level: "composite", here: "#2" },
      { skill: "Solve a trig equation by factoring", href: "/trigonometry/equations/methods/factoring-trig-equations", desc: "Bring everything to one side, factor out the common function, set each factor to zero.", level: "composite", here: "#5" },
      { skill: "Solve a trig equation using identities", href: "/trigonometry/equations/methods/equations-with-identities", desc: "Rewrite everything in one function of one angle with an identity, then solve.", level: "composite", here: "#6" },
      { skill: "Solve a quadratic trig equation", href: "/trigonometry/equations/methods/quadratic-trig-equations", desc: "Substitute $u = \\sin x$ (or $\\cos x$), solve the quadratic, then solve each basic equation.", level: "composite", here: "#7" },
      { skill: "Solve a trig equation with a multiple angle", href: "/trigonometry/equations/methods/multiple-angle-equations", desc: "Solve for $kx$ over the stretched interval, then divide every solution by $k$.", level: "composite", here: "#8" },
      { skill: "Choose the right method for a trig equation", href: "/trigonometry/equations/methods/which-trig-equation-method", desc: "A decision tree from the shape of the equation to the method that solves it.", level: "strategy", here: "#10" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
      { skill: "Use the auxiliary angle method", href: "/trigonometry/equations/methods/auxiliary-angle", desc: "Combine $a\\sin x + b\\cos x$ into a single $R\\sin(x + \\alpha)$, then solve or find its maximum.", level: "composite" },
    ] },
  ],
  hub: { href: "/trigonometry/equations/methods", label: "All trig equation methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/trigonometry/equations')

  const keyWords=[
    'trigonometric equations',
    'solving trig equations',
    'general solution trig',
    'reference angle method',
    'quadratic trig equations',
    'multiple angle equations',
    'factoring trig equations',
    'trig equation solutions',
    'sin x equals value',
    'cos x equals value',
    'tan x equals value',
    'inverse trig to solve equations',
    'principal solution trigonometry',
    'periodic solutions trig'
  ]

// FAQ pass 2026-10-31: cut "How do you solve a quadratic trigonometric
// equation?" (restates the h2 "Quadratic-Type Trigonometric Equations"); keys
// renumbered. The no-solution question now points to section 2 (the
// boundedness corollary; it pointed to Extraneous Solutions) and says
// tan x = a instead of "equations in tangent alone". Added: dividing by sin x
// (the division warning in "Equations Requiring Algebraic Manipulation"),
// the solution count of sin(2x) = a (rule box in "Equations with Multiple
// Angles"), cos x = x (fact box in section 5) and sin x + sin(√2x) never
// reaching 2 (fact box in section 1).
const faqQuestions = {
  obj1: {
    question: "Why does a solvable trigonometric equation usually have infinitely many solutions?",
    answer: "Because the functions repeat. For an equation built only from trigonometric functions of x and its whole-number multiples, once one angle satisfies it, adding any whole number of periods gives another angle that satisfies it too. The general solution captures the whole family in one expression using an integer parameter, while a restricted solution lists only those falling inside a stated interval.",
    sectionId: "1"
  },
  obj2: {
    question: "What is the general solution of sin x = a?",
    answer: "It is x = (−1)ⁿα + nπ, where α is the principal angle and n runs over all integers. The alternating sign is needed because sine's two solutions per cycle sit at α and π − α, which are not symmetric about zero. Cosine, whose solutions are symmetric, uses a plus-or-minus instead.",
    sectionId: "2"
  },
  obj3: {
    question: "Why does squaring both sides create extra solutions?",
    answer: "Squaring destroys sign information, so an equation that failed because two sides had opposite signs will pass once both are squared. The extra roots satisfy the squared version but not the original. Every solution must therefore be substituted back into the original equation and discarded if it does not check out.",
    sectionId: "9"
  },
  obj4: {
    question: "When does a trigonometric equation have no solution?",
    answer: "When it demands a value the function cannot produce. Sine and cosine never leave the interval from −1 to 1, so an equation like cos x = 2 has no solution at all. Tangent has no such bound and can equal any real number, so an equation tan x = a always has solutions.",
    sectionId: "2"
  },
  obj5: {
    question: "Can you divide both sides of a trig equation by sin x?",
    answer: "Not safely, because every solution where $\\sin(x) = 0$ is thrown away. Dividing $\\sin(x)\\tan(x) = \\sin(x)$ by $\\sin(x)$ leaves $\\tan(x) = 1$, with only $\\frac{\\pi}{4}$ and $\\frac{5\\pi}{4}$ on $[0, 2\\pi)$. Moving everything to one side and factoring gives $\\sin(x)[\\tan(x) - 1] = 0$, which also returns $x = 0$ and $x = \\pi$: four solutions, not two. Division is safe only when the divisor cannot be zero.",
    sectionId: "5"
  },
  obj6: {
    question: "How many solutions does sin(2x) = a have on [0, 2π)?",
    answer: "Four when $|a| < 1$, twice as many as $\\sin(x) = a$. As $x$ runs over $[0, 2\\pi)$, the inner angle $2x$ runs over $[0, 4\\pi)$, two full turns, and each turn gives two solutions. For $\\sin(2x) = \\frac{\\sqrt{3}}{2}$ they are $\\frac{\\pi}{6}, \\frac{\\pi}{3}, \\frac{7\\pi}{6}, \\frac{4\\pi}{3}$. In general $\\sin(nx) = a$ has up to $2n$ solutions on $[0, 2\\pi)$; when $a = \\pm 1$ there is only one per turn.",
    sectionId: "8"
  },
  obj7: {
    question: "How do you solve cos x = x?",
    answer: "Numerically, since it never reduces to a basic equation. It has exactly one solution, because $x - \\cos x$ only increases and so crosses zero once. A calculator finds it: in radian mode, press cos over and over from any starting number and the display settles on $0.739085\\ldots$, the one number whose cosine is itself.",
    sectionId: "5"
  },
  obj8: {
    question: "Can sin x + sin(√2x) ever equal 2?",
    answer: "No, although it gets as close to $2$ as you like. Reaching $2$ needs both sines to equal $1$ at the same $x$, so $x = \\frac{\\pi}{2} + 2k\\pi$ and $\\sqrt{2}\\,x = \\frac{\\pi}{2} + 2m\\pi$ for whole numbers $k$ and $m$. Dividing gives $\\sqrt{2} = \\frac{1 + 4m}{1 + 4k}$, a fraction, which is impossible. The multiple $\\sqrt{2}$ is not whole, so the sum is not periodic and the usual infinitely-many-solutions argument does not apply.",
    sectionId: "1"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometric Equations",
      "description": "Learn to solve trigonometric equations: reference angles, general solutions, quadratic and multiple-angle equations, factoring methods, and more.",
      "url": "https://www.learnmathclass.com/trigonometry/equations",
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
      "about": { "@type": "Thing", "name": "Trigonometric Equations" },
      "teaches": [
        "Solving basic trigonometric equations using reference angles",
        "Finding all solutions within a given interval",
        "Writing general solutions with periodic repetition",
        "Solving quadratic trigonometric equations by factoring",
        "Handling multiple-angle equations",
        "Using identities to transform equations before solving",
        "Recognizing equations with no solution based on range constraints"
      ],
      "keywords": keyWords.join(", "),
      "author": { "@type": "Organization", "name": "Learn Math Class" },
      "publisher": { "@type": "Organization", "name": "Learn Math Class" },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString()
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.learnmathclass.com" },
        { "@type": "ListItem", "position": 2, "name": "Trigonometry", "item": "https://www.learnmathclass.com/trigonometry" },
        { "@type": "ListItem", "position": 3, "name": "Trigonometric Equations", "item": "https://www.learnmathclass.com/trigonometry/equations" }
      ]
    },
  }

  // •

//   • First item
// • Second item


// <hr style="border-width:1px;"></hr>

// <hr style="color:blue;" />

// <hr style="border-color:#3498db; border-width:1px;" />



// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@


// <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,


//   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,

//  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,


//  <div key={'dist'} style={{
//                     textAlign: 'center',
//                     transform: 'scale(0.98)',
//                     transformOrigin: 'center',
//                     marginTop:'50px',
//                     marginLeft:'-150px'
//                   }} dangerouslySetInnerHTML={{
//                     __html:   sectionContent.distributions.svg,
//                   }} />

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — comparison: basic equation procedure for sin, cos, tan (synthesizes obj2-obj4)
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Equation</th>
      <th style="${tableHeaders.comparison}">Range constraint on a</th>
      <th style="${tableHeaders.comparison}">Reference / principal angle</th>
      <th style="${tableHeaders.comparison}">Solutions on [0, 2π)</th>
      <th style="${tableHeaders.comparison}">General solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a| ≤ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">α = arcsin|a|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0: &nbsp;Q I, II &nbsp;→&nbsp; α, π − α<br>a &lt; 0: &nbsp;Q III, IV &nbsp;→&nbsp; π + α, 2π − α</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = α + 2nπ &nbsp;or&nbsp; x = π − α + 2nπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|a| ≤ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">α = arccos|a|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0: &nbsp;Q I, IV &nbsp;→&nbsp; α, 2π − α<br>a &lt; 0: &nbsp;Q II, III &nbsp;→&nbsp; π − α, π + α</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = ±α + 2nπ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">tan x = a</td>
      <td style="padding: 12px 15px; color: #34495e;">any real a</td>
      <td style="padding: 12px 15px; color: #34495e;">α = arctan a &nbsp;(∈ (−π ⁄ 2, π ⁄ 2))</td>
      <td style="padding: 12px 15px; color: #34495e;">α &nbsp;(mod π in [0, 2π)) &nbsp;and α + π &nbsp;— one per period</td>
      <td style="padding: 12px 15px; color: #34495e;">x = α + nπ</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: operations that can create extraneous solutions
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Why it can introduce extraneous solutions</th>
      <th style="${tableHeaders.aggregation}">How to handle</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squaring both sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cannot distinguish a from −a &nbsp;(both square to a<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute every candidate back into the original equation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplying by a variable expression</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adds solutions where that expression equals 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discard any candidate that makes the multiplier 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Certain identity substitutions</td>
      <td style="padding: 12px 15px; color: #34495e;">may broaden the domain or change the equation&apos;s effective form</td>
      <td style="padding: 12px 15px; color: #34495e;">verify candidates in the original equation, not the transformed one</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — summary: capstone equation-form → approach decision tree
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Equation form</th>
      <th style="${tableHeaders.summary}">First move</th>
      <th style="${tableHeaders.summary}">Result</th>
      <th style="${tableHeaders.summary}">Then solve as</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basic: &nbsp;sin/cos/tan x = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check |a| against the function&apos;s range; find reference angle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">principal angle α</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply the quadrant rule, then write the general solution</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product equals 0 &nbsp;(factored)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">set each factor to 0 separately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">several basic equations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve each, then union the solution sets</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic in a single function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute u = sin x &nbsp;(or cos x, tan x); factor or apply the quadratic formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values of u</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reject u values outside the function&apos;s range, then solve each basic equation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two or more functions mixed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply a Pythagorean, double-angle, or other <a href="/trigonometry/identities" style="${linkStyle}">identity</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single-function equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basic or quadratic in that function</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiple angle: &nbsp;sin/cos/tan(nx) = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">let u = nx and solve sin/cos/tan u = a first</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general solution in u</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide by n, generate every x in the target interval &nbsp;(up to 2n solutions on [0, 2π))</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Equation requiring squaring</td>
      <td style="padding: 12px 15px; color: #34495e;">square &nbsp;(only when needed), reduce to a basic or quadratic form</td>
      <td style="padding: 12px 15px; color: #34495e;">candidate solutions</td>
      <td style="padding: 12px 15px; color: #34495e;">substitute each candidate into the original to discard extraneous values</td>
    </tr>
  </tbody>
</table>
`



// Concept introduction (section 1, "General Solutions vs Restricted
// Solutions") — template D, comparison. Running instance: x² = 1/4 (two
// solutions) against sin x = 1/2 (infinitely many). Old obj1 text is kept in
// sectionsContent.obj1, unused; its eight passages, two formula boxes, fact
// aside, the general demo frame, the comparison diagram and their lines are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCountTable = ciTableOpen(['equation', 'solutions', 'how many']) +
  ciRow(['x² = 1/4', '−1/2 and 1/2', '2']) +
  ciRow(['sin x = 1/2', '…, −7π/6, π/6, 5π/6, 13π/6, 17π/6, …', 'infinitely many'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent={

    
    obj0: {
    title: `Key Terms`,
    content: `
- [Periodic Function](!/trigonometry/definitions#periodic_function) — a function that repeats at regular intervals, producing infinitely many solutions
- [Reference Angle](!/trigonometry/definitions#reference_angle) — the acute angle to the $x$-axis, used to identify solutions by quadrant
- [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — returns the angle for a given function value
- [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — angles summing to $180°$, linking sine solutions across quadrants
- [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — boundary angles where some functions are undefined or extreme

## Formulas Used

- [General Solution - Sine Equation](!/trigonometry/formulas#general_solution_-_sine_equation) — $\\sin\\theta = k \\Rightarrow \\theta = (-1)^n \\arcsin k + n\\pi$
- [General Solution - Cosine Equation](!/trigonometry/formulas#general_solution_-_cosine_equation) — $\\cos\\theta = k \\Rightarrow \\theta = \\pm\\arccos k + 2n\\pi$
- [General Solution - Tangent Equation](!/trigonometry/formulas#general_solution_-_tangent_equation) — $\\tan\\theta = k \\Rightarrow \\theta = \\arctan k + n\\pi$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

    obj1: {
    title: `General Solutions vs Restricted Solutions`,
    content: `Because trigonometric functions are periodic, any equation built only from trigonometric functions of $x$ and its whole-number multiples that has at least one solution has infinitely many. The general solution captures all of them in a compact expression parameterized by an integer $n$.

For example, $\\sin(x) = \\frac{1}{2}$ has two solutions per period of $2\\pi$: $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$. The general solution is:

@academic[formula_callout:General Solutions vs Restricted Solutions
$$x = \\frac{\\pi}{6} + 2n\\pi \\quad \\text{or} \\quad x = \\frac{5\\pi}{6} + 2n\\pi, \\quad n \\in \\mathbb{Z}$$]@

The condition $n \\in \\mathbb{Z}$ reads '$n$ ranges over the integers' — $\\mathbb{Z}$ is one of the standard [set symbols](!/math-symbols/set-theory) that appears in every general solution.

For tangent, which has period $\\pi$ and only one solution per period, the general solution is more compact. If $\\tan(x) = 1$, the principal solution is $x = \\frac{\\pi}{4}$, and the general solution is:

@academic[formula_callout:General Solutions vs Restricted Solutions
$$x = \\frac{\\pi}{4} + n\\pi, \\quad n \\in \\mathbb{Z}$$]@


A restricted solution lists only the solutions within a specified interval — most commonly $[0, 2\\pi)$ or $[0°, 360°)$. For $\\sin(x) = \\frac{1}{2}$ on $[0, 2\\pi)$, the answer is simply $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$.

The problem statement determines which format is required. When no interval is specified and the problem says "find all solutions" or "solve," a general solution is expected. When an interval is given, only those solutions falling within it should be listed.

The number of solutions per period depends on the function and the value. Sine and cosine equations with $|a| < 1$ have two solutions per period of $2\\pi$. When $|a| = 1$, there is one (at the extreme of the function). Tangent and cotangent equations have exactly one solution per period of $\\pi$. These counts multiply when the argument is a multiple angle — $\\sin(2x) = a$ has up to four solutions per $2\\pi$ interval, $\\sin(3x) = a$ has up to six, and so on.`,
    before: ``,
    after: ``,
    link: ``,
  },
obj2: {
    title: `Solving Basic Sine Equations`,
    content: ``,
  contentAfterRule4: `

If $|a| > 1$, there is no solution.

**Step 1: Find the reference angle.** Compute $\\alpha = \\arcsin(|a|)$ — the acute angle whose sine equals $|a|$. For standard values, this comes from the [unit circle](!/trigonometry/unit-circle) or special triangles. For non-standard values, use a calculator with the [inverse sine function](!/trigonometry/inverse-functions).

**Step 2: Determine the quadrants.** Sine is positive in Quadrants I and II, negative in Quadrants III and IV. Check any function and quadrant in the [trig function signs visualizer](!/trigonometry/visual-tools/functions-signs).

- If $a > 0$: solutions are in Quadrants I and II.
- If $a < 0$: solutions are in Quadrants III and IV.
- If $a = 0$: solutions are on the $x$-axis ($0, \\pi, 2\\pi, \\ldots$).

**Step 3: Write the solutions within one period.**

- Quadrant I: $x = \\alpha$
- Quadrant II: $x = \\pi - \\alpha$
- Quadrant III: $x = \\pi + \\alpha$
- Quadrant IV: $x = 2\\pi - \\alpha$

Select the two quadrants from Step 2.

**Step 4: Write the general solution.** Add $2n\\pi$ to each solution from Step 3. Equivalently, both branches can be collapsed into a single expression using an alternating sign:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

@academic[example:Example
Solve $\\sin(x) = -\\frac{\\sqrt{3}}{2}$.

Reference angle: $\\alpha = \\arcsin\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{3}$. Sine is negative → Quadrants III and IV:

$$x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3} \\quad \\text{or} \\quad x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$$

General solution: $x = \\frac{4\\pi}{3} + 2n\\pi$ or $x = \\frac{5\\pi}{3} + 2n\\pi$.]@

@academic[pitfall,aside:true,width:35%:Keeping only the calculator value
For $\\sin(x) = 0.6$, the inverse sine gives $x \\approx 0.644$, and stopping there loses the Quadrant II solution. On $[0, 2\\pi)$ there are two: $x \\approx 0.644$ and $x = \\pi - 0.644 \\approx 2.498$.
[Read more](!#pitfall-keeping-only-the-calculator-value)]@

The inverse sine is a function, so it returns exactly one angle for each input, always from the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$. An equation $\\sin(x) = a$ with $|a| < 1$ asks for something different: every angle at that height on the unit circle. That is why Steps 2 and 3 work from the reference angle and the quadrants rather than from the inverse sine value alone.`,
    before: ``,
    after: ``,
    link: ``,
  },
 obj3: {
    title: `Solving Basic Cosine Equations`,
    content: `The equation $\\cos(x) = a$ is solvable if and only if $-1 \\leq a \\leq 1$. The process parallels sine equations but with different quadrant assignments.

**Step 1: Reference angle.** $\\alpha = \\arccos(|a|)$ — the angle in $[0, \\frac{\\pi}{2}]$ whose cosine equals $|a|$.

**Step 2: Quadrants.** Cosine is positive in Quadrants I and IV, negative in Quadrants II and III.

**Step 3: Solutions within one period.**

- Quadrant I: $x = \\alpha$
- Quadrant II: $x = \\pi - \\alpha$
- Quadrant III: $x = \\pi + \\alpha$
- Quadrant IV: $x = 2\\pi - \\alpha$

**Step 4: General solution.** Add $2n\\pi$ to each.

A cleaner notation is available for cosine because of its even symmetry. The two solutions within one period can be written as $x = \\alpha$ and $x = 2\\pi - \\alpha = -\\alpha + 2\\pi$. In general solution form:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

This compact form captures both solutions (the $+\\alpha$ branch and the $-\\alpha$ branch) in a single expression.

@academic[example:Example
Solve $\\cos(x) = -\\frac{1}{2}$ on $[0, 2\\pi)$.

Reference angle: $\\alpha = \\arccos\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{3}$. Cosine is negative → Quadrants II and III:

$$x = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\quad \\text{or} \\quad x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$$]@

@academic[pitfall,aside:true,width:35%:Using the sine partner for cosine
Pairing $\\frac{\\pi}{3}$ with $\\pi - \\frac{\\pi}{3}$ for $\\cos(x) = \\frac{1}{2}$ gives $\\frac{2\\pi}{3}$, but $\\cos\\left(\\frac{2\\pi}{3}\\right) = -\\frac{1}{2}$. The second solution is $2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$.
[Read more](!#pitfall-using-the-sine-partner-for-cosine)]@

Sine and cosine equations go through the same four steps, but the two functions repeat their values across different lines. Sine takes equal values at angles mirrored across the vertical axis, while cosine takes equal values at angles mirrored across the horizontal axis. The quadrant pair in Step 2 is where this difference enters the solution.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Solving Basic Tangent Equations`,
    content: `@academic[fact,id:tan-equation-always-solvable:tan x = a always has solutions
Since $\\sin x = 2$ has no solution, one may expect limits for $\\tan x = a$ too. Near its asymptotes tangent goes to $\\pm\\infty$, and between them it is continuous and increasing, so on each period it takes every real value exactly once.
---
builton: Tangent | /trigonometry/definitions#tangent
summary: $\\tan x = a$ is solvable for every real $a$.]@

This makes tangent equations structurally simpler than sine or cosine equations.

**Step 1: Principal value.** $\\alpha = \\arctan(a)$ — the unique angle in $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ whose tangent equals $a$. This is always well-defined, since [arctangent](!/trigonometry/inverse-functions) accepts any real input.

**Step 2: General solution.** Because tangent has period $\\pi$ and is one-to-one on each period interval, there is exactly one solution per period:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

@academic[pitfall,aside:true,width:35%:Stepping by 2nπ for tangent
Writing $\\tan(x) = 1$ as $x = \\frac{\\pi}{4} + 2n\\pi$ keeps only $\\frac{\\pi}{4}$ on $[0, 2\\pi)$ and drops $\\frac{5\\pi}{4}$, where the tangent is also $1$. With the step $n\\pi$, both appear.
[Read more](!#pitfall-stepping-by-2n-for-tangent)]@

No quadrant analysis is needed — the single principal value $\\alpha$, repeated at intervals of $\\pi$, captures every solution. This is more compact than the sine and cosine cases, where two solutions per period require two separate expressions.

@academic[example:Example
Solve $\\tan(x) = \\sqrt{3}$.

Principal value: $\\alpha = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

General solution: $x = \\frac{\\pi}{3} + n\\pi$.

On $[0, 2\\pi)$: $x = \\frac{\\pi}{3}$ (from $n = 0$) and $x = \\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}$ (from $n = 1$).]@

@academic[example:Example
Solve $\\tan(x) = -1$.

Principal value: $\\alpha = \\arctan(-1) = -\\frac{\\pi}{4}$.

General solution: $x = -\\frac{\\pi}{4} + n\\pi$.

On $[0, 2\\pi)$: $x = -\\frac{\\pi}{4} + \\pi = \\frac{3\\pi}{4}$ and $x = -\\frac{\\pi}{4} + 2\\pi = \\frac{7\\pi}{4}$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Solution Set Notation`,
    lead: `Three devices carry every answer on this page: the integer-parameterized family, the sign that marches with the counter, and the plus-minus that cosine alone has earned.`,
    inherited: `$\\arcsin$, $\\arccos$, $\\arctan$ and the $\\sin^{-1}$ collision belong to [inverse functions](!/trigonometry/inverse-functions#6); the qualifier $n \\in \\mathbb{Z}$ and the step families come from [function notation](!/trigonometry/functions#notation).`,
    entries: [
      {
        id: 'general-solution',
        tex: `$x = \\frac{\\pi}{6} + 2n\\pi$`,
        read: `x equals pi over six, plus two n pi`,
        means: `Solution-listing by parameter: one formula names infinitely many answers, one per integer $n$ — the [family notation](!/trigonometry/functions#notation) pointed at solutions instead of exclusions. Two branches join with "or", as **General Solutions vs Restricted Solutions** above sets up.`,
        cases: `The step matches the period — $+\\,2n\\pi$ for sine and cosine, $+\\,n\\pi$ for tangent's shorter cycle; a restricted answer trades the parameter for an interval, "on $[0, 2\\pi)$", and lists members instead.`,
        confusedWith: `A single answer plus decoration. $n$ runs over all of $\\mathbb{Z}$, negatives included — expanding only $n = 0, 1, 2, \\ldots$ silently loses half the family.`,
      },
      {
        id: 'alternating-sign',
        tex: `$(-1)^n \\arcsin k + n\\pi$`,
        read: `minus one to the n, arcsine k, plus n pi`,
        means: `A sign that marches with the counter: even $n$ keeps $+\\alpha$, odd $n$ flips to $-\\alpha$ — collapsing sine's two branches per period into one formula, the callout of **Solving Basic Sine Equations** above.`,
        cases: `The alternating device is general-purpose in sequences and series; here it is welded to $n\\pi$, so the sign flip and the half-turn step travel together — one counter drives both.`,
        confusedWith: `$-1^n$. Without parentheses the exponent grips only the $1$, and $-1^n = -1$ for every $n$ — the parentheses are the entire mechanism.`,
      },
      {
        id: 'plus-minus-branches',
        tex: `$\\pm\\arccos k + 2n\\pi$`,
        read: `plus or minus arccos k, plus two n pi`,
        means: `Two branches in one glyph: $+\\alpha$ and $-\\alpha$, legal for cosine because of its even symmetry — the cleaner form of **Solving Basic Cosine Equations** above. The mark itself belongs to [roots and radicals](!/algebra/roots/properties#notation); here it enumerates angle branches.`,
        cases: `Expanding comes before restricting: on $[0, 2\\pi)$ the $-\\alpha$ branch surfaces as $2\\pi - \\alpha$, its coterminal representative — the [wrap idiom](!/trigonometry/unit-circle#notation) doing the bookkeeping.`,
        confusedWith: `A sine option. $\\pm$ does not transfer to sine — its branches sit at $\\alpha$ and $\\pi - \\alpha$, not $\\pm\\alpha$; that asymmetry is exactly why sine needs the $(-1)^n$ device instead.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
  obj5: {
    title: `Equations Requiring Algebraic Manipulation`,
    content: `
Many trigonometric equations cannot be solved by direct inversion — they require algebraic manipulation first. The goal is to reduce the equation to one or more basic equations of the form $\\sin(x) = a$, $\\cos(x) = a$, or $\\tan(x) = a$.

**Factoring.** When a product equals zero, at least one factor must be zero.

@academic[example:Example
$\\sin(x)\\cos(x) = 0 \\quad \\Rightarrow \\quad \\sin(x) = 0 \\quad \\text{or} \\quad \\cos(x) = 0$

These are two separate basic equations, each solved independently. On $[0, 2\\pi)$: $\\sin(x) = 0$ gives $x = 0, \\pi$; $\\cos(x) = 0$ gives $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$. All four are solutions.]@

**Grouping and factoring.** When terms share a common factor:

@academic[example:Example
$\\sin(x)\\cos(x) + \\sin(x) = 0 \\quad \\Rightarrow \\quad \\sin(x)[\\cos(x) + 1] = 0$

This gives $\\sin(x) = 0$ or $\\cos(x) = -1$. On $[0, 2\\pi)$: $x = 0, \\pi$ from the first, and $x = \\pi$ from the second. The combined solution set is $\\{0, \\pi\\}$.]@

**A critical warning about division.** It is tempting to "simplify" $\\sin(x)\\tan(x) = \\sin(x)$ by dividing both sides by $\\sin(x)$. This discards the solutions where $\\sin(x) = 0$. The correct approach is to rearrange to $\\sin(x)\\tan(x) - \\sin(x) = 0$, factor as $\\sin(x)[\\tan(x) - 1] = 0$, and solve each factor. Dividing by a trigonometric expression is valid only if that expression is provably nonzero — and in an equation where any value of $x$ might be a solution, this condition is rarely guaranteed.

@academic[punchline:Move every term to one side and factor: each factor becomes a basic equation, while dividing by one throws solutions away.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Equations Requiring Identity Substitution`,
    content: `When an equation involves more than one trigonometric function, a direct solution is usually impossible. The strategy is to use an [identity](!/trigonometry/identities) to rewrite the equation in terms of a single function, then solve.

The Pythagorean identity is the most common tool. Consider:

@academic[formula_callout:Equations Requiring Identity Substitution
$$\\sin^2(x) + \\cos(x) = 1$$]@

Replace $\\sin^2(x)$ with $1 - \\cos^2(x)$:

@academic[formula_callout:Equations Requiring Identity Substitution
$$1 - \\cos^2(x) + \\cos(x) = 1 \\quad \\Rightarrow \\quad -\\cos^2(x) + \\cos(x) = 0$$]@

@academic[formula_callout:Equations Requiring Identity Substitution
$$\\cos(x)[1 - \\cos(x)] = 0$$]@

This gives $\\cos(x) = 0$ or $\\cos(x) = 1$. On $[0, 2\\pi)$: $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ from the first, and $x = 0$ from the second.

Another common scenario involves the identity $\\sec^2(x) = 1 + \\tan^2(x)$:

@academic[formula_callout:Equations Requiring Identity Substitution
$$\\sec^2(x) - \\tan(x) = 3$$]@

Replace $\\sec^2(x)$:

@academic[formula_callout:Equations Requiring Identity Substitution
$$1 + \\tan^2(x) - \\tan(x) = 3 \\quad \\Rightarrow \\quad \\tan^2(x) - \\tan(x) - 2 = 0$$]@

This is a quadratic in $\\tan(x)$, solvable by factoring or the quadratic formula.

The double angle [formulas](!/trigonometry/formulas) are another frequent source of substitution. An equation containing $\\cos(2x)$ alongside $\\sin(x)$ can be converted using $\\cos(2x) = 1 - 2\\sin^2(x)$, producing a quadratic in $\\sin(x)$. The choice of which identity to apply depends on which functions are present and which substitution produces a single-variable expression.

@academic[pitfall,aside:true,width:35%:Reading cos(2x) as 2cos(x)
Replacing $\\cos(2x)$ by $2\\cos(x)$ turns $\\cos(2x) = \\sin(x)$ into $\\tan(x) = 2$, whose roots fail the original. With $\\cos(2x) = 1 - 2\\sin^2(x)$ it becomes $(2\\sin x - 1)(\\sin x + 1) = 0$, so $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}$ on $[0, 2\\pi)$.
[Read more](!#pitfall-reading-cos-2x-as-2cos-x)]@

Not every identity substitution leads to a cleaner equation. If one substitution creates a more complicated expression, try a different form. The three versions of $\\cos(2\\theta)$ — $\\cos^2\\theta - \\sin^2\\theta$, $2\\cos^2\\theta - 1$, and $1 - 2\\sin^2\\theta$ — each serve different purposes depending on whether the target variable is sine or cosine.

@academic[punchline:Use an identity to leave one function of one angle; only then do the basic solving steps apply.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Quadratic-Type Trigonometric Equations`,
    content: `An equation that is quadratic in a trigonometric function — for example, $2\\sin^2(x) - \\sin(x) - 1 = 0$ — is solved by treating the trigonometric expression as a temporary variable.

Let $u = \\sin(x)$. The equation becomes:

@academic[formula_callout:Quadratic-Type Trigonometric Equations
$$2u^2 - u - 1 = 0$$]@

Factor: $(2u + 1)(u - 1) = 0$, giving $u = -\\frac{1}{2}$ or $u = 1$.

Now solve each:

- $\\sin(x) = -\\frac{1}{2}$: on $[0, 2\\pi)$, $x = \\frac{7\\pi}{6}$ and $x = \\frac{11\\pi}{6}$.
- $\\sin(x) = 1$: on $[0, 2\\pi)$, $x = \\frac{\\pi}{2}$.

The complete solution set on $[0, 2\\pi)$ is $\\left\\{\\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\right\\}$.

When factoring is not obvious, the quadratic formula applies:

@academic[formula_callout:Quadratic-Type Trigonometric Equations
$$u = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$]@

@academic[pitfall,aside:true,width:35%:Dropping the negative square root
Solving $4\\sin^2(x) = 1$ as $\\sin(x) = \\frac{1}{2}$ keeps only $\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$. The root is $\\sin(x) = \\pm\\frac{1}{2}$, which adds $\\frac{7\\pi}{6}$ and $\\frac{11\\pi}{6}$ for four solutions on $[0, 2\\pi)$.
[Read more](!#pitfall-dropping-the-negative-square-root)]@

After finding the values of $u$, check whether each falls within the range of the relevant function. For sine and cosine, reject any $|u| > 1$ — these correspond to no solution. For tangent, any real value of $u$ is valid. This check is a consequence of [boundedness](!/trigonometry/properties) and prevents reporting nonexistent solutions.

Quadratic-type equations often arise after identity substitution. An equation that initially involves both $\\sin(x)$ and $\\cos(x)$ may reduce to a quadratic in one function after a Pythagorean substitution. The two-step process — identity substitution followed by quadratic solving — is one of the most common patterns in trigonometric equation solving.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Equations with Multiple Angles`,
    content: `When the argument of the trigonometric function is a multiple of the variable — $\\sin(2x) = a$, $\\cos(3x) = a$, $\\tan\\left(\\frac{x}{2}\\right) = a$ — the solving process adds an extra step: solve for the inner argument first, then recover $x$.

@academic[example:Example
Solve $\\sin(2x) = \\frac{\\sqrt{3}}{2}$ on $[0, 2\\pi)$.

Let $u = 2x$. The equation $\\sin(u) = \\frac{\\sqrt{3}}{2}$ has solutions:

$$u = \\frac{\\pi}{3} + 2n\\pi \\quad \\text{or} \\quad u = \\frac{2\\pi}{3} + 2n\\pi$$

Since $u = 2x$, divide by 2:

$$x = \\frac{\\pi}{6} + n\\pi \\quad \\text{or} \\quad x = \\frac{\\pi}{3} + n\\pi$$

Now find which values fall in $[0, 2\\pi)$:

- $x = \\frac{\\pi}{6}$ ($n=0$), $x = \\frac{\\pi}{6} + \\pi = \\frac{7\\pi}{6}$ ($n=1$)
- $x = \\frac{\\pi}{3}$ ($n=0$), $x = \\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}$ ($n=1$)

Four solutions: $\\left\\{\\frac{\\pi}{6}, \\frac{\\pi}{3}, \\frac{7\\pi}{6}, \\frac{4\\pi}{3}\\right\\}$.]@

The critical point: the factor of 2 in the argument doubles the number of solutions within a $2\\pi$ interval. A factor of 3 would triple it.

@academic[fact,id:sin-nx-solutions:sin(nx) = a has up to 2n solutions
An equation with one sine looks like it should have the usual two solutions per turn. $\\sin(nx)$ has period $\\frac{2\\pi}{n}$, so it runs through $n$ full cycles on $[0, 2\\pi)$, and each cycle meets the level $a$ twice when $|a| < 1$.
---
builton: Period | /trigonometry/definitions#period
summary: Up to $2n$ solutions on $[0, 2\\pi)$ for $|a| < 1$.]@

This multiplication is the most common source of missed solutions — students who solve for $u$ but forget to generate all valid $x$ values within the target interval.

When the interval for $x$ is $[0, 2\\pi)$ and the argument is $2x$, the effective interval for $u$ is $[0, 4\\pi)$. For $3x$, it becomes $[0, 6\\pi)$. Always determine the $u$-interval before listing solutions — otherwise, solutions from later periods will be overlooked.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Extraneous Solutions`,
    content: `Certain solving techniques — most notably squaring both sides — can produce values that satisfy the transformed equation but not the original. These are extraneous solutions, and they must be identified and discarded.

@academic[example:Example
Solve $\\sin(x) + \\cos(x) = 1$.

Square both sides:

$$\\sin^2(x) + 2\\sin(x)\\cos(x) + \\cos^2(x) = 1$$

Using $\\sin^2(x) + \\cos^2(x) = 1$:

$$1 + 2\\sin(x)\\cos(x) = 1 \\quad \\Rightarrow \\quad 2\\sin(x)\\cos(x) = 0 \\quad \\Rightarrow \\quad \\sin(2x) = 0$$

So $2x = n\\pi$, giving $x = \\frac{n\\pi}{2}$. On $[0, 2\\pi)$: $x = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}$.

Now check each in the original equation $\\sin(x) + \\cos(x) = 1$:

- $x = 0$: $0 + 1 = 1$ ✓
- $x = \\frac{\\pi}{2}$: $1 + 0 = 1$ ✓
- $x = \\pi$: $0 + (-1) = -1 \\neq 1$ ✗
- $x = \\frac{3\\pi}{2}$: $-1 + 0 = -1 \\neq 1$ ✗

Only $x = 0$ and $x = \\frac{\\pi}{2}$ are valid. The squaring step introduced two extraneous solutions where $\\sin(x) + \\cos(x) = -1$ — the negative square root that squaring fails to distinguish from the positive.]@

Extraneous solutions arise whenever a non-reversible operation is applied:

- **Squaring** does not distinguish $a$ from $-a$.
- **Multiplying by a variable expression** may introduce solutions where that expression is zero.
- **Certain identity substitutions** may change the effective domain.

The safeguard is straightforward: **always substitute solutions back into the original equation.** This verification step is not optional — it is an integral part of the solving process whenever squaring or other non-reversible steps have been used.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the general solution formulas of the page in four rows. Each row names the kind of equation, gives the formula that produces all of its solutions, and states when solutions exist, with a line on what the formula does and a link to the section that explains it.

The first three rows solve the basic sine, cosine and tangent equations. Sine and cosine need a value between minus one and one and give two solutions in every period, while tangent accepts any value and gives one. The last row is the quadratic formula, used after a substitution turns an equation into a quadratic in one function.`,
    before: ``,
    after: `Each formula hands back infinitely many angles, one family for each integer. To answer a question on a given interval, list the members of the family that fall inside it, and check the range condition first so that impossible equations are dropped at once.`,
    link: '',
  },
  obj16: {
    title: `Common Pitfalls`,
    content: `Seven mistakes come up again and again when solving trigonometric equations. Five are marked where they happen in the sections above; the other two, dividing by a trigonometric factor and missing multiple-angle solutions, are described in their own sections. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Five of the seven slips lose solutions: a sine equation has two solutions in each turn, tangent repeats every $\\pi$, dividing by $\\sin(x)$ drops the solutions of $\\sin(x) = 0$, a square root has two signs, and the inner angle $2x$ runs through two turns. The other two give wrong solutions: the second cosine solution lies in Quadrant IV, and $\\cos(2x)$ is not $2\\cos(x)$. Counting the solutions a turn must hold, and substituting each answer into the original equation, catches every slip.`,
    link: ``,
  },
    obj10:{
      title:`Summary: Approach by Equation Form`,
      content:`Every trigonometric equation on this page eventually reduces to a basic equation $\\sin x = a$, $\\cos x = a$, or $\\tan x = a$ — what differs is the path. The capstone table below collects the equation forms encountered above, the first move that gets each one onto a productive track, and what to do once the reduction is complete.`,
      before:``,
      after:``,
      link:'',

    },
    obj11:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',

    },
    obj12:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',

    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',

    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',

    },


    obj15:{

      title:``,
      content:``,
      before:``,
      after:``,
      link:'',

    },

    faq: {
      title: `Trigonometric Equations FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: `Solving for Unknown Angles`,
  content: `A trigonometric equation is an equation in which the unknown appears inside a trigonometric function: $\\sin(x) = \\frac{1}{2}$, $2\\cos^2(x) - 1 = 0$, $\\tan(3x) = -1$. Unlike [identities](!/trigonometry/identities), which hold for every angle, an equation is satisfied only by specific values — and the challenge is to find them all. The word "all" is critical, because for equations like these periodicity guarantees that if one solution exists, infinitely many do. The angle $x = \\frac{\\pi}{6}$ satisfies $\\sin(x) = \\frac{1}{2}$, but so does $x = \\frac{5\\pi}{6}$, and so does $x = \\frac{\\pi}{6} + 2\\pi$, and $x = \\frac{5\\pi}{6} + 2\\pi$, and every other angle obtained by adding integer multiples of $2\\pi$ to either of these.

Managing this infinity is what distinguishes trigonometric equation solving from solving polynomial or rational equations. Two formats are standard: the general solution, which captures every solution using a parameter $n \\in \\mathbb{Z}$, and the restricted solution, which lists only those solutions within a specified interval — typically $[0, 2\\pi)$ or $[0°, 360°)$. The tools required include the [unit circle](!/trigonometry/unit-circle) (for reading solutions geometrically), [inverse trigonometric functions](!/trigonometry/inverse-functions) (for computing principal values), [identities](!/trigonometry/identities) (for rewriting multi-function equations), and [formulas](!/trigonometry/formulas) (for handling double angles, half angles, and other compound arguments). The [properties](!/trigonometry/properties) of the trigonometric functions — particularly periodicity and boundedness — govern when solutions exist and how many there are.`,
};




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figure, drawn by curveFeature. Uses the section's own example.
  const cfMultipleAngles = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'pair', title: 'Doubling the angle doubles the solutions',
    xRange: [0, 2 * Math.PI], yRange: [-1.35, 1.55],
    panels: [
      { title: 'sin x = \u221a3/2  \u2192  2 solutions', curves: [{ fn: 'sin' }],
        marks: [{ type: 'hline', at: Math.sqrt(3) / 2, color: 'negation' },
                { type: 'points', at: [Math.PI / 3, 2 * Math.PI / 3], color: 'resultStroke', r: 4.5 }] },
      { title: 'sin 2x = \u221a3/2  \u2192  4 solutions', curves: [{ fn: 'sin', B: 2 }],
        marks: [{ type: 'hline', at: Math.sqrt(3) / 2, color: 'negation' },
                { type: 'points', at: [Math.PI / 6, Math.PI / 3, 7 * Math.PI / 6, 4 * Math.PI / 3], color: 'resultStroke', r: 4.5 }] },
    ],
  };

  const conceptIntroFigures = {
    countTable: ciCountTable,
  };

  const demoUnits = {
    general: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sin,
      caption: 'y = sin x repeats every 2&#960;',
      text: 'Any horizontal line between &#8722;1 and 1 cuts this wave twice in every period, and the cuts recur every 2&#960; in both directions: that is why one solution always brings infinitely many with it, and why the general solution carries an integer n. The marker at 60&#176; is one of the crossings for the line y = &#8730;3/2. Follow the wave through several periods on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    twoSolutions: demoUnitFrame({
      svg: [unitCircleDiagrams.specials[30], unitCircleDiagrams.specials[150]],
      caption: 'sin 30&#176; = sin 150&#176; = 1/2',
      text: 'Both hover boxes show the same y-coordinate, 1/2: the two points sit at the same height on opposite sides of the y-axis, one at the reference angle 30&#176; in Quadrant I and one at 180&#176; &#8722; 30&#176; in Quadrant II. Those are the two solutions of sin&#8201;x = 1/2 in one turn of the circle; every other solution is one of these plus full turns. Hover the mirrored pair for any height on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    tanPeriod: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.tan,
      caption: 'y = tan x: one crossing per branch',
      text: 'Every branch climbs through all real values exactly once, so a horizontal line at any height a meets the curve once per branch and the branches are &#960; apart: tan&#8201;x = a has exactly one solution per period of &#960;, whatever a is. The marker at 60&#176; is the crossing for a = &#8730;3. Pick any height and count the crossings on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    multipleAngles: demoUnitFrame({
      svg: renderCurveFeature(cfMultipleAngles),
      caption: 'Same line, same interval, twice the crossings',
      text: 'Doubling the angle squeezes two full cycles into the interval that held one, so the same horizontal line is crossed twice as often. The four marked points are exactly the four solutions listed above &#8212; and the two a hurried solver finds are only the first half of them.',
    }),
  };

  // DecisionMaker + DecisionWalker (obj10): trig-equation-decision
  const trigEquationDecision = {
    header: {
      kicker: 'trigonometric equations',
      title: 'What is the first move?',
      lede: 'Check the equation against each form in turn; the first match gives the first move.',
    },
    start: 'product',
    nodes: {
      product: { question: 'A product equal to 0?', hint: 'already factored', answers: [
        { label: 'yes', to: 'split' },
        { label: 'no', to: 'mixed' },
      ] },
      mixed: { question: 'Two or more functions mixed?', answers: [
        { label: 'yes', to: 'identity' },
        { label: 'no', to: 'quad' },
      ] },
      quad: { question: 'Quadratic in a single function?', answers: [
        { label: 'yes', to: 'subst' },
        { label: 'no', to: 'multi' },
      ] },
      multi: { question: 'A multiple angle nx?', answers: [
        { label: 'yes', to: 'angle' },
        { label: 'no', to: 'square' },
      ] },
      square: { question: 'Needs squaring to reach one function?', answers: [
        { label: 'yes', to: 'squared' },
        { label: 'no', to: 'basic' },
      ] },
    },
    outcomes: {
      split: { title: 'Set each factor to 0', action: 'solve each basic equation, then take the union', link: { label: 'Algebraic manipulation', href: '/trigonometry/equations#5' } },
      identity: { title: 'Apply an identity', action: 'Pythagorean, double-angle or another identity gives one function', link: { label: 'Identity substitution', href: '/trigonometry/equations#6' } },
      subst: { title: 'Substitute u = sin x', action: 'factor or use the quadratic formula; reject u outside the range', link: { label: 'Quadratic type', href: '/trigonometry/equations#7' } },
      angle: { title: 'Let u = nx', action: 'solve in u, divide by n; up to 2n solutions on [0, 2π)', link: { label: 'Multiple angles', href: '/trigonometry/equations#8' } },
      squared: { title: 'Square, then check', action: 'substitute every candidate into the original to discard extraneous values', tone: 'stop', link: { label: 'Extraneous solutions', href: '/trigonometry/equations#9' } },
      basic: { title: 'Basic equation', action: 'check |a| against the range, find the reference angle, apply the quadrant rule', tone: 'done', link: { label: 'Basic sine equations', href: '/trigonometry/equations#2' } },
    },
    last: [{ label: 'Every route', text: 'ends at a basic equation sin x = a, cos x = a or tan x = a, then the general solution.' }],
  };

  // ComparisonTable2 (obj1): general-restricted-solutions
  const generalRestrictedComparison = {
    kicker: 'trigonometric equations',
    title: 'General and restricted solutions, side by side',
    intro: 'The same solutions, written for different questions.',
    tallyLabel: 'compared',
    subjects: [
      { name: 'General solution' },
      { name: 'Restricted solution' },
    ],
    features: [
      { label: 'What it lists', values: ['every solution, in one expression with an integer $n$', 'only the solutions inside a given interval'] },
      { label: 'Example: sine equals one half', values: ['$x = \\frac{\\pi}{6} + 2n\\pi$ or $x = \\frac{5\\pi}{6} + 2n\\pi$', 'on $[0, 2\\pi)$: $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$'] },
      { label: 'Asked for when', values: ['the problem says "solve" or "find all solutions"', 'an interval is given'] },
    ],
    footnote: 'Sine and cosine give two solutions per period $2\\pi$ when $|a| < 1$; tangent gives one per period $\\pi$.',
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'keeping-only-the-calculator-value', name: `Keeping only the calculator value`, errorAt: 0,
        what: `The inverse sine of $a$ is taken as the whole answer to $\\sin(x) = a$. The inverse function returns one angle, but the equation has two solutions in every period when $|a| < 1$.`,
        wrong: [`$\\sin(x) = 0.6$ gives $x = \\arcsin(0.6) \\approx 0.644$, and that is reported as the solution on $[0, 2\\pi)$.`],
        right: [`The reference angle is $\\alpha \\approx 0.644$. Sine is positive, so the solutions lie in Quadrants I and II: $x \\approx 0.644$ and $x = \\pi - 0.644 \\approx 2.498$.`],
        why: `The calculator shows a single number, and it looks like the end of the computation. The inverse sine only ever answers from $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, so it cannot show the Quadrant II angle.`,
        check: `Count before finishing. For $|a| < 1$ a sine equation has exactly two solutions on $[0, 2\\pi)$; one answer means one is missing. Here $\\sin(2.498) \\approx 0.6$ confirms the second.` },
      { id: 'using-the-sine-partner-for-cosine', name: `Using the sine partner for cosine`, errorAt: 0,
        what: `The second solution of a cosine equation is written as $\\pi - \\alpha$, the partner that belongs to sine.`,
        wrong: [`$\\cos(x) = \\frac{1}{2}$ has $\\alpha = \\frac{\\pi}{3}$, and the solutions are given as $\\frac{\\pi}{3}$ and $\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$.`],
        right: [`Cosine is positive in Quadrants I and IV, so the solutions are $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$.`],
        why: `Sine equations are usually met first, and the pair $\\alpha$, $\\pi - \\alpha$ is carried over without asking which quadrants cosine is positive in.`,
        check: `Substitute each answer. $\\cos\\left(\\frac{2\\pi}{3}\\right) = -\\frac{1}{2}$, not $\\frac{1}{2}$, while $\\cos\\left(\\frac{5\\pi}{3}\\right) = \\frac{1}{2}$.` },
      { id: 'stepping-by-2n-for-tangent', name: `Stepping by 2nπ for tangent`, errorAt: 0,
        what: `The general solution of a tangent equation is written with the step $2n\\pi$, as for sine and cosine. Tangent has period $\\pi$, so every second solution is lost.`,
        wrong: [`$\\tan(x) = 1$ gives $x = \\frac{\\pi}{4} + 2n\\pi$, so on $[0, 2\\pi)$ the only answer is $\\frac{\\pi}{4}$.`],
        right: [`$x = \\frac{\\pi}{4} + n\\pi$. On $[0, 2\\pi)$, $n = 0$ gives $\\frac{\\pi}{4}$ and $n = 1$ gives $\\frac{5\\pi}{4}$.`],
        why: `$2n\\pi$ is the step in most general solutions a learner writes, and it is added out of habit.`,
        check: `A tangent equation has exactly one solution in each interval of length $\\pi$, so two on $[0, 2\\pi)$. Also $\\tan\\left(\\frac{5\\pi}{4}\\right) = 1$ confirms the missing one.` },
      { id: 'dividing-by-a-trigonometric-factor', name: `Dividing by a trigonometric factor`, errorAt: 0,
        what: `Both sides of an equation are divided by a factor such as $\\sin(x)$ to simplify it. Every solution where that factor is zero disappears.`,
        wrong: [`$\\sin(x)\\tan(x) = \\sin(x)$ is divided by $\\sin(x)$ to get $\\tan(x) = 1$, so on $[0, 2\\pi)$ the answers are $\\frac{\\pi}{4}$ and $\\frac{5\\pi}{4}$.`],
        right: [`$\\sin(x)\\tan(x) - \\sin(x) = 0$ factors as $\\sin(x)[\\tan(x) - 1] = 0$. Then $\\sin(x) = 0$ gives $x = 0, \\pi$ and $\\tan(x) = 1$ gives $x = \\frac{\\pi}{4}, \\frac{5\\pi}{4}$: four solutions in all.`],
        why: `Cancelling a common factor is the standard way to simplify in algebra, and a trigonometric factor does not look like something that can be zero.`,
        check: `Before dividing, solve "divisor $= 0$" and test those values in the original equation. At $x = 0$, both sides are $0$, so $0$ is a solution the division would have lost.` },
      { id: 'reading-cos-2x-as-2cos-x', name: `Reading cos(2x) as 2cos(x)`, errorAt: 0,
        what: `The $2$ inside $\\cos(2x)$ is moved outside the function, as if cosine were multiplied through like a bracket.`,
        wrong: [`$\\cos(2x) = \\sin(x)$ becomes $2\\cos(x) = \\sin(x)$, so $\\tan(x) = 2$ and $x \\approx 1.107$ or $x \\approx 4.249$.`],
        right: [`With $\\cos(2x) = 1 - 2\\sin^2(x)$ the equation is $2\\sin^2(x) + \\sin(x) - 1 = 0$, which factors as $(2\\sin x - 1)(\\sin x + 1) = 0$. Then $\\sin(x) = \\frac{1}{2}$ gives $\\frac{\\pi}{6}, \\frac{5\\pi}{6}$ and $\\sin(x) = -1$ gives $\\frac{3\\pi}{2}$.`],
        why: `$\\cos(2x)$ is read as cosine times $2x$, and a factor is pulled out as in ordinary algebra. Cosine is a function, not a multiplier, so its argument cannot be split this way.`,
        check: `Test one value. At $x = \\frac{\\pi}{3}$, $\\cos(2x) = -\\frac{1}{2}$ but $2\\cos(x) = 1$. The wrong roots also fail: at $x \\approx 1.107$, $\\cos(2x) \\approx -0.6$ while $\\sin(x) \\approx 0.894$.` },
      { id: 'dropping-the-negative-square-root', name: `Dropping the negative square root`, errorAt: 0,
        what: `An equation with a squared function is solved by taking the square root of both sides, and only the positive root is kept.`,
        wrong: [`$4\\sin^2(x) = 1$ gives $\\sin^2(x) = \\frac{1}{4}$, then $\\sin(x) = \\frac{1}{2}$, so $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$.`],
        right: [`$\\sin(x) = \\pm\\frac{1}{2}$. The positive value gives $\\frac{\\pi}{6}, \\frac{5\\pi}{6}$ and the negative value gives $\\frac{7\\pi}{6}, \\frac{11\\pi}{6}$: four solutions on $[0, 2\\pi)$.`],
        why: `The square root symbol means the positive root, and the step from $\\sin^2(x)$ to $\\sin(x)$ is written as if it were that symbol.`,
        check: `Treat the equation as quadratic in $u = \\sin(x)$. $4u^2 - 1 = 0$ factors as $(2u - 1)(2u + 1) = 0$, which shows both roots at once.` },
      { id: 'stopping-at-one-turn-for-the-inner-angle', name: `Stopping at one turn for the inner angle`, errorAt: 0,
        what: `In an equation like $\\sin(2x) = a$ on $[0, 2\\pi)$, the solutions for $u = 2x$ are taken only from $[0, 2\\pi)$ and then halved, so every $x$ found lies in $[0, \\pi)$.`,
        wrong: [`$\\sin(2x) = \\frac{1}{2}$ gives $u = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$, so $x = \\frac{\\pi}{12}, \\frac{5\\pi}{12}$.`],
        right: [`$x \\in [0, 2\\pi)$ means $u \\in [0, 4\\pi)$, so $u = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{13\\pi}{6}, \\frac{17\\pi}{6}$ and $x = \\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12}$.`],
        why: `The interval in the problem belongs to $x$, but it is applied to $u$ out of habit, since basic equations are always solved on $[0, 2\\pi)$.`,
        check: `$\\sin(2x) = a$ with $|a| < 1$ has four solutions on $[0, 2\\pi)$. If all the answers lie in the first half of the interval, the second turn of $u$ was skipped.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Equation', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'when', label: 'Has solutions when' },
    ],
    rows: [
      { name: 'Sine equation', formula: '$\\sin\\theta = k \\implies \\theta = (-1)^n \\arcsin k + n\\pi$', when: '$-1 \\leq k \\leq 1$',
        sub: 'Every solution, for every integer $n$: the alternating sign folds both branches into one expression, as [basic sine equations](!#2) shows.' },
      { name: 'Cosine equation', formula: '$\\cos\\theta = k \\implies \\theta = \\pm\\arccos k + 2n\\pi$', when: '$-1 \\leq k \\leq 1$',
        sub: 'Cosine is even, so the two solutions in each period are plus and minus the same angle; see [basic cosine equations](!#3).' },
      { name: 'Tangent equation', formula: '$\\tan\\theta = k \\implies \\theta = \\arctan k + n\\pi$', when: 'every real $k$',
        sub: 'One solution in each period of $\\pi$, so the step is $n\\pi$ and not $2n\\pi$, from [basic tangent equations](!#4).' },
      { name: 'Quadratic in one function', formula: '$\\displaystyle u = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', when: 'for sine or cosine, only the values with $|u| \\leq 1$ count',
        sub: 'After the substitution $u = \\sin(x)$, it gives the values of $u$ when factoring is not obvious, as [quadratic-type equations](!#7) explains.' },
    ],
  };

  const cosineEquationSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\cos(x) = -\\frac{1}{2}$',
      rows: [
        { step: 'Find the reference angle $\\alpha = \\arccos(|a|)$', example: '$\\alpha = \\arccos\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{3}$' },
        { step: 'Choose the quadrants from the sign of $a$', stepSub: 'Cosine is positive in Quadrants I and IV, negative in Quadrants II and III', example: 'Negative: Quadrants II and III' },
        { step: 'Write the solutions within one period', example: '$x = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$ or $x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$' },
        { step: 'For the general solution, add $2n\\pi$ to each', example: '$x = \\frac{2\\pi}{3} + 2n\\pi$ or $x = \\frac{4\\pi}{3} + 2n\\pi$' },
      ],
    },
  };

  const sineEquationSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\sin(x) = -\\frac{\\sqrt{3}}{2}$',
      rows: [
        { step: 'Find the reference angle $\\alpha = \\arcsin(|a|)$', example: '$\\alpha = \\arcsin\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{3}$' },
        { step: 'Determine the quadrants', stepSub: 'Sine is positive in Quadrants I and II, negative in Quadrants III and IV', example: 'Negative: Quadrants III and IV' },
        { step: 'Write the solutions within one period', example: '$x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$ or $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$' },
        { step: 'Write the general solution', stepSub: 'Add $2n\\pi$ to each', example: '$x = \\frac{4\\pi}{3} + 2n\\pi$ or $x = \\frac{5\\pi}{3} + 2n\\pi$' },
      ],
    },
  };

   return {
      props:{
        pageTheorems,
    sineEquationSteps,
    cosineEquationSteps,
    formulaSummaryData,
    pitfallData,
    generalRestrictedComparison,
    trigEquationDecision,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj4Table,
         obj9Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Trigonometric Equations | Learn Math Class",
        description: "Learn to solve trigonometric equations: isolate the function, find reference angles, generate all solutions, and handle quadratic and multiple-angle equations.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/equations",
         name: "Trigonometric Equations"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function EquationsPage({ pageTheorems,  sineEquationSteps, cosineEquationSteps, formulaSummaryData, pitfallData,generalRestrictedComparison, trigEquationDecision, seoData,sectionsContent , introContent, obj4Table, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Solving an equation usually ends with a short list of numbers.`,
        content: [
          `Compare a quadratic equation with a sine equation.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `x² = 1/4 has two solutions; sin x = 1/2 has infinitely many.`,
        content: [
          ciTable('countTable'),
          `Every $2\\pi$ the sine curve repeats, and both of its solutions repeat with it.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `A periodic function repeats its solutions, so the full answer is a pattern, not a list.`,
        content: [
          `Because trigonometric functions are periodic, any equation built only from trigonometric functions of $x$ and its whole-number multiples that has at least one solution has infinitely many. The general solution captures all of them in a compact expression parameterized by an integer $n$.`,
          `The condition $n \\in \\mathbb{Z}$ reads '$n$ ranges over the integers' — $\\mathbb{Z}$ is one of the standard [set symbols](!/math-symbols/set-theory) that appears in every general solution.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **general solution** of a trigonometric equation describes every solution at once, as families $x = x_0 + nP$ with $n$ ranging over the integers; a **restricted solution** lists only the solutions inside a given interval.`,
        formula: [
          `For example, $\\sin(x) = \\frac{1}{2}$ has two solutions per period of $2\\pi$: $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$. The general solution is:`,
          `@academic[formula_callout:General Solutions vs Restricted Solutions
$$x = \\frac{\\pi}{6} + 2n\\pi \\quad \\text{or} \\quad x = \\frac{5\\pi}{6} + 2n\\pi, \\quad n \\in \\mathbb{Z}$$]@`,
        ],
        footer: `So $\\sin(x) = \\frac{1}{2}$ has general solution $x = \\frac{\\pi}{6} + 2n\\pi$ or $x = \\frac{5\\pi}{6} + 2n\\pi$, and restricted solution $\\frac{\\pi}{6}, \\frac{5\\pi}{6}$ on $[0, 2\\pi)$.`,
      },
      {
        id: 'kind',
        lead: `How many solutions each period holds depends on the function and the value.`,
        content: [
          `For tangent, which has period $\\pi$ and only one solution per period, the general solution is more compact. If $\\tan(x) = 1$, the principal solution is $x = \\frac{\\pi}{4}$, and the general solution is:`,
          `@academic[formula_callout:General Solutions vs Restricted Solutions
$$x = \\frac{\\pi}{4} + n\\pi, \\quad n \\in \\mathbb{Z}$$]@`,
          `The number of solutions per period depends on the function and the value. Sine and cosine equations with $|a| < 1$ have two solutions per period of $2\\pi$. When $|a| = 1$, there is one (at the extreme of the function). Tangent and cotangent equations have exactly one solution per period of $\\pi$. These counts multiply when the argument is a multiple angle — $\\sin(2x) = a$ has up to four solutions per $2\\pi$ interval, $\\sin(3x) = a$ has up to six, and so on.`,
          <div key={'unit-general'} dangerouslySetInnerHTML={{ __html: demoUnits.general }} />,
          `Restricting to an interval simply selects which of these infinitely many crossings to report.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The problem statement decides which of the two formats to give.`,
        content: [
          `A restricted solution lists only the solutions within a specified interval — most commonly $[0, 2\\pi)$ or $[0°, 360°)$. For $\\sin(x) = \\frac{1}{2}$ on $[0, 2\\pi)$, the answer is simply $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$.`,
          `The problem statement determines which format is required. When no interval is specified and the problem says "find all solutions" or "solve," a general solution is expected. When an interval is given, only those solutions falling within it should be listed.`,
          `The two formats side by side, with the example from this section.`,
          <DiagramFrameV2
            key={'obj1-comparison'}
            id="general-restricted-solutions"
            title="General and restricted solutions, side by side"
            source="/trigonometry/equations"
          >
            <ComparisonTable2 data={generalRestrictedComparison} />
          </DiagramFrameV2>,
          `The restricted solution is the general one with $n$ chosen: here $n = 0$ is the only integer that keeps both families inside $[0, 2\\pi)$. The problem statement decides which format to give.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers basic sine, cosine and tangent equations, equations needing algebra or identity substitution, quadratic-type equations, multiple angles, extraneous solutions, common pitfalls and a summary by equation form.`,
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
          sectionsContent.obj0.after,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the solutions of a trig equation in an interval](!/trigonometry/equations/methods/equations-on-interval) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to write the general solution of a trig equation](!/trigonometry/equations/methods/general-solution) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-sin-equation-solvable'} id="sin-equation-solvable" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule4,
          <Theorem key={'thm-sin-equation-general-solution'} id="sin-equation-general-solution" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
                  <div key={'unit-twoSolutions'} dangerouslySetInnerHTML={{ __html: demoUnits.twoSolutions }} />,
          `The sign of a only decides which pair of quadrants hosts the two points; the mirror relationship is the same.`,
          <DiagramFrame key={'obj2-procedure'} id="sine-equation-steps" title="The four steps on one equation"
            source="/trigonometry/equations" related={false}
            before={"The four steps on the equation from this section's example. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={sineEquationSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a basic trig equation](!/trigonometry/equations/methods/basic-trig-equations) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-cos-equation-general-solution'} id="cos-equation-general-solution" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
          <DiagramFrame key={'obj3-procedure'} id="cosine-equation-steps" title="The four steps on one equation"
            source="/trigonometry/equations" related={false}
            before={"The four steps on the equation from this section's example. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={cosineEquationSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },

    // obj4: prose + basic-equation comparison table (synthesizes obj2-obj4: sin/cos/tan)
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-tan-equation-general-solution'} id="tan-equation-general-solution" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
          <DiagramFrameV2
            key={'feature-matrix-equations-solving-basic-tangent-equations-matrix'}
            id="equations-solving-basic-tangent-equations-matrix"
            title="Solving Basic Tangent Equations"
            source="/trigonometry/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrameV2>,
                  <div key={'unit-tanPeriod'} dangerouslySetInnerHTML={{ __html: demoUnits.tanPeriod }} />,
          `The shorter period is why the general solution for tangent adds n&#960; rather than 2n&#960;.`,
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
            sheet={trigonometryNotationSheet}
            current={'/trigonometry/equations'}
          />,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a trig equation by factoring](!/trigonometry/equations/methods/factoring-trig-equations) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a trig equation using identities](!/trigonometry/equations/methods/equations-with-identities) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a quadratic trig equation](!/trigonometry/equations/methods/quadratic-trig-equations) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-multipleAngles'} dangerouslySetInnerHTML={{ __html: demoUnits.multipleAngles }} />,
          `Widening the interval for $u$ to $[0, 4\\pi)$ before solving is what guarantees none are missed.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a trig equation with a multiple angle](!/trigonometry/equations/methods/multiple-angle-equations) →@`,
        ]
    },

    // obj9: prose + extraneous-solutions aggregation table
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrameV2
            key={'feature-matrix-equations-extraneous-solutions-matrix'}
            id="equations-extraneous-solutions-matrix"
            title="Extraneous Solutions"
            source="/trigonometry/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrameV2
            key={'formula-summary'}
            id="trig-equation-formula-summary"
            title="General solution formulas"
            source="/trigonometry/equations"
            related={{ href: '/trigonometry/formulas', label: 'All trigonometry formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="trig-equation-pitfalls"
            title="Common pitfalls in solving trigonometric equations"
            source="/trigonometry/equations"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj10: NEW capstone — approach by equation form
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrameV2
            key={'feature-matrix-equations-summary-approach-equation-form-matrix'}
            id="equations-summary-approach-equation-form-matrix"
            title="Summary: Approach by Equation Form"
            source="/trigonometry/equations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrameV2>,
          `The table reads by form. The map below asks about the forms one at a time, in the order worth checking, so the first yes gives the first move.`,
          <DiagramFrameV2
            key={'obj10-decision'}
            id="trig-equation-decision"
            title="First move for a trigonometric equation"
            source="/trigonometry/equations"
          >
            <DecisionBox data={trigEquationDecision} />
          </DiagramFrameV2>,
          `Only the squaring route can add answers that are not there: after squaring, $\\sin(x) + \\cos(x) = 1$ and $\\sin(x) + \\cos(x) = -1$ become the same equation. That route therefore ends with a check of every candidate in the original equation, as in [extraneous solutions](!#9).`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which method should I use for a trig equation?](!/trigonometry/equations/methods/which-trig-equation-method) →@`,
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
    // {
    //     id:'12',
    //     title:sectionsContent.obj12.title,
    //     link:sectionsContent.obj12.link,
    //     content:[
    //       sectionsContent.obj12.content,
    //     ]
    // },
    // {
    //     id:'13',
    //     title:sectionsContent.obj13.title,
    //     link:sectionsContent.obj13.link,
    //     content:[
    //       sectionsContent.obj13.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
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