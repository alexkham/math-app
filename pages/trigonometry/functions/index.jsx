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
//     'trigonometric functions',
//     'sine function',
//     'cosine function',
//     'tangent function',
//     'cosecant function',
//     'secant function',
//     'cotangent function',
//     'reciprocal trig identities',
//     'quotient identities trigonometry',
//     'domain and range trig functions',
//     'evaluating trig functions',
//     'unit circle trig values',
//     'finding all six trig values',
//     'odd even trig functions'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What are the six trigonometric functions?",
//       answer: "The six trigonometric functions are sine, cosine, tangent, cosecant, secant, and cotangent. Sine and cosine are the fundamental pair, defined as the y-coordinate and x-coordinate of a point on the unit circle. Tangent is the ratio sin/cos. Cosecant, secant, and cotangent are the reciprocals of sine, cosine, and tangent respectively."
//     },
//     obj2: {
//       question: "What is the domain and range of sine and cosine?",
//       answer: "Both sine and cosine have a domain of all real numbers and a range of [-1, 1]. Every real number corresponds to a position on the unit circle, so both functions are defined everywhere. Their outputs are bounded because coordinates on a unit circle never exceed 1 or fall below -1."
//     },
//     obj3: {
//       question: "How do you evaluate a trigonometric function at any angle?",
//       answer: "Follow four steps: reduce the angle to a standard range using coterminal angles, identify which quadrant the angle is in, find the reference angle (the acute angle to the x-axis), then evaluate the function at the reference angle and apply the correct sign based on the quadrant."
//     },
//     obj4: {
//       question: "What are the reciprocal and quotient relationships?",
//       answer: "The reciprocal relationships are csc θ = 1/sin θ, sec θ = 1/cos θ, and cot θ = 1/tan θ. The quotient relationships are tan θ = sin θ/cos θ and cot θ = cos θ/sin θ. These allow any trigonometric expression to be rewritten in terms of sine and cosine alone."
//     },
//     obj5: {
//       question: "How do you find all six trig values from one known value?",
//       answer: "Given one trig function value and the quadrant, use the Pythagorean identity cos²θ + sin²θ = 1 to find the missing sine or cosine. The quadrant determines the sign. Once sine and cosine are known, the remaining four functions follow from the reciprocal and quotient relationships."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Trigonometric Functions",
//       "description": "Learn all six trigonometric functions — sine, cosine, tangent, cosecant, secant, and cotangent — with domain, range, and methods for evaluating at any angle.",
//       "url": "https://www.learnmathclass.com/trigonometry/functions",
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
//         "name": "Trigonometric Functions"
//       },
//       "teaches": [
//         "Sine and cosine as unit circle coordinates",
//         "Tangent as the ratio of sine to cosine and as slope",
//         "Cosecant, secant, and cotangent as reciprocal functions",
//         "Reciprocal and quotient relationships connecting all six functions",
//         "Domain and range of each trigonometric function",
//         "Evaluating trigonometric functions at any angle using reference angles",
//         "Finding all six function values from one known value and the quadrant"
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
//           "name": "Trigonometric Functions",
//           "item": "https://www.learnmathclass.com/trigonometry/functions"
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

//   // obj7 — aggregation: reciprocal and quotient identities connecting the six functions
//   const obj7Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Identity type</th>
//       <th style="${tableHeaders.aggregation}">Statement</th>
//       <th style="${tableHeaders.aggregation}">Pair / use</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csc θ = 1 ⁄ sin θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ · csc θ = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec θ = 1 ⁄ cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos θ · sec θ = 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cot θ = 1 ⁄ tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ · cot θ = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = sin θ ⁄ cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">base ratio defining tangent</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
//       <td style="padding: 12px 15px; color: #34495e;">cot θ = cos θ ⁄ sin θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">equivalent to 1 ⁄ tan θ</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: domain and range of all six functions
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function</th>
//       <th style="${tableHeaders.aggregation}">Domain &nbsp;(where defined)</th>
//       <th style="${tableHeaders.aggregation}">Range &nbsp;(possible outputs)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, &nbsp;1]</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, &nbsp;1]</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ π ⁄ 2 + nπ &nbsp;(where cos θ = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cot θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ nπ &nbsp;(where sin θ = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ π ⁄ 2 + nπ &nbsp;(where cos θ = 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, &nbsp;−1] ∪ [1, &nbsp;∞)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">θ ≠ nπ &nbsp;(where sin θ = 0)</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−∞, &nbsp;−1] ∪ [1, &nbsp;∞)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: quadrant signs (paired reciprocals share signs)
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 80%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">sin θ &amp; csc θ</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">cos θ &amp; sec θ</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">tan θ &amp; cot θ</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I &nbsp;(0 &lt; θ &lt; π ⁄ 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II &nbsp;(π ⁄ 2 &lt; θ &lt; π)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III &nbsp;(π &lt; θ &lt; 3π ⁄ 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV &nbsp;(3π ⁄ 2 &lt; θ &lt; 2π)</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary: capstone six-function character (definition, period, parity, zeros/asymptotes)
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Function</th>
//       <th style="${tableHeaders.summary}">Unit-circle definition</th>
//       <th style="${tableHeaders.summary}">Period</th>
//       <th style="${tableHeaders.summary}">Parity</th>
//       <th style="${tableHeaders.summary}">Zeros &nbsp;/ &nbsp;Vertical asymptotes</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-coordinate on the unit circle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = nπ; &nbsp;no asymptotes</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-coordinate on the unit circle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = π ⁄ 2 + nπ; &nbsp;no asymptotes</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ ⁄ cos θ &nbsp;= slope of the terminal side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = nπ; &nbsp;asymptotes at θ = π ⁄ 2 + nπ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cot θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos θ ⁄ sin θ &nbsp;= 1 ⁄ tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = π ⁄ 2 + nπ; &nbsp;asymptotes at θ = nπ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no zeros; &nbsp;asymptotes at θ = π ⁄ 2 + nπ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">1 ⁄ sin θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">2π</td>
//       <td style="padding: 12px 15px; color: #34495e;">odd</td>
//       <td style="padding: 12px 15px; color: #34495e;">no zeros; &nbsp;asymptotes at θ = nπ</td>
//     </tr>
//   </tbody>
// </table>
// `

// //     const sectionsContent={

// //   obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## The Six Functions
 
// // - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
// // - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
// // - [Tangent](!/trigonometry/definitions#tangent) — ratio $\\frac{\\sin\\theta}{\\cos\\theta}$, the slope of the terminal side
// // - [Cosecant](!/trigonometry/definitions#cosecant) — reciprocal of sine
// // - [Secant](!/trigonometry/definitions#secant) — reciprocal of cosine
// // - [Cotangent](!/trigonometry/definitions#cotangent) — reciprocal of tangent
 
// // ## Supporting Concepts
 
// // - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of two sides of a right triangle
// // - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ that defines the functions for all angles
// // - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals

// // ## Formulas Used 

// // ## Reciprocal Identities
 
// // - [Cosecant Reciprocal Identity](!/trigonometry/formulas#cosecant_reciprocal_identity) — $\\csc\\theta = \\frac{1}{\\sin\\theta}$
// // - [Secant Reciprocal Identity](!/trigonometry/formulas#secant_reciprocal_identity) — $\\sec\\theta = \\frac{1}{\\cos\\theta}$
// // - [Cotangent Reciprocal Identity](!/trigonometry/formulas#cotangent_reciprocal_identity) — $\\cot\\theta = \\frac{1}{\\tan\\theta}$
 
// // ## Quotient Identities
 
// // - [Tangent Quotient Identity](!/trigonometry/formulas#tangent_quotient_identity) — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$
// // - [Cotangent Quotient Identity](!/trigonometry/formulas#cotangent_quotient_identity) — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$

// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },
 
// //      obj1: {
// //     title: `The Sine Function`,
// //     content: `The sine function assigns to each real number $\\theta$ the $y$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// // $$\\sin(\\theta) = y\\text{-coordinate of the point at angle }\\theta$$

// // Its domain is the entire real line — every real number corresponds to a position on the unit circle, so $\\sin(\\theta)$ is defined for all $\\theta \\in (-\\infty, \\infty)$. Its range is the closed interval $[-1, 1]$, since the $y$-coordinate of a point on a unit circle can never exceed 1 or fall below $-1$.

// // The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — that is, at $\\theta = n\\pi$ for every integer $n$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$. It reaches its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ (the top of the circle) and its minimum value of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ (the bottom of the circle).

// // Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

// // Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function on the unit circle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Cosine Function`,
// //     content: `The cosine function assigns to each real number $\\theta$ the $x$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// // $$\\cos(\\theta) = x\\text{-coordinate of the point at angle }\\theta$$

// // Its domain is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

// // Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

// // On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

// // The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Tangent Function`,
// //     content: `Tangent is defined as the ratio of sine to cosine:

// // $$\\tan(\\theta) = \\frac{\\sin(\\theta)}{\\cos(\\theta)} = \\frac{y}{x}$$

// // where $(x, y)$ is the point on the [unit circle](!/trigonometry/unit-circle) at angle $\\theta$. This ratio is undefined whenever $\\cos(\\theta) = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

// // The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

// // $$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// // The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

// // Tangent is periodic with period $\\pi$ — half the period of sine and cosine. This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

// // Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).

// // Geometrically, $\\tan(\\theta)$ measures the slope of the terminal side of $\\theta$. A line from the origin to $(\\cos\\theta, \\sin\\theta)$ has slope $\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. This interpretation connects trigonometry to coordinate geometry and explains why tangent is undefined for vertical lines (slope is undefined when the run is zero).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Cosecant Function`,
// //     content: `Cosecant is the reciprocal of sine:

// // $$\\csc(\\theta) = \\frac{1}{\\sin(\\theta)}$$

// // It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

// // The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. Cosecant can never take a value between $-1$ and $1$. It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

// // Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

// // In [right triangle trigonometry](!/trigonometry/right-triangle), cosecant equals hypotenuse over opposite — a ratio that is always greater than 1 for acute angles, since the hypotenuse exceeds every leg. The general function preserves this: the absolute value of cosecant is always at least 1.

// // Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (as the derivative of $-\\cot\\theta$ and in various integrals).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Secant Function`,
// //     content: `Secant is the reciprocal of cosine:

// // $$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$$

// // It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

// // The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

// // Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.

// // The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and in the integral of $\\sec\\theta\\tan\\theta$.

// // In the [right triangle](!/trigonometry/right-triangle) context, secant equals hypotenuse over adjacent — the reciprocal of the cosine ratio. Like cosecant, secant always has absolute value at least 1, reflecting the fact that the hypotenuse always exceeds any leg in a right triangle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Cotangent Function`,
// //     content: `Cotangent is defined as the ratio of cosine to sine, or equivalently as the reciprocal of tangent:

// // $$\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)} = \\frac{1}{\\tan(\\theta)}$$

// // It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

// // The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

// // Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

// // On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

// // Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. In the [right triangle](!/trigonometry/right-triangle), it equals adjacent over opposite — the reciprocal of the tangent ratio. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Reciprocal and Quotient Relationships`,
// //     content: `The six trigonometric functions are not independent — they are connected by a network of algebraic relationships that reduce all six to just two: sine and cosine. Every other function is expressible in terms of these two.

// // The reciprocal relationships:

// // $$\\csc\\theta = \\frac{1}{\\sin\\theta}, \\quad \\sec\\theta = \\frac{1}{\\cos\\theta}, \\quad \\cot\\theta = \\frac{1}{\\tan\\theta}$$

// // The quotient relationships:

// // $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}, \\quad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$$

// // Combining reciprocal and quotient relationships, any expression involving the six functions can be rewritten purely in terms of $\\sin\\theta$ and $\\cos\\theta$. For example, $\\sec\\theta\\tan\\theta = \\frac{1}{\\cos\\theta} \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta}$. This conversion strategy — "write everything in sine and cosine" — is one of the most reliable first steps when simplifying trigonometric expressions or proving [identities](!/trigonometry/identities).

// // The relationships also imply that the six functions naturally pair off. Sine and cosecant are reciprocals. Cosine and secant are reciprocals. Tangent and cotangent are reciprocals. Within each pair, the product is always 1:

// // $$\\sin\\theta \\cdot \\csc\\theta = 1, \\quad \\cos\\theta \\cdot \\sec\\theta = 1, \\quad \\tan\\theta \\cdot \\cot\\theta = 1$$

// // These hold at every point where both functions in the pair are defined. They are among the simplest of the trigonometric [identities](!/trigonometry/identities), but their utility is pervasive.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Domain and Range Summary`,
// //     content: `The domains and ranges of all six functions follow from their definitions and from the geometry of the [unit circle](!/trigonometry/unit-circle). Sine and cosine, being coordinates of a point on the unit circle, are defined for all real inputs and confined to $[-1, 1]$. The remaining four functions involve division by sine or cosine (or both), so they are undefined wherever the relevant denominator is zero.

// // **Sine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// // **Cosine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// // **Tangent**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// // **Cotangent**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// // **Secant**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// // **Cosecant**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// // Several patterns are worth noting. Tangent and secant share the same excluded points — both are undefined where $\\cos\\theta = 0$. Cotangent and cosecant share their excluded points — both are undefined where $\\sin\\theta = 0$. Tangent and cotangent have range $(-\\infty, \\infty)$, meaning any real number is a valid output. Secant and cosecant cannot produce values between $-1$ and $1$ — their outputs are always at least 1 in absolute value. These constraints on range directly affect what [equations](!/trigonometry/equations) have solutions: $\\sin(x) = 2$ has none (since $2 \\notin [-1, 1]$), and $\\csc(x) = 0.5$ has none (since $0.5 \\notin (-\\infty, -1] \\cup [1, \\infty)$).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Evaluating Trigonometric Functions at Any Angle`,
// //     content: `The procedure for evaluating a trigonometric function at any angle combines three components: coterminal reduction, reference angle computation, and quadrant-based sign assignment.

// // **Step 1: Reduce to a standard range.** If the angle exceeds $360°$ (or $2\\pi$), or if it is negative, find a coterminal angle in $[0°, 360°)$ or $[0, 2\\pi)$ by adding or subtracting full rotations. For example, $\\sin(750°) = \\sin(750° - 2 \\times 360°) = \\sin(30°)$.

// // **Step 2: Identify the quadrant.** Determine which quadrant the angle falls in (or whether it is a quadrantal angle lying on an axis). This determines the sign of the function value.

// // **Step 3: Find the reference angle.** Compute the acute angle between the terminal side and the $x$-axis. The reference angle identifies which set of exact values (from the [special right triangles](!/trigonometry/right-triangle)) to use.

// // **Step 4: Evaluate and assign the sign.** Look up the function value at the reference angle, then apply the sign from Step 2.

// // Example: evaluate $\\cos\\left(\\frac{7\\pi}{4}\\right)$.

// // The angle $\\frac{7\\pi}{4}$ is in $[0, 2\\pi)$, so no coterminal reduction is needed. It lies in Quadrant IV (since $\\frac{3\\pi}{2} < \\frac{7\\pi}{4} < 2\\pi$). The reference angle is $2\\pi - \\frac{7\\pi}{4} = \\frac{\\pi}{4}$. Cosine is positive in Quadrant IV. Therefore $\\cos\\left(\\frac{7\\pi}{4}\\right) = +\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.

// // Example: evaluate $\\tan(240°)$.

// // The angle $240°$ is in Quadrant III ($180° < 240° < 270°$). The reference angle is $240° - 180° = 60°$. Tangent is positive in Quadrant III (both sine and cosine are negative, and a negative divided by a negative is positive). Therefore $\\tan(240°) = +\\tan(60°) = \\sqrt{3}$.

// // This procedure works uniformly for every angle and every function. For non-standard angles — those whose reference angle is not $30°$, $45°$, or $60°$ — a calculator is needed for the reference angle evaluation, but the sign-determination step remains the same.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Finding All Function Values from One Known Value`,
// //     content: `A common task in trigonometry is: given the value of one trigonometric function and the quadrant of the angle, find the values of all six functions. The Pythagorean identity and the reciprocal/quotient relationships make this possible.

