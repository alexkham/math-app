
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
//     'trigonometric properties',
//     'periodicity trig functions',
//     'even odd trig functions',
//     'boundedness sine cosine',
//     'zeros of trig functions',
//     'trig function discontinuities',
//     'vertical asymptotes trig',
//     'monotonicity trig intervals',
//     'extrema trig functions',
//     'domain range trig functions',
//     'continuity trigonometric functions',
//     'period 2pi pi',
//     'sine cosine range -1 to 1',
//     'trig function behavior'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'
//   const defLink = (slug) => `/trigonometry/definitions#${slug}`

//   // ---------- TABLES ----------

//   // obj8 — aggregation: function identity (period, parity, range)
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Period</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Parity</th>
//       <th style="${tableHeaders.aggregation}">Range</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('sine')}" style="${linkStyle}">sin</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosine')}" style="${linkStyle}">cos</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('tangent')}" style="${linkStyle}">tan</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosecant')}" style="${linkStyle}">csc</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('secant')}" style="${linkStyle}">sec</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="${defLink('cotangent')}" style="${linkStyle}">cot</a></td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">π</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">odd</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — summary capstone: critical-point landscape
//   // Zeros, asymptotes, principal monotonic interval, extrema for each of the six functions.
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Function</th>
//       <th style="${tableHeaders.summary}">Zeros</th>
//       <th style="${tableHeaders.summary}">Asymptotes</th>
//       <th style="${tableHeaders.summary}">Principal monotonic interval</th>
//       <th style="${tableHeaders.summary}">Extrema</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('sine')}" style="${linkStyle}">sin</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π/2, π/2] (increasing)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">max 1 at π/2 + 2nπ; min −1 at 3π/2 + 2nπ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosine')}" style="${linkStyle}">cos</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π] (decreasing)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">max 1 at 2nπ; min −1 at π + 2nπ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('tangent')}" style="${linkStyle}">tan</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−π/2, π/2) (increasing)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none (unbounded)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosecant')}" style="${linkStyle}">csc</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π/2, 0) ∪ (0, π/2] (decreasing on each piece)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local min 1 at π/2 + 2nπ; local max −1 at 3π/2 + 2nπ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('secant')}" style="${linkStyle}">sec</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π/2) ∪ (π/2, π] (increasing on each piece)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local min 1 at 2nπ; local max −1 at π + 2nπ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="${defLink('cotangent')}" style="${linkStyle}">cot</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">π/2 + nπ</td>
//       <td style="padding: 12px 15px; color: #34495e;">nπ</td>
//       <td style="padding: 12px 15px; color: #34495e;">(0, π) (decreasing)</td>
//       <td style="padding: 12px 15px; color: #34495e;">none (unbounded)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   const faqQuestions = {
//     obj1: {
//       question: "What does it mean for trigonometric functions to be periodic?",
//       answer: "A periodic function repeats its values at regular intervals. Sine, cosine, cosecant, and secant have period 2π, meaning their values repeat every 2π radians. Tangent and cotangent have the shorter period π. Periodicity means every trigonometric graph is fully determined by one period, and equations produce infinite families of solutions spaced by the period."
//     },
//     obj2: {
//       question: "Which trigonometric functions are even and which are odd?",
//       answer: "Cosine and secant are even functions, meaning f(-θ) = f(θ) — their graphs are symmetric about the y-axis. Sine, tangent, cosecant, and cotangent are odd functions, meaning f(-θ) = -f(θ) — their graphs are symmetric about the origin. These symmetries follow from reflecting points across the x-axis on the unit circle."
//     },
//     obj3: {
//       question: "Why are sine and cosine bounded between -1 and 1?",
//       answer: "Sine and cosine represent the y-coordinate and x-coordinate of a point on the unit circle, which has radius 1. Since every point on the unit circle satisfies x² + y² = 1, both coordinates must satisfy |x| ≤ 1 and |y| ≤ 1. No rotation can produce a value outside [-1, 1], making sine and cosine the only bounded trigonometric functions."
//     },
//     obj4: {
//       question: "Where are the trigonometric functions undefined?",
//       answer: "Tangent and secant are undefined wherever cosine equals zero, which occurs at θ = π/2 + nπ for every integer n. Cotangent and cosecant are undefined wherever sine equals zero, at θ = nπ. At these points the functions have vertical asymptotes. Sine and cosine are continuous everywhere with no discontinuities."
//     },
//     obj5: {
//       question: "What are the zeros of the trigonometric functions?",
//       answer: "Sine has zeros at θ = nπ (integer multiples of π). Cosine has zeros at θ = π/2 + nπ (odd multiples of π/2). Tangent has the same zeros as sine, at θ = nπ. Cotangent has the same zeros as cosine, at θ = π/2 + nπ. Cosecant and secant have no zeros because the reciprocal of a real number can never equal zero."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Trigonometric Properties",
//       "description": "Explore the structural properties of trigonometric functions: periodicity, even/odd symmetry, boundedness, zeros, continuity, monotonicity, and extrema.",
//       "url": "https://www.learnmathclass.com/trigonometry/properties",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Trigonometric Properties"
//       },
//       "teaches": [
//         "Periodicity of all six trigonometric functions",
//         "Even and odd symmetry classifications",
//         "Boundedness of sine and cosine within [-1, 1]",
//         "Zeros of each trigonometric function",
//         "Continuity and vertical asymptote locations",
//         "Monotonicity on principal intervals",
//         "Maximum and minimum values (extrema)",
//         "Side-by-side structural reference for all six functions across the seven core properties"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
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
//           "name": "Trigonometry",
//           "item": "https://www.learnmathclass.com/trigonometry"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Trigonometric Properties",
//           "item": "https://www.learnmathclass.com/trigonometry/properties"
//         }
//       ]
//     },

//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": faqQuestions[key].answer
//         }
//       }))
//     }
//   }

// //     const sectionsContent={

// //    obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## Core Concept
 
// // - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals
// // - [Unit Circle](!/trigonometry/definitions#unit_circle) — the geometric source of all trigonometric properties
 
// // ## The Six Functions
 
// // - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate; odd, bounded, period $2\\pi$
// // - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate; even, bounded, period $2\\pi$
// // - [Tangent](!/trigonometry/definitions#tangent) — $\\frac{y}{x}$; odd, unbounded, period $\\pi$
// // - [Cosecant](!/trigonometry/definitions#cosecant) — $\\frac{1}{\\sin\\theta}$; odd, unbounded below $|1|$
// // - [Secant](!/trigonometry/definitions#secant) — $\\frac{1}{\\cos\\theta}$; even, unbounded below $|1|$
// // - [Cotangent](!/trigonometry/definitions#cotangent) — $\\frac{\\cos\\theta}{\\sin\\theta}$; odd, unbounded, period $\\pi$

// // ## Formulas Used

// // ## Even-Odd Identities
 
// // - [Sine Odd Identity](!/trigonometry/formulas#sine_odd_identity) — $\\sin(-\\theta) = -\\sin\\theta$
// // - [Cosine Even Identity](!/trigonometry/formulas#cosine_even_identity) — $\\cos(-\\theta) = \\cos\\theta$
// // - [Tangent Odd Identity](!/trigonometry/formulas#tangent_odd_identity) — $\\tan(-\\theta) = -\\tan\\theta$
 
// // ## Periodicity Identities
 
// // - [Sine Periodicity](!/trigonometry/formulas#sine_periodicity) — $\\sin(\\theta + 2\\pi) = \\sin\\theta$
// // - [Cosine Periodicity](!/trigonometry/formulas#cosine_periodicity) — $\\cos(\\theta + 2\\pi) = \\cos\\theta$
// // - [Tangent Periodicity](!/trigonometry/formulas#tangent_periodicity) — $\\tan(\\theta + \\pi) = \\tan\\theta$

// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },

// //      obj1: {
// //     title: `Periodicity`,
// //     content: `A function $f$ is periodic if there exists a positive number $T$ such that $f(\\theta + T) = f(\\theta)$ for every $\\theta$ in the domain. The smallest such $T$ is the fundamental period.

// // Sine and cosine have period $2\\pi$:

// // $$\\sin(\\theta + 2\\pi) = \\sin(\\theta), \\quad \\cos(\\theta + 2\\pi) = \\cos(\\theta)$$

// // This is a geometric fact: after a full rotation of $2\\pi$ radians around the [unit circle](!/trigonometry/unit-circle), the point $(\\cos\\theta, \\sin\\theta)$ returns to its starting position. The coordinates — and therefore the function values — are unchanged. Adding any integer multiple of $2\\pi$ has no effect: $\\sin(\\theta + 2n\\pi) = \\sin(\\theta)$ for all integers $n$.

// // Cosecant and secant inherit the periods of their reciprocals. Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$ and sine has period $2\\pi$, cosecant also has period $2\\pi$. The same applies to secant via cosine.

// // Tangent and cotangent have the shorter period $\\pi$:

// // $$\\tan(\\theta + \\pi) = \\tan(\\theta), \\quad \\cot(\\theta + \\pi) = \\cot(\\theta)$$

// // The algebraic reason: $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but the ratio is unaffected. Geometrically, the point diametrically opposite $(\\cos\\theta, \\sin\\theta)$ on the unit circle has both coordinates negated, producing the same value of $\\frac{y}{x}$.

// // The practical consequence for [equations](!/trigonometry/equations): if $\\theta_0$ is a solution to a trigonometric equation, then $\\theta_0 + 2n\\pi$ (for sine, cosine, cosecant, secant) or $\\theta_0 + n\\pi$ (for tangent, cotangent) are also solutions. This generates the infinite families that characterize general solutions of trigonometric equations.

// // The practical consequence for [graphs](!/trigonometry/graphs): every trigonometric graph is fully determined by one period. The rest is repetition.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Even and Odd Symmetry`,
// //     content: `A function is even if $f(-\\theta) = f(\\theta)$ for all $\\theta$ in its domain — its graph is symmetric about the $y$-axis. A function is odd if $f(-\\theta) = -f(\\theta)$ — its graph is symmetric about the origin.

// // Among the six trigonometric functions, only two are even:

// // $$\\cos(-\\theta) = \\cos(\\theta), \\quad \\sec(-\\theta) = \\sec(\\theta)$$

// // The remaining four are odd:

// // $$\\sin(-\\theta) = -\\sin(\\theta), \\quad \\tan(-\\theta) = -\\tan(\\theta)$$
// // $$\\csc(-\\theta) = -\\csc(\\theta), \\quad \\cot(-\\theta) = -\\cot(\\theta)$$

// // The geometric explanation is clean. On the [unit circle](!/trigonometry/unit-circle), the angle $-\\theta$ corresponds to reflecting $\\theta$ across the $x$-axis. This reflection negates the $y$-coordinate but preserves the $x$-coordinate. Since cosine is the $x$-coordinate, it is unchanged — even. Since sine is the $y$-coordinate, it is negated — odd. Tangent, being $\\frac{y}{x}$, is the ratio of an odd quantity to an even one, which is odd. The reciprocal functions inherit the parity of their parent functions: the reciprocal of an even function is even, and the reciprocal of an odd function is odd.

// // These symmetries are classified as the even/odd [identities](!/trigonometry/identities) and are used constantly in simplification. When a negative angle appears in an expression — say, $\\sin(-3x)$ — the odd identity converts it immediately to $-\\sin(3x)$, eliminating the negative argument. Similarly, $\\cos(-\\alpha) = \\cos(\\alpha)$ allows the sign to be dropped outright.

// // On the [graphs](!/trigonometry/graphs), even symmetry (cosine, secant) produces a mirror image across the $y$-axis. Odd symmetry (sine, tangent, cosecant, cotangent) produces a $180°$ rotational symmetry about the origin.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Boundedness`,
// //     content: `A function is bounded if its output never exceeds some fixed value in absolute terms. Among the six trigonometric functions, only sine and cosine are bounded:

// // $$-1 \\leq \\sin(\\theta) \\leq 1, \\quad -1 \\leq \\cos(\\theta) \\leq 1$$

// // This follows directly from the [unit circle](!/trigonometry/unit-circle). The coordinates of any point on a circle of radius 1 satisfy $x^2 + y^2 = 1$, which forces $|x| \\leq 1$ and $|y| \\leq 1$. No amount of rotation will ever produce a sine or cosine value outside $[-1, 1]$. The bounds are achieved: $\\sin\\theta = 1$ at $\\theta = \\frac{\\pi}{2}$ and $\\sin\\theta = -1$ at $\\theta = \\frac{3\\pi}{2}$, with analogous extremes for cosine.

// // Cosecant and secant are bounded away from zero but unbounded overall:

// // $$|\\csc(\\theta)| \\geq 1, \\quad |\\sec(\\theta)| \\geq 1$$

// // Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. As $\\sin\\theta$ approaches zero, $\\csc\\theta$ grows without bound. The range of both cosecant and secant is $(-\\infty, -1] \\cup [1, \\infty)$ — they can be arbitrarily large in magnitude but can never take a value between $-1$ and $1$.

// // Tangent and cotangent are entirely unbounded. Their ranges are $(-\\infty, \\infty)$, and they take every real value on every interval between consecutive asymptotes.

// // Boundedness has immediate consequences for [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities):

// // - $\\sin(x) = 1.5$ has no solution — the output cannot exceed 1.
// // - $\\csc(x) = 0.3$ has no solution — the output cannot be between $-1$ and $1$.
// // - $\\tan(x) = 1000$ has solutions — tangent can take any real value.
// // - $|\\sin(x)| \\leq 1$ is always true — it constrains nothing.

// // Recognizing these range constraints before attempting to solve prevents wasted effort on impossible equations.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Zeros`,
// //     content: `The zeros of a trigonometric function — the values of $\\theta$ where the function equals zero — are determined by the [unit circle](!/trigonometry/unit-circle) coordinates and the algebraic definitions.

// // **Sine** equals zero when the $y$-coordinate on the unit circle is zero — when the terminal side lies on the $x$-axis:

// // $$\\sin(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi \\quad (n \\in \\mathbb{Z})$$

// // That is: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$

// // **Cosine** equals zero when the $x$-coordinate is zero — when the terminal side lies on the $y$-axis:

// // $$\\cos(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi \\quad (n \\in \\mathbb{Z})$$

// // That is: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$

// // **Tangent** equals zero when $\\sin\\theta = 0$ and $\\cos\\theta \\neq 0$ — at the same points as sine:

// // $$\\tan(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi$$

// // **Cotangent** equals zero when $\\cos\\theta = 0$ and $\\sin\\theta \\neq 0$ — at the same points as cosine:

// // $$\\cot(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi$$

