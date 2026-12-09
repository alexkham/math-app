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
//     'unit circle',
//     'unit circle definition',
//     'unit circle coordinates',
//     'sine and cosine on unit circle',
//     'reference angles',
//     'quadrant sign rules',
//     'ASTC mnemonic',
//     'exact trigonometric values',
//     'Pythagorean identity',
//     'standard angles unit circle',
//     'coterminal angles unit circle',
//     'negative angles trigonometry',
//     'circular motion to waves',
//     'unit circle equation x2 y2 1'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — aggregation: quadrant sign patterns
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Sign of x (cos θ)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Sign of y (sin θ)</th>
//       <th style="${tableHeaders.aggregation}">Positive functions</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">ASTC</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I (0°–90°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all six</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II (90°–180°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin, csc</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">S</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III (180°–270°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan, cot</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">T</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV (270°–360°)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">+</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−</td>
//       <td style="padding: 12px 15px; color: #34495e;">cos, sec</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">C</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: reference angle formula by quadrant
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Quadrant of θ</th>
//       <th style="${tableHeaders.aggregation}">Reference angle (degrees)</th>
//       <th style="${tableHeaders.aggregation}">Reference angle (radians)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">180° − θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π − θ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ − 180°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ − π</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV</td>
//       <td style="padding: 12px 15px; color: #34495e;">360° − θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">2π − θ</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — summary capstone: the sixteen standard angles
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary} text-align: center;">Angle (degrees)</th>
//       <th style="${tableHeaders.summary} text-align: center;">Angle (radians)</th>
//       <th style="${tableHeaders.summary} text-align: center;">(cos θ, sin θ)</th>
//       <th style="${tableHeaders.summary} text-align: center;">Quadrant</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (+x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">30°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√3/2, 1/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">45°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√2/2, √2/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">60°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1/2, √3/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">90°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (+y)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">120°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1/2, √3/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">135°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π/4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√2/2, √2/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">150°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√3/2, 1/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">180°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (−x)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">210°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π/6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√3/2, −1/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">225°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√2/2, −√2/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">240°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4π/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1/2, −√3/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">270°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, −1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (−y)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">300°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1/2, −√3/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">IV</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">315°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π/4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√2/2, −√2/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">IV</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">330°</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">11π/6</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">(√3/2, −1/2)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">IV</td>
//     </tr>
//   </tbody>
// </table>
// `

//   const faqQuestions = {
//     obj1: {
//       question: "What is the unit circle?",
//       answer: "The unit circle is a circle centered at the origin with radius 1, defined by the equation x² + y² = 1. It is the fundamental tool for extending trigonometric functions beyond right triangles to all real numbers. The coordinates of any point on the unit circle at angle θ are (cos θ, sin θ)."
//     },
//     obj2: {
//       question: "How do you find trigonometric values using the unit circle?",
//       answer: "Place the angle in standard position with vertex at the origin and initial side along the positive x-axis. The terminal side intersects the unit circle at a point (x, y). The x-coordinate is cosine and the y-coordinate is sine. All other functions are derived from these two: tan θ = y/x, sec θ = 1/x, csc θ = 1/y, and cot θ = x/y."
//     },
//     obj3: {
//       question: "What are reference angles and how do they work?",
//       answer: "A reference angle is the acute angle between the terminal side of an angle and the x-axis, always between 0° and 90°. The trigonometric function values at any angle equal the values at its reference angle, with the sign determined by the quadrant. This reduces evaluation to knowing first-quadrant values and applying the correct sign."
//     },
//     obj4: {
//       question: "What is the Pythagorean identity?",
//       answer: "The Pythagorean identity states cos²θ + sin²θ = 1 for every real number θ. It follows directly from the equation of the unit circle, since the coordinates (cos θ, sin θ) must satisfy x² + y² = 1. Dividing by cos²θ or sin²θ produces the related identities 1 + tan²θ = sec²θ and 1 + cot²θ = csc²θ."
//     },
//     obj5: {
//       question: "What are the exact values on the unit circle?",
//       answer: "The sixteen standard angles (multiples of 30° and 45°) have exact coordinates built from five values: 0, 1/2, √2/2, √3/2, and 1. First-quadrant values come from the 30-60-90 and 45-45-90 special triangles. All other quadrant values are obtained by adjusting signs according to the quadrant while keeping the same magnitudes."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Unit Circle",
//       "description": "Master the unit circle: learn how coordinates define sine and cosine, use reference angles and quadrant signs, and find exact trigonometric values for all standard angles.",
//       "url": "https://www.learnmathclass.com/trigonometry/unit-circle",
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
//         "name": "Unit Circle"
//       },
//       "teaches": [
//         "Definition and equation of the unit circle x² + y² = 1",
//         "Coordinates as trigonometric values (cos θ, sin θ)",
//         "Standard position and the terminal side of an angle",
//         "Sign patterns across the four quadrants (ASTC)",
//         "Reference angles and their role in evaluation",
//         "Exact values for all sixteen standard angles",
//         "The Pythagorean identity and its derived forms",
//         "Handling angles beyond one rotation and negative angles",
//         "Connection between circular motion and wave behavior",
//         "Complete reference table of the sixteen standard angles with their exact (cos θ, sin θ) coordinates"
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
//           "name": "Unit Circle",
//           "item": "https://www.learnmathclass.com/trigonometry/unit-circle"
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

// //  obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## The Circle
 
// // - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ centered at the origin
// // - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate of the point at angle $\\theta$
// // - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate of the point at angle $\\theta$
 
// // ## Angle Placement
 
// // - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
// // - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray along the positive $x$-axis
// // - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation, intersecting the circle
 
// // ## Angle Classification
 
// // - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — different rotations landing at the same point
// // - [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — terminal side on a coordinate axis
// // - [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, isolating magnitude from sign
// // - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// // - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// // ## Formulas Used 

// // - [Pythagorean Identity - Sine Cosine](!/trigonometry/formulas#pythagorean_identity_-_sine_cosine) —  $\\sin^2\\theta + \\cos^2\\theta = 1$
// // - [Pythagorean Identity - Tangent Secant](!/trigonometry/formulas#pythagorean_identity_-_tangent_secant) — $1 + \\tan^2\\theta = \\sec^2\\theta$
// // - [Pythagorean Identity - Cotangent Cosecant](!/trigonometry/formulas#pythagorean_identity_-_cotangent_cosecant) — $1 + \\cot^2\\theta = \\csc^2\\theta$

// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },

// //     obj1: {
// //     title: `Definition and Equation`,
// //     content: `The unit circle is defined by two conditions: its center is at the origin of the coordinate plane, and its radius is 1. Every point $(x, y)$ on the circle satisfies:

// // $$x^2 + y^2 = 1$$

// // This equation is a direct application of the Pythagorean theorem (or equivalently, the distance formula): a point lies on the unit circle if and only if its distance from the origin is exactly 1.

// // The choice of radius 1 is deliberate. It eliminates the denominator from the [right triangle](!/trigonometry/right-triangle) definitions. In a right triangle inscribed in a circle of radius $r$, the sine of an angle is $\\frac{\\text{opposite}}{r}$ and the cosine is $\\frac{\\text{adjacent}}{r}$. When $r = 1$, these reduce to simply the opposite and adjacent sides — or equivalently, the $y$- and $x$-coordinates of the point where the terminal side meets the circle. The unit circle strips away the division and makes the coordinates themselves equal to the trigonometric values.

// // Any circle of radius $r$ could serve a similar purpose — the values would just need to be divided by $r$. But with $r = 1$, no division is necessary, and the connection between geometry and function values is as direct as possible.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Coordinates as Trigonometric Values`,
// //     content: `For any angle $\\theta$ placed in standard position (vertex at the origin, initial side along the positive $x$-axis), the terminal side intersects the unit circle at exactly one point. The coordinates of that point define cosine and sine:

// // $$(\\cos\\theta, \\sin\\theta)$$

// // The $x$-coordinate is $\\cos\\theta$. The $y$-coordinate is $\\sin\\theta$. This is the definition — not a derived result, not an approximation, but the way sine and cosine are defined for arbitrary angles.

// // From these, the remaining four functions follow:

// // $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{y}{x} \\quad (x \\neq 0)$$

// // $$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{x}{y} \\quad (y \\neq 0)$$

// // $$\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{1}{x} \\quad (x \\neq 0)$$

// // $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{1}{y} \\quad (y \\neq 0)$$

// // For acute angles in the first quadrant, this definition agrees perfectly with the right triangle ratios. Dropping a perpendicular from the point $P = (\\cos\\theta, \\sin\\theta)$ to the $x$-axis creates a right triangle with hypotenuse 1 (the radius), horizontal leg $\\cos\\theta$, and vertical leg $\\sin\\theta$. The ratios opposite/hypotenuse and adjacent/hypotenuse reproduce $\\sin\\theta$ and $\\cos\\theta$ exactly. The unit circle definition is a generalization that preserves everything from the triangle definition while removing the constraint that $\\theta$ be acute.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Standard Position and the Terminal Side`,
// //     content: `An angle is in standard position when its vertex sits at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray obtained by rotating the initial side through the angle $\\theta$. The direction of rotation determines the sign: counterclockwise is positive, clockwise is negative.

// // The terminal side is what matters for trigonometric evaluation. It determines where the angle "lands" on the unit circle and therefore what point $(\\cos\\theta, \\sin\\theta)$ it produces. Two different rotations that end at the same terminal side — such as $45°$ and $405°$, or $120°$ and $-240°$ — produce the same point on the circle and therefore the same values of all six trigonometric functions.

// // Angles whose terminal sides fall along the coordinate axes — $0°$, $90°$, $180°$, $270°$, and their equivalents — are called quadrantal angles. Their trigonometric values come directly from the axis coordinates:

// // - $\\theta = 0°$: point $(1, 0)$ → $\\cos(0°) = 1$, $\\sin(0°) = 0$
// // - $\\theta = 90°$: point $(0, 1)$ → $\\cos(90°) = 0$, $\\sin(90°) = 1$
// // - $\\theta = 180°$: point $(-1, 0)$ → $\\cos(180°) = -1$, $\\sin(180°) = 0$
// // - $\\theta = 270°$: point $(0, -1)$ → $\\cos(270°) = 0$, $\\sin(270°) = -1$

// // At quadrantal angles, some trigonometric functions are undefined. Tangent and secant require $\\cos\\theta \\neq 0$, so they are undefined at $90°$ and $270°$. Cotangent and cosecant require $\\sin\\theta \\neq 0$, so they are undefined at $0°$ and $180°$. These points of undefinedness correspond to vertical asymptotes on the [graphs](!/trigonometry/graphs) and to excluded values in the domains of the [trigonometric functions](!/trigonometry/functions).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Four Quadrants and Sign Patterns`,
// //     content: `The coordinate axes divide the plane into four quadrants, and the signs of $x$ and $y$ in each quadrant determine the signs of the trigonometric functions.

// // **Quadrant I** ($0° < \\theta < 90°$): both $x > 0$ and $y > 0$. All six trigonometric functions are positive.

// // **Quadrant II** ($90° < \\theta < 180°$): $x < 0$, $y > 0$. Sine and cosecant are positive (they depend on $y$). Cosine, secant, tangent, and cotangent are negative.

// // **Quadrant III** ($180° < \\theta < 270°$): both $x < 0$ and $y < 0$. Tangent and cotangent are positive (the ratio of two negatives is positive). Sine, cosine, cosecant, and secant are negative.

// // **Quadrant IV** ($270° < \\theta < 360°$): $x > 0$, $y < 0$. Cosine and secant are positive (they depend on $x$). Sine, cosecant, tangent, and cotangent are negative.

// // The mnemonic ASTC — "All, Sine, Tangent, Cosine" — lists which group of functions is positive in each quadrant, starting from Quadrant I and moving counterclockwise. Various phrase mnemonics exist ("All Students Take Calculus" being the most common), but the underlying logic is more reliable than any mnemonic: $\\cos\\theta$ has the same sign as $x$, $\\sin\\theta$ has the same sign as $y$, and $\\tan\\theta$ is positive when $x$ and $y$ share the same sign.

// // Knowing the quadrant of an angle immediately determines the sign of every trigonometric function at that angle. This information, combined with the magnitude obtained from a reference angle, is sufficient to evaluate any trigonometric function at any standard angle.

// // The sign distribution across all four quadrants, with the ASTC letter for each, collects into the table below.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Reference Angles`,
// //     content: `The reference angle for a given angle $\\theta$ is the acute angle formed between the terminal side of $\\theta$ and the $x$-axis. It is always positive and always lies between $0°$ and $90°$ (or between $0$ and $\\frac{\\pi}{2}$). The reference angle captures the "magnitude" component of the trigonometric evaluation, while the quadrant determines the sign.

// // The computation depends on the quadrant:

// // - **Quadrant I**: reference angle $= \\theta$
// // - **Quadrant II**: reference angle $= 180° - \\theta$ (or $\\pi - \\theta$)
// // - **Quadrant III**: reference angle $= \\theta - 180°$ (or $\\theta - \\pi$)
// // - **Quadrant IV**: reference angle $= 360° - \\theta$ (or $2\\pi - \\theta$)

// // The key property: the trigonometric function values at any angle $\\theta$ equal the function values at the reference angle, up to a sign determined by the quadrant. Formally:

// // $$|\\sin\\theta| = \\sin(\\text{reference angle}), \\quad |\\cos\\theta| = \\cos(\\text{reference angle})$$

// // This reduces every trigonometric evaluation to two steps: (1) find the reference angle and evaluate the function there (using the known values from the [special right triangles](!/trigonometry/right-triangle)), and (2) attach the correct sign based on the quadrant.

// // For example, to evaluate $\\sin(225°)$: the angle is in Quadrant III, so the reference angle is $225° - 180° = 45°$. The sine of $45°$ is $\\frac{\\sqrt{2}}{2}$. Sine is negative in Quadrant III, so $\\sin(225°) = -\\frac{\\sqrt{2}}{2}$.

// // To evaluate $\\cos\\left(\\frac{5\\pi}{6}\\right)$: the angle is in Quadrant II (between $\\frac{\\pi}{2}$ and $\\pi$), so the reference angle is $\\pi - \\frac{5\\pi}{6} = \\frac{\\pi}{6}$. The cosine of $\\frac{\\pi}{6}$ is $\\frac{\\sqrt{3}}{2}$. Cosine is negative in Quadrant II, so $\\cos\\left(\\frac{5\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$.

// // Reference angles work because the unit circle has reflective symmetry across both axes. Points in different quadrants that share the same reference angle are mirror images of each other, differing only in the signs of their coordinates.

// // The four reference-angle formulas — one per quadrant, in both degree and radian forms — collect into a compact lookup table.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Exact Values for the Standard Angles`,
// //     content: `The sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $360°$ — each have exact trigonometric values expressible using only integers, fractions, and square roots. These values are not approximations; they are the precise coordinates of the corresponding points on the unit circle.

// // The first-quadrant values come directly from the [special right triangles](!/trigonometry/right-triangle):

// // - $(\\cos 0°, \\sin 0°) = (1, 0)$
// // - $(\\cos 30°, \\sin 30°) = \\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$
// // - $(\\cos 45°, \\sin 45°) = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$
// // - $(\\cos 60°, \\sin 60°) = \\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$
// // - $(\\cos 90°, \\sin 90°) = (0, 1)$

// // Every other standard angle shares one of these reference angles — $30°$, $45°$, or $60°$ — and its coordinates are obtained by adjusting signs according to the quadrant. For instance, $150°$ has reference angle $30°$ and lies in Quadrant II, so $\\cos(150°) = -\\frac{\\sqrt{3}}{2}$ and $\\sin(150°) = \\frac{1}{2}$. The angle $315°$ has reference angle $45°$ and lies in Quadrant IV, so $\\cos(315°) = \\frac{\\sqrt{2}}{2}$ and $\\sin(315°) = -\\frac{\\sqrt{2}}{2}$.