// // Suppose $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is in Quadrant II. The Pythagorean identity gives:

// // $$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$$

// // So $\\cos\\theta = \\pm\\frac{4}{5}$. Since $\\theta$ is in Quadrant II, where cosine is negative: $\\cos\\theta = -\\frac{4}{5}$.

// // From here, the remaining four functions follow:

// // $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$$

// // $$\\cot\\theta = \\frac{1}{\\tan\\theta} = -\\frac{4}{3}$$

// // $$\\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{5}{4}$$

// // $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{5}{3}$$

// // The quadrant information is essential. Without it, $\\cos\\theta$ could be $+\\frac{4}{5}$ or $-\\frac{4}{5}$, and half the remaining values would change sign. The Pythagorean identity determines the magnitude; the quadrant determines the sign.

// // This process also works starting from tangent. If $\\tan\\theta = -\\frac{7}{24}$ and $\\cos\\theta > 0$ (placing $\\theta$ in Quadrant IV), then a right triangle with legs 7 and 24 has hypotenuse $\\sqrt{7^2 + 24^2} = 25$. In Quadrant IV, sine is negative and cosine is positive, so $\\sin\\theta = -\\frac{7}{25}$ and $\\cos\\theta = \\frac{24}{25}$. The reciprocals and remaining ratios follow immediately.

// // The technique extends to starting from secant, cosecant, or cotangent — the Pythagorean [identities](!/trigonometry/identities) $1 + \\tan^2\\theta = \\sec^2\\theta$ and $1 + \\cot^2\\theta = \\csc^2\\theta$ play the analogous role.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     obj11:{
// //       title:`Summary: The Six Functions at a Glance`,
// //       content:`The six trigonometric functions share a common origin on the unit circle but differ in period, parity, and the locations where they vanish or diverge. The capstone table below collects these defining characteristics side-by-side, making the family resemblances and contrasts visible at one read — sine and cosine bounded and continuous; tangent and cotangent unbounded with the half-period $\\pi$; secant and cosecant unbounded outside $[-1, 1]$ and inheriting their asymptote locations from cosine and sine respectively.`,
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

//   obj0: {
//     title: `Key Terms`,
//     content: `
// ## The Six Functions
 
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
// - [Tangent](!/trigonometry/definitions#tangent) — ratio $\\frac{\\sin\\theta}{\\cos\\theta}$, the slope of the terminal side
// - [Cosecant](!/trigonometry/definitions#cosecant) — reciprocal of sine
// - [Secant](!/trigonometry/definitions#secant) — reciprocal of cosine
// - [Cotangent](!/trigonometry/definitions#cotangent) — reciprocal of tangent
 
// ## Supporting Concepts
 
// - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of two sides of a right triangle
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ that defines the functions for all angles
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals

// ## Formulas Used 

// ## Reciprocal Identities
 
// - [Cosecant Reciprocal Identity](!/trigonometry/formulas#cosecant_reciprocal_identity) — $\\csc\\theta = \\frac{1}{\\sin\\theta}$
// - [Secant Reciprocal Identity](!/trigonometry/formulas#secant_reciprocal_identity) — $\\sec\\theta = \\frac{1}{\\cos\\theta}$
// - [Cotangent Reciprocal Identity](!/trigonometry/formulas#cotangent_reciprocal_identity) — $\\cot\\theta = \\frac{1}{\\tan\\theta}$
 
// ## Quotient Identities
 
// - [Tangent Quotient Identity](!/trigonometry/formulas#tangent_quotient_identity) — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$
// - [Cotangent Quotient Identity](!/trigonometry/formulas#cotangent_quotient_identity) — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },
 
// //      obj1: {
// //     title: `The Sine Function`,
// //     content: `The sine function assigns to each real number $\\theta$ the $y$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// // $$\\sin(\\theta) = y\\text{-coordinate of the point at angle }\\theta$$

// // Its domain is the entire real line — every real number corresponds to a position on the unit circle, so $\\sin(\\theta)$ is defined for all $\\theta \\in (-\\infty, \\infty)$. Its range is the closed interval $[-1, 1]$, since the $y$-coordinate of a point on a unit circle can never exceed 1 or fall below $-1$.

// // The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — that is, at $\\theta = n\\pi$ for every integer $n$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$. It reaches its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ (the top of the circle) and its minimum value of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ (the bottom of the circle).

// // Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

// // Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function on the unit circle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },



// obj1: {
//     title: `The Sine Function`,
//     content: `In a right triangle, the sine of an acute angle $\\theta$ is the ratio of the side opposite to $\\theta$ to the hypotenuse:

// @academic[formula_callout:Sine Definition
// $$\\sin\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{hypotenuse}}$$
// /trigonometry/formulas#sine_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// This ratio is bounded above by 1 (the hypotenuse is always the longest side) and is positive for any acute angle. The right-triangle definition is restricted to $0 < \\theta < \\frac{\\pi}{2}$; the [unit circle](!/trigonometry/unit-circle) extends the function to every real number by reinterpreting $\\sin\\theta$ as the $y$-coordinate of the point on the circle at angle $\\theta$.

// Once extended, the domain of sine becomes the entire real line, and its range is the closed interval $[-1, 1]$. The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — at $\\theta = n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ and its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$.

// Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

// Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },



// //   obj2: {
// //     title: `The Cosine Function`,
// //     content: `The cosine function assigns to each real number $\\theta$ the $x$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// // $$\\cos(\\theta) = x\\text{-coordinate of the point at angle }\\theta$$

// // Its domain is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

// // Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

// // On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

// // The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
  
// obj2: {
//     title: `The Cosine Function`,
//     content: `In a right triangle, the cosine of an acute angle $\\theta$ is the ratio of the side adjacent to $\\theta$ to the hypotenuse:

// @academic[formula_callout:Cosine Definition
// $$\\cos\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{hypotenuse}}$$
// /trigonometry/formulas#cosine_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Like sine, this ratio is bounded above by 1 and positive for any acute angle. The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$; the [unit circle](!/trigonometry/unit-circle) extends cosine to every real number by reinterpreting $\\cos\\theta$ as the $x$-coordinate of the point on the circle at angle $\\theta$.

// Once extended, the domain of cosine is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

// Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

// On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

// The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },


// // obj3: {
// //     title: `The Tangent Function`,
// //     content: `Tangent is defined as the ratio of sine to cosine:

// // $$\\tan(\\theta) = \\frac{\\sin(\\theta)}{\\cos(\\theta)} = \\frac{y}{x}$$

// // where $(x, y)$ is the point on the [unit circle](!/trigonometry/unit-circle) at angle $\\theta$. This ratio is undefined whenever $\\cos(\\theta) = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

// // The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

// // $$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// // The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

// // Tangent is periodic with period $\\pi$ — half the period of sine and cosine. This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

// // Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).

// // Geometrically, $\\tan(\\theta)$ measures the slope of the terminal side of $\\theta$. A line from the origin to $(\\cos\\theta, \\sin\\theta)$ has slope $\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. This interpretation connects trigonometry to coordinate geometry and explains why tangent is undefined for vertical lines (slope is undefined when the run is zero).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Cosecant Function`,
// //     content: `Cosecant is the reciprocal of sine:

// // $$\\csc(\\theta) = \\frac{1}{\\sin(\\theta)}$$

// // It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

// // The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. Cosecant can never take a value between $-1$ and $1$. It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

// // Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

// // In [right triangle trigonometry](!/trigonometry/right-triangle), cosecant equals hypotenuse over opposite — a ratio that is always greater than 1 for acute angles, since the hypotenuse exceeds every leg. The general function preserves this: the absolute value of cosecant is always at least 1.

// // Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (as the derivative of $-\\cot\\theta$ and in various integrals).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `The Secant Function`,
// //     content: `Secant is the reciprocal of cosine:

// // $$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$$

// // It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

// // The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

// // Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.

// // The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and in the integral of $\\sec\\theta\\tan\\theta$.

// // In the [right triangle](!/trigonometry/right-triangle) context, secant equals hypotenuse over adjacent — the reciprocal of the cosine ratio. Like cosecant, secant always has absolute value at least 1, reflecting the fact that the hypotenuse always exceeds any leg in a right triangle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The Cotangent Function`,
// //     content: `Cotangent is defined as the ratio of cosine to sine, or equivalently as the reciprocal of tangent:

// // $$\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)} = \\frac{1}{\\tan(\\theta)}$$

// // It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

// // The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

// // Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

// // On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

// // Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. In the [right triangle](!/trigonometry/right-triangle), it equals adjacent over opposite — the reciprocal of the tangent ratio. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },

// obj3: {
//     title: `The Tangent Function`,
//     content: `In a right triangle, the tangent of an acute angle $\\theta$ is the ratio of the side opposite to $\\theta$ to the side adjacent to $\\theta$:

// @academic[formula_callout:Tangent Definition
// $$\\tan\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{side adjacent to }\\theta}$$
// /trigonometry/formulas#tangent_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended to all angles via the [unit circle](!/trigonometry/unit-circle), tangent equals $\\frac{y}{x}$ where $(x, y)$ is the point on the circle at angle $\\theta$ — equivalently, $\\frac{\\sin\\theta}{\\cos\\theta}$. Geometrically, this is the slope of the terminal side of $\\theta$.

// This ratio is undefined whenever $\\cos\\theta = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

// The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

// $$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

// Tangent is periodic with period $\\pi$ — half the period of sine and cosine. This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

// Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   obj4: {
//     title: `The Cosecant Function`,
//     content: `In a right triangle, the cosecant of an acute angle $\\theta$ is the ratio of the hypotenuse to the side opposite to $\\theta$:

// @academic[formula_callout:Cosecant Definition
// $$\\csc\\theta = \\frac{\\text{hypotenuse}}{\\text{side opposite to }\\theta}$$
// /trigonometry/formulas#cosecant_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), cosecant is the reciprocal of sine: $\\csc\\theta = \\frac{1}{\\sin\\theta}$.

// It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

// The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. Cosecant can never take a value between $-1$ and $1$. It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

// Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

// For acute angles, the right-triangle definition always gives a value greater than 1, since the hypotenuse exceeds every other side. The general function preserves this: the absolute value of cosecant is always at least 1.

// Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (as the derivative of $-\\cot\\theta$ and in various integrals).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },


//   obj5: {
//     title: `The Secant Function`,
//     content: `In a right triangle, the secant of an acute angle $\\theta$ is the ratio of the hypotenuse to the side adjacent to $\\theta$:

// @academic[formula_callout:Secant Definition
// $$\\sec\\theta = \\frac{\\text{hypotenuse}}{\\text{side adjacent to }\\theta}$$
// /trigonometry/formulas#secant_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), secant is the reciprocal of cosine: $\\sec\\theta = \\frac{1}{\\cos\\theta}$.

// It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

// The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

// Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.

// The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and in the integral of $\\sec\\theta\\tan\\theta$.

// For acute angles, the right-triangle definition always gives a value greater than 1, reflecting that the hypotenuse exceeds any other side. Like cosecant, secant always has absolute value at least 1.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },



//   obj6: {
//     title: `The Cotangent Function`,
//     content: `In a right triangle, the cotangent of an acute angle $\\theta$ is the ratio of the side adjacent to $\\theta$ to the side opposite to $\\theta$:

// @academic[formula_callout:Cotangent Definition
// $$\\cot\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{side opposite to }\\theta}$$
// /trigonometry/formulas#cotangent_definition]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), cotangent equals $\\frac{x}{y}$ where $(x, y)$ is the point on the circle at angle $\\theta$ — equivalently, $\\frac{\\cos\\theta}{\\sin\\theta}$ or the reciprocal $\\frac{1}{\\tan\\theta}$.

// It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

// The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

// Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

// On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

// Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Trigonometric Function Notation`,
//     lead: `Three conventions the six function pages lean on without pausing: the exponent that rides on the function name, the integer qualifier that turns one formula into a family, and the two step-sizes those families come in.`,
//     inherited: `The abbreviations $\\sin$ through $\\cot$ are owned by the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$ and bare-number radians by [angle measure](!/trigonometry/degrees-radians#notation); the interval and union marks of **Domain and Range Summary** below belong to [expressing domains](!/functions/domain#2).`,
//     entries: [
//       {
//         id: 'sin-squared',
//         tex: `$\\sin^2\\theta$`,
//         read: `sine squared theta`,
//         means: `Power-position shorthand: $\\sin^2\\theta$ means $(\\sin\\theta)^2$ — square the value, never the angle. The exponent rides on the function name to spare a pair of brackets, a habit born in identity-heavy work.`,
//         cases: `Any positive power works the same — $\\sin^3\\theta$, $\\sec^2\\theta$; squaring the angle needs explicit brackets, $\\sin(\\theta^2)$; calculus texts often revert to $(\\sin x)^2$ where the compact form gets risky.`,
//         confusedWith: `$\\sin^{-1}$. The one exponent the convention does not cover: $\\sin^{-1}x$ is the inverse function, not a reciprocal — the collision [inverse functions](!/trigonometry/inverse-functions#6) untangles.`,
//       },
//       {
//         id: 'n-in-z',
//         tex: `$n \\in \\mathbb{Z}$`,
//         read: `n an integer`,
//         means: `The standing qualifier that turns one formula into an infinite family: whatever precedes it holds for every integer value of $n$ at once. The membership sign and $\\mathbb{Z}$ are [set-theory marks](!/math-symbols/set-theory) on loan.`,
//         cases: `Attached after a comma to domain exclusions here — $\\theta \\neq \\frac{\\pi}{2} + n\\pi$, $n \\in \\mathbb{Z}$; the same device enumerates the general solutions of [equations](!/trigonometry/equations). "For every integer $n$", written in words, is the same statement.`,
//         confusedWith: `An unknown to solve for. Each choice of $n$ names one member of the family — dropping the qualifier silently collapses infinitely many angles into one.`,
//       },
//       {
//         id: 'pi-families',
//         tex: `$n\\pi$ · $\\frac{\\pi}{2} + n\\pi$`,
//         read: `integer multiples of pi; odd multiples of pi over two`,
//         means: `The two exclusion families of the quotient and reciprocal functions: $\\sin\\theta = 0$ exactly at $n\\pi$, $\\cos\\theta = 0$ exactly at $\\frac{\\pi}{2} + n\\pi$ — the asymptote lists running through **The Tangent Function** to **The Cotangent Function** above.`,
//         cases: `The coefficient on $n$ is the message: $+\\, n\\pi$ steps by half turns, $+\\, 2n\\pi$ by full turns — tangent's period-$\\pi$ facts use the first, sine's period-$2\\pi$ facts the second.`,
//         confusedWith: `Each other. $\\frac{\\pi}{2} + 2n\\pi$ (tops of the circle only) and $\\frac{\\pi}{2} + n\\pi$ (every vertical crossing) differ by half their points — misreading the step size names the wrong set.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },



//   obj7: {
//     title: `Reciprocal and Quotient Relationships`,
//     content: `The six trigonometric functions are not independent — they are connected by a network of algebraic relationships that reduce all six to just two: sine and cosine. Every other function is expressible in terms of these two.

// The reciprocal relationships:

// @academic[formula_callout:Cosecant Reciprocal Identity
// $$\\csc\\theta = \\frac{1}{\\sin\\theta}$$
// /trigonometry/formulas#cosecant_reciprocal_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Secant Reciprocal Identity
// $$\\sec\\theta = \\frac{1}{\\cos\\theta}$$
// /trigonometry/formulas#secant_reciprocal_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Cotangent Reciprocal Identity
// $$\\cot\\theta = \\frac{1}{\\tan\\theta}$$
// /trigonometry/formulas#cotangent_reciprocal_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// The quotient relationships:

// @academic[formula_callout:Tangent Quotient Identity
// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$$
// /trigonometry/formulas#tangent_quotient_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Cotangent Quotient Identity
// $$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$$
// /trigonometry/formulas#cotangent_quotient_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Combining reciprocal and quotient relationships, any expression involving the six functions can be rewritten purely in terms of $\\sin\\theta$ and $\\cos\\theta$. For example, $\\sec\\theta\\tan\\theta = \\frac{1}{\\cos\\theta} \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta}$. This conversion strategy — "write everything in sine and cosine" — is one of the most reliable first steps when simplifying trigonometric expressions or proving [identities](!/trigonometry/identities).

