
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
//     'trigonometric graphs',
//     'sine graph',
//     'cosine graph',
//     'tangent graph',
//     'amplitude',
//     'period of trig functions',
//     'phase shift',
//     'vertical shift midline',
//     'general sinusoidal form',
//     'graphing trig functions',
//     'cosecant secant cotangent graphs',
//     'key-point method graphing',
//     'equation from graph sinusoidal',
//     'sinusoidal transformations'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What are the key features of the sine and cosine graphs?",
//       answer: "The sine and cosine graphs are smooth, continuous waves oscillating between -1 and 1 with a period of 2π. The sine graph starts at the origin and follows the pattern zero, maximum, zero, minimum, zero. The cosine graph starts at its maximum and follows maximum, zero, minimum, zero, maximum. They are the same wave shifted by π/2 units horizontally."
//     },
//     obj2: {
//       question: "What does each parameter in y = A sin(Bx - C) + D control?",
//       answer: "A controls the amplitude (vertical stretch and reflection). B controls the period, calculated as 2π/|B| for sine and cosine or π/|B| for tangent. C combined with B determines the phase shift equal to C/B. D controls the vertical shift, moving the midline from y = 0 to y = D."
//     },
//     obj3: {
//       question: "How do you find the equation of a sinusoidal function from its graph?",
//       answer: "First find the midline D by averaging the maximum and minimum values. Then find the amplitude |A| as half the difference between max and min. Next determine the period and compute B = 2π/period. Finally identify where a standard cycle begins to find the phase shift and compute C = B times the shift. Choose sine if the cycle starts at a midline crossing, cosine if at a peak."
//     },
//     obj4: {
//       question: "How does the tangent graph differ from sine and cosine?",
//       answer: "The tangent graph consists of repeating branches separated by vertical asymptotes rather than smooth bounded waves. It has period π instead of 2π, is unbounded with range (-∞, ∞), and has no amplitude. Vertical asymptotes occur where cosine equals zero. The function is strictly increasing within each branch."
//     },
//     obj5: {
//       question: "What is the key-point method for graphing trigonometric functions?",
//       answer: "The key-point method divides one period into four equal subintervals and identifies five key points. For sine the y-values follow: midline, max, midline, min, midline. For cosine: max, midline, min, midline, max. Compute the period, phase shift, amplitude, and midline from the equation, plot five equally spaced points, and connect with a smooth curve."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Trigonometric Graphs",
//       "description": "Learn to graph sine, cosine, tangent, and reciprocal trig functions. Master amplitude, period, phase shift, vertical shift, and the key-point method.",
//       "url": "https://www.learnmathclass.com/trigonometry/graphs",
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
//         "name": "Trigonometric Graphs"
//       },
//       "teaches": [
//         "Graph of the sine function with five key points",
//         "Graph of the cosine function and its phase relationship to sine",
//         "Graph of the tangent function with vertical asymptotes",
//         "Graphs of cosecant, secant, and cotangent as reciprocal curves",
//         "The general sinusoidal form y = A sin(Bx - C) + D",
//         "How amplitude, period, phase shift, and vertical shift transform graphs",
//         "Determining a sinusoidal equation from a graph",
//         "The key-point method for graphing by hand"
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
//           "name": "Trigonometric Graphs",
//           "item": "https://www.learnmathclass.com/trigonometry/graphs"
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

//   // obj4 — aggregation: five key points for sin, cos, tan in one standard cycle
//   // Placed at end of obj4 (after all six graph descriptions); focuses on the three primary
//   // graphs whose key points serve as the basis for the reciprocal-curve sketches.
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function</th>
//       <th style="${tableHeaders.aggregation}">Period</th>
//       <th style="${tableHeaders.aggregation}">Key points in one cycle</th>
//       <th style="${tableHeaders.aggregation}">Vertical asymptotes</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = sin x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 0), &nbsp;(π ⁄ 2, 1), &nbsp;(π, 0), &nbsp;(3π ⁄ 2, −1), &nbsp;(2π, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = cos x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 1), &nbsp;(π ⁄ 2, 0), &nbsp;(π, −1), &nbsp;(3π ⁄ 2, 0), &nbsp;(2π, 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">y = tan x</td>
//       <td style="padding: 12px 15px; color: #34495e;">π</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−π ⁄ 4, −1), &nbsp;(0, 0), &nbsp;(π ⁄ 4, 1) &nbsp;within (−π ⁄ 2, π ⁄ 2)</td>
//       <td style="padding: 12px 15px; color: #34495e;">x = π ⁄ 2 + nπ</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: parameter card synthesizing obj6 (A), obj7 (B), obj8 (C), obj9 (D)
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Parameter</th>
//       <th style="${tableHeaders.aggregation}">Controls</th>
//       <th style="${tableHeaders.aggregation}">Read from graph &nbsp;/ &nbsp;formula</th>
//       <th style="${tableHeaders.aggregation}">Effect on the graph</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">amplitude</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A| = (max − min) ⁄ 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical stretch by |A|; &nbsp;reflects across midline if A &lt; 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period = 2π ⁄ |B| &nbsp;(π ⁄ |B| for tan, cot); &nbsp;B = 2π ⁄ period</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal compression if |B| &gt; 1; &nbsp;stretch if |B| &lt; 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">C</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift = C ⁄ B &nbsp;(set Bx − C = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal shift to the right if C ⁄ B &gt; 0; &nbsp;to the left if &lt; 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">D</td>
//       <td style="padding: 12px 15px; color: #34495e;">midline &nbsp;/ &nbsp;vertical shift</td>
//       <td style="padding: 12px 15px; color: #34495e;">D = (max + min) ⁄ 2 &nbsp;= midline value</td>
//       <td style="padding: 12px 15px; color: #34495e;">moves the whole graph up by D; &nbsp;midline becomes y = D</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — aggregation: procedural steps for extracting an equation from a graph
//   const obj10Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
//       <th style="${tableHeaders.aggregation}">Find</th>
//       <th style="${tableHeaders.aggregation}">How</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">midline &nbsp;D</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D = (max + min) ⁄ 2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">amplitude &nbsp;|A| &nbsp;and sign of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A| = (max − min) ⁄ 2; &nbsp;sign from whether the cycle is upright or reflected</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period and &nbsp;B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">read the horizontal length of one cycle; &nbsp;B = 2π ⁄ period &nbsp;(or π ⁄ period for tan, cot)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift and &nbsp;C</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">locate where the standard cycle begins; &nbsp;C = B × phase shift</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; color: #34495e;">choose sine or cosine</td>
//       <td style="padding: 12px 15px; color: #34495e;">sine if the standard cycle starts at a midline crossing (rising); &nbsp;cosine if it starts at a peak</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — aggregation: key-point y-value patterns for sketching transformed graphs
//   const obj11Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function form</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Point 1 &nbsp;(start)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Point 2 &nbsp;(¼)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Point 3 &nbsp;(½)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Point 4 &nbsp;(¾)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Point 5 &nbsp;(end)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A sin( ⋯ ) + D &nbsp;(A &gt; 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A sin( ⋯ ) + D &nbsp;(A &lt; 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A cos( ⋯ ) + D &nbsp;(A &gt; 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A cos( ⋯ ) + D &nbsp;(A &lt; 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A tan( ⋯ ) + D &nbsp;(A &gt; 0)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">asymptote &nbsp;(→ −∞)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">D − |A|</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">midline &nbsp;(D)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">D + |A|</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">asymptote &nbsp;(→ +∞)</td>
//     </tr>
//   </tbody>
// </table>
// `

//     const sectionsContent={
//     obj0: {
//     title: `Key Terms`,
//     content: `
// ## Transformation Parameters
 
// - [Amplitude](!/trigonometry/definitions#amplitude) — maximum distance from midline to peak: $|A|$
// - [Period](!/trigonometry/definitions#period) — horizontal length of one cycle: $\\frac{2\\pi}{|B|}$
// - [Phase Shift](!/trigonometry/definitions#phase_shift) — horizontal displacement: $\\frac{C}{B}$
// - [Frequency](!/trigonometry/definitions#frequency) — cycles per unit interval: $\\frac{1}{T}$
 
// ## Functions Being Graphed
 
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
// - [Tangent](!/trigonometry/definitions#tangent) — ratio of sine to cosine
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function that repeats at regular intervals`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//      obj1: {
//     title: `Graph of the Sine Function`,
//     content: `The graph of $y = \\sin(x)$ is a smooth, continuous wave that oscillates between $-1$ and $1$. It is the visual signature of the sine function and one of the most recognizable curves in mathematics.

// The wave begins at the origin: $\\sin(0) = 0$. It rises to its maximum value of $1$ at $x = \\frac{\\pi}{2}$, returns to zero at $x = \\pi$, drops to its minimum of $-1$ at $x = \\frac{3\\pi}{2}$, and returns to zero at $x = 2\\pi$. This completes one full cycle. The pattern then repeats identically — to the right without end, and (by extending leftward) to the left without end.

// Five key points define one period of the sine curve:

// - $(0, 0)$ — starting zero
// - $\\left(\\frac{\\pi}{2}, 1\\right)$ — maximum
// - $(\\pi, 0)$ — middle zero
// - $\\left(\\frac{3\\pi}{2}, -1\\right)$ — minimum
// - $(2\\pi, 0)$ — ending zero

// These five points, evenly spaced at intervals of $\\frac{\\pi}{2}$, are the skeleton of the graph. Connecting them with a smooth curve (not straight lines — the curve has a specific rounded shape, concave down from $0$ to $\\pi$ and concave up from $\\pi$ to $2\\pi$) produces the sine wave.

// The graph confirms several [properties](!/trigonometry/properties) at a glance. The period is $2\\pi$ — the horizontal length of one complete cycle. The amplitude is $1$ — the vertical distance from the midline ($y = 0$) to either extreme. The function is odd: the graph is symmetric about the origin, meaning the portion for negative $x$ is a $180°$ rotation of the portion for positive $x$. The zeros occur at every integer multiple of $\\pi$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Graph of the Cosine Function`,
//     content: `The graph of $y = \\cos(x)$ is the same wave as sine, shifted $\\frac{\\pi}{2}$ units to the left. The shape, amplitude, and period are identical — only the starting position differs.

// The cosine wave begins at its maximum: $\\cos(0) = 1$. It drops to zero at $x = \\frac{\\pi}{2}$, reaches its minimum of $-1$ at $x = \\pi$, returns to zero at $x = \\frac{3\\pi}{2}$, and climbs back to $1$ at $x = 2\\pi$. One complete cycle spans $2\\pi$, the same period as sine.

// Five key points for one period:

// - $(0, 1)$ — maximum
// - $\\left(\\frac{\\pi}{2}, 0\\right)$ — descending zero
// - $(\\pi, -1)$ — minimum
// - $\\left(\\frac{3\\pi}{2}, 0\\right)$ — ascending zero
// - $(2\\pi, 1)$ — return to maximum

// The graph is symmetric about the $y$-axis — the hallmark of an even function. For any $x$, the graph at $-x$ has the same height as at $x$. This contrasts with sine's origin symmetry and is the visual expression of $\\cos(-x) = \\cos(x)$.

// The horizontal shift between sine and cosine is precisely $\\frac{\\pi}{2}$:

// $$\\cos(x) = \\sin\\left(x + \\frac{\\pi}{2}\\right)$$

// This means any statement about the sine graph can be translated into a statement about the cosine graph by shifting the reference point. The two functions are, in a sense, the same function observed from two different starting positions on the [unit circle](!/trigonometry/unit-circle) — one starting at the rightmost point (cosine) and the other starting at the top (sine, after a quarter turn).

// The zeros of cosine occur at odd multiples of $\\frac{\\pi}{2}$: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$ These are precisely the angles where the [tangent and secant functions](!/trigonometry/functions) are undefined.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Graph of the Tangent Function`,
//     content: `The graph of $y = \\tan(x)$ looks nothing like the smooth waves of sine and cosine. It consists of repeating branches, each confined between two vertical asymptotes, with the function increasing from $-\\infty$ to $+\\infty$ within each branch.

// Vertical asymptotes occur at $x = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the points where $\\cos(x) = 0$ and the ratio $\\frac{\\sin x}{\\cos x}$ is undefined. Between consecutive asymptotes, the function is continuous and strictly increasing.

// Within the principal period $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, the key points are:

// - As $x \\to -\\frac{\\pi}{2}^+$: $\\tan(x) \\to -\\infty$
// - $\\left(-\\frac{\\pi}{4}, -1\\right)$
// - $(0, 0)$ — the zero, midway between the asymptotes
// - $\\left(\\frac{\\pi}{4}, 1\\right)$
// - As $x \\to \\frac{\\pi}{2}^-$: $\\tan(x) \\to +\\infty$

// The period of tangent is $\\pi$, not $2\\pi$. Each branch is an exact copy of the previous one, shifted $\\pi$ units to the right. This shorter period reflects the algebraic identity $\\tan(x + \\pi) = \\tan(x)$, which in turn reflects the geometry of the [unit circle](!/trigonometry/unit-circle): after a half rotation, both the $x$- and $y$-coordinates reverse sign, and their ratio is preserved.

// The graph passes through the origin and is symmetric about it — tangent is an odd function. There is no amplitude in the usual sense, since tangent is unbounded. The concept of amplitude applies only to sine and cosine (and their transformations), not to functions whose range is $(-\\infty, \\infty)$.

// The tangent graph has an inflection point at each zero — the curve changes from concave up to concave down (or vice versa) as it passes through the midline. The steep rise near the asymptotes reflects the rapid growth of $\\frac{\\sin x}{\\cos x}$ as $\\cos x$ approaches zero.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Graphs of Cosecant, Secant, and Cotangent`,
//     content: `The reciprocal functions are graphed by inverting the corresponding primary function. This procedure transforms zeros into asymptotes, maxima into minima (and vice versa), and produces U-shaped branches where the original function was positive or negative.

// **Cosecant** ($y = \\csc x = \\frac{1}{\\sin x}$): Vertical asymptotes appear at every zero of sine — at $x = n\\pi$. Between consecutive asymptotes, the graph consists of U-shaped curves. Where $\\sin x > 0$ (between $0$ and $\\pi$, for instance), the curve opens upward with a minimum of $1$ at the point where $\\sin x = 1$. Where $\\sin x < 0$ (between $\\pi$ and $2\\pi$), the curve opens downward with a maximum of $-1$ at the point where $\\sin x = -1$. The graph never enters the horizontal strip $-1 < y < 1$. A practical approach to sketching: graph $y = \\sin x$ lightly first, then draw the reciprocal curves using the sine graph as a guide — peaks become valley floors, valleys become ceiling points, and zeros become asymptotes.

// **Secant** ($y = \\sec x = \\frac{1}{\\cos x}$): Vertical asymptotes at every zero of cosine — at $x = \\frac{\\pi}{2} + n\\pi$. The structure mirrors cosecant but is shifted horizontally by $\\frac{\\pi}{2}$, consistent with the shift between sine and cosine. Upward-opening U-curves appear where $\\cos x > 0$, with minimum value $1$. Downward-opening curves appear where $\\cos x < 0$, with maximum value $-1$. Sketch by graphing $y = \\cos x$ first, then inverting.

// **Cotangent** ($y = \\cot x = \\frac{\\cos x}{\\sin x}$): Vertical asymptotes at $x = n\\pi$ (where $\\sin x = 0$). Between consecutive asymptotes, the function is strictly decreasing — the opposite of tangent's increasing behavior. Within the period $(0, \\pi)$, the curve drops from $+\\infty$ through zero at $x = \\frac{\\pi}{2}$ to $-\\infty$. The period is $\\pi$, matching tangent. The graph is odd-symmetric about the origin.

