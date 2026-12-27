

// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import React from 'react'
// // import '../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// // import { tableHeaders } from '@/app/styles/theme'


// // export async function getStaticProps(){

// //   const keyWords=[
// //     'right triangle trigonometry',
// //     'SOH CAH TOA',
// //     'sine cosine tangent ratios',
// //     'finding missing sides',
// //     'finding missing angles',
// //     'special right triangles',
// //     '45-45-90 triangle',
// //     '30-60-90 triangle',
// //     'opposite adjacent hypotenuse',
// //     'inverse trigonometric functions',
// //     'right triangle applications',
// //     'angle of elevation',
// //     'angle of depression',
// //     'trigonometric ratios definition'
// //   ]

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj3 — aggregation: all six ratios consolidated
// //   const obj3Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Function</th>
// //       <th style="${tableHeaders.aggregation}">Ratio of sides</th>
// //       <th style="${tableHeaders.aggregation}">Mnemonic / reciprocal of</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SOH</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent / hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CAH</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / adjacent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">TOA</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / opposite</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of sin</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / adjacent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of cos</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">adjacent / opposite</td>
// //       <td style="padding: 12px 15px; color: #34495e;">reciprocal of tan</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj5 — aggregation: solver matrix for finding missing sides and angles
// //   const obj5Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.aggregation}">Given</th>
// //       <th style="${tableHeaders.aggregation}">Find</th>
// //       <th style="${tableHeaders.aggregation}">Formula</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = hypotenuse · sin θ</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent side</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent = hypotenuse · cos θ</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + adjacent side</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = adjacent · tan θ</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">opposite + hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arcsin(opposite / hypotenuse)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">adjacent + hypotenuse</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arccos(adjacent / hypotenuse)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">opposite + adjacent</td>
// //       <td style="padding: 12px 15px; color: #34495e;">angle θ</td>
// //       <td style="padding: 12px 15px; color: #34495e;">θ = arctan(opposite / adjacent)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj8 — comparison: the three cofunction pairs
// //   const obj8Table = `
// // <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.comparison}">Function</th>
// //       <th style="${tableHeaders.comparison}">Cofunction</th>
// //       <th style="${tableHeaders.comparison}">Identity</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sine</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cosine</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ = cos(90° − θ)</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tangent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cotangent</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = cot(90° − θ)</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">secant</td>
// //       <td style="padding: 12px 15px; color: #34495e;">cosecant</td>
// //       <td style="padding: 12px 15px; color: #34495e;">sec θ = csc(90° − θ)</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   // obj11 — summary capstone: exact values at standard angles
// //   // The canonical exact-values reference card.
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Function</th>
// //       <th style="${tableHeaders.summary} text-align: center;">0°</th>
// //       <th style="${tableHeaders.summary} text-align: center;">30°</th>
// //       <th style="${tableHeaders.summary} text-align: center;">45°</th>
// //       <th style="${tableHeaders.summary} text-align: center;">60°</th>
// //       <th style="${tableHeaders.summary} text-align: center;">90°</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/3</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">undefined</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">1</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3/3</td>
// //       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// //   const faqQuestions = {
// //     obj1: {
// //       question: "What is SOH CAH TOA?",
// //       answer: "SOH CAH TOA is a mnemonic for the three primary trigonometric ratios in a right triangle. SOH means Sine = Opposite/Hypotenuse, CAH means Cosine = Adjacent/Hypotenuse, and TOA means Tangent = Opposite/Adjacent. These ratios connect the angles of a right triangle to the lengths of its sides."
// //     },
// //     obj2: {
// //       question: "How do you find a missing side of a right triangle?",
// //       answer: "When one acute angle and one side are known, choose the trigonometric ratio (sine, cosine, or tangent) that connects the known side, the unknown side, and the given angle. Set up the equation, substitute the known values, and solve for the unknown side. The choice of ratio depends on which pair of sides — opposite, adjacent, or hypotenuse — is involved."
// //     },
// //     obj3: {
// //       question: "What are the special right triangles?",
// //       answer: "The two special right triangles are the 45-45-90 triangle with side ratios 1:1:√2 and the 30-60-90 triangle with side ratios 1:√3:2. These triangles produce exact trigonometric values without a calculator and form the basis for all exact evaluations on the unit circle."
// //     },
// //     obj4: {
// //       question: "How do you find a missing angle in a right triangle?",
// //       answer: "When two sides are known, compute the appropriate trigonometric ratio from the side lengths, then apply the inverse function (arcsin, arccos, or arctan) to recover the angle. Once one acute angle is found, the other is its complement since the two acute angles must sum to 90 degrees."
// //     },
// //     obj5: {
// //       question: "What are angles of elevation and depression?",
// //       answer: "An angle of elevation is measured upward from a horizontal line to a line of sight aimed at a higher object. An angle of depression is measured downward from a horizontal line to a line of sight aimed at a lower object. Both create right triangles that can be solved using trigonometric ratios."
// //     }
// //   }

// //   const schemas = {
// //     learningResource: {
// //       "@context": "https://schema.org",
// //       "@type": "LearningResource",
// //       "name": "Right Triangle Trigonometry",
// //       "description": "Learn right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, special triangles 45-45-90 and 30-60-90, and real-world applications.",
// //       "url": "https://www.learnmathclass.com/trigonometry/right-triangle",
// //       "inLanguage": "en-US",
// //       "learningResourceType": "Explanation",
// //       "educationalLevel": "High School, College",
// //       "educationalUse": "Learning",
// //       "audience": {
// //         "@type": "EducationalAudience",
// //         "educationalRole": "student"
// //       },
// //       "about": {
// //         "@type": "Thing",
// //         "name": "Right Triangle Trigonometry"
// //       },
// //       "teaches": [
// //         "The three primary trigonometric ratios: sine, cosine, tangent",
// //         "Labeling sides as opposite, adjacent, and hypotenuse",
// //         "Finding missing sides using trigonometric ratios",
// //         "Finding missing angles using inverse trigonometric functions",
// //         "The 45-45-90 special right triangle and its ratios",
// //         "The 30-60-90 special right triangle and its ratios",
// //         "Angles of elevation and depression in applications",
// //         "Connecting right triangle ratios to the unit circle",
// //         "Exact values of all six trigonometric functions at the standard acute angles 0°, 30°, 45°, 60°, and 90°"
// //       ],
// //       "keywords": keyWords.join(", "),
// //       "author": {
// //         "@type": "Organization",
// //         "name": "Learn Math Class"
// //       },
// //       "publisher": {
// //         "@type": "Organization",
// //         "name": "Learn Math Class"
// //       },
// //       "datePublished": "2024-01-15",
// //       "dateModified": new Date().toISOString()
// //     },

// //     breadcrumb: {
// //       "@context": "https://schema.org",
// //       "@type": "BreadcrumbList",
// //       "itemListElement": [
// //         {
// //           "@type": "ListItem",
// //           "position": 1,
// //           "name": "Home",
// //           "item": "https://www.learnmathclass.com"
// //         },
// //         {
// //           "@type": "ListItem",
// //           "position": 2,
// //           "name": "Trigonometry",
// //           "item": "https://www.learnmathclass.com/trigonometry"
// //         },
// //         {
// //           "@type": "ListItem",
// //           "position": 3,
// //           "name": "Right Triangle Trigonometry",
// //           "item": "https://www.learnmathclass.com/trigonometry/right-triangle"
// //         }
// //       ]
// //     },

// //     faq: {
// //       "@context": "https://schema.org",
// //       "@type": "FAQPage",
// //       "mainEntity": Object.keys(faqQuestions).map(key => ({
// //         "@type": "Question",
// //         "name": faqQuestions[key].question,
// //         "acceptedAnswer": {
// //           "@type": "Answer",
// //           "text": faqQuestions[key].answer
// //         }
// //       }))
// //     }
// //   }

// // //     const sectionsContent={

// // //   obj0: {
// // //     title: `Key Terms`,
// // //     content: `
// // // ## Triangle Sides
 
// // // - [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
// // // - [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
// // // - [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
// // // ## The Six Ratios
 
// // // - [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
// // // - [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
// // // - [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
// // // - [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
// // // - [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
// // // - [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
// // // ## Supporting Concepts
 
// // // - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
// // // - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
// // // - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

// // // ## Formulas Used

// // // - [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
// // // - [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
// // // - [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


// // // `,
// // //     before: ``,
// // //     after: `
// // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// // //     link: '',
// // //   },

// // //      obj1: {
// // //     title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
// // //     content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

// // // - The **opposite** side is the leg directly across the triangle from $\\theta$.
// // // - The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

// // // If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

// // // This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj2: {
// // //     title: `Defining Sine, Cosine, and Tangent`,
// // //     content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

// // // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$

// // // The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

// // // Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

// // // Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

// // // A fundamental observation: these ratios do not depend on the size of the triangle. If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal. A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj3: {
// // //     title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
// // //     content: `Each primary ratio has a reciprocal:

// // // $$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$

// // // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$

// // // $$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$

// // // These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.

// // // In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

// // // Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

// // // The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj4: {
// // //     title: `Finding Missing Sides`,
// // //     content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

// // // Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

// // // $$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$

// // // To find the adjacent side, use cosine:

// // // $$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$

// // // If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

// // // $$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$

// // // The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

// // // Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj5: {
// // //     title: `Finding Missing Angles`,
// // //     content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

// // // For example, in a right triangle with opposite side 5 and hypotenuse 13:

// // // $$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$

// // // Given adjacent side 7 and opposite side 10:

// // // $$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$

// // // Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

// // // Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

// // // The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj6: {
// // //     title: `The 45-45-90 Triangle`,
// // //     content: `An isosceles right triangle — two equal legs and a right angle — has acute angles of $45°$ each. Its side ratios are $1 : 1 : \\sqrt{2}$, meaning that if each leg has length $a$, the hypotenuse has length $a\\sqrt{2}$.

// // // This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

// // // Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

// // // The trigonometric values follow directly from the side ratios:

// // // $$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$

// // // The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle's symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

// // // The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj7: {
// // //     title: `The 30-60-90 Triangle`,
// // //     content: `The 30-60-90 triangle has side ratios $1 : \\sqrt{3} : 2$, where the shortest side is opposite the $30°$ angle, the medium side (of length $\\sqrt{3}$ relative to the shortest) is opposite the $60°$ angle, and the hypotenuse is twice the shortest side.

// // // This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

// // // The trigonometric values at $30°$:

// // // $$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$

// // // The trigonometric values at $60°$:

// // // $$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$

// // // Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

// // // Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj8: {
// // //     title: `Cofunction Relationships`,
// // //     content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

// // // Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

// // // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$

// // // $$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$

// // // $$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$

// // // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$

// // // Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

// // // These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:

// // // $$\\sin(\\theta) = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\tan(\\theta) = \\cot\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\sec(\\theta) = \\csc\\left(\\frac{\\pi}{2} - \\theta\\right)$$

// // // The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj9: {
// // //     title: `Angles of Elevation and Depression`,
// // //     content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

// // // An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

// // // An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

// // // A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

// // // The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

// // // $$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$

// // // Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer's own height adds to the triangle.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //   obj10: {
// // //     title: `Limitations and Extensions`,
// // //     content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

// // // This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

// // // For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

// // // Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
// // //     before: ``,
// // //     after: ``,
// // //     link: ``,
// // //   },
// // //     // NEW capstone section: obj11
// // //     obj11:{
// // //       title:`Exact Values at the Standard Acute Angles`,
// // //       content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
// // //       before:``,
// // //       after:``,
// // //       link:'',

// // //     },
// // //     obj12:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',

// // //     },
// // //     obj13:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
// // //       link:'',

// // //     },
// // //     obj14:{
// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',
// // //       link:'',

// // //     },


// // //     obj15:{

// // //       title:``,
// // //       content:``,
// // //       before:``,
// // //       after:``,
// // //       link:'',

// // //     }

// // //   }

// // const sectionsContent={

// //   obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## Triangle Sides
 
// // - [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
// // - [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
// // - [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
// // ## The Six Ratios
 
// // - [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
// // - [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
// // - [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
// // - [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
// // - [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
// // - [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
// // ## Supporting Concepts
 
// // - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
// // - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
// // - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

// // ## Formulas Used

// // - [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
// // - [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
// // - [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },

// //      obj1: {
// //     title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
// //     content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

// // - The **opposite** side is the leg directly across the triangle from $\\theta$.
// // - The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

// // If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

// // This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Defining Sine, Cosine, and Tangent`,
// //     content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

// // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$

// // The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

// // Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

// // Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

// // A fundamental observation: these ratios do not depend on the size of the triangle. If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal. A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.

// // The function names themselves are standardized abbreviations — sin, cos, tan and their companions are catalogued among the [trigonometry symbols](!/math-symbols/trigonometry) together with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
// //     content: `Each primary ratio has a reciprocal:

// // $$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$

// // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$

// // $$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$

// // These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.

// // In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

// // Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

// // The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },

// //   notation: {
// //     title: `Trigonometric Ratio Notation`,
// //     lead: `The subject's working marks are born on this page: three side labels that move with the angle, and six three-letter operator names. What they are **not** — products, cancellable factors — matters as much as what they are.`,
// //     inherited: `The angle letter $\\theta$, the degree mark and radians are covered with [degrees and radians](!/trigonometry/degrees-radians); the inverse marks ($\\sin^{-1}$, arcsin) belong to [inverse functions](!/trigonometry/inverse-functions#6).`,
// //     entries: [
// //       {
// //         id: 'side-labels',
// //         tex: `$\\text{opp}$ · $\\text{adj}$ · $\\text{hyp}$`,
// //         read: `opposite, adjacent, hypotenuse`,
// //         means: `Labels, not names: opp and adj are assigned **relative to the chosen angle** and swap the moment you switch to the other acute angle — **Naming the Sides** above. Only hyp is absolute, fixed by the right angle.`,
// //         cases: `Definitions abbreviate freely — $\\frac{\\text{opp}}{\\text{hyp}}$ in the ratio formulas; once general triangle-solving starts, single letters take over under the [triangle-labeling convention](!/trigonometry/sines-cosines-law) of side $a$ facing angle $A$.`,
// //         confusedWith: `Fixed properties of the drawing. Reading "adjacent" as one particular leg of the figure is the classic setup error — the labels must be reassigned every time the reference angle changes.`,
// //       },
// //       {
// //         id: 'sin-cos-tan',
// //         tex: `$\\sin$ · $\\cos$ · $\\tan$`,
// //         read: `sine, cosine, tangent`,
// //         means: `Three-letter operator names, not products: $\\sin\\theta$ applies a function to $\\theta$ the way $f(x)$ does in [function notation](!/functions/basics#5) — nothing here multiplies. Print sets them upright (@[\\sin]@ in LaTeX); italic $sin$ is a typesetting error.`,
// //         cases: `Parentheses are optional while the argument is a single symbol — $\\sin\\theta$ and $\\sin(\\theta)$ say the same thing; they return the moment the argument compounds: $\\sin(\\theta + \\phi)$, never $\\sin\\theta + \\phi$.`,
// //         alsoWritten: `$\\operatorname{sen}$ — Spanish, Portuguese and Italian texts, from **seno**; $\\operatorname{tg}$ for tangent in Russian and Eastern European convention.`,
// //         confusedWith: `A factor named sin. "Cancelling" $\\sin$ from $\\frac{\\sin\\alpha}{\\sin\\beta}$ to get $\\frac{\\alpha}{\\beta}$ is the subject's signature error — an operator without its argument is not a quantity, and $\\sin$ alone means nothing.`,
// //       },
// //       {
// //         id: 'csc-sec-cot',
// //         tex: `$\\csc$ · $\\sec$ · $\\cot$`,
// //         read: `cosecant, secant, cotangent`,
// //         means: `The reciprocal trio's abbreviations — **The Reciprocal Functions** above. The pairing is deliberately crosswise: $\\csc$ inverts $\\sin$ and $\\sec$ inverts $\\cos$ — the c-word goes with the s-word each time.`,
// //         cases: `Squares attach to the abbreviation itself — the $\\sec^2\\theta$ and $\\csc^2\\theta$ of the [identities](!/trigonometry/identities), shorthand for $(\\sec\\theta)^2$.`,
// //         alsoWritten: `$\\operatorname{cosec}$ — the British and Indian-curriculum spelling of cosecant; $\\operatorname{ctg}$ for cotangent in the same Eastern European texts that write $\\operatorname{tg}$.`,
// //         confusedWith: `The wrong partner. "Sec pairs with sine" reads naturally and is false — the reciprocal of $\\sin$ is $\\csc$, never $\\sec$; the crosswise rule catches everyone exactly once.`,
// //       },
// //     ],
// //     symbolsHref: `/math-symbols/trigonometry`,
// //     symbolsLabel: `All trigonometry symbols`,
// //     parentHref: `/trigonometry`,
// //     parentLabel: `Trigonometry`,
// //   },
// //   obj4: {
// //     title: `Finding Missing Sides`,
// //     content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

// // Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

// // $$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$

// // To find the adjacent side, use cosine:

// // $$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$

// // If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

// // $$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$

// // The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

// // Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Finding Missing Angles`,
// //     content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

// // For example, in a right triangle with opposite side 5 and hypotenuse 13:

// // $$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$

// // Given adjacent side 7 and opposite side 10:

// // $$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$

// // Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

// // Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

// // The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The 45-45-90 Triangle`,
// //     content: `An isosceles right triangle — two equal legs and a right angle — has acute angles of $45°$ each. Its side ratios are $1 : 1 : \\sqrt{2}$, meaning that if each leg has length $a$, the hypotenuse has length $a\\sqrt{2}$.

// // This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

// // Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

// // The trigonometric values follow directly from the side ratios:

// // $$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$

// // The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle&apos;s symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

// // The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The 30-60-90 Triangle`,
// //     content: `The 30-60-90 triangle has side ratios $1 : \\sqrt{3} : 2$, where the shortest side is opposite the $30°$ angle, the medium side (of length $\\sqrt{3}$ relative to the shortest) is opposite the $60°$ angle, and the hypotenuse is twice the shortest side.

// // This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

// // The trigonometric values at $30°$:

// // $$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$

// // The trigonometric values at $60°$:

// // $$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$

// // Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

// // Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Cofunction Relationships`,
// //     content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

// // Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

// // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$

// // $$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$

// // $$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$

// // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$

// // Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

// // These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:

// // @academic[formula_callout:Sine-Cosine Cofunction
// // $$\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$$
// // /trigonometry/formulas#sine-cosine_cofunction]@

// // @academic[formulas_link:Browse all trigonometry formulas
// // /trigonometry/formulas]@

// // @academic[formula_callout:Cosine-Sine Cofunction
// // $$\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$$
// // /trigonometry/formulas#cosine-sine_cofunction]@

// // @academic[formulas_link:Browse all trigonometry formulas
// // /trigonometry/formulas]@

// // @academic[formula_callout:Tangent-Cotangent Cofunction
// // $$\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$$
// // /trigonometry/formulas#tangent-cotangent_cofunction]@

// // @academic[formulas_link:Browse all trigonometry formulas
// // /trigonometry/formulas]@

// // Secant and cosecant follow the same pattern: $\\sec\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\csc\\theta$.

// // The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Angles of Elevation and Depression`,
// //     content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

// // An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

// // An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

// // A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

// // The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

// // $$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$

// // Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer&apos;s own height adds to the triangle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Limitations and Extensions`,
// //     content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

// // This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

// // For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

// // Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     // NEW capstone section: obj11
// //     obj11:{
// //       title:`Exact Values at the Standard Acute Angles`,
// //       content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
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



// //   const introContent = {
// //   id: "intro",
// //  title: `Where Trigonometry Begins: Ratios in a Right Triangle`,
// //   content: `The six trigonometric functions enter mathematics through a remarkably simple setup: a triangle with one right angle and two acute angles. Given any acute angle $\\theta$ in such a triangle, the three sides acquire names relative to that angle — opposite, adjacent, and hypotenuse — and the ratios between these sides define sine, cosine, tangent, and their reciprocals. What makes these ratios powerful is their invariance under scaling. Any two right triangles that share the same acute angle are similar, and similar triangles preserve all side ratios regardless of size. A 30-60-90 triangle with a hypotenuse of 2 and one with a hypotenuse of 200 yield identical values of $\\sin(30°)$, $\\cos(30°)$, and $\\tan(30°)$. This scale-independence transforms a geometric observation into a universal computational tool — one that has been used for millennia to calculate distances that cannot be measured directly.

// // Right triangle trigonometry is limited to acute angles: $\\theta$ must satisfy $0° < \\theta < 90°$. For angles outside this range — obtuse, negative, or beyond a full rotation — the definitions must be extended through the [unit circle](!/trigonometry/unit-circle). But the exact values produced here, particularly from the special triangles, remain the foundation of all trigonometric computation. They populate the [unit circle](!/trigonometry/unit-circle), appear in the [graphs](!/trigonometry/graphs), drive the evaluation of [trigonometric functions](!/trigonometry/functions) at standard angles, and recur in the solving of [equations](!/trigonometry/equations) throughout the subject.`,
// // };




// //    return {
// //       props:{
// //          sectionsContent,
// //          introContent,
// //          obj3Table,
// //          obj5Table,
// //          obj8Table,
// //          summaryTable,
// //          faqQuestions,
// //          schemas,
// //           seoData: {
// //         title: "Right Triangle Trigonometry | Learn Math Class",
// //         description: "Master right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, 45-45-90 and 30-60-90 special triangles, and real-world applications.",
// //         keywords: keyWords.join(", "),
// //         url: "/trigonometry/right-triangle",
// //          name: "Right Triangle Trigonometry"
// //       },

// //        }
// //     }
// //    }

// // export default function RightTrianglePage({
// //   seoData,
// //   sectionsContent,
// //   introContent,
// //   obj3Table,
// //   obj5Table,
// //   obj8Table,
// //   summaryTable,
// //   faqQuestions,
// //   schemas,
// // }) {

// //   const tableWrapStyle = { margin: '20px auto', width: '100%' }

// //   const genericSections=[
// //      {
// //         id:'0',
// //         title:sectionsContent.obj0.title,
// //         link:sectionsContent.obj0.link,
// //         content:[
// //           sectionsContent.obj0.content,
// //           sectionsContent.obj0.after,
// //         ]
// //     },
// //     {
// //         id:'1',
// //         title:sectionsContent.obj1.title,
// //         link:sectionsContent.obj1.link,
// //         content:[
// //           sectionsContent.obj1.content,
// //         ]
// //     },
// //     {
// //         id:'2',
// //         title:sectionsContent.obj2.title,
// //         link:sectionsContent.obj2.link,
// //         content:[
// //           sectionsContent.obj2.content,
// //         ]
// //     },
// //     {
// //         id:'3',
// //         title:sectionsContent.obj3.title,
// //         link:sectionsContent.obj3.link,
// //         content:[
// //           sectionsContent.obj3.content,
// //           <div key={'obj3-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
// //         ]
// //     },
// //     {
// //         id:'notation',
// //         title:sectionsContent.notation.title,
// //         link:``,
// //         content:[
// //           <NotationSection
// //             key={'notation'}
// //             title={sectionsContent.notation.title}
// //             lead={sectionsContent.notation.lead}
// //             inherited={sectionsContent.notation.inherited}
// //             entries={sectionsContent.notation.entries}
// //             symbolsHref={sectionsContent.notation.symbolsHref}
// //             symbolsLabel={sectionsContent.notation.symbolsLabel}
// //             parentHref={sectionsContent.notation.parentHref}
// //             parentLabel={sectionsContent.notation.parentLabel}
// //             theme={'navy'}
// //           />,
// //         ]
// //     },
// //     {
// //         id:'4',
// //         title:sectionsContent.obj4.title,
// //         link:sectionsContent.obj4.link,
// //         content:[
// //           sectionsContent.obj4.content,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //           <div key={'obj5-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
// //         ]
// //     },
// //     {
// //         id:'6',
// //         title:sectionsContent.obj6.title,
// //         link:sectionsContent.obj6.link,
// //         content:[
// //           sectionsContent.obj6.content,
// //         ]
// //     },
// //     {
// //         id:'7',
// //         title:sectionsContent.obj7.title,
// //         link:sectionsContent.obj7.link,
// //         content:[
// //           sectionsContent.obj7.content,
// //         ]
// //     },
// //     {
// //         id:'8',
// //         title:sectionsContent.obj8.title,
// //         link:sectionsContent.obj8.link,
// //         content:[
// //           sectionsContent.obj8.content,
// //           <div key={'obj8-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: obj8Table }} />,
// //         ]
// //     },
// //     {
// //         id:'9',
// //         title:sectionsContent.obj9.title,
// //         link:sectionsContent.obj9.link,
// //         content:[
// //           sectionsContent.obj9.content,
// //         ]
// //     },
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //         ]
// //     },
// //     // NEW capstone section: obj11
// //     {
// //         id:'11',
// //         title:sectionsContent.obj11.title,
// //         link:sectionsContent.obj11.link,
// //         content:[
// //           sectionsContent.obj11.content,
// //           <div key={'summary-table'} style={tableWrapStyle}
// //                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
// //         ]
// //     },
// //     // {
// //     //     id:'12',
// //     //     title:sectionsContent.obj12.title,
// //     //     link:sectionsContent.obj12.link,
// //     //     content:[
// //     //       sectionsContent.obj12.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'13',
// //     //     title:sectionsContent.obj13.title,
// //     //     link:sectionsContent.obj13.link,
// //     //     content:[
// //     //       sectionsContent.obj13.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'14',
// //     //     title:sectionsContent.obj14.title,
// //     //     link:sectionsContent.obj14.link,
// //     //     content:[
// //     //       sectionsContent.obj14.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'15',
// //     //     title:sectionsContent.obj15.title,
// //     //     link:sectionsContent.obj15.link,
// //     //     content:[
// //     //       sectionsContent.obj15.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },

// // ]

// //   return (
// //    <>
// //    <Head>
// //   <title>{seoData.title}</title>
// //   <meta name="description" content={seoData.description} />
// //   <meta name="keywords" content={seoData.keywords} />
// //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

// //   <meta property="og:title" content={seoData.title} />
// //   <meta property="og:description" content={seoData.description} />
// //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// //   <meta property="og:type" content="article" />
// //   <meta property="og:site_name" content="Learn Math Class" />

// //   <meta name="twitter:card" content="summary" />
// //   <meta name="twitter:title" content={seoData.title} />
// //   <meta name="twitter:description" content={seoData.description} />

// //   <meta name="robots" content="index, follow" />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.learningResource)
// //     }}
// //   />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.breadcrumb)
// //     }}
// //   />

