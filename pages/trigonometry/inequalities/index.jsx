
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
//     'trigonometric inequalities',
//     'solving trig inequalities',
//     'sin x greater than',
//     'cos x less than',
//     'trig inequality graph method',
//     'unit circle inequality',
//     'interval notation trig',
//     'compound trig inequalities',
//     'trig inequality solution set',
//     'graphical method inequalities',
//     'where is sine positive',
//     'where is cosine negative',
//     'trig inequality number line',
//     'periodic inequality solutions'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — comparison: equation vs inequality (attribute rows)
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Aspect</th>
//       <th style="${tableHeaders.comparison}">Trigonometric equation</th>
//       <th style="${tableHeaders.comparison}">Trigonometric inequality</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solution form</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolated points</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals (or unions of intervals)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Boundary points</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the solution itself</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">endpoints of solution intervals</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Endpoint inclusion</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not a distinction (equality &lt;em&gt;is&lt;/em&gt; the answer)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">open if strict (&gt;, &lt;); closed if non-strict (≥, ≤)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Asymptote handling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function defined at every solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always excluded — function undefined there</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General-solution form</td>
//       <td style="padding: 12px 15px; color: #34495e;">x = a + n·period</td>
//       <td style="padding: 12px 15px; color: #34495e;">(a, b) + n·period (and unions)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — comparison: graphical method vs unit circle method
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Method</th>
//       <th style="${tableHeaders.comparison}">What you draw</th>
//       <th style="${tableHeaders.comparison}">How you read the solution</th>
//       <th style="${tableHeaders.comparison}">Best applied to</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphical</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the function&apos;s curve plus the horizontal line y = a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals where the curve lies above (&gt; a) or below (&lt; a) the line</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any inequality — especially transformed functions A·f(Bx+C)+D and tangent</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Unit circle</td>
//       <td style="padding: 12px 15px; color: #34495e;">a horizontal line y = a (for sine) or vertical line x = a (for cosine) cutting the circle</td>
//       <td style="padding: 12px 15px; color: #34495e;">the arc on the satisfying side; boundary angles read off at intersection points</td>
//       <td style="padding: 12px 15px; color: #34495e;">basic sin / cos inequalities; geometric intuition for boundary angles</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj4 — aggregation: sine cases by value of a × inequality direction
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Range of a</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">sin(x) &gt; a</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">sin(x) ≥ a</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">sin(x) &lt; a</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">sin(x) ≤ a</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 &lt; a &lt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, open endpoints</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, closed endpoints</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, open endpoints</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, closed endpoints</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = π/2 + 2nπ only (isolated points)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x except π/2 + 2nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x except 3π/2 + 2nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 3π/2 + 2nπ only (isolated points)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a &lt; −1</td>
//       <td style="padding: 12px 15px; color: #34495e;">all real x</td>
//       <td style="padding: 12px 15px; color: #34495e;">all real x</td>
//       <td style="padding: 12px 15px; color: #34495e;">no solution</td>
//       <td style="padding: 12px 15px; color: #34495e;">no solution</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — summary capstone: inequality form → approach
//   // Form names link to in-page section anchors.
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Inequality form</th>
//       <th style="${tableHeaders.summary}">First step</th>
//       <th style="${tableHeaders.summary}">Solution structure</th>
//       <th style="${tableHeaders.summary}">Repeats with period</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#2" style="${linkStyle}">Basic</a>: f(x) ⋛ a, |a| &lt; 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve f(x) = a for the boundary angles</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">union of intervals; open or closed by strictness</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π (sin, cos, sec, csc); π (tan, cot)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">Range-edge</a>: f(x) ⋛ ±1 for sin or cos</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compare a to the function&apos;s range [−1, 1]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolated points (at the extrema), all reals, or empty</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π if isolated; n/a if all reals or empty</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">Out-of-range</a>: |a| &gt; 1 for sin or cos</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check whether a lies outside [−1, 1] — no boundary equation needed</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all reals or empty</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n/a</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#6" style="${linkStyle}">Compound</a>: a ⋛ f(x) ⋛ b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve each one-sided inequality separately</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intersection of the two solution sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period of f</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#7" style="${linkStyle}">Transformed</a>: A·f(Bx+C)+D ⋛ a</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate f(·); substitute u = Bx+C and solve in u</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basic-form solution in u, scaled by 1/|B| and shifted; |B| copies per outer period</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period of f scaled by 1/|B|</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="#8" style="${linkStyle}">Reciprocal</a>: 1/f(x) ⋛ a (sec, csc)</td>
//       <td style="padding: 12px 15px; color: #34495e;">split by sign of f(x); take the reciprocal carefully on each branch</td>
//       <td style="padding: 12px 15px; color: #34495e;">intersection of sign condition and reciprocal-form inequality; asymptotes always excluded</td>
//       <td style="padding: 12px 15px; color: #34495e;">period of f</td>
//     </tr>
//   </tbody>
// </table>
// `

//   const faqQuestions = {
//     obj1: {
//       question: "How do you solve a trigonometric inequality?",
//       answer: "First solve the corresponding equation to find the boundary angles where equality holds. Then determine which intervals between these boundary points satisfy the inequality, using either the unit circle or the graph of the function. Express the solution as a union of intervals, and add the period to capture all solutions if a general solution is needed."
//     },
//     obj2: {
//       question: "What is the graphical method for solving trig inequalities?",
//       answer: "Graph the trigonometric function and the constant value on the same axes. The inequality is satisfied wherever the function's graph lies above (for >) or below (for <) the horizontal line. Read the solution intervals directly from the graph by identifying the intersection points and the regions that satisfy the condition."
//     },
//     obj3: {
//       question: "How do you use the unit circle to solve trig inequalities?",
//       answer: "On the unit circle, sinθ corresponds to the y-coordinate and cosθ to the x-coordinate. For an inequality like sinθ > 1/2, draw the horizontal line y = 1/2 and identify the arc where the circle lies above it. The angles corresponding to that arc form the solution. This method gives a geometric view of which angles satisfy the inequality."
//     },
//     obj4: {
//       question: "How do you express trigonometric inequality solutions?",
//       answer: "Solutions within one period are written as open or closed intervals depending on whether the inequality is strict (< or >) or non-strict (≤ or ≥). The general solution adds integer multiples of the period to each interval endpoint. Solutions are typically expressed in interval notation or set-builder notation."
//     },
//     obj5: {
//       question: "What are compound trigonometric inequalities?",
//       answer: "Compound trigonometric inequalities involve two bounds, such as -1/2 ≤ sinx ≤ √3/2. These are solved by finding the solution set for each individual inequality and then taking the intersection. The result is the set of angles where both conditions hold simultaneously, which can be read from the graph or unit circle."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Trigonometric Inequalities",
//       "description": "Learn to solve trigonometric inequalities using graphs and the unit circle. Express solutions in interval notation and handle compound inequalities.",
//       "url": "https://www.learnmathclass.com/trigonometry/inequalities",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
//       "about": { "@type": "Thing", "name": "Trigonometric Inequalities" },
//       "teaches": [
//         "Solving basic trigonometric inequalities",
//         "Using the graph of a trig function to identify solution intervals",
//         "Using the unit circle to determine where functions are positive or negative",
//         "Expressing solutions in interval notation",
//         "Finding general solutions for periodic inequalities",
//         "Solving compound trigonometric inequalities",
//         "Connecting inequality solutions to equation boundary points",
//         "Mapping inequality forms (basic, range-edge, compound, transformed, reciprocal) to their solution approaches"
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
//         { "@type": "ListItem", "position": 3, "name": "Trigonometric Inequalities", "item": "https://www.learnmathclass.com/trigonometry/inequalities" }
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

//     const sectionsContent={

//     obj0: {
//     title: `Key Terms`,
//     content: `
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — geometric tool for reading solution intervals from coordinates
// - [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, used to locate boundary points
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — repeating behavior that extends solution sets across periods
// - [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — boundary angles where some functions are undefined
// - [Amplitude](!/trigonometry/definitions#amplitude) — controls the vertical range of transformed inequalities
// - [Period](!/trigonometry/definitions#period) — determines how many solution intervals appear in a given domain`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//  obj1: {
//     title: `Solutions as Intervals`,
//     content: `The solution to a trigonometric inequality is fundamentally different from the solution to an equation. An equation like $\\sin(x) = \\frac{1}{2}$ produces isolated points: $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$, plus their periodic repetitions. An inequality like $\\sin(x) > \\frac{1}{2}$ produces intervals: the entire stretch of angles between $\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$ (exclusive), plus periodic repetitions.

// This shift from points to intervals is a consequence of continuity. Since sine is continuous, if $\\sin(a) > \\frac{1}{2}$ and $\\sin(b) > \\frac{1}{2}$ and there is no point between $a$ and $b$ where $\\sin(x) = \\frac{1}{2}$, then $\\sin(x) > \\frac{1}{2}$ for every $x$ between $a$ and $b$. The boundary points — the solutions of the corresponding equation — are where the function crosses the threshold, and the intervals between them are where the inequality holds.

// On a restricted interval like $[0, 2\\pi)$, the solution is a finite union of intervals. In general solution form, the pattern repeats: each interval shifts by $2\\pi$ (for sine, cosine, cosecant, secant) or $\\pi$ (for tangent, cotangent) to produce the complete solution set.

// Strict inequalities ($>$, $<$) produce open intervals at the boundary points — the boundary is not included. Non-strict inequalities ($\\geq$, $\\leq$) produce closed intervals at boundary points — the boundary is included (provided the function is defined there). At vertical asymptotes, the interval is always open, since the function is undefined. Open and closed endpoints are exactly what the brackets and parentheses of [interval notation](!/math-symbols/functions) record.

// The two regimes — equation and inequality — contrast on every structural attribute that matters for how the solution is built and written, as the comparison below makes explicit.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Graphical Method`,
//     content: `The graphical method is the most intuitive approach to trigonometric inequalities. It reduces the problem to a visual reading.

// **Step 1: Graph the function.** Sketch or visualize $y = \\sin(x)$ (or whichever function appears in the inequality) over the relevant interval. The key features — zeros, extrema, asymptotes, period — should be familiar from the study of [graphs](!/trigonometry/graphs).

// **Step 2: Draw the boundary line.** Plot the horizontal line $y = a$, where $a$ is the value on the right side of the inequality.

// **Step 3: Identify the intersection points.** These are the solutions of the corresponding equation ($\\sin(x) = a$), which can be found using the techniques from [equation solving](!/trigonometry/equations).

// **Step 4: Read the solution intervals.** For $\\sin(x) > a$: the intervals where the curve lies above the horizontal line. For $\\sin(x) < a$: the intervals where the curve lies below.

// **Example:** Solve $\\cos(x) > \\frac{1}{2}$ on $[0, 2\\pi)$.

// The equation $\\cos(x) = \\frac{1}{2}$ has solutions $x = \\frac{\\pi}{3}$ and $x = \\frac{5\\pi}{3}$ on this interval. The cosine graph starts at $1$ (above $\\frac{1}{2}$), drops to $\\frac{1}{2}$ at $\\frac{\\pi}{3}$, continues below $\\frac{1}{2}$ through the middle of the interval, rises back to $\\frac{1}{2}$ at $\\frac{5\\pi}{3}$, and returns to $1$ at $2\\pi$. The curve is above the line $y = \\frac{1}{2}$ on:

// $$x \\in \\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$$

// The endpoints $\\frac{\\pi}{3}$ and $\\frac{5\\pi}{3}$ are excluded because the inequality is strict ($>$, not $\\geq$). The endpoint $0$ is included because the interval $[0, 2\\pi)$ starts there and $\\cos(0) = 1 > \\frac{1}{2}$.