// // A useful observation: only five magnitudes ever appear as coordinates on the unit circle at standard angles: $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, and $1$. The entire unit circle diagram, with all sixteen labeled points, is built from just these five values with appropriate sign changes. Recognizing this pattern — rather than memorizing sixteen separate pairs — is the efficient path to fluency.

// // The sine values at $0°, 30°, 45°, 60°, 90°$ follow an ascending pattern: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ — that is, $0, \\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, 1$. Cosine follows the same values in reverse order. This mnemonic, while not a proof, provides a quick reconstruction of the first-quadrant values.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Pythagorean Identity`,
// //     content: `Every point on the unit circle satisfies $x^2 + y^2 = 1$. Since $x = \\cos\\theta$ and $y = \\sin\\theta$, substitution gives:

// // $$\\cos^2\\theta + \\sin^2\\theta = 1$$

// // This is the Pythagorean identity — the most fundamental equation in trigonometry. It holds for every real number $\\theta$, without exception. It is not an approximation, not a special case, and not restricted to any particular quadrant or angle type. It is an algebraic restatement of the geometric fact that sine and cosine are coordinates on a circle of radius 1.

// // The identity has two standard rearrangements:

// // $$\\sin^2\\theta = 1 - \\cos^2\\theta \\qquad \\text{and} \\qquad \\cos^2\\theta = 1 - \\sin^2\\theta$$

// // These substitutions appear constantly in simplification and equation solving. If an expression contains $\\sin^2\\theta$ and it would be simpler in terms of $\\cos\\theta$, replace $\\sin^2\\theta$ with $1 - \\cos^2\\theta$. The reverse substitution is equally common.

// // Dividing the Pythagorean identity by $\\cos^2\\theta$ (where $\\cos\\theta \\neq 0$) produces:

// // $$1 + \\tan^2\\theta = \\sec^2\\theta$$

// // Dividing by $\\sin^2\\theta$ (where $\\sin\\theta \\neq 0$) produces:

// // $$1 + \\cot^2\\theta = \\csc^2\\theta$$

// // These are the three Pythagorean [identities](!/trigonometry/identities) — all consequences of a single circle equation. They are among the most frequently used tools in the entire subject, appearing in identity proofs, expression simplification, [equation](!/trigonometry/equations) solving, integration, and the derivation of other [formulas](!/trigonometry/formulas).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Angles Beyond One Rotation and Negative Angles`,
// //     content: `The unit circle imposes no upper or lower bound on angles. An angle of $400°$ means a full counterclockwise rotation ($360°$) followed by an additional $40°$ — the terminal side lands at the same position as $40°$. An angle of $-150°$ means a clockwise rotation of $150°$. An angle of $1000°$ means two full rotations ($720°$) plus $280°$, so the terminal side coincides with that of $280°$.

// // This is the geometric meaning of coterminal angles: different amounts of rotation that end at the same point on the circle. Since the trigonometric values depend only on the terminal point — not on how many times the terminal side wound around to get there — coterminal angles always produce identical function values. The angle $\\theta$, the angle $\\theta + 360°$, the angle $\\theta - 360°$, and the angle $\\theta + 720°$ all yield the same sine, the same cosine, and the same everything else.

// // This wrapping behavior is the source of periodicity. The statement $\\sin(\\theta + 2\\pi) = \\sin\\theta$ is not an algebraic identity to be proved — it is a geometric inevitability. After a full rotation of $2\\pi$ radians, the point on the circle returns to its starting position, and the $y$-coordinate (sine) is unchanged. The same holds for cosine and for all functions derived from them. Tangent and cotangent repeat after just $\\pi$ radians because the ratio $\\frac{y}{x}$ returns to its original value after a half rotation (both $x$ and $y$ reverse sign, and the ratio of two negatives equals the ratio of the original positives).

// // The ability to handle arbitrary angles — large, small, negative, irrational multiples of $\\pi$ — is what transforms the trigonometric ratios of [right triangle trigonometry](!/trigonometry/right-triangle) into genuine [functions](!/trigonometry/functions) of a real variable, with the full apparatus of analysis (continuity, differentiability, integrability) available.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `From Circular Motion to Waves`,
// //     content: `Imagine a point $P$ moving counterclockwise around the unit circle at a constant rate. At any moment, the angle $\\theta$ swept from the positive $x$-axis determines the position $P = (\\cos\\theta, \\sin\\theta)$. Now track just the $y$-coordinate as $\\theta$ increases. It starts at $0$ (when $\\theta = 0$), rises to $1$ (at $\\theta = \\frac{\\pi}{2}$), returns to $0$ (at $\\theta = \\pi$), drops to $-1$ (at $\\theta = \\frac{3\\pi}{2}$), and returns to $0$ (at $\\theta = 2\\pi$). Then the pattern repeats.

// // Plot this $y$-coordinate against $\\theta$, and the result is the familiar wave shape of the [sine graph](!/trigonometry/graphs). The $x$-coordinate, tracked similarly, produces the cosine graph — the same wave, shifted by $\\frac{\\pi}{2}$.

// // This connection between circular motion and wave motion is not merely a visual analogy. It is the mathematical reason why trigonometric functions model oscillations. Any quantity that varies by cycling through a fixed pattern — a pendulum swinging, a voltage alternating, a season repeating — follows a path that can be described (or closely approximated) by sines and cosines. The unit circle is the generator, and the wave is its projection.

// // This perspective also explains why the [graphs](!/trigonometry/graphs) of sine and cosine are smooth, continuous, and bounded between $-1$ and $1$: coordinates on a unit circle must lie in $[-1, 1]$, and a point moving at constant speed around a smooth curve traces a smooth function. The amplitude corresponds to the radius (which is 1 for the unit circle), and the period corresponds to the time for one full revolution ($2\\pi$ radians).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     // NEW capstone section: obj10
// //     obj10:{
// //       title:`Summary: The Sixteen Standard Angles`,
// //       content:`The unit circle&apos;s computational payoff is a complete reference table for the sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $330°$. Each row lists the angle in both degree and radian form, the exact $(\\cos\\theta, \\sin\\theta)$ coordinate pair, and the quadrant. The coordinates are built from only five magnitudes — $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, $1$ — arranged with the correct signs by quadrant. This table underlies every standard-angle evaluation throughout trigonometry.`,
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

//  obj0: {
//     title: `Key Terms`,
//     content: `
// ## The Circle
 
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ centered at the origin
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate of the point at angle $\\theta$
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate of the point at angle $\\theta$
 
// ## Angle Placement
 
// - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
// - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray along the positive $x$-axis
// - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation, intersecting the circle
 
// ## Angle Classification
 
// - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — different rotations landing at the same point
// - [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — terminal side on a coordinate axis
// - [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, isolating magnitude from sign
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// ## Formulas Used 

// - [Pythagorean Identity - Sine Cosine](!/trigonometry/formulas#pythagorean_identity_-_sine_cosine) —  $\\sin^2\\theta + \\cos^2\\theta = 1$
// - [Pythagorean Identity - Tangent Secant](!/trigonometry/formulas#pythagorean_identity_-_tangent_secant) — $1 + \\tan^2\\theta = \\sec^2\\theta$
// - [Pythagorean Identity - Cotangent Cosecant](!/trigonometry/formulas#pythagorean_identity_-_cotangent_cosecant) — $1 + \\cot^2\\theta = \\csc^2\\theta$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//     obj1: {
//     title: `Definition and Equation`,
//     content: `The unit circle is defined by two conditions: its center is at the origin of the coordinate plane, and its radius is 1. Every point $(x, y)$ on the circle satisfies:

// $$x^2 + y^2 = 1$$

// This equation is a direct application of the Pythagorean theorem (or equivalently, the distance formula): a point lies on the unit circle if and only if its distance from the origin is exactly 1.

// The choice of radius 1 is deliberate. It eliminates the denominator from the [right triangle](!/trigonometry/right-triangle) definitions. In a right triangle inscribed in a circle of radius $r$, the sine of an angle is $\\frac{\\text{opposite}}{r}$ and the cosine is $\\frac{\\text{adjacent}}{r}$. When $r = 1$, these reduce to simply the opposite and adjacent sides — or equivalently, the $y$- and $x$-coordinates of the point where the terminal side meets the circle. The unit circle strips away the division and makes the coordinates themselves equal to the trigonometric values.

// Any circle of radius $r$ could serve a similar purpose — the values would just need to be divided by $r$. But with $r = 1$, no division is necessary, and the connection between geometry and function values is as direct as possible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Coordinates as Trigonometric Values`,
//     content: `For any angle $\\theta$ placed in standard position (vertex at the origin, initial side along the positive $x$-axis), the terminal side intersects the unit circle at exactly one point. The coordinates of that point define cosine and sine:

// $$(\\cos\\theta, \\sin\\theta)$$

// The $x$-coordinate is $\\cos\\theta$. The $y$-coordinate is $\\sin\\theta$. This is the definition — not a derived result, not an approximation, but the way sine and cosine are defined for arbitrary angles.

// From these, the remaining four functions follow:

// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{y}{x} \\quad (x \\neq 0)$$

// $$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{x}{y} \\quad (y \\neq 0)$$

// $$\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{1}{x} \\quad (x \\neq 0)$$

// $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{1}{y} \\quad (y \\neq 0)$$

// For acute angles in the first quadrant, this definition agrees perfectly with the right triangle ratios. Dropping a perpendicular from the point $P = (\\cos\\theta, \\sin\\theta)$ to the $x$-axis creates a right triangle with hypotenuse 1 (the radius), horizontal leg $\\cos\\theta$, and vertical leg $\\sin\\theta$. The ratios opposite/hypotenuse and adjacent/hypotenuse reproduce $\\sin\\theta$ and $\\cos\\theta$ exactly. The unit circle definition is a generalization that preserves everything from the triangle definition while removing the constraint that $\\theta$ be acute.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Standard Position and the Terminal Side`,
//     content: `An angle is in standard position when its vertex sits at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray obtained by rotating the initial side through the angle $\\theta$. The direction of rotation determines the sign: counterclockwise is positive, clockwise is negative.

// The terminal side is what matters for trigonometric evaluation. It determines where the angle "lands" on the unit circle and therefore what point $(\\cos\\theta, \\sin\\theta)$ it produces. Two different rotations that end at the same terminal side — such as $45°$ and $405°$, or $120°$ and $-240°$ — produce the same point on the circle and therefore the same values of all six trigonometric functions.

// Angles whose terminal sides fall along the coordinate axes — $0°$, $90°$, $180°$, $270°$, and their equivalents — are called quadrantal angles. Their trigonometric values come directly from the axis coordinates:

// - $\\theta = 0°$: point $(1, 0)$ → $\\cos(0°) = 1$, $\\sin(0°) = 0$
// - $\\theta = 90°$: point $(0, 1)$ → $\\cos(90°) = 0$, $\\sin(90°) = 1$
// - $\\theta = 180°$: point $(-1, 0)$ → $\\cos(180°) = -1$, $\\sin(180°) = 0$
// - $\\theta = 270°$: point $(0, -1)$ → $\\cos(270°) = 0$, $\\sin(270°) = -1$

// At quadrantal angles, some trigonometric functions are undefined. Tangent and secant require $\\cos\\theta \\neq 0$, so they are undefined at $90°$ and $270°$. Cotangent and cosecant require $\\sin\\theta \\neq 0$, so they are undefined at $0°$ and $180°$. These points of undefinedness correspond to vertical asymptotes on the [graphs](!/trigonometry/graphs) and to excluded values in the domains of the [trigonometric functions](!/trigonometry/functions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Four Quadrants and Sign Patterns`,
//     content: `The coordinate axes divide the plane into four quadrants, and the signs of $x$ and $y$ in each quadrant determine the signs of the trigonometric functions.

// **Quadrant I** ($0° < \\theta < 90°$): both $x > 0$ and $y > 0$. All six trigonometric functions are positive.

// **Quadrant II** ($90° < \\theta < 180°$): $x < 0$, $y > 0$. Sine and cosecant are positive (they depend on $y$). Cosine, secant, tangent, and cotangent are negative.

// **Quadrant III** ($180° < \\theta < 270°$): both $x < 0$ and $y < 0$. Tangent and cotangent are positive (the ratio of two negatives is positive). Sine, cosine, cosecant, and secant are negative.

// **Quadrant IV** ($270° < \\theta < 360°$): $x > 0$, $y < 0$. Cosine and secant are positive (they depend on $x$). Sine, cosecant, tangent, and cotangent are negative.

// The mnemonic ASTC — "All, Sine, Tangent, Cosine" — lists which group of functions is positive in each quadrant, starting from Quadrant I and moving counterclockwise. Various phrase mnemonics exist ("All Students Take Calculus" being the most common), but the underlying logic is more reliable than any mnemonic: $\\cos\\theta$ has the same sign as $x$, $\\sin\\theta$ has the same sign as $y$, and $\\tan\\theta$ is positive when $x$ and $y$ share the same sign.

// Knowing the quadrant of an angle immediately determines the sign of every trigonometric function at that angle. This information, combined with the magnitude obtained from a reference angle, is sufficient to evaluate any trigonometric function at any standard angle.

// The sign distribution across all four quadrants, with the ASTC letter for each, collects into the table below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Unit Circle Notation`,
//     lead: `The circle's own marks: the coordinate pair that defines the functions, the Roman numerals the sign rules hang on, and the full-turn idiom behind every coterminal statement.`,
//     inherited: `$\\sin$, $\\cos$, $\\tan$ come from the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$, $°$ and bare-number radians from [angle measure](!/trigonometry/degrees-radians#notation); the squared shorthand $\\sin^2\\theta$ of **The Pythagorean Identity** below is taken up with the [function pages](!/trigonometry/functions).`,
//     entries: [
//       {
//         id: 'cos-sin-pair',
//         tex: `$(\\cos\\theta, \\sin\\theta)$`,
//         read: `the point cosine theta, sine theta`,
//         means: `A coordinate pair doing definitional work: the terminal side meets the circle at exactly this point, and the coordinates are the function values — **Coordinates as Trigonometric Values** above. Cosine sits first because it is the $x$-coordinate.`,
//         cases: `Named points abbreviate to $P = (\\cos\\theta, \\sin\\theta)$; on a circle of radius $r$ the pair scales to $(r\\cos\\theta, r\\sin\\theta)$ — the bridge to [polar description](!/complex-numbers/trigonometric-form#notation).`,
//         confusedWith: `Order. Sine feels first — alphabet, SOH-CAH-TOA habit — but is the second coordinate; reading $(\\sin\\theta, \\cos\\theta)$ into the pair flips every point across the diagonal.`,
//       },
//       {
//         id: 'quadrant-numerals',
//         tex: `$\\text{I, II, III, IV}$`,
//         read: `quadrants one through four`,
//         means: `Roman numerals, counterclockwise from the upper right — the labels every sign rule hangs on, as **The Four Quadrants and Sign Patterns** above lays out; working notes abbreviate to QI–QIV.`,
//         cases: `ASTC compresses the whole sign table into four letters — All, Sine, Tangent, Cosine positive, one per quadrant in order; the mnemonic phrases vary, the letter sequence never does.`,
//         confusedWith: `Reading order. Quadrant II sits to the left of I — the numerals follow the positive rotation direction, not left-to-right reading; misreading the direction swaps II with IV.`,
//       },
//       {
//         id: 'coterminal-wrap',
//         tex: `$\\theta + 360°$ · $\\theta + 2\\pi$`,
//         read: `theta plus a full turn`,
//         means: `Adding a full turn changes the label, not the point: $45°$ and $405°$ name one position — the pairs of **Standard Position and the Terminal Side** above, the periodicity $\\sin(\\theta + 2\\pi) = \\sin\\theta$ of **Angles Beyond One Rotation** below.`,
//         cases: `Solving [equations](!/trigonometry/equations) upgrades the idiom to a parameter — all coterminal labels at once, indexed by an integer $n$; the same wrap runs the complex exponential's [periodic exponent](!/complex-numbers/exponential-form#notation).`,
//         confusedWith: `Equal angles. As rotations, $45°$ and $405°$ are different motions — they collapse only as positions, and therefore as inputs to the trigonometric functions.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//   obj5: {
//     title: `Reference Angles`,
//     content: `The reference angle for a given angle $\\theta$ is the acute angle formed between the terminal side of $\\theta$ and the $x$-axis. It is always positive and always lies between $0°$ and $90°$ (or between $0$ and $\\frac{\\pi}{2}$). The reference angle captures the "magnitude" component of the trigonometric evaluation, while the quadrant determines the sign.

