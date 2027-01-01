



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
// import angleDiagrams from '@/app/components/trigonometry/angle/angleExplorerDiagrams'
// import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'


// export async function getStaticProps(){

//   const keyWords=[
//     'degrees and radians',
//     'convert degrees to radians',
//     'radian definition',
//     'degree measurement',
//     'arc length formula',
//     'sector area formula',
//     'standard position angle',
//     'coterminal angles',
//     'complementary angles trigonometry',
//     'supplementary angles',
//     'radians to degrees',
//     's equals r theta',
//     'angle measurement units',
//     'radian vs degree'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a radian?",
//       answer: "A radian is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. Since a full circumference is 2πr, a full rotation is 2π radians. Radians are dimensionless because they are a ratio of two lengths, and this property is what makes them the natural unit for calculus and trigonometric formulas."
//     },
//     obj2: {
//       question: "How do you convert degrees to radians?",
//       answer: "To convert degrees to radians, multiply the degree measure by π/180. For example, 90° × π/180 = π/2 radians. To convert radians to degrees, multiply by 180/π. The conversion rests on the fact that 180° and π radians both represent a half rotation."
//     },
//     obj3: {
//       question: "What is the arc length formula?",
//       answer: "The arc length formula is s = rθ, where s is the arc length, r is the radius, and θ is the central angle in radians. This formula works directly only when the angle is in radians. If the angle is in degrees, the formula becomes s = (πrθ)/180, which includes an extra conversion factor."
//     },
//     obj4: {
//       question: "What are coterminal angles?",
//       answer: "Coterminal angles are angles that share the same terminal side when placed in standard position. They differ by full rotations — multiples of 360° or 2π radians. For example, 50°, 410°, and −310° are all coterminal because they all end at the same position on the unit circle and produce identical trigonometric values."
//     },
//     obj5: {
//       question: "Why are radians used instead of degrees in calculus?",
//       answer: "Radians are used in calculus because they make fundamental formulas work without extra conversion constants. The derivative d/dx sin(x) = cos(x) holds only when x is in radians. The Taylor series, small-angle approximations, and the arc length and sector area formulas all assume radian measure. Degrees would introduce factors of π/180 throughout."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Degrees and Radians",
//       "description": "Learn how to measure angles in degrees and radians, convert between the two systems, and apply radian measure to arc length and sector area formulas.",
//       "url": "https://www.learnmathclass.com/trigonometry/degrees-radians",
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
//         "name": "Degrees and Radians"
//       },
//       "teaches": [
//         "Degree measurement and its conventions",
//         "Radian definition as arc length divided by radius",
//         "Converting between degrees and radians",
//         "Arc length formula s = rθ",
//         "Sector area formula A = ½r²θ",
//         "Standard position of an angle on the coordinate plane",
//         "Coterminal angles and periodicity",
//         "Complementary and supplementary angle relationships"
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
//           "name": "Degrees and Radians",
//           "item": "https://www.learnmathclass.com/trigonometry/degrees-radians"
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

//   // obj3 — aggregation: standard angles in degrees ↔ radians
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Degrees</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Radians</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">30°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 6</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">45°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">60°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">90°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">120°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π ⁄ 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">135°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π ⁄ 4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">150°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 6</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">180°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">210°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π ⁄ 6</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">225°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">240°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4π ⁄ 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">270°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π ⁄ 2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">300°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 3</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">315°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π ⁄ 4</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">330°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">11π ⁄ 6</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">360°</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">2π</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: three angle relationships (coterminal, complementary, supplementary)
//   // Placed at end of obj8 since it synthesizes obj7 (coterminal) and obj8 (comp/supp)
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Relationship</th>
//       <th style="${tableHeaders.aggregation}">Condition</th>
//       <th style="${tableHeaders.aggregation}">Example pair</th>
//       <th style="${tableHeaders.aggregation}">Trigonometric consequence</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coterminal</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">differ by 360° &nbsp;(or 2π) &nbsp;— same terminal side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">50°, 410°, −310°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identical sin, cos, tan, etc.</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complementary</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum to 90° &nbsp;(or π ⁄ 2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">40° &amp; 50°; &nbsp;π ⁄ 6 &amp; π ⁄ 3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cofunction swap: sin θ = cos(90° − θ)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Supplementary</td>
//       <td style="padding: 12px 15px; color: #34495e;">sum to 180° &nbsp;(or π)</td>
//       <td style="padding: 12px 15px; color: #34495e;">40° &amp; 140°; &nbsp;π ⁄ 6 &amp; 5π ⁄ 6</td>
//       <td style="padding: 12px 15px; color: #34495e;">equal sines, opposite cosines: sin θ = sin(180° − θ)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — summary: capstone of the key formulas on this page
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Quantity</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//       <th style="${tableHeaders.summary}">Required unit for θ</th>
//       <th style="${tableHeaders.summary}">Origin / note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Degrees → radians</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ<sub>rad</sub> = θ<sub>deg</sub> × π ⁄ 180</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">from 180° = π</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Radians → degrees</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ<sub>deg</sub> = θ<sub>rad</sub> × 180 ⁄ π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of the above</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Arc length</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">s = r θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radians</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct from θ = s ⁄ r</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sector area</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = ½ r<sup>2</sup> θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radians</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fraction θ ⁄ 2π of πr<sup>2</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sector area &nbsp;(alt.)</td>
//       <td style="padding: 12px 15px; color: #34495e;">A = ½ r s</td>
//       <td style="padding: 12px 15px; color: #34495e;">— &nbsp;(uses s, not θ)</td>
//       <td style="padding: 12px 15px; color: #34495e;">substitute s = rθ into the formula above</td>
//     </tr>
//   </tbody>
// </table>
// `

// //     const sectionsContent={
// //       obj0: {
// //     title: `Key Terms`,
// //     content: `
// // ## Units
 
// // - [Degree](!/trigonometry/definitions#degree) — $\\frac{1}{360}$ of a full rotation
// // - [Radian](!/trigonometry/definitions#radian) — the angle subtended by an arc equal in length to the radius
 
// // ## Angle Anatomy
 
// // - [Angle](!/trigonometry/definitions#angle) — rotation between two rays sharing a common endpoint
// // - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray
// // - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation
// // - [Positive Angle](!/trigonometry/definitions#positive_angle) — counterclockwise rotation
// // - [Negative Angle](!/trigonometry/definitions#negative_angle) — clockwise rotation
// // - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
 
// // ## Circle Measurements
 
// // - [Arc Length](!/trigonometry/definitions#arc_length) — distance along a circular arc: $s = r\\theta$
// // - [Central Angle](!/trigonometry/definitions#central_angle) — an angle with vertex at the center of a circle
// // - [Sector](!/trigonometry/definitions#sector) — region between two radii and their arc
 
// // ## Angle Relationships
 
// // - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — angles that share the same terminal side
// // - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// // - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// // ## Formulas Used

// // ## Measurement & Conversion
 
// // - [Degree-Radian Conversion](!/trigonometry/formulas#degree-radian_conversion) — $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$
// // - [Arc Length](!/trigonometry/formulas#arc_length) — $s = r\\theta$
// // - [Sector Area](!/trigonometry/formulas#sector_area) — $A = \\frac{1}{2}r^2\\theta$
 
// // ## Supplement & Shift Identities
 
// // - [Sine Supplement Identity](!/trigonometry/formulas#sine_supplement_identity) — $\\sin(\\pi - \\theta) = \\sin\\theta$
// // - [Cosine Supplement Identity](!/trigonometry/formulas#cosine_supplement_identity) — $\\cos(\\pi - \\theta) = -\\cos\\theta$
// // - [Tangent Supplement Identity](!/trigonometry/formulas#tangent_supplement_identity) — $\\tan(\\pi - \\theta) = -\\tan\\theta$


// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
// //     link: '',
// //   },

   

// //      obj1: {
// //     title: `Degree Measurement`,
// //     content: `A degree is $\\frac{1}{360}$ of a full rotation. The number 360 has no deep geometric significance — it persists because it is highly divisible (by 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, and more), which makes it convenient for subdividing rotations into equal parts without fractions. A right angle is $90°$, a straight angle is $180°$, and a complete rotation returns to the starting position at $360°$.

// // For precision beyond whole degrees, two conventions exist. The older system uses minutes and seconds of arc: $1° = 60'$ (sixty minutes) and $1' = 60''$ (sixty seconds). A measurement like $41°24'36''$ is common in navigation, cartography, and astronomy. The modern alternative is decimal degrees — for example, $41.41°$ — which is simpler for computation. Converting between the two is arithmetic: divide the minutes by 60 and the seconds by 3600, then add.

// // Degrees are intuitive and widely understood outside of mathematics. Compass bearings, latitude and longitude, architectural plans, and most geometric software use degrees as the default. Within trigonometry, degrees remain useful for visualizing angles and for problems stated in everyday terms. Their limitation appears when formulas demand a unit tied to the geometry of the circle — which is precisely what radians provide.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Radian Measurement`,
// //     content: `A radian is defined by a direct geometric relationship: it is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. If a circle has radius $r$ and an arc of length $s$ is marked along its circumference, the central angle $\\theta$ in radians is:

// // $$\\theta = \\frac{s}{r}$$

// // Because both $s$ and $r$ are lengths, their ratio is dimensionless — radians carry no physical unit. This is not a technicality; it is the reason radians integrate seamlessly into formulas where degrees would introduce unwanted conversion factors.

// // A full circumference has length $2\\pi r$, so a full rotation corresponds to $\\frac{2\\pi r}{r} = 2\\pi$ radians. A half rotation is $\\pi$ radians, a quarter rotation is $\\frac{\\pi}{2}$, and so on. One radian is approximately $57.296°$ — a fact occasionally useful for quick estimation, though exact values in terms of $\\pi$ are always preferred in mathematical work.

// // The radian is not an arbitrary alternative to degrees. It is the angle measure that makes the core formulas of trigonometry and calculus as clean as possible. Arc length becomes $s = r\\theta$ with no extra constants. Sector area becomes $A = \\frac{1}{2}r^2\\theta$. The Taylor series $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ holds only for $x$ in radians. The small-angle approximation $\\sin(\\theta) \\approx \\theta$ for $\\theta$ near zero — essential in physics and engineering — relies on radian measure. Every simplification that makes trigonometric calculus workable traces back to defining angle through the ratio of arc to radius.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Converting Between Degrees and Radians`,
// //     content: `The two systems are linked by a single relationship: a half rotation is simultaneously $180°$ and $\\pi$ radians. Every conversion follows from this.

// // To convert degrees to radians, multiply by $\\frac{\\pi}{180}$:

// // $$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$$

// // To convert radians to degrees, multiply by $\\frac{180}{\\pi}$:

// // $$\\theta_{\\text{deg}} = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}$$

// // The standard angles that appear throughout trigonometry should be known in both units without computation:

// // - $30° = \\frac{\\pi}{6}$
// // - $45° = \\frac{\\pi}{4}$
// // - $60° = \\frac{\\pi}{3}$
// // - $90° = \\frac{\\pi}{2}$
// // - $120° = \\frac{2\\pi}{3}$
// // - $135° = \\frac{3\\pi}{4}$
// // - $150° = \\frac{5\\pi}{6}$
// // - $180° = \\pi$
// // - $210° = \\frac{7\\pi}{6}$
// // - $240° = \\frac{4\\pi}{3}$
// // - $270° = \\frac{3\\pi}{2}$
// // - $300° = \\frac{5\\pi}{3}$
// // - $315° = \\frac{7\\pi}{4}$
// // - $330° = \\frac{11\\pi}{6}$
// // - $360° = 2\\pi$

// // These values all follow a pattern: they are multiples of $\\frac{\\pi}{6}$ and $\\frac{\\pi}{4}$. Recognizing this pattern eliminates the need for memorization through brute force — the structure itself carries the information. These angles recur on the [unit circle](!/trigonometry/unit-circle), in the evaluation of [trigonometric functions](!/trigonometry/functions), and throughout the solving of [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Arc Length`,
// //     content: `When an angle $\\theta$ (in radians) is subtended at the center of a circle with radius $r$, the length of the intercepted arc is:

// // $$s = r\\theta$$

// // This formula is a direct consequence of the radian definition. Since $\\theta = \\frac{s}{r}$, multiplying both sides by $r$ gives $s = r\\theta$. No conversion constant is needed — the formula works cleanly because radians are a ratio, not an imposed unit.

// // If the angle is given in degrees, the formula requires adjustment:

// // $$s = \\frac{\\theta}{360} \\times 2\\pi r = \\frac{\\pi r \\theta}{180}$$

// // The additional factors are the price of using a unit not inherently tied to the circle. This is one of the clearest practical demonstrations of why radians simplify computation.

// // Arc length problems typically involve three quantities — $s$, $r$, and $\\theta$ — and any one of them can be found given the other two. A common variation asks for the angle subtended by a known arc on a known circle: $\\theta = \\frac{s}{r}$. Another asks for the radius of a circle given an arc length and central angle: $r = \\frac{s}{\\theta}$. In each case, the formula remains $s = r\\theta$ with $\\theta$ in radians.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Sector Area`,
// //     content: `A sector is the region enclosed by two radii and the arc between them — a "pie slice" of the circle. Its area is a fraction of the full circle's area, proportional to the central angle:

// // $$A = \\frac{1}{2}r^2\\theta$$

// // where $\\theta$ is in radians. The derivation is straightforward: the sector represents $\\frac{\\theta}{2\\pi}$ of the full circle, and the full circle has area $\\pi r^2$, so:

// // $$A = \\frac{\\theta}{2\\pi} \\times \\pi r^2 = \\frac{1}{2}r^2\\theta$$

// // If the angle is given in degrees:

// // $$A = \\frac{\\theta}{360} \\times \\pi r^2$$

// // As with arc length, the radian version is simpler and is the standard in mathematical work. Problems involving sector area follow the same pattern as arc length: three quantities ($A$, $r$, $\\theta$), any one computable from the other two. A typical application is finding the area swept by a rotating object — a windshield wiper, a radar beam, a door opening through a measured angle.

// // The relationship between arc length and sector area is worth noting: $A = \\frac{1}{2}rs$, obtained by substituting $s = r\\theta$ into the sector area formula. This parallels the triangle area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$, with the arc length playing the role of the base and the radius playing the role of the height. For very small angles, the sector closely approximates a triangle, and this analogy becomes nearly exact.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Standard Position of an Angle`,
// //     content: `In trigonometry, angles are placed on the coordinate plane in a standardized way. An angle is in standard position when its vertex is at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray that results from rotating the initial side through the given angle. This convention fixes a reference frame for all trigonometric evaluation: every angle, regardless of its measure, has a definite position on the plane and a definite intersection with the [unit circle](!/trigonometry/unit-circle).

// // The direction of rotation determines the sign of the angle. Counterclockwise rotation produces a positive angle; clockwise rotation produces a negative angle. The angle $90°$ is a quarter turn counterclockwise, while $-90°$ is a quarter turn clockwise. Both terminate at the same position on the coordinate plane — along the negative or positive $y$-axis respectively — but they are different angles with different trigonometric interpretations: $\\sin(90°) = 1$ while $\\sin(-90°) = -1$.

// // There is no restriction on the size of an angle. A rotation of $450°$ passes through a full rotation ($360°$) and continues another $90°$, terminating at the same position as $90°$. A rotation of $-270°$ goes $270°$ clockwise, also terminating at the $90°$ position. These are coterminal angles — different rotations that share the same terminal side.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Coterminal Angles`,
// //     content: `Two angles are coterminal if their terminal sides coincide when both are placed in standard position. This happens whenever the angles differ by a full rotation — that is, by $360°$ or $2\\pi$ radians. More generally, angles $\\theta$ and $\\theta + 360°n$ (or $\\theta + 2\\pi n$) are coterminal for any integer $n$.

// // Every angle has infinitely many coterminal partners. The angle $50°$ is coterminal with $410°$, $770°$, $-310°$, $-670°$, and so on. In radian terms, $\\frac{\\pi}{3}$ is coterminal with $\\frac{\\pi}{3} + 2\\pi = \\frac{7\\pi}{3}$, with $\\frac{\\pi}{3} - 2\\pi = -\\frac{5\\pi}{3}$, and with any expression of the form $\\frac{\\pi}{3} + 2\\pi n$.

// // Coterminal angles produce identical trigonometric values. Since the terminal side determines the intersection point with the [unit circle](!/trigonometry/unit-circle), and the coordinates of that point define sine and cosine, all coterminal angles yield the same sine, cosine, tangent, and so on. This is the geometric source of periodicity: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ because adding $2\\pi$ brings the terminal side back to where it started.

// // A standard task is finding the coterminal angle within $[0°, 360°)$ or $[0, 2\\pi)$. This amounts to dividing by $360°$ (or $2\\pi$) and taking the remainder. For example, $\\theta = 850°$: dividing $850$ by $360$ gives quotient 2 with remainder $130$, so the coterminal angle in $[0°, 360°)$ is $130°$. For negative angles, add full rotations until the result falls in the desired range: $\\theta = -200°$ becomes $-200° + 360° = 160°$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Complementary and Supplementary Angles`,
// //     content: `Two angles are complementary if they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). Two angles are supplementary if they sum to $180°$ (or $\\pi$ radians). These relationships appear constantly in trigonometry, geometry, and the analysis of triangles.

// // In a right triangle, the two acute angles are always complementary — they must sum to $90°$ because the three angles of any triangle sum to $180°$ and one angle is already $90°$. This geometric fact is the origin of the cofunction relationships in [right triangle trigonometry](!/trigonometry/right-triangle): $\\sin(\\theta) = \\cos(90° - \\theta)$, $\\tan(\\theta) = \\cot(90° - \\theta)$, and $\\sec(\\theta) = \\csc(90° - \\theta)$. The complement of an angle swaps each trigonometric function with its cofunction — a pattern formalized in the cofunction [identities](!/trigonometry/identities).

// // Supplementary angles arise naturally in the context of the [unit circle](!/trigonometry/unit-circle). The angles $\\theta$ and $180° - \\theta$ are supplementary, and their reference angles are equal. This produces a useful relationship: $\\sin(\\theta) = \\sin(180° - \\theta)$ and $\\cos(\\theta) = -\\cos(180° - \\theta)$. In other words, supplementary angles have equal sines but opposite cosines — a fact that plays a direct role in solving [trigonometric equations](!/trigonometry/equations) and in analyzing the ambiguous case of the [Law of Sines](!/trigonometry/sines-cosines-law).

// // For example, the angles $40°$ and $50°$ are complementary ($40° + 50° = 90°$), while $40°$ and $140°$ are supplementary ($40° + 140° = 180°$). The complement of $\\frac{\\pi}{6}$ is $\\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$. The supplement of $\\frac{\\pi}{6}$ is $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$. Recognizing these pairs accelerates computation across the subject.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //     obj9:{
// //       title:`Summary: The Page's Key Formulas`,
// //       content:`Five formulas carry most of the practical weight on this page — two conversions, two area/length formulas keyed by radian measure, and one alternative form linking arc length to sector area. The capstone table below collects all five with the required unit for the angle and the derivation each rests on.`,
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
//       obj0: {
//     title: `Key Terms`,
//     content: `
// ## Units
 
// - [Degree](!/trigonometry/definitions#degree) — $\\frac{1}{360}$ of a full rotation
// - [Radian](!/trigonometry/definitions#radian) — the angle subtended by an arc equal in length to the radius
 
// ## Angle Anatomy
 
// - [Angle](!/trigonometry/definitions#angle) — rotation between two rays sharing a common endpoint
// - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray
// - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation
// - [Positive Angle](!/trigonometry/definitions#positive_angle) — counterclockwise rotation
// - [Negative Angle](!/trigonometry/definitions#negative_angle) — clockwise rotation
// - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
 
// ## Circle Measurements
 
// - [Arc Length](!/trigonometry/definitions#arc_length) — distance along a circular arc: $s = r\\theta$
// - [Central Angle](!/trigonometry/definitions#central_angle) — an angle with vertex at the center of a circle
// - [Sector](!/trigonometry/definitions#sector) — region between two radii and their arc
 
// ## Angle Relationships
 
// - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — angles that share the same terminal side
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// ## Formulas Used

// ## Measurement & Conversion
 
// - [Degree-Radian Conversion](!/trigonometry/formulas#degree-radian_conversion) — $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$
// - [Arc Length](!/trigonometry/formulas#arc_length) — $s = r\\theta$
// - [Sector Area](!/trigonometry/formulas#sector_area) — $A = \\frac{1}{2}r^2\\theta$
 
// ## Supplement & Shift Identities
 
// - [Sine Supplement Identity](!/trigonometry/formulas#sine_supplement_identity) — $\\sin(\\pi - \\theta) = \\sin\\theta$
// - [Cosine Supplement Identity](!/trigonometry/formulas#cosine_supplement_identity) — $\\cos(\\pi - \\theta) = -\\cos\\theta$
// - [Tangent Supplement Identity](!/trigonometry/formulas#tangent_supplement_identity) — $\\tan(\\pi - \\theta) = -\\tan\\theta$


// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

   

//      obj1: {
//     title: `Degree Measurement`,
//     content: `A degree is $\\frac{1}{360}$ of a full rotation. The number 360 has no deep geometric significance — it persists because it is highly divisible (by 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, and more), which makes it convenient for subdividing rotations into equal parts without fractions. A right angle is $90°$, a straight angle is $180°$, and a complete rotation returns to the starting position at $360°$.

// For precision beyond whole degrees, two conventions exist. The older system uses minutes and seconds of arc: $1° = 60'$ (sixty minutes) and $1' = 60''$ (sixty seconds). A measurement like $41°24'36''$ is common in navigation, cartography, and astronomy. The modern alternative is decimal degrees — for example, $41.41°$ — which is simpler for computation. Converting between the two is arithmetic: divide the minutes by 60 and the seconds by 3600, then add.

// Degrees are intuitive and widely understood outside of mathematics. Compass bearings, latitude and longitude, architectural plans, and most geometric software use degrees as the default. Within trigonometry, degrees remain useful for visualizing angles and for problems stated in everyday terms. Their limitation appears when formulas demand a unit tied to the geometry of the circle — which is precisely what radians provide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Radian Measurement`,
//     content: `A radian is defined by a direct geometric relationship: it is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. If a circle has radius $r$ and an arc of length $s$ is marked along its circumference, the central angle $\\theta$ in radians is:

// $$\\theta = \\frac{s}{r}$$

// Because both $s$ and $r$ are lengths, their ratio is dimensionless — radians carry no physical unit. This is not a technicality; it is the reason radians integrate seamlessly into formulas where degrees would introduce unwanted conversion factors.

// A full circumference has length $2\\pi r$, so a full rotation corresponds to $\\frac{2\\pi r}{r} = 2\\pi$ radians. A half rotation is $\\pi$ radians, a quarter rotation is $\\frac{\\pi}{2}$, and so on. One radian is approximately $57.296°$ — a fact occasionally useful for quick estimation, though exact values in terms of $\\pi$ are always preferred in mathematical work.

// The radian is not an arbitrary alternative to degrees. It is the angle measure that makes the core formulas of trigonometry and calculus as clean as possible. Arc length becomes $s = r\\theta$ with no extra constants. Sector area becomes $A = \\frac{1}{2}r^2\\theta$. The Taylor series $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ holds only for $x$ in radians. The small-angle approximation $\\sin(\\theta) \\approx \\theta$ for $\\theta$ near zero — essential in physics and engineering — relies on radian measure. Every simplification that makes trigonometric calculus workable traces back to defining angle through the ratio of arc to radius.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },

//   notation: {
//     title: `Angle Measure Notation`,
//     lead: `Two unit systems, three kinds of marks: the Greek letters angles answer to, the degree circle with its base-60 primes, and the convention that radians are written by writing nothing at all.`,
//     inherited: `The function abbreviations $\\sin$, $\\cos$, $\\tan$ are owned by the [right triangle page](!/trigonometry/right-triangle#notation); $\\pi$ needs no introduction — the identity $180° = \\pi$ of **Converting Between Degrees and Radians** below does the work.`,
//     entries: [
//       {
//         id: 'greek-letters',
//         tex: `$\\theta$ · $\\alpha$ · $\\beta$`,
//         read: `theta; alpha, beta`,
//         means: `Greek letters are the angle dress code: $\\theta$ is the default unknown angle, $\\alpha$ and $\\beta$ take over when two angles share a figure, $\\phi$ steps in once $\\theta$ is spoken for. Latin letters stay on lengths — the split keeps sides and angles visually apart.`,
//         cases: `In [triangle solving](!/trigonometry/sines-cosines-law) the convention sharpens: capital $A$, $B$, $C$ for angles, lowercase $a$, $b$, $c$ for the sides facing them.`,
//         confusedWith: `A zero. Handwritten $\\theta$ with a weak crossbar collapses into $0$ — and an equation like $\\theta = 0$ contains both, one Greek, one digit.`,
//         sameGlyphElsewhere: `$\\theta$ is also the standing name for the [argument of a complex number](!/complex-numbers/trigonometric-form#notation) — the same letter exported with the same angle job.`,
//       },
//       {
//         id: 'degree-dms',
//         tex: `$41°24'36''$`,
//         read: `forty-one degrees, twenty-four minutes, thirty-six seconds`,
//         means: `The degree circle with its base-60 subdivisions: $1° = 60'$, $1' = 60''$ — **Degree Measurement** above. Two spellings compete for precision: DMS in navigation, cartography and astronomy; decimal degrees ($41.41°$) wherever computation rules.`,
//         cases: `The mark binds to the number, not the variable — $\\theta = 45°$, never $\\theta° = 45$; coordinates read DMS by tradition (latitude $41°24'$ N) while software wants the decimal form.`,
//         confusedWith: `Calculus primes. The minute stroke is the same mark as the [derivative prime](!/calculus/derivatives/function#notation) $f'$, and $''$ doubles as the second derivative — what stands before it (a number vs a function) is the only separator; feet and inches borrow the same two strokes.`,
//       },
//       {
//         id: 'bare-radians',
//         tex: `$\\sin 2$ vs $\\sin 2°$`,
//         read: `sine of two — radians implied`,
//         means: `The invisible unit: a bare number means radians — dimensionless by construction, as **Radian Measurement** above shows, so nothing needs writing. $\\sin 2$ and $\\sin 2°$ are different numbers ($0.909$ versus $0.035$).`,
//         cases: `Exact work speaks in $\\pi$-multiples — $\\frac{\\pi}{6}$, $\\frac{3\\pi}{4}$, the dialect of the [unit circle](!/trigonometry/unit-circle); an explicit "rad" appears mainly in physics ($\\omega = 3$ rad/s), where dimensional bookkeeping demands it.`,
//         confusedWith: `Calculator state. On paper the notation carries the unit; in the machine only the mode setting does — a degree-mode $\\sin 2$ is silently wrong, with no error message to catch it.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//   obj3: {
//     title: `Converting Between Degrees and Radians`,
//     content: `The two systems are linked by a single relationship: a half rotation is simultaneously $180°$ and $\\pi$ radians. Every conversion follows from this.