// // **Cosecant and secant have no zeros.** Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$, a zero would require $\\frac{1}{\\sin\\theta} = 0$, which has no solution — no reciprocal of a real number equals zero. The same applies to secant. Their ranges, $(-\\infty, -1] \\cup [1, \\infty)$, confirm this: zero is not in the range.

// // The zeros of sine and cosine are evenly spaced at intervals of $\\pi$ — a direct consequence of the $2\\pi$ period and the two zero crossings per cycle. The zeros of tangent coincide with the zeros of sine, and the zeros of cotangent coincide with the zeros of cosine. On the [graphs](!/trigonometry/graphs), these zeros are the $x$-intercepts, and their regular spacing reflects the periodicity.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Continuity and Discontinuities`,
// //     content: `Sine and cosine are continuous on the entire real line — their graphs are unbroken curves with no jumps, gaps, or asymptotes. This follows from the geometry: as an angle increases smoothly, the point on the [unit circle](!/trigonometry/unit-circle) moves smoothly, and the coordinates change continuously. There is no angle at which the $x$- or $y$-coordinate suddenly jumps.

// // The remaining four functions all have vertical asymptotes — points where the function value grows without bound and the function is undefined.

// // **Tangent and secant** are discontinuous at $\\theta = \\frac{\\pi}{2} + n\\pi$ (odd multiples of $\\frac{\\pi}{2}$). These are the zeros of cosine, and since both tangent ($\\frac{\\sin\\theta}{\\cos\\theta}$) and secant ($\\frac{1}{\\cos\\theta}$) have $\\cos\\theta$ in the denominator, division by zero creates the discontinuity. As $\\theta$ approaches any of these points, the function value tends toward $+\\infty$ or $-\\infty$, producing a vertical asymptote on the [graph](!/trigonometry/graphs).

// // **Cotangent and cosecant** are discontinuous at $\\theta = n\\pi$ (integer multiples of $\\pi$). These are the zeros of sine, and both cotangent ($\\frac{\\cos\\theta}{\\sin\\theta}$) and cosecant ($\\frac{1}{\\sin\\theta}$) have $\\sin\\theta$ in the denominator.

// // These discontinuities are not removable — the function does not approach a finite limit from either side. They are infinite discontinuities, corresponding to vertical asymptotes. Between consecutive asymptotes, each function is continuous.

// // The pattern is worth memorizing:

// // - $\\cos\\theta = 0$ → tangent and secant undefined
// // - $\\sin\\theta = 0$ → cotangent and cosecant undefined

// // This determines the domain of any expression involving these functions. For example, the expression $\\tan(x) + \\csc(x)$ is undefined wherever $\\cos(x) = 0$ (from the tangent) or $\\sin(x) = 0$ (from the cosecant) — that is, at every integer multiple of $\\frac{\\pi}{2}$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Monotonicity on Principal Intervals`,
// //     content: `Monotonicity describes where a function is strictly increasing or strictly decreasing. For trigonometric functions, the intervals of monotonicity repeat with the period, so it suffices to identify them over one period — or, more precisely, over the intervals that will serve as restricted domains for the [inverse functions](!/trigonometry/inverse-functions).

// // **Sine** is strictly increasing on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, where it rises from $-1$ to $1$. It is strictly decreasing on $\\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]$, where it falls from $1$ back to $-1$. These two intervals together span one full period.

// // **Cosine** is strictly decreasing on $[0, \\pi]$, dropping from $1$ to $-1$. It is strictly increasing on $[\\pi, 2\\pi]$, climbing from $-1$ back to $1$.

// // **Tangent** is strictly increasing on each interval $\\left(-\\frac{\\pi}{2} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$ — that is, on every interval between consecutive asymptotes. Within each such interval, tangent runs continuously from $-\\infty$ to $+\\infty$.

// // **Cotangent** is strictly decreasing on each interval $(n\\pi, (n+1)\\pi)$ — between its consecutive asymptotes. It runs from $+\\infty$ to $-\\infty$ within each period.

// // **Secant** is decreasing on $\\left[0, \\frac{\\pi}{2}\\right)$, increasing on $\\left(\\frac{\\pi}{2}, \\pi\\right]$, and so on — its behavior follows from the reciprocal of cosine.

// // **Cosecant** is decreasing on $\\left(0, \\frac{\\pi}{2}\\right]$, increasing on $\\left[\\frac{\\pi}{2}, \\pi\\right)$, and so on — its behavior follows from the reciprocal of sine.

// // The principal intervals of monotonicity are precisely the domains used to construct the inverse trigonometric functions. Arcsine uses $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ (where sine is increasing), arccosine uses $[0, \\pi]$ (where cosine is decreasing), and arctangent uses $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ (where tangent is increasing). The choice is not arbitrary — it is dictated by the requirement that the restricted function be one-to-one (which monotonicity guarantees) and that the restricted domain cover the entire range of the function.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Extrema`,
// //     content: `The maximum and minimum values of a trigonometric function — if they exist — occur at specific, predictable points determined by the [unit circle](!/trigonometry/unit-circle) geometry.

// // **Sine** achieves its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ — the top of the unit circle, where the $y$-coordinate is as large as it can be. It achieves its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ — the bottom of the circle. These are global (absolute) extrema, and they recur with period $2\\pi$.

// // **Cosine** achieves its maximum of $1$ at $\\theta = 2n\\pi$ — the rightmost point of the unit circle. Its minimum of $-1$ occurs at $\\theta = \\pi + 2n\\pi$ — the leftmost point.

// // **Cosecant** has local minima of $1$ (where $\\sin\\theta = 1$) and local maxima of $-1$ (where $\\sin\\theta = -1$). These labels may seem reversed, but they are correct: $\\csc\\theta = 1$ is the smallest positive value cosecant achieves (on the upward-opening branches), and $\\csc\\theta = -1$ is the largest negative value (on the downward-opening branches). Between asymptotes, each branch has exactly one extremum.

// // **Secant** behaves analogously: local minima of $1$ at cosine's maxima, local maxima of $-1$ at cosine's minima.

// // **Tangent and cotangent have no extrema.** They are unbounded in both directions, with no maximum or minimum value. Within each period, they increase (tangent) or decrease (cotangent) monotonically from $-\\infty$ to $+\\infty$ or vice versa, never leveling off or turning around.

// // For transformed functions like $y = A\\sin(Bx - C) + D$, the extrema are:

// // $$\\text{maximum} = D + |A|, \\quad \\text{minimum} = D - |A|$$

// // These occur at the same relative positions within each period as for the standard function, shifted according to the phase shift and compressed or stretched according to the period.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     // NEW capstone sections: obj8 (aggregation) + obj9 (summary)
// //     obj8:{
// //       title:`Identity of the Six Functions: Period, Parity, Range`,
// //       content:`The three properties that fix the structural identity of each trigonometric function — period, parity, and range — collect into a single reference card. Reading down a column shows how each property partitions the six functions; reading across a row gives the basic profile of one function.`,
// //       before:``,
// //       after:``,
// //       link:'',

// //     },
// //     obj9:{
// //       title:`Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around`,
// //       content:`The remaining four properties — zeros, asymptotes, principal monotonic intervals, and extrema — together describe where each function does something structurally interesting on the real line. The table below pairs with the identity card above to give the complete property-by-function profile of the family.`,
// //       before:``,
// //       after:``,
// //       link:'',

// //     },
// //     obj10:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',

// //     },
// //     obj11:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',

// //     },
// //     obj12:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',

// //     },
// //     obj13:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',

// //     },
// //     obj14:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',

// //     },


// //     obj15:{

// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',

// //     }

// //   }


// const sectionsContent={

//    obj0: {
//     title: `Key Terms`,
//     content: `
// ## Core Concept
 
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the geometric source of all trigonometric properties
 
// ## The Six Functions
 
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate; odd, bounded, period $2\\pi$
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate; even, bounded, period $2\\pi$
// - [Tangent](!/trigonometry/definitions#tangent) — $\\frac{y}{x}$; odd, unbounded, period $\\pi$
// - [Cosecant](!/trigonometry/definitions#cosecant) — $\\frac{1}{\\sin\\theta}$; odd, unbounded below $|1|$
// - [Secant](!/trigonometry/definitions#secant) — $\\frac{1}{\\cos\\theta}$; even, unbounded below $|1|$
// - [Cotangent](!/trigonometry/definitions#cotangent) — $\\frac{\\cos\\theta}{\\sin\\theta}$; odd, unbounded, period $\\pi$

// ## Formulas Used

// ## Even-Odd Identities
 
// - [Sine Odd Identity](!/trigonometry/formulas#sine_odd_identity) — $\\sin(-\\theta) = -\\sin\\theta$
// - [Cosine Even Identity](!/trigonometry/formulas#cosine_even_identity) — $\\cos(-\\theta) = \\cos\\theta$
// - [Tangent Odd Identity](!/trigonometry/formulas#tangent_odd_identity) — $\\tan(-\\theta) = -\\tan\\theta$
 
// ## Periodicity Identities
 
// - [Sine Periodicity](!/trigonometry/formulas#sine_periodicity) — $\\sin(\\theta + 2\\pi) = \\sin\\theta$
// - [Cosine Periodicity](!/trigonometry/formulas#cosine_periodicity) — $\\cos(\\theta + 2\\pi) = \\cos\\theta$
// - [Tangent Periodicity](!/trigonometry/formulas#tangent_periodicity) — $\\tan(\\theta + \\pi) = \\tan\\theta$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//      obj1: {
//     title: `Periodicity`,
//     content: `A function $f$ is periodic if there exists a positive number $T$ such that $f(\\theta + T) = f(\\theta)$ for every $\\theta$ in the domain. The smallest such $T$ is the fundamental period.

// Sine and cosine have period $2\\pi$:

// @academic[formula_callout:Sine Periodicity
// $$\\sin(\\theta + 2\\pi) = \\sin\\theta$$
// /trigonometry/formulas#sine_periodicity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Cosine Periodicity
// $$\\cos(\\theta + 2\\pi) = \\cos\\theta$$
// /trigonometry/formulas#cosine_periodicity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// This is a geometric fact: after a full rotation of $2\\pi$ radians around the [unit circle](!/trigonometry/unit-circle), the point $(\\cos\\theta, \\sin\\theta)$ returns to its starting position. The coordinates — and therefore the function values — are unchanged. Adding any integer multiple of $2\\pi$ has no effect: $\\sin(\\theta + 2n\\pi) = \\sin(\\theta)$ for all integers $n$.

// Cosecant and secant inherit the periods of their reciprocals. Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$ and sine has period $2\\pi$, cosecant also has period $2\\pi$. The same applies to secant via cosine.

// Tangent and cotangent have the shorter period $\\pi$:

// @academic[formula_callout:Tangent Periodicity
// $$\\tan(\\theta + \\pi) = \\tan\\theta$$
// /trigonometry/formulas#tangent_periodicity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Cotangent shares this period: $\\cot(\\theta + \\pi) = \\cot(\\theta)$.

// The algebraic reason: $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but the ratio is unaffected. Geometrically, the point diametrically opposite $(\\cos\\theta, \\sin\\theta)$ on the unit circle has both coordinates negated, producing the same value of $\\frac{y}{x}$.

// The practical consequence for [equations](!/trigonometry/equations): if $\\theta_0$ is a solution to a trigonometric equation, then $\\theta_0 + 2n\\pi$ (for sine, cosine, cosecant, secant) or $\\theta_0 + n\\pi$ (for tangent, cotangent) are also solutions. This generates the infinite families that characterize general solutions of trigonometric equations.

// The practical consequence for [graphs](!/trigonometry/graphs): every trigonometric graph is fully determined by one period. The rest is repetition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Even and Odd Symmetry`,
//     content: `A function is even if $f(-\\theta) = f(\\theta)$ for all $\\theta$ in its domain — its graph is symmetric about the $y$-axis. A function is odd if $f(-\\theta) = -f(\\theta)$ — its graph is symmetric about the origin.

// Among the six trigonometric functions, only two are even — cosine and secant:

// @academic[formula_callout:Cosine Even Identity
// $$\\cos(-\\theta) = \\cos\\theta$$
// /trigonometry/formulas#cosine_even_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Secant inherits cosine&apos;s even symmetry: $\\sec(-\\theta) = \\sec(\\theta)$.

// The remaining four are odd:

// @academic[formula_callout:Sine Odd Identity
// $$\\sin(-\\theta) = -\\sin\\theta$$
// /trigonometry/formulas#sine_odd_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Tangent Odd Identity
// $$\\tan(-\\theta) = -\\tan\\theta$$
// /trigonometry/formulas#tangent_odd_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Cosecant and cotangent inherit the odd symmetry of sine and tangent: $\\csc(-\\theta) = -\\csc(\\theta)$ and $\\cot(-\\theta) = -\\cot(\\theta)$.

// The geometric explanation is clean. On the [unit circle](!/trigonometry/unit-circle), the angle $-\\theta$ corresponds to reflecting $\\theta$ across the $x$-axis. This reflection negates the $y$-coordinate but preserves the $x$-coordinate. Since cosine is the $x$-coordinate, it is unchanged — even. Since sine is the $y$-coordinate, it is negated — odd. Tangent, being $\\frac{y}{x}$, is the ratio of an odd quantity to an even one, which is odd. The reciprocal functions inherit the parity of their parent functions: the reciprocal of an even function is even, and the reciprocal of an odd function is odd.

// These symmetries are classified as the even/odd [identities](!/trigonometry/identities) and are used constantly in simplification. When a negative angle appears in an expression — say, $\\sin(-3x)$ — the odd identity converts it immediately to $-\\sin(3x)$, eliminating the negative argument. Similarly, $\\cos(-\\alpha) = \\cos(\\alpha)$ allows the sign to be dropped outright.

// On the [graphs](!/trigonometry/graphs), even symmetry (cosine, secant) produces a mirror image across the $y$-axis. Odd symmetry (sine, tangent, cosecant, cotangent) produces a $180°$ rotational symmetry about the origin.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Boundedness`,
//     content: `A function is bounded if its output never exceeds some fixed value in absolute terms. Among the six trigonometric functions, only sine and cosine are bounded:

// $$-1 \\leq \\sin(\\theta) \\leq 1, \\quad -1 \\leq \\cos(\\theta) \\leq 1$$

// This follows directly from the [unit circle](!/trigonometry/unit-circle). The coordinates of any point on a circle of radius 1 satisfy $x^2 + y^2 = 1$, which forces $|x| \\leq 1$ and $|y| \\leq 1$. No amount of rotation will ever produce a sine or cosine value outside $[-1, 1]$. The bounds are achieved: $\\sin\\theta = 1$ at $\\theta = \\frac{\\pi}{2}$ and $\\sin\\theta = -1$ at $\\theta = \\frac{3\\pi}{2}$, with analogous extremes for cosine.