// The computation depends on the quadrant:

// - **Quadrant I**: reference angle $= \\theta$
// - **Quadrant II**: reference angle $= 180° - \\theta$ (or $\\pi - \\theta$)
// - **Quadrant III**: reference angle $= \\theta - 180°$ (or $\\theta - \\pi$)
// - **Quadrant IV**: reference angle $= 360° - \\theta$ (or $2\\pi - \\theta$)

// The key property: the trigonometric function values at any angle $\\theta$ equal the function values at the reference angle, up to a sign determined by the quadrant. Formally:

// $$|\\sin\\theta| = \\sin(\\text{reference angle}), \\quad |\\cos\\theta| = \\cos(\\text{reference angle})$$

// This reduces every trigonometric evaluation to two steps: (1) find the reference angle and evaluate the function there (using the known values from the [special right triangles](!/trigonometry/right-triangle)), and (2) attach the correct sign based on the quadrant.

// For example, to evaluate $\\sin(225°)$: the angle is in Quadrant III, so the reference angle is $225° - 180° = 45°$. The sine of $45°$ is $\\frac{\\sqrt{2}}{2}$. Sine is negative in Quadrant III, so $\\sin(225°) = -\\frac{\\sqrt{2}}{2}$.

// To evaluate $\\cos\\left(\\frac{5\\pi}{6}\\right)$: the angle is in Quadrant II (between $\\frac{\\pi}{2}$ and $\\pi$), so the reference angle is $\\pi - \\frac{5\\pi}{6} = \\frac{\\pi}{6}$. The cosine of $\\frac{\\pi}{6}$ is $\\frac{\\sqrt{3}}{2}$. Cosine is negative in Quadrant II, so $\\cos\\left(\\frac{5\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$.

// Reference angles work because the unit circle has reflective symmetry across both axes. Points in different quadrants that share the same reference angle are mirror images of each other, differing only in the signs of their coordinates.

// The four reference-angle formulas — one per quadrant, in both degree and radian forms — collect into a compact lookup table.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Exact Values for the Standard Angles`,
//     content: `The sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $360°$ — each have exact trigonometric values expressible using only integers, fractions, and square roots. These values are not approximations; they are the precise coordinates of the corresponding points on the unit circle.

// The first-quadrant values come directly from the [special right triangles](!/trigonometry/right-triangle):

// - $(\\cos 0°, \\sin 0°) = (1, 0)$
// - $(\\cos 30°, \\sin 30°) = \\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$
// - $(\\cos 45°, \\sin 45°) = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$
// - $(\\cos 60°, \\sin 60°) = \\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$
// - $(\\cos 90°, \\sin 90°) = (0, 1)$

// Every other standard angle shares one of these reference angles — $30°$, $45°$, or $60°$ — and its coordinates are obtained by adjusting signs according to the quadrant. For instance, $150°$ has reference angle $30°$ and lies in Quadrant II, so $\\cos(150°) = -\\frac{\\sqrt{3}}{2}$ and $\\sin(150°) = \\frac{1}{2}$. The angle $315°$ has reference angle $45°$ and lies in Quadrant IV, so $\\cos(315°) = \\frac{\\sqrt{2}}{2}$ and $\\sin(315°) = -\\frac{\\sqrt{2}}{2}$.

// A useful observation: only five magnitudes ever appear as coordinates on the unit circle at standard angles: $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, and $1$. The entire unit circle diagram, with all sixteen labeled points, is built from just these five values with appropriate sign changes. Recognizing this pattern — rather than memorizing sixteen separate pairs — is the efficient path to fluency.

// The sine values at $0°, 30°, 45°, 60°, 90°$ follow an ascending pattern: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ — that is, $0, \\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, 1$. Cosine follows the same values in reverse order. This mnemonic, while not a proof, provides a quick reconstruction of the first-quadrant values.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Pythagorean Identity`,
//     content: `Every point on the unit circle satisfies $x^2 + y^2 = 1$. Since $x = \\cos\\theta$ and $y = \\sin\\theta$, substitution gives:

// @academic[formula_callout:Pythagorean Identity - Sine Cosine
// $$\\sin^2\\theta + \\cos^2\\theta = 1$$
// /trigonometry/formulas#pythagorean_identity_-_sine_cosine]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// This is the Pythagorean identity — the most fundamental equation in trigonometry. It holds for every real number $\\theta$, without exception. It is not an approximation, not a special case, and not restricted to any particular quadrant or angle type. It is an algebraic restatement of the geometric fact that sine and cosine are coordinates on a circle of radius 1.

// The identity has two standard rearrangements:

// $$\\sin^2\\theta = 1 - \\cos^2\\theta \\qquad \\text{and} \\qquad \\cos^2\\theta = 1 - \\sin^2\\theta$$

// These substitutions appear constantly in simplification and equation solving. If an expression contains $\\sin^2\\theta$ and it would be simpler in terms of $\\cos\\theta$, replace $\\sin^2\\theta$ with $1 - \\cos^2\\theta$. The reverse substitution is equally common.

// Dividing the Pythagorean identity by $\\cos^2\\theta$ (where $\\cos\\theta \\neq 0$) produces:

// @academic[formula_callout:Pythagorean Identity - Tangent Secant
// $$1 + \\tan^2\\theta = \\sec^2\\theta$$
// /trigonometry/formulas#pythagorean_identity_-_tangent_secant]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Dividing by $\\sin^2\\theta$ (where $\\sin\\theta \\neq 0$) produces:

// @academic[formula_callout:Pythagorean Identity - Cotangent Cosecant
// $$1 + \\cot^2\\theta = \\csc^2\\theta$$
// /trigonometry/formulas#pythagorean_identity_-_cotangent_cosecant]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// These are the three Pythagorean [identities](!/trigonometry/identities) — all consequences of a single circle equation. They are among the most frequently used tools in the entire subject, appearing in identity proofs, expression simplification, [equation](!/trigonometry/equations) solving, integration, and the derivation of other [formulas](!/trigonometry/formulas).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Angles Beyond One Rotation and Negative Angles`,
//     content: `The unit circle imposes no upper or lower bound on angles. An angle of $400°$ means a full counterclockwise rotation ($360°$) followed by an additional $40°$ — the terminal side lands at the same position as $40°$. An angle of $-150°$ means a clockwise rotation of $150°$. An angle of $1000°$ means two full rotations ($720°$) plus $280°$, so the terminal side coincides with that of $280°$.

// This is the geometric meaning of coterminal angles: different amounts of rotation that end at the same point on the circle. Since the trigonometric values depend only on the terminal point — not on how many times the terminal side wound around to get there — coterminal angles always produce identical function values. The angle $\\theta$, the angle $\\theta + 360°$, the angle $\\theta - 360°$, and the angle $\\theta + 720°$ all yield the same sine, the same cosine, and the same everything else.

// This wrapping behavior is the source of periodicity. The statement $\\sin(\\theta + 2\\pi) = \\sin\\theta$ is not an algebraic identity to be proved — it is a geometric inevitability. After a full rotation of $2\\pi$ radians, the point on the circle returns to its starting position, and the $y$-coordinate (sine) is unchanged. The same holds for cosine and for all functions derived from them. Tangent and cotangent repeat after just $\\pi$ radians because the ratio $\\frac{y}{x}$ returns to its original value after a half rotation (both $x$ and $y$ reverse sign, and the ratio of two negatives equals the ratio of the original positives).

// The ability to handle arbitrary angles — large, small, negative, irrational multiples of $\\pi$ — is what transforms the trigonometric ratios of [right triangle trigonometry](!/trigonometry/right-triangle) into genuine [functions](!/trigonometry/functions) of a real variable, with the full apparatus of analysis (continuity, differentiability, integrability) available.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `From Circular Motion to Waves`,
//     content: `Imagine a point $P$ moving counterclockwise around the unit circle at a constant rate. At any moment, the angle $\\theta$ swept from the positive $x$-axis determines the position $P = (\\cos\\theta, \\sin\\theta)$. Now track just the $y$-coordinate as $\\theta$ increases. It starts at $0$ (when $\\theta = 0$), rises to $1$ (at $\\theta = \\frac{\\pi}{2}$), returns to $0$ (at $\\theta = \\pi$), drops to $-1$ (at $\\theta = \\frac{3\\pi}{2}$), and returns to $0$ (at $\\theta = 2\\pi$). Then the pattern repeats.

// Plot this $y$-coordinate against $\\theta$, and the result is the familiar wave shape of the [sine graph](!/trigonometry/graphs). The $x$-coordinate, tracked similarly, produces the cosine graph — the same wave, shifted by $\\frac{\\pi}{2}$.

// This connection between circular motion and wave motion is not merely a visual analogy. It is the mathematical reason why trigonometric functions model oscillations. Any quantity that varies by cycling through a fixed pattern — a pendulum swinging, a voltage alternating, a season repeating — follows a path that can be described (or closely approximated) by sines and cosines. The unit circle is the generator, and the wave is its projection.

// This perspective also explains why the [graphs](!/trigonometry/graphs) of sine and cosine are smooth, continuous, and bounded between $-1$ and $1$: coordinates on a unit circle must lie in $[-1, 1]$, and a point moving at constant speed around a smooth curve traces a smooth function. The amplitude corresponds to the radius (which is 1 for the unit circle), and the period corresponds to the time for one full revolution ($2\\pi$ radians).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone section: obj10
//     obj10:{
//       title:`Summary: The Sixteen Standard Angles`,
//       content:`The unit circle&apos;s computational payoff is a complete reference table for the sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $330°$. Each row lists the angle in both degree and radian form, the exact $(\\cos\\theta, \\sin\\theta)$ coordinate pair, and the quadrant. The coordinates are built from only five magnitudes — $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, $1$ — arranged with the correct signs by quadrant. This table underlies every standard-angle evaluation throughout trigonometry.`,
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
//   title: `Extending Trigonometry Beyond the Right Triangle`,
//   content: `A circle of radius 1, centered at the origin — nothing more. Yet this minimal construction carries the entire weight of extending trigonometric functions from acute-angle ratios to functions defined on all real numbers. The idea is direct: place an angle $\\theta$ in standard position, let its terminal side intersect the unit circle at a point $P$, and define $\\cos\\theta$ and $\\sin\\theta$ as the $x$- and $y$-coordinates of $P$. No triangle is needed. No restriction to acute angles applies. Negative angles, obtuse angles, angles spanning multiple rotations — all receive well-defined trigonometric values through this single geometric device.

// The unit circle reveals structure that [right triangle trigonometry](!/trigonometry/right-triangle) cannot access. It organizes the signs of the trigonometric functions by quadrant, introduces reference angles as a computational shortcut, provides exact coordinates for the sixteen standard angles, and gives geometric meaning to periodicity — the fact that adding a full rotation returns to the same point and therefore the same function values. The Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$ is simply the equation of the circle itself, rewritten in trigonometric language. Every pattern visible on the [graphs](!/trigonometry/graphs) of sine and cosine, every symmetry catalogued among the [properties](!/trigonometry/properties), and every sign rule used in solving [equations](!/trigonometry/equations) traces back to this circle.`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj4Table,
//          obj5Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Unit Circle: Coordinates and Exact Values | Learn Math Class",
//         description: "Master the unit circle with exact trigonometric values for all standard angles. Learn reference angles, quadrant sign rules, the Pythagorean identity, and more.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/unit-circle",
//          name: "Unit Circle",
//         // Surfaced on the /trigonometry hub via buildSectionData extraction.
//         hubDescription: `The **unit circle** is one of the most powerful conceptual tools in trigonometry. It transforms the study of triangles into the study of circular motion, periodic behavior, and coordinate geometry — all within a single unified framework. By fixing a circle of radius 1 at the origin of the coordinate plane, we gain a clean, visual model that defines sine, cosine, and tangent not just for acute angles, but for **all real numbers** and even complex values.

// On the interactive [Unit Circle visual tool](!/visual-tools/unit-circle), we explore this model in detail with a visualizer that allows users to trace angles, visualize coordinate projections, and see how trigonometric functions behave dynamically across all four quadrants. The unit circle demystifies why certain angles produce clean values, explains sign changes through quadrants, and shows how right triangle ratios extend naturally into the full coordinate plane.

// Key topics include:

// * The definition and structure of the unit circle
// * Why the [radius](!/visual-tools/unit-circle#why) is set to 1 (and how that simplifies trigonometric ratios)
// * [Angle](!/visual-tools/unit-circle#angles) measurement systems (degrees vs. radians)
// * The role of [quadrants](!/visual-tools/unit-circle#quadrants) in determining function signs
// * The importance of [special](!/visual-tools/unit-circle#special) angles (like 30°, 45°, and 60°)

// More than just a diagram, the unit circle acts as a **conceptual bridge** between geometry, algebra, and analysis. It provides the foundation for defining trigonometric functions analytically, extending them to calculus, complex numbers, and Fourier theory. If you want to truly understand trigonometry — not just memorize formulas — the unit circle is the place to start.`
//       },

//        }
//     }
//    }

// export default function UnitCirclePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj4Table,
//   obj5Table,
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
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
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
//         ]
//     },
//     // NEW capstone section: obj10
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Unit Circle</h1>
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
import trigoAngleTypesDiagrams from '@/app/components/trigonometry/angle/types/trigoAngleTypesDiagrams'
import pythagoreanDiagrams from '@/app/components/trigonometry/identities/pythagorean/pythagoreanDiagrams'
import unitCircleDiagrams from '@/app/components/trigo-calculator/unitCircleDiagrams'
import quadrantSignsDiagrams from '@/app/components/trigonometry/quadrantSignsDiagrams'
import angleExplorerDiagrams from '@/app/components/trigonometry/angle/angleExplorerDiagrams'
import trigFunctionsGraphDiagrams from '@/app/components/trigonometry/trigFunctionsGraphDiagrams'
import renderCircleArcV2 from '@/app/utils/illustrations/trigonometry/circle/circleArc.v2'
import triangleDiagrams from '@/app/components/trigonometry/triangle/triangleDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="38" r="28" fill="none" stroke="#185FA5" stroke-width="1.3"/><line x1="8" y1="38" x2="72" y2="38" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="6" x2="40" y2="70" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="64.24871130596429" cy="24.0" r="1.9" fill="#854F0B"/><circle cx="59.798989873223334" cy="18.201010126776673" r="1.9" fill="#185FA5"/><circle cx="54.0" cy="13.751288694035718" r="1.9" fill="#185FA5"/><circle cx="40.0" cy="10.0" r="1.9" fill="#185FA5"/><circle cx="15.751288694035715" cy="24.0" r="1.9" fill="#185FA5"/><circle cx="15.751288694035718" cy="52.0" r="1.9" fill="#185FA5"/><circle cx="39.99999999999999" cy="66.0" r="1.9" fill="#185FA5"/><circle cx="64.24871130596428" cy="52.000000000000014" r="1.9" fill="#185FA5"/><line x1="40" y1="38" x2="64.24871130596429" y2="24.0" stroke="#854F0B" stroke-width="1.2" stroke-linecap="round"/><text x="60" y="12" font-family="Georgia,serif" font-size="5.4" fill="#854F0B" text-anchor="middle">(&#8730;3/2, 1/2)</text></svg>`,
}