// The key points for cotangent in one period $(0, \\pi)$:

// - As $x \\to 0^+$: $\\cot(x) \\to +\\infty$
// - $\\left(\\frac{\\pi}{4}, 1\\right)$
// - $\\left(\\frac{\\pi}{2}, 0\\right)$ — the zero
// - $\\left(\\frac{3\\pi}{4}, -1\\right)$
// - As $x \\to \\pi^-$: $\\cot(x) \\to -\\infty$`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The General Sinusoidal Form`,
//     content: `The graphs of sine and cosine can be transformed by four operations — vertical stretching, horizontal stretching, horizontal shifting, and vertical shifting — each controlled by a parameter in the general form:

// $$y = A\\sin(Bx - C) + D$$

// The same framework applies to cosine: $y = A\\cos(Bx - C) + D$. Understanding what each parameter does is essential for modeling periodic phenomena and for reading equations from graphs.

// The four parameters are not independent transformations applied in arbitrary order. They follow a specific structure: $B$ and $C$ act on the input (inside the function), while $A$ and $D$ act on the output (outside). The inner transformations affect the horizontal axis — period and phase shift. The outer transformations affect the vertical axis — amplitude and midline. This inside-outside distinction mirrors the general theory of function transformations.

// For tangent and cotangent, the form is the same — $y = A\\tan(Bx - C) + D$ — but amplitude has no geometric meaning since these functions are unbounded. The parameters $B$, $C$, and $D$ still control period, phase shift, and vertical shift in exactly the same way.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Amplitude`,
//     content: `The amplitude of a sinusoidal function is the maximum vertical distance from the midline to a peak (or valley). For $y = A\\sin(Bx - C) + D$, the amplitude is $|A|$.

// When $|A| > 1$, the wave is stretched vertically — it oscillates over a larger range. When $0 < |A| < 1$, the wave is compressed — it oscillates over a smaller range. The maximum value of the function is $D + |A|$ and the minimum is $D - |A|$.

// When $A$ is negative, the graph is reflected across the midline. The wave is inverted: what was a peak becomes a valley, and vice versa. For sine, this means the graph starts by going downward instead of upward. For cosine, it starts at a minimum instead of a maximum. The amplitude is still $|A|$ — amplitude measures distance, which is always non-negative.

// Examples:

// - $y = 3\\sin(x)$ has amplitude $3$ — the wave reaches $3$ and $-3$.
// - $y = 0.5\\cos(x)$ has amplitude $0.5$ — the wave reaches $0.5$ and $-0.5$.
// - $y = -2\\sin(x)$ has amplitude $2$ — the wave reaches $2$ and $-2$, but inverted.

// Amplitude is specific to bounded oscillating functions. It applies naturally to sine and cosine (and their reciprocals in a looser sense), but not to tangent or cotangent, which have no maximum or minimum and therefore no meaningful amplitude.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Period`,
//     content: `The period is the horizontal length of one complete cycle — the smallest positive value $T$ such that $f(x + T) = f(x)$ for all $x$. For the unmodified functions, the periods are $2\\pi$ (sine, cosine, cosecant, secant) and $\\pi$ (tangent, cotangent).

// For $y = A\\sin(Bx - C) + D$, the period is:

// $$T = \\frac{2\\pi}{|B|}$$

// For tangent and cotangent:

// $$T = \\frac{\\pi}{|B|}$$

// When $|B| > 1$, the period shrinks — more cycles fit into the same horizontal interval. The function oscillates faster. When $0 < |B| < 1$, the period grows — fewer cycles fit, and the oscillation is slower.

// Examples:

// - $y = \\sin(2x)$ has period $\\frac{2\\pi}{2} = \\pi$ — two full cycles in $[0, 2\\pi]$.
// - $y = \\cos\\left(\\frac{x}{3}\\right)$ has period $\\frac{2\\pi}{1/3} = 6\\pi$ — one cycle takes $6\\pi$ units.
// - $y = \\tan(4x)$ has period $\\frac{\\pi}{4}$ — four branches in $[0, \\pi]$.

// The period is arguably the most important parameter for applications. When modeling a real-world oscillation — a sound wave, an alternating current, a tidal cycle — the period (or its reciprocal, the frequency) is typically the first quantity determined from data. The coefficient $B$ is then computed from $B = \\frac{2\\pi}{T}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Phase Shift`,
//     content: `Phase shift is the horizontal displacement of the graph from its standard starting position. For $y = A\\sin(Bx - C) + D$, the phase shift is:

// $$\\text{phase shift} = \\frac{C}{B}$$

// A positive phase shift moves the graph to the right; a negative one moves it to the left. The shift is found by setting the argument of the function equal to zero: $Bx - C = 0$ gives $x = \\frac{C}{B}$, which is where the "standard" cycle begins.

// It is important to factor correctly. The expression $y = \\sin(2x - \\pi)$ has $B = 2$ and $C = \\pi$, so the phase shift is $\\frac{\\pi}{2}$ to the right — not $\\pi$. A common error is reading $C$ directly as the shift without dividing by $B$. The form $y = \\sin(2(x - \\frac{\\pi}{2}))$ makes the shift explicit by factoring $B$ out of the argument.

// Phase shift is particularly important in the relationship between sine and cosine. The identity $\\cos(x) = \\sin(x + \\frac{\\pi}{2})$ means the cosine graph is the sine graph shifted $\\frac{\\pi}{2}$ to the left. Conversely, $\\sin(x) = \\cos(x - \\frac{\\pi}{2})$ — sine is cosine shifted $\\frac{\\pi}{2}$ to the right. When writing the equation of a graph, the choice between sine and cosine often reduces to which starting point — zero crossing or maximum — aligns more naturally with the given graph, and the phase shift accounts for any remaining displacement.

// In applications, phase shift represents how far "ahead" or "behind" an oscillation is relative to a reference. Two sound waves with the same frequency but different phase shifts are offset in time. Two electrical signals with a phase difference of $\\pi$ are perfectly out of sync — when one peaks, the other is at its minimum.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Vertical Shift and Midline`,
//     content: `The vertical shift $D$ in $y = A\\sin(Bx - C) + D$ moves the entire graph up or down. The graph oscillates around the horizontal line $y = D$ instead of around the $x$-axis. This line is called the midline.

// For an unmodified sine or cosine, the midline is $y = 0$ — the function oscillates symmetrically about the $x$-axis. Adding $D > 0$ raises the midline; adding $D < 0$ lowers it. The maximum value of the function becomes $D + |A|$, and the minimum becomes $D - |A|$.

// Examples:

// - $y = \\sin(x) + 3$ oscillates between $2$ and $4$, centered on $y = 3$.
// - $y = 2\\cos(x) - 1$ oscillates between $-3$ and $1$, centered on $y = -1$.

// Reading the midline from a graph is straightforward: it is the horizontal line halfway between the maximum and minimum values. Algebraically:

// $$D = \\frac{\\text{max} + \\text{min}}{2}$$

// And the amplitude is:

// $$|A| = \\frac{\\text{max} - \\text{min}}{2}$$

// These two readings — midline and amplitude — are usually the first step in determining the equation of a sinusoidal graph. The period is read next (the horizontal distance for one full cycle), and the phase shift is determined last by identifying where a standard cycle begins relative to the $y$-axis.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Sinusoidal Graph Notation`,
//     lead: `Graphing changes the notation twice: the input letter swaps costume, and a four-letter parameter alphabet takes over the equation. The period gets a reserved capital of its own.`,
//     inherited: `$\\sin$ through $\\cot$ come from the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$ and radians from [angle measure](!/trigonometry/degrees-radians#notation), the exclusion families $n\\pi$, $\\frac{\\pi}{2} + n\\pi$ behind every asymptote from [function notation](!/trigonometry/functions#notation).`,
//     entries: [
//       {
//         id: 'theta-to-x',
//         tex: `$y = \\sin x$`,
//         read: `y equals sine x`,
//         means: `The letter costume changes at the graphing boundary: the angle $\\theta$ of the [unit circle](!/trigonometry/unit-circle#notation) becomes the generic input $x$ once sine is plotted as an ordinary function — same function, Cartesian dress, with $x$ in [bare-number radians](!/trigonometry/degrees-radians#notation) always.`,
//         cases: `$y =$ names the output for graphing; the spelling $f(x) = \\sin x$ appears when the machinery of [functions](!/functions/basics#5) — composition, transformation — is about to be used.`,
//         confusedWith: `A new meaning. The $x$ here is still an angle in radians — the same number that was $\\theta$ — not a coordinate on the unit circle; the relabeling changes bookkeeping, not meaning.`,
//       },
//       {
//         id: 'parameter-alphabet',
//         tex: `$y = A\\sin(Bx - C) + D$`,
//         read: `y equals A sine of B x minus C, plus D`,
//         means: `A reserved alphabet: capitals are the tunable knobs, lowercase $x, y$ the variables. Position encodes the job — $B$ and $C$ live inside the brackets and bend the horizontal axis, $A$ and $D$ stay outside and stretch the vertical one, as **The General Sinusoidal Form** above unpacks.`,
//         cases: `Textbooks split between $A\\sin(Bx - C) + D$ and the factored $A\\sin(B(x - C)) + D$ — in the first the shift is $C/B$, in the second $C$ itself; **Phase Shift** above works the trap in full.`,
//         confusedWith: `A unique fingerprint. One graph admits many spellings — $3\\sin(2x - \\frac{\\pi}{2}) + 1$ and $3\\cos(2x - \\pi) + 1$ coincide; matching graph to equation tests the four parameters, not the letters, as **Determining the Equation from a Graph** below closes.`,
//       },
//       {
//         id: 'period-t',
//         tex: `$T = \\frac{2\\pi}{|B|}$`,
//         read: `capital T — the period`,
//         means: `$T$ is the reserved letter for the period, defined by the repetition statement $f(x + T) = f(x)$ of **Period** above — the smallest positive shift that changes nothing.`,
//         cases: `Applications flip it: frequency $1/T$ counts cycles per unit, and physics writes the pair into $\\omega = 2\\pi/T$ — the angular frequency of the [engineering costume](!/complex-numbers/exponential-form#notation) $Ae^{i\\omega t}$.`,
//         confusedWith: `One formula for all six. Sine's family runs $T = \\frac{2\\pi}{|B|}$, but tangent and cotangent repeat twice as fast — $T = \\frac{\\pi}{|B|}$; the wrong numerator halves or doubles every cycle count.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//  obj10: {
//     title: `Determining the Equation from a Graph`,
//     content: `Writing the equation of a sinusoidal function from its graph requires extracting the four parameters $A$, $B$, $C$, $D$ and deciding whether to use sine or cosine as the base function.

// **Step 1 — Find the midline.** Identify the maximum and minimum values from the graph. The midline is their average: $D = \\frac{\\text{max} + \\text{min}}{2}$.

// **Step 2 — Find the amplitude.** The amplitude is the distance from the midline to either extreme: $|A| = \\frac{\\text{max} - \\text{min}}{2}$. Determine the sign of $A$: if the graph starts by rising from the midline (for sine) or starts at a maximum (for cosine), $A > 0$. If the behavior is inverted, $A < 0$.

// **Step 3 — Find the period and compute the frequency factor.** Identify the horizontal distance for one complete cycle. Then $B = \\frac{2\\pi}{\\text{period}}$ (for sine/cosine) or $B = \\frac{\\pi}{\\text{period}}$ (for tangent/cotangent).

// **Step 4 — Find the phase shift and compute the phase constant.** Determine where the "standard" cycle begins. For sine, this is a zero crossing where the function is rising. For cosine, this is a maximum. The $x$-coordinate of this starting point is the phase shift $\\frac{C}{B}$, so $C = B \\times \\text{phase shift}$.

// **Step 5 — Choose sine or cosine.** If the graph starts at a midline crossing, sine is more natural. If it starts at a peak or valley, cosine is more natural. Both choices produce correct equations — the phase shift adjusts accordingly.

// The result is not unique. The equation $y = 3\\sin(2x - \\frac{\\pi}{2}) + 1$ and $y = 3\\cos(2x - \\pi) + 1$ could describe the same graph with different phase shifts. Any correct equation that matches all four parameters — amplitude, period, phase, and midline — is valid.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Graphing by Hand: The Key-Point Method`,
//     content: `The key-point method divides one period into four equal subintervals, identifies the function value at each division point, and connects these five points with the appropriate curve shape.

// **For sine** ($y = \\sin(x)$ or transformed): the five key points within one period follow the pattern zero → maximum → zero → minimum → zero. Starting from the beginning of the cycle (accounting for phase shift), mark five equally spaced $x$-values covering one period. The $y$-values cycle through: midline, max, midline, min, midline.

// **For cosine**: the pattern is maximum → zero → minimum → zero → maximum. Same spacing, different starting value.

// **For tangent**: the pattern is asymptote → $-1$ (quarter point) → zero (midpoint) → $+1$ (three-quarter point) → asymptote. The curve is increasing throughout, passing through the midline at the center of the period.

// To graph a transformed function like $y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$:

// 1. Identify the parameters: $A = -2$, $B = \\frac{\\pi}{3}$, $C = \\frac{\\pi}{6}$, $D = 1$.
// 2. Compute period: $\\frac{2\\pi}{\\pi/3} = 6$. Phase shift: $\\frac{\\pi/6}{\\pi/3} = \\frac{1}{2}$. Midline: $y = 1$. Amplitude: $2$.
// 3. The cycle starts at $x = \\frac{1}{2}$ and ends at $x = \\frac{1}{2} + 6 = \\frac{13}{2}$.
// 4. Divide into four equal parts: $x = \\frac{1}{2}, 2, \\frac{7}{2}, 5, \\frac{13}{2}$.
// 5. Since $A < 0$ (inverted), the pattern becomes: midline → min → midline → max → midline, with $y$-values $1, -1, 1, 3, 1$.
// 6. Plot and connect with a smooth curve.

// This method produces an accurate sketch without a calculator or graphing software. It works for any sinusoidal function, regardless of how many transformations are applied, because the key-point structure is invariant — only the locations and heights of the five points change.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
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
//   title: `Visualizing Periodic Behavior`,
//   content: `The [unit circle](!/trigonometry/unit-circle) defines the trigonometric functions numerically — for each angle, it assigns coordinates. Graphing these functions against the angle reveals their behavior over the entire real line: where they rise and fall, where they cross zero, where they blow up toward infinity, and how they repeat. The sine and cosine graphs are smooth, bounded waves — the same wave, in fact, displaced by a quarter period. The tangent graph is a family of steep curves separated by vertical asymptotes. The reciprocal functions — cosecant, secant, cotangent — inherit their shapes from the functions they invert, with asymptotes replacing zeros and U-shaped branches replacing peaks and valleys.

// Beyond recognition, the central skill is transformation. The general sinusoidal form $y = A\\sin(Bx - C) + D$ encodes four modifications — amplitude, period, phase shift, and vertical shift — each controlled by a single parameter. Reading these parameters from a graph, or constructing a graph from a given equation, connects algebraic representation to geometric intuition. This connection runs through the entire subject: the [properties](!/trigonometry/properties) of the functions are visible on the graphs, the solutions to [equations](!/trigonometry/equations) correspond to intersections, and the solution intervals of [inequalities](!/trigonometry/inequalities) correspond to regions where one curve lies above or below another.`,
// };