// The graphical method is especially useful for transformed functions — $2\\sin(3x) - 1 > 0$ is harder to handle algebraically, but sketching the transformed graph and reading off the solution intervals is straightforward once the [transformations](!/trigonometry/graphs) are understood.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Unit Circle Method`,
//     content: `The [unit circle](!/trigonometry/unit-circle) provides a geometric alternative to the graphical method, particularly effective for basic inequalities involving $\\sin(x)$ and $\\cos(x)$.

// **For sine inequalities:** since $\\sin\\theta$ is the $y$-coordinate on the unit circle, the inequality $\\sin(x) > a$ asks: for which angles is the $y$-coordinate above the line $y = a$?

// Draw the horizontal line $y = a$ across the unit circle. It intersects the circle at two points (assuming $|a| < 1$), dividing the circle into two arcs. The arc where points have $y$-coordinates above $a$ is the solution. Reading off the angles at the intersection points gives the interval boundaries.

// **For cosine inequalities:** since $\\cos\\theta$ is the $x$-coordinate, the inequality $\\cos(x) > a$ asks: for which angles is the $x$-coordinate to the right of the vertical line $x = a$?

// Draw the vertical line $x = a$ across the unit circle. The arc to the right of this line gives the solution.

// **Example:** Solve $\\sin(x) \\geq \\frac{\\sqrt{2}}{2}$ on $[0, 2\\pi)$.

// On the unit circle, the horizontal line $y = \\frac{\\sqrt{2}}{2}$ intersects the circle at angles $\\frac{\\pi}{4}$ and $\\frac{3\\pi}{4}$. The arc from $\\frac{\\pi}{4}$ to $\\frac{3\\pi}{4}$ (going counterclockwise through the top of the circle) lies above this line. Since the inequality includes equality ($\\geq$), the endpoints are included:

// $$x \\in \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$$

// **For tangent inequalities:** the unit circle method is less direct, since tangent does not correspond to a single coordinate. One approach is to interpret $\\tan\\theta$ as the slope of the terminal side and identify which slopes satisfy the inequality. Alternatively, convert to $\\frac{\\sin\\theta}{\\cos\\theta}$ and reason about the signs and magnitudes separately. In practice, the graphical method is often simpler for tangent inequalities.

// Set side by side, the two methods differ less in what they yield than in what they require and where each is most direct.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//  obj4: {
//     title: `Solving Sine Inequalities`,
//     content: `The full procedure for solving $\\sin(x) > a$ (or $\\geq$, $<$, $\\leq$) combines the boundary equation with interval determination.

// **Case** $|a| < 1$: The equation $\\sin(x) = a$ has two solutions per period: $x_1$ and $x_2 = \\pi - x_1$ (where $x_1 = \\arcsin(a)$). The sign of $a$ determines the quadrants. Within one period $[0, 2\\pi)$:

// - $\\sin(x) > a$ when $a > 0$: the solution is $(x_1, x_2)$ — the arc where sine exceeds $a$, passing through the maximum.
// - $\\sin(x) > a$ when $a < 0$: the solution is $[0, x_2) \\cup (x_1, 2\\pi)$ where $x_1 = \\pi - \\arcsin(a)$ and $x_2 = \\arcsin(a) + 2\\pi$ — the larger arc that includes the maximum. More carefully: the two boundary angles are $\\pi + |\\arcsin(a)|$ and $2\\pi - |\\arcsin(a)|$ (in Quadrants III and IV), and sine exceeds $a$ on the arc that does not pass through the minimum.

// **Case** $a = 1$: $\\sin(x) \\geq 1$ is satisfied only at $x = \\frac{\\pi}{2} + 2n\\pi$ (a single point per period). $\\sin(x) > 1$ has no solution.

// **Case** $a = -1$: $\\sin(x) \\leq -1$ is satisfied only at $x = \\frac{3\\pi}{2} + 2n\\pi$. $\\sin(x) < -1$ has no solution.

// **Case** $|a| > 1$: $\\sin(x) > a$ when $a > 1$: no solution (sine never exceeds 1). $\\sin(x) > a$ when $a < -1$: all real numbers (sine is always greater than any value below $-1$).

// These cases follow directly from the [boundedness](!/trigonometry/properties) of sine. Checking whether $a$ falls within $[-1, 1]$ before proceeding prevents unnecessary computation.

// All positions of $a$ relative to the function&apos;s range — interior, edge, and outside — collect into the table below across all four inequality directions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Solving Cosine and Tangent Inequalities`,
//     content: `**Cosine inequalities** follow the same logic as sine, with the roles of the coordinates swapped. The equation $\\cos(x) = a$ (for $|a| < 1$) has solutions $x_1 = \\arccos(a)$ and $x_2 = 2\\pi - \\arccos(a)$ on $[0, 2\\pi)$. The key difference from sine: cosine is decreasing on $[0, \\pi]$ and increasing on $[\\pi, 2\\pi]$, so the shape of the solution interval is different.

// - $\\cos(x) > a$ on $[0, 2\\pi)$: the arc where cosine exceeds $a$ is $[0, x_1) \\cup (x_2, 2\\pi)$ — the region near $\\theta = 0$ (and $2\\pi$), where the $x$-coordinate on the [unit circle](!/trigonometry/unit-circle) is large.
// - $\\cos(x) < a$ on $[0, 2\\pi)$: the complementary arc $(x_1, x_2)$.

// The boundary cases ($a = \\pm 1$, $|a| > 1$) parallel those for sine.

// **Tangent inequalities** have a different structure because tangent has period $\\pi$, vertical asymptotes, and unbounded range. The equation $\\tan(x) = a$ has one solution per period: $x_0 = \\arctan(a)$. Within one period $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$:

// - $\\tan(x) > a$: the interval $(x_0, \\frac{\\pi}{2})$ — from the boundary angle to the next asymptote.
// - $\\tan(x) < a$: the interval $(-\\frac{\\pi}{2}, x_0)$ — from the asymptote to the boundary angle.

// Since tangent is strictly increasing on each period interval, there is no ambiguity: the function is below $a$ to the left of $x_0$ and above $a$ to the right. The general solution adds $n\\pi$ to shift across periods.

// The asymptotes must always be excluded from the solution, regardless of whether the inequality is strict or non-strict — tangent is undefined there.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Compound Inequalities`,
//     content: `A compound trigonometric inequality imposes two simultaneous bounds. For example:

// $$\\frac{1}{2} < \\sin(x) \\leq \\frac{\\sqrt{3}}{2}$$

// This requires $\\sin(x) > \\frac{1}{2}$ and $\\sin(x) \\leq \\frac{\\sqrt{3}}{2}$ simultaneously.

// **Step 1: Solve each inequality separately.**

// $\\sin(x) > \\frac{1}{2}$ on $[0, 2\\pi)$: $x \\in \\left(\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\right)$

// $\\sin(x) \\leq \\frac{\\sqrt{3}}{2}$ on $[0, 2\\pi)$: $x \\in \\left[0, \\frac{\\pi}{3}\\right] \\cup \\left[\\frac{2\\pi}{3}, 2\\pi\\right)$

// **Step 2: Intersect the solution sets.**

// The intersection is the set of $x$ values that satisfy both conditions:

// $$x \\in \\left(\\frac{\\pi}{6}, \\frac{\\pi}{3}\\right] \\cup \\left[\\frac{2\\pi}{3}, \\frac{5\\pi}{6}\\right)$$

// Graphically, this corresponds to the region where the sine curve lies strictly above $y = \\frac{1}{2}$ and at or below $y = \\frac{\\sqrt{3}}{2}$ — the band between the two horizontal lines, with appropriate endpoint inclusion.

// The unit circle interpretation is equally clear: identify the arcs satisfying each condition, then take their overlap. For the example above, the first condition selects the upper arc from $\\frac{\\pi}{6}$ to $\\frac{5\\pi}{6}$, and the second condition excludes the portion between $\\frac{\\pi}{3}$ and $\\frac{2\\pi}{3}$ (where sine exceeds $\\frac{\\sqrt{3}}{2}$). What remains is two symmetric segments flanking the excluded zone.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// obj7: {
//     title: `Inequalities Involving Transformed Functions`,
//     content: `When the trigonometric function is transformed — $2\\sin(3x) - 1 > 0$, for instance — the inequality must be handled in stages.

// **Step 1: Isolate the trigonometric expression.** Rearrange to place the function on one side:

// $$2\\sin(3x) > 1 \\quad \\Rightarrow \\quad \\sin(3x) > \\frac{1}{2}$$

// **Step 2: Solve for the inner argument.** Let $u = 3x$. The inequality $\\sin(u) > \\frac{1}{2}$ has the solution — an interval whose endpoints carry the integer parameter of the [general-solution notation](!/trigonometry/equations#notation):

// $$u \\in \\left(\\frac{\\pi}{6} + 2n\\pi, \\quad \\frac{5\\pi}{6} + 2n\\pi\\right)$$

// **Step 3: Recover the variable.** Divide by 3:

// $$x \\in \\left(\\frac{\\pi}{18} + \\frac{2n\\pi}{3}, \\quad \\frac{5\\pi}{18} + \\frac{2n\\pi}{3}\\right)$$

// **Step 4: Restrict to the target interval.** On $[0, 2\\pi)$, substitute $n = 0, 1, 2$ (since the period of $\\sin(3x)$ is $\\frac{2\\pi}{3}$, three periods fit within $[0, 2\\pi)$):

// - $n = 0$: $\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right)$
// - $n = 1$: $\\left(\\frac{\\pi}{18} + \\frac{2\\pi}{3}, \\frac{5\\pi}{18} + \\frac{2\\pi}{3}\\right) = \\left(\\frac{13\\pi}{18}, \\frac{17\\pi}{18}\\right)$
// - $n = 2$: $\\left(\\frac{\\pi}{18} + \\frac{4\\pi}{3}, \\frac{5\\pi}{18} + \\frac{4\\pi}{3}\\right) = \\left(\\frac{25\\pi}{18}, \\frac{29\\pi}{18}\\right)$

// The multiplier in the argument multiplies the number of solution intervals within a fixed domain — the same phenomenon seen in [multiple-angle equations](!/trigonometry/equations). A coefficient of $B$ in $\\sin(Bx)$ creates $B$ copies of the basic solution pattern within one $2\\pi$ interval.

// Vertical shifts ($+D$) and amplitude changes ($A$) affect the threshold value after isolation. Phase shifts ($-C$) offset the interval boundaries. But the core method remains the same: isolate, solve for the inner argument, recover the outer variable, and restrict to the domain.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Domain Considerations for Reciprocal and Quotient Functions`,
//     content: `Inequalities involving tangent, cotangent, secant, or cosecant require attention to the domains of these functions — specifically, the vertical asymptotes where they are undefined.

// **Example:** Solve $\\sec(x) \\geq 2$ on $[0, 2\\pi)$.

// Rewrite using the reciprocal: $\\frac{1}{\\cos(x)} \\geq 2$. This requires two conditions simultaneously:

// 1. $\\cos(x) > 0$ (secant is positive only when cosine is positive)
// 2. $\\cos(x) \\leq \\frac{1}{2}$ (taking the reciprocal of both sides reverses the inequality, since $\\cos(x) > 0$)

// The intersection of $\\cos(x) > 0$ and $\\cos(x) \\leq \\frac{1}{2}$ on $[0, 2\\pi)$:

// $\\cos(x) > 0$ on $\\left[0, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, 2\\pi\\right)$

// $\\cos(x) \\leq \\frac{1}{2}$ on $\\left[\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right]$

// Intersection: $\\left[\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, \\frac{5\\pi}{3}\\right]$

// The points $x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$ are excluded because secant is undefined there (vertical asymptotes on the [graph](!/trigonometry/graphs)).