// //   <script
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{
// //       __html: JSON.stringify(schemas.faq)
// //     }}
// //   />
// // </Head>
// //    {/* <GenericNavbar/> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //    <br/>
// //     <OperaSidebar
// //            side='right'
// //            // topOffset='65px'
// //            sidebarWidth='45px'
// //            panelWidth='200px'
// //            iconColor='white'
// //            panelBackgroundColor='#f2f2f2'
// //          />
// //    <Breadcrumb/>
// //    <br/>
// //    <br/>
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Right Triangle</h1>
// //    <br/>
// //    <br/>
// //    <SectionTableOfContents sections={genericSections}
// //     showSecondaryNav={true}
// //          secondaryNavMode="siblings"  // or "children"
// //          secondaryNavTitle="More in this Section"

// //    />
// //    <br/>
// //    <br/>
// //    <br/>
// //     <IntroSection
// //           id={introContent.id}
// //           title={introContent.title}
// //           content={introContent.content}
// //            backgroundColor='#f9fafb'
// //           //  "#f2f2f2"
// //           textColor="#06357a"
// //         />
// //    <br/>
// //      <KeyTermsCard
// //      id="0"
// //      title={sectionsContent.obj0.title}
// //      content={sectionsContent.obj0.content}
// //      after={sectionsContent.obj0.after}
// //      variant="light"
// //    />
// //    <br/>
// //    <Sections sections={genericSections.slice(1)}/>
// //    <br/>
// //    <br/>
// //    <br/>
// //    {/* <ScrollUpButton/> */}
// //    </>
// //   )
// // }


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
// import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords=[
//     'right triangle trigonometry',
//     'SOH CAH TOA',
//     'sine cosine tangent ratios',
//     'finding missing sides',
//     'finding missing angles',
//     'special right triangles',
//     '45-45-90 triangle',
//     '30-60-90 triangle',
//     'opposite adjacent hypotenuse',
//     'inverse trigonometric functions',
//     'right triangle applications',
//     'angle of elevation',
//     'angle of depression',
//     'trigonometric ratios definition'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj3 — aggregation: all six ratios consolidated
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Function</th>
//       <th style="${tableHeaders.aggregation}">Ratio of sides</th>
//       <th style="${tableHeaders.aggregation}">Mnemonic / reciprocal of</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SOH</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent / hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CAH</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / adjacent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">TOA</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / opposite</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of sin</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / adjacent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of cos</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">adjacent / opposite</td>
//       <td style="padding: 12px 15px; color: #34495e;">reciprocal of tan</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: solver matrix for finding missing sides and angles
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Given</th>
//       <th style="${tableHeaders.aggregation}">Find</th>
//       <th style="${tableHeaders.aggregation}">Formula</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = hypotenuse · sin θ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent = hypotenuse · cos θ</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + adjacent side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = adjacent · tan θ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">opposite + hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arcsin(opposite / hypotenuse)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">adjacent + hypotenuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arccos(adjacent / hypotenuse)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">opposite + adjacent</td>
//       <td style="padding: 12px 15px; color: #34495e;">angle θ</td>
//       <td style="padding: 12px 15px; color: #34495e;">θ = arctan(opposite / adjacent)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — comparison: the three cofunction pairs
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Function</th>
//       <th style="${tableHeaders.comparison}">Cofunction</th>
//       <th style="${tableHeaders.comparison}">Identity</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cosine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ = cos(90° − θ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tangent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cotangent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = cot(90° − θ)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">secant</td>
//       <td style="padding: 12px 15px; color: #34495e;">cosecant</td>
//       <td style="padding: 12px 15px; color: #34495e;">sec θ = csc(90° − θ)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: exact values at standard angles
//   // The canonical exact-values reference card.
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Function</th>
//       <th style="${tableHeaders.summary} text-align: center;">0°</th>
//       <th style="${tableHeaders.summary} text-align: center;">30°</th>
//       <th style="${tableHeaders.summary} text-align: center;">45°</th>
//       <th style="${tableHeaders.summary} text-align: center;">60°</th>
//       <th style="${tableHeaders.summary} text-align: center;">90°</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">undefined</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3/3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // Five questions. Those restating a section heading ("Finding Missing Sides",
//   // "Angles of Elevation and Depression") were cut; the rest target the
//   // confusions the page creates but never states as questions.
//   const faqQuestions = {
//     obj1: {
//       question: "What is SOH CAH TOA?",
//       answer: "A mnemonic for the three basic ratios. SOH gives sine as opposite over hypotenuse, CAH gives cosine as adjacent over hypotenuse, and TOA gives tangent as opposite over adjacent. Each ratio ties one acute angle of a right triangle to two of its sides, which is what makes missing sides and angles recoverable from partial information.",
//       sectionId: "sin-cos-tan"
//     },
//     obj2: {
//       question: "Which side is the opposite and which is the adjacent?",
//       answer: "Both labels depend on the angle you are working from, not on the triangle. The hypotenuse is fixed, always facing the right angle. Of the remaining two sides, the opposite is the one across from your chosen angle and the adjacent is the one touching it. Switch to the other acute angle and the two swap places.",
//       sectionId: "side-labels"
//     },
//     obj3: {
//       question: "What are the special right triangles?",
//       answer: "The 45-45-90 triangle has sides in the ratio 1 : 1 : √2, and the 30-60-90 triangle has sides in the ratio 1 : √3 : 2. Because the ratios are exact, they give exact trigonometric values at those angles without a calculator, and they are where the standard values on the [unit circle](!/trigonometry/unit-circle) come from.",
//       sectionId: "6"
//     },
//     obj4: {
//       question: "Why does SOH CAH TOA only work for right triangles?",
//       answer: "The three ratios are defined against the hypotenuse and the right angle, so a triangle without a right angle has neither. Removing the right angle removes the definitions themselves. Triangles of any shape need the [law of sines and law of cosines](!/trigonometry/sines-cosines-law) instead, which reduce to the familiar ratios when one angle happens to be 90 degrees.",
//       sectionId: "10"
//     },
//     obj5: {
//       question: "Why do sine and cosine of complementary angles swap?",
//       answer: "Because the two acute angles share the same sides under opposite labels. What is opposite one angle is adjacent to the other, so the ratio defining sine for the first defines cosine for the second. That gives sin of an angle equal to cos of its complement, which is where the name cofunction comes from. Explore it in the [angle explorer](!/trigonometry/visual-tools/angle-explorer).",
//       sectionId: "8"
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Right Triangle Trigonometry",
//       "description": "Learn right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, special triangles 45-45-90 and 30-60-90, and real-world applications.",
//       "url": "https://www.learnmathclass.com/trigonometry/right-triangle",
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
//         "name": "Right Triangle Trigonometry"
//       },
//       "teaches": [
//         "The three primary trigonometric ratios: sine, cosine, tangent",
//         "Labeling sides as opposite, adjacent, and hypotenuse",
//         "Finding missing sides using trigonometric ratios",
//         "Finding missing angles using inverse trigonometric functions",
//         "The 45-45-90 special right triangle and its ratios",
//         "The 30-60-90 special right triangle and its ratios",
//         "Angles of elevation and depression in applications",
//         "Connecting right triangle ratios to the unit circle",
//         "Exact values of all six trigonometric functions at the standard acute angles 0°, 30°, 45°, 60°, and 90°"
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
//           "name": "Right Triangle Trigonometry",
//           "item": "https://www.learnmathclass.com/trigonometry/right-triangle"
//         }
//       ]
//     },

//   }

// //     const sectionsContent={

// //   obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## Triangle Sides
 
// // - [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
// // - [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
// // - [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
// // ## The Six Ratios
 
// // - [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
// // - [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
// // - [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
// // - [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
// // - [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
// // - [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
// // ## Supporting Concepts
 
// // - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
// // - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
// // - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

// // ## Formulas Used

// // - [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
// // - [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
// // - [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },

// //      obj1: {
// //     title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
// //     content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

// // - The **opposite** side is the leg directly across the triangle from $\\theta$.
// // - The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

// // If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

// // This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Defining Sine, Cosine, and Tangent`,
// //     content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

// // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$

// // The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

// // Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

// // Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

// // A fundamental observation: these ratios do not depend on the size of the triangle. If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal. A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
// //     content: `Each primary ratio has a reciprocal:

// // $$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$

// // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$

// // $$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$

// // These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.

// // In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

// // Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

// // The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Finding Missing Sides`,
// //     content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

// // Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

// // $$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$

// // To find the adjacent side, use cosine:

// // $$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$

// // If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

// // $$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$

// // The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

// // Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Finding Missing Angles`,
// //     content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

// // For example, in a right triangle with opposite side 5 and hypotenuse 13:

// // $$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$

// // Given adjacent side 7 and opposite side 10:

// // $$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$

// // Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

// // Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

// // The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `The 45-45-90 Triangle`,
// //     content: `An isosceles right triangle — two equal legs and a right angle — has acute angles of $45°$ each. Its side ratios are $1 : 1 : \\sqrt{2}$, meaning that if each leg has length $a$, the hypotenuse has length $a\\sqrt{2}$.

// // This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

// // Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

// // The trigonometric values follow directly from the side ratios:

// // $$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$

// // The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle's symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

// // The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The 30-60-90 Triangle`,
// //     content: `The 30-60-90 triangle has side ratios $1 : \\sqrt{3} : 2$, where the shortest side is opposite the $30°$ angle, the medium side (of length $\\sqrt{3}$ relative to the shortest) is opposite the $60°$ angle, and the hypotenuse is twice the shortest side.

// // This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

// // The trigonometric values at $30°$:

// // $$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$

// // The trigonometric values at $60°$:

// // $$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$

// // Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

// // Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Cofunction Relationships`,
// //     content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

// // Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

// // $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$

// // $$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$

// // $$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$

// // $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$

// // Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

// // These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:

// // $$\\sin(\\theta) = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\tan(\\theta) = \\cot\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\sec(\\theta) = \\csc\\left(\\frac{\\pi}{2} - \\theta\\right)$$

// // The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Angles of Elevation and Depression`,
// //     content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

// // An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

// // An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

// // A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

// // The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

// // $$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$

// // Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer's own height adds to the triangle.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Limitations and Extensions`,
// //     content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

// // This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

// // For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

// // Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     // NEW capstone section: obj11
// //     obj11:{
// //       title:`Exact Values at the Standard Acute Angles`,
// //       content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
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
// ## Triangle Sides
 
// - [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
// - [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
// - [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
// ## The Six Ratios
 
// - [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
// - [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
// - [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
// - [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
// - [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
// - [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
// ## Supporting Concepts
 
// - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
// - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

// ## Formulas Used

// - [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
// - [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
// - [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//      obj1: {
//     title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
//     content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

// - The **opposite** side is the leg directly across the triangle from $\\theta$.
// - The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

// If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

// This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Defining Sine, Cosine, and Tangent`,
//     content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

// $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$

// The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

// Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

// Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

// A fundamental observation: these ratios do not depend on the size of the triangle. If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal. A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.

// The function names themselves are standardized abbreviations — sin, cos, tan and their companions are catalogued among the [trigonometry symbols](!/math-symbols/trigonometry) together with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
//     content: `Each primary ratio has a reciprocal:

// $$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$

// $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$

// $$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$

// These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.

// In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

// Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

// The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Trigonometric Ratio Notation`,
//     lead: `The subject's working marks are born on this page: three side labels that move with the angle, and six three-letter operator names. What they are **not** — products, cancellable factors — matters as much as what they are.`,
//     inherited: `The angle letter $\\theta$, the degree mark and radians are covered with [degrees and radians](!/trigonometry/degrees-radians); the inverse marks ($\\sin^{-1}$, arcsin) belong to [inverse functions](!/trigonometry/inverse-functions#6).`,
//     entries: [
//       {
//         id: 'side-labels',
//         tex: `$\\text{opp}$ · $\\text{adj}$ · $\\text{hyp}$`,
//         read: `opposite, adjacent, hypotenuse`,
//         means: `Labels, not names: opp and adj are assigned **relative to the chosen angle** and swap the moment you switch to the other acute angle — **Naming the Sides** above. Only hyp is absolute, fixed by the right angle.`,
//         cases: `Definitions abbreviate freely — $\\frac{\\text{opp}}{\\text{hyp}}$ in the ratio formulas; once general triangle-solving starts, single letters take over under the [triangle-labeling convention](!/trigonometry/sines-cosines-law) of side $a$ facing angle $A$.`,
//         confusedWith: `Fixed properties of the drawing. Reading "adjacent" as one particular leg of the figure is the classic setup error — the labels must be reassigned every time the reference angle changes.`,
//       },
//       {
//         id: 'sin-cos-tan',
//         tex: `$\\sin$ · $\\cos$ · $\\tan$`,
//         read: `sine, cosine, tangent`,
//         means: `Three-letter operator names, not products: $\\sin\\theta$ applies a function to $\\theta$ the way $f(x)$ does in [function notation](!/functions/basics#5) — nothing here multiplies. Print sets them upright (@[\\sin]@ in LaTeX); italic $sin$ is a typesetting error.`,
//         cases: `Parentheses are optional while the argument is a single symbol — $\\sin\\theta$ and $\\sin(\\theta)$ say the same thing; they return the moment the argument compounds: $\\sin(\\theta + \\phi)$, never $\\sin\\theta + \\phi$.`,
//         alsoWritten: `$\\operatorname{sen}$ — Spanish, Portuguese and Italian texts, from **seno**; $\\operatorname{tg}$ for tangent in Russian and Eastern European convention.`,
//         confusedWith: `A factor named sin. "Cancelling" $\\sin$ from $\\frac{\\sin\\alpha}{\\sin\\beta}$ to get $\\frac{\\alpha}{\\beta}$ is the subject's signature error — an operator without its argument is not a quantity, and $\\sin$ alone means nothing.`,
//       },
//       {
//         id: 'csc-sec-cot',
//         tex: `$\\csc$ · $\\sec$ · $\\cot$`,
//         read: `cosecant, secant, cotangent`,
//         means: `The reciprocal trio's abbreviations — **The Reciprocal Functions** above. The pairing is deliberately crosswise: $\\csc$ inverts $\\sin$ and $\\sec$ inverts $\\cos$ — the c-word goes with the s-word each time.`,
//         cases: `Squares attach to the abbreviation itself — the $\\sec^2\\theta$ and $\\csc^2\\theta$ of the [identities](!/trigonometry/identities), shorthand for $(\\sec\\theta)^2$.`,
//         alsoWritten: `$\\operatorname{cosec}$ — the British and Indian-curriculum spelling of cosecant; $\\operatorname{ctg}$ for cotangent in the same Eastern European texts that write $\\operatorname{tg}$.`,
//         confusedWith: `The wrong partner. "Sec pairs with sine" reads naturally and is false — the reciprocal of $\\sin$ is $\\csc$, never $\\sec$; the crosswise rule catches everyone exactly once.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//   obj4: {
//     title: `Finding Missing Sides`,
//     content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

// Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

// $$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$

// To find the adjacent side, use cosine:

// $$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$

// If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

// $$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$

// The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

// Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Finding Missing Angles`,
//     content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

// For example, in a right triangle with opposite side 5 and hypotenuse 13:

// $$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$

// Given adjacent side 7 and opposite side 10:

// $$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$

// Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

// Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

// The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The 45-45-90 Triangle`,
//     content: `An isosceles right triangle — two equal legs and a right angle — has acute angles of $45°$ each. Its side ratios are $1 : 1 : \\sqrt{2}$, meaning that if each leg has length $a$, the hypotenuse has length $a\\sqrt{2}$.

// This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

// Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

// The trigonometric values follow directly from the side ratios:

// $$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$

// The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle&apos;s symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

// The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The 30-60-90 Triangle`,
//     content: `The 30-60-90 triangle has side ratios $1 : \\sqrt{3} : 2$, where the shortest side is opposite the $30°$ angle, the medium side (of length $\\sqrt{3}$ relative to the shortest) is opposite the $60°$ angle, and the hypotenuse is twice the shortest side.

// This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

// The trigonometric values at $30°$:

// $$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$

// The trigonometric values at $60°$:

// $$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$

// Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

// Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Cofunction Relationships`,
//     content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

// Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

// $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$

// $$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$

// $$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$

// $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$

// Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

// These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:

// @academic[formula_callout:Sine-Cosine Cofunction
// $$\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$$
// /trigonometry/formulas#sine-cosine_cofunction]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Cosine-Sine Cofunction
// $$\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$$
// /trigonometry/formulas#cosine-sine_cofunction]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Tangent-Cotangent Cofunction
// $$\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$$
// /trigonometry/formulas#tangent-cotangent_cofunction]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Secant and cosecant follow the same pattern: $\\sec\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\csc\\theta$.

// The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Angles of Elevation and Depression`,
//     content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

// An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

// An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

// A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

// The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

// $$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$

// Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer&apos;s own height adds to the triangle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Limitations and Extensions`,
//     content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

// This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

// For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

// Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone section: obj11
//     obj11:{
//       title:`Exact Values at the Standard Acute Angles`,
//       content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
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

//     },
//     faq:{
//       title:`Right Triangle Trigonometry FAQ`,
//     }

//   }



//   const introContent = {
//   id: "intro",
//  title: `Where Trigonometry Begins: Ratios in a Right Triangle`,
//   content: `The six trigonometric functions enter mathematics through a remarkably simple setup: a triangle with one right angle and two acute angles. Given any acute angle $\\theta$ in such a triangle, the three sides acquire names relative to that angle — opposite, adjacent, and hypotenuse — and the ratios between these sides define sine, cosine, tangent, and their reciprocals. What makes these ratios powerful is their invariance under scaling. Any two right triangles that share the same acute angle are similar, and similar triangles preserve all side ratios regardless of size. A 30-60-90 triangle with a hypotenuse of 2 and one with a hypotenuse of 200 yield identical values of $\\sin(30°)$, $\\cos(30°)$, and $\\tan(30°)$. This scale-independence transforms a geometric observation into a universal computational tool — one that has been used for millennia to calculate distances that cannot be measured directly.

// Right triangle trigonometry is limited to acute angles: $\\theta$ must satisfy $0° < \\theta < 90°$. For angles outside this range — obtuse, negative, or beyond a full rotation — the definitions must be extended through the [unit circle](!/trigonometry/unit-circle). But the exact values produced here, particularly from the special triangles, remain the foundation of all trigonometric computation. They populate the [unit circle](!/trigonometry/unit-circle), appear in the [graphs](!/trigonometry/graphs), drive the evaluation of [trigonometric functions](!/trigonometry/functions) at standard angles, and recur in the solving of [equations](!/trigonometry/equations) throughout the subject.`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj3Table,
//          obj5Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Right Triangle Trigonometry | Learn Math Class",
//         description: "Master right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, 45-45-90 and 30-60-90 special triangles, and real-world applications.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/right-triangle",
//          name: "Right Triangle Trigonometry"
//       },

//        }
//     }
//    }

// export default function RightTrianglePage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj3Table,
//   obj5Table,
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
//           <div key={'obj3-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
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
//     // NEW capstone section: obj11
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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

//     // faq: rendered component — must be built here, not in getStaticProps
//     {
//         id:'faq',
//         title:sectionsContent.faq.title,
//         link:``,
//         content:[
//           <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
//             <FAQSection
//               faqQuestions={faqQuestions}
//               theme={'leftBorder'}
//               width={'100%'}
//               openFirst={false}
//             />
//           </div>,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Right Triangle</h1>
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
import triangleDiagrams from '@/app/components/trigonometry/triangle/triangleDiagrams'
import renderTriangleLabel from '@/app/utils/illustrations/trigonometry/triangles/triangleLabel'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Trigonometry in the right triangle. The page names the sides, defines sine, cosine and tangent (SOH CAH TOA) and the reciprocal ratios, shows how to find missing sides and angles, covers the 45-45-90 and 30-60-90 special triangles and cofunctions, and applies it to angles of elevation and depression.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="12,62 66,62 66,18" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.4" stroke-linejoin="round"/><rect x="60" y="56" width="6" height="6" rx="0" fill="none" stroke="#185FA5" stroke-width="1"/><path d="M24 62 A12 12 0 0 0 22.2 54.7" fill="none" stroke="#854F0B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="28" y="58" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">&#952;</text><text x="37" y="36" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">hyp</text><text x="68" y="42" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="start" font-style="italic">opp</text><text x="39" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">adj</text><text x="40" y="78" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">SOH CAH TOA</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("The Reciprocal Functions: Cosecant, Secant, Cotangent"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Ratio of sides","type":"text"},{"id":"c2","name":"Mnemonic / reciprocal of","type":"text"}],"items":[{"id":"r1","name":"sin θ","values":{"c1":"opposite / hypotenuse","c2":"SOH"}},{"id":"r2","name":"cos θ","values":{"c1":"adjacent / hypotenuse","c2":"CAH"}},{"id":"r3","name":"tan θ","values":{"c1":"opposite / adjacent","c2":"TOA"}},{"id":"r4","name":"csc θ","values":{"c1":"hypotenuse / opposite","c2":"reciprocal of sin"}},{"id":"r5","name":"sec θ","values":{"c1":"hypotenuse / adjacent","c2":"reciprocal of cos"}},{"id":"r6","name":"cot θ","values":{"c1":"adjacent / opposite","c2":"reciprocal of tan"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Exact Values at the Standard Acute Angles"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"0°","type":"text"},{"id":"c2","name":"30°","type":"text"},{"id":"c3","name":"45°","type":"text"},{"id":"c4","name":"60°","type":"text"},{"id":"c5","name":"90°","type":"text"}],"items":[{"id":"r1","name":"sin θ","values":{"c1":"0","c2":"1/2","c3":"√2/2","c4":"√3/2","c5":"1"}},{"id":"r2","name":"cos θ","values":{"c1":"1","c2":"√3/2","c3":"√2/2","c4":"1/2","c5":"0"}},{"id":"r3","name":"tan θ","values":{"c1":"0","c2":"√3/3","c3":"1","c4":"√3","c5":"undefined"}},{"id":"r4","name":"csc θ","values":{"c1":"undefined","c2":"2","c3":"√2","c4":"2√3/3","c5":"1"}},{"id":"r5","name":"sec θ","values":{"c1":"1","c2":"2√3/3","c3":"√2","c4":"2","c5":"undefined"}},{"id":"r6","name":"cot θ","values":{"c1":"undefined","c2":"√3","c3":"1","c4":"√3/3","c5":"0"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Cofunction Relationships"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Cofunction","type":"text"},{"id":"c2","name":"Identity","type":"text"}],"items":[{"id":"r1","name":"sine","values":{"c1":"cosine","c2":"sin θ = cos(90° − θ)"}},{"id":"r2","name":"tangent","values":{"c1":"cotangent","c2":"tan θ = cot(90° − θ)"}},{"id":"r3","name":"secant","values":{"c1":"cosecant","c2":"sec θ = csc(90° − θ)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Finding Missing Angles"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Given","features":[{"id":"c1","name":"Find","type":"text"},{"id":"c2","name":"Formula","type":"text"}],"items":[{"id":"r1","name":"angle θ + hypotenuse","values":{"c1":"opposite side","c2":"opposite = hypotenuse · sin θ"}},{"id":"r2","name":"angle θ + hypotenuse","values":{"c1":"adjacent side","c2":"adjacent = hypotenuse · cos θ"}},{"id":"r3","name":"angle θ + adjacent side","values":{"c1":"opposite side","c2":"opposite = adjacent · tan θ"}},{"id":"r4","name":"opposite + hypotenuse","values":{"c1":"angle θ","c2":"θ = arcsin(opposite / hypotenuse)"}},{"id":"r5","name":"adjacent + hypotenuse","values":{"c1":"angle θ","c2":"θ = arccos(adjacent / hypotenuse)"}},{"id":"r6","name":"opposite + adjacent","values":{"c1":"angle θ","c2":"θ = arctan(opposite / adjacent)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a right triangle", href: "/trigonometry/methods/solve-right-triangle", desc: "Find every missing side and angle from two pieces of information with SOH-CAH-TOA.", level: "composite", here: "#4" },
      { skill: "Solve height and distance problems", href: "/trigonometry/methods/heights-distances-problems", desc: "Angles of elevation and depression: draw the right triangle, pick the ratio, solve.", level: "applied", here: "#9" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Choose the right method to solve a triangle", href: "/trigonometry/methods/which-triangle-law", desc: "A decision tree from what you know about the triangle to the method that solves it.", level: "strategy" },
      { skill: "Use the law of sines", href: "/trigonometry/methods/law-of-sines", desc: "Two angles and a side (AAS, ASA): each side over the sine of its opposite angle is the same.", level: "composite" },
      { skill: "Use the law of cosines", href: "/trigonometry/methods/law-of-cosines", desc: "Two sides and the included angle (SAS), or three sides (SSS).", level: "composite" },
      { skill: "Solve bearing problems", href: "/trigonometry/methods/bearings-problems", desc: "Navigation: turn bearings into angles of a triangle, then use the triangle laws.", level: "applied" },
    ] },
    { title: "Identity methods", items: [
      { skill: "Find exact values with the sum and difference formulas", href: "/trigonometry/identities/methods/exact-values-sum-difference", desc: "Split angles like $75^\\circ$ or $\\frac{7\\pi}{12}$ into two standard angles and expand.", level: "composite" },
    ] },
  ],
  hub: { href: "/trigonometry/methods", label: "All trigonometry methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/trigonometry/right-triangle')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/trigonometry/right-triangle')

  const keyWords=[
    'right triangle trigonometry',
    'SOH CAH TOA',
    'sine cosine tangent ratios',
    'finding missing sides',
    'finding missing angles',
    'special right triangles',
    '45-45-90 triangle',
    '30-60-90 triangle',
    'opposite adjacent hypotenuse',
    'inverse trigonometric functions',
    'right triangle applications',
    'angle of elevation',
    'angle of depression',
    'trigonometric ratios definition'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — aggregation: all six ratios consolidated
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function</th>
      <th style="${tableHeaders.aggregation}">Ratio of sides</th>
      <th style="${tableHeaders.aggregation}">Mnemonic / reciprocal of</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SOH</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent / hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CAH</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite / adjacent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">TOA</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / opposite</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of sin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hypotenuse / adjacent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of cos</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
      <td style="padding: 12px 15px; color: #34495e;">adjacent / opposite</td>
      <td style="padding: 12px 15px; color: #34495e;">reciprocal of tan</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: solver matrix for finding missing sides and angles
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Given</th>
      <th style="${tableHeaders.aggregation}">Find</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = hypotenuse · sin θ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adjacent = hypotenuse · cos θ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">angle θ + adjacent side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite = adjacent · tan θ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">opposite + hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arcsin(opposite / hypotenuse)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">adjacent + hypotenuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arccos(adjacent / hypotenuse)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">opposite + adjacent</td>
      <td style="padding: 12px 15px; color: #34495e;">angle θ</td>
      <td style="padding: 12px 15px; color: #34495e;">θ = arctan(opposite / adjacent)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — comparison: the three cofunction pairs
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Function</th>
      <th style="${tableHeaders.comparison}">Cofunction</th>
      <th style="${tableHeaders.comparison}">Identity</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cosine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin θ = cos(90° − θ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tangent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cotangent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = cot(90° − θ)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">secant</td>
      <td style="padding: 12px 15px; color: #34495e;">cosecant</td>
      <td style="padding: 12px 15px; color: #34495e;">sec θ = csc(90° − θ)</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: exact values at standard angles
  // The canonical exact-values reference card.
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Function</th>
      <th style="${tableHeaders.summary} text-align: center;">0°</th>
      <th style="${tableHeaders.summary} text-align: center;">30°</th>
      <th style="${tableHeaders.summary} text-align: center;">45°</th>
      <th style="${tableHeaders.summary} text-align: center;">60°</th>
      <th style="${tableHeaders.summary} text-align: center;">90°</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">tan θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">csc θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sec θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2√3/3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">√2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">undefined</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">cot θ</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">undefined</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">√3/3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
    </tr>
  </tbody>
</table>
`

  // Five questions. Those restating a section heading ("Finding Missing Sides",
  // "Angles of Elevation and Depression") were cut; the rest target the
  // confusions the page creates but never states as questions.
  // FAQ pass 2026-10-31: kept the five questions (the earlier pass had
  // already sorted out the heading ones). Added scale independence (theorem
  // box under Defining Sine, Cosine, and Tangent), the Egyptian seked (fact
  // box), elevation equals depression (one paragraph under Angles of
  // Elevation and Depression) and cancelling sin (notation box).
  const faqQuestions = {
    obj1: {
      question: "What is SOH CAH TOA?",
      answer: "A mnemonic for the three basic ratios. SOH gives sine as opposite over hypotenuse, CAH gives cosine as adjacent over hypotenuse, and TOA gives tangent as opposite over adjacent. Each ratio ties one acute angle of a right triangle to two of its sides, which is what makes missing sides and angles recoverable from partial information.",
      sectionId: "sin-cos-tan"
    },
    obj2: {
      question: "Which side is the opposite and which is the adjacent?",
      answer: "Both labels depend on the angle you are working from, not on the triangle. The hypotenuse is fixed, always facing the right angle. Of the remaining two sides, the opposite is the one across from your chosen angle and the adjacent is the one touching it. Switch to the other acute angle and the two swap places.",
      sectionId: "side-labels"
    },
    obj3: {
      question: "What are the special right triangles?",
      answer: "The 45-45-90 triangle has sides in the ratio 1 : 1 : √2, and the 30-60-90 triangle has sides in the ratio 1 : √3 : 2. Because the ratios are exact, they give exact trigonometric values at those angles without a calculator, and they are where the standard values on the [unit circle](!/trigonometry/unit-circle) come from.",
      sectionId: "6"
    },
    obj4: {
      question: "Why does SOH CAH TOA only work for right triangles?",
      answer: "The three ratios are defined against the hypotenuse and the right angle, so a triangle without a right angle has neither. Removing the right angle removes the definitions themselves. Triangles of any shape need the [law of sines and law of cosines](!/trigonometry/sines-cosines-law) instead, which reduce to the familiar ratios when one angle happens to be 90 degrees.",
      sectionId: "10"
    },
    obj5: {
      question: "Why do sine and cosine of complementary angles swap?",
      answer: "Because the two acute angles share the same sides under opposite labels. What is opposite one angle is adjacent to the other, so the ratio defining sine for the first defines cosine for the second. That gives sin of an angle equal to cos of its complement, which is where the name cofunction comes from. Explore it in the [angle explorer](!/trigonometry/visual-tools/angle-explorer).",
      sectionId: "8"
    },
    obj6: {
      question: "Why don't the trigonometric ratios depend on the size of the triangle?",
      answer: "Because two right triangles with the same acute angle are similar: every side of one is the same multiple of the matching side of the other, and that common factor cancels in any ratio of two sides. A 3-4-5 triangle and a 30-40-50 triangle both give $\\sin\\theta = \\frac{3}{5}$ for the angle opposite the shortest side. That is why sine, cosine and tangent are properties of the angle alone.",
      sectionId: "2"
    },
    obj7: {
      question: "How did the Egyptians measure the slope of a pyramid?",
      answer: "With the seked: the horizontal run, in palms, for each cubit of rise, with 7 palms to the cubit. That is a cotangent, $7\\cot\\theta$, where $\\theta$ is the angle between the face and the ground. A seked of $5\\frac{1}{2}$ palms gives $\\cot\\theta = \\frac{5.5}{7}$, so $\\theta = \\arctan\\frac{7}{5.5} \\approx 51.8°$, the slope of the Great Pyramid.",
      sectionId: "3"
    },
    obj8: {
      question: "Is the angle of elevation equal to the angle of depression?",
      answer: "Yes, when both are measured along the same line of sight. The horizontal through the observer and the horizontal through the target are parallel, and the line of sight crosses both, so the angle up from the lower point and the angle down from the upper point are alternate interior angles. A problem can therefore be set up from either end, with tangent relating the height difference to the horizontal distance.",
      sectionId: "9"
    },
    obj9: {
      question: "Can you cancel the sin in $\\frac{\\sin\\alpha}{\\sin\\beta}$?",
      answer: "No. $\\sin$ is the name of a function, not a factor: $\\sin\\alpha$ applies the function to $\\alpha$ the way $f(x)$ does, and nothing is multiplied. Cancelling it to get $\\frac{\\alpha}{\\beta}$ fails at once: $\\frac{\\sin 90°}{\\sin 30°} = \\frac{1}{1/2} = 2$, while $\\frac{90°}{30°} = 3$. An operator without its argument is not a quantity.",
      sectionId: "sin-cos-tan"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Right Triangle Trigonometry",
      "description": "Learn right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, special triangles 45-45-90 and 30-60-90, and real-world applications.",
      "url": "https://www.learnmathclass.com/trigonometry/right-triangle",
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
        "name": "Right Triangle Trigonometry"
      },
      "teaches": [
        "The three primary trigonometric ratios: sine, cosine, tangent",
        "Labeling sides as opposite, adjacent, and hypotenuse",
        "Finding missing sides using trigonometric ratios",
        "Finding missing angles using inverse trigonometric functions",
        "The 45-45-90 special right triangle and its ratios",
        "The 30-60-90 special right triangle and its ratios",
        "Angles of elevation and depression in applications",
        "Connecting right triangle ratios to the unit circle",
        "Exact values of all six trigonometric functions at the standard acute angles 0°, 30°, 45°, 60°, and 90°"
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
          "name": "Right Triangle Trigonometry",
          "item": "https://www.learnmathclass.com/trigonometry/right-triangle"
        }
      ]
    },

  }

//     const sectionsContent={

//   obj0: {
//     title: `Key Terms`,
//     content: `
// ## Triangle Sides
 
// - [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
// - [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
// - [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
// ## The Six Ratios
 
// - [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
// - [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
// - [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
// - [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
// - [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
// - [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
// ## Supporting Concepts
 
// - [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
// - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

// ## Formulas Used

// - [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
// - [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
// - [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

//      obj1: {
//     title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
//     content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

// - The **opposite** side is the leg directly across the triangle from $\\theta$.
// - The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

// If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

// This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Defining Sine, Cosine, and Tangent`,
//     content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

// $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$

// The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

// Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

// Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

// A fundamental observation: these ratios do not depend on the size of the triangle. If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal. A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
//     content: `Each primary ratio has a reciprocal:

// $$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$

// $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$

// $$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$

// These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.

// In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

// Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

// The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Finding Missing Sides`,
//     content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

// Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

// $$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$

// To find the adjacent side, use cosine:

// $$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$

// If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

// $$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$

// The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

// Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Finding Missing Angles`,
//     content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

// For example, in a right triangle with opposite side 5 and hypotenuse 13:

// $$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$

// Given adjacent side 7 and opposite side 10:

// $$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$

// Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

// Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

// The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `The 45-45-90 Triangle`,
//     content: `An isosceles right triangle — two equal legs and a right angle — has acute angles of $45°$ each. Its side ratios are $1 : 1 : \\sqrt{2}$, meaning that if each leg has length $a$, the hypotenuse has length $a\\sqrt{2}$.

// This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

// Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

// The trigonometric values follow directly from the side ratios:

// $$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$

// The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle's symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

// The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The 30-60-90 Triangle`,
//     content: `The 30-60-90 triangle has side ratios $1 : \\sqrt{3} : 2$, where the shortest side is opposite the $30°$ angle, the medium side (of length $\\sqrt{3}$ relative to the shortest) is opposite the $60°$ angle, and the hypotenuse is twice the shortest side.

// This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

// The trigonometric values at $30°$:

// $$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$

// The trigonometric values at $60°$:

// $$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$

// Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

// Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Cofunction Relationships`,
//     content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

// Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

// $$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$

// $$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$

// $$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$

// $$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$

// Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

// These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:

// $$\\sin(\\theta) = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\tan(\\theta) = \\cot\\left(\\frac{\\pi}{2} - \\theta\\right), \\quad \\sec(\\theta) = \\csc\\left(\\frac{\\pi}{2} - \\theta\\right)$$

// The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Angles of Elevation and Depression`,
//     content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

// An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

// An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

// A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

// The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

// $$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$

// Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer's own height adds to the triangle.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Limitations and Extensions`,
//     content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

// This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

// For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

// Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone section: obj11
//     obj11:{
//       title:`Exact Values at the Standard Acute Angles`,
//       content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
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

// Concept introduction (section 2, "Defining Sine, Cosine, and Tangent") —
// template A, definition last. Running instance: three similar right
// triangles (3-4-5, 6-8-10, 1.5-2-2.5) giving the same side ratios. Old obj2
// text is kept in sectionsContent.obj2, unused; its eight passages, formula
// box, rule box, pitfall, the t345 demo frame and its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRatiosTable = ciTableOpen(['opposite, adjacent, hypotenuse', 'opposite ÷ hypotenuse', 'adjacent ÷ hypotenuse', 'opposite ÷ adjacent']) +
  ciRow(['3, 4, 5', '0.6', '0.8', '0.75']) +
  ciRow(['6, 8, 10', '0.6', '0.8', '0.75'], { shade: true }) +
  ciRow(['1.5, 2, 2.5', '0.6', '0.8', '0.75'], { last: true, color: '#2563EB', cols: [1, 2, 3] }) +
  '</tbody></table>'

const sectionsContent={

  obj0: {
    title: `Key Terms`,
    content: `
## Triangle Sides
 
- [Hypotenuse](!/trigonometry/definitions#hypotenuse) — the side opposite the right angle, always the longest
- [Adjacent Side](!/trigonometry/definitions#adjacent_side) — the leg next to the chosen acute angle
- [Opposite Side](!/trigonometry/definitions#opposite_side) — the leg across from the chosen acute angle
 
## The Six Ratios
 
- [Sine](!/trigonometry/definitions#sine) — opposite over hypotenuse
- [Cosine](!/trigonometry/definitions#cosine) — adjacent over hypotenuse
- [Tangent](!/trigonometry/definitions#tangent) — opposite over adjacent
- [Cosecant](!/trigonometry/definitions#cosecant) — hypotenuse over opposite
- [Secant](!/trigonometry/definitions#secant) — hypotenuse over adjacent
- [Cotangent](!/trigonometry/definitions#cotangent) — adjacent over opposite
 
## Supporting Concepts
 
- [Trigonometric Ratio](!/trigonometry/definitions#trigonometric_ratio) — a ratio of sides depending only on the angle
- [Complementary Angles](!/trigonometry/definitions#complementary_angles) — the two acute angles sum to $90°$, producing cofunction relationships
- [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — recovers an angle from a known side ratio

## Formulas Used

- [Sine-Cosine Cofunction](!/trigonometry/formulas#sine-cosine_cofunction) — $\\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$
- [Cosine-Sine Cofunction](!/trigonometry/formulas#cosine-sine_cofunction) — $\\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$
- [Tangent-Cotangent Cofunction](!/trigonometry/formulas#tangent-cotangent_cofunction) — $\\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$


`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

     obj1: {
    title: `Naming the Sides: Opposite, Adjacent, Hypotenuse`,
    content: `In a right triangle, the hypotenuse is the side opposite the right angle — always the longest side. The other two sides are called legs, and their names depend on which acute angle is under consideration. For a given acute angle $\\theta$:

- The **opposite** side is the leg directly across the triangle from $\\theta$.
- The **adjacent** side is the leg that forms one ray of $\\theta$ (the other ray being the hypotenuse).

If the triangle has acute angles $\\alpha$ and $\\beta$, what is opposite for $\\alpha$ is adjacent for $\\beta$, and vice versa. The hypotenuse remains the hypotenuse regardless of which angle is chosen — it is determined by the right angle, not by the acute angle under consideration.

This labeling is relational, not absolute. The same side can be "opposite" or "adjacent" depending on which angle is the point of reference. Keeping this distinction clear is essential, because the entire definition of the trigonometric functions depends on correctly identifying which side plays which role relative to the angle in question.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Defining Sine, Cosine, and Tangent`,
    content: `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:

@academic[formula_callout:Defining Sine, Cosine, and Tangent
$$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$]@

The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.

Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.

A fundamental observation: these ratios do not depend on the size of the triangle.

@academic[pitfall,aside:true,width:35%:Taking the hypotenuse as the adjacent side
Using the hypotenuse 5 of the 3-4-5 triangle as the side adjacent to $\\theta$ (opposite 3) gives $\\tan(\\theta) = \\frac{3}{5}$ and even $\\cos(\\theta) = \\frac{5}{5} = 1$. The adjacent side is the leg 4: $\\cos(\\theta) = \\frac{4}{5}$, $\\tan(\\theta) = \\frac{3}{4}$.
[Read more](!#pitfall-taking-the-hypotenuse-as-the-adjacent-side)]@

A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.

The function names themselves are standardized abbreviations — sin, cos, tan and their companions are catalogued among the [trigonometry symbols](!/math-symbols/trigonometry) together with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Reciprocal Functions: Cosecant, Secant, Cotangent`,
    content: `Each primary ratio has a reciprocal:

@academic[formula_callout:The Reciprocal Functions: Cosecant, Secant, Cotangent
$$\\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$$]@

@academic[formula_callout:The Reciprocal Functions: Cosecant, Secant, Cotangent
$$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$$]@

@academic[formula_callout:The Reciprocal Functions: Cosecant, Secant, Cotangent
$$\\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$$]@

These three functions — cosecant, secant, and cotangent — do not introduce new information. They repackage the same side relationships in inverted form. If $\\sin(\\theta) = \\frac{3}{5}$, then $\\csc(\\theta) = \\frac{5}{3}$. If $\\cos(\\theta) = \\frac{4}{5}$, then $\\sec(\\theta) = \\frac{5}{4}$.


In basic triangle-solving problems, the reciprocal functions appear less frequently than sine, cosine, and tangent. Their importance grows substantially in the study of [identities](!/trigonometry/identities), where expressions involving $\\sec^2\\theta$ and $\\csc^2\\theta$ arise from the Pythagorean identity and its variants. They also appear naturally in calculus — the derivatives and integrals of tangent and cotangent involve secant and cosecant — and in various formulas throughout physics and engineering.

Since the hypotenuse is always longer than either leg, $\\csc(\\theta) > 1$ and $\\sec(\\theta) > 1$ for all acute angles. Cotangent, like tangent, is unbounded: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\sin(\\theta)}$ can take any positive value.

The six ratios — three primary and three reciprocal — collect into one definitional reference card.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Trigonometric Ratio Notation`,
    lead: `The subject's working marks are born on this page: three side labels that move with the angle, and six three-letter operator names. What they are **not** — products, cancellable factors — matters as much as what they are.`,
    inherited: `The angle letter $\\theta$, the degree mark and radians are covered with [degrees and radians](!/trigonometry/degrees-radians); the inverse marks ($\\sin^{-1}$, arcsin) belong to [inverse functions](!/trigonometry/inverse-functions#6).`,
    entries: [
      {
        id: 'side-labels',
        tex: `$\\text{opp}$ · $\\text{adj}$ · $\\text{hyp}$`,
        read: `opposite, adjacent, hypotenuse`,
        means: `Labels, not names: opp and adj are assigned **relative to the chosen angle** and swap the moment you switch to the other acute angle — **Naming the Sides** above. Only hyp is absolute, fixed by the right angle.`,
        cases: `Definitions abbreviate freely — $\\frac{\\text{opp}}{\\text{hyp}}$ in the ratio formulas; once general triangle-solving starts, single letters take over under the [triangle-labeling convention](!/trigonometry/sines-cosines-law) of side $a$ facing angle $A$.`,
        confusedWith: `Fixed properties of the drawing. Reading "adjacent" as one particular leg of the figure is the classic setup error — the labels must be reassigned every time the reference angle changes.`,
      },
      {
        id: 'sin-cos-tan',
        tex: `$\\sin$ · $\\cos$ · $\\tan$`,
        read: `sine, cosine, tangent`,
        means: `Three-letter operator names, not products: $\\sin\\theta$ applies a function to $\\theta$ the way $f(x)$ does in [function notation](!/functions/basics#5) — nothing here multiplies. Print sets them upright (@[\\sin]@ in LaTeX); italic $sin$ is a typesetting error.`,
        cases: `Parentheses are optional while the argument is a single symbol — $\\sin\\theta$ and $\\sin(\\theta)$ say the same thing; they return the moment the argument compounds: $\\sin(\\theta + \\phi)$, never $\\sin\\theta + \\phi$.`,
        alsoWritten: `$\\operatorname{sen}$ — Spanish, Portuguese and Italian texts, from **seno**; $\\operatorname{tg}$ for tangent in Russian and Eastern European convention.`,
        confusedWith: `A factor named sin. "Cancelling" $\\sin$ from $\\frac{\\sin\\alpha}{\\sin\\beta}$ to get $\\frac{\\alpha}{\\beta}$ is the subject's signature error — an operator without its argument is not a quantity, and $\\sin$ alone means nothing.`,
      },
      {
        id: 'csc-sec-cot',
        tex: `$\\csc$ · $\\sec$ · $\\cot$`,
        read: `cosecant, secant, cotangent`,
        means: `The reciprocal trio's abbreviations — **The Reciprocal Functions** above. The pairing is deliberately crosswise: $\\csc$ inverts $\\sin$ and $\\sec$ inverts $\\cos$ — the c-word goes with the s-word each time.`,
        cases: `Squares attach to the abbreviation itself — the $\\sec^2\\theta$ and $\\csc^2\\theta$ of the [identities](!/trigonometry/identities), shorthand for $(\\sec\\theta)^2$.`,
        alsoWritten: `$\\operatorname{cosec}$ — the British and Indian-curriculum spelling of cosecant; $\\operatorname{ctg}$ for cotangent in the same Eastern European texts that write $\\operatorname{tg}$.`,
        confusedWith: `The wrong partner. "Sec pairs with sine" reads naturally and is false — the reciprocal of $\\sin$ is $\\csc$, never $\\sec$; the crosswise rule catches everyone exactly once.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
  obj4: {
    title: `Finding Missing Sides`,
    content: `When one acute angle and one side of a right triangle are known, the remaining two sides can be found using the trigonometric ratios. The strategy is to choose the ratio that connects the known side, the unknown side, and the given angle.

Suppose a right triangle has an acute angle $\\theta = 35°$ and a hypotenuse of length 20. To find the opposite side, use sine:

@academic[formula_callout:Finding Missing Sides
$$\\sin(35°) = \\frac{x}{20} \\quad \\Rightarrow \\quad x = 20\\sin(35°)$$]@

To find the adjacent side, use cosine:

@academic[formula_callout:Finding Missing Sides
$$\\cos(35°) = \\frac{y}{20} \\quad \\Rightarrow \\quad y = 20\\cos(35°)$$]@

If instead the adjacent side is known (say, 15) and the opposite side is sought, tangent is the appropriate ratio:

@academic[formula_callout:Finding Missing Sides
$$\\tan(35°) = \\frac{x}{15} \\quad \\Rightarrow \\quad x = 15\\tan(35°)$$]@

@academic[pitfall,aside:true,width:35%:Multiplying when the unknown is in the denominator
With $\\theta = 35°$ and opposite side 10, the hypotenuse $x$ satisfies $\\sin(35°) = \\frac{10}{x}$. Writing $x = 10\\sin(35°) \\approx 5.74$ makes the hypotenuse shorter than a leg; the correct value is $x = \\frac{10}{\\sin(35°)} \\approx 17.43$.
[Read more](!#pitfall-multiplying-when-the-unknown-is-in-the-denominator)]@

The choice of ratio is not arbitrary — it is dictated by which pair of sides (one known, one unknown) relates to the given angle. Using the wrong ratio is one of the most common errors in triangle problems. A reliable method: label the sides as opposite, adjacent, or hypotenuse relative to the given angle, identify which two are involved (one known, one unknown), and select the ratio that pairs exactly those two.

Calculator usage requires attention to the angle mode. If the angle is given in degrees, the calculator must be in degree mode; if in radians, radian mode. A mismatch produces incorrect results with no error message — the calculator computes the wrong function value silently. This is a persistent source of mistakes, especially early in the subject.

To get the decimal value of sine, cosine or tangent for the given angle, use the [trigonometry calculator](!/calculators/trigonometry-calculator).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Finding Missing Angles`,
    content: `When two sides of a right triangle are known, the acute angles can be determined. The process reverses the side-finding procedure: compute the ratio from the known sides, then apply the appropriate [inverse trigonometric function](!/trigonometry/inverse-functions) to recover the angle.

For example, in a right triangle with opposite side 5 and hypotenuse 13:

@academic[formula_callout:Finding Missing Angles
$$\\sin(\\theta) = \\frac{5}{13} \\quad \\Rightarrow \\quad \\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$$]@

Given adjacent side 7 and opposite side 10:

@academic[formula_callout:Finding Missing Angles
$$\\tan(\\theta) = \\frac{10}{7} \\quad \\Rightarrow \\quad \\theta = \\arctan\\left(\\frac{10}{7}\\right) \\approx 55.0°$$]@

@academic[pitfall,aside:true,width:35%:Using sine instead of inverse sine
Entering $\\sin\\left(\\frac{5}{13}\\right)$ on a calculator in degree mode gives about $0.0067$, which is a ratio, not an angle. The angle comes from the inverse: $\\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$.
[Read more](!#pitfall-using-sine-instead-of-inverse-sine)]@

Once one acute angle is found, the other follows immediately: the two acute angles in a right triangle always sum to $90°$. If $\\theta \\approx 22.6°$, the other acute angle is approximately $90° - 22.6° = 67.4°$.

Any pair of sides is sufficient. If the hypotenuse and adjacent side are known, use $\\arccos$. If the opposite and adjacent sides are known, use $\\arctan$. If the opposite and hypotenuse are known, use $\\arcsin$. The Pythagorean theorem can also provide the third side first, opening up all three options — but this is an extra step that is rarely necessary.

The solver patterns for the most common right-triangle problems — six scenarios distinguished by what is given and what is sought — collect into the reference table below, covering both side-finding (sections above) and angle-finding cases.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `The 45-45-90 Triangle`,
    content: `@fact[sin-equals-cos-only-at-45]@`,
  contentAfterRule1: `

This follows from the Pythagorean theorem: $a^2 + a^2 = c^2$ gives $c = a\\sqrt{2}$.

Alternatively, the triangle arises by cutting a square along its diagonal. The diagonal of a unit square has length $\\sqrt{2}$, and each resulting right triangle has legs of length 1 and hypotenuse $\\sqrt{2}$.

The trigonometric values follow directly from the side ratios:

@academic[formula_callout:The 45-45-90 Triangle
$$\\sin(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\cos(45°) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\quad \\tan(45°) = \\frac{1}{1} = 1$$]@

@academic[pitfall,aside:true,width:35%:Multiplying the hypotenuse by √2
Getting the legs from hypotenuse 8 as $8\\sqrt{2} \\approx 11.31$ makes each leg longer than the hypotenuse. The legs are $\\frac{8}{\\sqrt{2}} = 4\\sqrt{2} \\approx 5.66$.
[Read more](!#pitfall-multiplying-the-hypotenuse-by-2)]@

In problems this triangle usually arrives with only one side given, and the ratio $1 : 1 : \\sqrt{2}$ supplies the other two. Starting from a leg of length $a$, the hypotenuse is $a\\sqrt{2}$ in one step. Starting from the hypotenuse, the same ratio is read in the other direction, from the longest side back to the two equal legs.

The equality $\\sin(45°) = \\cos(45°)$ is a direct consequence of the triangle&apos;s symmetry: the two legs are equal, so opposite and adjacent are identical. This is the only acute angle for which sine and cosine are equal. Tangent equals 1, meaning the opposite and adjacent sides have the same length — the angle bisects the range between $0°$ and $90°$ in a very concrete geometric sense.

The reciprocal values are $\\csc(45°) = \\sqrt{2}$, $\\sec(45°) = \\sqrt{2}$, and $\\cot(45°) = 1$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The 30-60-90 Triangle`,
    content: `@fact[side-facing-30-is-half]@`,
  contentAfterRule2: `

This triangle arises from bisecting an equilateral triangle. An equilateral triangle with side length 2 has all angles equal to $60°$. Dropping an altitude from one vertex to the opposite side bisects that side (creating a segment of length 1) and bisects the vertex angle (creating a $30°$ angle). The altitude has length $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ by the Pythagorean theorem. The result is a right triangle with angles $30°$, $60°$, $90°$ and sides $1$, $\\sqrt{3}$, $2$.

The trigonometric values at $30°$:

@academic[formula_callout:The 30-60-90 Triangle
$$\\sin(30°) = \\frac{1}{2}, \\quad \\cos(30°) = \\frac{\\sqrt{3}}{2}, \\quad \\tan(30°) = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$]@

The trigonometric values at $60°$:

@academic[formula_callout:The 30-60-90 Triangle
$$\\sin(60°) = \\frac{\\sqrt{3}}{2}, \\quad \\cos(60°) = \\frac{1}{2}, \\quad \\tan(60°) = \\sqrt{3}$$]@

@fact[sin-60-not-double-sin-30]@

@academic[pitfall,aside:true,width:35%:Putting √3 opposite the 30° angle
In a 30-60-90 triangle with hypotenuse 10, giving the side opposite $30°$ as $5\\sqrt{3} \\approx 8.66$ would make $\\sin(30°) \\approx 0.87$. The side opposite $30°$ is the shortest one, $5$, and $5\\sqrt{3}$ faces the $60°$ angle.
[Read more](!#pitfall-putting-3-opposite-the-30-angle)]@

Notice the swap: $\\sin(30°) = \\cos(60°)$ and $\\cos(30°) = \\sin(60°)$. This is the cofunction relationship at work — $30°$ and $60°$ are complements, so the sine of one equals the cosine of the other.

Together with the 45-45-90 values, these produce exact trigonometric values at $30°$, $45°$, and $60°$ — the three non-trivial standard angles in the first quadrant. Combined with the values at $0°$ ($\\sin = 0$, $\\cos = 1$) and $90°$ ($\\sin = 1$, $\\cos = 0$), they form a complete set that extends to all quadrants via the [unit circle](!/trigonometry/unit-circle).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Cofunction Relationships`,
    content: `In any right triangle, the two acute angles are complementary: they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). This forces a structural relationship between the trigonometric functions evaluated at complementary angles.

Consider an acute angle $\\theta$ in a right triangle. The other acute angle is $90° - \\theta$. The side that is opposite $\\theta$ is adjacent to $90° - \\theta$, and the side that is adjacent to $\\theta$ is opposite $90° - \\theta$. The hypotenuse is shared. Therefore:

@academic[formula_callout:Cofunction Relationships
$$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$$]@

@academic[formula_callout:Cofunction Relationships
$$\\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$$]@

@academic[formula_callout:Cofunction Relationships
$$\\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$$]@

@academic[formula_callout:Cofunction Relationships
$$\\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$$]@

Each function, evaluated at an angle, equals its cofunction evaluated at the complementary angle. The prefix "co-" in cosine, cotangent, and cosecant is not accidental — it stands for "complement." Cosine is literally the sine of the complement. Cotangent is the tangent of the complement. Cosecant is the secant of the complement.

These relationships are verified by the special triangles: $\\sin(30°) = \\frac{1}{2} = \\cos(60°)$, $\\tan(45°) = 1 = \\cot(45°)$ (since $45°$ is its own complement). They generalize beyond right triangles into the cofunction [identities](!/trigonometry/identities), which hold for all angles — not just acute ones — through the unit circle extension:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Secant and cosecant follow the same pattern: $\\sec\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\csc\\theta$.

The three function-cofunction pairings emerge directly from the complementary-angle structure of the right triangle, summarized below.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Angles of Elevation and Depression`,
    content: `Many practical problems involving right triangles are framed in terms of angles of elevation and depression. Both are measured from the horizontal — not from the vertical, and not from the ground.

An **angle of elevation** is the angle measured upward from a horizontal line of sight to a point above the observer. Standing on the ground and looking up at the top of a building, the angle between the horizontal and the line of sight to the top is the angle of elevation.

An **angle of depression** is the angle measured downward from a horizontal line of sight to a point below the observer. Standing on top of a cliff and looking down at a boat, the angle between the horizontal and the line of sight to the boat is the angle of depression.

A key geometric fact simplifies many problems: when a horizontal line from the observer and a horizontal line through the target are parallel (as they typically are, since both are horizontal), the angle of elevation from the lower point equals the angle of depression from the upper point. They are alternate interior angles formed by a transversal crossing two parallel lines. This means the problem can often be set up from either perspective.

The standard problem structure: the observer stands at a known distance from the base of an object, measures the angle of elevation to the top, and seeks the height. This produces a right triangle where the known distance is the adjacent side, the unknown height is the opposite side, and tangent is the relevant ratio:

@academic[formula_callout:Angles of Elevation and Depression
$$\\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$$]@

@academic[pitfall,aside:true,width:35%:Leaving out the eye height
A tower seen at $40°$ from $30$ m, with eyes $1.6$ m above the ground, gives $30\\tan(40°) \\approx 25.2$ m. Reporting that as the height of the tower leaves out the part below eye level; the tower is about $25.2 + 1.6 = 26.8$ m tall.
[Read more](!#pitfall-leaving-out-the-eye-height)]@

Variations include: finding the distance given the height and angle, finding the angle given the height and distance, problems involving two observation points at different distances, and problems where the observer&apos;s own height adds to the triangle.

In the last of these, the angle is measured at the eyes of the observer, so the horizontal line of sight runs at eye level rather than along the ground. The distance to the object is measured along that line, and the right triangle is built on it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Limitations and Extensions`,
    content: `Right triangle trigonometry is powerful but confined. It applies only to acute angles — those strictly between $0°$ and $90°$. The definitions break down at the boundaries: at $0°$ the "opposite" side has zero length and the triangle degenerates into a line segment, and at $90°$ the "adjacent" side vanishes. Beyond $90°$, no right triangle can contain the angle as an acute angle, and the ratio definitions cease to apply.

This limitation motivates the transition to the [unit circle](!/trigonometry/unit-circle), which redefines sine and cosine as coordinates of a point on a circle rather than as ratios in a triangle. The unit circle definition agrees with the right triangle definition for acute angles (the triangle formed by dropping a perpendicular from the circle to the $x$-axis reproduces the same ratios) and seamlessly extends to all real numbers.

For triangles that contain no right angle — oblique triangles — neither the right triangle ratios nor a direct application of the unit circle is sufficient. These require the [Law of Sines and Law of Cosines](!/trigonometry/sines-cosines-law), which generalize trigonometric relationships to arbitrary triangles. The Law of Cosines, in particular, reduces to the Pythagorean theorem when one angle is $90°$, revealing it as a direct extension of right triangle geometry.

Despite these limitations, the exact values and geometric intuitions established in right triangle trigonometry remain relevant throughout the entire subject. The special triangle values populate every quadrant of the unit circle, appear in every table of standard angles, and are used in the evaluation of [trigonometric functions](!/trigonometry/functions), the solving of [equations](!/trigonometry/equations), and the application of [formulas](!/trigonometry/formulas). Right triangle trigonometry is where the subject begins, and its results persist everywhere the subject goes.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page in three families. Each formula carries a short note on what it gives or when it applies, with a link to the section that explains it, and the buttons above the cards show one family at a time.

The first family defines sine, cosine and tangent as ratios of the sides seen from an acute angle, then cosecant, secant and cotangent as the same ratios turned upside down. The second family pairs each function with its cofunction at the complementary angle, in degrees on one side and in radians on the other. The last card turns the tangent ratio into a formula for a height from a distance and an angle of elevation.`,
    before: ``,
    after: `Every formula here starts from naming the sides correctly: opposite and adjacent depend on which acute angle is used, and the hypotenuse is always the longest side. The exact values at the standard angles are collected in the section after the pitfalls.`,
    link: '',
  },
  obj16: {
    title: `Common Pitfalls`,
    content: `Seven mistakes come up again and again in right-triangle problems. Six are marked where they happen in the sections above; the seventh, a calculator left in radian mode, is described in **Finding Missing Sides**. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Four of the slips set up the triangle wrongly: the hypotenuse faces the right angle, an unknown in the denominator is found by dividing, the $30°$ angle faces the shortest side, and a leg of a $45°$ triangle is the hypotenuse divided by $\\sqrt{2}$. The other three go wrong around the calculation: the calculator must be in degree mode, an angle comes from the inverse sine, and a height measured from eye level needs the eye height added. Comparing each side with the hypotenuse, and checking that the acute angles add up to $90°$, catches most of them.`,
    link: ``,
  },
    // NEW capstone section: obj11
    obj11:{
      title:`Exact Values at the Standard Acute Angles`,
      content:`The right triangle ratios and the two special triangles converge on a single deliverable: a table of exact values for all six trigonometric functions at the standard acute angles $0°$, $30°$, $45°$, $60°$, and $90°$. These values are the foundation of every quadrant of the [unit circle](!/trigonometry/unit-circle), every standard-angle evaluation throughout trigonometry, and every exact computation in [equations](!/trigonometry/equations), [identities](!/trigonometry/identities), and applications.`,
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
    faq:{
      title:`Right Triangle Trigonometry FAQ`,
    }

  }



  const introContent = {
  id: "intro",
 title: `Where Trigonometry Begins: Ratios in a Right Triangle`,
  content: `The six trigonometric functions enter mathematics through a remarkably simple setup: a triangle with one right angle and two acute angles. Given any acute angle $\\theta$ in such a triangle, the three sides acquire names relative to that angle — opposite, adjacent, and hypotenuse — and the ratios between these sides define sine, cosine, tangent, and their reciprocals. What makes these ratios powerful is their invariance under scaling. Any two right triangles that share the same acute angle are similar, and similar triangles preserve all side ratios regardless of size. A 30-60-90 triangle with a hypotenuse of 2 and one with a hypotenuse of 200 yield identical values of $\\sin(30°)$, $\\cos(30°)$, and $\\tan(30°)$. This scale-independence transforms a geometric observation into a universal computational tool — one that has been used for millennia to calculate distances that cannot be measured directly.

Right triangle trigonometry is limited to acute angles: $\\theta$ must satisfy $0° < \\theta < 90°$. For angles outside this range — obtuse, negative, or beyond a full rotation — the definitions must be extended through the [unit circle](!/trigonometry/unit-circle). But the exact values produced here, particularly from the special triangles, remain the foundation of all trigonometric computation. They populate the [unit circle](!/trigonometry/unit-circle), appear in the [graphs](!/trigonometry/graphs), drive the evaluation of [trigonometric functions](!/trigonometry/functions) at standard angles, and recur in the solving of [equations](!/trigonometry/equations) throughout the subject.`,
};





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures. triangleLabel draws them; these are data only.
  // Package doc: app/utils/illustrations/trigonometry/triangles/triangleLabel.md
  const tlNaming = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309' }, 
    kind: 'pair',
    svgTitle: 'Opposite and adjacent swap when the other acute angle is chosen',
    leftTitle: '\u03b8 at the lower right', rightTitle: '\u03b8 at the top',
  };
  const tlFindingSides = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309' }, 
    kind: 'ratios',
    svgTitle: 'The ratio you pick is fixed by which two sides are involved',
  };
  const tlCofunction = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309' }, 
    kind: 'pair',
    svgTitle: 'A function at \u03b8 is its cofunction at 90\u00b0 \u2212 \u03b8 because the legs swap roles',
    leftTitle: 'measured from \u03b8', rightTitle: 'measured from 90\u00b0 \u2212 \u03b8',
    leftEquation: 'sin \u03b8 = opp / hyp', rightEquation: 'cos(90\u00b0 \u2212 \u03b8) = adj / hyp',
    hypLabel: 'same hypotenuse', markShared: true,
  };
  const tlElevation = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309' }, 
    kind: 'parallel',
    svgTitle: 'Elevation from below and depression from above are the same angle',
    note: 'alternate interior angles \u2014 equal',
  };
  const tlLimitations = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309' }, 
    kind: 'sequence',
    svgTitle: 'The ratio definitions die at 0\u00b0 and 90\u00b0 because a side vanishes',
    panels: [
      { opp: 130, adj: 200, title: '\u03b8 in range', note: 'both legs present', dying: null },
      { opp: 10, adj: 200, title: '\u03b8 \u2192 0\u00b0', note: 'opposite \u2192 0', dying: 'opp' },
      { opp: 165, adj: 12, title: '\u03b8 \u2192 90\u00b0', note: 'adjacent \u2192 0', dying: 'adj' },
    ],
  };

  const conceptIntroFigures = {
    ratiosTable: ciRatiosTable,
  };

  const demoUnits = {
    t345: demoUnitFrame({
      svg: triangleDiagrams['345'],
      caption: 'The 3-4-5 triangle: acute angles 36.9&#176; and 53.1&#176;',
      text: 'With legs 3 and 4 and hypotenuse 5 every ratio is a plain fraction. For the 36.9&#176; angle the opposite leg is 3 and the adjacent leg 4, so sin = 3/5, cos = 4/5 and tan = 3/4; for the 53.1&#176; angle opposite and adjacent trade places while the hypotenuse stays the hypotenuse. Drag a vertex and read all six ratios recomputed on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    t51213: demoUnitFrame({
      svg: triangleDiagrams['5-12-13'],
      caption: 'Opposite 5, hypotenuse 13: &#952; = 22.6&#176;',
      text: 'This is the worked example: sin&#8201;&#952; = 5/13, and the tool reports the angle that ratio belongs to, 22.6&#176;, with its complement 67.4&#176; at the other acute vertex. Recovering an angle from two sides is the ratio definition run backwards, which is what the inverse functions do. Enter any two sides and read the recovered angles on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    t45: demoUnitFrame({
      svg: triangleDiagrams['right-45'],
      caption: '45-45-90: two equal legs, hypotenuse &#8730;2 times a leg',
      text: 'Both acute angles read 45.0&#176; because the two legs are equal, and the hypotenuse is &#8730;2 &#8776; 1.414 times either leg, the ratio 1 : 1 : &#8730;2 of the text. Equal legs also force sin&#8201;45&#176; = cos&#8201;45&#176; and tan&#8201;45&#176; = 1. Stretch a leg and watch the triangle stop being isosceles on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    t3060: demoUnitFrame({
      svg: triangleDiagrams['right-30-60'],
      caption: '30-60-90: sides in the ratio 1 : &#8730;3 : 2',
      text: 'The shortest side faces the 30.0&#176; angle and is half the hypotenuse; the side facing 60.0&#176; is &#8730;3 &#8776; 1.732 times the shortest. Those two facts are the whole of the exact-value table for 30&#176; and 60&#176;: sin&#8201;30&#176; = 1/2, cos&#8201;30&#176; = &#8730;3/2, and the same numbers swapped at 60&#176;. Nudge an angle away from 30&#176; and watch the clean ratios dissolve on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    naming: demoUnitFrame({
      svg: renderTriangleLabel(tlNaming),
      caption: 'The same triangle, the other angle chosen',
      text: 'Nothing about the triangle changes between these two pictures &#8212; only which acute angle is under consideration. The two legs trade the names <em>opposite</em> and <em>adjacent</em>; the hypotenuse keeps its name, because it is defined against the right angle rather than against &#952;.',
    }),
    findingSides: demoUnitFrame({
      svg: renderTriangleLabel(tlFindingSides),
      caption: 'One ratio per pair of sides',
      text: 'Each ratio is fixed by which two sides it relates, so the choice is made for you by what you know and what you want. The third side is greyed out in each panel because it plays no part in that ratio.',
    }),
    cofunction: demoUnitFrame({
      svg: renderTriangleLabel(tlCofunction),
      caption: 'Same leg, two names, two functions',
      text: 'Measured from &#952; the vertical leg is the opposite side; measured from 90&#176; &#8722; &#952; the same leg is the adjacent side. Both readings divide it by the same hypotenuse, which is why sin&#8201;&#952; and cos(90&#176; &#8722; &#952;) are the same number.',
    }),
    elevation: demoUnitFrame({
      svg: renderTriangleLabel(tlElevation),
      caption: 'One line of sight, two observers',
      text: 'The two horizontals are parallel and the line of sight cuts both, so the angle measured upward from below and the angle measured downward from above are alternate interior angles. They are equal, which means either end of the problem can be used to set it up.',
    }),
    limitations: demoUnitFrame({
      svg: renderTriangleLabel(tlLimitations),
      caption: 'What happens at the two ends',
      text: 'Push &#952; toward either limit and a leg disappears. At 0&#176; the opposite side has no length and at 90&#176; the adjacent side has none &#8212; and a ratio with a vanished side in it stops meaning anything, which is where the triangle definitions run out.',
    }),
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-hypotenuse-as-the-adjacent-side', name: `Taking the hypotenuse as the adjacent side`, errorAt: 1,
        what: `The adjacent side is read as "the side that touches the angle", and the hypotenuse touches it too. The adjacent side is always a leg; the hypotenuse is never adjacent or opposite.`,
        wrong: [`In the triangle with legs 3 and 4 and hypotenuse 5, the angle $\\theta$ opposite 3 is formed by the sides 4 and 5.`, `Choosing 5 as the adjacent side gives $\\cos(\\theta) = \\frac{5}{5} = 1$ and $\\tan(\\theta) = \\frac{3}{5}$.`],
        right: [`In the triangle with legs 3 and 4 and hypotenuse 5, the angle $\\theta$ opposite 3 is formed by the sides 4 and 5.`, `The hypotenuse faces the right angle, so it is 5 for both acute angles. The adjacent side is the remaining leg, 4: $\\cos(\\theta) = \\frac{4}{5}$ and $\\tan(\\theta) = \\frac{3}{4}$, so $\\theta \\approx 36.9°$.`],
        why: `Both sides that form the angle touch it, and the rule that the adjacent side must be a leg is dropped.`,
        check: `Label the hypotenuse first, across from the right angle, before naming anything else. A cosine of $1$ for an acute angle, or a sine or cosine above $1$, means the labels are wrong.` },
      { id: 'multiplying-when-the-unknown-is-in-the-denominator', name: `Multiplying when the unknown is in the denominator`, errorAt: 0,
        what: `The ratio is set up correctly, but the unknown side sits in the denominator, and it is solved for as if it were in the numerator.`,
        wrong: [`With $\\theta = 35°$ and opposite side 10, $\\sin(35°) = \\frac{10}{x}$ is turned into $x = 10\\sin(35°) \\approx 5.74$.`],
        right: [`Multiply both sides by $x$ to get $x\\sin(35°) = 10$, then divide by $\\sin(35°)$: $x = \\frac{10}{\\sin(35°)} \\approx 17.43$.`],
        why: `The worked examples in **Finding Missing Sides** all have the unknown on top, where multiplying is correct, and the same move is repeated when the unknown is on the bottom.`,
        check: `Compare with the known side. The hypotenuse must be longer than either leg; $5.74 < 10$ breaks this, while $17.43 > 10$ does not.` },
      { id: 'leaving-the-calculator-in-radian-mode', name: `Leaving the calculator in radian mode`, errorAt: 0,
        what: `An angle given in degrees is entered into a calculator set to radians. No error appears; the calculator works out the function of 35 radians instead of 35 degrees.`,
        wrong: [`For the side opposite $35°$ in a triangle with hypotenuse 20, radian mode gives $20\\sin(35) = 20 \\times (-0.4282) \\approx -8.56$.`],
        right: [`In degree mode, $20\\sin(35°) = 20 \\times 0.5736 \\approx 11.47$.`],
        why: `Many calculators start in radian mode, and the display shows the mode only in small print, if at all.`,
        check: `Test a known value first. $\\sin(30)$ should show $0.5$; any other result means the calculator is not in degree mode. A negative side length is also a sure sign.` },
      { id: 'using-sine-instead-of-inverse-sine', name: `Using sine instead of inverse sine`, errorAt: 0,
        what: `When an angle is sought, the sine key is pressed on the side ratio instead of the inverse sine key, so the calculator returns another ratio.`,
        wrong: [`With opposite side 5 and hypotenuse 13, $\\sin\\left(\\frac{5}{13}\\right)$ in degree mode gives about $0.0067$, which is then reported as the angle.`],
        right: [`$\\sin(\\theta) = \\frac{5}{13}$, so $\\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\approx 22.6°$, and the other acute angle is about $67.4°$.`],
        why: `Finding sides uses the sine key, and the reverse problem looks as if it should use the same key. The ratio $\\frac{5}{13}$ is the output of sine, so getting back to the angle needs the inverse function.`,
        check: `The two acute angles of a right triangle add up to $90°$, and neither is close to $0°$ unless one leg is tiny. With legs 5 and 12, an angle of $0.0067°$ is impossible.` },
      { id: 'multiplying-the-hypotenuse-by-2', name: `Multiplying the hypotenuse by √2`, errorAt: 0,
        what: `In the 45-45-90 triangle a leg and the hypotenuse differ by a factor of $\\sqrt{2}$. When the hypotenuse is the given side, the factor is applied in the wrong direction.`,
        wrong: [`The hypotenuse is 8, so each leg is taken as $8\\sqrt{2} \\approx 11.31$.`],
        right: [`Leg $\\times \\sqrt{2}$ = hypotenuse, so each leg is $\\frac{8}{\\sqrt{2}} = \\frac{8\\sqrt{2}}{2} = 4\\sqrt{2} \\approx 5.66$.`],
        why: `The ratio is remembered as "the hypotenuse is a leg times $\\sqrt{2}$", and the multiplication is kept even when the known side is the hypotenuse.`,
        check: `The hypotenuse is the longest side, so the legs must come out shorter than 8. Also $(4\\sqrt{2})^2 + (4\\sqrt{2})^2 = 32 + 32 = 64 = 8^2$.` },
      { id: 'putting-3-opposite-the-30-angle', name: `Putting √3 opposite the 30° angle`, errorAt: 0,
        what: `In the 30-60-90 triangle the sides $1$, $\\sqrt{3}$, $2$ are matched to the wrong angles, so the $\\sqrt{3}$ side is placed across from $30°$.`,
        wrong: [`With hypotenuse 10, the side opposite $30°$ is taken as $5\\sqrt{3} \\approx 8.66$ and the side opposite $60°$ as 5. Then $\\sin(30°) = \\frac{8.66}{10} \\approx 0.87$.`],
        right: [`The smaller angle faces the shorter side. Opposite $30°$ is $5$, so $\\sin(30°) = \\frac{5}{10} = \\frac{1}{2}$; opposite $60°$ is $5\\sqrt{3} \\approx 8.66$, so $\\sin(60°) = \\frac{\\sqrt{3}}{2}$.`],
        why: `The $\\sqrt{3}$ side touches the $30°$ angle in the drawing, and the side next to an angle is taken for the side across from it.`,
        check: `Larger angles face longer sides. $30°$ is the smallest angle, so its opposite side must be the shortest, and $\\sin(30°)$ must come out as $\\frac{1}{2}$.` },
      { id: 'leaving-out-the-eye-height', name: `Leaving out the eye height`, errorAt: 1,
        what: `The angle of elevation is measured at the eyes of the observer, but the height found from the triangle is reported as the full height of the object.`,
        wrong: [`An observer whose eyes are 1.6 m above the ground stands 30 m from a tower and measures an angle of elevation of $40°$.`, `Then $30\\tan(40°) \\approx 25.2$ m is given as the height of the tower.`],
        right: [`An observer whose eyes are 1.6 m above the ground stands 30 m from a tower and measures an angle of elevation of $40°$.`, `$30\\tan(40°) \\approx 25.17$ m is the height of the top above eye level. Adding the eye height gives $25.17 + 1.6 \\approx 26.8$ m.`],
        why: `The triangle is often sketched with its base on the ground, so its vertical side looks like the whole tower.`,
        check: `Draw the horizontal line from the eyes to the tower. The triangle lies above it, and the strip below it, as tall as the eye height, still has to be added.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'ratios', name: 'Ratio definitions', sub: 'The six functions as ratios of the sides seen from an acute angle; they depend on the angle alone, not on the size of the triangle.', pairs: [
        [{ formula: '$\\displaystyle \\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$', text: 'The three primary ratios, remembered as SOH-CAH-TOA, from [defining sine, cosine and tangent](!#2).' }, ''],
        [{ formula: '$\\displaystyle \\csc(\\theta) = \\frac{\\text{hypotenuse}}{\\text{opposite}} = \\frac{1}{\\sin(\\theta)}$', text: 'The sine ratio turned upside down, always greater than $1$ for an acute angle; see [the reciprocal functions](!#3).' },
         { formula: '$\\displaystyle \\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\frac{1}{\\cos(\\theta)}$', text: 'The cosine ratio turned upside down, also greater than $1$, as [the reciprocal functions](!#3) shows.' }],
        [{ formula: '$\\displaystyle \\cot(\\theta) = \\frac{\\text{adjacent}}{\\text{opposite}} = \\frac{1}{\\tan(\\theta)}$', text: 'The tangent ratio turned upside down; like tangent it can take any positive value, from [the reciprocal functions](!#3).' }, ''],
      ] },
      { id: 'cofunctions', name: 'Cofunctions', sub: 'The two acute angles of a right triangle add to a right angle, so the side opposite one is adjacent to the other.', pairs: [
        [{ formula: '$\\displaystyle \\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\cos(90° - \\theta)$', text: 'Sine of an angle is cosine of its complement, as [cofunction relationships](!#8) shows in degrees.' },
         { formula: '$\\displaystyle \\sin\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos\\theta$', text: 'The same relationship in radians, which [the same section](!#8) extends to all angles.' }],
        [{ formula: '$\\displaystyle \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\sin(90° - \\theta)$', text: 'Cosine is literally the sine of the complement; see [cofunction relationships](!#8).' },
         { formula: '$\\displaystyle \\cos\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$', text: 'The radian form of the same pairing, from [cofunction relationships](!#8).' }],
        [{ formula: '$\\displaystyle \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}} = \\cot(90° - \\theta)$', text: 'Tangent of an angle is cotangent of its complement, as [cofunction relationships](!#8) notes.' },
         { formula: '$\\displaystyle \\tan\\!\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$', text: 'The radian form; at $45°$ both sides are $1$, since that angle is its own complement ([cofunction relationships](!#8)).' }],
        [{ formula: '$\\displaystyle \\sec(\\theta) = \\frac{\\text{hypotenuse}}{\\text{adjacent}} = \\csc(90° - \\theta)$', text: 'Secant and cosecant follow the same pattern, from [cofunction relationships](!#8).' }, ''],
      ] },
      { id: 'elevation', name: 'Elevation and depression', sub: 'Both angles are measured from the horizontal line of sight.', pairs: [
        [{ formula: '$\\displaystyle \\tan(\\theta) = \\frac{\\text{height}}{\\text{distance}} \\quad \\Rightarrow \\quad \\text{height} = \\text{distance} \\times \\tan(\\theta)$', text: 'The height of an object from the distance to its base and the angle of elevation; add the eye height when the angle is measured at eye level, as [angles of elevation and depression](!#9) explains.' }, ''],
      ] },
    ],
  };

   return {
      props:{
        pageFactData,
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj3Table,
         obj5Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Right Triangle Trigonometry | Learn Math Class",
        description: "Master right triangle trigonometry: SOH CAH TOA ratios, finding missing sides and angles, 45-45-90 and 30-60-90 special triangles, and real-world applications.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/right-triangle",
         name: "Right Triangle Trigonometry"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function RightTrianglePage({ pageFactData, pageTheorems,  formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj5Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The sides of a right triangle depend on its size; its angles do not. Is there anything about the sides that depends only on the angle?`,
        content: [
          `Compare three right triangles that share the same acute angle but differ in size.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Three triangles of different sizes with the same angle give the same three ratios.`,
        content: [
          ciTable('ratiosTable'),
          `Doubling or halving every side leaves each ratio unchanged.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Side ratios belong to the angle, not to the triangle.`,
        content: [
          `A fundamental observation: these ratios do not depend on the size of the triangle.`,
          `If two right triangles share the same acute angle $\\theta$, they are similar, and all corresponding side ratios are equal.`,
          `A right triangle with legs 3 and 4 and hypotenuse 5 gives $\\sin(\\theta) = \\frac{3}{5}$ for the angle opposite the side of length 3 — and any similar triangle, no matter how large or small, produces the same value. The trigonometric functions are properties of the angle alone.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `For an acute angle $\\theta$ of a right triangle, [sine](!/trigonometry/definitions#sine), [cosine](!/trigonometry/definitions#cosine) and [tangent](!/trigonometry/definitions#tangent) are the side ratios $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$ and $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$.`,
        formula: [
          `The three primary trigonometric functions are defined as ratios of the sides of a right triangle relative to an acute angle $\\theta$:`,
          `@academic[formula_callout:Defining Sine, Cosine, and Tangent
$$\\sin(\\theta) = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos(\\theta) = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan(\\theta) = \\frac{\\text{opposite}}{\\text{adjacent}}$$]@`,
          `The mnemonic SOH-CAH-TOA encodes these definitions: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.`,
        ],
        footer: `So for the angle opposite the side $3$ in a 3-4-5 triangle, $\\sin\\theta = 0.6$, $\\cos\\theta = 0.8$ and $\\tan\\theta = 0.75$.`,
      },
      {
        id: 'kind',
        lead: `Each ratio measures something different about the angle.`,
        content: [
          `Each ratio captures a different geometric relationship. Sine measures how much of the hypotenuse is "projected" onto the vertical direction relative to $\\theta$. Cosine measures the horizontal projection. Tangent measures the steepness — how much vertical rise accompanies a given horizontal run. When $\\theta$ is small, the opposite side is short relative to the adjacent, and $\\tan(\\theta)$ is small. As $\\theta$ approaches $90°$, the opposite side grows relative to the adjacent, and $\\tan(\\theta)$ increases without bound.`,
          `Because the hypotenuse is always the longest side of a right triangle, both $\\sin(\\theta)$ and $\\cos(\\theta)$ are always between 0 and 1 for acute angles. Tangent has no such restriction — it can take any positive value, approaching infinity as $\\theta$ nears $90°$.`,
          <div key={'unit-t345'} dangerouslySetInnerHTML={{ __html: demoUnits.t345 }} />,
          `The mnemonic organises the three ratios; the triangle is where their values come from.`,
          `The function names themselves are standardized abbreviations — sin, cos, tan and their companions are catalogued among the [trigonometry symbols](!/math-symbols/trigonometry) together with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which leg is adjacent depends on the angle, and the hypotenuse is never the adjacent side.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Taking the hypotenuse as the adjacent side
Using the hypotenuse 5 of the 3-4-5 triangle as the side adjacent to $\\theta$ (opposite 3) gives $\\tan(\\theta) = \\frac{3}{5}$ and even $\\cos(\\theta) = \\frac{5}{5} = 1$. The adjacent side is the leg 4: $\\cos(\\theta) = \\frac{4}{5}$, $\\tan(\\theta) = \\frac{3}{4}$.
[Read more](!#pitfall-taking-the-hypotenuse-as-the-adjacent-side)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the reciprocal functions, notation, finding missing sides and angles, the 45-45-90 and 30-60-90 triangles, cofunctions, angles of elevation and depression, limitations, common pitfalls and exact values at the standard angles.`,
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
          sectionsContent.obj1.content,
          <div key={'unit-naming'} dangerouslySetInnerHTML={{ __html: demoUnits.naming }} />,
          `Fixing which angle is $\\theta$ is therefore the first step in every right-triangle problem.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
          <Theorem key={'thm-ratios-depend-on-angle'} id="ratios-depend-on-angle" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-right-triangle-reciprocal-functions-cosecant-matrix'}
            id="right-triangle-reciprocal-functions-cosecant-matrix"
            title="The Reciprocal Functions: Cosecant, Secant, Cotangent"
            source="/trigonometry/right-triangle"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Cosecant, secant and cotangent add no new information: each is sine, cosine or tangent turned upside down.]@`,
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
            current={'/trigonometry/right-triangle'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-findingSides'} dangerouslySetInnerHTML={{ __html: demoUnits.findingSides }} />,
          `In practice the known pair of sides chooses the ratio before you do.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a right triangle](!/trigonometry/methods/solve-right-triangle) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-right-triangle-finding-missing-angles-matrix'}
            id="right-triangle-finding-missing-angles-matrix"
            title="Finding Missing Angles"
            source="/trigonometry/right-triangle"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-t51213'} dangerouslySetInnerHTML={{ __html: demoUnits.t51213 }} />,
          `Either acute angle can be recovered this way, and the two must always sum to 90&#176;.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-isosceles-right-triangle'} id="isosceles-right-triangle" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
                  <div key={'unit-t45'} dangerouslySetInnerHTML={{ __html: demoUnits.t45 }} />,
          `Every 45&#176; value in trigonometry traces back to this one triangle.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-thirty-sixty-ninety-triangle'} id="thirty-sixty-ninety-triangle" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
                  <div key={'unit-t3060'} dangerouslySetInnerHTML={{ __html: demoUnits.t3060 }} />,
          `Together with the 45-45-90 triangle it supplies every exact value on the standard-angle table.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-cofunction-identities'} id="cofunction-identities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule3,
          <div key={'unit-cofunction'} dangerouslySetInnerHTML={{ __html: demoUnits.cofunction }} />,
          `The same argument pairs tangent with cotangent, and secant with cosecant.`,
          <DiagramFrame
            key={'feature-matrix-right-triangle-cofunction-relationships-matrix'}
            id="right-triangle-cofunction-relationships-matrix"
            title="Cofunction Relationships"
            source="/trigonometry/right-triangle"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:Each cofunction is the original function evaluated at the other acute angle, which is what the prefix co- records.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-elevation'} dangerouslySetInnerHTML={{ __html: demoUnits.elevation }} />,
          `In either setup the tangent ratio is the one that relates the height to the distance.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve height and distance problems](!/trigonometry/methods/heights-distances-problems) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <div key={'unit-limitations'} dangerouslySetInnerHTML={{ __html: demoUnits.limitations }} />,
          `The unit circle picks the subject up exactly here, by replacing the ratios with coordinates.`,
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
            id="right-triangle-formula-summary"
            title="Right triangle formulas"
            source="/trigonometry/right-triangle"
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
            id="right-triangle-pitfalls"
            title="Common pitfalls in right-triangle problems"
            source="/trigonometry/right-triangle"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // NEW capstone section: obj11
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-right-triangle-exact-values-at-matrix'}
            id="right-triangle-exact-values-at-matrix"
            title="Exact Values at the Standard Acute Angles"
            source="/trigonometry/right-triangle"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Right Triangle</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/right-triangle" />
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}