// Cosecant and secant are bounded away from zero but unbounded overall:

// $$|\\csc(\\theta)| \\geq 1, \\quad |\\sec(\\theta)| \\geq 1$$

// Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. As $\\sin\\theta$ approaches zero, $\\csc\\theta$ grows without bound. The range of both cosecant and secant is $(-\\infty, -1] \\cup [1, \\infty)$ — they can be arbitrarily large in magnitude but can never take a value between $-1$ and $1$.

// Tangent and cotangent are entirely unbounded. Their ranges are $(-\\infty, \\infty)$, and they take every real value on every interval between consecutive asymptotes.

// Boundedness has immediate consequences for [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities):

// - $\\sin(x) = 1.5$ has no solution — the output cannot exceed 1.
// - $\\csc(x) = 0.3$ has no solution — the output cannot be between $-1$ and $1$.
// - $\\tan(x) = 1000$ has solutions — tangent can take any real value.
// - $|\\sin(x)| \\leq 1$ is always true — it constrains nothing.

// Recognizing these range constraints before attempting to solve prevents wasted effort on impossible equations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Zeros`,
//     content: `The zeros of a trigonometric function — the values of $\\theta$ where the function equals zero — are determined by the [unit circle](!/trigonometry/unit-circle) coordinates and the algebraic definitions.

// **Sine** equals zero when the $y$-coordinate on the unit circle is zero — when the terminal side lies on the $x$-axis:

// $$\\sin(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi \\quad (n \\in \\mathbb{Z})$$

// That is: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$

// **Cosine** equals zero when the $x$-coordinate is zero — when the terminal side lies on the $y$-axis:

// $$\\cos(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi \\quad (n \\in \\mathbb{Z})$$

// That is: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$

// **Tangent** equals zero when $\\sin\\theta = 0$ and $\\cos\\theta \\neq 0$ — at the same points as sine:

// $$\\tan(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi$$

// **Cotangent** equals zero when $\\cos\\theta = 0$ and $\\sin\\theta \\neq 0$ — at the same points as cosine:

// $$\\cot(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi$$

// **Cosecant and secant have no zeros.** Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$, a zero would require $\\frac{1}{\\sin\\theta} = 0$, which has no solution — no reciprocal of a real number equals zero. The same applies to secant. Their ranges, $(-\\infty, -1] \\cup [1, \\infty)$, confirm this: zero is not in the range.

// The zeros of sine and cosine are evenly spaced at intervals of $\\pi$ — a direct consequence of the $2\\pi$ period and the two zero crossings per cycle. The zeros of tangent coincide with the zeros of sine, and the zeros of cotangent coincide with the zeros of cosine. On the [graphs](!/trigonometry/graphs), these zeros are the $x$-intercepts, and their regular spacing reflects the periodicity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Continuity and Discontinuities`,
//     content: `Sine and cosine are continuous on the entire real line — their graphs are unbroken curves with no jumps, gaps, or asymptotes. This follows from the geometry: as an angle increases smoothly, the point on the [unit circle](!/trigonometry/unit-circle) moves smoothly, and the coordinates change continuously. There is no angle at which the $x$- or $y$-coordinate suddenly jumps.

// The remaining four functions all have vertical asymptotes — points where the function value grows without bound and the function is undefined.

// **Tangent and secant** are discontinuous at $\\theta = \\frac{\\pi}{2} + n\\pi$ (odd multiples of $\\frac{\\pi}{2}$). These are the zeros of cosine, and since both tangent ($\\frac{\\sin\\theta}{\\cos\\theta}$) and secant ($\\frac{1}{\\cos\\theta}$) have $\\cos\\theta$ in the denominator, division by zero creates the discontinuity. As $\\theta$ approaches any of these points, the function value tends toward $+\\infty$ or $-\\infty$, producing a vertical asymptote on the [graph](!/trigonometry/graphs).

// **Cotangent and cosecant** are discontinuous at $\\theta = n\\pi$ (integer multiples of $\\pi$). These are the zeros of sine, and both cotangent ($\\frac{\\cos\\theta}{\\sin\\theta}$) and cosecant ($\\frac{1}{\\sin\\theta}$) have $\\sin\\theta$ in the denominator.

// These discontinuities are not removable — the function does not approach a finite limit from either side. They are infinite discontinuities, corresponding to vertical asymptotes. Between consecutive asymptotes, each function is continuous.

// The pattern is worth memorizing:

// - $\\cos\\theta = 0$ → tangent and secant undefined
// - $\\sin\\theta = 0$ → cotangent and cosecant undefined

// This determines the domain of any expression involving these functions. For example, the expression $\\tan(x) + \\csc(x)$ is undefined wherever $\\cos(x) = 0$ (from the tangent) or $\\sin(x) = 0$ (from the cosecant) — that is, at every integer multiple of $\\frac{\\pi}{2}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Monotonicity on Principal Intervals`,
//     content: `Monotonicity describes where a function is strictly increasing or strictly decreasing. For trigonometric functions, the intervals of monotonicity repeat with the period, so it suffices to identify them over one period — or, more precisely, over the intervals that will serve as restricted domains for the [inverse functions](!/trigonometry/inverse-functions).

// **Sine** is strictly increasing on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, where it rises from $-1$ to $1$. It is strictly decreasing on $\\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]$, where it falls from $1$ back to $-1$. These two intervals together span one full period.

// **Cosine** is strictly decreasing on $[0, \\pi]$, dropping from $1$ to $-1$. It is strictly increasing on $[\\pi, 2\\pi]$, climbing from $-1$ back to $1$.

// **Tangent** is strictly increasing on each interval $\\left(-\\frac{\\pi}{2} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$ — that is, on every interval between consecutive asymptotes. Within each such interval, tangent runs continuously from $-\\infty$ to $+\\infty$.

// **Cotangent** is strictly decreasing on each interval $(n\\pi, (n+1)\\pi)$ — between its consecutive asymptotes. It runs from $+\\infty$ to $-\\infty$ within each period.

// **Secant** is decreasing on $\\left[0, \\frac{\\pi}{2}\\right)$, increasing on $\\left(\\frac{\\pi}{2}, \\pi\\right]$, and so on — its behavior follows from the reciprocal of cosine.

// **Cosecant** is decreasing on $\\left(0, \\frac{\\pi}{2}\\right]$, increasing on $\\left[\\frac{\\pi}{2}, \\pi\\right)$, and so on — its behavior follows from the reciprocal of sine.

// The principal intervals of monotonicity are precisely the domains used to construct the inverse trigonometric functions. Arcsine uses $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ (where sine is increasing), arccosine uses $[0, \\pi]$ (where cosine is decreasing), and arctangent uses $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ (where tangent is increasing). The choice is not arbitrary — it is dictated by the requirement that the restricted function be one-to-one (which monotonicity guarantees) and that the restricted domain cover the entire range of the function.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Extrema`,
//     content: `The maximum and minimum values of a trigonometric function — if they exist — occur at specific, predictable points determined by the [unit circle](!/trigonometry/unit-circle) geometry.

// **Sine** achieves its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ — the top of the unit circle, where the $y$-coordinate is as large as it can be. It achieves its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ — the bottom of the circle. These are global (absolute) extrema, and they recur with period $2\\pi$.

// **Cosine** achieves its maximum of $1$ at $\\theta = 2n\\pi$ — the rightmost point of the unit circle. Its minimum of $-1$ occurs at $\\theta = \\pi + 2n\\pi$ — the leftmost point.

// **Cosecant** has local minima of $1$ (where $\\sin\\theta = 1$) and local maxima of $-1$ (where $\\sin\\theta = -1$). These labels may seem reversed, but they are correct: $\\csc\\theta = 1$ is the smallest positive value cosecant achieves (on the upward-opening branches), and $\\csc\\theta = -1$ is the largest negative value (on the downward-opening branches). Between asymptotes, each branch has exactly one extremum.

// **Secant** behaves analogously: local minima of $1$ at cosine&apos;s maxima, local maxima of $-1$ at cosine&apos;s minima.

// **Tangent and cotangent have no extrema.** They are unbounded in both directions, with no maximum or minimum value. Within each period, they increase (tangent) or decrease (cotangent) monotonically from $-\\infty$ to $+\\infty$ or vice versa, never leveling off or turning around.

// For transformed functions like $y = A\\sin(Bx - C) + D$, the extrema are:

// $$\\text{maximum} = D + |A|, \\quad \\text{minimum} = D - |A|$$

// These occur at the same relative positions within each period as for the standard function, shifted according to the phase shift and compressed or stretched according to the period.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone sections: obj8 (aggregation) + obj9 (summary)
//     obj8:{
//       title:`Identity of the Six Functions: Period, Parity, Range`,
//       content:`The three properties that fix the structural identity of each trigonometric function — period, parity, and range — collect into a single reference card. Reading down a column shows how each property partitions the six functions; reading across a row gives the basic profile of one function.`,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj9:{
//       title:`Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around`,
//       content:`The remaining four properties — zeros, asymptotes, principal monotonic intervals, and extrema — together describe where each function does something structurally interesting on the real line. The table below pairs with the identity card above to give the complete property-by-function profile of the family.`,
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
//  title: `The Structural Behavior of Sine, Cosine, and Their Companions`,
//   content: `Every trigonometric function carries a set of structural features — periodicity, symmetry, boundedness, monotonicity, continuity — that dictate how it behaves across the entire real line. These are not isolated facts to memorize but interconnected consequences of the [unit circle](!/trigonometry/unit-circle) geometry. Periodicity follows from the circle's finite circumference. Even/odd symmetry follows from how coordinates respond to reflecting an angle across the $x$-axis. Boundedness follows from the constraint $x^2 + y^2 = 1$. Monotonicity — where each function increases or decreases — determines the intervals on which [inverse trigonometric functions](!/trigonometry/inverse-functions) can be defined.

// These properties govern every computation downstream. Periodicity is the reason trigonometric [equations](!/trigonometry/equations) produce infinitely many solutions. Boundedness is the reason $\\sin(x) = 2$ has no solution at all. Even/odd symmetry simplifies expressions involving negative angles and underlies several fundamental [identities](!/trigonometry/identities). The locations of zeros and asymptotes shape the [graphs](!/trigonometry/graphs) and constrain the domains of composite expressions. Understanding the properties as a coherent system — rather than as a list — is what separates mechanical calculation from genuine fluency with the trigonometric functions.`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Trigonometric Properties | Learn Math Class",
//         description: "Explore the key properties of trigonometric functions: periodicity, even/odd symmetry, boundedness, zeros, continuity, monotonicity, and extrema explained.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/properties",
//          name: "Trigonometric Properties"
//       },

//        }
//     }
//    }

// export default function PropertiesPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj8Table,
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
//     // NEW aggregation section: obj8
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
//     // NEW capstone summary section: obj9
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Properties</h1>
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
import unitCircleDiagrams from '@/app/components/trigo-calculator/unitCircleDiagrams'
import negativeAngleDiagrams from '@/app/components/trigonometry/identities/negative-angle/negativeAngleDiagrams'
import renderCurveFeature from '@/app/utils/illustrations/trigonometry/curves/curveFeature'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The key properties of the six trigonometric functions: periodicity, even and odd symmetry, boundedness, zeros, continuity and discontinuities, monotonicity on principal intervals and extrema, with a table of the period, parity and range of each function.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="14" x2="8" y2="50" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 32.0 L8.8 29.8 L9.6 27.7 L10.4 25.7 L11.2 23.9 L12.0 22.2 L12.8 20.8 L13.6 19.7 L14.4 18.8 L15.2 18.3 L16.0 18.2 L16.8 18.3 L17.6 18.8 L18.4 19.7 L19.2 20.8 L20.0 22.2 L20.8 23.9 L21.6 25.7 L22.4 27.7 L23.2 29.8 L24.0 32.0 L24.8 34.2 L25.6 36.3 L26.4 38.3 L27.2 40.1 L28.0 41.8 L28.8 43.2 L29.6 44.3 L30.4 45.2 L31.2 45.7 L32.0 45.8 L32.8 45.7 L33.6 45.2 L34.4 44.3 L35.2 43.2 L36.0 41.8 L36.8 40.1 L37.6 38.3 L38.4 36.3 L39.2 34.2 L40.0 32.0 L40.8 29.8 L41.6 27.7 L42.4 25.7 L43.2 23.9 L44.0 22.2 L44.8 20.8 L45.6 19.7 L46.4 18.8 L47.2 18.3 L48.0 18.2 L48.8 18.3 L49.6 18.8 L50.4 19.7 L51.2 20.8 L52.0 22.2 L52.8 23.9 L53.6 25.7 L54.4 27.7 L55.2 29.8 L56.0 32.0 L56.8 34.2 L57.6 36.3 L58.4 38.3 L59.2 40.1 L60.0 41.8 L60.8 43.2 L61.6 44.3 L62.4 45.2 L63.2 45.7 L64.0 45.8 L64.8 45.7 L65.6 45.2 L66.4 44.3 L67.2 43.2 L68.0 41.8 L68.8 40.1 L69.6 38.3 L70.4 36.3 L71.2 34.2 L72.0 32.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 56 L8 59 L40 59 L40 56" fill="none" stroke="#854F0B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="67" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-style="italic">period 2&#960;</text><text x="40" y="77" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">periodic and bounded</text></svg>`,
}