// The reversal of the inequality direction when taking the reciprocal deserves emphasis. If $\\cos(x) > 0$ and $\\frac{1}{\\cos(x)} \\geq 2$, then $\\cos(x) \\leq \\frac{1}{2}$. If $\\cos(x) < 0$ and $\\frac{1}{\\cos(x)} \\geq 2$, there is no solution — a negative reciprocal cannot exceed 2. This case analysis — splitting based on the sign of the denominator — is essential for all inequalities involving reciprocal or quotient [functions](!/trigonometry/functions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//     // NEW capstone section
//     obj9:{
//       title:`Summary of Inequality Forms and Their Solution Approaches`,
//       content:`Trigonometric inequalities split into a handful of recognizable forms, each with its own first move and characteristic solution structure. The table below maps every form discussed above to the starting step, the shape of its solution set, and the period over which the pattern repeats.`,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj10:{
//       title:``,
//       content:``,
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
//    title: `Finding Intervals Where Trigonometric Conditions Hold`,
//   content: `A trigonometric [equation](!/trigonometry/equations) asks: at which angles does a function hit a specific value? A trigonometric inequality asks a broader question: over which intervals does a function stay above, below, or between given bounds? The answer is not a set of isolated angles but a union of intervals — continuous stretches of the real line where the condition is satisfied. And because the trigonometric functions are periodic, these intervals repeat.

// Two methods dominate. The graphical approach plots the function and a horizontal boundary line, then reads off the regions where the curve lies on the correct side. The [unit circle](!/trigonometry/unit-circle) approach identifies the boundary angles (the solutions of the corresponding equation) and determines which arc of the circle satisfies the inequality by examining the sign of the function along that arc. Both methods yield the same result; the choice depends on whether a visual or geometric perspective is more natural for the problem at hand. In either case, the underlying logic draws on the same [properties](!/trigonometry/properties) — periodicity, boundedness, continuity — and the same evaluation skills used in equation solving.`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj1Table,
//          obj3Table,
//          obj4Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Trigonometric Inequalities | Learn Math Class",
//         description: "Master trigonometric inequalities: solve using graphs and the unit circle, express solutions in interval notation, and handle compound inequalities.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/inequalities",
//          name: "Trigonometric Inequalities"
//       },

//        }
//     }
//    }

// export default function InequalitiesPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj1Table,
//   obj3Table,
//   obj4Table,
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
//           sectionsContent.obj0.after,
//         ]
//     },
//     {
//         id:'1',
//         title:sectionsContent.obj1.title,
//         link:sectionsContent.obj1.link,
//         content:[
//           sectionsContent.obj1.content,
//           <div key={'obj1-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj1Table }} />,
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
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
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
//     // NEW capstone section: obj9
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
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Inequalities</h1>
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
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import trigFunctionsGraphDiagrams from '@/app/components/trigonometry/trigFunctionsGraphDiagrams'
import renderCurveFeature from '@/app/utils/illustrations/trigonometry/curves/curveFeature'
import renderCircleArc from '@/app/utils/illustrations/trigonometry/circle/circleArc'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve trigonometric inequalities and write the answer as intervals. The page covers the graphical method and the unit circle method, sine, cosine and tangent inequalities, compound inequalities, transformed functions and the domain limits of reciprocal and quotient functions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="31" x2="72" y2="31" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="10" x2="8" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="13.3" y="22.9" width="21.3" height="2.5" fill="#FAC775"/><path d="M8.0 31.0 L8.8 29.7 L9.6 28.5 L10.4 27.2 L11.2 26.0 L12.0 24.8 L12.8 23.7 L13.6 22.6 L14.4 21.5 L15.2 20.5 L16.0 19.6 L16.8 18.7 L17.6 17.9 L18.4 17.2 L19.2 16.6 L20.0 16.1 L20.8 15.6 L21.6 15.3 L22.4 15.0 L23.2 14.9 L24.0 14.8 L24.8 14.9 L25.6 15.0 L26.4 15.3 L27.2 15.6 L28.0 16.1 L28.8 16.6 L29.6 17.2 L30.4 17.9 L31.2 18.7 L32.0 19.6 L32.8 20.5 L33.6 21.5 L34.4 22.6 L35.2 23.7 L36.0 24.8 L36.8 26.0 L37.6 27.2 L38.4 28.5 L39.2 29.7 L40.0 31.0 L40.8 32.3 L41.6 33.5 L42.4 34.8 L43.2 36.0 L44.0 37.2 L44.8 38.3 L45.6 39.4 L46.4 40.5 L47.2 41.5 L48.0 42.4 L48.8 43.3 L49.6 44.1 L50.4 44.8 L51.2 45.4 L52.0 45.9 L52.8 46.4 L53.6 46.7 L54.4 47.0 L55.2 47.1 L56.0 47.2 L56.8 47.1 L57.6 47.0 L58.4 46.7 L59.2 46.4 L60.0 45.9 L60.8 45.4 L61.6 44.8 L62.4 44.1 L63.2 43.3 L64.0 42.4 L64.8 41.5 L65.6 40.5 L66.4 39.4 L67.2 38.3 L68.0 37.2 L68.8 36.0 L69.6 34.8 L70.4 33.5 L71.2 32.3 L72.0 31.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.3 22.9 L13.6 22.6 L13.9 22.2 L14.1 21.9 L14.4 21.5 L14.7 21.2 L14.9 20.8 L15.2 20.5 L15.5 20.2 L15.7 19.9 L16.0 19.6 L16.3 19.3 L16.5 19.0 L16.8 18.7 L17.1 18.4 L17.3 18.2 L17.6 17.9 L17.9 17.7 L18.1 17.5 L18.4 17.2 L18.7 17.0 L18.9 16.8 L19.2 16.6 L19.5 16.4 L19.7 16.2 L20.0 16.1 L20.3 15.9 L20.5 15.8 L20.8 15.6 L21.1 15.5 L21.3 15.4 L21.6 15.3 L21.9 15.2 L22.1 15.1 L22.4 15.0 L22.7 15.0 L22.9 14.9 L23.2 14.9 L23.5 14.9 L23.7 14.9 L24.0 14.8 L24.3 14.9 L24.5 14.9 L24.8 14.9 L25.1 14.9 L25.3 15.0 L25.6 15.0 L25.9 15.1 L26.1 15.2 L26.4 15.3 L26.7 15.4 L26.9 15.5 L27.2 15.6 L27.5 15.8 L27.7 15.9 L28.0 16.1 L28.3 16.2 L28.5 16.4 L28.8 16.6 L29.1 16.8 L29.3 17.0 L29.6 17.2 L29.9 17.5 L30.1 17.7 L30.4 17.9 L30.7 18.2 L30.9 18.4 L31.2 18.7 L31.5 19.0 L31.7 19.3 L32.0 19.6 L32.3 19.9 L32.5 20.2 L32.8 20.5 L33.1 20.8 L33.3 21.2 L33.6 21.5 L33.9 21.9 L34.1 22.2 L34.4 22.6 L34.7 22.9" fill="none" stroke="#854F0B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="22.923076923076923" x2="72" y2="22.923076923076923" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="40" y="68" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">sin x &gt; &#189;</text><text x="40" y="78" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">answer as intervals</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Inequality Forms and Their Solution Approaches"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Inequality form","features":[{"id":"c1","name":"First step","type":"text"},{"id":"c2","name":"Solution structure","type":"text"},{"id":"c3","name":"Repeats with period","type":"text"}],"items":[{"id":"r1","name":"Basic: f(x) ⋛ a, |a| < 1","values":{"c1":"solve f(x) = a for the boundary angles","c2":"union of intervals; open or closed by strictness","c3":"2π (sin, cos, sec, csc); π (tan, cot)"}},{"id":"r2","name":"Range-edge: f(x) ⋛ ±1 for sin or cos","values":{"c1":"compare a to the function's range [−1, 1]","c2":"isolated points (at the extrema), all reals, or empty","c3":"2π if isolated; n/a if all reals or empty"}},{"id":"r3","name":"Out-of-range: |a| > 1 for sin or cos","values":{"c1":"check whether a lies outside [−1, 1] — no boundary equation needed","c2":"all reals or empty","c3":"n/a"}},{"id":"r4","name":"Compound: a ⋛ f(x) ⋛ b","values":{"c1":"solve each one-sided inequality separately","c2":"intersection of the two solution sets","c3":"period of f"}},{"id":"r5","name":"Transformed: A·f(Bx+C)+D ⋛ a","values":{"c1":"isolate f(·); substitute u = Bx+C and solve in u","c2":"basic-form solution in u, scaled by 1/|B| and shifted; |B| copies per outer period when B is an integer","c3":"period of f scaled by 1/|B|"}},{"id":"r6","name":"Reciprocal: 1/f(x) ⋛ a (sec, csc)","values":{"c1":"split by sign of f(x); take the reciprocal carefully on each branch","c2":"intersection of sign condition and reciprocal-form inequality; asymptotes always excluded","c3":"period of f"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Solving Sine Inequalities"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Range of a","features":[{"id":"c1","name":"sin(x) > a","type":"text"},{"id":"c2","name":"sin(x) ≥ a","type":"text"},{"id":"c3","name":"sin(x) < a","type":"text"},{"id":"c4","name":"sin(x) ≤ a","type":"text"}],"items":[{"id":"r1","name":"−1 < a < 1","values":{"c1":"standard intervals, open endpoints","c2":"standard intervals, closed endpoints","c3":"standard intervals, open endpoints","c4":"standard intervals, closed endpoints"}},{"id":"r2","name":"a = 1","values":{"c1":"no solution","c2":"x = π/2 + 2nπ only (isolated points)","c3":"all real x except π/2 + 2nπ","c4":"all real x"}},{"id":"r3","name":"a = −1","values":{"c1":"all real x except 3π/2 + 2nπ","c2":"all real x","c3":"no solution","c4":"x = 3π/2 + 2nπ only (isolated points)"}},{"id":"r4","name":"a > 1","values":{"c1":"no solution","c2":"no solution","c3":"all real x","c4":"all real x"}},{"id":"r5","name":"a < −1","values":{"c1":"all real x","c2":"all real x","c3":"no solution","c4":"no solution"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("The Unit Circle Method"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"What you draw","type":"text"},{"id":"c2","name":"How you read the solution","type":"text"},{"id":"c3","name":"Best applied to","type":"text"}],"items":[{"id":"r1","name":"Graphical","values":{"c1":"the function's curve plus the horizontal line y = a","c2":"intervals where the curve lies above (> a) or below (< a) the line","c3":"any inequality — especially transformed functions A·f(Bx+C)+D and tangent"}},{"id":"r2","name":"Unit circle","values":{"c1":"a horizontal line y = a (for sine) or vertical line x = a (for cosine) cutting the circle","c2":"the arc on the satisfying side; boundary angles read off at intersection points","c3":"basic sin / cos inequalities; geometric intuition for boundary angles"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Solutions as Intervals"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Trigonometric equation","type":"text"},{"id":"c2","name":"Trigonometric inequality","type":"text"}],"items":[{"id":"r1","name":"Solution form","values":{"c1":"isolated points","c2":"intervals (or unions of intervals)"}},{"id":"r2","name":"Boundary points","values":{"c1":"the solution itself","c2":"endpoints of solution intervals"}},{"id":"r3","name":"Endpoint inclusion","values":{"c1":"not a distinction (equality is the answer)","c2":"open if strict (>, <); closed if non-strict (≥, ≤)"}},{"id":"r4","name":"Asymptote handling","values":{"c1":"function defined at every solution","c2":"always excluded — function undefined there"}},{"id":"r5","name":"General-solution form","values":{"c1":"x = a + n·period","c2":"(a, b) + n·period (and unions)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a trigonometric inequality", href: "/trigonometry/methods/trig-inequalities", desc: "Solve the matching equation, then read the intervals off the unit circle or the graph.", level: "composite", here: "#9" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Evaluate inverse trig functions", href: "/trigonometry/methods/inverse-trig-values", desc: "Find the one angle in the restricted range; compositions with a right triangle.", level: "composite" },
      { skill: "Graph a sine or cosine function", href: "/trigonometry/methods/graph-sine-cosine", desc: "Read amplitude, period, phase shift and midline from $y = A\\sin(B(x - C)) + D$, then plot five key points.", level: "composite" },
      { skill: "Find trig values with the unit circle", href: "/trigonometry/methods/unit-circle-values", desc: "Any standard angle: reduce it, find the quadrant and reference angle, attach the sign.", level: "composite" },
    ] },
    { title: "Trig equation methods", items: [
      { skill: "Solve a basic trig equation", href: "/trigonometry/equations/methods/basic-trig-equations", desc: "$\\sin x = a$, $\\cos x = a$, $\\tan x = a$ on one turn: reference angle, then the two quadrants.", level: "composite" },
    ] },
  ],
  hub: { href: "/trigonometry/methods", label: "All trigonometry methods" },
};