// The relationships also imply that the six functions naturally pair off. Sine and cosecant are reciprocals. Cosine and secant are reciprocals. Tangent and cotangent are reciprocals. Within each pair, the product is always 1:

// $$\\sin\\theta \\cdot \\csc\\theta = 1, \\quad \\cos\\theta \\cdot \\sec\\theta = 1, \\quad \\tan\\theta \\cdot \\cot\\theta = 1$$

// These hold at every point where both functions in the pair are defined. They are among the simplest of the trigonometric [identities](!/trigonometry/identities), but their utility is pervasive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Domain and Range Summary`,
//     content: `The domains and ranges of all six functions follow from their definitions and from the geometry of the [unit circle](!/trigonometry/unit-circle). Sine and cosine, being coordinates of a point on the unit circle, are defined for all real inputs and confined to $[-1, 1]$. The remaining four functions involve division by sine or cosine (or both), so they are undefined wherever the relevant denominator is zero.

// **Sine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// **Cosine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// **Tangent**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// **Cotangent**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// **Secant**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// **Cosecant**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// Several patterns are worth noting. Tangent and secant share the same excluded points — both are undefined where $\\cos\\theta = 0$. Cotangent and cosecant share their excluded points — both are undefined where $\\sin\\theta = 0$. Tangent and cotangent have range $(-\\infty, \\infty)$, meaning any real number is a valid output. Secant and cosecant cannot produce values between $-1$ and $1$ — their outputs are always at least 1 in absolute value. These constraints on range directly affect what [equations](!/trigonometry/equations) have solutions: $\\sin(x) = 2$ has none (since $2 \\notin [-1, 1]$), and $\\csc(x) = 0.5$ has none (since $0.5 \\notin (-\\infty, -1] \\cup [1, \\infty)$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Evaluating Trigonometric Functions at Any Angle`,
//     content: `The procedure for evaluating a trigonometric function at any angle combines three components: coterminal reduction, reference angle computation, and quadrant-based sign assignment.

// **Step 1: Reduce to a standard range.** If the angle exceeds $360°$ (or $2\\pi$), or if it is negative, find a coterminal angle in $[0°, 360°)$ or $[0, 2\\pi)$ by adding or subtracting full rotations. For example, $\\sin(750°) = \\sin(750° - 2 \\times 360°) = \\sin(30°)$.

// **Step 2: Identify the quadrant.** Determine which quadrant the angle falls in (or whether it is a quadrantal angle lying on an axis). This determines the sign of the function value.

// **Step 3: Find the reference angle.** Compute the acute angle between the terminal side and the $x$-axis. The reference angle identifies which set of exact values (from the [special right triangles](!/trigonometry/right-triangle)) to use.

// **Step 4: Evaluate and assign the sign.** Look up the function value at the reference angle, then apply the sign from Step 2.

// Example: evaluate $\\cos\\left(\\frac{7\\pi}{4}\\right)$.

// The angle $\\frac{7\\pi}{4}$ is in $[0, 2\\pi)$, so no coterminal reduction is needed. It lies in Quadrant IV (since $\\frac{3\\pi}{2} < \\frac{7\\pi}{4} < 2\\pi$). The reference angle is $2\\pi - \\frac{7\\pi}{4} = \\frac{\\pi}{4}$. Cosine is positive in Quadrant IV. Therefore $\\cos\\left(\\frac{7\\pi}{4}\\right) = +\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.

// Example: evaluate $\\tan(240°)$.

// The angle $240°$ is in Quadrant III ($180° < 240° < 270°$). The reference angle is $240° - 180° = 60°$. Tangent is positive in Quadrant III (both sine and cosine are negative, and a negative divided by a negative is positive). Therefore $\\tan(240°) = +\\tan(60°) = \\sqrt{3}$.

// This procedure works uniformly for every angle and every function. For non-standard angles — those whose reference angle is not $30°$, $45°$, or $60°$ — a calculator is needed for the reference angle evaluation, but the sign-determination step remains the same.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Finding All Function Values from One Known Value`,
//     content: `A common task in trigonometry is: given the value of one trigonometric function and the quadrant of the angle, find the values of all six functions. The Pythagorean identity and the reciprocal/quotient relationships make this possible.

// Suppose $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is in Quadrant II. The Pythagorean identity gives:

// $$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$$

// So $\\cos\\theta = \\pm\\frac{4}{5}$. Since $\\theta$ is in Quadrant II, where cosine is negative: $\\cos\\theta = -\\frac{4}{5}$.

// From here, the remaining four functions follow:

// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$$

// $$\\cot\\theta = \\frac{1}{\\tan\\theta} = -\\frac{4}{3}$$

// $$\\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{5}{4}$$

// $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{5}{3}$$

// The quadrant information is essential. Without it, $\\cos\\theta$ could be $+\\frac{4}{5}$ or $-\\frac{4}{5}$, and half the remaining values would change sign. The Pythagorean identity determines the magnitude; the quadrant determines the sign.

// This process also works starting from tangent. If $\\tan\\theta = -\\frac{7}{24}$ and $\\cos\\theta > 0$ (placing $\\theta$ in Quadrant IV), then a right triangle with legs 7 and 24 has hypotenuse $\\sqrt{7^2 + 24^2} = 25$. In Quadrant IV, sine is negative and cosine is positive, so $\\sin\\theta = -\\frac{7}{25}$ and $\\cos\\theta = \\frac{24}{25}$. The reciprocals and remaining ratios follow immediately.

// The technique extends to starting from secant, cosecant, or cotangent — the Pythagorean [identities](!/trigonometry/identities) $1 + \\tan^2\\theta = \\sec^2\\theta$ and $1 + \\cot^2\\theta = \\csc^2\\theta$ play the analogous role.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     obj11:{
//       title:`Summary: The Six Functions at a Glance`,
//       content:`The six trigonometric functions share a common origin on the unit circle but differ in period, parity, and the locations where they vanish or diverge. The capstone table below collects these defining characteristics side-by-side, making the family resemblances and contrasts visible at one read — sine and cosine bounded and continuous; tangent and cotangent unbounded with the half-period $\\pi$; secant and cosecant unbounded outside $[-1, 1]$ and inheriting their asymptote locations from cosine and sine respectively.`,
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
//   title: `From Geometric Ratios to Functions of a Real Variable`,
//   content: `In [right triangle trigonometry](!/trigonometry/right-triangle), sine and cosine are ratios — static numbers attached to a specific angle in a specific triangle. On the [unit circle](!/trigonometry/unit-circle), they become coordinates — values that change as the angle sweeps around the circle. The next conceptual step is to treat them as functions: machines that accept any real number as input and return a real number as output, subject to the same analysis applied to polynomial, rational, exponential, or any other class of function.

// This shift in perspective opens up the full toolkit of function analysis. Each of the six trigonometric functions has a domain (where it is defined), a range (what values it can produce), intervals of increase and decrease, symmetry properties, and characteristic behavior near its points of discontinuity. Sine and cosine are defined everywhere and bounded between $-1$ and $1$. Tangent and cotangent are defined everywhere except at regularly spaced asymptotes, and their ranges span all real numbers. Cosecant and secant, as reciprocals of sine and cosine, inherit the zeros of their counterparts as points of undefinedness and are bounded away from zero but unbounded overall. These domains and ranges are not arbitrary — they follow inevitably from the [unit circle](!/trigonometry/unit-circle) definitions and govern every computation involving [graphs](!/trigonometry/graphs), [equations](!/trigonometry/equations), [inequalities](!/trigonometry/inequalities), and [inverse functions](!/trigonometry/inverse-functions).`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj7Table,
//          obj8Table,
//          obj9Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Trigonometric Functions | Learn Math Class",
//         description: "Learn all six trigonometric functions: sine, cosine, tangent, cosecant, secant, and cotangent with domain, range, and evaluation methods for any angle.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/functions",
//          name: "Trigonometric Functions",
//         // Surfaced on the /trigonometry hub via buildSectionData extraction.
//         hubDescription: `Trigonometric functions lie at the heart of trigonometry, originally emerging from the study of right triangles and the unit circle. Today, they serve as indispensable tools in mathematics, especially in calculus, analysis, and mathematical modeling of periodic phenomena.

// The most fundamental functions are the **sine**, **cosine**, and **tangent**, along with their reciprocals **cosecant**, **secant**, and **cotangent**. These form the core set of **basic trigonometric functions**. Other function families — such as inverse, hyperbolic, and complex extensions — also exist and are important in advanced contexts, but this section focuses primarily on the classical real-valued functions and their mathematical behavior.

// This part of the trigonometry module is dedicated to exploring the **analytical structure** of trigonometric functions:

// * **Definitions**: from geometric constructions to analytic formulations via power series and differential equations
// * **Properties**: including periodicity, symmetry, continuity, and boundedness
// * **Identities**: such as angle sum/difference formulas, double-angle identities, and Pythagorean relations
// * **Graphs and Transformations**: visual behaviors and effects of shifts, stretches, and reflections
// * **Equations**: solving trigonometric equations and analyzing their solutions
// * **Mathematical Applications**: their roles in Fourier analysis, differential equations, and linear algebra

// Whether you are analyzing waveforms, studying rotations, or decomposing functions into periodic components, a strong grasp of trigonometric functions provides a powerful mathematical toolkit.`
//       },

//        }
//     }
//    }

// export default function FunctionsPage({seoData,sectionsContent , introContent, obj7Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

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

//     // obj7: prose + reciprocal/quotient identity aggregation table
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

//     // obj8: prose + domain & range aggregation table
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

//     // obj9: prose + quadrant-signs aggregation table (supports the sign-by-quadrant step)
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
//         ]
//     },

//     // obj11: NEW capstone — six-function character card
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Functions</h1>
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
import unitCircleDiagrams from '@/app/components/trigo-calculator/unitCircleDiagrams'
import renderCurveFeatureV3 from '@/app/utils/illustrations/trigonometry/curves/curveFeature.v3'
import renderRelationMap from '@/app/utils/illustrations/trigonometry/relations/relationMap'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="34" cy="40" r="26" fill="none" stroke="#9DB8D6" stroke-width="1"/><line x1="6" y1="40" x2="64" y2="40" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="34" y1="12" x2="34" y2="68" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="34" y1="40" x2="53.91715552109343" y2="23.28752214814998" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round"/><line x1="53.91715552109343" y1="23.28752214814998" x2="53.91715552109343" y2="40" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><line x1="34" y1="40" x2="53.91715552109343" y2="40" stroke="#27500A" stroke-width="1.6" stroke-linecap="round"/><circle cx="53.91715552109343" cy="23.28752214814998" r="2.2" fill="#185FA5"/><text x="56.91715552109343" y="33.64376107407499" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="start" font-style="italic">sin</text><text x="43.95857776054672" y="47" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-style="italic">cos</text><text x="70" y="16" font-family="Georgia,serif" font-size="6.5" fill="#0C447C" text-anchor="end" font-style="italic">tan</text><text x="40" y="77" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">six ratios of one angle</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Reciprocal and Quotient Relationships"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Identity type","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Pair / use","type":"text"}],"items":[{"id":"r1","name":"Reciprocal","values":{"c1":"csc θ = 1 ⁄ sin θ","c2":"sin θ · csc θ = 1"}},{"id":"r2","name":"Reciprocal","values":{"c1":"sec θ = 1 ⁄ cos θ","c2":"cos θ · sec θ = 1"}},{"id":"r3","name":"Reciprocal","values":{"c1":"cot θ = 1 ⁄ tan θ","c2":"tan θ · cot θ = 1"}},{"id":"r4","name":"Quotient","values":{"c1":"tan θ = sin θ ⁄ cos θ","c2":"base ratio defining tangent"}},{"id":"r5","name":"Quotient","values":{"c1":"cot θ = cos θ ⁄ sin θ","c2":"equivalent to 1 ⁄ tan θ"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: The Six Functions at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Unit-circle definition","type":"text"},{"id":"c2","name":"Period","type":"text"},{"id":"c3","name":"Parity","type":"text"},{"id":"c4","name":"Zeros / Vertical asymptotes","type":"text"}],"items":[{"id":"r1","name":"sin θ","values":{"c1":"y-coordinate on the unit circle","c2":"2π","c3":"odd","c4":"zeros at θ = nπ; no asymptotes"}},{"id":"r2","name":"cos θ","values":{"c1":"x-coordinate on the unit circle","c2":"2π","c3":"even","c4":"zeros at θ = π ⁄ 2 + nπ; no asymptotes"}},{"id":"r3","name":"tan θ","values":{"c1":"sin θ ⁄ cos θ = slope of the terminal side","c2":"π","c3":"odd","c4":"zeros at θ = nπ; asymptotes at θ = π ⁄ 2 + nπ"}},{"id":"r4","name":"cot θ","values":{"c1":"cos θ ⁄ sin θ = 1 ⁄ tan θ","c2":"π","c3":"odd","c4":"zeros at θ = π ⁄ 2 + nπ; asymptotes at θ = nπ"}},{"id":"r5","name":"sec θ","values":{"c1":"1 ⁄ cos θ","c2":"2π","c3":"even","c4":"no zeros; asymptotes at θ = π ⁄ 2 + nπ"}},{"id":"r6","name":"csc θ","values":{"c1":"1 ⁄ sin θ","c2":"2π","c3":"odd","c4":"no zeros; asymptotes at θ = nπ"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Domain and Range Summary"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Domain (where defined)","type":"text"},{"id":"c2","name":"Range (possible outputs)","type":"text"}],"items":[{"id":"r1","name":"sin θ","values":{"c1":"all real θ","c2":"[−1, 1]"}},{"id":"r2","name":"cos θ","values":{"c1":"all real θ","c2":"[−1, 1]"}},{"id":"r3","name":"tan θ","values":{"c1":"θ ≠ π ⁄ 2 + nπ (where cos θ = 0)","c2":"all real numbers"}},{"id":"r4","name":"cot θ","values":{"c1":"θ ≠ nπ (where sin θ = 0)","c2":"all real numbers"}},{"id":"r5","name":"sec θ","values":{"c1":"θ ≠ π ⁄ 2 + nπ (where cos θ = 0)","c2":"(−∞, −1] ∪ [1, ∞)"}},{"id":"r6","name":"csc θ","values":{"c1":"θ ≠ nπ (where sin θ = 0)","c2":"(−∞, −1] ∪ [1, ∞)"}}]};