const tx_trigBoundedness = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', sketchCurve: '#06357A', sketchDot: '#B45309' },
  tree: {
    root: { name: 'The six trigonometric functions', sub: 'sorted by their range' },
    branches: [
      { leaves: [
        { name: 'Bounded', condition: 'Sine and cosine: no rotation ever produces a value outside $[-1, 1]$.', example: '$-1 \\leq \\sin(\\theta) \\leq 1$',
          sketch: { x0: -6.4, x1: 6.4, y0: -3, y1: 3, pieces: [{ f: (x) => Math.sin(x), from: -6.4, to: 6.4, n: 160 }] } },
        { name: 'Bounded away from zero', condition: 'Cosecant and secant: arbitrarily large in magnitude, but never between $-1$ and $1$.', example: 'range $(-\\infty, -1] \\cup [1, \\infty)$',
          sketch: { x0: -6.4, x1: 6.4, y0: -3, y1: 3, pieces: [
            { f: (x) => 1 / Math.sin(x), from: -6.2, to: -3.24, n: 120 }, { f: (x) => 1 / Math.sin(x), from: -3.04, to: -0.1, n: 120 },
            { f: (x) => 1 / Math.sin(x), from: 0.1, to: 3.04, n: 120 }, { f: (x) => 1 / Math.sin(x), from: 3.24, to: 6.2, n: 120 }] } },
        { name: 'Entirely unbounded', condition: 'Tangent and cotangent: they take every real value on every interval between consecutive asymptotes.', example: 'range $(-\\infty, \\infty)$',
          sketch: { x0: -4.9, x1: 4.9, y0: -3, y1: 3, pieces: [
            { f: (x) => Math.tan(x), from: -4.6, to: -1.68, n: 120 }, { f: (x) => Math.tan(x), from: -1.46, to: 1.46, n: 120 }, { f: (x) => Math.tan(x), from: 1.68, to: 4.6, n: 120 }] } }
      ] }
    ]
  },
  note: { label: 'Check the range before solving', text: '$\\sin(x) = 1.5$ and $\\csc(x) = 0.3$ have no solution; $\\tan(x) = 1000$ has solutions.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Identity of the Six Functions: Period, Parity, Range"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Period","type":"text"},{"id":"c2","name":"Parity","type":"text"},{"id":"c3","name":"Range","type":"text"}],"items":[{"id":"r1","name":"sin","values":{"c1":"2π","c2":"odd","c3":"[−1, 1]"}},{"id":"r2","name":"cos","values":{"c1":"2π","c2":"even","c3":"[−1, 1]"}},{"id":"r3","name":"tan","values":{"c1":"π","c2":"odd","c3":"(−∞, ∞)"}},{"id":"r4","name":"csc","values":{"c1":"2π","c2":"odd","c3":"(−∞, −1] ∪ [1, ∞)"}},{"id":"r5","name":"sec","values":{"c1":"2π","c2":"even","c3":"(−∞, −1] ∪ [1, ∞)"}},{"id":"r6","name":"cot","values":{"c1":"π","c2":"odd","c3":"(−∞, ∞)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Zeros","type":"text"},{"id":"c2","name":"Asymptotes","type":"text"},{"id":"c3","name":"Principal monotonic interval","type":"text"},{"id":"c4","name":"Extrema","type":"text"}],"items":[{"id":"r1","name":"sin","values":{"c1":"nπ","c2":"none","c3":"[−π/2, π/2] (increasing)","c4":"max 1 at π/2 + 2nπ; min −1 at 3π/2 + 2nπ"}},{"id":"r2","name":"cos","values":{"c1":"π/2 + nπ","c2":"none","c3":"[0, π] (decreasing)","c4":"max 1 at 2nπ; min −1 at π + 2nπ"}},{"id":"r3","name":"tan","values":{"c1":"nπ","c2":"π/2 + nπ","c3":"(−π/2, π/2) (increasing)","c4":"none (unbounded)"}},{"id":"r4","name":"csc","values":{"c1":"none","c2":"nπ","c3":"[−π/2, 0) ∪ (0, π/2] (decreasing on each piece)","c4":"local min 1 at π/2 + 2nπ; local max −1 at 3π/2 + 2nπ"}},{"id":"r5","name":"sec","values":{"c1":"none","c2":"π/2 + nπ","c3":"[0, π/2) ∪ (π/2, π] (increasing on each piece)","c4":"local min 1 at 2nπ; local max −1 at π + 2nπ"}},{"id":"r6","name":"cot","values":{"c1":"π/2 + nπ","c2":"nπ","c3":"(0, π) (decreasing)","c4":"none (unbounded)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Trigonometry methods", items: [
      { skill: "Find a coterminal angle", href: "/trigonometry/methods#coterminal-angles", desc: "An angle larger than one turn or negative, to be brought into $[0^\\circ, 360^\\circ)$ or $[0, 2\\pi)$: $765^\\circ$, $-\\frac{5\\pi}{3}$.", level: "atomic" },
      { skill: "Find a reference angle", href: "/trigonometry/methods#reference-angle", desc: "An angle outside the first quadrant whose trig values you want from a first-quadrant angle: $225^\\circ$, $\\frac{5\\pi}{6}$, $300^\\circ$.", level: "atomic" },
      { skill: "Graph a sine or cosine function", href: "/trigonometry/methods/graph-sine-cosine", desc: "Read amplitude, period, phase shift and midline from $y = A\\sin(B(x - C)) + D$, then plot five key points.", level: "composite" },
    ] },
    { title: "Identity methods", items: [
      { skill: "Handle a negative angle", href: "/trigonometry/identities/methods#negative-angle", desc: "A trig function of $-x$: $\\sin(-\\frac{\\pi}{6})$, $\\cos(-x)$, $\\tan(-\\theta)$.", level: "atomic" },
    ] },
  ],
  hub: { href: "/trigonometry/methods", label: "All trigonometry methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/trigonometry/properties')

  const keyWords=[
    'trigonometric properties',
    'periodicity trig functions',
    'even odd trig functions',
    'boundedness sine cosine',
    'zeros of trig functions',
    'trig function discontinuities',
    'vertical asymptotes trig',
    'monotonicity trig intervals',
    'extrema trig functions',
    'domain range trig functions',
    'continuity trigonometric functions',
    'period 2pi pi',
    'sine cosine range -1 to 1',
    'trig function behavior'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'
  const defLink = (slug) => `/trigonometry/definitions#${slug}`

  // ---------- TABLES ----------

  // obj8 — aggregation: function identity (period, parity, range)
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Period</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Parity</th>
      <th style="${tableHeaders.aggregation}">Range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('sine')}" style="${linkStyle}">sin</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosine')}" style="${linkStyle}">cos</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, 1]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('tangent')}" style="${linkStyle}">tan</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosecant')}" style="${linkStyle}">csc</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('secant')}" style="${linkStyle}">sec</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, −1] ∪ [1, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="${defLink('cotangent')}" style="${linkStyle}">cot</a></td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">π</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">odd</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary capstone: critical-point landscape
  // Zeros, asymptotes, principal monotonic interval, extrema for each of the six functions.
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Function</th>
      <th style="${tableHeaders.summary}">Zeros</th>
      <th style="${tableHeaders.summary}">Asymptotes</th>
      <th style="${tableHeaders.summary}">Principal monotonic interval</th>
      <th style="${tableHeaders.summary}">Extrema</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('sine')}" style="${linkStyle}">sin</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π/2, π/2] (increasing)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">max 1 at π/2 + 2nπ; min −1 at 3π/2 + 2nπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosine')}" style="${linkStyle}">cos</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π] (decreasing)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">max 1 at 2nπ; min −1 at π + 2nπ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('tangent')}" style="${linkStyle}">tan</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−π/2, π/2) (increasing)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none (unbounded)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('cosecant')}" style="${linkStyle}">csc</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−π/2, 0) ∪ (0, π/2] (decreasing on each piece)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local min 1 at π/2 + 2nπ; local max −1 at 3π/2 + 2nπ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="${defLink('secant')}" style="${linkStyle}">sec</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π/2 + nπ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, π/2) ∪ (π/2, π] (increasing on each piece)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local min 1 at 2nπ; local max −1 at π + 2nπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="${defLink('cotangent')}" style="${linkStyle}">cot</a></td>
      <td style="padding: 12px 15px; color: #34495e;">π/2 + nπ</td>
      <td style="padding: 12px 15px; color: #34495e;">nπ</td>
      <td style="padding: 12px 15px; color: #34495e;">(0, π) (decreasing)</td>
      <td style="padding: 12px 15px; color: #34495e;">none (unbounded)</td>
    </tr>
  </tbody>
</table>
`

// FAQ pass 2026-10-31: cut the even/odd question and the zeros question
// (they restate the h2s Even and Odd Symmetry and Zeros) and "Where are the
// trigonometric functions undefined?" (functions asks the same thing, with
// its Domain and Range Summary h2). Kept period π and boundedness. Added
// cos x = 2 for a complex x (fact box), sin n never 1 for a whole number
// (fact box), cosecant's local maximum below its local minimum and 4π as a
// period that is not the period (both in section text), and why tangent's
// gaps cannot be filled (Continuity and Discontinuities text).
const faqQuestions = {
  obj1: {
    question: "Why do tangent and cotangent have period π while the others have 2π?",
    answer: "Because both sine and cosine change sign together after half a rotation, and their ratio is unaffected by a sign change applied to both. Sine and cosine themselves need a full rotation to return to their starting values, so they and their reciprocals repeat every 2π instead.",
    sectionId: "1"
  },
  obj2: {
    question: "Why are sine and cosine bounded but tangent is not?",
    answer: "Sine and cosine are coordinates on a circle of radius 1, so neither can exceed that radius in either direction. Tangent is their quotient, and as cosine approaches zero the quotient grows without limit. That is why tangent covers every real number while the other two stay trapped between −1 and 1.",
    sectionId: "3"
  },
  obj3: {
    question: "Can cos x equal 2?",
    answer: "Not for any real $x$, but for a complex one it can. Since $\\cos(iy) = \\cosh y = \\frac{e^y + e^{-y}}{2}$, the value $x = i\\ln(2 + \\sqrt{3}) \\approx 1.317i$ gives $\\cos x = \\frac{(2 + \\sqrt{3}) + (2 - \\sqrt{3})}{2} = 2$. The bound $|\\cos x| \\leq 1$ comes from coordinates on the unit circle, so it holds only for real angles.",
    sectionId: "3"
  },
  obj4: {
    question: "Is there a whole number $n$ with $\\sin n = 1$?",
    answer: "No. $\\sin n = 1$ needs $n = \\frac{\\pi}{2} + 2k\\pi$ for some integer $k$, and that number is irrational because $\\pi$ is, so no integer qualifies. Whole numbers can come very close, though: $33$ lies within about $0.013$ of $\\frac{21\\pi}{2}$, so $\\sin 33 \\approx 0.99991$.",
    sectionId: "7"
  },
  obj5: {
    question: "Why is the local maximum of cosecant smaller than its local minimum?",
    answer: "Because the two values sit on different branches. On the upward-opening branches, where $\\sin\\theta > 0$, cosecant never drops below $1$, so $1$ is a local minimum; on the downward-opening branches, where $\\sin\\theta < 0$, it never rises above $-1$, so $-1$ is a local maximum. Each label describes only nearby points, and an asymptote separates the branches. Secant behaves the same way.",
    sectionId: "7"
  },
  obj6: {
    question: "Is 4π also a period of sine?",
    answer: "Yes, in the sense that $\\sin(\\theta + 4\\pi) = \\sin\\theta$ for every $\\theta$, but it is not the period. The period, or fundamental period, is the smallest positive shift that works, and $4\\pi$ is two of them at once. No shorter shift works for every $\\theta$; a shift of $\\pi$, for instance, fails since $\\sin(\\frac{\\pi}{2} + \\pi) = -1$, not $1$.",
    sectionId: "1"
  },
  obj7: {
    question: "Can the gaps in the tangent graph be filled in?",
    answer: "No. The breaks at $\\frac{\\pi}{2} + n\\pi$ are infinite discontinuities, not removable ones: as $\\theta$ approaches such a point, tangent runs off to $+\\infty$ on one side and comes back from $-\\infty$ on the other, so there is no finite limit to fill the gap with. The asymptotes of secant, cotangent and cosecant behave the same way; between consecutive asymptotes each function is continuous.",
    sectionId: "5"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometric Properties",
      "description": "Explore the structural properties of trigonometric functions: periodicity, even/odd symmetry, boundedness, zeros, continuity, monotonicity, and extrema.",
      "url": "https://www.learnmathclass.com/trigonometry/properties",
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
        "name": "Trigonometric Properties"
      },
      "teaches": [
        "Periodicity of all six trigonometric functions",
        "Even and odd symmetry classifications",
        "Boundedness of sine and cosine within [-1, 1]",
        "Zeros of each trigonometric function",
        "Continuity and vertical asymptote locations",
        "Monotonicity on principal intervals",
        "Maximum and minimum values (extrema)",
        "Side-by-side structural reference for all six functions across the seven core properties"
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
          "name": "Trigonometry",
          "item": "https://www.learnmathclass.com/trigonometry"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Trigonometric Properties",
          "item": "https://www.learnmathclass.com/trigonometry/properties"
        }
      ]
    },

  }

//     const sectionsContent={

//    obj0: {
//     title: `Key Terms`,
//     content: `
// ## Core Concept
 
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the geometric source of all trigonometric properties
 
// ## The Six Functions
 
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate; odd, bounded, period $2\\pi$
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate; even, bounded, period $2\\pi$
// - [Tangent](!/trigonometry/definitions#tangent) — $\\frac{y}{x}$; odd, unbounded, period $\\pi$
// - [Cosecant](!/trigonometry/definitions#cosecant) — $\\frac{1}{\\sin\\theta}$; odd, unbounded below $|1|$
// - [Secant](!/trigonometry/definitions#secant) — $\\frac{1}{\\cos\\theta}$; even, unbounded below $|1|$
// - [Cotangent](!/trigonometry/definitions#cotangent) — $\\frac{\\cos\\theta}{\\sin\\theta}$; odd, unbounded, period $\\pi$

// ## Formulas Used

// ## Even-Odd Identities
 
// - [Sine Odd Identity](!/trigonometry/formulas#sine_odd_identity) — $\\sin(-\\theta) = -\\sin\\theta$
// - [Cosine Even Identity](!/trigonometry/formulas#cosine_even_identity) — $\\cos(-\\theta) = \\cos\\theta$
// - [Tangent Odd Identity](!/trigonometry/formulas#tangent_odd_identity) — $\\tan(-\\theta) = -\\tan\\theta$
 
// ## Periodicity Identities
 
// - [Sine Periodicity](!/trigonometry/formulas#sine_periodicity) — $\\sin(\\theta + 2\\pi) = \\sin\\theta$
// - [Cosine Periodicity](!/trigonometry/formulas#cosine_periodicity) — $\\cos(\\theta + 2\\pi) = \\cos\\theta$
// - [Tangent Periodicity](!/trigonometry/formulas#tangent_periodicity) — $\\tan(\\theta + \\pi) = \\tan\\theta$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//      obj1: {
//     title: `Periodicity`,
//     content: `A function $f$ is periodic if there exists a positive number $T$ such that $f(\\theta + T) = f(\\theta)$ for every $\\theta$ in the domain. The smallest such $T$ is the fundamental period.

// Sine and cosine have period $2\\pi$:

// $$\\sin(\\theta + 2\\pi) = \\sin(\\theta), \\quad \\cos(\\theta + 2\\pi) = \\cos(\\theta)$$