//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj4Table,
//          obj9Table,
//          obj10Table,
//          obj11Table,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Trigonometric Graphs | Learn Math Class",
//         description: "Learn to graph sine, cosine, tangent, and reciprocal functions. Master amplitude, period, phase shift, vertical shift, and the key-point method for graphing.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/graphs",
//          name: "Trigonometric Graphs"
//       },

//        }
//     }
//    }

// export default function GraphsPage({seoData,sectionsContent , introContent, obj4Table, obj9Table, obj10Table, obj11Table, faqQuestions, schemas}) {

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

//     // obj4: prose + key-points reference table for sin/cos/tan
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

//     // obj9: prose + A/B/C/D parameter card (synthesizes obj6-obj9)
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

//     // obj10: prose + equation-from-graph procedure table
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

//     // obj11: prose + key-point y-value pattern table
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div
//             key={'obj11-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj11Table }}
//           />,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Graphs</h1>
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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import trigFunctionsGraphDiagrams from '@/app/components/trigonometry/trigFunctionsGraphDiagrams'
import renderCurveFeature from '@/app/utils/illustrations/trigonometry/curves/curveFeature'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to graph sine, cosine, tangent and the reciprocal functions. The page explains the general sinusoidal form with amplitude, period, phase shift and vertical shift, how to find the equation from a graph, and the key-point method for sketching by hand.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="33" x2="72" y2="33" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="10" x2="8" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 33.0 L8.8 31.6 L9.6 30.3 L10.4 29.0 L11.2 27.7 L12.0 26.4 L12.8 25.2 L13.6 24.0 L14.4 22.9 L15.2 21.8 L16.0 20.8 L16.8 19.9 L17.6 19.0 L18.4 18.3 L19.2 17.6 L20.0 17.1 L20.8 16.6 L21.6 16.2 L22.4 16.0 L23.2 15.8 L24.0 15.8 L24.8 15.8 L25.6 16.0 L26.4 16.2 L27.2 16.6 L28.0 17.1 L28.8 17.6 L29.6 18.3 L30.4 19.0 L31.2 19.9 L32.0 20.8 L32.8 21.8 L33.6 22.9 L34.4 24.0 L35.2 25.2 L36.0 26.4 L36.8 27.7 L37.6 29.0 L38.4 30.3 L39.2 31.6 L40.0 33.0 L40.8 34.4 L41.6 35.7 L42.4 37.0 L43.2 38.3 L44.0 39.6 L44.8 40.8 L45.6 42.0 L46.4 43.1 L47.2 44.2 L48.0 45.2 L48.8 46.1 L49.6 47.0 L50.4 47.7 L51.2 48.4 L52.0 48.9 L52.8 49.4 L53.6 49.8 L54.4 50.0 L55.2 50.2 L56.0 50.2 L56.8 50.2 L57.6 50.0 L58.4 49.8 L59.2 49.4 L60.0 48.9 L60.8 48.4 L61.6 47.7 L62.4 47.0 L63.2 46.1 L64.0 45.2 L64.8 44.2 L65.6 43.1 L66.4 42.0 L67.2 40.8 L68.0 39.6 L68.8 38.3 L69.6 37.0 L70.4 35.7 L71.2 34.4 L72.0 33.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.0 15.8 L8.8 15.8 L9.6 16.0 L10.4 16.2 L11.2 16.6 L12.0 17.1 L12.8 17.6 L13.6 18.3 L14.4 19.0 L15.2 19.9 L16.0 20.8 L16.8 21.8 L17.6 22.9 L18.4 24.0 L19.2 25.2 L20.0 26.4 L20.8 27.7 L21.6 29.0 L22.4 30.3 L23.2 31.6 L24.0 33.0 L24.8 34.4 L25.6 35.7 L26.4 37.0 L27.2 38.3 L28.0 39.6 L28.8 40.8 L29.6 42.0 L30.4 43.1 L31.2 44.2 L32.0 45.2 L32.8 46.1 L33.6 47.0 L34.4 47.7 L35.2 48.4 L36.0 48.9 L36.8 49.4 L37.6 49.8 L38.4 50.0 L39.2 50.2 L40.0 50.2 L40.8 50.2 L41.6 50.0 L42.4 49.8 L43.2 49.4 L44.0 48.9 L44.8 48.4 L45.6 47.7 L46.4 47.0 L47.2 46.1 L48.0 45.2 L48.8 44.2 L49.6 43.1 L50.4 42.0 L51.2 40.8 L52.0 39.6 L52.8 38.3 L53.6 37.0 L54.4 35.7 L55.2 34.4 L56.0 33.0 L56.8 31.6 L57.6 30.3 L58.4 29.0 L59.2 27.7 L60.0 26.4 L60.8 25.2 L61.6 24.0 L62.4 22.9 L63.2 21.8 L64.0 20.8 L64.8 19.9 L65.6 19.0 L66.4 18.3 L67.2 17.6 L68.0 17.1 L68.8 16.6 L69.6 16.2 L70.4 16.0 L71.2 15.8 L72.0 15.8" fill="none" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5,2"/><line x1="20" y1="33" x2="20" y2="15.750000000000004" stroke="#27500A" stroke-width="1.1" stroke-linecap="round"/><text x="23" y="17" font-family="Georgia,serif" font-size="7" fill="#27500A" text-anchor="start" font-style="italic">A</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">amplitude, period, shift</text></svg>`,
}

// ProcedureV2 (stages) 2026-11-19: replaces the table obj10Table (equation from a graph: step, find, how); what to find and how come from the table, run on a graph whose readings give the section's own equation y = 3 sin(2x - pi/2) + 1.
const equationFromGraphStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { exprNow: 'Found so far' },
  run: {
    label: 'A graph with maximum $4$, minimum $-2$, one cycle of length $\\pi$, rising through the midline at $x = \\frac{\\pi}{4}$',
    start: 'max $4$, min $-2$, cycle length $\\pi$',
  },
  groups: [
    { label: 'Vertical readings', sub: 'steps 1 and 2', kind: 'must', stages: [
      { n: 1, name: 'Midline', what: 'Find the midline $D$', cond: 'How: $D = \\frac{\\text{max} + \\text{min}}{2}$',
        example: '$D = \\dfrac{4 + (-2)}{2} = 1$', exampleNote: 'the average of the highest and lowest values' },
      { n: 2, name: 'Amplitude', what: 'Find the amplitude $|A|$ and the sign of $A$', cond: 'How: $|A| = \\frac{\\text{max} - \\text{min}}{2}$; sign from whether the cycle is upright or reflected',
        example: '$|A| = \\dfrac{4 - (-2)}{2} = 3$, so $A = 3$', exampleNote: 'the cycle is upright, so $A$ is positive' },
    ] },
    { label: 'Horizontal readings', sub: 'steps 3 and 4', kind: 'must', stages: [
      { n: 3, name: 'Period', what: 'Find the period and $B$', cond: 'How: read the horizontal length of one cycle; $B = \\frac{2\\pi}{\\text{period}}$ (or $\\frac{\\pi}{\\text{period}}$ for tan, cot)',
        example: '$B = \\dfrac{2\\pi}{\\pi} = 2$', exampleNote: 'one full cycle is $\\pi$ long' },
      { n: 4, name: 'Phase shift', what: 'Find the phase shift and $C$', cond: 'How: locate where the standard cycle begins; $C = B \\times$ phase shift',
        example: '$C = 2 \\cdot \\dfrac{\\pi}{4} = \\dfrac{\\pi}{2}$', exampleNote: 'the standard cycle begins at $x = \\frac{\\pi}{4}$' },
    ] },
    { label: 'The equation', sub: 'step 5', kind: 'out', stages: [
      { n: 5, name: 'Sine or cosine', what: 'Choose sine or cosine', cond: 'How: sine if the standard cycle starts at a midline crossing (rising); cosine if it starts at a peak',
        example: '$y = 3\\sin\\left(2x - \\dfrac{\\pi}{2}\\right) + 1$', exampleNote: 'the cycle starts at a rising midline crossing, so sine' },
    ] },
  ],
}
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