// CaseGraph 2026-11-12: "The sign in each quadrant" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    general: { label: 'Quadrants', text: 'I $(0, \\frac{\\pi}{2})$, II $(\\frac{\\pi}{2}, \\pi)$, III $(\\pi, \\frac{3\\pi}{2})$, IV $(\\frac{3\\pi}{2}, 2\\pi)$' },
    grid: {
      x0: 0, x1: 2 * Math.PI, y0: -1.6, y1: 1.6,
      axes: [
        { id: 'fn', name: 'Function', options: [
          { id: 'sin', label: '$\\sin\\theta$', sub: 'and $\\csc\\theta$' },
          { id: 'cos', label: '$\\cos\\theta$', sub: 'and $\\sec\\theta$' },
          { id: 'tan', label: '$\\tan\\theta$', sub: 'and $\\cot\\theta$' } ] },
        { id: 'sign', name: 'Sign', select: true, options: [
          { id: 'pos', label: 'positive', sign: 1 },
          { id: 'neg', label: 'negative', sign: -1 } ] },
      ],
      layout: { rows: 'fn', cols: 'sign' },
      cells: {
        sin: { f: (x) => Math.sin(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II+  III−  IV−', solution: { pos: 'I, II', neg: 'III, IV' } },
        cos: { f: (x) => Math.cos(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II−  III−  IV+', solution: { pos: 'I, IV', neg: 'II, III' } },
        tan: { f: (x) => Math.tan(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II−  III+  IV−', solution: { pos: 'I, III', neg: 'II, IV' } },
      },
    },
  };


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find all trig values from one given value", href: "/trigonometry/methods/exact-values", desc: "Given $\\sin\\theta$ (or any one value) and the quadrant, find the other five.", level: "composite", here: "#10" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Find trig values with the unit circle", href: "/trigonometry/methods/unit-circle-values", desc: "Any standard angle: reduce it, find the quadrant and reference angle, attach the sign.", level: "composite" },
      { skill: "Evaluate inverse trig functions", href: "/trigonometry/methods/inverse-trig-values", desc: "Find the one angle in the restricted range; compositions with a right triangle.", level: "composite" },
      { skill: "Solve a right triangle", href: "/trigonometry/methods/solve-right-triangle", desc: "Find every missing side and angle from two pieces of information with SOH-CAH-TOA.", level: "composite" },
    ] },
    { title: "Identity methods", items: [
      { skill: "Simplify a trigonometric expression", href: "/trigonometry/identities/methods/simplify-trig-expressions", desc: "Rewrite in sine and cosine, cancel, and recognise a Pythagorean pattern.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/trigonometry/functions')

  const keyWords=[
    'trigonometric functions',
    'sine function',
    'cosine function',
    'tangent function',
    'cosecant function',
    'secant function',
    'cotangent function',
    'reciprocal trig identities',
    'quotient identities trigonometry',
    'domain and range trig functions',
    'evaluating trig functions',
    'unit circle trig values',
    'finding all six trig values',
    'odd even trig functions'
  ]

// FAQ pass 2026-10-31: cut "How do you find all six values from one known
// value?" (restates the h2 Finding All Function Values from One Known Value)
// and "Why do sine and cosine never exceed 1?" (properties asks it, with its
// Boundedness h2). The n question now points at the notation section, which
// holds the answer, instead of "9". Added the origin of the word sine and of
// the names tangent and secant (fact boxes) and tangent as the slope of the
// terminal side (one sentence under The Tangent Function).
const faqQuestions = {
  obj1: {
    question: "Why is secant the reciprocal of cosine and not of sine?",
    answer: "The naming looks crossed but is consistent: secant pairs with cosine and cosecant pairs with sine. The co- prefix travels with the reciprocal, so the function whose name starts with co- on one side has a partner without it on the other. Checking the definition rather than the name avoids the swap.",
    sectionId: "7"
  },
  obj2: {
    question: "Why are tangent and secant undefined at certain angles?",
    answer: "Both have cosine in the denominator, and division by zero is undefined. Cosine is zero at 90 degrees and every half rotation from there, so tangent and secant have vertical asymptotes at exactly those angles. Cotangent and cosecant fail the same way wherever sine is zero instead.",
    sectionId: "8"
  },
  obj3: {
    question: "What does the n in a general solution stand for?",
    answer: "It is not an unknown to solve for. The letter ranges over every integer, negative values included, and each choice names one member of an infinite family of angles. Dropping the qualifier collapses infinitely many solutions into a single one, which is why the phrase \"for all integers n\" has to stay attached.",
    sectionId: "notation"
  },
  obj4: {
    question: "Where does the word sine come from?",
    answer: "From a misreading. Indian astronomers tabulated the half-chord of a circle and called it jyā, a bowstring. Arabic copied the word as jb, written without vowels, and it was later read as jayb, a fold or pocket, which Latin translated as sinus. The half-chord is the vertical leg in the unit circle picture, the same length sine measures today.",
    sectionId: "1"
  },
  obj5: {
    question: "Why are they called tangent and secant?",
    answer: "After two lines on the unit circle. For an acute $\\theta$, the line tangent to the circle at $(1, 0)$ meets the terminal side at height $\\tan\\theta$, and the segment from the centre to that point, part of a secant line, has length $\\sec\\theta$. Thomas Fincke named both in 1583. Their right triangle, with legs $1$ and $\\tan\\theta$ and hypotenuse $\\sec\\theta$, is where $1 + \\tan^2\\theta = \\sec^2\\theta$ comes from.",
    sectionId: "5"
  },
  obj6: {
    question: "Is tangent the slope of the terminal side?",
    answer: "Yes. On the unit circle $\\tan\\theta = \\frac{y}{x}$, rise over run for the line from the origin to the point $(\\cos\\theta, \\sin\\theta)$, which is the slope of the terminal side. At $50°$ the point is about $(0.643, 0.766)$, so $\\tan 50° \\approx 1.192$. As the terminal side turns toward vertical, $x$ shrinks to $0$ and the slope grows without bound; at $90°$ neither the slope nor the tangent exists.",
    sectionId: "3"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometric Functions",
      "description": "Learn all six trigonometric functions — sine, cosine, tangent, cosecant, secant, and cotangent — with domain, range, and methods for evaluating at any angle.",
      "url": "https://www.learnmathclass.com/trigonometry/functions",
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
        "name": "Trigonometric Functions"
      },
      "teaches": [
        "Sine and cosine as unit circle coordinates",
        "Tangent as the ratio of sine to cosine and as slope",
        "Cosecant, secant, and cotangent as reciprocal functions",
        "Reciprocal and quotient relationships connecting all six functions",
        "Domain and range of each trigonometric function",
        "Evaluating trigonometric functions at any angle using reference angles",
        "Finding all six function values from one known value and the quadrant"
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
          "name": "Trigonometric Functions",
          "item": "https://www.learnmathclass.com/trigonometry/functions"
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

  // obj7 — aggregation: reciprocal and quotient identities connecting the six functions
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Identity type</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Pair / use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csc θ = 1 ⁄ sin θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ · csc θ = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sec θ = 1 ⁄ cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos θ · sec θ = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reciprocal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cot θ = 1 ⁄ tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ · cot θ = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = sin θ ⁄ cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">base ratio defining tangent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; color: #34495e;">cot θ = cos θ ⁄ sin θ</td>
      <td style="padding: 12px 15px; color: #34495e;">equivalent to 1 ⁄ tan θ</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: domain and range of all six functions
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation}">Domain &nbsp;(where defined)</th>
      <th style="${tableHeaders.aggregation}">Range &nbsp;(possible outputs)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, &nbsp;1]</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[−1, &nbsp;1]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ π ⁄ 2 + nπ &nbsp;(where cos θ = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cot θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ nπ &nbsp;(where sin θ = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ ≠ π ⁄ 2 + nπ &nbsp;(where cos θ = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, &nbsp;−1] ∪ [1, &nbsp;∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc θ</td>
      <td style="padding: 12px 15px; color: #34495e;">θ ≠ nπ &nbsp;(where sin θ = 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, &nbsp;−1] ∪ [1, &nbsp;∞)</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: quadrant signs (paired reciprocals share signs)
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 80%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
      <th style="${tableHeaders.aggregation} text-align: center;">sin θ &amp; csc θ</th>
      <th style="${tableHeaders.aggregation} text-align: center;">cos θ &amp; sec θ</th>
      <th style="${tableHeaders.aggregation} text-align: center;">tan θ &amp; cot θ</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I &nbsp;(0 &lt; θ &lt; π ⁄ 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II &nbsp;(π ⁄ 2 &lt; θ &lt; π)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III &nbsp;(π &lt; θ &lt; 3π ⁄ 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV &nbsp;(3π ⁄ 2 &lt; θ &lt; 2π)</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary: capstone six-function character (definition, period, parity, zeros/asymptotes)
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Function</th>
      <th style="${tableHeaders.summary}">Unit-circle definition</th>
      <th style="${tableHeaders.summary}">Period</th>
      <th style="${tableHeaders.summary}">Parity</th>
      <th style="${tableHeaders.summary}">Zeros &nbsp;/ &nbsp;Vertical asymptotes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y-coordinate on the unit circle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = nπ; &nbsp;no asymptotes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x-coordinate on the unit circle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = π ⁄ 2 + nπ; &nbsp;no asymptotes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ ⁄ cos θ &nbsp;= slope of the terminal side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = nπ; &nbsp;asymptotes at θ = π ⁄ 2 + nπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cot θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cos θ ⁄ sin θ &nbsp;= 1 ⁄ tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zeros at θ = π ⁄ 2 + nπ; &nbsp;asymptotes at θ = nπ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no zeros; &nbsp;asymptotes at θ = π ⁄ 2 + nπ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">csc θ</td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ sin θ</td>
      <td style="padding: 12px 15px; color: #34495e;">2π</td>
      <td style="padding: 12px 15px; color: #34495e;">odd</td>
      <td style="padding: 12px 15px; color: #34495e;">no zeros; &nbsp;asymptotes at θ = nπ</td>
    </tr>
  </tbody>
</table>
`

//     const sectionsContent={

//   obj0: {
//     title: `Key Terms`,
//     content: `
// ## The Six Functions
 
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
// - [Tangent](!/trigonometry/definitions#tangent) — ratio $\\frac{\\sin\\theta}{\\cos\\theta}$, the slope of the terminal side
// - [Cosecant](!/trigonometry/definitions#cosecant) — reciprocal of sine
// - [Secant](!/trigonometry/definitions#secant) — reciprocal of cosine
// - [Cotangent](!/trigonometry/definitions#cotangent) — reciprocal of tangent
 
// ## Supporting Concepts
 
// - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of two sides of a right triangle
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ that defines the functions for all angles
// - [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals

// ## Formulas Used 

// ## Reciprocal Identities
 
// - [Cosecant Reciprocal Identity](!/trigonometry/formulas#cosecant_reciprocal_identity) — $\\csc\\theta = \\frac{1}{\\sin\\theta}$
// - [Secant Reciprocal Identity](!/trigonometry/formulas#secant_reciprocal_identity) — $\\sec\\theta = \\frac{1}{\\cos\\theta}$
// - [Cotangent Reciprocal Identity](!/trigonometry/formulas#cotangent_reciprocal_identity) — $\\cot\\theta = \\frac{1}{\\tan\\theta}$
 
// ## Quotient Identities
 
// - [Tangent Quotient Identity](!/trigonometry/formulas#tangent_quotient_identity) — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$
// - [Cotangent Quotient Identity](!/trigonometry/formulas#cotangent_quotient_identity) — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },
 
//      obj1: {
//     title: `The Sine Function`,
//     content: `The sine function assigns to each real number $\\theta$ the $y$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// $$\\sin(\\theta) = y\\text{-coordinate of the point at angle }\\theta$$

// Its domain is the entire real line — every real number corresponds to a position on the unit circle, so $\\sin(\\theta)$ is defined for all $\\theta \\in (-\\infty, \\infty)$. Its range is the closed interval $[-1, 1]$, since the $y$-coordinate of a point on a unit circle can never exceed 1 or fall below $-1$.

// The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — that is, at $\\theta = n\\pi$ for every integer $n$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$. It reaches its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ (the top of the circle) and its minimum value of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ (the bottom of the circle).

// Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

// Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function on the unit circle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Cosine Function`,
//     content: `The cosine function assigns to each real number $\\theta$ the $x$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// $$\\cos(\\theta) = x\\text{-coordinate of the point at angle }\\theta$$

// Its domain is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

// Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

// On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

// The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Tangent Function`,
//     content: `Tangent is defined as the ratio of sine to cosine:

// $$\\tan(\\theta) = \\frac{\\sin(\\theta)}{\\cos(\\theta)} = \\frac{y}{x}$$

// where $(x, y)$ is the point on the [unit circle](!/trigonometry/unit-circle) at angle $\\theta$. This ratio is undefined whenever $\\cos(\\theta) = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

// The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

// $$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

// Tangent is periodic with period $\\pi$ — half the period of sine and cosine. This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

// Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).

// Geometrically, $\\tan(\\theta)$ measures the slope of the terminal side of $\\theta$. A line from the origin to $(\\cos\\theta, \\sin\\theta)$ has slope $\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. This interpretation connects trigonometry to coordinate geometry and explains why tangent is undefined for vertical lines (slope is undefined when the run is zero).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Cosecant Function`,
//     content: `Cosecant is the reciprocal of sine:

// $$\\csc(\\theta) = \\frac{1}{\\sin(\\theta)}$$

// It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

// The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. Cosecant can never take a value between $-1$ and $1$. It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

// Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

// In [right triangle trigonometry](!/trigonometry/right-triangle), cosecant equals hypotenuse over opposite — a ratio that is always greater than 1 for acute angles, since the hypotenuse exceeds every leg. The general function preserves this: the absolute value of cosecant is always at least 1.

// Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (as the derivative of $-\\cot\\theta$ and in various integrals).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Secant Function`,
//     content: `Secant is the reciprocal of cosine:

// $$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$$

// It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

// The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

// Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.

// The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and in the integral of $\\sec\\theta\\tan\\theta$.

// In the [right triangle](!/trigonometry/right-triangle) context, secant equals hypotenuse over adjacent — the reciprocal of the cosine ratio. Like cosecant, secant always has absolute value at least 1, reflecting the fact that the hypotenuse always exceeds any leg in a right triangle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Cotangent Function`,
//     content: `Cotangent is defined as the ratio of cosine to sine, or equivalently as the reciprocal of tangent:

// $$\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)} = \\frac{1}{\\tan(\\theta)}$$

// It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

// The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

// Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

// On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

// Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. In the [right triangle](!/trigonometry/right-triangle), it equals adjacent over opposite — the reciprocal of the tangent ratio. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Reciprocal and Quotient Relationships`,
//     content: `The six trigonometric functions are not independent — they are connected by a network of algebraic relationships that reduce all six to just two: sine and cosine. Every other function is expressible in terms of these two.

// The reciprocal relationships:

// $$\\csc\\theta = \\frac{1}{\\sin\\theta}, \\quad \\sec\\theta = \\frac{1}{\\cos\\theta}, \\quad \\cot\\theta = \\frac{1}{\\tan\\theta}$$

// The quotient relationships:

// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}, \\quad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$$

// Combining reciprocal and quotient relationships, any expression involving the six functions can be rewritten purely in terms of $\\sin\\theta$ and $\\cos\\theta$. For example, $\\sec\\theta\\tan\\theta = \\frac{1}{\\cos\\theta} \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta}$. This conversion strategy — "write everything in sine and cosine" — is one of the most reliable first steps when simplifying trigonometric expressions or proving [identities](!/trigonometry/identities).

// The relationships also imply that the six functions naturally pair off. Sine and cosecant are reciprocals. Cosine and secant are reciprocals. Tangent and cotangent are reciprocals. Within each pair, the product is always 1:

// $$\\sin\\theta \\cdot \\csc\\theta = 1, \\quad \\cos\\theta \\cdot \\sec\\theta = 1, \\quad \\tan\\theta \\cdot \\cot\\theta = 1$$

// These hold at every point where both functions in the pair are defined. They are among the simplest of the trigonometric [identities](!/trigonometry/identities), but their utility is pervasive.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Domain and Range Summary`,
//     content: `The domains and ranges of all six functions follow from their definitions and from the geometry of the [unit circle](!/trigonometry/unit-circle). Sine and cosine, being coordinates of a point on the unit circle, are defined for all real inputs and confined to $[-1, 1]$. The remaining four functions involve division by sine or cosine (or both), so they are undefined wherever the relevant denominator is zero.

// **Sine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// **Cosine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

// **Tangent**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// **Cotangent**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

// **Secant**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// **Cosecant**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

// Several patterns are worth noting. Tangent and secant share the same excluded points — both are undefined where $\\cos\\theta = 0$. Cotangent and cosecant share their excluded points — both are undefined where $\\sin\\theta = 0$. Tangent and cotangent have range $(-\\infty, \\infty)$, meaning any real number is a valid output. Secant and cosecant cannot produce values between $-1$ and $1$ — their outputs are always at least 1 in absolute value. These constraints on range directly affect what [equations](!/trigonometry/equations) have solutions: $\\sin(x) = 2$ has none (since $2 \\notin [-1, 1]$), and $\\csc(x) = 0.5$ has none (since $0.5 \\notin (-\\infty, -1] \\cup [1, \\infty)$).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Evaluating Trigonometric Functions at Any Angle`,
//     content: `The procedure for evaluating a trigonometric function at any angle combines three components: coterminal reduction, reference angle computation, and quadrant-based sign assignment.

// **Step 1: Reduce to a standard range.** If the angle exceeds $360°$ (or $2\\pi$), or if it is negative, find a coterminal angle in $[0°, 360°)$ or $[0, 2\\pi)$ by adding or subtracting full rotations. For example, $\\sin(750°) = \\sin(750° - 2 \\times 360°) = \\sin(30°)$.

// **Step 2: Identify the quadrant.** Determine which quadrant the angle falls in (or whether it is a quadrantal angle lying on an axis). This determines the sign of the function value.

// **Step 3: Find the reference angle.** Compute the acute angle between the terminal side and the $x$-axis. The reference angle identifies which set of exact values (from the [special right triangles](!/trigonometry/right-triangle)) to use.

// **Step 4: Evaluate and assign the sign.** Look up the function value at the reference angle, then apply the sign from Step 2.

// Example: evaluate $\\cos\\left(\\frac{7\\pi}{4}\\right)$.

// The angle $\\frac{7\\pi}{4}$ is in $[0, 2\\pi)$, so no coterminal reduction is needed. It lies in Quadrant IV (since $\\frac{3\\pi}{2} < \\frac{7\\pi}{4} < 2\\pi$). The reference angle is $2\\pi - \\frac{7\\pi}{4} = \\frac{\\pi}{4}$. Cosine is positive in Quadrant IV. Therefore $\\cos\\left(\\frac{7\\pi}{4}\\right) = +\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.

// Example: evaluate $\\tan(240°)$.

// The angle $240°$ is in Quadrant III ($180° < 240° < 270°$). The reference angle is $240° - 180° = 60°$. Tangent is positive in Quadrant III (both sine and cosine are negative, and a negative divided by a negative is positive). Therefore $\\tan(240°) = +\\tan(60°) = \\sqrt{3}$.

// This procedure works uniformly for every angle and every function. For non-standard angles — those whose reference angle is not $30°$, $45°$, or $60°$ — a calculator is needed for the reference angle evaluation, but the sign-determination step remains the same.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Finding All Function Values from One Known Value`,
//     content: `A common task in trigonometry is: given the value of one trigonometric function and the quadrant of the angle, find the values of all six functions. The Pythagorean identity and the reciprocal/quotient relationships make this possible.

// Suppose $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is in Quadrant II. The Pythagorean identity gives:

// $$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$$

// So $\\cos\\theta = \\pm\\frac{4}{5}$. Since $\\theta$ is in Quadrant II, where cosine is negative: $\\cos\\theta = -\\frac{4}{5}$.

// From here, the remaining four functions follow:

// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$$

// $$\\cot\\theta = \\frac{1}{\\tan\\theta} = -\\frac{4}{3}$$

// $$\\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{5}{4}$$

// $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{5}{3}$$

// The quadrant information is essential. Without it, $\\cos\\theta$ could be $+\\frac{4}{5}$ or $-\\frac{4}{5}$, and half the remaining values would change sign. The Pythagorean identity determines the magnitude; the quadrant determines the sign.

// This process also works starting from tangent. If $\\tan\\theta = -\\frac{7}{24}$ and $\\cos\\theta > 0$ (placing $\\theta$ in Quadrant IV), then a right triangle with legs 7 and 24 has hypotenuse $\\sqrt{7^2 + 24^2} = 25$. In Quadrant IV, sine is negative and cosine is positive, so $\\sin\\theta = -\\frac{7}{25}$ and $\\cos\\theta = \\frac{24}{25}$. The reciprocals and remaining ratios follow immediately.

// The technique extends to starting from secant, cosecant, or cotangent — the Pythagorean [identities](!/trigonometry/identities) $1 + \\tan^2\\theta = \\sec^2\\theta$ and $1 + \\cot^2\\theta = \\csc^2\\theta$ play the analogous role.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     obj11:{
//       title:`Summary: The Six Functions at a Glance`,
//       content:`The six trigonometric functions share a common origin on the unit circle but differ in period, parity, and the locations where they vanish or diverge. The capstone table below collects these defining characteristics side-by-side, making the family resemblances and contrasts visible at one read — sine and cosine bounded and continuous; tangent and cotangent unbounded with the half-period $\\pi$; secant and cosecant unbounded outside $[-1, 1]$ and inheriting their asymptote locations from cosine and sine respectively.`,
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



// Concept introduction (section 1, "The Sine Function") — template E,
// widening. Running instance: sine of 30°, 90°, 150°, 270° and −30°, from
// the triangle where it exists and from the unit circle everywhere. Old obj1
// text is kept in sectionsContent.obj1, unused; its six passages, formula box
// and link, fact aside, the sin demo frame and its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciAnglesTable = ciTableOpen(['angle', 'right triangle possible?', 'unit circle: y-coordinate', 'sin']) +
  ciRow(['30°', 'yes', '1/2', '1/2']) +
  ciRow(['90°', 'no', '1', '1'], { shade: true }) +
  ciRow(['150°', 'no', '1/2', '1/2']) +
  ciRow(['270°', 'no', '−1', '−1'], { shade: true }) +
  ciRow(['−30°', 'no', '−1/2', '−1/2'], { last: true }) +
  '</tbody></table>'

const sectionsContent={

  obj0: {
    title: `Key Terms`,
    content: `
## The Six Functions
 
- [Sine](!/trigonometry/definitions#sine) — $y$-coordinate on the unit circle
- [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate on the unit circle
- [Tangent](!/trigonometry/definitions#tangent) — ratio $\\frac{\\sin\\theta}{\\cos\\theta}$, the slope of the terminal side
- [Cosecant](!/trigonometry/definitions#cosecant) — reciprocal of sine
- [Secant](!/trigonometry/definitions#secant) — reciprocal of cosine
- [Cotangent](!/trigonometry/definitions#cotangent) — reciprocal of tangent
 
## Supporting Concepts
 
- [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of two sides of a right triangle
- [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ that defines the functions for all angles
- [Periodic Function](!/trigonometry/definitions#periodic_function) — a function repeating at regular intervals

## Reciprocal Identities
 
- [Cosecant Reciprocal Identity](!/trigonometry/formulas#cosecant_reciprocal_identity) — $\\csc\\theta = \\frac{1}{\\sin\\theta}$
- [Secant Reciprocal Identity](!/trigonometry/formulas#secant_reciprocal_identity) — $\\sec\\theta = \\frac{1}{\\cos\\theta}$
- [Cotangent Reciprocal Identity](!/trigonometry/formulas#cotangent_reciprocal_identity) — $\\cot\\theta = \\frac{1}{\\tan\\theta}$
 
## Quotient Identities
 
- [Tangent Quotient Identity](!/trigonometry/formulas#tangent_quotient_identity) — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$
- [Cotangent Quotient Identity](!/trigonometry/formulas#cotangent_quotient_identity) — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },
 
//      obj1: {
//     title: `The Sine Function`,
//     content: `The sine function assigns to each real number $\\theta$ the $y$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// $$\\sin(\\theta) = y\\text{-coordinate of the point at angle }\\theta$$

// Its domain is the entire real line — every real number corresponds to a position on the unit circle, so $\\sin(\\theta)$ is defined for all $\\theta \\in (-\\infty, \\infty)$. Its range is the closed interval $[-1, 1]$, since the $y$-coordinate of a point on a unit circle can never exceed 1 or fall below $-1$.

// The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — that is, at $\\theta = n\\pi$ for every integer $n$: $\\ldots, -2\\pi, -\\pi, 0, \\pi, 2\\pi, \\ldots$. It reaches its maximum value of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ (the top of the circle) and its minimum value of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$ (the bottom of the circle).

// Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

// Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function on the unit circle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },



obj1: {
    title: `The Sine Function`,
    content: `In a right triangle, the sine of an acute angle $\\theta$ is the ratio of the side opposite to $\\theta$ to the hypotenuse:

@academic[formula_callout:Sine Definition
$$\\sin\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{hypotenuse}}$$
/trigonometry/formulas#sine_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

This ratio is bounded above by 1 (the hypotenuse is always the longest side) and is positive for any acute angle. The right-triangle definition is restricted to $0 < \\theta < \\frac{\\pi}{2}$; the [unit circle](!/trigonometry/unit-circle) extends the function to every real number by reinterpreting $\\sin\\theta$ as the $y$-coordinate of the point on the circle at angle $\\theta$.


Once extended, the domain of sine becomes the entire real line, and its range is the closed interval $[-1, 1]$. The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — at $\\theta = n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ and its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$.

Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).

Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function.`,
    before: ``,
    after: ``,
    link: ``,
  },



//   obj2: {
//     title: `The Cosine Function`,
//     content: `The cosine function assigns to each real number $\\theta$ the $x$-coordinate of the corresponding point on the [unit circle](!/trigonometry/unit-circle):

// $$\\cos(\\theta) = x\\text{-coordinate of the point at angle }\\theta$$

// Its domain is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

// Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

// On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

// The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
  
obj2: {
    title: `The Cosine Function`,
    content: `In a right triangle, the cosine of an acute angle $\\theta$ is the ratio of the side adjacent to $\\theta$ to the hypotenuse:

@academic[formula_callout:Cosine Definition
$$\\cos\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{hypotenuse}}$$
/trigonometry/formulas#cosine_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Like sine, this ratio is bounded above by 1 and positive for any acute angle. The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$; the [unit circle](!/trigonometry/unit-circle) extends cosine to every real number by reinterpreting $\\cos\\theta$ as the $x$-coordinate of the point on the circle at angle $\\theta$.

Once extended, the domain of cosine is the entire real line, and its range is $[-1, 1]$ — identical to sine in both respects. The function equals zero whenever the terminal side lies on the $y$-axis: at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = 2n\\pi$ (the rightmost point of the circle) and its minimum of $-1$ at $\\theta = \\pi + 2n\\pi$ (the leftmost point).

Cosine is periodic with the same period as sine: $\\cos(\\theta + 2\\pi) = \\cos(\\theta)$. Unlike sine, cosine is an even function: $\\cos(-\\theta) = \\cos(\\theta)$. Geometrically, this follows from the unit circle — reflecting an angle across the $x$-axis negates the $y$-coordinate but preserves the $x$-coordinate. On the [graph](!/trigonometry/graphs), evenness manifests as symmetry about the $y$-axis.

On the interval $[0, \\pi]$, cosine is strictly decreasing — running from $\\cos(0) = 1$ down to $\\cos(\\pi) = -1$. This monotonic interval is the one used to define the [inverse cosine function](!/trigonometry/inverse-functions).

The relationship between sine and cosine is captured by a phase shift: $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$. The cosine wave is the sine wave translated $\\frac{\\pi}{2}$ units to the left. This is not a coincidence — it reflects the geometric fact that the $x$-coordinate at angle $\\theta$ equals the $y$-coordinate at angle $\\theta + \\frac{\\pi}{2}$ (a quarter rotation ahead on the circle). Equivalently, the cofunction identity $\\cos(\\theta) = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$ from [right triangle trigonometry](!/trigonometry/right-triangle) extends to all angles through the unit circle.`,
    before: ``,
    after: ``,
    link: ``,
  },


// obj3: {
//     title: `The Tangent Function`,
//     content: `Tangent is defined as the ratio of sine to cosine:

// $$\\tan(\\theta) = \\frac{\\sin(\\theta)}{\\cos(\\theta)} = \\frac{y}{x}$$

// where $(x, y)$ is the point on the [unit circle](!/trigonometry/unit-circle) at angle $\\theta$. This ratio is undefined whenever $\\cos(\\theta) = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

// The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

// $$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$

// The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

// Tangent is periodic with period $\\pi$ — half the period of sine and cosine. This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

// Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).

// Geometrically, $\\tan(\\theta)$ measures the slope of the terminal side of $\\theta$. A line from the origin to $(\\cos\\theta, \\sin\\theta)$ has slope $\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. This interpretation connects trigonometry to coordinate geometry and explains why tangent is undefined for vertical lines (slope is undefined when the run is zero).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Cosecant Function`,
//     content: `Cosecant is the reciprocal of sine:

// $$\\csc(\\theta) = \\frac{1}{\\sin(\\theta)}$$

// It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

// The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$. Cosecant can never take a value between $-1$ and $1$. It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

// Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

// In [right triangle trigonometry](!/trigonometry/right-triangle), cosecant equals hypotenuse over opposite — a ratio that is always greater than 1 for acute angles, since the hypotenuse exceeds every leg. The general function preserves this: the absolute value of cosecant is always at least 1.

// Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (as the derivative of $-\\cot\\theta$ and in various integrals).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Secant Function`,
//     content: `Secant is the reciprocal of cosine:

// $$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$$

// It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

// The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

// Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.

// The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and in the integral of $\\sec\\theta\\tan\\theta$.

// In the [right triangle](!/trigonometry/right-triangle) context, secant equals hypotenuse over adjacent — the reciprocal of the cosine ratio. Like cosecant, secant always has absolute value at least 1, reflecting the fact that the hypotenuse always exceeds any leg in a right triangle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The Cotangent Function`,
//     content: `Cotangent is defined as the ratio of cosine to sine, or equivalently as the reciprocal of tangent:

// $$\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)} = \\frac{1}{\\tan(\\theta)}$$

// It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

// The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

// Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

// On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

// Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. In the [right triangle](!/trigonometry/right-triangle), it equals adjacent over opposite — the reciprocal of the tangent ratio. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

obj3: {
    title: `The Tangent Function`,
    content: `In a right triangle, the tangent of an acute angle $\\theta$ is the ratio of the side opposite to $\\theta$ to the side adjacent to $\\theta$:

@academic[formula_callout:Tangent Definition
$$\\tan\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{side adjacent to }\\theta}$$
/trigonometry/formulas#tangent_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended to all angles via the [unit circle](!/trigonometry/unit-circle), tangent equals $\\frac{y}{x}$ where $(x, y)$ is the point on the circle at angle $\\theta$ — equivalently, $\\frac{\\sin\\theta}{\\cos\\theta}$. Geometrically, this is the slope of the terminal side of $\\theta$.

This ratio is undefined whenever $\\cos\\theta = 0$ — that is, at $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$. These are precisely the angles where the terminal side is vertical (lying along the $y$-axis), and the $x$-coordinate is zero.

The domain of tangent is all real numbers except the odd multiples of $\\frac{\\pi}{2}$:

@academic[formula_callout:The Tangent Function
$$\\theta \\neq \\frac{\\pi}{2} + n\\pi, \\quad n \\in \\mathbb{Z}$$]@

@academic[pitfall,aside:true,width:35%:Excluding a single angle
Writing the domain of tangent as $\\theta \\neq \\frac{\\pi}{2}$ keeps $\\theta = \\frac{3\\pi}{2}$, where $\\cos\\theta = 0$ and $\\tan\\theta$ is undefined. Every vertical terminal side is excluded: $\\theta \\neq \\frac{\\pi}{2} + n\\pi$.
[Read more](!#pitfall-excluding-a-single-angle)]@

The range, by contrast, is the entire real line $(-\\infty, \\infty)$. As $\\theta$ approaches an excluded value, $\\cos(\\theta)$ approaches zero while $\\sin(\\theta)$ approaches $\\pm 1$, driving the ratio toward $+\\infty$ or $-\\infty$. On the [graph](!/trigonometry/graphs), these excluded points correspond to vertical asymptotes.

`,
  contentAfterRule1: `

This shorter period arises because $\\tan(\\theta + \\pi) = \\frac{\\sin(\\theta + \\pi)}{\\cos(\\theta + \\pi)} = \\frac{-\\sin\\theta}{-\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. A half rotation negates both coordinates, but their ratio is unchanged.

Tangent is an odd function: $\\tan(-\\theta) = -\\tan(\\theta)$. On the interval $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ — a single period — tangent is strictly increasing, running from $-\\infty$ to $+\\infty$. This is the interval used to define the [inverse tangent function](!/trigonometry/inverse-functions).`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj4: {
    title: `The Cosecant Function`,
    content: `In a right triangle, the cosecant of an acute angle $\\theta$ is the ratio of the hypotenuse to the side opposite to $\\theta$:

@academic[formula_callout:Cosecant Definition
$$\\csc\\theta = \\frac{\\text{hypotenuse}}{\\text{side opposite to }\\theta}$$
/trigonometry/formulas#cosecant_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), cosecant is the reciprocal of sine: $\\csc\\theta = \\frac{1}{\\sin\\theta}$.

@academic[pitfall,aside:true,width:35%:Using the inverse sine key
Computing $\\csc 30°$ with the $\\sin^{-1}$ key asks for $\\sin^{-1}(30)$, which does not exist, since $\\sin^{-1}$ accepts only inputs in $[-1, 1]$. Cosecant is a reciprocal: $\\csc 30° = \\frac{1}{\\sin 30°} = 2$.
[Read more](!#pitfall-using-the-inverse-sine-key)]@

It is defined wherever $\\sin(\\theta) \\neq 0$ — that is, for all $\\theta$ except integer multiples of $\\pi$: $\\theta \\neq n\\pi$, $n \\in \\mathbb{Z}$. At these excluded points (where the terminal side lies on the $x$-axis and $\\sin\\theta = 0$), cosecant is undefined, and the [graph](!/trigonometry/graphs) has vertical asymptotes.

The range of cosecant is $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\sin\\theta| \\leq 1$, the reciprocal $|\\csc\\theta| = \\frac{1}{|\\sin\\theta|} \\geq 1$.

`,
  contentAfterRule2: `

It equals $1$ when $\\sin\\theta = 1$ (at $\\theta = \\frac{\\pi}{2} + 2n\\pi$) and equals $-1$ when $\\sin\\theta = -1$ (at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$).

Cosecant is an odd function, inheriting this property from sine: $\\csc(-\\theta) = \\frac{1}{\\sin(-\\theta)} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$. Its period is $2\\pi$, the same as sine.

For acute angles, the right-triangle definition always gives a value greater than 1, since the hypotenuse exceeds every other side. The general function preserves this: the absolute value of cosecant is always at least 1.

Cosecant appears less frequently in elementary problems than sine, cosine, or tangent, but it plays a significant role in the Pythagorean identity $1 + \\cot^2\\theta = \\csc^2\\theta$, in certain [identities](!/trigonometry/identities) and [formula](!/trigonometry/formulas) derivations, and in calculus (its square $\\csc^2\\theta$ is the derivative of $-\\cot\\theta$, and it appears in various integrals).`,
    before: ``,
    after: ``,
    link: ``,
  },


  obj5: {
    title: `The Secant Function`,
    content: `In a right triangle, the secant of an acute angle $\\theta$ is the ratio of the hypotenuse to the side adjacent to $\\theta$:

@academic[formula_callout:Secant Definition
$$\\sec\\theta = \\frac{\\text{hypotenuse}}{\\text{side adjacent to }\\theta}$$
/trigonometry/formulas#secant_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), secant is the reciprocal of cosine: $\\sec\\theta = \\frac{1}{\\cos\\theta}$.

It is defined wherever $\\cos(\\theta) \\neq 0$, which excludes $\\theta = \\frac{\\pi}{2} + n\\pi$ for every integer $n$ — the same points where tangent is undefined. At these angles, the terminal side is vertical, the $x$-coordinate is zero, and both $\\tan\\theta$ and $\\sec\\theta$ have vertical asymptotes on their [graphs](!/trigonometry/graphs).

The range of secant mirrors that of cosecant: $(-\\infty, -1] \\cup [1, \\infty)$. Since $|\\cos\\theta| \\leq 1$, the reciprocal satisfies $|\\sec\\theta| \\geq 1$, and secant can never produce a value strictly between $-1$ and $1$. It equals $1$ at $\\theta = 2n\\pi$ and $-1$ at $\\theta = \\pi + 2n\\pi$.

Secant is an even function: $\\sec(-\\theta) = \\frac{1}{\\cos(-\\theta)} = \\frac{1}{\\cos\\theta} = \\sec\\theta$, since cosine is even. Its period is $2\\pi$.


The Pythagorean identity $1 + \\tan^2\\theta = \\sec^2\\theta$ connects secant directly to tangent. This relationship is heavily used in the simplification of [identities](!/trigonometry/identities) and in calculus, where $\\sec^2\\theta$ appears as the derivative of $\\tan\\theta$ and $\\sec\\theta\\tan\\theta$ appears as the derivative of $\\sec\\theta$.

For acute angles, the right-triangle definition always gives a value greater than 1, reflecting that the hypotenuse exceeds any other side. Like cosecant, secant always has absolute value at least 1.`,
    before: ``,
    after: ``,
    link: ``,
  },



  obj6: {
    title: `The Cotangent Function`,
    content: `In a right triangle, the cotangent of an acute angle $\\theta$ is the ratio of the side adjacent to $\\theta$ to the side opposite to $\\theta$:

@academic[formula_callout:Cotangent Definition
$$\\cot\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{side opposite to }\\theta}$$
/trigonometry/formulas#cotangent_definition]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

The right-triangle definition holds for $0 < \\theta < \\frac{\\pi}{2}$. Extended through the [unit circle](!/trigonometry/unit-circle), cotangent equals $\\frac{x}{y}$ where $(x, y)$ is the point on the circle at angle $\\theta$ — equivalently, $\\frac{\\cos\\theta}{\\sin\\theta}$ or the reciprocal $\\frac{1}{\\tan\\theta}$.

It is undefined wherever $\\sin(\\theta) = 0$: at $\\theta = n\\pi$ for every integer $n$. These are the same points where cosecant is undefined — where the terminal side lies along the $x$-axis.

The range of cotangent is the entire real line $(-\\infty, \\infty)$, identical to tangent. As $\\theta$ approaches an excluded value, $\\sin\\theta$ approaches zero while $\\cos\\theta$ approaches $\\pm 1$, and the ratio diverges.

Cotangent is periodic with period $\\pi$, matching tangent. The derivation is analogous: $\\cot(\\theta + \\pi) = \\frac{\\cos(\\theta + \\pi)}{\\sin(\\theta + \\pi)} = \\frac{-\\cos\\theta}{-\\sin\\theta} = \\cot\\theta$. It is an odd function: $\\cot(-\\theta) = -\\cot\\theta$.

On the interval $(0, \\pi)$, cotangent is strictly decreasing — running from $+\\infty$ down to $-\\infty$. This contrasts with tangent, which is increasing on its principal interval. The [graph](!/trigonometry/graphs) of cotangent is a decreasing curve between consecutive asymptotes, while the graph of tangent is an increasing curve.

Cotangent equals zero where cosine equals zero: at $\\theta = \\frac{\\pi}{2} + n\\pi$. The cofunction relationship $\\cot\\theta = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right)$ ties cotangent to tangent through complementary angles, consistent with the cofunction pattern established for all six functions.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Trigonometric Function Notation`,
    lead: `Three conventions the six function pages lean on without pausing: the exponent that rides on the function name, the integer qualifier that turns one formula into a family, and the two step-sizes those families come in.`,
    inherited: `The abbreviations $\\sin$ through $\\cot$ are owned by the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$ and bare-number radians by [angle measure](!/trigonometry/degrees-radians#notation); the interval and union marks of **Domain and Range Summary** below belong to [expressing domains](!/functions/domain#2).`,
    entries: [
      {
        id: 'sin-squared',
        tex: `$\\sin^2\\theta$`,
        read: `sine squared theta`,
        means: `Power-position shorthand: $\\sin^2\\theta$ means $(\\sin\\theta)^2$ — square the value, never the angle. The exponent rides on the function name to spare a pair of brackets, a habit born in identity-heavy work.`,
        cases: `Any positive power works the same — $\\sin^3\\theta$, $\\sec^2\\theta$; squaring the angle needs explicit brackets, $\\sin(\\theta^2)$; calculus texts often revert to $(\\sin x)^2$ where the compact form gets risky.`,
        confusedWith: `$\\sin^{-1}$. The one exponent the convention does not cover: $\\sin^{-1}x$ is the inverse function, not a reciprocal — the collision [inverse functions](!/trigonometry/inverse-functions#6) untangles.`,
      },
      {
        id: 'n-in-z',
        tex: `$n \\in \\mathbb{Z}$`,
        read: `n an integer`,
        means: `The standing qualifier that turns one formula into an infinite family: whatever precedes it holds for every integer value of $n$ at once. The membership sign and $\\mathbb{Z}$ are [set-theory marks](!/math-symbols/set-theory) on loan.`,
        cases: `Attached after a comma to domain exclusions here — $\\theta \\neq \\frac{\\pi}{2} + n\\pi$, $n \\in \\mathbb{Z}$; the same device enumerates the general solutions of [equations](!/trigonometry/equations). "For every integer $n$", written in words, is the same statement.`,
        confusedWith: `An unknown to solve for. Each choice of $n$ names one member of the family — dropping the qualifier silently collapses infinitely many angles into one.`,
      },
      {
        id: 'pi-families',
        tex: `$n\\pi$ · $\\frac{\\pi}{2} + n\\pi$`,
        read: `integer multiples of pi; odd multiples of pi over two`,
        means: `The two exclusion families of the quotient and reciprocal functions: $\\sin\\theta = 0$ exactly at $n\\pi$, $\\cos\\theta = 0$ exactly at $\\frac{\\pi}{2} + n\\pi$ — the asymptote lists running through **The Tangent Function** to **The Cotangent Function** above.`,
        cases: `The coefficient on $n$ is the message: $+\\, n\\pi$ steps by half turns, $+\\, 2n\\pi$ by full turns — tangent's period-$\\pi$ facts use the first, sine's period-$2\\pi$ facts the second.`,
        confusedWith: `Each other. $\\frac{\\pi}{2} + 2n\\pi$ (tops of the circle only) and $\\frac{\\pi}{2} + n\\pi$ (every vertical crossing) differ by half their points — misreading the step size names the wrong set.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },



  obj7: {
    title: `Reciprocal and Quotient Relationships`,
    content: `The six trigonometric functions are not independent — they are connected by a network of algebraic relationships that reduce all six to just two: sine and cosine. Every other function is expressible in terms of these two.

The reciprocal relationships:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

The quotient relationships:`,
  contentAfterRule3AfterRule4: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

@academic[fact,id:everything-in-sin-cos:Every trigonometric expression can be written with sine and cosine
Six different functions seem to need six different rules. The other four functions are defined as quotients of $\\sin$ and $\\cos$: $\\tan = \\frac{\\sin}{\\cos}$, $\\cot = \\frac{\\cos}{\\sin}$, $\\sec = \\frac{1}{\\cos}$, $\\csc = \\frac{1}{\\sin}$. Substituting these rewrites any expression in two functions.
---
builton: Sine | /trigonometry/definitions#sine
builton: Cosine | /trigonometry/definitions#cosine
summary: All six functions reduce to $\\sin$ and $\\cos$.]@

@academic[pitfall,aside:true,width:35%:Pairing secant with sine
Taking $\\sec\\theta$ as $\\frac{1}{\\sin\\theta}$ gives $\\sec 60° = \\frac{1}{\\sin 60°} = \\frac{2}{\\sqrt{3}} \\approx 1.155$, which is $\\csc 60°$. Secant pairs with cosine: $\\sec 60° = \\frac{1}{\\cos 60°} = 2$.
[Read more](!#pitfall-pairing-secant-with-sine)]@

For example, $\\sec\\theta\\tan\\theta = \\frac{1}{\\cos\\theta} \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta}$. This conversion strategy — "write everything in sine and cosine" — is one of the most reliable first steps when simplifying trigonometric expressions or proving [identities](!/trigonometry/identities).

The relationships also imply that the six functions naturally pair off. Sine and cosecant are reciprocals. Cosine and secant are reciprocals. Tangent and cotangent are reciprocals. Within each pair, the product is always 1:

@academic[formula_callout:Reciprocal and Quotient Relationships
$$\\sin\\theta \\cdot \\csc\\theta = 1, \\quad \\cos\\theta \\cdot \\sec\\theta = 1, \\quad \\tan\\theta \\cdot \\cot\\theta = 1$$]@

These hold at every point where both functions in the pair are defined. They are among the simplest of the trigonometric [identities](!/trigonometry/identities), but their utility is pervasive.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Domain and Range Summary`,
    content: `The domains and ranges of all six functions follow from their definitions and from the geometry of the [unit circle](!/trigonometry/unit-circle). Sine and cosine, being coordinates of a point on the unit circle, are defined for all real inputs and confined to $[-1, 1]$. The remaining four functions involve division by sine or cosine (or both), so they are undefined wherever the relevant denominator is zero.

**Sine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

**Cosine**: domain $(-\\infty, \\infty)$, range $[-1, 1]$

**Tangent**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

**Cotangent**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, \\infty)$

**Secant**: domain $\\{\\theta : \\theta \\neq \\frac{\\pi}{2} + n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

**Cosecant**: domain $\\{\\theta : \\theta \\neq n\\pi,\\, n \\in \\mathbb{Z}\\}$, range $(-\\infty, -1] \\cup [1, \\infty)$

Several patterns are worth noting. Tangent and secant share the same excluded points — both are undefined where $\\cos\\theta = 0$. Cotangent and cosecant share their excluded points — both are undefined where $\\sin\\theta = 0$. Tangent and cotangent have range $(-\\infty, \\infty)$, meaning any real number is a valid output. Secant and cosecant cannot produce values between $-1$ and $1$ — their outputs are always at least 1 in absolute value. These constraints on range directly affect what [equations](!/trigonometry/equations) have solutions: $\\sin(x) = 2$ has none (since $2 \\notin [-1, 1]$), and $\\csc(x) = 0.5$ has none (since $0.5 \\notin (-\\infty, -1] \\cup [1, \\infty)$).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Evaluating Trigonometric Functions at Any Angle`,
    content: `The procedure for evaluating a trigonometric function at any angle combines three components: coterminal reduction, reference angle computation, and quadrant-based sign assignment.

**Step 1: Reduce to a standard range.** If the angle exceeds $360°$ (or $2\\pi$), or if it is negative, find a coterminal angle in $[0°, 360°)$ or $[0, 2\\pi)$ by adding or subtracting full rotations. For example, $\\sin(750°) = \\sin(750° - 2 \\times 360°) = \\sin(30°)$.

**Step 2: Identify the quadrant.** Determine which quadrant the angle falls in (or whether it is a quadrantal angle lying on an axis). This determines the sign of the function value. The [ASTC sign chart](!/trigonometry/visual-tools/functions-signs) shows the sign of all six functions in each quadrant.

**Step 3: Find the reference angle.** Compute the acute angle between the terminal side and the $x$-axis. The reference angle identifies which set of exact values (from the [special right triangles](!/trigonometry/right-triangle)) to use.

**Step 4: Evaluate and assign the sign.** Look up the function value at the reference angle, then apply the sign from Step 2.

@academic[example:Example
evaluate $\\cos\\left(\\frac{7\\pi}{4}\\right)$.

The angle $\\frac{7\\pi}{4}$ is in $[0, 2\\pi)$, so no coterminal reduction is needed. It lies in Quadrant IV (since $\\frac{3\\pi}{2} < \\frac{7\\pi}{4} < 2\\pi$). The reference angle is $2\\pi - \\frac{7\\pi}{4} = \\frac{\\pi}{4}$. Cosine is positive in Quadrant IV. Therefore $\\cos\\left(\\frac{7\\pi}{4}\\right) = +\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.]@

@academic[example:Example
evaluate $\\tan(240°)$.

The angle $240°$ is in Quadrant III ($180° < 240° < 270°$). The reference angle is $240° - 180° = 60°$. Tangent is positive in Quadrant III (both sine and cosine are negative, and a negative divided by a negative is positive). Therefore $\\tan(240°) = +\\tan(60°) = \\sqrt{3}$.]@

@academic[pitfall,aside:true,width:35%:Dropping the quadrant sign
Stopping at the reference angle gives $\\sin(210°) = \\sin(30°) = \\frac{1}{2}$. The angle $210°$ lies in Quadrant III, where sine is negative, so $\\sin(210°) = -\\frac{1}{2}$.
[Read more](!#pitfall-dropping-the-quadrant-sign)]@

This procedure works uniformly for every angle and every function. For non-standard angles — those whose reference angle is not $30°$, $45°$, or $60°$ — a calculator is needed for the reference angle evaluation, but the sign-determination step remains the same.

To evaluate sine, cosine or tangent at any angle in degrees or radians, use the [trigonometry calculator](!/calculators/trigonometry-calculator).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Finding All Function Values from One Known Value`,
    content: `A common task in trigonometry is: given the value of one trigonometric function and the quadrant of the angle, find the values of all six functions. The Pythagorean identity and the reciprocal/quotient relationships make this possible.

Suppose $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is in Quadrant II. The Pythagorean identity gives:

@academic[formula_callout:Finding All Function Values from One Known Value
$$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$$]@

So $\\cos\\theta = \\pm\\frac{4}{5}$. Since $\\theta$ is in Quadrant II, where cosine is negative: $\\cos\\theta = -\\frac{4}{5}$.

From here, the remaining four functions follow:

@academic[formula_callout:Finding All Function Values from One Known Value
$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$$]@

@academic[formula_callout:Finding All Function Values from One Known Value
$$\\cot\\theta = \\frac{1}{\\tan\\theta} = -\\frac{4}{3}$$]@

@academic[formula_callout:Finding All Function Values from One Known Value
$$\\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{5}{4}$$]@

@academic[formula_callout:Finding All Function Values from One Known Value
$$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{5}{3}$$]@

The quadrant information is essential. Without it, $\\cos\\theta$ could be $+\\frac{4}{5}$ or $-\\frac{4}{5}$, and half the remaining values would change sign. The Pythagorean identity determines the magnitude; the quadrant determines the sign.

This process also works starting from tangent.

@academic[example:Example
If $\\tan\\theta = -\\frac{7}{24}$ and $\\cos\\theta > 0$ (placing $\\theta$ in Quadrant IV), then a right triangle with legs 7 and 24 has hypotenuse $\\sqrt{7^2 + 24^2} = 25$. In Quadrant IV, sine is negative and cosine is positive, so $\\sin\\theta = -\\frac{7}{25}$ and $\\cos\\theta = \\frac{24}{25}$.]@

The reciprocals and remaining ratios follow immediately.

The technique extends to starting from secant, cosecant, or cotangent — the Pythagorean [identities](!/trigonometry/identities) $1 + \\tan^2\\theta = \\sec^2\\theta$ and $1 + \\cot^2\\theta = \\csc^2\\theta$ play the analogous role.`,
    before: ``,
    after: ``,
    link: ``,
  },
    obj11:{
      title:`Summary: The Six Functions at a Glance`,
      content:`The six trigonometric functions share a common origin on the unit circle but differ in period, parity, and the locations where they vanish or diverge. The capstone table below collects these defining characteristics side-by-side, making the family resemblances and contrasts visible at one read — sine and cosine bounded and continuous; tangent and cotangent unbounded with the half-period $\\pi$; secant and cosecant unbounded outside $[-1, 1]$ and inheriting their asymptote locations from cosine and sine respectively.`,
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
      content: `This summary collects the formulas of the page in three families. Each formula carries a short note on what it gives or where it is defined, with a link to the section that explains it, and the buttons above the cards show one family at a time.

The first family defines all six functions as ratios of the sides of a right triangle, each function set beside its reciprocal: sine with cosecant, cosine with secant and tangent with cotangent. The second family writes cosecant, secant and cotangent as one over sine, cosine and tangent, and shows that each pair multiplies to one. The last family gives tangent and cotangent as quotients of sine and cosine.`,
      before: ``,
      after: `Any expression in the six functions can be rewritten with sine and cosine alone by using the reciprocal and quotient identities. That is often the safest first step when simplifying, and the pairs in the first family are a quick check that each reciprocal is matched with the right function.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes come up again and again when working with the six functions. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip loses track of how the six functions are built. Tangent is undefined wherever cosine is zero, once every $\\pi$; cosecant is $\\frac{1}{\\sin}$, not $\\sin^{-1}$; secant pairs with cosine; and the reference angle gives the size of a value while the quadrant gives its sign. Picturing the point on the unit circle, or remembering that a cosecant never lies between $-1$ and $1$, catches each slip.`,
      link:'',
    },

    faq: {
      title: `Trigonometric Functions FAQ`,
    },
  }



  const introContent = {
  id: "intro",
  title: `From Geometric Ratios to Functions of a Real Variable`,
  content: `In [right triangle trigonometry](!/trigonometry/right-triangle), sine and cosine are ratios — static numbers attached to a specific angle in a specific triangle. On the [unit circle](!/trigonometry/unit-circle), they become coordinates — values that change as the angle sweeps around the circle. The next conceptual step is to treat them as functions: machines that accept any real number as input and return a real number as output, subject to the same analysis applied to polynomial, rational, exponential, or any other class of function.

This shift in perspective opens up the full toolkit of function analysis. Each of the six trigonometric functions has a domain (where it is defined), a range (what values it can produce), intervals of increase and decrease, symmetry properties, and characteristic behavior near its points of discontinuity. Sine and cosine are defined everywhere and bounded between $-1$ and $1$. Tangent and cotangent are defined everywhere except at regularly spaced asymptotes, and their ranges span all real numbers. Cosecant and secant, as reciprocals of sine and cosine, inherit the zeros of their counterparts as points of undefinedness and are bounded away from zero but unbounded overall. These domains and ranges are not arbitrary — they follow inevitably from the [unit circle](!/trigonometry/unit-circle) definitions and govern every computation involving [graphs](!/trigonometry/graphs), [equations](!/trigonometry/equations), [inequalities](!/trigonometry/inequalities), and [inverse functions](!/trigonometry/inverse-functions).`,
};





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures. curveFeature.v3 draws the six-panel grid; relationMap
  // draws the two box-and-arrow scenes. Package docs beside each renderer.
  const cfDomainRange = {style: { primary: '#2563EB', secondary: '#06357A', resultStroke: '#B45309' }, 
    kind: 'grid', panelWidth: 186, panelHeight: 128,
    svgTitle: 'The six functions share only two patterns of excluded point',
    rows: [
      { label: 'undefined where cos = 0', panels: ['tan', 'sec'], color: 'negation' },
      { label: 'undefined where sin = 0', panels: ['cot', 'csc'], color: 'negation' },
      { label: 'defined everywhere', panels: ['sin', 'cos'], color: 'secondary' },
    ],
    note: 'only two patterns of excluded point across all six',
  };
  const rmReduceToTwo = {style: { primary: '#2563EB', primaryFill: '#EEF4FF', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#FEF6EC' }, 
    kind: 'roots', width: 560, height: 286,
    svgTitle: 'All six functions reduce to sine and cosine',
    rootsLabel: 'the two roots',
    roots: [{ key: 'sin', x: 92, label: 'sin \u03b8' }, { key: 'cos', x: 340, label: 'cos \u03b8' }],
    leaves: [
      { x: 26, label: 'csc \u03b8', root: 'sin', relation: '1 / sin' },
      { x: 146, label: 'tan \u03b8', root: 'sin', relation: 'sin / cos' },
      { x: 286, label: 'cot \u03b8', root: 'cos', relation: 'cos / sin' },
      { x: 406, label: 'sec \u03b8', root: 'cos', relation: '1 / cos' },
    ],
    note: 'every other function is written with sine and cosine and nothing else',
  };
  const rmFromOneValue = {style: { primary: '#2563EB', primaryFill: '#EEF4FF', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#FEF6EC' }, 
    kind: 'chain', width: 620, height: 250,
    svgTitle: 'One value plus a quadrant determines the other five',
    steps: [
      { x: 16, label: 'sin \u03b8 = 3/5', tone: 'root', under: 'and \u03b8 in Q II' },
      { x: 186, label: 'cos\u00b2\u03b8 = 16/25', via: 'Pythagorean', under: 'magnitude fixed' },
      { x: 356, label: 'cos \u03b8 = \u22124/5', tone: 'result', via: 'the quadrant', under: 'sign fixed' },
    ],
    outputs: ['tan \u03b8 = \u22123/4', 'cot \u03b8 = \u22124/3', 'sec \u03b8 = \u22125/4', 'csc \u03b8 = 5/3'],
    note: 'one value plus a quadrant fixes all six', noteX: 310,
  };

  const conceptIntroFigures = {
    anglesTable: ciAnglesTable,
  };

  const demoUnits = {
    sin: demoUnitFrame({
      svg: unitCircleDiagrams.functions.sin,
      caption: 'sin 50&#176; &#8776; 0.766, the vertical leg',
      text: 'On the unit circle the hypotenuse is the radius, 1, so opposite over hypotenuse collapses to the length of the blue vertical leg: at 50&#176; it is 0.766, the highlighted first entry of the value row. The leg can never be longer than the radius, which is why the ratio never leaves [&#8722;1, 1]. Drag the point and watch the leg and the entry change together on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    cos: demoUnitFrame({
      svg: unitCircleDiagrams.functions.cos,
      caption: 'cos 50&#176; &#8776; 0.643, the horizontal leg',
      text: 'The red horizontal leg is the adjacent side over a hypotenuse of 1: cos&#8201;50&#176; &#8776; 0.643, the highlighted second entry. As the angle grows the red leg shrinks while the blue one lengthens, the two legs trading places at 45&#176;, which is the complementary relationship in one picture. Move the point toward 90&#176; and watch this entry fall to 0 on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    tan: demoUnitFrame({
      svg: unitCircleDiagrams.functions.tan,
      caption: 'tan 50&#176; &#8776; 1.192, the slope of the radius',
      text: 'Opposite over adjacent is the blue leg divided by the red one, 0.766/0.643 &#8776; 1.192, and that ratio is exactly the slope of the radius line. Near 90&#176; the red leg shrinks toward zero and the ratio grows without bound, which is why the table prints Undefined there. Steer the radius toward vertical and watch the highlighted entry run away on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    csc: demoUnitFrame({
      svg: unitCircleDiagrams.functions.csc,
      caption: 'csc 30&#176; = 2, hypotenuse over opposite',
      text: 'At 30&#176; the blue leg is exactly half the radius, so hypotenuse over opposite is exactly 2, the highlighted entry. Because the leg is at most the radius, the reciprocal is never between &#8722;1 and 1, and where the leg vanishes, at 0&#176; and 180&#176;, the table prints Undefined. Shrink the leg toward the axis and watch the entry grow on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    sec: demoUnitFrame({
      svg: unitCircleDiagrams.functions.sec,
      caption: 'sec 60&#176; = 2, hypotenuse over adjacent',
      text: 'At 60&#176; the red leg is half the radius, so hypotenuse over adjacent is exactly 2. The picture is the cosecant one with the roles of the legs exchanged: the same bound |sec&#8201;&#952;| &#8805; 1, and Undefined where the red leg vanishes at 90&#176; and 270&#176;. Compare the two reciprocal columns at any angle on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    cot: demoUnitFrame({
      svg: unitCircleDiagrams.functions.cot,
      caption: 'cot 45&#176; = 1, adjacent over opposite',
      text: 'At 45&#176; the two legs are equal, so adjacent over opposite is exactly 1, and so is its reciprocal in the tangent column beside it. Away from 45&#176; the two columns are reciprocals of each other, cotangent falling as tangent rises, with Undefined where the blue leg vanishes at 0&#176; and 180&#176;. Watch the two columns swap magnitudes across 45&#176; on the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    reduceToTwo: demoUnitFrame({
      svg: renderRelationMap(rmReduceToTwo),
      caption: 'Four functions, two roots',
      text: 'Each of the other four is an arrow away from sine or cosine, and the arrow carries the whole relation. Nothing in the set is independent: fix the two at the top and the other four are already decided.',
    }),
    domainRange: demoUnitFrame({
      svg: renderCurveFeatureV3(cfDomainRange),
      caption: 'Six functions, two patterns',
      text: 'The dashed lines mark where each function is undefined. Tangent and secant break in exactly the same places, because both divide by cosine; cotangent and cosecant break in the same places as each other, because both divide by sine. Sine and cosine divide by nothing and never break.',
    }),
    fromOneValue: demoUnitFrame({
      svg: renderRelationMap(rmFromOneValue),
      caption: 'From one value to all six',
      text: 'The Pythagorean identity settles how big the second value is; the quadrant settles whether it is positive or negative. Once both are known the remaining four are reciprocals and a quotient away &#8212; and without the quadrant, half of them would have the wrong sign.',
    }),
  };

  const sixTrigOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Six functions in three pairs',
    preface: 'The six trigonometric functions pair up by behaviour: one pair is bounded, two pairs are unbounded.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Learn the pairs',
    conclusion: 'Sine and cosine are bounded and continuous; tangent and cotangent are unbounded with half-period π; secant and cosecant are unbounded outside [−1, 1].',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'The six trigonometric functions', children: [
        { id: 'sc', name: 'Sine and cosine', def: 'bounded and continuous', children: [
          { id: 'sin', name: 'sin', def: 'y-coordinate; odd', example: 'period 2π' },
          { id: 'cos', name: 'cos', def: 'x-coordinate; even', example: 'period 2π' },
        ] },
        { id: 'tc', name: 'Tangent and cotangent', def: 'unbounded, half-period π', children: [
          { id: 'tan', name: 'tan', def: 'odd', example: 'sin/cos' },
          { id: 'cot', name: 'cot', def: 'odd', example: 'cos/sin' },
        ] },
        { id: 'scs', name: 'Secant and cosecant', def: 'unbounded outside [−1, 1]', children: [
          { id: 'sec', name: 'sec', def: 'even', example: '1/cos' },
          { id: 'csc', name: 'csc', def: 'odd', example: '1/sin' },
        ] },
      ] },
    ],
  };

  // BeforeAfter (obj7): the section's sec θ tan θ, rewritten in sine and cosine
  const sineCosineBeforeAfter = {
    header: {
      kicker: 'Reciprocal and quotient relationships',
      title: 'Write everything in sine and cosine',
      lede: 'One of the most reliable first steps when simplifying a trigonometric expression.',
    },
    before: {
      form: 'Mixed functions',
      expr: '$\\sec\\theta\\,\\tan\\theta$',
      meta: 'Two different functions, neither of them sine or cosine',
    },
    after: {
      form: 'Sine and cosine only',
      expr: '$\\dfrac{\\sin\\theta}{\\cos^2\\theta}$',
      meta: 'One fraction in the two base functions',
    },
    operation: {
      name: 'Rewrite',
      desc: 'reciprocal for secant, quotient for tangent',
      detailsLabel: 'Show working',
      detailsTitle: '',
      details: '$$\\sec\\theta\\,\\tan\\theta = \\frac{1}{\\cos\\theta} \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta}$$',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'Each function was replaced by its form in sine and cosine, and the product collapsed into one fraction.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The value, at every angle where both secant and tangent are defined.' },
    ],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'excluding-a-single-angle', name: `Excluding a single angle`, errorAt: 0,
        what: `The domain of tangent is written by excluding only the first angle where it fails, $\\frac{\\pi}{2}$, as if the problem happened once. Cosine is zero at infinitely many angles, and tangent is undefined at every one of them.`,
        wrong: [`$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ is undefined at $\\theta = \\frac{\\pi}{2}$, so the domain is written as $\\theta \\neq \\frac{\\pi}{2}$. This leaves $\\theta = -\\frac{\\pi}{2}$ and $\\theta = \\frac{3\\pi}{2}$ in the domain.`],
        right: [`$\\cos\\theta = 0$ at $\\theta = \\ldots, -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\ldots$, one every $\\pi$, so the domain is $\\theta \\neq \\frac{\\pi}{2} + n\\pi$, $n \\in \\mathbb{Z}$. At $\\theta = \\frac{3\\pi}{2}$, $\\sin\\theta = -1$ and $\\cos\\theta = 0$, so the ratio $\\frac{-1}{0}$ is undefined.`],
        why: `In right-triangle work the angle never reaches $\\frac{\\pi}{2}$, so $90°$ is the only trouble spot ever met. On the unit circle the terminal side becomes vertical twice in every full turn.`,
        check: `List the angles in one full turn $[0, 2\\pi)$ where $\\cos\\theta = 0$. There are two, $\\frac{\\pi}{2}$ and $\\frac{3\\pi}{2}$, so a domain that excludes only one of them is incomplete.` },
      { id: 'using-the-inverse-sine-key', name: `Using the inverse sine key`, errorAt: 0,
        what: `Cosecant is computed with the $\\sin^{-1}$ key, because $\\sin^{-1}$ looks like one over sine. That key gives the inverse function, which returns an angle, not a reciprocal.`,
        wrong: [`$\\csc 30°$ is entered as $\\sin^{-1}(30)$. The calculator reports an error, since $\\sin^{-1}$ accepts only inputs from $-1$ to $1$. Even with a valid input the key answers a different question: $\\sin^{-1}(0.5) = 30°$ is the angle whose sine is $0.5$.`],
        right: [`$\\csc 30° = \\frac{1}{\\sin 30°} = \\frac{1}{1/2} = 2$. On a calculator, find $\\sin 30° = 0.5$ first, then take its reciprocal.`],
        why: `In algebra $x^{-1} = \\frac{1}{x}$, so $\\sin^{-1}$ reads as a reciprocal. Written on a function name, the $-1$ means the inverse function instead.`,
        check: `A cosecant value is never between $-1$ and $1$. If the result is an error, an angle, or a number inside $(-1, 1)$, the wrong key was used.` },
      { id: 'pairing-secant-with-sine', name: `Pairing secant with sine`, errorAt: 0,
        what: `The reciprocal pairs are matched by their first letters: secant with sine, cosecant with cosine. The actual pairs are the other way round.`,
        wrong: [`$\\sec 60° = \\frac{1}{\\sin 60°} = \\frac{1}{\\sqrt{3}/2} = \\frac{2}{\\sqrt{3}} \\approx 1.155$.`],
        right: [`$\\sec 60° = \\frac{1}{\\cos 60°} = \\frac{1}{1/2} = 2$. The value $\\frac{2}{\\sqrt{3}} \\approx 1.155$ belongs to $\\csc 60°$.`],
        why: `Secant and sine both start with s, and cosecant and cosine both start with co, so the names seem to match up that way.`,
        check: `Each reciprocal pair contains exactly one name with the prefix co: sine and cosecant, cosine and secant, tangent and cotangent. A quick test is $\\theta = 0$: $\\sec 0 = \\frac{1}{\\cos 0} = 1$, while $\\frac{1}{\\sin 0}$ is undefined.` },
      { id: 'dropping-the-quadrant-sign', name: `Dropping the quadrant sign`, errorAt: 0,
        what: `The value at the reference angle is taken as the final answer, and the sign from Step 2 is never applied. Reference angles are acute, so every value looked up for them is positive, and so is every answer.`,
        wrong: [`$210°$ has reference angle $210° - 180° = 30°$, so $\\sin(210°) = \\sin(30°) = \\frac{1}{2}$.`],
        right: [`$210°$ lies in Quadrant III ($180° < 210° < 270°$), where sine is negative. So $\\sin(210°) = -\\sin(30°) = -\\frac{1}{2}$.`],
        why: `The reference-angle lookup is the step that produces the number, and it feels like the end of the work. The sign comes from a separate step that is easy to skip.`,
        check: `Picture the point on the unit circle. At $210°$ it lies below the $x$-axis, so its $y$-coordinate, the sine, must be negative.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'ratios', name: 'Ratio definitions', sub: 'Each function as a ratio of two sides of a right triangle, for an acute angle; each one sits beside its reciprocal.', pairs: [
        [{ formula: '$\\displaystyle \\sin\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{hypotenuse}}$', text: 'Never more than $1$, since the hypotenuse is the longest side; [the sine function](!#1) extends it to every angle.' },
         { formula: '$\\displaystyle \\csc\\theta = \\frac{\\text{hypotenuse}}{\\text{side opposite to }\\theta}$', text: 'The sine ratio turned upside down, undefined where $\\sin\\theta = 0$, as [the cosecant function](!#4) shows.' }],
        [{ formula: '$\\displaystyle \\cos\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{hypotenuse}}$', text: 'Also never more than $1$; on the unit circle it becomes the $x$-coordinate, as in [the cosine function](!#2).' },
         { formula: '$\\displaystyle \\sec\\theta = \\frac{\\text{hypotenuse}}{\\text{side adjacent to }\\theta}$', text: 'The cosine ratio turned upside down, undefined where $\\cos\\theta = 0$, from [the secant function](!#5).' }],
        [{ formula: '$\\displaystyle \\tan\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{side adjacent to }\\theta}$', text: 'The slope of the terminal side, defined only for $\\theta \\neq \\frac{\\pi}{2} + n\\pi$, as [the tangent function](!#3) explains.' },
         { formula: '$\\displaystyle \\cot\\theta = \\frac{\\text{side adjacent to }\\theta}{\\text{side opposite to }\\theta}$', text: 'The tangent ratio turned upside down, undefined where $\\sin\\theta = 0$, from [the cotangent function](!#6).' }],
      ] },
      { id: 'reciprocal', name: 'Reciprocal identities', sub: 'The three less familiar functions written as one over a familiar one.', pairs: [
        [{ formula: '$\\displaystyle \\csc\\theta = \\frac{1}{\\sin\\theta}$', text: 'Cosecant pairs with sine, as [the reciprocal relationships](!#7) list.' },
         { formula: '$\\displaystyle \\sec\\theta = \\frac{1}{\\cos\\theta}$', text: 'Secant pairs with cosine, not with sine; see [the reciprocal relationships](!#7).' }],
        [{ formula: '$\\displaystyle \\cot\\theta = \\frac{1}{\\tan\\theta}$', text: 'Cotangent pairs with tangent, from [the reciprocal relationships](!#7).' }, ''],
        [{ formula: '$\\sin\\theta \\cdot \\csc\\theta = 1, \\quad \\cos\\theta \\cdot \\sec\\theta = 1, \\quad \\tan\\theta \\cdot \\cot\\theta = 1$', text: 'Within each pair the product is $1$ wherever both functions are defined, as [the same section](!#7) notes.' }, ''],
      ] },
      { id: 'quotient', name: 'Quotient identities', sub: 'Tangent and cotangent written with sine and cosine alone.', pairs: [
        [{ formula: '$\\displaystyle \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$', text: 'Sine over cosine; with the reciprocal identities it rewrites any expression in sine and cosine, as [the quotient relationships](!#7) show.' },
         { formula: '$\\displaystyle \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$', text: 'Cosine over sine, the same quotient upside down; see [the quotient relationships](!#7).' }],
      ] },
    ],
  };

   return {
      props:{
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    sixTrigOutline,
    sineCosineBeforeAfter,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj7Table,
         obj8Table,
         obj9Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Trigonometric Functions | Learn Math Class",
        description: "Learn all six trigonometric functions: sine, cosine, tangent, cosecant, secant, and cotangent with domain, range, and evaluation methods for any angle.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/functions",
         name: "Trigonometric Functions",
        // Surfaced on the /trigonometry hub via buildSectionData extraction.
        hubDescription: `Trigonometric functions lie at the heart of trigonometry, originally emerging from the study of right triangles and the unit circle. Today, they serve as indispensable tools in mathematics, especially in calculus, analysis, and mathematical modeling of periodic phenomena.

The most fundamental functions are the **sine**, **cosine**, and **tangent**, along with their reciprocals **cosecant**, **secant**, and **cotangent**. These form the core set of **basic trigonometric functions**. Other function families — such as inverse, hyperbolic, and complex extensions — also exist and are important in advanced contexts, but this section focuses primarily on the classical real-valued functions and their mathematical behavior.

This part of the trigonometry module is dedicated to exploring the **analytical structure** of trigonometric functions:

* **Definitions**: from geometric constructions to analytic formulations via power series and differential equations
* **Properties**: including periodicity, symmetry, continuity, and boundedness
* **Identities**: such as angle sum/difference formulas, double-angle identities, and Pythagorean relations
* **Graphs and Transformations**: visual behaviors and effects of shifts, stretches, and reflections
* **Equations**: solving trigonometric equations and analyzing their solutions
* **Mathematical Applications**: their roles in Fourier analysis, differential equations, and linear algebra

Whether you are analyzing waveforms, studying rotations, or decomposing functions into periodic components, a strong grasp of trigonometric functions provides a powerful mathematical toolkit.`
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function FunctionsPage({ pageTheorems,  formulaSummaryData, pitfallData,sixTrigOutline, sineCosineBeforeAfter, seoData,sectionsContent , introContent, obj7Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `In a right triangle, sin θ is opposite over hypotenuse — but only for angles between 0° and 90°.`,
        content: [
          `A right triangle cannot have an angle of $150°$ or $-30°$. Rotations, waves and cycles need the sine of every angle.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Beyond 90° the triangle disappears, but the unit circle still gives a value.`,
        content: [
          ciTable('anglesTable'),
          `On the unit circle the hypotenuse is $1$, so for an acute angle the $y$-coordinate equals opposite over hypotenuse. For every other angle the $y$-coordinate simply keeps going.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **sine function** assigns to every real number $\\theta$ the $y$-coordinate of the point at angle $\\theta$ on the unit circle; for acute angles this is the [sine](!/trigonometry/definitions#sine) ratio, opposite over hypotenuse.`,
        formula: [
          `In a right triangle, the sine of an acute angle $\\theta$ is the ratio of the side opposite to $\\theta$ to the hypotenuse:`,
          `@academic[formula_callout:Sine Definition
$$\\sin\\theta = \\frac{\\text{side opposite to }\\theta}{\\text{hypotenuse}}$$
/trigonometry/formulas#sine_definition]@`,
          `@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@`,
          `This ratio is bounded above by 1 (the hypotenuse is always the longest side) and is positive for any acute angle. The right-triangle definition is restricted to $0 < \\theta < \\frac{\\pi}{2}$; the [unit circle](!/trigonometry/unit-circle) extends the function to every real number by reinterpreting $\\sin\\theta$ as the $y$-coordinate of the point on the circle at angle $\\theta$.`,
        ],
        footer: `So $\\sin 30° = \\frac{1}{2}$ from the triangle, while $\\sin 150° = \\frac{1}{2}$ and $\\sin 270° = -1$ come from the circle.`,
      },
      {
        id: 'kind',
        lead: `Extended this way, sine is a function on the whole real line, with values from −1 to 1.`,
        content: [
          `Once extended, the domain of sine becomes the entire real line, and its range is the closed interval $[-1, 1]$. The function equals zero whenever the terminal side of $\\theta$ lies on the $x$-axis — at $\\theta = n\\pi$ for every integer $n$. It reaches its maximum of $1$ at $\\theta = \\frac{\\pi}{2} + 2n\\pi$ and its minimum of $-1$ at $\\theta = \\frac{3\\pi}{2} + 2n\\pi$.`,
          `Sine is periodic with period $2\\pi$: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ for all $\\theta$. It is an odd function: $\\sin(-\\theta) = -\\sin(\\theta)$, which means its [graph](!/trigonometry/graphs) is symmetric about the origin. On the interval $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, sine is strictly increasing — a fact that becomes essential when defining the [inverse sine function](!/trigonometry/inverse-functions).`,
          <div key={'unit-sin'} dangerouslySetInnerHTML={{ __html: demoUnits.sin }} />,
          `The graph of the sine function is nothing more than this leg length plotted against the angle.`,
          `Because the sine function is continuous, bounded, periodic, and smooth, it serves as the prototype for modeling any oscillating quantity. The general sinusoidal model $y = A\\sin(Bx - C) + D$ modifies amplitude, period, phase, and baseline, but the underlying behavior is always that of the sine function.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost for acute angles: the circle reproduces every triangle value.`,
        content: [
          `In the first row the triangle and the circle agree: $\\sin 30° = \\frac{1}{2}$ either way. The same holds for every angle between $0°$ and $90°$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The extension brings negative values, which no ratio of side lengths can produce.`,
        content: [
          `$\\sin 270° = -1$ has no triangle behind it; its sign comes from where the point sits on the circle, below the $x$-axis.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the cosine, tangent, cosecant, secant and cotangent functions, notation, and how the six functions relate.`,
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
                  <div key={'unit-cos'} dangerouslySetInnerHTML={{ __html: demoUnits.cos }} />,
          `Cosine is therefore the sine of the complementary angle, a fact the cofunction identities make precise.`,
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
                  <div key={'unit-tan'} dangerouslySetInnerHTML={{ __html: demoUnits.tan }} />,
          `The tangent is the one primary function whose range is all of the real numbers.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-csc-sec-range'} id="csc-sec-range" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
                  <div key={'unit-csc'} dangerouslySetInnerHTML={{ __html: demoUnits.csc }} />,
          `Every statement about cosecant is a statement about sine turned upside down.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-sec'} dangerouslySetInnerHTML={{ __html: demoUnits.sec }} />,
          `Secant inherits its sign and its zeros of definition directly from cosine.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-cot'} dangerouslySetInnerHTML={{ __html: demoUnits.cot }} />,
          `The six functions are thus two lengths and four ratios built from them.`,
        ]
    },

    // obj7: prose + reciprocal/quotient identity aggregation table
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
            current={'/trigonometry/functions'}
          />,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-reciprocal-identities'} id="reciprocal-identities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <Theorem key={'thm-quotient-identities'} id="quotient-identities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3AfterRule4,
          <div key={'unit-reduceToTwo'} dangerouslySetInnerHTML={{ __html: demoUnits.reduceToTwo }} />,
          `This is why a proof can usually be finished by rewriting everything in terms of $\\sin\\theta$ and $\\cos\\theta$.`,
          <DiagramFrame
            key={'feature-matrix-functions-reciprocal-quotient-relationships-matrix'}
            id="functions-reciprocal-quotient-relationships-matrix"
            title="Reciprocal and Quotient Relationships"
            source="/trigonometry/functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj7-diagram'}
            id="sine-cosine-before-after"
            title="Rewriting sec θ tan θ in sine and cosine"
            source="/trigonometry/functions"
            before={"The table lists the relationships; here they are used once, on the section's example."}
            after={"Any expression in the six functions can be rewritten this way, which is why a proof can usually be finished in terms of $\\sin\\theta$ and $\\cos\\theta$ alone. The [identities](!/trigonometry/identities) page builds on the same two functions."}
          >
            <BeforeAfter
              data={sineCosineBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },

    // obj8: prose + domain & range aggregation table
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-domainRange'} dangerouslySetInnerHTML={{ __html: demoUnits.domainRange }} />,
          `The range restrictions matter just as much: $\\sin x = 2$ has no solution because 2 lies outside $[-1, 1]$.`,
          <DiagramFrame
            key={'feature-matrix-functions-domain-range-summary-matrix'}
            id="functions-domain-range-summary-matrix"
            title="Domain and Range Summary"
            source="/trigonometry/functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },

    // obj9: prose + quadrant-signs aggregation table (supports the sign-by-quadrant step)
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'case-graph-trig-quadrant-sign-grid'}
            id="trig-quadrant-sign-grid"
            title="The sign in each quadrant"
            source="/trigonometry/functions"
            related={false}
            before={"Each function over one turn, $0$ to $2\\pi$, split into the four quadrants. A reciprocal has the same sign, so it shares the row. Pick a column to see where the value is positive or negative."}
            after={"Sine follows the $y$-coordinate and cosine the $x$-coordinate; tangent is positive where the two agree in sign."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
          `@academic[punchline:Every angle is evaluated at an acute reference angle; the quadrant only decides the sign.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <div key={'unit-fromOneValue'} dangerouslySetInnerHTML={{ __html: demoUnits.fromOneValue }} />,
          `Starting from tangent instead works the same way, with a right triangle supplying the missing magnitude.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find all trig values from one given value](!/trigonometry/methods/exact-values) →@`,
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
            id="trig-function-formula-summary"
            title="The six trigonometric functions"
            source="/trigonometry/functions"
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
            id="trig-function-pitfalls"
            title="Common pitfalls with the six functions"
            source="/trigonometry/functions"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj11: NEW capstone — six-function character card
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-functions-summary-six-functions-at-matrix'}
            id="functions-summary-six-functions-at-matrix"
            title="Summary: The Six Functions at a Glance"
            source="/trigonometry/functions"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj11-diagram'}
            id="six-trig-functions-outline"
            title="The six trigonometric functions"
            source="/trigonometry/functions"
          >
            <TaxonomyOutline data={sixTrigOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/functions" />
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