// CaseGraph 2026-11-12: "Signs around the circle" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    general: { label: 'ASTC', text: 'I ($0°$–$90°$): all six · II ($90°$–$180°$): sin, csc · III ($180°$–$270°$): tan, cot · IV ($270°$–$360°$): cos, sec' },
    grid: {
      x0: 0, x1: 2 * Math.PI, y0: -1.6, y1: 1.6,
      axes: [
        { id: 'fn', name: 'Function', options: [
          { id: 'cos', label: '$\\cos\\theta$', sub: 'sign of $x$' },
          { id: 'sin', label: '$\\sin\\theta$', sub: 'sign of $y$' },
          { id: 'tan', label: '$\\tan\\theta$', sub: 'positive when $x$ and $y$ agree' } ] },
        { id: 'sign', name: 'Sign', select: true, options: [
          { id: 'pos', label: 'positive', sign: 1 },
          { id: 'neg', label: 'negative', sign: -1 } ] },
      ],
      layout: { rows: 'fn', cols: 'sign' },
      cells: {
        cos: { f: (x) => Math.cos(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II−  III−  IV+', solution: { pos: 'I, IV', neg: 'II, III' } },
        sin: { f: (x) => Math.sin(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II+  III−  IV−', solution: { pos: 'I, II', neg: 'III, IV' } },
        tan: { f: (x) => Math.tan(x), intervals: [{ from: 0, to: Math.PI / 2 }, { from: Math.PI / 2, to: Math.PI }, { from: Math.PI, to: 3 * Math.PI / 2 }, { from: 3 * Math.PI / 2, to: 2 * Math.PI }], pattern: 'I+  II−  III+  IV−', solution: { pos: 'I, III', neg: 'II, IV' } },
      },
    },
  };
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: The Sixteen Standard Angles"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Angle (degrees)","features":[{"id":"c1","name":"Angle (radians)","type":"text"},{"id":"c2","name":"(cos θ, sin θ)","type":"text"},{"id":"c3","name":"Quadrant","type":"text"}],"items":[{"id":"r1","name":"0°","values":{"c1":"0","c2":"(1, 0)","c3":"axis (+x)"}},{"id":"r2","name":"30°","values":{"c1":"π/6","c2":"(√3/2, 1/2)","c3":"I"}},{"id":"r3","name":"45°","values":{"c1":"π/4","c2":"(√2/2, √2/2)","c3":"I"}},{"id":"r4","name":"60°","values":{"c1":"π/3","c2":"(1/2, √3/2)","c3":"I"}},{"id":"r5","name":"90°","values":{"c1":"π/2","c2":"(0, 1)","c3":"axis (+y)"}},{"id":"r6","name":"120°","values":{"c1":"2π/3","c2":"(−1/2, √3/2)","c3":"II"}},{"id":"r7","name":"135°","values":{"c1":"3π/4","c2":"(−√2/2, √2/2)","c3":"II"}},{"id":"r8","name":"150°","values":{"c1":"5π/6","c2":"(−√3/2, 1/2)","c3":"II"}},{"id":"r9","name":"180°","values":{"c1":"π","c2":"(−1, 0)","c3":"axis (−x)"}},{"id":"r10","name":"210°","values":{"c1":"7π/6","c2":"(−√3/2, −1/2)","c3":"III"}},{"id":"r11","name":"225°","values":{"c1":"5π/4","c2":"(−√2/2, −√2/2)","c3":"III"}},{"id":"r12","name":"240°","values":{"c1":"4π/3","c2":"(−1/2, −√3/2)","c3":"III"}},{"id":"r13","name":"270°","values":{"c1":"3π/2","c2":"(0, −1)","c3":"axis (−y)"}},{"id":"r14","name":"300°","values":{"c1":"5π/3","c2":"(1/2, −√3/2)","c3":"IV"}},{"id":"r15","name":"315°","values":{"c1":"7π/4","c2":"(√2/2, −√2/2)","c3":"IV"}},{"id":"r16","name":"330°","values":{"c1":"11π/6","c2":"(√3/2, −1/2)","c3":"IV"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Reference Angles"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Quadrant of θ","features":[{"id":"c1","name":"Reference angle (degrees)","type":"text"},{"id":"c2","name":"Reference angle (radians)","type":"text"}],"items":[{"id":"r1","name":"I","values":{"c1":"θ","c2":"θ"}},{"id":"r2","name":"II","values":{"c1":"180° − θ","c2":"π − θ"}},{"id":"r3","name":"III","values":{"c1":"θ − 180°","c2":"θ − π"}},{"id":"r4","name":"IV","values":{"c1":"360° − θ","c2":"2π − θ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find trig values with the unit circle", href: "/trigonometry/methods/unit-circle-values", desc: "Any standard angle: reduce it, find the quadrant and reference angle, attach the sign.", level: "composite", here: "#6" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Find a reference angle", href: "/trigonometry/methods#reference-angle", desc: "An angle outside the first quadrant whose trig values you want from a first-quadrant angle: $225^\\circ$, $\\frac{5\\pi}{6}$, $300^\\circ$.", level: "atomic" },
      { skill: "Find all trig values from one given value", href: "/trigonometry/methods/exact-values", desc: "Given $\\sin\\theta$ (or any one value) and the quadrant, find the other five.", level: "composite" },
      { skill: "Evaluate inverse trig functions", href: "/trigonometry/methods/inverse-trig-values", desc: "Find the one angle in the restricted range; compositions with a right triangle.", level: "composite" },
      { skill: "Graph a sine or cosine function", href: "/trigonometry/methods/graph-sine-cosine", desc: "Read amplitude, period, phase shift and midline from $y = A\\sin(B(x - C)) + D$, then plot five key points.", level: "composite" },
    ] },
    { title: "Trig equation methods", items: [
      { skill: "Solve a basic trig equation", href: "/trigonometry/equations/methods/basic-trig-equations", desc: "$\\sin x = a$, $\\cos x = a$, $\\tan x = a$ on one turn: reference angle, then the two quadrants.", level: "composite" },
    ] },
    { title: "Complex number methods", items: [
      { skill: "Convert a complex number from polar to rectangular form", href: "/complex-numbers/methods/polar-to-rectangular", desc: "Evaluate $\\cos\\theta$ and $\\sin\\theta$, multiply both by $r$, and write $a + bi$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/trigonometry/unit-circle')

  const keyWords=[
    'unit circle',
    'unit circle definition',
    'unit circle coordinates',
    'sine and cosine on unit circle',
    'reference angles',
    'quadrant sign rules',
    'ASTC mnemonic',
    'exact trigonometric values',
    'Pythagorean identity',
    'standard angles unit circle',
    'coterminal angles unit circle',
    'negative angles trigonometry',
    'circular motion to waves',
    'unit circle equation x2 y2 1'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: quadrant sign patterns
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign of x (cos θ)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign of y (sin θ)</th>
      <th style="${tableHeaders.aggregation}">Positive functions</th>
      <th style="${tableHeaders.aggregation} text-align: center;">ASTC</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I (0°–90°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all six</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II (90°–180°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin, csc</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">S</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III (180°–270°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan, cot</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">T</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV (270°–360°)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">+</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−</td>
      <td style="padding: 12px 15px; color: #34495e;">cos, sec</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">C</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: reference angle formula by quadrant
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Quadrant of θ</th>
      <th style="${tableHeaders.aggregation}">Reference angle (degrees)</th>
      <th style="${tableHeaders.aggregation}">Reference angle (radians)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">180° − θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">π − θ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ − 180°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ − π</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV</td>
      <td style="padding: 12px 15px; color: #34495e;">360° − θ</td>
      <td style="padding: 12px 15px; color: #34495e;">2π − θ</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — summary capstone: the sixteen standard angles
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Angle (degrees)</th>
      <th style="${tableHeaders.summary} text-align: center;">Angle (radians)</th>
      <th style="${tableHeaders.summary} text-align: center;">(cos θ, sin θ)</th>
      <th style="${tableHeaders.summary} text-align: center;">Quadrant</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (+x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">30°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√3/2, 1/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">45°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√2/2, √2/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">60°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1/2, √3/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">I</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">90°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (+y)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">120°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1/2, √3/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">135°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π/4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√2/2, √2/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">150°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√3/2, 1/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">II</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">180°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (−x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">210°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π/6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√3/2, −1/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">225°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−√2/2, −√2/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">240°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4π/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(−1/2, −√3/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">III</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">270°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(0, −1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">axis (−y)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">300°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(1/2, −√3/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">IV</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">315°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π/4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(√2/2, −√2/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">IV</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">330°</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">11π/6</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">(√3/2, −1/2)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">IV</td>
    </tr>
  </tbody>
</table>
`

// FAQ pass 2026-10-31: cut the quadrant-signs question (restates the h2 The
// Four Quadrants and Sign Patterns; its "all three" was also loose) and the
// coterminal question (degrees-radians owns it with its own h2). Added the
// sine of 150° (Definition and Equation), the reference angle measured from
// the x-axis (pitfall box) and Niven's rational sines (fact box).
const faqQuestions = {
  obj1: {
    question: "Why is the unit circle radius exactly 1?",
    answer: "Because a radius of 1 makes the coordinates of a point equal the trigonometric values directly. In general the coordinates are r cos θ and r sin θ; setting r to 1 removes the scaling factor entirely, so the x-coordinate is cos θ and the y-coordinate is sin θ. Any other radius would require dividing by r every time.",
    sectionId: "1"
  },
  obj2: {
    question: "Which coordinate is sine and which is cosine?",
    answer: "Cosine is the x-coordinate and sine is the y-coordinate, in that order: the point is written (cos θ, sin θ). Sine feels like it should come first because of the alphabet and the SOH CAH TOA order, but it is second. Reversing the pair reflects every point across the diagonal and gives wrong values everywhere.",
    sectionId: "2"
  },
  obj3: {
    question: "Do you have to memorise the whole unit circle?",
    answer: "No. Three first-quadrant angles carry it: 30, 45 and 60 degrees. Everything else follows by reflecting those values into the other quadrants and attaching the correct sign for that quadrant. Reference angles do the reflecting, so learning three exact values plus the sign pattern replaces memorising sixteen points.",
    sectionId: "5"
  },
  obj4: {
    question: "How can an angle larger than 90° have a sine?",
    answer: "Through the unit circle rather than a triangle. An angle of $150°$ cannot sit inside a right triangle, so opposite over hypotenuse has nothing to point at. Sine is instead the $y$-coordinate of the point where the terminal side meets the circle. At $150°$ that point is $(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2})$, at the same height as the $30°$ point, so $\\sin 150° = \\frac{1}{2}$ while $\\cos 150° = -\\frac{\\sqrt{3}}{2}$.",
    sectionId: "1"
  },
  obj5: {
    question: "Why is the reference angle measured to the x-axis and not the y-axis?",
    answer: "Because the reference angle stands for the first-quadrant point with the same coordinate sizes, and that point's angle is measured from the $x$-axis, where every angle starts. The gap to the $y$-axis is its complement, so using it swaps sine and cosine. For $120°$ that gap is $30°$ and would give $\\sin 120° = \\frac{1}{2}$; the reference angle is $180° - 120° = 60°$, so $\\sin 120° = \\frac{\\sqrt{3}}{2}$.",
    sectionId: "5"
  },
  obj6: {
    question: "Which whole-degree angles have a rational sine?",
    answer: "From $0°$ to $90°$, only $0°$, $30°$ and $90°$, with sines $0$, $\\frac{1}{2}$ and $1$; every other sine there is irrational (Niven, 1956). At such angles $2\\cos\\theta$ solves an integer equation with leading coefficient 1, so a rational value of it must be a whole number from $-2$ to $2$. Since $\\sin\\theta = \\cos(90° - \\theta)$, the same limit holds for sine, leaving only $0$, $\\pm\\frac{1}{2}$ and $\\pm 1$.",
    sectionId: "6"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Unit Circle",
      "description": "Master the unit circle: learn how coordinates define sine and cosine, use reference angles and quadrant signs, and find exact trigonometric values for all standard angles.",
      "url": "https://www.learnmathclass.com/trigonometry/unit-circle",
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
        "name": "Unit Circle"
      },
      "teaches": [
        "Definition and equation of the unit circle x² + y² = 1",
        "Coordinates as trigonometric values (cos θ, sin θ)",
        "Standard position and the terminal side of an angle",
        "Sign patterns across the four quadrants (ASTC)",
        "Reference angles and their role in evaluation",
        "Exact values for all sixteen standard angles",
        "The Pythagorean identity and its derived forms",
        "Handling angles beyond one rotation and negative angles",
        "Connection between circular motion and wave behavior",
        "Complete reference table of the sixteen standard angles with their exact (cos θ, sin θ) coordinates"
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
          "name": "Unit Circle",
          "item": "https://www.learnmathclass.com/trigonometry/unit-circle"
        }
      ]
    },

  }

//     const sectionsContent={

//  obj0: {
//     title: `Key Terms`,
//     content: `
// ## The Circle
 
// - [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ centered at the origin
// - [Sine](!/trigonometry/definitions#sine) — $y$-coordinate of the point at angle $\\theta$
// - [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate of the point at angle $\\theta$
 
// ## Angle Placement
 
// - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
// - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray along the positive $x$-axis
// - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation, intersecting the circle
 
// ## Angle Classification
 
// - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — different rotations landing at the same point
// - [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — terminal side on a coordinate axis
// - [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, isolating magnitude from sign
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// ## Formulas Used 

// - [Pythagorean Identity - Sine Cosine](!/trigonometry/formulas#pythagorean_identity_-_sine_cosine) —  $\\sin^2\\theta + \\cos^2\\theta = 1$
// - [Pythagorean Identity - Tangent Secant](!/trigonometry/formulas#pythagorean_identity_-_tangent_secant) — $1 + \\tan^2\\theta = \\sec^2\\theta$
// - [Pythagorean Identity - Cotangent Cosecant](!/trigonometry/formulas#pythagorean_identity_-_cotangent_cosecant) — $1 + \\cot^2\\theta = \\csc^2\\theta$

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//     obj1: {
//     title: `Definition and Equation`,
//     content: `The unit circle is defined by two conditions: its center is at the origin of the coordinate plane, and its radius is 1. Every point $(x, y)$ on the circle satisfies:

// $$x^2 + y^2 = 1$$

// This equation is a direct application of the Pythagorean theorem (or equivalently, the distance formula): a point lies on the unit circle if and only if its distance from the origin is exactly 1.

// The choice of radius 1 is deliberate. It eliminates the denominator from the [right triangle](!/trigonometry/right-triangle) definitions. In a right triangle inscribed in a circle of radius $r$, the sine of an angle is $\\frac{\\text{opposite}}{r}$ and the cosine is $\\frac{\\text{adjacent}}{r}$. When $r = 1$, these reduce to simply the opposite and adjacent sides — or equivalently, the $y$- and $x$-coordinates of the point where the terminal side meets the circle. The unit circle strips away the division and makes the coordinates themselves equal to the trigonometric values.

// Any circle of radius $r$ could serve a similar purpose — the values would just need to be divided by $r$. But with $r = 1$, no division is necessary, and the connection between geometry and function values is as direct as possible.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Coordinates as Trigonometric Values`,
//     content: `For any angle $\\theta$ placed in standard position (vertex at the origin, initial side along the positive $x$-axis), the terminal side intersects the unit circle at exactly one point. The coordinates of that point define cosine and sine:

// $$(\\cos\\theta, \\sin\\theta)$$

// The $x$-coordinate is $\\cos\\theta$. The $y$-coordinate is $\\sin\\theta$. This is the definition — not a derived result, not an approximation, but the way sine and cosine are defined for arbitrary angles.

// From these, the remaining four functions follow:

// $$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{y}{x} \\quad (x \\neq 0)$$

// $$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{x}{y} \\quad (y \\neq 0)$$

// $$\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{1}{x} \\quad (x \\neq 0)$$

// $$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{1}{y} \\quad (y \\neq 0)$$

// For acute angles in the first quadrant, this definition agrees perfectly with the right triangle ratios. Dropping a perpendicular from the point $P = (\\cos\\theta, \\sin\\theta)$ to the $x$-axis creates a right triangle with hypotenuse 1 (the radius), horizontal leg $\\cos\\theta$, and vertical leg $\\sin\\theta$. The ratios opposite/hypotenuse and adjacent/hypotenuse reproduce $\\sin\\theta$ and $\\cos\\theta$ exactly. The unit circle definition is a generalization that preserves everything from the triangle definition while removing the constraint that $\\theta$ be acute.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Standard Position and the Terminal Side`,
//     content: `An angle is in standard position when its vertex sits at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray obtained by rotating the initial side through the angle $\\theta$. The direction of rotation determines the sign: counterclockwise is positive, clockwise is negative.

// The terminal side is what matters for trigonometric evaluation. It determines where the angle "lands" on the unit circle and therefore what point $(\\cos\\theta, \\sin\\theta)$ it produces. Two different rotations that end at the same terminal side — such as $45°$ and $405°$, or $120°$ and $-240°$ — produce the same point on the circle and therefore the same values of all six trigonometric functions.

// Angles whose terminal sides fall along the coordinate axes — $0°$, $90°$, $180°$, $270°$, and their equivalents — are called quadrantal angles. Their trigonometric values come directly from the axis coordinates:

// - $\\theta = 0°$: point $(1, 0)$ → $\\cos(0°) = 1$, $\\sin(0°) = 0$
// - $\\theta = 90°$: point $(0, 1)$ → $\\cos(90°) = 0$, $\\sin(90°) = 1$
// - $\\theta = 180°$: point $(-1, 0)$ → $\\cos(180°) = -1$, $\\sin(180°) = 0$
// - $\\theta = 270°$: point $(0, -1)$ → $\\cos(270°) = 0$, $\\sin(270°) = -1$

// At quadrantal angles, some trigonometric functions are undefined. Tangent and secant require $\\cos\\theta \\neq 0$, so they are undefined at $90°$ and $270°$. Cotangent and cosecant require $\\sin\\theta \\neq 0$, so they are undefined at $0°$ and $180°$. These points of undefinedness correspond to vertical asymptotes on the [graphs](!/trigonometry/graphs) and to excluded values in the domains of the [trigonometric functions](!/trigonometry/functions).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Four Quadrants and Sign Patterns`,
//     content: `The coordinate axes divide the plane into four quadrants, and the signs of $x$ and $y$ in each quadrant determine the signs of the trigonometric functions.

// **Quadrant I** ($0° < \\theta < 90°$): both $x > 0$ and $y > 0$. All six trigonometric functions are positive.

// **Quadrant II** ($90° < \\theta < 180°$): $x < 0$, $y > 0$. Sine and cosecant are positive (they depend on $y$). Cosine, secant, tangent, and cotangent are negative.

// **Quadrant III** ($180° < \\theta < 270°$): both $x < 0$ and $y < 0$. Tangent and cotangent are positive (the ratio of two negatives is positive). Sine, cosine, cosecant, and secant are negative.

// **Quadrant IV** ($270° < \\theta < 360°$): $x > 0$, $y < 0$. Cosine and secant are positive (they depend on $x$). Sine, cosecant, tangent, and cotangent are negative.

// The mnemonic ASTC — "All, Sine, Tangent, Cosine" — lists which group of functions is positive in each quadrant, starting from Quadrant I and moving counterclockwise. Various phrase mnemonics exist ("All Students Take Calculus" being the most common), but the underlying logic is more reliable than any mnemonic: $\\cos\\theta$ has the same sign as $x$, $\\sin\\theta$ has the same sign as $y$, and $\\tan\\theta$ is positive when $x$ and $y$ share the same sign.

// Knowing the quadrant of an angle immediately determines the sign of every trigonometric function at that angle. This information, combined with the magnitude obtained from a reference angle, is sufficient to evaluate any trigonometric function at any standard angle.

// The sign distribution across all four quadrants, with the ASTC letter for each, collects into the table below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Reference Angles`,
//     content: `The reference angle for a given angle $\\theta$ is the acute angle formed between the terminal side of $\\theta$ and the $x$-axis. It is always positive and always lies between $0°$ and $90°$ (or between $0$ and $\\frac{\\pi}{2}$). The reference angle captures the "magnitude" component of the trigonometric evaluation, while the quadrant determines the sign.

// The computation depends on the quadrant:

// - **Quadrant I**: reference angle $= \\theta$
// - **Quadrant II**: reference angle $= 180° - \\theta$ (or $\\pi - \\theta$)
// - **Quadrant III**: reference angle $= \\theta - 180°$ (or $\\theta - \\pi$)
// - **Quadrant IV**: reference angle $= 360° - \\theta$ (or $2\\pi - \\theta$)

// The key property: the trigonometric function values at any angle $\\theta$ equal the function values at the reference angle, up to a sign determined by the quadrant. Formally:

// $$|\\sin\\theta| = \\sin(\\text{reference angle}), \\quad |\\cos\\theta| = \\cos(\\text{reference angle})$$

// This reduces every trigonometric evaluation to two steps: (1) find the reference angle and evaluate the function there (using the known values from the [special right triangles](!/trigonometry/right-triangle)), and (2) attach the correct sign based on the quadrant.

// For example, to evaluate $\\sin(225°)$: the angle is in Quadrant III, so the reference angle is $225° - 180° = 45°$. The sine of $45°$ is $\\frac{\\sqrt{2}}{2}$. Sine is negative in Quadrant III, so $\\sin(225°) = -\\frac{\\sqrt{2}}{2}$.

// To evaluate $\\cos\\left(\\frac{5\\pi}{6}\\right)$: the angle is in Quadrant II (between $\\frac{\\pi}{2}$ and $\\pi$), so the reference angle is $\\pi - \\frac{5\\pi}{6} = \\frac{\\pi}{6}$. The cosine of $\\frac{\\pi}{6}$ is $\\frac{\\sqrt{3}}{2}$. Cosine is negative in Quadrant II, so $\\cos\\left(\\frac{5\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$.

// Reference angles work because the unit circle has reflective symmetry across both axes. Points in different quadrants that share the same reference angle are mirror images of each other, differing only in the signs of their coordinates.

// The four reference-angle formulas — one per quadrant, in both degree and radian forms — collect into a compact lookup table.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Exact Values for the Standard Angles`,
//     content: `The sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $360°$ — each have exact trigonometric values expressible using only integers, fractions, and square roots. These values are not approximations; they are the precise coordinates of the corresponding points on the unit circle.

// The first-quadrant values come directly from the [special right triangles](!/trigonometry/right-triangle):

// - $(\\cos 0°, \\sin 0°) = (1, 0)$
// - $(\\cos 30°, \\sin 30°) = \\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$
// - $(\\cos 45°, \\sin 45°) = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$
// - $(\\cos 60°, \\sin 60°) = \\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$
// - $(\\cos 90°, \\sin 90°) = (0, 1)$

// Every other standard angle shares one of these reference angles — $30°$, $45°$, or $60°$ — and its coordinates are obtained by adjusting signs according to the quadrant. For instance, $150°$ has reference angle $30°$ and lies in Quadrant II, so $\\cos(150°) = -\\frac{\\sqrt{3}}{2}$ and $\\sin(150°) = \\frac{1}{2}$. The angle $315°$ has reference angle $45°$ and lies in Quadrant IV, so $\\cos(315°) = \\frac{\\sqrt{2}}{2}$ and $\\sin(315°) = -\\frac{\\sqrt{2}}{2}$.

// A useful observation: only five magnitudes ever appear as coordinates on the unit circle at standard angles: $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, and $1$. The entire unit circle diagram, with all sixteen labeled points, is built from just these five values with appropriate sign changes. Recognizing this pattern — rather than memorizing sixteen separate pairs — is the efficient path to fluency.

// The sine values at $0°, 30°, 45°, 60°, 90°$ follow an ascending pattern: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ — that is, $0, \\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, 1$. Cosine follows the same values in reverse order. This mnemonic, while not a proof, provides a quick reconstruction of the first-quadrant values.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Pythagorean Identity`,
//     content: `Every point on the unit circle satisfies $x^2 + y^2 = 1$. Since $x = \\cos\\theta$ and $y = \\sin\\theta$, substitution gives:

// $$\\cos^2\\theta + \\sin^2\\theta = 1$$

// This is the Pythagorean identity — the most fundamental equation in trigonometry. It holds for every real number $\\theta$, without exception. It is not an approximation, not a special case, and not restricted to any particular quadrant or angle type. It is an algebraic restatement of the geometric fact that sine and cosine are coordinates on a circle of radius 1.

// The identity has two standard rearrangements:

// $$\\sin^2\\theta = 1 - \\cos^2\\theta \\qquad \\text{and} \\qquad \\cos^2\\theta = 1 - \\sin^2\\theta$$

// These substitutions appear constantly in simplification and equation solving. If an expression contains $\\sin^2\\theta$ and it would be simpler in terms of $\\cos\\theta$, replace $\\sin^2\\theta$ with $1 - \\cos^2\\theta$. The reverse substitution is equally common.

// Dividing the Pythagorean identity by $\\cos^2\\theta$ (where $\\cos\\theta \\neq 0$) produces:

// $$1 + \\tan^2\\theta = \\sec^2\\theta$$

// Dividing by $\\sin^2\\theta$ (where $\\sin\\theta \\neq 0$) produces:

// $$1 + \\cot^2\\theta = \\csc^2\\theta$$

// These are the three Pythagorean [identities](!/trigonometry/identities) — all consequences of a single circle equation. They are among the most frequently used tools in the entire subject, appearing in identity proofs, expression simplification, [equation](!/trigonometry/equations) solving, integration, and the derivation of other [formulas](!/trigonometry/formulas).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Angles Beyond One Rotation and Negative Angles`,
//     content: `The unit circle imposes no upper or lower bound on angles. An angle of $400°$ means a full counterclockwise rotation ($360°$) followed by an additional $40°$ — the terminal side lands at the same position as $40°$. An angle of $-150°$ means a clockwise rotation of $150°$. An angle of $1000°$ means two full rotations ($720°$) plus $280°$, so the terminal side coincides with that of $280°$.

// This is the geometric meaning of coterminal angles: different amounts of rotation that end at the same point on the circle. Since the trigonometric values depend only on the terminal point — not on how many times the terminal side wound around to get there — coterminal angles always produce identical function values. The angle $\\theta$, the angle $\\theta + 360°$, the angle $\\theta - 360°$, and the angle $\\theta + 720°$ all yield the same sine, the same cosine, and the same everything else.

// This wrapping behavior is the source of periodicity. The statement $\\sin(\\theta + 2\\pi) = \\sin\\theta$ is not an algebraic identity to be proved — it is a geometric inevitability. After a full rotation of $2\\pi$ radians, the point on the circle returns to its starting position, and the $y$-coordinate (sine) is unchanged. The same holds for cosine and for all functions derived from them. Tangent and cotangent repeat after just $\\pi$ radians because the ratio $\\frac{y}{x}$ returns to its original value after a half rotation (both $x$ and $y$ reverse sign, and the ratio of two negatives equals the ratio of the original positives).

// The ability to handle arbitrary angles — large, small, negative, irrational multiples of $\\pi$ — is what transforms the trigonometric ratios of [right triangle trigonometry](!/trigonometry/right-triangle) into genuine [functions](!/trigonometry/functions) of a real variable, with the full apparatus of analysis (continuity, differentiability, integrability) available.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `From Circular Motion to Waves`,
//     content: `Imagine a point $P$ moving counterclockwise around the unit circle at a constant rate. At any moment, the angle $\\theta$ swept from the positive $x$-axis determines the position $P = (\\cos\\theta, \\sin\\theta)$. Now track just the $y$-coordinate as $\\theta$ increases. It starts at $0$ (when $\\theta = 0$), rises to $1$ (at $\\theta = \\frac{\\pi}{2}$), returns to $0$ (at $\\theta = \\pi$), drops to $-1$ (at $\\theta = \\frac{3\\pi}{2}$), and returns to $0$ (at $\\theta = 2\\pi$). Then the pattern repeats.

// Plot this $y$-coordinate against $\\theta$, and the result is the familiar wave shape of the [sine graph](!/trigonometry/graphs). The $x$-coordinate, tracked similarly, produces the cosine graph — the same wave, shifted by $\\frac{\\pi}{2}$.

// This connection between circular motion and wave motion is not merely a visual analogy. It is the mathematical reason why trigonometric functions model oscillations. Any quantity that varies by cycling through a fixed pattern — a pendulum swinging, a voltage alternating, a season repeating — follows a path that can be described (or closely approximated) by sines and cosines. The unit circle is the generator, and the wave is its projection.

// This perspective also explains why the [graphs](!/trigonometry/graphs) of sine and cosine are smooth, continuous, and bounded between $-1$ and $1$: coordinates on a unit circle must lie in $[-1, 1]$, and a point moving at constant speed around a smooth curve traces a smooth function. The amplitude corresponds to the radius (which is 1 for the unit circle), and the period corresponds to the time for one full revolution ($2\\pi$ radians).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone section: obj10
//     obj10:{
//       title:`Summary: The Sixteen Standard Angles`,
//       content:`The unit circle&apos;s computational payoff is a complete reference table for the sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $330°$. Each row lists the angle in both degree and radian form, the exact $(\\cos\\theta, \\sin\\theta)$ coordinate pair, and the quadrant. The coordinates are built from only five magnitudes — $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, $1$ — arranged with the correct signs by quadrant. This table underlies every standard-angle evaluation throughout trigonometry.`,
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


// Concept introduction (section 1) — template E, widening. Running instance:
// 30° against 150°. Old obj1 text is kept in sectionsContent.obj1, unused; its
// formula box, three passages and the radiusOne demo frame with its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciWallTable = ciTableOpen(['angle', 'inside a right triangle?', 'sine by opposite ÷ hypotenuse']) +
  ciRow(['30°', 'yes', '1/2']) +
  ciRow(['90°', 'only as the right angle itself', 'no triangle to read'], { shade: true }) +
  ciRow(['150°', 'no: larger than 90°', '?'], { color: '#a4243b', cols: [1, 2] }) +
  ciRow(['210°', 'no', '?'], { shade: true, last: true, color: '#a4243b', cols: [1, 2] }) +
  '</tbody></table>'
const ciAgreeTable = ciTableOpen(['angle', 'point on the unit circle', 'cos (x)', 'sin (y)']) +
  ciRow(['30°', '(√3/2, 1/2)', '0.866', '0.5']) +
  ciRow(['150°', '(−√3/2, 1/2)', '−0.866', '0.5'], { shade: true, last: true, color: '#a4243b', cols: [2] }) +
  '</tbody></table>'

const sectionsContent={

 obj0: {
    title: `Key Terms`,
    content: `
## The Circle
 
- [Unit Circle](!/trigonometry/definitions#unit_circle) — the circle $x^2 + y^2 = 1$ centered at the origin
- [Sine](!/trigonometry/definitions#sine) — $y$-coordinate of the point at angle $\\theta$
- [Cosine](!/trigonometry/definitions#cosine) — $x$-coordinate of the point at angle $\\theta$
 
## Angle Placement
 
- [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
- [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray along the positive $x$-axis
- [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation, intersecting the circle
 
## Angle Classification
 
- [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — different rotations landing at the same point
- [Quadrantal Angles](!/trigonometry/definitions#quadrantal_angles) — terminal side on a coordinate axis
- [Reference Angle](!/trigonometry/definitions#reference_angle) — acute angle to the $x$-axis, isolating magnitude from sign
- [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
- [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

## Formulas Used 

- [Pythagorean Identity - Sine Cosine](!/trigonometry/formulas#pythagorean_identity_-_sine_cosine) —  $\\sin^2\\theta + \\cos^2\\theta = 1$
- [Pythagorean Identity - Tangent Secant](!/trigonometry/formulas#pythagorean_identity_-_tangent_secant) — $1 + \\tan^2\\theta = \\sec^2\\theta$
- [Pythagorean Identity - Cotangent Cosecant](!/trigonometry/formulas#pythagorean_identity_-_cotangent_cosecant) — $1 + \\cot^2\\theta = \\csc^2\\theta$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

    obj1: {
    title: `Definition and Equation`,
    content: `The unit circle is defined by two conditions: its center is at the origin of the coordinate plane, and its radius is 1. Every point $(x, y)$ on the circle satisfies:

@academic[formula_callout:Definition and Equation
$$x^2 + y^2 = 1$$]@

This equation is a direct application of the Pythagorean theorem (or equivalently, the distance formula): a point lies on the unit circle if and only if its distance from the origin is exactly 1.

The choice of radius 1 is deliberate. It eliminates the denominator from the [right triangle](!/trigonometry/right-triangle) definitions. In a right triangle inscribed in a circle of radius $r$, the sine of an angle is $\\frac{\\text{opposite}}{r}$ and the cosine is $\\frac{\\text{adjacent}}{r}$. When $r = 1$, these reduce to simply the opposite and adjacent sides — or equivalently, the $y$- and $x$-coordinates of the point where the terminal side meets the circle. The unit circle strips away the division and makes the coordinates themselves equal to the trigonometric values.

Any circle of radius $r$ could serve a similar purpose — the values would just need to be divided by $r$. But with $r = 1$, no division is necessary, and the connection between geometry and function values is as direct as possible.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Coordinates as Trigonometric Values`,
    content: `For any angle $\\theta$ placed in standard position (vertex at the origin, initial side along the positive $x$-axis), the terminal side intersects the unit circle at exactly one point. The coordinates of that point define cosine and sine:

@academic[formula_callout:Coordinates as Trigonometric Values
$$(\\cos\\theta, \\sin\\theta)$$]@

The $x$-coordinate is $\\cos\\theta$. The $y$-coordinate is $\\sin\\theta$. This is the definition — not a derived result, not an approximation, but the way sine and cosine are defined for arbitrary angles.

From these, the remaining four functions follow:

@academic[formula_callout:Coordinates as Trigonometric Values
$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{y}{x} \\quad (x \\neq 0)$$]@

@academic[formula_callout:Coordinates as Trigonometric Values
$$\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{x}{y} \\quad (y \\neq 0)$$]@

@academic[formula_callout:Coordinates as Trigonometric Values
$$\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{1}{x} \\quad (x \\neq 0)$$]@

@academic[formula_callout:Coordinates as Trigonometric Values
$$\\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{1}{y} \\quad (y \\neq 0)$$]@

@academic[pitfall,aside:true,width:35%:Swapping sine and cosine
Reading the $30°$ point $\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$ as $(\\sin\\theta, \\cos\\theta)$ gives $\\sin 30° = \\frac{\\sqrt{3}}{2}$. The first coordinate is the cosine, so $\\cos 30° = \\frac{\\sqrt{3}}{2}$ and $\\sin 30° = \\frac{1}{2}$.
[Read more](!#pitfall-swapping-sine-and-cosine)]@

For acute angles in the first quadrant, this definition agrees perfectly with the right triangle ratios. Dropping a perpendicular from the point $P = (\\cos\\theta, \\sin\\theta)$ to the $x$-axis creates a right triangle with hypotenuse 1 (the radius), horizontal leg $\\cos\\theta$, and vertical leg $\\sin\\theta$. The ratios opposite/hypotenuse and adjacent/hypotenuse reproduce $\\sin\\theta$ and $\\cos\\theta$ exactly. The unit circle definition is a generalization that preserves everything from the triangle definition while removing the constraint that $\\theta$ be acute.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Standard Position and the Terminal Side`,
    content: `An angle is in standard position when its vertex sits at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray obtained by rotating the initial side through the angle $\\theta$. The direction of rotation determines the sign: counterclockwise is positive, clockwise is negative.

The terminal side is what matters for trigonometric evaluation. It determines where the angle "lands" on the unit circle and therefore what point $(\\cos\\theta, \\sin\\theta)$ it produces. Two different rotations that end at the same terminal side — such as $45°$ and $405°$, or $120°$ and $-240°$ — produce the same point on the circle and therefore the same values of all six trigonometric functions.

Angles whose terminal sides fall along the coordinate axes — $0°$, $90°$, $180°$, $270°$, and their equivalents — are called quadrantal angles. Their trigonometric values come directly from the axis coordinates:

- $\\theta = 0°$: point $(1, 0)$ → $\\cos(0°) = 1$, $\\sin(0°) = 0$
- $\\theta = 90°$: point $(0, 1)$ → $\\cos(90°) = 0$, $\\sin(90°) = 1$
- $\\theta = 180°$: point $(-1, 0)$ → $\\cos(180°) = -1$, $\\sin(180°) = 0$
- $\\theta = 270°$: point $(0, -1)$ → $\\cos(270°) = 0$, $\\sin(270°) = -1$

At quadrantal angles, some trigonometric functions are undefined. Tangent and secant require $\\cos\\theta \\neq 0$, so they are undefined at $90°$ and $270°$. Cotangent and cosecant require $\\sin\\theta \\neq 0$, so they are undefined at $0°$ and $180°$. These points of undefinedness correspond to vertical asymptotes on the [graphs](!/trigonometry/graphs) and to excluded values in the domains of the [trigonometric functions](!/trigonometry/functions).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Four Quadrants and Sign Patterns`,
    content: `The coordinate axes divide the plane into four quadrants, and the signs of $x$ and $y$ in each quadrant determine the signs of the trigonometric functions.

**Quadrant I** ($0° < \\theta < 90°$): both $x > 0$ and $y > 0$. All six trigonometric functions are positive.

**Quadrant II** ($90° < \\theta < 180°$): $x < 0$, $y > 0$. Sine and cosecant are positive (they depend on $y$). Cosine, secant, tangent, and cotangent are negative.

**Quadrant III** ($180° < \\theta < 270°$): both $x < 0$ and $y < 0$. Tangent and cotangent are positive (the ratio of two negatives is positive). Sine, cosine, cosecant, and secant are negative.

**Quadrant IV** ($270° < \\theta < 360°$): $x > 0$, $y < 0$. Cosine and secant are positive (they depend on $x$). Sine, cosecant, tangent, and cotangent are negative.

The mnemonic ASTC — "All, Sine, Tangent, Cosine" — lists which group of functions is positive in each quadrant, starting from Quadrant I and moving counterclockwise. Various phrase mnemonics exist ("All Students Take Calculus" being the most common), but the underlying logic is more reliable than any mnemonic: $\\cos\\theta$ has the same sign as $x$, $\\sin\\theta$ has the same sign as $y$, and $\\tan\\theta$ is positive when $x$ and $y$ share the same sign.

`,
  contentAfterRule2: `

This information, combined with the magnitude obtained from a reference angle, is sufficient to evaluate any trigonometric function at any standard angle.

The sign distribution across all four quadrants, with the ASTC letter for each, collects into the table below.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Unit Circle Notation`,
    lead: `The circle's own marks: the coordinate pair that defines the functions, the Roman numerals the sign rules hang on, and the full-turn idiom behind every coterminal statement.`,
    inherited: `$\\sin$, $\\cos$, $\\tan$ come from the [right triangle page](!/trigonometry/right-triangle#notation), $\\theta$, $°$ and bare-number radians from [angle measure](!/trigonometry/degrees-radians#notation); the squared shorthand $\\sin^2\\theta$ of **The Pythagorean Identity** below is taken up with the [function pages](!/trigonometry/functions).`,
    entries: [
      {
        id: 'cos-sin-pair',
        tex: `$(\\cos\\theta, \\sin\\theta)$`,
        read: `the point cosine theta, sine theta`,
        means: `A coordinate pair doing definitional work: the terminal side meets the circle at exactly this point, and the coordinates are the function values — **Coordinates as Trigonometric Values** above. Cosine sits first because it is the $x$-coordinate.`,
        cases: `Named points abbreviate to $P = (\\cos\\theta, \\sin\\theta)$; on a circle of radius $r$ the pair scales to $(r\\cos\\theta, r\\sin\\theta)$ — the bridge to [polar description](!/complex-numbers/trigonometric-form#notation).`,
        confusedWith: `Order. Sine feels first — alphabet, SOH-CAH-TOA habit — but is the second coordinate; reading $(\\sin\\theta, \\cos\\theta)$ into the pair flips every point across the diagonal.`,
      },
      {
        id: 'quadrant-numerals',
        tex: `$\\text{I, II, III, IV}$`,
        read: `quadrants one through four`,
        means: `Roman numerals, counterclockwise from the upper right — the labels every sign rule hangs on, as **The Four Quadrants and Sign Patterns** above lays out; working notes abbreviate to QI–QIV.`,
        cases: `ASTC compresses the whole sign table into four letters — All, Sine, Tangent, Cosine positive, one per quadrant in order; the mnemonic phrases vary, the letter sequence never does.`,
        confusedWith: `Reading order. Quadrant II sits to the left of I — the numerals follow the positive rotation direction, not left-to-right reading; misreading the direction swaps II with IV.`,
      },
      {
        id: 'coterminal-wrap',
        tex: `$\\theta + 360°$ · $\\theta + 2\\pi$`,
        read: `theta plus a full turn`,
        means: `Adding a full turn changes the label, not the point: $45°$ and $405°$ name one position — the pairs of **Standard Position and the Terminal Side** above, the periodicity $\\sin(\\theta + 2\\pi) = \\sin\\theta$ of **Angles Beyond One Rotation** below.`,
        cases: `Solving [equations](!/trigonometry/equations) upgrades the idiom to a parameter — all coterminal labels at once, indexed by an integer $n$; the same wrap runs the complex exponential's [periodic exponent](!/complex-numbers/exponential-form#notation).`,
        confusedWith: `Equal angles. As rotations, $45°$ and $405°$ are different motions — they collapse only as positions, and therefore as inputs to the trigonometric functions.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
  obj5: {
    title: `Reference Angles`,
    content: `The reference angle for a given angle $\\theta$ is the acute angle formed between the terminal side of $\\theta$ and the $x$-axis. It is always positive and always lies between $0°$ and $90°$ (or between $0$ and $\\frac{\\pi}{2}$). The reference angle captures the "magnitude" component of the trigonometric evaluation, while the quadrant determines the sign.

The computation depends on the quadrant:

- **Quadrant I**: reference angle $= \\theta$
- **Quadrant II**: reference angle $= 180° - \\theta$ (or $\\pi - \\theta$)
- **Quadrant III**: reference angle $= \\theta - 180°$ (or $\\theta - \\pi$)
- **Quadrant IV**: reference angle $= 360° - \\theta$ (or $2\\pi - \\theta$)

The key property: the trigonometric function values at any angle $\\theta$ equal the function values at the reference angle, up to a sign determined by the quadrant. Formally:`,
  contentAfterRule3: `
@academic[pitfall,aside:true,width:35%:Measuring the reference angle to the y-axis
Taking the reference angle of $120°$ as $120° - 90° = 30°$ measures to the $y$-axis and gives $\\sin 120° = \\frac{1}{2}$. Measured to the $x$-axis it is $180° - 120° = 60°$, so $\\sin 120° = \\frac{\\sqrt{3}}{2}$.
[Read more](!#pitfall-measuring-the-reference-angle-to-the-y-axis)]@

This reduces every trigonometric evaluation to two steps: (1) find the reference angle and evaluate the function there (using the known values from the [special right triangles](!/trigonometry/right-triangle)), and (2) attach the correct sign based on the quadrant.

@academic[example:Example
For example, to evaluate $\\sin(225°)$: the angle is in Quadrant III, so the reference angle is $225° - 180° = 45°$. The sine of $45°$ is $\\frac{\\sqrt{2}}{2}$. Sine is negative in Quadrant III, so $\\sin(225°) = -\\frac{\\sqrt{2}}{2}$.]@

@academic[example:Example
To evaluate $\\cos\\left(\\frac{5\\pi}{6}\\right)$: the angle is in Quadrant II (between $\\frac{\\pi}{2}$ and $\\pi$), so the reference angle is $\\pi - \\frac{5\\pi}{6} = \\frac{\\pi}{6}$. The cosine of $\\frac{\\pi}{6}$ is $\\frac{\\sqrt{3}}{2}$. Cosine is negative in Quadrant II, so $\\cos\\left(\\frac{5\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$.]@

Reference angles work because the unit circle has reflective symmetry across both axes. Points in different quadrants that share the same reference angle are mirror images of each other, differing only in the signs of their coordinates.

The four reference-angle formulas — one per quadrant, in both degree and radian forms — collect into a compact lookup table.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Exact Values for the Standard Angles`,
    content: `The sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $330°$ — each have exact trigonometric values expressible using only integers, fractions, and square roots. These values are not approximations; they are the precise coordinates of the corresponding points on the unit circle.

The first-quadrant values come directly from the [special right triangles](!/trigonometry/right-triangle):

- $(\\cos 0°, \\sin 0°) = (1, 0)$
- $(\\cos 30°, \\sin 30°) = \\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$
- $(\\cos 45°, \\sin 45°) = \\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$
- $(\\cos 60°, \\sin 60°) = \\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$
- $(\\cos 90°, \\sin 90°) = (0, 1)$

Every other standard angle shares one of these reference angles — $30°$, $45°$, or $60°$ — and its coordinates are obtained by adjusting signs according to the quadrant. For instance, $150°$ has reference angle $30°$ and lies in Quadrant II, so $\\cos(150°) = -\\frac{\\sqrt{3}}{2}$ and $\\sin(150°) = \\frac{1}{2}$. The angle $315°$ has reference angle $45°$ and lies in Quadrant IV, so $\\cos(315°) = \\frac{\\sqrt{2}}{2}$ and $\\sin(315°) = -\\frac{\\sqrt{2}}{2}$.

@academic[pitfall,aside:true,width:35%:Dropping the quadrant sign
Copying the first-quadrant value unchanged gives $\\cos 240° = \\cos 60° = \\frac{1}{2}$. The $240°$ point is in Quadrant III, where $x$ is negative, so $\\cos 240° = -\\frac{1}{2}$.
[Read more](!#pitfall-dropping-the-quadrant-sign)]@

A useful observation: only five magnitudes ever appear as coordinates on the unit circle at standard angles: $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, and $1$. The entire unit circle diagram, with all sixteen labeled points, is built from just these five values with appropriate sign changes. Recognizing this pattern — rather than memorizing sixteen separate pairs — is the efficient path to fluency.


The sine values at $0°, 30°, 45°, 60°, 90°$ follow an ascending pattern: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ — that is, $0, \\frac{1}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, 1$. Cosine follows the same values in reverse order. This mnemonic, while not a proof, provides a quick reconstruction of the first-quadrant values.

Beyond the standard angles, exact values quickly grow more complicated. The sine of $15°$ is $\\frac{\\sqrt{6} - \\sqrt{2}}{4}$, obtained from $45° - 30°$, and $\\sin 18° = \\frac{\\sqrt{5} - 1}{4}$ comes from the regular pentagon. For angles such as $1°$ or $20°$, exact forms are impractical, and a calculator supplies a decimal approximation instead.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Pythagorean Identity`,
    content: `Every point on the unit circle satisfies $x^2 + y^2 = 1$. Since $x = \\cos\\theta$ and $y = \\sin\\theta$, substitution gives:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

This is the Pythagorean identity — the most fundamental equation in trigonometry. It holds for every real number $\\theta$, without exception. It is not an approximation, not a special case, and not restricted to any particular quadrant or angle type. It is an algebraic restatement of the geometric fact that sine and cosine are coordinates on a circle of radius 1.

The identity has two standard rearrangements:

@academic[formula_callout:The Pythagorean Identity
$$\\sin^2\\theta = 1 - \\cos^2\\theta \\qquad \\text{and} \\qquad \\cos^2\\theta = 1 - \\sin^2\\theta$$]@

@academic[pitfall,aside:true,width:35%:Taking only the positive root
Writing $\\sin\\theta = \\sqrt{1 - \\cos^2\\theta}$ for a Quadrant IV angle with $\\cos\\theta = \\frac{3}{5}$ gives $\\sin\\theta = \\frac{4}{5}$. In Quadrant IV the $y$-coordinate is negative, so $\\sin\\theta = -\\frac{4}{5}$.
[Read more](!#pitfall-taking-only-the-positive-root)]@

These substitutions appear constantly in simplification and equation solving. If an expression contains $\\sin^2\\theta$ and it would be simpler in terms of $\\cos\\theta$, replace $\\sin^2\\theta$ with $1 - \\cos^2\\theta$. The reverse substitution is equally common.

Dividing the Pythagorean identity by $\\cos^2\\theta$ (where $\\cos\\theta \\neq 0$) produces:`,
  contentAfterRule4AfterRule5: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Dividing by $\\sin^2\\theta$ (where $\\sin\\theta \\neq 0$) produces:`,
  contentAfterRule4AfterRule5AfterRule6: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

These are the three Pythagorean [identities](!/trigonometry/identities) — all consequences of a single circle equation. They are among the most frequently used tools in the entire subject, appearing in identity proofs, expression simplification, [equation](!/trigonometry/equations) solving, integration, and the derivation of other [formulas](!/trigonometry/formulas).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Angles Beyond One Rotation and Negative Angles`,
    content: `The unit circle imposes no upper or lower bound on angles. An angle of $400°$ means a full counterclockwise rotation ($360°$) followed by an additional $40°$ — the terminal side lands at the same position as $40°$. An angle of $-150°$ means a clockwise rotation of $150°$. An angle of $1000°$ means two full rotations ($720°$) plus $280°$, so the terminal side coincides with that of $280°$.

This is the geometric meaning of coterminal angles: different amounts of rotation that end at the same point on the circle.

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Turning a negative angle counterclockwise
Turning $150°$ counterclockwise for $-150°$ lands on the $150°$ point and gives $\\sin(-150°) = \\frac{1}{2}$. The clockwise turn ends where $210°$ does, so $\\sin(-150°) = -\\frac{1}{2}$.
[Read more](!#pitfall-turning-a-negative-angle-counterclockwise)]@

The angle $\\theta$, the angle $\\theta + 360°$, the angle $\\theta - 360°$, and the angle $\\theta + 720°$ all yield the same sine, the same cosine, and the same everything else.

This wrapping behavior is the source of periodicity. The statement $\\sin(\\theta + 2\\pi) = \\sin\\theta$ is not an algebraic identity to be proved — it is a geometric inevitability. After a full rotation of $2\\pi$ radians, the point on the circle returns to its starting position, and the $y$-coordinate (sine) is unchanged. The same holds for cosine and for all functions derived from them. Tangent and cotangent repeat after just $\\pi$ radians because the ratio $\\frac{y}{x}$ returns to its original value after a half rotation (both $x$ and $y$ reverse sign, and the ratio of two negatives equals the ratio of the original positives).

The ability to handle arbitrary angles — large, small, negative, irrational multiples of $\\pi$ — is what transforms the trigonometric ratios of [right triangle trigonometry](!/trigonometry/right-triangle) into genuine [functions](!/trigonometry/functions) of a real variable, with the full apparatus of analysis (continuity, differentiability, integrability) available.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `From Circular Motion to Waves`,
    content: `Imagine a point $P$ moving counterclockwise around the unit circle at a constant rate. At any moment, the angle $\\theta$ swept from the positive $x$-axis determines the position $P = (\\cos\\theta, \\sin\\theta)$. Now track just the $y$-coordinate as $\\theta$ increases. It starts at $0$ (when $\\theta = 0$), rises to $1$ (at $\\theta = \\frac{\\pi}{2}$), returns to $0$ (at $\\theta = \\pi$), drops to $-1$ (at $\\theta = \\frac{3\\pi}{2}$), and returns to $0$ (at $\\theta = 2\\pi$). Then the pattern repeats.

Plot this $y$-coordinate against $\\theta$, and the result is the familiar wave shape of the [sine graph](!/trigonometry/graphs). The $x$-coordinate, tracked similarly, produces the cosine graph — the same wave, shifted by $\\frac{\\pi}{2}$.

This connection between circular motion and wave motion is not merely a visual analogy. It is the mathematical reason why trigonometric functions model oscillations. Any quantity that varies by cycling through a fixed pattern — a pendulum swinging, a voltage alternating, a season repeating — follows a path that can be described (or closely approximated) by sines and cosines. The unit circle is the generator, and the wave is its projection.

This perspective also explains why the [graphs](!/trigonometry/graphs) of sine and cosine are smooth, continuous, and bounded between $-1$ and $1$: coordinates on a unit circle must lie in $[-1, 1]$, and a point moving at constant speed around a smooth curve traces a smooth function. The amplitude corresponds to the radius (which is 1 for the unit circle), and the period corresponds to the time for one full revolution ($2\\pi$ radians).`,
    before: ``,
    after: ``,
    link: ``,
  },
    // NEW capstone section: obj10
    obj10:{
      title:`Summary: The Sixteen Standard Angles`,
      content:`The unit circle&apos;s computational payoff is a complete reference table for the sixteen standard angles — every multiple of $30°$ and $45°$ from $0°$ to $330°$. Each row lists the angle in both degree and radian form, the exact $(\\cos\\theta, \\sin\\theta)$ coordinate pair, and the quadrant. The coordinates are built from only five magnitudes — $0$, $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, $1$ — arranged with the correct signs by quadrant. This table underlies every standard-angle evaluation throughout trigonometry.`,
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
    obj16: {
      title: `Common Pitfalls`,
      content: `Five mistakes come up again and again when values are read off the unit circle. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Each slip misreads the point $(\\cos\\theta, \\sin\\theta)$. The first coordinate is the cosine, the reference angle is measured to the $x$-axis, the quadrant sets the sign, a square root taken from $\\sin^2\\theta + \\cos^2\\theta = 1$ gets its sign from the quadrant, and a negative angle turns clockwise. Picturing where the point sits, above or below the $x$-axis and left or right of the $y$-axis, catches every slip.`,
      link: ``,
    },

    faq: {
      title: `Unit Circle FAQ`,
    },
  }

  const introContent = {
  id: "intro",
  title: `Extending Trigonometry Beyond the Right Triangle`,
  content: `A circle of radius 1, centered at the origin — nothing more. Yet this minimal construction carries the entire weight of extending trigonometric functions from acute-angle ratios to functions defined on all real numbers. The idea is direct: place an angle $\\theta$ in standard position, let its terminal side intersect the unit circle at a point $P$, and define $\\cos\\theta$ and $\\sin\\theta$ as the $x$- and $y$-coordinates of $P$. No triangle is needed. No restriction to acute angles applies. Negative angles, obtuse angles, angles spanning multiple rotations — all receive well-defined trigonometric values through this single geometric device.

The unit circle reveals structure that [right triangle trigonometry](!/trigonometry/right-triangle) cannot access. It organizes the signs of the trigonometric functions by quadrant, introduces reference angles as a computational shortcut, provides exact coordinates for the sixteen standard angles, and gives geometric meaning to periodicity — the fact that adding a full rotation returns to the same point and therefore the same function values. The Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$ is simply the equation of the circle itself, rewritten in trigonometric language. Every pattern visible on the [graphs](!/trigonometry/graphs) of sine and cosine, every symmetry catalogued among the [properties](!/trigonometry/properties), and every sign rule used in solving [equations](!/trigonometry/equations) traces back to this circle.`,
};





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures. circleArc.v2 draws them; these are data only.
  // Package doc: app/utils/illustrations/trigonometry/circle/circleArc.v2.md
  const caRadiusOne = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', primary: '#2563EB', fill: '#2563EB', result: '#B45309' }, 
    kind: 'inscribed', width: 540, height: 330, angleDeg: 40, ratioY: 296, dividers: [286],
    svgTitle: 'Radius 1 is what removes the denominator from the ratios',
    panels: [
      { cx: 140, cy: 150, r: 110, radiusLabel: 'r', title: 'radius r', ratios: ['sin \u03b8 = y / r', 'cos \u03b8 = x / r'] },
      { cx: 420, cy: 150, r: 62, radiusLabel: '1', title: 'radius 1', ratios: ['sin \u03b8 = y', 'cos \u03b8 = x'] },
    ],
  };
  const caQuadrantal = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', primary: '#2563EB', fill: '#2563EB', result: '#B45309' }, 
    kind: 'axisPoints', width: 540, height: 390, cx: 270, cy: 180, r: 104,
    svgTitle: 'At each quadrantal angle exactly two functions are undefined',
    points: [
      { angleDeg: 0, coord: '(1, 0)', zero: 'y = 0', dead: 'cot, csc undefined', dx: 14, dy: 22 },
      { angleDeg: 90, coord: '(0, 1)', zero: 'x = 0', dead: 'tan, sec undefined', dx: 14, dy: -26 },
      { angleDeg: 180, coord: '(\u22121, 0)', zero: 'y = 0', dead: 'cot, csc undefined', dx: -14, dy: 22, anchor: 'end' },
      { angleDeg: 270, coord: '(0, \u22121)', zero: 'x = 0', dead: 'tan, sec undefined', dx: 14, dy: 10 },
    ],
    notes: ['where x = 0, anything divided by cos breaks;', 'where y = 0, anything divided by sin breaks'],
  };


  const conceptIntroFigures = {
    triangle: triangleDiagrams['right-30-60'],
    at150: angleExplorerDiagrams.specials[150],
    circle30: unitCircleDiagrams.specials[30],
    circle150: unitCircleDiagrams.specials[150],
    wallTable: ciWallTable,
    agreeTable: ciAgreeTable,
  };

  const demoUnits = {
    coordinates: demoUnitFrame({
      svg: unitCircleDiagrams.quadrants[1],
      caption: '&#952; = 50&#176;: the point is (cos &#952;, sin &#952;)',
      text: 'The terminal side meets the circle at one point, and the two legs dropped from it are the two coordinates: the red horizontal leg is cos&#8201;&#952; &#8776; 0.643 and the blue vertical leg is sin&#8201;&#952; &#8776; 0.766, exactly the first two entries of the value row underneath. Nothing is being computed from a triangle; the coordinates are the definition. Drag the point to any angle and read both coordinates off the',
      href: '/visual-tools/unit-circle',
      linkText: 'unit circle visualizer',
    }),
    quadrantSigns: demoUnitFrame({
      svg: quadrantSignsDiagrams.quadrants[2],
      caption: 'Quadrant II: x &lt; 0, y &gt; 0',
      text: 'The shaded quadrant holds an angle of 135&#176;; its x-coordinate is negative and its y-coordinate positive, so sine and cosecant come out positive while cosine, secant, tangent and cotangent come out negative, as the sign column beside the circle records. The pattern is decided by the two coordinate signs alone, never by the size of the angle. Step through all four quadrants and every one of the six functions on the',
      href: '/trigonometry/visual-tools/functions-signs',
      linkText: 'function signs by quadrant tool',
    }),
    referenceAngle: demoUnitFrame({
      svg: angleExplorerDiagrams.concepts.reference,
      caption: '140&#176; with its reference angle of 40&#176;',
      text: 'The blue arc is the angle itself, 140&#176; swept from the positive x-axis; the orange arc is its reference angle, the 40&#176; between the terminal side and the nearest part of the x-axis, here the negative half. The reference angle fixes the magnitudes of the trigonometric values and the quadrant fixes their signs, which is the two-step evaluation this section describes. Move the terminal side into any quadrant and watch the reference angle recomputed on the',
      href: '/trigonometry/visual-tools/angle-explorer',
      linkText: 'angle explorer',
    }),
    coterminal: demoUnitFrame({
      svg: angleExplorerDiagrams.concepts.coterminal,
      caption: '45&#176; and &#8722;315&#176;: one terminal side',
      text: 'The solid blue arc reaches the terminal side by turning 45&#176; counterclockwise; the dashed purple arc reaches the same ray by turning 315&#176; the other way. The two angles differ by a full rotation and share every trigonometric value, which is why 400&#176; behaves as 40&#176; and &#8722;150&#176; as 210&#176;. Add or subtract full turns and watch the terminal side stay put on the',
      href: '/trigonometry/visual-tools/angle-explorer',
      linkText: 'angle explorer',
    }),
    sineWave: demoUnitFrame({
      svg: trigFunctionsGraphDiagrams.sin,
      caption: 'y = sin &#952;, marker at &#952; = 60&#176;',
      text: 'This curve is the y-coordinate of the moving point, plotted against the angle it has swept: it starts at 0, reaches 1 at 90&#176;, returns to 0 at 180&#176;, falls to &#8722;1 at 270&#176; and closes the cycle at 360&#176;. The marker sits at 60&#176;, where the height is &#8730;3/2 &#8776; 0.866, the same number the unit circle gives for that angle. Follow the marker around one full period on the',
      href: '/trigonometry/visual-tools/functions-graphs',
      linkText: 'trigonometric functions graphs',
    }),
    radiusOne: demoUnitFrame({
      svg: renderCircleArcV2(caRadiusOne),
      caption: 'The same angle on two circles',
      text: 'Both triangles have the same shape because the angle is the same; only the size differs. On the larger circle every ratio still has to be divided by the radius. Shrink the radius to 1 and the division disappears &#8212; the two legs of the triangle simply <em>are</em> the cosine and the sine.',
    }),
    quadrantal: demoUnitFrame({
      svg: renderCircleArcV2(caQuadrantal),
      caption: 'Two functions break at each axis',
      text: 'On the vertical axis the <em>x</em>-coordinate is zero, so every function with cosine in its denominator &#8212; tangent and secant &#8212; is undefined there. On the horizontal axis it is the <em>y</em>-coordinate that vanishes, and cotangent and cosecant go instead.',
    }),
    specialAngles: demoUnitFrame({
      svg: trigoAngleTypesDiagrams.specialOverview,
      caption: 'The sixteen standard angles on the unit circle',
      text: 'The dots mark the sixteen standard angles, every multiple of 30&#176; and 45&#176; around the circle; 30&#176; is highlighted. Each dot shares a reference angle of 30&#176;, 45&#176; or 60&#176; with one in the first quadrant, so its coordinates are those values with the signs of its quadrant. Pick any of them on the',
      href: '/trigonometry/visual-tools/angle-types',
      linkText: 'angle types tool',
    }),
    pythagoreanCircle: demoUnitFrame({
      svg: pythagoreanDiagrams.sin.overview,
      caption: 'x&#178; + y&#178; = 1 as a right triangle',
      text: 'The point (cos θ, sin θ) is at distance 1 from the origin, so the legs cos θ and sin θ and the radius form a right triangle with hypotenuse 1. That is the circle equation x&#178; + y&#178; = 1 read as sin&#178;θ + cos&#178;θ = 1, here solved for sin θ = &#8730;(1 &#8722; cos&#178;θ) at an angle in the first quadrant. Step through the proof on the',
      href: '/trigonometry/visual-tools/pythagorean-identities',
      linkText: 'Pythagorean identities tool',
    }),
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'swapping-sine-and-cosine', name: `Swapping sine and cosine`, errorAt: 1,
        what: `The point where the terminal side meets the circle is read as $(\\sin\\theta, \\cos\\theta)$, so the first coordinate is taken as the sine. Every value then comes out as the value of the other function.`,
        wrong: [`At $30°$ the point is $\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$.`, `Reading the first coordinate as the sine gives $\\sin 30° = \\frac{\\sqrt{3}}{2}$ and $\\cos 30° = \\frac{1}{2}$.`],
        right: [`At $30°$ the point is $\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$.`, `The point is $(\\cos\\theta, \\sin\\theta)$, so $\\cos 30° = \\frac{\\sqrt{3}}{2}$ and $\\sin 30° = \\frac{1}{2}$.`],
        why: `Sine is usually named first, in SOH CAH TOA and in lists of the functions, so it is put first in the pair as well.`,
        check: `Sine is the height of the point. The $30°$ point lies low on the circle, close to the $x$-axis, so its height must be the smaller of the two values, $\\frac{1}{2}$.` },
      { id: 'measuring-the-reference-angle-to-the-y-axis', name: `Measuring the reference angle to the y-axis`, errorAt: 0,
        what: `The reference angle is taken between the terminal side and the nearest part of the $y$-axis instead of the $x$-axis. The angle found is the complement of the true reference angle, so sine and cosine trade values.`,
        wrong: [`The terminal side of $120°$ is $30°$ past the positive $y$-axis, so the reference angle is taken as $30°$ and $\\sin 120° = \\sin 30° = \\frac{1}{2}$.`],
        right: [`$120°$ is in Quadrant II, so the reference angle is $180° - 120° = 60°$. Sine is positive in Quadrant II, so $\\sin 120° = \\sin 60° = \\frac{\\sqrt{3}}{2}$.`],
        why: `The terminal side of $120°$ is closer to the $y$-axis than to the $x$-axis, and the nearest axis looks like the natural one to measure from.`,
        check: `The $120°$ point is $\\left(-\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$, high on the circle. A point that high has a large sine, and $\\frac{1}{2}$ is too small for it.` },
      { id: 'dropping-the-quadrant-sign', name: `Dropping the quadrant sign`, errorAt: 0,
        what: `The value at the reference angle is given as the answer, and the sign that the quadrant supplies is never attached. Every answer comes out positive, even in quadrants where the function is negative.`,
        wrong: [`$240°$ has reference angle $240° - 180° = 60°$, and $\\cos 60° = \\frac{1}{2}$, so $\\cos 240° = \\frac{1}{2}$.`],
        right: [`$240°$ lies in Quadrant III, where both coordinates are negative. So $\\cos 240° = -\\frac{1}{2}$, and likewise $\\sin 240° = -\\frac{\\sqrt{3}}{2}$.`],
        why: `The reference-angle step produces a finished-looking number, and the second step, attaching the sign, is easy to skip once that number is found.`,
        check: `Picture the point. At $240°$ it sits left of the $y$-axis and below the $x$-axis, so both of its coordinates must be negative; the summary table lists $\\left(-\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)$.` },
      { id: 'taking-only-the-positive-root', name: `Taking only the positive root`, errorAt: 1,
        what: `The rearranged identity $\\sin^2\\theta = 1 - \\cos^2\\theta$ is solved for $\\sin\\theta$ by taking the positive square root only. The identity fixes the size of $\\sin\\theta$ but not its sign.`,
        wrong: [`$\\cos\\theta = \\frac{3}{5}$ with $\\theta$ in Quadrant IV.`, `Then $\\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$, so $\\sin\\theta = \\frac{4}{5}$.`],
        right: [`$\\cos\\theta = \\frac{3}{5}$ with $\\theta$ in Quadrant IV.`, `$\\sin\\theta = \\pm\\frac{4}{5}$, and the quadrant chooses the sign. In Quadrant IV the $y$-coordinate is negative, so $\\sin\\theta = -\\frac{4}{5}$.`],
        why: `The square root symbol always means the non-negative root, and the step from $\\sin^2\\theta$ to $\\sin\\theta$ is written as if it were that symbol.`,
        check: `The points $\\left(\\frac{3}{5}, \\frac{4}{5}\\right)$ and $\\left(\\frac{3}{5}, -\\frac{4}{5}\\right)$ both lie on the unit circle, since $\\frac{9}{25} + \\frac{16}{25} = 1$. Only the second is in Quadrant IV, below the $x$-axis.` },
      { id: 'turning-a-negative-angle-counterclockwise', name: `Turning a negative angle counterclockwise`, errorAt: 0,
        what: `The minus sign of a negative angle is ignored, and the angle is drawn as the counterclockwise rotation of the same size. The terminal side lands in the wrong quadrant.`,
        wrong: [`$-150°$ is drawn as $150°$, in Quadrant II, so $\\sin(-150°) = \\sin 150° = \\frac{1}{2}$.`],
        right: [`$-150°$ is a clockwise turn of $150°$. Adding a full turn gives the coterminal angle $-150° + 360° = 210°$, in Quadrant III, so $\\sin(-150°) = \\sin 210° = -\\frac{1}{2}$.`],
        why: `Angles are usually met as positive sizes, and the minus sign is read as part of the number rather than as the direction of the turn.`,
        check: `A clockwise turn from the positive $x$-axis goes down into Quadrant IV first, so every angle between $-180°$ and $0°$ ends below the $x$-axis, where sine is negative.` },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the three Pythagorean identities" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Derive', text: 'The three Pythagorean identities from $x^2 + y^2 = 1$' },
    steps: [
      { action: 'Start from the circle', math: '$x^2 + y^2 = 1$', why: 'Every point on the unit circle satisfies this equation.' },
      { action: 'Substitute the coordinates', math: '$\\sin^2\\theta + \\cos^2\\theta = 1$', why: 'Since $x = \\cos\\theta$ and $y = \\sin\\theta$.' },
      { action: 'Divide by $\\cos^2\\theta$', math: '$1 + \\tan^2\\theta = \\sec^2\\theta$', why: 'Where $\\cos\\theta \\neq 0$.' },
      { action: 'Divide by $\\sin^2\\theta$', math: '$1 + \\cot^2\\theta = \\csc^2\\theta$', why: 'Where $\\sin\\theta \\neq 0$.' },
    ],
    conclusion: { text: 'The three Pythagorean identities', say: 'All consequences of a single circle equation.' },
  };

   return {
      props:{
        pageTheorems,
    proofStepsData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj4Table,
         obj5Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Unit Circle: Coordinates and Exact Values | Learn Math Class",
        description: "Master the unit circle with exact trigonometric values for all standard angles. Learn reference angles, quadrant sign rules, the Pythagorean identity, and more.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/unit-circle",
         name: "Unit Circle",
        // Surfaced on the /trigonometry hub via buildSectionData extraction.
        hubDescription: `The **unit circle** is one of the most powerful conceptual tools in trigonometry. It transforms the study of triangles into the study of circular motion, periodic behavior, and coordinate geometry — all within a single unified framework. By fixing a circle of radius 1 at the origin of the coordinate plane, we gain a clean, visual model that defines sine, cosine, and tangent not just for acute angles, but for **all real numbers** and even complex values.

On the interactive [Unit Circle visual tool](!/visual-tools/unit-circle), we explore this model in detail with a visualizer that allows users to trace angles, visualize coordinate projections, and see how trigonometric functions behave dynamically across all four quadrants. The unit circle demystifies why certain angles produce clean values, explains sign changes through quadrants, and shows how right triangle ratios extend naturally into the full coordinate plane.

Key topics include:

* The definition and structure of the unit circle
* Why the [radius](!/visual-tools/unit-circle#why) is set to 1 (and how that simplifies trigonometric ratios)
* [Angle](!/visual-tools/unit-circle#angles) measurement systems (degrees vs. radians)
* The role of [quadrants](!/visual-tools/unit-circle#quadrants) in determining function signs
* The importance of [special](!/visual-tools/unit-circle#special) angles (like 30°, 45°, and 60°)

More than just a diagram, the unit circle acts as a **conceptual bridge** between geometry, algebra, and analysis. It provides the foundation for defining trigonometric functions analytically, extending them to calculus, complex numbers, and Fourier theory. If you want to truly understand trigonometry — not just memorize formulas — the unit circle is the place to start.`
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function UnitCirclePage({ pageTheorems,  proofStepsData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj5Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'triangle',
        lead: `You can already find the sine of an angle inside a right triangle.`,
        content: `Sine is opposite over hypotenuse, cosine adjacent over hypotenuse. In a right triangle with a $30°$ angle the side opposite it is half the hypotenuse, so $\\sin 30° = \\frac{1}{2}$, and the adjacent side gives $\\cos 30° = \\frac{\\sqrt{3}}{2}$.`,
        visual: ciSvg('triangle'),
        caption: `A right triangle with angles $30°$, $60°$ and $90°$. The ratios of its sides are the [right-triangle](!/trigonometry/right-triangle) definitions of sine and cosine. The same state is on the [triangle explorer](!/trigonometry/visual-tools/triangle-explorer).`,
      },
      {
        id: 'wall',
        kind: 'instance',
        lead: `For an angle of 150°, there is no right triangle to read.`,
        content: [
          `The angles of a right triangle other than the right angle are both less than $90°$. An angle of $150°$ can never sit inside one, so "opposite over hypotenuse" has nothing to point at — yet a calculator says $\\sin 150° = 0.5$.`,
          ciTable('wallTable'),
          `Past $90°$ the triangle definitions run out. Something has to say what sine and cosine mean for every angle, not just the acute ones.`,
        ],
        visual: ciSvg('at150'),
        caption: `An angle of $150°$ in standard position: wider than any angle a right triangle can hold. The same state is on the [angle explorer](!/trigonometry/visual-tools/angle-explorer).`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [unit circle](!/trigonometry/definitions#unit_circle) is the circle of radius $1$ centred at the origin of the coordinate plane. Every point $(x, y)$ on it satisfies`,
        formula: `@academic[formula_callout:Definition and Equation
$$x^2 + y^2 = 1$$]@`,
        footer: `The next section uses it to define sine and cosine for any angle: the point where the angle's terminal side meets the circle is $(\\cos\\theta, \\sin\\theta)$.`,
      },
      {
        id: 'kind',
        lead: `The unit circle is a set of points — a curve in the plane, not a number or a function.`,
        content: `It is the collection of all points at distance $1$ from the origin. This equation is a direct application of the Pythagorean theorem (or equivalently, the distance formula): a point lies on the unit circle if and only if its distance from the origin is exactly 1.`,
      },
      {
        id: 'survives',
        lead: `For acute angles, nothing changes: the circle gives the triangle's values.`,
        content: [
          `Draw the $30°$ angle from the origin and drop a line from where it meets the circle. That makes the same right triangle as before, with hypotenuse $1$ — so its legs are exactly $\\cos 30°$ and $\\sin 30°$, the point's coordinates.`,
          `The choice of radius 1 is deliberate. It eliminates the denominator from the [right triangle](!/trigonometry/right-triangle) definitions. In a right triangle inscribed in a circle of radius $r$, the sine of an angle is $\\frac{\\text{opposite}}{r}$ and the cosine is $\\frac{\\text{adjacent}}{r}$. When $r = 1$, these reduce to simply the opposite and adjacent sides — or equivalently, the $y$- and $x$-coordinates of the point where the terminal side meets the circle. The unit circle strips away the division and makes the coordinates themselves equal to the trigonometric values.`,
          `Any circle of radius $r$ could serve a similar purpose — the values would just need to be divided by $r$. But with $r = 1$, no division is necessary, and the connection between geometry and function values is as direct as possible.`,
          <div key={'unit-radiusOne'} dangerouslySetInnerHTML={{ __html: demoUnits.radiusOne }} />,
          `That is the entire reason the unit circle, rather than some other circle, carries the definitions.`,
        ],
        visual: ciSvg('circle30'),
        caption: `The $30°$ point on the unit circle, $(\\frac{\\sqrt{3}}{2}, \\frac{1}{2})$: its coordinates are the triangle's cosine and sine. The same state is on the [unit circle visualizer](!/visual-tools/unit-circle).`,
      },
      {
        id: 'caveat',
        lead: `What you lose: the side lengths of a triangle, which were always positive.`,
        content: [
          `At $150°$ the point is $(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2})$. Its height is the same as at $30°$, so $\\sin 150° = \\frac{1}{2}$ — the calculator's answer — but its $x$-coordinate is negative, so $\\cos 150° = -\\frac{\\sqrt{3}}{2}$. Coordinates can be negative where lengths cannot, and the picture of a triangle's sides gives way to the position of a point.`,
          ciTable('agreeTable'),
        ],
        visual: ciSvg('circle150'),
        caption: `The $150°$ point: the same height as the $30°$ point, mirrored to the left of the $y$-axis.`,
      },
      {
        id: 'exit',
        content: `The rest of the page reads the six trigonometric values off the circle's coordinates, goes through the quadrantal angles and the signs in each quadrant, reference angles, the special angles, the Pythagorean identity and coterminal angles.`,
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
                  <div key={'unit-coordinates'} dangerouslySetInnerHTML={{ __html: demoUnits.coordinates }} />,
          `Every trigonometric statement about an angle is therefore a statement about the position of one point on this circle.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-quadrantal'} dangerouslySetInnerHTML={{ __html: demoUnits.quadrantal }} />,
          `These same four angles are where the corresponding graphs have their vertical asymptotes.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-quadrant-signs'} id="quadrant-signs" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <DiagramFrame
            key={'case-graph-unit-circle-quadrant-sign-grid'}
            id="unit-circle-quadrant-sign-grid"
            title="Signs around the circle"
            source="/trigonometry/unit-circle"
            related={false}
            before={"Each function over one turn, $0°$ to $360°$, split at the four quadrants. Pick a column to see the quadrants where it is positive or negative."}
            after={"Cosine carries the sign of $x$, sine the sign of $y$, and tangent is positive where the two signs agree."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
                  <div key={'unit-quadrantSigns'} dangerouslySetInnerHTML={{ __html: demoUnits.quadrantSigns }} />,
          `The mnemonic is a convenience; the coordinate signs are the reason.`,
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
            current={'/trigonometry/unit-circle'}
          />,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-reference-angle-values'} id="reference-angle-values" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-unit-circle-reference-angles-matrix'}
            id="unit-circle-reference-angles-matrix"
            title="Reference Angles"
            source="/trigonometry/unit-circle"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-referenceAngle'} dangerouslySetInnerHTML={{ __html: demoUnits.referenceAngle }} />,
          `Reference angles reduce every evaluation to a first-quadrant angle plus a sign, which is the whole strategy of the next section.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-specialAngles'} dangerouslySetInnerHTML={{ __html: demoUnits.specialAngles }} />,
          `Only five magnitudes appear: 0, 1/2, √2/2, √3/2 and 1.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find trig values with the unit circle](!/trigonometry/methods/unit-circle-values) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-pythagorean-identity'} id="pythagorean-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <Theorem key={'thm-pythagorean-tan-sec'} id="pythagorean-tan-sec" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4AfterRule5,
          <Theorem key={'thm-pythagorean-cot-csc'} id="pythagorean-cot-csc" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4AfterRule5AfterRule6,
          <DiagramFrame
            key={'proof-steps-pythagorean-identities-derivation-steps'}
            id="pythagorean-identities-derivation-steps"
            title="Deriving the three Pythagorean identities"
            source="/trigonometry/unit-circle"
            related={false}
            before={"The derivation above one step at a time, from the circle equation to all three identities; use Next and Back to move through it."}
            after={"One circle equation is the source: the other two identities are it divided by $\\cos^2\\theta$ or by $\\sin^2\\theta$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
                  <div key={'unit-pythagoreanCircle'} dangerouslySetInnerHTML={{ __html: demoUnits.pythagoreanCircle }} />,
          `In the other quadrants the legs carry signs, but their squares still add to 1.`,
          `@academic[punchline:Sine and cosine are never independent: either one fixes the other, up to its sign.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-coterminal-same-values'} id="coterminal-same-values" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule1,
                  <div key={'unit-coterminal'} dangerouslySetInnerHTML={{ __html: demoUnits.coterminal }} />,
          `Every trigonometric function is therefore periodic, and the period of sine and cosine is one full rotation.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
                  <div key={'unit-sineWave'} dangerouslySetInnerHTML={{ __html: demoUnits.sineWave }} />,
          `The other five functions arise the same way, each from a different quantity read off the same rotating point.`,
          `@academic[punchline:Sine and cosine are circular motion seen from the side, which is why oscillations are written in them.]@`,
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
            id="unit-circle-pitfalls"
            title="Common pitfalls with the unit circle"
            source="/trigonometry/unit-circle"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // NEW capstone section: obj10
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-unit-circle-summary-sixteen-standard-matrix'}
            id="unit-circle-summary-sixteen-standard-matrix"
            title="Summary: The Sixteen Standard Angles"
            source="/trigonometry/unit-circle"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Unit Circle</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/unit-circle" />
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