export async function getStaticProps(){

  const keyWords=[
    'trigonometric inequalities',
    'solving trig inequalities',
    'sin x greater than',
    'cos x less than',
    'trig inequality graph method',
    'unit circle inequality',
    'interval notation trig',
    'compound trig inequalities',
    'trig inequality solution set',
    'graphical method inequalities',
    'where is sine positive',
    'where is cosine negative',
    'trig inequality number line',
    'periodic inequality solutions'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — comparison: equation vs inequality (attribute rows)
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Trigonometric equation</th>
      <th style="${tableHeaders.comparison}">Trigonometric inequality</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solution form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolated points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals (or unions of intervals)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Boundary points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the solution itself</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">endpoints of solution intervals</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Endpoint inclusion</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not a distinction (equality <em>is</em> the answer)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">open if strict (&gt;, &lt;); closed if non-strict (≥, ≤)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Asymptote handling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">function defined at every solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always excluded — function undefined there</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General-solution form</td>
      <td style="padding: 12px 15px; color: #34495e;">x = a + n·period</td>
      <td style="padding: 12px 15px; color: #34495e;">(a, b) + n·period (and unions)</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — comparison: graphical method vs unit circle method
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Method</th>
      <th style="${tableHeaders.comparison}">What you draw</th>
      <th style="${tableHeaders.comparison}">How you read the solution</th>
      <th style="${tableHeaders.comparison}">Best applied to</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the function&apos;s curve plus the horizontal line y = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intervals where the curve lies above (&gt; a) or below (&lt; a) the line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any inequality — especially transformed functions A·f(Bx+C)+D and tangent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Unit circle</td>
      <td style="padding: 12px 15px; color: #34495e;">a horizontal line y = a (for sine) or vertical line x = a (for cosine) cutting the circle</td>
      <td style="padding: 12px 15px; color: #34495e;">the arc on the satisfying side; boundary angles read off at intersection points</td>
      <td style="padding: 12px 15px; color: #34495e;">basic sin / cos inequalities; geometric intuition for boundary angles</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — aggregation: sine cases by value of a × inequality direction
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Range of a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">sin(x) &gt; a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">sin(x) ≥ a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">sin(x) &lt; a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">sin(x) ≤ a</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 &lt; a &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, open endpoints</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, closed endpoints</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, open endpoints</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard intervals, closed endpoints</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = π/2 + 2nπ only (isolated points)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x except π/2 + 2nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x except 3π/2 + 2nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 3π/2 + 2nπ only (isolated points)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no solution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a &lt; −1</td>
      <td style="padding: 12px 15px; color: #34495e;">all real x</td>
      <td style="padding: 12px 15px; color: #34495e;">all real x</td>
      <td style="padding: 12px 15px; color: #34495e;">no solution</td>
      <td style="padding: 12px 15px; color: #34495e;">no solution</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary capstone: inequality form → approach
  // Form names link to in-page section anchors.
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Inequality form</th>
      <th style="${tableHeaders.summary}">First step</th>
      <th style="${tableHeaders.summary}">Solution structure</th>
      <th style="${tableHeaders.summary}">Repeats with period</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#2" style="${linkStyle}">Basic</a>: f(x) ⋛ a, |a| &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve f(x) = a for the boundary angles</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">union of intervals; open or closed by strictness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π (sin, cos, sec, csc); π (tan, cot)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">Range-edge</a>: f(x) ⋛ ±1 for sin or cos</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compare a to the function&apos;s range [−1, 1]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolated points (at the extrema), all reals, or empty</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π if isolated; n/a if all reals or empty</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">Out-of-range</a>: |a| &gt; 1 for sin or cos</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check whether a lies outside [−1, 1] — no boundary equation needed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all reals or empty</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n/a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#6" style="${linkStyle}">Compound</a>: a ⋛ f(x) ⋛ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve each one-sided inequality separately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intersection of the two solution sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period of f</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#7" style="${linkStyle}">Transformed</a>: A·f(Bx+C)+D ⋛ a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate f(·); substitute u = Bx+C and solve in u</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basic-form solution in u, scaled by 1/|B| and shifted; |B| copies per outer period when B is an integer</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period of f scaled by 1/|B|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="#8" style="${linkStyle}">Reciprocal</a>: 1/f(x) ⋛ a (sec, csc)</td>
      <td style="padding: 12px 15px; color: #34495e;">split by sign of f(x); take the reciprocal carefully on each branch</td>
      <td style="padding: 12px 15px; color: #34495e;">intersection of sign condition and reciprocal-form inequality; asymptotes always excluded</td>
      <td style="padding: 12px 15px; color: #34495e;">period of f</td>
    </tr>
  </tbody>
</table>
`

// FAQ pass 2026-10-31: cut "Why are the solutions to trigonometric
// inequalities intervals rather than points?" (restates the h2 "Solutions as
// Intervals") and "How do you use the unit circle to solve a trigonometric
// inequality?" (restates the h2 "The Unit Circle Method"); keys renumbered.
// The multiply-by-a-negative question now points to section 8, where the sign
// split is worked. The write-the-solution question now says nπ for tangent
// and cotangent (it gave 2nπ for all) and points to section 1. Added: arcsin
// of both sides (pitfall in section 1), open and closed endpoints (rule box
// in section 1), why cos x > 1/2 comes in two pieces (Read more under "The
// Graphical Method"), no solution or every x (edge-case table in "Solving
// Sine Inequalities") and sin n > 1/2 for whole numbers (fact box under "The
// Unit Circle Method").
const faqQuestions = {
  obj1: {
    question: "What happens to the inequality sign when you multiply by a negative?",
    answer: "The direction reverses, exactly as in ordinary algebra. The trigonometric part changes nothing about this rule. The trap is subtler: dividing by a trigonometric expression means dividing by something whose sign varies with the angle, so the interval has to be split by sign before dividing at all.",
    sectionId: "8"
  },
  obj2: {
    question: "How do you write the solution of a trigonometric inequality?",
    answer: "Give one representative interval, then add a whole number of periods to cover the rest. Adding $2n\\pi$ to both endpoints captures every repetition for sine, cosine, secant and cosecant; tangent and cotangent repeat every $\\pi$, so they take $n\\pi$. If the problem restricts the angle to a stated range, list only the intervals falling inside that range instead.",
    sectionId: "1"
  },
  obj3: {
    question: "Why do reciprocal function inequalities need extra care?",
    answer: "Because cosecant, secant, cotangent and tangent are undefined wherever their denominator is zero. Those angles must be excluded from the answer even when the surrounding interval satisfies the inequality. The function also jumps from arbitrarily large to arbitrarily small across each asymptote, so intervals break there rather than continuing through.",
    sectionId: "8"
  },
  obj4: {
    question: "Can you take arcsin of both sides of a trig inequality?",
    answer: "No. Arcsine returns a single angle and says nothing about where sine stays above a level. Applied to $\\sin(x) > \\frac{1}{2}$, it gives $x > \\frac{\\pi}{6}$, which wrongly includes $x = \\pi$, where $\\sin(\\pi) = 0$. Sine is increasing only on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, so the step that works for increasing functions in algebra fails here. The right answer on $[0, 2\\pi)$ is $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$.",
    sectionId: "1"
  },
  obj5: {
    question: "When is the endpoint of a trig inequality included?",
    answer: "When the inequality is non-strict and the function is defined there. With $>$ or $<$ the boundary angles are left out and the interval is open; with $\\geq$ or $\\leq$ they are included, as in $\\sin(x) \\geq \\frac{\\sqrt{2}}{2}$, solved by $\\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$. A vertical asymptote is always excluded, whatever the sign, because the function has no value there.",
    sectionId: "1"
  },
  obj6: {
    question: "Why does the answer to cos x > 1/2 on [0, 2π) come in two pieces?",
    answer: "Because the stretch where cosine is above $\\frac{1}{2}$ runs across $0$. It goes from $-\\frac{\\pi}{3}$ to $\\frac{\\pi}{3}$, and on $[0, 2\\pi)$ its left half reappears at the far end as $\\left(\\frac{5\\pi}{3}, 2\\pi\\right)$. The answer is $\\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$. Writing $\\left(\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right)$ instead gives the solution of $\\cos(x) < \\frac{1}{2}$.",
    sectionId: "2"
  },
  obj7: {
    question: "Can a trigonometric inequality have no solution or be true for every x?",
    answer: "Yes, when the bound lies at or beyond the range of sine or cosine. Since sine never exceeds $1$, $\\sin(x) > 1$ has no solution and $\\sin(x) \\leq 1$ holds for every $x$; $\\sin(x) > a$ with $a < -1$ is also true everywhere. At the edge itself the answer can be isolated points: $\\sin(x) \\geq 1$ holds only at $x = \\frac{\\pi}{2} + 2n\\pi$. Comparing $a$ with $[-1, 1]$ first saves the solving.",
    sectionId: "4"
  },
  obj8: {
    question: "How often is sin n > 1/2 for whole numbers n?",
    answer: "About one time in three. Of the first million whole numbers, $333{,}336$ satisfy it. The arc from $\\frac{\\pi}{6}$ to $\\frac{5\\pi}{6}$ where the inequality holds is $\\frac{2\\pi}{3}$ long, a third of the full circle. Because $\\pi$ is irrational, the angles $n$ radians never land on the same point twice and spread evenly round the circle, so each arc collects its fair share.",
    sectionId: "3"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometric Inequalities",
      "description": "Learn to solve trigonometric inequalities using graphs and the unit circle. Express solutions in interval notation and handle compound inequalities.",
      "url": "https://www.learnmathclass.com/trigonometry/inequalities",
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
      "about": { "@type": "Thing", "name": "Trigonometric Inequalities" },
      "teaches": [
        "Solving basic trigonometric inequalities",
        "Using the graph of a trig function to identify solution intervals",
        "Using the unit circle to determine where functions are positive or negative",
        "Expressing solutions in interval notation",
        "Finding general solutions for periodic inequalities",
        "Solving compound trigonometric inequalities",
        "Connecting inequality solutions to equation boundary points",
        "Mapping inequality forms (basic, range-edge, compound, transformed, reciprocal) to their solution approaches"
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
        { "@type": "ListItem", "position": 3, "name": "Trigonometric Inequalities", "item": "https://www.learnmathclass.com/trigonometry/inequalities" }
      ]
    },
  }

    // Concept introduction (section 1, "Solutions as Intervals") — template
    // D, comparison. Running instance: sin x = 1/2 against sin x > 1/2 on
    // [0, 2π). Old obj1 text is kept in sectionsContent.obj1, unused; its five
    // passages, pitfall, rule box, the solutionsAsIntervals demo frame, its
    // line, obj1Table and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciAnglesTable = ciTableOpen(['angle x', 'sin x', 'sin x = 1/2?', 'sin x > 1/2?']) +
      ciRow(['π/6', '0.5', 'yes', 'no']) +
      ciRow(['π/3', 'about 0.87', 'no', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
      ciRow(['π/2', '1', 'no', 'yes'], { color: '#2563EB', cols: [3] }) +
      ciRow(['5π/6', '0.5', 'yes', 'no'], { shade: true }) +
      ciRow(['π', '0', 'no', 'no'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={

    obj0: {
    title: `Key Terms`,
    content: `
- [Unit Circle](!/trigonometry/definitions#unit_circle) — geometric tool for reading solution intervals from coordinates
- [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, used to locate boundary points
- [Periodic Function](!/trigonometry/definitions#periodic_function) — repeating behavior that extends solution sets across periods
- [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — boundary angles where some functions are undefined
- [Amplitude](!/trigonometry/definitions#amplitude) — controls the vertical range of transformed inequalities
- [Period](!/trigonometry/definitions#period) — determines how many solution intervals appear in a given domain`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

 obj1: {
    title: `Solutions as Intervals`,
    content: `The solution to a trigonometric inequality is fundamentally different from the solution to an equation. An equation like $\\sin(x) = \\frac{1}{2}$ produces isolated points: $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$, plus their periodic repetitions. An inequality like $\\sin(x) > \\frac{1}{2}$ produces intervals: the entire stretch of angles between $\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$ (exclusive), plus periodic repetitions.

@academic[pitfall,aside:true,width:35%:Taking arcsin of both sides
Applying arcsin to both sides of $\\sin(x) > \\frac{1}{2}$ gives $x > \\frac{\\pi}{6}$, which keeps $x = \\pi$, where $\\sin(\\pi) = 0$. On $[0, 2\\pi)$ the answer is $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$.
[Read more](!#pitfall-taking-arcsin-of-both-sides)]@

This shift from points to intervals is a consequence of continuity. Since sine is continuous, if $\\sin(a) > \\frac{1}{2}$ and $\\sin(b) > \\frac{1}{2}$ and there is no point between $a$ and $b$ where $\\sin(x) = \\frac{1}{2}$, then $\\sin(x) > \\frac{1}{2}$ for every $x$ between $a$ and $b$. The boundary points — the solutions of the corresponding equation — are where the function crosses the threshold, and the intervals between them are where the inequality holds.

On a restricted interval like $[0, 2\\pi)$, the solution is a finite union of intervals. In general solution form, the pattern repeats: each interval shifts by $2\\pi$ (for sine, cosine, cosecant, secant) or $\\pi$ (for tangent, cotangent) to produce the complete solution set.

At vertical asymptotes, the interval is always open, since the function is undefined. Open and closed endpoints are exactly what the brackets and parentheses of [interval notation](!/math-symbols/functions) record.

The two regimes — equation and inequality — contrast on every structural attribute that matters for how the solution is built and written, as the comparison below makes explicit.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Graphical Method`,
    content: `The graphical method is the most intuitive approach to trigonometric inequalities. It reduces the problem to a visual reading.

**Step 1: Graph the function.** Sketch or visualize $y = \\sin(x)$ (or whichever function appears in the inequality) over the relevant interval. The key features — zeros, extrema, asymptotes, period — should be familiar from the study of [graphs](!/trigonometry/graphs).

**Step 2: Draw the boundary line.** Plot the horizontal line $y = a$, where $a$ is the value on the right side of the inequality.

**Step 3: Identify the intersection points.** These are the solutions of the corresponding equation ($\\sin(x) = a$), which can be found using the techniques from [equation solving](!/trigonometry/equations).

**Step 4: Read the solution intervals.** For $\\sin(x) > a$: the intervals where the curve lies above the horizontal line. For $\\sin(x) < a$: the intervals where the curve lies below.

@academic[example:Example
Solve $\\cos(x) > \\frac{1}{2}$ on $[0, 2\\pi)$.

The equation $\\cos(x) = \\frac{1}{2}$ has solutions $x = \\frac{\\pi}{3}$ and $x = \\frac{5\\pi}{3}$ on this interval. The cosine graph starts at $1$ (above $\\frac{1}{2}$), drops to $\\frac{1}{2}$ at $\\frac{\\pi}{3}$, continues below $\\frac{1}{2}$ through the middle of the interval, rises back to $\\frac{1}{2}$ at $\\frac{5\\pi}{3}$, and returns to $1$ at $2\\pi$. The curve is above the line $y = \\frac{1}{2}$ on:

$$x \\in \\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$$

The endpoints $\\frac{\\pi}{3}$ and $\\frac{5\\pi}{3}$ are excluded because the inequality is strict ($>$, not $\\geq$). The endpoint $0$ is included because the interval $[0, 2\\pi)$ starts there and $\\cos(0) = 1 > \\frac{1}{2}$.]@

@academic[pitfall,aside:true,width:35%:Taking the arc between the boundary angles
For $\\cos(x) > \\frac{1}{2}$, writing $\\left(\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right)$ keeps $x = \\pi$, where $\\cos(\\pi) = -1$. That interval solves $\\cos(x) < \\frac{1}{2}$; the answer is $\\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$.
[Read more](!#pitfall-taking-the-arc-between-the-boundary-angles)]@

Step 4 is where the answer is decided. The boundary angles split the interval into pieces, and on each piece the curve stays entirely above or entirely below the line, so one test angle inside a piece settles the whole piece. For cosine the piece that contains $0$ continues past $2\\pi$ into the next period, so on $[0, 2\\pi)$ it shows up as two separate intervals, one at each end.

The graphical method is especially useful for transformed functions — $2\\sin(3x) - 1 > 0$ is harder to handle algebraically, but sketching the transformed graph and reading off the solution intervals is straightforward once the [transformations](!/trigonometry/graphs) are understood.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Unit Circle Method`,
    content: `The [unit circle](!/trigonometry/unit-circle) provides a geometric alternative to the graphical method, particularly effective for basic inequalities involving $\\sin(x)$ and $\\cos(x)$.


**For sine inequalities:** since $\\sin\\theta$ is the $y$-coordinate on the unit circle, the inequality $\\sin(x) > a$ asks: for which angles is the $y$-coordinate above the line $y = a$?

Draw the horizontal line $y = a$ across the unit circle. It intersects the circle at two points (assuming $|a| < 1$), dividing the circle into two arcs. The arc where points have $y$-coordinates above $a$ is the solution. Reading off the angles at the intersection points gives the interval boundaries.

**For cosine inequalities:** since $\\cos\\theta$ is the $x$-coordinate, the inequality $\\cos(x) > a$ asks: for which angles is the $x$-coordinate to the right of the vertical line $x = a$?

Draw the vertical line $x = a$ across the unit circle. The arc to the right of this line gives the solution.

@academic[example:Example
Solve $\\sin(x) \\geq \\frac{\\sqrt{2}}{2}$ on $[0, 2\\pi)$.

On the unit circle, the horizontal line $y = \\frac{\\sqrt{2}}{2}$ intersects the circle at angles $\\frac{\\pi}{4}$ and $\\frac{3\\pi}{4}$. The arc from $\\frac{\\pi}{4}$ to $\\frac{3\\pi}{4}$ (going counterclockwise through the top of the circle) lies above this line. Since the inequality includes equality ($\\geq$), the endpoints are included:

$$x \\in \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$$]@

**For tangent inequalities:** the unit circle method is less direct, since tangent does not correspond to a single coordinate. One approach is to interpret $\\tan\\theta$ as the slope of the terminal side and identify which slopes satisfy the inequality. Alternatively, convert to $\\frac{\\sin\\theta}{\\cos\\theta}$ and reason about the signs and magnitudes separately. In practice, the graphical method is often simpler for tangent inequalities.

Set side by side, the two methods differ less in what they yield than in what they require and where each is most direct.`,
    before: ``,
    after: ``,
    link: ``,
  },
 obj4: {
    title: `Solving Sine Inequalities`,
    content: `The full procedure for solving $\\sin(x) > a$ (or $\\geq$, $<$, $\\leq$) combines the boundary equation with interval determination.

**Case** $|a| < 1$: The equation $\\sin(x) = a$ has two solutions per period: $x_1$ and $x_2 = \\pi - x_1$ (where $x_1 = \\arcsin(a)$). The sign of $a$ determines the quadrants. Within one period $[0, 2\\pi)$:

- $\\sin(x) > a$ when $a > 0$: the solution is $(x_1, x_2)$ — the arc where sine exceeds $a$, passing through the maximum.
- $\\sin(x) > a$ when $a < 0$: the solution is $[0, \\pi + |\\arcsin(a)|) \\cup (2\\pi - |\\arcsin(a)|, 2\\pi)$ — the larger arc that includes the maximum. The two boundary angles $\\pi + |\\arcsin(a)|$ and $2\\pi - |\\arcsin(a)|$ lie in Quadrants III and IV, and sine exceeds $a$ on the arc that does not pass through the minimum.

**Case** $a = 1$: $\\sin(x) \\geq 1$ is satisfied only at $x = \\frac{\\pi}{2} + 2n\\pi$ (a single point per period). $\\sin(x) > 1$ has no solution.

**Case** $a = -1$: $\\sin(x) \\leq -1$ is satisfied only at $x = \\frac{3\\pi}{2} + 2n\\pi$. $\\sin(x) < -1$ has no solution.

**Case** $|a| > 1$: $\\sin(x) > a$ when $a > 1$: no solution (sine never exceeds 1). $\\sin(x) > a$ when $a < -1$: all real numbers (sine is always greater than any value below $-1$).

These cases follow directly from the [boundedness](!/trigonometry/properties) of sine. Checking whether $a$ falls within $[-1, 1]$ before proceeding prevents unnecessary computation.

All positions of $a$ relative to the function&apos;s range — interior, edge, and outside — collect into the table below across all four inequality directions.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Solving Cosine and Tangent Inequalities`,
    content: `**Cosine inequalities** follow the same logic as sine, with the roles of the coordinates swapped. The equation $\\cos(x) = a$ (for $|a| < 1$) has solutions $x_1 = \\arccos(a)$ and $x_2 = 2\\pi - \\arccos(a)$ on $[0, 2\\pi)$. The key difference from sine: cosine is decreasing on $[0, \\pi]$ and increasing on $[\\pi, 2\\pi]$, so the shape of the solution interval is different.

- $\\cos(x) > a$ on $[0, 2\\pi)$: the arc where cosine exceeds $a$ is $[0, x_1) \\cup (x_2, 2\\pi)$ — the region near $\\theta = 0$ (and $2\\pi$), where the $x$-coordinate on the [unit circle](!/trigonometry/unit-circle) is large.
- $\\cos(x) < a$ on $[0, 2\\pi)$: the complementary arc $(x_1, x_2)$.

The boundary cases ($a = \\pm 1$, $|a| > 1$) parallel those for sine.

**Tangent inequalities** have a different structure because tangent has period $\\pi$, vertical asymptotes, and unbounded range. The equation $\\tan(x) = a$ has one solution per period: $x_0 = \\arctan(a)$. Within one period $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$:

- $\\tan(x) > a$: the interval $(x_0, \\frac{\\pi}{2})$ — from the boundary angle to the next asymptote.
- $\\tan(x) < a$: the interval $(-\\frac{\\pi}{2}, x_0)$ — from the asymptote to the boundary angle.

Since tangent is strictly increasing on each period interval, there is no ambiguity: the function is below $a$ to the left of $x_0$ and above $a$ to the right. The general solution adds $n\\pi$ to shift across periods.

@academic[fact,id:asymptotes-excluded:Asymptotes are never in the solution
With $\\geq$ or $\\leq$, endpoints are usually included, so asymptote endpoints might seem included too. At an asymptote of $\\tan$, $\\cot$, $\\sec$ or $\\csc$ the function has no value, so the inequality is meaningless there, whether it is strict or not.
---
builton: Tangent | /trigonometry/definitions#tangent
summary: Points where the function is undefined are always excluded.]@

@academic[pitfall,aside:true,width:35%:Repeating tangent every 2π
Adding $2n\\pi$ to the basic solution $\\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$ of $\\tan(x) > 1$ loses $\\left(\\frac{5\\pi}{4}, \\frac{3\\pi}{2}\\right)$, where $\\tan\\left(\\frac{4\\pi}{3}\\right) = \\sqrt{3} > 1$. The full solution is $\\left(\\frac{\\pi}{4} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$.
[Read more](!#pitfall-repeating-tangent-every-2)]@

To write the general solution, one basic interval is found first and then shifted by whole periods in both directions. On $[0, 2\\pi)$ tangent covers two full periods, with asymptotes at $\\frac{\\pi}{2}$ and $\\frac{3\\pi}{2}$, so the pattern of solution intervals appears twice within one turn of the circle. Listing the intervals on $[0, 2\\pi)$ first, then checking that the general solution produces every one of them, confirms that the right period was used.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Compound Inequalities`,
    content: `A compound trigonometric inequality imposes two simultaneous bounds. For example:

@academic[formula_callout:Compound Inequalities
$$\\frac{1}{2} < \\sin(x) \\leq \\frac{\\sqrt{3}}{2}$$]@

This requires $\\sin(x) > \\frac{1}{2}$ and $\\sin(x) \\leq \\frac{\\sqrt{3}}{2}$ simultaneously.

**Step 1: Solve each inequality separately.**

$\\sin(x) > \\frac{1}{2}$ on $[0, 2\\pi)$: $x \\in \\left(\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\right)$

$\\sin(x) \\leq \\frac{\\sqrt{3}}{2}$ on $[0, 2\\pi)$: $x \\in \\left[0, \\frac{\\pi}{3}\\right] \\cup \\left[\\frac{2\\pi}{3}, 2\\pi\\right)$

**Step 2: Intersect the solution sets.**

The intersection is the set of $x$ values that satisfy both conditions:

@academic[formula_callout:Compound Inequalities
$$x \\in \\left(\\frac{\\pi}{6}, \\frac{\\pi}{3}\\right] \\cup \\left[\\frac{2\\pi}{3}, \\frac{5\\pi}{6}\\right)$$]@

Graphically, this corresponds to the region where the sine curve lies strictly above $y = \\frac{1}{2}$ and at or below $y = \\frac{\\sqrt{3}}{2}$ — the band between the two horizontal lines, with appropriate endpoint inclusion.

The unit circle interpretation is equally clear: identify the arcs satisfying each condition, then take their overlap. For the example above, the first condition selects the upper arc from $\\frac{\\pi}{6}$ to $\\frac{5\\pi}{6}$, and the second condition excludes the portion between $\\frac{\\pi}{3}$ and $\\frac{2\\pi}{3}$ (where sine exceeds $\\frac{\\sqrt{3}}{2}$). What remains is two symmetric segments flanking the excluded zone.`,
    before: ``,
    after: ``,
    link: ``,
  },
obj7: {
    title: `Inequalities Involving Transformed Functions`,
    content: `When the trigonometric function is transformed — $2\\sin(3x) - 1 > 0$, for instance — the inequality must be handled in stages.

**Step 1: Isolate the trigonometric expression.** Rearrange to place the function on one side:

@academic[formula_callout:Inequalities Involving Transformed Functions
$$2\\sin(3x) > 1 \\quad \\Rightarrow \\quad \\sin(3x) > \\frac{1}{2}$$]@

**Step 2: Solve for the inner argument.** Let $u = 3x$. The inequality $\\sin(u) > \\frac{1}{2}$ has the solution — an interval whose endpoints carry the integer parameter of the [general-solution notation](!/trigonometry/equations#notation):

@academic[formula_callout:Inequalities Involving Transformed Functions
$$u \\in \\left(\\frac{\\pi}{6} + 2n\\pi, \\quad \\frac{5\\pi}{6} + 2n\\pi\\right)$$]@

**Step 3: Recover the variable.** Divide by 3:

@academic[formula_callout:Inequalities Involving Transformed Functions
$$x \\in \\left(\\frac{\\pi}{18} + \\frac{2n\\pi}{3}, \\quad \\frac{5\\pi}{18} + \\frac{2n\\pi}{3}\\right)$$]@

**Step 4: Restrict to the target interval.** On $[0, 2\\pi)$, substitute $n = 0, 1, 2$ (since the period of $\\sin(3x)$ is $\\frac{2\\pi}{3}$, three periods fit within $[0, 2\\pi)$):

- $n = 0$: $\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right)$
- $n = 1$: $\\left(\\frac{\\pi}{18} + \\frac{2\\pi}{3}, \\frac{5\\pi}{18} + \\frac{2\\pi}{3}\\right) = \\left(\\frac{13\\pi}{18}, \\frac{17\\pi}{18}\\right)$
- $n = 2$: $\\left(\\frac{\\pi}{18} + \\frac{4\\pi}{3}, \\frac{5\\pi}{18} + \\frac{4\\pi}{3}\\right) = \\left(\\frac{25\\pi}{18}, \\frac{29\\pi}{18}\\right)$

@academic[pitfall,aside:true,width:35%:Leaving the period undivided
Dividing only $\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$ by $3$ and keeping $+2n\\pi$ leaves one interval on $[0, 2\\pi)$, $\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right)$, and loses the other two. The period is divided too: $+\\frac{2n\\pi}{3}$.
[Read more](!#pitfall-leaving-the-period-undivided)]@

The multiplier in the argument multiplies the number of solution intervals within a fixed domain — the same phenomenon seen in [multiple-angle equations](!/trigonometry/equations). A positive integer coefficient $B$ in $\\sin(Bx)$ creates $B$ copies of the basic solution pattern within one $2\\pi$ interval.

Vertical shifts ($+D$) and amplitude changes ($A$) affect the threshold value after isolation. Phase shifts ($-C$) offset the interval boundaries. But the core method remains the same: isolate, solve for the inner argument, recover the outer variable, and restrict to the domain.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Domain Considerations for Reciprocal and Quotient Functions`,
    content: `Inequalities involving tangent, cotangent, secant, or cosecant require attention to the domains of these functions — specifically, the vertical asymptotes where they are undefined.

@academic[example:Example
Solve $\\sec(x) \\geq 2$ on $[0, 2\\pi)$.

Rewrite using the reciprocal: $\\frac{1}{\\cos(x)} \\geq 2$. This requires two conditions simultaneously:

1. $\\cos(x) > 0$ (secant is positive only when cosine is positive)
2. $\\cos(x) \\leq \\frac{1}{2}$ (taking the reciprocal of both sides reverses the inequality, since $\\cos(x) > 0$)

The intersection of $\\cos(x) > 0$ and $\\cos(x) \\leq \\frac{1}{2}$ on $[0, 2\\pi)$:

$\\cos(x) > 0$ on $\\left[0, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, 2\\pi\\right)$

$\\cos(x) \\leq \\frac{1}{2}$ on $\\left[\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right]$

Intersection: $\\left[\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, \\frac{5\\pi}{3}\\right]$

The points $x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$ are excluded because secant is undefined there (vertical asymptotes on the [graph](!/trigonometry/graphs)).]@

@academic[pitfall,aside:true,width:35%:Flipping without the sign condition
Turning $\\sec(x) \\geq 2$ straight into $\\cos(x) \\leq \\frac{1}{2}$ gives $\\left[\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right]$, which keeps $x = \\pi$, where $\\sec(\\pi) = -1$. With $\\cos(x) > 0$ the answer is $\\left[\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, \\frac{5\\pi}{3}\\right]$.
[Read more](!#pitfall-flipping-without-the-sign-condition)]@

The reversal of the inequality direction when taking the reciprocal deserves emphasis. If $\\cos(x) > 0$ and $\\frac{1}{\\cos(x)} \\geq 2$, then $\\cos(x) \\leq \\frac{1}{2}$. If $\\cos(x) < 0$ and $\\frac{1}{\\cos(x)} \\geq 2$, there is no solution — a negative reciprocal cannot exceed 2. This case analysis — splitting based on the sign of the denominator — is essential for all inequalities involving reciprocal or quotient [functions](!/trigonometry/functions).`,
    before: ``,
    after: ``,
    link: ``,
  },

    // NEW capstone section
    obj9:{
      title:`Summary of Inequality Forms and Their Solution Approaches`,
      content:`Trigonometric inequalities split into a handful of recognizable forms, each with its own first move and characteristic solution structure. The table below maps every form discussed above to the starting step, the shape of its solution set, and the period over which the pattern repeats.`,
      before:``,
      after:``,
      link:'',

    },
    obj10:{
      title:``,
      content:``,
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

    obj16:{
      title:`Common Pitfalls`,
      content:`Five mistakes come up again and again when trigonometric inequalities are solved. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip forgets that these functions are periodic and not increasing. $\\sin(x) > \\frac{1}{2}$ holds only between its two boundary angles, a cosine inequality may hold outside them instead, tangent repeats every $\\pi$, the period is divided along with the angle when $3x$ becomes $x$, and turning $\\sec(x) \\geq 2$ into a cosine inequality needs $\\cos(x) > 0$. Testing one angle in each piece of the answer catches every slip.`,
      link:'',
    },

    faq: {
      title: `Trigonometric Inequalities FAQ`,
    },
  }


  const introContent = {
  id: "intro",
   title: `Finding Intervals Where Trigonometric Conditions Hold`,
  content: `A trigonometric [equation](!/trigonometry/equations) asks: at which angles does a function hit a specific value? A trigonometric inequality asks a broader question: over which intervals does a function stay above, below, or between given bounds? The answer is not a set of isolated angles but a union of intervals — continuous stretches of the real line where the condition is satisfied. And because the trigonometric functions are periodic, these intervals repeat.

Two methods dominate. The graphical approach plots the function and a horizontal boundary line, then reads off the regions where the curve lies on the correct side. The [unit circle](!/trigonometry/unit-circle) approach identifies the boundary angles (the solutions of the corresponding equation) and determines which arc of the circle satisfies the inequality by examining the sign of the function along that arc. Both methods yield the same result; the choice depends on whether a visual or geometric perspective is more natural for the problem at hand. In either case, the underlying logic draws on the same [properties](!/trigonometry/properties) — periodicity, boundedness, continuity — and the same evaluation skills used in equation solving.`,
};





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures. Two renderers: curveFeature for the curve scenes,
  // circleArc for the side-by-side, which takes the curve panel as a
  // pre-rendered string rather than learning to draw curves itself.
  const cfSolutionsAsIntervals = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'Points against a stretch',
    xRange: [0, 2 * Math.PI], yRange: [-1.5, 1.6], panelWidth: 500, panelHeight: 250,
    yTicks: [{ at: 0.5, label: '\u00bd' }],
    panels: [{ curves: [{ fn: 'sin' }], marks: [
      { type: 'vspan', from: Math.PI / 6, to: 5 * Math.PI / 6, color: 'resultFill', opacity: 0.42 },
      { type: 'hline', at: 0.5, color: 'negation' },
      { type: 'points', at: [Math.PI / 6, 5 * Math.PI / 6], labels: ['\u03c0/6', '5\u03c0/6'], color: 'negation', r: 4.5 },
      { type: 'bracket', orient: 'h', y: -1.15, from: Math.PI / 6, to: 5 * Math.PI / 6, label: 'sin x > \u00bd  \u2014 every angle between', color: 'resultStroke' },
      { type: 'note', at: Math.PI / 6, y: 1.42, text: 'sin x = \u00bd  \u2014 just these two', anchor: 'start', color: 'negation', size: 11 },
    ] }],
  };
  const cfCompoundInequality = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'The overlap of two bounds',
    xRange: [0, 2 * Math.PI], yRange: [-2.35, 1.45], panelWidth: 540, panelHeight: 300,
    yTicks: [{ at: 0.5, label: '\u00bd' }, { at: 0.866, label: '\u221a3/2' }],
    panels: [{ curves: [{ fn: 'sin' }], marks: [
      { type: 'vspan', from: Math.PI / 6, to: Math.PI / 3, color: 'resultFill', opacity: 0.42 },
      { type: 'vspan', from: 2 * Math.PI / 3, to: 5 * Math.PI / 6, color: 'resultFill', opacity: 0.42 },
      { type: 'hline', at: 0.5, color: 'primary' },
      { type: 'hline', at: 0.866, color: 'secondary' },
      { type: 'bracket', orient: 'h', y: -1.28, from: Math.PI / 6, to: 5 * Math.PI / 6, label: 'sin x > \u00bd', color: 'primary' },
      { type: 'bracket', orient: 'h', y: -1.72, from: 0, to: Math.PI / 3, color: 'secondary' },
      { type: 'bracket', orient: 'h', y: -1.72, from: 2 * Math.PI / 3, to: 2 * Math.PI, label: 'sin x \u2264 \u221a3/2', color: 'secondary' },
      { type: 'bracket', orient: 'h', y: -2.16, from: Math.PI / 6, to: Math.PI / 3, color: 'resultStroke' },
      { type: 'bracket', orient: 'h', y: -2.16, from: 2 * Math.PI / 3, to: 5 * Math.PI / 6, label: 'both \u2014 the overlap', color: 'resultStroke' },
    ] }],
  };
  const caUnitCircleMethod = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'compare', gap: 22, noteSpace: 26,
    svgTitle: 'The same inequality is one arc on the circle and one band under the curve',
    panels: [
      { kind: 'cut', width: 300, height: 240, cx: 150, cy: 132, r: 92, at: 0.7071,
        cutLabel: 'y = \u221a2/2', endpointLabels: ['\u03c0/4', '3\u03c0/4'],
        arcNote: 'the arc above the line', title: 'on the circle' },
      { svg: renderCurveFeature({
          kind: 'single', xRange: [0, 2 * Math.PI], yRange: [-1.4, 1.5], panelWidth: 300, panelHeight: 240,
          panels: [{ curves: [{ fn: 'sin' }], marks: [
            { type: 'vspan', from: Math.PI / 4, to: 3 * Math.PI / 4, color: 'resultFill', opacity: 0.42 },
            { type: 'hline', at: 0.7071, color: 'negation' },
            { type: 'points', at: [Math.PI / 4, 3 * Math.PI / 4], labels: ['\u03c0/4', '3\u03c0/4'], color: 'resultStroke', r: 4 },
          ] }],
        }), title: 'under the curve' },
    ],
    notes: [{ text: 'same two angles, same answer', x: 322, y: 282, color: 'text', size: 12 }],
  };

  const conceptIntroFigures = {
    anglesTable: ciAnglesTable,
  };

  const demoUnits = {
    graphical: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sin,
      caption: 'y = sin x: where the curve sits above a level',
      text: 'Where the wave lies above a chosen height is an interval, not a point: for the level 1/2 the curve is above it from 30&#176; to 150&#176; and then again one period later, and below it everywhere else in the cycle. The marker at 60&#176; sits inside that interval, at height 0.866. Move the marker along the curve and watch it enter and leave the solution set on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    secDomain: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sec,
      caption: 'y = sec x: asymptotes at every zero of cosine',
      text: 'The upward branches of the secant curve sit only where the cosine is positive and never dip below 1, so sec&#8201;x &#8805; 2 is solved on those branches alone, away from the asymptotes at 90&#176; and 270&#176;, which must be excluded from any solution set. The marker at 60&#176; reads exactly 2, an endpoint of the answer. Trace a branch out to its asymptote on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    solutionsAsIntervals: demoUnitFrame({
      svg: renderCurveFeature(cfSolutionsAsIntervals),
      caption: 'Two points, or everything between them',
      text: 'The equation is answered by the two marked crossings and nothing else. The inequality is answered by the whole shaded stretch between them &#8212; and it is continuity that guarantees no gaps appear inside, since the curve cannot get back below the line without crossing it again.',
    }),
    unitCircleMethod: demoUnitFrame({
      svg: renderCircleArc(caUnitCircleMethod),
      caption: 'Arc on the left, band on the right',
      text: 'Both panels answer sin&#8201;x &#8805; &#8730;2/2 and both give &#960;/4 and 3&#960;/4. On the circle the answer is the arc whose points sit above the line; under the curve it is the interval where the graph sits above the same height. Picking a method is a matter of which picture you find quicker to read.',
    }),
    compoundInequality: demoUnitFrame({
      svg: renderCurveFeature(cfCompoundInequality),
      caption: 'Two bounds, one answer',
      text: 'Each bound has its own solution set, drawn as a bar under the curve. The compound inequality is satisfied only where the two bars overlap, which here breaks the answer into two separate intervals rather than one.',
    }),
  };

  // DecisionMaker + DecisionWalker (obj9): trig-inequality-decision
  const trigInequalityDecision = {
    header: {
      kicker: 'trigonometric inequalities',
      title: 'What is the first step?',
      lede: 'Reduce the inequality to a basic one, then let the size of a decide its shape.',
    },
    start: 'recip',
    nodes: {
      recip: { question: 'Reciprocal function: sec or csc?', answers: [
        { label: 'yes', to: 'reciprocal' },
        { label: 'no', to: 'compound' },
      ] },
      compound: { question: 'Compound: a ⋛ f(x) ⋛ b?', answers: [
        { label: 'yes', to: 'split' },
        { label: 'no', to: 'transformed' },
      ] },
      transformed: { question: 'Transformed: A·f(Bx + C) + D?', answers: [
        { label: 'yes', to: 'subst' },
        { label: 'no', to: 'size' },
      ] },
      size: { question: 'How large is |a|?', hint: 'for sin or cos; tan takes every value', answers: [
        { label: 'more than 1', to: 'outside' },
        { label: 'exactly 1', to: 'edge' },
        { label: 'less than 1', to: 'basic' },
      ] },
    },
    outcomes: {
      reciprocal: { title: 'Split by the sign of f(x)', action: 'take the reciprocal carefully on each branch; asymptotes are always excluded', link: { label: 'Reciprocal functions', href: '/trigonometry/inequalities#8' } },
      split: { title: 'Solve each side separately', action: 'the solution is the intersection of the two sets', link: { label: 'Compound inequalities', href: '/trigonometry/inequalities#6' } },
      subst: { title: 'Isolate f, let u = Bx + C', action: 'solve the basic form in u, then scale by 1/|B| and shift', link: { label: 'Transformed functions', href: '/trigonometry/inequalities#7' } },
      outside: { title: 'All reals or empty', action: 'no boundary equation needed', tone: 'done', link: { label: 'Sine inequalities', href: '/trigonometry/inequalities#4' } },
      edge: { title: 'Isolated points, all reals or empty', action: 'compare a with the range [−1, 1]', tone: 'done', link: { label: 'Sine inequalities', href: '/trigonometry/inequalities#4' } },
      basic: { title: 'Solve f(x) = a for the boundaries', action: 'a union of intervals, open or closed by strictness', link: { label: 'Sine inequalities', href: '/trigonometry/inequalities#4' } },
    },
    last: [{ label: 'Then', text: 'Repeat the pattern with the period: 2π for sin, cos, sec and csc; π for tan and cot.' }],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-arcsin-of-both-sides', name: `Taking arcsin of both sides`, errorAt: 0,
        what: `The inequality $\\sin(x) > \\frac{1}{2}$ is handled like a linear one: arcsin is applied to both sides, and the result is read as $x > \\arcsin\\left(\\frac{1}{2}\\right)$. Arcsine returns a single angle; it says nothing about where sine stays above the level.`,
        wrong: [`$\\sin(x) > \\frac{1}{2} \\Rightarrow x > \\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$, so every angle above $\\frac{\\pi}{6}$ is taken as a solution.`],
        right: [`$\\sin(x) = \\frac{1}{2}$ at $x = \\frac{\\pi}{6}$ and $x = \\frac{5\\pi}{6}$ on $[0, 2\\pi)$, and sine is above $\\frac{1}{2}$ only between them. The answer is $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$, and in general $x \\in \\left(\\frac{\\pi}{6} + 2n\\pi, \\frac{5\\pi}{6} + 2n\\pi\\right)$.`],
        why: `In algebra, applying an increasing function to both sides keeps an inequality true, and arcsin looks like the step that undoes sine. But sine is increasing only on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, and the solution set reaches beyond that stretch.`,
        check: `Test an angle from the claimed answer. $x = \\pi$ satisfies $x > \\frac{\\pi}{6}$, but $\\sin(\\pi) = 0$, which is not above $\\frac{1}{2}$.` },
      { id: 'taking-the-arc-between-the-boundary-angles', name: `Taking the arc between the boundary angles`, errorAt: 0,
        what: `Once the boundary angles are found, the interval between them is written as the answer without checking on which side of the line the curve lies there.`,
        wrong: [`For $\\cos(x) > \\frac{1}{2}$ on $[0, 2\\pi)$, the boundary angles are $\\frac{\\pi}{3}$ and $\\frac{5\\pi}{3}$, and the answer is given as $\\left(\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right)$.`],
        right: [`Test one angle in each piece. $\\cos(0) = 1 > \\frac{1}{2}$, so the piece at the start belongs; $\\cos(\\pi) = -1 < \\frac{1}{2}$, so the middle piece does not; $\\cos\\left(\\frac{11\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2} > \\frac{1}{2}$, so the piece at the end belongs. The answer is $\\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$.`],
        why: `For $\\sin(x) > a$ with $a > 0$ the answer really is the interval between the two boundary angles, and that pattern is copied to other functions and other directions.`,
        check: `The middle of the claimed interval must satisfy the inequality. Here the middle is $x = \\pi$, and $\\cos(\\pi) = -1$ fails.` },
      { id: 'repeating-tangent-every-2', name: `Repeating tangent every 2π`, errorAt: 0,
        what: `The general solution of a tangent inequality is written with the period $2\\pi$, copied from sine and cosine. Tangent repeats every $\\pi$, so half of the solution intervals are lost.`,
        wrong: [`$\\tan(x) > 1$ has the basic interval $\\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$, and the general solution is written as $\\left(\\frac{\\pi}{4} + 2n\\pi, \\frac{\\pi}{2} + 2n\\pi\\right)$. On $[0, 2\\pi)$ this gives only $\\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$.`],
        right: [`The general solution is $\\left(\\frac{\\pi}{4} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$. On $[0, 2\\pi)$ it gives $\\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{5\\pi}{4}, \\frac{3\\pi}{2}\\right)$.`],
        why: `Most inequalities on the page involve sine and cosine, whose period is $2\\pi$, so $+2n\\pi$ is added by habit.`,
        check: `Test an angle in the lost interval. $\\tan\\left(\\frac{4\\pi}{3}\\right) = \\sqrt{3} \\approx 1.732 > 1$, so $\\left(\\frac{5\\pi}{4}, \\frac{3\\pi}{2}\\right)$ belongs to the answer.` },
      { id: 'leaving-the-period-undivided', name: `Leaving the period undivided`, errorAt: 0,
        what: `When $x$ is recovered from $u = 3x$, only the two endpoint angles are divided by $3$, and the term $+2n\\pi$ is copied unchanged.`,
        wrong: [`$u \\in \\left(\\frac{\\pi}{6} + 2n\\pi, \\frac{5\\pi}{6} + 2n\\pi\\right)$ becomes $x \\in \\left(\\frac{\\pi}{18} + 2n\\pi, \\frac{5\\pi}{18} + 2n\\pi\\right)$, which on $[0, 2\\pi)$ gives only $\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right)$.`],
        right: [`The whole expression is divided by $3$, so $x \\in \\left(\\frac{\\pi}{18} + \\frac{2n\\pi}{3}, \\frac{5\\pi}{18} + \\frac{2n\\pi}{3}\\right)$. On $[0, 2\\pi)$ this gives $\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right) \\cup \\left(\\frac{13\\pi}{18}, \\frac{17\\pi}{18}\\right) \\cup \\left(\\frac{25\\pi}{18}, \\frac{29\\pi}{18}\\right)$.`],
        why: `The term $+2n\\pi$ looks like a fixed label that marks a general solution, not a part of the expression being divided.`,
        check: `$\\sin(3x)$ has period $\\frac{2\\pi}{3}$, so three intervals must appear on $[0, 2\\pi)$. A test angle confirms a lost one: at $x = \\frac{5\\pi}{6}$, $3x = \\frac{5\\pi}{2}$ and $2\\sin\\left(\\frac{5\\pi}{2}\\right) - 1 = 1 > 0$.` },
      { id: 'flipping-without-the-sign-condition', name: `Flipping without the sign condition`, errorAt: 0,
        what: `To solve $\\sec(x) \\geq 2$, both sides are flipped to $\\cos(x) \\leq \\frac{1}{2}$ without the condition $\\cos(x) > 0$. Taking reciprocals reverses an inequality only when both sides have the same sign.`,
        wrong: [`$\\sec(x) \\geq 2 \\Rightarrow \\cos(x) \\leq \\frac{1}{2} \\Rightarrow x \\in \\left[\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right]$.`],
        right: [`$\\sec(x) \\geq 2$ needs $\\cos(x) > 0$ as well as $\\cos(x) \\leq \\frac{1}{2}$. Intersecting $\\left[0, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, 2\\pi\\right)$ with $\\left[\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right]$ gives $\\left[\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right) \\cup \\left(\\frac{3\\pi}{2}, \\frac{5\\pi}{3}\\right]$.`],
        why: `"take the reciprocal and reverse the sign" is learned with positive numbers, where it always works, and the sign of $\\cos(x)$ changes across the interval without being visible in the inequality.`,
        check: `Test an angle from the claimed answer. At $x = \\pi$, $\\sec(\\pi) = \\frac{1}{\\cos(\\pi)} = -1$, which is not $\\geq 2$; at $x = \\frac{\\pi}{2}$, secant is not even defined.` },
    ],
  };

  const transformedInequalitySteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$2\\sin(3x) - 1 > 0$ on $[0, 2\\pi)$',
      rows: [
        { step: 'Isolate the trigonometric expression', example: '$\\sin(3x) > \\frac{1}{2}$' },
        { step: 'Solve for the inner argument', stepSub: 'Let $u = 3x$', example: '$u \\in \\left(\\frac{\\pi}{6} + 2n\\pi,\\ \\frac{5\\pi}{6} + 2n\\pi\\right)$' },
        { step: 'Recover the variable', stepSub: 'Divide by $3$', example: '$x \\in \\left(\\frac{\\pi}{18} + \\frac{2n\\pi}{3},\\ \\frac{5\\pi}{18} + \\frac{2n\\pi}{3}\\right)$' },
        { step: 'Restrict to the target interval', stepSub: 'Substitute $n = 0, 1, 2$', example: '$\\left(\\frac{\\pi}{18}, \\frac{5\\pi}{18}\\right)$, $\\left(\\frac{13\\pi}{18}, \\frac{17\\pi}{18}\\right)$, $\\left(\\frac{25\\pi}{18}, \\frac{29\\pi}{18}\\right)$' },
      ],
    },
  };

  const graphicalMethodSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\cos(x) > \\frac{1}{2}$ on $[0, 2\\pi)$',
      rows: [
        { step: 'Graph the function', example: '$y = \\cos(x)$ on $[0, 2\\pi)$' },
        { step: 'Draw the boundary line', example: '$y = \\frac{1}{2}$' },
        { step: 'Identify the intersection points', stepSub: 'The solutions of the corresponding equation', example: '$x = \\frac{\\pi}{3}$ and $x = \\frac{5\\pi}{3}$' },
        { step: 'Read the solution intervals', stepSub: 'Where the curve lies above the line', example: '$\\left[0, \\frac{\\pi}{3}\\right) \\cup \\left(\\frac{5\\pi}{3}, 2\\pi\\right)$' },
      ],
    },
  };

   return {
      props:{
    graphicalMethodSteps,
    transformedInequalitySteps,
    pitfallData,
    trigInequalityDecision,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj1Table,
         obj3Table,
         obj4Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Trigonometric Inequalities | Learn Math Class",
        description: "Master trigonometric inequalities: solve using graphs and the unit circle, express solutions in interval notation, and handle compound inequalities.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/inequalities",
         name: "Trigonometric Inequalities"
      },

       }
    }
   }