const sw_sinusoidParameters = {
  center: { name: '$y = A\\sin(Bx - C) + D$', sub: 'four operations, one parameter each' },
  axes: { cols: ['stretching', 'shifting'], rows: ['acts on output', 'acts on input'] },
  options: { bullets: false },
  quadrants: [
    { label: '$A$', title: 'Vertical stretching', items: [ 'Outside the function: affects the vertical axis.', 'Sets the amplitude.' ] },
    { label: '$D$', title: 'Vertical shifting', items: [ 'Outside the function: affects the vertical axis.', 'Sets the midline.' ] },
    { label: '$B$', title: 'Horizontal stretching', items: [ 'Inside the function: affects the horizontal axis.', 'Sets the period.' ] },
    { label: '$C$', title: 'Horizontal shifting', items: [ 'Inside the function: affects the horizontal axis.', 'Sets the phase shift.' ] }
  ],
  note: { label: 'Tangent and cotangent', text: 'The form is the same, but amplitude has no geometric meaning, since these functions are unbounded. $B$, $C$ and $D$ still control period, phase shift and vertical shift in exactly the same way.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Vertical Shift and Midline"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Parameter","features":[{"id":"c1","name":"Controls","type":"text"},{"id":"c2","name":"Read from graph / formula","type":"text"},{"id":"c3","name":"Effect on the graph","type":"text"}],"items":[{"id":"r1","name":"A","values":{"c1":"amplitude","c2":"|A| = (max − min) ⁄ 2","c3":"vertical stretch by |A|; reflects across midline if A < 0"}},{"id":"r2","name":"B","values":{"c1":"period","c2":"period = 2π ⁄ |B| (π ⁄ |B| for tan, cot); B = 2π ⁄ period","c3":"horizontal compression if |B| > 1; stretch if |B| < 1"}},{"id":"r3","name":"C","values":{"c1":"phase shift","c2":"phase shift = C ⁄ B (set Bx − C = 0)","c3":"horizontal shift to the right if C ⁄ B > 0; to the left if < 0"}},{"id":"r4","name":"D","values":{"c1":"midline / vertical shift","c2":"D = (max + min) ⁄ 2 = midline value","c3":"moves the whole graph up by D; midline becomes y = D"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Graphs of Cosecant, Secant, and Cotangent"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Period","type":"text"},{"id":"c2","name":"Key points in one cycle","type":"text"},{"id":"c3","name":"Vertical asymptotes","type":"text"}],"items":[{"id":"r1","name":"y = sin x","values":{"c1":"2π","c2":"(0, 0), (π ⁄ 2, 1), (π, 0), (3π ⁄ 2, −1), (2π, 0)","c3":"none"}},{"id":"r2","name":"y = cos x","values":{"c1":"2π","c2":"(0, 1), (π ⁄ 2, 0), (π, −1), (3π ⁄ 2, 0), (2π, 1)","c3":"none"}},{"id":"r3","name":"y = tan x","values":{"c1":"π","c2":"(−π ⁄ 4, −1), (0, 0), (π ⁄ 4, 1) within (−π ⁄ 2, π ⁄ 2)","c3":"x = π ⁄ 2 + nπ"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Graphing by Hand: The Key-Point Method"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function form","features":[{"id":"c1","name":"Point 1 (start)","type":"text"},{"id":"c2","name":"Point 2 (¼)","type":"text"},{"id":"c3","name":"Point 3 (½)","type":"text"},{"id":"c4","name":"Point 4 (¾)","type":"text"},{"id":"c5","name":"Point 5 (end)","type":"text"}],"items":[{"id":"r1","name":"A sin( ⋯ ) + D (A > 0)","values":{"c1":"midline","c2":"max","c3":"midline","c4":"min","c5":"midline"}},{"id":"r2","name":"A sin( ⋯ ) + D (A < 0)","values":{"c1":"midline","c2":"min","c3":"midline","c4":"max","c5":"midline"}},{"id":"r3","name":"A cos( ⋯ ) + D (A > 0)","values":{"c1":"max","c2":"midline","c3":"min","c4":"midline","c5":"max"}},{"id":"r4","name":"A cos( ⋯ ) + D (A < 0)","values":{"c1":"min","c2":"midline","c3":"max","c4":"midline","c5":"min"}},{"id":"r5","name":"A tan( ⋯ ) + D (A > 0)","values":{"c1":"asymptote (→ −∞)","c2":"D − |A|","c3":"midline (D)","c4":"D + |A|","c5":"asymptote (→ +∞)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Graph a tangent function", href: "/trigonometry/methods/graph-tangent", desc: "Find the period and the asymptotes, mark the zero and the two quarter points, draw each branch.", level: "composite", here: "#3" },
      { skill: "Graph a sine or cosine function", href: "/trigonometry/methods/graph-sine-cosine", desc: "Read amplitude, period, phase shift and midline from $y = A\\sin(B(x - C)) + D$, then plot five key points.", level: "composite", here: "#11" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Evaluate inverse trig functions", href: "/trigonometry/methods/inverse-trig-values", desc: "Find the one angle in the restricted range; compositions with a right triangle.", level: "composite" },
      { skill: "Find trig values with the unit circle", href: "/trigonometry/methods/unit-circle-values", desc: "Any standard angle: reduce it, find the quadrant and reference angle, attach the sign.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/trigonometry/graphs')

  const keyWords=[
    'trigonometric graphs',
    'sine graph',
    'cosine graph',
    'tangent graph',
    'amplitude',
    'period of trig functions',
    'phase shift',
    'vertical shift midline',
    'general sinusoidal form',
    'graphing trig functions',
    'cosecant secant cotangent graphs',
    'key-point method graphing',
    'equation from graph sinusoidal',
    'sinusoidal transformations'
  ]

// FAQ pass 2026-10-31: kept the parameter and no-amplitude questions
// (tangent period is left to trigonometry/properties, which asks it); obj1 now says period 2π divided by |B| (the page's formula). Cut
// "How do you find the equation of a sine wave from its graph?" (restates the
// h2 "Determining the Equation from a Graph"); keys renumbered. The x-angle
// question now points to "notation", where that text lives. Added: two
// equations for one graph (Read more under "Determining the Equation"),
// inflection points of the sine (a sentence in "Graph of the Sine Function"),
// noise-cancelling headphones (fact box under "Amplitude").
const faqQuestions = {
  obj1: {
    question: "What does each parameter in y = A sin(Bx − C) + D control?",
    answer: "A sets the amplitude, the distance from midline to peak. B controls how fast the wave repeats, with period 2π divided by |B|. C shifts the graph horizontally once divided by B, giving the phase shift. D raises or lowers the midline. Only A and D are read directly; B and C need dividing first.",
    sectionId: "5"
  },
  obj2: {
    question: "Why do cosecant and secant have no amplitude?",
    answer: "Amplitude measures distance from a midline to a peak, and these functions have neither. They are reciprocals of sine and cosine, so wherever those approach zero the reciprocal shoots off toward infinity. The result is a series of U-shaped branches separated by vertical asymptotes, unbounded above and below.",
    sectionId: "4"
  },
  obj3: {
    question: "Is the x in y = sin x an angle or a coordinate?",
    answer: "It is still an angle, measured in radians, and the same quantity previously written as θ. Renaming it x lets the input sit on a horizontal axis like any other function, but nothing about the meaning changes. The unit circle output becomes the height of the wave at that horizontal position.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can two different equations describe the same sine graph?",
    answer: "Yes, and that is normal. The equations $y = 3\\sin\\left(2x - \\frac{\\pi}{2}\\right) + 1$ and $y = 3\\cos(2x - \\pi) + 1$ both simplify to $1 - 3\\cos(2x)$, so they draw one and the same curve. Choosing cosine instead of sine, or moving the phase shift by a whole period, changes the letters but not the graph. An equation is correct when its amplitude, period, phase and midline all match the picture.",
    sectionId: "10"
  },
  obj5: {
    question: "Where are the inflection points of the sine graph?",
    answer: "At its zeros, $x = n\\pi$. The curve bends downward on $(0, \\pi)$, where $\\sin x$ is positive, and upward on $(\\pi, 2\\pi)$, where it is negative, so the bend changes exactly as the graph crosses the axis. The pattern repeats every $2\\pi$. Tangent behaves the same way: its concavity flips at each of its zeros. This is why the five key points must be joined by a rounded curve, not straight lines.",
    sectionId: "1"
  },
  obj6: {
    question: "How do noise-cancelling headphones use sine waves?",
    answer: "They play the outside sound back upside down. A microphone picks up the noise and the headphones add a copy with $A = -1$, so every peak meets an equal valley and $\\sin x + (-\\sin x) = 0$. Steady low hums cancel best: their period is long, so the small delay in the electronics shifts the copy by only a tiny part of a cycle.",
    sectionId: "6"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometric Graphs",
      "description": "Learn to graph sine, cosine, tangent, and reciprocal trig functions. Master amplitude, period, phase shift, vertical shift, and the key-point method.",
      "url": "https://www.learnmathclass.com/trigonometry/graphs",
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
        "name": "Trigonometric Graphs"
      },
      "teaches": [
        "Graph of the sine function with five key points",
        "Graph of the cosine function and its phase relationship to sine",
        "Graph of the tangent function with vertical asymptotes",
        "Graphs of cosecant, secant, and cotangent as reciprocal curves",
        "The general sinusoidal form y = A sin(Bx - C) + D",
        "How amplitude, period, phase shift, and vertical shift transform graphs",
        "Determining a sinusoidal equation from a graph",
        "The key-point method for graphing by hand"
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
          "name": "Trigonometric Graphs",
          "item": "https://www.learnmathclass.com/trigonometry/graphs"
        }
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

  // obj4 — aggregation: five key points for sin, cos, tan in one standard cycle
  // Placed at end of obj4 (after all six graph descriptions); focuses on the three primary
  // graphs whose key points serve as the basis for the reciprocal-curve sketches.
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation}">Period</th>
      <th style="${tableHeaders.aggregation}">Key points in one cycle</th>
      <th style="${tableHeaders.aggregation}">Vertical asymptotes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 0), &nbsp;(π ⁄ 2, 1), &nbsp;(π, 0), &nbsp;(3π ⁄ 2, −1), &nbsp;(2π, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 1), &nbsp;(π ⁄ 2, 0), &nbsp;(π, −1), &nbsp;(3π ⁄ 2, 0), &nbsp;(2π, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">y = tan x</td>
      <td style="padding: 12px 15px; color: #34495e;">π</td>
      <td style="padding: 12px 15px; color: #34495e;">(−π ⁄ 4, −1), &nbsp;(0, 0), &nbsp;(π ⁄ 4, 1) &nbsp;within (−π ⁄ 2, π ⁄ 2)</td>
      <td style="padding: 12px 15px; color: #34495e;">x = π ⁄ 2 + nπ</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: parameter card synthesizing obj6 (A), obj7 (B), obj8 (C), obj9 (D)
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Parameter</th>
      <th style="${tableHeaders.aggregation}">Controls</th>
      <th style="${tableHeaders.aggregation}">Read from graph &nbsp;/ &nbsp;formula</th>
      <th style="${tableHeaders.aggregation}">Effect on the graph</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">amplitude</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A| = (max − min) ⁄ 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical stretch by |A|; &nbsp;reflects across midline if A &lt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period = 2π ⁄ |B| &nbsp;(π ⁄ |B| for tan, cot); &nbsp;B = 2π ⁄ period</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal compression if |B| &gt; 1; &nbsp;stretch if |B| &lt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift = C ⁄ B &nbsp;(set Bx − C = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal shift to the right if C ⁄ B &gt; 0; &nbsp;to the left if &lt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">D</td>
      <td style="padding: 12px 15px; color: #34495e;">midline &nbsp;/ &nbsp;vertical shift</td>
      <td style="padding: 12px 15px; color: #34495e;">D = (max + min) ⁄ 2 &nbsp;= midline value</td>
      <td style="padding: 12px 15px; color: #34495e;">moves the whole graph up by D; &nbsp;midline becomes y = D</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — aggregation: procedural steps for extracting an equation from a graph
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Find</th>
      <th style="${tableHeaders.aggregation}">How</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">midline &nbsp;D</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D = (max + min) ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">amplitude &nbsp;|A| &nbsp;and sign of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A| = (max − min) ⁄ 2; &nbsp;sign from whether the cycle is upright or reflected</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">period and &nbsp;B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">read the horizontal length of one cycle; &nbsp;B = 2π ⁄ period &nbsp;(or π ⁄ period for tan, cot)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">phase shift and &nbsp;C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">locate where the standard cycle begins; &nbsp;C = B × phase shift</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">choose sine or cosine</td>
      <td style="padding: 12px 15px; color: #34495e;">sine if the standard cycle starts at a midline crossing (rising); &nbsp;cosine if it starts at a peak</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — aggregation: key-point y-value patterns for sketching transformed graphs
  const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function form</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Point 1 &nbsp;(start)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Point 2 &nbsp;(¼)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Point 3 &nbsp;(½)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Point 4 &nbsp;(¾)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Point 5 &nbsp;(end)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A sin( ⋯ ) + D &nbsp;(A &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A sin( ⋯ ) + D &nbsp;(A &lt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A cos( ⋯ ) + D &nbsp;(A &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A cos( ⋯ ) + D &nbsp;(A &lt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">max</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">midline</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">min</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A tan( ⋯ ) + D &nbsp;(A &gt; 0)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">asymptote &nbsp;(→ −∞)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">D − |A|</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">midline &nbsp;(D)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">D + |A|</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">asymptote &nbsp;(→ +∞)</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "Graph of the Sine Function") —
    // template A, definition last. Running instance: sin x, sin(x + 2π) and
    // sin(x + 4π) at the four quarter points. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its six passages, list, fact aside, the
    // sinGraph demo frame, the sine profile diagram and their lines are
    // carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciRepeatTable = ciTableOpen(['x', 'sin x', 'sin(x + 2π)', 'sin(x + 4π)']) +
      ciRow(['0', '0', '0', '0']) +
      ciRow(['π/2', '1', '1', '1'], { shade: true }) +
      ciRow(['π', '0', '0', '0']) +
      ciRow(['3π/2', '−1', '−1', '−1'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={
    obj0: {
    title: `Key Terms`,
    content: `
## Transformation Parameters
 
- [Amplitude](!/trigonometry/definitions#amplitude) — maximum distance from midline to peak: $|A|$
- [Period](!/trigonometry/definitions#period) — horizontal length of one cycle: $\\frac{2\\pi}{|B|}$
- [Phase Shift](!/trigonometry/definitions#phase_shift) — horizontal displacement: $\\frac{C}{B}$
- [Frequency](!/trigonometry/definitions#frequency) — cycles per unit interval: $\\frac{1}{T}$
 
## Functions Being Graphed
 
- [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
- [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
- [Tangent](!/trigonometry/definitions#tangent) — ratio of sine to cosine
- [Periodic Function](!/trigonometry/definitions#periodic_function) — a function that repeats at regular intervals`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

     obj1: {
    title: `Graph of the Sine Function`,
    content: `The graph of $y = \\sin(x)$ is a smooth, continuous wave that oscillates between $-1$ and $1$. It is the visual signature of the sine function and one of the most recognizable curves in mathematics.

The wave begins at the origin: $\\sin(0) = 0$. It rises to its maximum value of $1$ at $x = \\frac{\\pi}{2}$, returns to zero at $x = \\pi$, drops to its minimum of $-1$ at $x = \\frac{3\\pi}{2}$, and returns to zero at $x = 2\\pi$. This completes one full cycle. The pattern then repeats identically — to the right without end, and (by extending leftward) to the left without end.

Five key points define one period of the sine curve:

- $(0, 0)$ — starting zero
- $\\left(\\frac{\\pi}{2}, 1\\right)$ — maximum
- $(\\pi, 0)$ — middle zero
- $\\left(\\frac{3\\pi}{2}, -1\\right)$ — minimum
- $(2\\pi, 0)$ — ending zero


These five points, evenly spaced at intervals of $\\frac{\\pi}{2}$, are the skeleton of the graph. Connecting them with a smooth curve (not straight lines — the curve has a specific rounded shape, concave down from $0$ to $\\pi$ and concave up from $\\pi$ to $2\\pi$) produces the sine wave.

The graph confirms several [properties](!/trigonometry/properties) at a glance. The period is $2\\pi$ — the horizontal length of one complete cycle. The amplitude is $1$ — the vertical distance from the midline ($y = 0$) to either extreme. The function is odd: the graph is symmetric about the origin, meaning the portion for negative $x$ is a $180°$ rotation of the portion for positive $x$. The zeros occur at every integer multiple of $\\pi$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Graph of the Cosine Function`,
    content: `The graph of $y = \\cos(x)$ is the same wave as sine, shifted $\\frac{\\pi}{2}$ units to the left. The shape, amplitude, and period are identical — only the starting position differs.

The cosine wave begins at its maximum: $\\cos(0) = 1$. It drops to zero at $x = \\frac{\\pi}{2}$, reaches its minimum of $-1$ at $x = \\pi$, returns to zero at $x = \\frac{3\\pi}{2}$, and climbs back to $1$ at $x = 2\\pi$. One complete cycle spans $2\\pi$, the same period as sine.

Five key points for one period:

- $(0, 1)$ — maximum
- $\\left(\\frac{\\pi}{2}, 0\\right)$ — descending zero
- $(\\pi, -1)$ — minimum
- $\\left(\\frac{3\\pi}{2}, 0\\right)$ — ascending zero
- $(2\\pi, 1)$ — return to maximum

The graph is symmetric about the $y$-axis — the hallmark of an even function. For any $x$, the graph at $-x$ has the same height as at $x$. This contrasts with sine's origin symmetry and is the visual expression of $\\cos(-x) = \\cos(x)$.

The horizontal shift between sine and cosine is precisely $\\frac{\\pi}{2}$:`,
  contentAfterRule2: `
This means any statement about the sine graph can be translated into a statement about the cosine graph by shifting the reference point. The two functions are, in a sense, the same function observed from two different starting positions on the [unit circle](!/trigonometry/unit-circle) — one starting at the rightmost point (cosine) and the other starting at the top (sine, after a quarter turn). Drag the point on the [interactive unit circle](!/visual-tools/unit-circle) and watch the two coordinates change together. Every figure from the trigonometry pages is collected in the [trigonometry diagrams gallery](!/trigonometry/visual-tools/diagrams).

The zeros of cosine occur at odd multiples of $\\frac{\\pi}{2}$: $\\ldots, -\\frac{3\\pi}{2}, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$ These are precisely the angles where the [tangent and secant functions](!/trigonometry/functions) are undefined.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Graph of the Tangent Function`,
    content: `The graph of $y = \\tan(x)$ looks nothing like the smooth waves of sine and cosine. It consists of repeating branches, each confined between two vertical asymptotes, with the function increasing from $-\\infty$ to $+\\infty$ within each branch.

Vertical asymptotes occur at $x = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the points where $\\cos(x) = 0$ and the ratio $\\frac{\\sin x}{\\cos x}$ is undefined. Between consecutive asymptotes, the function is continuous and strictly increasing.

Within the principal period $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, the key points are:

- As $x \\to -\\frac{\\pi}{2}^+$: $\\tan(x) \\to -\\infty$
- $\\left(-\\frac{\\pi}{4}, -1\\right)$
- $(0, 0)$ — the zero, midway between the asymptotes
- $\\left(\\frac{\\pi}{4}, 1\\right)$
- As $x \\to \\frac{\\pi}{2}^-$: $\\tan(x) \\to +\\infty$

`,
  contentAfterRule1: `

Each branch is an exact copy of the previous one, shifted $\\pi$ units to the right. This shorter period reflects the algebraic identity $\\tan(x + \\pi) = \\tan(x)$, which in turn reflects the geometry of the [unit circle](!/trigonometry/unit-circle): after a half rotation, both the $x$- and $y$-coordinates reverse sign, and their ratio is preserved.

The graph passes through the origin and is symmetric about it — tangent is an odd function. There is no amplitude in the usual sense, since tangent is unbounded. The concept of amplitude applies only to sine and cosine (and their transformations), not to functions whose range is $(-\\infty, \\infty)$.

The tangent graph has an inflection point at each zero — the curve changes from concave up to concave down (or vice versa) as it passes through the midline. The steep rise near the asymptotes reflects the rapid growth of $\\frac{\\sin x}{\\cos x}$ as $\\cos x$ approaches zero.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Graphs of Cosecant, Secant, and Cotangent`,
    content: `The reciprocal functions are graphed by inverting the corresponding primary function. This procedure transforms zeros into asymptotes, maxima into minima (and vice versa), and produces U-shaped branches where the original function was positive or negative.

**Cosecant** ($y = \\csc x = \\frac{1}{\\sin x}$): Vertical asymptotes appear at every zero of sine — at $x = n\\pi$. Between consecutive asymptotes, the graph consists of U-shaped curves. Where $\\sin x > 0$ (between $0$ and $\\pi$, for instance), the curve opens upward with a minimum of $1$ at the point where $\\sin x = 1$. Where $\\sin x < 0$ (between $\\pi$ and $2\\pi$), the curve opens downward with a maximum of $-1$ at the point where $\\sin x = -1$. The graph never enters the horizontal strip $-1 < y < 1$. A practical approach to sketching: graph $y = \\sin x$ lightly first, then draw the reciprocal curves using the sine graph as a guide — peaks become valley floors, valleys become ceiling points, and zeros become asymptotes.

**Secant** ($y = \\sec x = \\frac{1}{\\cos x}$): Vertical asymptotes at every zero of cosine — at $x = \\frac{\\pi}{2} + n\\pi$. The structure mirrors cosecant but is shifted horizontally by $\\frac{\\pi}{2}$, consistent with the shift between sine and cosine. Upward-opening U-curves appear where $\\cos x > 0$, with minimum value $1$. Downward-opening curves appear where $\\cos x < 0$, with maximum value $-1$. Sketch by graphing $y = \\cos x$ first, then inverting.

**Cotangent** ($y = \\cot x = \\frac{\\cos x}{\\sin x}$): Vertical asymptotes at $x = n\\pi$ (where $\\sin x = 0$). Between consecutive asymptotes, the function is strictly decreasing — the opposite of tangent's increasing behavior. Within the period $(0, \\pi)$, the curve drops from $+\\infty$ through zero at $x = \\frac{\\pi}{2}$ to $-\\infty$. The period is $\\pi$, matching tangent. The graph is odd-symmetric about the origin.

The key points for cotangent in one period $(0, \\pi)$:

- As $x \\to 0^+$: $\\cot(x) \\to +\\infty$
- $\\left(\\frac{\\pi}{4}, 1\\right)$
- $\\left(\\frac{\\pi}{2}, 0\\right)$ — the zero
- $\\left(\\frac{3\\pi}{4}, -1\\right)$
- As $x \\to \\pi^-$: $\\cot(x) \\to -\\infty$`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The General Sinusoidal Form`,
    content: `The graphs of sine and cosine can be transformed by four operations — vertical stretching, horizontal stretching, horizontal shifting, and vertical shifting — each controlled by a parameter in the general form:

@academic[formula_callout:The General Sinusoidal Form
$$y = A\\sin(Bx - C) + D$$]@

The same framework applies to cosine: $y = A\\cos(Bx - C) + D$. Understanding what each parameter does is essential for modeling periodic phenomena and for reading equations from graphs.

The four parameters are not independent transformations applied in arbitrary order. They follow a specific structure: $B$ and $C$ act on the input (inside the function), while $A$ and $D$ act on the output (outside). The inner transformations affect the horizontal axis — period and phase shift. The outer transformations affect the vertical axis — amplitude and midline. This inside-outside distinction mirrors the general theory of function transformations.

For tangent and cotangent, the form is the same — $y = A\\tan(Bx - C) + D$ — but amplitude has no geometric meaning since these functions are unbounded. The parameters $B$, $C$, and $D$ still control period, phase shift, and vertical shift in exactly the same way.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Amplitude`,
    content: `The amplitude of a sinusoidal function is the maximum vertical distance from the midline to a peak (or valley).

`,
  contentAfterRule3: `

When $|A| > 1$, the wave is stretched vertically — it oscillates over a larger range. When $0 < |A| < 1$, the wave is compressed — it oscillates over a smaller range. The maximum value of the function is $D + |A|$ and the minimum is $D - |A|$.


When $A$ is negative, the graph is reflected across the midline. The wave is inverted: what was a peak becomes a valley, and vice versa. For sine, this means the graph starts by going downward instead of upward. For cosine, it starts at a minimum instead of a maximum. The amplitude is still $|A|$ — amplitude measures distance, which is always non-negative.

Examples:

- $y = 3\\sin(x)$ has amplitude $3$ — the wave reaches $3$ and $-3$.
- $y = 0.5\\cos(x)$ has amplitude $0.5$ — the wave reaches $0.5$ and $-0.5$.
- $y = -2\\sin(x)$ has amplitude $2$ — the wave reaches $2$ and $-2$, but inverted.

Amplitude is specific to bounded oscillating functions. It applies naturally to sine and cosine (and their reciprocals in a looser sense), but not to tangent or cotangent, which have no maximum or minimum and therefore no meaningful amplitude.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Period`,
    content: `The period is the horizontal length of one complete cycle — the smallest positive value $T$ such that $f(x + T) = f(x)$ for all $x$. For the unmodified functions, the periods are $2\\pi$ (sine, cosine, cosecant, secant) and $\\pi$ (tangent, cotangent).

For $y = A\\sin(Bx - C) + D$, the period is:`,
  contentAfterRule4: `
For tangent and cotangent:

@academic[formula_callout:Period
$$T = \\frac{\\pi}{|B|}$$]@

When $|B| > 1$, the period shrinks — more cycles fit into the same horizontal interval. The function oscillates faster. When $0 < |B| < 1$, the period grows — fewer cycles fit, and the oscillation is slower.

Examples:

- $y = \\sin(2x)$ has period $\\frac{2\\pi}{2} = \\pi$ — two full cycles in $[0, 2\\pi]$.
- $y = \\cos\\left(\\frac{x}{3}\\right)$ has period $\\frac{2\\pi}{1/3} = 6\\pi$ — one cycle takes $6\\pi$ units.
- $y = \\tan(4x)$ has period $\\frac{\\pi}{4}$ — four branches in $[0, \\pi]$.

@academic[pitfall,aside:true,width:35%:Multiplying the period by B
Treating $B$ as a stretch factor gives $y = \\sin(3x)$ a period of $3 \\cdot 2\\pi = 6\\pi$. A larger $B$ makes the cycle shorter: $T = \\frac{2\\pi}{3}$.
[Read more](!#pitfall-multiplying-the-period-by-b)]@

The period is arguably the most important parameter for applications. When modeling a real-world oscillation — a sound wave, an alternating current, a tidal cycle — the period (or its reciprocal, the frequency) is typically the first quantity determined from data. The coefficient $B$ is then computed from $B = \\frac{2\\pi}{T}$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Phase Shift`,
    content: `Phase shift is the horizontal displacement of the graph from its standard starting position. For $y = A\\sin(Bx - C) + D$, the phase shift is:`,
  contentAfterRule5: `
A positive phase shift moves the graph to the right; a negative one moves it to the left. The shift is found by setting the argument of the function equal to zero: $Bx - C = 0$ gives $x = \\frac{C}{B}$, which is where the "standard" cycle begins.

It is important to factor correctly. The expression $y = \\sin(2x - \\pi)$ has $B = 2$ and $C = \\pi$, so the phase shift is $\\frac{\\pi}{2}$ to the right — not $\\pi$. A common error is reading $C$ directly as the shift without dividing by $B$. The form $y = \\sin(2(x - \\frac{\\pi}{2}))$ makes the shift explicit by factoring $B$ out of the argument.

@academic[pitfall,aside:true,width:35%:Shifting the wrong way
Reading the plus sign in $y = \\sin\\left(x + \\frac{\\pi}{3}\\right)$ as a move to the right starts the cycle at $x = \\frac{\\pi}{3}$. Setting $x + \\frac{\\pi}{3} = 0$ gives $x = -\\frac{\\pi}{3}$: the graph moves $\\frac{\\pi}{3}$ to the left.
[Read more](!#pitfall-shifting-the-wrong-way)]@

Phase shift is particularly important in the relationship between sine and cosine. The identity $\\cos(x) = \\sin(x + \\frac{\\pi}{2})$ means the cosine graph is the sine graph shifted $\\frac{\\pi}{2}$ to the left. Conversely, $\\sin(x) = \\cos(x - \\frac{\\pi}{2})$ — sine is cosine shifted $\\frac{\\pi}{2}$ to the right. When writing the equation of a graph, the choice between sine and cosine often reduces to which starting point — zero crossing or maximum — aligns more naturally with the given graph, and the phase shift accounts for any remaining displacement.

In applications, phase shift represents how far "ahead" or "behind" an oscillation is relative to a reference. Two sound waves with the same frequency but different phase shifts are offset in time. Two electrical signals with a phase difference of $\\pi$ are perfectly out of sync — when one peaks, the other is at its minimum.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Vertical Shift and Midline`,
    content: `The vertical shift $D$ in $y = A\\sin(Bx - C) + D$ moves the entire graph up or down. The graph oscillates around the horizontal line $y = D$ instead of around the $x$-axis. This line is called the midline.

For an unmodified sine or cosine, the midline is $y = 0$ — the function oscillates symmetrically about the $x$-axis. Adding $D > 0$ raises the midline; adding $D < 0$ lowers it. The maximum value of the function becomes $D + |A|$, and the minimum becomes $D - |A|$.

Examples:

- $y = \\sin(x) + 3$ oscillates between $2$ and $4$, centered on $y = 3$.
- $y = 2\\cos(x) - 1$ oscillates between $-3$ and $1$, centered on $y = -1$.

Reading the midline from a graph is straightforward: it is the horizontal line halfway between the maximum and minimum values. Algebraically:`,
  contentAfterRule6: `
And the amplitude is:

@academic[formula_callout:Vertical Shift and Midline
$$|A| = \\frac{\\text{max} - \\text{min}}{2}$$]@

@academic[pitfall,aside:true,width:35%:Measuring the amplitude from the x-axis
For $y = \\sin(x) + 3$, the peak height $4$ is taken as the amplitude. Amplitude is measured from the midline $y = 3$: $|A| = \\frac{4 - 2}{2} = 1$.
[Read more](!#pitfall-measuring-the-amplitude-from-the-x-axis)]@

These two readings — midline and amplitude — are usually the first step in determining the equation of a sinusoidal graph. The period is read next (the horizontal distance for one full cycle), and the phase shift is determined last by identifying where a standard cycle begins relative to the $y$-axis.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Sinusoidal Graph Notation`,
    lead: `Graphing changes the notation twice: the input letter swaps costume, and a four-letter parameter alphabet takes over the equation. The period gets a reserved capital of its own.`,
    inherited: `$\\sin$ through $\\cot$ come from the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$ and radians from [angle measure](!/trigonometry/degrees-radians#notation), the exclusion families $n\\pi$, $\\frac{\\pi}{2} + n\\pi$ behind every asymptote from [function notation](!/trigonometry/functions#notation).`,
    entries: [
      {
        id: 'theta-to-x',
        tex: `$y = \\sin x$`,
        read: `y equals sine x`,
        means: `The letter costume changes at the graphing boundary: the angle $\\theta$ of the [unit circle](!/trigonometry/unit-circle#notation) becomes the generic input $x$ once sine is plotted as an ordinary function — same function, Cartesian dress, with $x$ in [bare-number radians](!/trigonometry/degrees-radians#notation) always.`,
        cases: `$y =$ names the output for graphing; the spelling $f(x) = \\sin x$ appears when the machinery of [functions](!/functions/basics#5) — composition, transformation — is about to be used.`,
        confusedWith: `A new meaning. The $x$ here is still an angle in radians — the same number that was $\\theta$ — not a coordinate on the unit circle; the relabeling changes bookkeeping, not meaning.`,
      },
      {
        id: 'parameter-alphabet',
        tex: `$y = A\\sin(Bx - C) + D$`,
        read: `y equals A sine of B x minus C, plus D`,
        means: `A reserved alphabet: capitals are the tunable knobs, lowercase $x, y$ the variables. Position encodes the job — $B$ and $C$ live inside the brackets and bend the horizontal axis, $A$ and $D$ stay outside and stretch the vertical one, as **The General Sinusoidal Form** above unpacks.`,
        cases: `Textbooks split between $A\\sin(Bx - C) + D$ and the factored $A\\sin(B(x - C)) + D$ — in the first the shift is $C/B$, in the second $C$ itself; **Phase Shift** above works the trap in full.`,
        confusedWith: `A unique fingerprint. One graph admits many spellings — $3\\sin(2x - \\frac{\\pi}{2}) + 1$ and $3\\cos(2x - \\pi) + 1$ coincide; matching graph to equation tests the four parameters, not the letters, as **Determining the Equation from a Graph** below closes.`,
      },
      {
        id: 'period-t',
        tex: `$T = \\frac{2\\pi}{|B|}$`,
        read: `capital T — the period`,
        means: `$T$ is the reserved letter for the period, defined by the repetition statement $f(x + T) = f(x)$ of **Period** above — the smallest positive shift that changes nothing.`,
        cases: `Applications flip it: frequency $1/T$ counts cycles per unit, and physics writes the pair into $\\omega = 2\\pi/T$ — the angular frequency of the [engineering costume](!/complex-numbers/exponential-form#notation) $Ae^{i\\omega t}$.`,
        confusedWith: `One formula for all six. Sine's family runs $T = \\frac{2\\pi}{|B|}$, but tangent and cotangent repeat twice as fast — $T = \\frac{\\pi}{|B|}$; the wrong numerator halves or doubles every cycle count.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
 obj10: {
    title: `Determining the Equation from a Graph`,
    content: `Writing the equation of a sinusoidal function from its graph requires extracting the four parameters $A$, $B$, $C$, $D$ and deciding whether to use sine or cosine as the base function.

**Step 1 — Find the midline.** Identify the maximum and minimum values from the graph. The midline is their average: $D = \\frac{\\text{max} + \\text{min}}{2}$.

**Step 2 — Find the amplitude.** The amplitude is the distance from the midline to either extreme: $|A| = \\frac{\\text{max} - \\text{min}}{2}$. Determine the sign of $A$: if the graph starts by rising from the midline (for sine) or starts at a maximum (for cosine), $A > 0$. If the behavior is inverted, $A < 0$.

**Step 3 — Find the period and compute the frequency factor.** Identify the horizontal distance for one complete cycle. Then $B = \\frac{2\\pi}{\\text{period}}$ (for sine/cosine) or $B = \\frac{\\pi}{\\text{period}}$ (for tangent/cotangent).

**Step 4 — Find the phase shift and compute the phase constant.** Determine where the "standard" cycle begins. For sine, this is a zero crossing where the function is rising. For cosine, this is a maximum. The $x$-coordinate of this starting point is the phase shift $\\frac{C}{B}$, so $C = B \\times \\text{phase shift}$.

**Step 5 — Choose sine or cosine.** If the graph starts at a midline crossing, sine is more natural. If it starts at a peak or valley, cosine is more natural. Both choices produce correct equations — the phase shift adjusts accordingly.

@academic[pitfall,aside:true,width:35%:Reading half a cycle as the period
A graph with a maximum at $x = 0$ and the next minimum at $x = \\frac{\\pi}{2}$ is given period $\\frac{\\pi}{2}$ and $B = 4$. Peak to trough is half a cycle: the period is $\\pi$ and $B = \\frac{2\\pi}{\\pi} = 2$.
[Read more](!#pitfall-reading-half-a-cycle-as-the-period)]@

The result is not unique. The equation $y = 3\\sin(2x - \\frac{\\pi}{2}) + 1$ and $y = 3\\cos(2x - \\pi) + 1$ could describe the same graph with different phase shifts. Any correct equation that matches all four parameters — amplitude, period, phase, and midline — is valid.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Graphing by Hand: The Key-Point Method`,
    content: `The key-point method divides one period into four equal subintervals, identifies the function value at each division point, and connects these five points with the appropriate curve shape.

**For sine** ($y = \\sin(x)$ or transformed): the five key points within one period follow the pattern zero → maximum → zero → minimum → zero. Starting from the beginning of the cycle (accounting for phase shift), mark five equally spaced $x$-values covering one period. The $y$-values cycle through: midline, max, midline, min, midline.

**For cosine**: the pattern is maximum → zero → minimum → zero → maximum. Same spacing, different starting value.

**For tangent**: the pattern is asymptote → $-1$ (quarter point) → zero (midpoint) → $+1$ (three-quarter point) → asymptote. The curve is increasing throughout, passing through the midline at the center of the period.

@academic[example:Example
To graph a transformed function like $y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$:

1. Identify the parameters: $A = -2$, $B = \\frac{\\pi}{3}$, $C = \\frac{\\pi}{6}$, $D = 1$.
2. Compute period: $\\frac{2\\pi}{\\pi/3} = 6$. Phase shift: $\\frac{\\pi/6}{\\pi/3} = \\frac{1}{2}$. Midline: $y = 1$. Amplitude: $2$.
3. The cycle starts at $x = \\frac{1}{2}$ and ends at $x = \\frac{1}{2} + 6 = \\frac{13}{2}$.
4. Divide into four equal parts: $x = \\frac{1}{2}, 2, \\frac{7}{2}, 5, \\frac{13}{2}$.
5. Since $A < 0$ (inverted), the pattern becomes: midline → min → midline → max → midline, with $y$-values $1, -1, 1, 3, 1$.
6. Plot and connect with a smooth curve.]@

@academic[pitfall,aside:true,width:35%:Starting the cycle at zero
Placing the key points at $x = 0, \\frac{3}{2}, 3, \\frac{9}{2}, 6$ puts the midline value $1$ at $x = 0$, but $y(0) = -2\\sin\\left(-\\frac{\\pi}{6}\\right) + 1 = 2$. The cycle starts at the phase shift, $x = \\frac{1}{2}$.
[Read more](!#pitfall-starting-the-cycle-at-zero)]@

This method produces an accurate sketch without a calculator or graphing software. It works for any sinusoidal function, regardless of how many transformations are applied, because the key-point structure is invariant — only the locations and heights of the five points change.`,
    before: ``,
    after: ``,
    link: ``,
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

    formulaSummary:{
      title:`Formula Summary`,
      content:`This summary gathers the formulas for the graphs of sine and cosine on one set of cards. Each card gives the name, the formula, a note on what it does and a link to its section; two of them also carry an example from the page.

The first card is the general sinusoidal form, whose four numbers set the amplitude, the period, the phase shift and the midline. The next cards take those one at a time: the period for sine and cosine and for tangent and cotangent, the phase shift, and the midline and amplitude read off a graph. The last card shows the cosine curve as the sine curve moved a quarter of a cycle to the left.`,
      before:``,
      after:`Together the cards turn a graph into its equation and back. The highest and lowest values give the midline and the amplitude, the length of one cycle gives the period, and the point where a cycle starts gives the phase shift.`,
      link:'',
    },

    obj16:{
      title:`Common Pitfalls`,
      content:`Five mistakes come up again and again when reading and drawing the graphs of $y = A\\sin(Bx - C) + D$. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads one parameter of $y = A\\sin(Bx - C) + D$. The period is $\\frac{2\\pi}{|B|}$, the phase shift $\\frac{C}{B}$ moves $\\sin\\left(x + \\frac{\\pi}{3}\\right)$ to the left, the amplitude is measured from the midline $D$, a peak and the next trough are only half a period apart, and a cycle starts where the argument is zero. Substituting the claimed key points into the equation catches each slip.`,
      link:'',
    },

    faq: {
      title: `Trigonometric Graphs FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: `Visualizing Periodic Behavior`,
  content: `The [unit circle](!/trigonometry/unit-circle) defines the trigonometric functions numerically — for each angle, it assigns coordinates. Graphing these functions against the angle reveals their behavior over the entire real line: where they rise and fall, where they cross zero, where they blow up toward infinity, and how they repeat. The sine and cosine graphs are smooth, bounded waves — the same wave, in fact, displaced by a quarter period. The tangent graph is a family of steep curves separated by vertical asymptotes. The reciprocal functions — cosecant, secant, cotangent — inherit their shapes from the functions they invert, with asymptotes replacing zeros and U-shaped branches replacing peaks and valleys.

Beyond recognition, the central skill is transformation. The general sinusoidal form $y = A\\sin(Bx - C) + D$ encodes four modifications — amplitude, period, phase shift, and vertical shift — each controlled by a single parameter. Reading these parameters from a graph, or constructing a graph from a given equation, connects algebraic representation to geometric intuition. This connection runs through the entire subject: the [properties](!/trigonometry/properties) of the functions are visible on the graphs, the solutions to [equations](!/trigonometry/equations) correspond to intersections, and the solution intervals of [inequalities](!/trigonometry/inequalities) correspond to regions where one curve lies above or below another.`,
};




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures for the four-parameter sections. curveFeature draws the
  // curve; the specs below are data only. Package doc:
  // app/utils/illustrations/trigonometry/curves/curveFeature.md
  const cfGeneralForm = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'The four parameters of y = A sin(Bx - C) + D',
    xRange: [-0.5, 2 * Math.PI + 0.9], yRange: [-2.6, 5.2], panelHeight: 260, panelWidth: 500,
    yTicks: [{ at: 2, label: 'D' }],
    panels: [{
      curves: [{ fn: 'sin', A: 2, B: 1, C: Math.PI / 2, D: 2, color: 'primary' }],
      marks: [
        { type: 'midline', at: 2, label: 'D — midline', labelAt: 2 * Math.PI + 0.85, labelAnchor: 'end', color: 'muted' },
        { type: 'bracket', orient: 'v', at: Math.PI + 0.15, from: 2, to: 4, label: 'A', color: 'resultStroke', labelSide: 'right' },
        { type: 'bracket', orient: 'h', y: -1.75, from: Math.PI / 2, to: Math.PI / 2 + 2 * Math.PI, label: 'B — one period', color: 'secondary' },
        { type: 'dimension', y: 4.7, from: 0, to: Math.PI / 2, label: 'C — shift', color: 'negation' },
        { type: 'points', at: [Math.PI / 2], y: [2], color: 'negation', r: 4 },
      ],
    }],
  };
  const cfAmplitude = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'pair', title: 'A = 1 against A = 3', xRange: [0, 2 * Math.PI], yRange: [-3.6, 3.6],
    yTicks: [{ at: 3, label: '3' }, { at: 1, label: '1' }, { at: -1, label: '−1' }, { at: -3, label: '−3' }],
    panels: [
      { title: 'y = sin x', curves: [{ fn: 'sin', A: 1 }],
        marks: [{ type: 'midline', at: 0, color: 'muted' },
                { type: 'bracket', orient: 'v', at: Math.PI / 2, from: 0, to: 1, label: '1', color: 'resultStroke' }] },
      { title: 'y = 3 sin x', curves: [{ fn: 'sin', A: 3 }],
        marks: [{ type: 'midline', at: 0, color: 'muted' },
                { type: 'bracket', orient: 'v', at: Math.PI / 2, from: 0, to: 3, label: '3', color: 'resultStroke' }] },
    ],
  };
  const cfPeriod = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'pair', title: 'B = 1 against B = 2', xRange: [0, 2 * Math.PI], yRange: [-1.5, 1.5],
    panels: [
      { title: 'y = sin x   (B = 1)', curves: [{ fn: 'sin', B: 1 }],
        marks: [{ type: 'bracket', orient: 'h', y: -1.2, from: 0, to: 2 * Math.PI, label: 'one cycle = 2π', color: 'secondary' }] },
      { title: 'y = sin 2x   (B = 2)', curves: [{ fn: 'sin', B: 2 }],
        marks: [{ type: 'bracket', orient: 'h', y: -1.2, from: 0, to: Math.PI, label: 'one cycle = π', color: 'secondary' },
                { type: 'vline', at: Math.PI, color: 'hairline' }] },
    ],
  };
  const cfPhaseShift = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'pair', title: 'The shift is C/B, not C', xRange: [0, 2 * Math.PI], yRange: [-1.5, 2.3],
    panels: [
      { title: 'y = sin 2x', curves: [{ fn: 'sin', B: 2 }],
        marks: [{ type: 'points', at: [0], labels: ['start'], color: 'muted' }] },
      { title: 'y = sin(2x − π)', curves: [{ fn: 'sin', B: 2, C: Math.PI }],
        marks: [
          { type: 'points', at: [Math.PI / 2], labels: ['start'], color: 'negation' },
          { type: 'dimension', y: 1.75, from: 0, to: Math.PI / 2, label: 'π/2  =  C/B', color: 'negation' },
          { type: 'note', at: Math.PI + 0.3, y: -1.25, text: 'not π', anchor: 'start', color: 'muted', size: 11 },
        ] },
    ],
  };
  const cfVerticalShift = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'pair', title: 'D = 0 against D = 2', xRange: [0, 2 * Math.PI], yRange: [-1.8, 3.8],
    yTicks: [{ at: 0, label: '0' }, { at: 2, label: '2' }],
    panels: [
      { title: 'y = sin x   (D = 0)', curves: [{ fn: 'sin' }],
        marks: [{ type: 'midline', at: 0, label: 'y = 0', labelAt: 2 * Math.PI, labelAnchor: 'end', color: 'muted' },
                { type: 'bracket', orient: 'v', at: Math.PI / 2, from: 0, to: 1, label: '1', color: 'resultStroke' }] },
      { title: 'y = sin x + 2   (D = 2)', curves: [{ fn: 'sin', D: 2 }],
        marks: [{ type: 'midline', at: 2, label: 'y = 2', labelAt: 2 * Math.PI, labelAnchor: 'end', color: 'muted' },
                { type: 'bracket', orient: 'v', at: Math.PI / 2, from: 2, to: 3, label: '1', color: 'resultStroke' }] },
    ],
  };
  const cfEquationFromGraph = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'Reading A, B, C, D off a graph in order',
    xRange: [-0.4, 2 * Math.PI + 0.6], yRange: [-2.4, 5.0], panelHeight: 250, panelWidth: 500,
    panels: [{
      curves: [{ fn: 'sin', A: 2, B: 1, C: Math.PI / 2, D: 1 }],
      marks: [
        { type: 'points', at: [Math.PI, 2 * Math.PI], y: [3, -1], labels: ['1 · max = 3', '2 · min = −1'], color: 'resultStroke' },
        { type: 'midline', at: 1, label: '3 · midline  D = 1', labelAt: 0.3, labelAnchor: 'start', color: 'muted' },
        { type: 'bracket', orient: 'v', at: Math.PI + 1.15, from: 1, to: 3, label: '4 · |A| = 2', color: 'resultStroke', labelSide: 'right' },
        { type: 'bracket', orient: 'h', y: -1.95, from: Math.PI / 2, to: Math.PI / 2 + 2 * Math.PI, label: '5 · period 2π   →   B = 1', color: 'secondary' },
      ],
    }],
  };
  const cfKeyPoints = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'single', title: 'Five points fix one period',
    xRange: [-0.35, 2 * Math.PI + 0.35], yRange: [-1.75, 1.75], panelHeight: 220, panelWidth: 480,
    panels: [{
      curves: [{ fn: 'sin', emphasis: true }],
      marks: [
        { type: 'vline', at: Math.PI / 2, color: 'hairlineLight' },
        { type: 'vline', at: Math.PI, color: 'hairlineLight' },
        { type: 'vline', at: 3 * Math.PI / 2, color: 'hairlineLight' },
        { type: 'midline', at: 0, color: 'muted' },
        { type: 'points', at: [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2, 2 * Math.PI],
          labels: ['zero', 'max', 'zero', '', 'zero'], color: 'resultStroke', r: 4.5 },
        { type: 'note', at: 3 * Math.PI / 2, y: -1.32, text: 'min', anchor: 'middle', color: 'resultStroke' },
        { type: 'bracket', orient: 'h', y: 1.5, from: 0, to: Math.PI / 2, label: 'period / 4', color: 'secondary' },
      ],
    }],
  };

  const conceptIntroFigures = {
    repeatTable: ciRepeatTable,
  };

  const demoUnits = {
    sinGraph: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sin,
      caption: 'y = sin x, marker at 60&#176;',
      text: 'The wave starts at the origin, peaks at 1 a quarter of the way through the cycle, crosses zero at the half, bottoms at &#8722;1 at three quarters and closes the cycle at 2&#960;; the marker at 60&#176; reads &#8730;3/2 &#8776; 0.866. Nothing on the curve leaves the band between &#8722;1 and 1. Slide the marker through a full period on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    cosGraph: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.cos,
      caption: 'y = cos x, marker at 60&#176;',
      text: 'The same wave, started from its maximum: cos&#8201;0 = 1, zero at &#960;/2, minimum at &#960;. The marker at 60&#176; reads exactly 1/2, and the whole curve is the sine curve pushed &#960;/2 to the left. Compare the two curves at the same marker on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    tanGraph: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.tan,
      caption: 'y = tan x, asymptotes &#960; apart',
      text: 'Each branch climbs from &#8722;&#8734; to +&#8734; between two vertical asymptotes, which stand exactly where the cosine is zero; the marker at 60&#176; reads &#8730;3 &#8776; 1.732. The branches repeat every &#960;, half the period of sine and cosine, and there is no maximum or minimum anywhere. Approach an asymptote with the marker on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    reciprocalGraphs: demoUnitFrame({
      svg: [trigFunctionsGraphDiagrams.csc, trigFunctionsGraphDiagrams.sec, trigFunctionsGraphDiagrams.cot],
      caption: 'y = csc x, y = sec x, y = cot x at 60&#176;',
      text: 'The cosecant and secant curves are U-shaped branches that open away from the axis, each asymptote standing at a zero of the function underneath it, and each branch turning around where that function peaks; the cotangent falls where the tangent climbs and vanishes where the tangent is undefined. At 60&#176; the three markers read 1.155, 2 and 0.577. See each curve drawn over its parent on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    generalForm: demoUnitFrame({
      svg: renderCurveFeature(cfGeneralForm),
      caption: 'One wave, four parameters',
      text: 'Each parameter owns one feature and leaves the others alone. <em>A</em> sets the distance from the midline to a peak, <em>B</em> sets how much horizontal room one cycle takes, <em>C</em> slides the cycle sideways, and <em>D</em> raises or lowers the line the wave oscillates about.',
    }),
    amplitude: demoUnitFrame({
      svg: renderCurveFeature(cfAmplitude),
      caption: 'A = 1 against A = 3',
      text: 'Both waves cross zero at the same places and close a cycle over the same interval &#8212; only the height changes. Tripling <em>A</em> triples the distance from the midline to the peak and moves nothing else.',
    }),
    periodContrast: demoUnitFrame({
      svg: renderCurveFeature(cfPeriod),
      caption: 'B = 1 against B = 2',
      text: 'Doubling <em>B</em> halves the horizontal room one cycle needs, so two complete cycles now fit where one did. The height is untouched: both waves still run between &#8722;1 and 1.',
    }),
    phaseShift: demoUnitFrame({
      svg: renderCurveFeature(cfPhaseShift),
      caption: 'Where the cycle starts',
      text: 'The argument 2<em>x</em> &#8722; &#960; vanishes at <em>x</em> = &#960;/2, so that is where the standard cycle begins &#8212; half of &#960;, not &#960;. Reading <em>C</em> straight off as the shift is the common error.',
    }),
    verticalShift: demoUnitFrame({
      svg: renderCurveFeature(cfVerticalShift),
      caption: 'D = 0 against D = 2',
      text: 'Adding 2 lifts the midline from <em>y</em> = 0 to <em>y</em> = 2 and carries the whole wave with it. The bracket from midline to peak is the same length in both panels: <em>D</em> does not touch the amplitude.',
    }),
    equationFromGraph: demoUnitFrame({
      svg: renderCurveFeature(cfEquationFromGraph),
      caption: 'Five readings, in order',
      text: 'The order is forced. Maximum and minimum come first because everything else is built from them: their average is the midline, half their difference is the amplitude, and only then does the horizontal length of one cycle give <em>B</em>.',
    }),
    keyPoints: demoUnitFrame({
      svg: renderCurveFeature(cfKeyPoints),
      caption: 'One period, four equal parts',
      text: 'Dividing a period into quarters puts five points on the curve at heights midline, maximum, midline, minimum, midline. Those five fix the shape; the curve is drawn through them freehand.',
    }),
  };

  const reciprocalGraphTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'The three reciprocal graphs',
    preface: 'Cosecant, secant and cotangent are reciprocals of sine, cosine and tangent. Their graphs blow up wherever the original function is zero.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Asymptotes come from zeros',
    conclusion: 'Every vertical asymptote of a reciprocal function sits at a zero of the function it inverts.',
    root: { name: 'Reciprocal function graphs', sub: 'csc · sec · cot' },
    children: [
      { id: 'csc', name: 'Cosecant', symbol: '$\\csc x = 1/\\sin x$', items: [ { label: 'Asymptotes', text: '$x = n\\pi$' }, { label: 'Shape', text: 'U-branches; never in $(-1, 1)$' } ] },
      { id: 'sec', name: 'Secant', symbol: '$\\sec x = 1/\\cos x$', items: [ { label: 'Asymptotes', text: '$x = \\pi/2 + n\\pi$' }, { label: 'Shape', text: 'cosecant shifted by $\\pi/2$' } ] },
      { id: 'cot', name: 'Cotangent', symbol: '$\\cot x = \\cos x/\\sin x$', items: [ { label: 'Asymptotes', text: '$x = n\\pi$' }, { label: 'Shape', text: 'strictly decreasing, period $\\pi$, odd' } ] },
    ],
  };

  const sineKeyPointProfile = {
    header: {
      kicker: 'one period, five key points',
      title: 'Profile of a transformed sine',
      formula: '$y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$',
    },
    quickStats: [
      { n: '6', label: 'period' },
      { n: '2', label: 'amplitude' },
    ],
    graph: {
      xRange: [0, 7], yRange: [-1.6, 3.6],
      points: Array.from({ length: 351 }, (_, i) => {
        const x = i * 0.02;
        return [Number(x.toFixed(2)), Number((-2 * Math.sin(Math.PI / 3 * x - Math.PI / 6) + 1).toFixed(4))];
      }),
      xTicks: [0.5, 2, 3.5, 5, 6.5], yTicks: [-1, 0, 1, 2, 3],
    },
    features: [
      { id: 'mid', points: [{ x: 0.5, y: 1 }, { x: 3.5, y: 1 }, { x: 6.5, y: 1 }] },
      { id: 'min', kind: 'warm', points: [{ x: 2, y: -1 }] },
      { id: 'max', kind: 'warm', points: [{ x: 5, y: 3 }] },
    ],
    intervals: [
      { label: 'vs midline', spans: [
        { from: 0.5, to: 3.5, kind: 'neg', text: 'below y = 1' },
        { from: 3.5, to: 6.5, kind: 'pos', text: 'above y = 1' },
      ] },
      { label: 'direction', spans: [
        { from: 0.5, to: 2, kind: 'neg', text: 'falling' },
        { from: 2, to: 5, kind: 'pos', text: 'rising', arrow: 'right' },
        { from: 5, to: 6.5, kind: 'neg', text: 'falling' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'mid', label: 'On the midline', value: 'x = ½, 7⁄2, 13⁄2' },
        { featureId: 'min', label: 'Minimum', value: '(2, −1)', tone: 'warm' },
        { featureId: 'max', label: 'Maximum', value: '(5, 3)', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Amplitude', value: '2', sub: '|A| with A = −2' },
        { label: 'Period', value: '6', sub: '$2\\pi / (\\pi/3)$' },
        { label: 'Phase shift', value: '$\\frac{1}{2}$', sub: 'the cycle starts at x = 1/2' },
        { label: 'Midline', value: '$y = 1$' },
        { label: 'Reflected', value: 'yes', sub: 'A < 0: midline, min, midline, max, midline' },
      ] },
    ],
  };

  const sineProfile = {
    header: { kicker: 'one period', title: 'Profile of the sine', formula: '$y = \\sin(x)$' },
    quickStats: [ { n: '2π', label: 'period' }, { n: '1', label: 'amplitude' } ],
    graph: {
      xRange: [0, 6.45], yRange: [-1.4, 1.4],
      points: Array.from({ length: 323 }, (_, i) => { const x = i * 0.02; return [Number(x.toFixed(2)), Number(Math.sin(x).toFixed(4))]; }),
      xTicks: [], yTicks: [-1, 0, 1],
    },
    features: [
      { id: 'zeros', points: [{ x: 0, y: 0 }, { x: Math.PI, y: 0 }, { x: 2 * Math.PI, y: 0 }] },
      { id: 'max', kind: 'warm', points: [{ x: Math.PI / 2, y: 1 }] },
      { id: 'min', kind: 'warm', points: [{ x: 3 * Math.PI / 2, y: -1 }] },
    ],
    intervals: [
      { label: 'sign', spans: [ { from: 0, to: Math.PI, kind: 'pos', sign: '+' }, { from: Math.PI, to: 2 * Math.PI, kind: 'neg', sign: '−' } ] },
      { label: 'concavity', spans: [ { from: 0, to: Math.PI, kind: 'neg', text: 'concave down' }, { from: Math.PI, to: 2 * Math.PI, kind: 'pos', text: 'concave up' } ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'zeros', label: 'Zeros', value: 'x = 0, π, 2π' },
        { featureId: 'max', label: 'Maximum', value: '(π/2, 1)', tone: 'warm' },
        { featureId: 'min', label: 'Minimum', value: '(3π/2, −1)', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Period', value: '$2\\pi$' },
        { label: 'Amplitude', value: '$1$', sub: 'midline $y = 0$' },
        { label: 'Range', value: '$[-1, 1]$' },
        { label: 'Symmetry', value: 'odd', sub: 'symmetric about the origin' },
        { label: 'All zeros', value: '$x = n\\pi$', sub: 'every integer multiple of $\\pi$' },
      ] },
    ],
  };

  const cosineProfile = {
    header: { kicker: 'one period', title: 'Profile of the cosine', formula: '$y = \\cos(x)$' },
    quickStats: [ { n: '2π', label: 'period' }, { n: 'even', label: 'symmetry' } ],
    graph: {
      xRange: [0, 6.45], yRange: [-1.4, 1.4],
      points: Array.from({ length: 323 }, (_, i) => { const x = i * 0.02; return [Number(x.toFixed(2)), Number(Math.cos(x).toFixed(4))]; }),
      xTicks: [], yTicks: [-1, 0, 1],
    },
    features: [
      { id: 'max', kind: 'warm', points: [{ x: 0, y: 1 }, { x: 2 * Math.PI, y: 1 }] },
      { id: 'zeros', points: [{ x: Math.PI / 2, y: 0 }, { x: 3 * Math.PI / 2, y: 0 }] },
      { id: 'min', kind: 'warm', points: [{ x: Math.PI, y: -1 }] },
    ],
    intervals: [
      { label: 'sign', spans: [
        { from: 0, to: Math.PI / 2, kind: 'pos', sign: '+' },
        { from: Math.PI / 2, to: 3 * Math.PI / 2, kind: 'neg', sign: '−' },
        { from: 3 * Math.PI / 2, to: 2 * Math.PI, kind: 'pos', sign: '+' },
      ] },
      { label: 'direction', spans: [
        { from: 0, to: Math.PI, kind: 'neg', text: 'decreasing' },
        { from: Math.PI, to: 2 * Math.PI, kind: 'pos', text: 'increasing', arrow: 'right' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'max', label: 'Maximum', value: '(0, 1), (2π, 1)', tone: 'warm' },
        { featureId: 'zeros', label: 'Zeros', value: 'x = π/2, 3π/2' },
        { featureId: 'min', label: 'Minimum', value: '(π, −1)', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Period', value: '$2\\pi$', sub: 'the same as sine' },
        { label: 'Amplitude', value: '$1$' },
        { label: 'Symmetry', value: 'even: $\\cos(-x) = \\cos(x)$', sub: 'symmetric about the $y$-axis' },
        { label: 'Shift from sine', value: '$\\cos(x) = \\sin\\left(x + \\frac{\\pi}{2}\\right)$' },
        { label: 'All zeros', value: 'odd multiples of $\\frac{\\pi}{2}$' },
      ] },
    ],
  };

  const tangentProfile = {
    header: { kicker: 'principal period', title: 'Profile of the tangent', formula: '$y = \\tan(x)$' },
    quickStats: [ { n: 'π', label: 'period' }, { n: 'odd', label: 'symmetry' } ],
    graph: {
      xRange: [-2.6, 2.6], yRange: [-4, 4],
      points: Array.from({ length: 521 }, (_, i) => { const x = -2.6 + i * 0.01; return [Number(x.toFixed(2)), Number(Math.tan(x).toFixed(4))]; }),
      xTicks: [], yTicks: [-4, -2, -1, 0, 1, 2, 4],
      asymptotes: [{ x: -Math.PI / 2 }, { x: Math.PI / 2 }],
    },
    features: [
      { id: 'zero', points: [{ x: 0, y: 0 }] },
      { id: 'quarter', points: [{ x: -Math.PI / 4, y: -1 }, { x: Math.PI / 4, y: 1 }] },
      { id: 'va', kind: 'warm', points: [{ x: -Math.PI / 2, y: 3.6, r: 0 }, { x: Math.PI / 2, y: 3.6, r: 0 }] },
    ],
    intervals: [
      { label: 'sign', spans: [
        { from: -Math.PI / 2, to: 0, kind: 'neg', sign: '−' },
        { from: 0, to: Math.PI / 2, kind: 'pos', sign: '+' },
      ] },
      { label: 'direction', spans: [
        { from: null, to: -Math.PI / 2, kind: 'pos', text: '↗' },
        { from: -Math.PI / 2, to: Math.PI / 2, kind: 'pos', text: 'increasing', arrow: 'right' },
        { from: Math.PI / 2, to: null, kind: 'pos', text: '↗' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'zero', label: 'Zero', value: '(0, 0)' },
        { featureId: 'quarter', label: 'Quarter points', value: '(±π/4, ±1)' },
        { featureId: 'va', label: 'Asymptotes', value: 'x = ±π/2', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Period', value: '$\\pi$, not $2\\pi$' },
        { label: 'Range', value: '$(-\\infty, \\infty)$', sub: 'unbounded, so no amplitude' },
        { label: 'All asymptotes', value: '$x = \\frac{\\pi}{2} + n\\pi$', sub: 'where $\\cos x = 0$' },
        { label: 'Symmetry', value: 'odd' },
        { label: 'Each branch', value: 'strictly increasing', sub: 'concavity flips at each zero' },
      ] },
    ],
  };

  // BeforeAfter (obj8): the section's sin(2x − π), with B factored out so the phase shift can be read off
  const phaseShiftBeforeAfter = {
    header: {
      kicker: 'Phase shift',
      title: 'Factoring B out of the argument',
      lede: 'The shift of $y = \\sin(2x - \\pi)$ is $\\frac{\\pi}{2}$, not $\\pi$. The factored form makes that visible.',
    },
    before: {
      form: 'General form',
      expr: '$y = \\sin(2x - \\pi)$',
      meta: 'Reading $C = \\pi$ as the shift is the common error',
    },
    after: {
      form: 'Factored form',
      expr: '$y = \\sin\\left(2\\left(x - \\frac{\\pi}{2}\\right)\\right)$',
      meta: 'Shift $\\frac{\\pi}{2}$ to the right, read straight off',
    },
    operation: {
      name: 'Factor out B',
      desc: 'take $B = 2$ out of the argument',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'The argument becomes $B$ times a bracket, and the shift $\\frac{C}{B}$ sits inside that bracket.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The function and its graph: the standard cycle still starts where the argument is zero, at $x = \\frac{\\pi}{2}$.' },
    ],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-the-period-by-b', name: `Multiplying the period by B`, errorAt: 1,
        what: `The coefficient $B$ is treated like $A$, as a stretch factor: the basic period $2\\pi$ is multiplied by $B$ instead of divided by it. A larger $B$ then seems to give a longer cycle, when it gives a shorter one.`,
        wrong: [`For $y = \\sin(3x)$,`, `The period is computed as $3 \\cdot 2\\pi = 6\\pi$, and one cycle is drawn over $[0, 6\\pi]$.`],
        right: [`For $y = \\sin(3x)$,`, `$T = \\frac{2\\pi}{|B|} = \\frac{2\\pi}{3}$. The argument $3x$ runs through a full $2\\pi$ while $x$ runs from $0$ to $\\frac{2\\pi}{3}$, so three cycles fit in $[0, 2\\pi]$.`],
        why: `Outside the function, a factor of $3$ makes the graph three times taller, so a factor of $3$ inside seems to make it three times wider. A factor on the input works the other way: the input reaches each value three times sooner.`,
        check: `Find where the argument equals $2\\pi$. From $3x = 2\\pi$, $x = \\frac{2\\pi}{3}$, and that is where the first cycle ends.` },
      { id: 'shifting-the-wrong-way', name: `Shifting the wrong way`, errorAt: 0,
        what: `The sign inside the brackets is read as the direction of the shift: a plus sign as a move to the right, a minus sign as a move to the left. The graph actually moves the opposite way.`,
        wrong: [`$y = \\sin\\left(x + \\frac{\\pi}{3}\\right)$ is drawn as the sine curve moved $\\frac{\\pi}{3}$ to the right, with the cycle starting at $x = \\frac{\\pi}{3}$.`],
        right: [`In the form $A\\sin(Bx - C) + D$, $x + \\frac{\\pi}{3} = x - \\left(-\\frac{\\pi}{3}\\right)$, so $B = 1$, $C = -\\frac{\\pi}{3}$, and the phase shift is $\\frac{C}{B} = -\\frac{\\pi}{3}$. Setting $x + \\frac{\\pi}{3} = 0$ gives the same start, $x = -\\frac{\\pi}{3}$: the graph moves $\\frac{\\pi}{3}$ to the left.`],
        why: `On a number line a plus sign means moving right. Inside the function the $\\frac{\\pi}{3}$ is added to the input, so every output is reached $\\frac{\\pi}{3}$ earlier, which on the graph is further left.`,
        check: `Substitute the claimed starting point. At $x = -\\frac{\\pi}{3}$ the argument is $0$, so $y = \\sin(0) = 0$ with the curve rising, the start of a standard cycle. At $x = \\frac{\\pi}{3}$, $y = \\sin\\left(\\frac{2\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$, which is not.` },
      { id: 'measuring-the-amplitude-from-the-x-axis', name: `Measuring the amplitude from the x-axis`, errorAt: 0,
        what: `The amplitude is read as the height of the peak above the $x$-axis. The two agree only when the midline is $y = 0$; after a vertical shift they differ.`,
        wrong: [`$y = \\sin(x) + 3$ peaks at $y = 4$, so the amplitude is given as $4$.`],
        right: [`The graph runs between $2$ and $4$. The midline is $D = \\frac{4 + 2}{2} = 3$ and the amplitude is $|A| = \\frac{4 - 2}{2} = 1$, which matches $A = 1$ in the equation.`],
        why: `The first graphs of sine and cosine have midline $y = 0$, where the peak height and the amplitude are the same number, and the habit carries over to shifted graphs.`,
        check: `The maximum must equal $D + |A|$. With $D = 3$ and an amplitude of $4$, the maximum would be $7$, not $4$.` },
      { id: 'reading-half-a-cycle-as-the-period', name: `Reading half a cycle as the period`, errorAt: 1,
        what: `The period is read as the distance from a maximum to the next minimum. That distance covers only half a cycle; a full cycle runs from a maximum to the next maximum.`,
        wrong: [`A graph has a maximum at $x = 0$ and the next minimum at $x = \\frac{\\pi}{2}$.`, `The period is taken as $\\frac{\\pi}{2}$, giving $B = \\frac{2\\pi}{\\pi/2} = 4$.`],
        right: [`A graph has a maximum at $x = 0$ and the next minimum at $x = \\frac{\\pi}{2}$.`, `The next maximum comes another $\\frac{\\pi}{2}$ further on, at $x = \\pi$, so the period is $\\pi$ and $B = \\frac{2\\pi}{\\pi} = 2$.`],
        why: `The maximum and the minimum are the most visible points, and they have already been read in Steps 1 and 2, so measuring between them seems natural.`,
        check: `The period is the distance between two matching points: peak to peak, trough to trough, or two rising midline crossings. Between a peak and a trough there is only half of it.` },
      { id: 'starting-the-cycle-at-zero', name: `Starting the cycle at zero`, errorAt: 1,
        what: `The five key points are placed from $x = 0$, as for the untransformed function, and the phase shift is never used. The shape comes out right, but the whole curve sits in the wrong place.`,
        wrong: [`For $y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$,`, `With period $6$, the key points are placed at $x = 0, \\frac{3}{2}, 3, \\frac{9}{2}, 6$ with heights $1, -1, 1, 3, 1$.`],
        right: [`For $y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$,`, `The cycle begins where the argument is zero: $\\frac{\\pi}{3}x - \\frac{\\pi}{6} = 0$ gives $x = \\frac{1}{2}$. The key points are $x = \\frac{1}{2}, 2, \\frac{7}{2}, 5, \\frac{13}{2}$, with the same heights $1, -1, 1, 3, 1$.`],
        why: `The key points of $y = \\sin(x)$ start at the origin, and that picture is remembered as the starting place for every sine graph.`,
        check: `Substitute the first key point into the equation. At $x = 0$, $y = -2\\sin\\left(-\\frac{\\pi}{6}\\right) + 1 = 2$, not the midline value $1$; at $x = \\frac{1}{2}$, $y = -2\\sin(0) + 1 = 1$.` },
    ],
  };

  // FormulaSheet pilot 2026-11-05: the page's own formula boxes, unchanged, as tiles.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'General sinusoidal form', formula: '$y = A\\sin(Bx - C) + D$',
        text: 'Every transformed sine curve has this shape: $A$ sets the amplitude, $B$ the period, $C$ the phase shift and $D$ the midline, as [the general sinusoidal form](!#5) explains.' },
      { name: 'Period of sine and cosine', formula: '$\\displaystyle T = \\frac{2\\pi}{|B|}$',
        text: 'The length of one cycle, also for cosecant and secant. In [the period section](!#7), a larger $|B|$ squeezes more cycles into the same interval.' },
      { name: 'Period of tangent and cotangent', formula: '$\\displaystyle T = \\frac{\\pi}{|B|}$',
        text: 'Their basic cycle is $\\pi$ instead of $2\\pi$, so [the same rule](!#7) divides $\\pi$ by $|B|$.' },
      { name: 'Phase shift', formula: '$\\displaystyle \\text{phase shift} = \\frac{C}{B}$', example: '$y = \\sin(2x - \\pi)$: $\\frac{\\pi}{2}$ to the right',
        text: 'A positive shift moves the graph right and a negative one moves it left; [the phase shift section](!#8) shows why $B$ must be factored out first.' },
      { name: 'Midline', formula: '$\\displaystyle D = \\frac{\\text{max} + \\text{min}}{2}$', example: '$y = \\sin(x) + 3$: between $2$ and $4$',
        text: 'The horizontal line the graph oscillates around, halfway between its highest and lowest values; see [vertical shift and midline](!#9).' },
      { name: 'Amplitude', formula: '$\\displaystyle |A| = \\frac{\\text{max} - \\text{min}}{2}$',
        text: 'Half the distance from the lowest to the highest value, read straight off a graph in [vertical shift and midline](!#9).' },
      { name: 'Cosine as a shifted sine', formula: '$\\displaystyle \\cos(x) = \\sin\\left(x + \\frac{\\pi}{2}\\right)$',
        text: 'The cosine curve is the sine curve moved $\\frac{\\pi}{2}$ to the left, a quarter of a cycle, as [the graph of the cosine function](!#2) shows.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    pitfallData,
    formulaSummaryData,
    phaseShiftBeforeAfter,
    tangentProfile,
    cosineProfile,
    sineProfile,
    sineKeyPointProfile,
    reciprocalGraphTree,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj4Table,
         obj9Table,
         obj10Table,
         obj11Table,
         faqQuestions,
         schemas,
          seoData: {
        title: "Trigonometric Graphs | Learn Math Class",
        description: "Learn to graph sine, cosine, tangent, and reciprocal functions. Master amplitude, period, phase shift, vertical shift, and the key-point method for graphing.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/graphs",
         name: "Trigonometric Graphs"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function GraphsPage({ pageTheorems,  pitfallData,formulaSummaryData,phaseShiftBeforeAfter, tangentProfile, cosineProfile, sineProfile, sineKeyPointProfile, reciprocalGraphTree, seoData,sectionsContent , introContent, obj4Table, obj9Table, obj10Table, obj11Table, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Plot sin x far enough and the same shape keeps coming back.`,
        content: [
          `Compare the values at a few points with the values $2\\pi$ and $4\\pi$ further along.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Shifting x by 2π, or by any multiple of it, never changes the value.`,
        content: [
          ciTable('repeatTable'),
          `The curve over $[2\\pi, 4\\pi]$ is an exact copy of the curve over $[0, 2\\pi]$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `One cycle determines the whole graph.`,
        content: [
          `The wave begins at the origin: $\\sin(0) = 0$. It rises to its maximum value of $1$ at $x = \\frac{\\pi}{2}$, returns to zero at $x = \\pi$, drops to its minimum of $-1$ at $x = \\frac{3\\pi}{2}$, and returns to zero at $x = 2\\pi$. This completes one full cycle. The pattern then repeats identically — to the right without end, and (by extending leftward) to the left without end.`,
          `Five key points define one period of the sine curve:`,
          `- $(0, 0)$ — starting zero
- $\\left(\\frac{\\pi}{2}, 1\\right)$ — maximum
- $(\\pi, 0)$ — middle zero
- $\\left(\\frac{3\\pi}{2}, -1\\right)$ — minimum
- $(2\\pi, 0)$ — ending zero`,
          `These five points, evenly spaced at intervals of $\\frac{\\pi}{2}$, are the skeleton of the graph. Connecting them with a smooth curve (not straight lines — the curve has a specific rounded shape, concave down from $0$ to $\\pi$ and concave up from $\\pi$ to $2\\pi$) produces the sine wave.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A function is [periodic](!/trigonometry/definitions#periodic_function) when there is a positive number $P$ with $f(x + P) = f(x)$ for every $x$; the smallest such $P$ is its [period](!/trigonometry/definitions#period).`,
        formula: [
          `The graph of $y = \\sin(x)$ is a smooth, continuous wave that oscillates between $-1$ and $1$. It is the visual signature of the sine function and one of the most recognizable curves in mathematics.`,
        ],
        footer: `So $\\sin x$ is periodic with period $2\\pi$: $\\sin(x + 2\\pi) = \\sin x$ for every $x$.`,
      },
      {
        id: 'kind',
        lead: `Period, amplitude and symmetry can all be read off a single cycle.`,
        content: [
          `The graph confirms several [properties](!/trigonometry/properties) at a glance. The period is $2\\pi$ — the horizontal length of one complete cycle. The amplitude is $1$ — the vertical distance from the midline ($y = 0$) to either extreme. The function is odd: the graph is symmetric about the origin, meaning the portion for negative $x$ is a $180°$ rotation of the portion for positive $x$. The zeros occur at every integer multiple of $\\pi$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$`,
          <div key={'unit-sinGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.sinGraph }} />,
          `Every property of the sine function has a visible counterpart on this curve.`,
          `The same period with every property attached: the five key points of $y = \\sin(x)$ on $[0, 2\\pi]$, where the sign changes, where the bend changes, and the period, amplitude, range and symmetry the section reads off the graph.`,
          <DiagramFrame
            key={'obj1-profile'}
            id="sine-profile"
            title="Profile of the sine"
            source="/trigonometry/graphs"
          >
            <FunctionAnalysis data={sineProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `The two strips change together at $x = \\pi$: the wave is positive exactly where it bends down and negative exactly where it bends up. That pairing holds for every period, since the pattern repeats every $2\\pi$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A shift that repeats some values is not necessarily a period.`,
        content: [
          `Shifting by $\\pi$ keeps the zeros: $\\sin(0 + \\pi) = 0 = \\sin 0$. But $\\sin(\\frac{\\pi}{2} + \\pi) = -1$ while $\\sin\\frac{\\pi}{2} = 1$, so $\\pi$ is not a period.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the graphs of cosine, tangent and the reciprocal functions, the general sinusoidal form, amplitude, period, phase shift, vertical shift, finding an equation from a graph, the key-point method, notation and common pitfalls.`,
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
          <Theorem key={'thm-cos-is-shifted-sin'} id="cos-is-shifted-sin" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
                  <div key={'unit-cosGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.cosGraph }} />,
          `The two curves are one shape read from two starting points, which is the cofunction identity in graphical form.`,
          `One period of $y = \\cos(x)$ with its five key points: the maximum at both ends, the zeros at $\\frac{\\pi}{2}$ and $\\frac{3\\pi}{2}$, and the minimum at $(\\pi, -1)$, together with its sign, its direction and its even symmetry.`,
          <DiagramFrame
            key={'obj2-profile'}
            id="cosine-profile"
            title="Profile of the cosine"
            source="/trigonometry/graphs"
          >
            <FunctionAnalysis data={cosineProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `Set beside the sine profile above, every feature has moved $\\frac{\\pi}{2}$ to the left: the maximum that sine reaches at $\\frac{\\pi}{2}$, cosine reaches at $0$. That shift is the identity $\\cos(x) = \\sin\\left(x + \\frac{\\pi}{2}\\right)$ in graphical form.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-tangent-period'} id="tangent-period" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
                  <div key={'unit-tanGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.tanGraph }} />,
          `The asymptotes and the half period are what set tangent apart from the two bounded waves.`,
          `The principal branch of $y = \\tan(x)$ between its asymptotes at $x = \\pm\\frac{\\pi}{2}$, with the zero at the origin, the quarter points $\\left(\\pm\\frac{\\pi}{4}, \\pm 1\\right)$, and the period, range and symmetry listed with it.`,
          <DiagramFrame
            key={'obj3-profile'}
            id="tangent-profile"
            title="Profile of the tangent"
            source="/trigonometry/graphs"
          >
            <FunctionAnalysis data={tangentProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `The direction strip reads "increasing" on every branch, yet the function as a whole is not increasing: each asymptote resets it from $+\\infty$ to $-\\infty$. That is what a period of $\\pi$ looks like on a function with no bound.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to graph a tangent function](!/trigonometry/methods/graph-tangent) →@`,
        ]
    },

    // obj4: prose + key-points reference table for sin/cos/tan
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-graphs-graphs-cosecant-secant-cotangent-matrix'}
            id="graphs-graphs-cosecant-secant-cotangent-matrix"
            title="Graphs of Cosecant, Secant, and Cotangent"
            source="/trigonometry/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-reciprocalGraphs'} dangerouslySetInnerHTML={{ __html: demoUnits.reciprocalGraphs }} />,
          `Inverting a function swaps its zeros for asymptotes and its extremes for turning points, and nothing else changes.`,
          <DiagramFrame
            key={'obj4-diagram'}
            id="reciprocal-graphs-tree"
            title="Graphs of csc, sec and cot"
            source="/trigonometry/graphs"
          >
            <TopDownTree data={reciprocalGraphTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-generalForm'} dangerouslySetInnerHTML={{ __html: demoUnits.generalForm }} />,
          `The rest of this page takes the four parameters one at a time, in the order the form presents them.`,
          `@academic[punchline:Numbers inside the function reshape the graph sideways; numbers outside reshape it up and down.]@`,
          <DiagramFrame
            key={'four-sides-general-sinusoidal-form-parameters'}
            id="general-sinusoidal-form-parameters"
            title="The General Sinusoidal Form"
            source="/trigonometry/graphs"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_sinusoidParameters} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-sinusoid-amplitude'} id="sinusoid-amplitude" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule3,
          <div key={'unit-amplitude'} dangerouslySetInnerHTML={{ __html: demoUnits.amplitude }} />,
          `Amplitude is a vertical measurement only; it says nothing about how often the wave repeats.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-sinusoid-period'} id="sinusoid-period" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <div key={'unit-periodContrast'} dangerouslySetInnerHTML={{ __html: demoUnits.periodContrast }} />,
          `Period and amplitude are independent: changing one leaves the other exactly where it was.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-sinusoid-phase-shift'} id="sinusoid-phase-shift" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5,
          <div key={'unit-phaseShift'} dangerouslySetInnerHTML={{ __html: demoUnits.phaseShift }} />,
          `Factoring $B$ out of the argument makes the shift readable without dividing.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="phase-shift-before-after"
            title="Phase shift of y = sin(2x − π)"
            source="/trigonometry/graphs"
            before={"The section's example in its two written forms. The graph above shows where the cycle starts; the two panels show which form lets you read that position off."}
            after={"In general, $A\\sin(Bx - C) + D$ factors to $A\\sin\\left(B\\left(x - \\frac{C}{B}\\right)\\right) + D$, so the number inside the bracket is the phase shift $\\frac{C}{B}$."}
          >
            <BeforeAfter
              data={phaseShiftBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },

    // obj9: prose + A/B/C/D parameter card (synthesizes obj6-obj9)
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-sinusoid-midline'} id="sinusoid-midline" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule6,
          <div key={'unit-verticalShift'} dangerouslySetInnerHTML={{ __html: demoUnits.verticalShift }} />,
          `With the midline located, the maximum and minimum follow immediately as $D + |A|$ and $D - |A|$.`,
          <DiagramFrame
            key={'feature-matrix-graphs-vertical-shift-midline-matrix'}
            id="graphs-vertical-shift-midline-matrix"
            title="Vertical Shift and Midline"
            source="/trigonometry/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
        ]
    },

    // obj10: prose + equation-from-graph procedure table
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
            current={'/trigonometry/graphs'}
          />,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <div key={'unit-equationFromGraph'} dangerouslySetInnerHTML={{ __html: demoUnits.equationFromGraph }} />,
          `Reading in this order matters: the amplitude cannot be computed until the midline is known.`,
          <DiagramFrame
            key={'procedure-equation-from-graph'}
            id="equation-from-graph-steps"
            title="Reading an Equation off a Graph in Five Steps"
            source="/trigonometry/graphs"
            related={false}
          >
            <ProcedureV2 data={equationFromGraphStages} variant="stages" />
          </DiagramFrame>,
        ]
    },

    // obj11: prose + key-point y-value pattern table
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <div key={'unit-keyPoints'} dangerouslySetInnerHTML={{ __html: demoUnits.keyPoints }} />,
          `The same five-point skeleton works for cosine and tangent; only the pattern of heights changes.`,
          <DiagramFrame
            key={'feature-matrix-graphs-graphing-hand-key-point-matrix'}
            id="graphs-graphing-hand-key-point-matrix"
            title="Graphing by Hand: The Key-Point Method"
            source="/trigonometry/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
          `The five key points of the example, plotted and joined: one period of $y = -2\\sin\\left(\\frac{\\pi}{3}x - \\frac{\\pi}{6}\\right) + 1$ from $x = \\frac{1}{2}$ to $x = \\frac{13}{2}$, with the midline crossings, the minimum at $(2, -1)$ and the maximum at $(5, 3)$.`,
          <DiagramFrame
            key={'obj11-profile'}
            id="transformed-sine-profile"
            title="Profile of a transformed sine"
            source="/trigonometry/graphs"
          >
            <FunctionAnalysis data={sineKeyPointProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `Because $A$ is negative, the curve dips below the midline first and rises above it second, the reverse of a plain sine. The two strips show that order at a glance, and the rows hold the four numbers that fixed every point: amplitude, period, phase shift and midline.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to graph a sine or cosine function](!/trigonometry/methods/graph-sine-cosine) →@`,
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
            id="graph-formula-summary"
            title="Formulas for trigonometric graphs"
            source="/trigonometry/graphs"
            related={{ href: '/trigonometry/formulas', label: 'All trigonometry formulas' }}
          
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            id="trig-graph-pitfalls"
            title="Common pitfalls with trigonometric graphs"
            source="/trigonometry/graphs"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Graphs</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/graphs" />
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