// To convert degrees to radians, multiply by $\\frac{\\pi}{180}$:

// @academic[formula_callout:Degree-Radian Conversion
// $$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$$
// /trigonometry/formulas#degree-radian_conversion]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// To convert radians to degrees, multiply by $\\frac{180}{\\pi}$:

// $$\\theta_{\\text{deg}} = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}$$

// The standard angles that appear throughout trigonometry should be known in both units without computation:

// - $30° = \\frac{\\pi}{6}$
// - $45° = \\frac{\\pi}{4}$
// - $60° = \\frac{\\pi}{3}$
// - $90° = \\frac{\\pi}{2}$
// - $120° = \\frac{2\\pi}{3}$
// - $135° = \\frac{3\\pi}{4}$
// - $150° = \\frac{5\\pi}{6}$
// - $180° = \\pi$
// - $210° = \\frac{7\\pi}{6}$
// - $240° = \\frac{4\\pi}{3}$
// - $270° = \\frac{3\\pi}{2}$
// - $300° = \\frac{5\\pi}{3}$
// - $315° = \\frac{7\\pi}{4}$
// - $330° = \\frac{11\\pi}{6}$
// - $360° = 2\\pi$

// These values all follow a pattern: they are multiples of $\\frac{\\pi}{6}$ and $\\frac{\\pi}{4}$. Recognizing this pattern eliminates the need for memorization through brute force — the structure itself carries the information. These angles recur on the [unit circle](!/trigonometry/unit-circle), in the evaluation of [trigonometric functions](!/trigonometry/functions), and throughout the solving of [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Arc Length`,
//     content: `When an angle $\\theta$ (in radians) is subtended at the center of a circle with radius $r$, the length of the intercepted arc is:

// @academic[formula_callout:Arc Length
// $$s = r\\theta$$
// /trigonometry/formulas#arc_length]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// This formula is a direct consequence of the radian definition. Since $\\theta = \\frac{s}{r}$, multiplying both sides by $r$ gives $s = r\\theta$. No conversion constant is needed — the formula works cleanly because radians are a ratio, not an imposed unit.

// If the angle is given in degrees, the formula requires adjustment:

// $$s = \\frac{\\theta}{360} \\times 2\\pi r = \\frac{\\pi r \\theta}{180}$$

// The additional factors are the price of using a unit not inherently tied to the circle. This is one of the clearest practical demonstrations of why radians simplify computation.

// Arc length problems typically involve three quantities — $s$, $r$, and $\\theta$ — and any one of them can be found given the other two. A common variation asks for the angle subtended by a known arc on a known circle: $\\theta = \\frac{s}{r}$. Another asks for the radius of a circle given an arc length and central angle: $r = \\frac{s}{\\theta}$. In each case, the formula remains $s = r\\theta$ with $\\theta$ in radians.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Sector Area`,
//     content: `A sector is the region enclosed by two radii and the arc between them — a "pie slice" of the circle. Its area is a fraction of the full circle's area, proportional to the central angle:

// @academic[formula_callout:Sector Area
// $$A = \\frac{1}{2}r^2\\theta$$
// /trigonometry/formulas#sector_area]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// where $\\theta$ is in radians. The derivation is straightforward: the sector represents $\\frac{\\theta}{2\\pi}$ of the full circle, and the full circle has area $\\pi r^2$, so:

// $$A = \\frac{\\theta}{2\\pi} \\times \\pi r^2 = \\frac{1}{2}r^2\\theta$$

// If the angle is given in degrees:

// $$A = \\frac{\\theta}{360} \\times \\pi r^2$$

// As with arc length, the radian version is simpler and is the standard in mathematical work. Problems involving sector area follow the same pattern as arc length: three quantities ($A$, $r$, $\\theta$), any one computable from the other two. A typical application is finding the area swept by a rotating object — a windshield wiper, a radar beam, a door opening through a measured angle.

// The relationship between arc length and sector area is worth noting: $A = \\frac{1}{2}rs$, obtained by substituting $s = r\\theta$ into the sector area formula. This parallels the triangle area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$, with the arc length playing the role of the base and the radius playing the role of the height. For very small angles, the sector closely approximates a triangle, and this analogy becomes nearly exact.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Standard Position of an Angle`,
//     content: `In trigonometry, angles are placed on the coordinate plane in a standardized way. An angle is in standard position when its vertex is at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray that results from rotating the initial side through the given angle. This convention fixes a reference frame for all trigonometric evaluation: every angle, regardless of its measure, has a definite position on the plane and a definite intersection with the [unit circle](!/trigonometry/unit-circle).

// The direction of rotation determines the sign of the angle. Counterclockwise rotation produces a positive angle; clockwise rotation produces a negative angle. The angle $90°$ is a quarter turn counterclockwise, while $-90°$ is a quarter turn clockwise. Both terminate at the same position on the coordinate plane — along the negative or positive $y$-axis respectively — but they are different angles with different trigonometric interpretations: $\\sin(90°) = 1$ while $\\sin(-90°) = -1$.

// There is no restriction on the size of an angle. A rotation of $450°$ passes through a full rotation ($360°$) and continues another $90°$, terminating at the same position as $90°$. A rotation of $-270°$ goes $270°$ clockwise, also terminating at the $90°$ position. These are coterminal angles — different rotations that share the same terminal side.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Coterminal Angles`,
//     content: `Two angles are coterminal if their terminal sides coincide when both are placed in standard position. This happens whenever the angles differ by a full rotation — that is, by $360°$ or $2\\pi$ radians. More generally, angles $\\theta$ and $\\theta + 360°n$ (or $\\theta + 2\\pi n$) are coterminal for any integer $n$.

// Every angle has infinitely many coterminal partners. The angle $50°$ is coterminal with $410°$, $770°$, $-310°$, $-670°$, and so on. In radian terms, $\\frac{\\pi}{3}$ is coterminal with $\\frac{\\pi}{3} + 2\\pi = \\frac{7\\pi}{3}$, with $\\frac{\\pi}{3} - 2\\pi = -\\frac{5\\pi}{3}$, and with any expression of the form $\\frac{\\pi}{3} + 2\\pi n$.

// Coterminal angles produce identical trigonometric values. Since the terminal side determines the intersection point with the [unit circle](!/trigonometry/unit-circle), and the coordinates of that point define sine and cosine, all coterminal angles yield the same sine, cosine, tangent, and so on. This is the geometric source of periodicity: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ because adding $2\\pi$ brings the terminal side back to where it started.

// A standard task is finding the coterminal angle within $[0°, 360°)$ or $[0, 2\\pi)$. This amounts to dividing by $360°$ (or $2\\pi$) and taking the remainder. For example, $\\theta = 850°$: dividing $850$ by $360$ gives quotient 2 with remainder $130$, so the coterminal angle in $[0°, 360°)$ is $130°$. For negative angles, add full rotations until the result falls in the desired range: $\\theta = -200°$ becomes $-200° + 360° = 160°$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Complementary and Supplementary Angles`,
//     content: `Two angles are complementary if they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). Two angles are supplementary if they sum to $180°$ (or $\\pi$ radians). These relationships appear constantly in trigonometry, geometry, and the analysis of triangles.

// In a right triangle, the two acute angles are always complementary — they must sum to $90°$ because the three angles of any triangle sum to $180°$ and one angle is already $90°$. This geometric fact is the origin of the cofunction relationships in [right triangle trigonometry](!/trigonometry/right-triangle): $\\sin(\\theta) = \\cos(90° - \\theta)$, $\\tan(\\theta) = \\cot(90° - \\theta)$, and $\\sec(\\theta) = \\csc(90° - \\theta)$. The complement of an angle swaps each trigonometric function with its cofunction — a pattern formalized in the cofunction [identities](!/trigonometry/identities).

// Supplementary angles arise naturally in the context of the [unit circle](!/trigonometry/unit-circle). The angles $\\theta$ and $\\pi - \\theta$ are supplementary, and their reference angles are equal. This produces three companion identities — supplementary angles have equal sines, opposite cosines, and opposite tangents:

// @academic[formula_callout:Sine Supplement Identity
// $$\\sin(\\pi - \\theta) = \\sin\\theta$$
// /trigonometry/formulas#sine_supplement_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Cosine Supplement Identity
// $$\\cos(\\pi - \\theta) = -\\cos\\theta$$
// /trigonometry/formulas#cosine_supplement_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// @academic[formula_callout:Tangent Supplement Identity
// $$\\tan(\\pi - \\theta) = -\\tan\\theta$$
// /trigonometry/formulas#tangent_supplement_identity]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// These facts play a direct role in solving [trigonometric equations](!/trigonometry/equations) and in analyzing the ambiguous case of the [Law of Sines](!/trigonometry/sines-cosines-law).

// For example, the angles $40°$ and $50°$ are complementary ($40° + 50° = 90°$), while $40°$ and $140°$ are supplementary ($40° + 140° = 180°$). The complement of $\\frac{\\pi}{6}$ is $\\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$. The supplement of $\\frac{\\pi}{6}$ is $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$. Recognizing these pairs accelerates computation across the subject.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     obj9:{
//       title:`Summary: The Page's Key Formulas`,
//       content:`Five formulas carry most of the practical weight on this page — two conversions, two area/length formulas keyed by radian measure, and one alternative form linking arc length to sector area. The capstone table below collects all five with the required unit for the angle and the derivation each rests on.`,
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



//   // Operation A demonstration units: frozen tool state + attached explanation
//   // panel + tool link, one frame. Rendered as content-array items.
//   const demoUnits = {
//     standardPosition: demoUnitFrame({
//       svg: angleDiagrams.types.obtuse,
//       caption: 'Standard position',
//       text: 'Vertex at the origin, initial side fixed along the positive x-axis, terminal side rotated counterclockwise into the second quadrant. Set any angle &#8212; positive, negative, or beyond a full turn &#8212; and watch it take standard position live in the',
//       href: '/trigonometry/visual-tools/angle-explorer',
//       linkText: 'angle explorer',
//     }),
//     coterminal: demoUnitFrame({
//       svg: angleDiagrams.concepts.coterminal,
//       caption: 'Coterminal pair, frozen',
//       text: 'Two opposite sweeps ending on the same terminal ray: 45&#176; counterclockwise and &#8722;315&#176; clockwise &#8212; the picture behind every coterminal pair. The',
//       href: '/trigonometry/visual-tools/angle-explorer',
//       linkText: 'angle explorer',
//       textAfterLink: ' marks the coterminal partner for any angle you set, in degrees or radians alike.',
//     }),
//   };

//   const introContent = {
//   id: "intro",
//   title: `Two Systems for Measuring Rotation`,
//   content: `Angles quantify rotation, but rotation needs a unit before it can be expressed as a number. Two systems serve this purpose throughout mathematics: degrees and radians. Degrees divide a full rotation into 360 equal parts — a convention with roots in Babylonian base-60 arithmetic and the approximate length of a solar year. Radians take a fundamentally different approach, defining an angle through the geometry of the circle itself: one radian is the angle that subtends an arc equal in length to the radius. A full rotation is $2\\pi$ radians, and the conversion between the two systems rests on the identity $180° = \\pi$ radians.

// The distinction matters far beyond notation. [Arc length](!/trigonometry/degrees-radians), sector area, and every calculus formula involving trigonometric functions assume radian input. The derivative $\\frac{d}{dx}\\sin(x) = \\cos(x)$ holds only when $x$ is in radians. For this reason, radians are the default in any mathematical context beyond basic geometry and everyday measurement. Fluency in both systems — and the ability to convert between them without hesitation — is a prerequisite for the [unit circle](!/trigonometry/unit-circle), [trigonometric functions](!/trigonometry/functions), [graphs](!/trigonometry/graphs), and everything that follows in this section.`,
// };




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj3Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//          demoUnits,
//           seoData: {
//         title: "Degrees and Radians | Learn Math Class",
//         description: "Learn degree and radian angle measurement, convert between the two systems, and apply radians to arc length and sector area formulas with clear explanations.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/degrees-radians",
//          name: "Degrees and Radians"
//       },

//        }
//     }
//    }

// export default function DegreesRadiansPage({seoData,sectionsContent , introContent, obj3Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits}) {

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

//     // obj3: prose + standard-angles aggregation table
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
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//           <div
//             key={'obj3-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj3Table }}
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
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div key={'unit-standard-position'} dangerouslySetInnerHTML={{ __html: demoUnits.standardPosition }} />,
//           `This shared reference frame is what lets every angle — however large, however negative — be compared, classified, and evaluated on equal footing.`,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
//           <div key={'unit-coterminal'} dangerouslySetInnerHTML={{ __html: demoUnits.coterminal }} />,
//           `Infinitely many names, one position: reducing an angle to its home cycle is the first simplification in nearly every trigonometric computation.`,
//         ]
//     },

//     // obj8: prose + angle-relationships aggregation table (covers obj7 + obj8)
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