// This is a geometric fact: after a full rotation of $2\\pi$ radians around the [unit circle](!/trigonometry/unit-circle), the point $(\\cos\\theta, \\sin\\theta)$ returns to its starting position. The coordinates — and therefore the function values — are unchanged. Adding any integer multiple of $2\\pi$ has no effect: $\\sin(\\theta + 2n\\pi) = \\sin(\\theta)$ for all integers $n$.

// Cosecant and secant inherit the periods of their reciprocals. Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$ and sine has period $2\\pi$, cosecant also has period $2\\pi$. The same applies to secant via cosine.

// Tangent and cotangent have the shorter period $\\pi$:

// $$\\tan(\\theta + \\pi) = \\tan(\\theta), \\quad \\cot(\\theta + \\pi) = \\cot(\\theta)$$

// The algebraic reason: $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but the ratio is unaffected. Geometrically, the point diametrically opposite $(\\cos\\theta, \\sin\\theta)$ on the unit circle has both coordinates negated, producing the same value of $\\frac{y}{x}$.

// The practical consequence for [equations](!/trigonometry/equations): if $\\theta_0$ is a solution to a trigonometric equation, then $\\theta_0 + 2n\\pi$ (for sine, cosine, cosecant, secant) or $\\theta_0 + n\\pi$ (for tangent, cotangent) are also solutions. This generates the infinite families that characterize general solutions of trigonometric equations.

// The practical consequence for [graphs](!/trigonometry/graphs): every trigonometric graph is fully determined by one period. The rest is repetition.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Even and Odd Symmetry`,
//     content: `A function is even if $f(-\\theta) = f(\\theta)$ for all $\\theta$ in its domain — its graph is symmetric about the $y$-axis. A function is odd if $f(-\\theta) = -f(\\theta)$ — its graph is symmetric about the origin.

// Among the six trigonometric functions, only two are even:

// $$\\cos(-\\theta) = \\cos(\\theta), \\quad \\sec(-\\theta) = \\sec(\\theta)$$

// The remaining four are odd:

// $$\\sin(-\\theta) = -\\sin(\\theta), \\quad \\tan(-\\theta) = -\\tan(\\theta)$$
// $$\\csc(-\\theta) = -\\csc(\\theta), \\quad \\cot(-\\theta) = -\\cot(\\theta)$$

// The geometric explanation is clean. On the [unit circle](!/trigonometry/unit-circle), the angle $-\\theta$ corresponds to reflecting $\\theta$ across the $x$-axis. This reflection negates the $y$-coordinate but preserves the $x$-coordinate. Since cosine is the $x$-coordinate, it is unchanged — even. Since sine is the $y$-coordinate, it is negated — odd. Tangent, being $\\frac{y}{x}$, is the ratio of an odd quantity to an even one, which is odd. The reciprocal functions inherit the parity of their parent functions: the reciprocal of an even function is even, and the reciprocal of an odd function is odd.

// These symmetries are classified as the even/odd [identities](!/trigonometry/identities) and are used constantly in simplification. When a negative angle appears in an expression — say, $\\sin(-3x)$ — the odd identity converts it immediately to $-\\sin(3x)$, eliminating the negative argument. Similarly, $\\cos(-\\alpha) = \\cos(\\alpha)$ allows the sign to be dropped outright.

// On the [graphs](!/trigonometry/graphs), even symmetry (cosine, secant) produces a mirror image across the $y$-axis. Odd symmetry (sine, tangent, cosecant, cotangent) produces a $180°$ rotational symmetry about the origin.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Boundedness`,
//     content: `A function is bounded if its output never exceeds some fixed value in absolute terms. Among the six trigonometric functions, only sine and cosine are bounded:

// $$-1 \\leq \\sin(\\theta) \\leq 1, \\quad -1 \\leq \\cos(\\theta) \\leq 1$$

// This follows directly from the [unit circle](!/trigonometry/unit-circle). The coordinates of any point on a circle of radius 1 satisfy $x^2 + y^2 = 1$, which forces $|x| \\leq 1$ and $|y| \\leq 1$. No amount of rotation will ever produce a sine or cosine value outside $[-1, 1]$. The bounds are achieved: $\\sin\\theta = 1$ at $\\theta = \\frac{\\pi}{2}$ and $\\sin\\theta = -1$ at $\\theta = \\frac{3\\pi}{2}$, with analogous extremes for cosine.

// Cosecant and secant are bounded away from zero but unbounded overall:

// $$|\\csc(\\theta)| \\geq 1, \\quad |\\sec(\\theta)| \\geq 1$$

// Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. As $\\sin\\theta$ approaches zero, $\\csc\\theta$ grows without bound. The range of both cosecant and secant is $(-\\infty, -1] \\cup [1, \\infty)$ — they can be arbitrarily large in magnitude but can never take a value between $-1$ and $1$.

// Tangent and cotangent are entirely unbounded. Their ranges are $(-\\infty, \\infty)$, and they take every real value on every interval between consecutive asymptotes.

// Boundedness has immediate consequences for [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities):

// - $\\sin(x) = 1.5$ has no solution — the output cannot exceed 1.
// - $\\csc(x) = 0.3$ has no solution — the output cannot be between $-1$ and $1$.
// - $\\tan(x) = 1000$ has solutions — tangent can take any real value.
// - $|\\sin(x)| \\leq 1$ is always true — it constrains nothing.

// Recognizing these range constraints before attempting to solve prevents wasted effort on impossible equations.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Zeros`,
//     content: `The zeros of a trigonometric function — the values of $\\theta$ where the function equals zero — are determined by the [unit circle](!/trigonometry/unit-circle) coordinates and the algebraic definitions.

// **Sine** equals zero when the $y$-coordinate on the unit circle is zero — when the terminal side lies on the $x$-axis:

// $$\\sin(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi \\quad (n \\in \\mathbb{Z})$$

// That is: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$

// **Cosine** equals zero when the $x$-coordinate is zero — when the terminal side lies on the $y$-axis:

// $$\\cos(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi \\quad (n \\in \\mathbb{Z})$$

// That is: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$

// **Tangent** equals zero when $\\sin\\theta = 0$ and $\\cos\\theta \\neq 0$ — at the same points as sine:

// $$\\tan(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi$$

// **Cotangent** equals zero when $\\cos\\theta = 0$ and $\\sin\\theta \\neq 0$ — at the same points as cosine:

// $$\\cot(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi$$

// **Cosecant and secant have no zeros.** Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$, a zero would require $\\frac{1}{\\sin\\theta} = 0$, which has no solution — no reciprocal of a real number equals zero. The same applies to secant. Their ranges, $(-\\infty, -1] \\cup [1, \\infty)$, confirm this: zero is not in the range.

// The zeros of sine and cosine are evenly spaced at intervals of $\\pi$ — a direct consequence of the $2\\pi$ period and the two zero crossings per cycle. The zeros of tangent coincide with the zeros of sine, and the zeros of cotangent coincide with the zeros of cosine. On the [graphs](!/trigonometry/graphs), these zeros are the $x$-intercepts, and their regular spacing reflects the periodicity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Continuity and Discontinuities`,
//     content: `Sine and cosine are continuous on the entire real line — their graphs are unbroken curves with no jumps, gaps, or asymptotes. This follows from the geometry: as an angle increases smoothly, the point on the [unit circle](!/trigonometry/unit-circle) moves smoothly, and the coordinates change continuously. There is no angle at which the $x$- or $y$-coordinate suddenly jumps.

// The remaining four functions all have vertical asymptotes — points where the function value grows without bound and the function is undefined.

// **Tangent and secant** are discontinuous at $\\theta = \\frac{\\pi}{2} + n\\pi$ (odd multiples of $\\frac{\\pi}{2}$). These are the zeros of cosine, and since both tangent ($\\frac{\\sin\\theta}{\\cos\\theta}$) and secant ($\\frac{1}{\\cos\\theta}$) have $\\cos\\theta$ in the denominator, division by zero creates the discontinuity. As $\\theta$ approaches any of these points, the function value tends toward $+\\infty$ or $-\\infty$, producing a vertical asymptote on the [graph](!/trigonometry/graphs).

// **Cotangent and cosecant** are discontinuous at $\\theta = n\\pi$ (integer multiples of $\\pi$). These are the zeros of sine, and both cotangent ($\\frac{\\cos\\theta}{\\sin\\theta}$) and cosecant ($\\frac{1}{\\sin\\theta}$) have $\\sin\\theta$ in the denominator.

// These discontinuities are not removable — the function does not approach a finite limit from either side. They are infinite discontinuities, corresponding to vertical asymptotes. Between consecutive asymptotes, each function is continuous.

// The pattern is worth memorizing:

// - $\\cos\\theta = 0$ → tangent and secant undefined
// - $\\sin\\theta = 0$ → cotangent and cosecant undefined

// This determines the domain of any expression involving these functions. For example, the expression $\\tan(x) + \\csc(x)$ is undefined wherever $\\cos(x) = 0$ (from the tangent) or $\\sin(x) = 0$ (from the cosecant) — that is, at every integer multiple of $\\frac{\\pi}{2}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Monotonicity on Principal Intervals`,
//     content: `Monotonicity describes where a function is strictly increasing or strictly decreasing. For trigonometric functions, the intervals of monotonicity repeat with the period, so it suffices to identify them over one period — or, more precisely, over the intervals that will serve as restricted domains for the [inverse functions](!/trigonometry/inverse-functions).

// **Sine** is strictly increasing on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, where it rises from $-1$ to $1$. It is strictly decreasing on $\\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]$, where it falls from $1$ back to $-1$. These two intervals together span one full period.

// **Cosine** is strictly decreasing on $[0, \\pi]$, dropping from $1$ to $-1$. It is strictly increasing on $[\\pi, 2\\pi]$, climbing from $-1$ back to $1$.

// **Tangent** is strictly increasing on each interval $\\left(-\\frac{\\pi}{2} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$ — that is, on every interval between consecutive asymptotes. Within each such interval, tangent runs continuously from $-\\infty$ to $+\\infty$.

// **Cotangent** is strictly decreasing on each interval $(n\\pi, (n+1)\\pi)$ — between its consecutive asymptotes. It runs from $+\\infty$ to $-\\infty$ within each period.

// **Secant** is decreasing on $\\left[0, \\frac{\\pi}{2}\\right)$, increasing on $\\left(\\frac{\\pi}{2}, \\pi\\right]$, and so on — its behavior follows from the reciprocal of cosine.

// **Cosecant** is decreasing on $\\left(0, \\frac{\\pi}{2}\\right]$, increasing on $\\left[\\frac{\\pi}{2}, \\pi\\right)$, and so on — its behavior follows from the reciprocal of sine.

// The principal intervals of monotonicity are precisely the domains used to construct the inverse trigonometric functions. Arcsine uses $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ (where sine is increasing), arccosine uses $[0, \\pi]$ (where cosine is decreasing), and arctangent uses $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ (where tangent is increasing). The choice is not arbitrary — it is dictated by the requirement that the restricted function be one-to-one (which monotonicity guarantees) and that the restricted domain cover the entire range of the function.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Extrema`,
//     content: `The maximum and minimum values of a trigonometric function — if they exist — occur at specific, predictable points determined by the [unit circle](!/trigonometry/unit-circle) geometry.

// **Sine** achieves its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ — the top of the unit circle, where the $y$-coordinate is as large as it can be. It achieves its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ — the bottom of the circle. These are global (absolute) extrema, and they recur with period $2\\pi$.

// **Cosine** achieves its maximum of $1$ at $\\theta = 2n\\pi$ — the rightmost point of the unit circle. Its minimum of $-1$ occurs at $\\theta = \\pi + 2n\\pi$ — the leftmost point.

// **Cosecant** has local minima of $1$ (where $\\sin\\theta = 1$) and local maxima of $-1$ (where $\\sin\\theta = -1$). These labels may seem reversed, but they are correct: $\\csc\\theta = 1$ is the smallest positive value cosecant achieves (on the upward-opening branches), and $\\csc\\theta = -1$ is the largest negative value (on the downward-opening branches). Between asymptotes, each branch has exactly one extremum.

// **Secant** behaves analogously: local minima of $1$ at cosine's maxima, local maxima of $-1$ at cosine's minima.

// **Tangent and cotangent have no extrema.** They are unbounded in both directions, with no maximum or minimum value. Within each period, they increase (tangent) or decrease (cotangent) monotonically from $-\\infty$ to $+\\infty$ or vice versa, never leveling off or turning around.

// For transformed functions like $y = A\\sin(Bx - C) + D$, the extrema are:

// $$\\text{maximum} = D + |A|, \\quad \\text{minimum} = D - |A|$$

// These occur at the same relative positions within each period as for the standard function, shifted according to the phase shift and compressed or stretched according to the period.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone sections: obj8 (aggregation) + obj9 (summary)
//     obj8:{
//       title:`Identity of the Six Functions: Period, Parity, Range`,
//       content:`The three properties that fix the structural identity of each trigonometric function — period, parity, and range — collect into a single reference card. Reading down a column shows how each property partitions the six functions; reading across a row gives the basic profile of one function.`,
//       before:``,
//       after:``,
//       link:'',

//     },
//     obj9:{
//       title:`Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around`,
//       content:`The remaining four properties — zeros, asymptotes, principal monotonic intervals, and extrema — together describe where each function does something structurally interesting on the real line. The table below pairs with the identity card above to give the complete property-by-function profile of the family.`,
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


// Concept introduction (section 1) — template A, definition last. Running
// instance: sine at 30° and 390°, then at multiples of π/2. Old obj1 text is
// kept in sectionsContent.obj1, unused; its six formula widgets, seven
// passages and the periodic demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSinTable = ciTableOpen(['θ', 'sin θ', 'one turn later: θ + 2π', 'sin(θ + 2π)']) +
  ciRow(['0', '0', '2π', '0']) +
  ciRow(['π/2', '1', '5π/2', '1'], { shade: true }) +
  ciRow(['π', '0', '3π', '0']) +
  ciRow(['3π/2', '−1', '7π/2', '−1'], { shade: true, last: true }) +
  '</tbody></table>'
const ciPeriodsTable = ciTableOpen(['shift T', 'does sin(θ + T) = sin θ for every θ?']) +
  ciRow(['π', 'no: sin(π/2 + π) = −1, not 1']) +
  ciRow(['2π', 'yes — the smallest such shift'], { shade: true, color: '#2563EB', cols: [1] }) +
  ciRow(['4π, 6π, …', 'yes, but each is several periods at once'], { last: true }) +
  '</tbody></table>'