export default function InequalitiesPage({ graphicalMethodSteps, transformedInequalitySteps, pitfallData,trigInequalityDecision, 
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  obj3Table,
  obj4Table,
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
        lead: `Solving sin x = 1/2 means finding angles. Solving sin x > 1/2 asks something different.`,
        content: [
          `Test a few angles between $0$ and $\\pi$ against both questions.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `The equation is met at two angles; the inequality at every angle between them.`,
        content: [
          ciTable('anglesTable'),
          `The equation's two solutions become the endpoints of the inequality's interval $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Between two crossings a continuous function cannot change sides, so solutions come in whole stretches.`,
        content: [
          `This shift from points to intervals is a consequence of continuity. Since sine is continuous, if $\\sin(a) > \\frac{1}{2}$ and $\\sin(b) > \\frac{1}{2}$ and there is no point between $a$ and $b$ where $\\sin(x) = \\frac{1}{2}$, then $\\sin(x) > \\frac{1}{2}$ for every $x$ between $a$ and $b$. The boundary points — the solutions of the corresponding equation — are where the function crosses the threshold, and the intervals between them are where the inequality holds.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **solution set of a trigonometric inequality** is a union of intervals of angles, bounded by solutions of the matching equation and repeated with the function's period.`,
        formula: [
          `The solution to a trigonometric inequality is fundamentally different from the solution to an equation. An equation like $\\sin(x) = \\frac{1}{2}$ produces isolated points: $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$, plus their periodic repetitions. An inequality like $\\sin(x) > \\frac{1}{2}$ produces intervals: the entire stretch of angles between $\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$ (exclusive), plus periodic repetitions.`,
        ],
        footer: `So on $[0, 2\\pi)$, $\\sin(x) > \\frac{1}{2}$ holds exactly for $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$, and in general for $\\frac{\\pi}{6} + 2k\\pi < x < \\frac{5\\pi}{6} + 2k\\pi$.`,
      },
      {
        id: 'kind',
        lead: `The intervals repeat with the period, and their endpoints depend on whether the inequality is strict.`,
        content: [
          `On a restricted interval like $[0, 2\\pi)$, the solution is a finite union of intervals. In general solution form, the pattern repeats: each interval shifts by $2\\pi$ (for sine, cosine, cosecant, secant) or $\\pi$ (for tangent, cotangent) to produce the complete solution set.`,
          `@academic[fact,id:strict-inequality-open-intervals:Strict inequalities give open intervals
The boundary points are found by solving an equation, so they look like solutions. At a boundary point the two sides are equal, so a strict inequality fails there, while it holds just inside. The solution intervals are open at those points.
---
builton: Sine | /trigonometry/definitions#sine
summary: With $>$ or $<$, the boundary points are left out.]@`,
          `At vertical asymptotes, the interval is always open, since the function is undefined. Open and closed endpoints are exactly what the brackets and parentheses of [interval notation](!/math-symbols/functions) record.`,
          <div key={'unit-solutionsAsIntervals'} dangerouslySetInnerHTML={{ __html: demoUnits.solutionsAsIntervals }} />,
          `Whether each endpoint belongs to the answer is then decided by whether the inequality is strict.`,
          `The two regimes — equation and inequality — contrast on every structural attribute that matters for how the solution is built and written, as the comparison below makes explicit.`,
          <DiagramFrameV2
            key={'feature-matrix-inequalities-solutions-as-intervals-matrix'}
            id="inequalities-solutions-as-intervals-matrix"
            title="Solutions as Intervals"
            source="/trigonometry/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrameV2>,
          `@academic[punchline:An inequality is answered by whole stretches of angles, not by points, and the stretches repeat with the function's period.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `An inverse function alone does not solve a trigonometric inequality.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Taking arcsin of both sides
Applying arcsin to both sides of $\\sin(x) > \\frac{1}{2}$ gives $x > \\frac{\\pi}{6}$, which keeps $x = \\pi$, where $\\sin(\\pi) = 0$. On $[0, 2\\pi)$ the answer is $\\frac{\\pi}{6} < x < \\frac{5\\pi}{6}$.
[Read more](!#pitfall-taking-arcsin-of-both-sides)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the graphical and unit circle methods, sine, cosine and tangent inequalities, compound inequalities, transformed functions, domain restrictions for reciprocal and quotient functions, a summary of approaches and common pitfalls.`,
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
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-graphical'} dangerouslySetInnerHTML={{ __html: demoUnits.graphical }} />,
          `The method turns every inequality into a question about where a familiar curve lies relative to a line.`,
          <DiagramFrame key={'obj2-procedure'} id="graphical-method-steps" title="The four steps on one inequality"
            source="/trigonometry/inequalities" related={false}
            before={"The four steps on the inequality from this section's example. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={graphicalMethodSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-unitCircleMethod'} dangerouslySetInnerHTML={{ __html: demoUnits.unitCircleMethod }} />,
          `For cosine the same reasoning applies to a vertical line, since cosine is the $x$-coordinate.`,
          <DiagramFrameV2
            key={'feature-matrix-inequalities-unit-circle-method-matrix'}
            id="inequalities-unit-circle-method-matrix"
            title="The Unit Circle Method"
            source="/trigonometry/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrameV2
            key={'feature-matrix-inequalities-solving-sine-inequalities-matrix'}
            id="inequalities-solving-sine-inequalities-matrix"
            title="Solving Sine Inequalities"
            source="/trigonometry/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-compoundInequality'} dangerouslySetInnerHTML={{ __html: demoUnits.compoundInequality }} />,
          `Each of those intervals then repeats every $2\\pi$ in the general solution.`,
          `@academic[punchline:A compound inequality is two inequalities at once: solve each on its own, then keep only the overlap.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame key={'obj7-procedure'} id="transformed-trig-inequality-steps" title="The four steps in one view"
            source="/trigonometry/inequalities" related={false}
            before={"The four steps of this section side by side with their results. Press Next to carry out one step at a time."}>
            <ProcedureV2 data={transformedInequalitySteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-secDomain'} dangerouslySetInnerHTML={{ __html: demoUnits.secDomain }} />,
          `Excluding the asymptotes is not a technicality: at those angles the inequality has no left-hand side at all.`,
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
            id="trig-inequality-pitfalls"
            title="Common pitfalls with trigonometric inequalities"
            source="/trigonometry/inequalities"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // NEW capstone section: obj9
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrameV2
            key={'feature-matrix-inequalities-summary-inequality-forms-their-matrix'}
            id="inequalities-summary-inequality-forms-their-matrix"
            title="Summary of Inequality Forms and Their Solution Approaches"
            source="/trigonometry/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrameV2>,
          `The six forms as a checklist. The first three checks peel off the structure around the function; what is left is a basic inequality, and the size of $a$ decides its shape.`,
          <DiagramFrameV2
            key={'obj9-decision'}
            id="trig-inequality-decision"
            title="First step for a trigonometric inequality"
            source="/trigonometry/inequalities"
          >
            <DecisionBox data={trigInequalityDecision} />
          </DiagramFrameV2>,
          `Two of the exits need no solving at all. When $|a| > 1$ or $|a| = 1$ for sine or cosine, comparing $a$ with the range $[-1, 1]$ already gives the answer, and the [table of edge cases](!#4) lists every one of them.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a trigonometric inequality](!/trigonometry/methods/trig-inequalities) →@`,
        ]
    },
    // {
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Inequalities</h1>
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