//     // obj9: NEW capstone — page's key formulas
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Degrees and Radians</h1>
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
import angleDiagrams from '@/app/components/trigonometry/angle/angleExplorerDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import trigoAngleTypesDiagrams from '@/app/components/trigonometry/angle/types/trigoAngleTypesDiagrams'
import angleExplorerDiagrams from '@/app/components/trigonometry/angle/angleExplorerDiagrams'
import renderCircleArc from '@/app/utils/illustrations/trigonometry/circle/circleArc'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The two systems for measuring angles and how to move between them. The page covers degree and radian measure, converting between the two, arc length and sector area in radians, angles in standard position, coterminal angles, and complementary and supplementary angles.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="34" r="24" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><line x1="40" y1="34" x2="64" y2="34" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><line x1="40" y1="34" x2="52.0" y2="13.215390309173472" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><path d="M50 34 A10 10 0 0 0 45.0 25.3" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="56" y="29" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-style="italic">60&#176;</text><text x="40" y="72" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">180&#176; = &#960; rad</text></svg>`,
}

// FormulaSheet (tiles) 2026-11-19: replaces the table obj3Table (common angles: degrees, radians); the seventeen pairs come from the table.
const commonAngleTiles = {
  items: [
    { name: '$0^\\circ$', formula: '$0$' },
    { name: '$30^\\circ$', formula: '$\\dfrac{\\pi}{6}$' },
    { name: '$45^\\circ$', formula: '$\\dfrac{\\pi}{4}$' },
    { name: '$60^\\circ$', formula: '$\\dfrac{\\pi}{3}$' },
    { name: '$90^\\circ$', formula: '$\\dfrac{\\pi}{2}$' },
    { name: '$120^\\circ$', formula: '$\\dfrac{2\\pi}{3}$' },
    { name: '$135^\\circ$', formula: '$\\dfrac{3\\pi}{4}$' },
    { name: '$150^\\circ$', formula: '$\\dfrac{5\\pi}{6}$' },
    { name: '$180^\\circ$', formula: '$\\pi$' },
    { name: '$210^\\circ$', formula: '$\\dfrac{7\\pi}{6}$' },
    { name: '$225^\\circ$', formula: '$\\dfrac{5\\pi}{4}$' },
    { name: '$240^\\circ$', formula: '$\\dfrac{4\\pi}{3}$' },
    { name: '$270^\\circ$', formula: '$\\dfrac{3\\pi}{2}$' },
    { name: '$300^\\circ$', formula: '$\\dfrac{5\\pi}{3}$' },
    { name: '$315^\\circ$', formula: '$\\dfrac{7\\pi}{4}$' },
    { name: '$330^\\circ$', formula: '$\\dfrac{11\\pi}{6}$' },
    { name: '$360^\\circ$', formula: '$2\\pi$' },
  ],
}
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Complementary and Supplementary Angles"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Relationship","features":[{"id":"c1","name":"Condition","type":"text"},{"id":"c2","name":"Example pair","type":"text"},{"id":"c3","name":"Trigonometric consequence","type":"text"}],"items":[{"id":"r1","name":"Coterminal","values":{"c1":"differ by 360° (or 2π) — same terminal side","c2":"50°, 410°, −310°","c3":"identical sin, cos, tan, etc."}},{"id":"r2","name":"Complementary","values":{"c1":"sum to 90° (or π ⁄ 2)","c2":"40° & 50°; π ⁄ 6 & π ⁄ 3","c3":"cofunction swap: sin θ = cos(90° − θ)"}},{"id":"r3","name":"Supplementary","values":{"c1":"sum to 180° (or π)","c2":"40° & 140°; π ⁄ 6 & 5π ⁄ 6","c3":"equal sines, opposite cosines: sin θ = sin(180° − θ)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Trigonometry methods", items: [
      { skill: "Convert degrees to radians", href: "/trigonometry/methods#degrees-to-radians", desc: "An angle in degrees that a formula needs in radians: $150^\\circ$, $-45^\\circ$, $270^\\circ$.", level: "atomic" },
      { skill: "Find a coterminal angle", href: "/trigonometry/methods#coterminal-angles", desc: "An angle larger than one turn or negative, to be brought into $[0^\\circ, 360^\\circ)$ or $[0, 2\\pi)$: $765^\\circ$, $-\\frac{5\\pi}{3}$.", level: "atomic" },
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
  const { pageTheorems } = await getPageRuleData('/trigonometry/degrees-radians')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/trigonometry/degrees-radians')

  const keyWords=[
    'degrees and radians',
    'convert degrees to radians',
    'radian definition',
    'degree measurement',
    'arc length formula',
    'sector area formula',
    'standard position angle',
    'coterminal angles',
    'complementary angles trigonometry',
    'supplementary angles',
    'radians to degrees',
    's equals r theta',
    'angle measurement units',
    'radian vs degree'
  ]

// FAQ pass 2026-10-31: cut three heading questions (converting degrees to
// radians, what a radian measures, the arc length formula: each restates an
// h2). Kept radians in calculus and the bare-number convention. Added why
// 360, minutes and seconds to decimal degrees, the nautical mile (Degree
// Measurement text and fact box), degrees in one radian (one sentence under
// Radian Measurement) and the 361° day (fact box under Coterminal Angles).
const faqQuestions = {
  obj1: {
    question: "Why are radians used instead of degrees in calculus?",
    answer: "Because the derivative formulas only come out clean in radians. The derivative of sine is cosine exactly, with no extra constant, and that holds only when the angle is measured in radians. In degrees an awkward factor of π over 180 appears in every derivative and integral, propagating through everything downstream.",
    sectionId: "2"
  },
  obj2: {
    question: "Why does a bare number sometimes mean radians?",
    answer: "Because radians are the default when no unit is written, so sin 2 means the sine of 2 radians. Degrees always carry the degree symbol. On paper the notation resolves it, but a calculator only knows its mode setting, so a degree-mode calculation of sin 2 is silently wrong with no error shown.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why are there 360 degrees in a circle?",
    answer: "Mostly for convenience. The number $360$ divides evenly by 2, 3, 4, 5, 6, 8, 9, 10, 12 and more, so a full turn splits into halves, thirds, quarters or eighths without fractions. The habit goes back to Babylonian base-60 arithmetic and to a year of roughly 360 days. Nothing in the circle itself picks 360, which is why radians, read off the circle's own radius, take over in later mathematics.",
    sectionId: "1"
  },
  obj4: {
    question: "How do you convert degrees, minutes and seconds to decimal degrees?",
    answer: "Divide the minutes by 60 and the seconds by 3600, then add both to the whole degrees. So $41°24'36''$ is $41 + \\frac{24}{60} + \\frac{36}{3600} = 41 + 0.4 + 0.01 = 41.41°$. Writing it as $41.2436°$ is the usual slip: minutes and seconds count in sixtieths, like clock time, not in tenths and hundredths.",
    sectionId: "1"
  },
  obj5: {
    question: "Why is a nautical mile 1,852 metres?",
    answer: "Because it is one minute of latitude. The metre was first defined so that the quarter meridian from the North Pole to the equator measures 10,000 km. That quarter turn spans $90 \\times 60 = 5400$ minutes of arc, and 10,000 km divided by 5,400 is about 1,852 m. So a distance measured in minutes on a chart's latitude scale is directly a distance in nautical miles.",
    sectionId: "1"
  },
  obj6: {
    question: "How many degrees is one radian?",
    answer: "About $57.3°$; exactly $\\frac{180°}{\\pi} \\approx 57.296°$, from dividing $180° = \\pi$ by $\\pi$. One radian is the angle whose arc is as long as the radius, so it is a little less than $60°$: at $60°$ the straight chord equals the radius, and the curved arc is already longer than that chord.",
    sectionId: "2"
  },
  obj7: {
    question: "Does the Earth turn exactly 360° in a day?",
    answer: "No, about $360.99°$ from one noon to the next. During the day the Earth also moves about $\\frac{1}{365}$ of its orbit, roughly $1°$, so it has to turn that much further before the Sun is back in the same place in the sky. A plain $360°$ turn, measured against the stars, takes about four minutes less than 24 hours.",
    sectionId: "7"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Degrees and Radians",
      "description": "Learn how to measure angles in degrees and radians, convert between the two systems, and apply radian measure to arc length and sector area formulas.",
      "url": "https://www.learnmathclass.com/trigonometry/degrees-radians",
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
        "name": "Degrees and Radians"
      },
      "teaches": [
        "Degree measurement and its conventions",
        "Radian definition as arc length divided by radius",
        "Converting between degrees and radians",
        "Arc length formula s = rθ",
        "Sector area formula A = ½r²θ",
        "Standard position of an angle on the coordinate plane",
        "Coterminal angles and periodicity",
        "Complementary and supplementary angle relationships"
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
          "name": "Degrees and Radians",
          "item": "https://www.learnmathclass.com/trigonometry/degrees-radians"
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

  // obj3 — aggregation: standard angles in degrees ↔ radians
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Degrees</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Radians</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">30°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">45°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">60°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">90°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">120°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2π ⁄ 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">135°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π ⁄ 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">150°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">180°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">210°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π ⁄ 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">225°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">240°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4π ⁄ 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">270°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3π ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">300°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5π ⁄ 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">315°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7π ⁄ 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">330°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">11π ⁄ 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">360°</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">2π</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: three angle relationships (coterminal, complementary, supplementary)
  // Placed at end of obj8 since it synthesizes obj7 (coterminal) and obj8 (comp/supp)
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Relationship</th>
      <th style="${tableHeaders.aggregation}">Condition</th>
      <th style="${tableHeaders.aggregation}">Example pair</th>
      <th style="${tableHeaders.aggregation}">Trigonometric consequence</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coterminal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">differ by 360° &nbsp;(or 2π) &nbsp;— same terminal side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">50°, 410°, −310°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identical sin, cos, tan, etc.</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complementary</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum to 90° &nbsp;(or π ⁄ 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">40° &amp; 50°; &nbsp;π ⁄ 6 &amp; π ⁄ 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cofunction swap: sin θ = cos(90° − θ)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Supplementary</td>
      <td style="padding: 12px 15px; color: #34495e;">sum to 180° &nbsp;(or π)</td>
      <td style="padding: 12px 15px; color: #34495e;">40° &amp; 140°; &nbsp;π ⁄ 6 &amp; 5π ⁄ 6</td>
      <td style="padding: 12px 15px; color: #34495e;">equal sines, opposite cosines: sin θ = sin(180° − θ)</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary: capstone of the key formulas on this page
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Quantity</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Required unit for θ</th>
      <th style="${tableHeaders.summary}">Origin / note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Degrees → radians</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ<sub>rad</sub> = θ<sub>deg</sub> × π ⁄ 180</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">from 180° = π</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Radians → degrees</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ<sub>deg</sub> = θ<sub>rad</sub> × 180 ⁄ π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of the above</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Arc length</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">s = r θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radians</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct from θ = s ⁄ r</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sector area</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = ½ r<sup>2</sup> θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">radians</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fraction θ ⁄ 2π of πr<sup>2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Sector area &nbsp;(alt.)</td>
      <td style="padding: 12px 15px; color: #34495e;">A = ½ r s</td>
      <td style="padding: 12px 15px; color: #34495e;">— &nbsp;(uses s, not θ)</td>
      <td style="padding: 12px 15px; color: #34495e;">substitute s = rθ into the formula above</td>
    </tr>
  </tbody>
</table>
`

//     const sectionsContent={
//       obj0: {
//     title: `Key Terms`,
//     content: `
// ## Units
 
// - [Degree](!/trigonometry/definitions#degree) — $\\frac{1}{360}$ of a full rotation
// - [Radian](!/trigonometry/definitions#radian) — the angle subtended by an arc equal in length to the radius
 
// ## Angle Anatomy
 
// - [Angle](!/trigonometry/definitions#angle) — rotation between two rays sharing a common endpoint
// - [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray
// - [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation
// - [Positive Angle](!/trigonometry/definitions#positive_angle) — counterclockwise rotation
// - [Negative Angle](!/trigonometry/definitions#negative_angle) — clockwise rotation
// - [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
 
// ## Circle Measurements
 
// - [Arc Length](!/trigonometry/definitions#arc_length) — distance along a circular arc: $s = r\\theta$
// - [Central Angle](!/trigonometry/definitions#central_angle) — an angle with vertex at the center of a circle
// - [Sector](!/trigonometry/definitions#sector) — region between two radii and their arc
 
// ## Angle Relationships
 
// - [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — angles that share the same terminal side
// - [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

// ## Formulas Used

// ## Measurement & Conversion
 
// - [Degree-Radian Conversion](!/trigonometry/formulas#degree-radian_conversion) — $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$
// - [Arc Length](!/trigonometry/formulas#arc_length) — $s = r\\theta$
// - [Sector Area](!/trigonometry/formulas#sector_area) — $A = \\frac{1}{2}r^2\\theta$
 
// ## Supplement & Shift Identities
 
// - [Sine Supplement Identity](!/trigonometry/formulas#sine_supplement_identity) — $\\sin(\\pi - \\theta) = \\sin\\theta$
// - [Cosine Supplement Identity](!/trigonometry/formulas#cosine_supplement_identity) — $\\cos(\\pi - \\theta) = -\\cos\\theta$
// - [Tangent Supplement Identity](!/trigonometry/formulas#tangent_supplement_identity) — $\\tan(\\pi - \\theta) = -\\tan\\theta$


// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },

   

//      obj1: {
//     title: `Degree Measurement`,
//     content: `A degree is $\\frac{1}{360}$ of a full rotation. The number 360 has no deep geometric significance — it persists because it is highly divisible (by 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, and more), which makes it convenient for subdividing rotations into equal parts without fractions. A right angle is $90°$, a straight angle is $180°$, and a complete rotation returns to the starting position at $360°$.

// For precision beyond whole degrees, two conventions exist. The older system uses minutes and seconds of arc: $1° = 60'$ (sixty minutes) and $1' = 60''$ (sixty seconds). A measurement like $41°24'36''$ is common in navigation, cartography, and astronomy. The modern alternative is decimal degrees — for example, $41.41°$ — which is simpler for computation. Converting between the two is arithmetic: divide the minutes by 60 and the seconds by 3600, then add.

// Degrees are intuitive and widely understood outside of mathematics. Compass bearings, latitude and longitude, architectural plans, and most geometric software use degrees as the default. Within trigonometry, degrees remain useful for visualizing angles and for problems stated in everyday terms. Their limitation appears when formulas demand a unit tied to the geometry of the circle — which is precisely what radians provide.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Radian Measurement`,
//     content: `A radian is defined by a direct geometric relationship: it is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. If a circle has radius $r$ and an arc of length $s$ is marked along its circumference, the central angle $\\theta$ in radians is:

// $$\\theta = \\frac{s}{r}$$

// Because both $s$ and $r$ are lengths, their ratio is dimensionless — radians carry no physical unit. This is not a technicality; it is the reason radians integrate seamlessly into formulas where degrees would introduce unwanted conversion factors.

// A full circumference has length $2\\pi r$, so a full rotation corresponds to $\\frac{2\\pi r}{r} = 2\\pi$ radians. A half rotation is $\\pi$ radians, a quarter rotation is $\\frac{\\pi}{2}$, and so on. One radian is approximately $57.296°$ — a fact occasionally useful for quick estimation, though exact values in terms of $\\pi$ are always preferred in mathematical work.

// The radian is not an arbitrary alternative to degrees. It is the angle measure that makes the core formulas of trigonometry and calculus as clean as possible. Arc length becomes $s = r\\theta$ with no extra constants. Sector area becomes $A = \\frac{1}{2}r^2\\theta$. The Taylor series $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ holds only for $x$ in radians. The small-angle approximation $\\sin(\\theta) \\approx \\theta$ for $\\theta$ near zero — essential in physics and engineering — relies on radian measure. Every simplification that makes trigonometric calculus workable traces back to defining angle through the ratio of arc to radius.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Converting Between Degrees and Radians`,
//     content: `The two systems are linked by a single relationship: a half rotation is simultaneously $180°$ and $\\pi$ radians. Every conversion follows from this.

// To convert degrees to radians, multiply by $\\frac{\\pi}{180}$:

// $$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$$

// To convert radians to degrees, multiply by $\\frac{180}{\\pi}$:

// $$\\theta_{\\text{deg}} = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}$$

// The standard angles that appear throughout trigonometry should be known in both units without computation:

// - $30° = \\frac{\\pi}{6}$
// - $45° = \\frac{\\pi}{4}$
// - $60° = \\frac{\\pi}{3}$
// - $90° = \\frac{\\pi}{2}$
// - $120° = \\frac{2\\pi}{3}$
// - $135° = \\frac{3\\pi}{4}$
// - $150° = \\frac{5\\pi}{6}$
// - $180° = \\pi$
// - $210° = \\frac{7\\pi}{6}$
// - $240° = \\frac{4\\pi}{3}$
// - $270° = \\frac{3\\pi}{2}$
// - $300° = \\frac{5\\pi}{3}$
// - $315° = \\frac{7\\pi}{4}$
// - $330° = \\frac{11\\pi}{6}$
// - $360° = 2\\pi$

// These values all follow a pattern: they are multiples of $\\frac{\\pi}{6}$ and $\\frac{\\pi}{4}$. Recognizing this pattern eliminates the need for memorization through brute force — the structure itself carries the information. These angles recur on the [unit circle](!/trigonometry/unit-circle), in the evaluation of [trigonometric functions](!/trigonometry/functions), and throughout the solving of [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Arc Length`,
//     content: `When an angle $\\theta$ (in radians) is subtended at the center of a circle with radius $r$, the length of the intercepted arc is:

// $$s = r\\theta$$

// This formula is a direct consequence of the radian definition. Since $\\theta = \\frac{s}{r}$, multiplying both sides by $r$ gives $s = r\\theta$. No conversion constant is needed — the formula works cleanly because radians are a ratio, not an imposed unit.

// If the angle is given in degrees, the formula requires adjustment:

// $$s = \\frac{\\theta}{360} \\times 2\\pi r = \\frac{\\pi r \\theta}{180}$$

// The additional factors are the price of using a unit not inherently tied to the circle. This is one of the clearest practical demonstrations of why radians simplify computation.

// Arc length problems typically involve three quantities — $s$, $r$, and $\\theta$ — and any one of them can be found given the other two. A common variation asks for the angle subtended by a known arc on a known circle: $\\theta = \\frac{s}{r}$. Another asks for the radius of a circle given an arc length and central angle: $r = \\frac{s}{\\theta}$. In each case, the formula remains $s = r\\theta$ with $\\theta$ in radians.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Sector Area`,
//     content: `A sector is the region enclosed by two radii and the arc between them — a "pie slice" of the circle. Its area is a fraction of the full circle's area, proportional to the central angle:

// $$A = \\frac{1}{2}r^2\\theta$$

// where $\\theta$ is in radians. The derivation is straightforward: the sector represents $\\frac{\\theta}{2\\pi}$ of the full circle, and the full circle has area $\\pi r^2$, so:

// $$A = \\frac{\\theta}{2\\pi} \\times \\pi r^2 = \\frac{1}{2}r^2\\theta$$

// If the angle is given in degrees:

// $$A = \\frac{\\theta}{360} \\times \\pi r^2$$

// As with arc length, the radian version is simpler and is the standard in mathematical work. Problems involving sector area follow the same pattern as arc length: three quantities ($A$, $r$, $\\theta$), any one computable from the other two. A typical application is finding the area swept by a rotating object — a windshield wiper, a radar beam, a door opening through a measured angle.

// The relationship between arc length and sector area is worth noting: $A = \\frac{1}{2}rs$, obtained by substituting $s = r\\theta$ into the sector area formula. This parallels the triangle area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$, with the arc length playing the role of the base and the radius playing the role of the height. For very small angles, the sector closely approximates a triangle, and this analogy becomes nearly exact.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Standard Position of an Angle`,
//     content: `In trigonometry, angles are placed on the coordinate plane in a standardized way. An angle is in standard position when its vertex is at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray that results from rotating the initial side through the given angle. This convention fixes a reference frame for all trigonometric evaluation: every angle, regardless of its measure, has a definite position on the plane and a definite intersection with the [unit circle](!/trigonometry/unit-circle).

// The direction of rotation determines the sign of the angle. Counterclockwise rotation produces a positive angle; clockwise rotation produces a negative angle. The angle $90°$ is a quarter turn counterclockwise, while $-90°$ is a quarter turn clockwise. Both terminate at the same position on the coordinate plane — along the negative or positive $y$-axis respectively — but they are different angles with different trigonometric interpretations: $\\sin(90°) = 1$ while $\\sin(-90°) = -1$.

// There is no restriction on the size of an angle. A rotation of $450°$ passes through a full rotation ($360°$) and continues another $90°$, terminating at the same position as $90°$. A rotation of $-270°$ goes $270°$ clockwise, also terminating at the $90°$ position. These are coterminal angles — different rotations that share the same terminal side.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Coterminal Angles`,
//     content: `Two angles are coterminal if their terminal sides coincide when both are placed in standard position. This happens whenever the angles differ by a full rotation — that is, by $360°$ or $2\\pi$ radians. More generally, angles $\\theta$ and $\\theta + 360°n$ (or $\\theta + 2\\pi n$) are coterminal for any integer $n$.

// Every angle has infinitely many coterminal partners. The angle $50°$ is coterminal with $410°$, $770°$, $-310°$, $-670°$, and so on. In radian terms, $\\frac{\\pi}{3}$ is coterminal with $\\frac{\\pi}{3} + 2\\pi = \\frac{7\\pi}{3}$, with $\\frac{\\pi}{3} - 2\\pi = -\\frac{5\\pi}{3}$, and with any expression of the form $\\frac{\\pi}{3} + 2\\pi n$.

// Coterminal angles produce identical trigonometric values. Since the terminal side determines the intersection point with the [unit circle](!/trigonometry/unit-circle), and the coordinates of that point define sine and cosine, all coterminal angles yield the same sine, cosine, tangent, and so on. This is the geometric source of periodicity: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ because adding $2\\pi$ brings the terminal side back to where it started.

// A standard task is finding the coterminal angle within $[0°, 360°)$ or $[0, 2\\pi)$. This amounts to dividing by $360°$ (or $2\\pi$) and taking the remainder. For example, $\\theta = 850°$: dividing $850$ by $360$ gives quotient 2 with remainder $130$, so the coterminal angle in $[0°, 360°)$ is $130°$. For negative angles, add full rotations until the result falls in the desired range: $\\theta = -200°$ becomes $-200° + 360° = 160°$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Complementary and Supplementary Angles`,
//     content: `Two angles are complementary if they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). Two angles are supplementary if they sum to $180°$ (or $\\pi$ radians). These relationships appear constantly in trigonometry, geometry, and the analysis of triangles.

// In a right triangle, the two acute angles are always complementary — they must sum to $90°$ because the three angles of any triangle sum to $180°$ and one angle is already $90°$. This geometric fact is the origin of the cofunction relationships in [right triangle trigonometry](!/trigonometry/right-triangle): $\\sin(\\theta) = \\cos(90° - \\theta)$, $\\tan(\\theta) = \\cot(90° - \\theta)$, and $\\sec(\\theta) = \\csc(90° - \\theta)$. The complement of an angle swaps each trigonometric function with its cofunction — a pattern formalized in the cofunction [identities](!/trigonometry/identities).

// Supplementary angles arise naturally in the context of the [unit circle](!/trigonometry/unit-circle). The angles $\\theta$ and $180° - \\theta$ are supplementary, and their reference angles are equal. This produces a useful relationship: $\\sin(\\theta) = \\sin(180° - \\theta)$ and $\\cos(\\theta) = -\\cos(180° - \\theta)$. In other words, supplementary angles have equal sines but opposite cosines — a fact that plays a direct role in solving [trigonometric equations](!/trigonometry/equations) and in analyzing the ambiguous case of the [Law of Sines](!/trigonometry/sines-cosines-law).

// For example, the angles $40°$ and $50°$ are complementary ($40° + 50° = 90°$), while $40°$ and $140°$ are supplementary ($40° + 140° = 180°$). The complement of $\\frac{\\pi}{6}$ is $\\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$. The supplement of $\\frac{\\pi}{6}$ is $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$. Recognizing these pairs accelerates computation across the subject.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     obj9:{
//       title:`Summary: The Page's Key Formulas`,
//       content:`Five formulas carry most of the practical weight on this page — two conversions, two area/length formulas keyed by radian measure, and one alternative form linking arc length to sector area. The capstone table below collects all five with the required unit for the angle and the derivation each rests on.`,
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

// Concept introduction (section 2, "Radian Measurement") — template H, open
// question. Running instance: four angles measured as arc ÷ radius on
// circles of radius 1 and 3. Old obj2 text is kept in sectionsContent.obj2,
// unused; its formula box, four passages and the oneRadian demo frame with
// its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciArcTable = ciTableOpen(['angle', 'degrees', 'arc on a circle of radius 1', 'arc on a circle of radius 3', 'arc ÷ radius']) +
  ciRow(['full turn', '360°', '2π', '6π', '2π']) +
  ciRow(['half turn', '180°', 'π', '3π', 'π'], { shade: true }) +
  ciRow(['quarter turn', '90°', 'π/2', '3π/2', 'π/2']) +
  ciRow(['arc as long as the radius', 'about 57.3°', '1', '3', '1'], { shade: true, last: true, color: '#2563EB', cols: [4] }) +
  '</tbody></table>'

const sectionsContent={
      obj0: {
    title: `Key Terms`,
    content: `
## Units
 
- [Degree](!/trigonometry/definitions#degree) — $\\frac{1}{360}$ of a full rotation
- [Radian](!/trigonometry/definitions#radian) — the angle subtended by an arc equal in length to the radius
 
## Angle Anatomy
 
- [Angle](!/trigonometry/definitions#angle) — rotation between two rays sharing a common endpoint
- [Initial Side](!/trigonometry/definitions#initial_side) — the fixed starting ray
- [Terminal Side](!/trigonometry/definitions#terminal_side) — the ray after rotation
- [Positive Angle](!/trigonometry/definitions#positive_angle) — counterclockwise rotation
- [Negative Angle](!/trigonometry/definitions#negative_angle) — clockwise rotation
- [Standard Position](!/trigonometry/definitions#angle_in_standard_position) — vertex at origin, initial side on positive $x$-axis
 
## Circle Measurements
 
- [Arc Length](!/trigonometry/definitions#arc_length) — distance along a circular arc: $s = r\\theta$
- [Central Angle](!/trigonometry/definitions#central_angle) — an angle with vertex at the center of a circle
- [Sector](!/trigonometry/definitions#sector) — region between two radii and their arc
 
## Angle Relationships
 
- [Coterminal Angles](!/trigonometry/definitions#coterminal_angles) — angles that share the same terminal side
- [Complementary Angles](!/trigonometry/definitions#complementary_angles) — two angles summing to $90°$
- [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — two angles summing to $180°$

## Measurement & Conversion
 
- [Degree-Radian Conversion](!/trigonometry/formulas#degree-radian_conversion) — $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$
- [Arc Length](!/trigonometry/formulas#arc_length) — $s = r\\theta$
- [Sector Area](!/trigonometry/formulas#sector_area) — $A = \\frac{1}{2}r^2\\theta$
 
## Supplement & Shift Identities
 
- [Sine Supplement Identity](!/trigonometry/formulas#sine_supplement_identity) — $\\sin(\\pi - \\theta) = \\sin\\theta$
- [Cosine Supplement Identity](!/trigonometry/formulas#cosine_supplement_identity) — $\\cos(\\pi - \\theta) = -\\cos\\theta$
- [Tangent Supplement Identity](!/trigonometry/formulas#tangent_supplement_identity) — $\\tan(\\pi - \\theta) = -\\tan\\theta$


`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },

   

     obj1: {
    title: `Degree Measurement`,
    content: `
A degree is $\\frac{1}{360}$ of a full rotation. The number 360 has no deep geometric significance — it persists because it is highly divisible (by 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, and more), which makes it convenient for subdividing rotations into equal parts without fractions. A right angle is $90°$, a straight angle is $180°$, and a complete rotation returns to the starting position at $360°$.

For precision beyond whole degrees, two conventions exist. The older system uses minutes and seconds of arc: $1° = 60'$ (sixty minutes) and $1' = 60''$ (sixty seconds). A measurement like $41°24'36''$ is common in navigation, cartography, and astronomy. The modern alternative is decimal degrees — for example, $41.41°$ — which is simpler for computation. Converting between the two is arithmetic: divide the minutes by 60 and the seconds by 3600, then add.

@academic[pitfall,aside:true,width:35%:Reading minutes as decimal digits
Writing $41°24'36''$ as $41.2436°$ treats the minutes and seconds as decimal places. The correct value is $41 + \\frac{24}{60} + \\frac{36}{3600} = 41.41°$.
[Read more](!#pitfall-reading-minutes-as-decimal-digits)]@

A DMS reading counts the way a clock does: sixty seconds make a minute and sixty minutes make a degree. A decimal reading counts in tens, so the two forms of the same angle usually share only their whole-degree part. Before a DMS value enters a calculation, each of its three parts is turned into degrees on its own, and only then are the parts combined.

Degrees are intuitive and widely understood outside of mathematics. Compass bearings, latitude and longitude, architectural plans, and most geometric software use degrees as the default. Within trigonometry, degrees remain useful for visualizing angles and for problems stated in everyday terms. Their limitation appears when formulas demand a unit tied to the geometry of the circle — which is precisely what radians provide.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Radian Measurement`,
    content: `A radian is defined by a direct geometric relationship: it is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. If a circle has radius $r$ and an arc of length $s$ is marked along its circumference, the central angle $\\theta$ in radians is:

@academic[formula_callout:Radian Measurement
$$\\theta = \\frac{s}{r}$$]@

Because both $s$ and $r$ are lengths, their ratio is dimensionless — radians carry no physical unit. This is not a technicality; it is the reason radians integrate seamlessly into formulas where degrees would introduce unwanted conversion factors.

A full circumference has length $2\\pi r$, so a full rotation corresponds to $\\frac{2\\pi r}{r} = 2\\pi$ radians. A half rotation is $\\pi$ radians, a quarter rotation is $\\frac{\\pi}{2}$, and so on. One radian is approximately $57.296°$ — a fact occasionally useful for quick estimation, though exact values in terms of $\\pi$ are always preferred in mathematical work.

The radian is not an arbitrary alternative to degrees. It is the angle measure that makes the core formulas of trigonometry and calculus as clean as possible. Arc length becomes $s = r\\theta$ with no extra constants. Sector area becomes $A = \\frac{1}{2}r^2\\theta$. The Taylor series $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ holds only for $x$ in radians. The small-angle approximation $\\sin(\\theta) \\approx \\theta$ for $\\theta$ near zero — essential in physics and engineering — relies on radian measure. Every simplification that makes trigonometric calculus workable traces back to defining angle through the ratio of arc to radius.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Angle Measure Notation`,
    lead: `Two unit systems, three kinds of marks: the Greek letters angles answer to, the degree circle with its base-60 primes, and the convention that radians are written by writing nothing at all.`,
    inherited: `The function abbreviations $\\sin$, $\\cos$, $\\tan$ are owned by the [right triangle page](!/trigonometry/right-triangle#notation); $\\pi$ needs no introduction — the identity $180° = \\pi$ of **Converting Between Degrees and Radians** below does the work.`,
    entries: [
      {
        id: 'greek-letters',
        tex: `$\\theta$ · $\\alpha$ · $\\beta$`,
        read: `theta; alpha, beta`,
        means: `Greek letters are the angle dress code: $\\theta$ is the default unknown angle, $\\alpha$ and $\\beta$ take over when two angles share a figure, $\\phi$ steps in once $\\theta$ is spoken for. Latin letters stay on lengths — the split keeps sides and angles visually apart.`,
        cases: `In [triangle solving](!/trigonometry/sines-cosines-law) the convention sharpens: capital $A$, $B$, $C$ for angles, lowercase $a$, $b$, $c$ for the sides facing them.`,
        confusedWith: `A zero. Handwritten $\\theta$ with a weak crossbar collapses into $0$ — and an equation like $\\theta = 0$ contains both, one Greek, one digit.`,
        sameGlyphElsewhere: `$\\theta$ is also the standing name for the [argument of a complex number](!/complex-numbers/trigonometric-form#notation) — the same letter exported with the same angle job.`,
      },
      {
        id: 'degree-dms',
        tex: `$41°24'36''$`,
        read: `forty-one degrees, twenty-four minutes, thirty-six seconds`,
        means: `The degree circle with its base-60 subdivisions: $1° = 60'$, $1' = 60''$ — **Degree Measurement** above. Two spellings compete for precision: DMS in navigation, cartography and astronomy; decimal degrees ($41.41°$) wherever computation rules.`,
        cases: `The mark binds to the number, not the variable — $\\theta = 45°$, never $\\theta° = 45$; coordinates read DMS by tradition (latitude $41°24'$ N) while software wants the decimal form.`,
        confusedWith: `Calculus primes. The minute stroke is the same mark as the [derivative prime](!/calculus/derivatives/function#notation) $f'$, and $''$ doubles as the second derivative — what stands before it (a number vs a function) is the only separator; feet and inches borrow the same two strokes.`,
      },
      {
        id: 'bare-radians',
        tex: `$\\sin 2$ vs $\\sin 2°$`,
        read: `sine of two — radians implied`,
        means: `The invisible unit: a bare number means radians — dimensionless by construction, as **Radian Measurement** above shows, so nothing needs writing. $\\sin 2$ and $\\sin 2°$ are different numbers ($0.909$ versus $0.035$).`,
        cases: `Exact work speaks in $\\pi$-multiples — $\\frac{\\pi}{6}$, $\\frac{3\\pi}{4}$, the dialect of the [unit circle](!/trigonometry/unit-circle); an explicit "rad" appears mainly in physics ($\\omega = 3$ rad/s), where dimensional bookkeeping demands it.`,
        confusedWith: `Calculator state. On paper the notation carries the unit; in the machine only the mode setting does — a degree-mode $\\sin 2$ is silently wrong, with no error message to catch it.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
  obj3: {
    title: `Converting Between Degrees and Radians`,
    content: `@fact[same-sine-in-degree-and-radian-mode]@

The two systems are linked by a single relationship: a half rotation is simultaneously $180°$ and $\\pi$ radians. Every conversion follows from this.

To convert degrees to radians, multiply by $\\frac{\\pi}{180}$:

@academic[formula_callout:Degree-Radian Conversion
$$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$$
/trigonometry/formulas#degree-radian_conversion]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

To convert radians to degrees, multiply by $\\frac{180}{\\pi}$:

@academic[formula_callout:Converting Between Degrees and Radians
$$\\theta_{\\text{deg}} = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}$$]@

@academic[pitfall,aside:true,width:35%:Using the factor upside down
Converting $60°$ with $\\frac{180}{\\pi}$ gives $\\frac{10800}{\\pi} \\approx 3437.7$, far more than a full turn of $2\\pi \\approx 6.28$. The right factor is $\\frac{\\pi}{180}$: $60° = \\frac{\\pi}{3} \\approx 1.047$.
[Read more](!#pitfall-using-the-factor-upside-down)]@

The two factors are reciprocals of each other, and each is the identity $180° = \\pi$ rearranged into a fraction worth exactly $1$. Multiplying by such a fraction changes the unit without changing the angle. The unit being removed sits in the denominator, so it cancels, and the unit being introduced sits in the numerator.

The standard angles that appear throughout trigonometry should be known in both units without computation:

- $30° = \\frac{\\pi}{6}$
- $45° = \\frac{\\pi}{4}$
- $60° = \\frac{\\pi}{3}$
- $90° = \\frac{\\pi}{2}$
- $120° = \\frac{2\\pi}{3}$
- $135° = \\frac{3\\pi}{4}$
- $150° = \\frac{5\\pi}{6}$
- $180° = \\pi$
- $210° = \\frac{7\\pi}{6}$
- $240° = \\frac{4\\pi}{3}$
- $270° = \\frac{3\\pi}{2}$
- $300° = \\frac{5\\pi}{3}$
- $315° = \\frac{7\\pi}{4}$
- $330° = \\frac{11\\pi}{6}$
- $360° = 2\\pi$

These values all follow a pattern: they are multiples of $\\frac{\\pi}{6}$ and $\\frac{\\pi}{4}$. Recognizing this pattern eliminates the need for memorization through brute force — the structure itself carries the information. These angles recur on the [unit circle](!/trigonometry/unit-circle), in the evaluation of [trigonometric functions](!/trigonometry/functions), and throughout the solving of [equations](!/trigonometry/equations) and [inequalities](!/trigonometry/inequalities).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Arc Length`,
    content: `When an angle $\\theta$ (in radians) is subtended at the center of a circle with radius $r$, the length of the intercepted arc is:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

This formula is a direct consequence of the radian definition. Since $\\theta = \\frac{s}{r}$, multiplying both sides by $r$ gives $s = r\\theta$. No conversion constant is needed — the formula works cleanly because radians are a ratio, not an imposed unit.

If the angle is given in degrees, the formula requires adjustment:

@academic[formula_callout:Arc Length
$$s = \\frac{\\theta}{360} \\times 2\\pi r = \\frac{\\pi r \\theta}{180}$$]@

The additional factors are the price of using a unit not inherently tied to the circle. This is one of the clearest practical demonstrations of why radians simplify computation.

@academic[pitfall,aside:true,width:35%:Putting degrees into the arc formula
With $r = 5$ and $\\theta = 60°$, writing $s = 5 \\times 60 = 300$ gives an arc longer than the whole circumference $10\\pi \\approx 31.4$. In radians $\\theta = \\frac{\\pi}{3}$, so $s = \\frac{5\\pi}{3} \\approx 5.24$.
[Read more](!#pitfall-putting-degrees-into-the-arc-formula)]@

Arc length problems typically involve three quantities — $s$, $r$, and $\\theta$ — and any one of them can be found given the other two. A common variation asks for the angle subtended by a known arc on a known circle: $\\theta = \\frac{s}{r}$. Another asks for the radius of a circle given an arc length and central angle: $r = \\frac{s}{\\theta}$. In each case, the formula remains $s = r\\theta$ with $\\theta$ in radians.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Sector Area`,
    content: `A sector is the region enclosed by two radii and the arc between them — a "pie slice" of the circle. Its area is a fraction of the full circle's area, proportional to the central angle:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

where $\\theta$ is in radians. The derivation is straightforward: the sector represents $\\frac{\\theta}{2\\pi}$ of the full circle, and the full circle has area $\\pi r^2$, so:

@academic[formula_callout:Sector Area
$$A = \\frac{\\theta}{2\\pi} \\times \\pi r^2 = \\frac{1}{2}r^2\\theta$$]@

If the angle is given in degrees:

@academic[formula_callout:Sector Area
$$A = \\frac{\\theta}{360} \\times \\pi r^2$$]@

@academic[pitfall,aside:true,width:35%:Using the circumference for the area
For a $60°$ sector of radius $6$, writing $\\frac{60}{360} \\times 2\\pi \\cdot 6 = 2\\pi$ gives the arc length, not the area. The area uses $\\pi r^2$: $\\frac{60}{360} \\times 36\\pi = 6\\pi$.
[Read more](!#pitfall-using-the-circumference-for-the-area)]@

As with arc length, the radian version is simpler and is the standard in mathematical work. Problems involving sector area follow the same pattern as arc length: three quantities ($A$, $r$, $\\theta$), any one computable from the other two. A typical application is finding the area swept by a rotating object — a windshield wiper, a radar beam, a door opening through a measured angle.

The relationship between arc length and sector area is worth noting: $A = \\frac{1}{2}rs$, obtained by substituting $s = r\\theta$ into the sector area formula. This parallels the triangle area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$, with the arc length playing the role of the base and the radius playing the role of the height. For very small angles, the sector closely approximates a triangle, and this analogy becomes nearly exact.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Standard Position of an Angle`,
    content: `In trigonometry, angles are placed on the coordinate plane in a standardized way. An angle is in standard position when its vertex is at the origin and its initial side lies along the positive $x$-axis. The terminal side is the ray that results from rotating the initial side through the given angle. This convention fixes a reference frame for all trigonometric evaluation: every angle, regardless of its measure, has a definite position on the plane and a definite intersection with the [unit circle](!/trigonometry/unit-circle).

The direction of rotation determines the sign of the angle. Counterclockwise rotation produces a positive angle; clockwise rotation produces a negative angle. The angle $90°$ is a quarter turn counterclockwise, while $-90°$ is a quarter turn clockwise. They terminate at different positions on the coordinate plane — along the positive and negative $y$-axis respectively — and they are different angles with different trigonometric interpretations: $\\sin(90°) = 1$ while $\\sin(-90°) = -1$.

There is no restriction on the size of an angle. A rotation of $450°$ passes through a full rotation ($360°$) and continues another $90°$, terminating at the same position as $90°$. A rotation of $-270°$ goes $270°$ clockwise, also terminating at the $90°$ position. These are coterminal angles — different rotations that share the same terminal side.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Coterminal Angles`,
    content: `Two angles are coterminal if their terminal sides coincide when both are placed in standard position. This happens whenever the angles differ by a full rotation — that is, by $360°$ or $2\\pi$ radians. More generally, angles $\\theta$ and $\\theta + 360°n$ (or $\\theta + 2\\pi n$) are coterminal for any integer $n$.

Every angle has infinitely many coterminal partners. The angle $50°$ is coterminal with $410°$, $770°$, $-310°$, $-670°$, and so on. In radian terms, $\\frac{\\pi}{3}$ is coterminal with $\\frac{\\pi}{3} + 2\\pi = \\frac{7\\pi}{3}$, with $\\frac{\\pi}{3} - 2\\pi = -\\frac{5\\pi}{3}$, and with any expression of the form $\\frac{\\pi}{3} + 2\\pi n$.

`,
  contentAfterRule3: `


Since the terminal side determines the intersection point with the [unit circle](!/trigonometry/unit-circle), and the coordinates of that point define sine and cosine, all coterminal angles yield the same sine, cosine, tangent, and so on. This is the geometric source of periodicity: $\\sin(\\theta + 2\\pi) = \\sin(\\theta)$ because adding $2\\pi$ brings the terminal side back to where it started.

A standard task is finding the coterminal angle within $[0°, 360°)$ or $[0, 2\\pi)$. This amounts to dividing by $360°$ (or $2\\pi$) and taking the remainder.

@academic[example:Example
For example, $\\theta = 850°$: dividing $850$ by $360$ gives quotient 2 with remainder $130$, so the coterminal angle in $[0°, 360°)$ is $130°$. For negative angles, add full rotations until the result falls in the desired range: $\\theta = -200°$ becomes $-200° + 360° = 160°$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Complementary and Supplementary Angles`,
    content: `@fact[same-area-at-40-and-140-degrees]@

Two angles are complementary if they sum to $90°$ (or $\\frac{\\pi}{2}$ radians). Two angles are supplementary if they sum to $180°$ (or $\\pi$ radians). These relationships appear constantly in trigonometry, geometry, and the analysis of triangles.

`,
  contentAfterRule4: `

This geometric fact is the origin of the cofunction relationships in [right triangle trigonometry](!/trigonometry/right-triangle): $\\sin(\\theta) = \\cos(90° - \\theta)$, $\\tan(\\theta) = \\cot(90° - \\theta)$, and $\\sec(\\theta) = \\csc(90° - \\theta)$. The complement of an angle swaps each trigonometric function with its cofunction — a pattern formalized in the cofunction [identities](!/trigonometry/identities).

Supplementary angles arise naturally in the context of the [unit circle](!/trigonometry/unit-circle). The angles $\\theta$ and $\\pi - \\theta$ are supplementary, and their reference angles are equal. This produces three companion identities — supplementary angles have equal sines, opposite cosines, and opposite tangents:`,
  contentAfterRule4AfterRule5: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

These facts play a direct role in solving [trigonometric equations](!/trigonometry/equations) and in analyzing the ambiguous case of the [Law of Sines](!/trigonometry/sines-cosines-law).

@academic[pitfall,aside:true,width:35%:Swapping complement and supplement
Taking the complement of $35°$ as $180° - 35° = 145°$ subtracts from a straight angle. The complement is $90° - 35° = 55°$; $145°$ is the supplement.
[Read more](!#pitfall-swapping-complement-and-supplement)]@

For example, the angles $40°$ and $50°$ are complementary ($40° + 50° = 90°$), while $40°$ and $140°$ are supplementary ($40° + 140° = 180°$). The complement of $\\frac{\\pi}{6}$ is $\\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$. The supplement of $\\frac{\\pi}{6}$ is $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$. Recognizing these pairs accelerates computation across the subject.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj16: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when angles are measured, converted and used in circle formulas. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip uses an angle in the wrong unit or the wrong formula. Minutes and seconds are sixtieths, not decimal digits; degrees become radians through $\\frac{\\pi}{180}$; the arc formula $s = r\\theta$ needs $\\theta$ in radians; the area of a sector uses $\\pi r^2$, not the circumference; and a complement makes $90°$ while a supplement makes $180°$. Converting back, or checking the size of the answer against the whole circle, catches each slip.`,
    link: ``,
  },
    obj9:{
      title:`Summary: The Page's Key Formulas`,
      content:`This summary gathers the five key formulas of the page in five rows. Each row names the quantity, gives its formula and the unit the angle must be in, and adds a line on what the formula gives and where it comes from, with a link to the section that explains it.

The first two rows convert between degrees and radians in both directions, both resting on the fact that half a turn measures 180 degrees, or pi radians. The next two give the arc length and the area of a sector, and both need the angle in radians. The last row writes the sector area with the arc length in place of the angle, so it needs no angle at all.`,
      formulaSheetAfter: `Check the unit column first. The conversions work in either direction, but the arc length and sector area formulas give wrong answers when the angle is left in degrees, so convert it to radians before using them, or use the version with the arc length.`,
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

    faq: {
      title: `Degrees and Radians FAQ`,
    },
  }



  // Operation A demonstration units: frozen tool state + attached explanation
  // panel + tool link, one frame. Rendered as content-array items.
  // Authored figures. circleArc draws them; these are data only.
  // Package doc: app/utils/illustrations/trigonometry/circle/circleArc.md
  const caOneRadian = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'arc', width: 420, height: 300, cx: 180, cy: 160, r: 110, from: 0, to: 1,
    svgTitle: 'One radian is the angle whose arc equals the radius',
    tickRadii: true, tickArc: true, angleRadius: 34, angleLabel: '\u03b8 = 1', angleLabelOut: 26,
    radiusLabels: [{ text: 'r', angle: 0, at: 0.5, dy: 18 }, { text: 'r', angle: 1, at: 0.5, dx: -14, dy: -4 }],
    arcLabel: 'arc = r', arcLabelOut: 24, arcLabelDx: 10, arcLabelAnchor: 'start', arcLabelSize: 14,
    notes: [
      { text: 'when the arc is as long as the radius,', x: 210, y: 250, color: 'text', size: 13 },
      { text: 'the angle is one radian', x: 210, y: 268, color: 'text', size: 13 },
    ],
  };
  const caArcLength = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'arc', width: 448, height: 290, cx: 162, cy: 165, r: 108, from: 0, to: 1.9,
    svgTitle: 'Arc length is the radius times the angle, read off directly',
    angleRadius: 36, angleLabel: '\u03b8', angleColor: 'secondary', angleLabelOut: 22, arcWidth: 2.8,
    radiusLabels: [{ text: 'r', angle: 0, at: 0.5, dy: 18 }, { text: 'r', angle: 1.9, at: 0.55, dx: -13, dy: 2 }],
    arcLabel: 's', arcLabelOut: 26, arcLabelDx: -6, arcLabelSize: 16,
    notes: [
      { text: 's = r \u03b8', x: 336, y: 150, color: 'text', size: 20 },
      { text: 'no conversion factor', x: 336, y: 176, color: 'muted', size: 12, bold: false },
    ],
  };
  const caSectorArea = {style: { primary: '#2563EB', primaryLight: '#93B4F5', secondary: '#06357A', resultStroke: '#B45309', resultFill: '#D97706' }, 
    kind: 'sector', width: 440, height: 310, cx: 168, cy: 150, r: 110, from: 0, to: 1.25,
    svgTitle: 'The sector is the fraction theta over two pi of the whole disc',
    angleRadius: 38, angleLabel: '\u03b8', angleLabelOut: 22,
    notes: [
      { text: 'the whole disc \u2014 2\u03c0', x: 168, y: 290, color: 'primary', size: 12 },
      { text: 'the slice is', x: 365, y: 122, color: 'muted', size: 12, bold: false },
      { text: '\u03b8 / 2\u03c0', x: 365, y: 148, color: 'resultStroke', size: 20 },
      { text: 'of the disc', x: 365, y: 170, color: 'muted', size: 12, bold: false },
    ],
  };

  const conceptIntroFigures = {
    arcTable: ciArcTable,
  };

  const demoUnits = {
    compSupp: demoUnitFrame({
      svg: [angleExplorerDiagrams.concepts.complementary, angleExplorerDiagrams.concepts.supplementary],
      caption: 'Complementary 35&#176; + 55&#176;; supplementary 110&#176; + 70&#176;',
      text: 'In the first picture the green overlay completes the 35&#176; angle to a right angle, so its complement is 55&#176;; in the second the red overlay completes the 110&#176; angle to a straight angle, so its supplement is 70&#176;. The complement lives only for acute angles, the supplement for anything below 180&#176;, and both are read as the gap left to the axis. Toggle either overlay for any angle on the',
      href: '/trigonometry/visual-tools/angle-explorer',
      linkText: 'angle explorer',
    }),
  
    standardPosition: demoUnitFrame({
      svg: angleDiagrams.types.obtuse,
      caption: 'Standard position',
      text: 'Vertex at the origin, initial side fixed along the positive x-axis, terminal side rotated counterclockwise into the second quadrant. Set any angle &#8212; positive, negative, or beyond a full turn &#8212; and watch it take standard position live in the',
      href: '/trigonometry/visual-tools/angle-explorer',
      linkText: 'angle explorer',
    }),
    coterminal: demoUnitFrame({
      svg: angleDiagrams.concepts.coterminal,
      caption: 'Coterminal pair, frozen',
      text: 'Two opposite sweeps ending on the same terminal ray: 45&#176; counterclockwise and &#8722;315&#176; clockwise &#8212; the picture behind every coterminal pair. The',
      href: '/trigonometry/visual-tools/angle-explorer',
      linkText: 'angle explorer',
      textAfterLink: ' marks the coterminal partner for any angle you set, in degrees or radians alike.',
    }),
    oneRadian: demoUnitFrame({
      svg: renderCircleArc(caOneRadian),
      caption: 'The arc and the radius, same length',
      text: 'Both radii and the arc between them carry a single tick, because all three are the same length. That is the entire definition: swing the radius round until the arc it sweeps matches it, and the angle you have opened is one radian &#8212; about 57.3&#176;, on a circle of any size.',
    }),
    arcLength: demoUnitFrame({
      svg: renderCircleArc(caArcLength),
      caption: 'Radius, angle, arc',
      text: 'Because the angle is already a ratio of two lengths, multiplying it by the radius gives back a length directly. Nothing is converted and no constant appears &#8212; which is exactly what the degree version of the same formula cannot do.',
    }),
    sectorArea: demoUnitFrame({
      svg: renderCircleArc(caSectorArea),
      caption: 'The slice against the whole',
      text: 'The shaded wedge occupies the same share of the disc that &#952; occupies of a full turn. Multiply that share by the area of the whole circle and the &#960; cancels, which is where the compact form of the sector-area formula comes from.',
    }),
  };

  const introContent = {
  id: "intro",
  title: `Two Systems for Measuring Rotation`,
  content: `Angles quantify rotation, but rotation needs a unit before it can be expressed as a number. Two systems serve this purpose throughout mathematics: degrees and radians. Degrees divide a full rotation into 360 equal parts — a convention with roots in Babylonian base-60 arithmetic and the approximate length of a solar year. Radians take a fundamentally different approach, defining an angle through the geometry of the circle itself: one radian is the angle that subtends an arc equal in length to the radius. A full rotation is $2\\pi$ radians, and the conversion between the two systems rests on the identity $180° = \\pi$ radians.

The distinction matters far beyond notation. [Arc length](!/trigonometry/degrees-radians), sector area, and every calculus formula involving trigonometric functions assume radian input. The derivative $\\frac{d}{dx}\\sin(x) = \\cos(x)$ holds only when $x$ is in radians. For this reason, radians are the default in any mathematical context beyond basic geometry and everyday measurement. Fluency in both systems — and the ability to convert between them without hesitation — is a prerequisite for the [unit circle](!/trigonometry/unit-circle), [trigonometric functions](!/trigonometry/functions), [graphs](!/trigonometry/graphs), and everything that follows in this section.`,
};




  const anglePairTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Two angle pairs',
    preface: 'Two angles that add up to a right angle or to a straight angle carry special relationships between their trigonometric values.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Where the identities come from',
    conclusion: 'Complementary pairs give the cofunction identities; supplementary pairs give $\\sin(\\pi - \\theta) = \\sin\\theta$ with cosine and tangent changing sign.',
    root: { name: 'Angle pairs', sub: '2 relations' },
    children: [
      { id: 'comp', name: 'Complementary', symbol: 'sum $90°$ ($\\pi/2$)', items: [ { label: 'Example', text: '$40°$ and $50°$' }, { label: 'Where', text: 'the acute angles of a [right triangle](!/trigonometry/right-triangle)' }, { label: 'Gives', text: 'the cofunction identities' } ] },
      { id: 'supp', name: 'Supplementary', symbol: 'sum $180°$ ($\\pi$)', items: [ { label: 'Example', text: '$40°$ and $140°$' }, { label: 'Gives', text: '$\\sin(\\pi - \\theta) = \\sin\\theta$' }, { label: 'Sign change', text: 'cosine and tangent' } ] },
    ],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-minutes-as-decimal-digits', name: `Reading minutes as decimal digits`, errorAt: 0,
        what: `A degrees-minutes-seconds angle is turned into decimal degrees by writing the minutes and seconds after the decimal point, as if a degree were split into tenths and hundredths instead of sixtieths.`,
        wrong: [`$41°24'36''$ is written as $41.2436°$.`],
        right: [`$24' = \\frac{24}{60}° = 0.4°$ and $36'' = \\frac{36}{3600}° = 0.01°$, so $41°24'36'' = 41 + 0.4 + 0.01 = 41.41°$.`],
        why: `The marks between the numbers look like separators in an ordinary decimal number, and base 60 is met almost only in clock time, where the same slip ($1$ hour $30$ minutes is not $1.30$ hours) is just as common.`,
        check: `Convert the decimal part back. $0.41° \\times 60 = 24.6'$, and $0.6' \\times 60 = 36''$, which returns $41°24'36''$. Starting from $41.2436°$ instead gives $0.2436 \\times 60 \\approx 14.6'$, not $24'$.` },
      { id: 'using-the-factor-upside-down', name: `Using the factor upside down`, errorAt: 0,
        what: `Degrees are converted to radians by multiplying by $\\frac{180}{\\pi}$, the factor meant for the opposite direction.`,
        wrong: [`$60° \\times \\frac{180}{\\pi} = \\frac{10800}{\\pi} \\approx 3437.7$.`],
        right: [`$60° \\times \\frac{\\pi}{180} = \\frac{60\\pi}{180} = \\frac{\\pi}{3} \\approx 1.047$.`],
        why: `Both factors are built from the same two numbers, $180$ and $\\pi$, and which one goes on top is remembered rather than worked out.`,
        check: `One radian is about $57.3°$, so the radian measure of an angle is always a much smaller number than its degree measure. Treating the factor as a unit ratio also settles it: in $60° \\times \\frac{\\pi \\text{ rad}}{180°}$ the degrees cancel and radians remain.` },
      { id: 'putting-degrees-into-the-arc-formula', name: `Putting degrees into the arc formula`, errorAt: 1,
        what: `The formula $s = r\\theta$ is used with the angle still in degrees. The formula holds only for $\\theta$ in radians.`,
        wrong: [`For $r = 5$ and $\\theta = 60°$,`, `$s = 5 \\times 60 = 300$.`],
        right: [`For $r = 5$ and $\\theta = 60°$,`, `First $\\theta = 60 \\times \\frac{\\pi}{180} = \\frac{\\pi}{3}$, then $s = 5 \\times \\frac{\\pi}{3} = \\frac{5\\pi}{3} \\approx 5.24$. The degree form gives the same: $s = \\frac{\\pi \\cdot 5 \\cdot 60}{180} = \\frac{5\\pi}{3}$.`],
        why: `$s = r\\theta$ shows no unit, and problems usually state the angle in degrees, so the given number is substituted as it stands.`,
        check: `Compare with the whole circumference, $2\\pi r = 10\\pi \\approx 31.4$. A $60°$ arc is one sixth of the circle, about $5.24$; an arc longer than the circumference is impossible for an angle under one full turn.` },
      { id: 'using-the-circumference-for-the-area', name: `Using the circumference for the area`, errorAt: 0,
        what: `In the degree formula for a sector, the fraction $\\frac{\\theta}{360}$ is multiplied by the circumference $2\\pi r$ instead of the area $\\pi r^2$.`,
        wrong: [`For a $60°$ sector of radius $6$, $A = \\frac{60}{360} \\times 2\\pi \\cdot 6 = 2\\pi \\approx 6.28$.`],
        right: [`$A = \\frac{60}{360} \\times \\pi \\cdot 6^2 = \\frac{36\\pi}{6} = 6\\pi \\approx 18.85$. The radian formula agrees: $\\frac{1}{2} \\cdot 6^2 \\cdot \\frac{\\pi}{3} = 6\\pi$.`],
        why: `The arc and sector formulas in degrees share the same fraction $\\frac{\\theta}{360}$ and differ only in what follows it, and both $2\\pi r$ and $\\pi r^2$ are remembered as "the circle formula".`,
        check: `An area must come out in square units, so $r$ has to appear squared. Here $2\\pi$ is exactly the arc length of the same sector, a sign that the length formula was used.` },
      { id: 'swapping-complement-and-supplement', name: `Swapping complement and supplement`, errorAt: 0,
        what: `The two words are mixed up, so a complement is found by subtracting from $180°$, or a supplement by subtracting from $90°$.`,
        wrong: [`The complement of $35°$ is given as $180° - 35° = 145°$.`],
        right: [`The complement of $35°$ is $90° - 35° = 55°$. The supplement is $180° - 35° = 145°$.`],
        why: `Both words name the angle that completes a given one, and neither word says which total it completes.`,
        check: `The complement of an angle between $0°$ and $90°$ is again between $0°$ and $90°$. An obtuse answer to a complement question means the straight-angle total was used.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Quantity', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'unit', label: 'Angle unit needed' },
    ],
    rows: [
      { name: 'Degrees to radians', formula: '$\\displaystyle \\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$', unit: 'no requirement: this is the conversion itself',
        sub: 'Turns an angle in degrees into radians; it comes from $180° = \\pi$, as [converting between degrees and radians](!#3) shows.' },
      { name: 'Radians to degrees', formula: '$\\displaystyle \\theta_{\\text{deg}} = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}$', unit: 'no requirement: this is the conversion itself',
        sub: 'The inverse of the first conversion, which brings a radian measure back to degrees; see [the conversion section](!#3).' },
      { name: 'Arc length', formula: '$s = r\\theta$', unit: 'radians',
        sub: 'The length of the arc cut off by a central angle, straight from the radian definition $\\theta = \\frac{s}{r}$; see [arc length](!#4).' },
      { name: 'Sector area', formula: '$\\displaystyle A = \\frac{1}{2}r^2\\theta$', unit: 'radians',
        sub: 'The sector is the fraction $\\frac{\\theta}{2\\pi}$ of the full disc area $\\pi r^2$, as [sector area](!#5) works out.' },
      { name: 'Sector area from the arc', formula: '$\\displaystyle A = \\frac{1}{2}rs$', unit: 'none: it uses $s$, not $\\theta$',
        sub: 'Substituting $s = r\\theta$ into the sector area formula gives this form, which [sector area](!#5) compares with the area of a triangle.' },
    ],
  };

   return {
      props:{
        pageTheorems,
        pageFactData,
    formulaSummaryData,
    pitfallData,
    anglePairTree,
         sectionsContent,
         introContent,
         obj3Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
         demoUnits,
         conceptIntroFigures,
          seoData: {
        title: "Degrees and Radians | Learn Math Class",
        description: "Learn degree and radian angle measurement, convert between the two systems, and apply radians to arc length and sector area formulas with clear explanations.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/degrees-radians",
         name: "Degrees and Radians"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

const FACT_COMPONENTS = {}

export default function DegreesRadiansPage({ pageTheorems, pageFactData,  formulaSummaryData, pitfallData,anglePairTree, seoData,sectionsContent , introContent, obj3Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `Why should a full turn be 360 degrees? Could a circle measure its own angles instead?`,
        content: [
          `The number $360$ is a choice handed down from ancient astronomy, not something the circle itself supplies. A measure read off the circle would need no such choice.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Divide the length of the arc by the radius: the result is the same on every circle.`,
        content: [
          ciTable('arcTable'),
          `On the bigger circle every arc is three times as long, but so is the radius, and the ratio does not change. It depends on the angle alone.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Arc length divided by radius measures the angle, whatever the size of the circle.`,
        content: [
          `Because both $s$ and $r$ are lengths, their ratio is dimensionless — radians carry no physical unit. This is not a technicality; it is the reason radians integrate seamlessly into formulas where degrees would introduce unwanted conversion factors.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An angle measures $\\theta$ [radians](!/trigonometry/definitions#radian) when its arc on a circle is $\\theta$ times the radius: $\\theta = \\frac{s}{r}$. One radian is the angle whose arc is exactly as long as the radius.`,
        formula: [
          `A radian is defined by a direct geometric relationship: it is the angle subtended at the center of a circle by an arc whose length equals the radius of that circle. If a circle has radius $r$ and an arc of length $s$ is marked along its circumference, the central angle $\\theta$ in radians is:`,
          `@academic[formula_callout:Radian Measurement
$$\\theta = \\frac{s}{r}$$]@`,
        ],
        footer: `So a full turn is $2\\pi$ radians, a right angle is $\\frac{\\pi}{2}$, and one radian is about $57.3°$.`,
      },
      {
        id: 'kind',
        lead: `A radian measure is a pure number — the ratio of two lengths.`,
        content: [
          `A full circumference has length $2\\pi r$, so a full rotation corresponds to $\\frac{2\\pi r}{r} = 2\\pi$ radians. A half rotation is $\\pi$ radians, a quarter rotation is $\\frac{\\pi}{2}$, and so on. One radian is approximately $57.296°$ — a fact occasionally useful for quick estimation, though exact values in terms of $\\pi$ are always preferred in mathematical work.`,
          <div key={'unit-oneRadian'} dangerouslySetInnerHTML={{ __html: demoUnits.oneRadian }} />,
          `Because the ratio has no units, every formula built on it inherits that cleanliness.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Radians are not merely another unit: the formulas of calculus are written for them.`,
        content: [
          `The radian is not an arbitrary alternative to degrees. It is the angle measure that makes the core formulas of trigonometry and calculus as clean as possible. Arc length becomes $s = r\\theta$ with no extra constants. Sector area becomes $A = \\frac{1}{2}r^2\\theta$. The Taylor series $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ holds only for $x$ in radians. The small-angle approximation $\\sin(\\theta) \\approx \\theta$ for $\\theta$ near zero — essential in physics and engineering — relies on radian measure. Every simplification that makes trigonometric calculus workable traces back to defining angle through the ratio of arc to radius.`,
          `Changing from one measure to the other is covered in [converting between degrees and radians](!/trigonometry/degrees-radians#3).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, converting between degrees and radians, arc length, and the angles used most often.`,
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
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          `@fact[rope-around-the-earth,layout:compact]@`,
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
        ]
    },

    // obj3: prose + standard-angles aggregation table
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
            current={'/trigonometry/degrees-radians'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'formula-sheet-common-angles'}
            id="common-angles-degrees-radians"
            title="Common Angles in Degrees and Radians"
            source="/trigonometry/degrees-radians"
            related={false}
            layout="top"
          >
            <FormulaSheet data={commonAngleTiles} variant="tiles" />
          </DiagramFrame>,
          `@academic[punchline:Every conversion is one multiplication by a fraction worth exactly $1$, built from $180° = \\pi$.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-arc-length'} id="arc-length" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <div key={'unit-arcLength'} dangerouslySetInnerHTML={{ __html: demoUnits.arcLength }} />,
          `Any one of $s$, $r$ and $\\theta$ follows from the other two by the same relation.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-sector-area'} id="sector-area" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <div key={'unit-sectorArea'} dangerouslySetInnerHTML={{ __html: demoUnits.sectorArea }} />,
          `Substituting $s = r\\theta$ turns the same formula into $A = \\frac{1}{2}rs$, the triangle-area analogue.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-standard-position'} dangerouslySetInnerHTML={{ __html: demoUnits.standardPosition }} />,
          `This shared reference frame is what lets every angle — however large, however negative — be compared, classified, and evaluated on equal footing.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-coterminal-same-values'} id="coterminal-same-values" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <div key={'unit-coterminal'} dangerouslySetInnerHTML={{ __html: demoUnits.coterminal }} />,
          `Infinitely many names, one position: reducing an angle to its home cycle is the first simplification in nearly every trigonometric computation.`,
        ]
    },

    // obj8: prose + angle-relationships aggregation table (covers obj7 + obj8)
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-acute-angles-complementary'} id="acute-angles-complementary" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4,
          <Theorem key={'thm-supplement-identities'} id="supplement-identities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4AfterRule5,
          <DiagramFrame
            key={'feature-matrix-degrees-radians-complementary-supplementary-angles-matrix'}
            id="degrees-radians-complementary-supplementary-angles-matrix"
            title="Complementary and Supplementary Angles"
            source="/trigonometry/degrees-radians"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-compSupp'} dangerouslySetInnerHTML={{ __html: demoUnits.compSupp }} />,
          `The cofunction identities below are these two relationships written in the language of the trigonometric functions.`,
          <DiagramFrame
            key={'obj8-diagram'}
            id="angle-pairs-tree"
            title="Complementary and supplementary angles"
            source="/trigonometry/degrees-radians"
          >
            <TopDownTree data={anglePairTree} />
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
            id="degrees-radians-pitfalls"
            title="Common pitfalls with degrees and radians"
            source="/trigonometry/degrees-radians"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj9: NEW capstone — page's key formulas
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'formula-summary'}
            id="degree-radian-formula-summary"
            title="Degree and radian formulas"
            source="/trigonometry/degrees-radians"
            related={{ href: '/trigonometry/formulas', label: 'All trigonometry formulas' }}
            after={sectionsContent.obj9.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Degrees and Radians</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/degrees-radians" />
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