const sectionsContent={

   obj0: {
    title: `Key Terms`,
    content: `
## Core Concept
 
- [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals
- [Unit Circle](!/trigonometry/definitions#unit_circle) — the geometric source of all trigonometric properties
 
## The Six Functions
 
- [Sine](!/trigonometry/definitions#sine) — $y$-coordinate; odd, bounded, period $2\\pi$
- [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate; even, bounded, period $2\\pi$
- [Tangent](!/trigonometry/definitions#tangent) — $\\frac{y}{x}$; odd, unbounded, period $\\pi$
- [Cosecant](!/trigonometry/definitions#cosecant) — $\\frac{1}{\\sin\\theta}$; odd, unbounded, never strictly between $-1$ and $1$
- [Secant](!/trigonometry/definitions#secant) — $\\frac{1}{\\cos\\theta}$; even, unbounded, never strictly between $-1$ and $1$
- [Cotangent](!/trigonometry/definitions#cotangent) — $\\frac{\\cos\\theta}{\\sin\\theta}$; odd, unbounded, period $\\pi$

## Even-Odd Identities
 
- [Sine Odd Identity](!/trigonometry/formulas#sine_odd_identity) — $\\sin(-\\theta) = -\\sin\\theta$
- [Cosine Even Identity](!/trigonometry/formulas#cosine_even_identity) — $\\cos(-\\theta) = \\cos\\theta$
- [Tangent Odd Identity](!/trigonometry/formulas#tangent_odd_identity) — $\\tan(-\\theta) = -\\tan\\theta$
 
## Periodicity Identities
 
- [Sine Periodicity](!/trigonometry/formulas#sine_periodicity) — $\\sin(\\theta + 2\\pi) = \\sin\\theta$
- [Cosine Periodicity](!/trigonometry/formulas#cosine_periodicity) — $\\cos(\\theta + 2\\pi) = \\cos\\theta$
- [Tangent Periodicity](!/trigonometry/formulas#tangent_periodicity) — $\\tan(\\theta + \\pi) = \\tan\\theta$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

     obj1: {
    title: `Periodicity`,
    content: `A function $f$ is periodic if there exists a positive number $T$ such that $f(\\theta + T) = f(\\theta)$ for every $\\theta$ in the domain. The smallest such $T$ is the fundamental period.

Sine and cosine have period $2\\pi$:

@academic[formula_callout:Sine Periodicity
$$\\sin(\\theta + 2\\pi) = \\sin\\theta$$
/trigonometry/formulas#sine_periodicity]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

@academic[formula_callout:Cosine Periodicity
$$\\cos(\\theta + 2\\pi) = \\cos\\theta$$
/trigonometry/formulas#cosine_periodicity]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

This is a geometric fact: after a full rotation of $2\\pi$ radians around the [unit circle](!/trigonometry/unit-circle), the point $(\\cos\\theta, \\sin\\theta)$ returns to its starting position. The coordinates — and therefore the function values — are unchanged. Adding any integer multiple of $2\\pi$ has no effect: $\\sin(\\theta + 2n\\pi) = \\sin(\\theta)$ for all integers $n$.

Cosecant and secant inherit the periods of their reciprocals. Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$ and sine has period $2\\pi$, cosecant also has period $2\\pi$. The same applies to secant via cosine.

Tangent and cotangent have the shorter period $\\pi$:

@academic[formula_callout:Tangent Periodicity
$$\\tan(\\theta + \\pi) = \\tan\\theta$$
/trigonometry/formulas#tangent_periodicity]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Cotangent shares this period: $\\cot(\\theta + \\pi) = \\cot(\\theta)$.

The algebraic reason: $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but the ratio is unaffected. Geometrically, the point diametrically opposite $(\\cos\\theta, \\sin\\theta)$ on the unit circle has both coordinates negated, producing the same value of $\\frac{y}{x}$.

The practical consequence for [equations](!/trigonometry/equations): if $\\theta_0$ is a solution to a trigonometric equation, then $\\theta_0 + 2n\\pi$ (for sine, cosine, cosecant, secant) or $\\theta_0 + n\\pi$ (for tangent, cotangent) are also solutions. This generates the infinite families that characterize general solutions of trigonometric equations.

The practical consequence for [graphs](!/trigonometry/graphs): every trigonometric graph is fully determined by one period. The rest is repetition.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Even and Odd Symmetry`,
    content: `A function is even if $f(-\\theta) = f(\\theta)$ for all $\\theta$ in its domain — its graph is symmetric about the $y$-axis. A function is odd if $f(-\\theta) = -f(\\theta)$ — its graph is symmetric about the origin.

Among the six trigonometric functions, only two are even — cosine and secant:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Secant inherits cosine&apos;s even symmetry: $\\sec(-\\theta) = \\sec(\\theta)$.

The remaining four are odd:


@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Cosecant and cotangent inherit the odd symmetry of sine and tangent: $\\csc(-\\theta) = -\\csc(\\theta)$ and $\\cot(-\\theta) = -\\cot(\\theta)$.

The geometric explanation is clean. On the [unit circle](!/trigonometry/unit-circle), the angle $-\\theta$ corresponds to reflecting $\\theta$ across the $x$-axis. This reflection negates the $y$-coordinate but preserves the $x$-coordinate. Since cosine is the $x$-coordinate, it is unchanged — even. Since sine is the $y$-coordinate, it is negated — odd. Tangent, being $\\frac{y}{x}$, is the ratio of an odd quantity to an even one, which is odd.

@academic[fact,id:reciprocal-parity:Reciprocals keep even and odd
Taking a reciprocal changes a function completely, so its symmetry might change too. If $f(-x) = f(x)$ then $\\frac{1}{f(-x)} = \\frac{1}{f(x)}$; if $f(-x) = -f(x)$ then $\\frac{1}{f(-x)} = -\\frac{1}{f(x)}$. So $\\sec = \\frac{1}{\\cos}$ is even and $\\csc = \\frac{1}{\\sin}$ is odd. $\\cot = \\frac{\\cos}{\\sin}$ is odd too, as an even function divided by an odd one.
---
builton: Secant | /trigonometry/definitions#secant
builton: Cosecant | /trigonometry/definitions#cosecant
summary: $\\sec$ is even; $\\csc$ and $\\cot$ are odd.]@

@academic[pitfall,aside:true,width:35%:Pulling the minus sign out of cosine
Treating cosine like sine gives $\\cos\\left(-\\frac{\\pi}{3}\\right) = -\\frac{1}{2}$. Cosine is even, so $\\cos\\left(-\\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2}$.
[Read more](!#pitfall-pulling-the-minus-sign-out-of-cosine)]@

These symmetries are classified as the even/odd [identities](!/trigonometry/identities) and are used constantly in simplification. When a negative angle appears in an expression — say, $\\sin(-3x)$ — the odd identity converts it immediately to $-\\sin(3x)$, eliminating the negative argument. Similarly, $\\cos(-\\alpha) = \\cos(\\alpha)$ allows the sign to be dropped outright.

On the [graphs](!/trigonometry/graphs), even symmetry (cosine, secant) produces a mirror image across the $y$-axis. Odd symmetry (sine, tangent, cosecant, cotangent) produces a $180°$ rotational symmetry about the origin.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Boundedness`,
    content: `A function is bounded if its output never exceeds some fixed value in absolute terms. Among the six trigonometric functions, only sine and cosine are bounded:`,
  contentAfterRule2: `
This follows directly from the [unit circle](!/trigonometry/unit-circle). The coordinates of any point on a circle of radius 1 satisfy $x^2 + y^2 = 1$, which forces $|x| \\leq 1$ and $|y| \\leq 1$. No amount of rotation will ever produce a sine or cosine value outside $[-1, 1]$. The bounds are achieved: $\\sin\\theta = 1$ at $\\theta = \\frac{\\pi}{2}$ and $\\sin\\theta = -1$ at $\\theta = \\frac{3\\pi}{2}$, with analogous extremes for cosine.

Cosecant and secant are bounded away from zero but unbounded overall:

@academic[formula_callout:Boundedness
$$|\\csc(\\theta)| \\geq 1, \\quad |\\sec(\\theta)| \\geq 1$$]@

Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. As $\\sin\\theta$ approaches zero, $\\csc\\theta$ grows without bound. The range of both cosecant and secant is $(-\\infty, -1] \\cup [1, \\infty)$ — they can be arbitrarily large in magnitude but can never take a value between $-1$ and $1$.

Tangent and cotangent are entirely unbounded. Their ranges are $(-\\infty, \\infty)$, and they take every real value on every interval between consecutive asymptotes.

Boundedness has immediate consequences for [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities):

- $\\sin(x) = 1.5$ has no solution — the output cannot exceed 1.
- $\\csc(x) = 0.3$ has no solution — the output cannot be between $-1$ and $1$.
- $\\tan(x) = 1000$ has solutions — tangent can take any real value.
- $|\\sin(x)| \\leq 1$ is always true — it constrains nothing.

@academic[pitfall,aside:true,width:35%:Dropping the reciprocal in cosecant
Reading $\\csc x = 2$ as $\\sin x = 2$ declares it impossible, since $2 > 1$. Cosecant is a reciprocal, so $\\sin x = \\frac{1}{2}$, with solutions $x = \\frac{\\pi}{6} + 2n\\pi$ and $x = \\frac{5\\pi}{6} + 2n\\pi$.
[Read more](!#pitfall-dropping-the-reciprocal-in-cosecant)]@

For cosecant and secant, the range check passes through the reciprocal. The equation $\\csc x = c$ asks for $\\sin x = \\frac{1}{c}$, so it has solutions exactly when $\\frac{1}{c}$ lies in $[-1, 1]$, that is, when $|c| \\geq 1$. The same holds for $\\sec x = c$ with cosine in place of sine.

Recognizing these range constraints before attempting to solve prevents wasted effort on impossible equations.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Zeros`,
    content: `The zeros of a trigonometric function — the values of $\\theta$ where the function equals zero — are determined by the [unit circle](!/trigonometry/unit-circle) coordinates and the algebraic definitions.

**Sine** equals zero when the $y$-coordinate on the unit circle is zero — when the terminal side lies on the $x$-axis:`,
  contentAfterRule3: `
That is: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$

**Cosine** equals zero when the $x$-coordinate is zero — when the terminal side lies on the $y$-axis:

@academic[formula_callout:Zeros
$$\\cos(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi \\quad (n \\in \\mathbb{Z})$$]@

That is: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$

**Tangent** equals zero when $\\sin\\theta = 0$ and $\\cos\\theta \\neq 0$ — at the same points as sine:

@academic[formula_callout:Zeros
$$\\tan(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi$$]@

**Cotangent** equals zero when $\\cos\\theta = 0$ and $\\sin\\theta \\neq 0$ — at the same points as cosine:

@academic[formula_callout:Zeros
$$\\cot(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi$$]@

**Cosecant and secant have no zeros.** Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$, a zero would require $\\frac{1}{\\sin\\theta} = 0$, which has no solution — no reciprocal of a real number equals zero. The same applies to secant. Their ranges, $(-\\infty, -1] \\cup [1, \\infty)$, confirm this: zero is not in the range.

The zeros of sine and cosine are evenly spaced at intervals of $\\pi$ — a direct consequence of the $2\\pi$ period and the two zero crossings per cycle. The zeros of tangent coincide with the zeros of sine, and the zeros of cotangent coincide with the zeros of cosine. On the [graphs](!/trigonometry/graphs), these zeros are the $x$-intercepts, and their regular spacing reflects the periodicity.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Continuity and Discontinuities`,
    content: ``,
  contentAfterRule4: `

This follows from the geometry: as an angle increases smoothly, the point on the [unit circle](!/trigonometry/unit-circle) moves smoothly, and the coordinates change continuously. There is no angle at which the $x$- or $y$-coordinate suddenly jumps.

The remaining four functions all have vertical asymptotes — points where the function value grows without bound and the function is undefined.

**Tangent and secant** are discontinuous at $\\theta = \\frac{\\pi}{2} + n\\pi$ (odd multiples of $\\frac{\\pi}{2}$). These are the zeros of cosine, and since both tangent ($\\frac{\\sin\\theta}{\\cos\\theta}$) and secant ($\\frac{1}{\\cos\\theta}$) have $\\cos\\theta$ in the denominator, division by zero creates the discontinuity. As $\\theta$ approaches any of these points, the function value tends toward $+\\infty$ or $-\\infty$, producing a vertical asymptote on the [graph](!/trigonometry/graphs).

**Cotangent and cosecant** are discontinuous at $\\theta = n\\pi$ (integer multiples of $\\pi$). These are the zeros of sine, and both cotangent ($\\frac{\\cos\\theta}{\\sin\\theta}$) and cosecant ($\\frac{1}{\\sin\\theta}$) have $\\sin\\theta$ in the denominator.

These discontinuities are not removable — the function does not approach a finite limit from either side. They are infinite discontinuities, corresponding to vertical asymptotes. Between consecutive asymptotes, each function is continuous.

The pattern is worth memorizing:

- $\\cos\\theta = 0$ → tangent and secant undefined
- $\\sin\\theta = 0$ → cotangent and cosecant undefined

This determines the domain of any expression involving these functions. For example, the expression $\\tan(x) + \\csc(x)$ is undefined wherever $\\cos(x) = 0$ (from the tangent) or $\\sin(x) = 0$ (from the cosecant) — that is, at every integer multiple of $\\frac{\\pi}{2}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Monotonicity on Principal Intervals`,
    content: `Monotonicity describes where a function is strictly increasing or strictly decreasing. For trigonometric functions, the intervals of monotonicity repeat with the period, so it suffices to identify them over one period — or, more precisely, over the intervals that will serve as restricted domains for the [inverse functions](!/trigonometry/inverse-functions).

**Sine** is strictly increasing on $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, where it rises from $-1$ to $1$. It is strictly decreasing on $\\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]$, where it falls from $1$ back to $-1$. These two intervals together span one full period.

**Cosine** is strictly decreasing on $[0, \\pi]$, dropping from $1$ to $-1$. It is strictly increasing on $[\\pi, 2\\pi]$, climbing from $-1$ back to $1$.

**Tangent** is strictly increasing on each interval $\\left(-\\frac{\\pi}{2} + n\\pi, \\frac{\\pi}{2} + n\\pi\\right)$ — that is, on every interval between consecutive asymptotes. Within each such interval, tangent runs continuously from $-\\infty$ to $+\\infty$.

**Cotangent** is strictly decreasing on each interval $(n\\pi, (n+1)\\pi)$ — between its consecutive asymptotes. It runs from $+\\infty$ to $-\\infty$ within each period.

**Secant** is increasing on $\\left[0, \\frac{\\pi}{2}\\right)$ and on $\\left(\\frac{\\pi}{2}, \\pi\\right]$, and so on — its behavior follows from the reciprocal of cosine.

**Cosecant** is decreasing on $\\left(0, \\frac{\\pi}{2}\\right]$, increasing on $\\left[\\frac{\\pi}{2}, \\pi\\right)$, and so on — its behavior follows from the reciprocal of sine.

The principal intervals of monotonicity are precisely the domains used to construct the inverse trigonometric functions. Arcsine uses $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ (where sine is increasing), arccosine uses $[0, \\pi]$ (where cosine is decreasing), and arctangent uses $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ (where tangent is increasing). The choice is not arbitrary — it is dictated by the requirement that the restricted function be one-to-one (which monotonicity guarantees) and that the restricted domain cover the entire range of the function.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Extrema`,
    content: `The maximum and minimum values of a trigonometric function — if they exist — occur at specific, predictable points determined by the [unit circle](!/trigonometry/unit-circle) geometry.


**Sine** achieves its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ — the top of the unit circle, where the $y$-coordinate is as large as it can be. It achieves its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ — the bottom of the circle. These are global (absolute) extrema, and they recur with period $2\\pi$.

**Cosine** achieves its maximum of $1$ at $\\theta = 2n\\pi$ — the rightmost point of the unit circle. Its minimum of $-1$ occurs at $\\theta = \\pi + 2n\\pi$ — the leftmost point.

**Cosecant** has local minima of $1$ (where $\\sin\\theta = 1$) and local maxima of $-1$ (where $\\sin\\theta = -1$). These labels may seem reversed, but they are correct: $\\csc\\theta = 1$ is the smallest positive value cosecant achieves (on the upward-opening branches), and $\\csc\\theta = -1$ is the largest negative value (on the downward-opening branches). Between asymptotes, each branch has exactly one extremum.

**Secant** behaves analogously: local minima of $1$ at cosine&apos;s maxima, local maxima of $-1$ at cosine&apos;s minima.

**Tangent and cotangent have no extrema.** They are unbounded in both directions, with no maximum or minimum value. Within each period, they increase (tangent) or decrease (cotangent) monotonically from $-\\infty$ to $+\\infty$ or vice versa, never leveling off or turning around.

For transformed functions like $y = A\\sin(Bx - C) + D$, the extrema are:

@academic[formula_callout:Extrema
$$\\text{maximum} = D + |A|, \\quad \\text{minimum} = D - |A|$$]@

@academic[pitfall,aside:true,width:35%:Using A instead of its absolute value
For $y = -2\\sin x + 1$, taking $D + A = 1 + (-2) = -1$ as the maximum gives the minimum instead. With $|A| = 2$, the maximum is $1 + 2 = 3$, reached where $\\sin x = -1$.
[Read more](!#pitfall-using-a-instead-of-its-absolute-value)]@

To apply the formula, read $A$ and $D$ off the equation.

@academic[example:Example
For $y = 3\\sin(2x) - 4$, $A = 3$ and $D = -4$, so the outputs run from $-4 - 3 = -7$ up to $-4 + 3 = -1$.]@

The line $y = D$ is the midline halfway between the two extremes, and the amplitude $|A|$ is the distance from the midline to either one.

These occur at the same relative positions within each period as for the standard function, shifted according to the phase shift and compressed or stretched according to the period.`,
    before: ``,
    after: ``,
    link: ``,
  },
    // NEW capstone sections: obj8 (aggregation) + obj9 (summary)
    obj8:{
      title:`Identity of the Six Functions: Period, Parity, Range`,
      content:`The three properties that fix the structural identity of each trigonometric function — period, parity, and range — collect into a single reference card. Reading down a column shows how each property partitions the six functions; reading across a row gives the basic profile of one function.`,
      before:``,
      after:``,
      link:'',

    },
    obj9:{
      title:`Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around`,
      content:`The remaining four properties — zeros, asymptotes, principal monotonic intervals, and extrema — together describe where each function does something structurally interesting on the real line. The table below pairs with the identity card above to give the complete property-by-function profile of the family.`,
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

    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary gathers the formulas of the page in five families: periodicity, even and odd symmetry, boundedness, zeros and extrema. Each formula carries a short note on what it says, with a link to the section that explains it, and the buttons above the cards show one family at a time.

The periodicity cards give the full turn for sine and cosine and the half turn for tangent. The symmetry cards set even cosine beside odd sine and tangent. Boundedness keeps sine and cosine between minus one and one and keeps cosecant and secant at least one in size. The zeros of four functions follow, and the last card gives the highest and lowest values of a transformed sine curve.`,
      before: ``,
      after: `Most of these facts come from one picture, the point moving around the unit circle. Its position after a full or half turn gives the periods, its reflection gives the symmetry, and its coordinates staying between minus one and one give the bounds and the zeros.`,
      link: '',
    },
    obj16: {
      title: `Common Pitfalls`,
      content: `Four mistakes come up again and again when the properties of the trigonometric functions are put to use. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Each slip misreads one property: tangent has period $\\pi$, cosine is even, cosecant is the reciprocal of sine, and the amplitude is $|A|$. Testing the angle half a turn away, placing the angle on the unit circle, checking the range of cosecant, or substituting one point catches each of them.`,
      link: '',
    },

    faq: {
      title: `Properties of Trigonometric Functions FAQ`,
    },
  }

  const introContent = {
  id: "intro",
 title: `The Structural Behavior of Sine, Cosine, and Their Companions`,
  content: `Every trigonometric function carries a set of structural features — periodicity, symmetry, boundedness, monotonicity, continuity — that dictate how it behaves across the entire real line. These are not isolated facts to memorize but interconnected consequences of the [unit circle](!/trigonometry/unit-circle) geometry. Periodicity follows from the circle's finite circumference. Even/odd symmetry follows from how coordinates respond to reflecting an angle across the $x$-axis. Boundedness follows from the constraint $x^2 + y^2 = 1$. Monotonicity — where each function increases or decreases — determines the intervals on which [inverse trigonometric functions](!/trigonometry/inverse-functions) can be defined.

These properties govern every computation downstream. Periodicity is the reason trigonometric [equations](!/trigonometry/equations) produce infinitely many solutions. Boundedness is the reason $\\sin(x) = 2$ has no solution at all. Even/odd symmetry simplifies expressions involving negative angles and underlies several fundamental [identities](!/trigonometry/identities). The locations of zeros and asymptotes shape the [graphs](!/trigonometry/graphs) and constrain the domains of composite expressions. Understanding the properties as a coherent system — rather than as a list — is what separates mechanical calculation from genuine fluency with the trigonometric functions.`,
};





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures, drawn by curveFeature. The monotonicity figure is three
  // single-curve renders stacked by demoUnitFrame's svg array - no new layout.
  const cfBoundedness = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'Sine stays in the strip; secant never enters it',
    xRange: [-Math.PI / 2, 5 * Math.PI / 2], yRange: [-3.4, 3.4], panelWidth: 520, panelHeight: 260,
    yTicks: [{ at: 1, label: '1' }, { at: -1, label: '\u22121' }],
    panels: [{
      curves: [
        { fn: 'sin', color: 'primary', label: 'sin', labelAt: Math.PI / 2 + 0.25, labelAnchor: 'start' },
        { fn: 'sec', color: 'resultStroke', yClip: 3.4, label: 'sec', labelAt: 0.35, labelAnchor: 'start' },
      ],
      marks: [{ type: 'strip', from: -1, to: 1, color: 'primary', opacity: 0.11, outline: true }],
    }],
  };
  const monoRow = (fn, from, to, lab, dir) => ({
    kind: 'single', xRange: [-Math.PI, 2 * Math.PI], yRange: fn === 'tan' ? [-3, 3] : [-1.5, 1.6],
    panelWidth: 520, panelHeight: 118, padT: 14, padB: 24,
    panels: [{
      curves: [{ fn, color: 'mutedLight' }, { fn, color: 'primary', emphasis: true, clip: [from, to], yClip: 3 }],
      marks: [
        { type: 'vspan', from, to, color: 'resultFill', opacity: 0.18 },
        { type: 'note', at: 2 * Math.PI - 0.1, y: fn === 'tan' ? 2.3 : 1.15, text: lab, anchor: 'end', color: 'text', size: 12 },
        { type: 'note', at: (from + to) / 2, y: fn === 'tan' ? -2.55 : -1.3, text: dir, anchor: 'middle', color: 'resultStroke', size: 11 },
      ],
    }],
  });
  const cfMonoSin = monoRow('sin', -Math.PI / 2, Math.PI / 2, 'sin \u2014 rises on [\u2212\u03c0/2, \u03c0/2]', '\u2192 becomes arcsin');
  const cfMonoCos = monoRow('cos', 0, Math.PI, 'cos \u2014 falls on [0, \u03c0]', '\u2192 becomes arccos');
  const cfMonoTan = monoRow('tan', -Math.PI / 2 + 0.02, Math.PI / 2 - 0.02, 'tan \u2014 rises on (\u2212\u03c0/2, \u03c0/2)', '\u2192 becomes arctan');

  const conceptIntroFigures = {
    beyond360: unitCircleDiagrams.rotations.beyond360,
    sinTable: ciSinTable,
    periodsTable: ciPeriodsTable,
  };

  const demoUnits = {
    periodic: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sin,
      caption: 'One period of y = sin x is 2&#960;',
      text: 'The stretch of curve from 0 to 2&#960; is one complete cycle, and every later stretch of the same length is an exact copy: that is what sin(&#952; + 2&#960;) = sin&#8201;&#952; says. The marker at 60&#176; would read the same 0.866 at 420&#176;, at 780&#176;, and at &#8722;300&#176;. Move the marker by a full period and watch the value repeat on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    evenOdd: demoUnitFrame({
      svg: negativeAngleDiagrams.sin.overview,
      caption: 'sin(&#8722;&#952;) = &#8722;sin&#8201;&#952;: P reflected to P&#8242;',
      text: 'Turning by &#8722;&#952; instead of &#952; reflects the point P across the x-axis to P&#8242;: the x-coordinate is unchanged, so cosine is even, and the y-coordinate flips sign, so sine is odd. The two heights marked in the picture are equal and opposite, which is the identity read off the circle rather than proved. Step through the reflection for any angle on the',
      href: '/trigonometry/visual-tools/negative-angle-identities',
      linkText: 'negative angle identities explorer',
    }),
    zeros: demoUnitFrame({
      svg: unitCircleDiagrams.specials[180],
      caption: '&#952; = 180&#176;: the point is (&#8722;1, 0)',
      text: 'With the terminal side lying along the negative x-axis the vertical leg has no length at all, so sin&#8201;180&#176; = 0, as the hover box confirms; the same happens at 0&#176; and 360&#176;. Cosine vanishes instead where the terminal side is vertical, at 90&#176; and 270&#176;. Park the point on either axis and read the zero on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    asymptotes: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.tan,
      caption: 'y = tan x: a break at every odd multiple of &#960;/2',
      text: 'The curve is smooth inside each branch, but at &#960;/2, 3&#960;/2 and every odd multiple of &#960;/2 it runs off to infinity on one side and comes back from minus infinity on the other: a vertical asymptote wherever the cosine in the denominator is zero. Sine and cosine themselves have no such breaks because they are coordinates, never quotients. Trace a branch up to its asymptote on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    boundedness: demoUnitFrame({
      svg: renderCurveFeature(cfBoundedness),
      caption: 'Inside the strip, and never inside it',
      text: 'The shaded strip is every value from &#8722;1 to 1. Sine never leaves it; secant never enters it, touching its edge only at the points where cosine is &#177;1. That is why sin&#8201;<em>x</em> = 1.5 and sec&#8201;<em>x</em> = 0.5 are both impossible, for opposite reasons.',
    }),
    monotonicity: demoUnitFrame({
      svg: [renderCurveFeature({ ...cfMonoSin, style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' } }), renderCurveFeature({ ...cfMonoCos, style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' } }), renderCurveFeature({ ...cfMonoTan, style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' } })],
      caption: 'One interval each, chosen for a reason',
      text: 'Each highlighted stretch is where the function moves in one direction only and still takes every value it ever takes. Those are the exact intervals the inverse functions are built on &#8212; which is why the choice is not arbitrary.',
    }),
  };

  const parityTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Two kinds of symmetry',
    preface: 'Each of the six trigonometric functions is either even or odd. Which one follows from the unit circle.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Follow the coordinate',
    conclusion: 'Cosine is the $x$-coordinate, which a reflection across the $x$-axis leaves alone; sine is the $y$-coordinate, which it flips. See [even-odd identities](!/trigonometry/identities).',
    root: { name: 'Parity of the trig functions', sub: 'even or odd' },
    children: [
      { id: 'even', name: 'Even', symbol: '$f(-\\theta) = f(\\theta)$', items: [ { label: 'Symmetric about', text: 'the $y$-axis' }, { label: 'Functions', text: '$\\cos$, $\\sec$' } ] },
      { id: 'odd', name: 'Odd', symbol: '$f(-\\theta) = -f(\\theta)$', items: [ { label: 'Symmetric about', text: 'the origin' }, { label: 'Functions', text: '$\\sin$, $\\tan$, $\\csc$, $\\cot$' } ] },
    ],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-2-to-tangent-solutions', name: `Adding 2π to tangent solutions`, errorAt: 0,
        what: `A general solution of a tangent equation is written by adding multiples of $2\\pi$, the period of sine and cosine. Tangent repeats every $\\pi$, so half of the solutions are lost.`,
        wrong: [`$\\tan x = 1$ gives $x = \\frac{\\pi}{4}$, so the general solution is written as $x = \\frac{\\pi}{4} + 2n\\pi$. On $[0, 2\\pi)$ this gives only $\\frac{\\pi}{4}$.`],
        right: [`Tangent has period $\\pi$, so $x = \\frac{\\pi}{4} + n\\pi$. On $[0, 2\\pi)$ this gives $\\frac{\\pi}{4}$ and $\\frac{5\\pi}{4}$. Indeed $\\tan\\frac{5\\pi}{4} = \\frac{-\\sqrt{2}/2}{-\\sqrt{2}/2} = 1$.`],
        why: `$2\\pi$ is the first period met, for sine and cosine, and it gets attached to every trigonometric equation by habit.`,
        check: `Test the angle half a turn away. If $\\theta_0$ solves a tangent or cotangent equation, so does $\\theta_0 + \\pi$; since $\\tan\\left(\\frac{\\pi}{4} + \\pi\\right) = 1$, the solution $\\frac{5\\pi}{4}$ must appear in the answer.` },
      { id: 'pulling-the-minus-sign-out-of-cosine', name: `Pulling the minus sign out of cosine`, errorAt: 0,
        what: `The odd rule $\\sin(-\\theta) = -\\sin\\theta$ is applied to cosine as well, so a negative angle flips the sign of the cosine value.`,
        wrong: [`$\\cos\\left(-\\frac{\\pi}{3}\\right) = -\\cos\\frac{\\pi}{3} = -\\frac{1}{2}$.`],
        right: [`Cosine is even, so $\\cos\\left(-\\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2}$. On the unit circle, $-\\frac{\\pi}{3}$ is the reflection of $\\frac{\\pi}{3}$ across the $x$-axis, and the $x$-coordinate $\\frac{1}{2}$ does not change. Secant behaves the same way: $\\sec\\left(-\\frac{\\pi}{3}\\right) = \\sec\\frac{\\pi}{3} = 2$.`],
        why: `Four of the six functions are odd, so "the minus comes out" feels like the general rule, and the two even functions are the exceptions to remember.`,
        check: `Place the angle on the unit circle. The angle $-\\frac{\\pi}{3}$ ends in Quadrant IV, where cosine is positive, so a negative value cannot be right.` },
      { id: 'dropping-the-reciprocal-in-cosecant', name: `Dropping the reciprocal in cosecant`, errorAt: 0,
        what: `An equation in cosecant or secant is solved as if it were the matching sine or cosine equation, so the range test is applied to the wrong number.`,
        wrong: [`$\\csc x = 2$ is read as $\\sin x = 2$, and since $2 > 1$ the equation is declared to have no solution.`],
        right: [`$\\csc x = 2$ means $\\frac{1}{\\sin x} = 2$, so $\\sin x = \\frac{1}{2}$, giving $x = \\frac{\\pi}{6} + 2n\\pi$ and $x = \\frac{5\\pi}{6} + 2n\\pi$. Indeed $\\csc\\frac{\\pi}{6} = \\frac{1}{1/2} = 2$.`],
        why: `The range $[-1, 1]$ is learned for sine first, and the step to the reciprocal is skipped when the equation looks familiar.`,
        check: `The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$, and $2$ lies inside it, so the equation must have solutions. Cosecant can never take the values strictly between $-1$ and $1$, such as $0.3$.` },
      { id: 'using-a-instead-of-its-absolute-value', name: `Using A instead of its absolute value`, errorAt: 1,
        what: `The extrema of $y = A\\sin(Bx - C) + D$ are computed as $D + A$ and $D - A$. When $A$ is negative, this swaps the two, and the maximum comes out smaller than the minimum.`,
        wrong: [`For $y = -2\\sin x + 1$,`, `The maximum is given as $1 + (-2) = -1$ and the minimum as $1 - (-2) = 3$.`],
        right: [`For $y = -2\\sin x + 1$,`, `$|A| = 2$, so the maximum is $1 + 2 = 3$ and the minimum is $1 - 2 = -1$. The maximum is reached where $\\sin x = -1$, at $x = \\frac{3\\pi}{2} + 2n\\pi$: $y = -2(-1) + 1 = 3$.`],
        why: `In most examples $A$ is positive and the absolute value changes nothing, so it is dropped from memory.`,
        check: `The maximum can never be smaller than the minimum. Substituting a single point also exposes the error: at $x = \\frac{3\\pi}{2}$, $y = 3$, which already exceeds the claimed maximum $-1$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'period', name: 'Periodicity', sub: 'Adding one period to the angle leaves the value unchanged.', pairs: [
        [{ formula: '$\\sin(\\theta + 2\\pi) = \\sin\\theta$', text: 'A full turn brings the point on the unit circle back to its start; cosecant shares the period, as [periodicity](!#1) explains.' },
         { formula: '$\\cos(\\theta + 2\\pi) = \\cos\\theta$', text: 'The same full turn for cosine, and so also for secant; see [periodicity](!#1).' }],
        [{ formula: '$\\tan(\\theta + \\pi) = \\tan\\theta$', text: 'A half turn negates both coordinates but not their ratio, so tangent and cotangent repeat every $\\pi$, from [periodicity](!#1).' }, ''],
      ] },
      { id: 'symmetry', name: 'Even and odd symmetry', sub: 'What a negative angle does to the value.', pairs: [
        [{ formula: '$\\cos(-\\theta) = \\cos\\theta$', text: 'Cosine is even, and so is secant: reflecting the angle across the $x$-axis keeps the $x$-coordinate, as [even and odd symmetry](!#2) shows.' },
         { formula: '$\\sin(-\\theta) = -\\sin\\theta$', text: 'Sine is odd, and so is cosecant: the same reflection negates the $y$-coordinate; see [even and odd symmetry](!#2).' }],
        [{ formula: '$\\tan(-\\theta) = -\\tan\\theta$', text: 'Tangent, the ratio of an odd and an even quantity, is odd, and cotangent with it, from [even and odd symmetry](!#2).' }, ''],
      ] },
      { id: 'bounds', name: 'Boundedness', sub: 'The values each function can and cannot reach.', pairs: [
        [{ formula: '$-1 \\leq \\sin(\\theta) \\leq 1, \\quad -1 \\leq \\cos(\\theta) \\leq 1$', text: 'Sine and cosine are coordinates on a circle of radius $1$, so an equation like $\\sin x = 1.5$ has no solution; see [boundedness](!#3).' },
         { formula: '$|\\csc(\\theta)| \\geq 1, \\quad |\\sec(\\theta)| \\geq 1$', text: 'Their reciprocals can never lie strictly between $-1$ and $1$, as [boundedness](!#3) shows.' }],
      ] },
      { id: 'zeros', name: 'Zeros', sub: 'The angles where the function equals zero, for every integer $n$.', pairs: [
        [{ formula: '$\\sin(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi \\quad (n \\in \\mathbb{Z})$', text: 'Where the terminal side lies on the $x$-axis, as [zeros](!#4) explains.' },
         { formula: '$\\displaystyle \\cos(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi \\quad (n \\in \\mathbb{Z})$', text: 'Where the terminal side lies on the $y$-axis; see [zeros](!#4).' }],
        [{ formula: '$\\tan(\\theta) = 0 \\quad \\text{at} \\quad \\theta = n\\pi$', text: 'The same points as sine, from [zeros](!#4); cosecant and secant have no zeros at all.' },
         { formula: '$\\displaystyle \\cot(\\theta) = 0 \\quad \\text{at} \\quad \\theta = \\frac{\\pi}{2} + n\\pi$', text: 'The same points as cosine, as [zeros](!#4) notes.' }],
      ] },
      { id: 'extrema', name: 'Extrema', sub: 'Highest and lowest values of a transformed curve $y = A\\sin(Bx - C) + D$.', pairs: [
        [{ formula: '$\\text{maximum} = D + |A|, \\quad \\text{minimum} = D - |A|$', text: 'The midline $D$ plus or minus the amplitude $|A|$, never $A$ itself; [extrema](!#7) works an example.' }, ''],
      ] },
    ],
  };

   return {
      props:{
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    parityTree,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Trigonometric Properties | Learn Math Class",
        description: "Explore the key properties of trigonometric functions: periodicity, even/odd symmetry, boundedness, zeros, continuity, monotonicity, and extrema explained.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/properties",
         name: "Trigonometric Properties"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function PropertiesPage({ pageTheorems,  formulaSummaryData, pitfallData,parityTree, 
  seoData,
  sectionsContent,
  introContent,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Angles never run out, but the points they land on do.`,
        content: `An angle can be $30°$, $390°$, $750°$ — as large as you like. A table of sine values that tried to list every angle would never end. Yet $390°$ is one full turn plus $30°$, and it ends at exactly the same point on the [unit circle](!/trigonometry/unit-circle) as $30°$, so it has the same sine, $\\frac{1}{2}$.`,
        visual: ciSvg('beyond360'),
        caption: `An angle of $390°$, read as one full round plus $30°$: its terminal side and its point on the circle are those of $30°$. The same state is on the [unit circle visualizer](!/visual-tools/unit-circle).`,
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Working out sine at quarter turns shows the values coming round again.`,
        content: [
          `Take $\\theta = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}, \\ldots$ and read sine off the circle at each.`,
          ciTable('sinTable'),
          `The first four values, $0, 1, 0, -1$, come back in the same order one full turn later — and would again at $4\\pi$, $6\\pi$, and so on. Nothing new appears after one full turn.`,
          <div key={'unit-periodic'} dangerouslySetInnerHTML={{ __html: demoUnits.periodic }} />,
          `Periodicity is the property that turns a finite table of values into a function on the whole real line.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in that repetition was chosen; the circle forced it.`,
        content: [
          `This is a geometric fact: after a full rotation of $2\\pi$ radians around the [unit circle](!/trigonometry/unit-circle), the point $(\\cos\\theta, \\sin\\theta)$ returns to its starting position. The coordinates — and therefore the function values — are unchanged. Adding any integer multiple of $2\\pi$ has no effect: $\\sin(\\theta + 2n\\pi) = \\sin(\\theta)$ for all integers $n$.`,
          <Theorem key={'thm-sin-cos-period'} id="sin-cos-period" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@`,
          `@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@`,
          `Cosecant and secant inherit the periods of their reciprocals. Since $\\csc\\theta = \\frac{1}{\\sin\\theta}$ and sine has period $2\\pi$, cosecant also has period $2\\pi$. The same applies to secant via cosine.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A function $f$ is [periodic](!/trigonometry/definitions#periodic_function) if there exists a positive number $T$ such that $f(\\theta + T) = f(\\theta)$ for every $\\theta$ in the domain. The smallest such $T$ is the fundamental period.`,
        footer: `Sine, cosine, cosecant and secant have fundamental period $2\\pi$.`,
      },
      {
        id: 'kind',
        lead: `Periodicity is a property of a function; the period is a number attached to it.`,
        content: [
          `A function either is periodic or is not, and when it is, its fundamental period is one positive number. Tangent and cotangent have the shorter period $\\pi$:`,
          <Theorem key={'thm-tangent-period'} id="tangent-period" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@`,
          `Cotangent shares this period: $\\cot(\\theta + \\pi) = \\cot(\\theta)$.`,
          `The algebraic reason: $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but the ratio is unaffected. Geometrically, the point diametrically opposite $(\\cos\\theta, \\sin\\theta)$ on the unit circle has both coordinates negated, producing the same value of $\\frac{y}{x}$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The repeating generalizes; the number 2π, and taking the smallest shift, need care.`,
        content: [
          `What generalizes is the pattern $f(\\theta + T) = f(\\theta)$, for any function and any $T$. What was particular is the value: $2\\pi$ for sine, but $\\pi$ for tangent. And the period is the smallest shift that works — larger multiples work too, but they are not the period.`,
          ciTable('periodsTable'),
          `@academic[pitfall,aside:true,width:35%:Adding 2π to tangent solutions
Writing the solutions of $\\tan x = 1$ as $x = \\frac{\\pi}{4} + 2n\\pi$ misses $x = \\frac{5\\pi}{4}$, where $\\tan\\frac{5\\pi}{4} = 1$ too. Tangent repeats every $\\pi$, so $x = \\frac{\\pi}{4} + n\\pi$.
[Read more](!#pitfall-adding-2-to-tangent-solutions)]@`,
          `The practical consequence for [equations](!/trigonometry/equations): if $\\theta_0$ is a solution to a trigonometric equation, then $\\theta_0 + 2n\\pi$ (for sine, cosine, cosecant, secant) or $\\theta_0 + n\\pi$ (for tangent, cotangent) are also solutions. This generates the infinite families that characterize general solutions of trigonometric equations.`,
          `The practical consequence for [graphs](!/trigonometry/graphs): every trigonometric graph is fully determined by one period. The rest is repetition.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the other properties of the six functions: which are even and which odd, boundedness and range, zeros, vertical asymptotes, where each increases and decreases, and how these combine.`,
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
          <Theorem key={'thm-trig-even-odd'} id="trig-even-odd" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
                  <div key={'unit-evenOdd'} dangerouslySetInnerHTML={{ __html: demoUnits.evenOdd }} />,
          `The parity of the other four functions follows by taking reciprocals and quotients of these two.`,
          <DiagramFrame
            key={'obj2-diagram'}
            id="trig-parity-tree"
            title="Even and odd trigonometric functions"
            source="/trigonometry/properties"
          >
            <TopDownTree data={parityTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-sin-cos-bounded'} id="sin-cos-bounded" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
          <div key={'unit-boundedness'} dangerouslySetInnerHTML={{ __html: demoUnits.boundedness }} />,
          `Checking the range before solving rules out these impossible equations immediately.`,
          <DiagramFrame
            key={'taxonomy-trig-functions-boundedness'}
            id="trig-functions-boundedness"
            title="Boundedness"
            source="/trigonometry/properties"
            related={false}
          >
            <Taxonomy data={tx_trigBoundedness} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-sin-cos-zeros'} id="sin-cos-zeros" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
                  <div key={'unit-zeros'} dangerouslySetInnerHTML={{ __html: demoUnits.zeros }} />,
          `The zeros of the remaining four functions are then either these same angles or none at all.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-sin-cos-continuous'} id="sin-cos-continuous" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule4,
                  <div key={'unit-asymptotes'} dangerouslySetInnerHTML={{ __html: demoUnits.asymptotes }} />,
          `Continuity is therefore a property of the two coordinates, and discontinuity a property of dividing by them.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-monotonicity'} dangerouslySetInnerHTML={{ __html: demoUnits.monotonicity }} />,
          `Cotangent's principal interval $(0, \\pi)$ follows the same logic, between two consecutive asymptotes.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          `@academic[punchline:Every sinusoid swings exactly $|A|$ above and below its midline $y = D$, whatever its period or phase shift.]@`,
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
            id="trig-property-formula-summary"
            title="Trigonometric function properties"
            source="/trigonometry/properties"
            related={{ href: '/trigonometry/formulas', label: 'All trigonometry formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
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
            id="trig-property-pitfalls"
            title="Common pitfalls with the properties of the functions"
            source="/trigonometry/properties"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // NEW aggregation section: obj8
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-properties-identity-six-functions-period-matrix'}
            id="properties-identity-six-functions-period-matrix"
            title="Identity of the Six Functions: Period, Parity, Range"
            source="/trigonometry/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    // NEW capstone summary section: obj9
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-properties-critical-point-landscape-where-matrix'}
            id="properties-critical-point-landscape-where-matrix"
            title="Critical-Point Landscape: Where Each Function Vanishes, Explodes, and Turns Around"
            source="/trigonometry/properties"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Properties</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/properties" />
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